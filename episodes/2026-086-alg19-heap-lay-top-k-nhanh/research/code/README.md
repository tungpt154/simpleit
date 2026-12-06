# research/code — ALG-19

| File | Nội dung |
|---|---|
| `topk_demo.py` | Demo đầy đủ có `assert`: top_k bằng min-heap kích thước k, vết heap[0] từng bước, 2000 bộ ngẫu nhiên (trùng lặp, số âm, k > n) so với `heapq.nlargest` và `sorted()[:k]`, biên (rỗng, k > n), đếm số lần push/replace (n = 100000, k = 10 → 131; dữ liệu tăng dần → 100000), `heapify`, `nlargest(key=)`. Dữ liệu là **giả định**. |
| `snippet.py` | Bản đề xuất lên màn hình (ASCII, 14 dòng). Output: `snippet_output.txt`. |
| `output.txt` | Output thật của `topk_demo.py`. |

## Môi trường
- 2026-12-06; Python 3.9.6 (`/usr/bin/python3`), macOS arm64, `python3 -I`. Chỉ dùng `heapq` min-heap (không dùng `heappush_max`, chỉ có từ Python 3.14).
- Docs tham chiếu: Python 3.15.2.
- Chạy lại: `python3 -I topk_demo.py`, `python3 -I snippet.py`.

## Lưu ý
- `top_k(nums, 0)` sẽ lỗi `IndexError` (heap rỗng, `heap[0]`); demo yêu cầu k >= 1.
- Con số "131 lần" phụ thuộc seed (7) và dữ liệu ngẫu nhiên; chỉ minh hoạ, không phải bound.
