# Script (vi) — Làng ốm mà không ai biết

- **ID:** 2026-029-ds29-lang-om-khong-ai-biet
- **Series:** Chuyện làng Đình Sinh — tập 29/30 (xem `series/dinh-sinh/bible.md`)
- **Phiên bản:** v2.1
- **Số âm tiết (VO):** ~330 → **Ước lượng:** ~85–90s
- **Ý chính:** "Nhà nào cũng sáng đèn" chưa có nghĩa là làng khoẻ; phải đo, ghi và lần theo được từng lá thư, rồi báo động khi dân bắt đầu chờ lâu.

## Phương án hook
1. (Hình) Anh Tuần giơ đèn lồng: "Mọi thứ ổn!" — sau lưng anh, hàng người chờ ở chợ dài dằng dặc. VO: "Đội tuần báo mọi thứ ổn… mà cả chợ đang chờ."
2. "Không nhà nào hỏng — vậy mà làng chậm hẳn."
3. "Làng ốm. Nhưng ốm ở đâu?"
**Chọn:** #1 — mâu thuẫn giữa lời báo và hình nền là câu hỏi thật, được giải ở nhịp 6–9.

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–3s | Đội tuần báo mọi thứ ổn… mà cả chợ đang chờ. | **"Mọi thứ ổn!" — cả chợ đang chờ** | Anh Tuần giơ đèn lồng, mỉm cười; phía sau, hàng người chờ ở chợ dài dằng dặc. | ASSUMPTION |
| 2 | 3–10s | Làng Đình Sinh, năm ấy có chín nghìn rưỡi người. Một sáng, chợ chậm hẳn. | Cartouche: **Làng Đình Sinh · 9.500 người** · **Chợ chậm hẳn** | Quầy bà Hai vắng hàng; khách ngồi chờ. | ASSUMPTION |
| 3 | 10–18s | Anh Tuần đi một vòng. Lò rèn đỏ lửa, kho mở cửa, bến đò có người. Anh báo: "Mọi thứ ổn." | **Đi một vòng: nhà nào cũng sáng đèn** | Anh Tuần đi qua lò rèn, kho lương, bến đò; nơi nào cũng có người, có đèn. | ASSUMPTION |
| 4 | 18–25s | Nhưng bà Hai chờ gạo từ sáng tới trưa. Không ai biết chậm ở đâu. | **Ai cũng thấy chậm — không ai biết ở đâu** | Bà Hai nhìn mặt trời; dân làng hỏi nhau, lắc đầu. | ASSUMPTION |
| 5 | 25–42s | Thầy Phúc bảo: làng cũng như người, phải bắt mạch đều. Mỗi trạm đếm việc, đo thời gian chờ. Mỗi trạm ghi sổ trực: chuyện gì, lúc nào. Mỗi lá thư buộc một dải vải chàm, qua trạm nào ghi lại. Dân bắt đầu chờ lâu thì đánh trống. Cái giá: thêm việc ghi chép ở mọi trạm. | **Bắt mạch · Sổ trực · Dải vải chàm theo thư · Đánh trống khi dân chờ lâu** | Thầy Phúc bắt mạch cho "làng" (bản đồ làng thu nhỏ); mỗi trạm có một tấm bảng đếm, một cuốn sổ trực; lá thư buộc dải vải chàm; anh Tuần đứng cạnh trống. | ASSUMPTION |
| 6 | 42–48s | Lần theo dải vải chàm, thấy ngay: thư nào cũng kẹt ở bến đò — đò hỏng một mái chèo, mỗi chuyến chở được nửa. | **Lần theo dải vải chàm → kẹt ở bến đò** | Đường đi của một lá thư vẽ chấm đỏ qua các trạm, dừng lâu ở bến đò; con đò một mái chèo. | ASSUMPTION |
| 7 | 48–53s | *(tiếng mõ)* Trong hệ thống, đây là **observability** — khả năng quan sát: hỏi được hệ thống từ bên ngoài đang hỏng ở đâu, vì sao. | **OBSERVABILITY** · khả năng quan sát — hỏng ở đâu, vì sao? | Tờ giấy lật sang mặt sau: bản đồ làng thành sơ đồ các service mực chàm. | FACT [S1][S4] |
| 8 | 53–62s | Muốn hỏi được, hệ thống phải tự phát tín hiệu. **Metrics**: số đo lúc chạy, như bắt mạch. **Logs**: bản ghi sự kiện có thời điểm, như sổ trực. | `metrics` = số đo · `logs` = sự kiện + thời điểm | Bảng đếm cạnh ô `metrics`; sổ trực cạnh ô `logs`. | FACT [S1][S2] |
| 9 | 62–68s | **Traces**: đường đi của một yêu cầu qua nhiều service, nhờ một mã chung đi kèm — như dải vải chàm buộc theo lá thư. | `traces` · `trace_id` đi kèm yêu cầu | Lá thư buộc dải vải chàm cạnh một chuỗi ô (span) cùng `trace_id`. | FACT [S1][S3] |
| 10 | 68–75s | Ít nhất nên đo bốn thứ — bốn tín hiệu vàng: thời gian chờ, lượng việc, tỉ lệ lỗi, và mức đầy. Và đánh trống theo triệu chứng người dùng thấy — không phải chỉ vì một lò nóng. | `latency` · `traffic` · `errors` · `saturation` | Bốn ô "golden signals"; cái trống cạnh hình bà Hai đang chờ. | FACT [S4] |
| 11 | 75–83s | Khác với làng ở chỗ: máy không than ốm. "Còn trả lời" chưa có nghĩa là phục vụ tốt — và máy chỉ kể những gì đã cài cho nó ghi. | **Khác với làng:** "còn trả lời" ≠ khoẻ · không cài trước thì không có gì để xem | Anh Tuần với đèn lồng (kiểm tra nông) mờ đi; một ô máy "200 OK" nhưng đồng hồ chờ đỏ. | FACT [S1][S5] |
| 12 | 83–88s | Không đo thì chỉ đoán. Mà làng càng đông, đoán sai càng đắt. | Cartouche đỏ son: *"Không đo thì chỉ đoán. Mà làng càng đông, đoán sai càng đắt."* | Quay về mặt trước: đò đã thay mái chèo, chợ đông hàng; con dấu đỏ góc tranh. | OPINION (câu kết của series) |
| 13 | 88–91s | Nhưng rồi… đêm ấy, kho lương cháy. | **Tập sau:** Đêm kho lương cháy | Ánh lửa đỏ hắt lên mái kho lương trong đêm; tiếng trống dồn. | ASSUMPTION |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` (hư cấu / minh hoạ)

## Code trên màn hình
Không có code. Thuật ngữ trên màn hình: `observability`, `metrics`, `logs`, `traces`, `trace_id`, `span`, `latency`, `traffic`, `errors`, `saturation`, `200 OK`.

## Takeaway (1 câu)
Đo (metrics), ghi (logs) và lần theo từng yêu cầu (traces) để trả lời được "hỏng ở đâu, vì sao" — và chỉ báo động khi người dùng thật sự bị ảnh hưởng.

## Ghi chú cho fact-checker
- 9.500 người, "đò hỏng một mái chèo" là minh hoạ (ASSUMPTION).
- Nhịp 7: định nghĩa observability theo S1 ("understand a system from the outside by letting you ask questions about that system"); "hỏng ở đâu, vì sao" mượn từ S4 ("what's broken, and why?").
- Nhịp 8: "tự phát tín hiệu" theo S1 ("the application code must emit signals such as traces, metrics, and logs"). Metrics = "A measurement captured at runtime" (S2); log = "timestamped message" (S1).
- Nhịp 5, 6, 9 (v2): hình ảnh trace đổi từ "số hiệu dán trên thư" sang "dải vải chàm buộc theo lá thư", vì "số hiệu đơn hàng" đã dành cho idempotency key (tập 7, bible §4).
- Nhịp 9: trace theo S1 ("path taken by a single request… through multiple services"); "mã chung dán theo" = `trace_id` + context propagation (S3).
- Nhịp 10: "Ít nhất nên đo bốn thứ" (v2) theo S4: "If you can only measure four metrics of your user-facing system, focus on these four" — bốn tín hiệu là mức tối thiểu, không phải "chỉ đo bốn thứ". Bốn golden signals theo S4; dịch "saturation" là "mức đầy" theo S4 ("How 'full' your service is"). "Đánh trống theo triệu chứng người dùng thấy" theo S4 ("focuses primarily on symptoms for paging"; "indicate that users are being negatively affected"). Chữ "không phải chỉ vì một lò nóng" là ví dụ làng cho cảnh báo theo nguyên nhân — S4 vẫn dùng nguyên nhân để gỡ lỗi, chỉ không dùng chủ yếu để page.
- Nhịp 11: "còn trả lời chưa có nghĩa là phục vụ tốt" theo S5 ("A responsive process isn't necessarily ready to serve requests"; protocol-level result "supplies little information…"). "Chỉ kể những gì đã cài" theo S1 (phải instrument). Anh Tuần đi một vòng = kiểm tra nông (shallow check) — nối với health check ở tập 2.
- Câu kết: vế "làng càng đông, đoán sai càng đắt" là OPINION (câu của series), không phải số liệu.
- Cái giá (thêm việc ghi chép) chỉ nói ở phần làng; không đưa số liệu chi phí telemetry.

## Lịch sử sửa
- **v2 (2026-10-26)** — theo `fact-check.md` (v1):
  - #5 (minor): thêm thuật ngữ glossary "khả năng quan sát" cho observability (VO + on-screen nhịp 7).
  - #8 (minor): đổi hình ảnh trace từ "số hiệu dán trên thư" sang "dải vải chàm buộc theo lá thư" (nhịp 5, 6, 9 và visual), tránh trùng với số hiệu đơn hàng = idempotency key ở tập 7.
  - #9 (minor): "Nên đo bốn thứ" → "Ít nhất nên đo bốn thứ — bốn tín hiệu vàng".
  - Cắt vài chữ ở nhịp 2, 4, 6 để giữ VO ≤ ~330.
- **v2.1 (2026-10-29)** — nhịp 7: "Trong phần mềm" → "Trong hệ thống" theo bible §5 (câu dẫn cố định). Chỉ đổi cách dẫn, không đổi khẳng định kỹ thuật. Tạo lại VO (thêm nhịp outro).
