# api-key-frontend — API key (secret) trong mã frontend

- **Tập dùng:** SEC-10 · **Cập nhật:** 2026-12-07 · **Fact-check bởi:** chưa (đang ở bước research; chuyển "đã kiểm chứng" sau khi 2026-096 qua FACT-CHECK GATE)
- **Một câu:** Mã frontend được trình duyệt tải về và chạy trên máy người dùng nên mọi thứ trong đó, kể cả API key, nằm trong tầm nhìn của người dùng; key bí mật phải ở phía server, kèm xác thực/giới hạn tốc độ ở backend; chỉ khoá được thiết kế công khai (quyền hẹp) mới dùng ở client.

## Khẳng định (research xong, CHỜ fact-check)

| # | Khẳng định | Nguồn (URL + mục) | Hạng | Truy cập | Từ tập |
|---|---|---|---|---|---|
| K1 | Trình duyệt tải file JS về bằng request riêng; mã chạy trong trình duyệt là client-side code | https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Client-Server_overview ; .../First_steps/Introduction | A | 2026-12-07 | 2026-096 |
| K2 | Công cụ dev của trình duyệt xem được request/response, header, nội dung tài nguyên (gồm JavaScript) | https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Tools_and_setup/What_are_browser_developer_tools ; https://developer.chrome.com/docs/devtools/network | A | 2026-12-07 | 2026-096 |
| K3 | ASVS 5.0.0 13.3.1: secrets (gồm API keys) "must not be included in application source code or included in build artifacts"; dùng secrets management cho backend secrets | https://github.com/OWASP/ASVS/blob/master/5.0/en/0x22-V13-Configuration.md | A | 2026-12-07 | 2026-096 |
| K4 | CWE-798: hard-coded credentials; biến thể front-end authenticate với back-end; client-side hard-code rủi ro hơn; key ở back end nên giới hạn chỉ làm hành động front end cần | https://cwe.mitre.org/data/definitions/798.html | A | 2026-12-07 | 2026-096 |
| K5 | Không dựa vào kiểm soát truy cập phía client; kiểm ở server/gateway, kiểm quyền mỗi request | https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html | A | 2026-12-07 | 2026-096 |
| K6 | Giới hạn tốc độ/chống tự động hoá ở backend: ASVS 2.4.1; API4:2023 | https://github.com/OWASP/ASVS/blob/master/5.0/en/0x11-V2-Validation-and-Business-Logic.md ; https://api-security.owasp.org/editions/2023/en/0xa4-unrestricted-resource-consumption | A/B | 2026-12-07 | 2026-096 |
| K7 | Key lộ: thu hồi ngay, tạo secret mới (rotation); viết lại lịch sử git chưa đủ | https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html §9.2 ; https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository | B/A | 2026-12-07 | 2026-096 |
| K8 | Có dịch vụ phát hành khoá "safe to expose" cho client với quyền hẹp (khái niệm; không gán cho nhà cung cấp trên video) | https://docs.stripe.com/keys (Key types) | A (nhà cung cấp) | 2026-12-07 | 2026-096 |

## Sắc thái và hiểu lầm phổ biến
- OWASP Secrets Management Cheat Sheet KHÔNG có câu về frontend/trình duyệt (chỉ trỏ MASTG cho mobile). Căn cứ đúng là ASVS 13.3.1 + CWE-798; "bundle = build artifact" là suy luận.
- Không có một câu nguồn nói thẳng "JS xem được"; ghép từ K1 + K2.
- Proxy/backend không phải thuốc tiên: request tới proxy vẫn xem được; proxy cần xác thực/uỷ quyền + rate limit, nếu không ai cũng dùng được quota của bạn.
- `os.environ` chỉ là minh hoạ; OWASP (container) và Stripe docs đều ưu tiên secrets vault/kho quản lý, env var là phương án dự phòng.
- Khoá công khai có giới hạn không phải bảo vệ tuyệt đối: Google Cloud docs "Unrestricted API keys are insecure"; "Bypassing this restriction is straightforward" (hạn chế app Android/iOS).
- Xoá key khỏi mã rồi deploy lại không đủ; phải thu hồi/xoay.

## Không được nói (đã bị bác hoặc không có nguồn)
- "OWASP Secrets Management Cheat Sheet nói không để key trong frontend" (sai; trang không có).
- Obfuscation/mã hoá key trong bundle là an toàn; chi tiết minify/source map (không nguồn).
- "Mọi dịch vụ đều có khoá publishable"; gán "publishable" cho nhà cung cấp cụ thể trên video khi chưa kiểm riêng.
- Vụ lộ key có thật, số liệu thống kê key bị lộ, CVE-2022-25512 (chỉ thấy trong CWE-540 observed examples, chưa kiểm advisory).
- Cách tìm/săn key trên site thật (ngoài phạm vi, vi phạm luật bảo mật phòng thủ).
- Cụm "OWASP WSTG nói..." (trang không mở được nội dung phù hợp).

## Ví dụ và demo dùng lại được
- Code chạy được: `episodes/2026-096-sec10-khong-de-api-key-trong-frontend/research/code/demo.py` (Python 3.9.6, stdlib, 2026-12-07; có assert, output.txt). Key giả `demo-key-...`.
- Liên quan: `research-library/topics/` của SEC-04 (`authn-vs-authz.md`) cho kiểm quyền ở server; ds47 (secrets, rotation).
