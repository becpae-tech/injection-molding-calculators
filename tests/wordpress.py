"""Run after npm run demo. Pass PHP executable and WordPress core shortcodes.php."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from tempfile import TemporaryDirectory
import json, sys, zipfile, subprocess, re, html
from urllib.parse import parse_qs,urlsplit

php,core=sys.argv[1:]
with TemporaryDirectory() as tmp,zipfile.ZipFile('public/sujiao-calculators.zip') as z,sync_playwright() as pw:
    assert z.testzip() is None
    assert set(z.namelist())=={'sujiao-calculators/'+x for x in ('sujiao-calculators.php','calculator.html','readme.txt','resize.js','NOTICE','LICENSE')}
    z.extractall(tmp)
    plugin=Path(tmp)/'sujiao-calculators'
    assert (plugin/'calculator.html').read_bytes()==Path('demo.html').read_bytes()
    entry=str(plugin/'sujiao-calculators.php')
    subprocess.run([php,'-n','-l',entry],check=True)
    browser=pw.chromium.launch(channel='chrome')
    page=browser.new_page(viewport={'width':375,'height':860})
    page.set_default_timeout(12000)
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.goto(Path('demo.html').resolve().as_uri()+'?builder=1&format=wordpress&lang=zh-cn&tool=C06')
    assert page.locator('#wpDownload').is_visible()
    page.check('#credit')
    page.select_option('#theme','auto')
    entries=page.evaluate("""langs=>{
      const rows=[]
      for(const lang of langs){
        document.querySelector('#language').value=lang
        document.querySelector('#language').dispatchEvent(new Event('change'))
        for(let i=1;i<=16;i++){
          const tool='C'+String(i).padStart(2,'0')
          document.querySelector('#tool').value=tool
          document.querySelector('#tool').dispatchEvent(new Event('input',{bubbles:true}))
          rows.push([lang,tool,document.querySelector('#code').value])
        }
      }
      return rows
    }""",list(json.loads(Path('examples/ui.json').read_text('utf8'))))
    codes=[code for lang,tool,code in entries]
    codes.append('[sujiao_calculator tool="C99" lang="bad" brand="true" width="9999" color="invalid" height="-1" src="unknown"]')
    result=subprocess.run([php,'-n','tests/wordpress.php',core,entry],input=json.dumps(codes),encoding='utf8',capture_output=True)
    assert result.returncode==0,(result.stderr,result.stdout[-500:])
    frames=result.stdout.splitlines()
    assert len(frames)==209,frames[:3]
    for (lang,tool,code),frame in zip(entries,frames):
        src=html.unescape(re.search('src="([^"]+)"',frame)[1])
        params=parse_qs(urlsplit(src).query)
        assert params==dict(lang=[lang],tool=[tool],brand=['1'],theme=['auto'],color=['0856b4'],fit=['1'],embed=['1']),(code,params)
    assert all(v in frames[-1] for v in ['C02','brand=0','lang=en','width="1600"','height="760"'])
    assert 'unknown' not in frames[-1]
    def route(r):
        path=urlsplit(r.request.url)
        assert path.hostname=='wp.test'
        if path.path=='/':
            r.fulfill(content_type='text/html; charset=utf-8',body=frames[5]+frames[18]+'<script src="/plugins/sujiao-calculators/resize.js"></script>')
        elif path.path.endswith('calculator.html'):
            r.fulfill(content_type='text/html; charset=utf-8',body=(plugin/'calculator.html').read_bytes())
        elif path.path.endswith('resize.js'):
            r.fulfill(content_type='text/javascript',body=(plugin/'resize.js').read_bytes())
        else:
            errors.append(r.request.url)
            r.abort()
    page.route('**/*',route)
    page.goto('https://wp.test/')
    for i,lang in enumerate(['en','zh-cn']):
        frame=page.frame_locator('iframe').nth(i)
        frame.locator('html[lang="'+lang+'"] #results b').first.wait_for()
        assert frame.locator('#online').is_visible()
    page.wait_for_function("Array.from(document.querySelectorAll('iframe')).every(f=>f.height!=='760')")
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
    assert not errors,errors
    browser.close()
    print('PASS 208 WordPress shortcodes, fallback settings and two local frames')
