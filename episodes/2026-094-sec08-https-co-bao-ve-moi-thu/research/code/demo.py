"""SEC-08 demo: HTTPS bao ve duong truyen, khong sua loi ung dung.
Hoan toan local (127.0.0.1), chung chi tu ky tao bang openssl CLI luc chay.
Khong chan/giai ma luu luong cua ai khac. Chi stdlib + openssl CLI.
"""
import html, os, socket, ssl, subprocess, sys, tempfile, threading

print("Python", sys.version.split()[0], "|", ssl.OPENSSL_VERSION,
      "| HAS_TLSv1_3 =", ssl.HAS_TLSv1_3)

tmp = tempfile.mkdtemp(prefix="sec08-")
cert, key = os.path.join(tmp, "cert.pem"), os.path.join(tmp, "key.pem")
subprocess.run(
    ["openssl", "req", "-x509", "-newkey", "rsa:2048", "-nodes",
     "-keyout", key, "-out", cert, "-days", "1", "-subj", "/CN=localhost",
     "-addext", "subjectAltName=DNS:localhost"],
    check=True, capture_output=True)

seen_by_server = []  # server thay request o dang ro (sau khi TLS giai ma)

def app(query):
    # ung dung "co loi" (do choi): phan chieu input vao HTML, KHONG escape
    return "<p>Hello " + query + "</p>"

def serve(srv_ctx, lsock, n):
    for _ in range(n):
        conn, _ = lsock.accept()
        try:
            with srv_ctx.wrap_socket(conn, server_side=True) as t:
                req = t.recv(4096).decode()
                seen_by_server.append(req.split("\r\n")[0])
                path = req.split(" ")[1]
                q = path.split("name=", 1)[1] if "name=" in path else ""
                body = app(q)
                t.sendall(("HTTP/1.1 200 OK\r\nContent-Length: %d\r\n"
                           "Connection: close\r\n\r\n%s" % (len(body), body)).encode())
        except ssl.SSLError:
            pass  # client tu choi chung chi -> handshake that bai
        finally:
            conn.close()

srv_ctx = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
srv_ctx.load_cert_chain(cert, key)
lsock = socket.socket()
lsock.bind(("127.0.0.1", 0))
lsock.listen(5)
port = lsock.getsockname()[1]
th = threading.Thread(target=serve, args=(srv_ctx, lsock, 3), daemon=True)
th.start()

def connect(ctx, hostname):
    raw = socket.create_connection(("127.0.0.1", port), timeout=5)
    return ctx.wrap_socket(raw, server_hostname=hostname)

# 1) Mac dinh: chung chi tu ky khong nam trong danh sach tin cay -> tu choi
try:
    connect(ssl.create_default_context(), "localhost")
    raise AssertionError("expected verify failure")
except ssl.SSLCertVerificationError as e:
    print("1) default context ->", type(e).__name__, "|", e.verify_message)

# 2) Tin chung chi nay, nhung ten khong khop -> van tu choi (check_hostname)
good = ssl.create_default_context(cafile=cert)
try:
    connect(good, "example.invalid")
    raise AssertionError("expected hostname mismatch")
except ssl.SSLCertVerificationError as e:
    print("2) wrong hostname  ->", type(e).__name__, "|", e.verify_message)

# 3) Tin chung chi + dung ten -> ket noi duoc bao ve
tls = connect(good, "localhost")
ver, cipher = tls.version(), tls.cipher()[0]
peer = tls.getpeercert()
subject = dict(x[0] for x in peer["subject"])
print("3) connected: version =", ver, "| cipher =", cipher)
print("   raw subject  =", peer["subject"])
print("   cert subject =", subject, "| SAN =", peer["subjectAltName"])
assert ver in ("TLSv1.2", "TLSv1.3")
assert subject["commonName"] == "localhost"

payload = "<b>hi</b>"  # input vo hai, chi de thay no bi phan chieu nguyen van
tls.sendall(("GET /?name=%s HTTP/1.1\r\nHost: localhost\r\n\r\n" % payload).encode())
resp = b""
while True:
    chunk = tls.recv(4096)
    if not chunk:
        break
    resp += chunk
tls.close()
body = resp.decode().split("\r\n\r\n", 1)[1]
print("   response body =", body)
print("   server saw    =", seen_by_server[0])

# Ket luan co assert
assert body == "<p>Hello <b>hi</b></p>"            # TLS khong escape ho ung dung
assert payload in seen_by_server[0]                # server thay du lieu dang ro
fixed = "<p>Hello " + html.escape(payload) + "</p>"
print("   fixed (html.escape) =", fixed)
assert fixed == "<p>Hello &lt;b&gt;hi&lt;/b&gt;</p>"

th.join(timeout=5)
print("ALL ASSERTS PASSED")
