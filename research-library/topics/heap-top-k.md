# heap-top-k — Heap và bài toán Top K

- **Tập dùng:** ALG-19 · **Cập nhật:** 2026-12-06 · **Trạng thái:** research xong; FACT-CHECK GATE của tập đã `passed` (2026-12-06, fact-checker độc lập — xem `fact-check.md` của tập). Gate kiểm các khẳng định dùng trong tập, không phải mọi dòng trong file này; dùng lại vẫn theo quy tắc ở README.
- **Một câu:** Giữ min-heap kích thước k: gốc là ngưỡng; phần tử mới lớn hơn gốc thì thay; mỗi bước ~log k nên tổng ~n log k thay vì sắp xếp ~n log n.

## Khẳng định (research)

| # | Khẳng định | Nguồn (URL + mục) | Hạng | Truy cập | Từ tập |
|---|---|---|---|---|---|
| K1 | Min-heap: cha <= con; `heap[0]` luôn là phần tử nhỏ nhất; `heapq` là min-heap; heappush/heappop giữ bất biến; `heapify` tuyến tính | https://docs.python.org/3/library/heapq.html | A | 2026-12-06 | alg19 S1 |
| K2 | `heapreplace` thích hợp cho heap kích thước cố định; `nlargest(n, it) == sorted(it, reverse=True)[:n]` | https://docs.python.org/3/library/heapq.html | A | 2026-12-06 | alg19 S1 |
| K3 | Docs: nlargest/nsmallest tốt cho n nhỏ; n lớn dùng `sorted()`; n==1 dùng min()/max(). CPython: n>=size dùng sorted(); đường heap dựng heap kích thước n rồi heapreplace | https://docs.python.org/3/library/heapq.html ; https://raw.githubusercontent.com/python/cpython/main/Lib/heapq.py | A | 2026-12-06 | alg19 S1, S2 |
| K4 | Pop/percolate "clearly logarithmic" theo số phần tử; heap insert <= 1 + lg n so sánh, remove-max <= 2 lg n | docs Theory (K1 URL) ; https://algs4.cs.princeton.edu/24pq/ | A/B | 2026-12-06 | alg19 S1, S3 |
| K5 | `heappush_max` / `heappop_max` / `heapify_max`: Added in version 3.14 | https://docs.python.org/3/library/heapq.html | A | 2026-12-06 | alg19 S1 |
| K6 | Tự chạy (Python 3.9.6): top_k min-heap == nlargest == sorted()[:k] trên 2000 bộ ngẫu nhiên; ví dụ [52,91,17,88,64,95,30,77] k=3 → [95,91,88]; n=100000,k=10: 131 lần vào heap; dữ liệu tăng dần: 100000 | `episodes/2026-086-alg19-heap-lay-top-k-nhanh/research/code/topk_demo.py` + `output.txt` | A (tự chạy) | 2026-12-06 | alg19 E1 |

## Sắc thái và hiểu lầm phổ biến
- O(n log k) là **suy ra** (S3 log mỗi thao tác x n), không có trích nguyên ở nguồn đã đọc; trường hợp xấu nhất (dữ liệu tăng dần) mọi phần tử đều vào heap.
- Không phải lúc nào heap cũng thắng: n nhỏ / k lớn thì `sorted()`, theo chính docs.
- Dùng min-heap để giữ k lớn nhất; heap không sắp xếp phần còn lại; kết quả cần sort k phần tử.
- heapq không stable; tie-break bằng bộ đếm (docs). k=0 cần xử lý riêng.

## Không được nói (không có nguồn)
- Trích nguyên "O(n log k)"; ngưỡng k/n cụ thể; benchmark "nhanh gấp X lần"; công ty/sản phẩm thực dùng Top K; "đảo dấu là cách chính thức".

## Ví dụ và demo dùng lại được
- Code: `episodes/2026-086-alg19-heap-lay-top-k-nhanh/research/code/topk_demo.py`, `snippet.py`, `output.txt` (Python 3.9.6, macOS arm64).
- Liên quan: `sorting.md`, `big-o.md`.
