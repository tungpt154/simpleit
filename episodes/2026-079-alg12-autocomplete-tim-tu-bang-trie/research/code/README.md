# Code — ALG-12 Trie autocomplete

- `trie_demo.py`: Trie (dict per node) với `insert`, `find_prefix_node`, `autocomplete`; so với quét tuyến tính và `bisect` trên danh sách đã sắp xếp; có assert.
- `output.txt`: output thật. Chạy: `python3 -I trie_demo.py`.
- `unicode_note_output.txt`: ghi chú phụ (không dùng trên hình): chữ có dấu có thể có nhiều dạng chuẩn hoá Unicode.
- Môi trường: Python 3.9.6, macOS 27.2.1 arm64, chạy 2026-12-06.
- Toàn bộ từ trong demo là dữ liệu giả định (ví dụ giả định); chuỗi ngẫu nhiên dùng `random.Random` có seed cố định.
- `sys.getsizeof` chỉ đo trên máy này (Python 3.9.6): không đưa lên hình như số "chuẩn".
