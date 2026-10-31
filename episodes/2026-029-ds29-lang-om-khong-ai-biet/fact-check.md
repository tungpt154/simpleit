# Fact-check — 2026-029-ds29-lang-om-khong-ai-biet

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-10-26
- **Kết quả:** passed

Phương pháp: tải lại S1–S3 (OpenTelemetry docs), S4 (SRE ch.6), S5 (Azure Health Endpoint Monitoring); so khớp nguyên văn — tất cả câu trích đều có trong nguồn.

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Đội tuần báo mọi thứ ổn… mà cả chợ đang chờ." | Hook | ASSUMPTION | — | Nhịp 3–4 chứng minh | — | — |
| 2 | 9.500 người; chợ chậm; anh Tuần đi một vòng, nơi nào cũng sáng đèn, báo "mọi thứ ổn"; không ai biết chậm ở đâu | Nhịp 2–4 | ASSUMPTION | — | Ánh xạ đúng shallow check (nối tập 2) | — | — |
| 3 | Thầy Phúc: bắt mạch (đếm việc, đo thời gian chờ), sổ trực, số hiệu dán theo thư, đánh trống khi dân chờ lâu; cái giá: thêm việc ghi chép | Nhịp 5 | ASSUMPTION | — | Có cái giá. "Làng cũng như người, phải bắt mạch đều" là lời nhân vật, không gọi là tục ngữ — đạt bible §5 | — | — |
| 4 | Lần theo số hiệu → thư kẹt ở bến đò | Nhịp 6 | ASSUMPTION | — | Đúng tinh thần trace | — | — |
| 5 | Observability — "khả năng hỏi hệ thống từ bên ngoài: đang hỏng ở đâu, vì sao" | Nhịp 7 | FACT | S1, S4 | verified (S1: "understand a system from the outside by letting you ask questions about that system"; S4: "what's broken, and why?"). Thiếu tên tiếng Việt chuẩn của glossary ("khả năng quan sát") | minor | VO: "…gọi là **observability** — khả năng quan sát: hỏi được hệ thống từ bên ngoài đang hỏng ở đâu, vì sao." On-screen: **OBSERVABILITY** · khả năng quan sát |
| 6 | Hệ thống phải tự phát tín hiệu; metrics = số đo lúc chạy; logs = bản ghi sự kiện có thời điểm | Nhịp 8 | FACT | S1, S2 | verified (S1: "the application code must emit signals such as traces, metrics, and logs"; "A log is a timestamped message"; S2: "A measurement captured at runtime") | — | — |
| 7 | Traces = đường đi của một yêu cầu qua nhiều service nhờ một mã chung dán theo; `trace_id` | Nhịp 9 | FACT | S1, S3 | verified (S1: "path taken by a single request… through multiple services"; S3: span "shares the same trace_id as the root span"; "Context Propagation") | — | — |
| 8 | Ẩn dụ "số hiệu trên lá thư" cho trace_id | Nhịp 5, 9 | ASSUMPTION | — | Bible §4 đã dùng "số hiệu đơn hàng ↔ idempotency key" (tập 7, cũng dán trên thư). Cùng một hình ảnh cho hai khái niệm khác nhau (trace_id dùng để lần theo, không dùng để chống làm trùng) có thể làm người xem theo cả series nhập hai thứ | minor | Đổi hình ảnh trace thành thứ khác số hiệu đơn, vd. "Mỗi lá thư buộc một sợi chỉ đỏ có khắc mã đường đi, qua trạm nào ghi lại" và VO nhịp 9 "…như sợi chỉ đỏ buộc theo lá thư". Nếu giữ "số hiệu", thêm vào bible §4 một dòng phân biệt "số hiệu đường đi (trace_id)" vs "số hiệu đơn (idempotency key)" |
| 9 | "Nên đo bốn thứ: thời gian chờ, lượng việc, tỉ lệ lỗi, và mức đầy." | Nhịp 10 | FACT | S4 | partially — bốn golden signals và định nghĩa đúng S4, nhưng S4 nói "**If you can only measure four metrics** of your user-facing system, focus on these four" — tức là mức tối thiểu cho hệ thống phục vụ người dùng, không phải "chỉ đo bốn thứ" | minor | "Ít nhất nên đo bốn thứ — Google gọi là bốn tín hiệu vàng: thời gian chờ, lượng việc, tỉ lệ lỗi, và mức đầy." |
| 10 | Đánh trống theo triệu chứng người dùng thấy — không phải chỉ vì một lò nóng | Nhịp 10 | FACT | S4 | verified ("focuses primarily on symptoms for paging"; "indicate that users are being negatively affected"); chữ "chỉ" giữ đúng sắc thái | — | — |
| 11 | Khác với làng: máy không than ốm; "còn trả lời" chưa có nghĩa là phục vụ tốt; máy chỉ kể những gì đã cài cho nó ghi | Nhịp 11 | FACT | S1, S5 | verified (S5: "A responsive process isn't necessarily ready to serve requests"; S1: "must be properly instrumented") | — | — |
| 12 | "Không đo thì chỉ đoán. Mà làng càng đông, đoán sai càng đắt." | Câu kết | OPINION | — | Đã đánh dấu OPINION; không có số liệu | — | — |
| 13 | "Nhưng rồi… đêm ấy, kho lương cháy." | Teaser | ASSUMPTION | — | Khớp outline tập 30 | — | — |

## Ẩn dụ
- Metrics ↔ bắt mạch, logs ↔ sổ trực, traces ↔ thứ dán theo lá thư, alerting ↔ đánh trống khi dân chờ lâu: ánh xạ đúng bible §4 và đúng khái niệm. Alerting theo triệu chứng được dạy đúng (trống đánh khi dân chờ, không phải khi một lò nóng).
- Anh Tuần "đi một vòng thấy sáng đèn" ↔ shallow health check: hình ảnh chính xác cho "còn trả lời ≠ khoẻ".

## Code
- Không có code; `trace_id`, `200 OK` chỉ là nhãn. Đạt.

## Hook & tiêu đề
- Được nội dung chứng minh: có. Không clickbait.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII
- [x] Checklist ẩn danh — không áp dụng
- [x] Checklist bảo mật — không áp dụng
- Anh Tuần, thầy Phúc, bà Hai đúng bible.

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 3

## Re-check (v2) — 2026-10-26

- **Script đã kiểm:** script.vi.md (v2) · VO 330 từ · timeline kết thúc 91s (chấp nhận, ~90s).
- Phương pháp: tải lại Google SRE Book ch. 6 (S4) và OpenTelemetry Observability primer (S1) bằng curl. Nguyên văn đã kiểm: S4 "The four golden signals of monitoring are latency, traffic, errors, and saturation. If you can only measure four metrics of your user-facing system, focus on these four."; Saturation "How "full" your service is."; "It focuses primarily on symptoms for paging, reserving cause-oriented heuristics to serve as aids to debugging problems."; "what’s broken, and why?". S1 "Observability lets you understand a system from the outside by letting you ask questions about that system…"; trace "records the path taken by a single request… as it propagates through multiple services".

| Lỗi vòng 1 | Trạng thái | Ghi chú |
|---|---|---|
| #5 thiếu "khả năng quan sát" (minor) | resolved | VO + on-screen nhịp 7. |
| #8 "số hiệu" dùng cho trace (minor) | resolved | Nhịp 5, 6, 9 và visual dùng "dải vải chàm buộc theo lá thư" — khớp bible §4 v2 (số hiệu chỉ cho idempotency key; dải vải = trace ID). |
| #9 "Nên đo bốn thứ" (minor) | resolved | "Ít nhất nên đo bốn thứ — bốn tín hiệu vàng" — đúng nghĩa "If you can only measure four metrics… focus on these four" (mức tối thiểu cho hệ thống phục vụ người dùng). "Đánh trống theo triệu chứng người dùng thấy — không phải chỉ vì một lò nóng" đúng "focuses primarily on symptoms for paging". |

**Lỗi mới:** không có trong script. **Ghi chú cho lead (ngoài phạm vi tập):** `series/dinh-sinh/outline.md` hàng 29 vẫn ghi "dán số hiệu theo một lá thư" — lệch với bible §4 v2 và script v2; nên sửa outline thành "buộc dải vải chàm theo một lá thư".

**Nhất quán:** anh Tuần (gậy tre, đèn lồng), thầy Phúc (bắt mạch, sổ) đúng bible; shallow check nối tập 2; teaser dẫn đúng tập 30.

**Verdict:** **passed** — 0 blocker · 0 major · 0 minor mới.

## Changelog script v2.1 — 2026-10-29

- Script v2.1: nhịp 7 "Trong phần mềm" → "Trong hệ thống" (câu dẫn cố định, bible §5). Chỉ đổi cụm cố định, không đổi khẳng định kỹ thuật; `gates.fact_check` giữ `passed`.
