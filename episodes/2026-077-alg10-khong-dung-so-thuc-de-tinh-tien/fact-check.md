# Fact-check — 2026-077-alg10-khong-dung-so-thuc-de-tinh-tien

- **Script đã kiểm:** script.vi.md (v1, 2026-12-06)
- **Người/agent kiểm:** fact-checker (độc lập với người viết)
- **Ngày:** 2026-12-06
- **Kết quả:** **passed** (0 blocker, 0 major, 5 minor, 3 nit). Các minor nên sửa trước storyboard; không chặn gate.

Nguồn đã **tự mở lại** ngày 2026-12-06: S1 (Python tutorial floatingpoint), S2 (Python library decimal), S5 (ISO 4217 List One XML do SIX công bố, tải bằng curl vào thư mục riêng, phân tích bằng `python3 -I`; `Pblshd="2026-09-17"`). S3 (`round()`) và S4 (trang SIX) không dùng trong script nên không mở lại. iso.org không dùng (403 theo researcher).

## Khẳng định

V = verified, P = partially, U = unsupported, W = wrong.

| # | Khẳng định | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Cộng 0.1 ba lần trong Python. Kết quả không phải 0.3, và so với 0.3 ra False." / `0.30000000000000004`, `False` | nhịp 1 | FACT (hook) | S1, E1 | V | — | S1: `0.1 + 0.1 + 0.1 == 0.3` → False. Chạy lại: khớp. Hook được nhịp 2–5 chứng minh. |
| 2 | "Số tiền trong video này đều là ví dụ giả định" + nhãn | nhịp 1, 9 | ASSUMPTION | — | V | — | Đúng quy định ví dụ giả định. |
| 3 | "float lưu số ở hệ nhị phân, nên đa số số thập phân, như 0.1, chỉ được lưu gần đúng. Không phải bug của Python." | nhịp 2 | FACT | S1 | V | — | S1: "most decimal fractions cannot be represented exactly as binary fractions"; "this is not a bug in Python". VO không nói "mọi máy". |
| 4 | Chip "đã nói ở tập 0.1 + 0.2" | nhịp 2 | tham chiếu | — | V (có điều kiện) | nit n1 | Tham chiếu ALG-01 phải đúng tên tập khi dựng. |
| 5 | "Không phải lúc nào sai lệch cũng lộ ra, nhưng float không đảm bảo chính xác." / giỏ 5 mục float in `25.64` đúng | nhịp 3 | FACT | S1, E1 (B) | V | — | Chạy lại: B float = 25.64. Không rơi vào "float luôn sai". |
| 6 | "Cộng 1.000.000 dòng 0.10, float lệch khỏi 100000." / `100000.00000133288` | nhịp 3 | FACT | E1 (B2) | V | — | Tự chạy lại riêng (vòng 1.000.000 lần `+= 0.10`): `100000.00000133288`, trùng. Phép cộng tuần tự IEEE binary64 mang tính xác định, nhưng nhãn "kết quả đo trên một máy, một thứ tự cộng" là đủ và đúng; VO không nêu con số. Giữ nhãn khi dựng (kèm "Python 3.9.6"). |
| 7 | `số nguyên cent: 10000000 → 100000.00` | nhịp 3 | FACT | E1 | V | — | — |
| 8 | "Lưu số nguyên theo đơn vị nhỏ nhất. 19.99 thành 1999 cent. Cộng trừ số nguyên thì chính xác." `cents == 30` → True | nhịp 4 | FACT | E1 | V | — | `1999` là phép chuyển thủ công; code `10+10+10 == 30` True. |
| 9 | "Chia và nhân phần trăm thì vẫn cần quy tắc làm tròn." `10000 cent / 3 = 3334 + 3333 + 3333` | nhịp 4 | FACT | E1 (F, H) | V | — | `[3334, 3333, 3333]`, tổng 10000 là một cách chia, không phải duy nhất. VO không nói "duy nhất". |
| 10 | "Decimal, tạo từ chuỗi. Ba lần 0.1 cộng lại bằng đúng 0.3." | nhịp 5 | FACT | S2, E1 | V | — | S2: "Decimal numbers can be represented exactly"; snippet in `True`. |
| 11 | "Truyền thẳng float 0.1 vào thì Decimal chép nguyên phần lệch của float." / `Decimal(0.1)` = `0.1000000000000000055511151231257827021181583404541015625` | nhịp 5 | FACT | S2, E1 | V | — | S2: "losslessly converted to its exact decimal equivalent". Chuỗi dài khớp output và tự chạy lại. |
| 12 | "Decimal không tự làm tròn: chia hoặc nhân phần trăm sẽ ra nhiều chữ số, cần quantize về 2 chữ số." / `Decimal(1)/Decimal(3)` → 28 chữ số 3 / "mặc định: 28 chữ số có nghĩa" | nhịp 6 | FACT | S2 (prec 28; FAQ quantize) | P | **minor m1** | Số liệu đúng (prec=28, `0.3333333333333333333333333333` có 28 chữ số 3). Nhưng "không tự làm tròn" là diễn đạt chưa chặt: Decimal có làm tròn về 28 chữ số có nghĩa theo ngữ cảnh (chính hình nói thế). Điều đúng là: không tự làm tròn về 2 chữ số thập phân của tiền. Xem m1. |
| 13 | "Làm tròn là quyết định nghiệp vụ." | nhịp 7, 9 | FACT/khuyến nghị | S2 (mode là tham số `rounding=`), E1 | P | **minor m2** | Phần kỹ thuật đúng: cùng 7.325, các mode cho kết quả khác nhau (E1 E); thư viện cho chọn mode. Phần "quy tắc nghiệp vụ nên quyết định" là khuyến nghị kỹ thuật, không phải sự kiện nằm trong S2. Script đã khai trong "Nhãn" rằng đây là khuyến nghị dựa S1/S2/S5; chấp nhận, nhưng xem m2. Không nêu luật hay chuẩn kế toán nào (đúng). |
| 14 | 7.325 về 2 chữ số: HALF_UP 7.33, DOWN 7.32; bảng thêm UP 7.33, HALF_EVEN 7.32 (mặc định) | nhịp 7 | FACT | S2, E1 (E) | V | — | S2 có đúng ví dụ `Decimal('7.325').quantize(Decimal('.01'), rounding=ROUND_DOWN)` → `7.32`. Tự chạy lại: HALF_EVEN 7.32 (7.325 là hoà, chữ số chẵn gần nhất 7.32), HALF_UP 7.33 ("ties going away from zero"), UP 7.33. Mặc định HALF_EVEN theo S2. Khớp. Lưu ý n2. |
| 15 | "Làm tròn từng dòng hay trên tổng cũng có thể lệch 1 cent." / `3 × 0.35`, phí 8%: từng dòng `0.09`, trên tổng `0.08` | nhịp 7 | FACT (ví dụ giả định) | E1 (E2) | V | — | Tự tính: 0.35×0.08 = 0.0280 → HALF_UP 0.03, ×3 = 0.09; 1.05×0.08 = 0.0840 → 0.08. Lệch 0.01 đúng. Cần hiện mode HALF_UP cho ví dụ này (đang dùng HALF_UP trong E1; mặc định HALF_EVEN cho cùng số cũng ra 0.03 và 0.08, nên kết luận không phụ thuộc mode). Giữ nhãn "ví dụ giả định". |
| 16 | "Thư viện không chọn hộ bạn." | nhịp 7 | FACT (diễn đạt) | S2 | P | **minor m3** | Mâu thuẫn với chính hình cùng nhịp: `ROUND_HALF_EVEN (mặc định)`. Decimal **có** chọn mặc định (HALF_EVEN); `quantize()` không truyền `rounding` sẽ dùng mặc định đó. Ý đúng: đừng phó mặc cho mặc định. Xem m3. Câu này nằm trong danh sách có thể cắt (thứ tự cắt số 2); cắt là cách sửa đơn giản. |
| 17 | "Theo danh sách ISO 4217, USD và EUR có 2 chữ số thập phân, VND và JPY có 0, KWD có 3." / bảng `USD 2 · EUR 2 · VND 0 · JPY 0 · KWD 3` | nhịp 8 | FACT | S5, E1 (J) | V | — | Tự tải List One `Pblshd="2026-09-17"` và phân tích: USD 2, EUR 2, VND (Dong, VIET NAM) 0, JPY (Yen, JAPAN) 0, KWD (Kuwaiti Dinar) 3. Khớp. Cách nói "theo danh sách ISO 4217" (không "ISO quy định luật") là đúng mức. |
| 18 | Subline "VND: số nguyên chính là đồng" | nhịp 8 | FACT (suy luận) | S5 | P | **minor m4** | Suy luận đúng: minor unit = 0 chữ số nghĩa là đơn vị nhỏ nhất của VND trong danh sách chính là 1 đồng, nên lưu số nguyên đồng (không nhân 100). Nhưng subline đứng trơ trọi, không còn "theo ISO 4217", nên đọc thành khẳng định chung về tiền Việt (hay thực tế không có hào/xu). Đề xuất sửa nguyên văn ở m4. Không nên nói gì về luật hay kế toán Việt Nam (script đã loại, đúng). |
| 19 | "Hãy tra đơn vị nhỏ nhất theo từng tiền tệ." / "đừng mặc định nhân 100" | nhịp 8 | khuyến nghị kỹ thuật | S5 | V | — | Hệ quả hợp lý: 31 mục = 0, 7 mục = 3, 2 mục = 4 trong danh sách (đếm theo mục nhập, tức theo quốc gia/tiền). Không bị dùng thành "chỉ 0, 2, 3" (đúng như script cam kết: có CLF = 4). |
| 20 | SourceTag "ISO 4217 List One (SIX), công bố 2026-09-17" | nhịp 8 | FACT | S5 | V | — | `Pblshd="2026-09-17"` đúng. |
| 21 | Takeaway: "số nguyên đơn vị nhỏ nhất, hoặc Decimal từ chuỗi; làm tròn = quyết định nghiệp vụ" | nhịp 9 | FACT/khuyến nghị | S1, S2, S5 | V | — | Không nói "Decimal là xong", không nói "float luôn sai". Chữ "hoặc" hợp lý. Nhãn "không phải tư vấn tài chính, pháp lý hay kế toán" có đủ ở nhịp 9. |
| 22 | Tiêu đề "Vì sao không nên dùng số thực để tính tiền?" | tiêu đề | FACT | S1, S2 | P | **minor m5** | Nội dung chứng minh được nhưng "số thực" (real number) nghĩa toán học khác với float (số thực dấu phẩy động nhị phân); nội dung nói "float". Người học toán sẽ phản đối. Đề xuất ở m5. Không clickbait. |
| 23 | Mục "Code trên màn hình": "Python 3, ASCII, mỗi dòng ≤ 27 ký tự" | mục Code | code/format | `snippet.py` | P | **minor m6** | Đo thực tế: dòng 4 `print(0.1 + 0.1 + 0.1 == 0.3)` = 29 ký tự; dòng 7 `print(d + d + d == Decimal("0.3"))` = 34 ký tự (>27). Code đúng và chạy được; chỉ sai khẳng định "≤ 27" của script (quy tắc bố cục, không phải sự thật kỹ thuật). Cần sửa claim hoặc tách dòng khi storyboard. |
| 24 | Không có OPINION/EXPERIENCE/UNVERIFIED | toàn script | — | — | V | — | Đúng: "hãy dùng", "hãy tra" là khuyến nghị kỹ thuật đã được khai báo ở dòng "Nhãn". Xem m2 nếu muốn đánh dấu chặt hơn. |

## Soi các điểm được yêu cầu

1. **"VND: số nguyên chính là đồng"**: suy ra hợp lệ từ ISO 4217 minor unit = 0 (đã xác nhận bằng XML). Chỉ đúng với điều kiện nói rõ "theo ISO 4217". Sửa m4.
2. **"Quy tắc nghiệp vụ quyết định mode làm tròn"**: phần kỹ thuật có căn cứ (mode là tham số, kết quả khác nhau, E1); phần "nghiệp vụ nên quyết định" là khuyến nghị, không phải sự kiện. Không có khẳng định nào về luật cụ thể. Pass, minor m2.
3. **7.325 → 7.33 / 7.32 và phí 8% 0.09 vs 0.08**: đã tự chạy lại và tính tay, đúng. Lưu ý n2: phải là `Decimal("7.325")` (từ chuỗi). Nếu dùng float `Decimal(7.325)` giá trị thực là `7.32500000000000017763568394002504646778106689453125` (hơi lớn hơn hoà), `quantize` HALF_EVEN sẽ ra **7.33**, không phải 7.32. Đúng ý bài, nhưng nếu hình ghi `7.325` không có ngữ cảnh chuỗi thì dễ bị phản ví dụ.
4. **100000.00000133288**: ghi nhãn "một lần chạy / một máy / một thứ tự cộng" trên hình; SourceTag nhịp 1 có "Python 3.9.6"; E1 ghi Python 3.9.6 macOS arm64. VO chỉ nói "lệch khỏi 100000". Đạt. Nên thêm "Python 3.9.6" vào nhãn của nhịp 3 hoặc để SourceTag xuyên suốt.
5. **Các điều cấm** (grep script): không có "float luôn sai" (có "không phải lúc nào", "không đảm bảo"); không có "Decimal là xong" (nhịp 5–7 nêu bẫy `Decimal(0.1)`, cần quantize, chọn mode); không có "banker's rounding" (chỉ trong danh sách bỏ); không tên ngân hàng/sản phẩm/sự cố thật; không có tư vấn tài chính (có nhãn miễn trừ); không luật/kế toán.
6. **Nhãn "không phải tư vấn…"**: có ở nhịp 9 ("Kiến thức lập trình, không phải tư vấn tài chính, pháp lý hay kế toán") và nhãn "ví dụ giả định" ở nhịp 1. Đạt. Nếu cắt nhịp 9 khi vượt giờ thì phải giữ nhãn trên hình.

## Đơn giản hoá

- "Số thực" cho float (tiêu đề): xem m5.
- "Decimal không tự làm tròn": hơi sai nếu hiểu sát nghĩa (m1).
- "Số nguyên đơn vị nhỏ nhất" bỏ qua int tràn: chấp nhận, vì Python int không tràn (E1) và VO không nói gì về ngôn ngữ khác; script đã loại "Java/C#/SQL".
- "Cộng trừ số nguyên thì chính xác": đúng trong Python; không nói cho mọi ngôn ngữ; chấp nhận.

## Code

- File: `research/code/money_demo.py`, `snippet.py`, `output.txt`, `snippet_output.txt` · Python 3.9.6, `python3 -I`, macOS arm64 · chạy lại 2026-12-06.
- `money_demo.py`: rc = 0, `ALL ASSERTS PASSED`, `diff` với `output.txt` rỗng (kể cả vòng 1.000.000 lần).
- `snippet.py`: output `0.30000000000000004 / False / True / 0.1000000000000000055511151231257827021181583404541015625 / True`, khớp `snippet_output.txt` và lời nói nhịp 1, 5, 4.
- Kiểm thêm (tự viết, không lưu): `Decimal(7.325)` với HALF_EVEN → 7.33 (cảnh báo n2); `0.35*0.08 = 0.0280`, `1.05*0.08 = 0.0840`.
- ASCII: đạt. Độ dài dòng ≤ 27: **không đạt** (m6).
- Mọi số trên màn hình có nguồn trong `output.txt` hoặc S5; ID `[S#]` có trong `sources.md`.

## Hook & tiêu đề

Hook #1 (0.1 ba lần ≠ 0.3) được chứng minh ngay trên frame đầu và nhịp 2–5. "Float luôn sai" đã chặn ở nhịp 3. Tiêu đề: xem m5, không clickbait.

## Bảo mật, PII, ẩn danh

- [x] Không PII, không credentials, không tên công ty/ngân hàng.
- [x] Ẩn danh: không áp dụng (không có EXPERIENCE).
- [x] Bảo mật: không áp dụng (không có nội dung an ninh mạng).
- [x] Không tư vấn tài chính/pháp lý/kế toán; có nhãn miễn trừ.

## Lỗi và đề xuất (nguyên văn thay thế)

### Minor
- **m1 — Nhịp 6 "Decimal không tự làm tròn".** Đề xuất VO: "Decimal không tự làm tròn về 2 chữ số: chia hoặc nhân phần trăm sẽ ra nhiều chữ số, cần quantize về 2 chữ số." Rút gọn nếu cắt: "Decimal không tự làm tròn về 2 chữ số: cần quantize."
- **m2 — Nhịp 7, 9 "quyết định nghiệp vụ".** Giữ được. Để tách bạch quan điểm, nên thêm vào ghi chú nhãn hoặc subline: "khuyến nghị: do quy tắc của hệ thống/nghiệp vụ quyết định, không phải mặc định thư viện". Không cần gắn `[OPINION]` vì đây là thực hành kỹ thuật phổ biến, nhưng không được suy ra nguồn quy định nào.
- **m3 — Nhịp 7 "Thư viện không chọn hộ bạn."** Đề xuất thay: "Đừng để mặc định của thư viện quyết định hộ bạn." (đúng với `ROUND_HALF_EVEN (mặc định)` trên hình), hoặc cắt câu theo thứ tự cắt số 2.
- **m4 — Nhịp 8 subline "VND: số nguyên chính là đồng".** Đề xuất: "Theo ISO 4217: VND có 0 chữ số thập phân, lưu thẳng số đồng". Không thêm khẳng định về xu/hào hay luật.
- **m5 — Tiêu đề "số thực".** Đề xuất: "Vì sao không nên dùng float (số thực dấu phẩy động) để tính tiền?", hoặc giữ tiêu đề và thêm một cụm trong VO nhịp 2: "float, tức số thực dấu phẩy động". Nếu giữ nguyên tiêu đề ngắn thì chấp nhận được như cách nói quen thuộc, nhưng tránh hiểu "số thực" nói chung đều sai.
- **m6 — "Mỗi dòng ≤ 27 ký tự" sai với `snippet.py`.** Dòng 29 và 34 ký tự. Sửa claim ("một dòng tối đa 34 ký tự, cỡ chữ sẽ chọn theo dòng dài nhất") hoặc chia dòng/đổi thành `a = 0.1 + 0.1 + 0.1` rồi `print(a == 0.3)` và chạy lại `snippet.py` để cập nhật output nếu đổi code. Nếu sửa code, fact-checker phải chạy lại.

### Nit (không chặn)
- **n1** Chip "đã nói ở tập 0.1 + 0.2": kiểm tên tập khi dựng.
- **n2** Hiện `Decimal("7.325")` hoặc ghi "từ chuỗi" ở bảng nhịp 7; `Decimal(7.325)` (float) cho HALF_EVEN ra 7.33.
- **n3** `sources.md` S5 ghi phân bố "139 mục có 2, 17 mục có 0, 7 có 3, 2 có 4, 13 N.A." còn tôi đếm theo `CcyNtry` được 224 / 31 / 7 / 2 / 13 N.A. / 3 rỗng (cách đếm khác nhau, có thể nhóm theo tiền hay theo quốc gia). Không ảnh hưởng script vì script chỉ dùng 5 giá trị. Researcher nên ghi rõ cách đếm hoặc sửa.

## Ghi chú ngoài phạm vi fact-check
- Độ dài VO ước lượng 80–88 s, chưa đo (script đã khai). Beat cuối kết thúc 92 s trong bảng: vượt mục tiêu ≤ 82 s VO; cần đo `vo.json` rồi áp "Thứ tự cắt". Nếu cắt câu "Thư viện không chọn hộ bạn" thì m3 tự hết.
- `pronunciation.tsv` chưa nghe (ear?).
- Style Lemo, bố cục căn x=540: thuộc storyboard/QA.

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 6 (m1–m6) · Nit: 3 (n1–n3).
- Gate: **passed** → `status.yaml: gates.fact_check: passed`, `stage: storyboard`. Scriptwriter nên áp m1, m3, m4, m5, m6 (và m2 nếu muốn) trước khi storyboard; nếu áp thì chỉ cần kiểm lại các câu đã đổi (nhịp 6, 7, 8, tiêu đề, và `snippet.py` nếu đổi code).
- 2026-12-06: lead áp m1, m3, m4, m5, m6 vào script.vi.md theo đề xuất fact-checker (chỉ đổi cách nói/nhãn).

## Cắt độ dài (lead, 2026-12-06) — chỉ xoá, không thêm khẳng định
TTS đo VO kết thúc 85,2 s (> 82 s). Đã xoá khỏi VO (giữ nguyên trên hình): nhịp 3 "Cộng 1.000.000 dòng 0.10, float lệch khỏi 100000." (số vẫn có trên hình, nhãn "một lần chạy"); nhịp 7 "Đừng để mặc định của thư viện quyết định hộ bạn." Các hedge "không đảm bảo", "ví dụ giả định", "từ chuỗi", "quyết định nghiệp vụ", "tra theo từng tiền tệ" còn nguyên.

## Delta chữ trên màn hình (2026-12-06)
Đối chiếu `storyboard.md` mục B, `video/onscreen.json`, `video/film.js`, `script.vi.md` (đã áp m1, m3–m6 + cắt 2 câu), `research/code/output.txt` (chạy lại phần số bằng python3: 57 chữ số khớp 3 dòng 19 ký tự; 7.325 từ chuỗi cho HALF_UP 7.33 / DOWN 7.32 / UP 7.33 / HALF_EVEN 7.32; 1/3 = 28 chữ số).

| Chữ/hình | Verdict | Ghi chú |
|---|---|---|
| NGUYÊN NHÂN, CÁCH 1 · SỐ NGUYÊN, CÁCH 2 · DECIMAL, ĐƠN VỊ NHỎ NHẤT, TÓM LẠI | Đúng | Khớp lời đọc từng nhịp. |
| KHÔNG ĐẢM BẢO (nhịp 3) | Đúng | Không thành "float luôn sai": cùng nhịp có "giỏ 5 mục giả định: float in 25.64, đúng" + "nhưng không có gì đảm bảo", VO "không đảm bảo". |
| KHÔNG TỰ LÀM TRÒN (nhịp 6) | Minor (n4) | Đứng riêng dễ hiểu sai: Decimal có làm tròn (prec 28 chữ số có nghĩa, đúng là 1/3 trên hình đã bị cắt ở 28 chữ số). Được giảm nhẹ vì VO nói "về 2 chữ số", subline "mặc định: 28 chữ số có nghĩa" và `.quantize(Decimal("0.01"))` ngay dưới. Không sai thực chất. Đề xuất nếu đổi nhãn: "KHÔNG TỰ VỀ 2 SỐ LẺ" hoặc "CẦN TỰ LÀM TRÒN". |
| Vạch cắt + tô xám sau `0.33` (nhịp 6) | Đúng | Không in kết quả; đúng với quantize("0.01") của 0.333... = 0.33. |
| QUYẾT ĐỊNH NGHIỆP VỤ (nhịp 7) | Nit (n5) | Là khuyến nghị thực hành, không phải sự kiện; script đã khai "khuyến nghị kỹ thuật", sự kiện kèm theo (mode khác kết quả, mặc định HALF_EVEN) đúng. m2 (subline "khuyến nghị") chưa áp, không chặn. Không suy ra quy định nào. |
| Chip "đã nói ở tập 0.1 + 0.2" | Đúng | Tập `2026-061-alg01-0-1-cong-0-2`, tiêu đề "Vì sao 0.1 + 0.2 != 0.3?". |
| Nhãn cố định "Mọi số tiền … ví dụ giả định" | Đúng | Khớp VO nhịp 1. |
| `100000.00000133288` + "kết quả đo trên một máy, một thứ tự cộng" + "một lần chạy · Python 3.9.6" | Đúng | Khớp output.txt B2, Python 3.9.6 khớp dòng đầu output; VO không còn nói số này, chỉ hình, có hedge ngay cạnh. |
| `Decimal("7.325")` + 4 mode | Đúng | Khớp output E; đã giải quyết n2. |
| Ví dụ giả định 3 × 0.35, phí 8%: 0.09 / 0.08 | Đúng | Khớp E2. |
| Subline VND "Theo ISO 4217: VND có 0 chữ số thập phân, lưu thẳng số đồng" | Đúng | Khớp m4 và S5 (J: VND 0). |
| Các số khác (25.64, 10000000 → 100000.00, 3334/3333/3333, 57 chữ số, 28 chữ số, ISO USD2 EUR2 VND0 JPY0 KWD3) | Đúng | Khớp output.txt / S5. |

Blocker 0 · Major 0 · Minor 1 (n4, đề xuất đổi nhãn nhịp 6) · Nit 1 (n5). Gate giữ nguyên **passed**; `status.yaml` không đổi.
