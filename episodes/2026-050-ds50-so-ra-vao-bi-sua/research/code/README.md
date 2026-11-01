# research/code — ds50 (E1: demo hash chain)

## File
- `hash_chain_demo.py` — sổ ra vào móc nối bằng mã tóm tắt (SHA-256), dữ liệu hư cấu. Chỉ thư viện chuẩn.
- `output.txt` — output lần chạy ngày 2026-11-01.

## Môi trường đã chạy
- macOS 15.5, Python 3.9.6 (`/usr/bin/python3`), `hashlib` (LibreSSL 2.8.3).
- Lệnh: `python3 -I hash_chain_demo.py > output.txt`
- Output tất định (không có số ngẫu nhiên hay giờ hệ thống): chạy hai lần, `diff` không ra khác biệt.

## Công thức
`h_0 = SHA-256("GENESIS")`, `h_i = SHA-256(h_{i-1} || JSON(trang i))`. Mỗi trang lưu `prev` (mã trang trước) và `hash` (mã của chính nó). Đây là chuỗi **không có khoá** (unkeyed), cố ý đơn giản để minh hoạ; hệ thống thật thường thêm khoá (MAC, chữ ký số) và mốc ngoài (xem `../notes.md`).

## Kết quả (khớp `output.txt`)
| Kịch bản | Tự kiểm bên trong sổ | So với mã người ngoài giữ |
|---|---|---|
| 0. Sổ gốc 4 trang | ĐÚNG | mã trang 4 = `c351df0e…` được gửi đi |
| 1. Sửa trang 2, không tính lại | LỆCH ở trang 2 | — |
| 1b. Sửa trang 2 + tính lại mã riêng trang 2 | LỆCH ở trang 3 | — |
| 2. Sửa trang 2 + tính lại **mọi** mã sau | **ĐÚNG (không lộ)** | `f16b2c71` ≠ `c351df0e` → **LỘ** |
| 3. Trang 5 ghi sau lần gửi mã, bị sửa + tính lại | ĐÚNG | 4 trang đầu KHỚP → trang 5 **không** được che |
| 4. Xoá hai trang cuối | **ĐÚNG (không lộ)** | người ngoài biết sổ phải có ≥ 4 trang → **LỘ** |

Bài học: chuỗi tự nó chỉ bắt được người sửa vụng (1, 1b). Kẻ giữ cả cuốn sổ (2) hoặc cắt đuôi (4) chỉ bị lộ nhờ mốc ngoài; trang ghi sau mốc gần nhất (3) chưa được che. Không kịch bản nào **ngăn** được việc sửa — chỉ phát hiện.

Nếu đưa lên màn hình: chỉ dùng 8 ký tự đầu của mã như trong output, ghi rõ "rút gọn".
