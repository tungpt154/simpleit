"""So sanh goi ham trong tien trinh vs goi HTTP qua loopback (cung may).
Chi dung thu vien chuan Python 3. So do chi mang tinh minh hoa cung may,
KHONG phai do tre mang that (khong co mang vat ly, khong co TLS, khong co service khac)."""
import http.client, json, platform, statistics, sys, threading, time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

def add(a, b):
    return a + b

class H(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"
    def do_GET(self):
        a, b = map(int, self.path.strip("/").split("/"))
        body = json.dumps({"result": add(a, b)}).encode()
        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)
    def log_message(self, *a): pass

def bench(fn, n):
    ts = []
    for _ in range(n):
        t = time.perf_counter_ns(); fn(); ts.append(time.perf_counter_ns() - t)
    return ts

def main(n=2000, runs=5):
    srv = ThreadingHTTPServer(("127.0.0.1", 0), H)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    conn = http.client.HTTPConnection("127.0.0.1", srv.server_address[1])
    def remote():
        conn.request("GET", "/1/2"); r = conn.getresponse()
        assert json.loads(r.read())["result"] == 3
    def local():
        assert add(1, 2) == 3
    remote()  # khoi dong
    print(f"Python {sys.version.split()[0]} | {platform.platform()} | {platform.machine()}")
    print(f"{n} loi goi moi lan, {runs} lan; don vi: micro giay, trung vi moi lan chay")
    lm, rm = [], []
    for i in range(runs):
        l = statistics.median(bench(local, n)) / 1000
        r = statistics.median(bench(remote, n)) / 1000
        lm.append(l); rm.append(r)
        print(f"lan {i+1}: ham={l:.3f} us | http loopback={r:.1f} us | ti le ~ {r/l:.0f}x")
    print(f"trung vi qua cac lan: ham={statistics.median(lm):.3f} us, http loopback={statistics.median(rm):.1f} us")
    srv.shutdown()

if __name__ == "__main__":
    main()
