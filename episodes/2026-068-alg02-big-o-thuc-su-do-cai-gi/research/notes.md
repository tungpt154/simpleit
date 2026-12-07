# Research notes — ALG-02 · Big O thực sự đo cái gì?

Ngày: 2026-12-06. Code chạy trên Python 3.9.6 (CPython, macOS arm64). Thư viện research chưa có gì về chủ đề này; toàn bộ là research mới. Nguồn tham chiếu: S1–S7; bằng chứng tự chạy: E1.

## Ý chính (để scriptwriter bám)
**Big O không đo giây. Nó mô tả số bước (phép toán) tăng theo kích thước đầu vào n như thế nào khi n lớn, bỏ qua hằng số nhân và số hạng nhỏ. Nên O(n) chưa chắc nhanh hơn O(n²) với n nhỏ; n đủ lớn thì hạng tăng nhanh hơn thua. Muốn biết giây thật thì phải đo.**

## Tóm tắt dễ hiểu (mỗi ý gắn ID nguồn)

1. **Định nghĩa hình thức (KĐ1).** f(n) = O(g(n)) nếu tồn tại hằng c > 0 và n0 > 0 sao cho 0 ≤ f(n) ≤ c·g(n) với mọi n ≥ n0 [S1, S5]. MIT 6.006 phát biểu tương tự: g(n) ∈ O(f(n)) iff tồn tại c dương và n0 nguyên dương sao cho g(n) ≤ c·f(n) với mọi n ≥ n0 [S2]. S1 mô tả: "sau một điểm nào đó f(n) tăng không nhanh hơn g(n)", tức g(n) là **cận trên tiệm cận** [S1]; S2: "upper bounds the asymptotic growth of a function for sufficiently large n". Nói gọn trong video: "Big O là cận trên cho tốc độ tăng khi n đủ lớn".
2. **Bỏ hằng số nhân và số hạng nhỏ (KĐ2).** S3: "Asymptotic Notation: ignore constant factors and low order terms". S4: T(n) = 4n² − 2n + 2 → "chỉ quan tâm hạng bậc cao nhất, bỏ luôn hệ số vì ta quan tâm tốc độ tăng". S1: đa thức bậc d là O(n^d). Tự kiểm tra: 3n² + 5n + 7 ≤ 15n² với mọi n ≥ 1 (c = 15, n0 = 1), vậy 3n² + 5n + 7 = O(n²) [E1]; với c = 4 thì n0 = 7 [E1]. Tỉ số f(n)/n² → 3 khi n lớn [E1].
3. **Big O không đo giây (KĐ3).** Tài nguyên dùng (thời gian, bộ nhớ) phụ thuộc cả thuật toán lẫn máy; MIT 6.006 chọn so sánh bằng hiệu năng tiệm cận theo cỡ đầu vào **để bỏ qua khác biệt hằng số do phần cứng** [S2]. Slide Lecture 1: "Could measure time, but want performance to be machine independent. Idea: count number of fixed-time operations" [S3]. Vậy O(…) là **về số phép toán**, độc lập máy. Hệ quả: hai thuật toán cùng O(n) vẫn có thể chạy nhanh chậm khác nhau [E1: vòng lặp Python so với `sum()` cùng O(n), chênh khoảng 5,1× trên máy này — **chỉ là ghi chú nội bộ, không đưa số giây vào video**; số giây phụ thuộc máy]. Python docs cho `timeit`/profiler là công cụ đo thời gian thật [S6, S7].
4. **Với n nhỏ, hạng tăng nhanh hơn có thể nhanh hơn (KĐ4, ví dụ hook).** Ví dụ **giả định** (không phải thuật toán có thật): a(n) = 100·n bước (O(n)), b(n) = n·n bước (O(n²)). Số bước **đếm bằng vòng lặp thật** [E1]:

   | n | a(n) = 100·n | b(n) = n·n | ít bước hơn |
   |---|---|---|---|
   | 10 | 1.000 | 100 | b |
   | 100 | 10.000 | 10.000 | bằng nhau |
   | 1.000 | 100.000 | 1.000.000 | a |

   b ít bước hơn a với mọi n từ 1 đến 99, bằng nhau duy nhất ở n = 100, nhiều hơn với mọi n ≥ 101 (kiểm tra n ≤ 2000) [E1]. Tỉ số b/a = 0,1 · 1 · 10 · 100 tại n = 10 · 100 · 1.000 · 10.000 [E1]. Ý nghĩa: S4 "Don't care about T(n) for small n". **Điểm hòa vốn n = 100 là tính chất của cặp hàm giả định này, không phải của O(n) vs O(n²) nói chung.**
5. **"Big O = trường hợp xấu nhất" (KĐ5) — sắc thái.** S1: "Big-O is commonly used for worst case analyses, because it gives an upper bound on growth rate", và "Analyses may examine: Worst case, Best case, Average case". Cần phân biệt hai khái niệm: (a) *trường hợp* (best/avg/worst) là cách chọn hàm f(n) cần đo; (b) *ký hiệu* O/Ω/Θ là cách mô tả tốc độ tăng của hàm đó. S4 định nghĩa T(n) là worst case rồi mới đưa ký hiệu vào. **Quyết định: không đưa vào video** (rườm, brief cho phép bỏ), chỉ để ghi chú; nếu nhắc thì chỉ nói "O là cận trên cho tốc độ tăng". Nguồn không nêu nguyên văn "O áp cho best case" (xem sources.md, mục không tìm được).
6. **Bảng thứ tự tăng (KĐ6).** Thứ tự: hằng số O(1) < logarit O(log n) < tuyến tính O(n) < log-tuyến tính O(n log n) < bậc hai O(n²) < đa thức < mũ — đây đúng thứ tự cột của bảng MIT [S3] (cùng bảng ở S2 kèm Θ(n^c), 2^Θ(n^c)). S1: mọi đa thức dương tăng nhanh hơn mọi polylog; mọi hàm mũ cơ số > 1 tăng nhanh hơn mọi đa thức. Số khi n = 1000 [S3 và E1]: log₂ n ≈ 10 (9,97), n·log₂ n ≈ 10.000 (9.966), n² = 1.000.000; 2^n có **302 chữ số** (≈ 1,07·10^301) [E1]. **Lưu ý:** S2 in "2^n ≈ 10^300" (làm tròn), S3 in "≈ 10^301". Đúng là 1,07·10^301 [E1] → dùng "hơn 300 chữ số" hoặc "302 chữ số", không nói "10^300". Cơ số log không ảnh hưởng vì đổi cơ số chỉ nhân một hằng [S1].
7. **Đo giây thật (KĐ7).** `timeit` "provides a simple way to time small bits of Python code" [S6]; nên lặp nhiều lần và lấy giá trị nhỏ nhất [S6]. Profiler: `cProfile`/`profile` (từ Python 3.15 chuyển sang `profiling.tracing`, `cProfile` vẫn là alias) [S7]. Video nên nói chung: "đo bằng `timeit` hoặc profiler trên dữ liệu thật". Tên module profiler đổi theo phiên bản (S7) nên **không đưa tên `profile` lên màn hình**; `timeit` thì ổn định.

## Sắc thái — scriptwriter KHÔNG được đơn giản hoá sai
- **O(n) ⇏ nhanh hơn O(n²) cho mọi n.** Chỉ đúng khi n đủ lớn (n ≥ n0). Với n nhỏ, hằng số có thể làm ngược lại [S4, E1]. Cụ thể ví dụ trong video là **giả định** 100·n và n².
- **Big O là cận trên, không phải giá trị.** "O(n²)" là *một tập hàm*; S1: cận lỏng vẫn đúng ("n là O(n²) và O(n³)"), tức "f(n) là O(n²)" chỉ nói f(n) **không tăng nhanh hơn** n². Hàm n cũng là O(n²) [S1]. Nếu nói "thuật toán này O(n²)" trong ngữ cảnh đời thường, người ta thường ngầm hiểu cận chặt nhất đã biết. **Không giải thích Θ/Ω** (brief).
- **Ký hiệu "=" trong f(n) = O(g(n)) thực ra là "thuộc tập"** [S1, S2]. Video nên viết "f(n) là O(g(n))" hoặc "thuộc O(n²)", **tránh vẽ "O(n) = n"**. Bỏ chi tiết này khỏi VO.
- **"Bỏ hằng số" là bỏ khi so tốc độ tăng, không phải coi hằng số vô nghĩa.** 100·n và n đều O(n) nhưng 100·n luôn nhiều bước gấp 100 lần n [E1: assert `a(n) = 100·n`]. Hằng số quyết định giây thật.
- **Số hạng nhỏ bỏ khi n lớn.** 3n² + 5n + 7: với n = 10⁶, f(n)/n² = 3,000005 [E1]. Với n nhỏ, hạng 5n + 7 chưa nhỏ.
- **Không so "cùng O" = "cùng tốc độ".** Cùng O(n) mà vòng lặp Python chậm hơn `sum()` khoảng 5,1× [E1, ghi chú nội bộ].
- **Đếm bước ≠ đo giây.** Ví dụ hook đếm bước; không gắn "bước = nano giây". Slide S3 có cột thời gian dựa giả định 1 GHz — **không dùng**.
- **Chữ "n" là cỡ đầu vào**, không phải luôn là "số phần tử" (S2/S3 ghi: "Size of input is often called 'n', but not always!"). Đơn giản hoá trong video: "n là kích thước đầu vào, ví dụ số phần tử".
- **Không bàn amortized, average-case, Θ, Ω, o nhỏ, đệ quy, master theorem** (brief loại trừ).

## Hiểu lầm phổ biến
1. "O(n) luôn nhanh hơn O(n²)" → chỉ khi n đủ lớn; với n nhỏ có thể ngược lại [E1, S4].
2. "O(n) nghĩa là chạy hết n giây / n mili giây" → sai; O không có đơn vị thời gian, nó đếm kiểu tăng trưởng của số phép toán [S2, S3].
3. "Cùng O(n) nghĩa là cùng nhanh" → sai; hằng số, ngôn ngữ, phần cứng khác nhau [S2, E1].
4. "Big O = trường hợp xấu nhất" → đơn giản hoá; O là ký hiệu cận trên, hay được dùng cho phân tích worst case [S1]. Không đưa vào video.
5. "Thuật toán O(1) luôn nhanh" → không có nguồn trực tiếp; nằm ngoài phạm vi, bỏ.

## Ví dụ thực tế cho mở đầu (hook)
- **Ví dụ giả định đếm bước** (tự dựng, gọi đúng tên là "ví dụ giả định"): hàm a làm 100·n bước, hàm b làm n·n bước. Hiện đồ thị / bảng ba mốc n = 10, 100, 1000 với số bước do E1 tính: **b ít bước hơn ở n = 10 (100 so với 1.000), bằng nhau ở n = 100 (10.000), a thắng ở n = 1.000 (100.000 so với 1.000.000)**. Hook trực quan: "hàm O(n²) nhanh hơn hàm O(n) — ở n = 10".
- Không dùng postmortem hay sự cố thật; không có nguồn công khai phù hợp và không cần.

## Code đề xuất trên màn hình (ASCII, ≤ 27 ký tự/dòng; đã chạy — `research/code/onscreen.py`)
```python
def a(n):
    return 100 * n
def b(n):
    return n * n
for n in (10, 100, 1000):
    print(n, a(n), b(n))
```
Output thật [E1]:
```
10 1000 100
100 10000 10000
1000 100000 1000000
```
- Ghi chú: `a`/`b` ở đây **trả về số bước theo công thức** (hàm giả định), không phải hàm làm việc thật. `step_count.py` chứng minh công thức khớp với số lần lặp đếm bằng vòng lặp thật (assert). Trên hình nên ghi "số bước (giả định)".
- Dòng dài nhất là `for n in (10, 100, 1000):` (25 ký tự) nên vừa 27.

## Không tìm được nguồn / phải bỏ
- **CLRS toàn văn**: không mở được; định nghĩa lấy từ bài giảng đại học bám CLRS (S1, S5) và MIT 6.006 (S2).
- **Câu "Big O áp được cho best/avg/worst case" nguyên văn**: không có trong nguồn đã đọc → không đưa vào video (xem sources.md).
- **Mọi con số giây** cho 100·n vs n²: không đo, không dùng.
- **"Máy làm 10^9 phép/giây"**: chỉ là giả định trong slide S3; không dùng.
