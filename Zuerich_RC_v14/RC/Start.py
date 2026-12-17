from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
import os,webbrowser
os.chdir(os.path.dirname(os.path.abspath(__file__)))
with ThreadingHTTPServer(('127.0.0.1',48165),SimpleHTTPRequestHandler) as server:
 url='http://127.0.0.1:%s/'%server.server_port
 print(url)
 webbrowser.open(url)
 server.serve_forever()
