# Script (vi) — Mười bao gạo đi nửa đường

- **ID:** 2026-019-ds19-muoi-bao-gao-nua-duong
- **Series:** Chuyện làng Đình Sinh — tập 19/30 (xem `series/dinh-sinh/bible.md`)
- **Phiên bản:** v2.1
- **Số âm tiết (VO):** ~328 → **Ước lượng:** ~85–90s
- **Ý chính:** Ghi trong một cuốn sổ thì "hoặc xong hết, hoặc chưa gì"; ghi giữa hai cuốn sổ thì phải tính cả lúc đang nửa đường.

## Phương án hook
1. (Hình) Hai cuốn sổ mở cạnh nhau: bên trái "−10 bao", bên phải để trống; ở giữa, một chiếc xe bò gãy trục bên đường. VO: "Mười bao gạo… biến mất trên giấy."
2. "Sổ xóm Đông đã trừ. Sổ xóm Đoài chưa cộng. Vậy mười bao gạo đang ở đâu?"
3. "Không ai lấy trộm. Mười bao gạo chỉ đang… đi nửa đường."
**Chọn:** #1 — hình hai cuốn sổ lệch nhau tự đặt câu hỏi; được trả lời ở nhịp 5.

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–3s | Mười bao gạo… biến mất trên giấy. | **10 bao gạo — biến mất trên giấy** | Hai cuốn sổ: "Xóm Đông −10" · "Xóm Đoài —"; giữa là xe bò gãy trục, bao gạo vẫn nguyên trên xe. | ASSUMPTION |
| 2 | 3–10s | Làng Đình Sinh, năm ấy có năm nghìn người. Mỗi xóm một cuốn sổ. Xóm Đông thừa gạo, xóm Đoài thiếu. | Cartouche: **Làng Đình Sinh · 5.000 người** | Năm cuốn sổ xóm (từ tập 14); kho xóm Đông đầy, kho xóm Đoài vơi. | ASSUMPTION |
| 3 | 10–17s | Hồi chỉ có một cuốn sổ: trừ bên này, cộng bên kia, cùng một trang. Xong. | **Một cuốn sổ — ghi là xong** | Ông Lành viết một dòng: "Đông −10 · Đoài +10". | ASSUMPTION |
| 4 | 17–27s | Giờ là hai cuốn sổ. Xóm Đông trừ mười bao, xe lên đường. Giữa đường, xe gãy trục, phải quay về. Sổ xóm Đoài chưa cộng gì. | **Hai cuốn sổ — hai lần ghi** | Xe bò rời xóm Đông; khung sau xe nghiêng bên bờ ruộng, bánh gãy trục, bao gạo vẫn nguyên trên xe. | ASSUMPTION |
| 5 | 27–34s | Ai tra sổ lúc ấy cũng thấy hụt mười bao. Gạo không mất — sổ chỉ đang ghi dở. | **Không mất gạo — sổ ghi dở** | Bà Hai cộng hai sổ, nhíu mày; con số tổng "−10" đỏ son. | ASSUMPTION |
| 6 | 34–44s | Cách một: chia từng bước, bước nào cũng có cách gỡ. Xóm Đoài không nhận được thì gạo quay về, xóm Đông ghi thêm dòng "hoàn mười bao". | **Cách 1: từng bước · có cách gỡ** | Sổ xóm Đông: dòng "−10", rồi dòng mới "+10 (hoàn)" — không gạch dòng cũ. | ASSUMPTION |
| 7 | 44–54s | Cách hai: hai sổ cùng viết bút chì "giữ chỗ", chờ chú Tào hô "ghi" thì cùng tô mực. Chắc hơn, nhưng chậm — chú Tào vắng thì cả hai sổ treo đó. | **Cách 2: cùng giữ chỗ — chờ một tiếng hô** · *cái giá: chậm, người hô vắng thì treo* | Hai người giữ sổ cầm bút chì, cùng nhìn về chú Tào; khung sau ghế chú Tào trống, hai dòng bút chì mờ chờ mãi. | ASSUMPTION |
| 8 | 54–60s | *(tiếng mõ)* Trong hệ thống, đây là **distributed transaction** — một lần ghi trải qua nhiều database. | **DISTRIBUTED TRANSACTION** | Mặt sau tờ giấy: hai ô "Database A" (sổ xóm Đông) và "Database B" (sổ xóm Đoài), mũi tên nối giữa. | FACT [S1] |
| 9 | 60–66s | Trong một database, transaction có **atomicity**: hoặc mọi thao tác thành công, hoặc không gì cả. Qua nhiều database, điều đó không tự có. | `atomicity` · tất cả hoặc không gì | Một ô database khoá kín hai thao tác; hai ô tách rời thì ổ khoá vỡ đôi. | FACT [S1] |
| 10 | 66–74s | Cách một là **saga**: chuỗi giao dịch nhỏ, mỗi bước có **compensating action** để gỡ. Nhưng gỡ là ghi thêm, không phải xoá sạch. Và lúc đang dở, người khác vẫn thấy. | `saga` · `compensating action` · ⚠ trạng thái dở dang bị nhìn thấy | Ba ô bước nối nhau, mỗi ô có mũi tên ngược màu đỏ son; một con mắt nhìn vào ô giữa. | FACT [S1][S2][S3] |
| 11 | 74–80s | Cách hai là **two-phase commit**: các bên chuẩn bị, giữ khoá, chờ lệnh điều phối. Điều phối hỏng lúc các bên đang giữ chỗ, cả nhóm bị treo. | `two-phase commit (2PC)` · prepare → commit · coordinator hỏng giữa chừng = treo | Hai ô cùng giơ tay "sẵn sàng"; ô "Coordinator" (biểu tượng chú Tào) tắt đèn, hai ô đứng im. | FACT [S4][S5] |
| 12 | 80–85s | Khác với làng ở chỗ: xe gãy thì ai cũng thấy. Trên mạng, thường không biết bước kia hỏng hay chỉ chậm — nên mỗi bước phải làm lại được mà không trùng. | **Khác với làng:** không thấy xe gãy — chỉ thấy im lặng | Biểu tượng xe bò mờ trong sương; cạnh đó là dấu số hiệu đơn (từ tập 7). | FACT [S3] |
| 13 | 85–90s | Trong một cuốn sổ, ghi là xong. Giữa hai cuốn sổ, phải tính cả lúc đang đi nửa đường. | Cartouche đỏ son: *"Trong một cuốn sổ, ghi là xong. Giữa hai cuốn sổ, phải tính cả lúc đang đi nửa đường."* | Mặt trước tờ tranh: xe bò đi tiếp, hai sổ đều có dòng ghi; dấu đỏ góc tranh. | OPINION (câu kết của series, đúng về kỹ thuật) |
| 14 | 90–93s | Nhưng rồi… lò rèn bác Thiết nhận làm đủ mọi thứ. | **Tập sau:** Lò rèn làm đủ thứ | Lò rèn đỏ lửa; dao, cuốc, nồi, bản lề chất đầy quanh bác Thiết. | ASSUMPTION |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` (hư cấu / minh hoạ)

## Code trên màn hình
Không có code. Thuật ngữ trên màn hình: `distributed transaction`, `atomicity`, `saga`, `compensating action`, `two-phase commit (2PC)`, `prepare`, `commit`, `coordinator`.

## Takeaway (1 câu)
Khi một việc ghi trải qua nhiều nơi, không còn "hoặc tất cả, hoặc không gì" miễn phí: saga thì phải viết bước gỡ và chấp nhận trạng thái dở dang bị nhìn thấy; 2PC thì phải chờ và có thể treo khi bên điều phối hỏng.

## Ghi chú cho fact-checker
- Mốc 5.000 người, "mười bao" là **minh hoạ**.
- (v2) Truyện dùng "xe gãy trục, phải quay về" thay cho "xe lật": gạo **không** mất thật (khớp câu "Gạo không mất — sổ chỉ đang ghi dở"), và bước gỡ "gạo quay về, xóm Đông ghi hoàn mười bao" mới đúng với hiện thực.
- Tập này có nhiều thuật ngữ hơn chuẩn (distributed transaction + atomicity + saga + 2PC) vì outline yêu cầu so sánh hai cách; `atomicity` chỉ nhắc lại nghĩa "hoặc tất cả hoặc không gì".
- ⚠ Sắc thái bắt buộc: saga **không** cho isolation như một ACID transaction. Nhịp 10 nói "lúc đang dở, người khác vẫn thấy" — S1: "there's no built-in isolation across services", ví dụ "Dirty reads"; S2: "Lack of isolation (the “I” in ACID)". Trong truyện, nhịp 5 (bà Hai cộng hai sổ thấy hụt) chính là hình ảnh trạng thái trung gian bị nhìn thấy.
- Nhịp 10: "gỡ là ghi thêm, không phải xoá sạch" — S3: "A compensating transaction doesn't necessarily return the system data to its state at the start of the original operation"; S1: "Data can't be rolled back because saga participants commit changes". Hình dòng "+10 (hoàn)" (không gạch dòng cũ) minh hoạ đúng ý này. Compensating action cũng có thể thất bại (S1, S3) — không nói trên video vì giới hạn thời lượng.
- Nhịp 11: S4 (Gray & Lamport): "The classic Two-Phase Commit protocol blocks if the coordinator fails". (v2) VO nói rõ thời điểm: treo xảy ra khi coordinator hỏng **lúc các bên đã chuẩn bị (đang giữ chỗ)** và chưa nhận quyết định; trước khi chuẩn bị, một bên vẫn có thể tự huỷ. "Giữ khoá" — S5 (PostgreSQL): transaction đã prepare "continues to hold whatever locks it held". Trong truyện "viết bút chì giữ chỗ" = phase 1 (prepare), "tô mực" = phase 2 (commit). Không nói 2PC "không bao giờ dùng"; S2 chỉ nói trong bối cảnh microservices "2PC is not an option", S1 nói 2PC thường kém phù hợp giữa nhiều dịch vụ độc lập. Không nói về các biến thể chống treo (Paxos Commit trong S4).
- Nhịp 12: S3: "A step might not fail immediately but instead get blocked. You might need to implement a timeout mechanism"; "design each step as an idempotent command". Gợi lại tập 5–7 (giờ hẹn, số hiệu đơn) bằng hình.
- Chú Tào làm "người hô" (coordinator) chỉ là lựa chọn kể chuyện; bible ghi chú Tào "hay quên" — hợp với hình ảnh vắng mặt.

## Lịch sử sửa
- **v2 (2026-10-26)** — theo `fact-check.md`:
  - minor #1: "xe lật, bao gạo vương vãi" → "xe gãy trục, phải quay về" (bao gạo vẫn nguyên) ở phương án hook, nhịp 1, 4, 12; nhịp 6 thêm "gạo quay về" trước khi xóm Đông ghi hoàn.
  - Rút gọn nhịp 5, 6, 8, 11 để giữ VO ≤ ~330 âm tiết.
  - minor #8: nhịp 11 nói chính xác điều kiện treo của 2PC — "Điều phối hỏng lúc các bên đang giữ chỗ, cả nhóm bị treo"; on-screen "coordinator hỏng giữa chừng = treo".
- **v2.1 (2026-10-29)** — nhịp 8: "Trong phần mềm" → "Trong hệ thống" theo bible §5 (câu dẫn cố định). Chỉ đổi cách dẫn, không đổi khẳng định kỹ thuật. Tạo lại VO (thêm nhịp outro).
