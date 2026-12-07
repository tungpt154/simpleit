"""SEC-07: JWT (JWS compact, HS256) bang Python stdlib, khoa GIA.
Chay: python3 demo.py   (chi stdlib: base64, hashlib, hmac, json)
Chi minh hoa kiem tra (verify). KHONG tao token gia de vuot xac thuc.
Phan code tren hinh nam trong snippet.py (<= 27 ky tu/dong); demo.py import no."""
import base64, json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import snippet as S
from snippet import make, verify
unb64, b64 = S.dec, S.enc

print("Python", sys.version.split()[0])
assert max(len(l) for l in open(os.path.join(HERE, "snippet.py")).read().splitlines()) <= 27
assert len(S.KEY) >= 32           # RFC 7518 3.2: khoa >= 256 bit voi HS256

payload = {"sub": "42", "role": "user", "exp": 2000000000}
tok = make(payload)
print("\n[1] token:", tok)
parts = tok.split(".")
assert len(parts) == 3                              # header.payload.signature
assert all("=" not in p and "+" not in p and "/" not in p for p in parts)  # base64url, khong padding

# 2. Doc payload KHONG can khoa: chi giai base64url
head = json.loads(unb64(parts[0])); body = json.loads(unb64(parts[1]))
print("[2] header :", head)
print("[2] payload:", body, "<- doc duoc ma khong can khoa")
assert head == {"alg": "HS256", "typ": "JWT"} and body == payload

# 3. verify dung -> True (now < exp)
NOW = 1900000000
assert verify(tok, NOW) is True
print("[3] verify(token goc, chua het han) =", verify(tok, NOW))

# 4. Sua payload (dang ban doc duoc) giu nguyen signature -> False
evil = dict(payload, role="admin")
tampered = ".".join([parts[0], b64(json.dumps(evil).encode()), parts[2]])
assert tampered != tok
print("[4] verify(payload bi sua)           =", verify(tampered, NOW))
assert verify(tampered, NOW) is False
# sua 1 ky tu cua payload
p = parts[1]; c = "A" if p[5] != "A" else "B"
one = ".".join([parts[0], p[:5] + c + p[6:], parts[2]])
assert verify(one, NOW) is False
print("[4] verify(doi 1 ky tu payload)      =", verify(one, NOW))

# 5. Het han: exp <= now -> False (du chu ky dung)
print("[5] verify(token goc, da het han)    =", verify(tok, 2000000001))
assert verify(tok, 2000000001) is False
assert verify(tok, 2000000000) is False       # RFC 7519: now phai TRUOC exp

# 6. Signature chi chung minh toan ven/nguon goc, khong che giau noi dung
assert b"admin" not in base64.urlsafe_b64decode(parts[2] + "==")
assert body["role"] == "user"

# 7. Chu ky khac khi khoa khac
S.KEY, old = b"x" * 32, S.KEY
assert verify(tok, NOW) is False
S.KEY = old
print("[6] verify(khoa khac)                = False")

import hashlib, hmac
# 8. Vector kiem thu cua OWASP/jwt.io (khoa 'your-256-bit-secret' - khoa cong khai trong tai lieu)

msg = ("eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9."
       "eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiYWRtaW4iOnRydWUsImlhdCI6MTUxNjIzOTAyMn0")
sig = b64(hmac.new(b"a-string-secret-at-least-256-bits-long", msg.encode(), hashlib.sha256).digest())
print("[7] sig vector jwt.io:", sig)
assert sig == "KMUFsIDTnFmyG3nMiGM6H9FNFUROf3wh7SmqJp-QV30", "vector khop OWASP/jwt.io"
print("\nALL ASSERTS PASSED")
