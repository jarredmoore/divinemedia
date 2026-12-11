from playwright.sync_api import sync_playwright
import os
BASE=os.environ.get('PREVIEW_URL','http://localhost:5173')
OUT=os.environ.get('SCREENSHOT_DIR','/tmp/divine-transparent-headers')
os.makedirs(OUT,exist_ok=True)
routes=['/','/creators','/artists/nelly','/channel/st-lunatics','/channel/planet-derrty','/channel/trife-trizzil','/channel/start-the-peace','/channel/lb-photography','/channel/ferguson-justified','/channel/derrty-djs','/creator-preview','/creator','/library/playlists','/privacy','/articles/murphy-lee-st-louis-sound']
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
 for width in [390,1440]:
  for i,path in enumerate(routes):
   page=b.new_page(viewport={'width':width,'height':900},reduced_motion='reduce');errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.route('**/api/platform/**',lambda r:r.fulfill(content_type='application/json',body='{"user":null,"items":[]}'));page.route('https://media.divinemedia.us/**',lambda r:r.fulfill(content_type='application/json',body='{}'));page.goto(BASE+path,wait_until='domcontentloaded');header=page.locator('header.dm-site-header:visible');header.wait_for();style=header.evaluate('(e)=>{const s=getComputedStyle(e);return {p:s.position,b:s.backgroundColor,border:s.borderBottomWidth,blur:s.backdropFilter}}');assert style=={'p':'fixed','b':'rgba(0, 0, 0, 0)','border':'0px','blur':'none'},(path,style)
   assert header.locator(':scope>a').count()==1 and header.locator(':scope>button').count()==1
   page.evaluate('scrollTo(0,1200)');assert abs(header.bounding_box()['y'])<1,path
   toggle=header.get_by_role('button',name='Open navigation');assert toggle.evaluate('(e)=>{const b=e.getBoundingClientRect();return e.contains(document.elementFromPoint(b.x+b.width/2,b.y+b.height/2))}'),path
   toggle.click();page.get_by_role('navigation',name='Divine Media navigation').wait_for();page.keyboard.press('Escape');assert not errors,(path,errors);assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),path
   if width==390 and path in ['/channel/st-lunatics','/library/playlists']:page.screenshot(path=f'{OUT}/page-{i}.png')
   print(width,path,'transparent fixed header/menu OK',flush=True);page.close()
 b.close()
