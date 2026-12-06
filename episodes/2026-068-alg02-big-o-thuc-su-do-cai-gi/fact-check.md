# Fact-check — 2026-068-alg02-big-o-thuc-su-do-cai-gi

- **Script đã kiểm:** script.vi.md (v1, 2026-12-06)
- **Người/agent kiểm:** fact-checker (độc lập với người viết)
- **Ngày:** 2026-12-06
- **Kết quả (lần 1, v1):** **failed** (0 blocker, **1 major**, 5 minor). Major chỉ là một nhãn trên màn hình nhịp 7 (sửa một dòng); VO không phải sửa vì lỗi này.

Nguồn đã **tự mở lại** ngày 2026-12-06: S1 (ICS 311 Topic 3, webfetch), S2 (MIT 6.006 R1 PDF), S3 (MIT 6.006 L1 PDF), S4 (MIT 6.006 2008 L2 PDF), S5 (MIT 6.046J 2005 L2 PDF), S6 (docs.python.org timeit), S7 (docs.python.org profile). Các trích dẫn trong `research/sources.md` khớp nguyên văn. Một điểm lưu ý: S1 là bản `ics311_f26` và S6/S7 là docs 3.15 (đúng như sources.md ghi).

## Khẳng định

Nhãn viết tắt: V = verified, P = partially, U = unsupported, W = wrong.

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | Tiêu đề `Big O thực sự đo cái gì?` | on-screen nhịp 1 | FACT (hook) | S2, S3, S4 | V | — | Nội dung trả lời đúng: "không đo giây, mô tả tốc độ tăng của số bước". Không clickbait. Xem m2 về từ "đo". |
| 2 | "Ví dụ giả định, hai hàm. Hàm A làm 100 nhân n bước, tức O(n). Hàm B làm n nhân n bước, tức O(n²)." + code `def a(n): return 100 * n` / `def b(n): return n * n` | VO + code nhịp 1 | ASSUMPTION | E1 (`step_count.py` đếm bằng vòng lặp thật, assert khớp công thức) | V | — | 100n là O(n) và n·n là O(n²) đúng định nghĩa (S1, S5); cả hai là cận chặt. Nhãn "Ví dụ giả định · đếm bước, không đo giây" đúng chỗ. Tuỳ chọn: thêm `# steps` vào dòng return (`    return 100 * n # steps` dài 26 ký tự) để code tự nói "trả về số bước". |
| 3 | "Với n bằng 10, hàm nào ít bước hơn?" | VO nhịp 1 | FACT | E1 | V | — | — |
| 4 | "Hàm A mất 1000 bước, hàm B chỉ mất 100. Hàm O(n²) lại ít bước hơn." / `10 1000 100` | VO + code nhịp 2 | FACT (trên ví dụ giả định) | E1 (tự chạy lại `onscreen.py`: `10 1000 100`) | V | — | "Hàm O(n²)" chỉ B; không khái quát. |
| 5 | "Tăng n lên 100, hai hàm bằng nhau." / `100 10000 10000` | VO + code nhịp 3 | FACT | E1 (n = 100 là điểm bằng nhau duy nhất; tự kiểm n < 3000) | V | minor (m5) | Thêm "số bước" cho khỏi hiểu là "bằng nhau về giây": "Tăng n lên 100, số bước của hai hàm bằng nhau." |
| 6 | "Đến n bằng 1000, hàm B nhiều bước gấp 10 lần hàm A." / `1000 100000 1000000` | VO + code nhịp 3 | FACT | E1 (1000000 / 100000 = 10) | V | — | — |
| 7 | Đồ thị a(n), b(n) cắt nhau ở n = 100; chip "b gấp 10 lần a" | visual nhịp 3, 9 | FACT | E1 | V | — | Storyboard phải ghi rõ "giả định", và đường cong là 100n và n² (không phải O(n)/O(n²) nói chung). |
| 8 | "Big O mô tả số bước tăng nhanh cỡ nào khi n lớn dần. Nói gọn, đó là cận trên của tốc độ tăng, khi n đủ lớn." | VO nhịp 4 | FACT | S1 ("grows no faster than g(n)", "asymptotic upper bound"), S2 ("upper bounds the asymptotic growth ... for sufficiently large n"), S5 | V | — | Đơn giản hoá chấp nhận được (thay c, n0 bằng "n đủ lớn"). Không nêu "worst case" nên không rơi vào bẫy "Big O = worst case". Xem m1 và m2. |
| 9 | "Không phải số giây." / "Big O ≠ số giây" / "Big O không đo giây" | VO + on-screen nhịp 4, 9 | FACT | S2 ("without having to worry about how fast our machine is ... ignore constant factor differences in hardware performance"), S3 ("Could measure time, but want performance to be machine independent. Count number of fixed-time operations") | P | minor (m2) | Đúng về ý, nhưng S4 viết nguyên văn T(n) = 4n² − 2n + 2 **µs** rồi vẫn kết luận O(n²): ký hiệu O áp lên hàm thời gian được. Cái đúng: Big O không cho biết số giây. Xem m2. |
| 10 | Subline "Big O = tốc độ tăng của số bước theo n, khi n đủ lớn" | on-screen nhịp 4 | FACT | S1, S2 | P | minor (m1) | Dấu "=" và bỏ chữ "cận trên" khiến nghe như tốc độ tăng *chính xác* (đó là Θ). S1: n cũng là O(n²) và O(n³). Xem m1. |
| 11 | "Vì thế Big O bỏ hằng số nhân và số hạng nhỏ." | VO nhịp 5 | FACT | S3 ("ignore constant factors and low order terms"), S4 ("we only care about the highest order term. We ignore the constant coefficient") | V | — | — |
| 12 | "3n² + 5n + 7 chỉ viết là O(n²), vì khi n lớn, n² lấn át phần còn lại." / `3n² + 5n + 7 → O(n²)` | VO + on-screen nhịp 5 | FACT | S1 (đa thức bậc d là O(n^d)), S4 ("n² will dominate"), E1 (tự chạy: 3n²+5n+7 ≤ 15n² với n ≥ 1; với c = 4 thì n0 nhỏ nhất = 7, tự kiểm n < 10⁵) | V | — | "chỉ viết là" nghĩa là "chỉ cần viết", không phủ nhận 3n²+5n+7 cũng là O(n³); chấp nhận. |
| 13 | Subline "n = 10⁶: 3n² + 5n + 7 ≈ 3,000005 · n²" | on-screen nhịp 5 | FACT | E1 (tự tính: f(10⁶)/10¹² = 3,000005000007; f = 3 000 005 000 007) | V | — | Số khớp. Đúng chỗ nhấn: 5n + 7 chỉ đóng góp 0,000005 phần, còn hệ số 3 vẫn còn (hằng số mới bị bỏ ở bước sau). |
| 14 | "Số 100 của hàm A cũng biến mất trong O(n)." / `100 * n → O(n)` | VO + on-screen nhịp 6 | FACT | S3, S4, E1 | V | — | — |
| 15 | "Nhưng hằng số vẫn quyết định thời gian thật." / nhãn "vẫn quyết định giây thật" | VO + on-screen nhịp 6 | FACT | S2, S4 (hằng số khác nhau theo máy, ngôn ngữ) | P | minor (m3) | "quyết định" quá mạnh: S2/S4 chỉ nói hằng số/phần cứng/ngôn ngữ **ảnh hưởng**; cache, thuật toán cụ thể, n nhỏ cũng tham gia. Xem m3. |
| 16 | "Hai hàm cùng O(n) có thể chạy nhanh chậm rất khác nhau." / "cùng O(n) ≠ cùng nhanh: hằng số, máy, ngôn ngữ" | VO + on-screen nhịp 6 | FACT | S2, S4; suy trực tiếp từ ví dụ (100·n so với n: hơn nhau đúng 100 lần số bước, E1) | V | — | Có "có thể". Không nêu số giây ✓ (số 5,1× của `timing_vs_steps.py` đúng là không dùng). |
| 17 | "Các mức thường gặp, từ tăng chậm đến tăng nhanh: O(1), O(log n), O(n), O(n log n), O(n²)." | VO nhịp 7 | FACT | S3 (thứ tự cột bảng), S1 (đa thức nhanh hơn polylog), E1 (giá trị tại n = 1000 tăng dần) | V | — | Thứ tự là theo tốc độ tăng khi n lớn, không phải theo giá trị ở mọi n; VO đã nói "từ tăng chậm đến tăng nhanh". |
| 18 | **"Bảng n = 1000, số bước: `1` · `≈ 10` · `1000` · `≈ 10000` · `1000000`"** | on-screen nhịp 7 | FACT | S3 (bảng cùng số, nhưng S3 không gọi đó là "số bước thật") ; E1 | **P — gây hiểu lầm** | **major (M1)** | Số đúng (log₂ 1000 = 9,97; 1000·log₂ 1000 = 9965,78; 1000²), nhưng nhãn "số bước" sai với chính ví dụ video: ngay nhịp 3 hàm A là O(n) mà ở n = 1000 mất **100000** bước, còn bảng ghi O(n) = 1000 "số bước". Đó là giá trị g(n) sau khi đã bỏ hằng số, không phải số bước của thuật toán. Xem M1. |
| 19 | Subline "log là logarit cơ số 2 (cơ số nào cũng chỉ khác một hằng số)" | on-screen nhịp 7 | FACT | S1 ("this is why asymptotic analysis can ignore the base"), E1 | V | — | Đã nêu rõ cơ số 2 nên "≈ 10" đúng; (cơ số e → 6,9; cơ số 10 → 3). |
| 20 | "Muốn biết bao nhiêu giây, hãy đo bằng timeit hoặc profiler" | VO nhịp 8 | FACT | S6 ("simple way to time small bits of Python code"; trả float giây), S7 (deterministic profiler, thống kê thời gian) | V | — | Không nêu tên module profiler (S7 đổi tên ở 3.15) ✓. |
| 21 | "... trên dữ liệu thật." / "Đo giây: timeit · profiler, trên dữ liệu thật" | VO + on-screen nhịp 8 | FACT [S6, S7] | S6, S7 không nói "dữ liệu thật" | P | minor (m4) | Lời khuyên hợp lý nhưng không có trong S6/S7; nhãn FACT chưa đúng. Xem m4. |
| 22 | "Big O chỉ giúp đoán xu hướng khi n lớn lên." | VO nhịp 8 | FACT (đơn giản hoá) | S2, S3 | V | — | "chỉ" mạnh nhưng nhất quán với nội dung video (không cho giây). Không có lỗi. |
| 23 | Code nhịp 8: `import timeit` / `timeit.timeit(...)` | on-screen nhịp 8 | FACT / code | `timeit.timeit(...)` không có trong `research/code/` | **P** | minor (m4) | Tự kiểm: `timeit.timeit(...)` → `ValueError: stmt is neither a string nor callable` (Python 3.9.6), tức không chạy được; script chỉ nói "không chạy thật trên hình", chưa ghi pseudo-code theo CLAUDE.md. Xem m4. |
| 24 | "Tóm lại: Big O không đo giây, mà đo số bước tăng theo n." | VO nhịp 9 | FACT | như #8, #9 | P | minor (m2) | Như m2. |
| 25 | "O(n) chưa chắc nhanh hơn O(n²) khi n nhỏ, nhưng khi n đủ lớn, hàm tăng chậm hơn sẽ thắng." / subline "n nhỏ: chưa chắc · n đủ lớn: hàm tăng chậm hơn thắng" / takeaway | VO + on-screen nhịp 9, takeaway | FACT | S4 ("Don't care about T(n) for small n"), E1 (100n vs n²), S1 (bậc cao hơn tăng nhanh hơn) | P | minor (m5) | Không có câu nào khẳng định "O(n) luôn nhanh hơn" (✓). Nhưng "nhanh hơn", "thắng" bỏ lửng đơn vị: cả video vừa nói Big O không đo giây, rồi kết bằng "nhanh/thắng". Nên nói "ít bước hơn". Xem m5. |
| 26 | Nhãn "Ví dụ 100·n và n² là giả định" | on-screen nhịp 9 | ASSUMPTION | — | V | — | Giữ nguyên. |

## Soi các chỗ rủi ro (theo yêu cầu)

- **"O(n) luôn nhanh hơn O(n²)" (ngầm khẳng định):** không có. Hook chủ động phản bác (b ít bước hơn ở n = 10). Hai chỗ có "nhanh hơn" (nhịp 9 và takeaway) đều được rào "chưa chắc / khi n nhỏ". Rủi ro còn lại chỉ là đơn vị (m5). Lưu ý cho storyboard: kết "hàm tăng chậm hơn sẽ thắng" đúng cho tốc độ tăng *thực* của hàm; không được suy thành "thuật toán *nhãn* O(n) luôn thắng nhãn O(n²) khi n lớn", vì O chỉ là cận trên (S1: n vẫn là O(n²)). Script hiện tại không nói câu đó.
- **"Big O = worst case":** không có trong VO/on-screen/code (grep "worst", "xấu nhất", "tệ nhất" chỉ có trong mục ghi chú). Không có câu nào cần sửa. Ghi chú: ví dụ A/B là hàm xác định theo n nên không phải chọn case; S4 định nghĩa T(n) là worst-case, nhưng video không dùng chữ này.
- **Thời gian giây không nguồn:** không có con số giây nào trong VO/on-screen/code. `timing_vs_steps.py` (5,1×, tự chạy lại: 4,9×) chỉ là ghi chú nội bộ, không xuất hiện trong script ✓. Cột "Time" của S3 (1 GHz) không dùng ✓.
- **Định nghĩa c, n0:** video không nêu c, n0, thay bằng "cận trên ... khi n đủ lớn". Định nghĩa chuẩn (S1, S2, S5) khớp "∃ c, n0 ... ∀ n ≥ n0". Phép thay thế không biến thành sai. Lưu ý: "cận trên" trong định nghĩa là **sau khi nhân hằng số c**, nên sau nhịp 5 (bỏ hằng số) không cần nói thêm.
- **"Bỏ hằng số và số hạng nhỏ":** đúng với S3, S4; VO ghi "khi n lớn" cho số hạng nhỏ ✓; nhịp 6 bù lại "hằng số vẫn ảnh hưởng thời gian thật" ✓ (xem m3 về chữ "quyết định").
- **Nhịp 8 timeit/profiler:** `timeit` ổn định, nêu chung "profiler" tránh được việc `profile` bị deprecated từ 3.15 (S7) ✓. Còn lại m4.
- **Mọi con số 100n vs n²:** tự chạy lại, khớp từng dòng (xem mục Code).

## Đơn giản hoá (bước 5)

- Nhịp 4 — cận trên + "n đủ lớn" thay cho (c, n0): chấp nhận, không thành sai.
- Nhịp 4/9 — "số bước" thay "phép toán" [S3] ✓; "Big O mô tả số bước" hơi hẹp hơn thực tế (O áp cho thời gian, bộ nhớ, hàm bất kỳ; S1 "functions need not necessarily be about algorithms"). Không sai trong khung video; xem m2.
- Nhịp 7 — bảng giá trị g(n) bị gọi là "số bước": **thành sai** (M1).
- Nhịp 5 — "n² lấn át" ✓ S4; không nói 5n+7 "không đáng kể ở mọi n" ✓.
- Nhịp 6 — "quyết định" mạnh hơn nguồn (m3).

## Code

- File: `research/code/onscreen.py`, `step_count.py`, `timing_vs_steps.py` · Môi trường: Python 3.9.6 (CPython, chạy với `-I`), macOS arm64 · ngày chạy lại: 2026-12-06.
- `onscreen.py` → `10 1000 100` / `100 10000 10000` / `1000 100000 1000000` / `all asserts passed` — khớp **từng dòng** với nhịp 2–3 và `output.txt`.
- `step_count.py` → exit 0; bảng n = 10/100/1000 khớp; b ít bước hơn a với n = 1..99, bằng nhau duy nhất tại n = 100, nhiều hơn với n ≥ 101; b/a = 0,1 · 1 · 10 · 100; f(n)/n² tại 10⁶ = 3,000005000007; c = 4 → n0 = 7; log₂ 1000 = 9,97; 1000·log₂ 1000 = 9965,78; 2^1000 có 302 chữ số (≈ 1,072·10^301) — khớp `output.txt`.
- Kiểm thêm (tự viết, không lưu): 3n²+5n+7 ≤ 15n² ∀ n ∈ [1, 10⁵); ≤ 4n² ∀ n ∈ [7, 10⁵) và f(6) > 4·36; điểm bằng nhau duy nhất của 100n và n² trong [1, 3000) là 100; log₂ 1000 và 1000·log₂ 1000 như trên.
- `timing_vs_steps.py` → `4,9×` (output.txt ghi 5,1×; chênh theo máy, đúng như ghi chú "phụ thuộc máy"). Không có trong script.
- ASCII: `LC_ALL=C grep -n '[^ -~]'` trên 3 file → không dòng nào. Mọi dòng của code trên màn hình ≤ 27 ký tự (dòng dài nhất `for n in (10, 100, 1000):` = 25).
- **Chưa có trong `research/code/`:** `timeit.timeit(...)` ở nhịp 8 (không chạy được, xem m4).
- Khớp lời nói: **có** (nhịp 1–3). Nhịp 8 xem m4.

## Hook & tiêu đề

- Hook #1 ("Với n bằng 10, hàm nào ít bước hơn?") được nội dung chứng minh: nhịp 2 đếm ra b ít bước hơn (100 so với 1000), nhịp 3 cho thấy đảo chiều. Rào "ví dụ giả định · không đo giây" có từ frame đầu. Không clickbait.
- Tiêu đề "Big O thực sự đo cái gì?" được trả lời ở nhịp 4 (xem m2 về động từ "đo").
- Hook #2 ("O(n) nhanh hơn O(n²)? Chưa chắc.") để dành cho caption: publisher-prep phải đổi "nhanh" thành "ít bước" hoặc kèm "(đếm bước, không phải giây)".

## Bảo mật, PII, ẩn danh

- [x] Không có thông tin nhạy cảm / PII
- [x] Checklist ẩn danh — không áp dụng (không có EXPERIENCE)
- [x] Checklist bảo mật — không áp dụng

## Lỗi và đề xuất (nguyên văn thay thế)

### M1 — major — Nhịp 7: nhãn "số bước" cho bảng g(n)
- **Hiện tại (on-screen):** `Bảng n = 1000, số bước: 1 · ≈ 10 · 1000 · ≈ 10000 · 1000000`
- **Vì sao sai:** O(n) ở n = 1000 được ghi "1000 số bước", trong khi ví dụ chính của video (hàm A, O(n)) mất 100000 bước ở n = 1000 [E1]. Bảng là giá trị g(n) khi đã bỏ hằng số [S3], không phải số bước. Mâu thuẫn với chính nhịp 6.
- **Đề xuất:** `Bảng n = 1000, giá trị g(n) (đã bỏ hằng số): 1 · ≈ 10 · 1000 · ≈ 10000 · 1000000`; hoặc nhãn ngắn "So độ tăng ở n = 1000 (bỏ hằng số)". VO nhịp 7 không đổi. Cập nhật mục "Chữ không phải code" và cột Visual cho khớp ("số bước" → "giá trị g(n)").

### Minor
- **m1 — Nhịp 4 subline bỏ "cận trên".** Đề xuất: `Big O = cận trên của tốc độ tăng số bước theo n, khi n đủ lớn`.
- **m2 — "không đo giây" / "đo" vs "mô tả" (nhịp 1, 4, 9).** S4 dùng T(n) tính bằng µs rồi vẫn nói O(n²). Cái đúng: Big O không cho biết số giây (đã bỏ hằng số và đơn vị). Đề xuất VO nhịp 4: "Vậy Big O mô tả cái gì? Nó không cho biết bao nhiêu giây. Big O mô tả số bước tăng nhanh cỡ nào khi n lớn dần. Nói gọn, đó là cận trên của tốc độ tăng, khi n đủ lớn." Đề xuất on-screen: `Big O ≠ số giây` giữ được (ký hiệu ≠ chấp nhận được); nhịp 9: "Big O: số bước tăng theo n, không cho biết giây". Nếu muốn giữ nguyên tiêu đề thì chỉ cần sửa câu "Không phải số giây" thành "Nó không cho biết bao nhiêu giây". Mức minor vì ý chính vẫn đúng.
- **m3 — Nhịp 6 "quyết định".** VO: "Nhưng hằng số vẫn ảnh hưởng đến thời gian thật. Hai hàm cùng O(n) có thể chạy nhanh chậm khác nhau." On-screen: "vẫn ảnh hưởng đến giây thật".
- **m4 — Nhịp 8: nhãn và code.** (a) `timeit.timeit(...)` không chạy được. Đề xuất: ghi vào mục "Code trên màn hình" rằng đây là **pseudo-code**, hoặc đổi sang đoạn chạy được và lưu vào `research/code/`, ví dụ `timeit.timeit(stmt)` kèm chú thích "stmt: đoạn code cần đo" (đánh dấu minh hoạ). (b) "trên dữ liệu thật" không có trong S6/S7: đổi nhãn nhịp 8 thành `FACT [S6, S7]` cho vế "đo bằng timeit hoặc profiler" và coi "trên dữ liệu thật" là khuyến nghị (nếu muốn giữ cả nhãn nguồn, có thể bỏ cụm này khỏi VO: "Muốn biết bao nhiêu giây, hãy đo bằng timeit hoặc profiler.").
- **m5 — Nhịp 3 và 9: đơn vị "nhanh/thắng/bằng nhau".** Nhịp 3 VO: "Tăng n lên 100, số bước của hai hàm bằng nhau. Đến n bằng 1000, hàm B nhiều bước gấp 10 lần hàm A." Nhịp 9 VO: "Tóm lại: Big O không đo giây, mà đo số bước tăng theo n. Với n nhỏ, hàm O(n) chưa chắc ít bước hơn hàm O(n²). Nhưng khi n đủ lớn, hàm có số bước tăng chậm hơn sẽ ít bước hơn." Subline nhịp 9: `n nhỏ: chưa chắc ít bước hơn · n đủ lớn: hàm tăng chậm hơn ít bước hơn`. Takeaway: "Big O không đo giây mà đo số bước tăng theo n: với n nhỏ, O(n) chưa chắc ít bước hơn O(n²), nhưng khi n đủ lớn thì hàm có số bước tăng chậm hơn sẽ ít bước hơn."

## Ghi chú ngoài phạm vi fact-check (cho production)
- Lời đọc ≈ 252 từ (đếm lại: 33+18+21+38+33+31+18+26+34), nhiều số/ký hiệu; ước lượng 75–85 s chưa đo. Cần đo `vo.json` sau khi sửa; nếu vượt 82 s thì cắt nhịp 7 (chỉ rút ngắn).
- `pronunciation.tsv` toàn `ear?` — cần người nghe xác nhận "ô của en", "bích ô", "lốc en", "tai-mít". Khác `3n² + 5n + 7` đọc "ba en bình phương cộng năm en cộng bảy" ✓ khớp VO.
- Dòng "3,000005" dùng dấu phẩy thập phân kiểu Việt; QA xem frame để chắc không bị đọc thành "3.000.005".

## Tổng kết
- Blocker: 0 · Major: 1 (M1) · Minor: 5 (m1–m5).
- Gate: **failed** (còn 1 major). Scriptwriter áp dụng M1 (bắt buộc) và nên áp m1–m5; sau đó chỉ cần fact-check lại đúng các chữ đã đổi (không cần kiểm lại toàn bộ). Nếu chỉ áp đúng văn bản đề xuất ở M1 thì có thể chuyển `passed`.


---

# Delta v1.1 (fact-check lần 2, 2026-12-06)

- **Script đã kiểm:** script.vi.md **v1.1**; đối chiếu thêm `research/sources.md`, `research/code/`, `assets/audio/vo.vi/vo.json`.
- **Phạm vi:** đúng các chữ trong bảng "Delta v1 → v1.1" (M1, m1–m5) + mọi chỗ bị ảnh hưởng (nhịp 3, 4, 6, 7, 8, 9, takeaway, mục "Code trên màn hình", "Chữ không phải code"). Không kiểm lại các khẳng định không đổi (kết quả lần 1 giữ nguyên).
- **Kết quả:** **passed** (0 blocker, 0 major, 0 minor mới; 2 nit không chặn, ghi bên dưới).

## Kiểm từng thay đổi

| Mã | Vị trí | Văn bản v1.1 | Verdict | Ghi chú |
|---|---|---|---|---|
| M1 | Nhịp 7 on-screen | `Bảng n = 1000, giá trị g(n) (đã bỏ hằng số): 1 · ≈ 10 · 1000 · ≈ 10000 · 1000000` | V | Khớp nguyên văn đề xuất M1. Số khớp E1 (log₂ 1000 = 9,97; n·log₂ n = 9965,78; 1000²). Hết mâu thuẫn với nhịp 3 (A là O(n) mà 100000 bước ở n = 1000) vì bảng không còn gọi là "số bước". Mục "Chữ không phải code" cũng đã đổi cùng nhãn; grep `số bước:` chỉ còn nằm trong bảng Delta (cột "Cũ"). Cột Visual nhịp 7 ("5 cột tăng dần, thanh cao dần") không chứa "số bước" ✓. VO nhịp 7 không đổi ✓. |
| m1 | Nhịp 4 subline | `Big O = cận trên của tốc độ tăng số bước theo n, khi n đủ lớn` | V | Có "cận trên" → không còn đọc thành Θ (S1: "grows no faster than g(n)", S2, S5). |
| m2 | Nhịp 4 VO | "Vậy Big O mô tả cái gì? Nó không cho biết bao nhiêu giây. Big O mô tả số bước tăng nhanh cỡ nào khi n lớn dần. Nói gọn, đó là cận trên của tốc độ tăng, khi n đủ lớn." | V | Đúng với S2/S3 và không mâu thuẫn S4 (T(n) tính µs vẫn là O(n²)). Khớp từng chữ với `vo.json` beat 4 `text`; `tts_text` ("bích ô mô tả cái gì? … ") cùng ý. |
| m2 | Nhịp 9 on-screen | `Big O: số bước tăng theo n, không cho biết giây` | V | Nhất quán với nhịp 4. |
| m3 | Nhịp 6 VO + nhãn | "hằng số vẫn ảnh hưởng đến thời gian thật. Hai hàm cùng O(n) có thể chạy nhanh chậm khác nhau." / nhãn "vẫn ảnh hưởng đến giây thật" | V | Khớp S2/S4 ("ảnh hưởng", không "quyết định"); bỏ "rất" nên không còn định lượng ngầm. `vo.json` beat 6 khớp. Subline "cùng O(n) ≠ cùng nhanh: hằng số, máy, ngôn ngữ" giữ nguyên, vẫn đúng (S2, S4) và vẫn không nêu số giây. |
| m4 | Nhịp 8 VO | "Muốn biết bao nhiêu giây, hãy đo bằng timeit hoặc profiler. Big O chỉ giúp đoán xu hướng khi n lớn lên." | V | Hết cụm "trên dữ liệu thật" không có trong S6/S7; nhãn `FACT [S6, S7]` nay đúng (S6: "simple way to time small bits of Python code"; S7: deterministic profiler; không nêu tên module do đổi ở 3.15 ✓). `vo.json` beat 8 khớp. |
| m4 | Nhịp 8 on-screen / Visual / mục Code | Nhãn `pseudo-code`; `import timeit` / `timeit.timeit(stmt)`; chú thích "stmt: đoạn code cần đo"; Visual: "pseudo-code `timeit` làm nhãn (minh hoạ, không chạy thật trên hình)"; mục "Pseudo-code nhịp 8" | V | Được ghi rõ là pseudo-code ở **cả ba nơi** (on-screen, Visual, mục Code trên màn hình). Mô tả kỹ thuật đúng: tự chạy lại — `timeit.timeit(None)` → `ValueError: stmt is neither a string nor callable` và `stmt` chưa định nghĩa → `NameError`, tức không chạy thật; đúng như script khai ("cần `stmt` là chuỗi hoặc callable"). Chữ "stmt" trùng tên tham số thật của `timeit.timeit` (S6) nên chú thích "đoạn code cần đo" đúng nghĩa. Không còn chỗ nào trình bày nó như code chạy được. |
| m4 | Nhịp 8 subline | `Đo giây: timeit · profiler` | V | — |
| m5 | Nhịp 3 VO | "Tăng n lên 100, số bước của hai hàm bằng nhau." | V | E1: a(100) = b(100) = 10000 (tự chạy `onscreen.py`/`step_count.py`: điểm bằng nhau duy nhất tại n = 100). `vo.json` beat 3 khớp; `tts_text` giữ "số bước". |
| m5 | Nhịp 9 VO | "Với n nhỏ, hàm O(n) chưa chắc ít bước hơn hàm O(n²). Nhưng khi n đủ lớn, hàm có số bước tăng chậm hơn sẽ ít bước hơn." | V | Đã có đơn vị ("ít bước"). Đúng với ví dụ (n = 10: 1000 vs 100; n > 100 đảo chiều) và với S1 (bậc cao hơn tăng nhanh hơn). Câu nói về hàm có tốc độ tăng *thực* chậm hơn, không phải nhãn O → không rơi vào bẫy "nhãn O(n) luôn thắng". `vo.json` beat 9 khớp. |
| m5 | Nhịp 9 subline | `n nhỏ: chưa chắc ít bước hơn · n đủ lớn: hàm tăng chậm hơn ít bước hơn` | V | Khớp VO. |
| m5 | Takeaway | "Big O không đo giây mà đo số bước tăng theo n: với n nhỏ, O(n) chưa chắc ít bước hơn O(n²), nhưng khi n đủ lớn thì hàm có số bước tăng chậm hơn sẽ ít bước hơn." | V | Khớp VO nhịp 9; nhãn "Ví dụ 100·n và n² là giả định" vẫn có ở nhịp 9. |

## Quét lại các chỗ bị ảnh hưởng
- grep VO/on-screen (bảng Kịch bản, Code, Takeaway): không còn "quyết định", "thắng", "rất khác", "trên dữ liệu thật", "Không phải số giây", `timeit.timeit(...)`, "hai hàm bằng nhau" thiếu "số bước". Các chữ này chỉ còn trong cột "Cũ" của bảng Delta và metadata ("Ý chính", "Ghi chú cho fact-checker" — script đã khai là metadata nội bộ, không lên hình/VO).
- **vo.json ↔ script:** cả 9 nhịp, trường `text` **khớp từng chữ** cột VO của script v1.1. `tts_text` chỉ là phiên âm theo `pronunciation.tsv` (O(n) → "ô của en", n² → "en bình phương", Big O → "bích ô", A/B → "a/bê", timeit → "tai-mít", profiler → "prô-phai-lơ"); không thêm/bớt/đổi ý khẳng định nào. Nhịp 8 `tts_text` cũng không còn "dữ liệu thật". (`asr_diffs` là sai khác ASR do cách đọc ký hiệu, không phải sai nội dung; nghe thử là việc của QA.)
- Code `research/code/` không đổi và tự chạy lại: `onscreen.py` → `10 1000 100` / `100 10000 10000` / `1000 100000 1000000` / `all asserts passed`; `step_count.py` exit 0. Khớp nhịp 1–3.
- Bảo mật/PII: không phát sinh.

## Nit (không chặn gate, không cần fact-check lại)
1. Dòng "Số từ (VO): 252 từ" ở đầu script đã cũ: đếm lại từ `vo.json` v1.1 = **263 từ** (33+18+24+42+33+31+18+22+42; nhịp 3, 4, 9 dài hơn sau sửa). Thời lượng thật theo `vo.json`: tổng 74,36s gồm outro 2,8s (lời nội dung ≈ 71,6s), nằm trong ngân sách 75–85s/≤ 82s; ghi chú rủi ro "cắt nhịp 7" không cần kích hoạt. Scriptwriter nên cập nhật con số cho khớp (không ảnh hưởng nội dung).
2. "Big O không đo giây, mà đo số bước tăng theo n" (VO nhịp 9) và tiêu đề "thực sự đo cái gì?" còn động từ "đo" — đây chính là văn bản fact-check lần 1 đề xuất cho nhịp 9 và đã chấp nhận ở m2 (ý đúng: Big O không cho biết giây); chỉ nhắc để caption/publisher-prep dùng "mô tả/không cho biết giây" nếu viết lại.

## Tổng kết Delta v1.1
- Blocker: 0 · Major: 0 · Minor: 0 · Nit: 2.
- M1, m1–m5 đã áp **đúng văn bản đề xuất**, không phát sinh khẳng định mới, VO ↔ `vo.json` khớp.
- Gate: **passed** → `status.yaml: gates.fact_check: passed`, `stage: fact-check`.


---

# Delta bản Lemo (storyboard)

- **Phạm vi:** bảng B "Chữ MỚI" (N1–N11) ở đầu `storyboard.md` (style `dataviz`, Lemo-Opuscar). Bảng A (chữ giữ nguyên từ script v1.1) đã qua fact-check ở trên, không kiểm lại. Không sửa storyboard/script; không ghi vào `video/`.
- **Đối chiếu:** `research/code/output.txt` (E1) và tính lại tại chỗ (a = 100·n, b = n·n; log₁₀, log₂).
- **Kết quả:** **passed** (0 blocker, 0 major, 2 minor, 1 nit). Gate giữ `fact_check: passed`.

## Kiểm từng nhãn

| Mã | Chữ / số | Verdict | Ghi chú |
|---|---|---|---|
| N1 | `n`, `số bước` | V | "số bước" có trong script (cột output); `n` là biến của code. |
| N2 | Tick thang 1 / 2 / 3 | V | Tính lại: a, b ở n ≤ 12 tối đa 1200 và 144 (tick dọc `0 · 500 · 1000` nằm trong trục; điểm n = 10 → a = 1000 đúng trên tick cao nhất). n ≤ 120: a(120) = 12000, b(120) = 14400 → khớp "≤ 14400"; tick `0 · 5000 · 10000` chứa được điểm (100, 10000). n ≤ 1000: max b = 1 000 000 (storyboard để đỉnh 1,1 triệu); tick `0 · 500 · 1000` / `0 · 500000 · 1000000`. Cả ba đều **tuyến tính, tick cách đều (0, ½, 1)**, không cắt trục: miễn là vạch giữa đặt đúng ở nửa khoảng 0→tick lớn nhất. Lưu ý khi film: tick lớn nhất phải ở đúng vị trí giá trị đó (không ở mép trục nếu trục kéo tới 1,1 triệu / 14400 / 12). |
| N3 | `a(n)` xanh, `b(n)` đỏ | V | Khớp A: `O(n)` xanh = hàm A, `O(n²)` đỏ = hàm B (a(n) = 100·n, b(n) = n·n). Màu nhất quán ở S1, S2, S3, S9. |
| N4 | `n = 10`, `n = 100`, `n = 1000` | V | Đúng ba giá trị `for n in (10, 100, 1000)` của code. |
| N5 | n = 10: `1000` (a), `100` (b); n = 100: `10000` (cả hai); n = 1000: `100000` (a), `1000000` (b) | V | Khớp từng dòng `output.txt` (`10 1000 100` / `100 10000 10000` / `1000 100000 1000000`); a ở cột dọc là a(n), b là b(n), không đảo. |
| N6 | Vạch đứt dọc n = 100, nhãn `n = 100` | V | n = 100 là giao điểm duy nhất của 100n và n² (E1: "b bằng a khi n = [100]"). Hiện ở S3 (chấm đáp chồng) và S9c (68,3, sau đổi thang) đều đúng. |
| N7 | Nhãn hàng `O(1)`, `O(log n)`, `O(n)`, `O(n log n)`, `O(n²)` | V | Đúng chuỗi và thứ tự của VO nhịp 7 (và cột bảng S3); thứ tự giá trị ở n = 1000 tăng dần. |
| N8 | "thang log (mỗi vạch ×1000)"; vạch `1`, `1000`, `1000000`; 5 thanh dài 1, 2, 4, 5, 7 | **V (kèm 2 minor)** | Xem mục riêng bên dưới. |
| N9 | Nét gạch "giây" | V | Không thêm chữ; ngữ nghĩa khớp "không cho biết bao nhiêu giây". |
| N10 | Vòng quanh chữ "đo" | V | Không thêm chữ; trùng lúc VO nói "không đo giây" (nit 2 ở Delta v1.1 vẫn áp dụng: ý đúng là "không cho biết giây"). |
| N11 | Đường nối `3n² + 5n + 7` tới `O(n²)` | V | Thay `→`; nội dung như #12 (đã V). |

## N8 — soi kỹ

Tính lại (log₁₀(g) + 1 = chiều dài thanh):

| Thanh | g(n) ở n = 1000 | log₁₀ g | Chiều dài = log₁₀ g + 1 | Storyboard | Script |
|---|---|---|---|---|---|
| O(1) | 1 | 0 | 1 | 1 | `1` ✓ |
| O(log n) | log₂ 1000 = 9,97 | 0,9985 | 1,9985 | 2 | `≈ 10` ✓ |
| O(n) | 1000 | 3 | 4 | 4 | `1000` ✓ |
| O(n log n) | 9965,78 | 3,9985 | 4,9985 | 5 | `≈ 10000` ✓ |
| O(n²) | 1 000 000 | 6 | 7 | 7 | `1000000` ✓ |

- **Toán đúng.** Vạch `1`, `1000`, `1000000` ở độ dài 1, 4, 7: cách đều 3 đơn vị, mỗi bước = ×1000 (log₁₀ 1000 = 3; log₁₀ 10⁶ − log₁₀ 10³ = 3) ✓. Nhãn "mỗi vạch ×1000" **đúng**. Năm thanh khớp g(n) trong script; làm tròn 1,9985 → 2 và 4,9985 → 5 (lệch 0,0015 đơn vị, vô hình; giá trị `≈ 10`, `≈ 10000` đã có dấu ≈). Số trên thanh vẫn là `1 · ≈ 10 · 1000 · ≈ 10000 · 1000000` (giữ nguyên script). "log n" là log₂ (subline nhịp 7), còn trục dùng log₁₀ của **giá trị** — hai chuyện khác nhau, không mâu thuẫn.
- **Không sai toán, không cần bỏ thanh.** Nhãn "thang log" đã chặn cách đọc "O(n²) chỉ dài hơn O(1) 7 lần".
- **Rủi ro hiểu lầm còn lại (minor):**
  - **m6 — gốc trục không phải 0.** Cộng 1 nghĩa là gốc thanh ứng với giá trị 0,1; O(1) có thanh dài 1 chứ không phải 0. Đúng với trục có vạch `1` ở đó (thanh O(1) kết thúc đúng vạch `1`), nhưng người xem có thể suy "O(n²) = 7 × O(1)" nếu chỉ liếc thanh. Giảm rủi ro: thanh phải **kết thúc đúng tại vị trí tick tương ứng** (O(1) tại vạch `1`, O(n) tại vạch giữa `1000`… không phải đo từ mép trái), và vạch phải vẽ rõ cả ba, không chỉ nhãn.
  - **m7 — chữ "×1000" dễ đọc mơ hồ.** "×1000" có thể bị hiểu là "nhân 1000 so với thanh trước" hoặc "tổng ×1000". Câu thay thế: `thang log: mỗi vạch gấp 1000 lần vạch trước` (hoặc ngắn: `thang log (vạch sau gấp 1000 lần)`). Không đổi nghĩa; không thêm khẳng định.
- **Điều kiện kèm theo (nêu để film):** (1) giữ dòng tiêu đề "Bảng n = 1000, giá trị g(n) (đã bỏ hằng số):" ngay trên trục để tránh quay lại lỗi M1 (không gọi là "số bước"); (2) `check_data.py`/`onscreen_alg02.py` nên assert độ dài thanh = log₁₀(g) + 1 làm tròn 0,01 → 1,00 / 2,00 / 4,00 / 5,00 / 7,00 và giá trị hiển thị trùng bảng script; (3) không thêm vạch/nhãn khác ngoài `1`, `1000`, `1000000`, nếu thêm tick `10` hay `10000` thì phải đủ khoảng cách ×10, không trộn với "×1000".

## Nit
- N2: dòng ghi chú "số bước ≤ 14400" ở 14,52 và "≤ 1,1 triệu" ở 17,20 là mô tả thang nội bộ, không lên hình. Chỉ cần đảm bảo tick đã liệt kê (đỉnh 10000 / 1000000) nằm trong trục. Không ảnh hưởng gate.

## Tổng kết Delta bản Lemo
- Blocker: 0 · Major: 0 · Minor: 2 (m6, m7) · Nit: 1.
- Mọi số, tick, nhãn đều khớp E1 và script v1.1; N8 đúng toán. Gate: **passed**, không đổi `status.yaml`.
