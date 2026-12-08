from playwright.sync_api import sync_playwright
import json,os
BASE=os.environ.get("PREVIEW_URL","http://localhost:5173")
OUT=os.environ.get("SCREENSHOT_DIR","/tmp/divine-navigation")
os.makedirs(OUT,exist_ok=True)
routes=['/','/artists/t-dubb-o','/channel/st-lunatics','/channel/planet-derrty','/channel/trife-trizzil','/channel/start-the-peace','/channel/lb-photography','/channel/derrty-djs','/creator-preview','/library/playlists']
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
 for width in [390,1440]:
  for i,path in enumerate(routes):
   page=b.new_page(viewport={'width':width,'height':920},reduced_motion='reduce');errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
   page.route('**/api/platform/**',lambda r:r.fulfill(status=200,content_type='application/json',body=json.dumps({'user':None,'items':[]})))
   page.route('https://media.divinemedia.us/**',lambda r:r.fulfill(status=200,content_type='application/json',body='{}'))
   page.goto(BASE+path,wait_until='networkidle')
   header=page.locator('header.dm-site-header:visible');assert header.count()==1,(path,header.count());assert header.locator(':scope > a').count()==1;assert header.locator(':scope > button').count()==1;assert not header.locator('.dm-install-trigger').count()
   header.get_by_role('button',name='Open navigation').click();nav=page.get_by_role('navigation',name='Divine Media navigation');nav.wait_for();assert nav.get_by_role('link',name='Creators',exact=False).get_attribute('href')=='/creators'
   assert nav.get_by_role('link',name='Catalog & EPK',exact=False).count()==1
   if i==0:
    nav.evaluate('(el)=>el.scrollTop=0');page.screenshot(path=f'{OUT}/menu-{width}.png')
    nav.get_by_role('button',name='Display options',exact=True).click();assert nav.get_by_role('button',name='Fullscreen site').is_visible()
    page.get_by_role('button',name='Close display options').click()
   page.keyboard.press('Escape');assert not nav.count();assert header.get_by_role('button',name='Open navigation').evaluate('(el)=>document.activeElement===el')
   if path not in ['/','/creator-preview']:assert page.get_by_role('link',name='Back to creators',exact=True).count()+page.get_by_role('button',name='Back to creators',exact=True).count()==1,path
   assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),path
   assert not errors,(path,errors)
   print(width,path,'OK');page.close()
 b.close()
