# binary-search — Tìm kiếm nhị phân (chia đôi)

- **Tập dùng:** ALG-03 (liên quan ALG-04, ALG-09) · **Cập nhật:** 2026-12-06 · **Fact-check bởi:** fact-checker độc lập, tập `2026-070` (FACT-CHECK GATE passed; xem `fact-check.md` của tập).
- **Một câu:** Binary search tìm trong mảng **đã sắp xếp** bằng cách so với phần tử giữa rồi bỏ nửa không chứa đích; số lần so sánh tối đa ≤ ⌊log₂ n⌋ + 1.

## Khẳng định đã kiểm chứng

| # | Khẳng định | Nguồn (URL + mục) | Hạng | Truy cập | Từ tập |
|---|---|---|---|---|---|
| K1 | Binary search trong mảng có thứ tự N khoá dùng không quá lg N + 1 lần so sánh (tìm thấy hoặc không, trường hợp xấu nhất) | https://algs4.cs.princeton.edu/31elementary/ (Proposition B) | A | 2026-12-06 | alg03 S2 |
| K2 | Mảng phải được sắp xếp; nếu không, kết quả không xác định (Java: "If it is not sorted, the results are undefined.") | https://raw.githubusercontent.com/openjdk/jdk/master/src/java.base/share/classes/java/util/Arrays.java (Javadoc `binarySearch(int[], int)`); https://docs.python.org/3/library/bisect.html ("assuming that a is already sorted") | A | 2026-12-06 | alg03 S3, S4 |
| K3 | Cận ⌊log₂ n⌋+1 khớp đếm thật: n = 16 → 5; n = 1.000 → 10; n = 1.000.000 → 20 (quét mọi x); tuần tự tối đa n lần. "Lần so sánh" = một lần đọc a[i] đối chiếu với x | tự chạy: `episodes/2026-070-alg03-binary-search-nhanh-den-vay/research/code/onscreen_alg03.py` | A (tự chạy) | 2026-12-06 | alg03 E1 |
| K4 | `bisect_left(a, x)` trả điểm chèn bên **trái** các phần tử bằng x (`a[lo:ip]` < x, `a[ip:hi]` >= x); `bisect_right`/`bisect` trả điểm chèn bên **phải** (`<= x` / `> x`); tham số `key` thêm ở Python 3.10 | https://docs.python.org/3/library/bisect.html (docs 3.15.2) | A | 2026-12-06 | alg03 S3 |
| K5 | CPython `bisect_left` dùng `mid = (lo + hi) // 2`, `while lo < hi`; bản C `_bisect` ghi đè nếu import được | https://raw.githubusercontent.com/python/cpython/main/Lib/bisect.py | A | 2026-12-06 | alg03 S5 |
| K6 | Lỗi `int mid =(low + high) / 2;` trong `java.util.Arrays` (Bloch, 2006-06-02): tổng tràn thành số âm, ném `ArrayIndexOutOfBoundsException`, xảy ra với mảng ≥ 2^30 phần tử; sửa: `low + ((high - low) / 2)` hoặc `(low + high) >>> 1`; OpenJDK hiện dùng `>>> 1` | https://research.google/blog/extra-extra-read-all-about-it-nearly-all-binary-searches-and-mergesorts-are-broken/ ; https://raw.githubusercontent.com/openjdk/jdk/master/src/java.base/share/classes/java/util/Arrays.java (`binarySearch0`) | A | 2026-12-06 | alg03 S1, S4 |
| K7 | Mảng: `get_at(i)` O(1); linked list: `get_at(i)` O(n); Python `list` là dynamic array | https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/79a07dc1cb47d76dae2ffedc701e3d2b_MIT6_006S20_lec2.pdf (bảng worst case, mục Linked List/Dynamic Array) | A | 2026-12-06 | alg03 S6 |
| K8 | Theo Bloch trích Bentley (*Programming Pearls*): binary search đầu tiên được công bố 1946, bản đúng cho mọi n chỉ xuất hiện 1962 | Google Research Blog (K6) | B (trích gián tiếp) | 2026-12-06 | alg03 S1 |

## Sắc thái và hiểu lầm phổ biến
- 20 (với n = 1.000.000) là **tối đa**; nhiều lần tìm chỉ cần ít hơn (16 phần tử tìm 38: 4 lần, tuần tự 13 lần).
- Định nghĩa "lần so sánh" phải nhất quán giữa hai thuật toán. Đếm `==` và `<` riêng thì số khác.
- Mỗi bước giữ lại **khoảng** một nửa, không phải đúng một nửa (16 → 8 → 4 → 1 trong ví dụ).
- Lỗi tràn là lỗi của **cách tính mid** trong ngôn ngữ int cố định (Java/C/C++), không phải của thuật toán; Python int không giới hạn (quan sát từ code, không trích docs).
- `bisect_*` trả **điểm chèn**, không trả -1; muốn biết có x không: `i < len(a) and a[i] == x`. Docs bisect không ghi "O(log n) so sánh" cho `bisect_left`.
- Hai kiểu biên (khoảng đóng `lo <= hi` / nửa mở `lo < hi`) đều đúng nếu nhất quán; trộn lẫn thì sai (off-by-one).
- Bất biến để mô tả thay vì học thuộc: "nếu x có trong mảng thì nằm trong a[lo..hi]" (Sedgewick–Wayne; Bloch nhấn mạnh invariants).
- "Binary search trên linked list không có lợi" là **suy luận** từ K7, không phải câu trích.

## Không được nói (đã bị bác hoặc không có nguồn)
- Trích CLRS/Knuth (chưa mở được toàn văn).
- Số bug ID / ngày sửa / phiên bản JDK sửa lỗi Bloch (không đọc được bugs.java.com; blog không ghi).
- "Chỉ 10% lập trình viên viết đúng binary search" (không có nguồn).
- "Nhanh hơn 50.000 lần" như tốc độ thật; chỉ là tỉ lệ số lần so sánh tối đa (1.000.000 / 20).
- Mọi benchmark giây.
- "Python bisect: O(log n) theo docs" (docs không ghi).

## Ví dụ và demo dùng lại được
- Code chạy được: `episodes/2026-070-alg03-binary-search-nhanh-den-vay/research/code/onscreen_alg03.py` + `output.txt` (Python 3.9.6, macOS arm64, 2026-12-06).
- Ví dụ công khai: bài Bloch 2006 về `java.util.Arrays` (K6).
