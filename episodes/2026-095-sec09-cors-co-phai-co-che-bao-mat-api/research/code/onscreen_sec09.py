import threading as t
import http.server as s
import urllib.request as u
A = "http://app.example"
B = "http://other.example"
class H(
  s.BaseHTTPRequestHandler
):
  def do_GET(x):
    x.send_response(200)
    x.send_header(
      "Access-Control-"
      "Allow-Origin", A)
    x.end_headers()
    x.wfile.write(b"{}")
  def log_message(*a): pass
S = s.HTTPServer(
  ("", 0), H)
t.Thread(
  target=S.serve_forever,
  daemon=True).start()
q = u.Request(
  "http://127.0.0.1:%d"
  % S.server_port,
  headers={"Origin": B})
d = u.urlopen(q).read()
print(d)
assert d == b"{}"
S.shutdown()
