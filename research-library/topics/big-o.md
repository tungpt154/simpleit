# big-o — Big O (ký hiệu tiệm cận O)

- **Tập dùng:** ALG-02 (và nền cho ALG-05, ALG-06, ALG-09) · **Cập nhật:** 2026-12-06 · **Fact-check bởi:** fact-checker độc lập, tập `2026-068` (FACT-CHECK GATE passed; xem `fact-check.md` của tập).
- **Một câu:** Big O mô tả tốc độ tăng (cận trên tiệm cận) của số phép toán theo cỡ đầu vào n khi n đủ lớn, bỏ hằng số nhân và số hạng nhỏ; nó không phải thời gian chạy tính bằng giây.

## Khẳng định đã kiểm chứng

| # | Khẳng định | Nguồn (URL + mục) | Hạng | Truy cập | Từ tập |
|---|---|---|---|---|---|
| K1 | f(n) = O(g(n)) nếu tồn tại hằng c > 0 và n0 > 0 sao cho 0 ≤ f(n) ≤ c·g(n) với mọi n ≥ n0; g là cận trên tiệm cận của f | https://courses.ics.hawaii.edu/ics311_f26/Notes/Topic-03.html (mục Big-O); https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/c6d8f06c6f11e3342633dec85498f551_MIT6_006S20_r01.pdf (Asymptotic Notation); https://ocw.mit.edu/courses/6-046j-introduction-to-algorithms-sma-5503-fall-2005/18167c95317e5340225edcc885d0add4_lec2.pdf | A | 2026-12-06 | alg02 S1, S2, S5 |
| K2 | Big O bỏ hằng số nhân và số hạng bậc thấp; đa thức bậc d là O(n^d); 3n²+5n+7 ≤ 15n² với n ≥ 1 | https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/477c78e0af2df61fa205bcc6cb613ceb_MIT6_006S20_lec1.pdf (slide Efficiency); https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2008/0084579211f6874fb95258a10a701ae3_lec2.pdf; Topic-03 (S1); code E1 | A | 2026-12-06 | alg02 S1, S3, S4, E1 |
| K3 | Cách so sánh thuật toán bằng tiệm cận theo cỡ đầu vào nhằm **bỏ qua khác biệt hằng số của phần cứng**; đếm số phép toán thay vì đo giờ | MIT 6.006 Spring 2020 Recitation 1 (Efficiency) và Lecture 1 (slide Efficiency) | A | 2026-12-06 | alg02 S2, S3 |
| K4 | "Don't care about T(n) for small n"; hạng bậc cao nhất thắng khi n lớn | MIT 6.006 Spring 2008 Lecture 2 (Asymptotic Notation) | A | 2026-12-06 | alg02 S4 |
| K5 | Thứ tự tăng thường gặp: Θ(1), Θ(log n), Θ(n), Θ(n log n), Θ(n²), Θ(n^c), 2^Θ(n^c); tại n = 1000: log n ≈ 10, n log n ≈ 10.000, n² = 1.000.000; 2^1000 có 302 chữ số (≈ 1,07·10^301) | MIT 6.006 Spring 2020 Lecture 1 (bảng); code E1 (`step_count.py`) | A | 2026-12-06 | alg02 S3, E1 |
| K6 | Ví dụ **giả định** a(n) = 100·n và b(n) = n·n: n = 10 → 1.000 vs 100; n = 100 → 10.000 vs 10.000; n = 1000 → 100.000 vs 1.000.000; b ít bước hơn với n = 1..99, bằng nhau tại n = 100, nhiều hơn với n ≥ 101 | tự đếm — `episodes/2026-068-alg02-big-o-thuc-su-do-cai-gi/research/code/step_count.py` | A (tự chạy) | 2026-12-06 | alg02 E1 |
| K7 | Đo thời gian thật bằng `timeit` (lặp nhiều lần, lấy min) hoặc profiler; cProfile là alias của `profiling.tracing` từ Python 3.15 | https://docs.python.org/3/library/timeit.html ; https://docs.python.org/3/library/profile.html | A | 2026-12-06 | alg02 S6, S7 |
| K8 | Big O thường dùng cho phân tích trường hợp xấu nhất vì là cận trên; một cận trên của worst case cũng là cận trên cho mọi trường hợp khác | Topic-03 (S1), mục Big-O | A | 2026-12-06 | alg02 S1 |

## Sắc thái và hiểu lầm phổ biến
- O(n) chỉ nhanh hơn O(n²) khi n đủ lớn (n ≥ n0), không phải mọi n. Với n nhỏ, hằng số có thể đảo thứ tự.
- Điểm hòa vốn n = 100 là tính chất của cặp hàm giả định 100·n và n², không phải của O(n) vs O(n²) nói chung.
- "O(n²)" là một **tập hàm**; "f(n) = O(g(n))" thực ra là "f ∈ O(g)". Cận lỏng vẫn đúng (n cũng là O(n²)).
- Bỏ hằng số chỉ khi so **tốc độ tăng**; hằng số quyết định giây thật.
- Cùng O(n) vẫn có thể chạy nhanh chậm khác nhau (hằng số, ngôn ngữ, phần cứng, cache).
- n là cỡ đầu vào, không luôn là "số phần tử".
- Đếm bước ≠ đo giây. Không gắn "1 bước = 1 ns".
- Tên module profiler đổi theo phiên bản Python (3.15: `profile` deprecated, thay bằng `profiling.tracing`); `timeit` ổn định.

## Không được nói (đã bị bác hoặc không có nguồn)
- "Big O là trường hợp xấu nhất" như một định nghĩa — sai khái niệm (case ≠ ký hiệu); chỉ nói được "O hay dùng cho worst case". Không có nguồn đã đọc ghi nguyên văn "O áp cho best case".
- "2^1000 ≈ 10^300": làm tròn trong một số slide; đúng là ≈ 1,07·10^301 (302 chữ số).
- Mọi con số giây / "máy làm 10^9 phép mỗi giây" cho 100·n vs n²: không tự đo, không dùng.
- "O(1) luôn nhanh": không có nguồn.
- CLRS: không mở được toàn văn, không trích nguyên văn CLRS.

## Ví dụ và demo dùng lại được
- Code chạy được: `episodes/2026-068-alg02-big-o-thuc-su-do-cai-gi/research/code/step_count.py`, `onscreen.py` (Python 3.9.6, macOS arm64, 2026-12-06); `timing_vs_steps.py` chỉ cho ghi chú nội bộ.
