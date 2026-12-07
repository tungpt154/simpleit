# Fact-check — 2026-073-alg06-vong-lap-long-nhau-chua-chac-o-n2

- **Script đã kiểm:** script.vi.md (v1, 2026-12-06)
- **Người/agent kiểm:** fact-checker (độc lập với người viết)
- **Ngày:** 2026-12-06
- **Kết quả:** **failed** (0 blocker, **1 major**, 3 minor, 1 nit). Major M1 là câu sai về code đang hiện trên hình (nhịp 6). Sửa xong chỉ cần kiểm lại nhịp 6 (và nhịp 5, 8 nếu áp minor).

Nguồn đã **tự mở lại** 2026-12-06: S1 (algs4 mục 1.4: "the cost of executing each statement and the frequency of execution of each statement"; "very often the order of growth..." khớp trích trong sources.md), S2 (slide Keynote PDF, `pdftotext`: 2-SUM `j = i+1`, `0+1+2+…+(N−1)` = "half of square, half of diagonal"; cột "typical code framework" gồm `while (N > 1) N = N / 2`, "double loop", "triple loop"). S3 (bộ đếm nhị phân) **không dùng** trong script nên không mở. S4 (MIT 6.006) không mở lại: chỉ dùng cho "bỏ hằng số và số hạng nhỏ", là kiến thức Big O chuẩn, đã đối chiếu tại ALG-02; không chặn.

## Khẳng định

V = verified, P = partially, U = unsupported, W = wrong.

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Với n bằng 1000, đoạn A chạy 1.000.000 lần, đoạn B chỉ chạy 1.000 lần." + `A: 1.000.000 · B: 1.000` | nhịp 1, 9 | FACT (code ví dụ) | E1 | V | — | Tự chạy lại `onscreen_alg06.py` (`python3 -I`, 3.9.6): `ALL ASSERTS PASSED`, output giống hệt `output.txt` (diff rỗng). a(1000) = 1.000.000, b(1000) = 1.000. |
| 2 | "Cả hai là code ví dụ mình viết, đã chạy thật." / "code ví dụ giả định, đã chạy bằng Python 3" | nhịp 2 | ASSUMPTION (đã khai) | E1 | V | — | Không gán cho nguồn nào. |
| 3 | "Một phép toán là một lần chạy dòng ops cộng một. Mình đếm số lần, không đo giây." | nhịp 2 | định nghĩa | S1 (cost × frequency), E1 | V | — | Nhất quán với code (`ops += 1` ở thân vòng trong cả A và B). Không có chữ "nhanh hơn 1.000 lần" trong VO/hình (grep: chỉ xuất hiện ở mục "bỏ khỏi" và ghi chú). |
| 4 | Đoạn A: "vòng ngoài n lần, mỗi lần vòng trong n lần. Nhân lại ra n bình phương." | nhịp 3 | FACT | E1, S2 (double loop) | V | — | `assert a(n) == n*n`. |
| 5 | "Gấp đôi n thì số lần gấp 4." (A, n = 100 → 200) | nhịp 3 | FACT | E1 | V | — | `a(200) == 4*a(100)`. |
| 6 | Bảng A: 10 → 100 · 100 → 10.000 · 1000 → 1.000.000 | nhịp 3 | FACT | E1 | V | — | Khớp `output.txt`. |
| 7 | Đoạn B: "j chỉ tăng, không bao giờ quay về 0 … vòng trong chỉ chạy n lần … Gấp đôi n thì số lần gấp 2." | nhịp 4 | FACT | E1 | V | — | `b(n) == n` với mọi n < 400 (tự chạy), `b(200) == 2*b(100)`. Diễn đạt là mô tả code B đã đăng; không nói "while trong for luôn O(n)". Lưu ý hợp lệ: tổng n còn đúng vì j bị chặn bởi `j < n`, kể cả không có `j <= i`. |
| 8 | Bảng B: 10 → 10 · 100 → 100 · 1000 → 1.000 | nhịp 4 | FACT | E1 | V | — | Khớp. |
| 9 | "Đặt j bằng 0 ngay trong vòng ngoài thì j quay về đầu mỗi vòng, và có thể lại là n bình phương." | nhịp 5 | FACT | **E2 mới** (`check_b_reset.py`) | **V** (đã hết `[UNVERIFIED]`) | minor (m1) | Tự viết `b_reset` = B với đúng một thay đổi: dòng `j = 0` chuyển vào trong `for i`. Assert đạt với mọi n < 400: `b_reset(n) == n(n+1)/2` (10 → 55, 100 → 5.050, 1000 → 500.500; tỉ lệ khi gấp đôi n = 3,98; tỉ số với n² → 0,5005). Mỗi vòng ngoài i, vòng trong chạy đúng i+1 lần (nhờ `j <= i`). Bỏ luôn `j <= i` thì `n*n` (100 / 10.000 / 1.000.000). Kết luận: bậc n² đúng. "Có thể lại" là hợp lệ nhưng yếu hơn bằng chứng; xem m1. |
| 10 | Nhịp 5 hình: "j quay về 0 mỗi vòng → có thể lại n²", "Không hiện con số cho bản này" | nhịp 5 | FACT | E2 | V | — | Hình không có số nên không rủi ro. Nếu muốn hiện số, dùng số E2 (xem m1). |
| 11 | "Vòng trong **ngắn dần**, chạy i lần ở vòng thứ i" (code `for j in range(i)`) + visual "dãy cột **thấp dần** tạo nửa hình vuông" | nhịp 6 (VO + gợi ý visual) | FACT (mô tả code) | E1, S2 | **W** | **major (M1)** | `range(i)` cho số lần 0, 1, 2, …, n−1: **tăng dần**, không phải ngắn dần (tự chạy: `[0, 1, 2, 3, 4, 5]`). "Ngắn dần" chỉ đúng với `range(i+1, n)` của S2 (2-SUM: `[5, 4, 3, 2, 1, 0]`). VO và hình mâu thuẫn với dòng code ngay trên màn hình. Người xem soi code sẽ bắt được. Xem M1. |
| 12 | "Tổng là n nhân n trừ 1 chia 2. Bỏ hằng số một nửa, vẫn là n bình phương." / `0+1+…+(n−1) = n(n−1)/2` | nhịp 6 | FACT | S2, E1, S4 | V | — | `tri_inner(n) == n(n−1)/2` mọi n < 300. Cách nói không dùng "ít hơn n² nên không phải n²". |
| 13 | Bảng: 45 · 4.950 · 499.500 | nhịp 6 | FACT | E1 | V | — | Khớp `output.txt`. |
| 14 | "Vòng trong chạy cố định 3 lần thì tổng 3n, vẫn là O(n)." / 30 · 300 · 3.000 | nhịp 7 | FACT | E1 | V | — | `const_inner(n) == 3n`. O(n) đúng, nhắc như bậc chặt (Θ): đã khai ở "đơn giản hoá". |
| 15 | Chip phụ (không đọc): "vòng trong nhân đôi j → n × ⌈log₂ n⌉ = 40 · 700 · 10.000" | nhịp 7 (hình) | FACT (tính từ E1) | E1, E2 | V | — | Tự kiểm lại độc lập: `log_inner(n) == n*ceil(log2 n) == n*(n-1).bit_length()` với mọi 2 ≤ n < 600; 10 → 40, 100 → 700, 1000 → 10.000. Là **tính toán** từ code, không phải câu trích; S2 chỉ cho mẫu log N. Chip không đọc; nhãn "tính từ code" nên có, xem m2. |
| 16 | "Viết số lần vòng trong chạy ở từng vòng ngoài, cộng lại, bỏ hằng số và số hạng nhỏ." | nhịp 8 | FACT | S1, S2 (`~N²/2`), S4 | V | — | Phương pháp chuẩn. |
| 17 | "Kiểm nhanh: … gấp đôi n, gấp 4 là n bình phương, gấp 2 là n. Đó là mẹo, không phải chứng minh." | nhịp 8 | OPINION (heuristic) | E1, E2 | **P** | **minor (m2)** | Đã gọi là mẹo, không có chữ "chứng minh được" ở VO/hình (grep ✓). Nhưng "gấp 2 là n" bị phản ví dụ **ngay trong chip nhịp 7**: n log n khi gấp đôi n ra 700 → 1.600 (×2,286), 1000 → 2000 ra ×2,200, tức "gần gấp 2". Và n(n−1)/2 gấp đôi n ra ×4,002, không đúng ×4. Xem m2. |
| 18 | Hình/nhãn: `gấp đôi n: ×4 → n² · ×2 → n`, nhãn "heuristic" | nhịp 8 | OPINION | E1 | P | minor (m2) | Như #17. Nhãn "heuristic / mẹo kiểm nhanh, không phải chứng minh" **đã có**; yêu cầu (3) của chủ tập: đạt về gọi tên. |
| 19 | "Tóm lại: đừng đếm số vòng lặp. Hãy cộng số lần chạy." | nhịp 9 | FACT / diễn giải | S1 | V | — | Là cách diễn đạt của ta từ S1 (đã khai trong ghi chú). Không nói "hai vòng lồng luôn n²" hay "luôn n". |
| 20 | Không có câu "hai vòng lồng nhau luôn O(n²)" / "while trong for luôn O(n)" / "B nhanh hơn 1.000 lần" | toàn script | — | — | V | — | Grep "luôn": chỉ nằm trong mục "Bỏ khỏi hình/VO" và ghi chú, không trong cột VO/On-screen. Mục tiêu (4) đạt. |
| 21 | Code A/B ASCII, ≤ 27 ký tự/dòng | nhịp 1, 3, 4 | code | E1 | V | — | `onscreen_alg06.py` assert đạt. Tự kiểm lại bản `b_reset`: cũng ≤ 27 ký tự, ASCII (`check_b_reset.py` assert). `LC_ALL=C grep` không dòng non-ASCII. Dòng dài nhất B: `    while j < n and j <= i:` = 27 ký tự (sát giới hạn, đạt). |
| 22 | Không OPINION/EXPERIENCE ngoài heuristic nhịp 8; không PII; không nội dung an ninh mạng | toàn script | — | — | V | — | Không có EXPERIENCE nên không áp dụng ẩn danh. |

## Soi các rủi ro tác giả nêu

- **Nhịp 5 `[UNVERIFIED]`:** đã giải quyết. `b_reset` chạy được, assert đạt (E2). Kết quả: `n(n+1)/2`, bậc n². Có thể gỡ nhãn `[UNVERIFIED]` và thay "[notes]" bằng `[E2]`.
- **Nhịp 7:** 3n và n·⌈log₂ n⌉ tự tính lại, đúng; chip đúng là "tính từ code" chứ không từ S2.
- **Nhịp 8:** gọi đúng là heuristic. Điểm cần siết: xem m2.
- **"Bỏ qua chi phí điều kiện/khởi tạo":** hợp lệ, đã khai ở định nghĩa "phép toán"; thêm chi phí kiểm `while` làm B tăng ≈ vài n nhưng không đổi bậc.
- **Phát hiện ngoài danh sách tác giả nêu:** M1 (nhịp 6 "ngắn dần").

## Đơn giản hoá

- "O(n)" nói như bậc chặt (Θ): chấp nhận, đã khai.
- "Phép toán = một lần chạy thân vòng trong": chấp nhận, nhất quán.
- "Bỏ hằng số và số hạng nhỏ": đúng; không nói "bỏ" là "xấp xỉ bằng".
- Heuristic "gấp đôi n": chấp nhận nếu m2 được áp (hiện nhãn đúng nhưng vế "gấp 2 là n" quá cứng).

## Code

- File: `research/code/onscreen_alg06.py`, `output.txt`, `README.md` (E1) và **mới** `check_b_reset.py`, `check_b_reset_output.txt` (E2) · Python 3.9.6, `python3 -I`, macOS arm64 · 2026-12-06.
- E1: rc = 0, `ALL ASSERTS PASSED`, `diff` với `output.txt` rỗng. Khớp lời nói: nhịp 1, 3, 4, 6, 7.
- E2: rc = 0, `ALL ASSERTS PASSED`. Nội dung: `b_reset` (n(n+1)/2, mọi n < 400), `b_reset_full` không `j <= i` (n²), kiểm lại `n·⌈log₂ n⌉` (mọi 2 ≤ n < 600), tỉ lệ gấp đôi n cho n log n (2,286 và 2,200) và n(n−1)/2 (4,002), và minh hoạ `range(i)` tăng dần so với `range(i+1,n)` giảm dần.
- Mọi số trên màn hình có nguồn trong `output.txt` hoặc `check_b_reset_output.txt`; ID `[S#]` có trong `sources.md` (cần thêm E2 vào sources.md, xem m3).

## Hook & tiêu đề

Hook #1 (hai đoạn code, hai con số 1.000.000 và 1.000, n = 1000) được chứng minh ở nhịp 3–4 bằng số do code đếm; nhãn "số lần chạy, không phải giây" chặn hiểu nhầm "nhanh hơn 1.000 lần". Tiêu đề "chưa chắc là O(n²)" được trả lời bằng B, hằng số 3 và công thức n(n−1)/2. Không clickbait.

## Bảo mật, PII, ẩn danh

- [x] Không có thông tin nhạy cảm / PII
- [x] Ẩn danh: không áp dụng (không có EXPERIENCE)
- [x] Bảo mật: không áp dụng (không có nội dung an ninh mạng)

## Lỗi và đề xuất (nguyên văn thay thế; không tự sửa script)

### Major
- **M1 — Nhịp 6: "Vòng trong ngắn dần" sai với `for j in range(i)`.** `range(i)` chạy 0, 1, 2, …, n−1 lần, tức **dài dần**. Đề xuất VO: "Giờ vòng trong chạy i lần ở vòng thứ i, tức là dài dần. Tổng là n nhân n trừ 1 chia 2. Bỏ hằng số một nửa, vẫn là n bình phương." Hình: sửa gợi ý visual "dãy cột thấp dần" thành "cột cao dần (0, 1, 2, …, n−1) xếp thành nửa hình vuông (tam giác)". Ý chính ("không phải ít hơn n² thì không còn n²") giữ nguyên. Nếu muốn giữ "ngắn dần", đổi code sang `for j in range(i+1, n):` (đúng như S2, kết quả vẫn n(n−1)/2: kiểm lại E1 cho dòng này trước khi dùng, hiện E1 chưa có; dòng này dài 26 ký tự với thụt lề 4 thì thành 26–30, cần kiểm ≤ 27).

### Minor
- **m1 — Nhịp 5: có bằng chứng, nên nói chặt hơn và gỡ `[UNVERIFIED]`.** Đề xuất VO: "Điều quyết định là j không bị đặt lại. Đặt j bằng 0 ngay trong vòng ngoài thì j quay về đầu mỗi vòng, và đoạn này lại là n bình phương." (hoặc giữ "có thể lại là" nếu muốn mềm; đều đúng). Nếu hiện số trên hình: `n = 10 → 55 · n = 100 → 5.050 · n = 1000 → 500.500` kèm `n(n+1)/2`, và thêm dòng `b_reset` vào "Code trên màn hình" (đã chạy, E2). Đổi nhãn nhịp 5 thành `FACT [E2]`; thêm E2 vào `sources.md`. Lưu ý: nếu chỉ chuyển dòng `j = 0` mà giữ `j <= i` thì là n(n+1)/2 (không phải n²); nếu hình bỏ `j <= i` thì là đúng n². Hai biến thể đều bậc n², nhưng đừng hiện số của biến thể này kèm code của biến thể kia.
- **m2 — Nhịp 8: "gấp 2 là n" bị phản ví dụ bởi chip nhịp 7.** n log n gấp đôi n ra ×2,2 đến ×2,3; mẹo cũng không thấy được phần hạng nhỏ. Đề xuất VO: "Kiểm nhanh: đếm bằng code rồi gấp đôi n. Gần gấp 4 là gợi ý n bình phương, gần gấp 2 là gợi ý n. Đó là mẹo, không phải chứng minh." Hình: `gấp đôi n: ≈×4 → gợi ý n² · ≈×2 → gợi ý n` và thêm chú thích nhỏ "n log n cũng cho ≈×2,2". Giữ nhãn "heuristic". Cập nhật mục "Thứ tự cắt" số 3 cho khớp.
- **m3 — Hồ sơ nguồn.** Thêm E2 (`check_b_reset.py`) vào `research/sources.md` và đổi nhãn nhịp 5 từ `[notes]` sang `[E2]`; cập nhật README research/code (do researcher/scriptwriter, tôi không sửa).

### Nit
- **n1 — Nhịp 6 nhãn nguồn.** S2 gốc dùng `j = i+1..N−1` (giảm dần), còn script dùng `range(i)` (tăng dần); cả hai cùng tổng n(n−1)/2. Khi sửa M1, ghi rõ trong ghi chú là "cùng tổng, hình dạng ngược" nếu vẫn trích [S2].

## Ghi chú ngoài phạm vi fact-check (cho production)
- Ước lượng VO 78–88 s chưa đo; cộng outro ≈ 3 s; chạm trần. Áp "Thứ tự cắt" nếu `vo.json` dài hơn ngân sách; việc cắt chỉ xoá, không thêm khẳng định. Khi cắt nhịp 8 phải giữ "Đó là mẹo, không phải chứng minh".
- Cách đọc "ops", "i", "j", "A/B" trong `pronunciation.tsv` cần nghe thử.
- B dài 9 dòng, sát giới hạn 27 ký tự ở dòng `while`; storyboard cần kiểm vừa khung.

## Tổng kết
- Blocker: 0 · **Major: 1 (M1)** · Minor: 3 (m1–m3) · Nit: 1 (n1).
- Gate: **failed** → `status.yaml: gates.fact_check: failed`, `stage: fact-check`. Scriptwriter sửa M1 (bắt buộc) và nên áp m1–m3, sau đó fact-checker kiểm lại các câu đã đổi (nhịp 5, 6, 8).

---

## Delta fact-check v2 (2026-12-06)

- **Script đã kiểm:** `script.vi.md` v2. Chạy lại `research/code/`: `onscreen_alg06.py` (E1) rc = 0, `ALL ASSERTS PASSED`, diff với `output.txt` rỗng; `check_b_reset.py` (E2) rc = 0, `ALL ASSERTS PASSED`, diff với `check_b_reset_output.txt` rỗng.

| Mục | Kết quả |
|---|---|
| M1 nhịp 6 | **Đã sửa, V.** VO "dài dần", tổng n(n−1)/2; `range(i)` = 0, 1, …, n−1 (E1: 45 / 4.950 / 499.500). Visual cột cao dần. Ghi chú S2 (`j = i+1..N−1`, giảm dần, cùng tổng) đúng với slide đã mở ở v1; n1 đã xử lý. |
| m1 nhịp 5 | **Đã sửa, V.** Hình là code `b_reset` (giữ `j <= i`) kèm 55 / 5.050 / 500.500 = n(n+1)/2 (E2), không ghép với biến thể khác. VO "lại là n bình phương" đúng về bậc (n(n+1)/2 là Θ(n²)). Hết `[UNVERIFIED]`. |
| m2 nhịp 8 | **Đã sửa, V.** "Gần gấp 4 / gần gấp 2 gợi ý", chú thích n log n ≈×2,2 (E2: ×2,286 và ×2,200), nhãn heuristic, "Đó là mẹo, không phải chứng minh". Không còn khẳng định cứng. |
| m3 nguồn | **Đã sửa.** E2 có trong `sources.md` và `research/code/README.md`. |
| Nhịp 4 | V. Bỏ câu "gấp đôi n thì ×2" khỏi VO, chip trên hình vẫn đúng (E1: B ×2). "Tính tổng, vòng trong chỉ chạy n lần" khớp `b(n) == n`. |
| Nhịp 1–3, 7, 9 | Không đổi nội dung; số khớp output E1. |
| Độ dài VO | Đếm 264 từ (script ghi 265), khớp; ước lượng thời lượng vẫn chưa đo, chỉ để production lưu ý. |

Lỗi mới: không có. Blocker 0 · Major 0 · Minor 0 · Nit 0.

**Gate: passed** → `status.yaml: gates.fact_check: passed`, `stage: fact-check`.

---

## Delta chữ trên màn hình (2026-12-06)

Đối chiếu `storyboard.md` (bảng chữ, ★) với `video/film.js` (chuỗi thực render) và `video/onscreen.json` (số/lưới do `make_onscreen.py` tính), `research/code/output.txt`, `check_b_reset_output.txt`, `sources.md`.

| Chữ mới | Kết quả |
|---|---|
| `mỗi vạch = 1 lần chạy` (nhịp 2) | V: chỉ là nhãn mô tả cách đếm; không mang số. |
| `n = 10 · mỗi chấm = 1 lần chạy ops += 1` (nhịp 3/4) | V: lưới A = 100 ô, B = 10 ô (onscreen.json) khớp E1 (n = 10: 100 và 10). |
| `biến thể: vòng trong` (nhịp 6) | V: code `for j in range(i)`; T = 45 ô, hàng i có i ô (dài dần), khớp E1 (45/4.950/499.500) và `range(i)` tăng dần (E2). Không còn "ngắn dần". |
| `Mẹo kiểm: gấp đôi n` (nhịp 8) | V: đi kèm `≈×4 → gợi ý n²`, `≈×2 → gợi ý n` (E1: A ×4, B ×2); từ "gợi ý", không khẳng định cứng. |
| `đoạn B, j = 0 đặt trong vòng ngoài` (nhịp 5) | V: khớp code `b_reset` trong onscreen.json (`j = 0` trong `for i`, giữ `j <= i`); bảng 55/5.050/500.500 = n(n+1)/2 (E2), 55 ô. Số và code cùng một biến thể. |
| Trục `i ↓`, `j →` | V: đúng quy ước hàng = i, cột = j của các ô (cells). |
| Hai thumbnail nhịp 9 | V: sinh từ cells A (hình vuông) và B (đường chéo) cho n = 10; chỉ là hình, không thêm số. |
| `n log n cũng ≈×2,2` | V: E2 ×2,286 (100→200) và ×2,200 (1000→2000); "≈×2,2" nhất quán (làm tròn từ 2,200; 2,286 nằm trong dải "≈2,2 đến 2,3" đã nêu ở v1). Kèm nhãn `mẹo kiểm nhanh (heuristic), không phải chứng minh`. |
| Chip nhân đôi `n·⌈log₂ n⌉` | Đã bỏ: `film.js` và `onscreen.json` không còn chuỗi `⌈`, `log₂`, `ceil` hiển thị (chỉ `log` trong `n log n` ở chú thích). |
| Số khác | 100/10.000/1.000.000; 10/100/1.000; 55/5.050/500.500; 45/4.950/499.500; 30/300/3.000 khớp tab trong `onscreen.json` và output. Hook 1.000.000 / 1.000 (n = 1000) đúng. |
| Cấm | Không có "hai vòng lồng luôn O(n²)", "while trong for luôn O(n)", "chứng minh được", benchmark. "giây" chỉ xuất hiện dạng phủ định ("không phải giây", "không đo giây"). Code A/B ghi "code ví dụ giả định, đã chạy bằng Python 3". |
| Nguồn | [S2], [E1], [E2] có trong `sources.md` và khớp nội dung. |

Lưu ý (nit, không chặn): chú thích `≈×2,2` là làm tròn; nếu muốn chặt hơn có thể ghi "≈×2,2 đến ×2,3". Hai chip ×4/×2 chỉ là gợi ý nhờ nhãn heuristic nên ổn.

Lỗi mới: Blocker 0 · Major 0 · Minor 0 · Nit 1. **Gate giữ: passed** (`status.yaml` không đổi).
