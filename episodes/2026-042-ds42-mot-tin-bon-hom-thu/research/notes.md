# Notes — 2026-042-ds42-mot-tin-bon-hom-thu

> Researcher, 2026-11-01. Nguồn: `sources.md` (S1–S9, đều hạng A). Mọi nguồn đã tải nguyên văn bằng `curl`/`pdftotext` và đọc trực tiếp; không qua công cụ tóm tắt. Không viết script ở đây.

## 1. Tóm tắt dễ hiểu

- **Vấn đề gửi thẳng.** Khi người gửi tự gửi cho từng người nhận, nó phải biết danh tính và chỗ của *từng* người nhận, tự gửi cho từng người, tự lo khi một người lỗi; **thêm hay bớt một người nhận là phải sửa bên gửi** [S1 Context and problem]. → đúng cảnh mở đầu "Đình Sinh tự nhớ làng nào cần tin gì; thêm làng là sửa danh sách".
- **Hàng đợi thường chưa đủ.** Một hàng đợi chuẩn nối một người gửi với **một** người nhận; muốn nhiều người nhận thì bên gửi phải tạo một hàng đợi cho mỗi người, rối và khó mở rộng [S1]. Ở hàng đợi, mỗi thư chỉ một người nhận xử lý [S2 "only one message consumer receives and processes each message"; S9 tr.120 "one-of-n", "point-to-point"]. → nối ds03–04: hòm thư = một thư một người nhận.
- **Publish/subscribe.** Người gửi (publisher) đưa tin vào một **chủ đề (topic)** — "một luồng tin có tên" [S3]. Ai quan tâm thì tạo **đăng ký (subscription)** — "một mối quan tâm muốn nhận tin của một chủ đề" [S3]. Một khâu ở giữa (broker) **chép mỗi tin sang kênh ra của từng bên đã đăng ký** [S1 Solution]. Mỗi đăng ký nhận **một bản** của mỗi tin [S2, S3]; mỗi đăng ký giống "một hàng đợi ảo nhận bản chép" [S2]. Có nền tảng nối thẳng chủ đề với hàng đợi của từng bên: gửi một tin vào chủ đề → mỗi hàng đợi đã đăng ký nhận một tin giống hệt [S7]. → khớp đúng hình "đầu mối chép tin bỏ vào hòm thư của từng làng".
- **Fan-out.** Một chủ đề nối nhiều đăng ký → mỗi bên nhận cùng bộ tin [S3 "Fan out (one-to-many)"; S7 "Fanout"]; Service Bus gọi thẳng là "Publish/subscribe (one-to-many)", "Event broadcasting, fan-out scenarios" [S2].
- **Người gửi không cần biết ai nhận.** "lets a sender publish events without knowing which consumers receive them" [S1]; thông tin đăng ký nằm ở dịch vụ trung gian "and is not forwarded to publishers"; người gửi thường không biết có bao nhiêu người nhận [S9 tr.115–116]; "space decoupling: the interacting parties do not need to know each other" [S9 tr.116]. Người gửi gửi một lần rồi quay về việc mình [S1].
- **Người gửi không biết ai đã xử lý xong.** Kênh pub/sub là **một chiều**; muốn bên nhận báo lại thì phải dùng thêm kênh trả lời riêng (Request-Reply) [S1 Bidirectional communication]. Biên nhận (ack) của bên nhận gửi về **dịch vụ pub/sub**, không về người gửi [S3]. → khớp "người gửi không biết ai đã đọc".
- **Hòm thư giữ tin khi làng vắng.** Broker giữ tin cả khi bên nhận đang offline [S1]; người gửi có thể gửi lúc bên nhận đang ngắt kết nối (time decoupling) [S9 tr.116]. Một bên nhận lỗi không làm hỏng người gửi hay các bên nhận khác [S1].
- **Cái giá (có nguồn).**
  - Tin có thể tới **trùng**: nhiều hệ thống mặc định giao **ít nhất một lần** [S4 "By default, Pub/Sub offers at-least-once delivery with no ordering guarantees"; S1; S2 peek lock; S6]. Lý do điển hình: biên nhận tới muộn hoặc bị mất trên đường → tin được giao lại [S3]. Cách xử lý: bên nhận làm việc **idempotent** (xử lý lại cũng không sao) nếu broker không khử trùng [S1] → nhắc **số hiệu** ds07.
  - Tin có thể tới **lệch thứ tự**: "isn't guaranteed and doesn't necessarily reflect the order in which the sender created them" [S1]; mặc định không bảo đảm thứ tự [S4]; muốn có thứ tự thì phải bật tính năng riêng, có giới hạn (theo khoá, theo vùng…) [S6].
  - Các làng có thể **lệch nhau**: không có thứ tự ngầm giữa các bên nhận — tin 1 có thể tới bên này trước, tin 2 tới bên kia trước [S8]; hòm của một bên hỏng thì bên đó lỡ tin trong khi bên khác vẫn nhận, các bên "out of sync" [S8]; pub/sub "inherently asynchronous and eventually consistent" [S1].
  - Thêm một khâu ở giữa: broker thêm độ trễ và độ phức tạp; ít người nhận thì có thể không đáng [S1 "This pattern might not be suitable when"]. Khó lần theo một tin đi đâu → nên gắn mã liên kết (correlation ID) [S1] (nhắc dải vải màu ds-tracing nếu cần, không bắt buộc).
  - Một làng đọc chậm thì hòm làng ấy đầy dần [S1 Backpressure] (nhắc ds04 hòm thư tràn — chỉ nếu còn chỗ).

## 2. Khẳng định dự kiến trong brief — kết quả

| # | Khẳng định (brief) | Kết quả | Nguồn | Ghi chú |
|---|---|---|---|---|
| 1 | Publisher gửi message tới topic; subscriber đăng ký topic; mỗi subscriber nhận một bản (fan-out) | **verified** (sắc thái) | S1, S2, S3, S7, S9 tr.115, tr.121 | Chính xác: mỗi **đăng ký (subscription)** nhận một bản [S3]. Nếu nhiều máy cùng đọc **một** đăng ký thì chúng chia nhau tin, mỗi máy chỉ nhận một phần [S3 "Load balanced"; S2]. Mức video "mỗi làng đã đăng ký nhận một bản" là đúng khi mỗi làng = một đăng ký. |
| 2 | Publisher và subscriber tách rời (decoupled) — không cần biết nhau | **verified** (sắc thái) | S1, S3, S5, S9 tr.116 | Sắc thái: (a) **hàng đợi cũng tách rời** — S2 ghi "Loose coupling … producers and consumers aren't aware of each other" cho queue; S9 Bảng 1: message queuing cũng tách không gian và thời gian. Vậy "tách rời" **không** phải điểm khác với hàng đợi — điểm khác là một tin tới nhiều người. (b) Vẫn phải thống nhất **tên chủ đề** và **khuôn dạng tin** [S1 "Message schema evolution"]. Tránh nói "hai bên hoàn toàn không liên quan gì". |
| 3 | Khác message queue điểm-điểm: mỗi message thường chỉ được một consumer xử lý | **verified** | S2, S9 tr.120 | "thường" là đúng chữ: với at-least-once, một tin có thể bị giao lại (có khi cho người khác) [S2 peek lock; S3]. |
| 4 | Nhiều hệ thống pub/sub giao ít nhất một lần → có thể trùng; thứ tự không luôn được bảo đảm | **verified** | S1, S4, S6, S7, S8 | Giữ chữ "nhiều hệ thống" / "thường": có hệ thống cho bật exactly-once hoặc thứ tự, nhưng có điều kiện và tốn thêm độ trễ [S1, S6]; exactly-once vẫn có thể nhận bản trùng do phía gửi gửi lại [S6]. Không nói "luôn trùng" hay "không bao giờ đúng thứ tự". |
| 5 | Người gửi không biết ai đã xử lý xong | **verified** (sắc thái) | S1 (Bidirectional communication), S3, S9 tr.115–116 | Đây là mặc định của mẫu, không phải giới hạn tuyệt đối: muốn biết thì thêm kênh trả lời [S1]. Dịch vụ ở giữa **có** biết đăng ký nào đã ack [S3] — chỉ người gửi không biết. Nói "người gửi không biết" (đúng), đừng nói "không ai biết". |

Không có khẳng định nào trong brief bị **unsupported**. Có một chỗ trong **outline** cần sửa (§5.1).

## 3. Ánh xạ làng → kỹ thuật (đối chiếu outline hàng 42)

| Trong làng (outline) | Kỹ thuật | Khớp? | Nguồn |
|---|---|---|---|
| Đình Sinh tự nhớ làng nào cần tin gì, tự gửi từng làng; thêm làng là sửa danh sách | gửi thẳng: bên gửi biết từng bên nhận; thêm bên nhận phải sửa bên gửi | khớp sát | S1 |
| Đầu mối theo chủ đề ("giá gạo", "hàng gốm") | broker + topic | khớp | S1, S3 |
| Đình Sinh chỉ đưa tin cho đầu mối | publish vào topic, gửi một lần | khớp | S1, S3, S7 |
| Làng nào cần chủ đề nào thì đăng ký | subscription, subscribe/unsubscribe | khớp | S1, S3, S9 |
| Đầu mối chép tin bỏ vào hòm thư của từng làng đã đăng ký | fan-out; mỗi subscription là một hàng đợi (ảo) nhận bản chép | khớp sát | S1, S2, S3, S7 |
| Người gửi không biết ai đã đọc | kênh một chiều; ack về broker | khớp | S1, S3 |
| Tin có thể tới trùng | at-least-once | khớp | S1, S3, S4 |
| Tin có thể lệch thứ tự | không bảo đảm thứ tự mặc định | khớp | S1, S4, S8 |
| "nhắc số hiệu ds07" | idempotency key → chỉ chữa **trùng** | **chỉ khớp một nửa** — xem §5.1 | S1, S6 |

Gợi ý vẽ/nhãn phần Engineering: đầu mối → `broker`; tên chủ đề trên sổ/ngăn của đầu mối → `topic`; dòng đăng ký → `subscription`; hòm thư trước nhà mỗi làng → `subscription` (một hàng đợi riêng cho mỗi bên đăng ký, S2) — giữ nhất quán bible: "hòm thư" = message queue. "Bảng" không dùng cho pub/sub (season-2 §5). Nếu muốn một đầu mối lo nhiều chủ đề thì vẽ một người với nhiều ngăn/sổ chủ đề; nếu mỗi chủ đề một người thì cũng không sai (topic có kênh riêng, S1) — chọn một, giữ nhất quán.

## 4. Nhịp "Khác với làng ở chỗ…" — các phương án có nguồn

- **K1 (khuyến nghị): làng đăng ký muộn không nhận được tin cũ.** Gợi ý: "Khác với làng ở chỗ: trong hệ thống, đăng ký muộn thì thường chỉ nhận tin gửi từ lúc ấy trở đi — tin cũ không tự chép sang, trừ khi hệ thống được đặt để giữ lại." Nguồn: S4 ("Only messages published to the topic after the subscription is created are available to subscriber clients"; topic retention cho phép xem lại), S2 ("Each published message is made available to each subscription **registered** with the topic"), S6 (create-topic: retention cho phép "replay messages that were published before you created the subscription"). Lý do chọn: bổ sung đúng chỗ người xem dễ suy sai từ hình "thêm làng chỉ cần đăng ký" (tưởng làng mới có ngay mọi tin); nối tự nhiên sang ds41 (sổ ghi lại mọi việc). **Bắt buộc giữ chữ "thường" + "trừ khi được đặt giữ lại"**: hệ thống kiểu sổ ghi (log-based, vd. loại S1 nhắc "log-based streaming model … multiple consumer groups that read the same stream independently") cho bên đọc mới đọc từ đầu.
- **K2: tin trong hòm thư không nằm đó mãi.** "Khác với làng ở chỗ: hòm thư trong hệ thống có hạn giữ tin; làng đi vắng quá lâu thì tin có thể bị bỏ dù chưa ai đọc." Nguồn: S6 (subscription-properties: "After the message retention duration passes, Pub/Sub might discard the message independent of the acknowledgment state"), S1 (Message expiration), S8 (tin tới hòm cấu hình sai bị bỏ nếu không có dead-letter queue). Không nêu số ngày cụ thể (số của sản phẩm).
- **K3: một hòm thư có thể có nhiều người cùng đọc.** "Khác với làng ở chỗ: một đăng ký có thể có nhiều máy cùng đọc chung một hòm, mỗi tin chỉ một máy trong số đó nhận." Nguồn: S2 (subscriptions hỗ trợ "competing consumer"), S3 ("Load balanced"; "Subscription 1 is connected to two subscriber applications … Subscriber 1 receives message B while Subscriber 2 receives message A"). Lưu ý: chạm vào "consumer group" mà brief để ngoài phạm vi — chỉ dùng nếu chủ series muốn.
- (Phụ) **K4: không chỉ chọn theo chủ đề — có thể lọc theo nội dung.** Nguồn: S1 (Content filtering), S2 (Subscription filters), S7 (filter policy). Giá trị thấp hơn; nêu để đủ lựa chọn.

Chọn **một** (bible §6: một câu, 3–5 giây). Khuyến nghị **K1**; nếu thấy K1 làm VO dài, **K2** ngắn hơn và cũng đúng.

## 5. Đề xuất sửa brief / outline

1. **[major] Outline hàng 42, cột giải pháp: "tin có thể tới trùng hoặc lệch thứ tự — nhắc số hiệu ds07".** Số hiệu (idempotency key — bible §4, chỉ dùng cho khái niệm này) chỉ giúp **nhận ra tin trùng**; nó **không** sắp lại thứ tự. Nguồn gắn khử trùng/idempotent với *trùng* [S1, S6]; thứ tự cần cơ chế khác (ordering key, số thứ tự do dịch vụ đánh) [S6, S8]. Đề xuất: "tin có thể tới trùng — làng nhận dùng **số hiệu** (ds07) để nhận ra; tin cũng có thể lệch thứ tự." Không vẽ hình số hiệu giải quyết thứ tự; không dùng "số đếm" (Lamport, ds38) cho chuyện này để khỏi lẫn.
2. **[minor] Brief khẳng định 2 / Ý chính:** đừng trình bày "tách rời" như điểm khác hàng đợi. Hàng đợi cũng tách rời [S2, S9 Bảng 1]. Điểm khác hàng đợi là **một tin tới mọi bên đăng ký** (một-nhiều) thay vì **một tin một người nhận** [S2, S9 tr.120]. Ý chính của brief đã viết đúng điểm khác ("một tin tới nhiều người nhận") — giữ như vậy.
3. **[minor] Brief khẳng định 1:** "mỗi subscriber nhận một bản" → chính xác là "mỗi **đăng ký** nhận một bản" [S3]. Ở mức truyện (mỗi làng = một đăng ký, một hòm) thì không cần đổi lời VO; chỉ lưu ý khi viết phần Engineering (nhãn `subscription`).
4. **[minor] Brief khẳng định 5 / outline "người gửi không biết ai đã đọc":** đúng cho người gửi; nhưng đừng nói "không ai biết" — dịch vụ ở giữa nhận biên nhận [S3]. Và đây là mặc định, có thể thêm kênh trả lời [S1].
5. **[minor] Cái giá — tránh "điểm chết duy nhất".** Không có nguồn nào đã đọc nói broker là single point of failure; nền tảng thật lưu tin trên nhiều máy/trung tâm dữ liệu [S7 features]. Cái giá có nguồn: thêm một khâu ở giữa → thêm độ trễ và độ phức tạp [S1]; khó lần theo tin [S1]; các làng có thể lệch nhau [S8].
6. **Mầm tập sau (ds43) "Chú Tào ghi sổ xong, chưa kịp đưa tin cho đầu mối thì bị gọi đi — sổ đổi mà cả vùng không hay":** không mâu thuẫn nguồn nào ở tập này (S1: pub/sub không cho một giao dịch nguyên tử giữa bên gửi và bên nhận). Kiểm chứng chi tiết thuộc research ds43 (transactional outbox).
7. **Câu kết nháp "Người gửi không cần biết ai nghe. Ai cần nghe thì tự đăng ký."** — có nguồn [S1, S9 tr.115–116]; giữ.

## 6. Kiểm các ⚠ của tập 42 (outline-s2)

- ⚠ hàng 42: "cần nguồn A (tài liệu chính thức về pub/sub của một nền tảng; không đánh giá sản phẩm)" → **đạt**: S1 (Azure Architecture Center, trung lập nền tảng), S2–S8 (tài liệu chính thức Azure/Google Cloud/AWS, chỉ dùng làm nguồn khái niệm), cộng thêm bài báo gốc S9 (ACM Computing Surveys 2003). Không nêu tên sản phẩm trên video.
- Mục "Ghi chú cho người viết" của outline **không có** ⚠ riêng cho tập 42. Sắc thái nên coi như ⚠ khi fact-check: số hiệu ≠ sửa thứ tự (§5.1); tách rời không phải điểm khác hàng đợi (§5.2); at-least-once/thứ tự là "thường/mặc định", không tuyệt đối (§2 dòng 4).

## 7. Ví dụ thực tế (cho mở đầu / hình nhắc)

- **Ví dụ trong tài liệu chính thức (có thật, dạng minh hoạ của nhà cung cấp):** đơn hàng mới gửi vào một chủ đề; các hàng đợi đã đăng ký đều nhận cùng thông báo — một bên xử lý đơn, một bên đưa vào kho dữ liệu để phân tích, thêm một hàng đợi nữa để thử ở môi trường test mà không sửa bên gửi [S7 welcome]. Đây là ví dụ đối chiếu tốt nhất cho cảnh "thêm làng mà không sửa danh sách".
- **Ví dụ "cập nhật giá" (sát truyện "giá gạo"):** tin cập nhật giá gửi tới ba bên (bán sỉ, bán lẻ, phân tích); hòm của bên bán sỉ bị cấu hình sai → bên bán sỉ lỡ tin trong khi hai bên kia vẫn nhận, các bên lệch nhau; tin gửi vào hòm hỏng bị bỏ nếu không có dead-letter queue [S8]. Dùng được cho phần Engineering nếu cần một câu "chuyện này có thật trong hệ thống"; không nêu tên dịch vụ.
- **Ví dụ kinh điển trong bài báo gốc:** phát giá cổ phiếu tới nhiều người môi giới theo chủ đề [S9 tr.121]. Ít gần người xem hơn hai ví dụ trên.
- Không dùng postmortem sự cố cụ thể (không cần; brief để ngoài phạm vi so sánh sản phẩm).

## 8. Hiểu lầm phổ biến & sắc thái (để không đơn giản hoá sai)

- **"Pub/sub thì tách rời, hàng đợi thì không"** → sai; cả hai đều tách rời về không gian/thời gian [S2, S9 Bảng 1]. Khác nhau ở một-nhiều vs một-một [S2].
- **"Mỗi subscriber nhận một bản"** → chính xác là mỗi *subscription*; nhiều máy chung một subscription thì chia nhau tin [S3]. (Chi tiết consumer group: ngoài phạm vi.)
- **"Pub/sub bảo đảm mọi người nhận đúng một lần, đúng thứ tự"** → sai mặc định [S4]; exactly-once/ordering là tính năng có điều kiện, tốn độ trễ [S1, S6].
- **"Bốn làng cùng nhận tin cùng lúc, cùng thứ tự"** → không; không có thứ tự ngầm giữa các bên nhận, và các bên có thể lệch nhau [S8, S1].
- **"Đăng ký rồi là có hết tin"** → thường chỉ có tin từ lúc đăng ký trở đi [S4] (trừ khi cấu hình giữ lại [S4, S6]).
- **"Hòm thư giữ tin mãi"** → không; có hạn giữ, quá hạn có thể bị bỏ dù chưa đọc [S6, S1].
- **"Người gửi biết ai đã nhận"** → không, kênh một chiều [S1]; muốn biết cần kênh trả lời. Nhưng dịch vụ ở giữa nhận ack [S3].
- **"Tách rời nghĩa là hai bên không phụ thuộc gì nhau"** → vẫn phụ thuộc tên chủ đề và khuôn dạng tin; đổi khuôn dạng phải giữ tương thích [S1 Message schema evolution].
- **"Thêm broker thì luôn tốt hơn"** → không; ít người nhận, cần trả lời ngay, hay cần một giao dịch chung thì có thể không hợp [S1 "might not be suitable"].
- **"Số hiệu chữa cả trùng lẫn lệch thứ tự"** → không; chỉ chữa trùng (§5.1).
- Phạm vi: không so sánh Kafka/RabbitMQ…; không nói partition/consumer group; không nêu số độ trễ, số ngày giữ tin.

## 9. Code

Brief không có code trên màn hình → không viết code. `research/code/` để trống. Không có phiên bản phần mềm nào cần ghi; ngày cập nhật của các trang tài liệu ghi ở `sources.md`.

## Không tìm được nguồn (phải bỏ khỏi script)

- "Số hiệu giải quyết tin lệch thứ tự" — không có nguồn (§5.1).
- "Pub/sub giao đúng một lần / không bao giờ mất tin" — bị nguồn bác (S4, S6, S8).
- "Broker là điểm chết duy nhất" — không có trong nguồn đã đọc; không dùng.
- Số liệu độ trễ, thông lượng, số ngày giữ tin — là số của sản phẩm cụ thể; không dùng.
- "Chỉ pub/sub mới tách rời, hàng đợi thì không" — bị nguồn bác (S2, S9).
