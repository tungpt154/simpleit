# Script (vi) — Vì sao không nên dùng số thực để tính tiền?

- **ID:** 2026-077-alg10-khong-dung-so-thuc-de-tinh-tien
- **Phiên bản:** v1 (2026-12-06)
- **Số từ (VO):** 261 từ viết (đếm từ cách nhau bởi dấu cách trong cột VO; số như "0.1", "1.000.000" tính 1 từ; chưa tính outro). **Ước lượng:** ≈ 80–88 s lời đọc nếu theo tỉ lệ ALG-03 (262 từ, chưa đo thật; xem "Độ dài lời đọc" trong `series/tech-shorts/style.md`), cộng outro ≈ 3 s. VO có nhiều số và tên mode viết tắt (HALF_UP, DOWN, ISO 4217, USD/EUR/VND/JPY/KWD) nên **rủi ro vượt 82 s**: cắt theo mục "Thứ tự cắt".
- **Ý chính:** Tiền cần chính xác thì không dùng float (nhị phân, chỉ lưu gần đúng đa số số thập phân), mà dùng số nguyên theo đơn vị nhỏ nhất hoặc `Decimal` tạo từ chuỗi; làm tròn là quyết định nghiệp vụ, và đơn vị nhỏ nhất khác nhau theo tiền tệ.
- **Mọi số tiền là ví dụ giả định** (nói ở nhịp 1, nhãn trên hình suốt video).

## Phương án hook
1. **(code chạy thật)** "Cộng 0.1 ba lần trong Python. Kết quả không phải 0.3, và so với 0.3 ra False." Hiện ngay `0.30000000000000004` và `False` [S1, E1]. Chứng minh ở nhịp 2–3 (nguyên nhân + tổng 1.000.000 dòng lệch). Rủi ro: người xem tưởng "float luôn sai"; đã chặn ở nhịp 3 ("không phải lúc nào cũng lộ ra").
2. **(tình huống)** "1.000.000 dòng hoá đơn 0.10, cộng bằng float, ra 100000.00000133288 chứ không phải 100000." Chứng minh ở nhịp 3 [E1]. Rủi ro: con số này là đo trên một máy/một thứ tự cộng, không phải "mọi máy"; phải ghi nhãn "một lần chạy".
3. **(phản trực giác)** "Dùng Decimal chưa chắc đã đúng." Chứng minh ở nhịp 5 (`Decimal(0.1)`) [S2, E1]. Rủi ro: là kết luận trừu tượng, thiếu tình huống cụ thể ở giây 0.

**Chọn:** #1. Lý do: cụ thể, tự kiểm được, nối liền với các nhịp sau, hiện trọn trên frame đầu. #2 dùng cho caption; #3 để dành.

## Kịch bản

Thời điểm ước lượng ở ~3,3 từ/s; storyboard lấy thời điểm thật từ `vo.json`. Không hiện mã tập. Style Lemo đề xuất: `sketchnote` (quyết sau script).

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–8s | Cộng 0.1 ba lần trong Python. Kết quả không phải 0.3, và so với 0.3 ra False. Số tiền trong video này đều là ví dụ giả định. | Tiêu đề: `Vì sao không nên dùng số thực để tính tiền?`<br>Code `snippet.py` dòng 3–4 hiện trọn khung (xem mục Code), kết quả: `0.30000000000000004` · `False`<br>Nhãn: "Mọi số tiền trong video là ví dụ giả định"<br>SourceTag: chạy thử Python 3.9.6 | `code`: hai dòng lệnh + hai dòng kết quả, ký tự `4` ở cuối được đánh dấu | FACT [S1, E1] · ASSUMPTION (nhãn "giả định") |
| 2 | 8–16s | Nguyên nhân: float, tức số thực dấu phẩy động, lưu số ở hệ nhị phân, nên đa số số thập phân, như 0.1, chỉ được lưu gần đúng. Đây không phải bug của Python. | Dòng lớn: `float = nhị phân → 0.1 chỉ lưu gần đúng`<br>Subline: "đa số số thập phân không lưu chính xác được dạng nhị phân · không phải bug của Python"<br>SourceTag: Python docs · chi tiết ở tập 0.1 + 0.2 | `statement`: chữ "gần đúng" nhấn; chip nhỏ "đã nói ở tập 0.1 + 0.2" | FACT [S1] |
| 3 | 16–25s | Không phải lúc nào sai lệch cũng lộ ra, nhưng float không đảm bảo chính xác. | Hai cột: `float: 1.000.000 × 0.10 = 100000.00000133288` · `số nguyên cent: 10000000 → 100000.00`<br>Dòng phụ: "giỏ 5 mục giả định: float in 25.64, đúng · nhưng không có gì đảm bảo"<br>Nhãn: "kết quả đo trên một máy, một thứ tự cộng" | `compare`: hai cột; số lẻ dài ở cột float, số nguyên ở cột phải | FACT [S1, E1] |
| 4 | 25–38s | Cách thứ nhất: lưu số nguyên theo đơn vị nhỏ nhất. 19.99 thành 1999 cent. Cộng trừ số nguyên thì chính xác. Chia và nhân phần trăm thì vẫn cần quy tắc làm tròn. | `19.99 → 1999 cent`<br>`cents = 10 + 10 + 10` · `cents == 30` → `True`<br>Dòng phụ: "chia vẫn cần quy tắc: 10000 cent / 3 = 3334 + 3333 + 3333" | `code` + `statement`: 1999 ghép từ 19.99; ba phần chia 10000 cent hiện cạnh nhau | FACT [E1] |
| 5 | 38–52s | Cách thứ hai: Decimal, tạo từ chuỗi. Ba lần 0.1 cộng lại bằng đúng 0.3. Nhưng truyền thẳng float 0.1 vào thì Decimal chép nguyên phần lệch của float. | `d = Decimal("0.1")`<br>`d + d + d == Decimal("0.3")` → `True`<br>✓ `Decimal("0.1")` · ✗ `Decimal(0.1)`<br>`Decimal(0.1)` = `0.1000000000000000055511151231257827021181583404541015625` | `code`: gõ từng dòng của `snippet.py`; dòng ✗ hiện màu danger, chuỗi dài chỉ để trên hình | FACT [S2, E1] |
| 6 | 52–62s | Và Decimal không tự làm tròn về 2 chữ số: chia hoặc nhân phần trăm sẽ ra nhiều chữ số, cần quantize về 2 chữ số. | `Decimal(1) / Decimal(3)` → `0.3333333333333333333333333333` (28 chữ số)<br>`.quantize(Decimal("0.01"))`<br>Subline: "mặc định: 28 chữ số có nghĩa" | `code`: dải chữ số 3 dài, rồi `quantize` cắt còn 2 chữ số thập phân | FACT [S2, E1] |
| 7 | 62–73s | Làm tròn là quyết định nghiệp vụ. 7.325 về 2 chữ số: HALF_UP ra 7.33, DOWN ra 7.32. Làm tròn từng dòng hay trên tổng cũng có thể lệch 1 cent. | Bảng `7.325` → `ROUND_HALF_UP 7.33` · `ROUND_DOWN 7.32` · `ROUND_UP 7.33` · `ROUND_HALF_EVEN 7.32 (mặc định)`<br>Ví dụ giả định: `3 × 0.35, phí 8%`: làm tròn từng dòng `0.09` · làm tròn trên tổng `0.08` | `table`: bốn mode, hai giá trị; hàng giả định phí 8% bên dưới | FACT [S2, E1] |
| 8 | 73–83s | Cuối cùng, đừng mặc định nhân 100. Theo danh sách ISO 4217, USD và EUR có 2 chữ số thập phân, VND và JPY có 0, KWD có 3. Hãy tra đơn vị nhỏ nhất theo từng tiền tệ. | Bảng: `USD 2 · EUR 2 · VND 0 · JPY 0 · KWD 3` (chữ số thập phân của đơn vị nhỏ nhất)<br>Subline: "Theo ISO 4217: VND có 0 chữ số thập phân, lưu thẳng số đồng"<br>SourceTag: ISO 4217 List One (SIX), công bố 2026-09-17 | `table`: năm hàng; VND/JPY nổi bật | FACT [S5, E1] |
| 9 | 83–92s | Tóm lại: cần chính xác với tiền, hãy dùng số nguyên đơn vị nhỏ nhất hoặc Decimal từ chuỗi, và coi làm tròn là quyết định nghiệp vụ. | Dòng lớn: `Số nguyên đơn vị nhỏ nhất, hoặc Decimal("chuỗi") · làm tròn = quyết định nghiệp vụ`<br>Nhãn nhỏ: "Kiến thức lập trình, không phải tư vấn tài chính, pháp lý hay kế toán" | `takeaway` | FACT [S1, S2, S5, E1] |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` · `[UNVERIFIED]`. Tập này không có OPINION, EXPERIENCE hay UNVERIFIED. "Hãy tra…", "cần chính xác thì dùng…" là khuyến nghị kỹ thuật dựa trên S1/S2/S5, không phải quy định.

Câu outro cố định do `render.py` tự thêm sau nhịp 9, không nằm trong bảng.

## Thứ tự cắt nếu `vo.json` > 82 s (chỉ xoá/rút ngắn, không thêm khẳng định)
1. Nhịp 3: bỏ câu "Cộng 1.000.000 dòng 0.10, float lệch khỏi 100000." khỏi VO (giữ trên hình, có nhãn "một lần chạy").
2. Nhịp 7: bỏ câu "Đừng để mặc định của thư viện quyết định hộ bạn."
3. Nhịp 6: rút còn "Decimal không tự làm tròn: cần quantize." (giữ 28 chữ số trên hình).
4. Nhịp 8: bỏ vế "KWD có 3" khỏi VO (giữ trên hình).
Không cắt: "đều là ví dụ giả định" (nhịp 1), "không đảm bảo" (nhịp 3), "từ chuỗi" và "truyền thẳng float" (nhịp 5), "quyết định nghiệp vụ" (nhịp 7, 9), "hãy tra theo từng tiền tệ" (nhịp 8).

## Code trên màn hình
Python 3, ASCII, mỗi dòng ≤ 34 ký tự (dòng dài nhất: `print(d + d + d == Decimal("0.3"))`; storyboard giảm cỡ chữ hoặc tách cảnh). Bản chạy được: `research/code/snippet.py` (Python 3.9.6; đầu ra `research/code/snippet_output.txt`; số khác lấy từ `research/code/output.txt`, `money_demo.py` có assert) [E1].

```python
from decimal import Decimal

print(0.1 + 0.1 + 0.1)
print(0.1 + 0.1 + 0.1 == 0.3)

d = Decimal("0.1")
print(d + d + d == Decimal("0.3"))
print(Decimal(0.1))

cents = 10 + 10 + 10
print(cents == 30)
```

Đầu ra: `0.30000000000000004` · `False` · `True` · `0.1000000000000000055511151231257827021181583404541015625` · `True` [E1].

Số liệu khác trên hình (mọi số lấy từ `research/code/output.txt` [E1]):
- float 1.000.000 × 0.10 = `100000.00000133288`; số nguyên cent `10000000` → `100000.00`. Giỏ 5 mục giả định: float `25.64`, Decimal `25.64`, cent `2564`.
- Chia 10000 cent cho 3: `[3334, 3333, 3333]`, tổng 10000 (float `[33.33]*3` tổng `99.99`, chỉ để ghi chú nếu cần).
- `Decimal(1)/Decimal(3)` = `0.3333333333333333333333333333` (28 chữ số); `prec = 28`, `rounding = ROUND_HALF_EVEN` [S2].
- 7.325: `ROUND_HALF_EVEN 7.32` · `ROUND_HALF_UP 7.33` · `ROUND_DOWN 7.32` · `ROUND_UP 7.33`.
- Giả định 3 × 0.35, phí 8%: từng dòng `0.09`, trên tổng `0.08`.
- ISO 4217 List One 2026-09-17 [S5]: USD 2, EUR 2, VND 0, JPY 0, KWD 3.

Bỏ khỏi hình/VO (không có nguồn hoặc ngoài phạm vi): sự cố tài chính thật, tên ngân hàng/sản phẩm, quy định pháp luật/kế toán về làm tròn (kể cả Việt Nam), cụm "banker's rounding", benchmark Decimal, kiểu tiền của ngôn ngữ khác (Java/C#/SQL), "mọi ngôn ngữ đều lệch", "float luôn sai", "Decimal là xong", IEEE 754 chi tiết (ALG-01), tiền mã hoá.

## Takeaway (1 câu)
Tiền cần chính xác thì dùng số nguyên theo đơn vị nhỏ nhất hoặc `Decimal` tạo từ chuỗi, và coi cách làm tròn là quyết định nghiệp vụ, không phải mặc định của thư viện.

## Ghi chú cho TTS
Xem `pronunciation.tsv` (chưa nghe thử, đánh dấu `ear?`). Cần kiểm `tts_text` ở nhịp 1 (0.1, 0.3), nhịp 3 (1.000.000, 100000), nhịp 7 (HALF_UP, DOWN, 7.325), nhịp 8 (ISO 4217, mã tiền tệ).

## Ghi chú cho fact-checker
- **Không nói "float luôn sai"**: nhịp 3 nói "không phải lúc nào cũng lộ ra, không đảm bảo"; hình ghi giỏ 5 mục float = 25.64 đúng [E1], `sum([0.1]*10) == 1.0` đúng [S1] (không dùng trên hình).
- **100000.00000133288** là kết quả đo của code trên Python 3.9.6, macOS arm64, một thứ tự cộng [E1]; hình ghi "một lần chạy". VO chỉ nói "lệch khỏi 100000".
- **"đa số số thập phân… lưu gần đúng"**: S1 "most decimal fractions cannot be represented exactly as binary fractions". "Không phải bug của Python": S1.
- **"Float lưu ở hệ nhị phân"**: "trên hầu hết nền tảng, IEEE 754 binary64" [S1]; VO không nói "mọi máy".
- **Nhịp 4 "cộng trừ số nguyên thì chính xác"**: E1 (assert); với Python int không giới hạn kích thước là quan sát E1, **không** nói trong VO. Chia: E1 `[3334, 3333, 3333]`.
- **Nhịp 5**: `Decimal(0.1)` chép chính xác giá trị float [S2: "losslessly converted to its exact decimal equivalent"], chuỗi dài [E1]. "Bằng đúng 0.3" [S2, E1].
- **Nhịp 6**: mặc định prec 28 và nhân/chia cần `quantize` [S2 FAQ]. Chia 1/3 ra 28 chữ số là E1 (số chữ số có nghĩa, không phải "28 chữ số thập phân" nói chung).
- **Nhịp 7**: tên mode theo S2; HALF_EVEN mặc định [S2]; hình ghi tên đầy đủ `ROUND_*`, VO nói "HALF_UP/DOWN". **Không** dùng "banker's rounding". Không nói quy định cụ thể nào chọn mode nào; "quy tắc nghiệp vụ" là khẳng định tổng quát từ S2 (mode là tham số do người dùng chọn) và E1 (kết quả khác nhau). Ví dụ phí 8% là giả định [E1].
- **Nhịp 8**: S5 là dữ liệu danh sách (`CcyMnrUnts`), không phải văn bản định nghĩa; VO nói "theo danh sách ISO 4217". Không nói "chỉ có 0, 2, 3" (có 4 ở CLF và 13 mục "N.A."). "VND: số nguyên chính là đồng" suy từ S5 (0 chữ số) — đề nghị fact-checker xác nhận cách nói.
- **Phạm vi**: không tư vấn tài chính/pháp lý/kế toán; nhãn trên hình ở nhịp 9.
- **Tham chiếu ALG-01**: chỉ chip "đã nói ở tập 0.1 + 0.2", không lặp giải thích bit.
- **[UNVERIFIED]:** không có.
