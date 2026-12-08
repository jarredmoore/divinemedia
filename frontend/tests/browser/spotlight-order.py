from playwright.sync_api import sync_playwright
import json,os
BASE=os.environ.get("PREVIEW_URL","http://localhost:5173")
OUT=os.environ.get("SCREENSHOT_DIR","/tmp/divine-spotlight-order")
os.makedirs(OUT,exist_ok=True)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
 for mobile in [False,True]:
  page=b.new_page(viewport={'width':390 if mobile else 1440,'height':1000},is_mobile=mobile,has_touch=mobile,reduced_motion='reduce');errors=[];page.on('pageerror',lambda e:errors.append(str(e)));state={'revision':0,'ids':[89,84,19]};rows=[{'id':89,'title':'Check','kind':'video','featured':True,'channelFeatured':False},{'id':84,'title':'Ferguson','kind':'video','featured':True,'channelFeatured':False},{'id':19,'title':'History','kind':'video','featured':True,'channelFeatured':False}]
  def api(r):
   a=r.request.url.split('/api/platform/')[1].split('?')[0];d={'items':[]}
   if a=='session':d={'user':{'id':1,'name':'Test admin','permissions':{'manageHomepage':True}},'csrf':'test'}
   elif a=='delivery-grant':d={'grant':'a'*64}
   elif a=='homepage':
    if r.request.method=='POST':
     body=r.request.post_data_json;assert body['kind']=='slider-order';assert body['revision']==state['revision'];state.update({'revision':state['revision']+1,'ids':body['ids']});d={'sliderOrder':state}
    else:d={'items':rows,'sliderOrder':state}
   r.fulfill(content_type='application/json',body=json.dumps(d))
  page.route('**/api/platform/**',api);page.route('https://media.divinemedia.us/**',lambda r:r.fulfill(content_type='application/json',body='{}'));page.goto(BASE+'/creator/homepage',wait_until='networkidle');listing=page.get_by_role('region',name='Slider order');listing.get_by_role('button',name='Drag Check',exact=True).wait_for();page.screenshot(path=f'{OUT}/order-{mobile}.png')
  if not mobile:listing.locator('li').nth(0).drag_to(listing.locator('li').nth(2));assert listing.locator('li').first.locator('strong').inner_text()=='Ferguson'
  else:
   handle=listing.get_by_role('button',name='Drag Check',exact=True);handle.scroll_into_view_if_needed();start=handle.bounding_box();end=listing.locator('li').nth(1).bounding_box();client=page.context.new_cdp_session(page);client.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':start['x']+start['width']/2,'y':start['y']+start['height']/2}]});client.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':start['x']+start['width']/2,'y':end['y']+30}]});client.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]});assert listing.locator('li').first.locator('strong').inner_text()=='Ferguson'
  listing.get_by_role('button',name='Save slider order',exact=True).click();page.get_by_text('Slider order saved.',exact=True).wait_for();assert state['revision']==1 and state['ids'][0]==84;page.reload(wait_until='networkidle');assert page.get_by_role('region',name='Slider order').locator('li').first.locator('strong').inner_text()=='Ferguson';assert not errors,errors;print('Touch' if mobile else 'Desktop','drag, save and reload verified');page.close()
 b.close()
