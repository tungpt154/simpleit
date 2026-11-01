"""ds48 — demo tự kiểm chứng cho research (KHÔNG phải code lên màn hình).

Minh hoạ 4 ý của tập, dùng dữ liệu giả hoàn toàn:
  1. Bản sao đã mã hoá: ai lấy được file mà không có khoá thì không đọc được.
  2. Khoá dữ liệu (DEK) có thể nằm CÙNG file, nhưng ở dạng đã bọc (wrapped)
     bằng một khoá khác (KEK) cất ở nơi khác  (SP 800-57 Pt1 r5 B.3.4; SP 800-111 §4.2.1).
  3. Mất KEK (và không có bản sao KEK) = không mở lại được bản sao.
  4. Chương trình đang có KEK (đường đọc hợp lệ) thì đọc được bản rõ — mã hoá lúc lưu
     trữ không che được người/chương trình đã có quyền đọc (SP 800-111 §3.2; SP 800-209).

Thư viện: `cryptography` (AES-GCM, AES Key Wrap — RFC 3394). Không có mạng, không có hệ thống thật.
"""
import json
import os
import platform
import sys

import cryptography
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives.keywrap import aes_key_wrap, aes_key_unwrap, InvalidUnwrap
from cryptography.exceptions import InvalidTag

LEDGER = "So no (GIA DINH): nha A no 3 quan; nha B no 5 quan".encode()  # dữ liệu giả


def make_backup(kek: bytes) -> dict:
    """Mã hoá sổ bằng DEK mới; bọc DEK bằng KEK; trả về 'bản sao' (chỉ chứa thứ đã mã hoá)."""
    dek = AESGCM.generate_key(bit_length=256)
    nonce = os.urandom(12)
    ct = AESGCM(dek).encrypt(nonce, LEDGER, b"ds48-backup")
    return {"nonce": nonce.hex(), "ciphertext": ct.hex(), "wrapped_dek": aes_key_wrap(kek, dek).hex()}


def restore(backup: dict, kek: bytes) -> bytes:
    dek = aes_key_unwrap(kek, bytes.fromhex(backup["wrapped_dek"]))
    return AESGCM(dek).decrypt(bytes.fromhex(backup["nonce"]), bytes.fromhex(backup["ciphertext"]), b"ds48-backup")


def main() -> None:
    print(f"python {platform.python_version()} | cryptography {cryptography.__version__} | {platform.platform()}")
    kek = AESGCM.generate_key(bit_length=256)          # "chìa" cất ở nơi khác (vd. hệ quản lý khoá)
    backup = make_backup(kek)                           # "bản sao" mang sang làng bên
    blob = json.dumps(backup).encode()

    print("\n[1] Kẻ lấy được bản sao, KHÔNG có KEK:")
    print("    bản rõ có nằm trong file không?", LEDGER in blob, "| chuỗi 'nha A' trong file?", b"nha A" in blob)
    try:
        restore(backup, AESGCM.generate_key(bit_length=256))   # đoán một khoá bất kỳ
        print("    -> đọc được (KHÔNG mong đợi)")
    except InvalidUnwrap:
        print("    -> InvalidUnwrap: không gỡ được DEK đã bọc bằng khoá sai")

    print("\n[2] DEK nằm cùng file nhưng đã bọc:", "wrapped_dek" in backup, "| độ dài wrapped_dek (byte):", len(bytes.fromhex(backup["wrapped_dek"])))

    print("\n[3] Mất KEK (không có bản sao KEK):")
    lost = None
    print("    còn KEK nào để mở không?", lost is not None, "-> bản sao không mở lại được")

    print("\n[4] Chương trình hợp lệ đang giữ KEK đọc bản sao:")
    print("    ", restore(backup, kek).decode())

    print("\n[5] Sửa 1 byte ciphertext rồi mở bằng đúng KEK:")
    bad = dict(backup)
    c = bytearray(bytes.fromhex(bad["ciphertext"])); c[0] ^= 1; bad["ciphertext"] = c.hex()
    try:
        restore(bad, kek)
    except InvalidTag:
        print("    -> InvalidTag: AES-GCM phát hiện bị sửa (phát hiện, không ngăn)")


if __name__ == "__main__":
    sys.exit(main())
