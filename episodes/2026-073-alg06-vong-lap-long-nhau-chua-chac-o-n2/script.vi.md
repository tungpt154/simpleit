# Script (vi) — Vì sao vòng lặp lồng nhau chưa chắc là O(n²)?

- **ID:** 2026-073-alg06-vong-lap-long-nhau-chua-chac-o-n2
- **Phiên bản:** v2 (2026-12-06), sửa theo fact-check v1 (failed)
- **Thay đổi so với v1:**
  - **M1 (nhịp 6):** bỏ "ngắn dần"; `range(i)` chạy 0, 1, …, n−1 lần nên **dài dần**. VO và visual sửa (cột cao dần xếp nửa hình vuông). Ghi chú [S2]: slide 2-SUM dùng `j = i+1..N−1` (giảm dần), cùng tổng n(n−1)/2, hình dạng ngược.
  - **m1 (nhịp 5):** dùng bằng chứng [E2] (`check_b_reset.py`): `b_reset(n) = n(n+1)/2` → 55 / 5.050 / 500.500; VO nói chặt "đoạn này lại là n bình phương"; gỡ `[UNVERIFIED]`. Hình hiện đúng code `b_reset` kèm số của nó, không ghép với biến thể khác.
  - **m2 (nhịp 8):** "gần gấp 4 gợi ý n², gần gấp 2 gợi ý n"; hình `≈×4` / `≈×2` kèm "n log n cũng ≈×2,2"; vẫn là heuristic.
  - **m3:** thêm E2 vào `research/sources.md` và `research/code/README.md`.
  - Để giữ VO ≤ ~267 từ: bỏ câu "Gấp đôi n thì số lần gấp 2" khỏi VO nhịp 4 (giữ chip trên hình).
- **Số từ (VO):** 265 từ viết (đếm từ cách nhau bởi dấu cách trong cột VO; "O(n)" và "3n" tính 1 từ; số tính 1 từ; chưa tính outro). Số trong VO giữ tối thiểu (n = 1000, 1.000.000, 1.000, 4, 2, 0, 1, 3); kết quả của n = 10, 100 và các biến thể để trên hình. **Ước lượng:** ≈ 78–88 s lời đọc (3,3 từ/s; chưa đo, xem "Độ dài lời đọc" trong `series/tech-shorts/style.md`), cộng outro ≈ 3 s. Rủi ro vượt 82 s: cắt theo "Thứ tự cắt".
- **Ý chính:** Độ phức tạp của vòng lồng nhau phụ thuộc vào **tổng số lần phép toán chạy**, không phụ thuộc số chữ `for` lồng nhau. Hỏi: vòng trong chạy bao nhiêu lần ở mỗi vòng ngoài, rồi cộng lại [S1, E1].
- **Định nghĩa "phép toán" (dùng nhất quán):** một lần chạy thân vòng trong (dòng `ops += 1`). Đếm số lần, không đo giây [S1, E1].

## Phương án hook
1. **(hai đoạn code, hai con số)** "Hai đoạn code, mỗi đoạn hai vòng lặp lồng nhau. Với n bằng 1000, đoạn A chạy 1.000.000 lần, đoạn B chỉ chạy 1.000 lần. Vì sao khác nhau đến vậy?" Chứng minh ở nhịp 3–5 (A = n·n, B = n vì j không về 0) [E1]. Rủi ro: dễ bị đọc là "B nhanh hơn 1.000 lần"; chặn bằng nhịp 2 ("đếm số lần, không đo giây") và nhãn trên hình "số lần chạy, không phải giây".
2. **(câu hỏi)** "Hai vòng for lồng nhau. Có chắc là n bình phương không?" Chứng minh ở nhịp 4–5. Rủi ro: câu hỏi suông, không có tình huống cụ thể.
3. **(phản trực giác)** "Hai vòng lặp lồng nhau, mà chỉ chạy n lần." Chứng minh ở nhịp 4 [E1]. Rủi ro: là kết luận trừu tượng ngay giây 0; dễ bị hiểu là "lồng nhau luôn n".

**Chọn:** #1. Lý do: cụ thể nhất, cả hai số do code đếm [E1], hiện đủ hai đoạn code và hai số trọn khung từ frame đầu (quy tắc style.md); #3 để dành cho caption (có kèm "vì j không về 0").

## Kịch bản

Thời điểm ước lượng ở 3,3 từ/s; storyboard lấy thời điểm thật từ `vo.json`. Style Lemo chọn sau script (ứng viên `pen-plotter`; hình chủ đạo: hai đoạn code cạnh nhau, bộ đếm `ops` chạy). Không hiện mã tập.

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–9s | Hai đoạn code, mỗi đoạn hai vòng lặp lồng nhau. Với n bằng 1000, đoạn A chạy 1.000.000 lần, đoạn B chỉ chạy 1.000 lần. Vì sao khác nhau đến vậy? | Tiêu đề: `Vì sao vòng lặp lồng nhau chưa chắc là O(n²)?`<br>Hai đoạn code `a` và `b` trọn khung (xem mục Code), mỗi đoạn kèm kết quả: `A: 1.000.000` · `B: 1.000`<br>Nhãn: "n = 1000 · số lần chạy (ops), không phải giây · code ví dụ, đã chạy" | Hai thẻ code cạnh nhau (hoặc trên dưới nếu không vừa 720 px), hai con số lớn dưới mỗi thẻ; không cận cảnh cắt thông tin | FACT [E1] |
| 2 | 9–18s | Cả hai là code ví dụ mình viết, đã chạy thật. Một phép toán là một lần chạy dòng ops cộng một. Mình đếm số lần, không đo giây. | Dòng lớn: `1 phép toán = 1 lần chạy ops += 1`<br>Chú thích: "code ví dụ giả định, đã chạy bằng Python 3" · "đếm số lần, không đo giây" | `statement`: dòng `ops += 1` trong cả hai thẻ sáng lên | ASSUMPTION (ví dụ giả định) · FACT [S1, E1] |
| 3 | 18–26s | Đoạn A: vòng ngoài n lần, mỗi lần vòng trong lại n lần. Nhân lại ra n bình phương. Gấp đôi n thì số lần gấp 4. | Code `a`, highlight `for i` rồi `for j`<br>Bảng: `n = 10 → 100` · `n = 100 → 10.000` · `n = 1000 → 1.000.000`<br>Công thức: `n × n = n²`<br>Chip: "gấp đôi n → số lần ×4" (E1: n = 100 → 200) | `table` nhỏ, ba hàng; highlight hai vòng trong code lần lượt | FACT [S2, E1] |
| 4 | 26–42s | Đoạn B cũng có vòng ngoài chạy n lần. Nhưng j chỉ tăng, không bao giờ quay về 0, nên vòng trong tiếp tục từ chỗ đang dừng. Tính tổng, vòng trong chỉ chạy n lần. | Code `b`, highlight `j = 0` (nằm ngoài vòng for) và `j += 1`<br>Dải ô `j` chạy từ 0 đến n, mỗi ô đi qua đúng một lần<br>Bảng: `n = 10 → 10` · `n = 100 → 100` · `n = 1000 → 1.000`<br>Chip: "gấp đôi n → số lần ×2" · "vòng trong chạy tổng cộng n lần" | `strip`: con trỏ j tiến một chiều, bộ đếm ops tăng theo; vòng ngoài là vạch i chạy song song | FACT [E1, S1] |
| 5 | 42–50s | Điều quyết định là j không bị đặt lại. Đặt j bằng 0 ngay trong vòng ngoài thì j quay về đầu mỗi vòng, và đoạn này lại là n bình phương. | Code `b_reset` (xem mục Code): `j = 0` nằm trong vòng `for i`<br>Chú thích: "j quay về 0 mỗi vòng → n(n+1)/2, bậc n²"<br>Bảng của riêng bản này: `n = 10 → 55` · `n = 100 → 5.050` · `n = 1000 → 500.500` | `code`: dòng `j = 0` trượt vào trong vòng `for`; mũi tên j quay về 0 | FACT [E2] |
| 6 | 50–60s | Giờ vòng trong chạy i lần ở vòng thứ i, tức là dài dần. Tổng là n nhân n trừ 1 chia 2. Bỏ hằng số một nửa, vẫn là n bình phương. | Code biến thể: `for j in range(i):`<br>Số lần vòng trong: `0, 1, 2, …, n−1` (dài dần)<br>Dòng lớn: `0 + 1 + … + (n−1) = n(n−1)/2`<br>Bảng: `n = 10 → 45` · `n = 100 → 4.950` · `n = 1000 → 499.500`<br>Chip: "bỏ hằng số 1/2 → vẫn O(n²)" | `table` + cột cao dần (0, 1, 2, …, n−1) xếp thành nửa hình vuông (tam giác) | FACT [S2 (cùng tổng; S2 dùng j = i+1..N−1, giảm dần), S4, E1] |
| 7 | 60–65s | Vòng trong chạy cố định 3 lần thì tổng 3n, vẫn là O(n). | `for j in range(3):` → `3n`<br>Bảng: `n = 10 → 30` · `n = 100 → 300` · `n = 1000 → 3.000`<br>Chip phụ (không đọc): "vòng trong nhân đôi j → n × ⌈log₂ n⌉ = 40 · 700 · 10.000" | `statement`: ba vòng trong nhỏ lặp trong mỗi vòng ngoài | FACT [E1, S4] |
| 8 | 65–79s | Cách làm: viết số lần vòng trong chạy ở từng vòng ngoài, cộng lại, bỏ hằng số và số hạng nhỏ. Kiểm nhanh: đếm bằng code rồi gấp đôi n. Gần gấp 4 gợi ý n bình phương, gần gấp 2 gợi ý n. Đó là mẹo, không phải chứng minh. | Ba bước: `1. viết số lần vòng trong chạy cho từng i` · `2. cộng lại` · `3. bỏ hằng số và số hạng nhỏ`<br>Mẹo kiểm: `gấp đôi n: ≈×4 → gợi ý n² · ≈×2 → gợi ý n`<br>Chú thích nhỏ: "n log n cũng cho ≈×2,2"<br>Chú thích: "mẹo kiểm nhanh (heuristic), không phải chứng minh" | `statement`: ba thẻ bước lần lượt; thẻ mẹo hiện sau, có nhãn "heuristic" | FACT [S1, S2, S4, E1, E2] · OPINION (mẹo kiểm: heuristic của ta) |
| 9 | 79–84s | Tóm lại: đừng đếm số vòng lặp. Hãy cộng số lần chạy. | Dòng lớn: `Đừng đếm số vòng lặp. Hãy cộng số lần chạy.`<br>Subline: "A: 1.000.000 · B: 1.000 (n = 1000, số lần chạy)" | `takeaway`: hai thẻ code thu nhỏ, hai số hook quay lại | FACT [S1, E1] |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` · `[UNVERIFIED]`. Tập này không có EXPERIENCE. Nhịp 8 mẹo "gấp đôi n" là heuristic của ta (E1), ghi rõ không phải chứng minh. Nhịp 5 xem ghi chú fact-checker.

Câu outro cố định do `render.py` tự thêm sau nhịp 9, không nằm trong bảng.

## Thứ tự cắt nếu `vo.json` dài quá (chỉ xoá/rút ngắn, không thêm khẳng định)
1. Bỏ nhịp 7 (giữ chip trên hình ở nhịp 8 hoặc bỏ luôn).
2. Rút nhịp 2 còn: "Cả hai là code ví dụ do mình viết. Mình đếm số lần chạy, không đo giây." (giữ định nghĩa trên hình).
3. Rút nhịp 8: bỏ vế "Gần gấp 4 gợi ý … gợi ý n" khỏi VO, giữ trên hình; **giữ** câu "Đó là mẹo, không phải chứng minh" nếu còn nhắc "gấp đôi n".
4. (Đã áp ở v2) Nhịp 4 không còn câu "Gấp đôi n thì số lần gấp 2" (giữ chip).
Không cắt: "ví dụ mình viết, đã chạy", "đếm số lần, không đo giây", "gần gấp … gợi ý" ở nhịp 8, "vẫn là n bình phương" ở nhịp 6, câu chốt nhịp 9.

## Code trên màn hình
Python 3, ASCII, mỗi dòng ≤ 27 ký tự. Bản chạy được: `research/code/onscreen_alg06.py` (Python 3.9.6, exec đúng chuỗi này, có assert, đầu ra `research/code/output.txt`).

Đoạn A (nhịp 1, 3):
```python
def a(n):
  ops = 0
  for i in range(n):
    for j in range(n):
      ops += 1
  return ops
```

Đoạn B (nhịp 1, 4):
```python
def b(n):
  ops = 0
  j = 0
  for i in range(n):
    while j < n and j <= i:
      j += 1
      ops += 1
  return ops
```

Mảnh biến thể (chỉ vòng trong, nhịp 6–7): `for j in range(i):` và `for j in range(3):` (E1: `tri_inner`, `const_inner`).

Đoạn `b_reset` (nhịp 5; [E2] `research/code/check_b_reset.py`, B chỉ chuyển dòng `j = 0` vào trong `for i`, vẫn giữ `j <= i`):
```python
def b_reset(n):
  ops = 0
  for i in range(n):
    j = 0
    while j < n and j <= i:
      j += 1
      ops += 1
  return ops
```
Số của riêng nó: n = 10 / 100 / 1000 → 55 / 5.050 / 500.500 (= n(n+1)/2). Không ghép số này với code biến thể khác (bản bỏ `j <= i` cho n², không lên hình).

Số liệu hiện trên hình (mọi số lấy từ `research/code/output.txt` [E1]):
- n = 10 / 100 / 1000: A = 100 / 10.000 / 1.000.000; B = 10 / 100 / 1.000.
- Gấp đôi n (100 → 200): A ×4, B ×2.
- `b_reset`: 55 / 5.050 / 500.500 [E2].
- `range(i)`: 45 / 4.950 / 499.500 (= n(n−1)/2, kiểm với mọi n < 300).
- Vòng trong 3 lần: 30 / 300 / 3.000.
- (Chỉ trên hình, nhịp 7) nhân đôi: 40 / 700 / 10.000 = n·⌈log₂ n⌉.

Bỏ khỏi hình/VO (không nguồn hoặc ngoài phạm vi): mọi số giây, "B nhanh hơn 1.000 lần", câu "hai vòng lồng luôn O(n²)" như quy tắc sách, "while trong for luôn O(n)", bộ đếm nhị phân/amortized (dành cho tập khác; nếu cần, [S3, E1] có sẵn), CLRS/Knuth, thống kê hiểu lầm.

## Takeaway (1 câu)
Đừng đếm số vòng lặp lồng nhau; hãy cộng tổng số lần vòng trong chạy qua mọi vòng ngoài (n = 1000: đoạn A 1.000.000 lần, đoạn B 1.000 lần).

## Ghi chú cho TTS (`pronunciation.tsv` của tập; chưa nghe thử, đánh dấu `ear?`)
- **n** → "en"; **O(n)** → "ô của en"; **3n** → "ba en"; **i**, **j**, **A**, **B** là tên biến/đoạn: "ai", "gi", "a", "bê" (cần nghe thử).
- **ops** → "óp" (cần nghe thử); **range** → giữ chữ (TTS đọc tiếng Anh).
- Số: **1000** → "một nghìn"; **1.000.000** → "một triệu"; **1.000** → "một nghìn"; **0** → "không"; **1** → "một"; **2** → "hai"; **3** → "ba"; **4** → "bốn".
- Kiểm `tts_text` trong `vo.json` ở các câu có số, "n trừ 1 chia 2", "ops cộng một".

## Ghi chú cho fact-checker (rủi ro fact-check)
- **Hai đoạn A/B là code ví dụ giả định** (ta viết, đã chạy [E1]); nhịp 1–2 đã nói "ví dụ mình viết, đã chạy thật". Không gán cho nguồn nào.
- **Con số là số lần chạy, không phải giây** [E1]. Không câu nào nói "nhanh hơn 1.000 lần". Kiểm hình và phụ đề.
- **Nhịp 5 (`j = 0` trong vòng ngoài → "lại là n bình phương")**: bằng chứng [E2] `check_b_reset.py`: `b_reset(n) = n(n+1)/2` với mọi n < 400 (55 / 5.050 / 500.500). Hình hiện đúng code `b_reset` (giữ `j <= i`) và số của nó; không ghép với bản bỏ `j <= i`. Không còn `[UNVERIFIED]`.
- **Nhịp 4 "tính tổng, vòng trong chỉ chạy n lần"**: B có `j <= i` nên mỗi vòng ngoài tiến j thêm đúng 1 bước; tổng bằng n [E1 assert `b(n) == n`]. Diễn đạt "j không về 0, tiếp tục từ chỗ dừng" là mô tả code, đúng với B đã đăng. Không nói "while trong for luôn O(n)".
- **Nhịp 6 "dài dần, vẫn n²"**: `range(i)` chạy 0, 1, …, n−1 lần (tăng dần); tổng n(n−1)/2 [E1], cùng tổng với slide 2-SUM của [S2] (S2 dùng `j = i+1..N−1`, giảm dần, hình dạng ngược); bỏ hằng 1/2 và số hạng nhỏ [S4]. Không nói "ít hơn n² nên không phải n²". Chữ "bỏ hằng số một nửa" đúng với Big O (liên hệ ALG-02, chỉ nhắc).
- **Nhịp 7 "3n vẫn O(n)"** và chip nhân đôi **n·⌈log₂ n⌉**: tính toán từ E1 (30/300/3000; 40/700/10000), S2 chỉ cho mẫu `while (N>1) N=N/2` → log N. Chip nhân đôi chỉ trên hình, không đọc.
- **Nhịp 8 mẹo "gấp đôi n"**: heuristic (E1: a(200)/a(100) = 4, b = 2; E2: n log n ×2,286 và ×2,200, n(n−1)/2 ×4,002), VO nói "gần gấp … gợi ý", hình ghi "≈×4 / ≈×2" kèm "n log n cũng ≈×2,2" và "không phải chứng minh". Cần kiểm không có chữ "chứng minh được" ở hình/phụ đề.
- **"Cộng số lần chạy"** là cách diễn đạt của ta từ S1 (cost × frequency of execution), không trích nguyên văn.
- **Không dùng** câu "hai vòng lồng nhau luôn O(n²)" (không có nguồn nói như vậy; S2 chỉ ghi là mã "typical"); không nói "while trong for luôn O(n)".
- **Chỗ đã đơn giản hoá:** "O(n)" nói như bậc tăng chặt (Θ), không bàn cận trên lỏng; bỏ amortized; "phép toán" = một lần chạy thân vòng trong, bỏ qua chi phí điều kiện/khởi tạo [S4].
- **Chưa đo:** thời lượng VO; cách đọc "ops", "i", "j", "A/B" cần nghe.
- **[UNVERIFIED]:** không có.
