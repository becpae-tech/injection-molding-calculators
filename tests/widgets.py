"""Optional browser checks. Build demo.html, then run with Python Playwright and Chrome."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome')
 p=b.new_page(reduced_motion='reduce',viewport={'width':1320,'height':940})
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.on('request',lambda r:errors.append(r.url) if r.url.startswith('http') else None)
 uri=Path('demo.html').resolve().as_uri()
 p.goto(uri+'?builder=1&lang=zh-cn&tool=C06')
 print(p.title(),errors)
 p.set_default_timeout(6500)
 p.select_option('#theme','dark')
 p.check('#credit')
 fr=p.frame_locator('#preview')
 fr.locator('#study').wait_for()
 assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
 assert 'brand=1' in p.input_value('#code')
 assert 'width="100%"' in p.input_value('#code')
 assert fr.locator('#online').is_visible()
 assert fr.locator('html').get_attribute('data-dark') is not None
 p.uncheck('#credit')
 p.uncheck('#fluid');p.fill('#width','320')
 p.fill('#height','650')
 assert 'width="320"' in p.input_value('#code')
 assert 'height="650"' in p.input_value('#code')
 p.set_viewport_size({'width':375,'height':840})
 for lang in json.load(open('examples/ui.json',encoding='utf8')):
  p.select_option('#language',lang)
  p.wait_for_function('l=>document.getElementById("code").value.includes("lang="+l)',arg=lang)
  assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),lang
  for i in range(1,17):
   p.select_option('#tool','C'+str(i).zfill(2))
   fr.locator('html[lang="'+lang+'"] nav button[value=C'+str(i).zfill(2)+'][aria-pressed=true]').wait_for(state='attached')
   fr.locator('#results b').first.wait_for()
   issues=fr.locator('body').evaluate("""b=>[b.scrollWidth>b.clientWidth,b.innerText.includes('undefined'),!!b.querySelector('#error').textContent,!b.querySelector('#online').hidden]""")
   assert not any(issues),(lang,i,issues,errors)
  print(lang,flush=True)
 assert not errors,errors
 print('widget 208 PASS')
 b.close()
