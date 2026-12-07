# url-shortener — Thiết kế URL Shortener

- **Tập dùng:** SYS-21 · **Cập nhật:** 2026-12-06 · **Fact-check bởi:** `2026-069-sys21-thiet-ke-url-shortener` (script + delta chữ trên hình: passed)
- **Một câu:** URL shortener lưu cặp mã ngắn → URL gốc và trả redirect khi mở mã; chỗ khó là sinh mã không trùng và tra nhanh.

## Khẳng định đã kiểm chứng

| # | Khẳng định | Nguồn (URL + mục) | Hạng | Truy cập | Từ tập |
|---|---|---|---|---|---|
| K1 | Hai thao tác chính: tạo (URL dài → mã) và redirect (mã → URL dài). "Đọc ≫ ghi" chỉ là **giả định** của bài mẫu (10:1), không phải số đo | https://bytebytego.com/courses/system-design-interview/design-a-url-shortener (S4) | B | 2026-12-06 | sys21 |
| K2 | Hướng hash cắt ngắn có thể va chạm; ID duy nhất + base62 thì mã không trùng nhưng ID phân tán là khó. Mô phỏng seed 2026, mã 7 ký tự: 10.000.000 URL → 15 va chạm (kỳ vọng ≈ 14,2) | S4; code `episodes/2026-069-sys21-thiet-ke-url-shortener/research/code/url_shortener_math.py` | B / A (tự chạy) | 2026-12-06 | sys21 |
| K3 | 62^7 = 3.521.614.606.208; a–z, A–Z, 0–9 đều là ký tự unreserved trong URI | https://www.rfc-editor.org/rfc/rfc3986.txt mục 2.3; code | A | 2026-12-06 | sys21 |
| K4 | 301 "permanent", heuristically cacheable; 302 "temporary" và không nằm trong danh sách heuristically cacheable (vẫn cache được nếu có header tường minh); 307/308 giữ nguyên phương thức | https://www.rfc-editor.org/rfc/rfc9110.html mục 15.1, 15.4.2, 15.4.3, 15.4.8, 15.4.9; https://www.rfc-editor.org/rfc/rfc9111.txt mục 4.2.2 | A | 2026-12-06 | sys21 |
| K5 | Cache-aside: miss → đọc kho → nạp cache; không đảm bảo nhất quán (đổi/xoá link phải vô hiệu hoá cache) | https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside | A | 2026-12-06 | sys21 |
| K6 | Mã ngắn 5–6 ký tự có thể bị dò bằng brute-force, link "riêng tư" thành gần như công khai; ID ngẫu nhiên chỉ là lớp phụ, vẫn cần kiểm soát truy cập; redirect không kiểm tra đích → phishing | https://arxiv.org/abs/1604.02734 (arXiv 2016, venue chưa xác minh); OWASP IDOR và Unvalidated Redirects cheat sheets | A (S5: arXiv) | 2026-12-06 | sys21 |
| K7 | `example.com` là tên miền dành riêng cho ví dụ | https://www.rfc-editor.org/rfc/rfc2606.html mục 3 | A | 2026-12-06 | sys21 |

## Sắc thái và hiểu lầm phổ biến
- 62^7 chỉ là số học; đủ hay không phụ thuộc tốc độ tạo link và giả định.
- 301/302 theo spec là "heuristically cacheable"/"ought to", không bắt buộc; hành vi cache từng trình duyệt chưa có nguồn.
- Base62 là cách biểu diễn số, không phải mã hoá hay bảo mật; mã tăng dần thì mã kế tiếp đoán được.
- OWASP không nhắc URL shortener; phần "che đích" là suy từ cơ chế redirect.

## Không được nói (đã bị bác hoặc không có nguồn)
- "Dịch vụ X dùng cách Y" cho bất kỳ dịch vụ thật nào.
- "Đọc nhiều gấp 10 lần ghi" như số thật; "mỗi ngày có N link" như số thật.
- "Trình duyệt luôn cache 301 mãi mãi" / "302 không bao giờ được cache".
- Hướng "chuỗi ngẫu nhiên + kiểm trùng" như có nguồn A/B (chỉ là suy từ toán, video ghi "theo mình").
- Số va chạm như thống kê thực tế (đó là mô phỏng trên URL giả).

## Ví dụ và demo dùng lại được
- Code chạy được: `episodes/2026-069-sys21-thiet-ke-url-shortener/research/code/url_shortener_math.py` (Python 3.9.6, 2026-12-06, ~33 s).
