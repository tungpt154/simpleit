# Publish — 2026-042-ds42-mot-tin-bon-hom-thu

> Agent chỉ chuẩn bị. Con người kiểm tra lại và tự đăng. Chưa đăng; `status.yaml > published` để trống.
> Chỉ bản **vi**. Bản **en**: tạm dừng (xem docs/03), không soạn.

## Điều kiện đầu vào
- `status.yaml` (cập nhật 2026-11-07): `stage: qa`, `gates.fact_check: passed`, `gates.qa: pending`.
- `fact_check: passed`: script v1.4, kiểm độc lập 2026-11-07 (0 blocker, 0 major; `fact-check.md` mục "Kiểm chứng độc lập bản v1.4"). Vòng đầu 2026-11-01 cũng passed (0 blocker, 0 major, 7 minor).
- `qa: pending`: bản hiện hành là `exports/2026-042-ds42-mot-tin-bon-hom-thu.vi.draft.mp4`, SHA-256 `ee3eadc81a66f9428f3cd7c99fcb783a0000bdf37a02ab06166a458152cccb9f` (theo qa.md). Vòng 1 (bản a662…) failed với 2 major; hai major Q1/Q2 đã được sửa và kiểm lại, Q3-Q5 (minor) đã xử lý. **Chưa có chứng nhận QA passed**: còn mục mở trong qa.md (xem mục kế tiếp).
- **Điều kiện để đăng:** (1) QA chuyển `gates.qa: passed` cho đúng hash sẽ đăng; (2) người publish (con người) tự đăng. Cho tới lúc đó **không đăng** và không nâng `stage` lên `publish-ready`. File này chuẩn bị sớm theo yêu cầu, không thay cho gate.

## Điều kiện còn mở và checklist nghe tai
Mục mở trong `qa.md` (chưa làm, công cụ QA không nghe được audio):
- [ ] Nghe/xem liền toàn bộ 0.00-79.46s của **đúng hash ee3ead…** (đồng bộ, phát âm, nhạc không lấn lời).
- [ ] Xem các frame và chuyển cảnh còn lại ở độ phân giải đủ lớn, nhất là cửa sổ chuyển nhịp và cảnh topic -> subscription.
- [ ] QA đối chiếu chân mô tả với `publish.md` này (qa.md mục cuối; chưa thực hiện).
- [ ] Số đo kỹ thuật gắn đúng hash (xem "Thông tin chung").

Checklist nghe tai. Mốc lấy từ `assets/audio/vo.vi/vo.json` (tổng 78.94s, giọng Thanh Bình), đối chiếu storyboard. ASR chỉ là proxy, **không** coi là đã nghe xác nhận; nghe thấy lỗi rõ thì không đăng, báo lại để tạo lại VO nhịp tương ứng.
- [ ] **"fan-out"** nhịp 7 (38.52-43.24s): `pronunciation.tsv` ghi `ear?` (ASR câu mẫu nhầm "find out"). Phải nghe ra "fan-out" rõ.
- [ ] **"publish/subscribe", "topic", "subscription"** nhịp 6 (30.06-38.22s): tsv ghi `ok` nhưng "vẫn cần nghe VO"; ASR ra "publish trên subscribe", "topik". QA cũng yêu cầu nghe rõ cả khoảng 30.06-43.24s.
- [ ] **Tiếng mõ** ở đầu nhịp 6 (≈30.06s): đúng một tiếng, ngay trước "Trong hệ thống"; nhạc không lấn lời.
- [ ] **"chú Tào"** nhịp 2 (2.78-8.06s; ASR "trú tạo"), nhịp 3 (8.36-15.72s; ASR "tao"), nhịp 4 (16.02-22.26s; ASR "tao"), và nhịp 12 (70.50-76.02s; ASR "chúng ta qúy"). Phải nghe ra "chú Tào" (qa.md đặc biệt yêu cầu 70.50-76.02s).
- [ ] **"Cam"** nhịp 4-5 (ASR "chăm" ở nhịp 5, 22.56-29.76s): phải nghe ra tên "Cam".
- [ ] **"giá"** nhịp 1 (0.00-2.48s; ASR "xóa"), **"trễ"** nhịp 9 (49.12-61.12s; ASR "chẽ"), **"Khác"/"trừ"** nhịp 10 (61.42-66.94s; ASR "khắc"/"chứ"), **"hàng đợi"** nhịp 7 (ASR "đời"), **"bản"** nhịp 7 (ASR "bạn"): kiểm bằng tai.
- [ ] Nhịp 9 (49.12-61.12s) dài nhất: nghe "ít nhất một lần", "số hiệu", "sai thứ tự" rõ, ngắt ý tự nhiên.
- [ ] Nhịp 12 (70.50-76.02s): ngắt ở "Nhưng rồi…" tự nhiên.
- [ ] **Câu outro** "Follow kênh và ấn thích để không bỏ lỡ video mới!" (76.62-78.94s): nghe "Follow" tự nhiên, đúng nguyên văn.
- [ ] Mốc con hình/phụ đề chỉ được kiểm bằng khung hình, chưa xem liền có tiếng.

## Thông tin chung
- File đăng: `exports/2026-042-ds42-mot-tin-bon-hom-thu.vi.draft.mp4` (tên file còn hậu tố `.draft`; người đăng xác nhận đúng file/hash ee3ead… trước khi dùng).
- Số đo (theo qa.md, **đo trên bản 500dbc**): H.264/AAC, 1080x1920, **24 fps**, 79.458333s, -14.0 LUFS integrated, true peak -1.7 dBFS. Bản ee3ead… chỉ sửa hình ở hai vị trí (nhãn biên nhận, trang teaser) nhưng **chưa được đo lại**: qa.md yêu cầu giữ số đo máy gắn đúng hash. Số đo trên là tham chiếu, cần đo lại bản đăng thật. VO 78.94s (vo.json). Chưa có số đo riêng của ee3ead… ở lượt này, không suy diễn.
- Phụ đề: `captions/ds42.vi.srt` (33 cue; cue 33 là outro nguyên văn, 76.62-79.18s). Theo qa.md: 33 cue ghép đúng nguyên văn 13 nhịp VO, không cue chồng thời gian, không cue ngắn dưới 1.2s. SRT không có cue disclaimer (disclaimer "Làng hư cấu" / "Giọng đọc TTS" nằm cháy trên hình ở đuôi tập).
- Tập 42/60, mùa 2, chương II. Khái niệm chính: **publish/subscribe**; liên quan: topic, subscription, fan-out, khác hàng đợi (một tin tới mọi đăng ký, so với một lá một người nhận), cái giá (độ trễ, độ phức tạp, khó lần theo một tin, giao ít nhất một lần nên có thể trùng, thứ tự không bảo đảm, các bên có thể lệch nhau), đăng ký muộn thường chỉ nhận tin từ lúc đăng ký.
- Nhãn nội dung AI cần bật: **có** (giọng đọc TTS). Từng nền tảng (theo `series/dinh-sinh/publish-notes.md`):
  - Facebook Reels: **BẬT** công cụ khai báo AI ("realistic-sounding audio digitally created").
  - TikTok: **BẬT** nhãn AI-generated (điều kiện bắt buộc chưa xác minh; chọn phương án an toàn).
  - YouTube Shorts: theo tiêu chí hiện tại **không bắt buộc** (hoạt hình, không có người thật hay cảnh thật bị làm giả); vẫn giữ dòng TTS trong mô tả; nếu Studio hỏi về giọng tổng hợp thì khai báo trung thực. (Bật thêm cũng không sai.)
- Cả ba nền tảng cho phép nội dung AI; licence TTS được phép (người làm xác nhận 2026-10-26, `publish-notes.md`).
- **Chân mô tả bắt buộc** (chèn nguyên văn, cả 3 nền tảng, không biến thể):
  ```
  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
  ```
- Câu chốt kênh "Follow kênh và ấn thích để không bỏ lỡ video mới!" đã có trong lời đọc, phụ đề (cue 33). Không lặp lại trong caption.
- Giới hạn ký tự caption TikTok/Facebook chưa xác minh (docs/04). Bản TikTok giữ ngắn nhất; tiêu đề YouTube < 100 ký tự. Nếu bị cắt: cắt đoạn diễn giải và bớt nguồn phụ trước; **luôn giữ ít nhất một link hạng A và cả hai dòng chân mô tả** (season-2 §2.2).
- Lịch đăng dự kiến: _do người quyết định_ (YYYY-MM-DD HH:MM giờ VN), chỉ sau khi QA passed.
- Hashtag viết không dấu, chữ thường, `#chuyenlangdinhsinh` đứng đầu, 5-6 thẻ; riêng `#Shorts` viết hoa. Nháp storyboard có `#ChuyenLangDinhSinh #SystemDesign #PubSub #LapTrinh` (có hoa, chỉ 4 thẻ); đã chuẩn hoá theo quy ước. Người đăng có thể đổi.
- **Không số liệu, không tên sản phẩm trong lời/hình.** Không nêu độ trễ, số ngày giữ tin, tên hệ thống pub/sub cụ thể hay so sánh sản phẩm (ngoài phạm vi brief). Tên nhà cung cấp chỉ xuất hiện trong **tên tài liệu nguồn** ở dòng "Nguồn" và pin comment. Các con số trong chuyện ("một tin", "bốn", "năm xóm") là minh hoạ hư cấu.
- **Ảnh bìa / thumbnail:** chọn thủ công trong khung UI nền tảng, ưu tiên khung hook (nhịp 1, 0.00-2.48s: một tin thành bốn lá thư, bốn người chạy bốn hướng; plaque "1 tin -> 4 lá thư -> 4 người chạy") hoặc khung mặt sau sơ đồ (nhịp 6, từ ≈30.06s). Lượt này chưa xem và chọn khung cụ thể.

### Nguồn (từ `research/sources.md` của tập này; truy cập lần cuối 2026-11-01; **chưa kiểm link ở lượt làm này**, không có công cụ web)
| ID | Hạng | Nguồn | Dùng trong |
|----|------|-------|------------|
| S1 | **A** | Microsoft Azure Architecture Center, "Publisher-Subscriber pattern" (https://learn.microsoft.com/en-us/azure/architecture/patterns/publisher-subscriber) | caption (cả 3), pin comment (người gửi không cần biết ai nhận; cái giá; xử lý idempotent) |
| S3 | **A** | Google Cloud, Pub/Sub: "Overview of the Pub/Sub service" (https://cloud.google.com/pubsub/docs/pubsub-basics) | caption (cả 3), YouTube, pin comment (topic, subscription, mỗi subscription một bản, fan-out) |
| S2 | **A** | Microsoft Learn, "Azure Service Bus Queues, Topics, and Subscriptions" (https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-queues-topics-subscriptions) | YouTube, pin comment (hàng đợi một-một so với pub/sub một-nhiều) |
| S4 | **A** | Google Cloud, Pub/Sub: "Subscription overview" (https://cloud.google.com/pubsub/docs/subscription-overview) | YouTube, pin comment (đăng ký muộn, giữ tin cũ, giao ít nhất một lần) |
| S9 | **A** | Eugster, Felber, Guerraoui, Kermarrec, "The Many Faces of Publish/Subscribe", ACM Computing Surveys 35(2), 2003, tr. 114-131 (bản PDF đọc được: https://www.cs.ru.nl/~pieter/oss/manyfaces.pdf) | YouTube, pin comment (khái niệm gốc) |

- **Lưu ý đánh số:** ID theo `research/sources.md` của **tập này**. S5-S8 có trong sources nhưng không dùng ở caption. Nguồn S2-S8 là tài liệu sản phẩm, chỉ làm nguồn khái niệm; S4 mô tả hành vi mặc định của một dịch vụ cụ thể, không phải quy luật mọi hệ thống. S9 là bản PDF trên trang môn học của một trường (không phải trang nhà xuất bản); sources.md ghi header và số trang khớp ACM/Crossref.
- Người đăng mở lại link trước khi dán (kiểm tra còn mở được).
- Bám nội dung đã fact-check (passed, script v1.4), không thêm khẳng định mới:
  - publish/subscribe: người gửi đưa tin vào một chủ đề (topic); mỗi đăng ký (subscription) nhận một bản; một tin chép ra nhiều bản (fan-out) (S1, S2, S3, S9). Nói **"mỗi đăng ký"**, không nói "mỗi người nhận";
  - khác hàng đợi: một tin tới mọi đăng ký, so với một lá một người nhận xử lý (S2, S9 tr.120); trong chuyện, mỗi đăng ký giống một hòm thư riêng;
  - người gửi không cần biết ai nhận, cũng không biết ai đã xử lý xong; thêm bên nhận, bên gửi không phải sửa (S1, S3, S9);
  - cái giá: thêm độ trễ, thêm phức tạp, khó lần theo một tin (S1); nhiều hệ thống mặc định giao ít nhất một lần nên tin có thể tới trùng (S4, S2, S1); bên nhận dùng số hiệu (idempotency key) để nhận ra tin trùng (S1); thứ tự không được bảo đảm theo mặc định, các bên nhận có thể lệch nhau (S1, S4, S6, S8);
  - đăng ký muộn thường chỉ nhận tin từ lúc ấy trở đi, trừ khi hệ thống được cài để giữ tin cũ (S4, S6, S2);
  - câu kết "Người gửi không cần biết ai nghe. Ai cần nghe thì tự đăng ký." là `OPINION` (câu kết series, đúng về kỹ thuật); trong caption luôn mở bằng "Theo mình".
  - **Không** viết số hiệu sắp xếp lại thứ tự (số hiệu chỉ giúp nhận ra tin trùng); **không** viết pub/sub luôn giao đúng một lần hoặc không bao giờ mất tin; **không** viết "chỉ pub/sub mới tách rời" hay hàng đợi thì không tách rời (hàng đợi cũng tách rời); **không** viết broker là điểm chết duy nhất; **không** viết mọi hệ thống đều mặc định giao ít nhất một lần hay không bảo đảm thứ tự (luôn "nhiều hệ thống", "mặc định"); **không** viết đăng ký muộn luôn mất tin cũ hoặc giữ tin cũ là tự động gửi lại; **không** nêu số độ trễ, số ngày giữ tin; **không** nêu sản phẩm hay công cụ cụ thể là lời khuyên.
- Nhân vật và cảnh (chú Tào, Cam, Quýt, Dừa, Mít, Na, năm xóm, hòm thư, giá gạo, "xuất mười bao") là **hư cấu/ASSUMPTION**, không phải số liệu hay sự kiện thật. Phần teaser cuối (chú Tào ghi sổ xong, chưa kịp báo Cam thì bị gọi đi, bốn xóm xa không hay) là truyện nối sang tập 43, không phải khẳng định kỹ thuật.

## TikTok
- **vi** — Caption:
  ```
  Một tin giá gạo, bốn lá thư. Chú Tào chỉ đưa tin cho trạm thư một lần; xóm nào cần thì tự đăng ký, trạm chép cho mỗi xóm một bản bỏ vào hòm thư. Trong hệ thống, đó là publish/subscribe: người gửi đưa tin vào một chủ đề (topic), mỗi đăng ký (subscription) nhận một bản (fan-out). Cái giá: thêm độ trễ, thêm phức tạp; nhiều hệ thống mặc định giao ít nhất một lần nên tin có thể tới trùng, và thứ tự không được bảo đảm. Theo mình, người gửi không cần biết ai nghe; ai cần nghe thì tự đăng ký. Nguồn: Microsoft Azure Architecture Center, Publisher-Subscriber pattern https://learn.microsoft.com/en-us/azure/architecture/patterns/publisher-subscriber

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #systemdesign #pubsub #kientrucphanmem #backend #hocit
  ```
  Hashtag (6): #chuyenlangdinhsinh #systemdesign #pubsub #kientrucphanmem #backend #hocit
- Nhãn AI: **bật** AI-generated.
- **en** — tạm dừng.

## YouTube Shorts
- **vi** — Tiêu đề (≈69 ký tự, dưới 100): `Một tin, bốn hòm thư — publish/subscribe là gì? Chuyện làng Đình Sinh`
  - Biến thể có nhãn series (≈61 ký tự): `Publish/subscribe là gì? Một tin, bốn hòm thư (Đình Sinh #42)`
- Mô tả:
  ```
  Ở làng Đình Sinh, giá gạo đổi là chú Tào phải tự nhớ xóm nào cần tin rồi gửi từng xóm. Thêm một xóm là sửa danh sách; xóm vắng thì chú bỏ việc kho đi gửi lại. Cam, trưởng trạm thư, lập đầu mối theo chủ đề: xóm nào cần thì tự đăng ký, chú Tào chỉ đưa tin cho Cam một lần. Cam chép cho mỗi xóm đã đăng ký một bản, bỏ vào hòm thư của xóm ấy. Xóm vắng, thư nằm chờ trong hòm. Đổi lại, tin đi thêm một chặng.

  Trong hệ thống, đây là publish/subscribe: người gửi đưa tin vào một chủ đề (topic); mỗi đăng ký (subscription) nhận một bản; một tin chép ra nhiều bản gọi là fan-out. Ở hàng đợi, mỗi lá thường chỉ một người nhận xử lý. Người gửi không cần biết ai nhận, cũng không biết ai đã xử lý xong; thêm bên nhận, bên gửi không phải sửa. Cái giá: thêm độ trễ, thêm phức tạp, khó lần theo một tin. Nhiều hệ thống mặc định giao ít nhất một lần nên tin có thể tới trùng; bên nhận dùng số hiệu (idempotency key) để nhận ra tin trùng, số hiệu không dùng để sắp lại thứ tự. Thứ tự không được bảo đảm theo mặc định, và các bên nhận có thể lệch nhau. Khác với làng: đăng ký muộn thường chỉ nhận tin từ lúc ấy trở đi, trừ khi hệ thống được cài để giữ tin cũ.

  Theo mình, người gửi không cần biết ai nghe; ai cần nghe thì tự đăng ký.

  Lưu ý: câu chuyện trong làng là minh hoạ. Video chỉ giới thiệu khái niệm; hành vi cụ thể (giao trùng, thứ tự, giữ tin cũ) tuỳ từng hệ thống và cấu hình, không phải hướng dẫn cấu hình cho hệ thống của bạn.

  Nguồn tham khảo:
  - S1: Microsoft Azure Architecture Center, Publisher-Subscriber pattern: https://learn.microsoft.com/en-us/azure/architecture/patterns/publisher-subscriber
  - S3: Google Cloud, Pub/Sub, Overview of the Pub/Sub service (topic, subscription, fan-out): https://cloud.google.com/pubsub/docs/pubsub-basics
  - S2: Microsoft Learn, Service Bus Queues, Topics, and Subscriptions (hàng đợi so với pub/sub): https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-queues-topics-subscriptions
  - S4: Google Cloud, Pub/Sub, Subscription overview (đăng ký muộn, giữ tin cũ, giao ít nhất một lần): https://cloud.google.com/pubsub/docs/subscription-overview
  - S9: Eugster et al., The Many Faces of Publish/Subscribe, ACM Computing Surveys 2003: https://www.cs.ru.nl/~pieter/oss/manyfaces.pdf

  Chuyện làng Đình Sinh, tập 42/60, mùa 2.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #systemdesign #pubsub #kientrucphanmem #backend #Shorts
  ```
  Hashtag (6, gồm #Shorts): #chuyenlangdinhsinh #systemdesign #pubsub #kientrucphanmem #backend #Shorts
- Phụ đề: tải `captions/ds42.vi.srt` (phụ đề cháy đã có). SRT không có cue disclaimer và không chồng thời gian, nên không cần bỏ cue nào; sau upload kiểm Studio hiển thị đúng.
- Nhãn AI: không bắt buộc theo tiêu chí hiện tại; trả lời trung thực nếu Studio hỏi.
- **en** — tạm dừng.

## Facebook Reels
- **vi** — Caption:
  ```
  Giá gạo đổi, chú Tào phải tự nhớ xóm nào cần tin rồi gửi từng xóm; thêm xóm là sửa danh sách. Cam, trưởng trạm thư, lập đầu mối theo chủ đề: xóm nào cần thì tự đăng ký, chú Tào chỉ đưa tin một lần, Cam chép cho mỗi xóm đã đăng ký một bản bỏ vào hòm thư. Đổi lại, tin đi thêm một chặng.

  Trong hệ thống, đây là publish/subscribe: người gửi đưa tin vào một chủ đề (topic), mỗi đăng ký (subscription) nhận một bản (fan-out). Ở hàng đợi, mỗi lá thường chỉ một người nhận xử lý. Người gửi không cần biết ai nhận; thêm bên nhận, bên gửi không phải sửa. Cái giá: thêm độ trễ, thêm phức tạp, khó lần theo một tin. Nhiều hệ thống mặc định giao ít nhất một lần nên tin có thể tới trùng (số hiệu giúp nhận ra tin trùng, không sắp lại thứ tự), thứ tự không được bảo đảm, các bên nhận có thể lệch nhau. Khác với làng: đăng ký muộn thường chỉ nhận tin từ lúc ấy trở đi, trừ khi hệ thống được cài để giữ tin cũ.

  Theo mình, người gửi không cần biết ai nghe; ai cần nghe thì tự đăng ký.

  Tập 42/60 "Chuyện làng Đình Sinh". Câu chuyện trong làng là minh hoạ; hành vi cụ thể tuỳ từng hệ thống và cấu hình.

  Nguồn: Microsoft Azure Architecture Center, Publisher-Subscriber pattern https://learn.microsoft.com/en-us/azure/architecture/patterns/publisher-subscriber · Google Cloud, Pub/Sub, Overview of the Pub/Sub service https://cloud.google.com/pubsub/docs/pubsub-basics

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #systemdesign #pubsub #kientrucphanmem #backend
  ```
  Hashtag (5): #chuyenlangdinhsinh #systemdesign #pubsub #kientrucphanmem #backend
- Nhãn AI: **bật** công cụ khai báo AI khi đăng.
- **en** — tạm dừng.

## Câu hỏi ghim và nội dung ghim
Câu hỏi gợi thảo luận (pin comment):
> Ở hệ thống bạn đang làm, khi thêm một bên cần nhận tin mới thì bên gửi có phải sửa gì không? Và bên nhận của bạn xử lý thế nào nếu cùng một tin tới hai lần?

Nội dung ghim kèm (tuỳ nền tảng cho phép):
> Đọc thêm: Microsoft Azure Architecture Center, Publisher-Subscriber pattern https://learn.microsoft.com/en-us/azure/architecture/patterns/publisher-subscriber (S1, hạng A; người gửi không cần biết ai nhận, cái giá, xử lý trùng); Google Cloud, Pub/Sub, Overview https://cloud.google.com/pubsub/docs/pubsub-basics (S3, hạng A; topic, subscription, fan-out); Microsoft Learn, Service Bus Queues, Topics, and Subscriptions https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-queues-topics-subscriptions (S2, hạng A; hàng đợi so với pub/sub); Google Cloud, Pub/Sub, Subscription overview https://cloud.google.com/pubsub/docs/subscription-overview (S4, hạng A; đăng ký muộn, giữ tin cũ); Eugster et al., The Many Faces of Publish/Subscribe https://www.cs.ru.nl/~pieter/oss/manyfaces.pdf (S9, hạng A). Hành vi cụ thể (giao trùng, thứ tự, giữ tin cũ) tuỳ từng hệ thống và cấu hình; câu chuyện trong phim chỉ là minh hoạ.

Lưu ý trả lời comment:
- Nếu ai kể chuyện thực tế, người quản lý kênh không trích tên công ty/khách hàng; không nêu số liệu của hệ thống cụ thể như một sự thật chung.
- Không trả lời theo hướng: số hiệu sắp lại được thứ tự; pub/sub bảo đảm giao đúng một lần hoặc không mất tin; hàng đợi thì không tách rời; một sản phẩm cụ thể "tốt nhất" (so sánh sản phẩm, partition, consumer group nằm ngoài phạm vi).
- Hỏi về chi tiết "giữ tin cũ": nói rõ đó là cấu hình tuỳ hệ thống, giữ lại không đồng nghĩa tự gửi lại, có thể cần thao tác đọc lại riêng.
- Hỏi "vậy chú Tào ghi sổ xong mà quên báo thì sao": đó là mầm tập sau, không hứa ngày, không nêu giải pháp chưa có trong video.

## Gợi ý tập tiếp theo
- **Tập 43 (outline-s2 hàng 43): "Ghi sổ rồi, quên báo"**; khái niệm: transactional outbox (dual-write problem, at-least-once, idempotent consumer). Nối trực tiếp teaser cuối tập 42 (chú Tào ghi sổ xong, chưa kịp báo Cam thì bị gọi đi). Không hứa ngày phát hành, và caption tập 42 không nêu giải pháp của tập 43.
- Gợi ý nhẹ cho người quản lý kênh (không phải nội dung đăng): đăng sau tập 41 "Sổ chỉ ghi thêm, không tẩy", nếu ghim danh sách phát chương II (tập 37-44) thì thêm tập này vào.

## Việc con người làm trước khi đăng
1. **[GATE] Chờ QA passed.** `gates.qa` hiện là `pending`. Chỉ đăng khi QA chuyển passed cho đúng hash sẽ đăng (hiện hành ee3ead…). Không tự nâng `stage`, không sửa `status.yaml` trước khi QA xong.
2. **[ĐIỀU KIỆN QA] Nghe/xem liền toàn bộ 0.00-79.46s có tiếng** theo checklist nghe tai: ưu tiên "fan-out" (nhịp 7, `ear?`), cụm publish/subscribe/topic/subscription (30.06-43.24s), "chú Tào" (nhịp 12, 70.50-76.02s), tiếng mõ ≈30.06s, outro 76.62-78.94s. Lỗi nghe thấy rõ thì không đăng, báo lại để tạo lại VO nhịp tương ứng.
3. **Xem các frame/chuyển cảnh còn lại** ở độ phân giải đủ lớn (qa.md), nhất là chuyển nhịp và cảnh topic -> subscription (≈30-43s).
4. **Minor/lưu ý còn mở trong qa.md** (không chặn riêng, người quyết định chấp nhận hay yêu cầu dựng lại nhỏ):
   - Q3 (≈47.5s, nhịp 8): nhãn biên nhận đặt dưới publisher, có thể đặt gần đường hồi về broker hơn; qa.md không thấy lỗi major.
   - Q5 (≈17.5-20.5s nhịp 4; ≈74.5s nhịp 12): hành động trình bày bằng sơ đồ/nhãn thay vì diễn hoạt đầy đủ, QA chấp nhận như đơn giản hoá của bản nháp.
   - Q4 đã sửa (cảnh kết đủ bốn hòm có thư, ≈69.5s). Q1/Q2 (major cũ) đã sửa: nhãn kỹ thuật >= 44px, nguyên ý "số hiệu = idempotency key / nhận ra tin trùng / không sắp lại thứ tự" trên hình khoảng 49.12-57.5s.
5. **Đo lại số liệu kỹ thuật cho đúng hash ee3ead…** (độ dài, 24 fps, LUFS, true peak) và ghi vào qa.md; số ở "Thông tin chung" lấy từ bản 500dbc.
6. **Bật nhãn AI** theo "Thông tin chung": Facebook Reels bật; TikTok bật; YouTube Shorts không bắt buộc, khai báo trung thực nếu Studio hỏi. Kiểm lại giao diện từng nền tảng vì chính sách thay đổi (docs/04 chưa xác minh điều kiện TikTok).
7. **Xem chạy liền trên điện thoại thật, trong khung UI TikTok/Reels/Shorts:** hook 3s đầu (nhịp 1) hiểu được khi tắt tiếng; safe zone phụ đề; nhãn kỹ thuật đọc được.
8. **Kiểm caption sau khi dán** còn đủ **chân mô tả bắt buộc** (hai dòng "làng hư cấu" và TTS) trên cả ba nền tảng, và QA đối chiếu chân mô tả (việc qa.md còn mở).
9. **24 fps chưa xác nhận trên nền tảng thật** (docs/04). Đăng **nháp/riêng tư** trước (TikTok draft, YouTube Shorts Private/Unlisted, Facebook Reels bản nháp), kiểm tra độ mượt sau khi nền tảng re-encode, rồi mới công khai.
10. **Phụ đề SRT:** 33 cue; sau upload xem nền tảng hiển thị đúng chưa.
11. **Ảnh bìa:** chọn thủ công (xem "Thông tin chung").
12. Mở lại các link nguồn (S1, S2, S3, S4, S9) trước khi dán (chưa kiểm link ở lượt này). Nếu muốn caption gọn, bỏ dòng "Nguồn" khỏi TikTok/Facebook và chỉ giữ ở pin comment, nhưng vẫn giữ ít nhất một link hạng A và cả hai dòng chân mô tả.
13. **Liên tập (từ fact-check, chưa xác minh đã xử lý):** F6 (visual teaser ds41 lệch người gửi) và F7 (storyboard ds43 ghi "sân đình" thay vì trạm thư của Cam) cần xử lý ở ds41/ds43, không chặn ds42.
14. Chọn lịch đăng; sau khi đăng, người điền URL vào `status.yaml > published`.
