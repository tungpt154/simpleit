# research/code — ds43 (chỉ để kiểm chứng, không lên màn hình)

`outbox_sim.py` mô phỏng dual-write và transactional outbox bằng `sqlite3` (thư viện chuẩn Python); "đầu mối" (broker) là một list trong bộ nhớ, "hỏng giữa chừng" là ngoại lệ `Crash` đặt ở một điểm cố định. Đây là mô phỏng đơn giản hoá, **không** đo hiệu năng, không mô phỏng broker thật.

- Chạy: `python3 -I outbox_sim.py` → output lưu ở `output.txt`.
- Môi trường: macOS 15.5, Python 3.9.6, SQLite 3.43.2; chạy 2026-10-31T21:54Z (2026-11-01 giờ địa phương).

| Kịch bản | Kết quả | Khớp nguồn |
|---|---|---|
| 1b. Ghi sổ (COMMIT) rồi hỏng trước khi gửi | sổ có, tin mất | S1 Motivation, S2 Overview, S5, S6 |
| 1c. Gửi tin trước, ghi sổ hỏng (rollback) | tin có, sổ không | S1 Motivation, S6 |
| 2. Hai dòng ghi riêng, không transaction, hỏng giữa | có dòng chính, không có dòng "cần báo" | S3 (lý do phải cùng transaction) |
| 3a. Outbox, hỏng trước COMMIT | không dòng nào | S1, S3 ("none of the steps affect the database") |
| 3b. Outbox, COMMIT xong, tiến trình chính chết | dòng "cần báo" còn; relay chạy sau vẫn gửi | S1, S5, S6 ("if and only if the database transaction commits") |
| 4. Relay hỏng sau khi gửi, trước khi đánh dấu | tin `m1` được gửi **hai lần**; bên nhận không idempotent trừ kho −20; idempotent (bảng `processed`, khoá chính `msg_id`) trừ −10 | S6 Result context, S7, S1, S4 |
