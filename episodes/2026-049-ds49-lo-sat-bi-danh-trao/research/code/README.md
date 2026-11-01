# research/code — ds49

Demo kiểm chứng cho researcher/fact-checker. **Không phải code trên màn hình** (brief không có code lên hình). Nếu storyboard muốn dùng hình ảnh từ demo (vd. hai mã tóm tắt khác nhau khi đổi 1 ký tự), lấy từ `output.txt`, không chép nguyên script.

## Chạy

```sh
python3 supply_chain_demo.py > output.txt
```

## Môi trường đã chạy (2026-10-31T22:00Z)

- macOS 15.5 (24F74)
- Python 3.9.6 (`/usr/bin/python3`)
- `cryptography` 50.0.1 (user site-packages) — dùng `Ed25519PrivateKey`
- `hashlib` (stdlib) — SHA-256
- Chạy lại lần hai cho output giống hệt (`diff` rỗng): khoá Ed25519 sinh từ seed cố định, chữ ký Ed25519 là tất định.

## Nội dung (ánh xạ nguồn trong `../sources.md`)

| Phần | Cho thấy | Nguồn |
|---|---|---|
| A | Đổi 1 ký tự → SHA-256 khác hẳn | S8 (FIPS 180-4) |
| B | Mã tóm tắt đi cùng kênh với file: kẻ tráo cả hai thì so vẫn "khớp"; so với mã lấy từ kênh tin cậy thì lộ | S9 (pip docs), S1 PS.2.1 |
| C | Bản kê (tên file → SHA-256) có chữ ký: file bị tráo lệch bản kê; sửa bản kê thì chữ ký cũ hỏng | S7 (FIPS 186-5), S1 PS.2.1/PW.4.4 |
| D | Khoá công khai do người lạ tự đưa kèm thì kiểm "đúng" vô nghĩa; kiểm bằng khoá thật thì hỏng | S7 §3, S11 (ASF) |
| E | Nội dung xấu do chính người giữ khoá ký → chữ ký vẫn hợp lệ | S12 (NIST CSWP), S3 (SLSA About) |
| F | SBOM giả lập: tra ngược thành phần lỗi → sản phẩm bị ảnh hưởng; chỉ đúng khi SBOM đầy đủ | S5 (NTIA), S15 (CSRB) |

## An toàn

Toàn bộ là dữ liệu giả lập trong bộ nhớ (chuỗi chữ "lô sắt"); không tải gì từ mạng, không có mã khai thác, không nhắm vào phần mềm thật.
