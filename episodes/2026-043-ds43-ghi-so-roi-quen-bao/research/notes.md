# Notes — 2026-043-ds43-ghi-so-roi-quen-bao

> Researcher, 2026-11-01. Nguồn: `sources.md` (S1–S8, E1). Mọi nguồn đã tải nguyên văn bằng `curl` và đọc trực tiếp (không qua công cụ tóm tắt). Không viết script ở đây.

## 1. Tóm tắt dễ hiểu

- **Dual-write (ghi hai nơi).** Một thao tác phải làm hai việc ở **hai hệ thống khác nhau**: ghi vào cơ sở dữ liệu và gửi tin (message/event) cho hệ thống khác. Hai việc không nằm trong cùng một transaction, nên hỏng giữa chừng thì chỉ một việc thành công → dữ liệu lệch [S1 Intent, S5, S6].
  - Chiều 1: ghi sổ xong (đã commit), chưa kịp gửi tin thì hỏng → bên kia không biết có thay đổi [S1 Motivation, S2 Overview, S5, S6]. Đúng cảnh mở đầu của brief.
  - Chiều 2: gửi tin trước (hoặc gửi giữa transaction), rồi ghi sổ hỏng và rollback → bên kia làm theo một tin không có thật trong sổ [S1 Motivation, S6 "There’s no guarantee that the transaction will commit"].
  - Lý do hỏng: lỗi mạng, broker ngừng, máy chủ chết [S2].
  - E1 tái hiện cả hai chiều.
- **Transactional outbox.** Ghi tin cần gửi thành một dòng trong **bảng outbox nằm trong cùng database**, trong **cùng local transaction** với thay đổi nghiệp vụ [S1, S2, S5, S6]. Transaction là "hoặc tất cả, hoặc không gì": hỏng trước khi xong thì không bước nào có hiệu lực; đã commit thì không mất dù máy sập ngay sau đó [S3]. Vì vậy: có dòng nghiệp vụ ⇔ có dòng "cần gửi" [S1 "the entire transaction is rolled back", S6 "if and only if the database transaction commits"].
- **Message relay (người đưa hộ).** Một tiến trình **khác** đọc các dòng outbox chưa gửi, gửi cho broker, rồi **đánh dấu đã gửi** [S2 "marks them as processed", S5 "ready to publish" → "published"] hoặc **xoá dòng** [S1 mẫu code xoá sau khi SQS trả lời thành công]. Relay chỉ thấy các dòng đã commit [S1, S3]. Hai cách làm relay: quét bảng định kỳ (polling) hoặc đọc log giao dịch của DB (transaction log tailing / CDC) [S6, S1] — CDC ngoài phạm vi.
- **Cái giá: có thể gửi trùng.** Relay có thể hỏng **sau khi gửi nhưng trước khi đánh dấu**; khởi động lại thì gửi lần nữa [S6 Issues; S2 Error handling]. Đây là **at-least-once**: không mất nhưng có thể tới hơn một lần [S4 định nghĩa]. Nên **bên nhận phải idempotent** — thường bằng cách ghi lại ID các tin đã xử lý và bỏ qua tin đã gặp [S1, S6, S7, S5]. Mỗi dòng outbox có ID riêng để khử trùng [S2 MessageId = ID event; S8]. E1: tin `m1` tới hai lần; bên nhận không khử trùng trừ kho hai lần.
- **Không cần 2PC giữa DB và broker.** Thay vì một distributed transaction (2PC) trùm cả DB lẫn broker, outbox chỉ dùng transaction **cục bộ** của một DB [S5 "local transaction", S6 "2PC is not used"]. Lý do không dùng 2PC: DB và/hoặc broker có thể không hỗ trợ 2PC, và dù có thì ghép chặt service vào cả hai là điều không mong muốn [S6]; hướng dẫn chính thức của Microsoft: "usually do not want to use distributed transactions in messaging" [S5]; nhiều hệ thống đích không hỗ trợ 2PC [S4]. Nối với ds19 (2PC có thể treo khi bên điều phối hỏng).
- **Các cái giá khác** (để nói "mỗi giải pháp đều có giá", bible §7.3):
  - Tin tới **chậm hơn một nhịp**: relay quét định kỳ, tần suất cấu hình được [S1 "polling rate is configurable", S2 "periodically queries"]; các bên khác "eventually" nhận được [S2 Summary, S5].
  - Thêm một tiến trình phải chạy, thêm bảng phải dọn dẹp định kỳ [S2 "you occasionally need to delete older events"].
  - Giữ thứ tự gửi cần cẩn thận (timestamp, sequence number) [S1, S2, S6].
  - Lập trình viên vẫn có thể **quên** ghi dòng outbox — chính microservices.io ghi nhược điểm này [S6 Drawbacks]. (Trùng ý với tên tập "Ghi sổ rồi, quên báo" — outbox không chữa được việc *quên viết* dòng "cần báo".)

## 2. Khẳng định dự kiến trong brief — kết quả

| # | Khẳng định (brief) | Kết quả | Nguồn | Ghi chú |
|---|---|---|---|---|
| 1 | Dual-write: cập nhật DB và publish message không nằm trong cùng transaction nguyên tử → có thể chỉ một việc thành công | **verified** | S1, S2, S5 (A); S6 (B); E1 | Có **hai** chiều lệch (mất tin / tin "ma"); hook chỉ cần một chiều, nhưng phần Engineering không nên nói chỉ có chiều "quên báo". |
| 2 | Transactional outbox: ghi bản ghi message vào bảng outbox trong cùng local transaction với thay đổi nghiệp vụ | **verified** | S1, S2, S5 (A); S3 (A); S6 (B) | Sắc thái: bảng outbox phải nằm trong **cùng database** (cùng transaction). Với NoSQL, outbox có thể là thuộc tính của chính bản ghi [S6]; với Cosmos DB, chỉ trong cùng một logical partition [S2]. |
| 3 | Một message relay đọc outbox và publish, sau đó đánh dấu đã gửi | **verified** (có sắc thái) | S2, S5 (A, "đánh dấu"); S1 (A, "xoá"); S6 (B) | "Đánh dấu" **hoặc xoá** — cả hai đều có nguồn. Relay chỉ đọc dòng đã commit [S1]. |
| 4 | Relay có thể publish trùng (at-least-once) → consumer phải idempotent | **verified** | S1, S2, S4, S5 (A); S6, S7 (B); E1 | Từ "phải": S6 "must be idempotent", S1 "we recommend"; S5 cho hai cách: idempotent tự nhiên **hoặc** phát hiện và bỏ tin trùng. VO có thể nói "bên nhận phải nhận ra tin trùng" (đúng outline). |
| 5 | Không cần distributed transaction/2PC giữa DB và broker | **verified** (A gián tiếp, B trực tiếp) | S5, S4 (A); S6 (B) | Nói "**không cần**/**không dùng** 2PC" là đúng [S6 "2PC is not used"]. **Không** nói "2PC không thể dùng được" — S6 chỉ nói "not viable"/"might not support". Câu nguồn A trực tiếp nhất là S5 ("usually do not want to use distributed transactions in messaging"; outbox dùng "local transactions"). |

Không có khẳng định nào **unsupported**. Không có khẳng định nào bị nguồn bác.

## 3. Ánh xạ làng → kỹ thuật (đối chiếu outline hàng 43)

| Trong làng (outline/brief) | Kỹ thuật | Khớp? | Nguồn |
|---|---|---|---|
| Chú Tào ghi sổ (kho lương) | ghi database (nguồn sự thật) | khớp | bible §4 |
| Đưa tin cho đầu mối (ds42) | publish message cho broker / topic | khớp | S1, S6 |
| Ghi sổ xong, bị gọi đi trước khi đưa tin → sổ đổi, vùng không hay | dual-write, crash sau commit trước publish | khớp | S1, S2, S5, S6; E1 1b |
| Dòng "cần báo" ghi vào **cùng cuốn sổ** | bảng outbox trong cùng database | khớp | S1, S6 |
| … **"cùng lúc"** với dòng chính | **cùng transaction** (all-or-nothing) | **lệch ý** — xem §5.1 | S3 |
| Một người khác đọc dòng "cần báo", đưa cho đầu mối | message relay (polling publisher) | khớp | S1, S2, S6 |
| Xong thì đánh dấu | đánh dấu processed / xoá dòng | khớp | S2, S5 / S1 |
| Có thể báo trùng | relay hỏng giữa "gửi" và "đánh dấu" → at-least-once | khớp — nên cho thấy **đúng chỗ** hỏng này | S6, S2; E1 4 |
| Làng nhận phải nhận ra tin trùng | idempotent consumer / deduplication theo ID | khớp; nối **số hiệu** ds07 (mỗi dòng "cần báo" có một số hiệu riêng) | S1, S6, S7; S2, S8 (ID) |

Ghi chú quy ước: dùng "số hiệu" cho ID của tin là đúng bảng ẩn dụ (số hiệu = idempotency key / ID để khử trùng). **Không** dùng "dấu", "đóng dấu", "ký" cho việc đánh dấu đã gửi hoặc chốt transaction (dấu = chữ ký số, season-2 §5). Dùng "gạch", "đánh dấu bằng nét bút", "ghi chữ 'đã báo'".

## 4. Nhịp "Khác với làng ở chỗ…" — các phương án có nguồn

- **K1 (khuyến nghị): Trong sổ của làng, hai dòng vẫn là hai lần viết; trong database, cả hai dòng nằm trong một transaction — hoặc có cả hai, hoặc không dòng nào, kể cả khi hỏng giữa chừng.** Gợi ý câu: "Khác với làng ở chỗ: chú Tào viết hai dòng vẫn có thể bị gọi đi giữa chừng; còn database thì hoặc lưu cả hai dòng, hoặc không lưu dòng nào." Nguồn: S3 ("single, all-or-nothing operation … none of the steps affect the database at all"), S1 ("the entire transaction is rolled back"), S2 ("commits everything or rolls back everything"); E1 kịch bản 2 vs 3a. Lý do chọn: sửa đúng chỗ ẩn dụ "cùng lúc" dễ làm người xem hiểu sai (tưởng chỉ cần viết nhanh, viết liền nhau), và đây là lõi của pattern.
- **K2: Tin không tới ngay.** Người đọc dòng "cần báo" trong hệ thống thường đi quét theo chu kỳ, nên các làng biết **chậm hơn một nhịp** — chậm nhưng không mất. Nguồn: S1 ("regularly scanning … The polling rate is configurable"), S2 ("periodically queries"; "eventually receive"), S5 ("eventually be consistent"). Hợp nếu muốn nhấn cái giá; nhưng nếu phần "Làng xoay xở" đã nói giá này thì K2 bị lặp.
- **K3: "Cuốn sổ chung" phải thật sự là một cuốn.** Outbox chỉ chạy được khi dòng chính và dòng "cần báo" nằm trong **cùng một database** (cùng transaction); với vài loại database chỉ trong cùng một phần (partition). Nguồn: S6 ("Database - the database that stores the business entities and message outbox"), S2 ("operate on a single logical partition … You can't save two documents in a transactional batch operation in different containers or logical partitions"), S5 ("local transaction against the same database"). Kỹ thuật hơn, khó nói gọn trong 3–5 giây.

Chọn **một** (bible: một câu, 3–5 giây). Khuyến nghị **K1**.

## 5. Đề xuất sửa brief / outline

1. **[major] Outline cột giải pháp: "vào cùng cuốn sổ, cùng lúc với dòng chính"; bảng ẩn dụ season-2 §5: "Dòng 'cần báo' ghi cùng lúc với dòng chính".** "Cùng lúc" không phải là điều outbox bảo đảm; điều được bảo đảm là **cùng một transaction: hoặc cả hai, hoặc không gì** [S3, S1, S2]. Nếu VO/hình chỉ nói "ghi cùng lúc", người xem dễ hiểu là "viết liền tay cho nhanh" — vẫn hỏng được giữa hai dòng (E1 kịch bản 2). Đề xuất: giữ hình ảnh làng nhưng nói rõ "hai dòng ghi **chung một lần chốt**: chưa chốt thì như chưa viết dòng nào" (tránh từ "dấu"/"ký"), **hoặc** giữ "cùng lúc" trong truyện và bắt buộc dùng K1 ở nhịp "Khác với làng". Phần Engineering phải dùng "cùng transaction" / "hoặc cả hai, hoặc không".
2. **[minor] Brief khẳng định 3 "sau đó đánh dấu đã gửi".** Đúng [S2, S5], nhưng một nguồn A khác **xoá dòng** thay vì đánh dấu [S1]. Nếu màn hình có chữ, dùng "đánh dấu (hoặc xoá)" hoặc chỉ "đánh dấu" — cả hai chấp nhận được; đừng nói "luôn đánh dấu".
3. **[minor] Brief khẳng định 5 "Không cần distributed transaction/2PC".** Đúng nếu nói "không cần/không dùng". Tránh "2PC không dùng được" (S6: DB/broker "might not support 2PC" — có thể có). Nguồn A trực tiếp là S5; S6 (B) nói thẳng nhất.
4. **[minor] Brief *Ý chính* "đổi lại có thể gửi trùng nên bên nhận phải idempotent".** Đúng. Có thể nói rõ hơn chỗ trùng sinh ra: người đưa hộ **đưa xong, chưa kịp đánh dấu** thì hỏng → lần sau đưa lại [S6]. Hình ảnh này nên có trong phần "Làng xoay xở" để cái giá được chứng minh, không chỉ tuyên bố.
5. **[minor] Outline cột nguồn: "AWS Prescriptive Guidance; microservices.io (B)".** Đã xác nhận cả hai, URL ở S1, S6. Bổ sung nguồn A: S2 (Azure Architecture Center), S5 (.NET microservices guide), S3 (PostgreSQL — atomicity), S4 (Kafka — định nghĩa at-least-once). Lưu ý cho fact-checker: transactional outbox là **design pattern**, không có RFC/đặc tả; nguồn A ở đây là **tài liệu chính thức của nhà cung cấp** mô tả pattern (S1, S2, S5) — hợp hạng A theo bảng `docs/07` ("Docs chính thức"), nhưng nguồn gốc khái niệm là Richardson (S6, hạng B). Không hạ chuẩn ngầm — ghi rõ ở đây để fact-checker quyết.
6. **[ghi chú, không phải lỗi sự thật] Mầm tập sau (ds44, consistent hashing)** không sinh ra từ giải pháp outbox (bible §1: "cách giải quyết của tập trước sinh ra vấn đề của tập sau"). Đây là lựa chọn biên tập của outline, không trái nguồn; chủ series quyết. Nếu muốn mầm sinh từ outbox, các cái giá có nguồn: bảng "cần báo" phình ra phải dọn [S2]; tin tới chậm [S1, S2]; giữ thứ tự [S1, S6].

## 6. Kiểm các ⚠ của tập 43 (outline-s2 "Ghi chú cho người viết")

- ⚠ **"outbox cho at-least-once, không exactly-once"** → **đúng**. Relay có thể gửi trùng [S6, S2]; nguồn nào cũng yêu cầu bên nhận idempotent / khử trùng [S1, S5, S6, S7]. Không nguồn nào nói outbox đạt exactly-once. Bẫy cần tránh:
  - S1 có câu "If you require the message to be processed exactly once, with message ordering, you can use Amazon SQS first in, first out (FIFO) queues" — đó là tính năng **của một sản phẩm**, không phải của outbox; không dùng.
  - S6 viết "Messages are guaranteed to be sent if and only if the database transaction commits" — nghĩa là "**có** gửi khi và chỉ khi commit", **không** phải "gửi đúng một lần". Đừng dịch thành "gửi đúng một lần".
  - S4: "Many systems claim to provide “exactly-once” delivery semantics, but it is important to read the fine print".
- Thêm (không có trong ⚠ nhưng dễ sai): **"cùng lúc" ≠ "cùng transaction"** — xem §5.1.

## 7. Ví dụ thực tế (cho mở đầu / hình nhắc)

- Mở đầu theo series là chuyện làng (brief): chú Tào ghi sổ xong, bị gọi đi, chưa đưa tin — khớp đúng kịch bản "fails after committing the transaction" [S1], "crashes after the database is updated … but before the integration event is published" [S5].
- Ví dụ hệ thống có trong nguồn chính thức (là **kịch bản minh hoạ**, không phải sự cố có thật):
  - Đặt vé máy bay → dịch vụ thanh toán: ghi chuyến bay xong mà tin không tới thì thanh toán không biết; tin tới mà ghi chuyến bay hỏng thì thanh toán vẫn trừ tiền [S1].
  - Tạo đơn hàng → kho và hoá đơn không được báo [S2].
  - Đổi giá sản phẩm → các service khác không biết giá mới [S5].
  - Nếu cần một câu "đời thường" cho người ngoài ngành: "đặt hàng thành công nhưng kho không biết" — dùng như **ví dụ giả định**, gắn [S2].
- Không tìm/không dùng postmortem công khai về dual-write (xem `sources.md` mục "Không tìm được nguồn").

## 8. Hiểu lầm phổ biến & sắc thái (để không đơn giản hoá sai)

- **"Gửi tin ngay trong transaction là an toàn"** → sai: tin đã đi mà transaction có thể không commit [S6]. Và gửi sau commit thì có thể chết trước khi gửi [S6]. Cả hai thứ tự đều hỏng được.
- **"Outbox = exactly-once"** → sai (§6).
- **"Outbox làm tin tới ngay"** → không; tin tới sau, tuỳ chu kỳ của relay; "eventually" [S1, S2, S5].
- **"Bên nhận idempotent nghĩa là không bao giờ nhận trùng"** → không; nghĩa là nhận trùng **không gây hại** ("the outcome of processing the same message repeatedly must be the same as processing the message once") [S7]. Có hai cách: thao tác vốn idempotent ("đặt giá = 25" thay vì "cộng thêm 5") hoặc ghi ID đã xử lý để bỏ qua [S5, S7]. Nối ds07 nhịp 10 ("= 10" vs "+10").
- **Ghi ID đã xử lý cũng phải cùng transaction với việc xử lý** ở bên nhận [S7: INSERT vào PROCESSED_MESSAGES "After starting the database transaction"]; ds07 nhịp 9 đã nói "ghi số hiệu cùng lúc với làm việc" — nhất quán. (Không cần lên video.)
- **Outbox có giữ thứ tự không?** Nguồn **yêu cầu** giữ thứ tự và nói cách làm (timestamp/sequence number) [S1, S6], S2 nói "In practice, implementation becomes more complex. You must preserve event order". Đừng khẳng định outbox "tự động" giữ thứ tự trong mọi trường hợp. (Ngoài phạm vi video.)
- **Outbox không chữa việc quên viết dòng "cần báo"** [S6 Drawbacks]. Nếu tên tập "quên báo" được hiểu là "quên viết", outbox không giải quyết; outbox giải quyết "viết rồi mà hỏng trước khi báo". Hook của brief (bị gọi đi) đúng là trường hợp outbox giải quyết — giữ hook này, đừng đổi thành "chú Tào hay quên".
- **Không dùng câu CAP** "chọn hai trong ba" từ S5 — đây là cách nói rút gọn, dễ bị bắt lỗi; video không cần nó.
- **Không nêu tên sản phẩm** (SQS, Service Bus, Cosmos DB, Kafka, Debezium) trên video (bible §7.6, brief "Ngoài phạm vi"). Chúng chỉ là nguồn.
- **CDC / transaction log tailing** là cách làm relay khác [S1, S6] — ngoài phạm vi; nếu bị hỏi thì chỉ cần nói "một người khác đọc dòng 'cần báo'" (đúng cho cả hai cách).

## 9. Code

Không có code trên màn hình theo brief. Mô phỏng kiểm chứng: `research/code/outbox_sim.py` (+ `output.txt`, `README.md`; Python 3.9.6, SQLite 3.43.2, macOS 15.5; chạy 2026-10-31T21:54Z). Nếu storyboard cần hình sơ đồ, kịch bản E1 số 4 (gửi → hỏng → gửi lại → tin `m1` hai lần → bên nhận bỏ tin trùng) là đúng với S6.

## Không tìm được nguồn (phải bỏ khỏi script)

- Outbox đạt exactly-once — không có nguồn; trái S4, S6.
- Số liệu về độ trễ relay, tần suất quét, tỉ lệ tin trùng — không có số chung.
- Postmortem/sự cố công khai do dual-write — không tìm/không xác minh.
- "2PC không thể dùng" (tuyệt đối) — nguồn chỉ nói "không khả thi/không nên".
