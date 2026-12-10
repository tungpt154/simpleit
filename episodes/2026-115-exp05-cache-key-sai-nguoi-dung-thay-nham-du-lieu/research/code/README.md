# Code mô phỏng — cache key thiếu user_id

- File: `cache_key_demo.py` (chỉ thư viện chuẩn). Chạy: `python3 -I cache_key_demo.py`
- Môi trường: Python 3.9.6, Darwin 27.2.0 (macOS), chạy 2026-12-09. Output lưu ở `output.txt`.
- Dữ liệu giả (Alice/Bob, `example.com`). Mọi số là của **mô phỏng**.
- Phần 1: cache dict ở tầng ứng dụng. Key chỉ là path: 4 request -> 1 mục cache, 1 lần đọc DB, 2 lần trả sai (Bob thấy Alice). Key (path, user_id): 2 mục, 2 lần đọc DB, 0 lần sai.
- Phần 2: mô hình **rất tối giản** của cache dùng chung theo RFC 9111 (chỉ xét `private`/`no-store` = không lưu, và `Vary` mở rộng key). KHÔNG phải CDN thật. Ca A: `public` không Vary -> Bob (en) nhận trang của Alice. Ca B: `Vary: Accept-Language` chỉ tách theo ngôn ngữ; Bob (vi) vẫn nhận trang của Alice => Vary không thay `private`. Ca C: `private` -> cache chung không lưu, 3 lần tới origin.
- Dòng lệnh/chữ trên màn hình nên lấy từ output; không có đoạn khai thác nào.
