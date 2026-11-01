#!/usr/bin/env python3
"""ds49 — demo kiểm chứng (không lên màn hình nguyên văn).

Minh hoạ 5 ý của tập, hoàn toàn trên dữ liệu giả lập trong bộ nhớ:
  A. Mã tóm tắt (SHA-256): đổi 1 byte là lệch            -> FIPS 180-4
  B. Mã tóm tắt lấy cùng kênh với file thì vô dụng         -> pip docs "Using hashes from PyPI"
  C. Bản kê (manifest) có chữ ký: đổi file / đổi bản kê bị lộ -> FIPS 186-5, SSDF PS.2.1
  D. Khoá công khai phải lấy từ nơi tin cậy                -> FIPS 186-5 §3, ASF verification
  E. Chữ ký hợp lệ KHÔNG có nghĩa là nội dung an toàn       -> NIST CSWP code signing, SLSA "What SLSA doesn't cover"
  F. SBOM: tra ngược "thành phần X@v có trong sản phẩm nào"  -> NTIA Minimum Elements 2021

Không có mã khai thác; "nội dung độc hại" chỉ là một chuỗi chữ.
Khoá Ed25519 sinh từ seed cố định để output lặp lại được.
"""
import hashlib
import json

from cryptography.exceptions import InvalidSignature
from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PrivateKey


def sha256(b: bytes) -> str:
    return hashlib.sha256(b).hexdigest()


def key_from_seed(tag: str) -> Ed25519PrivateKey:
    return Ed25519PrivateKey.from_private_bytes(hashlib.sha256(tag.encode()).digest())


def verify(pub, sig: bytes, data: bytes) -> bool:
    try:
        pub.verify(sig, data)
        return True
    except InvalidSignature:
        return False


def manifest_bytes(files: dict) -> bytes:
    """Bản kê: tên file -> SHA-256, tuần tự hoá ổn định để ký."""
    return json.dumps({n: sha256(c) for n, c in sorted(files.items())},
                      sort_keys=True).encode()


print("== A. Ma tom tat (SHA-256): doi 1 byte la lech")
original = b"lo-sat-01: sat tot, 100 thanh\n"
changed = b"lo-sat-01: sat tot, 100 thanh!\n"
print("original:", sha256(original))
print("changed :", sha256(changed))
print("khop?   :", sha256(original) == sha256(changed))

print("\n== B. Ma tom tat di cung kenh voi file: ke tráo ca hai thi van 'khop'")
published_hash = sha256(original)              # ben lam cong bo o kenh tin cay
swapped_file = b"lo-sat-01: sat tron, 100 thanh\n"
swapped_hash_same_channel = sha256(swapped_file)  # ma di kem file qua cung tay trung gian
print("so voi ma di cung file  :", sha256(swapped_file) == swapped_hash_same_channel, "(tuong 'an toan' - sai)")
print("so voi ma tu kenh tin cay:", sha256(swapped_file) == published_hash, "(phat hien tráo)")

print("\n== C. Ban ke co chu ky cua ben lam")
maker = key_from_seed("ben-lam-that")
maker_pub = maker.public_key()
release = {"lo-sat-01.txt": original, "lo-sat-02.txt": b"lo-sat-02: sat tot, 80 thanh\n"}
m = manifest_bytes(release)
sig = maker.sign(m)
print("chu ky tren ban ke hop le:", verify(maker_pub, sig, m))
received = dict(release, **{"lo-sat-01.txt": swapped_file})
listed = json.loads(m)
for name, content in sorted(received.items()):
    print(f"  {name}: khop ban ke? {sha256(content) == listed[name]}")
m_forged = manifest_bytes(received)  # ke gian sua luon ban ke cho khop file tráo
print("ban ke bi sua, chu ky cu con hop le?:", verify(maker_pub, sig, m_forged))

print("\n== D. Khoa cong khai phai lay tu noi tin cay")
stranger = key_from_seed("nguoi-la")
sig_stranger = stranger.sign(m_forged)
print("kiem bang khoa nguoi la tu dua kem:", verify(stranger.public_key(), sig_stranger, m_forged), "(vo nghia)")
print("kiem bang khoa that cua ben lam   :", verify(maker_pub, sig_stranger, m_forged))

print("\n== E. Chu ky hop le != noi dung an toan")
bad_but_signed = {"lo-sat-03.txt": b"lo-sat-03: [NOI DUNG XAU - minh hoa]\n"}
m3 = manifest_bytes(bad_but_signed)
sig3 = maker.sign(m3)  # chinh ben giu khoa ky (nham, bi chiem may, hoac co y)
print("chu ky hop le?:", verify(maker_pub, sig3, m3), "-> chi chung minh AI ky va CHUA BI SUA, khong chung minh TOT")

print("\n== F. SBOM: tra nguoc thanh phan -> san pham")
sbom = {  # san pham -> danh sach (ten thanh phan, phien ban); du lieu gia lap
    "dao-phay@1.0": [("lo-sat", "01"), ("can-go", "07")],
    "dao-bau@2.1": [("lo-sat", "02"), ("can-go", "07")],
    "liem@3.0": [("lo-sat", "01"), ("dinh-tan", "04")],
}
bad = ("lo-sat", "01")
affected = sorted(p for p, comps in sbom.items() if bad in comps)
print(f"thanh phan loi {bad[0]}@{bad[1]} co trong:", affected)
print("(chi dung khi SBOM day du va cap nhat; thieu dong nao la sot san pham do)")
