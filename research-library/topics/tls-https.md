# tls-https — HTTPS = HTTP trên TLS: bảo vệ gì, không bảo vệ gì

- **Tập dùng:** SEC-08 (và IT-05) · **Cập nhật:** 2026-12-07 · **Fact-check bởi:** CHƯA (tập `2026-094-sec08-https-co-bao-ve-moi-thu` mới qua bước research; fact-checker độc lập chưa chạy). Ghi chú tên: brief ghi topic `https-tls`, topic-map dùng `tls-https` -> file này theo topic-map.
- **Một câu:** HTTPS là HTTP gửi trên kênh TLS: server được xác thực, dữ liệu trên đường truyền được giữ bí mật và toàn vẹn; nó không sửa lỗi ứng dụng, chứng chỉ thông thường chỉ chứng minh tên miền, và dữ liệu vẫn ở dạng rõ tại hai đầu kết nối.
- **Lưu ý chuẩn:** RFC 9846 (July 2026) thay thế RFC 8446 (TLS 1.3). Dùng RFC 9846.

## Khẳng định đã kiểm chứng (nguồn mở lại 2026-12-07)

| # | Khẳng định | Nguồn (URL + mục) | Hạng | Truy cập | Từ tập |
|---|---|---|---|---|---|
| K1 | "HTTP/TLS is simply sending HTTP messages over a connection secured via TLS"; "secured" = server được xác thực + giao tiếp có bảo mật và toàn vẹn; cổng mặc định 443 | https://www.rfc-editor.org/rfc/rfc9112.txt §9.7 ; https://www.rfc-editor.org/rfc/rfc9110.txt §4.2.2 | A | 2026-12-07 | sec08 S3,S5 |
| K2 | TLS: server luôn được xác thực (client tuỳ chọn); dữ liệu "only visible to the endpoints" (không giấu độ dài); toàn vẹn "cannot be modified by attackers without detection"; ngôn ngữ "designed to prevent eavesdropping, tampering, and message forgery" | https://www.rfc-editor.org/rfc/rfc9846.txt Abstract, §1 | A | 2026-12-07 | sec08 S1 (cũng ds33 S1) |
| K3 | Client phải kiểm danh tính server khớp origin; chứng chỉ không hợp lệ -> hỏi người dùng hoặc ngắt kết nối | https://www.rfc-editor.org/rfc/rfc9110.txt §4.3.4 | A | 2026-12-07 | sec08 S4 (cũng ds33 S4) |
| K4 | DV certificate "asserts that a public key belongs to a domain – it says nothing else about a site's content or who runs it"; không chứa thông tin về danh tiếng, danh tính thật hay độ an toàn | https://letsencrypt.org/2015/10/29/phishing-and-malware/ | A | 2026-12-07 | sec08 S10 |
| K5 | Chứng chỉ ràng buộc khoá công khai với chủ thể; ràng buộc do CA đáng tin ký | https://www.rfc-editor.org/rfc/rfc5280.txt §3.1 | A | 2026-12-07 | sec08 S11 (cũng ds33 S3) |
| K6 | TLS bảo vệ dữ liệu trên đường truyền, "does not provide any protection for data once it has reached the requesting system" | https://cheatsheetseries.owasp.org/cheatsheets/Transport_Layer_Security_Cheat_Sheet.html | A | 2026-12-07 | sec08 S8 |
| K7 | Mô hình đe doạ Internet: giả định hai đầu cuối không bị xâm phạm; bảo vệ khi một đầu bị xâm phạm "extraordinarily difficult" | https://www.rfc-editor.org/rfc/rfc3552.txt §3 | A | 2026-12-07 | sec08 S12 (cũng ds33 S6) |
| K8 | Python `ssl`: `create_default_context()` bật xác thực chứng chỉ + kiểm hostname; `SSLSocket.version()` trả phiên bản TLS đã thương lượng; `getpeercert()` có `subject`/`issuer`; `HAS_TLSv1_3` phụ thuộc thư viện SSL | https://docs.python.org/3/library/ssl.html (3.15.2) | A | 2026-12-07 | sec08 S9 |
| K9 | SUY LUẬN từ phạm vi (không có câu nguồn nói thẳng): lỗi ứng dụng (SQLi, XSS, CSRF, thiếu kiểm quyền) độc lập với kênh TLS; demo local chứng minh ứng dụng toy phản chiếu input không escape qua TLS | định nghĩa lỗi: OWASP SQL Injection, MDN XSS/CSRF, OWASP Top 10:2025 A01 + K1,K6 + demo | A (nguồn thành phần) | 2026-12-07 | sec08 S13–S16, S18 |

## Sắc thái và hiểu lầm phổ biến
- "HTTPS = web an toàn", "ổ khoá = đáng tin" đều sai: kênh được bảo vệ khác với ứng dụng đúng và site lương thiện [K1, K4, K9].
- Nói "được thiết kế để chống…" thay vì "chống được mọi…" [K2].
- Xác thực server bằng chứng chỉ là cách của web; RFC 9846 cũng cho phép PSK -> đừng nói "TLS luôn dùng chứng chỉ" [K2].
- Chứng chỉ tự ký vẫn mã hoá được; vấn đề là client không có lý do tin danh tính -> mặc định bị từ chối (demo).
- OV/EV có kiểm tra thêm danh tính tổ chức: chưa có nguồn đã đọc -> chỉ nói về DV [K4].
- "Hai đầu thấy dạng rõ": nếu proxy/CDN/load balancer kết thúc TLS thì "đầu" là thiết bị đó; chưa mở nguồn về CDN.
- `tls.version()` phụ thuộc thư viện SSL của Python (LibreSSL 2.8.3 -> `TLSv1.2`), không phải lỗi.

## Không được nói (đã bị bác hoặc không có nguồn)
- Số liệu "bao nhiêu % trang phishing/website dùng HTTPS", thống kê triển khai TLS 1.3.
- Mô tả giao diện/ngày thay đổi biểu tượng ổ khoá của trình duyệt cụ thể (không mở được nguồn).
- "RFC nói HTTPS không chống SQLi/XSS" (không có câu như vậy; chỉ là suy luận từ phạm vi).
- "Mọi chứng chỉ đều chỉ chứng minh tên miền" (chỉ nguồn về DV).
- "TLS 1.3 là bản dùng ở mọi nơi"; hiện "TLS 1.3" như output demo trên máy này.
- Nội dung chặn/giải mã lưu lượng người khác, `verify=False`/`CERT_NONE` (luật 9).

## Ví dụ và demo dùng lại được
- Code chạy được: `episodes/2026-094-sec08-https-co-bao-ve-moi-thu/research/code/demo.py` (Python 3.9.6, LibreSSL 2.8.3, 2026-12-07; local 127.0.0.1, assert, `output.txt`).
- Ví dụ thực tế đã đọc: DigiNotar bị Mozilla gỡ khỏi chương trình root, hơn 200 chứng chỉ giả cho hơn 20 tên miền (hạng B) — https://blog.mozilla.org/security/2011/09/02/diginotar-removal-follow-up/ (cũng ds33 S7); lệch hook SEC-08, chỉ dùng làm ghi chú.
- Tập liên quan trong thư viện: ds33 `2026-033-ds33-thu-di-qua-nhieu-tay` (RFC 9846/9110/9112/5280/3552, kể chuyện truyền tin); sec02 (XSS), sec03 (CSRF), sec04 (authn vs authz).
