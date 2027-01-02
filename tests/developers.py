"""Run against built pages in a local browser, with external requests blocked."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import sys, json
from urllib.parse import urlsplit, parse_qs
dest=Path(sys.argv[1]) if len(sys.argv)>1 else None
if dest: dest.mkdir(exist_ok=True,parents=True)
with sync_playwright() as pw:
    browser=pw.chromium.launch(channel='chrome')
    page=browser.new_page(reduced_motion='reduce')
    errors=[]
    page.on('pageerror',lambda error:errors.append(str(error)))
    page.set_default_timeout(20000)
    base='https://site.test/open-source/'
    def route(r):
        path=r.request.url.split('?')[0]
        if path not in [base+'developers/',base+'sandbox/']:
            errors.append(path)
            return r.abort()
        r.fulfill(content_type='text/html; charset=utf-8',body=Path('public',path[len(base):],'index.html').read_bytes())
    page.route('**/*',route)
    page.goto(base+'developers/?lang=zh-cn')
    for lang in json.loads(Path('examples/ui.json').read_text('utf8')):
        page.select_option('#language',lang)
        assert 'undefined' not in page.inner_text('body')
        assert page.locator('.tool').count()==16
        assert page.locator('html').get_attribute('lang')==lang
        for width in [1440,768,320]:
            page.evaluate('window.scrollTo(0,0)')
            page.set_viewport_size({'width':width,'height':950})
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),(lang,width)
            if dest and (lang,width) in [('zh-cn',1440),('ar',320),('en',768)]:
                page.screenshot(path=dest/f'dev-{lang}.png')
        assert page.locator('#reports article').count()==2
        assert page.locator('#references a').count()==2
        assert page.locator('#first a').count()==3
        assert all(a.endswith('/issues/'+str(i)) for i,a in enumerate(page.locator('#first a').evaluate_all('(items)=>items.map(a=>a.href)'),1))
        page.fill('#filter','C06')
        href=page.locator('.tool a[href*="/issues/new"]').get_attribute('href')
        params=parse_qs(urlsplit(href).query)
        assert lang in params['title'][0] and 'C06' in params['title'][0]
        assert page.inner_text('#privacy') in params['body'][0]
        assert page.locator('.tool').count()==1
        assert page.inner_text('.tool strong')==json.loads(Path('examples/ui.json').read_text('utf8'))[lang]['cycle']
        assert 'tool=C06' in page.locator('.tool a').nth(1).get_attribute('href')
        review=json.loads(Path('examples/review-ui.json').read_text('utf8'))[lang]
        assert any(review[key] in page.inner_text('.tool small') for key in ['pending','rework','reviewed'])
        with page.expect_download() as pending:
            page.locator('.worksheet').click()
        download=pending.value
        assert download.suggested_filename.endswith('-'+lang+'.md')
        body=download.path().read_text('utf8')
        assert 'C06' in body and page.inner_text('#privacy') in body
        assert page.inner_text('.tool strong') in body
        assert 'Software outputs' not in body
        page.fill('#filter','')
        page.locator('.practice[value="C03"]').click()
        page.wait_for_selector('#exercise:visible')
        assert page.input_value('#share').endswith('/developers/?lang='+lang+'#review-C03')
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),lang
        assert page.inner_text('#verdict')==''
        page.fill('#reference','٩٨٫٠١' if lang=='ar' else '98,01')
        page.fill('#tolerance','0')
        page.click('#compare')
        assert page.get_attribute('#verdict','data-state')=='within'
        page.click('#dismiss')
        assert page.locator('#exercise').is_hidden()
        assert '#' not in page.url
    initial_stats=page.inner_text("#stats")
    for case in json.loads(Path('examples/benchmarks.json').read_text('utf8')):
        tool=case['tool']
        page.goto(base+'developers/?lang=en#review-'+tool)
        page.wait_for_selector('#exercise:visible')
        assert tool in page.inner_text('#challenge')
        assert page.locator('#given dd').count()==len(case['input'])
        assert not page.input_value('#reference') and not page.inner_text('#verdict')
        page.fill('#tolerance','0')
        page.fill('#reference','123456.789')
        page.click('#compare')
        assert page.get_attribute('#verdict','data-state')=='outside'
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),tool
        assert '123456' not in page.url+page.input_value('#share')+page.get_attribute('#resources a','href')
        page.fill('#reference','-3')
        assert not page.inner_text('#verdict')
        page.click('#compare')
        assert page.get_attribute('#verdict','data-state')=='invalid'
        page.fill('#reference',str(case['observed']))
        page.fill('#tolerance',str(case['tolerance']) if case['tolerance']>=1e-4 else format(case['tolerance'],'.12f'))
        page.click('#compare')
        assert page.get_attribute('#verdict','data-state')=='within',tool
        assert page.inner_text('#stats')==initial_stats
    page.goto(base+'developers/?lang=ar#review-__proto__')
    assert page.locator('#exercise').is_hidden()
    for key,n,t in [('closures',48,4),('cups',4,3.95),('cube',4,9),('tips',32,6),('connectors',128,8),('dish',2,51)]:
        page.goto(base+'developers/?lang=zh-cn')
        page.click(f'#choices button[value="{key}"]')
        assert page.locator('#marks i').count()==n
        assert 'undefined' not in page.inner_text('body')
        page.click('#tryCase')
        assert page.locator('#industry').is_visible()
        assert page.input_value('#language')=='zh-cn'
        assert json.loads(page.input_value('#body'))==dict(mode='measured',n=n,t=t)
        assert page.inner_text('#status')=='200 OK'
        assert abs(json.loads(page.locator('#raw').text_content())['results']['hour']-3600*n/t)<1e-6
        page.fill('#body','{"mode":"measured","n":12,"t":7.25}')
        assert page.locator('#industry').is_hidden()
        assert 'case=' not in page.url and '7.25' not in page.url
        page.click('#devLink')
        assert page.locator('.tool').count()==16
    for tool,key,field,value in [('C03','shrinkage','pct',0.25),('C04','clamp','tf',8.4)]:
        page.goto(base+'developers/?lang=zh-cn#references')
        assert page.url.endswith('#references')
        page.click(f'#references a[href*="api={tool}"]')
        assert page.locator('#industry').is_visible()
        assert 'KEYENCE' in page.inner_text('#industry')
        assert 'case='+key in page.url
        assert json.loads(page.locator('#raw').text_content())['results'][field]==value
        page.fill('#body','{}')
        assert page.locator('#industry').is_hidden() and 'case=' not in page.url
    assert not errors,errors
    browser.close()
    print('PASS 16 local exercises, 13 locales, 39 layouts, 13 worksheet downloads, two reference problems, six industry cases and sandbox handoff')
