# Fact-check — 2026-019-ds19-muoi-bao-gao-nua-duong

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker
- **Ngày:** 2026-10-26
- **Kết quả:** passed

Đã mở lại trực tiếp: S1 (Azure Saga pattern), S2 (microservices.io Saga), S3 (Azure Compensating Transaction), S4 (Gray & Lamport, arXiv cs/0408036 — tóm tắt), S5 (PostgreSQL 18 PREPARE TRANSACTION). Trích dẫn khớp nguyên văn. Lưu ý nhỏ: câu "S1 nói 2PC thường kém phù hợp giữa nhiều dịch vụ độc lập" trong ghi chú của script là diễn giải; câu gốc trong S1 viết khá lủng củng. Ý này không lên video nên không ảnh hưởng.

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | Nhịp 1–5: hai sổ xóm, xe lật, "làng hụt mười bao", "Gạo không mất — sổ chỉ đang ghi dở" | VO/on-screen | ASSUMPTION | — | hư cấu, có nhãn. Hình "xe lật, bao gạo vương vãi" dễ làm người xem hiểu là **gạo thật bị mất**, trái với câu "Gạo không mất". Sau đó bước gỡ ("xóm Đông ghi hoàn mười bao") chỉ đúng nếu gạo được đưa về kho xóm Đông, mà truyện không nói điều này. | minor | Đổi "xe lật" thành "xe gãy trục" ở nhịp 1, 4 và 12 (VO: "Giữa đường, xe gãy trục, phải quay về."; visual: xe nghiêng bên bờ ruộng, bao gạo vẫn nguyên trên xe). Ở nhịp 6 thêm vế: "Xóm Đoài không nhận được thì gạo quay về, xóm Đông ghi thêm dòng 'hoàn mười bao'." |
| 2 | "distributed transaction — một việc ghi trải qua nhiều nơi lưu dữ liệu" | VO 8 | FACT | S1 | verified | — | — |
| 3 | "Trong một database, transaction có atomicity: hoặc mọi thao tác thành công, hoặc không gì cả. Qua nhiều database, điều đó không tự có." | VO 9 | FACT | S1 ("Atomicity: All operations succeed or no operations succeed"; "In a single service, transactions follow ACID … within a single database"; "ACID aren't directly applicable to multiple independently managed data stores") | verified | — | — |
| 4 | "saga: chuỗi giao dịch nhỏ, mỗi bước có compensating action để gỡ" | VO 10 | FACT | S1 ("sequence of local transactions"; "compensating transactions to reverse the changes"), S2 | verified | — | — |
| 5 | "gỡ là ghi thêm, không phải xoá sạch" | VO 10 | FACT | S1 ("Data can't be rolled back because saga participants commit changes"), S3 ("doesn't necessarily return the system data to its state at the start") | verified | — | — |
| 6 | "lúc đang dở, người khác vẫn thấy" (saga không cho isolation) | VO/on-screen 10 | FACT | S1 ("no built-in isolation across services"; "Dirty reads"), S2 ("Lack of isolation (the 'I' in ACID)"), S3 | verified. Sắc thái ⚠ "saga không cho ACID isolation" đã được nói ra, và nhịp 5 có hình minh hoạ. | — | — |
| 7 | "two-phase commit: các bên chuẩn bị, giữ khoá, chờ một bên điều phối" | VO 11 | FACT | S5 ("prepares the current transaction for two-phase commit"; "continues to hold whatever locks it held") | verified | — | — |
| 8 | "Bên điều phối hỏng thì cả nhóm bị treo." / on-screen "coordinator hỏng = treo" | VO/on-screen 11 | FACT | S4 ("The classic Two-Phase Commit protocol blocks if the coordinator fails") | verified (khớp nguyên văn S4). Sắc thái: việc treo xảy ra khi các bên **đã chuẩn bị** (đang giữ chỗ) và chưa nhận được quyết định; trước bước đó, một bên vẫn có thể tự huỷ. Truyện (nhịp 7) đã minh hoạ đúng thời điểm này. | minor | Đổi VO thành: "Bên điều phối hỏng lúc các bên đang giữ chỗ thì cả nhóm bị treo." — on-screen: "coordinator hỏng giữa chừng = treo". |
| 9 | "Trên mạng, thường không biết bước kia hỏng hay chỉ chậm — nên mỗi bước phải làm lại được mà không trùng." | VO 12 | FACT | S3 ("might not fail immediately but instead get blocked … timeout"; "design each step as an idempotent command") | verified | — | — |
| 10 | Câu kết "Trong một cuốn sổ, ghi là xong. Giữa hai cuốn sổ, phải tính cả lúc đang đi nửa đường." | cartouche 13 | OPINION | S1, S3 | đúng về kỹ thuật | — | — |
| 11 | Teaser "lò rèn bác Thiết nhận làm đủ mọi thứ" → "Lò rèn làm đủ thứ" | 14 | ASSUMPTION | outline #20 | khớp tập 20 | — | — |

## Ẩn dụ
- Cách 1 (từng bước, ghi dòng hoàn chứ không gạch dòng cũ) = saga và compensating action: đúng, kể cả ý "gỡ là ghi thêm". Cách 2 (bút chì giữ chỗ, chờ tiếng hô rồi tô mực) = prepare/commit: đúng; "người hô vắng thì treo" đúng với điểm yếu chặn (blocking) của 2PC.
- Câu chuyện không dẫn tới hiểu sai rằng saga "giống transaction". Video có nói rõ trạng thái dở dang bị người khác nhìn thấy.
- Điểm cần làm chặt: hình xe lật làm đổ gạo (#1).

## Code
- Không có code.

## Hook & tiêu đề
- Được nội dung chứng minh: có (nhịp 4–5 giải thích "biến mất trên giấy").

## Nhất quán series
- Ông Lành xuất hiện ở đoạn hồi tưởng (nhịp 3), hợp lý. Chú Tào làm người điều phối hợp với tính "hay quên" trong bible. Sổ từng xóm khớp tập 14. Gợi lại tập 5–7 bằng hình (số hiệu đơn). Không có tục ngữ bịa.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII
- [x] Checklist ẩn danh — không áp dụng
- [x] Checklist bảo mật — không áp dụng

## Ghi chú biên tập (không tính là lỗi)
- Mật độ thuật ngữ cao (distributed transaction, atomicity, saga, compensating action, 2PC, prepare/commit, coordinator). Có thể bỏ `prepare → commit` và `coordinator` khỏi on-screen, chỉ giữ hình.

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 2

## Re-check (v2) — 2026-10-26

**Các lỗi vòng 1:**
- #1 (minor, "xe lật" trái với "gạo không mất") → **đã sửa.** Hook, nhịp 1, 4, 12 đổi thành "xe gãy trục, phải quay về", bao gạo vẫn nguyên. Nhịp 6 thêm "gạo quay về", nên bước ghi hoàn giờ khớp với truyện.
- #8 (minor, điều kiện treo của 2PC) → **đã sửa** ("Điều phối hỏng lúc các bên đang giữ chỗ, cả nhóm bị treo"). Khớp S4 (Gray & Lamport: "blocks if the coordinator fails") và đúng thời điểm sau prepare.

**Lỗi mới:**
- N1 · minor · Thời lượng: bảng thời gian kết thúc ở 93s, header ghi "~85–90s". VO 328 âm tiết. Sửa: bấm giờ. Nếu vượt thì rút nhịp 2 (bỏ "Xóm Đông thừa gạo, xóm Đoài thiếu." và để hình kể).

Nhịp 8 VO đổi thành "một lần ghi trải qua nhiều database": vẫn khớp S1, không có lỗi.

**Nhất quán:** Hook khớp teaser tập 18. Teaser dẫn đúng sang tập 20. Số hiệu đơn (tập 7) dùng đúng nghĩa idempotency key.

**Verdict:** Blocker 0 · Major 0 · Minor 1 → **passed**.

- **Changelog (2026-10-29):** script v2 → v2.1 chỉ đổi cụm cố định nhịp 8 "Trong phần mềm" → "Trong hệ thống" (bible §5). Không đổi khẳng định kỹ thuật, gate `fact_check` giữ `passed`.
