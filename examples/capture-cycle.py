"""Capture the working C06 calculator. Requires Playwright, Chrome and ffmpeg."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import subprocess, sys, tempfile

out=Path(sys.argv[1])
out.mkdir(parents=True,exist_ok=True)
with tempfile.TemporaryDirectory() as tmp, sync_playwright() as pw:
    browser=pw.chromium.launch(channel='chrome')
    page=browser.new_page(viewport={'width':800,'height':400},reduced_motion='reduce')
    page.goto(Path('demo.html').resolve().as_uri()+'?tool=C06&lang=en')
    page.wait_for_selector('#study')
    page.evaluate("""()=>{
      const card=document.createElement('article')
      card.innerHTML='<div class="top">SuJiao Mold <span>C06 &nbsp; / &nbsp; INJECTION MOLDING</span></div><h1>When does the screw recover?</h1><div id="capture"><div id="timing"></div><div id="readout"><strong id="setting"></strong></div></div><footer>Illustrative cycle · Estimates only <b>sujiaomoju.com</b></footer>'
      document.body.append(card)
      card.querySelector('#timing').append(document.getElementById('study'))
      card.querySelector('#readout').append(document.getElementById('results'))
    }""")
    page.add_style_tag(content="""
    article{position:fixed;inset:0;background:#f1f6fb;color:#102b47;padding:21px 30px;z-index:9999;font:16px Arial}
    .top,article footer{display:flex;justify-content:space-between;align-items:center}
    .top{font-weight:bold;font-size:22px}.top span{font:600 14px monospace;color:#1163ab}
    article h1{font:bold 32px Arial;margin:14px 0 19px}
    #capture{display:grid;grid-template-columns:1.25fr 1fr;gap:15px}
    #study,#readout{margin:0;height:212px;border-radius:12px;padding:16px;background:#102b47}
    #study p{font:bold 17px Arial;margin:9px 0}#study button{display:none}
    #readout{background:white;border:1px solid #c5d6ea}
    #setting{display:block;font-size:19px;color:#07599f;margin:3px 0 14px}
    article .line{font-size:15px;padding:9px 0}article .line b{font-size:19px}
    article footer{font-size:14px;margin:16px 0;padding:0;color:#415b72}
    """)
    for mode in range(2):
        page.evaluate("""on=>{
          const box=document.querySelector('[name=overlap]')
          box.checked=on
          box.dispatchEvent(new Event('input'))
          document.querySelector('#setting').textContent=on?'Recovery during cooling':'Recovery after cooling'
        }""",mode==0)
        print(page.inner_text('#results'))
        for i in range(40):
            page.evaluate('f=>{clock=f;paint(0)}',i/40)
            page.screenshot(path=Path(tmp)/f'{mode*40+i:03}.png')
    browser.close()
    subprocess.run(['ffmpeg','-v','error','-y','-framerate','10','-i',str(Path(tmp)/'%03d.png'),'-filter_complex','split[a][b];[a]palettegen=max_colors=96[p];[b][p]paletteuse=dither=none','-loop','0',str(out/'cycle-review.gif')],check=True)
    (out/'preview.png').write_bytes((Path(tmp)/'037.png').read_bytes())
