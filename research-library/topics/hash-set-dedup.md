# hash-set-dedup — Tìm phần tử trùng: vòng lặp lồng nhau vs set

- **Tập dùng:** ALG-13 · **Cập nhật:** 2026-12-06 · **Trạng thái:** research xong; FACT-CHECK GATE của tập đã `passed` (2026-12-06, fact-checker độc lập — xem `fact-check.md` của tập). Gate kiểm các khẳng định dùng trong tập, không phải mọi dòng trong file này; dùng lại vẫn theo quy tắc ở README.
- **Một câu:** Tìm trùng bằng hai vòng lồng nhau tốn n(n-1)/2 phép so sánh (O(n^2)); dùng `set` chỉ cần n lần tra, mỗi lần O(1) trung bình, đổi lại tốn bộ nhớ và phần tử phải hashable.

## Khẳng định (tập đã qua gate)

| # | Khẳng định | Nguồn (URL + mục) | Hạng | Truy cập | Từ tập |
|---|---|---|---|---|---|
| K1 | List `x in l` O(n); set `x in s`, `add`, `discard` O(1); `add` amortized (đôi khi O(n) khi resize); union O(len(s1)+len(s2)); intersection O(min) | https://docs.python.org/3/library/time-complexity.html (list, set, Notes [1]) | A | 2026-12-06 | alg13 S1 |
| K2 | Thời gian của dict/set là **average-case**: giả định hash đủ tốt, khoá phân bố đều, hash/so sánh O(1); xấu nhất (mọi khoá cùng hash) mỗi thao tác O(n); bảng nói về CPython | time-complexity.html (mục dict, set; đầu trang) | A | 2026-12-06 | alg13 S1 |
| K3 | Set là tập không thứ tự các đối tượng phân biệt, hashable; công dụng gồm membership testing và loại trùng; set không ghi thứ tự chèn; set (mutable) không dùng làm phần tử set khác, frozenset thì được | https://docs.python.org/3/library/stdtypes.html#set-types-set-frozenset | A | 2026-12-06 | alg13 S2 |
| K4 | Hashable: hash không đổi suốt đời, có `__eq__`, bằng nhau thì cùng hash; list/dict không hashable; tuple/frozenset hashable nếu phần tử hashable | https://docs.python.org/3/glossary.html#term-hashable | A | 2026-12-06 | alg13 S3 |
| K5 | Set CPython: Algorithm D Knuth, hybrid linear + randomized probing (LINEAR_PROBES 9), tối ưu cả trường hợp tìm thấy lẫn không thấy | https://raw.githubusercontent.com/python/cpython/main/Objects/setobject.c (comment đầu file) | A | 2026-12-06 | alg13 S4 |
| K6 | Tự chạy (Python 3.9.6): [7,3,9,3,5,7] → 15 cặp vs 6 lần tra, trùng {3,7}; mọi id khác nhau: n=100 → 4.950 cặp, n=1.000 → 499.500, n=1.000.000 → 499.999.500.000 (công thức); `{[1,2]}` TypeError unhashable type 'list'; `{1,1.0,True}` → `{1}`; hash luôn =1 → 1.000 insert = 605.201 lần `__eq__`; getsizeof list 1M int 8.000.056 B vs set 33.554.648 B | `episodes/2026-080-alg13-tim-phan-tu-trung-trong-1-trieu-ban-ghi/research/code/dedup_demo.py` + `output.txt` | A (tự chạy) | 2026-12-06 | alg13 E1 |
| K7 | Đo máy này: set 1M id ngẫu nhiên 0,104 s; lồng nhau n=3.000 0,173 s (4.498.500 cặp). Ngoại suy 1M ~19.000 s là **ước lượng, không đo** | dedup_demo.py (như K6) | A (tự chạy) | 2026-12-06 | alg13 E1 |

## Sắc thái và hiểu lầm phổ biến
- Set O(1) là trung bình/kỳ vọng; add amortized; xấu nhất O(n) mỗi thao tác.
- `x in list` là O(n): vòng lặp với `if x in list` vẫn O(n^2).
- Set không giữ thứ tự; muốn giữ thứ tự xuất hiện đầu tiên cần cấu trúc phụ.
- Phần tử phải hashable: chuyển record sang tuple/khoá id; tuple chứa list vẫn lỗi.
- "Trùng" theo `==`/hash: `1 == 1.0 == True`; "a" khác "A" và "a ".
- Đếm cặp n(n-1)/2, Big O bỏ hằng số; Big O không phải số giây.
- Số byte/giây là đo máy này, không phổ quát.

## Không được nói (không có nguồn)
- Sự cố/postmortem thật về dữ liệu trùng; tên công ty/sản phẩm.
- Docs database (DISTINCT/UNIQUE index) và sort-to-dedupe: chưa mở nguồn.
- Hệ số bộ nhớ set/list như quy luật; "nhanh gấp N lần" tổng quát; ngưỡng n mà set thắng.
- Bloom filter/dữ liệu không vừa RAM.

## Ví dụ và demo dùng lại được
- `episodes/2026-080-alg13-tim-phan-tu-trung-trong-1-trieu-ban-ghi/research/code/dedup_demo.py`, `snippet.py`, `output.txt` (Python 3.9.6, macOS arm64, 2026-12-06).
- Liên quan: `hash-table`, `big-o`, `complexity-analysis`.
