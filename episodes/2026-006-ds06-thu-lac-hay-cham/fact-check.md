# Fact-check — 2026-006-ds06-thu-lac-hay-cham

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker
- **Ngày:** 2026-10-26
- **Kết quả:** passed

Cách đối chiếu: S1–S6 tải lại trực tiếp ngày 2026-10-26, so khớp **nguyên văn**. S2 (AWS Builders' Library) và S5 (Stripe blog) — vốn lấy qua công cụ tóm tắt — có đúng câu chữ đã trích.

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | Nhịp 1–5: quá giờ Ngọ; ba khả năng (lạc / xong mà tin về chậm / đang rèn dở) trông giống nhau; lệ biên nhận; bác Thiết cầm hai lá thư | VO + on-screen | ASSUMPTION | — | (hư cấu) | — | Ba khả năng đều có thật trong phần mềm (S1, S5). Bible: biên nhận đóng dấu = ack. |
| 2 | "…biên nhận là acknowledgement — gọi tắt là ack: bên nhận báo đã nhận, hoặc đã xử lý xong." | VO + on-screen nhịp 6 | FACT | S3, S4 | verified | — | S3: "the producer might expect the consumer to acknowledge the message and report the results"; "The consumer must report the message's processing status". Hai mức "đã nhận / đã xử lý" được nói rõ là khác nhau — tốt. |
| 3 | "Gửi lại khi chưa thấy ack là retry. Nhiều lỗi chỉ thoáng qua: thử lại sau một lúc thường được. Nhưng phải có giới hạn số lần." | VO + on-screen nhịp 7 | FACT | S1 | verified | — | S1: transient faults "are typically self-correcting … repeated after a suitable delay it's likely to be successful"; "after a predefined number of attempts, the application should treat the fault as an exception". |
| 4 | "Điều quan trọng: hết giờ không có nghĩa là thất bại. Request có thể đã xử lý xong, chỉ là câu trả lời bị mất." · ⚠ `timeout ≠ thất bại` | VO + on-screen nhịp 8 | FACT | S1, S2, S5 | verified | — | S2: "A timeout or failure doesn't necessarily mean that side effects haven't happened"; S1: "process the request successfully, but fail to send a response"; S5: "the connection break before the server can tell its client about it". **Sắc thái ⚠ của outline được xử lý đúng.** |
| 5 | "Cứ gửi lại tới khi có ack thì message tới nơi ít nhất một lần — at-least-once delivery. Đổi lại, nó có thể tới hai lần." | VO + on-screen nhịp 9 | FACT | S3, S4, S6 | verified | minor | S4: at-least-once "ensures that a message reaches a consumer even when failures occur, but also means that the broker can deliver the same message more than once". Nhưng câu "cứ gửi lại tới khi có ack" đặt ngay sau "phải có giới hạn số lần" (nhịp 7) — người xem có thể thắc mắc: hết lượt mà vẫn chưa có ack thì sao? Không sai, nhưng nên nối hai ý. **Sửa nhịp 7 (vế cuối):** "Nhưng phải có giới hạn số lần — hết lượt thì báo lỗi, không âm thầm bỏ." và giữ nhịp 9. |
| 6 | "Khác với làng ở chỗ: bác Thiết nhìn là biết hai lá thư giống nhau. Máy thì không. Không được thiết kế để nhận ra bản trùng, nó sẽ làm cả hai lần." | VO + on-screen nhịp 10 | FACT | S1, S3 | verified | — | S1: retries "could cause the operation to be executed more than once"; S3: "Duplicate processing can cause erroneous transactions, like duplicate orders or double billing". Có điều kiện "không được thiết kế…" nên chữ "sẽ" chấp nhận được. |
| 7 | "Im lặng không có nghĩa là thất bại. Nó chỉ có nghĩa là mình chưa biết." | cartouche nhịp 11 | OPINION (câu kết) | — | đúng | — | Khớp outline và ⚠. |
| 8 | "Nhưng rồi… bác Thiết nhận hai lá thư giống hệt nhau." / "Tập sau: Hai con dao cho một đơn hàng" | nhịp 12 | ASSUMPTION (teaser) | — | khớp | — | Khớp tập 7. |

## Ẩn dụ
- Dẫn tới hiểu đúng: im lặng sau timeout có nhiều nguyên nhân; ack + retry cho at-least-once, đổi lại có bản trùng; máy không tự nhận ra bản trùng. Đây là đúng thứ tự dẫn vào idempotency (tập 7).
- Sơ đồ `consumer → producer` cho ack: ở hệ thống có broker, ack thường đi từ consumer về **broker**; ack cấp ứng dụng về producer cũng có (S3). Ở mức khái niệm, chấp nhận. Không tính lỗi.
- ⚠ "hết giờ ≠ thất bại": **đạt**.

## Code
- Không có code.

## Hook & tiêu đề
- Có — "Thư đã tới… hay đã lạc?" được trả lời ở nhịp 3–4 và 8; tiêu đề khớp. VO ~289 âm tiết.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII
- [x] Checklist ẩn danh — không áp dụng
- [x] Checklist bảo mật — không áp dụng
- [x] Không bịa tục ngữ; nhân vật nhất quán bible.

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 1
- Gate: **passed**.

## Re-check (v2) — 2026-10-26

**Các lỗi vòng 1:**
- #5 (minor, nối ý giới hạn số lần với at-least-once) → **đã sửa.** Nhịp 7 thêm "hết lượt thì báo lỗi, không âm thầm bỏ". S1 (Azure Retry) hỗ trợ: "after a predefined number of attempts, the application should treat the fault as an exception".

**Lỗi mới:** không có. VO 301 âm tiết, kết thúc 91s.

**Nhất quán:** Mở đầu nối đúng tập 5 (giờ Ngọ). Teaser dẫn đúng sang tập 7. Biên nhận đóng dấu = ack, đúng bible §4.

**Verdict:** Blocker 0 · Major 0 · Minor 0 → **passed**.

## Re-check (v3) — 2026-10-27

**Thay đổi so với v2:** `git diff` script.vi.md chỉ có 1 hunk, nhịp 6: "Trong phần mềm, biên nhận là…" → "Trong hệ thống, biên nhận là…". Mọi dòng/nhịp khác (kể cả vế "hết lượt thì báo lỗi, không âm thầm bỏ" ở nhịp 7) giống v2 đã kiểm.

**Đánh giá:**
- Về sự thật: "ack" là khái niệm của hệ thống phân tán/messaging nói chung; "hệ thống" bao phủ đúng và rộng hơn "phần mềm". Định nghĩa ack (đã nhận / đã xử lý) vẫn được S3, S4 hỗ trợ như dòng #2. Không thành sai do đơn giản hoá.
- Về quy định series: bible §5 yêu cầu câu dẫn cố định "Trong hệ thống, …", cấm "Trong phần mềm" → v3 tuân thủ. Số âm tiết không đổi (2 → 2), thời lượng nhịp 6 không đổi.
- Nhãn FACT [S3][S4] vẫn đúng; không có số liệu/code/PII mới.
- Lưu ý ngoài phạm vi: `assets/audio/vo.vi/vo.json` đang modified, cần render lại/đồng bộ TTS với câu mới ở bước production (không phải lỗi nội dung).

**Lỗi mới:** không có.

**Verdict:** Blocker 0 · Major 0 · Minor 0 → **passed**.
