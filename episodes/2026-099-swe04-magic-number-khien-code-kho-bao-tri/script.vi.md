# Script (vi) — Magic Number khiến code khó bảo trì ra sao?

- **ID:** 2026-099-swe04-magic-number-khien-code-kho-bao-tri
- **Phiên bản:** v1
- **Số từ (VO):** khoảng 272 từ viết (không gồm outro; số tính là 1 từ), 9 nhịp → **Ước lượng:** 76–82 s. Chưa có TTS thật, phải đo `vo.json` ngay sau fact-check (lời đọc có nhiều số và tên HOA nên dễ dài hơn ước lượng; nếu quá 82 s thì cắt nhịp 8 trước, rồi rút nhịp 5).
- **Ý chính:** số trần mà người đọc phải đoán nghĩa thì đặt tên; khi giá trị đổi, chỉ sửa một chỗ.
- **Không có outro** trong bảng này (outro nối tự động).

## Phương án hook
1. Tình huống: "Đổi chính sách từ 14 lên 30 ngày, bạn sửa hai chỗ trong code, sót một chỗ." (hình: ba dòng code, hai dòng đã đổi, một dòng còn 14)
2. Câu hỏi: "Một hệ thống, hai câu trả lời về hạn đổi trả: vì sao?"
3. Kết quả trước: "Hệ thống cho đổi trả, nhưng hạn đổi trả đã qua. Lỗi nằm ở một con số."
**Chọn:** #1 — lý do: nêu ngay tình huống cụ thể, hình hiện đủ ba dòng code và con số 14/30 ở frame đầu. Nội dung chứng minh đúng (demo D1 sót 1 trong 3 chỗ, ra mâu thuẫn). Không hứa điều gì ngoài ví dụ giả định, có gắn nhãn "ví dụ giả định".

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | Theo VO | Cửa hàng đổi chính sách đổi trả từ 14 lên 30 ngày. Bạn sửa hai chỗ trong code, nhưng sót một chỗ. Đây là ví dụ giả định. | Đổi trả 14 → 30 ngày / sửa 2 trong 3 chỗ / Ví dụ giả định / ba dòng code của bản A (hai dòng `<= 30`, `"30 ngày"`, một dòng còn `days=14`) | Ba dòng code hiện trọn khung từ frame đầu; hai dòng đã sửa, dòng sót sáng đỏ. Không cận cảnh cắt ngang. | ASSUMPTION · D1 |
| 2 | Theo VO | Con số 14 nằm trực tiếp ở ba nơi: điều kiện cho đổi trả, thông báo cho khách, và hạn đổi trả. Số trần như vậy gọi là magic number. Nhìn vào, bạn không biết nó nghĩa là gì. Muốn đổi, phải tìm cho hết. | magic number / số trần, không nói nghĩa / ba chỗ: điều kiện · thông báo · hạn | Ba chỗ trong code được đánh dấu lần lượt; chip "magic number" hiện cạnh. | FACT (tác hại "khó đọc, khó bảo trì": S4, S6) · định nghĩa là diễn đạt phổ biến, không trích S3 · ASSUMPTION |
| 3 | Theo VO | Chạy thử với đơn mua cách đây 19 ngày. Hàm kiểm tra cho phép đổi trả, thông báo ghi 30 ngày. Nhưng hạn đổi trả lại hiện ngày 15 tháng 12, đã qua. Một hệ thống, hai câu trả lời. | can_return: True / thông báo: 30 ngày / hạn đổi trả: 2026-12-15 / mâu thuẫn: True | Terminal chạy bản A, dòng output đúng như `output.txt`; dòng hạn 2026-12-15 và "mâu thuẫn" sáng đỏ. | FACT trong ví dụ · D1 |
| 4 | Theo VO | Cách sửa: đặt tên một lần. RETURN_WINDOW_DAYS bằng 30, và cả ba chỗ cùng đọc tên đó. Chạy lại, hết mâu thuẫn. | RETURN_WINDOW_DAYS = 30 / hạn đổi trả: 2026-12-31 / mâu thuẫn: False | Một dòng hằng số ở đầu file, ba mũi tên tới ba chỗ dùng; terminal chạy bản B theo `output.txt`. | FACT trong ví dụ · D1 · S3 (cùng kiểu refactor "Replace Magic Literal", tên cũ "Replace Magic Number with Symbolic Constant") |
| 5 | Theo VO | Python không có từ khoá const. Tên viết hoa chỉ là quy ước, theo PEP 8. Final của typing chỉ để trình kiểm tra kiểu báo lỗi; lúc chạy, mình đã thử, vẫn gán lại được. | Python: không có `const` / HOA = quy ước (PEP 8) / `Final`: chỉ type checker / chạy thử (Python 3.9.6): 14 → 30, không lỗi | Terminal REPL gán lại biến `Final`, hiện `trước: 14`, `sau  : 30` từ `final_output.txt`. Không hiện thông báo lỗi của mypy. | FACT · S1 · S2 · D2 |
| 6 | Theo VO | Theo mình, tên nên nói lý do nghiệp vụ. RETURN_WINDOW_DAYS tốt hơn FOURTEEN, vì khi chính sách đổi, FOURTEEN sẽ nói dối. | Theo mình: tên nói lý do / RETURN_WINDOW_DAYS ✓ / FOURTEEN ✗ (= 30?) | Hai tên đặt cạnh nhau; FOURTEEN gán 30 hiện dấu hỏi. Nhãn "Quan điểm" nhỏ. | OPINION |
| 7 | Theo VO | Nhưng đặt tên không làm giá trị đúng. Gõ nhầm một giá trị, code vẫn chạy. Tên chỉ cho ý nghĩa và một nơi để sửa. | RETURN_WINDOW_DAYS = 3 / vẫn chạy / ý nghĩa + một nơi sửa | Dòng hằng số bị sửa thành 3, không có lỗi hiện ra. | OPINION (lập luận logic) · D1 (dòng lưu ý cuối) |
| 8 | Theo VO | Cũng không cần đặt tên mọi số. Ruff mặc định bỏ qua 0, 1 và -1 trong phép so sánh, đó là quy ước công cụ. Nó chỉ bắt số trong phép so sánh, không bắt timedelta days 14. | Không đặt tên mọi số / ruff PLR2004 bỏ qua: 0, 1, -1 / chỉ bắt số trong phép so sánh: `<= 14` ✓ · `timedelta(days=14)` ✗ | Hai dòng code cạnh nhau: dòng so sánh được cờ, dòng `timedelta` không. Chú thích "quy ước công cụ, không phải luật ngôn ngữ". | FACT · S4 · S5 · (quy ước công cụ; "không cần đặt tên 0/1" là OPINION) |
| 9 | Theo VO | Số nào người đọc phải đoán nghĩa, hãy đặt tên. Khi giá trị đổi, chỉ sửa một chỗ. | Phải đoán nghĩa → đặt tên / giá trị đổi → sửa một chỗ / Ví dụ giả định | Thẻ chốt, hiện lại dòng `RETURN_WINDOW_DAYS = 30`. Nhãn "Giọng đọc tạo bằng TTS (AI)" theo quy ước series. | OPINION · FACT trong ví dụ |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` · `[UNVERIFIED]` (phải xử lý trước fact-check). Không có `[UNVERIFIED]` và không có `EXPERIENCE` trong bản này.

## Bảng claim → nguồn

| Claim trong VO/On-screen | Nguồn | Mức |
|---|---|---|
| Số 14 ở 3 chỗ, sửa sót 1 chỗ, hạn 2026-12-15, mâu thuẫn True; bản B hạn 2026-12-31, mâu thuẫn False; đơn cách 19 ngày | D1 (`research/code/output.txt`) | Chạy thật, ví dụ giả định |
| Số trần "khó đọc, khó bảo trì"; thay bằng hằng có tên | S4, S6 | FACT (mô tả của công cụ) |
| Cách sửa thuộc kiểu refactor "Replace Magic Literal" (còn gọi "Replace Magic Number with Symbolic Constant") | S3 | FACT (chỉ tên thẻ; không trích định nghĩa) |
| Định nghĩa "magic number = số trần không nói nghĩa" | Không có nguồn định nghĩa chính thức (notes.md mục 1) | Diễn đạt phổ biến, đã đơn giản hoá |
| Python không có từ khoá const | Suy ra từ S1, S2, D2 (không có câu nguyên văn trong tài liệu) | FACT suy luận, không trích dẫn |
| Tên HOA là quy ước (PEP 8 nói "usually") | S1 | FACT |
| `Final` chỉ type checker báo lỗi, không kiểm tra lúc chạy; gán lại 14 → 30 không lỗi (Python 3.9.6) | S2, D2 | FACT |
| Tên nên nói lý do nghiệp vụ; FOURTEEN "nói dối" khi giá trị đổi | Không có nguồn A | OPINION |
| Đặt tên không làm giá trị đúng; `= 3` vẫn chạy | Logic + dòng cuối D1 | OPINION |
| Ruff mặc định bỏ qua 0, 1, -1 (và 0.0, 1.0, -1.0, "", "__main__") | S4, S5 | FACT, quy ước công cụ |
| Chỉ xét số trong phép so sánh, không bắt `timedelta(days=14)` | S4 | FACT |
| Câu chốt | Tổng hợp | OPINION |

## Code trên màn hình
Toàn bộ code lấy từ `research/code/demo.py` (Python 3.9.6, chạy được) và `research/code/final_runtime.py`; chuỗi/kết quả hiện trên hình phải là output máy chạy ra (`output.txt`, `final_output.txt`), không gõ tay. Đoạn chỉ cần hiện:

```python
# Bản A (số trần, sót 1 chỗ)
return (today - order_date).days <= 30       # đã sửa
return "Bạn được đổi trả trong 30 ngày."     # đã sửa
return order_date + timedelta(days=14)       # SÓT

# Bản B (hằng số)
RETURN_WINDOW_DAYS = 30
return (today - order_date).days <= RETURN_WINDOW_DAYS
return f"Bạn được đổi trả trong {RETURN_WINDOW_DAYS} ngày."
return order_date + timedelta(days=RETURN_WINDOW_DAYS)
```

Nhịp 8: hai dòng minh hoạ `<= 14` và `timedelta(days=14)` là ví dụ ngắn về phạm vi của rule; storyboarder/producer nên chạy ruff thật (`PLR2004`) để xác nhận trước khi hiện dấu ✓/✗ (nếu không chạy được, bỏ dấu và chỉ ghi bằng chữ theo S4).

## Takeaway (1 câu)
Số nào người đọc phải đoán nghĩa thì đặt tên; khi giá trị đổi, chỉ sửa một chỗ.

## Ghi chú cho fact-checker
- **Đã đơn giản hoá:** "magic number" định nghĩa theo cách phổ biến (số trần không nói nghĩa), không trích định nghĩa Fowler; nêu tên thẻ Fowler chỉ ở mức "Replace Magic Literal / tên cũ Replace Magic Number with Symbolic Constant" trên On-screen nếu producer thêm chú thích (VO không nêu tên Fowler).
- **Đã bỏ khỏi VO so với brief:** "2" không nằm trong ngoại lệ mặc định (chỉ 0, 1, -1); câu "Python không có hằng số thật" không dùng; không có thông báo lỗi mypy (chưa chạy mypy/pyright, D2 chỉ chứng minh runtime).
- **Chỗ chưa chắc:** (1) "Python không có từ khoá const" là suy luận từ tài liệu, không có câu nguyên văn. (2) Ví dụ nhịp 8 `<= 14` bị ruff bắt: S4 nói rule xét phép so sánh với số, chưa chạy ruff thật trên đoạn này; cần kiểm khi production. (3) Chỉ nêu ruff trong VO; pylint cũng có rule tương đương nhưng là extension phải bật [S6], không nói trong VO. (4) Nhịp 6, 7, 9 là OPINION/lập luận, đã nói "Theo mình" ở nhịp 6.
- **Nếu hai chỗ có số 14 khác nghĩa** thì không gộp một hằng (notes.md, suy luận, không có nguồn): không đưa vào VO, để phần comment/caption nếu cần.
- **Thời lượng:** chưa đo TTS; cần `render.py --verify` sau fact-check, mục tiêu VO ≤ 82 s.
- **Phát âm:** thuật ngữ cần dòng trong `pronunciation.tsv` và danh sách nghe: magic number, const, PEP 8, Final, typing, RETURN_WINDOW_DAYS (đọc tách từ "return window days"), FOURTEEN, ruff, timedelta days. Số "0, 1 và -1" cần kiểm cách đọc "âm 1".
