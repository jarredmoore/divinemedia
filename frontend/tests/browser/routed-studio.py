from playwright.sync_api import sync_playwright
import json,os
BASE=os.environ.get('PREVIEW_URL','http://localhost:5173')
OUT=os.environ.get('SCREENSHOT_DIR','/tmp/divine-routed-studio')
os.makedirs(OUT,exist_ok=True)
items=[{'id':401,'avideoId':401,'title':'Independent voices in St. Louis','type':'Watch','tag':'FILM','creator':'DivineCreative','featured':True,'img':'/artists/t-dubb-o/header.webp','watchUrl':'https://media.divinemedia.us/video/401'},{'id':402,'avideoId':402,'title':'The Drop that Spilled the Cup','type':'Listen','tag':'MUSIC','creator':'T-Dubb-O','featured':True,'img':'/artists/t-dubb-o/the-drop.webp'},{'id':403,'avideoId':403,'title':'Not featured','type':'Watch','featured':False,'img':'/placeholder.svg'}]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
 for width in [390,1440]:
  for theme in ['cozy-creative','backstage']:
   page=b.new_page(viewport={'width':width,'height':950},reduced_motion='reduce');errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
   def api(route):
    action=route.request.url.split('/api/platform/')[1].split('?')[0]
    data={'items':items} if action=='catalog' else {'user':None} if action=='session' else {'items':[]}
    route.fulfill(status=200,content_type='application/json',body=json.dumps(data))
   page.route('**/api/platform/**',api);page.route('**/media.json',lambda r:r.fulfill(content_type='application/json',body='[]'))
   page.goto(BASE+'/?theme='+theme,wait_until='networkidle')
   page.locator('.dm-spotlight-copy h1').wait_for();page.get_by_role('button',name='Next Spotlight').click();assert page.locator('.dm-spotlight-copy h1').inner_text()==items[1]['title']
   assert not page.locator('.dm-spotlight-hero video').count()
   assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
   page.screenshot(path=f'{OUT}/{theme}-{width}.png')
   page.get_by_role('button',name='Grid',exact=True).click();assert 'view=grid' in page.url;assert page.locator('.masonry-grid').count()==1
   page.go_back();assert page.locator('.dm-gallery-row').count()>0
   page.evaluate("window.dispatchEvent(new CustomEvent('divine:workspace',{detail:{view:'catalogIntake'}}))")
   page.get_by_role('heading',name='Catalog intake & readiness').wait_for();assert page.locator('#root').evaluate('(el)=>el.hidden');assert not page.get_by_role('dialog').count();assert page.evaluate('getComputedStyle(document.body).overflow')!='hidden';assert page.url.endswith('/creator/catalog');assert page.locator('meta[name=robots]').get_attribute('content').startswith('noindex')
   page.screenshot(path=f'{OUT}/studio-{theme}-{width}.png')
   page.get_by_role('button',name='Open navigation',exact=True).click();page.get_by_role('navigation',name='Divine Media navigation').get_by_role('link',name='Discover The Spotlight and new releases',exact=True).click();page.get_by_role('button',name='Open navigation',exact=True).wait_for();assert not page.locator('#root').evaluate('(el)=>el.hidden');assert page.locator('meta[name=robots]').get_attribute('content')=='index, follow';assert page.locator('link[rel=canonical]').get_attribute('href')=='https://divinemedia.us/'
   assert not errors,errors
   print(theme,width,'slider/grid/history/routed Studio/accessibility OK');page.close()
 b.close()
