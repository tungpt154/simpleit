# Notes — SQL Injection xảy ra như thế nào? (SEC-01)

## Khẳng định đã có nguồn
1. Nối chuỗi người dùng vào SQL -> dữ liệu có thể đổi cấu trúc câu lệnh. OWASP: "change the structure of ... SQL statement" [S2]; ký tự đặc biệt đưa lệnh vào "control plane", SQL không phân biệt rõ control/data [S1]; Python docs cảnh báo string operations dễ bị SQL injection [S4]; CWE-89 [S5].
2. Cách phòng chính: truy vấn có tham số. OWASP "best prevented through the use of parameterized queries" [S2]; cấu trúc SQL định nghĩa riêng, giá trị bind qua API [S3]; sqlite3: placeholder `?`, giá trị là tuple ở đối số thứ hai của `execute()` [S4]; CWE-89 [S5].
3. Escape thủ công không thay thế được tham số hoá: S1 ("will not make your application secure"), S3 ("error-prone and strongly discouraged"), S5 ("can help, but it will not make your application secure").
4. Demo toy: [S6]. Bảng `users` giả, SQLite in-memory.

## Ví dụ mở đầu (demo toy, [S6])
Truy vấn f-string: `... WHERE name = 'alice' AND password = '' OR '1'='1'` -> trả về True dù không biết mật khẩu. Lý do chính xác (đã chạy): do ưu tiên toán tử, `AND` đi trước `OR`, nên điều kiện `'1'='1'` luôn đúng. Mật khẩu `it's` (một dấu nháy) làm f-string lỗi `OperationalError: near "s": syntax error`, còn tham số hoá chạy bình thường (trả False vì sai mật khẩu). Đây là cách mở đầu an toàn: "một dấu nháy đơn làm đổ truy vấn".

## Snippet gợi ý trên màn hình (ASCII, <= 27 ký tự, đã đếm bằng script)
```
# SAI: noi chuoi f-string
q = (f"SELECT * FROM users"
 f" WHERE name = '{n}'"
 f" AND password = '{p}'")
db.execute(q)
```
```
# DUNG: tham so hoa
q = ("SELECT * FROM users"
 " WHERE name = ?"
 " AND password = ?")
db.execute(q, (n, p))
```
Truy vấn sau khi nối với input demo (đã chạy [S6]), dòng chia sẵn:
```
... AND password = ''
    OR '1'='1'
```
Input demo: `' OR '1'='1`. Kết quả: `True` (f-string) vs `False` (tham số hoá).
Dòng trong demo.py dài hơn 27 ký tự; lên hình phải dùng bản chia dòng trên (storyboard kiểm lại).

## Sắc thái / hiểu lầm — KHÔNG được nói
- KHÔNG nói "escape/lọc dấu nháy là đủ" hay "chỉ cần thay ' bằng ''": nguồn nói thủ công dễ sai, không đủ [S1,S3,S5]. Có thể nói "escape có thể giúp nhưng không làm ứng dụng an toàn" [S5].
- KHÔNG nói "tham số hoá giải quyết mọi thứ": binding chỉ giữ giá trị khỏi đổi cú pháp, không quyết định quyền truy cập [S3]. Tên bảng/cột không đặt vào placeholder `?` được; OWASP dùng allow-list [S3] (chỉ nhắc nếu cần, nằm ngoài phạm vi tập).
- KHÔNG nói "đây là cách duy nhất"; OWASP còn khuyến nghị lớp bổ sung (allow-list validation, least privilege) [S3]. Hai ý này ngoài phạm vi (brief), chỉ nhắc 1 câu nếu có.
- KHÔNG nói "prepared statement" = "stored procedure"; CWE liệt kê cả hai nhưng stored procedure vẫn có thể bị lỗi nếu dựng SQL động [S2: "Dynamic SQL can be parameterized using bind variables"]. Tránh đi sâu.
- Không nói "sqlite3 chặn nhiều câu lệnh nên an toàn": `execute()` chỉ từ chối >1 câu lệnh [S4], nhưng injection kiểu `' OR '1'='1` vẫn chạy trong 1 câu lệnh (chính demo). Tránh đưa claim này lên video.
- Mật khẩu plaintext trong demo chỉ là đồ chơi; nếu hình có bảng, ghi "dữ liệu giả" (thực tế lưu hash). Không có nguồn trong tập này cho hash nên chỉ nói "demo giả".
- Dùng nguyên văn tiếng Anh "control plane/data plane" cẩn thận: diễn đạt "dữ liệu bị hiểu thành câu lệnh".

## An toàn (luật 9)
- Chỉ dùng chuỗi sách giáo khoa `' OR '1'='1` trên SQLite in-memory giả. Không đưa UNION/blind/tool/payload nhắm hệ thống thật. Phải có phần phòng thủ rõ (tham số hoá) ngay sau demo.

## Không tìm được nguồn
- Xem mục cùng tên trong `sources.md` (số liệu phổ biến, vụ việc thật, hiệu năng prepared statement).
