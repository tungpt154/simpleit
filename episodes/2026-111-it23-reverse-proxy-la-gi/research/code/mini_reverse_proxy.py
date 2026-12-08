"""Reverse proxy toi thieu (MINH HOA, khong phai production).
Chi dung thu vien chuan Python 3, chi lang nghe 127.0.0.1, port do he dieu hanh chon.
Hai backend gia: /app/... -> backend A, /api/... -> backend B (cat tien to duong dan).
"""
import json
import threading
import urllib.error
import urllib.request
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

HOST = "127.0.0.1"


def make_backend(name):
    class Backend(BaseHTTPRequestHandler):
        def do_GET(self):
            body = json.dumps({
                "backend": name,
                "path_seen": self.path,
                "x_forwarded_for": self.headers.get("X-Forwarded-For"),
                "client_addr_seen": self.client_address[0],
            }).encode()
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)

        def log_message(self, *a):
            pass
    return ThreadingHTTPServer((HOST, 0), Backend)


def make_proxy(routes):
    """routes: {tien_to_duong_dan: 'http://127.0.0.1:port'}"""
    class Proxy(BaseHTTPRequestHandler):
        def do_GET(self):
            for prefix, upstream in routes.items():
                if self.path == prefix or self.path.startswith(prefix + "/"):
                    rest = self.path[len(prefix):] or "/"
                    break
            else:
                self.send_error(404, "no route")
                return
            req = urllib.request.Request(upstream + rest)
            prior = self.headers.get("X-Forwarded-For")
            me = self.client_address[0]
            req.add_header("X-Forwarded-For", f"{prior}, {me}" if prior else me)
            try:
                with urllib.request.urlopen(req, timeout=5) as r:
                    status, body, ctype = r.status, r.read(), r.headers.get("Content-Type")
            except (urllib.error.URLError, OSError):
                self.send_error(502, "backend unreachable")
                return
            self.send_response(status)
            self.send_header("Content-Type", ctype or "application/octet-stream")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)

        def log_message(self, *a):
            pass
    return ThreadingHTTPServer((HOST, 0), Proxy)


def start(server):
    t = threading.Thread(target=server.serve_forever, daemon=True)
    t.start()
    return t


def get(url, headers=None):
    req = urllib.request.Request(url, headers=headers or {})
    try:
        with urllib.request.urlopen(req, timeout=5) as r:
            return r.status, r.read()
    except urllib.error.HTTPError as e:
        return e.code, e.read()


def main():
    a, b = make_backend("A"), make_backend("B")
    servers = [a, b]
    threads = [start(a), start(b)]
    proxy = None
    try:
        routes = {"/app": f"http://{HOST}:{a.server_port}",
                  "/api": f"http://{HOST}:{b.server_port}"}
        proxy = make_proxy(routes)
        servers.append(proxy)
        threads.append(start(proxy))
        base = f"http://{HOST}:{proxy.server_port}"

        s, body = get(base + "/app/home?x=1")
        r1 = json.loads(body)
        print("GET /app/home?x=1  ->", s, r1)
        assert s == 200 and r1["backend"] == "A" and r1["path_seen"] == "/home?x=1"

        s, body = get(base + "/api/users")
        r2 = json.loads(body)
        print("GET /api/users     ->", s, r2)
        assert s == 200 and r2["backend"] == "B" and r2["path_seen"] == "/users"

        # Backend thay dia chi proxy lam "client"; IP goc chi co trong header
        assert r1["client_addr_seen"] == HOST
        assert r1["x_forwarded_for"] == HOST

        # Client tu khai X-Forwarded-For gia: proxy chi NOI THEM, gia tri dau khong dang tin
        s, body = get(base + "/app/", {"X-Forwarded-For": "203.0.113.9"})
        r3 = json.loads(body)
        print("XFF gia            ->", r3["x_forwarded_for"])
        assert r3["x_forwarded_for"] == f"203.0.113.9, {HOST}"

        s, _ = get(base + "/khong-co")
        print("GET /khong-co      ->", s)
        assert s == 404

        # Client chi biet cong cua proxy, khong biet cong backend
        assert proxy.server_port not in (a.server_port, b.server_port)

        # Backend chet -> proxy tra 502
        b.shutdown(); b.server_close()
        s, _ = get(base + "/api/users")
        print("backend B tat      ->", s)
        assert s == 502
        print("OK: tat ca assert deu dung")
    finally:
        for sv in servers:
            try:
                sv.shutdown()
            except Exception:
                pass
            sv.server_close()
        for t in threads:
            t.join(timeout=5)
            assert not t.is_alive()


if __name__ == "__main__":
    main()
