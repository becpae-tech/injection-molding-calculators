"""Exercise the built offline application with a local Chrome installation."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json

with sync_playwright() as pw:
    browser = pw.chromium.launch(channel='chrome')
    page = browser.new_page(reduced_motion='reduce')
    errors = []
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('request',lambda r:errors.append(r.url) if r.url.startswith('http') else None)
    page.set_default_timeout(25000)
    page.goto(Path('demo.html').resolve().as_uri()+'?lang=zh-cn&tool=C09')
    for i,lang in enumerate(json.loads(Path('examples/ui.json').read_text('utf8'))):
        print('Checking',lang,flush=True)
        page.set_viewport_size({'width':[360,768,1440][i%3],'height':900})
        page.select_option('#language',lang)
        assert page.locator('html').get_attribute('dir') == ('rtl' if lang=='ar' else 'ltr')
        page.locator('nav button[value="C06"]').click()
        page.locator('#review').evaluate('el=>el.open=true')
        assert page.locator('#reviewLinks a').count() == 2
        assert page.locator('#review').get_attribute('data-state') == 'pending'
        page.check('#useMeasured')
        assert not page.locator('#study').is_visible()
        page.fill('#fields [name=t]', '34')
        page.fill('#fields [name=n]', '2')
        assert '34' in page.locator('#results').inner_text() or lang=='ar'
        assert not page.locator('#error').inner_text()
        page.uncheck('#useMeasured')
        assert page.locator('#fields [name=f]').is_visible()
        page.locator('nav button[value="C03"]').click()
        assert '400 mm' in page.locator('#reviewSample').inner_text()
        page.locator('nav button[value="C02"]').click()
        assert not page.locator('#reviewSample').is_visible()
        assert page.locator('#reviewLinks a').count() == 0
        for n in range(9,17):
            page.locator(f'nav button[value="C{n:02}"]').click()
            assert page.locator('#diagram svg').is_visible()
            assert page.locator('#results b').count() >= 3
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'), (lang,n)
            assert not page.locator('#error').inner_text()
            assert not any(marker in page.locator('body').inner_text() for marker in ('undefined','NaN','limitC','Infinity'))
    page.select_option('#language','zh-cn')
    def choose(n):
        page.locator(f'nav button[value="C{n:02}"]').click()
    def edit(key,value):
        page.locator(f'#fields [name="{key}"]').fill(value)
    choose(9)
    edit('wall','5')
    assert '47.6' in page.locator('#results').inner_text()
    edit('eject','59')
    assert page.locator('#diagram').is_hidden() and not page.locator('#results').inner_text()
    page.click('#reset')
    assert '11.9' in page.locator('#results').inner_text()
    choose(10)
    page.select_option('[name=unit]','in')
    assert ' in' in page.locator('#results').inner_text()
    choose(11)
    edit('price','')
    assert 'USD' not in page.locator('#results').inner_text()
    edit('price','0')
    assert '0 USD' in page.locator('#results').inner_text()
    choose(12)
    edit('oee','100')
    assert '240' in page.locator('#results').inner_text()
    for n,key,value in [(13,'open','2'),(14,'space','1'),(16,'span','40')]:
        choose(n)
        edit(key,value)
        assert '余量不足' in page.locator('#warnings').inner_text()
    choose(15)
    page.select_option('[name=shape]','pin')
    assert page.locator('#diagram circle').count()==1
    edit('limit','')
    assert page.locator('#error').inner_text() and not page.locator('#results').inner_text()
    assert not errors, errors
    print('104 engineering views and 8 interaction scenarios passed')
    browser.close()
