# Storyboard — 2026-068-alg02-big-o-thuc-su-do-cai-gi

> **Bản hiện hành (2026-12-06): Lemo-Opuscar, style `dataviz` (Data Storytelling).** Cấu trúc, cảnh, nhạc, âm thanh và so sánh với demo ở `video/TREATMENT.md`. Lời đọc: `assets/audio/vo.vi/` (Hải Đăng, tổng **74,36 s**, outro 71,56–74,36). Phim dự kiến dài **≈ 75,5 s** (giữ khung cuối ≈ 1,1 s sau outro). 1080×1920, 24 fps, căn trục x=540.
> Script: `script.vi.md` v1.1 (fact_check **passed**). Mốc thời gian lấy từ `vo.json` (đầu/cuối nhịp) và `video/words.json` (Whisper, đã chạy `tools/align.py`; mốc từng từ). Whisper nghe sai/thiếu vài từ (xem ghi chú nhịp 7, 8); mốc cuối làm tròn về lưới 1/16 phách (72 BPM) bằng `video/tools/prepare.py` (viết ở bước film).
> Chưa dựng. Bước sau: `tools/fonts.sh`, `check_data.py`, `prepare.py`, `film.js`, `mix.py`, `build.sh`.

## Chữ trên màn hình của bản Lemo (cần delta fact-check)

**A. Chữ nằm trong cột On-screen / VO của script v1.1 (giữ nguyên chữ, chỉ đổi cách trình bày):** tiêu đề `Big O thực sự đo cái gì?`; nhãn "Ví dụ giả định · đếm bước, không đo giây"; code 6 dòng + output 3 dòng (`research/code/onscreen.py`); nhãn `O(n)`, `O(n²)`; chip "b ít bước hơn", "bằng nhau", "b gấp 10 lần a"; "Big O ≠ số giây"; subline nhịp 4, 5, 6, 7, 8, 9 (đủ như script); `3n² + 5n + 7 → O(n²)`; `100 * n → O(n)`; nhãn "vẫn ảnh hưởng đến giây thật"; "Bảng n = 1000, giá trị g(n) (đã bỏ hằng số):" và 5 giá trị `1 · ≈ 10 · 1000 · ≈ 10000 · 1000000`; "pseudo-code", `import timeit`, `timeit.timeit(stmt)`, "stmt: đoạn code cần đo"; dòng lớn nhịp 9; nhãn "Ví dụ 100·n và n² là giả định"; SourceTag (MIT 6.006 · ICS 311 (Hawaii); MIT 6.006; MIT 6.006 (Lecture 1); Python docs); câu outro cố định; nhãn "Giọng đọc tạo bằng TTS (AI)".
Khác script chỉ ở cách trình bày (không đổi chữ): subline nhịp 9 tách thành hai ghi chú ("n nhỏ: chưa chắc ít bước hơn" và "n đủ lớn: hàm tăng chậm hơn ít bước hơn") thay cho một dòng có dấu "·"; dòng lớn nhịp 9 ngắt hai dòng; subline nhịp 4 và 7 ngắt dòng; `→` ở nhịp 5 và 6 **vẽ bằng nét chì** (không phải ký tự), vì Newsreader/Patrick Hand không có glyph `→`.

**B. Chữ MỚI (không có trong cột On-screen của script) — cần delta fact-check:**

| # | Cảnh / mốc (s) | Chữ / hình mới | Loại | Nguồn kiểm / ghi chú |
|---|---|---|---|---|
| N1 | S1–S3, S9 | Nhãn trục: `n` (ngang), `số bước` (dọc) | nhãn | "số bước" có trong script (chú thích cột output); `n` là biến của ví dụ |
| N2 | S1–S3, S9 | Số tick trên trục, theo từng thang tuyến tính: thang 1 (n ≤ 12): ngang `0 · 5 · 10`, dọc `0 · 500 · 1000`; thang 2 (n ≤ 120): ngang `0 · 50 · 100`, dọc `0 · 5000 · 10000`; thang 3 (n ≤ 1000): ngang `0 · 500 · 1000`, dọc `0 · 500000 · 1000000` | số | Giá trị chia từ công thức `100*n`, `n*n` (E1); chỉ là vạch chia. Cần xác nhận: các thang tuyến tính, không cắt trục |
| N3 | S2–S3, S9 | Nhãn đường/chấm: `a(n)` (chì xanh), `b(n)` (chì đỏ) | nhãn | script Visual có "đường a(n) và b(n)", không có ở On-screen |
| N4 | S2, S3, S9 | Nhãn dưới trục: `n = 10`, `n = 100`, `n = 1000` | nhãn | số của ví dụ (E1) |
| N5 | S2, S3, S9 | Giá trị cạnh chấm: n = 10: `1000` (a), `100` (b); n = 100: `10000` (cả hai); n = 1000: `100000` (a), `1000000` (b) | số | E1 (`output.txt`), trùng output của code trên hình |
| N6 | S3, S9 | Vạch đứt dọc tại n = 100, nhãn `n = 100` | nhãn + hình | script Visual nhịp 9: "đánh dấu n = 100" |
| N7 | S7 | Nhãn hàng của 5 thanh: `O(1)`, `O(log n)`, `O(n)`, `O(n log n)`, `O(n²)` (có trong VO nhịp 7, chưa có ở On-screen) | nhãn | S3 (thứ tự cột bảng) |
| N8 | S7 | **"thang log (mỗi vạch ×1000)"** và ba vạch `1`, `1000`, `1000000` trên trục của 5 thanh | nhãn + số | **Mới thật sự, soát kỹ:** chiều dài thanh = log10(giá trị) + 1 (1, 2, 4, 5, 7 đơn vị) để cả `1` lẫn `1000000` đọc được (thanh tuyến tính làm bốn thanh đầu gần như không thấy). Nhãn nói rõ "thang log" để không gợi ý "O(n²) chỉ dài hơn O(1) 7 lần". Nếu fact-checker thấy rủi ro hiểu lầm: bỏ thanh, giữ bảng số (script gốc chỉ nói "thanh cao dần") |
| N9 | S4 (22,5) | Nét gạch ngang chữ "giây" trong "Big O ≠ số giây" | hình | không thêm chữ |
| N10 | S9 (61,0–61,4) | Vòng chì khoanh chữ "đo" trong tiêu đề (tiêu đề không đổi chữ) | hình | không thêm chữ; tiêu đề đã qua fact-check (m2 nit 2) |
| N11 | S5 | Đường chì nối `3n² + 5n + 7` tới `O(n²)` (thay `→`) | hình | không thêm chữ |

Không có chữ nào khác ngoài A và B. Không có chip mã tập ("ALG · 02"). Số trong phụ đề và trên hình viết bằng chữ số. Chuỗi số trên hình do máy tính ra (`research/code/onscreen_alg02.py` sẽ viết ở bước film, có assert với `output.txt`), không gõ tay.

## Chọn style (tóm tắt, chi tiết ở TREATMENT §0)

`dataviz` vì tập là một đồ thị: hai đường giả định `a(n) = 100·n` và `b(n) = n·n` cắt nhau ở n = 100, và "n đủ lớn" là một thao tác **đổi thang**. Font: Newsreader (tiêu đề, phụ đề), Patrick Hand (chữ viết tay; thay Caveat vì Caveat thiếu nhiều nguyên âm Việt; đã kiểm cmap và render thử `ệ ữ ỡ ẳ`), IBM Plex Mono (code, số), cả ba SIL OFL 1.1, tắt ligature. Không dùng ký tự `→ ∞ ₙ` (thiếu glyph).

## Bảng nhịp (mốc thật)

Toạ độ y là "thế giới" (frame 0 = màn hình, camY = 0). Tâm mọi cụm chính = x=540. Chữ trong x 180–900, y 250–1470; phụ đề đáy ≤ 1440.

| Mốc (s) | Nhịp VO | Cảnh · máy | Hình & chuyển động | Chữ trên màn hình |
|---|---|---|---|---|
| **0,00** | 1 | **S1** · toàn cảnh đầu tờ, khoá (zoom 1,0) | **Frame 0 hiện đủ**: tiêu đề in trọn, cờ giả định, thẻ code 6 dòng (thẻ y 900–1335, hai mép x 220–860), plot trống (khung đứt + lưới chấm + hai trục chưa có số) ở y 520–880. Bút hover giữa plot | Tiêu đề `Big O thực sự đo cái gì?` (y 250–335, "đo" nghiêng); "Ví dụ giả định · đếm bước, không đo giây" (y 350–395); `def a(n):` / `    return 100 * n` / `def b(n):` / `    return n * n` / `for n in (10, 100, 1000):` / `    print(n, a(n), b(n))`; phụ đề "Ví dụ giả định, hai hàm." (0,00–1,50) |
| 1,50 (Hàm A) – 3,28 | 1 | | bút khoanh `100 * n` bằng chì **xanh** (1,66 "A"); ở 3,02 ("ô của n") viết tay `O(n)` cạnh vòng | `O(n)` (Patrick Hand 40, xanh); phụ đề "Hàm A làm 100 nhân n bước, / tức O(n)." (1,50–3,80) |
| 3,86 (Hàm B) – 5,70 | 1 | | bút **lật sang đầu đỏ** (flip); khoanh `n * n` bằng chì đỏ; ở 5,10 viết `O(n²)` | `O(n²)` (đỏ); phụ đề "Hàm B làm n nhân n bước, / tức O(n²)." (3,86–6,30) |
| 6,44 (Với n) – 8,24 | 1 | | trục ngang lớn lên đến n ≤ 12, tick `0 · 5 · 10` ở 6,86 ("10"); trục dọc `số bước` và tick `0 · 500 · 1000` khi bút vẽ (7,34). Bút **do dự** trên n = 10: câu hỏi treo | `n`, `số bước`, tick N2 thang 1, `n = 10`; phụ đề "Với n bằng 10, hàm nào / ít bước hơn?" (6,44–8,24) |
| **8,54** | 2 | **S2** · khoá (zoom 1,0) | dòng output 1 gõ ở 9,5 | `10 1000 100` (output, mono) |
| 9,76 (mất 1000) – 10,70 | 2 | | chấm xanh a(10) = 1000 rơi xuống n = 10 (9,96), pop + gợn nhỏ | `1000` cạnh chấm, `a(n)`; phụ đề "Đếm thử. Hàm A mất / 1000 bước," (8,54–10,70) |
| 11,34 (mất 100) – 12,26 | 2 | | chấm đỏ b(10) = 100 rơi thấp hơn nhiều (11,48) | `100` cạnh chấm, `b(n)`; phụ đề "hàm B chỉ mất 100." (10,76–12,26) |
| 12,28–14,22 | 2 | | mũi tên chì từ chip vào chấm đỏ (13,66 "bước") | chip "b ít bước hơn" (đỏ); phụ đề "Hàm O(n²) lại / ít bước hơn." (12,28–14,22) |
| **14,52** | 3 | **S3** · đẩy vào ×1,25 (14,9–15,6) | dòng output 2 gõ ở 15,0. **Đổi thang lần 1** (14,78–15,2, ratchet 3 nấc): n ≤ 120, số bước ≤ 14400; chấm n = 10 co về gần gốc | `100 10000 10000`; tick N2 thang 2; phụ đề "Tăng n lên 100, số bước / của hai hàm bằng nhau." (14,52–17,10) |
| 15,30–16,40 | 3 | | chấm xanh (15,30) rồi chấm đỏ (15,50) **đáp chồng đúng lên nhau** tại (100, 10000); gợn sóng; vòng khoanh khép; ở 16,22 ("bằng nhau") chip hiện | `n = 100`, `10000`, vạch đứt dọc (N6); chip "bằng nhau" |
| 16,35–17,10 | 3 | | bút vẽ đường xanh a(n) từ gốc qua chấm, rồi parabol đỏ b(n); máy kéo ra ×1,25 → 1,0 (16,9–17,2) | nhãn `a(n)`, `b(n)` ở đầu đường |
| **17,20–18,40** | 3 | **S3 (cảnh chữ ký)** · khoá | **Đổi thang lần 2 (ratchet 4 nấc: 17,2 / 17,5 / 17,8 / 18,1)**: n ≤ 1000, số bước ≤ 1,1 triệu. Giao điểm bị **nén** sát gốc; parabol đỏ vượt mép trên thang cũ rồi đáp vào thang mới. Dòng output 3 gõ ở 17,6 | `1000 100000 1000000`; tick N2 thang 3; phụ đề "Đến n bằng 1000, hàm B / nhiều bước gấp 10 lần hàm A." (17,14–19,72) |
| 18,30–19,72 | 3 | | chấm xanh (18,3) = 100000 và chấm đỏ (18,5) = 1000000 trên cùng cột n = 1000; ngoặc chì nối hai chấm; ở 18,92 ("10") chip | `100000`, `1000000`, `n = 1000`; chip "b gấp 10 lần a" |
| **20,02** | 4 | **S4** · pedestal xuống (camY 0 → 1150, 20,0–21,2), khoá | giấy trượt; trang 1: `Big O` (20,32), `≠`, "số giây" viết ra như chữ trên giấy; ở 22,50 ("giây") bút gạch ngang "giây" (N9) | "Big O ≠ số giây" (Patrick Hand 56, mực nâu); phụ đề "Vậy Big O mô tả cái gì?" (20,02–21,52); "Nó không cho biết / bao nhiêu giây." (21,52–23,15) |
| 23,20–26,20 | 4 | | bút gạch chân "số bước tăng theo n" trong subline (23,82–24,12) | subline bắt đầu viết ở 23,2; phụ đề "Big O mô tả số bước tăng / nhanh cỡ nào khi n lớn dần." (23,20–26,20) |
| 26,32–29,22 | 4 | | subline hoàn chỉnh; ở 27,04 ("cận trên") bút khoanh "cận trên"; SourceTag ở 28,8 | "Big O = cận trên của tốc độ tăng số bước theo n, khi n đủ lớn" (3 dòng, Patrick Hand 36); SourceTag "MIT 6.006 · ICS 311 (Hawaii)" (30, mờ); phụ đề "Nói gọn, đó là cận trên của / tốc độ tăng, khi n đủ lớn." (26,32–29,22) |
| **29,52** | 5 | **S5** · pedestal xuống 1100 px (29,4–30,4), khoá | trang 2; ở 31,02–31,32 ("số hạng nhỏ") chì gạch chân nhẹ nhãn nhỏ | phụ đề "Vì thế Big O bỏ hằng số nhân / và số hạng nhỏ." (29,52–32,30). **Im lặng thật 31,59–32,33** |
| 32,42–35,95 | 5 | | **Âm đầu sau lặng (32,42)**: nét chì viết `3n² + 5n + 7` (32,68 "ba" … 34,10 "7"); 34,30–34,72 vẽ đường nối; 34,72 viết `O(n²)` | `3n² + 5n + 7` (mono 54), `O(n²)` (mono 54); phụ đề "Ví dụ 3n² + 5n + 7" (32,42–34,30), "chỉ viết là O(n²)," (34,30–35,95) |
| 36,02–38,72 | 5 | | 36,1–37,1: `3` và `5n + 7` **mờ dần** (tiếng cọ chì), còn `n²`; 37,5 ("n² lấn át") chì khoanh `n²`; subline viết từ 36,5; SourceTag | "n = 10⁶: 3n² + 5n + 7 ≈ 3,000005 · n²" (mono 30); SourceTag "MIT 6.006"; phụ đề "vì khi n lớn, n² lấn át / phần còn lại." (36,02–38,72) |
| **39,02** | 6 | **S6** · pedestal xuống (38,8–39,8), đẩy nhẹ ×1,15 vào `100` (40,0–40,8) | trang 3: `100 * n` (39,32 "100") → nối `O(n)` (40,92 "ô của en"); 40,4–41,3 số `100` **mờ đi** | `100 * n` (mono 54), `O(n)`; phụ đề "Số 100 của hàm A cũng / biến mất trong O(n)." (39,02–41,95). **Cận im lặng (chỉ cắt nhạc) 41,40–41,92** |
| 41,98–46,62 | 6 | | 42,42 ("vẫn") nhãn viết tay hiện cạnh chỗ `100` mờ; 44,04 ("hai hàm") subline; máy về ×1,0 (44,5–45,4) | "vẫn ảnh hưởng đến giây thật"; "cùng O(n) ≠ cùng nhanh: hằng số, máy, ngôn ngữ"; SourceTag "MIT 6.006"; phụ đề "Nhưng hằng số vẫn ảnh / hưởng đến thời gian thật." (41,98–43,95), "Hai hàm cùng O(n) có thể / chạy nhanh chậm khác nhau." (44,04–46,62) |
| **46,92** | 7 | **S7** · pedestal xuống (46,6–47,6), khoá | trang 4: tiêu đề bảng viết 47,1–48,9; trục log với 3 vạch hiện ở 48,8 | "Bảng n = 1000, giá trị g(n) (đã bỏ hằng số):" (2 dòng, Patrick Hand 34); "thang log (mỗi vạch ×1000)" + vạch `1`, `1000`, `1000000` (N8); phụ đề "Các mức thường gặp, từ tăng / chậm đến tăng nhanh:" (46,92–49,30) |
| 49,35–53,48 | 7 | | 5 thanh ngang mọc từ trái theo thứ tự đọc: `O(1)` 49,35 (giá trị `1`, dài 1); `O(log n)` 49,96 (`≈ 10`, dài 2); `O(n)` 50,42 (`1000`, dài 4); (nghỉ lời 50,72–51,21); `O(n log n)` 51,22 (`≈ 10000`, dài 5); `O(n²)` 52,35 (`1000000`, dài 7). Thanh dài hơn = nốt cao hơn | nhãn hàng `O(1)` `O(log n)` `O(n)` `O(n log n)` `O(n²)` (Plex Mono 30, cột trái); giá trị `1` `≈ 10` `1000` `≈ 10000` `1000000` (cuối thanh); subline "log là logarit cơ số 2 (cơ số nào cũng chỉ khác một hằng số)" viết từ 50,8 (2 dòng, Patrick Hand 32); SourceTag "MIT 6.006 (Lecture 1)"; phụ đề "O(1), O(log n), O(n)," (49,30–51,20), "O(n log n), O(n²)." (51,22–53,48) |
| **53,78** | 8 | **S8** · pedestal xuống (54,0–55,0), khoá | trang 5; 54,5 subline; 55,1 gõ `import timeit` (tick mỗi ký tự); 55,6 gõ `timeit.timeit(stmt)`; 56,96–57,5 khoanh `stmt` + chú thích | "pseudo-code" (Patrick Hand 32, trên khối code, hiện 54,0); `import timeit` / `timeit.timeit(stmt)` (mono 40); "stmt: đoạn code cần đo"; "Đo giây: timeit · profiler"; SourceTag "Python docs" (57,6); phụ đề "Muốn biết bao nhiêu giây, / hãy đo bằng timeit" (53,78–56,00), "hoặc profiler." (56,00–57,50), "Big O chỉ giúp đoán xu hướng / khi n lớn lên." (57,56–59,70) |
| **59,90–61,20** | 9 | **S9a** · **vụt ngược lên đầu tờ** (camY 5550 → 0, ease-in-out, mờ chuyển động dọc; J-cut giấy kéo từ 59,3) | cả tờ cuộn ngược; các trang trôi qua | phụ đề "Tóm lại: Big O không đo giây, / mà đo số bước tăng theo n." (60,00–62,70) đứng yên ở y 1340–1440 suốt cú whip |
| **61,10–64,00** | 9 | **S9b** · khoá (đầu tờ, zoom 1,0) | 61,0–61,4: bút **khoanh chữ "đo"** trong tiêu đề (N10); 61,5–64,0 viết câu trả lời vào dải 405–505; 62,4–63,1 thẻ code trượt ra khỏi khung (paper sweep); 62,9–63,6 plot **đổi thang ngược về n ≤ 12**, chấm n = 10 (a = 1000, b = 100) hiện lại | "Big O: số bước tăng theo n, / không cho biết giây" (Patrick Hand 46, 2 dòng, mực nâu); plot như N1–N5 thang 1 |
| 63,42–67,10 | 9 | | 63,5 ghi chú A hiện (y 910–1010); 64,0 nhãn giả định hiện (y 1130); 64,96–66,84 bút tô sáng "b ít bước hơn" tại n = 10 (chấm đỏ thấp hơn xanh) | ghi chú A "n nhỏ: chưa chắc ít bước hơn" (Patrick Hand 34); "Ví dụ 100·n và n² là giả định" (30); phụ đề "Với n nhỏ, hàm O(n)" (63,42–64,95), "chưa chắc ít bước hơn / hàm O(n²)." (64,96–67,10) |
| **67,11–67,65** | 9 | | **Im lặng thật (digital zero)**; khung khoá; bút nhấc khỏi giấy | (phụ đề trống) |
| **67,68–71,00** | 9 | **S9c** · khoá | **Âm đầu sau lặng (67,68)**: hợp âm Sol maj add9 + nấc ratchet đầu. **Đổi thang cuối** (67,68–68,9, 4 nấc) lên n ≤ 1000: giao điểm nén về gốc, parabol đỏ vọt lên; 68,3 ("đủ") vạch đứt n = 100 hiện; 69,1–70,4 bút chỉ chặng đường đỏ cao hơn xanh; ghi chú B ở 69,0 | ghi chú B "n đủ lớn: hàm tăng chậm hơn ít bước hơn" (y 1030–1110); `n = 100`; `100000`, `1000000` cạnh chấm cuối; phụ đề "Nhưng khi n đủ lớn, hàm" (67,68–69,20), "có số bước tăng chậm hơn / sẽ ít bước hơn." (69,20–70,96) |
| **71,56–74,36** | outro | **S10** · khoá | khung giống frame 0, tiêu đề đã được trả lời; plot đầy (thang 3). Câu outro **viết tay** ở y 1180–1330 (dưới hai ghi chú, không che chúng) theo mốc từ: Follow 71,6; kênh 71,94; và 72,24; ấn 72,36; thích 72,5; để 72,76; không 73,06; bỏ 73,3; lỡ 73,46; video 73,64; mới 73,94. Nhãn TTS hiện ở 74,0. Không phụ đề | "Follow kênh và ấn thích để / không bỏ lỡ video mới!" (Patrick Hand 44, 2 dòng, tâm 540); "Giọng đọc tạo bằng TTS (AI)" (Patrick Hand 30, tâm 540, y ≈ 1370) |
| 74,36–75,50 | — | | giữ khung; nhạc tan còn một nốt; im dần | không đổi |

**Khoảng im lặng (digital zero ở mọi lớp trừ lời đọc):** 31,59–32,33 và 67,11–67,65 (cả hai trùng khoảng nghỉ tự nhiên của lời đọc, đo bằng `silencedetect` trên `beat_05.wav`, `beat_09.wav`). Cận im lặng (chỉ cắt nhạc): 41,40–41,92.

**Ghi chú nhịp 7:** Whisper chỉ cho 4 mốc "O" (49,58; 49,96; 51,22; 52,44), thiếu một mục. Đường bao năng lượng 10 ms của `beat_07.wav` cho năm cụm: 49,33–49,85 (O(1)), 49,96–50,36 (O(log n)), 50,42–50,71 (O(n)); nghỉ 50,72–51,21; 51,22–52,12 (O(n log n)); 52,32–53,30 (O(n²)). Mốc dùng trên bảng lấy theo đó; `prepare.py` xác nhận lại bằng nghe.

**Ghi chú nhịp 8:** Whisper nghe "timeit" thành "tay M.I.T" và "profiler" thành "P.R.O. Filer" (lỗi nhận dạng, chưa kết luận lỗi phát âm; QA nghe lại). Mốc dùng: `import timeit` gõ từ 55,12, `timeit.timeit(stmt)` 55,6; "profiler" ≈ 56,28–57,3.

## Cảnh, máy và hình chữ ký (tóm tắt)

- **Máy ≥ 4 kiểu:** khoá (S1, S2, S9b, S9c, S10), đẩy vào/kéo ra (S3, S6), pedestal xuống 5 trang (S4–S8), vụt ngược lên (S9a); thêm đổi thang ratchet (thao tác biểu đồ).
- **Cảnh chữ ký:** S3, 17,2–18,4 s: giao điểm bị nén vào góc khi trục lớn lên.
- **Bước ngoặt:** 61,0–61,4: bút khoanh chữ "đo" của chính tiêu đề, rồi trả lời nó.
- **Mở đầu hiện đủ thông tin:** frame 0 có tiêu đề, cờ giả định, 6 dòng code trọn khung (thẻ thấy đủ hai mép) và plot trống có khung. Output 3 dòng chưa chạy ở frame 0 (đúng như REPL chưa in), không phải thông tin phải đọc lúc mở.
- **Kết lặp đầu:** khung cuối giống frame 0; câu hỏi tiêu đề đã được khoanh "đo" và trả lời ngay dưới.

## Chỗ lệch tâm / tràn có chủ ý (ghi để QA)

1. **Đẩy vào ×1,25 ở S3 (14,9–17,2):** khung plot 720 px phóng thành 900 px, mép ngoài x ≈ 90 / 990; tick ngoài rìa và mép thẻ code (220–860 → 140–940) có thể vượt x 900 trong ≈ 2 s. Chữ code (551 px, tâm 540) → x ≈ 196–884, trong vùng chữ. Thông tin đã hiện trọn ít nhất một lần ở S1–S2 (luật 1 của người dùng). Máy vẫn căn x=540.
2. **Bút chì (đạo cụ screen-space)** vào từ góc dưới phải: thân bút có thể ra ngoài x 900 và ngoài khung 1080; đây là vật thể, không phải chữ; đầu bút không che chữ đang đọc.
3. **Whip lên (S9a) và pedestal (S4–S8):** mờ chuyển động dọc; không chữ nào cần đọc lúc chuyển; phụ đề đứng yên.
4. **Cụm 5 thanh nhịp 7:** nhãn hàng canh trái (x 190), thanh bắt đầu x 420, giá trị cuối thanh; không đối xứng nội bộ nhưng **bbox cả cụm** (x ≈ 190–878) dịch cho tâm bbox = 540 ±1 (đo `actualBoundingBox`). Không thanh nào ra ngoài x 180–900.
5. **Màu chì:** xanh = a(n), đỏ = b(n) (STYLE.md gán xanh = ghi chú người, đỏ = kỷ lục); xem TREATMENT §0, mục 1. Không có nghĩa "lỗi" cho đỏ.
6. **Phụ đề căn giữa x=540** (style gốc căn trái theo biểu đồ), có dải giấy mờ.
7. **Phụ đề ngắn hơn mục tiêu 1,8 s (≥ sàn 1,5 s của production-lemo):** 0,00–1,50; 10,76–12,26; 20,02–21,52; 21,52–23,15; 34,30–35,95; 56,00–57,50; 63,42–64,95; 67,68–69,20; 69,20–70,96. Câu nói ngắn, không chia thêm được; QA kiểm đọc được.
8. **Cỡ chữ:** phụ đề 40 px, code 34 px thấp hơn khuyến nghị docs/04 (44/36) vì khung đối xứng 720 px (mục mở chờ chủ kênh, như các tập trước); nhãn nhỏ ≥ 30 px.

## Phụ đề (≤ 2 dòng × 30 ký tự, Newsreader 40, tâm 540, đáy ≤ y 1440)

Đã soạn ở cột phải của bảng nhịp (31 cụm, mỗi dòng ≤ 29 ký tự, đã đếm NFC). Số bằng chữ số. Không phụ đề trong outro (chữ đã trên giấy). `.srt` có cả câu outro. Cấm ngắt giữa cụm: "ít bước hơn", "số bước", "n đủ lớn", "3n² + 5n + 7", "O(n log n)" (GLUE trong `prepare.py`); dùng NFC và `split(' ')`.

## Nhạc & âm thanh (tóm tắt, chi tiết ở TREATMENT §7–8)

72 BPM, Sol Mixolydian → Sol maj add9; a = marimba, b = vibraphone (VCSL CC0), cao độ ∝ log10(số bước); tại n = 100 hai nốt trùng nhau (unison). Tăng tốc bằng chia phách (tứ → móc đơn → móc kép), không đổi tempo. Hai im lặng thật (31,59–32,33; 67,11–67,65), một cận im lặng (41,40–41,92). L-cut ratchet qua cắt S3→S4; J-cut giấy kéo trước S9a. Nhạc ≈ 14 dB dưới lời, −14 LUFS, true peak ≤ −1,5 dBTP.

## Metadata đăng bài (nháp)

- **Tiêu đề:** Big O thực sự đo cái gì? (không phải số giây)
- **Mô tả:** Big O không cho biết một đoạn code chạy mất bao nhiêu giây. Nó mô tả số bước tăng nhanh cỡ nào theo n khi n đủ lớn, và bỏ qua hằng số nhân cùng số hạng nhỏ. Trong ví dụ giả định của video, hàm 100·n (O(n)) có nhiều bước hơn hàm n·n (O(n²)) khi n nhỏ hơn 100, hai hàm bằng nhau ở n = 100, và hàm n·n nhiều bước hơn hẳn khi n lớn. Muốn biết thời gian thật, hãy đo bằng timeit hoặc profiler. Nguồn: MIT 6.006, ICS 311 (Đại học Hawaii), tài liệu Python (timeit). Giọng đọc được tạo bằng TTS.
- **Hashtag:** #bigo #thuattoan #laptrinh #python #algorithms #hoclaptrinh #alg02 #Shorts
- Ghi chú cho publisher-prep (theo fact-check nit 2): tránh viết "O(n) nhanh hơn O(n²)" hay "thắng"; dùng "ít bước hơn" hoặc "không cho biết giây". Hook phụ #2 ("O(n) nhanh hơn O(n²)? Chưa chắc.") chỉ dùng nếu kèm "(đếm bước, không phải giây)". Mô tả trên chưa qua fact-check như văn bản đăng bài (cần delta khi publisher-prep chốt).

## Ghi chú cho motion-producer / QA

- **Việc trước film.js:** thư viện Lemo trên máy này là sparse clone, **không có `styles/dataviz/demo/`**; lấy engine bằng `sh ~/lemo-opuscar/plugin/skills/lemo-opuscar/scripts/setup.sh demo dataviz` (cần mạng) hoặc dựng theo bảng hàm trong DEMO.md. Viết `tools/fonts.sh` (Newsreader, Patrick Hand, IBM Plex Mono; pin một commit google/fonts, không commit font), `check_data.py`, `prepare.py` (bảng mốc từ ở trên; `align.py` đã chạy, có `words.json`), `research/code/onscreen_alg02.py` (assert N2/N5/N8).
- **Rủi ro phải soát trên frame:** (1) chữ Việt có dấu của Patrick Hand ở 30–34 px đọc rõ trên điện thoại (mới thử ở 60 px); (2) bbox cụm thanh nhịp 7 tâm 540; (3) tick `1000000` trên trục thang 3 không tràn x 900; (4) không dùng `→ ∞ ₙ`; (5) tắt ligature mono (`letterSpacing` ≠ 0); (6) Whisper nghe sai "timeit/profiler" và 4/5 mục O(…) ở nhịp 7: QA nghe lại giọng; (7) cú vụt ngược ở 59,9–61,2 và ghi chú nhịp 9 không đè phụ đề.
- **So với demo:** 5/6 khác theo TREATMENT §10 (đường đi máy gần giống). Ghi trung thực rằng DEMO.md đã được đọc trước khi viết treatment (TREATMENT đầu trang).
