# csrf — Cross-Site Request Forgery

- **Tập dùng:** SEC-03 · **Cập nhật:** 2026-12-07 · **Fact-check bởi:** chưa (đang ở bước research; chuyển "đã kiểm chứng" sau khi 2026-089 qua FACT-CHECK GATE)
- **Một câu:** Kẻ xấu lừa trình duyệt của người đã đăng nhập gửi request tới site đích; trình duyệt tự kèm cookie nên server nếu chỉ tin cookie sẽ thực hiện hành động ngoài ý muốn.

## Khẳng định (research xong, CHỜ fact-check)

| # | Khẳng định | Nguồn (URL + mục) | Hạng | Truy cập | Từ tập |
|---|---|---|---|---|---|
| K1 | CSRF: request giả mang credential của user, server tưởng là chủ ý | https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/CSRF (đầu trang) | A | 2026-12-07 | 2026-089 |
| K2 | Kẻ tấn công không nhận response (nạn nhân nhận) | https://community.owasp.org/attacks/csrf | A | 2026-12-07 | 2026-089 |
| K3 | Synchronizer token là biện pháp được khuyến nghị; token unique/secret/unpredictable, không để trong URL/log | https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html | A | 2026-12-07 | 2026-089 |
| K4 | Origin/Referer: so với target origin; thiếu header hoặc `Origin: null` không phải bằng chứng cùng origin | cùng cheat sheet, mục Origin/Referer | A | 2026-12-07 | 2026-089 |
| K5 | SameSite là defense in depth, không thay biện pháp chính; Strict/Lax định nghĩa | cheat sheet; https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie | A | 2026-12-07 | 2026-089 |
| K6 | Không dùng GET cho thao tác đổi trạng thái; Lax vẫn gửi cookie ở GET top-level navigation | cheat sheet; MDN CSRF | A | 2026-12-07 | 2026-089 |

## Sắc thái và hiểu lầm phổ biến
- MDN CSRF page không liệt kê Origin/Referer; chỉ OWASP cheat sheet có.
- OWASP Community page xếp "referrer validation" là không hiệu quả; cheat sheet khuyên kiểm Origin/Referer -> coi là lớp bổ sung.
- XSS vượt được mọi biện pháp chống CSRF (cheat sheet).
- Mặc định SameSite khác nhau theo trình duyệt (cheat sheet: Chromium coi là Lax, Firefox/Safari không; MDN: "some browsers"); đừng giả định, đặt SameSite rõ ràng.
- Chế độ Lax mặc định có ngoại lệ POST trong 2 phút sau khi cookie được set (MDN).

## Không được nói (đã bị bác hoặc không có nguồn)
- "RFC 6265bis" như chuẩn đã ban hành (đang là draft -22, RFC Editor queue).
- "MDN khuyên kiểm Origin/Referer" (sai).
- Mọi trình duyệt mặc định SameSite=Lax; phiên bản/năm áp dụng (không có nguồn mở).
- Số liệu mức phổ biến của CSRF; vụ việc/CVE CSRF cụ thể (chưa kiểm).
- "Lax luôn chặn POST cross-site" (có ngoại lệ 2 phút ở chế độ mặc định).

## Ví dụ và demo dùng lại được
- Code chạy được: `episodes/2026-089-sec03-csrf-bi-loi-dung-khi-dang-nhap/research/code/demo.py` (Python 3.9.6, 2026-12-07; có assert, output.txt).
