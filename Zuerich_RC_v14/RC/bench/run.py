"""Optional local test. No Python or Playwright dependency in the simulator."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import argparse, threading, json
from playwright.sync_api import sync_playwright

here = Path(__file__).resolve().parent
cli = argparse.ArgumentParser()
cli.add_argument('--root', type=Path, default=here.parent)
cli.add_argument('--software', action='store_true')
cli.add_argument('--out', default='flight-results.json')
cli.add_argument('--width', type=int, default=860)
cli.add_argument('--height', type=int, default=540)
args = cli.parse_args()
server = ThreadingHTTPServer(('127.0.0.1', 0), partial(SimpleHTTPRequestHandler,directory=str(args.root)))
threading.Thread(target=server.serve_forever,daemon=True).start()
flags = ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'] if args.software else []
results={}
with sync_playwright() as api:
    browser=api.chromium.launch(args=flags)
    page=browser.new_page(viewport=dict(width=args.width,height=args.height))
    page.on('pageerror',lambda e:print(e))
    page.add_init_script(path=here/'probe.js')
    page.goto(f'http://127.0.0.1:{server.server_port}')
    page.wait_for_function('typeof pilot==="function" && loaded && outer?.ready && plane?.ready && grids.length===2',timeout=120000)
    page.keyboard.press('m')
    page.keyboard.press('m')
    results['device']=page.evaluate("""()=>{const gl=s.context._gl,ext=gl.getExtension('WEBGL_debug_renderer_info');return ext?gl.getParameter(ext.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER)}""")
    for mode in ['chase','cockpit']:
        r=page.evaluate((here/'route.js').read_text(),mode)
        results[mode]=r
        print(mode, {k:v for k,v in r.items() if k!='rows'})
    browser.close()
server.shutdown()
Path(args.out).write_text(json.dumps(results,indent=2))
