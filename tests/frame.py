from playwright.sync_api import sync_playwright
import http.server,threading,functools
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k):super().__init__(*a,directory='out/web',**k)
    def do_GET(s):
        if s.path=='/':
            b=b'<body style="margin:0"><iframe id=f sandbox="allow-scripts allow-pointer-lock" style="border:0;width:100vw;height:100vh" src="/index.html"></iframe>';s.send_response(200);s.send_header('Content-Type','text/html');s.end_headers();s.wfile.write(b);return
        super().do_GET()
    def end_headers(s):
        if s.path.startswith('/index'):s.send_header('Content-Security-Policy',"default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval'; style-src 'unsafe-inline'; img-src data: blob:; font-src data:; connect-src 'none'")
        super().end_headers()
    def log_message(s,*a):pass
sv=http.server.ThreadingHTTPServer(('127.0.0.1',8126),H);threading.Thread(target=sv.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader'])
    for st in('lumbridge','falador','wilderness','godwars','fightcave'):
        g=b.new_page(viewport={'width':900,'height':560});er=[];req=[];g.on('pageerror',lambda e:er.append(str(e)[:200]));g.on('console',lambda m:er.append(m.text[:200]) if m.type=='error' else None);g.on('request',lambda r:req.append(r.url) if r.url.startswith('http') else None)
        g.goto('http://127.0.0.1:8126/');f=g.frames[1];f.wait_for_function("window.__g");f.click(f'[data-s={st}]');f.click('#play');f.wait_for_selector('#help:not([hidden])',timeout=60000);f.click('#helpok');f.wait_for_function("__g.G&&__g.G.t>1||/failed/.test(document.querySelector('#loadmsg').textContent)",timeout=60000);print(st,f.evaluate("[__g.mode,+__g.G.t.toFixed(1)]"),er[:3],len(req),'requests');g.close()
    b.close()
