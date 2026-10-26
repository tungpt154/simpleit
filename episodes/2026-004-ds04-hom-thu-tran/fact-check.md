# Fact-check — 2026-004-ds04-hom-thu-tran

- **Script đã kiểm:** script.vi.md (v1; re-check v2, v3)
- **Người/agent kiểm:** fact-checker
- **Ngày:** 2026-10-26
- **Kết quả:** passed

Cách đối chiếu: S1–S4 tải lại trực tiếp ngày 2026-10-26, so khớp **nguyên văn**. S2 (AWS Builders' Library, bản builder.aws.com) và S3 (Google SRE) — vốn lấy qua công cụ tóm tắt — đều có đúng câu chữ đã trích. Riêng ý "nhắc khái niệm backpressure" của S2: trang có mục "Sending backpressure upstream … many of our systems automatically start rejecting work more aggressively in the producer" — hỗ trợ trực tiếp.

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | Nhịp 1–6: hòm kho lương tràn; ngày thường → giáp hạt → phiên chợ; biển "khoan đã"; thêm hai người đọc | VO + on-screen | ASSUMPTION | — | (hư cấu) | minor | Visual nhịp 2: "chú Tào … **đeo kính** lật thư" — kính là dấu hiệu nhận biết của **ông Lành** (bible §3); chú Tào là "bận rộn, hay quên". **Sửa visual:** bỏ kính, ví dụ "chú Tào gãi đầu, lật thư vội". |
| 2 | "Trong phần mềm, hòm thư là hàng đợi. Thư dồn trong hòm là queue backlog — phần việc tồn đọng." | VO + on-screen nhịp 7 | FACT | S1, S2 | verified | — | S2: "the message debt can accumulate into a large backlog". |
| 3 | "Hàng đợi chỉ là chỗ chờ. Nếu việc đến nhanh hơn việc được xử lý mãi, backlog cứ dài ra, và thời gian chờ tăng theo." · `arrival rate > processing rate` | VO + on-screen nhịp 8 | FACT | S1, S2 | verified | — | S1: "If your average producer rate exceeds the consumer rate, the queue continues to grow and latency increases"; S2: "arrival rate to exceed the processing rate". Có chữ "mãi" (= kéo dài) nên không hiểu nhầm cho đợt dồn ngắn. |
| 4 | "Hòm có giới hạn là bounded queue: đầy thì từ chối việc mới, thay vì để tồn đọng mãi." | VO + on-screen nhịp 9 | FACT | S3 | partially | minor | S3 viết "**Usually**, if the queue is full, the server will reject new requests." Bounded queue chỉ là hàng đợi có giới hạn; khi đầy có thể từ chối, bắt bên gửi chờ, hoặc bỏ việc cũ. **Sửa:** "Hòm có giới hạn là bounded queue: đầy thì thường từ chối việc mới, thay vì để tồn đọng mãi." |
| 5 | "Biển 'khoan đã' là backpressure: bên nhận đẩy ngược lại, để bên gửi chậm lại hoặc bị từ chối bớt." | VO + on-screen nhịp 10 | FACT | S1, S2 | verified | — | S2: "Sending backpressure upstream … start rejecting work more aggressively in the producer"; S1: "shed work at the producer". Ghi chú đã nêu S2: "Backpressure is not suitable for all systems" — video không nói đây là cách duy nhất. Đạt. |
| 6 | "Người gửi là producer, người đọc là consumer. Thêm consumer cùng đọc một hàng đợi thì xử lý nhanh hơn — miễn là chỗ phía sau chịu nổi." | VO + on-screen nhịp 11 | FACT | S1, S4 | verified | — | S4: "Enable multiple concurrent consumers to process messages received on the same messaging channel"; S1: "Autoscaling without bounding consumers' aggregate downstream rate only moves the overload to downstream dependencies." Sắc thái được giữ. |
| 7 | "Khác với làng ở chỗ: hàng đợi trong máy không ướt mưa. Nhưng nếu không được lưu bền, máy sập vẫn có thể làm mất message." | VO + on-screen nhịp 12 | FACT | S1 | verified | — | S1: "If the broker doesn't persist messages to durable storage, a crash or capacity limit can cause enqueued data to be lost". |
| 8 | Nhịp 6: "Cái giá: người gửi phải chậm lại." | VO nhịp 6 | ASSUMPTION/FACT gián tiếp | S1 | đúng nhưng thiếu | minor | Giải pháp có hai phần (giới hạn hòm + thêm người đọc) nhưng chỉ nói giá của phần đầu. Bible §7.3: mọi giải pháp đều có giá. **Đề xuất (tuỳ chọn, nếu còn thời lượng):** "Cái giá: người gửi phải chậm lại, và kho tốn thêm người." |
| 9 | "Hòm thư không làm việc thay ai. Nó chỉ cho việc một chỗ để chờ." | cartouche nhịp 13 | OPINION (câu kết) | — | đúng | — | Đúng sắc thái hàng đợi chỉ làm phẳng đợt dồn. |
| 10 | "Nhưng rồi… Cam đi xóm Bến, trời tối mà chưa về." / "Tập sau: Chờ đến bao giờ?" | nhịp 14 | ASSUMPTION (teaser) | — | khớp | — | Khớp tập 5 (Cam kẹt ở bến đò khi đi lò rèn xóm Bến). |

## Ẩn dụ
- Dẫn tới hiểu đúng: hàng đợi không tăng sức xử lý; khi việc đến lâu dài nhanh hơn việc đi, phải giới hạn, đẩy ngược, hoặc thêm người — và thêm người chỉ giúp nếu phía sau chịu nổi. Không có tuyệt đối hoá sai ngoài #4.

## Code
- Không có code. `arrival rate > processing rate` là ký hiệu khái niệm, khớp S2.

## Hook & tiêu đề
- Có — hook "Hòm thư kho lương đầy ứ. Thư rơi xuống đất, ướt mưa." chứng minh ở nhịp 5; tiêu đề khớp. VO ~320 âm tiết.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII
- [x] Checklist ẩn danh — không áp dụng
- [x] Checklist bảo mật — không áp dụng
- [x] Không bịa tục ngữ.

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 3
- Gate: **passed**.

## Re-check (v2) — 2026-10-26

Tự mở lại S3 (Google SRE ch.22) bằng curl. Câu "Usually, if the queue is full, the server will reject new requests." có nguyên văn trên trang.

**Các lỗi vòng 1:**
- #1 (minor, chú Tào đeo kính) → **đã sửa** thành "gãi đầu, lật thư vội".
- #4 (minor, "đầy thì từ chối") → **đã sửa** thành "đầy thì thường từ chối", khớp S3.
- #8 (minor, thiếu cái giá của phần thêm người) → **đã sửa** thành "người gửi phải chậm lại, và kho tốn thêm người".

**Lỗi mới:** không có. VO 328 âm tiết, kết thúc 92s.

**Nhất quán:** Teaser "Cam đi xóm Bến, trời tối mà chưa về" dẫn đúng sang tập 5 (Cam kẹt ở bến đò khi sang lò rèn xóm Bến).

**Verdict:** Blocker 0 · Major 0 · Minor 0 → **passed**.

## Re-check (v3) — 2026-10-26

Phạm vi: chỉ thay đổi nhịp 7, "Trong phần mềm" → "Trong hệ thống, hòm thư là hàng đợi."

- **Nhịp 7 còn đúng với S1/S2:** Có. Phần còn lại của câu giữ nguyên. S1 mô tả queue như buffer giữ message cho tới khi service lấy ra. S2 có "the message debt can accumulate into a large backlog". "Hệ thống" bao quát hơn "phần mềm" nhưng không đổi nghĩa kỹ thuật, và cả hai nguồn đều nói về hệ thống phân tán/dịch vụ. Không có khẳng định mới nào.
- **Khớp quy định series:** Bible §5 ghi câu dẫn cố định là "Trong hệ thống, …", cấm "Trong phần mềm".
- **Quét "phần mềm"/"software" trong script.vi.md:** VO, on-screen và visual không còn cụm nào. Cụm duy nhất còn lại nằm ở mục Lịch sửa v3, là ghi chú thay đổi chứ không phải nội dung video. Nhịp 12 dùng "trong máy", nhịp 7 là câu dẫn duy nhất. Không có chỗ nào không nhất quán.
- **Các nhịp khác:** không đổi so với v2 đã pass, và không phát sinh lỗi mới.

**Verdict:** Blocker 0 · Major 0 · Minor 0 → **passed**.
