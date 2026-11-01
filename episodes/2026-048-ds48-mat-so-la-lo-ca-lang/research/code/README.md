# research/code — ds48

**Không có code trên màn hình** (brief: thuật toán cụ thể ngoài phạm vi). Thư mục này chỉ chứa demo tự kiểm chứng cho researcher / fact-checker.

## File
- `at_rest_demo.py` — mã hoá một "sổ" giả bằng khoá dữ liệu (DEK, AES-256-GCM), bọc DEK bằng khoá bọc (KEK, AES Key Wrap RFC 3394), rồi lưu "bản sao" chỉ gồm ciphertext + DEK đã bọc.
- `output.txt` — output lần chạy dưới đây.

## Môi trường (lần chạy 2026-10-31T22:00Z)
- macOS 15.5 (arm64), Python 3.9.6, `cryptography` 50.0.1 (user site-packages), OpenSSL 4.0.3 (CLI, không dùng trực tiếp).
- Chạy: `python3 at_rest_demo.py` (không dùng `-I` vì `cryptography` nằm ở user site-packages). Không có mạng, không có dữ liệu/hệ thống thật; dữ liệu là chuỗi giả.

## Kết quả và ý nghĩa
| Bước | Kết quả | Hỗ trợ ý |
|---|---|---|
| [1] mở bản sao bằng khoá sai | bản rõ không có trong file; `InvalidUnwrap` | không có khoá thì không đọc được (S1, S5) |
| [2] DEK nằm cùng file | có, nhưng đã bọc (40 byte) | khoá dữ liệu có thể nằm cùng dữ liệu **ở dạng đã bọc**; thứ phải cất riêng là khoá bọc (S2 B.3.4, S1 §4.2.1) |
| [3] mất KEK | không còn cách mở — **đúng theo cách dựng** (không phải phép thử; bằng chứng thực là bước [1]) | mất khoá là mất dữ liệu (S1, S2 B.1) |
| [4] chương trình có KEK đọc | đọc ra bản rõ | mã hoá lúc lưu trữ không che được bên đã có quyền đọc (S1 §3.2, S5) |
| [5] sửa 1 byte | `InvalidTag` | AES-GCM **phát hiện** bị sửa, không ngăn được (ngoài phạm vi video) |

Kết quả các bước không phụ thuộc lần chạy (khoá sinh ngẫu nhiên mỗi lần, nên giá trị hex khác nhau; output không in hex).
