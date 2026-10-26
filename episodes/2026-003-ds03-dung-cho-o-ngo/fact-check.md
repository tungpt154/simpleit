# Fact-check — 2026-003-ds03-dung-cho-o-ngo

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker
- **Ngày:** 2026-10-26
- **Kết quả:** passed

Cách đối chiếu: S1–S4 (Azure Architecture Center) tải lại trực tiếp ngày 2026-10-26, so khớp **nguyên văn** — mọi câu trích đều có thật.

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | Nhịp 1–6: người đưa tin đứng chờ trả lời; bác Thiết dở mẻ sắt; hòm thư mỗi nhà | VO + on-screen | ASSUMPTION | — | (hư cấu) | — | Nhất quán với tập 2 (bàn phân thư) và bible (hòm thư = message queue). |
| 2 | "…đứng chờ ở ngõ là gọi synchronous — đồng bộ: bên gọi phải chờ việc xong rồi mới đi tiếp." | VO + on-screen nhịp 7 | FACT | S3, S4 | verified | — | S3: "the application logic must wait for each task to complete before it continues" (câu này nằm trong mục "khi nào không nên dùng pattern", nhưng mô tả đúng nghĩa đồng bộ); S4: "synchronous request-reply". |
| 3 | "Trong lúc chờ, bên gọi bị chặn — blocking — không làm được việc khác." | VO + on-screen nhịp 8 | FACT | S1, S3 | partially | minor | Câu nói như thể mọi lời gọi đồng bộ đều chặn bên gọi; chính nhịp 12 lại nói máy có thể chờ mà vẫn làm việc khác (S4: "synchronous API call in a nonblocking way"). Trong cùng tập đã gỡ, nên không phải major, nhưng nên viết có điều kiện ngay từ đầu. **Sửa:** "Nếu chờ kiểu đứng im như Cam, bên gọi bị chặn — blocking — không làm được việc khác." |
| 4 | "Hòm thư là message queue — hàng đợi tin nhắn. Bên gửi bỏ message vào rồi đi tiếp. Hàng đợi giữ nó tới khi bên nhận lấy ra. Đó là asynchronous — bất đồng bộ." | VO + on-screen nhịp 9 | FACT | S1, S2 | verified | — | S2: "The queue acts as a buffer and stores the message until the service retrieves it"; S1: "it shouldn't have to wait until the consumer completes the operation". |
| 5 | "Hai bên không cần sẵn sàng cùng lúc — gọi là decoupling, tách rời. Bác Thiết bận, thư vẫn nằm chờ trong hòm." | VO + on-screen nhịp 10 | FACT | S1 | verified | — | S1: "A message broker provides temporal decoupling. The producer and consumer don't have to run concurrently." |
| 6 | "Cái giá: hàng đợi chỉ chuyển tin một chiều. Muốn biết kết quả, phải có đường trả lời riêng." | VO + on-screen nhịp 11 | FACT | S2, S4 | verified | — | S2: "Message queues are a one-way communication mechanism. If a task expects a reply … implement a mechanism"; S4: "extra complexity when the client requires success notification". |
| 7 | "Khác với làng ở chỗ: máy có thể gửi đi, rồi làm việc khác trong lúc đợi trả lời — không phải đứng không như Cam." | VO + on-screen nhịp 12 | FACT | S4 | verified | — | S4: "Application code can make a synchronous API call in a nonblocking way". Diễn đạt "có thể" — đúng mức. |
| 8 | "Đứng chờ không làm việc xong nhanh hơn. Nó chỉ làm người chờ không làm được việc gì khác." | VO + cartouche nhịp 13 | OPINION (câu kết) | — | đúng | — | Nói về "đứng chờ" (blocking), không phải mọi lời gọi đồng bộ — đúng. Không hứa async làm từng việc nhanh hơn — đúng. |
| 9 | "Nhưng rồi… hòm thư nhà kho lương bắt đầu tràn." / "Tập sau: Hòm thư tràn" | nhịp 14 | ASSUMPTION (teaser) | — | khớp | — | Khớp tập 4; chú Tào ở kho lương đúng bible. |

## Ẩn dụ
- Dẫn tới hiểu đúng: async qua hàng đợi giải phóng bên gửi và cho phép bên nhận làm khi rảnh; cái giá (không biết kết quả ngay, phải có đường trả lời) được nói rõ.
- Lưu ý mapping: theo bible, người đưa tin = worker/kết nối mang request; "Cam đứng chờ" = tài nguyên của bên gọi bị giữ trong lời gọi đồng bộ — hợp lý.
- Nhịp 12 làm đúng việc của "Khác với làng": tách synchronous khỏi blocking. Chỉ cần làm nhịp 8 khớp với nó (#3).

## Code
- Không có code.

## Hook & tiêu đề
- Có — hook "Cả năm đang đứng chờ trước cửa nhà người khác" chứng minh ở nhịp 4–5; tiêu đề khớp. VO ~325 âm tiết.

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
- #3 (minor, nhịp 8 nói như thể mọi lời gọi đồng bộ đều chặn) → **đã sửa.** VO giờ có điều kiện: "Nếu chờ kiểu đứng im như Cam, bên gọi bị chặn — blocking…". Đã khớp với nhịp 12 (S4: "synchronous API call in a nonblocking way").

**Lỗi mới:** không có. VO 331 âm tiết, kết thúc 92s.

**Nhất quán:** Tập 1 (v2) giờ chỉ nói "đồng bộ = đợi xong mới làm tiếp", còn tập 3 tách riêng ý blocking. Chuỗi giữa hai tập đã liền mạch. Teaser dẫn đúng sang tập 4 (hòm thư kho lương, chú Tào).

**Verdict:** Blocker 0 · Major 0 · Minor 0 → **passed**.

## Re-check (v3) — 2026-10-26

**Thay đổi so với v2:** chỉ nhịp 7, "Trong phần mềm, đứng chờ ở ngõ là gọi synchronous…" → "Trong hệ thống, đứng chờ ở ngõ là gọi synchronous…" (script.vi.md dòng 25; khớp "Lịch sử sửa" v3). Đã đọc lại toàn bộ script v3: nhịp 1–6, 8–14 (VO, on-screen, nhãn) giữ nguyên đúng phần đã kiểm ở v2, gồm nhịp 8 dạng có điều kiện. Không có thay đổi nào khác.

**Nhịp 7:** phần còn lại của câu không đổi: "…là gọi **synchronous** — đồng bộ: bên gọi phải chờ việc xong rồi mới đi tiếp." Từ "hệ thống" vẫn đúng với S3 ("the application logic must wait for each task to complete before it continues") và S4 ("synchronous request-reply"): cả hai mô tả bên gọi (client/application) chờ việc xong rồi mới đi tiếp, nghĩa này áp dụng cho mọi hệ thống phân tán/dịch vụ, rộng hơn "phần mềm" nhưng không sai. Nhãn FACT [S3][S4] giữ nguyên. Không làm lệch nhịp 8 và 12 (vẫn tách synchronous khỏi blocking).

**Lỗi mới:** không có. Blocker 0 · Major 0 · Minor 0 → **passed**.

**Việc còn lại (ngoài phạm vi fact-check):** `beat_07.wav` phải tạo lại và dựng lại để VO/sub khớp "hệ thống" (qa.md đang `failed` vì lệch này).
