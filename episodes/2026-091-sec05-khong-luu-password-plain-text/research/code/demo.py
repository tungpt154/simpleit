"""Demo giao duc: DB gia trong bo nho, luu mat khau o hai che do.
Toan bo du lieu la gia dinh (user alice/bob, mat khau mau). Khong bao khoa.
Python >= 3.6 (secrets 3.6; hashlib.pbkdf2_hmac 3.4)."""
import hashlib
import hmac
import secrets

ITER = 600_000  # OWASP: PBKDF2-HMAC-SHA256 600,000 (doi chieu 2026-12-07)


def hash_pw(password, salt=None):
    salt = salt if salt is not None else secrets.token_bytes(16)
    dk = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), salt, ITER)
    return salt, dk


def verify(password, salt, stored):
    _, dk = hash_pw(password, salt)
    return hmac.compare_digest(dk, stored)


# --- Che do 1: plain text (KHONG LAM THE NAY) ---
plain_db = {"alice": "Summer2026!", "bob": "Summer2026!"}
print("DB plain text:")
for u, p in plain_db.items():
    print(f"  {u:6} | {p}")

# --- Che do 2: salt + hash cham ---
hashed_db = {}
for u, p in plain_db.items():
    s, h = hash_pw(p)
    hashed_db[u] = (s, h)
print(f"DB salt + hash (pbkdf2-sha256, {ITER} lan lap):")
for u, (s, h) in hashed_db.items():
    print(f"  {u:6} | salt={s.hex()[:8]}... | hash={h.hex()[:16]}...")

# --- assert ---
for u, p in plain_db.items():
    assert verify(p, *hashed_db[u]), "dung mat khau phai pass"
    assert not verify(p + "x", *hashed_db[u]), "sai mat khau phai fail"
assert plain_db["alice"] == plain_db["bob"]          # cung mat khau
assert hashed_db["alice"][0] != hashed_db["bob"][0]  # salt khac nhau
assert hashed_db["alice"][1] != hashed_db["bob"][1]  # hash khac nhau
# cung salt + cung mat khau -> cung hash (xac dinh), nen salt khac moi tao khac biet
s0 = hashed_db["alice"][0]
assert hash_pw("Summer2026!", s0)[1] == hashed_db["alice"][1]
# DB hash khong chua mat khau goc
assert all(plain_db["alice"].encode() not in s + h for s, h in hashed_db.values())
print("OK: dung/sai mat khau, 2 user cung mat khau -> salt va hash khac nhau")

# --- scrypt (tuy chon): can Python >= 3.6 build voi OpenSSL >= 1.1 ---
if hasattr(hashlib, "scrypt"):
    s = secrets.token_bytes(16)
    # OWASP: N=2^17, r=8, p=1 can ~128 MiB -> phai nang maxmem (mac dinh 32 MiB)
    try:
        hashlib.scrypt(b"x", salt=s, n=2**17, r=8, p=1)
        raise SystemExit("ky vong ValueError voi maxmem mac dinh")
    except ValueError as e:
        print("scrypt N=2^17 voi maxmem mac dinh -> ValueError:", e)
    k1 = hashlib.scrypt(b"Summer2026!", salt=s, n=2**17, r=8, p=1, maxmem=256 * 1024 * 1024)
    k2 = hashlib.scrypt(b"Summer2026!", salt=s, n=2**17, r=8, p=1, maxmem=256 * 1024 * 1024)
    assert k1 == k2 and len(k1) == 64
    print("scrypt OK (N=2^17, r=8, p=1, maxmem=256MiB):", k1.hex()[:16] + "...")
else:
    print("hashlib.scrypt KHONG co tren build Python nay (LibreSSL/khong co OpenSSL 1.1+)")
