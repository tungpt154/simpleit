# ASCII only. Gia dinh: moi nut = 1 trang; fan-out F = so nhanh con toi da moi nut (GIA DINH, khong phai so cua san pham nao).
# Cay can bang day: F^h >= N  =>  h = so tang toi thieu (so trang phai doc tu goc toi la).

def levels(n, fanout):
    h, cap = 0, 1
    while cap < n:
        cap *= fanout
        h += 1
    return max(h, 1)

def ceil_log2(n):
    return (n - 1).bit_length()

SIZES = [1_000, 1_000_000, 1_000_000_000]
FANOUTS = [100, 500]

# kiem tra tay
assert levels(1_000_000, 100) == 3          # 100^3 = 1e6
assert levels(1_000_000, 500) == 3          # 500^2=250000 < 1e6 <= 500^3
assert levels(1_000_000_000, 100) == 5
assert levels(1_000_000_000, 500) == 4      # 500^3=1.25e8 < 1e9 <= 500^4
assert levels(1_000, 100) == 2
assert ceil_log2(1_000_000) == 20
assert ceil_log2(1_000_000_000) == 30
assert ceil_log2(1_000) == 10
# fan-out lon hon khong bao gio can nhieu tang hon
for n in SIZES:
    assert levels(n, 500) <= levels(n, 100) <= ceil_log2(n)

print("N | binary(F=2) | F=100 | F=500")
for n in SIZES:
    print(f"{n} | {ceil_log2(n)} | {levels(n,100)} | {levels(n,500)}")

# fan-out tu kich thuoc trang (GIA DINH: trang 8192 byte, moi muc = khoa 8 byte + con tro 8 byte)
page, entry = 8192, 16
f = page // entry
print("assumed fan-out from 8192-byte page / 16-byte entry:", f)
assert f == 512
print("levels for 1e9 keys at that fan-out:", levels(1_000_000_000, f))
assert levels(1_000_000_000, f) == 4
print("OK")
