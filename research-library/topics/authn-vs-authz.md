# authn-vs-authz — Authentication khác Authorization

- **Tập dùng:** SEC-04 (nền cho SEC-11 IDOR) · **Cập nhật:** 2026-12-07 · **Fact-check bởi:** CHƯA — nháp từ bước research của tập `2026-090`; chờ FACT-CHECK GATE rồi mới đổi trạng thái `●` trong `topic-map.md`.
- **Một câu:** Authentication xác minh bạn là ai; authorization quyết định bạn được làm gì với tài nguyên cụ thể. Đăng nhập đúng không đồng nghĩa được phép truy cập mọi tài nguyên.

## Khẳng định đã kiểm chứng (nguồn đã mở lại 2026-12-07; chờ fact-check độc lập)

| # | Khẳng định | Nguồn (URL + mục) | Hạng | Truy cập | Từ tập |
|---|---|---|---|---|---|
| K1 | Authentication = "Verifying the identity of a user, process, or device, often as a prerequisite to allowing access to resources" | https://csrc.nist.gov/glossary/term/authentication | A | 2026-12-07 | sec04 S7 |
| K2 | Authorization = "the process of verifying that a requested action or service is approved for a specific entity"; cũng "the decision to permit or deny a subject access to system objects" | https://csrc.nist.gov/glossary/term/authorization | A | 2026-12-07 | sec04 S8 |
| K3 | Authorization khác authentication; user đã authenticated "is often not authorized to access every resource and perform every action"; người chưa đăng nhập có thể được phép vào tài nguyên công khai | https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html (Introduction) | A | 2026-12-07 | sec04 S5 |
| K4 | 401: request thiếu authentication credentials hợp lệ cho tài nguyên đích; server PHẢI gửi `WWW-Authenticate` | https://www.rfc-editor.org/rfc/rfc9110.txt §15.5.2; MDN .../Reference/Status/401 | A | 2026-12-07 | sec04 S1, S2 |
| K5 | 403: server hiểu request nhưng từ chối thực hiện; client không nên lặp lại với cùng credentials; có thể bị cấm vì lý do không liên quan credentials; server có thể trả 404 để che sự tồn tại | RFC 9110 §15.5.4; MDN .../Status/403; MDN HTTP Guides/Authentication | A | 2026-12-07 | sec04 S1, S3, S4 |
| K6 | Kiểm quyền: deny by default; validate permission trên mọi request; least privilege; không dựa vào kiểm tra phía client ("never rely on client-side access control checks"); phải kiểm ở server/gateway/serverless | OWASP Authorization Cheat Sheet (mục Deny by Default, Validate the Permissions on Every Request, Enforce Least Privileges, Verify that Authorization Checks are Performed in the Right Location) | A | 2026-12-07 | sec04 S5 |
| K7 | OWASP Top 10:2025 A01 Broken Access Control giữ vị trí #1; "100% of the applications tested" có một dạng broken access control (phạm vi: ứng dụng được kiểm thử); "Except for public resources, deny by default"; "enforce record ownership" | https://owasp.org/Top10/2025/A01_2025-Broken_Access_Control/ | A | 2026-12-07 | sec04 S9 |
| K8 | Authentication (OWASP): xác minh "is who or what it claims to be" qua authenticator (password, vân tay, token) | https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html | A | 2026-12-07 | sec04 S6 |

## Sắc thái và hiểu lầm phổ biến
- 401 và 403 không phải "chưa đăng nhập" / "không đủ quyền" tuyệt đối: sai mật khẩu cũng là 401; 403 có thể vì lý do không liên quan credentials (RFC 9110). Nói "thường gặp".
- Nhiều hệ thống trả 404 thay 403 để không lộ tài nguyên có tồn tại (RFC 9110, MDN).
- Header HTTP tên `Authorization` mang credentials xác thực (RFC 9110 §11.6.2) — thuật ngữ gây rối nhưng là thật.
- Authentication thường (không phải luôn) đứng trước authorization.
- Số "100%" của OWASP là trên ứng dụng được kiểm thử, không phải mọi ứng dụng.

## Không được nói (đã bị bác hoặc không có nguồn)
- "Tên 401 Unauthorized là đặt sai / gây hiểu nhầm" như sự thật: không có nguồn nói thẳng (chỉ là `[OPINION]`).
- "403 luôn là thiếu quyền" / "401 luôn là chưa đăng nhập": đơn giản hoá sai.
- "Ẩn nút trên giao diện là đủ": trái OWASP (client-side check không được là yếu tố quyết định).
- "100% ứng dụng đều có lỗi kiểm soát truy cập" (khái quát hoá sai từ S9).
- Số vụ/vụ việc/công ty/CVE thật về thiếu kiểm quyền: chưa kiểm trong lượt này.

## Ví dụ và demo dùng lại được
- Code chạy được: `episodes/2026-090-sec04-authentication-khac-authorization/research/code/demo.py` (Python 3.9.6, macOS, 2026-12-07; output + assert pass). Dữ liệu giả; 404 trước khi kiểm quyền trong toy là nhược điểm cố ý, đã ghi.
- Liên quan: OWASP Authorization Cheat Sheet mục "Ensure Lookup IDs are Not Accessible Even When Guessed or Cannot Be Tampered With" (nền cho SEC-11 IDOR).
