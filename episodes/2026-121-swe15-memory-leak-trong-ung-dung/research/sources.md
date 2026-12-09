# Sources — 2026-121-swe15-memory-leak-trong-ung-dung

| ID | Hạng | Tiêu đề | URL | Truy cập | Hỗ trợ khẳng định |
|----|------|---------|-----|----------|-------------------|
| S1 | A | Python docs · tracemalloc — Trace memory allocations (trang 3.15; module có từ 3.4) | https://docs.python.org/3/library/tracemalloc.html | 2026-12-10 | tracemalloc là công cụ debug theo dõi khối nhớ Python cấp phát; so sánh hai snapshot để phát hiện memory leak (`take_snapshot`, `Snapshot.compare_to`); snapshot không gồm khối cấp phát trước khi bắt đầu trace; có overhead. |
| S2 | A | Python Language Reference · Data model §3.1 Objects, values and types | https://docs.python.org/3/reference/datamodel.html | 2026-12-10 | Object không bị huỷ tường minh; khi unreachable thì có thể bị thu gom; không thu object còn reachable; CPython dùng đếm tham chiếu + phát hiện vòng tham chiếu trễ, không bảo đảm thu rác có vòng; không dựa vào việc huỷ tức thì. |
| S3 | A | Python docs · weakref — Weak references | https://docs.python.org/3/library/weakref.html | 2026-12-10 | Tham chiếu yếu không giữ object sống; dùng cho cache/mapping chứa object lớn; `WeakValueDictionary`, `WeakSet`, `WeakMethod`. |
| S4 | A | Python docs · functools — `lru_cache`, `cache` | https://docs.python.org/3/library/functools.html | 2026-12-10 | `lru_cache` lưu tối đa `maxsize` lời gọi gần nhất; `maxsize=None` thì cache có thể lớn không giới hạn; cache giữ tham chiếu tới đối số và giá trị trả về đến khi bị đẩy ra hoặc `cache_clear()`; `cache_info()` có `currsize`; `functools.cache` không giới hạn. |
| S5 | B | MDN · Memory management (JavaScript) | https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Memory_management | 2026-12-10 | GC quy "không còn cần" về "không thể truy cập (unreachable)"; là xấp xỉ vì bài toán tự động xác định bộ nhớ còn cần hay không là không giải được (undecidable). Nguồn chung cho ngôn ngữ có GC, không riêng Python. |
| S6 | A | Python docs · gc — Garbage Collector interface | https://docs.python.org/3/library/gc.html | 2026-12-10 | Collector bổ sung cho đếm tham chiếu; `gc.collect()` chạy thu gom đầy đủ. |
| D1 | A (tự chạy) | Demo cache toàn cục vs `lru_cache` | [demo.py](code/demo.py), [verify.py](code/verify.py), [output.txt](code/output.txt), [onscreen_leak.py](code/onscreen_leak.py) | 2026-12-10 | Python 3.9.6: dict toàn cục còn 1000 mục sau `gc.collect()`; 2000 mục sau 2000 key; `lru_cache(maxsize=128)` dừng ở 128; tracemalloc chênh lệch cache lỗi > 5× cache giới hạn (so tương đối). |

## Không tìm được nguồn (phải bỏ khỏi script)
- Tuyên bố "listener/callback không gỡ là nguyên nhân leak phổ biến": không có trang Python chính thức mở được nói vậy; bỏ khỏi VO (chỉ còn "danh sách/dict toàn cục", hậu quả suy ra từ S2 và D1).
- Tuyên bố "tham chiếu vòng không phải nguyên nhân leak": S2 nói CPython không bảo đảm thu rác có vòng; không đủ để phát biểu mạnh hơn. Bỏ khỏi VO.
- "Memory leak" như một định nghĩa chuẩn: S1 dùng từ nhưng không định nghĩa; S5 không định nghĩa (và câu "circular references are a common cause" là đặc thù JS cũ, không dùng). VO dùng cách diễn đạt mô tả, không trích định nghĩa.
- Mọi số MB, tốc độ, tỷ lệ hit: không dùng.
- C/C++ malloc/free: không có nguồn đã mở, bỏ.
