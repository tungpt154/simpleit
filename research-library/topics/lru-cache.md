# lru-cache — LRU Cache (đuổi phần tử lâu chưa dùng nhất)

- **Tập dùng:** ALG-16 · **Cập nhật:** 2026-12-06 · **Trạng thái:** research xong; FACT-CHECK GATE của tập đã `passed` (2026-12-06, fact-checker độc lập — xem `fact-check.md` của tập). Gate kiểm các khẳng định dùng trong tập, không phải mọi dòng trong file này; dùng lại vẫn theo quy tắc ở README.
- **Một câu:** LRU đuổi phần tử lâu nhất chưa được dùng khi cache đầy; cài O(1) trung bình bằng hash map trỏ tới nút của doubly linked list giữ thứ tự dùng.

## Khẳng định đã kiểm chứng (tập đã qua gate)

| # | Khẳng định | Nguồn (URL + mục) | Hạng | Truy cập | Từ tập |
|---|---|---|---|---|---|
| K1 | `functools.lru_cache(maxsize=128, typed=False)` giữ tối đa maxsize cuộc gọi gần nhất; LRU hợp khi lần gọi gần đây dự đoán tốt lần sắp tới; `maxsize=None` tắt LRU; key phải hashable; `cache_info()` có hits/misses/maxsize/currsize; thread-safe nhưng hàm có thể bị gọi nhiều hơn 1 lần | https://docs.python.org/3/library/functools.html | A | 2026-12-06 | alg16 S1 |
| K2 | `OrderedDict.move_to_end(key, last=True)` và `popitem(last=False)` (FIFO); docs có công thức LRU dùng hai hàm này; docs không nêu Big-O cho OrderedDict | https://docs.python.org/3/library/collections.html | A | 2026-12-06 | alg16 S2 |
| K3 | dict get/set/delete O(1) trung bình (set amortized; worst case O(n) khi mọi key trùng hash); list xoá/chèn ở chỉ số k O(n-k) | https://docs.python.org/3/builtins/time-complexity.html | A | 2026-12-06 | alg16 S3 |
| K4 | CPython `_lru_cache_wrapper` (bản Python thuần) dùng `dict` + circular doubly linked list; hit → đưa nút về cuối bằng sửa con trỏ; đầy → bỏ nút cũ nhất, `del cache[oldkey]`; có RLock vì cập nhật danh sách không thread-safe; mặc định import bản C nếu có | https://raw.githubusercontent.com/python/cpython/main/Lib/functools.py | A | 2026-12-06 | alg16 S4 |
| K5 | Redis `allkeys-lru` đuổi key LRU khi vượt `maxmemory`; là **xấp xỉ** (lấy mẫu ngẫu nhiên, pool ứng viên từ 3.0, `maxmemory-samples`), vì LRU thật tốn thêm bộ nhớ; docs gợi ý là mặc định tốt khi một tập con key được truy cập nhiều hơn hẳn; có LFU/random/TTL | https://redis.io/docs/latest/develop/reference/eviction/ | A | 2026-12-06 | alg16 S5 |
| K6 | Tự chạy (Python 3.9.6): dung lượng 3, put A,B,C, get A, put D → đuổi B, thứ tự `['C','A','D']`; get C → `['A','D','C']`; test 100000 thao tác ngẫu nhiên dict+DLL khớp OrderedDict; `lru_cache(maxsize=2)` gọi 1,2,1,3,2,1 → `CacheInfo(hits=1, misses=5, maxsize=2, currsize=2)` | `episodes/2026-083-alg16-lru-cache-xoa-phan-tu-nao/research/code/lru_demo.py` + `output.txt` | A (tự chạy) | 2026-12-06 | alg16 E1 |

## Sắc thái và hiểu lầm phổ biến
- O(1) là trung bình (dựa vào dict), không tuyệt đối.
- `get` cũng làm mới thứ tự; put key sẵn có làm mới và không đuổi.
- LRU (thời điểm dùng gần nhất) khác FIFO (thứ tự thêm) và khác LFU (số lần dùng).
- Redis là xấp xỉ LRU, không phải LRU chính xác.
- Bản tự cài không thread-safe; CPython dùng khoá.
- OrderedDict: không có Big-O trong docs; không khẳng định O(1) từ docs.

## Không được nói (không có nguồn)
- Lịch sử/phát minh LRU; hit-rate/benchmark; tên công ty/sản phẩm khác dùng LRU.
- Cấu trúc chi tiết bản C của `lru_cache`.
- "Scan pollution" của LRU (chưa có nguồn A/B).
- Chính sách Redis mặc định.

## Ví dụ và demo dùng lại được
- `episodes/2026-083-alg16-lru-cache-xoa-phan-tu-nao/research/code/lru_demo.py`, `snippet.py` (dict+DLL, 38 dòng), `snippet_short.py` (OrderedDict, 16 dòng), `output.txt`.
- Liên quan: `hash-table` (ALG-05), `array-vs-linked-list` (ALG-04), `caching` (SYS-05).
