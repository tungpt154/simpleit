# Sources — 2026-063-sec01-sql-injection-xay-ra-the-nao

Môi trường: Python 3.9.6, SQLite 3.54.0 (macOS). Docs Python mở ở bản 3.15.2. Chạy demo 2026-11-28.

| ID | Hạng | Tiêu đề | URL | Truy cập | Hỗ trợ khẳng định |
|----|------|---------|-----|----------|-------------------|
| S1 | A | OWASP Community — SQL Injection (từ owasp.org/www-community/attacks/SQL_Injection, redirect 308) | https://community.owasp.org/attacks/SQL_Injection | 2026-11-28 | Dữ liệu không tin cậy được dùng để dựng truy vấn SQL; ký tự đặc biệt đưa lệnh SQL vào "control plane"; "SQL makes no real distinction between the control and data planes"; parameterized statement được khuyến nghị; escape thủ công "will not make your application secure" |
| S2 | A | OWASP Cheat Sheet — Query Parameterization | https://cheatsheetseries.owasp.org/cheatsheets/Query_Parameterization_Cheat_Sheet.html | 2026-11-28 | "SQL Injection allows evil attacker code to change the structure of a web application's SQL statement"; "best prevented through the use of parameterized queries"; bind variables báo DB rằng input là "data" chứ không phải code. (Trang KHÔNG có ví dụ Python và KHÔNG nói về escape.) |
| S3 | A | OWASP Cheat Sheet — SQL Injection Prevention | https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html | 2026-11-28 | Parameterized queries: định nghĩa cấu trúc SQL tách khỏi giá trị; "Relying on manually escaping dynamic inputs is error-prone and is strongly discouraged"; allow-list validation và least privilege là lớp bổ sung; binding không quyết định quyền truy cập |
| S4 | A | Python 3.15 docs — sqlite3 (How to use placeholders) | https://docs.python.org/3/library/sqlite3.html | 2026-11-28 | Cảnh báo: dùng string operation dựng truy vấn là dễ bị SQL injection; "Always use placeholders instead of string formatting"; placeholder `?` (qmark) + tuple tham số ở đối số thứ hai của `execute()`; `execute()` báo ProgrammingError nếu sql chứa nhiều hơn một câu lệnh. (Mới đọc 100.000/108.815 ký tự đầu; phần cuối không liên quan.) |
| S5 | A | MITRE CWE-89: Improper Neutralization of Special Elements used in an SQL Command (CWE 5.0, cập nhật 2026-10-28) | https://cwe.mitre.org/data/definitions/89.html | 2026-11-28 | Định nghĩa CWE-89; giảm thiểu: prepared statements / parameterized queries / stored procedures; "Manually escaping characters in input to SQL queries can help, but it will not make your application secure" |
| S6 | A | Chạy thực tế `research/code/demo.py` (Python 3.9.6, SQLite 3.54.0) | research/code/output.txt | 2026-11-28 | Output demo: f-string với `' OR '1'='1` → True; tham số hoá → False; `it's` làm f-string lỗi cú pháp |

## Không tìm được nguồn (phải bỏ khỏi script)
- Số liệu về mức phổ biến/xếp hạng (vd. "top 3 OWASP", số vụ lộ dữ liệu): chưa mở nguồn nào trong lần này -> không dùng.
- Vụ việc/CVE có thật làm ví dụ mở đầu: chưa tìm/chưa kiểm -> mở đầu bằng demo toy giả định (đúng brief).
- "Prepared statement luôn nhanh hơn": không có nguồn, ngoài phạm vi.
