from playwright.sync_api import sync_playwright
import os,json
BASE=os.environ.get('PREVIEW_URL','http://localhost:5180')
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
 for width in [390,1440]:
  for signed in [False,True]:
   page=b.new_page(viewport={'width':width,'height':900},reduced_motion='reduce');errors=[];page.set_default_timeout(12000);page.on('pageerror',lambda e:(errors.append(str(e)),print('PAGE ERROR',str(e),flush=True)))
   def api(r):
    action=r.request.url.split('/api/platform/')[1].split('?')[0];data={'items':[]}
    if action=='session':data={'user':{'id':1,'name':'Test creator','permissions':{'upload':True}} if signed else None,'csrf':'test'}
    elif action=='delivery-grant':data={'grant':'a'*64}
    elif action=='creator-options':data={'formats':{'video':['mp4'],'audio':['mp3'],'image':['jpg'],'document':['pdf']},'categories':[],'tagGroups':[],'ratings':[''],'maxMediaBytes':1000000,'maxThumbnailBytes':1000000}
    elif action=='creator-catalog':data={'revision':0,'catalogs':[]}
    r.fulfill(content_type='application/json',body=json.dumps(data))
   page.route('**/api/platform/**',api);page.route('https://media.divinemedia.us/**',lambda r:r.fulfill(content_type='application/json',body='{}'));page.route('**/media.json',lambda r:r.fulfill(content_type='application/json',body='[]'))
   page.goto(BASE+'/?theme=default',wait_until='domcontentloaded')
   for name,path,heading in [('Digital Portal Your creative workspace','/creator','Digital Portal'),('Upload media Files, links and thumbnails','/creator/upload','Upload media'),('Catalog & EPK Credits, readiness and press kits','/creator/catalog','Catalog intake & readiness'),('Your playlists Organize your collections','/library/playlists','Your playlists'),('Creators Artists, channels and playlists','/creators','Meet the creators.')]:
    page.get_by_role('button',name='Open navigation',exact=True).click();page.get_by_role('link',name=name,exact=True).click();page.wait_for_function('(path)=>location.pathname===path',arg=path);page.get_by_role('heading',name=heading,exact=True).wait_for();assert not errors,errors
   page.goto(BASE+'/creator/catalog/?theme=default#review',wait_until='domcontentloaded');page.get_by_role('heading',name='Catalog intake & readiness',exact=True).wait_for();assert page.url.endswith('/creator/catalog?theme=default#review');assert page.locator('meta[name=robots]').get_attribute('content')=='noindex, nofollow';print(width,'signed in' if signed else 'signed out','all hosted menu clicks and slash redirects OK');page.close()
 b.close()
