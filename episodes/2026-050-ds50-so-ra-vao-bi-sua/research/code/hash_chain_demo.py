#!/usr/bin/env python3
"""Demo sổ ra vào móc nối bằng mã tóm tắt (hash chain) — ds50.

Chỉ dùng thư viện chuẩn (hashlib, json). Dữ liệu là hư cấu (làng Đình Sinh).
Mục đích giáo dục/phòng thủ: cho thấy
  1. sửa một trang cũ mà không tính lại -> kiểm tra lộ ngay;
  2. kẻ giữ cả cuốn sổ tính lại toàn bộ chuỗi -> tự kiểm tra vẫn "đúng";
  3. nếu mã mới nhất đã được gửi cho người ngoài giữ -> so với mã đó thì lộ;
  4. trang ghi SAU lần gửi mã gần nhất thì mốc ngoài chưa che được;
  5. xoá hẳn các trang cuối: chỉ lộ nếu người ngoài giữ mã/số trang mới hơn.

Công thức: h_0 = SHA-256("GENESIS"); h_i = SHA-256(h_{i-1} || nội dung trang i).
Đây là hash chain không có khoá (unkeyed). Hệ thống thật thường thêm khoá
(MAC/chữ ký) và mốc ngoài — xem notes.md.
"""
import hashlib
import json

GENESIS = hashlib.sha256(b"GENESIS").hexdigest()


def page_hash(prev_hash: str, entry: dict) -> str:
    data = prev_hash.encode() + json.dumps(entry, ensure_ascii=False, sort_keys=True).encode()
    return hashlib.sha256(data).hexdigest()


def build(entries):
    book, prev = [], GENESIS
    for e in entries:
        h = page_hash(prev, e)
        book.append({"entry": dict(e), "prev": prev, "hash": h})
        prev = h
    return book


def verify(book):
    """Tự kiểm bên trong sổ. Trả về số thứ tự trang đầu tiên lệch, hoặc None."""
    prev = GENESIS
    for i, p in enumerate(book, 1):
        if p["prev"] != prev or page_hash(prev, p["entry"]) != p["hash"]:
            return i
        prev = p["hash"]
    return None


def head(book):
    return book[-1]["hash"] if book else GENESIS


def short(h):
    return h[:8]


def show(book, title):
    print(f"--- {title}")
    for i, p in enumerate(book, 1):
        e = p["entry"]
        print(f"  trang {i}: {e['ai']:<10} {e['viec']:<22} {e['luc']:<12} mã trước={short(p['prev'])} mã trang={short(p['hash'])}")


ENTRIES = [
    {"ai": "anh Tuần", "viec": "vào kho, kiểm gạo", "luc": "canh một"},
    {"ai": "chú Tào", "viec": "lấy 2 bao gạo", "luc": "canh hai"},
    {"ai": "chị Lái", "viec": "nhận 2 bao gạo", "luc": "canh ba"},
    {"ai": "anh Tuần", "viec": "khoá kho", "luc": "canh tư"},
]

print(f"python hashlib sha256; GENESIS={short(GENESIS)}")

# 0. Sổ gốc
book = build(ENTRIES)
show(book, "0. Sổ gốc")
print(f"  tự kiểm: {'ĐÚNG' if verify(book) is None else 'LỆCH ở trang ' + str(verify(book))}")
witness_head = head(book)               # mã mới nhất gửi cho người ngoài giữ
witness_len = len(book)
print(f"  gửi người ngoài giữ: mã trang {witness_len} = {short(witness_head)}")

# 1. Sửa trang 2 (2 bao -> 1 bao) mà không tính lại mã
b1 = json.loads(json.dumps(book))
b1[1]["entry"]["viec"] = "lấy 1 bao gạo"
show(b1, "1. Sửa trang 2, không tính lại")
print(f"  tự kiểm: LỆCH ở trang {verify(b1)}")

# 1b. Sửa trang 2 và tính lại mã của riêng trang 2 (không động tới trang sau)
b1b = json.loads(json.dumps(b1))
b1b[1]["hash"] = page_hash(b1b[1]["prev"], b1b[1]["entry"])
show(b1b, "1b. Sửa trang 2, tính lại mã của riêng trang 2")
print(f"  tự kiểm: LỆCH ở trang {verify(b1b)} (mã trước ghi ở trang 3 không còn khớp)")

# 2. Kẻ giữ cả cuốn sổ chép lại (tính lại) toàn bộ chuỗi từ trang 2
forged_entries = [p["entry"] for p in b1]
b2 = build(forged_entries)
show(b2, "2. Sửa trang 2 rồi tính lại mọi mã sau đó")
r = verify(b2)
print(f"  tự kiểm: {'ĐÚNG (không lộ!)' if r is None else 'LỆCH ở trang ' + str(r)}")
print(f"  so với mã người ngoài giữ: {short(head(b2[:witness_len]))} vs {short(witness_head)} -> "
      f"{'KHỚP' if head(b2[:witness_len]) == witness_head else 'KHÁC -> LỘ'}")

# 3. Trang ghi SAU lần gửi mã gần nhất
b3 = build(ENTRIES + [{"ai": "người lạ", "viec": "vào kho", "luc": "canh năm"}])
b3_forged = build(ENTRIES + [{"ai": "anh Tuần", "viec": "vào kho", "luc": "canh năm"}])
print("--- 3. Trang 5 ghi sau lần gửi mã gần nhất, rồi bị sửa và tính lại")
print(f"  tự kiểm bản sửa: {'ĐÚNG' if verify(b3_forged) is None else 'LỆCH'}")
print(f"  4 trang đầu so với mã người ngoài giữ: "
      f"{'KHỚP' if head(b3_forged[:witness_len]) == witness_head else 'KHÁC'} -> trang 5 KHÔNG được mốc ngoài che")

# 4. Xoá hẳn hai trang cuối
b4 = book[:2]
print("--- 4. Xoá hai trang cuối (cắt đuôi sổ)")
print(f"  tự kiểm: {'ĐÚNG (không lộ!)' if verify(b4) is None else 'LỆCH'}")
print(f"  người ngoài giữ mã trang {witness_len}; sổ chỉ còn {len(b4)} trang -> "
      f"{'LỘ (thiếu trang)' if len(b4) < witness_len else 'không lộ'}")
