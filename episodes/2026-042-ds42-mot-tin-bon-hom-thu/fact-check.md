# Fact-check — 2026-042-ds42-mot-tin-bon-hom-thu

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-11-01
- **Kết quả:** **passed** (0 blocker · 0 major · 7 minor)

Phương pháp: tự tải lại nguồn vào thư mục tạm riêng, không dựa vào tóm tắt của researcher, rồi grep từng câu trích.
- S1, S2: `curl` với `Accept: text/markdown` từ learn.microsoft.com (bản markdown nguyên trang). Mọi câu trích trong sources.md đều có nguyên văn, gồm: "without knowing which consumers receive them", "Adding or removing a consumer requires changes to the sender", "returns to its core processing responsibilities", "the broker retains messages even if one or more receivers are offline", "Message ordering: … isn't guaranteed…", "At-least-once delivery … can result in duplicates", "design subscribers to handle messages idempotently", "Correlation: … harder to trace", "Channels in a publish-subscribe system are unidirectional", "eventually consistent". Thêm hai câu đỡ trực tiếp cho "cái giá" ở nhịp 9 mà sources.md chưa trích nguyên văn: S1 "The pub/sub model introduces latency through the broker." và "The overhead of a broker adds complexity without any scaling benefit." S1 còn có câu "Message queues decouple senders from consumers", đỡ thêm cho ý "hàng đợi cũng tách rời". S2: "Point-to-point" / "Publish/subscribe (one-to-many)", "Single consumer per message" / "Multiple subscribers can receive copies", "virtual queue that receives copies", "made available to each subscription registered with the topic", "Loose coupling" (của queue), "at-least once processing", "By default, a subscription to a topic receives all messages", "only one message consumer receives and processes each message": đều khớp.
- S3, S4, S6 (Google Cloud: pubsub-basics, subscription-overview, ordering, create-topic, subscription-properties): `curl` HTML, lột thẻ bằng Python `-I`, grep. Khớp: "Each subscription receives a copy of A and B messages", "The subscriber sends an acknowledgment to Pub/Sub", "might be delivered more than once…", "Only messages published to the topic after the subscription is created are available…", "By default, Pub/Sub offers at-least-once delivery with no ordering guarantees on all subscription types", "seek back in time and replay", "replay messages that were published before you created the subscription", "a subscription receives messages without an expected ordering".
- S7, S8 (AWS SNS): khớp "The Fanout scenario … replicated and pushed to multiple endpoints, such as … Amazon SQS queues", ví dụ thêm một hàng đợi test; "there is no implied ordering of the subscribers", "causing the subscribers to be out of sync".
- S9: tải lại PDF, `pdftotext -layout`. Header "ACM Computing Surveys, Vol. 35, No. 2, June 2003", tr.116: "subscription information remains stored in the event service and is not forwarded to publishers", "The publishers do not usually hold references to the subscribers, neither do they know how many…", "Space decoupling: The interacting parties do not need to know each other", "Time decoupling: … the publisher might publish some events while the subscriber is disconnected". Tr.120: "one-of-n semantics … point-to-point (PTP) queuing". Đều khớp.
- Hạng nguồn: đồng ý S1–S9 đều hạng A (tài liệu chính thức + bài báo gốc peer-reviewed). Nguồn sản phẩm (S2–S8) chỉ dùng làm nguồn khái niệm, không lên video.
- Độ dài: chạy nguyên lệnh bible §6 trong repo (locale mặc định) `awk -F'|' '/^\| [0-9]/{print $4}' script.vi.md | wc -w` → **324** (≤ 330, đạt season-2 §2.4). Không có dấu "—" nào trong cột VO.
- Liên tục: đọc ds41 script (nhịp 15, teaser) và ds43 script (nhịp 1–5), bible §4/§6/§7, season-2 §2–§5, outline-s2 hàng 41–43 và ⚠ 42.

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Một tin giá gạo, bốn lá thư, bốn người chạy." · **1 tin → 4 lá thư → 4 người chạy** | Hook | ASSUMPTION | — | Nhịp 2–3 (gửi thẳng) và 5–7 (chép một tin ra nhiều bản) chứng minh. Không clickbait. | — | — |
| 2 | "Làng giờ có năm xóm. Giá gạo đổi, chú Tào ghi sổ, rồi tự nhớ xóm nào cần, gửi từng xóm." | Nhịp 2 | ASSUMPTION | (S1 Context and problem) | Biến thể câu mốc hợp lệ (season-2 §3). Chú Tào là thủ kho (cast.md), khớp vai người gửi ở ds43. Cartouche "năm xóm" kèm bốn tên xóm giống ds41. | — | — |
| 3 | "Một xóm: dễ. Bốn xóm: … gửi sót. Thêm xóm cần tin là sửa danh sách. Xóm vắng, chú bỏ việc kho đi gửi lại." | Nhịp 3 | ASSUMPTION | (S1: "must know the identity and endpoint of every consumer, deliver messages to each consumer, and manage failures individually. Adding or removing a consumer requires changes to the sender") | Ánh xạ đúng vấn đề gửi thẳng. Mốc so sánh ở đây là **gửi thẳng không có khâu giữa**, không phải hàng đợi, nên chi tiết "xóm vắng" không ngụ ý chỉ pub/sub mới giữ được tin khi bên nhận vắng. | — | — |
| 4 | "Cam, trưởng trạm thư, lập đầu mối theo chủ đề. Xóm nào cần thì tự đăng ký. Chú Tào chỉ đưa tin cho Cam một lần." | Nhịp 4 | ASSUMPTION | (S1 Solution, Subscription handling, Topics; S3; S9 tr.116) | Ánh xạ đúng broker + topic + subscription, gửi một lần. Visual chỉ có ba trưởng xóm (Gốm, Chè, Chài) đến đăng ký, nhưng nhịp 5 có bốn hòm nhận thư → F3. | minor (F3) | Xem F3 |
| 5 | "Cam chép cho mỗi xóm đã đăng ký một bản, bỏ vào hòm thư của xóm ấy. Xóm vắng, thư nằm chờ trong hòm. Đổi lại, tin đi thêm một chặng." | Nhịp 5 | ASSUMPTION | (S1 Solution + "broker retains messages even if one or more receivers are offline" + "introduces latency through the broker"; S2 "virtual queue that receives copies"; S7 SNS → SQS; S9 time decoupling) | Ánh xạ khớp sát. Hòm thư = message queue đúng bible §4. Không nói thư nằm chờ mãi. Cái giá được nêu ngay (bible §7.3). | — | — |
| 6 | "*(tiếng mõ)* Trong hệ thống, cách này gọi là publish/subscribe. Người gửi đưa tin vào một chủ đề, topic. Mỗi đăng ký, subscription, nhận một bản." · on-screen `publisher` · `topic` · `subscription` · `broker` | Nhịp 6 | FACT | S1, S2, S3, S9 | **verified**. S3: "Each subscription receives a copy"; S2: "Each published message is made available to each subscription registered with the topic". Đúng ⚠ 42: nói **mỗi đăng ký**, không nói mỗi subscriber. Câu dẫn "Trong hệ thống" đúng bible §5. Mõ chỉ là tín hiệu sang Engineering. | — | — |
| 7 | "Một tin chép ra nhiều bản: fan-out. Còn ở hàng đợi, mỗi lá thường chỉ một người nhận xử lý." · on-screen "một tin → **mọi** đăng ký · hàng đợi: một lá → **một** người nhận" · chú "mỗi `subscription` giống một hòm thư riêng" | Nhịp 7 | FACT | S2, S3, S7, S9 tr.120 | **verified**. S2: "Publish/subscribe (one-to-many)", "fan-out scenarios", "only one message consumer receives and processes each message"; S9 "one-of-n semantics". Điểm khác hàng đợi là một-nhiều so với một-một, **không** dùng "tách rời" (đạt ⚠ 42). "thường" hợp lý vì at-least-once có thể giao lại (S2 peek lock). Dòng chú gỡ được mâu thuẫn bề ngoài với bible §4 (S2 "virtual queue"). | — | — |
| 8 | "Người gửi không cần biết ai nhận, cũng không biết ai đã xử lý xong. Thêm bên nhận, bên gửi không phải sửa." · visual biên nhận về broker, không về publisher | Nhịp 8 | FACT | S1, S3, S7, S9 tr.116 | **verified**. S1 "without knowing which consumers receive them", "Channels … are unidirectional"; S3 ack gửi về dịch vụ; S9 "not forwarded to publishers". Chủ ngữ là **người gửi**, không phải "không ai" (đạt brief). Đây là tính chất của pub/sub, câu không nói hàng đợi thiếu tính chất này. Thêm bên nhận không sửa bên gửi: S1 (đảo của Context and problem), S7 (thêm một hàng đợi test). | — | — |
| 9 | "Cái giá: thêm độ trễ, thêm phức tạp, khó lần theo một tin." | Nhịp 9 | FACT | S1 | **verified**. S1: "introduces latency through the broker", "overhead of a broker adds complexity", "harder to trace the end-to-end flow of a message". Không có con số độ trễ. Không nói broker là điểm chết duy nhất. | — | — |
| 10 | "Nhiều hệ thống mặc định giao ít nhất một lần, nên tin có thể tới trùng." · `at-least-once` (thường là mặc định) | Nhịp 9 | FACT | S4, S2, S6, S7, S1 | **verified**. S4 "By default … at-least-once"; S2 "at-least once processing" (chế độ peek lock); S7 standard topic "possible duplication"; S1 "can result in duplicates". Có chữ "nhiều hệ thống" và "mặc định", không tuyệt đối hoá. | — | — |
| 11 | "Bên nhận dùng số hiệu để nhận ra." · on-screen "**số hiệu** = `idempotency key` → nhận ra tin trùng, *không* sắp lại thứ tự" · visual số hiệu **không** dùng để xếp lại hai lá lệch thứ tự | Nhịp 9 | FACT | S1 | **verified**. S1: "If your broker doesn't provide deduplication, design subscribers to handle messages idempotently." Số hiệu chỉ dùng cho idempotency key (bible §4, season-2 §5). Đạt ⚠ 42 và ghi chú major của brief: số hiệu chỉ nhận ra trùng, không sửa thứ tự. Không dùng "số đếm" (ds38). Visual ghi "kiểu 'Hai-73'" → F4. | minor (F4) | Xem F4 |
| 12 | "Tin còn có thể sai thứ tự, các bên có thể lệch nhau." · "thứ tự **không** bảo đảm (mặc định) · các bên nhận có thể **lệch nhau**" · visual "Bốn hòm mỗi hòm đang giữ một giá khác nhau" | Nhịp 9 | FACT | S1, S4, S6, S8 | **verified**. S1 "isn't guaranteed"; S4 "no ordering guarantees" mặc định; S6 "without an expected ordering"; S8 "no implied ordering of the subscribers", "out of sync"; S1 "eventually consistent". Visual chỉ có hai bản giá nhưng lại vẽ bốn giá khác nhau → F5. | minor (F5) | Xem F5 |
| 13 | "Khác với làng ở chỗ: đăng ký muộn thường chỉ nhận tin từ lúc ấy trở đi, trừ khi hệ thống được cài để giữ tin cũ." · on-screen `retention` | Nhịp 10 | FACT | S4, S6, S2; (S1 log-based) | **verified**. S4: "Only messages published to the topic after the subscription is created are available to subscriber clients"; "topic retention … replay previously published messages". S6 create-topic: "replay messages that were published before you created the subscription". Giữ "thường" và "trừ khi" là đúng, vì hệ thống kiểu sổ ghi cho bên đọc mới đọc lại từ đầu (S1). Nhịp "Khác với làng" có nguồn A, đạt season-2 §2.1. `retention` không kèm số ngày. Ghi nhận: chữ "thường" chủ yếu dựa trên một nền tảng (S4) cộng S2 "registered". Đủ cho mức beginner, không tính lỗi. | — | — |
| 14 | "Người gửi không cần biết ai nghe. Ai cần nghe thì tự đăng ký." | Câu kết | OPINION | (S1, S9 tr.115–116) | Câu của series, đúng nguyên văn outline hàng 42, đúng kỹ thuật. | — | — |
| 15 | "Nhưng rồi… chú Tào ghi sổ xong, chưa kịp báo Cam thì bị gọi đi. Sổ đã đổi, bốn xóm xa không hay." · **Tập sau:** Ghi sổ rồi, quên báo | Teaser | ASSUMPTION | (S1: pub/sub không cho một giao dịch nguyên tử giữa bên gửi và bên nhận) | Khớp outline hàng 42 (teaser) và hook ds43 ("Chú Tào ghi sổ xong… mà cả vùng không ai hay"). Có một chênh nhỏ về địa điểm ở visual ds43 → F7. | — | — |
| 16 | Outro "Follow kênh và ấn thích để không bỏ lỡ video mới!" | Đuôi tập | — | outro.vi.txt | Đúng bible §5: không nằm trong bảng, không gắn nhãn. | — | — |

## Danh sách lỗi và đề xuất sửa

| # | Mức độ | Nhịp | Vấn đề | Đề xuất sửa (scriptwriter quyết câu chữ) |
|---|---|---|---|---|
| F1 | minor | Header | Header vẫn ghi "Lệnh bible §6 chưa chạy… dự kiến ra khoảng 320". season-2 §2.4 yêu cầu ghi kết quả lệnh vào header. Số đo thật là **324** (locale mặc định). | Ghi "lệnh bible §6: 324" và bỏ phần ước lượng. |
| F2 | minor (thời lượng, không phải lỗi chính xác) | Cột thời điểm | Timeline kết thúc ở 80s, nhưng 324 từ ở ~220 âm tiết/phút ra khoảng 88s, chưa tính outro. Để so sánh, ds25 đếm 332 và chạy 92s. Vẫn nằm trong 70–90s, nhưng sát trần. | Không phải cắt. QA bấm giờ bằng giọng Thanh Bình. Nếu quá 90s thì cắt ở nhịp 2–3 trước (truyện), không cắt chữ "thường/mặc định" ở nhịp 9–10. |
| F3 | minor | 4 → 5 (visual) | Chỉ ba trưởng xóm (Gốm, Chè, Chài) đến ghi tên đăng ký, nhưng Cam chép **bốn** bản bỏ vào bốn hòm, trong đó có xóm Lụa. Hình đang dạy "chưa đăng ký vẫn nhận thư", ngược lại chính câu VO "mỗi xóm **đã đăng ký**" và nhịp 10. | Cho một người xóm Lụa (dân xóm, vì xóm Lụa không có trưởng xóm cố định trong season-2 §4) cũng ghi tên. [Cập nhật 2026-11-03: xóm Lụa nay có bà Tơ; visual nhịp 4 dùng bốn trưởng xóm đăng ký.] Hoặc chỉ chép ba bản, hòm Lụa trống, nhưng như vậy sẽ lệch tiêu đề "bốn hòm thư", nên phương án đầu tốt hơn. |
| F4 | minor | 9 (visual) | Số hiệu "kiểu 'Hai-73'". Theo bible §4, số hiệu là số đơn **kèm tên người gửi**. "Hai-73" là của bà Hai (ds07), còn ở đây người gửi là kho của chú Tào. ds43 đã dùng "Kho-17". | Đổi thành "Kho-…" (vd. "Kho-16") để đúng người gửi và nối sang ds43. Giữ nhắc ds07 bằng hình người xóm soi số hiệu. |
| F5 | minor | 9 (visual) | "Bốn hòm mỗi hòm đang giữ một giá khác nhau" trong khi cảnh chỉ có hai bản giá ("giá 1", "giá 2"). Thêm nữa, nhãn "giá 1 / giá 2" trông như số thứ tự đánh trên thư, nên người xem có thể nghĩ "đánh số là xếp lại được". Như thế lại làm mờ chỗ vừa nói rõ "số hiệu không sắp lại thứ tự". | Vẽ hai giá trị cụ thể bằng hình (vd. hai mức giá khác nhau, hoặc "giá cũ"/"giá mới"), không dùng chữ số thứ tự. Bốn hòm: hai hòm giá cũ, hai hòm giá mới. |
| F6 | minor (liên tục, sửa ở ds41) | ds41 nhịp 15 (teaser), visual | VO teaser ds41 ("mỗi dòng mới, bốn xóm đều muốn biết, người đưa tin chạy tới từng xóm") khớp hook ds42. Nhưng visual ds41 cho **ông Lành** ghi dòng và **Cam** dẫn người đưa tin toả đi với bản chép. Trong khi đó ds42 cho **chú Tào** ghi sổ kho rồi tự sai bốn người đưa tin, và Cam chỉ xuất hiện ở nhịp 4 với vai đầu mối (giải pháp). Visual ds41 vì vậy hé lộ sớm giải pháp và đổi người gửi. | ds41 vẫn đang ở fact_check `pending`, nên sửa visual teaser ds41: người ghi dòng mới là chú Tào ở kho (hoặc chỉ là "một dòng sổ"), người đưa tin là Quýt, Dừa, Mít, Na, chưa có Cam dẫn đầu. Không cần sửa ds42. |
| F7 | minor (liên tục, sửa ở ds43) | ds43 nhịp 2 (visual) | ds43 vẽ "đầu mối 'giá gạo' ở **sân đình** (ds42)", nhưng ds42 đặt đầu mối ở **trạm thư** của Cam, và ghi rõ trạm này vẽ khác trạm ở cổng Đình Sinh (ds36). | Ở storyboard ds43, đổi thành "trạm thư của Cam (ds42)". Không ảnh hưởng gate ds42. |

## Kiểm từng ⚠ và yêu cầu của brief (season-2 §2.5)

| ⚠ / yêu cầu | Ở đâu trong script | Kết quả |
|---|---|---|
| ⚠ 42: "tách rời" không phải điểm khác với hàng đợi (hàng đợi cũng tách rời) | Nhịp 7, 8 | **Đạt.** Nhịp 7 chỉ so một-nhiều với một-một (S2, S9 tr.120). Nhịp 8 nói người gửi không cần biết ai nhận như tính chất của pub/sub, không nói hàng đợi thiếu tính chất này. Toàn script không có chữ "tách rời"/"decoupling" nào trong VO hay on-screen. |
| ⚠ 42: mỗi **đăng ký** nhận một bản | Nhịp 5, 6, 7 | **Đạt.** "Mỗi đăng ký, subscription, nhận một bản". Mỗi xóm = một đăng ký = một hòm. Consumer group để ngoài phạm vi. |
| ⚠ 42: số hiệu nhận ra trùng, không sửa thứ tự | Nhịp 9 (VO, on-screen, visual) | **Đạt.** VO chỉ nói "nhận ra"; on-screen ghi "*không* sắp lại thứ tự"; visual không dùng số hiệu để xếp lại. Chỉ cần làm hình gọn hơn ở F4, F5. |
| Brief: "thường/mặc định" cho at-least-once và thứ tự | Nhịp 7, 9, 10 | **Đạt.** "Nhiều hệ thống mặc định…", "(thường là mặc định)", "không bảo đảm (mặc định)", "thường chỉ nhận tin từ lúc ấy". Không có "luôn"/"không bao giờ". |
| Brief: "người gửi không biết", không nói "không ai biết" | Nhịp 8 | **Đạt.** Visual biên nhận về broker (S3). |
| Brief: không nói broker là điểm chết duy nhất | Nhịp 9 | **Đạt.** Cái giá chỉ gồm độ trễ, phức tạp, khó lần theo, trùng, lệch thứ tự, lệch nhau, tất cả có nguồn S1/S4/S6/S8. |
| Không tên sản phẩm trên màn hình / VO (bible §7.6) | Toàn tập | **Đạt.** grep không thấy Kafka, RabbitMQ, Google, Azure, AWS, SNS, SQS, Service Bus. Không có con số độ trễ hay số ngày giữ tin. |
| Không dùng "bảng" cho pub/sub (season-2 §5) | Toàn tập | **Đạt.** Đầu mối là "kệ có ngăn" + "cuộn giấy đăng ký". Chữ "bảng" chỉ có trong ghi chú outro ("một dòng trong bảng" của script). |
| Mõ chỉ là tín hiệu chuyển phần Engineering | Nhịp 6 | **Đạt.** Chỉ xuất hiện một lần, ở đầu nhịp 6. |
| Hòm thư = message queue (bible §4) | Nhịp 5, 7 | **Đạt.** Mỗi hòm là một hàng đợi riêng của một đăng ký (S2 "virtual queue"; S7). Dòng chú ở nhịp 7 giữ được nhất quán. |
| Độ dài lệnh bible §6 ≤ 330 | Toàn tập | **Đạt: 324.** Header cần ghi số thật (F1). |

## Tiêu chuẩn mùa 2 (season-2 §2.1)
- Mỗi giải pháp có ≥1 nguồn A đã mở lại: đầu mối theo chủ đề / gửi một lần (S1, S3, S7, S9); đăng ký (S1, S3, S4, S9); chép cho mỗi đăng ký một bản vào hòm riêng (S1, S2, S3, S7); người gửi không biết ai nhận / ai xử lý xong (S1, S3, S9); cái giá (S1, S4, S6, S8); khác hàng đợi (S2, S9). **Đạt.**
- Nhịp "Khác với làng" có nguồn A (S4, S6, S2). **Đạt.**

## Liên tục series
- ds03–04 (hòm thư = queue, một thư một người nhận): nhắc bằng hình ở nhịp 7, đúng bible §7.7.
- ds07 (số hiệu): dùng đúng nghĩa idempotency key. Ký hiệu nên đổi sang người gửi là kho (F4).
- ds36 (trạm ở cổng = API gateway): trạm thư được ghi chú vẽ khác hẳn. Tốt.
- ds38 (số đếm = Lamport): không dùng. Tốt.
- ds41 → ds42: VO teaser khớp. Visual teaser ds41 lệch người gửi và hé lộ Cam (F6, sửa ở ds41).
- ds42 → ds43: teaser khớp hook ds43 và outline hàng 43. Địa điểm đầu mối ở ds43 lệch (F7, sửa ở ds43).

## Code
- Không có code trên màn hình. `research/code/` trống (đúng notes §9), không có gì để chạy lại. Thuật ngữ trên màn hình đúng tên khái niệm chuẩn.

## Hook & tiêu đề
- Hook #1 "Một tin giá gạo, bốn lá thư, bốn người chạy" được nhịp 2–3 và 5–7 chứng minh. Tiêu đề "Một tin, bốn hòm thư" khớp đúng hình nhịp 5 (cần F3 để bốn hòm đều là của xóm đã đăng ký). Không clickbait.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII. Không có tên công ty, sản phẩm hay sự cố thật trên video.
- [x] Checklist ẩn danh: không áp dụng (không có EXPERIENCE).
- [x] Checklist bảo mật: không áp dụng (pillar SYS, không có nội dung tấn công).
- [x] Không xóm nào là "xóm xấu"; không gắn vùng miền, dân tộc (season-2 §4).

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 7 (F1–F7; F6 sửa ở ds41, F7 sửa ở ds43)
- **Verdict: passed.** Nên sửa F1, F3, F4, F5 trước storyboard (đều là header hoặc visual, không đổi số âm tiết VO). F2 để QA bấm giờ.

---

## Kiểm chứng độc lập bản v1.4 — 2026-11-07

**Kết quả: passed** — 0 blocker, 0 major. Người kiểm bản này không viết kịch bản. Kiểm lại bản hiện tại và chênh lệch v1.2 → v1.4 trong Git; tự mở S1 (Microsoft Publisher-Subscriber pattern), S2 (Service Bus overview), S3 (Google Pub/Sub basics) và S4 (Google Subscription overview), không dựa riêng vào bản kiểm trước. Các tính chất cấu hình mặc định trong S4 được hiểu là ví dụ triển khai, không phải quy luật mọi hệ thống.

| Nhịp | Kiểm tra bản v1.4 | Kết luận |
|---|---|---|
| 1–3 | Hook một tin/bốn thư; người gửi phải nhớ bên nhận và gửi riêng. Chuyển năm làng thành năm xóm là bối cảnh hư cấu. | ASSUMPTION, minh họa khớp S1; hook được nội dung chứng minh. |
| 4–5 | Chủ đề, bốn xóm đăng ký và bốn hòm; một lần gửi, thư chờ khi xóm vắng, thêm một chặng. | ASSUMPTION khớp S1–S3; đủ bốn đăng ký; không nói thư được giữ mãi. |
| 6–7 | Publisher, topic, subscription, broker và fan-out; so sánh hàng đợi một người xử lý. | FACT verified S1–S3. Mỗi đăng ký nhận một bản trong mô hình minh họa không có bộ lọc; một subscription có thể có nhiều consumer. Queue cũng tách rời, không được mô tả là điểm khác. |
| 8 | Người gửi không cần biết ai nhận/xử lý; thêm đăng ký không sửa publisher. | FACT verified S1, S3 trong mô hình một chiều; biên nhận hướng về broker. |
| 9 | Độ trễ/phức tạp/truy vết; giao lại và trùng; số hiệu nhận ra trùng; thứ tự và trạng thái lệch. | FACT verified S1, S4; hình không dùng số hiệu sắp lại. At-least-once và thứ tự không bảo đảm được giới hạn bằng “nhiều hệ thống/mặc định”; không áp dụng cho mọi cấu hình. |
| 10 | Đăng ký muộn thường không nhận tin cũ, trừ khi có cơ chế giữ tin cũ. | FACT verified S4 đối với ví dụ dịch vụ; “thường” và ngoại lệ phải giữ. Chỉ giữ tin có thể cần thêm thao tác replay, không ngụ ý tự giao lại. |
| 11–12 | Câu kết và teaser bốn xóm xa; các trưởng xóm và địa lý. | OPINION/ASSUMPTION; khớp season-2 và outline-s2 hàng 42; xóm Chợ có chú Tào nên không tính trong bốn xóm xa. |

- Mọi chữ kỹ thuật trên màn hình nằm trong các nhịp 6–10 đã kiểm; không có code, số liệu benchmark, sản phẩm, CVE, PII hoặc trải nghiệm cá nhân. Tên nhân vật là hư cấu. Các nguồn được mở là nguồn hạng A.
- Lệnh đếm của bible cho 312, khớp header; thời lượng thật phải lấy từ VO. Các ghi chú F2, F6, F7 ở bản kiểm trước vẫn cần lưu ý khi dựng/QA và xử lý liên tập; F3–F5 đã được sửa trong v1.4.
- Ràng buộc dựng: giữ “thường/mặc định”, thể hiện bốn đăng ký trước bốn hòm, và tránh vẽ retention như tự động replay. Chỉ đánh giá nội dung script tại gate này, chưa đánh giá video.
