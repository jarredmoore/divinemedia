from playwright.sync_api import sync_playwright
from pathlib import Path
import json,os
BASE=os.environ.get("PREVIEW_URL","http://localhost:5173")
OUT=os.environ.get("SCREENSHOT_DIR","/tmp/divine-cinematic")
os.makedirs(OUT,exist_ok=True)
src='https://media.divinemedia.us/videos/test-preview.webm'
items=[{'id':401,'avideoId':401,'featured':True,'type':'Watch','title':'Motion test','creator':'Test creator','img':'/artists/t-dubb-o/header.webp','videoUrl':src},{'id':402,'avideoId':402,'featured':True,'type':'Watch','title':'Image slide','creator':'Test creator','img':'/artists/t-dubb-o/the-drop.webp'}]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
 for width in [390,1440]:
  page=b.new_page(viewport={'width':width,'height':900},reduced_motion='no-preference');errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  def api(route):
   action=route.request.url.split('/api/platform/')[1].split('?')[0];data={'items':items} if action=='catalog' else {'user':None,'items':[]};route.fulfill(content_type='application/json',body=json.dumps(data))
  page.route('**/api/platform/**',api);page.route('**/media.json',lambda r:r.fulfill(content_type='application/json',body='[]'));page.route(src,lambda r:r.fulfill(content_type='video/webm',body=Path(os.environ['PREVIEW_VIDEO_FIXTURE']).read_bytes(),headers={'Access-Control-Allow-Origin':BASE,'Access-Control-Allow-Credentials':'true'}));page.goto(BASE+'/?theme=default',wait_until='networkidle');page.wait_for_function("document.querySelector('.dm-spotlight-video')?.readyState>=2 && !document.querySelector('.dm-spotlight-video').paused");assert page.locator('video').count()==1;assert page.locator('video').evaluate('(v)=>v.muted&&v.playsInline');assert page.locator('.cozy-backdrop').count()==0;assert page.locator('.dm-spotlight-hero').bounding_box()['y']<=1
  page.get_by_role('button',name='Pause Spotlight motion',exact=True).click();page.wait_for_function("document.querySelector('.dm-spotlight-video').paused");page.get_by_role('button',name='Resume Spotlight motion',exact=True).click();page.get_by_role('button',name='Next Spotlight').click();assert not page.locator('video').count();assert page.locator('.dm-spotlight-image').evaluate('(i)=>getComputedStyle(i).animationName')=='dm-spotlight-drift';page.emulate_media(reduced_motion='reduce');assert page.locator('.dm-spotlight-image').evaluate('(i)=>getComputedStyle(i).animationName')=='none';page.screenshot(path=f'{OUT}/slider-{width}.png');page.goto(BASE+'/artists/city-spud?theme=default',wait_until='networkidle');assert page.locator('.dm-artist-hero').bounding_box()['y']<=1;page.screenshot(path=f'{OUT}/city-{width}.png');page.get_by_role('button',name='Open navigation',exact=True).click();page.get_by_role('navigation',name='Divine Media navigation').get_by_role('link',name='Creators Artists, channels and playlists',exact=True).click();page.wait_for_url('**/creators');assert page.locator('.creator-directory').count()==1
  if width>800:
   page.locator('.sidebar').get_by_role('link',name='Creators',exact=True).click();page.wait_for_url('**/creators');assert page.locator('.creator-directory').count()==1
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth');assert not errors,errors;print(width,'video autoplay/pause/image motion/reduced motion/hero gap/creator routes OK');page.close()
 b.close()
