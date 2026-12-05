# Fact-check — 2026-061-alg01-0-1-cong-0-2

> **Phạm vi hiện hành:** các mục đầu kiểm script v1. Các thay đổi sau đó nằm ở những mục theo dõi và mục Delta v1.2, v1.3 (bản Lemo) bên dưới. Cách đóng khung mở đầu mới (2026-11-28) không đổi chữ, số hay code nào nên không cần fact-check lại.

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker
- **Ngày:** 2026-11-28
- **Kết quả:** passed (0 blocker, 0 major, 2 minor — nên sửa trước storyboard nhưng không chặn gate)

Nguồn đã tự mở lại ngày 2026-11-28: S1 (tutorial floatingpoint), S2 (math.isclose), S3 (decimal), S8 (MDN Number), S10 (FAQ design). Các trích dẫn trong `research/sources.md` khớp nguyên văn. S7 (ECMAScript) và S9 (IEEE) không mở lại: script không dùng câu nào chỉ dựa vào S7/S9; khẳng định JS đã được kiểm bằng S8 và bằng chạy Node.

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | Tiêu đề `0.1 + 0.2 != 0.3 ?` | on-screen nhịp 1 | FACT | E1 | verified | — | — |
| 2 | "Gõ không phẩy một cộng không phẩy hai vào Python. Kết quả không phải không phẩy ba, mà là số này." / `>>> 0.1 + 0.2` → `0.30000000000000004` | VO + code nhịp 1 | FACT | E1 (tự chạy lại) | verified | — | VO khớp số trên màn hình. |
| 3 | "Hỏi tổng này có bằng không phẩy ba không, Python trả lời False." / `>>> 0.1 + 0.2 == 0.3` → `False` | VO + code nhịp 2 | FACT | E1 | verified | — | — |
| 4 | "Đây không phải bug của Python." / "Không phải bug" | VO + subline nhịp 2 | FACT | S1 ("this is not a bug in Python"), S10 ("think it is a bug in Python. It's not.") | verified | — | — |
| 5 | "JavaScript cũng cho đúng kết quả này." / "JavaScript: 0.30000000000000004, false" | VO + subline nhịp 2 | FACT | E1 (tự chạy `node -e`, v25.6.0 → `0.30000000000000004 false`), S8 (Number là binary64) | verified | — | Không khái quát "mọi ngôn ngữ" — đúng theo sắc thái notes. |
| 6 | SourceTag nhịp 2 "Python docs, MDN" | on-screen nhịp 2 | FACT (gán nguồn) | S8 | partially | minor | MDN chỉ chứng minh JS Number là binary64; trang **không** có ví dụ 0.1 + 0.2 (đã tự mở). Con số JS lấy từ chạy thật. Đề xuất: giữ "MDN" nhưng thêm "chạy thử", vd. SourceTag "Python docs · MDN · chạy thử Node", hoặc ghi rõ trong storyboard rằng dòng JS dựa trên E1. |
| 7 | "Trên hầu hết máy tính hiện nay, float của Python là số dấu phẩy động sáu mươi tư bit, lưu ở hệ nhị phân" / "float = số 64 bit, hệ nhị phân" + subline "trên hầu hết máy · IEEE 754 binary64" | VO + on-screen nhịp 3 | FACT | S1 ("almost all platforms map Python floats to IEEE 754 binary64 'double precision' values"), S10 ("C double … binary floating-point"), S8 ("64-bit binary format"), E1 (`radix=2`, `mant_dig=53`) | verified | — | "hầu hết máy" tương ứng "almost all platforms"; dòng lớn không rào nhưng subline ngay dưới có rào — chấp nhận được. "sáu mươi tư bit" = 64 khớp màn hình. |
| 8 | "tức chỉ dùng hai chữ số không và một" | VO nhịp 3 | FACT | định nghĩa hệ nhị phân | verified | — | — |
| 9 | "Ở hệ thập phân, một phần ba là không phẩy ba ba ba, viết mãi không hết." / "1/3 = 0.333... (hệ 10)" | VO + subline nhịp 4 | FACT | S1 (ví dụ 1/3), E1 [9] | verified | — | "không phẩy ba ba ba" khớp `0.333...`. |
| 10 | "Ở hệ nhị phân, một phần mười cũng lặp mãi như vậy." / "1/10 = 0.0001100110011... (hệ 2)" | VO + on-screen nhịp 4 | FACT | S1 (`0.0001100110011001100110011…`), E1 (tự tính lại bằng chia dài: `0.0001100110011001…`; 13 chữ số đầu khớp; chu kỳ chứng minh bằng phần dư 1/5 lặp lại) | verified | — | Khối `0011` để highlight đúng là khối lặp (0.0 \| 0011 \| 0011 \| 0011…). |
| 11 | "Máy phải dừng ở một số bit nhất định, nên chỉ lưu được giá trị gần đúng." / "dừng ở đâu cũng chỉ gần đúng" | VO + subline nhịp 4 | FACT | S1 ("Stop at any finite number of bits, and you get an approximation") | verified | — | — |
| 12 | "Python vẫn in ra không phẩy một cho gọn." | VO nhịp 5 | FACT | S1 (từ 3.1 chọn chuỗi ngắn nhất, "simply display 0.1") | verified | — | — |
| 13 | "thứ máy thật sự lưu là số này, hơi lớn hơn không phẩy một" / "0.1000000000000000055511..." / "giá trị thật đang lưu cho 0.1" | VO + on-screen nhịp 5 | FACT | S1, S3 (giá trị đầy đủ `0.1000000000000000055511151231257827021181583404541015625`), S1 ("a little bit larger than 1/10"), E1 (`Fraction(0.1) > Fraction(1,10)` → True) | verified | — | Phần cắt ngắn đúng là tiền tố của giá trị đầy đủ; có "..." nên không giả vờ là toàn bộ. |
| 14 | "Không phẩy hai cũng được lưu hơi lớn hơn. Còn không phẩy ba lại được lưu hơi nhỏ hơn." / "0.1 ↑ 0.2 ↑ 0.3 ↓" | VO + on-screen nhịp 6 | FACT | E1 (tự chạy: `Decimal(0.2)` = `0.200000000000000011102…`, `Decimal(0.3)` = `0.299999999999999988897…`) | verified | — | — |
| 15 | "Phép cộng không sai, đầu vào vốn đã lệch. Nên hai bên chênh nhau một chút xíu, và phép so sánh hai dấu bằng trả về False." | VO nhịp 6 | FACT (đơn giản hoá) | notes §sắc thái, E1 | verified (đơn giản hoá chấp nhận được) | — | Xem mục "Đơn giản hoá" dưới. Không cần sửa. Nếu muốn chặt hơn (tuỳ chọn): "Phép cộng làm tròn đúng chuẩn, nhưng đầu vào vốn đã lệch." |
| 16 | "Thay vì hai dấu bằng, thường ta dùng hàm isclose trong module math. Nó coi hai số là bằng nhau khi chúng đủ gần nhau." | VO nhịp 7 | FACT | S1 ("math.isclose() … can be useful for comparing inexact values"), S2 (trả `True` nếu a, b "close to each other" theo rel_tol/abs_tol) | verified | — | "thường" tránh được bẫy gần 0 (abs_tol mặc định 0.0, S2). "coi là bằng nhau" là cách nói đời thường của "close" — chấp nhận. |
| 17 | Code nhịp 7: `x = 0.1 + 0.2` / `x == 0.3` → `False` / `import math` / `math.isclose(x, 0.3)` → `True` | code nhịp 7 | FACT | E1 (tự chạy `onscreen.py`) | verified | — | Đúng hành vi REPL: phép gán và import không in gì. |
| 18 | "Cần số thập phân chính xác, như không phẩy một, thì dùng Decimal. Nhớ tạo nó từ chuỗi. Truyền thẳng float vào, Decimal sẽ chép luôn cả phần lệch." / subline "✓ Decimal("0.1") ✗ Decimal(0.1)" | VO + subline nhịp 8 | FACT | S3 ("Decimal numbers can be represented exactly"; "If value is a float, the binary floating-point value is losslessly converted to its exact decimal equivalent"; "Decimal.from_float(0.1) is not the same as Decimal('0.1')") | verified | — | Tránh được "đúng tuyệt đối". |
| 19 | Code nhịp 8: `from decimal import Decimal` / `a = Decimal("0.1")` / `b = Decimal("0.2")` / `a + b` → `Decimal('0.3')` | code nhịp 8 | FACT | E1 (tự chạy `onscreen.py`: `Decimal('0.3')`, assert pass) | verified | — | Repr đúng là thứ REPL in. Ghi chú production: `from decimal import Decimal` dài đúng 27 ký tự sau `>>> `, chạm giới hạn ≈27 của thẻ 34px (style.md) — storyboard/QA xem frame thật. |
| 20 | "Tóm lại: máy lưu không phẩy một ở dạng gần đúng." | VO nhịp 9 | FACT | S1, S3 | verified | — | — |
| 21 | "Nên với số thực, hãy so xem có đủ gần không, thay vì hai dấu bằng." / "Số thực: so có đủ gần không, đừng so ==" — nhãn script: `OPINION` | VO + on-screen nhịp 9 | OPINION theo script / thực chất là khuyến nghị có nguồn | S1, S2 | partially | minor | (a) Nhãn không nhất quán: script gắn `OPINION` nhưng VO không có cụm đánh dấu ý kiến (luật bất biến #3). Đây là khuyến nghị của chính docs Python (S1), nên đề xuất đổi nhãn thành `FACT [S1, S2]` (khuyến nghị theo docs) — không cần sửa VO. Nếu giữ `OPINION` thì VO phải có "Theo mình, …". (b) Màn hình "đừng so ==" mạnh hơn VO ("thay vì hai dấu bằng") và tuyệt đối hoá (so `==` vẫn hợp lệ trong vài trường hợp, vd. giá trị biểu diễn chính xác). Đề xuất: "Số thực: so có đủ gần không, thay vì ==" cho khớp VO. |
| 22 | "Còn tính tiền thì sao? Mình để dành cho một tập riêng." / "Tính tiền: tập riêng" | VO + on-screen nhịp 9 | ASSUMPTION (hứa nội dung) | brief (ALG-10), backlog | verified | — | Đúng phạm vi brief: một câu, không khẳng định gì về tiền. Publisher-prep chỉ được hứa "tập riêng", không hứa ngày. |
| 23 | Takeaway: "Máy lưu số thực ở dạng gần đúng, nên khi so số thực hãy xem chúng có đủ gần không, đừng dùng `==`." | script (takeaway) | như #21 | S1, S2 | partially | (gộp vào #21) | "Máy lưu số thực ở dạng gần đúng" hơi rộng (0.5, 0.25 lưu chính xác); trong video đã có nhịp 4–5 giải thích nên chấp nhận; nếu dùng làm caption thì nên viết "thường chỉ lưu được giá trị gần đúng". |

## Đơn giản hoá (bước 5)

- **Nhịp 6 — "Phép cộng không sai, đầu vào vốn đã lệch":** chấp nhận được, không lỗi. Kiểm bằng `Fraction` (tự chạy):
  - Tổng **chính xác** của hai giá trị đang lưu: `Fraction(0.1) + Fraction(0.2)` = `0.30000000000000001665…`. Con số này đã khác `0.3` đang lưu (`0.29999999999999998889…`) **trước khi** làm tròn tổng.
  - Phép cộng IEEE sau đó làm tròn tổng này lên double gần nhất `0.30000000000000004440…` (= `0.1 + 0.2`). Bước làm tròn làm khoảng chênh to thêm, nhưng không phải nguyên nhân gốc: kể cả cộng chính xác tuyệt đối thì vẫn `!= 0.3`.
  - Vì vậy câu "đầu vào vốn đã lệch → hai bên chênh nhau" đúng về nhân quả; "phép cộng không sai" đúng theo nghĩa phép cộng làm tròn đúng quy tắc. Bỏ qua bước làm tròn lần hai là lược bớt chi tiết, không biến thành sai. Mức độ: không có lỗi.
- **Nhịp 3 — "64 bit":** không đi vào sign/exponent/mantissa, có rào "hầu hết máy". Đúng.
- **Nhịp 7 — "thường ta dùng":** an toàn trước trường hợp so với 0 cần `abs_tol` (S2).
- **Nhịp 8:** không nói "đúng tuyệt đối"; nói "số thập phân chính xác, như không phẩy một" — đúng với S3.

## Code

- File: `research/code/onscreen.py`, `snippet.py`, `float_demo.py` · Môi trường: Python 3.9.6 (CPython, `/usr/bin/python3`, chạy với `-I`), Node.js v25.6.0, macOS arm64 · Ngày chạy lại: 2026-11-28.
- `onscreen.py` → `0.30000000000000004` / `False` / `False` / `True` / `Decimal('0.3')` / `all asserts passed` — khớp cột On-screen nhịp 1, 2, 7, 8.
- `snippet.py` → khớp `output.txt`.
- `float_demo.py` → output tự chạy **trùng khớp từng dòng** với phần tương ứng trong `output.txt` (diff rỗng), mọi assert pass.
- `node -e "console.log(0.1+0.2, 0.1+0.2===0.3)"` → `0.30000000000000004 false` — khớp nhịp 2.
- Kiểm thêm (tự viết, không lưu file): `Decimal(0.2)`, `Decimal(0.3)`, `Decimal(0.1+0.2)`, tổng chính xác bằng `Fraction`, khai triển nhị phân 1/10 16 chữ số `0.0001100110011001`.
- ASCII: `LC_ALL=C grep -n '[^ -~]'` trên 3 file .py → không có dòng nào. Code trên màn hình chỉ ASCII; ✓/✗ và mũi tên ↑↓ nằm ngoài khối code (layout/subline) — hợp lệ theo style.
- Khớp lời nói: **có**.

## Hook & tiêu đề
- Được nội dung chứng minh: **có** — hook #1 (`0.1 + 0.2` → `0.30000000000000004`) hiện bằng code chạy thật ngay giây 0; tiêu đề `0.1 + 0.2 != 0.3 ?` được nhịp 2 chứng minh (`False`) và nhịp 3–6 giải thích. Không clickbait. Nếu publisher-prep dùng hook #2 ("Python tính sai à?") thì phải đi kèm câu trả lời "Không" trong cùng dòng caption.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII
- [x] Checklist ẩn danh (nếu EXPERIENCE) — không áp dụng: không có nội dung EXPERIENCE
- [x] Checklist bảo mật (nếu SEC) — không áp dụng: không phải nội dung bảo mật

## Ghi chú ngoài phạm vi fact-check (cho production)
- `assets/audio/vo.vi/vo.json` hiện là bản VO cũ (tổng 14.24s, lời nhịp 1–2 khác script v1, vd. nhịp 1 thiếu "mà là số này", nhịp 2 là câu "Vì máy tính lưu số thực bằng hệ nhị phân…"). Phải sinh lại TTS từ script v1 (sau khi sửa minor) trước storyboard/production; QA phải kiểm lời đọc khớp bản đã fact-check.
- `from decimal import Decimal` chạm đúng giới hạn 27 ký tự/dòng — kiểm frame render.

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 2 (#6 SourceTag nhịp 2; #21/#23 nhãn OPINION và chữ "đừng so ==" ở nhịp 9)
- Gate: **passed**. Đề xuất scriptwriter sửa 2 minor (không cần fact-check lại toàn bộ nếu chỉ đổi đúng các chữ đề xuất).

## Theo dõi sau gate (2026-11-28)
- Đã áp dụng **nguyên văn** 2 đề xuất minor ở trên (script v1.1): SourceTag nhịp 2 → "Python docs · chạy thử Node"; nhịp 9 chữ trên màn hình → "Số thực: so có đủ gần không, thay vì ==", nhãn → `FACT [S1, S2]`. Lời đọc (VO) không đổi nên không cần TTS lại. Không có thay đổi nội dung nào khác → giữ `passed`; QA đối chiếu hai chỗ này trên frame.
- `vo.json` đã sinh lại từ script v1 (Hải Đăng, tổng 80,0s, gồm outro).

## Delta v1.2 (2026-11-28)

Phạm vi: chỉ các thay đổi cột On-screen v1.2 (theo `qa.md`), đối chiếu chuỗi thật trong `video/beats.json`. VO không đổi → các dòng VO ở bảng trên giữ nguyên verdict.

| # | Thay đổi | Kiểm | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|
| D1 | Tiêu đề "Vì sao 0.1 + 0.2 != 0.3?" (trước: `0.1 + 0.2 != 0.3 ?`) | Câu hỏi được nhịp 2 (`False`) và nhịp 3–6 trả lời; `!=` đúng cú pháp Python. Không clickbait. | verified | — | — |
| D2 | Nhịp 2 subline "Không phải bug · JavaScript cũng ra 0.30000000000000004, false" (trong beats.json nằm ở `note` của beat "1", cùng thẻ code) | Tự chạy Node v25.6.0: `0.1+0.2` → `0.30000000000000004`; `0.1+0.2==0.3` → `false`; `===` → `false`. "Không phải bug" có nguồn S1, S10. Chỉ khẳng định cho JS, không khái quát. | verified | — | — |
| D3 | Nhịp 4 "1/10 (hệ 2) = 0.0 0011 0011 0011…" + subline "giống 1/3 = 0.333… (hệ 10): dừng ở đâu cũng chỉ gần đúng" | Bỏ dấu cách: `0.0001100110011` — trùng 13 chữ số đầu khai triển nhị phân 1/10 (tự tính bằng `Fraction`, chia dài) và S1. Cách nhóm làm lộ đúng khối lặp `0011` sau tiền tố `0`; có "…" nên không giả là đầy đủ. Dấu cách là nhóm chữ số trực quan, không đổi giá trị. Subline: đổi trật tự so với v1 nhưng giữ nghĩa (S1 "Stop at any finite number of bits, and you get an approximation"). | verified | — | (tuỳ chọn) không cần sửa. |
| D4 | Nhịp 7 nhãn "✗ So sánh bằng ==" / "✓ So sánh có sai số" | "So sánh bằng ==" đúng. "có sai số" mơ hồ: trong tiếng Việt "sai số" thường là *error* (độ lệch/lỗi), nên đọc nhanh có thể hiểu là "phép so sánh bị sai số" — ngược ý với nhãn ✓. `math.isclose` thực chất so với **dung sai** (tolerance) tương đối `rel_tol`/tuyệt đối `abs_tol` [S2]. Không sai hẳn (có ✓ và code ngay dưới gỡ nghĩa), nhưng thuật ngữ không chuẩn. | partially | minor | Đổi thành "✓ So sánh có dung sai" (đúng thuật ngữ *tolerance*), hoặc "✓ So sánh gần đúng" (khớp VO "đủ gần nhau"). Đề xuất ưu tiên: "So sánh gần đúng" — người không chuyên dễ hiểu, khớp nhịp 9 "đủ gần". |
| D5 | Ngắt dòng nhịp 3 ("float = số 64 bit,\nhệ nhị phân"; "trên hầu hết máy\nIEEE 754 binary64") và nhịp 6 ("↑ lưu hơi lớn hơn\n↓ lưu hơi nhỏ hơn\n→ == ra False") | So từng chữ với v1: chỉ thay " · " bằng xuống dòng, thêm dấu phẩy sau "64 bit". Rào "trên hầu hết máy" vẫn ở ngay dưới dòng lớn. Không đổi nghĩa. | verified | — | — |

Môi trường chạy lại: Node.js v25.6.0, Python 3.9.6 (`-I`), macOS arm64, 2026-11-28.

**Tổng kết delta:** Blocker 0 · Major 0 · Minor 1 (D4 nhãn "có sai số"). Gate: **passed**. Đề xuất scriptwriter/production đổi nhãn D4 theo đề xuất; nếu chỉ đổi đúng chữ đề xuất thì không cần fact-check lại.

## Delta v1.3 (bản Lemo) (2026-11-28)

Phạm vi: (a) cột VO script v1.3 viết số bằng chữ số + `pronunciation.tsv`; (b) toàn bộ chữ trên màn hình bản Lemo (`storyboard.md` mục "Chữ trên màn hình của bản Lemo"), đối chiếu chuỗi thật trong `video/film.js` và frame của `exports/alg01-0-1-cong-0-2.vi.mp4` (đã xem tại 3,8 / 12,2 / 12,42 / 22,3 / 32,9 / 39,0 / 43,5 / 50,0 / 59,6 / 68,2 / 76 s); (c) phụ đề `video/timeline.json` / `exports/subtitles_vi.srt`. Lời đọc thực tế (`tts_text`) không đổi nghĩa so với bản đã pass.

Đã chạy lại: `python3 research/code/onscreen_lemo.py` (mọi assert pass; `bits64` dài 64, `exact` dài 57); REPL thật `python3 -I -i` cho toàn bộ dòng S8, S9, S10 → `True`, `Decimal('0.3')`, `Decimal('0.1000000000000000055511151231257827021181583404541015625')`, `0.30000000000000004`, `False`; `node -i` → `0.30000000000000004`, `false` (Node v25.6.0). Kiểm thêm: `(0.1).hex()` = `0x1.999999999999ap-4` (khớp nguyên văn S3), mẫu bit = `0x3fb999999999999a`, bit dấu 0, số mũ −4; `Decimal(0.1) > Decimal("0.1")`, `Decimal(0.2) > Decimal("0.2")`, `Decimal(0.3) < Decimal("0.3")` → `(True, True, True)`.

| # | Mục | Kiểm | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|
| L1 | VO v1.3 chữ số + `pronunciation.tsv` | So từng nhịp: cột VO script = `vo.json.text` (9/9 nhịp khớp nguyên văn). `tts_text` đọc đúng: `0.1/0.2/0.3` → "không phẩy một/hai/ba", `0.333…` → "không phẩy ba ba ba" (không bị luật `0.3` ăn trước vì `lib.load_lexicon` xếp cụm dài trước), `64 bit` → "sáu mươi tư bit", `0 và 1` → "không và một", `1/3`, `1/10` → "một phần ba/mười". Giá trị phụ đề chữ số = giá trị đọc. | verified | — | — |
| L2 | Phụ đề (cues) | Ghép text cue theo nhịp = `vo.json.text` cho cả 9 nhịp (khớp tuyệt đối); srt 31 cue khớp. Cue 1–2 (0–5,34 s) `burn: false` — không đè phụ đề suốt nhịp 1, không chỉ 0–2,3 s như storyboard ghi. Nội dung không sai (REPL trên màn hình đã hiện số), nhưng tài liệu lệch với bản dựng. | partially | minor | Sửa storyboard dòng "Phụ đề": "0–5,34 s (nhịp 1) không đè phụ đề, vẫn có trong `.srt`" — hoặc bật burn cho cue 2 nếu ý định là 0–2,3 s. QA quyết. |
| L3 | S1–S3 cửa sổ `python3` + `node` | Chuỗi trong film.js và frame trùng output thật (Python 3.9.6, Node v25.6.0). `4` đỏ đúng chữ số cuối. `false` của node chỉ hiện khoảng 12,35 s → bắt đầu zoom 12,56 s (frame 12,42 s có, 12,2 s chưa có). | verified | — | (QA) kiểm `false` đọc kịp; không phải lỗi chính xác. |
| L4 | S4 "64 bit của 0.1:" + lưới 8×8 + "trên hầu hết máy · IEEE 754 binary64" | Mẫu bit đúng (khớp `0x1.999999999999ap-4` của S3; dấu 0, mũ −4, phần định trị 1001…1010). Rào "hầu hết máy · binary64" có nguồn S1 và hiện cùng lưới (frame 22,3 s). Rủi ro hiểu nhầm: lưới bắt đầu `0011 1111 1011 1001…` trong khi S5 ngay sau ghi `1/10 (hệ 2) = 0.0 0011 0011…`; người xem dễ tưởng lưới là các chữ số nhị phân viết thẳng của 0.1 (thực ra 12 bit đầu là dấu + số mũ). Nhãn không sai, VO dùng lưới để minh hoạ "chỉ 0 và 1", nên không thành sai — nhưng thiếu gợi ý "đã mã hoá". Bố cục dấu/mũ/định trị (1/11/52) **không có nguồn trong sources.md** (S9 paywall) → không được thêm chú thích đó khi chưa bổ sung nguồn. | partially | minor | Đổi nhãn thành "cách máy mã hoá 0.1 thành 64 bit:" (hoặc "64 bit máy lưu cho 0.1 (dạng mã hoá):"). Không thêm chú thích sign/exponent trừ khi researcher bổ sung nguồn A cho bố cục binary64. |
| L5 | S5 "1/10 (hệ 2) = 0.0" + cột `0011` + nhát cắt + "dừng ở số bit có hạn, làm tròn" + "≈ giá trị gần đúng" | `0.0` + 6 khối `0011` còn lại = `0.0001100110011001100110011` — trùng khai triển chia dài (onscreen_lemo.py, S1 `0.00011001100110011…`). Nhãn "làm tròn" đúng: S1 "the actual stored value is the nearest representable binary fraction", "since we rounded up". Hình "cắt" gợi cắt cụt, nhưng nhãn nói rõ "làm tròn" ngay dưới nhát cắt; số khối giữ lại là minh hoạ, không khẳng định số bit. "1/3 = 0.333…", "hệ 10 · viết mãi không hết" có S1. | verified | — | (tuỳ chọn) không cần sửa. |
| L6 | S6 ba dòng giá trị thật + tô đỏ + "giá trị thật đang lưu cho 0.1" + "↑ hơi lớn hơn 0.1" | Ghép 3 dòng = đúng 57 ký tự `Decimal(0.1)` (S1, S3). Tô đỏ từ index 19 = chữ số `5` đầu tiên sau `0.1` + 16 số 0 — đúng vị trí bắt đầu phần lệch. "hơi lớn hơn" đúng (S1 "a little bit larger than 1/10"). Storyboard ghi sai cách ngắt dòng (`55511151231257827021` / `181583404541015625`); trên màn hình thực tế là 19/19/19: `0.10000000000000000` / `5551115123125782702` / `1181583404541015625` — giá trị đúng. | verified (màn hình) | minor (tài liệu) | Sửa bảng storyboard S6 thành `0.10000000000000000` / `5551115123125782702` / `1181583404541015625`. |
| L7 | S7 thẻ `0.1`↑ `0.2`↑ `0.3`↓, "lưu hơi lớn hơn"/"lưu hơi nhỏ hơn", `0.1 + 0.2` `==` `0.3` → `False` | `Decimal(0.2)` = 0.2000…111…, `Decimal(0.3)` = 0.2999…889… → chiều mũi tên đúng. Nhãn khớp VO nhịp 6. `False` đúng. | verified | — | — |
| L8 | S8 `x = 0.1 + 0.2` / `import math` / `math.isclose(x, 0.3)` / `True`; "đủ gần nhau → coi là bằng" | REPL chạy thật khớp từng dòng (hai dòng đầu không in gì — đúng). Nhãn khớp VO "coi hai số là bằng nhau khi chúng đủ gần nhau"; S2 (dung sai mặc định). Không nói "luôn đúng"; VO giữ "thường ta dùng". | verified | — | — |
| L9 | S9 khối Decimal từ chuỗi + `>>> Decimal(0.1)` → repr đủ 57 chữ số + "✗ chép luôn cả phần lệch" | Khớp REPL thật; repr chỉ được ngắt dòng hiển thị (27 ký tự/dòng), không mất ký tự. "chép luôn cả phần lệch" đúng theo S3 "losslessly converted to its exact decimal equivalent". | verified | — | — |
| L10 | S10 "Số thực: so có đủ gần không, / thay vì =="; "tính tiền → tập riêng"; S11 outro + "Giọng đọc tạo bằng TTS (AI)" | Giữ nguyên nghĩa bản đã pass (#21/#23, S1, S2). | verified | — | — |
| L11 | Nguồn cho chuỗi máy tính mới | Mẫu 64 bit và `onscreen_lemo.py` không có trong `research/sources.md` (E1 chỉ liệt kê float_demo/snippet/output). Giá trị đúng (tự chạy), nhưng quy ước "mọi số trên màn hình có ID nguồn". | partially | minor | Researcher thêm `E2` vào sources.md: "`research/code/onscreen_lemo.py` (Python 3.9.6): `struct.pack('>d', 0.1)` → `0x3FB999999999999A` (khớp S3 `0x1.999999999999ap-4`); khai triển 1/10 hệ 2; `str(Decimal(0.1))`". |

Bảo mật / PII / ẩn danh: không có gì mới; không áp dụng.

**Tổng kết delta v1.3:** Blocker 0 · Major 0 · Minor 4 (L2 tài liệu phụ đề nhịp 1; L4 nhãn lưới 64 bit; L6 tài liệu ngắt dòng S6; L11 thiếu E2 trong sources.md). Gate: **passed**. Nếu chỉ đổi đúng chữ đề xuất ở L4 thì không cần fact-check lại; L2/L6/L11 là sửa tài liệu.

### Theo dõi sau Delta v1.3 (2026-11-28)
- Đã áp dụng nguyên văn: L4 (nhãn S4 → "cách máy mã hoá 0.1 thành 64 bit:"), L11 (thêm `E2` vào `research/sources.md`), L6 và L2 (sửa bảng trong `storyboard.md`; giữ không đè phụ đề suốt nhịp 1).
- Ghi chú cho QA: cửa sổ `node` giờ mở lúc "không phải bug" (≈9,4 s), nên dòng `false` hiện lâu hơn 1 s. Không có thay đổi nội dung nào khác.
