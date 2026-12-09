# Code — missing_index_demo.py

Mô phỏng (dữ liệu giả, seed cố định 113): bảng `orders(id, customer_id, email, total)`, cùng query `WHERE customer_id = ?` chạy trước/sau `CREATE INDEX`.

- Môi trường: macOS (Darwin), Python 3.9.6, SQLite 3.54.0 (`sqlite3.sqlite_version`), chạy 2026-12-09.
- Chạy: `python3 -I missing_index_demo.py` (khoảng vài chục giây do bảng 1.000.000 dòng). Output: `output.txt`.
- Số xác định: `VMsteps` = số lần progress handler được gọi (mỗi lệnh VM của SQLite một lần) — KHÔNG phải số dòng; full scan ≈ 3 lệnh/dòng trong lần chạy này (1.000.000 dòng → 3.000.044). Ghi trên hình nếu dùng: "số bước VM của SQLite (mô phỏng)".
- Thời gian (ms) là min của 5 lần, phụ thuộc máy; chỉ minh hoạ, không phải benchmark. Không đưa thời gian như số chuẩn.
- Phần B (insert 100.000 dòng: 39 ms → 74 ms; file 3.324 → 4.472 KiB) là một lần chạy, dao động theo máy; chỉ dùng như hướng "index tốn ghi và dung lượng", không nêu tỉ lệ cụ thể như quy luật.
- Phần C: index thường trên `email` không phục vụ `lower(email)=?` và `LIKE '%…'` (plan vẫn `SCAN`, dù `USING COVERING INDEX` — vẫn quét hết); index biểu thức `lower(email)` đổi thành `SEARCH`.
