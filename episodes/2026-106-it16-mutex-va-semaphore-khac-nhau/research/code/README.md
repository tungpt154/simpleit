# Code — IT-16 mutex vs semaphore

Môi trường: Python 3.9.6, Darwin arm64, chạy 2026-12-08 (`timeout 30 python3 -I <file>`). Output đầy đủ: `output.txt`.
Lưu ý: docs tham chiếu là Python 3.15.2; các API dùng ở đây (Lock, Semaphore(value), `with`) có từ lâu, không dùng tham số mới (`release(n)` từ 3.9, không dùng).

- `lock_counter.py` — 4 luồng x 100000 lần tăng, Lock bảo vệ; kết quả 400000.
- `semaphore_limit.py` — 8 luồng, Semaphore(3); đỉnh đồng thời đo được = 3 (đo bằng Lock phụ).
- `ownership_demo.py` — luồng khác release được Lock (docs: "any thread may release it"); release lock đang mở -> RuntimeError.
Không có bản "không khoá" in kết quả sai làm bằng chứng: race condition không xác định được tần suất, nên video không được hứa "sẽ sai ra số X".
