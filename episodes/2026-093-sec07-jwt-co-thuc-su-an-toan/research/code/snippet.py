import base64 as b
import hashlib as H
import hmac, json

E = b.urlsafe_b64encode
D = b.urlsafe_b64decode
KEY = b"fake-lab-key-" * 3

def enc(x):
  x = E(x).rstrip(b"=")
  return x.decode()

def dec(s):
  s += "=" * (-len(s) % 4)
  return D(s)

def sign(msg):
  m = hmac.new(
    KEY, msg.encode(),
    H.sha256)
  return enc(m.digest())

def j(d):
  return enc(
    json.dumps(d).encode())

def make(claims):
  h = {"alg": "HS256",
       "typ": "JWT"}
  m = j(h) + "."
  m += j(claims)
  return m + "." + sign(m)

def verify(tok, now):
  h, p, s = tok.split(".")
  want = sign(h + "." + p)
  ok = hmac.compare_digest(
    want, s)
  if not ok:
    return False
  c = json.loads(dec(p))
  return c["exp"] > now
