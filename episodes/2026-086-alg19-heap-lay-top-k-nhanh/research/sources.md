# Sources — 2026-086-alg19-heap-lay-top-k-nhanh

Thư viện: topic `heap-top-k` chưa có. Có liên quan: `sorting` (sắp xếp O(n log n)), `big-o`. Không có nguồn heap sẵn → research mới.

**Phiên bản:** docs Python 3.15.2 (trang heapq); code chạy Python 3.9.6, macOS arm64. Truy cập tất cả: 2026-12-06. Các trang đọc qua WebFetch (tóm tắt trích có kiểm tra), không đọc toàn trang.

| ID | Hạng | Tiêu đề | URL | Truy cập | Hỗ trợ khẳng định |
|----|------|---------|-----|----------|-------------------|
| S1 | A | Python 3.15.2 Library — `heapq` Heap queue algorithm | https://docs.python.org/3/library/heapq.html | 2026-12-06 | "Min-heaps are binary trees for which every parent node has a value less than or equal to any of its children"; "its smallest element is always the root, `heap[0]`". · `heapify`: "in-place, in linear time". · `heappush`/`heappop` giữ bất biến min-heap; `heappop` trả phần tử nhỏ nhất, `heap[0]` xem không pop. · `heappushpop`, `heapreplace` ("more appropriate when using a fixed-size heap"). · `nlargest(n, iterable, key=None)`: "Equivalent to: sorted(iterable, key=key, reverse=True)[:n]". · "The latter two functions perform best for smaller values of n. For larger values, it is more efficient to use the sorted() function. Also, when n==1, it is more efficient to use the built-in min() and max()". · Theory: "percolate this new 0 down the tree ... This is clearly logarithmic on the total number of items in the tree"; "By iterating over all items, you get an O(n log n) sort". · Heapsort trong docs "not stable". · Max-heap: `heappush_max`, `heappop_max`, `heapify_max`... "Added in version 3.14" (không có ở 3.9). Docs **không** mô tả mẹo đảo dấu. · Ghi chú tie-break khi priority bằng nhau (entry count). |
| S2 | A | CPython `Lib/heapq.py` (nhánh main) | https://raw.githubusercontent.com/python/cpython/main/Lib/heapq.py | 2026-12-06 | `heapify`: "Transform list into a heap, in-place, in O(len(x)) time." · `nlargest` trong CPython: lối tắt n==1 dùng `max()`; "When n>=size, it's faster to use sorted()"; đường chính dựng heap kích thước n từ n phần tử đầu (`result = [(elem, i) ...]`, `heapify(result)`, `top = result[0][0]`) rồi thay phần tử nhỏ nhất bằng `heapreplace` khi gặp phần tử lớn hơn. → cách làm "min-heap kích thước k" là đúng cách thư viện chuẩn làm (mô tả theo đoạn trích đọc; không đọc từng dòng). |
| S3 | B | Sedgewick & Wayne, Algorithms 4th ed — 2.4 Priority Queues (book site, Princeton) | https://algs4.cs.princeton.edu/24pq/ | 2026-12-06 | Heap-ordered: khoá mỗi nút >= hai con. Mệnh đề: insert cần "no more than 1 + lg n compares", remove-the-maximum "no more than 2 lg n compares" (n = kích thước heap). TopM được mô tả là client "prints out the M largest transactions"; **trang không nêu độ phức tạp của TopM** → O(n log k) ở đây là suy ra từ S3 (mỗi thao tác log k vì heap chỉ có k phần tử) x n phần tử. |
| E1 | A (tự chạy) | `research/code/topk_demo.py` + `output.txt`, `snippet.py` + `snippet_output.txt` (Python 3.9.6, `python3 -I`) | episodes/2026-086-alg19-heap-lay-top-k-nhanh/research/code/ | 2026-12-06 | `top_k([52,91,17,88,64,95,30,77], 3)` → `[95, 91, 88]` == `sorted(..., reverse=True)[:3]`; heap[0] theo từng bước: 52,52,17,52,64,88,88,88; 2000 bộ ngẫu nhiên top_k == nlargest == sorted()[:k] (kể cả trùng, âm, k>n, rỗng); n=100000, k=10 dữ liệu ngẫu nhiên (seed 7) chỉ 131 lần vào heap; dữ liệu tăng dần → 100000 lần (= n, xấu nhất); `heapify([9,4,7,1,8,2])` → `[1, 4, 2, 9, 8, 7]`. |
| S4 | A/B | Tập ALG-09 (topic `sorting` trong thư viện, đã qua gate): Timsort `Objects/listsort.txt` ("less than lg(N!) comparisons") và Sedgewick & Wayne 2.2 (cận dưới ~lg(N!) so sánh với sắp xếp dựa trên so sánh) | `research-library/topics/sorting.md`; https://github.com/python/cpython/blob/main/Objects/listsort.txt | 2026-12-06 (fact-checker mở lại listsort.txt) | "Sắp xếp hết ≈ n log n so sánh" (nhịp 2, 5). Không nói "Timsort O(n log n) worst case". Thêm sau gate (m1). |

## Ghi chú về cách dùng khẳng định
- **O(n log k):** suy luận từ S3 (mỗi push/replace/pop trên heap k phần tử là O(log k)) + S1 (heapreplace). Nguồn A/B không trích nguyên "O(n log k)" trong các trang đã đọc → trong script nên nói "mỗi lần chỉnh heap tốn ~log k, nên tổng ~n log k" và gắn nhãn suy ra, hoặc kiểm chứng thêm ở fact-check.
- **Sắp xếp O(n log n):** S1 chỉ nêu heapsort O(n log n) trong Theory; "sorted() O(n log n)" cụ thể của Timsort nằm ở topic `sorting` trong thư viện (đã kiểm chứng ở tập ALG-09), tái sử dụng.
- **Heap k nhỏ so với n** mới có lợi: S1 tự nói nlargest tốt cho n nhỏ, k lớn thì dùng sorted().
- **Không benchmark**: không đo thời gian, không có số "nhanh gấp X lần".

## Không tìm được nguồn (phải bỏ khỏi script)
- Trích nguyên văn "O(n log k)" từ nguồn A/B: không tìm thấy trong các trang đã mở (chỉ suy ra).
- Ngưỡng cụ thể "k bao nhiêu thì sorted() nhanh hơn heap": docs chỉ nói định tính; không nêu số.
- Ví dụ sản phẩm/công ty thực dùng Top K (bảng xếp hạng, trending...): không có nguồn A/B đã mở; chỉ dùng dữ liệu giả định.
- Tốc độ thực tế nhanh hơn/chậm hơn sorted() trên dữ liệu thật: không đo, không nói.
- Chi tiết CLRS/Knuth: sách không truy cập được.
