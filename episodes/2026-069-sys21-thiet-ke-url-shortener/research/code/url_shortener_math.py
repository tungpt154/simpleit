#!/usr/bin/env python3
"""SYS-21 research code: base62, bang 62^n, mo phong va cham hash cat ngan.

Chi dung thu vien chuan Python 3. Chay: python3 url_shortener_math.py
Moi so in ra deu co assert; chuoi tren man hinh lay tu output nay.
"""
import hashlib
import random
import sys

# Quy uoc bang chu cai (thu tu la quy uoc, khong phai chuan): 0-9, a-z, A-Z
ALPHABET = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
BASE = len(ALPHABET)
assert BASE == 62 and len(set(ALPHABET)) == 62


def encode(n: int) -> str:
    """So nguyen >= 0 -> chuoi base62."""
    if n < 0:
        raise ValueError("n phai >= 0")
    if n == 0:
        return ALPHABET[0]
    out = []
    while n:
        n, r = divmod(n, BASE)
        out.append(ALPHABET[r])
    return "".join(reversed(out))


def decode(s: str) -> int:
    n = 0
    for ch in s:
        n = n * BASE + ALPHABET.index(ch)
    return n


def vn(n: int) -> str:
    """3521614606208 -> '3.521.614.606.208' (dau cham ngan cach hang nghin, kieu VN)."""
    return f"{n:,}".replace(",", ".")


def short_code_from_url(url: str, length: int) -> str:
    """Bam SHA-256 roi lay phan du cho 62**length -> ma dai dung `length` ky tu (dem 0 dau)."""
    h = int.from_bytes(hashlib.sha256(url.encode()).digest(), "big")
    return encode(h % BASE**length).rjust(length, ALPHABET[0])


def first_collision(length: int, rng: random.Random) -> int:
    """So URL da chen cho toi khi URL thu k trung ma voi URL truoc do (tra ve k)."""
    seen = set()
    salt = rng.getrandbits(64)
    k = 0
    while True:
        k += 1
        code = short_code_from_url(f"https://example.com/p/{salt}/{k}", length)
        if code in seen:
            return k
        seen.add(code)


def count_collisions(length: int, m: int, seed: int) -> int:
    """Chen m URL khac nhau; dem so URL bi trung ma voi mot URL da co."""
    rng = random.Random(seed)
    salt = rng.getrandbits(64)
    seen = set()
    dup = 0
    for k in range(m):
        code = short_code_from_url(f"https://example.com/p/{salt}/{k}", length)
        if code in seen:
            dup += 1
        else:
            seen.add(code)
    return dup


def main() -> None:
    # 1. base62 round trip va vi du hien thi
    print("== 1. Base62 (alphabet: " + ALPHABET + ")")
    for n in (0, 61, 62, 125, 3844, 2_009_215_674_938, 62**7 - 1):
        s = encode(n)
        assert decode(s) == n
        print(f"  {n} -> {s}")
    assert encode(61) == "Z" and encode(62) == "10" and encode(125) == "21"
    assert encode(62**7 - 1) == "ZZZZZZZ" and len(encode(62**7)) == 8
    ex = "aB3dE9x"
    print(f"  decode('{ex}') = {decode(ex)}  (<62^7 = {decode(ex) < 62**7})")
    assert encode(decode(ex)) == ex
    for i in range(2000):  # round trip ngau nhien co seed
        v = random.Random(i).randrange(0, 62**8)
        assert decode(encode(v)) == v

    # 2. bang 62^n
    print("== 2. Bang 62^n")
    expected = {1: 62, 2: 3844, 3: 238328, 4: 14776336, 5: 916132832,
                6: 56800235584, 7: 3521614606208, 8: 218340105584896}
    for n in range(1, 9):
        v = 62**n
        assert v == expected[n]
        print(f"  62^{n} = {vn(v)}")
    # ma 7 ky tu du cho 100 trieu link moi ngay trong bao nhieu nam? (so hoc thuan tuy, gia dinh)
    per_day = 100_000_000
    days = 62**7 / per_day
    print(f"  GIA DINH 100.000.000 ma moi/ngay, cap lan luot: 62^7 / {vn(per_day)} = "
          f"{days:.0f} ngay = {days/365:.1f} nam")
    assert round(days) == 35216 and abs(days / 365 - 96.5) < 0.1

    # 3. va cham hash cat ngan
    print("== 3. Mo phong va cham (SHA-256, lay du mod 62^n, URL = https://example.com/p/<salt>/<k>)")
    SEED = 2026
    # n=7 can ~2,3 trieu hash moi lan toi khi trung dau tien -> chi do n=4..6 (n=7 do theo luong URL co dinh o duoi)
    TRIALS_BY_N = {4: 200, 5: 100, 6: 20}
    print(f"  tham so: seed={SEED}, so lan chay={TRIALS_BY_N}, Python {sys.version.split()[0]}")
    for n, TRIALS in TRIALS_BY_N.items():
        N = 62**n
        rng = random.Random(SEED + n)
        ks = sorted(first_collision(n, rng) for _ in range(TRIALS))
        median = ks[TRIALS // 2]
        mean = sum(ks) / TRIALS
        # ly thuyet birthday: ~1.2533 * sqrt(N) la ky vong cua k dau tien trung
        theory = 1.2533 * N**0.5
        print(f"  n={n} (N={vn(N)}): trung vi URL den khi trung dau tien = {median}, "
              f"trung binh = {mean:.0f}, ly thuyet ~ {theory:.0f}")
        assert 0.5 * theory < mean < 1.7 * theory  # sai so mau

    # mo phong theo luong URL co dinh, n=7. So cap trung ky vong ~ M(M-1)/2N (xap xi Poisson)
    n = 7
    N = 62**n
    for M, lo, hi in ((100_000, 0, 2), (1_000_000, 0, 3), (10_000_000, 4, 30)):
        dup = count_collisions(n, M, SEED)
        expect = M * (M - 1) / 2 / N
        print(f"  n=7, {vn(M)} URL khac nhau: {dup} URL bi trung ma voi URL truoc "
              f"(ky vong ~ {expect:.2f})")
        assert lo <= dup <= hi
    print("OK: tat ca assert deu qua")


if __name__ == "__main__":
    main()
