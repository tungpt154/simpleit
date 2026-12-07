"""SEC-09: CORS la viec cua trinh duyet, khong phai cua server/curl.
Chay: python3 demo.py   (chi dung stdlib; server local cong ngau nhien, du lieu gia)
"""
import json
import sys
import threading
import urllib.error
import urllib.request
from http.server import BaseHTTPRequestHandler, HTTPServer

ALLOWED = "http://app.example"      # origin duoc phep (ten mien danh cho tai lieu)
EVIL = "http://other.example"       # origin khac
TOKEN = "demo-token-123"            # token gia
received = []                       # server ghi lai moi request toi noi


class Handler(BaseHTTPRequestHandler):
    def log_message(self, *args):   # tat log mac dinh
        pass

    def _send(self, code, body):
        data = json.dumps(body).encode()
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Access-Control-Allow-Origin", ALLOWED)
        self.send_header("Vary", "Origin")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_GET(self):
        received.append(("GET", self.path, self.headers.get("Origin")))
        if self.path == "/public":
            self._send(200, {"data": "du lieu gia"})
        elif self.headers.get("Authorization") == "Bearer " + TOKEN:
            self._send(200, {"data": "du lieu rieng (gia)"})
        else:
            self._send(401, {"error": "can dang nhap"})

    def do_POST(self):
        n = int(self.headers.get("Content-Length", 0))
        self.rfile.read(n)
        received.append(("POST", self.path, self.headers.get("Origin")))
        self._send(200, {"done": True})


def browser_exposes(request_origin, acao, with_credentials=False):
    """MO PHONG (khong phai trinh duyet that) cua 'CORS check' trong Fetch Standard 4.10:
    thieu header -> that bai; '*' chi hop le khi khong co credentials;
    nguoc lai gia tri phai bang dung origin cua request."""
    if acao is None:
        return False
    if acao == "*" and not with_credentials:
        return True
    return acao == request_origin


def needs_preflight(method, header_names=(), content_type=None):
    """MO PHONG dieu kien 'simple request' (MDN CORS; Fetch Standard):
    method GET/HEAD/POST; chi header safelisted; Content-Type chi 3 loai."""
    safe_methods = {"GET", "HEAD", "POST"}
    safe_headers = {"accept", "accept-language", "content-language", "content-type", "range"}
    safe_types = {"application/x-www-form-urlencoded", "multipart/form-data", "text/plain"}
    if method.upper() not in safe_methods:
        return True
    if any(h.lower() not in safe_headers for h in header_names):
        return True
    if content_type and content_type.split(";")[0].strip().lower() not in safe_types:
        return True
    return False


def call(url, method="GET", headers=None, body=None):
    req = urllib.request.Request(url, data=body, method=method, headers=headers or {})
    try:
        with urllib.request.urlopen(req) as r:
            return r.status, dict(r.headers), json.loads(r.read())
    except urllib.error.HTTPError as e:
        return e.code, dict(e.headers), json.loads(e.read())


server = HTTPServer(("127.0.0.1", 0), Handler)       # cong 0 = he dieu hanh chon ngau nhien
port = server.server_address[1]
threading.Thread(target=server.serve_forever, daemon=True).start()
base = f"http://127.0.0.1:{port}"
print("Python", sys.version.split()[0], "| server local, cong ngau nhien (khac moi lan chay)")

# 1. Client khong phai trinh duyet, gui Origin cua "trang la": van doc duoc response
status, hdrs, body = call(base + "/public", headers={"Origin": EVIL})
print(f"\n[1] urllib voi Origin={EVIL}: status={status}, doc duoc body={body}")
print(f"    server tra Access-Control-Allow-Origin = {hdrs['Access-Control-Allow-Origin']}")
assert status == 200 and body == {"data": "du lieu gia"}
assert hdrs["Access-Control-Allow-Origin"] == ALLOWED != EVIL
assert received[-1] == ("GET", "/public", EVIL)      # request DA toi server

# 2. Trinh duyet (mo phong): cung response nhung JS cua EVIL khong duoc doc
ok_evil = browser_exposes(EVIL, hdrs["Access-Control-Allow-Origin"])
ok_app = browser_exposes(ALLOWED, hdrs["Access-Control-Allow-Origin"])
print(f"[2] mo phong trinh duyet: JS tu {EVIL} doc duoc? {ok_evil} | tu {ALLOWED}? {ok_app}")
assert ok_evil is False and ok_app is True

# 3. Simple request co tac dung phu: server van xu ly du trinh duyet se chan viec DOC ket qua
before = len(received)
status, hdrs, body = call(base + "/transfer", "POST", {"Origin": EVIL, "Content-Type": "text/plain"}, b"ping")
print(f"[3] POST text/plain tu {EVIL}: server da nhan va xu ly (status={status}, +{len(received) - before} request ghi nhan)")
assert status == 200 and len(received) == before + 1 and received[-1][0] == "POST"
assert needs_preflight("POST", ["Content-Type"], "text/plain") is False       # simple -> khong preflight
assert needs_preflight("POST", ["Content-Type"], "application/json") is True   # JSON -> preflight
assert needs_preflight("PUT") is True and needs_preflight("DELETE") is True
assert needs_preflight("GET", ["Authorization"]) is True                       # header khong safelisted
assert needs_preflight("GET", ["Accept"]) is False
print("[3] needs_preflight (mo phong theo MDN/Fetch): POST text/plain=False, POST application/json=True, "
      "PUT=True, GET+Authorization=True, GET+Accept=False")

# 4. CORS khong thay xac thuc: endpoint rieng van tra 401 neu thieu token, bat ke header CORS
status, hdrs, body = call(base + "/private", headers={"Origin": ALLOWED})
print(f"[4] /private khong token, dung Origin duoc phep: status={status}, body={body}")
assert status == 401
status, _, body = call(base + "/private", headers={"Authorization": "Bearer " + TOKEN})
print(f"[4] /private co token, KHONG gui Origin: status={status}, body={body}")
assert status == 200

# 5. Quy tac credentials: '*' khong dung duoc khi co credentials
assert browser_exposes(ALLOWED, "*", with_credentials=False) is True
assert browser_exposes(ALLOWED, "*", with_credentials=True) is False
assert browser_exposes(ALLOWED, ALLOWED, with_credentials=True) is True
print("[5] '*' + credentials -> trinh duyet khong cho JS doc (mo phong); origin cu the + credentials -> duoc")

server.shutdown()
print("\nALL ASSERTS PASSED")
