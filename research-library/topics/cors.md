# cors — CORS (Cross-Origin Resource Sharing) và same-origin policy

- **Tập dùng:** SEC-09 · **Cập nhật:** 2026-12-07 · **Fact-check bởi:** CHƯA (research xong ở 2026-095-sec09; chờ FACT-CHECK GATE)
- **Một câu:** CORS là cơ chế dựa trên header để server cho phép trình duyệt nới same-origin policy, tức cho JavaScript từ origin khác đọc response; nó không xác thực hay uỷ quyền ai, và client ngoài trình duyệt không bị nó ràng buộc.

## Khẳng định (đã research, chờ fact-check)

| # | Khẳng định | Nguồn (URL + mục) | Hạng | Truy cập | Từ tập |
|---|---|---|---|---|---|
| K1 | CORS = cơ chế dựa trên HTTP header cho server chỉ ra origin khác mà trình duyệt được phép tải tài nguyên | https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS (đầu trang) | A | 2026-12-07 | sec09 |
| K2 | Origin = protocol + host + port; cross-origin writes thường được phép, reads thường bị cấm | https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Same-origin_policy | A | 2026-12-07 | sec09 |
| K3 | Simple request: GET/HEAD/POST; header safelisted (Accept, Accept-Language, Content-Language, Content-Type, Range); Content-Type chỉ x-www-form-urlencoded / multipart/form-data / text/plain | MDN CORS "Simple requests"; https://fetch.spec.whatwg.org/ (CORS-safelisted) | A | 2026-12-07 | sec09 |
| K4 | Request không đủ điều kiện simple bị preflight bằng OPTIONS trước; request thật chỉ gửi nếu preflight qua | MDN CORS "Preflighted requests"; Fetch §4.4, §4.8 (suy ra từ thuật toán) | A | 2026-12-07 | sec09 |
| K5 | CORS check đặt ở response: thiếu `Access-Control-Allow-Origin` hoặc không khớp origin -> thất bại; JS chỉ thấy lỗi chung | Fetch §4.10; https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS/Errors | A | 2026-12-07 | sec09 |
| K6 | `*` không dùng được khi request có credentials; với credentials phải là origin cụ thể | MDN CORS "Credentialed requests"; Fetch §3.3.5; MDN Access-Control-Allow-Origin | A | 2026-12-07 | sec09 |
| K7 | Server nên coi cross-origin web content có thể kích hoạt request không preflight | Fetch §3.3.7; OWASP CSRF Cheat Sheet | A | 2026-12-07 | sec09 |
| K8 | Endpoint API không công khai phải tự kiểm soát truy cập, độc lập với CORS | https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html (Access Control) | A | 2026-12-07 | sec09 |
| K9 | CORS không phải biện pháp chống CSRF | https://portswigger.net/web-security/cors (B); OWASP CSRF Cheat Sheet (simple request gửi được tới mọi origin) | A/B | 2026-12-07 | sec09 |
| K10 | Phản chiếu mọi `Origin` kèm credentials cho phép domain bất kỳ đọc response nhạy cảm; đúng cách là so với danh sách cho phép | PortSwigger CORS (B); MDN Access-Control-Allow-Origin | A/B | 2026-12-07 | sec09 |

## Sắc thái và hiểu lầm phổ biến
- "Request vẫn tới server, trình duyệt chặn JS đọc response" đúng cho simple request; với request cần preflight chỉ OPTIONS tới server, request thật chờ preflight.
- Không có câu nguyên văn MDN/OWASP về "curl không bị CORS chặn"; chỉ là hệ quả của việc CORS là hành vi của trình duyệt (kèm demo chạy thật).
- `*` hợp lệ cho API công khai không có credentials.
- "typically" trong SOP: không phải mọi cross-origin read bị cấm (embedding rò rỉ quyền đọc).
- Lỗi CORS trong console không nói chi tiết cho JS.

## Không được nói (đã bị bác hoặc không có nguồn)
- "CORS chặn người lạ/curl gọi API" (sai).
- "MDN nói curl không bị chặn" (MDN không có câu này).
- "Mọi request cross-origin đều tới server" (preflight chặn request thật nếu OPTIONS không qua).
- Vụ việc/CVE/số liệu về CORS misconfiguration cụ thể (không mở được nguồn A/B).
- Hành vi cookie mặc định trong fetch cross-origin (không kiểm).

## Ví dụ và demo dùng lại được
- Code chạy được: `episodes/2026-095-sec09-cors-co-phai-co-che-bao-mat-api/research/code/demo.py` (Python 3.9.6, 2026-12-07; stdlib; có assert, output.txt). Phần "trình duyệt" là mô phỏng.
- Bản rút gọn lên hình (dòng ≤ 27 ký tự): `research/code/onscreen_sec09.py`.
