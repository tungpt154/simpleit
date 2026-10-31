# Fact-check — 2026-024-ds24-mot-phuong-giu-het-nguoi

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-10-26
- **Kết quả:** passed

Phương pháp: tải lại toàn văn S1 (Azure Bulkhead) và S2 (Azure Circuit Breaker), so khớp nguyên văn. Mọi câu trích trong `research/sources.md` đều có trong nguồn.

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Hai mươi người khuân vác… mà kho gạo không còn ai." | Hook nhịp 1 | ASSUMPTION | — | Nhịp 5 chứng minh | — | — |
| 2 | 7.500 người; đội 20 người dùng chung; lò than chậm, người sang là đứng chờ; trưa 20/20 kẹt | Nhịp 2–5 | ASSUMPTION | — | Hư cấu; mô tả đúng cơ chế cạn pool dùng chung | — | — |
| 3 | Chia 6 · 8 · 6; như vách ngăn khoang thuyền; cái giá: lúc rảnh nhóm này không mượn được nhóm kia | Nhịp 6 | ASSUMPTION | — | Có cái giá (bible §7.3); chia theo **đích gọi** (than/kho/rèn) đúng với ví dụ "connection pool for each service" của S1 | — | — |
| 4 | Bulkhead — vách ngăn | Nhịp 7 | FACT | S1 | verified ("named after the sectioned partitions (bulkheads) of a ship's hull… only the damaged section fills with water") | — | — |
| 5 | Bên gọi giữ kết nối trong connection pool khi chờ dịch vụ chậm; pool cạn thì dịch vụ khác cũng không gọi được | Nhịp 8 | FACT | S1 | verified ("connection pool might be exhausted… can't send requests to any other services") | — | — |
| 6 | Chia tài nguyên thành pool riêng, mỗi dịch vụ một pool; hỏng thì chỉ cạn pool của nó | Nhịp 9 | FACT | S1 | verified ("assigned a connection pool for each service… only affects the connection pool assigned for that service") | — | — |
| 7 | "Cái giá: dùng tài nguyên kém hiệu quả hơn, và thêm việc phải quản lý." | Nhịp 10 | FACT | S1 | verified ("Less efficient use of resources"; "overhead in terms of cost, performance, and manageability") | — | — |
| 8 | "Bulkhead thường đi cùng circuit breaker." | Nhịp 10 | FACT | S1 | partially — S1 chỉ **khuyến nghị** "consider combining bulkheads with retry, circuit breaker, and throttling patterns"; không có dữ kiện về tần suất ("thường") | minor | "Bulkhead nên dùng cùng circuit breaker." hoặc "Bulkhead hay được kết hợp với circuit breaker." |
| 9 | Vách ngăn nhiều cỡ: nhóm luồng riêng, tiến trình, container, máy riêng | Nhịp 11 | FACT | S1 | verified ("processes, thread pools, and semaphores"; "separate virtual machines, containers, or processes") | — | — |
| 10 | "Cách ly càng chắc, chi phí càng cao." | Nhịp 11 | FACT | S1 | partially — S1 chỉ nói phải cân nhắc mức cách ly và overhead; câu script là quy luật tuyệt đối không có nguồn trực tiếp (bible §7.4) | minor | "Cách ly càng chắc thì thường càng tốn kém." |
| 11 | "Dùng chung thì tiết kiệm. Nhưng khi hỏng thì cũng hỏng chung." | Câu kết | OPINION | — | Đúng về kỹ thuật | — | — |
| 12 | "Nhưng rồi… chợ phiên cuối năm, khách mười làng kéo đến." | Teaser | ASSUMPTION | — | Khớp outline tập 25 | — | — |

## Ẩn dụ
- Đội khuân vác dùng chung ↔ pool tài nguyên dùng chung: chính xác. Chia nhóm theo nơi cần gọi ↔ một pool cho mỗi dependency: chính xác.
- Cái giá (nhóm rảnh không giúp được nhóm bận) đúng với "less efficient use of resources" — người xem hiểu được trade-off.
- Nhịp "Khác với làng" (nhiều cỡ vách) là mở rộng hơn là chỉ ra chỗ ẩn dụ gãy, nhưng vẫn đúng và không gây hiểu sai — chấp nhận.
- Hình cầu dao tập 23 ở nhịp 5 nối đúng sang ý S2 (breaker không giải phóng tài nguyên đã bị giữ trước lúc ngắt).

## Code
- Không có code trên màn hình.

## Hook & tiêu đề
- Được nội dung chứng minh: có. Không clickbait.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII
- [x] Checklist ẩn danh — không áp dụng
- [x] Checklist bảo mật — không áp dụng
- Nhân vật (chú Tào, bà Hai, bác Thiết) đúng bible; "vách ngăn (bulkhead)" khớp glossary.

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 2

## Re-check (v2) — 2026-10-26

- **Script đã kiểm:** script.vi.md (v2) · VO 325 từ · timeline kết thúc 91s (chấp nhận, ~90s).
- Phương pháp: tải lại Azure Bulkhead pattern (S1) bằng curl. Nguyên văn đã kiểm: "To provide more sophisticated fault handling, consider combining bulkheads with retry, circuit breaker, and throttling patterns."; "consider the level of isolation offered by the technology and the overhead in terms of cost, performance, and manageability"; "Less efficient use of resources might not be acceptable in the project."

| Lỗi vòng 1 | Trạng thái | Ghi chú |
|---|---|---|
| #8 "thường đi cùng circuit breaker" (minor) | resolved | "Bulkhead nên dùng cùng circuit breaker" — đúng tinh thần khuyến nghị "consider combining". |
| #10 "cách ly càng chắc, chi phí càng cao" (minor) | resolved | "Cách ly càng chắc thì thường càng tốn kém" — không còn tuyệt đối hoá. |

**Lỗi mới:** không có. (Quan sát, không tính lỗi: đội 20 người chia cho phường than, kho gạo, phường rèn; phường nồi và sửa xe không có nhóm — chấp nhận như minh hoạ, vì tập không nói đây là toàn bộ các phường.)

**Nhất quán:** teaser tập 23 dẫn đúng hook; hình cầu dao "TẠM HẾT" của tập 23 xuất hiện đúng; teaser dẫn đúng tập 25. Chú Tào, bà Hai, bác Thiết đúng bible.

**Verdict:** **passed** — 0 blocker · 0 major · 0 minor mới.

## Changelog script v2.1 — 2026-10-29
- Script v2 → v2.1: nhịp 7 "Trong phần mềm" → "Trong hệ thống" (câu dẫn cố định, bible §5). Chỉ đổi cụm cố định, không đổi khẳng định kỹ thuật; `gates.fact_check` giữ `passed`.
