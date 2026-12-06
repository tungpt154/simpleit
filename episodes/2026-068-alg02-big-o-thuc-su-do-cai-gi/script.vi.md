# Script (vi) — Big O thực sự đo cái gì?

- **ID:** 2026-068-alg02-big-o-thuc-su-do-cai-gi
- **Phiên bản:** v1.1 (2026-12-06) — áp M1, m1–m5 của fact-check.md (xem mục "Delta v1 → v1.1" ngay dưới)
- **Số từ (VO):** 252 từ viết (đếm từ cách nhau bởi dấu cách trong cột VO; "O(n)", "n²", "100", "3n² + 5n + 7" mỗi cụm cách nhau tính 1 từ) → số, ký hiệu và từ viết tắt đọc thành nhiều chữ nên **Ước lượng:** ≈ 75–85s lời đọc (ALG-01: 304 từ → 78s; xem "Độ dài lời đọc" trong `series/tech-shorts/style.md`), cộng outro tự động ≈ 3s. Rủi ro vượt 82s ở nhịp 7 (5 ký hiệu O liên tiếp): nếu `vo.json` dài quá, cắt nhịp 7 (bảng thứ tự vẫn ở lại trên hình) — chỉ xoá/rút ngắn, không thêm khẳng định.
- **Ý chính:** Big O không đo thời gian chạy (giây). Nó mô tả số bước (phép toán) tăng theo kích thước đầu vào n như thế nào khi n lớn, bỏ qua hằng số nhân và số hạng nhỏ. Vì vậy O(n) chưa chắc nhanh hơn O(n²) với n nhỏ; n đủ lớn thì hàm tăng chậm hơn thắng. Muốn biết thời gian thật thì phải đo.

## Delta v1 → v1.1 (cho fact-checker kiểm lại đúng các chữ này)
Chỉ áp văn bản đề xuất của fact-check.md; không thêm khẳng định mới.

| Mã | Vị trí | Cũ | Mới |
|---|---|---|---|
| M1 | Nhịp 7 on-screen | `Bảng n = 1000, số bước:` | `Bảng n = 1000, giá trị g(n) (đã bỏ hằng số):` (các giá trị `1 · ≈ 10 · 1000 · ≈ 10000 · 1000000` giữ nguyên); mục "Chữ không phải code": `bảng n = 1000:` → `bảng n = 1000, giá trị g(n) (đã bỏ hằng số):` |
| m1 | Nhịp 4 subline | `Big O = tốc độ tăng của số bước theo n, khi n đủ lớn` | `Big O = cận trên của tốc độ tăng số bước theo n, khi n đủ lớn` |
| m2 | Nhịp 4 VO | `Vậy Big O đo cái gì? Không phải số giây. Big O mô tả…` | `Vậy Big O mô tả cái gì? Nó không cho biết bao nhiêu giây. Big O mô tả…` (phần còn lại của nhịp 4 giữ nguyên) |
| m2 | Nhịp 9 on-screen dòng lớn | `Big O: số bước tăng theo n, không phải giây` | `Big O: số bước tăng theo n, không cho biết giây` |
| m3 | Nhịp 6 VO | `Nhưng hằng số vẫn quyết định thời gian thật. Hai hàm cùng O(n) có thể chạy nhanh chậm rất khác nhau.` | `Nhưng hằng số vẫn ảnh hưởng đến thời gian thật. Hai hàm cùng O(n) có thể chạy nhanh chậm khác nhau.` |
| m3 | Nhịp 6 visual | nhãn `vẫn quyết định giây thật` | `vẫn ảnh hưởng đến giây thật` |
| m4 | Nhịp 8 VO | `… hãy đo bằng timeit hoặc profiler trên dữ liệu thật. Big O chỉ giúp …` | `… hãy đo bằng timeit hoặc profiler. Big O chỉ giúp …` |
| m4 | Nhịp 8 on-screen | `import timeit` / `timeit.timeit(...)` | thêm nhãn `pseudo-code`; `import timeit` / `timeit.timeit(stmt)`; chú thích `stmt: đoạn code cần đo` |
| m4 | Nhịp 8 subline | `Đo giây: timeit · profiler, trên dữ liệu thật` | `Đo giây: timeit · profiler` |
| m4 | Nhịp 8 visual | `mã timeit làm nhãn (không chạy thật trên hình)` | `pseudo-code timeit làm nhãn (minh hoạ, không chạy thật trên hình)`; thêm mục "Pseudo-code nhịp 8" ở phần Code trên màn hình |
| m5 | Nhịp 3 VO | `Tăng n lên 100, hai hàm bằng nhau.` | `Tăng n lên 100, số bước của hai hàm bằng nhau.` |
| m5 | Nhịp 9 VO | `O(n) chưa chắc nhanh hơn O(n²) khi n nhỏ, nhưng khi n đủ lớn, hàm tăng chậm hơn sẽ thắng.` | `Với n nhỏ, hàm O(n) chưa chắc ít bước hơn hàm O(n²). Nhưng khi n đủ lớn, hàm có số bước tăng chậm hơn sẽ ít bước hơn.` |
| m5 | Nhịp 9 subline | `n nhỏ: chưa chắc · n đủ lớn: hàm tăng chậm hơn thắng` | `n nhỏ: chưa chắc ít bước hơn · n đủ lớn: hàm tăng chậm hơn ít bước hơn` |
| m5 | Takeaway | `…: O(n) chưa chắc nhanh hơn O(n²) khi n nhỏ, nhưng khi n đủ lớn thì hàm tăng chậm hơn sẽ thắng.` | `…: với n nhỏ, O(n) chưa chắc ít bước hơn O(n²), nhưng khi n đủ lớn thì hàm có số bước tăng chậm hơn sẽ ít bước hơn.` |

Không đổi: gate (`status.yaml`), tiêu đề nhịp 1, code nhịp 1–3, `research/code/`. Ghi chú: phần "Ý chính" và "Ghi chú cho fact-checker" của v1 còn chữ "nhanh hơn/thắng" và "quyết định" là metadata nội bộ, không phải VO/on-screen. Phần "Ghi chú cho fact-checker" mô tả nhịp 6/8 theo v1 chỉ để tham khảo.

## Phương án hook
1. **(câu hỏi + số bước)** "Hàm O(n) và hàm O(n²). Với n bằng 10, hàm nào ít bước hơn?" Hiện ngay code hai hàm giả định; nhịp 2 đếm ra hàm O(n²) ít bước hơn (100 so với 1000) [E1]. Người xem tự kiểm được, không cần câu rào nào ngoài chữ "giả định".
2. **(statement)** "O(n) nhanh hơn O(n²)? Chưa chắc." Nhịp 2–3 chứng minh bằng số bước [E1]. Rủi ro: thành câu tuyên bố trước khi có bằng chứng; chữ "nhanh" dễ bị hiểu là giây.
3. **(phản trực giác)** "Big O không đo giây." Nhịp 4 chứng minh [S2, S3]. Rủi ro: là kết luận chứ không phải tình huống cụ thể; dễ nghe như giảng bài ngay giây 0.

**Chọn:** #1. Lý do: là tình huống cụ thể nhất, có số do code đếm ra, mâu thuẫn với điều người xem tin ("O(n²) luôn chậm hơn") và được chứng minh ngay nhịp 2–3. Hook #2 để dành cho caption/tiêu đề phụ.

## Kịch bản

Thời điểm ước lượng ở khoảng 3,3 từ/giây (nhiều số và ký hiệu); storyboard lấy thời điểm thật từ `vo.json`. Cột *On-screen* mô tả nội dung cần có; style Lemo chọn sau script (hình chủ đạo: đồ thị hai đường cong a(n) và b(n) cắt nhau tại n = 100).

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–10s | Ví dụ giả định, hai hàm. Hàm A làm 100 nhân n bước, tức O(n). Hàm B làm n nhân n bước, tức O(n²). Với n bằng 10, hàm nào ít bước hơn? | Tiêu đề: `Big O thực sự đo cái gì?`<br>Nhãn: "Ví dụ giả định · đếm bước, không đo giây"<br>`def a(n):`<br>`    return 100 * n`<br>`def b(n):`<br>`    return n * n`<br>`for n in (10, 100, 1000):`<br>`    print(n, a(n), b(n))` | `code`: hiện đủ cả 6 dòng trọn khung ngay frame đầu; highlight `100 * n` (nhãn O(n)) và `n * n` (nhãn O(n²)) | ASSUMPTION |
| 2 | 10–15s | Đếm thử. Hàm A mất 1000 bước, hàm B chỉ mất 100. Hàm O(n²) lại ít bước hơn. | `10 1000 100`<br>Chú thích cột: n · a(n) · b(n) · "số bước"<br>Chip: "b ít bước hơn" | `code`: dòng output đầu hiện ra, highlight `100` (b) | ASSUMPTION · FACT [E1] |
| 3 | 15–22s | Tăng n lên 100, số bước của hai hàm bằng nhau. Đến n bằng 1000, hàm B nhiều bước gấp 10 lần hàm A. | `100 10000 10000`<br>`1000 100000 1000000`<br>Chip: "bằng nhau" ở n = 100; "b gấp 10 lần a" ở n = 1000 | `code` rồi chuyển `chart`: hai đường a(n) và b(n) cắt nhau ở n = 100 | ASSUMPTION · FACT [E1] |
| 4 | 22–34s | Vậy Big O mô tả cái gì? Nó không cho biết bao nhiêu giây. Big O mô tả số bước tăng nhanh cỡ nào khi n lớn dần. Nói gọn, đó là cận trên của tốc độ tăng, khi n đủ lớn. | Dòng lớn: "Big O ≠ số giây"<br>Subline: "Big O = cận trên của tốc độ tăng số bước theo n, khi n đủ lớn"<br>SourceTag: MIT 6.006 · ICS 311 (Hawaii) | `statement`: gạch "giây", highlight "số bước tăng theo n" | FACT [S1, S2, S3, S5] |
| 5 | 34–44s | Vì thế Big O bỏ hằng số nhân và số hạng nhỏ. Ví dụ 3n² + 5n + 7 chỉ viết là O(n²), vì khi n lớn, n² lấn át phần còn lại. | `3n² + 5n + 7  →  O(n²)`<br>Gạch mờ: `3` · `5n + 7`<br>Subline: "n = 10⁶: 3n² + 5n + 7 ≈ 3,000005 · n²"<br>SourceTag: MIT 6.006 | `statement`: hai hạng bị mờ dần, chỉ còn `n²` | FACT [S3, S4, E1] |
| 6 | 44–53s | Số 100 của hàm A cũng biến mất trong O(n). Nhưng hằng số vẫn ảnh hưởng đến thời gian thật. Hai hàm cùng O(n) có thể chạy nhanh chậm khác nhau. | `100 * n` → `O(n)` ("100" mờ đi)<br>Subline: "cùng O(n) ≠ cùng nhanh: hằng số, máy, ngôn ngữ"<br>SourceTag: MIT 6.006 | `statement`: số `100` mờ đi nhưng nhãn "vẫn ảnh hưởng đến giây thật" hiện | FACT [S2, S4] |
| 7 | 53–59s | Các mức thường gặp, từ tăng chậm đến tăng nhanh: O(1), O(log n), O(n), O(n log n), O(n²). | Bảng n = 1000, giá trị g(n) (đã bỏ hằng số): `1` · `≈ 10` · `1000` · `≈ 10000` · `1000000`<br>Subline: "log là logarit cơ số 2 (cơ số nào cũng chỉ khác một hằng số)"<br>SourceTag: MIT 6.006 (Lecture 1) | `table`: 5 cột tăng dần, thanh cao dần | FACT [S1, S2, S3, E1] |
| 8 | 59–67s | Muốn biết bao nhiêu giây, hãy đo bằng timeit hoặc profiler. Big O chỉ giúp đoán xu hướng khi n lớn lên. | Nhãn: "pseudo-code"<br>`import timeit`<br>`timeit.timeit(stmt)`<br>Chú thích: "stmt: đoạn code cần đo"<br>Subline: "Đo giây: timeit · profiler"<br>SourceTag: Python docs | `statement` + pseudo-code `timeit` làm nhãn (minh hoạ, không chạy thật trên hình) | FACT [S6, S7] |
| 9 | 67–77s | Tóm lại: Big O không đo giây, mà đo số bước tăng theo n. Với n nhỏ, hàm O(n) chưa chắc ít bước hơn hàm O(n²). Nhưng khi n đủ lớn, hàm có số bước tăng chậm hơn sẽ ít bước hơn. | Dòng lớn: "Big O: số bước tăng theo n, không cho biết giây"<br>Subline: "n nhỏ: chưa chắc ít bước hơn · n đủ lớn: hàm tăng chậm hơn ít bước hơn"<br>Nhãn: "Ví dụ 100·n và n² là giả định" | `takeaway`: đồ thị lần cuối, đánh dấu n = 100 | FACT [S1, S2, S3, E1] |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` · `[UNVERIFIED]` (phải xử lý trước fact-check)

Câu outro cố định do `render.py` tự thêm sau nhịp 9, không nằm trong bảng.

## Code trên màn hình
Python 3, ASCII, mỗi dòng ≤ 27 ký tự. Bản chạy được: `research/code/onscreen.py` (có assert khớp output). Hàm `a`/`b` trả về **số bước theo công thức** (hàm giả định); `research/code/step_count.py` chứng minh công thức khớp số lần lặp đếm bằng vòng lặp thật.

```text
def a(n):
    return 100 * n
def b(n):
    return n * n
for n in (10, 100, 1000):
    print(n, a(n), b(n))
```

Output (nhịp 2–3):
```text
10 1000 100
100 10000 10000
1000 100000 1000000
```

Pseudo-code nhịp 8 (nhãn "pseudo-code" trên hình; không chạy thật, `timeit.timeit(stmt)` cần `stmt` là chuỗi hoặc callable nên đây chỉ minh hoạ):
```text
import timeit
timeit.timeit(stmt)
```
Chú thích trên hình: "stmt: đoạn code cần đo".

Chữ không phải code: `3n² + 5n + 7 → O(n²)` (nhịp 5); bảng n = 1000, giá trị g(n) (đã bỏ hằng số): `1`, `≈ 10` (log₂ 1000 = 9,97), `1000`, `≈ 10000` (n·log₂ n = 9965,78), `1000000` (nhịp 7) — tất cả lấy từ `research/code/output.txt` [E1].

## Takeaway (1 câu)
Big O không đo giây mà đo số bước tăng theo n: với n nhỏ, O(n) chưa chắc ít bước hơn O(n²), nhưng khi n đủ lớn thì hàm có số bước tăng chậm hơn sẽ ít bước hơn.

## Ghi chú cho fact-checker
- **Chỗ đã đơn giản hoá:**
  - Nhịp 4: "cận trên của tốc độ tăng, khi n đủ lớn" là cách nói gọn của định nghĩa (tồn tại c, n0; f(n) ≤ c·g(n) với mọi n ≥ n0) [S1, S2, S5]. Không nói chữ "tiệm cận", Θ, Ω.
  - Nhịp 4: "số bước" thay cho "phép toán" [S3]; dùng "bước" xuyên suốt cho nhất quán với ví dụ.
  - Nhịp 5: "n² lấn át phần còn lại" diễn đạt "dominate"/"only care about the highest order term" [S4]. Số "≈ 3,000005" trên hình là f(10⁶)/10¹² [E1].
  - Nhịp 6: "hằng số, máy, ngôn ngữ" lấy từ S2 ("running time depends on algorithm and machine", "constant factor differences in hardware") và S4 ("different computers, languages"). Không nêu số giây nào.
  - Nhịp 7: thứ tự lấy từ cột bảng MIT [S3]; số ở n = 1000 do code tính [E1]. "log" là log₂ trong phép đếm; trên hình ghi chú rằng đổi cơ số chỉ nhân hằng số [S1]. Không đưa O(2^n) lên VO (đã tránh số 10^300 vs 10^301).
  - Nhịp 8: nói "profiler" chung; không nêu tên module `profile`/`cProfile` vì tên đổi ở Python 3.15 [S7]. `timeit` ổn định [S6].
  - Nhịp 3: "gấp 10 lần" = 1000000 / 100000 [E1].
- **Ví dụ giả định (ASSUMPTION):** hàm A, B không phải thuật toán thật; 100·n và n·n là số bước dựng sẵn. Điểm hòa vốn n = 100 là của cặp hàm này, **không** nói chung cho mọi O(n) vs O(n²). Nhãn "Ví dụ giả định · đếm bước, không đo giây" hiện ở nhịp 1 và 9.
- **Chỗ chưa chắc / cần kiểm:**
  - Số từ: ước lượng giờ đọc chưa đo; nhịp 7 có 5 ký hiệu O liên tiếp, có thể làm lời đọc dài. Cần đo bằng TTS thử sau fact-check; nếu quá 82s thì cắt nhịp 7 (chỉ xoá/rút ngắn).
  - `pronunciation.tsv` mới, chưa nghe thử (đều `ear?`). Cách đọc "O(n)" ("ô của en"), "n²" ("en bình phương"), "log n" ("lốc en"), "timeit" ("tai-mít") cần người nghe xác nhận.
  - CLRS: researcher không mở được toàn văn; định nghĩa lấy từ bài giảng đại học (S1, S5) và MIT 6.006 (S2).
- **Không dùng:** Θ, Ω, little-o, amortized, đệ quy, best/average/worst case (K8 nằm trong topic nhưng cố ý không đưa vào), "O(1) luôn nhanh", mọi số giây, "máy làm 10^9 phép/giây", ký hiệu "O(n) = …" (dùng "tức O(n)" thay cho dấu bằng), O(2^n) và "10^300".
- **[UNVERIFIED]:** không có.
