"""Snippet tren hinh (moi dong <= 27 ky tu). Moi gia tri lay tu output.txt, khong go tay.
Phu cac dong code/chu-code cua nhip 1, 3, 5, 7 (v1.1). Ten bien khop demo.py: tls, peer, payload."""
LINES = [
    # nhip 1
    "tls.version()",
    "# 'TLSv1.2'",
    "<p>Hello <b>hi</b></p>",
    # nhip 3
    "peer = tls.getpeercert()",
    'peer["subject"]',
    "# commonName: localhost",
    "Hostname mismatch,",
    "certificate is not valid",
    "for 'example.invalid'.",
    # nhip 5
    "# server nhận được:",
    "# GET /?name=<b>hi</b>",
    "# (đã giải mã, dạng rõ)",
    # nhip 7
    "html.escape(payload)",
    "# &lt;b&gt;hi&lt;/b&gt;",
]
out = open(__file__.rsplit("/", 1)[0] + "/output.txt", encoding="utf8").read()
for ln in LINES:
    assert len(ln) <= 27, (len(ln), ln)
assert "version = TLSv1.2" in out
assert "response body = <p>Hello <b>hi</b></p>" in out
assert "{'commonName': 'localhost'}" in out
assert "Hostname mismatch, certificate is not valid for 'example.invalid'." in out
assert "server saw    = GET /?name=<b>hi</b> HTTP/1.1" in out
assert "fixed (html.escape)" in out and "&lt;b&gt;hi&lt;/b&gt;" in out
print("max line length =", max(len(x) for x in LINES), "- OK")
