# Code SWE-14
- Python 3.9.6 (stdlib, sqlite3), chạy 2026-12-10. Dữ liệu giả định, DB trong bộ nhớ, không đo thời gian.
- `demo.py`: đếm câu SQL thật bằng `set_trace_callback` (S4); assert N+1 / JOIN=1 / IN=2 và kết quả giống nhau. Output: `output.txt`.
- `onscreen_pen.py`: sinh chuỗi trên hình, có assert. Output: `onscreen_output.txt`.
