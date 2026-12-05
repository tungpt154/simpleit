# Script (vi) — Vì sao 0.1 + 0.2 != 0.3?

- **ID:** 2026-061-alg01-0-1-cong-0-2
- **Phiên bản:** v1.3 (2026-11-28, người dùng yêu cầu: cột VO viết số bằng chữ số để phụ đề hiện `0.3`, `64 bit`…; cách đọc giữ nguyên nhờ `pronunciation.tsv` của tập) · v1.2 (2026-11-28, theo QA: cột On-screen sửa cho khớp hình đã dựng — tiêu đề, ghi chú nhịp 2, cách viết nhịp 4, hai nhãn nhịp 7 (nhãn ✓ theo đề xuất D4 của delta fact-check: "So sánh gần đúng"); lời đọc không đổi) · v1.1 (2026-11-28: áp dụng nguyên văn 2 đề xuất minor của fact-check — SourceTag nhịp 2, chữ + nhãn nhịp 9; lời đọc không đổi)
- **Số từ (VO):** 304 âm tiết (đếm từ cách nhau bởi dấu cách trong cột VO; Python/JavaScript/float/Decimal/isclose mỗi từ tính 1) → **Ước lượng:** ≈ 68s ở 270 âm tiết/phút (Hải Đăng), cộng câu outro tự động ≈ 3s → **≈ 71s**
- **Ý chính:** Máy lưu số thực ở hệ nhị phân. Ở hệ này 0.1 lặp mãi nên chỉ lưu được giá trị gần đúng. Vì vậy `0.1 + 0.2 == 0.3` ra `False`. So số thực thì xem chúng có đủ gần không (`math.isclose`), hoặc dùng `Decimal("0.1")` khi cần số thập phân chính xác.

## Phương án hook
1. **(code)** Gõ `0.1 + 0.2` vào Python, kết quả không phải `0.3` mà là `0.30000000000000004`. Nhịp 1 chứng minh ngay bằng code chạy thật [E1].
2. **(code)** "`0.1 + 0.2 == 0.3` trả về `False`. Python tính sai à? Không." Nhịp 2 và 6 chứng minh: không phải bug [S1, S10], phép cộng không sai mà đầu vào vốn đã lệch [S1]. Rủi ro: chữ "tính sai" có thể bị cắt thành clip và hiểu ngược.
3. **(statement)** "Máy tính không lưu được số 0.1 cho đúng." Nhịp 4–5 chứng minh [S1, S3]. Rủi ro: muốn đúng thì phải thêm "trên hầu hết máy, với float", nên câu hook dài và yếu.

**Chọn:** #1. Lý do: đây là tình huống cụ thể nhất, hiện ra trên màn hình ngay ở giây 0, người xem tự kiểm được và không cần câu rào nào. Hook #2 để dành cho caption hoặc tiêu đề phụ nếu publisher-prep cần.

## Kịch bản

> **Lưu ý (2026-11-28):** cột *VO* là bản hiện hành (v1.3). Cột *On-screen* và *Visual gợi ý* mô tả bản Remotion cũ. Chữ trên hình của bản Lemo hiện hành nằm ở `storyboard.md` → "Chữ trên màn hình của bản Lemo" (đã qua Delta v1.3 trong `fact-check.md`). Thời lượng thật đo từ `vo.json` / export (83,04 s), không phải cột ước lượng.

Thời điểm ước lượng ở 4,5 âm tiết/giây. Storyboard lấy thời điểm thật từ `vo.json`.

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–5s | Gõ 0.1 cộng 0.2 vào Python. Kết quả không phải 0.3, mà là số này. | Tiêu đề: `Vì sao 0.1 + 0.2 != 0.3?`<br>`>>> 0.1 + 0.2`<br>`0.30000000000000004` | `code`: gõ dòng lệnh, dòng kết quả hiện ra, highlight `4` ở cuối | FACT [E1] |
| 2 | 5–10.5s | Hỏi tổng này có bằng 0.3 không, Python trả lời False. Đây không phải bug của Python. JavaScript cũng cho đúng kết quả này. | `>>> 0.1 + 0.2 == 0.3`<br>`False`<br>Subline: "Không phải bug · JavaScript cũng ra 0.30000000000000004, false"<br>SourceTag: Python docs · chạy thử Node | `code`: gõ tiếp dòng so sánh, `False` hiện màu danger; subline fade-in dưới thẻ | FACT [S1, S10, S7, S8, E1] |
| 3 | 10.5–19.5s | Lý do nằm ở cách máy lưu số. Trên hầu hết máy tính hiện nay, float của Python là số dấu phẩy động 64 bit, lưu ở hệ nhị phân, tức chỉ dùng hai chữ số 0 và 1. | Dòng lớn: "float = số 64 bit, hệ nhị phân"<br>Subline: "trên hầu hết máy · IEEE 754 binary64"<br>SourceTag: Python docs | `statement`: highlight "hệ nhị phân" | FACT [S1, S10] |
| 4 | 19.5–30s | Ở hệ thập phân, 1/3 là 0.333…, viết mãi không hết. Ở hệ nhị phân, 1/10 cũng lặp mãi như vậy. Máy phải dừng ở một số bit nhất định, nên chỉ lưu được giá trị gần đúng. | Dòng lớn: "1/10 (hệ 2) = 0.0 0011 0011 0011…"<br>Subline: "giống 1/3 = 0.333… (hệ 10): dừng ở đâu cũng chỉ gần đúng"<br>SourceTag: Python docs | `statement`: highlight khối `0011` lặp lại | FACT [S1, E1] |
| 5 | 30–35s | Python vẫn in ra 0.1 cho gọn. Nhưng thứ máy thật sự lưu là số này, hơi lớn hơn 0.1. | Dòng lớn: "0.1000000000000000055511..."<br>Subline: "giá trị thật đang lưu cho 0.1"<br>SourceTag: Python docs | `statement`: highlight phần `55511...` | FACT [S1, S3, E1] |
| 6 | 35–45.5s | 0.2 cũng được lưu hơi lớn hơn. Còn 0.3 lại được lưu hơi nhỏ hơn. Phép cộng không sai, đầu vào vốn đã lệch. Nên hai bên chênh nhau một chút xíu, và phép so sánh hai dấu bằng trả về False. | Dòng lớn: "0.1 ↑   0.2 ↑   0.3 ↓"<br>Subline: "↑ lưu hơi lớn hơn · ↓ lưu hơi nhỏ hơn → == ra False" | `statement`: highlight "0.3 ↓" | FACT [S1, E1] |
| 7 | 45.5–52.5s | Vậy so sánh số thực thế nào? Thay vì hai dấu bằng, thường ta dùng hàm isclose trong module math. Nó coi hai số là bằng nhau khi chúng đủ gần nhau. | ✗ So sánh bằng ==<br>`>>> x = 0.1 + 0.2`<br>`>>> x == 0.3`<br>`False`<br>✓ So sánh gần đúng<br>`>>> import math`<br>`>>> math.isclose(x, 0.3)`<br>`True`<br>SourceTag: Python docs | `compare`: khối ✗ trên, khối ✓ dưới | FACT [S1, S2, E1] |
| 8 | 52.5–59s | Cần số thập phân chính xác, như 0.1, thì dùng Decimal. Nhớ tạo nó từ chuỗi. Truyền thẳng float vào, Decimal sẽ chép luôn cả phần lệch. | `>>> from decimal import Decimal`<br>`>>> a = Decimal("0.1")`<br>`>>> b = Decimal("0.2")`<br>`>>> a + b`<br>`Decimal('0.3')`<br>Subline: "✓ Decimal(\"0.1\")   ✗ Decimal(0.1)"<br>SourceTag: Python docs | `code`: gõ từng dòng, highlight chuỗi `"0.1"` và `"0.2"` | FACT [S3, E1] |
| 9 | 59–68s | Tóm lại: máy lưu 0.1 ở dạng gần đúng. Nên với số thực, hãy so xem có đủ gần không, thay vì hai dấu bằng. Còn tính tiền thì sao? Mình để dành cho một tập riêng. | Dòng lớn: "Số thực: so có đủ gần không, thay vì =="<br>Subline: "Tính tiền: tập riêng" | `takeaway` | FACT [S1, S2] |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` · `[UNVERIFIED]` (phải xử lý trước fact-check)

Câu outro cố định do `render.py` tự thêm sau nhịp 9, không nằm trong bảng.

## Code trên màn hình
Python 3, ASCII, kiểu REPL, mỗi dòng ≤ 27 ký tự. Bản chạy được: `research/code/onscreen.py` (lấy dòng từ `snippet.py`/`float_demo.py`, tách ngắn cho vừa thẻ 720px).

```text
# nhịp 1
>>> 0.1 + 0.2
0.30000000000000004

# nhịp 2
>>> 0.1 + 0.2 == 0.3
False

# nhịp 7 (compare)
# ✗
>>> x = 0.1 + 0.2
>>> x == 0.3
False
# ✓
>>> import math
>>> math.isclose(x, 0.3)
True

# nhịp 8
>>> from decimal import Decimal
>>> a = Decimal("0.1")
>>> b = Decimal("0.2")
>>> a + b
Decimal('0.3')
```

Các dòng "# nhịp", "# ✗", "# ✓" chỉ là nhãn trong tài liệu này, không hiện trong thẻ code. Dấu ✗/✓ do layout `compare` vẽ ở ngoài khối code.

Chữ không phải code (nhịp 4–6): dãy `0.0001100110011...` lấy từ S1 và E1 [8]. Số `0.1000000000000000055511...` là phần đầu của giá trị đầy đủ `0.1000000000000000055511151231257827021181583404541015625` [S1, S3, E1].

## Takeaway (1 câu)
Máy lưu số thực ở dạng gần đúng, nên khi so số thực hãy xem chúng có đủ gần không, đừng dùng `==`.

## Ghi chú cho fact-checker
- **Chỗ đã đơn giản hoá:**
  - Nhịp 6: "0.1 và 0.2 lưu hơi lớn hơn, 0.3 lưu hơi nhỏ hơn" là cách giải thích của notes §4 [E1]. Thực ra kết quả phép cộng cũng được làm tròn thêm một lần. Video không nói chuyện đó, chỉ nói "phép cộng không sai, đầu vào vốn đã lệch" (notes, sắc thái cuối).
  - Nhịp 3: "sáu mươi tư bit" lấy từ tên binary64 [S1] và mô tả "64-bit binary format" [S8]. Không đi vào sign/exponent/mantissa.
  - Nhịp 7: nói "thường ta dùng", không nói "luôn dùng", vì `isclose` gần 0 cần `abs_tol` [S2]. Không đưa `rel_tol` lên màn hình.
  - Nhịp 8: "cần số thập phân chính xác, như không phẩy một" tránh câu "đúng tuyệt đối", vì Decimal vẫn có độ chính xác theo context và 1/3 vẫn không viết hết [S3].
  - Nhịp 2: chỉ khẳng định cho Python và JavaScript (chạy thật trong E1). Không nói "mọi ngôn ngữ".
- **Chỗ chưa chắc / cần kiểm:**
  - `research/code/onscreen.py` là file mới. Đã chạy (main session, 2026-11-28), output nằm cuối `output.txt`. Output dự kiến: `0.30000000000000004` / `False` / `False` / `True` / `Decimal('0.3')` / `all asserts passed`. Riêng dòng `Decimal('0.3')` là repr mà REPL in ra; `snippet.py` dùng `print` nên ra `0.3`.
  - Nhịp 8: đổi về `from decimal import Decimal` (27 ký tự). Thẻ code dùng chữ 34px nên vừa 27 ký tự sau `>>> ` (main session, 2026-11-28). `onscreen.py` đã chạy lại, kết quả trong `output.txt`.
  - Nhịp 1 đặt tiêu đề `0.1 + 0.2 != 0.3 ?` ngay từ giây 0. Storyboard kiểm xem tiêu đề có lấn thẻ code không.
- **Không dùng:** `round()` (để giữ một ý), Fraction, `rel_tol`, câu "mọi máy", "mọi ngôn ngữ", "mọi hệ đếm". Tiền chỉ nhắc một câu ở nhịp 9.
- **[UNVERIFIED]:** không có.
