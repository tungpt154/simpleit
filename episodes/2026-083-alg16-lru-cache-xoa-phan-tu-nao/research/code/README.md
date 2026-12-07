# research/code — ALG-16 (LRU Cache)

| File | Nội dung |
|---|---|
| `lru_demo.py` | LRU tự cài (dict + doubly linked list, node sentinel head/tail), ví dụ dung lượng 3 (A,B,C, get A, put D -> đuổi B), update key cũ, test ngẫu nhiên so với tham chiếu `OrderedDict` (5 dung lượng x 20000 thao tác), `functools.lru_cache(maxsize=2)` + `cache_info()`. Có `assert`. |
| `output.txt` | Output thật. |
| `snippet.py` + `snippet_check.py` + `snippet_output.txt` | Bản đầy đủ (dict + DLL, 38 dòng) — **quá dài cho 1 màn hình**; dùng từng phần (Node/_unlink/_push/get) hoặc cắt. |
| `snippet_short.py` + `snippet_short_check.py` + `snippet_short_output.txt` | Bản ngắn dùng `OrderedDict` (16 dòng), đã assert. |

Môi trường: 2026-12-06, Python 3.9.6 (`/usr/bin/python3`), macOS arm64, chạy `python3 -I`. Docs tham chiếu Python 3.15.2. Dữ liệu (A,B,C,D) là giả định.

Chạy lại: `python3 -I lru_demo.py`; `python3 -I snippet_check.py`; `python3 -I snippet_short_check.py`.
