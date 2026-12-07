"""SEC-06: hash (SHA-256) vs encryption (Fernet) vs Base64 (encoding).
Chay: python3 demo.py   (can: pip install cryptography; stdlib cho phan hash/base64)
"""
import base64
import hashlib
import sys

import cryptography
from cryptography.fernet import Fernet, InvalidToken

print("Python", sys.version.split()[0], "| cryptography", cryptography.__version__)

# ---- 1. HASH: SHA-256 ----
msg = b"hello"
h1 = hashlib.sha256(msg).hexdigest()
h2 = hashlib.sha256(msg).hexdigest()
h3 = hashlib.sha256(b"hellp").hexdigest()          # doi 1 ky tu
h_long = hashlib.sha256(b"x" * 1_000_000).hexdigest()  # dau vao dai

print("\n[HASH] sha256('hello') =", h1)
print("[HASH] sha256('hellp') =", h3)
print("[HASH] sha256(1 trieu 'x') =", h_long)
assert h1 == h2                                   # tat dinh
assert h1 != h3                                   # doi 1 ky tu -> khac
assert len(h1) == len(h3) == len(h_long) == 64    # 64 hex = 256 bit, co dinh
assert hashlib.sha256(msg).digest_size == 32      # 32 byte
diff = sum(a != b for a, b in zip(h1, h3))
print(f"[HASH] so ky tu hex khac nhau giua hai ket qua: {diff}/64")
# hashlib khong co ham 'giai hash' / unhash
assert not any(n in dir(hashlib) for n in ("unhash", "reverse", "decrypt"))
# Kiem tra khop = bam lai roi so sanh (khong can bien nguoc)
stored = hashlib.sha256(b"hello").hexdigest()
assert hashlib.sha256(b"hello").hexdigest() == stored
assert hashlib.sha256(b"Hello").hexdigest() != stored
print("[HASH] kiem tra khop: bam lai input roi so sanh -> OK")
# Vector kiem thu chuan (FIPS 180-4 / NIST example 'abc')
assert hashlib.sha256(b"abc").hexdigest() == \
    "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad"
print("[HASH] sha256('abc') khop vector chuan")

# ---- 2. ENCRYPTION: Fernet (thu vien thu ba) ----
key = Fernet.generate_key()
f = Fernet(key)
plain = b"hello"
token = f.encrypt(plain)
token2 = f.encrypt(plain)
print("\n[ENC] token (rut gon):", token[:30].decode() + "...")
assert f.decrypt(token) == plain                  # co khoa -> lay lai ban goc
assert token != token2                            # cung input, moi lan ma hoa khac nhau
assert f.decrypt(token2) == plain
other = Fernet(Fernet.generate_key())
try:
    other.decrypt(token)
    raise AssertionError("khong duoc giai ma duoc bang khoa khac")
except InvalidToken:
    print("[ENC] sai khoa -> InvalidToken")
print("[ENC] dung khoa -> lay lai:", f.decrypt(token).decode())

# ---- 3. BASE64: encoding, khong co khoa ----
b64 = base64.b64encode(b"hello")
print("\n[B64] base64('hello') =", b64.decode())
assert base64.b64decode(b64) == b"hello"          # ai cung giai duoc, khong can khoa
print("[B64] giai ma khong can khoa:", base64.b64decode(b64).decode())

print("\nALL ASSERTS PASSED")
