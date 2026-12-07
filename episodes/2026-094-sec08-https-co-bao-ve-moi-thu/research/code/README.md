# Code — SEC-08 HTTPS có bảo vệ mọi thứ?

- File: `demo.py` (Python 3 stdlib + `openssl` CLI để tạo chứng chỉ tự ký lúc chạy; có assert). Chạy: `python3 demo.py`. Output thật: `output.txt` (exit 0, "ALL ASSERTS PASSED"; chạy lại lần 2 cho output giống hệt).
- `onscreen_sec08.py`: các dòng code/chú thích dự kiến lên hình, mỗi dòng <= 27 ký tự (có assert độ dài và đối chiếu với `output.txt`). Kết quả: `onscreen_output.txt`.
- Môi trường chạy 2026-12-07: Python 3.9.6, macOS (Darwin 27.2.0), `ssl.OPENSSL_VERSION` = LibreSSL 2.8.3, `ssl.HAS_TLSv1_3` = False, `openssl` CLI = OpenSSL 4.0.3 (chỉ dùng để tạo chứng chỉ).
- **Lưu ý quan trọng về phiên bản TLS:** Python này liên kết LibreSSL 2.8.3 không hỗ trợ TLS 1.3, nên `tls.version()` in `TLSv1.2`. Đó là kết quả thật của máy này, KHÔNG phải lỗi. Không được nói/hiện "TLS 1.3" như output của demo. Chuỗi trả về phụ thuộc thư viện SSL của Python [S9].
- Demo hoàn toàn local (127.0.0.1, cổng ngẫu nhiên), không cần mạng, không đụng lưu lượng của ai. Chọn local vì mạng và phiên bản TLS của host công khai không ổn định/kiểm soát được.
- Demo chứng minh 4 điều (đều có assert): (1) chứng chỉ tự ký không nằm trong danh sách tin cậy -> `SSLCertVerificationError`; (2) chứng chỉ chỉ hợp lệ cho đúng tên (`example.invalid` -> hostname mismatch); (3) kết nối được bảo vệ, chủ thể chứng chỉ chỉ là tên (`commonName: localhost`); (4) ứng dụng "có lỗi" (toy: phản chiếu input không escape) vẫn trả `<b>hi</b>` nguyên văn qua TLS, và server thấy request ở dạng rõ; `html.escape` là cách sửa.
- Payload dùng chỉ là `<b>hi</b>` (HTML vô hại), không phải script/exploit.
- Cảnh báo cho storyboard: `cert["subject"]` thật trả tuple lồng `((('commonName', 'localhost'),),)` (định dạng theo docs `getpeercert`, S9); `demo.py` in dict đã làm phẳng bằng `dict(x[0] for x in ...)`. Nếu muốn hiện đúng biểu thức trên hình thì dùng đúng dòng đó, hoặc ghi chú "đã rút gọn".
