# Fact-check — 2026-076-alg09-sorting-n-log-n-co-luon-tot-hon-n2

- **Script đã kiểm:** script.vi.md (v1, 2026-12-06)
- **Người/agent kiểm:** fact-checker (độc lập với người viết)
- **Ngày:** 2026-12-06
- **Kết quả:** **failed** (0 blocker, **2 major**, 6 minor, 2 nit). Hai major đều là chữ/ý rất ngắn, sửa một dòng mỗi chỗ; sau khi sửa chỉ cần kiểm lại đúng các câu đã đổi (nhịp 4 trên hình, nhịp 9).

Nguồn đã **tự mở lại** 2026-12-06 (tải raw, grep nguyên văn): S1 `listsort.txt` (CPython main), S2 `listobject.c` (main), S4 algs4 2.1, S5 algs4 2.2, S6 OpenJDK `DualPivotQuicksort.java` (master). S3 (Sorting HOWTO) không dùng cho khẳng định nào trong script (chỉ nằm trong sources). Cho nhịp 6, mở lại Topic-03 (ICS 311, Hawaii) và đối chiếu `episodes/2026-068-alg02-big-o-thuc-su-do-cai-gi/fact-check.md` (gate 068 = passed). Trích dẫn trong `research/sources.md` khớp nguyên văn với bản đã mở.

Code: chạy lại `python3 -I research/code/onscreen_alg09.py` (Python 3.9.6): rc = 0, `ALL ASSERTS PASSED`, `diff` với `output.txt` **rỗng**; ASCII sạch; dòng dài nhất của SNIPPET đo lại = 39 ký tự. Kiểm thêm (tự viết, không lưu vào repo; chạy trong /tmp): liệt kê **toàn bộ hoán vị** n = 2…9 cho trung bình **chính xác** của insertion và merge; tính cận dưới đệ quy của merge top-down cho n = 8, 16, 1000, 1024.

Ký hiệu: V = verified, P = partially, U = unsupported, W = wrong.

## Khẳng định

| # | Khẳng định (nguyên văn / trên hình) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "1.000 số, gần như đã sắp xếp, chỉ một cặp đứng sai chỗ. Insertion sort … cần 1.000 phép so sánh. Merge sort … cần 4.933." | VO + on-screen nhịp 1 | FACT (hook) + ASSUMPTION (dữ liệu dựng) | E1 mục E | V (số) / P (diễn đạt) | minor (m1) | Số khớp `output.txt` dòng E: insertion 1000, merge 4933, `inversions == 1` (assert). Insertion = inversions + (n−1) = 1 + 999 = 1000 nằm trong cận S4. Vấn đề: VO chỉ nói "một cặp đứng sai chỗ"; "kề nhau" chỉ có trên hình. Hoán đổi một cặp **không kề nhau** sẽ có nhiều inversion, insertion nhiều hơn 1.000. Xem m1. |
| 2 | Nhãn "ví dụ dựng sẵn", "số phép so sánh do code đếm", "n = 1.000, … 1 cặp kề nhau bị đổi chỗ" | on-screen nhịp 1, 2, 5 | ASSUMPTION | — | V | — | Dữ liệu được gắn nhãn dựng sẵn ở cả ba nhịp và nằm trong danh sách "Không cắt". |
| 3 | "Một phép so sánh là một lần hỏi: a có nhỏ hơn b không?" / `1 phép so sánh = 1 lần hỏi a < b` | VO + on-screen nhịp 2 | FACT (định nghĩa) | E1 | P | minor (m2) | Xem mục "Đơn vị đếm" bên dưới. Chấp nhận được **nếu** thêm "hai phần tử"; hiện code trên hình dùng `<=` còn câu trên hình viết `<`. |
| 4 | "Insertion sort lùi từng phần tử về đúng chỗ, và dừng ngay khi gặp phần tử không lớn hơn nó." | VO nhịp 3 | FACT | S4, E1 (code `<=` + `break`) | V | — | Khớp code: `a[j-1] <= a[j]` → `break`, tức phần tử bên trái không lớn hơn nó. |
| 5 | "Mảng đã đúng thứ tự thì mỗi phần tử chỉ hỏi một lần: n trừ 1 phép so sánh." / `n = 1.000 → 999` | nhịp 3 | FACT | S4 ("best case is N-1 compares"), E1 mục A, C | V | — | Tự lần: n − 1 phần tử (i = 1…n−1) mỗi phần tử một lần `n += 1` rồi break; E1 assert với n = 2, 10, 100, 1000. S4 nói "arrays with distinct keys"; dữ liệu E1 là hoán vị (khoá phân biệt) nên `<=` và `<` trùng nhau. |
| 6 | "Merge sort thì luôn chia đôi rồi trộn lại." | VO nhịp 4 | FACT (đơn giản hoá) | S5, E1 | V | — | Đúng cho top-down mergesort của S5/E1. "Luôn" ở đây áp lên phép chia đôi, không phải số phép so sánh. |
| 7 | "Bản thuần túy vẫn tốn khoảng một nửa n log n phép so sánh, ngay cả khi mảng đã đúng thứ tự." | VO nhịp 4 | FACT | S5, E1 mục C (n = 1000: 4.932) | V (có lưu ý) | minor (m3) | Xem mục "Nhịp 4". 4.932 so với ½·n·log₂n = 4.982,9: lệch 1,0%, "khoảng" chấp nhận được. "bản thuần túy" đúng với S5 (có kiểm tra "đã sắp xếp" thì tuyến tính). Cần nói rõ log cơ số 2 (xem m3). |
| 8 | Subline `đã sắp xếp, n = 1.000: 4.932` · `giữa 1/2 n lg n và n lg n` | on-screen nhịp 4 | FACT | S5, E1 | **W (như đang viết)** | **major (M1)** | Với n = 1.000: ½·n·lg n = **4.982,9** > 4.932. Chính con số trên hình **nằm ngoài** khoảng nó khẳng định. Cận ½ N lg N chỉ đúng chính xác khi N là luỹ thừa của 2 (n = 1.024 → 5.120 = ½ n lg n, đã kiểm; n = 8 → 12, n = 16 → 32). Xem M1. |
| 9 | "Giờ xáo trộn 1.000 số ngẫu nhiên. Insertion sort cần 250.099 … gần bằng n² chia 4. Merge sort chỉ cần 8.705." / `n² / 4 = 250.000` | nhịp 5 | FACT + ASSUMPTION | S4 ("~N²/4 compares on the average"), E1 mục C (seed 1) | V | — | Khớp `output.txt`: random 1000 → 250099 và 8705. Chính S4: trung bình ~N²/4; giá trị kỳ vọng chính xác ≈ 250.742 nên 250.099 là một lần chạy hợp lý. Nhãn "seed 1, ví dụ dựng sẵn" có trên hình. |
| 10 | "Big O chỉ nói về tốc độ tăng khi n lớn, và bỏ qua hằng số." / `Big O: tốc độ tăng khi n lớn, bỏ hằng số` | nhịp 6 | FACT | Topic-03 (mở lại: "asymptotic upper bound … f(n) grows no faster than g(n)" sau một điểm); `068/fact-check.md` #8, #11 (V) | V (nguồn ngoài tập) | minor (m4) | Câu đúng và đã được gate 068 xác nhận (bỏ hằng số nhân và số hạng nhỏ). Nhưng `research/sources.md` của tập **không có ID**, nhãn script còn ghi "topic chưa qua gate" (đã lỗi thời vì 068 = passed). Chỉ cần thêm S7 vào sources, không cần bỏ nhịp 6. Xem m4. |
| 11 | "Với dữ liệu ngẫu nhiên, merge sort trung bình ít phép so sánh hơn ngay từ n nhỏ." / bảng `n = 8: 18,98 · 15,72`, `n = 16: 71,65 · 45,72` | nhịp 7 | FACT | E1 mục D (200 seed) | V (khẳng định) / P (số hiển thị) | minor (m5) | Chính xác (liệt kê mọi hoán vị): n = 4: 4,917 vs 4,667; n = 8: **19,28** vs **15,73**; merge ít hơn đúng từ n = 4. Số hiển thị là trung bình 200 hạt giống (đã ghi), lệch ≤ ~0,3 so với kỳ vọng ở n = 8. Làm tròn đúng quy ước (18,975 → 18,98 …). **Lỗi nhỏ ở "n = 3"**: xem mục hook. |
| 12 | "Insertion sort thắng nhờ dữ liệu gần đúng thứ tự." | VO nhịp 7 | FACT | S4 (so sánh ≥ inversions, ≤ inversions + n−1; "works well for certain types of nonrandom arrays"), E1 mục B, E | V | — | Đúng theo nghĩa **số phép so sánh** (câu ngay trước đã nói "phép so sánh"). |
| 13 | Chú thích "chi phí phụ (gọi hàm, mảng tạm) không nằm trong số này" | on-screen nhịp 7 | FACT | S1 (BINSORT, minrun 8 "increase in the number of function calls clearly hurt"), S5 ("extra space proportional to N") | V | — | S1 dòng 277–279 đã xác nhận; S5 xác nhận "extra space proportional to N". |
| 14 | "Nên thư viện thật dùng lai." | VO nhịp 8 | FACT | S1, S2, S6 | V | minor (m6) | Đúng với Timsort và DualPivotQuicksort. Chữ "Nên" nối với nhịp 7 ngầm nói: vì merge ít phép so sánh hơn ở n nhỏ nên… lai, trong khi nhịp 7 nói điều ngược; xem m6. |
| 15 | "Timsort của Python nhận các đoạn đã đúng thứ tự có sẵn, nên mảng đã sắp xếp chỉ cần n trừ 1 phép so sánh" | VO nhịp 8 | FACT | S1 ("natural mergesort", "as few as N-1"), E1 mục C (`sorted()` 999) | V | — | `listsort.txt` dòng 3–6 đúng nguyên văn. E1 đếm `__lt__` của `sorted()` n = 1000 đã sắp xếp → 999 (Python 3.9.6; cách chọn minrun khác main nhưng không đổi cho dữ liệu đã sắp xếp). Không nói gì cho dữ liệu gần sắp xếp (đúng, vì 1.033). |
| 16 | "… và dùng binary insertion sort cho đoạn ngắn." | VO nhịp 8 | FACT | S1 ("binary insertion sort is used for the whole array", "boosts it to minrun elements, via a stable binary insertion sort"), S2 `binarysort` | V | — | Đúng. |
| 17 | "Java cũng dùng insertion sort cho phần nhỏ, với ngưỡng riêng." / thẻ `insertion sort cho phần nhỏ, ngưỡng riêng` | VO + on-screen nhịp 8 | FACT | S6 | V (có lưu ý) | minor (m7) | `DualPivotQuicksort`: `MAX_INSERTION_SORT_SIZE = 44`, `MAX_MIXED_INSERTION_SORT_SIZE = 65`, `if (size < MAX_INSERTION_SORT_SIZE)` → `insertionSort` (dòng 69, 64, 267…). Đây là `Arrays.sort` cho **mảng số nguyên thủy** (int, long, float, double, …); chưa kiểm nhánh Object/`TimSort` nên lời "Java" chung phải hiểu hẹp. Xem m7. |
| 18 | Chú thích `CPython nhánh main: MAX_MINRUN = 64 · OpenJDK nhánh master: 44 / 65` | on-screen nhịp 8 | FACT | S2 (`#define MAX_MINRUN 64`, dòng 1929), S6 | V (có lưu ý) | minor (m7) | Số đúng, nhánh và ngày có. Lưu ý (a) `MAX_MINRUN` là **trần** của minrun (listsort: minrun ∈ [32, 64] khi N ≥ 64; N < 64 thì chèn nhị phân cả mảng), không phải "ngưỡng chuyển sang insertion"; (b) điều kiện Java thực tế là `size < 65 + bits` cho mixed insertion sort (bits phụ thuộc độ sâu đệ quy), không phải 65 cố định; (c) cách chọn minrun của CPython đã đổi 2025 (S1). Đề xuất chữ ở m7. |
| 19 | "Tóm lại: O(n log n) thắng khi n lớn, nhưng hằng số và hình dạng dữ liệu vẫn quan trọng." / `n lớn: O(n log n) thắng` | VO + on-screen nhịp 9 | FACT (kết luận) | E1, S4, S5 | **P — gây hiểu lầm** | **major (M2)** | Xem M2. |
| 20 | Subline nhịp 9 "1.000 số gần sắp xếp: 1.000 vs 4.933 · ngẫu nhiên: 250.099 vs 8.705" | on-screen nhịp 9 | FACT | E1 | V | — | Khớp #1 và #9. |
| 21 | "Takeaway": "O(n log n) thắng khi n lớn (1.000 số ngẫu nhiên …), nhưng hằng số và hình dạng dữ liệu vẫn quan trọng …, nên thư viện thật dùng thuật toán lai." | Mục Takeaway | FACT | như trên | V | — | Câu takeaway **đã** gắn "ngẫu nhiên" nên đúng; nhưng VO/hình nhịp 9 thì không (M2). |
| 22 | Hằng số/ngưỡng "Không phải quy luật chung" | on-screen nhịp 8 | — | S1, S2, S6 | V | — | Cách chặn phù hợp. |
| 23 | Không OPINION/EXPERIENCE; không PII; không nội dung bảo mật | toàn script | — | — | V | — | Đã grep: không có tên người/công ty/nội bộ; không số giây; không "nhanh hơn X lần"; không "Timsort O(n)". |

## Các điểm người viết yêu cầu soi

### (1) Nhịp 6 về Big O
Khẳng định chỉ là "Big O mô tả tốc độ tăng khi n lớn, bỏ qua hằng số". Đã mở lại Topic-03 (ICS 311): "asymptotic upper bound … f(n) grows no faster than g(n)" sau một điểm n0; và gate 068 (passed) đã xác nhận "bỏ hằng số nhân và số hạng nhỏ" (068 #11) và "cận trên của tốc độ tăng khi n đủ lớn" (068 #8). **Không cần bỏ nhịp 6.** Việc phải làm: thêm S7 vào `research/sources.md` (xem m4) rồi đổi nhãn nhịp 6. Không sai kiến thức; "chỉ nói về tốc độ tăng" tương thích với 068 (không tuyên bố worst case).

### (2) Nhịp 4: "khoảng một nửa n log n" so với 4.932
- Lời đọc "khoảng một nửa n log n" **chấp nhận được** (4.932 / 9.966 = 0,495), với điều kiện nêu log₂ (m3): cơ số khác cho kết quả khác hẳn (ln 1000 = 6,9 → ½ n ln n = 3.454).
- Chữ trên hình `giữa 1/2 n lg n và n lg n` **không** đúng với n = 1.000: ½ n lg n = 4.982,9 > 4.932. S5 phát biểu "between 1/2 N lg N and N lg N compares … any array of length N", nhưng phép tính đệ quy (tổng ⌊len/2⌋ ở mỗi lần trộn, tối thiểu khi mảng đã sắp xếp) cho 4.932 với n = 1.000; chỉ khi N = 2^k thì bằng đúng ½ N lg N (8 → 12, 16 → 32, 1.024 → 5.120; đã chạy). Người xem tự tính ½·1.000·lg 1.000 sẽ thấy hình tự mâu thuẫn. Đây là M1.
- Cận trên N lg N đúng cho mọi n ở E1: assert `cm <= n * ceil(lg n)` và `n lg n` luỹ thừa 2 (D2).

### (3) "a có nhỏ hơn b không"
Insertion hỏi `a[j-1] <= a[j]`, merge hỏi `r[j] < l[i]`. Với dữ liệu khoá phân biệt (hoán vị, như E1 và như S4 yêu cầu) hai câu hỏi cùng là một lần so sánh thứ tự hai phần tử, nên con số đếm được so sánh được với nhau. Cách nói "a có nhỏ hơn b không" **gọn nhưng không còn đúng nguyên văn** với code trên hình ở nhịp 3 (`<=`). Người nhìn kỹ sẽ thấy `<=` ngay dưới dòng "a < b". Đề xuất m2: VO "Một phép so sánh là một lần hỏi thứ tự giữa hai phần tử: cái nào đứng trước?" và dòng hình `1 phép so sánh = 1 lần so thứ tự hai phần tử`; hoặc giữ `a < b` kèm ghi chú nhỏ "(code dùng <= : cùng một lần hỏi)". Không phải major vì mọi số đếm không đổi.

### (4) Ngưỡng 64 / 44 / 65
- CPython main: `#define MAX_MINRUN 64` (listobject.c dòng 1929; Python giả mã trong listsort.txt dòng 906 `MAX_MINRUN = 64`). V. Truy cập 2026-12-06.
- OpenJDK master: `MAX_MIXED_INSERTION_SORT_SIZE = 65`, `MAX_INSERTION_SORT_SIZE = 44`. V.
- Cần (m7): chip phải ghi "mảng số nguyên thủy" và "đã đổi theo phiên bản (CPython 2025)" thay vì "OpenJDK nhánh master" thôi. Không dùng 64/44/65 như quy luật chung (đã chặn "không phải quy luật chung").

### (5) Hook thay đổi: đã bỏ giả thuyết "n nhỏ thì O(n²) thắng"
Quyết định bỏ giả thuyết **đúng**. Liệt kê toàn bộ hoán vị (không lấy mẫu):

| n | insertion (TB) | merge (TB) | nhận xét |
|---|---|---|---|
| 2 | 1,000 | 1,000 | bằng |
| 3 | 2,667 | 2,667 | **bằng** |
| 4 | 4,917 | 4,667 | merge ít hơn |
| 8 | 19,282 | 15,733 | merge ít hơn |
| 9 | 24,171 | 19,167 | merge ít hơn |

Hai hệ quả: (a) hướng mới đúng với số đếm; (b) câu "merge ít hơn từ n = 3" trong header script và `sources.md` (E1, "tu n = 3 tro len") **sai**: 200 seed ra 2,695 vs 2,690 chỉ là nhiễu mẫu; đúng là từ n = 4 (n = 3 hoà). VO nhịp 7 chỉ nói "ngay từ n nhỏ" và hình hiện n = 8, 16 nên **VO/hình không sai**; sai ở ghi chú nội bộ (m5). Cũng nhớ: kết luận chỉ cho cặp cài đặt cụ thể trong E1 (insertion tuyến tính vs merge top-down), đếm phép so sánh, không phải thời gian; lý do thư viện vẫn dùng chèn cho đoạn nhỏ nằm ở chi phí phụ/dịch chuyển (S1, S5), không ở số so sánh.

### (6) Code `insertion` rộng ~39 ký tự
Đo lại: dòng dài nhất `            a[j-1], a[j] = a[j], a[j-1]` = 39 ký tự (với 12 dấu cách). Hiện **chưa có storyboard** và code **chưa bị sửa**, E1 đang đúng với SNIPPET. Nếu storyboard đổi code (indent 2, tách dòng swap, đổi tên biến…): bắt buộc sửa `SNIPPET` trong `onscreen_alg09.py`, chạy lại (`python3 -I`), cập nhật `output.txt`, thêm assert độ dài dòng, và fact-checker kiểm lại đúng đoạn đã đổi. Không được chỉ sửa trên hình mà không chạy lại. Lưu ý tên biến: `n` trong SNIPPET là **bộ đếm** còn `n` trong chữ "n − 1" là cỡ mảng; nếu đổi tên biến đếm thành `count` thì ít gây lẫn cho người xem (không bắt buộc).

## Đơn giản hoá

- "Chia đôi rồi trộn" (top-down): đúng cho S5/E1; chấp nhận.
- "Thư viện thật dùng lai": đúng cho Timsort và DualPivotQuicksort; không nói quicksort/heap sort.
- "Big O … tốc độ tăng khi n lớn": đúng; bỏ c, n0 như 068; chấp nhận.
- "O(n log n) thắng khi n lớn" **không** an toàn nếu bỏ điều kiện dữ liệu: M2.
- Insertion `O(n²)` trong hook là nhãn Big O (trường hợp xấu nhất/trung bình), còn số 1.000 là một dữ liệu gần sắp xếp; hai điều này không mâu thuẫn, nhưng nhịp 9 cần nói rõ điều kiện.

## Hook & tiêu đề

Hook #1 (1.000 vs 4.933) được chứng minh bởi E1 mục E và bởi nhịp 3–4; "gần như đã sắp xếp" nằm ở câu đầu; điều kiện bị phản bác bởi nhịp 5. Tiêu đề "Sorting O(n log n) có luôn tốt hơn O(n²)?" có câu trả lời đúng là "không luôn luôn", trả lời bằng số phép so sánh (đã định nghĩa ở nhịp 2) chứ không bằng giây. Không clickbait. Rủi ro còn lại: "tốt hơn" trong tiêu đề mơ hồ (ít phép so sánh? nhanh hơn?); đã chặn ở nhịp 2 nhưng nhịp 9 cần giữ ý này (M2).

## Bảo mật, PII, ẩn danh

- [x] Không PII, không credential, không tên công ty/dự án.
- [x] Ẩn danh hoá: không áp dụng (không có EXPERIENCE).
- [x] Bảo mật: không áp dụng (không có nội dung an ninh mạng).
- [x] Dữ liệu trên hình là ví dụ dựng sẵn, gắn nhãn.

## Lỗi và đề xuất (nguyên văn thay thế)

### Major (phải sửa trước khi pass)
- **M1 — Subline nhịp 4 `giữa 1/2 n lg n và n lg n` mâu thuẫn với `4.932` ngay cạnh nó (n = 1.000: ½ n lg n = 4.982,9).** Đề xuất: `đã sắp xếp, n = 1.000: 4.932 ≈ 1/2 n lg n (≈ 4.983)` và ghi chú nhỏ `lg = log cơ số 2`; hoặc `khoảng 1/2 n lg n đến n lg n` (dùng "khoảng") nếu muốn giữ cả hai biên; bỏ chữ "giữa". Nếu muốn dùng đúng cận S5, đổi ví dụ nhịp 4 sang n = 1.024 (5.120 = ½ n lg n) thì phải chạy lại E1 với n đó và đổi mọi chỗ "4.932". Khuyến nghị cách đơn giản: giữ n = 1.000, thêm "≈". Ở "Chữ không phải code" đổi `1/2 n lg n ≤ merge ≤ n lg n` thành `merge ≈ 1/2 n lg n khi đã sắp xếp (cận trên n lg n)`.
- **M2 — Nhịp 9 "O(n log n) thắng khi n lớn" không có điều kiện dữ liệu, trong khi hook chính là dữ liệu mà O(n²) thắng ở n = 1.000.** Với số inversion cố định, insertion giữ ~n phép so sánh khi n tăng còn merge tăng ~½ n lg n: O(n log n) **không** thắng dù n lớn. "Nhưng hằng số và hình dạng dữ liệu vẫn quan trọng" làm nhẹ nhưng không sửa được câu đầu (nó vẫn nghe như "n lớn là đủ"). Đề xuất VO nhịp 9: "Tóm lại: với dữ liệu ngẫu nhiên và n lớn, O(n log n) thắng. Nhưng hằng số và hình dạng dữ liệu vẫn quan trọng." Hình: `dữ liệu ngẫu nhiên, n lớn: O(n log n) thắng` · `Nhưng: hằng số và hình dạng dữ liệu vẫn quan trọng`. (Trường hợp xấu nhất cũng đúng: đảo ngược n = 1.000 → 499.500 vs 5.044, nhưng nếu thêm thì phải nêu nguồn là E1.)

### Minor
- **m1 — Nhịp 1 "chỉ một cặp đứng sai chỗ" thiếu "kề nhau" trong VO.** Đề xuất: "…chỉ một cặp kề nhau đứng sai chỗ." (hoặc "chỉ hai số kề nhau bị đổi chỗ"). Nhãn trên hình đã đúng. Cập nhật "Không cắt" nếu cần.
- **m2 — Nhịp 2/3 "a có nhỏ hơn b không" so với `<=` trên hình.** Xem (3). Đề xuất VO: "Một phép so sánh là một lần hỏi thứ tự giữa hai phần tử: cái nào đứng trước?" Hình: `1 phép so sánh = 1 lần so thứ tự hai phần tử`. Nếu giữ `a < b` thì thêm "(code dùng <= : cùng một lần hỏi)".
- **m3 — Nhịp 4: nêu cơ số log.** "khoảng một nửa n log n" đúng với log₂. Đề xuất: giữ VO, trên hình ghi `lg = log cơ số 2` (đã có "lg" nhưng VO nói "log"). Với TTS không đổi lời, chỉ cần hình.
- **m4 — Nhịp 6: thêm ID nguồn.** Thêm vào `research/sources.md`: `S7 | A | ICS 311 (Hawaii), Topic-03 "Asymptotic notation"; kèm kết quả gate 068 | https://courses.ics.hawaii.edu/ics311_f26/Notes/Topic-03.html | 2026-12-06 | "O(g(n)) là cận trên tiệm cận: f(n) tăng không nhanh hơn g(n) sau một điểm n0"; "bỏ hằng số nhân và số hạng nhỏ" (068 fact-check #11)`. Đổi nhãn nhịp 6 từ `[big-o K2, K4 (topic, chưa qua gate)]` thành `[S7, 068 fact-check]`. Ghi chú: topic `big-o` đã được 068 xác nhận, nên bỏ chữ "chưa qua gate".
- **m5 — "merge ít hơn từ n = 3" sai (đúng là từ n = 4).** Sửa ở header script ("Thay đổi so với brief": "từ n = 3") và ở `research/sources.md` (E1: "tu n = 3"), `research/notes.md` nếu có. Bảng nhịp 7 có thể thay bằng số chính xác từ n = 8: `19,28 · 15,73` (liệt kê mọi hoán vị) nếu muốn; nếu giữ số 200 seed (18,98 · 15,72; 71,65 · 45,72) thì giữ nhãn "trung bình 200 seed".
- **m6 — Nhịp 8 mở bằng "Nên thư viện thật dùng lai" ngay sau nhịp 7 nói merge ít so sánh hơn ở n nhỏ.** Người nghe sẽ hỏi "vậy sao còn dùng insertion cho đoạn nhỏ?". Câu trả lời có nguồn: S1 (BINSORT: so sánh đắt hơn chuyển dữ liệu; "overheads of trying something fancier") và S5 (10–15%, hằng số, dữ liệu thực tế). Đề xuất VO: "Nhưng số so sánh không phải mọi chi phí. Nên thư viện thật dùng lai." (hoặc chuyển chú thích "chi phí phụ" lên VO). Nếu cần cắt giờ, giữ chú thích trên hình ở nhịp 7 và bỏ "Nên".
- **m7 — Nhịp 8 chip Java/CPython.** Đề xuất: `Java (mảng số nguyên thủy): insertion sort cho phần nhỏ, ngưỡng riêng` và chú thích `CPython main: MAX_MINRUN = 64 (trần độ dài đoạn) · OpenJDK master, DualPivotQuicksort: 44 / 65 (65 + độ sâu) · chi tiết cài đặt, đổi theo phiên bản`. Không đưa "64/44/65" vào VO.

### Nit
- **n1.** Header script ghi "264 từ viết" và ước 78–88 s (chưa đo); `video/` chưa có `vo.json`. Cần đo, theo "Thứ tự cắt". Nếu cắt nhịp 6 bằng lời, giữ dòng chữ Big O ở nhịp 9, nhưng M2 sẽ đổi nhịp 9.
- **n2.** `pronunciation.tsv` toàn `ear?`; "Big ô", "lốc en" cần nghe.

## Code

- File: `research/code/onscreen_alg09.py`, `output.txt`, `README.md` · Python 3.9.6, macOS arm64, `python3 -I` · chạy lại 2026-12-06.
- Kết quả: rc = 0, `ALL ASSERTS PASSED`, `diff` với `output.txt` rỗng. Khớp lời nói: nhịp 1 (1000 / 4933), nhịp 3 (999), nhịp 4 (4932), nhịp 5 (250099 / 8705, n²/4 = 250000), nhịp 7 (18,975 / 15,72; 71,645 / 45,715), nhịp 8 (`sorted()` 999 cho đã sắp xếp).
- Giới hạn của E1: `sorted()` ở 3.9.6 theo minrun cũ; chỉ dùng cho "đã sắp xếp → 999", đúng với `listsort.txt` main. Không dùng số `sorted()` nào cho dữ liệu gần sắp xếp (1.033) trên hình, đúng như script cam kết.
- ASCII: `LC_ALL=C grep -n '[^ -~]'` không ra dòng nào.
- Mọi số trên hình có nguồn trong `output.txt` hoặc là tính tay (`n²/4`, `4.983` nếu thêm theo M1: tính ½·1000·log₂1000).

## Tổng kết

- Blocker: 0 · Major: 2 (M1, M2) · Minor: 7 (m1–m7) · Nit: 2 (n1–n2).
- Gate: **failed** → `status.yaml: gates.fact_check: failed`. Scriptwriter sửa M1, M2 (bắt buộc) và nên áp m1–m7; sau đó gọi fact-checker kiểm lại đúng nhịp 1, 2, 4, 6, 7, 8, 9 và mục sources.

---

# Delta fact-check (script v2) — 2026-12-06

- **Kết quả: passed** (0 blocker, 0 major, 0 minor mở, 2 nit). Không sửa script; chỉ kiểm.
- Đã chạy lại: `python3 -I research/code/onscreen_alg09.py` rc = 0, `ALL ASSERTS PASSED`, `diff` với `output.txt` rỗng. Tự mở lại raw `DualPivotQuicksort.java` (master) và `listobject.c` (main).

| Mục | Kết quả |
|---|---|
| M1 (nhịp 4) | Đã sửa. `4.932 ≈ 1/2 n lg n (≈ 4.983)` đúng: ½·1000·log2(1000) = 4.982,89 (tính lại). Chữ "giữa ... và n lg n" đã bỏ; có "lg = log cơ số 2"; VO "khoảng một nửa n log n" khớp (4.932/9.966 = 0,495). |
| M2 (nhịp 9) | Đã sửa. VO và hình có điều kiện "dữ liệu ngẫu nhiên và n lớn"; "hằng số và hình dạng dữ liệu vẫn quan trọng" giữ. Subline 1.000 vs 4.933 / 250.099 vs 8.705 khớp E1. |
| m1 | Nhịp 1 VO "một cặp kề nhau đứng sai chỗ": đạt. |
| m2 | Nhịp 2 VO "lần hỏi thứ tự giữa hai phần tử" và chip "dùng < hoặc <=: cùng một lần hỏi": đạt (đúng với khoá phân biệt, dữ liệu E1 là hoán vị). |
| m3 | Đạt (ghi "lg = log cơ số 2" trên hình). |
| m4 | Đạt: S7 có trong `sources.md`, nhịp 6 gắn S7, bỏ "chưa qua gate". |
| m5 | Script và `sources.md` đã "từ n = 4". **Nit n3:** `research/notes.md` dòng 23 còn "tu n = 3 merge sort it so sanh hon" (ghi chú nội bộ, không lên hình/VO). Nên sửa cho đồng bộ. Dòng 97 script "n = 3..32" chỉ là khoảng dữ liệu E1, không sai. |
| m6 | Đạt. "Nhưng số so sánh không phải mọi chi phí." có nguồn S1 (BINSORT, minrun 8 gọi hàm) và S5 ("extra space proportional to N"; 10–15%); không thêm số mới. |
| m7 | Đạt. `MAX_MINRUN = 64` (listobject.c dòng 1929); Java `MAX_INSERTION_SORT_SIZE = 44` (dòng 69), `MAX_MIXED_INSERTION_SORT_SIZE = 65` (dòng 64); điều kiện thực `size < 65 + bits && (bits & 1) > 0` (dòng 259) và `size < 44` (dòng 267). Chip "size < 65 + bits" bỏ vế "bits lẻ": chấp nhận như đơn giản hoá trong chú thích chi tiết cài đặt; có nhãn "không phải quy luật chung", "mảng số nguyên thủy". Không có khẳng định mới thiếu nguồn ở nhịp 8. |
| Code 39 ký tự | Không đổi, giữ cho storyboard giảm cỡ chữ; nếu đổi code phải chạy lại E1. |

Nit còn lại: n1 (đo thời lượng VO từ `vo.json`; header ghi 263 từ, ước 78–88 s, chưa đo); n2 (pronunciation.tsv toàn `ear?`); n3 (notes.md "n = 3").

Gate: **passed** -> `status.yaml: gates.fact_check: passed`, `stage: fact-check`.

---

# Delta chữ trên màn hình (film.js + video/onscreen.json) — 2026-12-06

- **Kết quả: passed** (0 blocker, 0 major, 0 minor, 1 nit). Không sửa video/script. `status.yaml` giữ `fact_check: passed`.
- Đối chiếu: bảng "Chữ trên màn hình" trong `storyboard.md`, chuỗi thực trong `video/film.js` và `video/onscreen.json`, `research/code/output.txt`, `research/sources.md` (S1, S2, S6).

| Chữ mới | Verdict |
|---|---|
| "ví dụ dựng sẵn", "đếm phép so sánh, không đo giây", "(code dùng < hoặc <=: cùng một lần hỏi)" | Đúng. Đúng với khoá phân biệt; không có giây. |
| `lg = log cơ số 2`; `4.932 ≈ 1/2 n lg n (≈ 4.983)` | Đúng. Output sorted n=1000 merge = 4932; ½·1000·log2(1000) = 4982,89. Không có "giữa". |
| `1.000 vs 4.933` (E1); `250.099 vs 8.705`; `n² / 4 = 250.000`; `n = 1.000 → 999` | Khớp output (E1, C random/sorted n=1000). Hai thanh `hai thanh cùng một thang`: 8.705/250.099·720 ≈ 25 px, đúng. |
| P7: n=8 `18,98` / `15,72`; n=16 `71,65` / `45,72` | Khớp D (18,975; 15,72; 71,645; 45,715), làm tròn nửa lên. Có "trung bình 200 seed". |
| `sorted() đã sắp xếp, n = 1.000: 999 phép so sánh`; `Timsort: nhận "run" có sẵn`; `đoạn ngắn: binary insertion sort` | Khớp output (sorted() 999) và S1. |
| Chip `CPython main: MAX_MINRUN = 64 (trần độ dài đoạn, không phải ngưỡng chuyển sang insertion)` | Đúng S2 (`#define MAX_MINRUN 64`, "largest value of minrun"). Chú giải đúng: là trần minrun, không phải ngưỡng. Có "không phải quy luật chung". |
| Chip `Java (mảng số nguyên thủy) ... OpenJDK master ... 44 / 65 (điều kiện thực: size < 65 + bits)` | Đúng S6 (44, 65). Rút gọn bỏ vế "bits lẻ", đã chấp nhận ở delta trước; có nhãn "ngưỡng riêng", "không phải quy luật chung". |
| Nhãn trang: `Big O: tốc độ tăng khi n lớn, bỏ hằng số`, nhãn đường `n²`/`n log n`, `đồ thị minh hoạ, không theo số liệu` | Đúng, đồ thị không có thang, không nêu điểm giao. |
| `dữ liệu ngẫu nhiên, n lớn: O(n log n) thắng`; `Nhưng: hằng số và hình dạng dữ liệu vẫn quan trọng` | Có điều kiện, không "luôn/không bao giờ". |
| `đếm phép so sánh; chi phí phụ (gọi hàm, mảng tạm) không nằm trong số này` | Đúng S1, S5; không thêm số. |

Kiểm riêng theo yêu cầu: không có chữ "từ n = 4", không có ngày/nhánh truy cập trên hình (chỉ "CPython main", "OpenJDK master" và tên file nguồn); không có ngưỡng "n nhỏ" chung; không có giây; không có "luôn/không bao giờ".

Nit n4: nhãn "gần sắp xếp" ở dòng P9 (`1.000 số gần sắp xếp`) thực chất là đã sắp xếp + 1 cặp kề nhau đổi chỗ (E1), khác dòng `nearly` trong bảng C (1.009 vs 4.936). Không sai vì cặp số 1.000 vs 4.933 là của E1 và đã gắn "chỉ 1 cặp" ở P1; chấp nhận.
