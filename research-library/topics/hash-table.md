# hash-table — Bảng băm (Hash Map / Hash Table)

- **Tập dùng:** ALG-05 (liên quan ALG-13, ALG-20, ALG-27, SEC-05/06) · **Cập nhật:** 2026-12-06 · **Fact-check bởi:** fact-checker độc lập, tập `2026-072` (FACT-CHECK GATE passed 2026-12-06; xem `fact-check.md` của tập). Khẳng định đã qua gate; điều gate ghi là "không nên nói" vẫn có hiệu lực.
- **Một câu:** Hash table dùng hàm băm để đổi khoá thành chỉ số bucket, nên tra cứu nhảy thẳng tới bucket; collision (hai khoá cùng bucket) xử lý bằng chaining hoặc open addressing; O(1) chỉ là **kỳ vọng/trung bình**, xấu nhất O(n).

## Khẳng định đã kiểm chứng

| # | Khẳng định | Nguồn (URL + mục) | Hạng | Truy cập | Từ tập |
|---|---|---|---|---|---|
| K1 | Hàm băm h(k) ánh xạ khoá sang {0..m-1}; nếu m << u thì không hàm băm nào đơn ánh (chuồng bồ câu) nên luôn có hai khoá cùng chỉ số (collision) | https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/ce9e94705b914598ce78a00a70a1f734_MIT6_006S20_lec4.pdf (mục Hashing) | A | 2026-12-06 | alg05 S1 |
| K2 | Hai cách xử lý collision: open addressing (cất ở ô khác trong mảng) hoặc chaining (cấu trúc khác, "chain") | MIT 6.006 lec4 (như K1) | A | 2026-12-06 | alg05 S1 |
| K3 | Chaining: nếu khoá phân bố đều, độ dài chuỗi n/m = O(1) nên mọi thao tác O(1); nếu không (vd. h(k) = hằng số) chuỗi Θ(n) | MIT 6.006 lec4 (mục Chaining) | A | 2026-12-06 | alg05 S1 |
| K4 | Với họ hàm băm universal, kỳ vọng độ dài chuỗi ≤ 1 + (n-1)/m; load factor α = n/m = O(1) → O(1) kỳ vọng; rebuild khi n/m lệch → expected amortized O(1). Bảng: hash table find(k) = 1(e), insert/delete = 1(a)(e) | MIT 6.006 lec4 (mục Hash Functions, Dynamic) | A | 2026-12-06 | alg05 S1 |
| K5 | Tìm bằng băm gồm hai phần: hàm băm + giải quyết collision; hàm băm tốt: deterministic, hiệu quả, phân bố đều; Assumption J (uniform hashing); chaining: số so sánh tỉ lệ N/M (phụ thuộc Assumption J); linear probing: load factor α = N/M < 1, probe TB ~ 1/2(1+1/(1-α)) hit, ~ 1/2(1+1/(1-α)^2) miss | https://algs4.cs.princeton.edu/34hash/ | A | 2026-12-06 | alg05 S2 |
| K6 | CPython `dict` dùng open addressing ("preferred over chaining since the link overhead ... 100%"), dựa trên Algorithm D Knuth Vol.3 §6.4; chỉ số đầu = hash mod kích thước bảng; probe `j = (5*j+1) mod 2^i` + perturb | https://raw.githubusercontent.com/python/cpython/main/Objects/dictobject.c (comment trước hàm lookup, mục "Major subtleties") | A | 2026-12-06 | alg05 S3 |
| K7 | CPython resize khi bảng đầy USABLE_FRACTION = 2/3; kích thước tối thiểu `PyDict_MINSIZE` = 8; `hash(i) == i` cho int nhỏ | dictobject.c (như K6) | A | 2026-12-06 | alg05 S3 |
| K8 | Khoá dict/set phải hashable: hash không đổi suốt đời, có `__eq__`, hai khoá bằng nhau phải cùng hash; list/dict/set không dùng làm khoá; `1`, `1.0`, `True` cùng một ô | https://docs.python.org/3/glossary.html (hashable); https://docs.python.org/3/library/stdtypes.html#mapping-types-dict-frozendict; https://docs.python.org/3/reference/datamodel.html#object.__hash__ | A | 2026-12-06 | alg05 S4, S5, S6 |
| K9 | `hash()` của `str`/`bytes` được "salted" ngẫu nhiên: cố định trong một tiến trình, khác giữa các lần chạy (từ 3.3); mục đích chống DoS làm dict chậm O(n^2) | https://docs.python.org/3/reference/datamodel.html#object.__hash__ (Note) | A | 2026-12-06 | alg05 S5 |
| K10 | Ví dụ đếm tái lập (Python 3.9.6): 6 khoá, M = 8, hash = tổng mã ký tự mod 8 → dog và owl cùng bucket 2; số so sánh: 1 mỗi khoá, owl 2 (tổng 7). 1.000 khoá "user0".."user999", hàm nhân 31: TB so sánh M = 8: 63,00; 64: 15,13; 512: 2,60; 1024: 2,18; 4096: 1,07; hash h(k)=0: TB 500,5, tối đa 1.000 | tự chạy: `episodes/2026-072-alg05-hash-map-tim-o-1-bang-cach-nao/research/code/onscreen_alg05.py` | A (tự chạy) | 2026-12-06 | alg05 E1 |

## Sắc thái và hiểu lầm phổ biến
- O(1) là **kỳ vọng/trung bình** (và amortized cho thao tác thêm), cần hàm băm phân bố đều và load factor nhỏ; xấu nhất Θ(n). Không nói "luôn O(1)".
- O(1) không phải "1 so sánh": là chi phí không tăng theo n.
- Collision là bình thường, không phải lỗi/mất dữ liệu.
- Python `dict` = open addressing (theo mã nguồn CPython); chaining là mô hình giáo trình. Nếu hình minh hoạ chaining, nói rõ là mô hình.
- Load factor chaining (n/M, có thể > 1) khác open addressing (< 1).
- `hash()` trả số nguyên lớn; chỉ số bucket = hash mod kích thước.
- `hash('...')` của str đổi theo tiến trình; dùng hàm băm tự viết để ví dụ tái lập.
- Hash table không hỗ trợ tìm min/max/duyệt có thứ tự nhanh (O(n) trong bảng MIT); dict giữ thứ tự chèn (3.7+) là chuyện khác.
- Hàm "tổng mã ký tự" là hàm băm yếu (anagram trùng; TB 23,91 với 1.000 khoá "userN", M = 1024).

## Không được nói (đã bị bác hoặc không có nguồn)
- Bảng độ phức tạp chính thức của docs Python cho dict (get/set O(1) average, O(n) worst): **chưa đọc được** (wiki nạp động) → không trích "theo docs Python".
- Hash flooding chi tiết, consistent hashing (ngoài phạm vi ALG-05).
- Lịch sử hash table (Luhn/IBM): chưa có nguồn.
- Benchmark giây dict vs list; so sánh bộ nhớ: không đo.
- Tên thuật toán hash của str (SipHash): chỉ thấy `sys.hash_info.algorithm` qua code, chưa mở docs.
- CLRS/Knuth: không mở được toàn văn, không trích.

## Ví dụ và demo dùng lại được
- Code chạy được: `episodes/2026-072-alg05-hash-map-tim-o-1-bang-cach-nao/research/code/onscreen_alg05.py` + `output.txt` (Python 3.9.6, macOS arm64, 2026-12-06).
- Ví dụ công khai: `Objects/dictnotes.txt` của CPython (dict dùng để đếm phần tử, loại trùng, kiểm tra thành viên).
