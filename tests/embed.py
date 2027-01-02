"""Exercise generated embeds across two intercepted origins in Chrome after npm run demo."""
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
import json, sys

base='https://becpae-tech.github.io/injection-molding-calculators/'
page_html=Path('public/index.html').read_bytes()
module=Path('public/widget.js').read_bytes()
output=Path(sys.argv[1]) if len(sys.argv)>1 else None
if output: output.mkdir(exist_ok=True,parents=True)
with sync_playwright() as pw:
    browser=pw.chromium.launch(channel='chrome')
    p=browser.new_page(viewport={'width':1440,'height':1040},reduced_motion='reduce')
    p.set_default_timeout(7000)
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    def route(r):
        url=r.request.url
        if url==base+'widget.js':
            r.fulfill(content_type='text/javascript',headers={'Access-Control-Allow-Origin':'*'},body=module)
        elif url.startswith(base+'?'):
            r.fulfill(content_type='text/html; charset=utf-8',body=page_html)
        elif url=='https://customer.test/':
            r.fulfill(content_type='text/html; charset=utf-8',body=host)
        else:
            errors.append(url)
            r.abort()
    p.route('**/*',route)
    p.goto(base+'?builder=1&tool=C06&format=element&theme=dark&brand=1&lang=zh-cn')
    p.wait_for_function("document.querySelector('#preview').height!=='760'")
    p.select_option('#viewport','320px')
    p.wait_for_function("document.querySelector('#preview').offsetWidth===320")
    p.select_option('#viewport','100%')
    for w in (1440,768,360):
        p.set_viewport_size({'width':w,'height':1040})
        assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
        if output: p.screenshot(path=output/f'builder-{w}.png',full_page=True)
    p.set_viewport_size({'width':1200,'height':970})
    p.evaluate("Object.defineProperty(navigator,'clipboard',{value:{writeText(text){window.saved=text}}})")
    p.click('#setup')
    share=p.evaluate('saved')
    saved=p.input_value('#code')
    p.goto(share)
    assert p.input_value('#code')==saved
    for mode in ['html','react','vue','element']:
        p.select_option('#format',mode)
        code=p.input_value('#code')
        assert {'html':'<iframe ','react':'export default function','vue':'<template>','element':'<sujiao-calculator '}[mode] in code
        with p.expect_download() as event:
            p.click('#downloadTest')
        host=Path(event.value.path()).read_text('utf8')
        if output:
            (output/(mode+'.txt')).write_text(code,encoding='utf8')
        if mode=='element':
            host=host.replace('</body>','<sujiao-calculator tool="C03" width="320"></sujiao-calculator></body>')
        p.goto('https://customer.test/')
        frame=p.locator('iframe').first
        expect(frame.content_frame.locator('#revision')).to_contain_text('C06')
        expect(frame.content_frame.locator('#online')).to_be_visible()
        if mode=='element':
            p.wait_for_function("Array.from(document.querySelectorAll('sujiao-calculator')).every(e=>e.shadowRoot.querySelector('iframe').height!=='760')")
            other=p.locator('iframe').nth(1)
            expect(other.content_frame.locator('#revision')).to_contain_text('C03')
            height=frame.get_attribute('height')
            frame.content_frame.locator('#review summary').click()
            expect(frame).not_to_have_attribute('height',height)
            p.locator('sujiao-calculator').first.evaluate("el=>el.setAttribute('tool','C04')")
            expect(frame.content_frame.locator('#revision')).to_contain_text('C04')
            assert other.get_attribute('width')=='320'
        p.goto(share)
    assert not errors,errors
    print('PASS configuration link, 4 integration formats, HTML downloads, multi-instance resize and updates')
    browser.close()
