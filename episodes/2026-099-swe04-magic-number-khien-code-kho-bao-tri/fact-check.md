# Fact-check — 2026-099-swe04-magic-number-khien-code-kho-bao-tri

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker
- **Ngày:** 2026-12-07
- **Kết quả:** passed

Đã tự mở lại: S1 (PEP 8), S2 (typing.Final), S3 (Fowler), S4 (ruff PLR2004). S6 (pylint) trang tải bị cắt, không đọc được thân bài; VO không nhắc pylint nên không ảnh hưởng. S5, S7 không mở lại (S4 đã nêu cùng danh sách mặc định; VO không phụ thuộc thêm).

## Khẳng định

| # | Khẳng định | Vị trí | Loại | Nguồn | Verdict | Mức | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | Đổi chính sách 14 -> 30 ngày, sửa 2 chỗ, sót 1 chỗ; gắn nhãn ví dụ giả định | VO/hình 1 | ASSUMPTION | D1 | verified | — | — |
| 2 | Số 14 nằm ở 3 nơi: điều kiện, thông báo, hạn | VO 2 | FACT trong ví dụ | D1 | verified | — | Xem #M1 (hình) |
| 3 | "Magic number" = số trần không nói nghĩa, khó đọc/khó bảo trì | VO 2 | FACT (đơn giản hoá) | S4 | verified (tác hại: ruff nói "harder to read and maintain"); định nghĩa là cách nói phổ biến, đã ghi rõ | — | — |
| 4 | Đơn cách 19 ngày; can_return True; thông báo 30 ngày; hạn 2026-12-15 đã qua; mâu thuẫn True | VO/hình 3 | FACT trong ví dụ | D1 | verified: chạy lại, diff với output.txt khớp. 12-01 + 14 = 12-15; 12-20 - 12-01 = 19 | — | — |
| 5 | Bản B: hạn 2026-12-31, mâu thuẫn False | VO/hình 4 | FACT trong ví dụ | D1 | verified (12-01 + 30 = 12-31) | — | — |
| 6 | Cách sửa thuộc kiểu "Replace Magic Literal" (tên cũ Replace Magic Number with Symbolic Constant) | Ghi chú on-screen, không có trong VO | FACT | S3 | verified: trang ghi đúng tiêu đề và alias | — | Chỉ nêu tên thẻ, đừng trích "định nghĩa" Fowler |
| 7 | Python không có từ khoá const | VO 5 | FACT | suy luận; `keyword.kwlist` | verified (đã kiểm: `'const' in keyword.kwlist` là False) | — | — |
| 8 | Tên viết hoa chỉ là quy ước theo PEP 8 | VO 5 | FACT | S1 | verified: "Constants are usually defined on a module level and written in all capital letters..." | — | — |
| 9 | Final của typing chỉ để type checker báo lỗi, không kiểm tra lúc chạy | VO 5 | FACT | S2 | verified: "Special typing construct to indicate final names to type checkers"; "There is no runtime checking of these properties" | — | — |
| 10 | Chạy thử Python 3.9.6, gán lại Final 14 -> 30 không lỗi | VO/hình 5 | FACT | D2 | verified: chạy lại, khớp final_output.txt. Final có từ 3.8 nên hợp lệ ở 3.9.6 | — | — |
| 11 | Không nêu thông báo lỗi mypy | hình 5 | kiểm cấm | — | verified: script không nêu; mypy/pyright chưa chạy, đúng như ghi chú | — | Giữ nguyên |
| 12 | Theo mình, tên nên nói lý do nghiệp vụ; FOURTEEN nói dối khi đổi | VO 6 | OPINION | — | verified là opinion, có "Theo mình" + nhãn "Quan điểm" | — | — |
| 13 | Đặt tên không làm giá trị đúng; `= 3` vẫn chạy | VO 7 | OPINION (logic) | D1 | verified: logic đúng, dòng lưu ý ở demo.py | — | — |
| 14 | Ruff mặc định bỏ qua 0, 1, -1 trong phép so sánh (quy ước công cụ) | VO 8 | FACT | S4 | verified: danh sách mặc định gồm 0, 1, -1, 0.0, 1.0, -1.0, "", "__main__". VO không nói "2" (đúng) | — | — |
| 15 | Ruff chỉ bắt số trong phép so sánh, không bắt `timedelta(days=14)`; `<= 14` được cờ | VO/hình 8 | FACT | S4 + chạy ruff | verified: ruff 0.17.6 trong venv tạm, `ruff check --isolated --select PLR2004`: dòng `d <= 14` bị cờ (PLR2004), `o + timedelta(days=14)` không bị; `d <= 1` không bị; `d == 2` bị (xác nhận 2 không được miễn) | — | Xem #m1 |
| 16 | Câu chốt: số nào phải đoán nghĩa thì đặt tên; đổi giá trị chỉ sửa một chỗ | VO 9 | OPINION | — | verified, đã đánh dấu | — | — |

## Code
- File: `research/code/demo.py`, `final_runtime.py` · Môi trường: Python 3.9.6, chạy với `python3 -I` · Kết quả: output diff với `output.txt` và `final_output.txt` khớp hoàn toàn · Khớp lời nói: có.
- Ruff: chạy thật trong venv tạm ngoài repo (ruff 0.17.6) trên mẫu 5 dòng tự viết (không lưu vào repo). Nhịp 8 đã xác nhận, dấu ✓/✗ hiện được.

## Hook & tiêu đề
- Được nội dung chứng minh: có. Hook nêu tình huống giả định, D1 chứng minh mâu thuẫn; có nhãn "Ví dụ giả định". Tiêu đề không hứa vượt nội dung.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII
- [x] Không có EXPERIENCE, không cần checklist ẩn danh
- [x] Không phải nội dung SEC

## Lỗi và đề xuất (không sửa script)
- **m1 (minor):** PLR2004 không nằm trong bộ rule bật mặc định của ruff (trang S4 không nói bật mặc định; tôi phải `--select`). Câu "Ruff mặc định bỏ qua 0, 1, -1" đúng về danh sách ngoại lệ nhưng người xem có thể hiểu ruff bắt sẵn. Đề xuất: thêm chữ trên màn hình "khi bật rule PLR2004" hoặc nói "khi bật rule này".
- **m2 (minor):** Hình nhịp 2 nói "số 14 nằm ở ba nơi" nhưng hình nhịp 1 là bản A đã sửa (30, 30, 14). Đề xuất: nhịp 2 hiện bản trước khi sửa (ba chỗ 14) hoặc nói rõ "trước khi sửa".
- **m3 (minor):** `output.txt` dùng ngày "hôm nay" 2026-12-20 không có trên hình; nên hiện "Hôm nay: 2026-12-20, mua 2026-12-01" để người xem tự kiểm 19 ngày và 12-15.
- **m4 (minor, ngoài fact):** Thời lượng chưa đo TTS; `render.py --verify` bắt buộc, cắt nhịp 8 trước nếu > 82 s.

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 4

## Delta (on-screen)

- **Ngày:** 2026-12-07 · **Phạm vi:** bảng "Chữ trên màn hình" của storyboard.md (N: T3-T5, T11, T12, T21, T25, T27-T29, T34-T40) và mọi chuỗi trong `video/onscreen.json`; đối chiếu thêm chuỗi dựng trong `video/film.js`, `video/ui.js`.
- **Kết quả delta:** passed (0 blocker, 0 major, 4 minor)

### Chạy lại (không tin output đã lưu)
- `python3 -I demo.py` -> diff `output.txt`: khớp. `python3 -I final_runtime.py` -> diff `final_output.txt`: khớp (Python 3.9.6).
- `onscreen_lemo.py` chạy trên bản sao ở thư mục tạm (để không ghi đè `video/onscreen.json`): exit 0, mọi assert đạt; stdout khớp `onscreen_output.txt`; JSON sinh ra khớp `video/onscreen.json` byte theo byte.
- Ruff: venv tạm ngoài repo, `ruff 0.17.6`, `ruff check --isolated --select PLR2004 ruff_sample.py`: cờ dòng 6 (`d <= 14`) và dòng 8 (`d == 2`), không cờ dòng 5 (`d <= 1`) và dòng 7 (`timedelta(days=14)`); khớp `ruff_output.txt`. Chạy không `--select`: chỉ ra I001/F821, không có PLR2004 -> xác nhận PLR2004 không bật mặc định (nhãn T25 là đúng và cần thiết).

### Bảng delta

| ID | Chữ trên hình | Verdict | Ghi chú |
|---|---|---|---|
| T3 | Chip "Trước khi sửa" | verified, xem d2 | suy từ comment `trước đây là 14` + `# đã sửa` trong demo.py; nằm trong khung "Ví dụ giả định" |
| T4 | "Sau khi sửa: 2 trong 3 chỗ" | verified | demo.py bản A: 2 dòng đã 30, 1 dòng còn 14 |
| T5 | Ba dòng "trước khi sửa" | verified (suy ra, đúng phép thay) | dòng 3 nguyên văn demo.py; dòng 1-2 = bản A thay `30` -> `14` đúng một lần (assert trong script). Không gắn output chạy; hình không nói "đã chạy" cho trạng thái này |
| T11 | "mua 2026-12-01 · hôm nay 2026-12-20 · 19 ngày" | verified | `ORDER_DATE`, `TODAY` trong demo.py; (12-20) - (12-01) = 19 |
| T12, T37 | `$ python3 demo.py`, `$ python3 final_runtime.py` | verified | lệnh thật, chạy được (bỏ `-I` chỉ để dễ đọc) |
| T13, T16, T19, T23 | Output bản A/B, final, dòng Lưu ý | verified | khớp output máy ra; `mâu thuẫn :  False` hai dấu cách đúng file; hạn 2026-12-15 / 2026-12-31 đúng |
| T21, T35 | `FOURTEEN = 30`, "✗ nói dối", dấu "?" | verified là minh hoạ, xem d1 | không có trong demo.py, không chạy, chỉ minh hoạ ý VO "FOURTEEN sẽ nói dối khi đổi" (OPINION đã đánh dấu "Theo mình" + chip "Quan điểm") |
| T34 | "✓ nói lý do" ở `RETURN_WINDOW_DAYS = 30` | verified (opinion) | thuộc nhịp OPINION, nhãn "Quan điểm" hiện cùng nhịp |
| T25, T39 | "khi bật rule PLR2004" (+ mã PLR2004) | verified | giữ suốt nhịp 8 (`film.js` CHIPS) -> đã xử lý m1 |
| T27 | `d <= 1` + "✗ không bị cờ" + "ruff bỏ qua 0, 1, -1" | verified | ruff 0.17.6 không cờ; danh sách miễn (S4) |
| T28 | `d <= 14` + PLR2004 + "✓ bị cờ" | verified | ruff cờ |
| T29 | `o + timedelta(days=14)` + "✗ không bị cờ" | verified | ruff không cờ lời gọi hàm; không khái quát hoá ngoài mẫu |
| T36 | "⋮" trước dòng Lưu ý (nhịp 7) | verified, xem d4 | tôi chạy thử demo.py với `RETURN_WINDOW_DAYS = 3`: chạy không lỗi, in thêm `can_return: False`, `3 ngày`, `hạn 2026-12-04` ở bản B, rồi dòng Lưu ý. "⋮" đánh dấu đúng việc lược; không bịa output |
| T38 | Tiêu đề "Ví dụ giả định", nhãn "Terminal" | verified | chrome UI, cờ giả định có trên hình ở mọi nhịp |
| T40, T7 | "✗ sót" ở dòng 3 | verified | dòng 3 còn `days=14` ở bản A |

Chuỗi trong `video/onscreen.json`: toàn bộ khớp nguồn máy (before/after/b, const, strip, days, deadline, out_a/out_b, note, fin_out, fin_code, ruff). Không thấy khẳng định ngoài script/nguồn. Chuỗi dựng trong `film.js`/`ui.js` (pill, chip, "ruff bỏ qua 0, 1, -1", "quy ước công cụ, không phải luật ngôn ngữ", outro) khớp storyboard và script.

### Lỗi và đề xuất (không sửa video/storyboard)
- **d1 (minor):** `FOURTEEN = 30` hiện như một dòng code trong trình soạn nhưng không phải code của demo.py và chưa từng chạy; chỉ có thanh tiêu đề "Ví dụ giả định" bao quát. Đề xuất: thêm nhãn nhỏ "minh hoạ" cạnh dòng này (storyboard T21 đã cho phép).
- **d2 (minor):** Chip "Trước khi sửa" ở nhịp 1-2 trình bày hai dòng (`<= 14`, `"...14 ngày."`) như trạng thái thật trước đó, nhưng chúng được suy ra (hợp lý, nhất quán với comment "trước đây là 14"), không phải tệp có thật. Chấp nhận được vì toàn ví dụ là giả định có nhãn; nếu muốn chặt hơn, giữ nhãn "Ví dụ giả định" luôn hiện ở nhịp 2 (hiện đang ở thanh tiêu đề).
- **d3 (minor):** Ở nhịp 8, "✓ bị cờ" (xanh) có thể bị đọc là "code tốt" trong khoảnh khắc. Đã kèm chữ nên không gây hiểu ngược về nội dung; đề xuất đổi sang "✓ ruff cờ" hoặc màu trung tính, để ✓ nghĩa là "rule bắt được". Cùng lý do với "✗ không bị cờ" ở `timedelta(days=14)` (đây là điểm mù của rule, không phải code an toàn); VO đã nói rõ nên không bắt buộc sửa.
- **d4 (minor):** Nhịp 7: dòng "Lưu ý" là chuỗi `print` cố định, in ra bất kể giá trị. Hình hiện ngay sau lệnh chạy với `= 3` nên có thể gợi ý chương trình "phát hiện" giá trị sai. Đề xuất giữ "⋮" (đã có) và không thêm nhãn nào gợi ý chương trình cảnh báo.

### Tổng kết delta
- Blocker: 0 · Major: 0 · Minor: 4 (d1-d4) · **Delta: passed**

## Delta lượt 2 (sau QA lượt 1: đổi nhãn nhịp 8, `order_date`, nhãn nhịp 6)

- **Ngày:** 2026-12-07 · **Phạm vi:** storyboard T27, T28, T29, T35 (+ T21, T39, dòng nhịp 6 và 8); `video/onscreen.json`; chuỗi trong `video/film.js`, `video/ui.js`; `research/code/ruff_sample.py`, `ruff_output.txt`, `onscreen_lemo.py`.
- **Kết quả delta lượt 2:** passed (0 blocker, 0 major, 2 minor)

### Chạy lại
- Ruff: venv tạm ngoài repo, `ruff 0.17.6`, `ruff check --isolated --select PLR2004 ruff_sample.py`: cờ dòng 6 `d <= 14` và dòng 8 `d == 2`; KHÔNG cờ dòng 5 `d <= 1` và dòng 7 `order_date + timedelta(days=14)`. Khớp `ruff_output.txt` (2 lỗi, cùng vị trí 6:11 và 8:11). Đổi `o` -> `order_date` không đổi kết quả.
- `onscreen_lemo.py` chạy trên bản sao tạm (cây `research/code` + `video` giả ở /tmp): exit 0, assert đạt; JSON sinh ra khớp `video/onscreen.json` byte theo byte (hàng `td14` = `order_date + timedelta(days=14)`, `flag: false`; `le1` false, `le14` true, `eq2` true).

### Bảng delta
| ID | Chữ trên hình | Verdict | Ghi chú |
|---|---|---|---|
| T27 | `d <= 1` + "ruff không cờ" + "ruff bỏ qua 0, 1, -1" | verified | ruff không cờ; không còn ✗ |
| T28 | `d <= 14` + `PLR2004` + "ruff cờ" | verified | ruff cờ; nhãn nâu-vàng trung tính, không ✓ |
| T29 | `order_date + timedelta(days=14)` + "ruff không cờ" (dưới dòng) | verified | ruff không cờ; khớp biến nhịp 1-4 |
| T35 / T21 | `FOURTEEN = 30` + "✗" + "nói dối" + "minh hoạ" | verified (OPINION, minh hoạ) | khớp script nhịp 6 "FOURTEEN ✗ (= 30?)" và VO "FOURTEEN sẽ nói dối"; "minh hoạ" nói thẳng đây không phải code của demo; chip "Quan điểm" + "Theo mình" cùng nhịp |
| Nhịp 8 chung | không còn ✓/✗ trong `ui.js` nhịp 8; "khi bật rule PLR2004" giữ suốt nhịp | verified | ✓/✗ còn lại ở film.js:186,197 thuộc terminal nhịp 1-4, không liên quan |

### Đánh giá hiểu sai
- "ruff không cờ" ở `timedelta(days=14)`: là mô tả sự kiện (ruff không báo), không nói "an toàn/đúng". Chữ xám trung tính, đặt dưới dòng, đi cùng VO "nó chỉ bắt số trong phép so sánh, không bắt timedelta days 14" và nhãn "khi bật rule PLR2004" -> đọc được là giới hạn phạm vi của rule. Không gây hiểu sai nghiêm trọng.
- "nói dối" đúng ngữ cảnh: chỉ khi giá trị chính sách đổi (FOURTEEN = 30), là OPINION đã đánh dấu; không khẳng định kỹ thuật mới.
- Không có khẳng định mới ngoài script/nguồn.

### Lỗi và đề xuất
- **e1 (minor):** `research/code/onscreen_output.txt` còn dòng cũ `"code": "o + timedelta(days=14)"`; chạy lại in `order_date + ...`. Chỉ là tệp output lưu chưa cập nhật (video/onscreen.json đúng). Đề xuất: sinh lại `onscreen_output.txt`.
- **e2 (minor):** "ruff không cờ" nhìn riêng có thể bị đọc "ổn"; đề xuất giữ nguyên (VO đã bù), không thêm chữ mới. Ghi vào danh sách nghe/duyệt của publish.

### Tổng kết delta lượt 2
- Blocker: 0 · Major: 0 · Minor: 2 · **Delta lượt 2: passed**
