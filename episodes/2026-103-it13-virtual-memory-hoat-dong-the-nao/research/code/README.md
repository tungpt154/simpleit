# page_fault_demo.py

Minh hoạ: `mmap` ẩn danh 1000 trang; chạm mỗi trang một lần thì minor page fault tăng ~1000; chạm lại thì tăng 0.

- Môi trường: Python 3.9.6, macOS (Darwin 27.2.0, arm64). Chạy 2026-12-08.
- Lệnh: `python3 page_fault_demo.py`
- Output thực tế (`output-macos-arm64.txt`):
  - page size = 16384 bytes (16 KiB)
  - chạm 1000 trang -> minor page fault tăng 1000
  - chạm lại 1000 trang -> minor page fault tăng 0
- Lưu ý: máy này là arm64 nên page size 16 KiB, KHÔNG phải 4 KiB. Chưa chạy trên Linux x86-64 (không có Docker/máy Linux). Nếu đưa lên màn hình, nói rõ môi trường hoặc chạy lại trên x86-64 Linux. Số fault chính xác phụ thuộc OS (đây là kết quả đo, không phải đảm bảo).
- Đây là minor fault (S10: không cần I/O), không phải major fault từ swap. Không dùng để minh hoạ swap.
