# Publish — 2026-034-ds34-mot-tram-la-thu-mot-tram-cai-bat

> Agent chỉ chuẩn bị. Con người kiểm tra lại và tự đăng. Chưa đăng; `status.yaml > published` để trống.
> Chỉ bản **vi**. Bản **en**: tạm dừng (xem docs/03), không soạn.
> Điều kiện đầu vào (theo `status.yaml`, cập nhật 2026-11-05, `stage: qa`): `gates.fact_check: passed` (re-check độc lập script v3.1, 2026-11-04: 0 blocker, 0 major, 1 minor là ghi chú nội bộ cũ); **`gates.qa: pending`**. qa.md (bản render sau sửa chồng hình, 2026-11-05): **hình đạt**, 0 blocker, 0 major, 4 minor (#1-#4), **chưa ai nghe giọng đọc/nhạc của MP4 cuối** (reviewer không nghe được, chủ series chưa nghe). Vì gate QA chưa `passed`, bản chuẩn bị này **chưa được phép đăng** cho tới khi mục "Điều kiện" bên dưới xong và `gates.qa` được cập nhật.

## ĐIỀU KIỆN TRƯỚC KHI ĐĂNG: nghe MP4 cuối, rồi mới chuyển `gates.qa`
- qa.md ghi rõ: mục nghe VO là việc còn mở của con người; **không chuyển publish-ready trước khi nghe duyệt**. Nghe thấy lỗi rõ thì **không đăng**, báo lại để tạo lại VO nhịp tương ứng.
- `pronunciation.tsv` mới đối chiếu qua chữ, chưa qua tai. Trạng thái hiện tại:
  - `round trip`: **ear?**
  - `chatty I/O` (TTS: "chát ti ai ô"): **ear?**
  - `N+1` (TTS: "en cộng một"): **ear?**
  - `batching` (TTS: "bát ching"): **ear?**
  - `pagination`: **ear-ok** (chủ series chọn mẫu 1, giữ nguyên tiếng Anh, 2026-11-04)
- Checklist nghe tai (mốc theo `captions/ds34.vi.srt`, cue 13-31; qa.md không nêu mốc riêng cho từng thuật ngữ):
  - [ ] **"round trip"** ≈32.1-35.0s (cue 13), ngay sau tiếng mõ; câu dẫn cố định "Trong hệ thống…" của series.
  - [ ] **"chatty I/O"** và **"N+1"** ≈44.8-48.9s (cue 18): "I/O" đọc thành "ai ô" và "N+1" thành "en cộng một" phải nghe tự nhiên, đúng nghĩa.
  - [ ] **"batching"** ≈48.9-52.5s (cue 19) và **"pagination"** ≈60.2-62.3s (cue 23).
  - [ ] Nhịp ngắt câu; **độ lớn đàn tranh/mõ so với lời** (qa.md yêu cầu nghe).
  - [ ] Câu **"Follow kênh và ấn thích để không bỏ lỡ video mới!"** (≈77.8-80.3s): đúng câu outro, "Follow" tự nhiên.
- Sau khi nghe: cập nhật `gates.qa` sang `passed` (hoặc `failed` kèm timestamp). Nếu phải tạo lại VO hay dựng lại hình, mọi số đo trong "Thông tin chung" phải kiểm lại và nhờ QA xem lại phần đã đổi.

## Thông tin chung
- File đăng: `exports/2026-034-ds34-mot-tram-la-thu-mot-tram-cai-bat.vi.all.mp4`. Số đo **theo qa.md** (bản sha256 `9ea05301b1dca1bb91c21433b6afd7ad809361327cde99b396ca2038a276e1da`, mtime 2026-11-05 00:29): **80,875s**, **1080x1920**, **24 fps** (avg 24/1), H.264 High yuv420p / AAC LC 48 kHz stereo, **-14,0 LUFS** integrated (LRA 2,6 LU), **true peak -1,7 dBFS**. Agent không chạy được lệnh đo; nếu file bị render lại thì các số này phải đo lại.
- Phụ đề: `captions/ds34.vi.srt` (**31 cue**, đếm từ file; cue 31 là outro nguyên văn 77,76-80,32s; **không có cue disclaimer** nên không có cue chồng thời gian). Theo qa.md, SRT khớp từng từ với cột VO của script.
- Tập 34 của "Chuyện làng Đình Sinh" (mùa 2, tập 4 trong 30 tập ds31-ds60), "Một trăm lá thư cho một trăm cái bát". Khái niệm chính: **round trip và batching**; liên quan: chatty I/O, N+1, batch (cả lô hoặc từng món), pagination, gửi song song.
- Nhãn nội dung AI cần bật: **có** (giọng đọc TTS). Từng nền tảng (theo `series/dinh-sinh/publish-notes.md` + docs/04):
  - Facebook Reels: **BẬT** công cụ khai báo AI ("realistic-sounding audio digitally created").
  - TikTok: **BẬT** nhãn AI-generated (điều kiện bắt buộc chưa xác minh; chọn phương án an toàn).
  - YouTube Shorts: theo tiêu chí hiện tại **không bắt buộc** (phim hoạt hình, không người/cảnh thật bị làm giả); vẫn giữ dòng TTS trong mô tả; nếu Studio hỏi về giọng tổng hợp thì khai báo trung thực. (Bật thêm cũng không sai.)
- Cả ba nền tảng cho phép nội dung AI; licence TTS được phép (người làm xác nhận 2026-10-26, publish-notes.md). `assets/LICENSES.md` (theo qa.md): đàn tranh VCSL CC0, log drum VSCO CC0, font Alfa Slab One + Noto Serif OFL, TTS Thanh Bình Apache-2.0 theo trang mô hình.
- **Chân mô tả bắt buộc** (nguyên văn từ publish-notes.md; chèn vào cả 3 nền tảng, không đổi chữ):
  ```
  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
  ```
  (Bản `publish.md` cũ của tập này dùng biến thể sai; đã thay. Dòng ghi chú trong qa.md rằng mô tả "có dòng… ở cả ba nền tảng" là nói về bản cũ đó, nên QA cần kiểm lại với bản này.)
- Câu chốt kênh "Follow kênh và ấn thích để không bỏ lỡ video mới!" đã có trong lời đọc, phụ đề cháy và SRT (cue 31). Không lặp lại trong caption.
- Giới hạn ký tự caption TikTok/Facebook chưa xác minh (docs/04). Bản TikTok giữ ngắn nhất; tiêu đề YouTube < 100 ký tự. Nếu bị cắt: bỏ phần nguồn trước, **không bao giờ bỏ chân mô tả bắt buộc**.
- Lịch đăng dự kiến: _do người quyết định_ (YYYY-MM-DD HH:MM giờ VN), sau khi mục "Điều kiện" xong.
- Hashtag viết không dấu, chữ thường; 5-6 thẻ, `#chuyenlangdinhsinh` đứng đầu. Nháp storyboard có 4 thẻ (#chuyenlangdinhsinh #batching #systemdesign #laptrinh); bản dưới thêm #roundtrip, #hocit/#shorts tuỳ nền tảng. Người đăng có thể đổi.
- **Không nêu số liệu kỹ thuật** ngoài những gì có trên hình: không nêu độ trễ (ms, giây), không "nhanh gấp N lần", không giới hạn cỡ gói cụ thể (số tin, MiB, số món), không số liệu mô phỏng `batch_sim.py`, không số tải của ví dụ Azure. Con số duy nhất được nhắc là ví dụ Rails "1 + 10 = 11 truy vấn, gộp còn 2" (có trên hình, S8), luôn kèm nhận xét đó là số truy vấn chứ không phải đo tốc độ. Không nêu tên sản phẩm/công ty trong caption TikTok/Facebook; tên Microsoft/Google/AWS/Apache/Rails chỉ xuất hiện trong tiêu đề nguồn ở mô tả YouTube và pin comment. Không viết "chatty API" (nguồn dùng "chatty I/O").
- **Ảnh bìa / thumbnail** (dựa storyboard, chưa xem khung thật, qa.md không đánh giá riêng khung bìa): ứng viên 1 là khung hook, nhịp 1 (0-2,54s): bà Hai ngồi cạnh chồng thư cao ngất, con đò chở đúng một lá thư, plaque "Một trăm cái bát — một trăm chuyến đò". Ứng viên 2 là nhịp 5 (≈14,4-20,0s): hàng một trăm bát men, vạch đếm kín cột bến, trời tối đèn lồng. Người đăng chọn thủ công trong khung UI từng nền tảng; tiêu đề bắt đầu y~275 (ngoài vùng che phía trên), nhưng vẫn kiểm bằng mắt.

### Nguồn (từ `research/sources.md`, ID đúng như research của tập này; truy cập lần cuối 2026-11-01; **chưa kiểm link bằng agent này**, agent không có công cụ web)
Chỉ liệt kê nguồn được script/fact-check dùng cho điều video nói (S5, S15 có trong sources.md nhưng script v3.1 không dẫn, nên không đưa vào).

| ID | Hạng | Nguồn | Dùng trong |
|----|------|-------|------------|
| S2 | **A** | RFC 2681, "A Round-trip Delay Metric for IPPM" (https://www.rfc-editor.org/rfc/rfc2681.txt) | caption (TikTok tên nguồn), YouTube, pin comment (round trip, đường xa) |
| S7 | **A** | Microsoft Azure Architecture Center, "Chatty I/O antipattern" (https://learn.microsoft.com/en-us/azure/architecture/antipatterns/chatty-io/) | caption (cả 3), YouTube, pin comment (chatty I/O, N+1, batching, cái giá) |
| S10 | **A** | Google AIP-231, "Batch methods: Get" (https://google.aip.dev/231) | Facebook, YouTube, pin comment (lô đọc nguyên khối) |
| S16 | **A** | Google Cloud Firestore REST, `documents.batchGet` (https://firebase.google.com/docs/firestore/reference/rest/v1/projects.databases.documents/batchGet) | YouTube, pin comment (lô đọc báo found/missing từng món) |
| S11 | **A** | Google AIP-158, "Pagination" (https://google.aip.dev/158) | Facebook, YouTube, pin comment |
| S6 | **A** | RFC 9112, "HTTP/1.1", §9.3.2, §9.4 (https://www.rfc-editor.org/rfc/rfc9112.txt) | YouTube, pin comment (gửi song song, giới hạn kết nối) |
| S8 | **A** | Rails Guides v8.1.4, "Eager Loading Associations" (https://guides.rubyonrails.org/active_record_querying.html#eager-loading-associations) | YouTube (ví dụ 11 → 2 truy vấn) |
| S4 | **A** | RFC 7413, "TCP Fast Open", §1 (Experimental) (https://www.rfc-editor.org/rfc/rfc7413.txt) | YouTube (với câu hỏi nhỏ, RTT là phần đáng kể) |
| S9 | **A** | Google AIP-233, "Batch methods: Create" (https://google.aip.dev/233) | YouTube (lô có thể một phần, báo theo chỉ số) |
| S12 | **A** | AWS, Amazon SQS API Reference, `SendMessageBatch` (https://docs.aws.amazon.com/AWSSimpleQueueService/latest/APIReference/API_SendMessageBatch.html) | YouTube (kết quả từng mục, giới hạn lô) |
| S14 | **A** | Apache Kafka, `ProducerConfig.java`, `linger.ms` (https://github.com/apache/kafka/blob/trunk/clients/src/main/java/org/apache/kafka/clients/producer/ProducerConfig.java) | YouTube (có thể phải chờ gom) |
| S1 | **A** | RFC 9110, "HTTP Semantics", §3.4, §7.5 (https://www.rfc-editor.org/rfc/rfc9110.txt) | không đưa vào caption (hỗ trợ nhịp 7-8); dùng khi trả lời comment |
| S13 | **A** | AWS, Amazon DynamoDB API Reference, `BatchGetItem` (https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_BatchGetItem.html) | không đưa vào caption (chỉ "gói có giới hạn"); **không** dùng làm ví dụ "báo từng món" |
| S17 | **A** | Microsoft Azure Architecture Center, "RESTful Web API Implementation Best Practices" (https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-implementation) | không đưa vào caption (nguyên khối hay một phần, giới hạn lô) |
| S3 | B | Ilya Grigorik, *High Performance Browser Networking*, ch. 1 (https://hpbn.co/primer-on-latency-and-bandwidth/) | không đưa vào caption (chỉ bổ trợ nhịp 8, 14) |

- **Lưu ý đánh số:** ID theo `research/sources.md` của **tập này**; không chép ID từ tập khác.
- Link S14: ghi chú truy xuất trong sources.md nói trang docs kafka.apache.org chỉ là trang chuyển hướng; link ở bảng là mã nguồn trên GitHub (nhánh trunk, có thể đổi). Người đăng mở lại; cân nhắc bỏ S14 khỏi mô tả nếu link không ổn định.
- Người đăng mở lại link trước khi dán (kiểm tra còn mở được).
- Bám nội dung đã fact-check (passed, re-check v3.1 ngày 2026-11-04), không thêm khẳng định mới:
  - mỗi chuyến đò đi về là một **round trip** (một lượt đi về, khứ hồi) (S2, S1);
  - hỏi rồi chờ thì tốn ít nhất một lượt đi về; đường càng xa, mỗi lượt càng lâu; với câu hỏi nhỏ, thời gian đi về chiếm **phần đáng kể** (S1, S2, S4; bổ trợ S3 hạng B). **Không** viết "phần lớn", không nêu tỉ lệ hay số đo;
  - hỏi từng món, chờ xong mới hỏi tiếp thì thời gian cộng dồn theo số món (chỉ đúng khi tuần tự): gọi là **chatty I/O**; N+1 là một dạng (S7). Ví dụ Rails: 1 + 10 = 11 truy vấn, gộp còn 2 (S8), là số truy vấn;
  - **batching**: ít lần gửi hơn, mỗi lần to hơn (S7). Cái giá: **có thể** phải chờ gom (S14; "có thể", không phải "phải"), gói có giới hạn (S12, S13, S17), không viết batch luôn nhanh hơn hay luôn chậm hơn;
  - lô gặp một món lỗi thì **tuỳ nơi**: có nơi trả cả lô hoặc không gì (lô đọc theo AIP-231, S10), có nơi trả từng món và nói rõ món nào lỗi (S9, S12, S16, S17). **Không** khái quát "batch nào cũng thành công từng phần";
  - **pagination**: danh sách quá dài thì chia trang, kèm mốc (page token) để hỏi trang sau; hết kết quả thì mốc trống (S11). Là khái niệm riêng, **không** gắn vào AIP-231 (batch get không phân trang);
  - khác với làng: máy không cần chờ lá này về mới gửi lá kia, gửi nhiều lá cùng lúc được, nhưng mở quá nhiều đường (kết nối) thì nơi nhận tốn tài nguyên (S6 §9.3.2, §9.4). Dùng chữ "tốn sức/tốn tài nguyên", **không** "quá tải". **Không** nhắc bắt tay TLS, không nói mỗi lá phải mở kết nối riêng;
  - câu kết "Thư nhẹ mà đường xa, thì cái đắt là số chuyến, không phải số chữ." là `OPINION` (quy tắc kinh nghiệm có điều kiện, S3/S4/S7): trong caption luôn mở bằng "Theo mình" và giữ vế điều kiện "thư nhẹ mà đường xa" / câu hỏi nhỏ; không biến thành định luật (S7: gói quá lớn thì kích thước cũng quan trọng);
  - **Không** viết: lô luôn nhanh hơn; số độ trễ cụ thể; "chatty API" là tên chính thức; DynamoDB báo từng món bị thiếu (S13 bỏ qua im lặng món không tồn tại); HTTP/2 multiplexing, GraphQL (ngoài phạm vi brief).
- Phần **hư cấu / ASSUMPTION**: làng Đình Sinh có năm xóm, xóm Gốm bên kia sông, bà Hai, Cam (trưởng trạm thư), con đò, "một trăm kiểu bát", "mười chuyến", tráp thư, xóm Chè, bà Thơm và "ba giờ" là minh hoạ/hư cấu, không phải số liệu thật. Chữ "đồng hồ cát", độ dài mũi tên và hai quầy gốm chỉ là hình minh hoạ.

## TikTok
- **vi** — Caption:
  ```
  Một trăm cái bát, một trăm lá thư, một trăm chuyến đò. Cam bảo: gộp lại. Trong hệ thống, mỗi lần hỏi rồi chờ tốn ít nhất một lượt đi về (round trip). Batching: ít lần gửi hơn, mỗi lần to hơn; đổi lại có thể phải chờ gom, gói có giới hạn, và lỗi thì tuỳ nơi trả cả lô hoặc từng món. Theo mình, thư nhẹ mà đường xa thì cái đắt là số chuyến, không phải số chữ. Nguồn: Azure Architecture Center, Chatty I/O antipattern.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #batching #systemdesign #laptrinh #roundtrip #hocit
  ```
  Hashtag (6): #chuyenlangdinhsinh #batching #systemdesign #laptrinh #roundtrip #hocit
- Nhãn AI: **bật** AI-generated.
- **en** — tạm dừng.

## YouTube Shorts
- **vi** — Tiêu đề (≈60 ký tự, dưới 100): `Một trăm lá thư cho một trăm cái bát: round trip và batching`
  - Có nhãn series nếu muốn: `Một trăm lá thư cho một trăm cái bát (Đình Sinh #34)` (≈52 ký tự).
- Mô tả:
  ```
  Bà Hai đặt một trăm kiểu bát, mỗi kiểu một lá thư hỏi giá, mỗi lá một chuyến đò. Một trăm chuyến, tối rồi vẫn chưa đủ giá. Cam bảo: "Gộp lại." Một lá ghi cả danh sách, xóm Gốm điền giá từng dòng, chỉ một chuyến đi về. Cái giá: phải chờ ghi đủ mới gửi, lá có hạn, dòng hỏi nhầm thì có quầy trả cả lá, có quầy ghi rõ dòng nào thiếu.

  Trong hệ thống, mỗi chuyến đò đi về là một round trip (một lượt đi về). Mỗi lần hỏi rồi chờ tốn ít nhất một lượt đi về; đường càng xa, mỗi lượt càng lâu; với câu hỏi nhỏ, thời gian đi về chiếm phần đáng kể. Hỏi từng món, chờ xong mới hỏi tiếp thì thời gian cộng dồn theo số món: gọi là chatty I/O, và N+1 là một dạng của nó (ví dụ Rails: 1 + 10 = 11 truy vấn, gộp còn 2).

  Batching là ít lần gửi hơn, mỗi lần to hơn. Cái giá: có thể phải chờ gom, gói có giới hạn, và khi một món lỗi thì tuỳ nơi: có nơi trả cả lô hoặc không gì, có nơi trả từng món và nói rõ món nào lỗi. Danh sách quá dài thì chia trang, kèm một mốc (page token) để hỏi trang sau: pagination. Khác với làng, máy không cần chờ từng lá thư về mới gửi lá kế tiếp; gửi nhiều yêu cầu cùng lúc được, nhưng mở quá nhiều đường (kết nối) thì bên nhận tốn tài nguyên.

  Theo mình, thư nhẹ mà đường xa thì cái đắt là số chuyến, không phải số chữ. Đây là quy tắc kinh nghiệm cho yêu cầu nhỏ, không phải định luật cho mọi hệ thống.

  Lưu ý: "một trăm kiểu bát", "năm xóm", "ba giờ" và câu chuyện trong làng là minh hoạ, không phải số liệu thật. Ví dụ Rails đếm số truy vấn, không phải đo tốc độ. Video không đưa ra con số độ trễ nào và chỉ giới thiệu ý tưởng, không phải hướng dẫn cấu hình cho hệ thống của bạn.

  Nguồn tham khảo:
  - S2: RFC 2681, A Round-trip Delay Metric for IPPM: https://www.rfc-editor.org/rfc/rfc2681.txt
  - S4: RFC 7413, TCP Fast Open, mục 1: https://www.rfc-editor.org/rfc/rfc7413.txt
  - S7: Microsoft Azure Architecture Center, Chatty I/O antipattern: https://learn.microsoft.com/en-us/azure/architecture/antipatterns/chatty-io/
  - S8: Rails Guides, Eager Loading Associations (ví dụ N+1): https://guides.rubyonrails.org/active_record_querying.html#eager-loading-associations
  - S10: Google AIP-231, Batch methods: Get (lô đọc nguyên khối): https://google.aip.dev/231
  - S9: Google AIP-233, Batch methods: Create (lô có thể thành công một phần): https://google.aip.dev/233
  - S16: Firestore REST, documents.batchGet (báo found/missing từng món): https://firebase.google.com/docs/firestore/reference/rest/v1/projects.databases.documents/batchGet
  - S12: Amazon SQS API Reference, SendMessageBatch (kết quả từng mục): https://docs.aws.amazon.com/AWSSimpleQueueService/latest/APIReference/API_SendMessageBatch.html
  - S14: Apache Kafka, ProducerConfig, linger.ms (chờ gom): https://github.com/apache/kafka/blob/trunk/clients/src/main/java/org/apache/kafka/clients/producer/ProducerConfig.java
  - S11: Google AIP-158, Pagination: https://google.aip.dev/158
  - S6: RFC 9112, HTTP/1.1, mục 9.3.2 và 9.4 (gửi song song, giới hạn kết nối): https://www.rfc-editor.org/rfc/rfc9112.txt

  Chuyện làng Đình Sinh, tập 34. Tập sau: Xóm Chè chờ ba giờ.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #batching #systemdesign #roundtrip #laptrinh #shorts
  ```
  Hashtag (6, gồm #shorts): #chuyenlangdinhsinh #batching #systemdesign #roundtrip #laptrinh #shorts
- Phụ đề: tải `captions/ds34.vi.srt` (31 cue, không có cue chồng; phụ đề cháy đã có trên hình). Nếu YouTube hiển thị chồng với phụ đề cháy, tắt phụ đề rời.
- Nhãn AI: không bắt buộc theo tiêu chí hiện tại; trả lời trung thực nếu Studio hỏi.
- **en** — tạm dừng.

## Facebook Reels
- **vi** — Caption:
  ```
  Bà Hai đặt một trăm kiểu bát, mỗi kiểu một lá thư hỏi giá, mỗi lá một chuyến đò. Cam bảo: "Gộp lại." Một lá ghi cả danh sách, chỉ một chuyến đi về. Cái giá: phải chờ ghi đủ mới gửi, lá có hạn, dòng hỏi nhầm thì tuỳ quầy trả cả lá hoặc ghi rõ dòng nào lỗi.

  Trong hệ thống, mỗi chuyến đò đi về là một round trip. Hỏi từng món rồi chờ thì thời gian cộng dồn theo số món (chatty I/O, N+1). Batching là ít lần gửi hơn, mỗi lần to hơn; đổi lại có thể phải chờ gom, gói có giới hạn, và một món lỗi thì tuỳ nơi: trả cả lô hoặc trả từng món. Danh sách dài thì chia trang (pagination). Máy có thể gửi nhiều yêu cầu cùng lúc, nhưng mở quá nhiều đường thì bên nhận tốn tài nguyên.

  Theo mình, thư nhẹ mà đường xa thì cái đắt là số chuyến, không phải số chữ.

  Tập 34 "Chuyện làng Đình Sinh". Số bát, số xóm, "ba giờ" và câu chuyện trong làng là minh hoạ, không phải số liệu thật.

  Nguồn: Microsoft Azure Architecture Center, Chatty I/O antipattern https://learn.microsoft.com/en-us/azure/architecture/antipatterns/chatty-io/ · Google AIP-231, Batch methods: Get https://google.aip.dev/231 · Google AIP-158, Pagination https://google.aip.dev/158

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #batching #systemdesign #laptrinh #roundtrip
  ```
  Hashtag (5): #chuyenlangdinhsinh #batching #systemdesign #laptrinh #roundtrip
- Nhãn AI: **bật** công cụ khai báo AI khi đăng.
- **en** — tạm dừng.

## Câu hỏi gợi thảo luận (pin comment)
> Trong hệ thống bạn làm, có chỗ nào đang hỏi từng món một (kiểu N+1) không? Nếu đã gộp lại, cái giá bạn gặp là chờ gom, giới hạn cỡ gói, hay cách xử lý khi một món lỗi?

Nội dung ghim kèm (tuỳ nền tảng cho phép):
> Đọc thêm: Microsoft Azure Architecture Center, Chatty I/O antipattern https://learn.microsoft.com/en-us/azure/architecture/antipatterns/chatty-io/ (S7, hạng A; chatty I/O, N+1, batching và cái giá); RFC 2681, Round-trip Delay Metric https://www.rfc-editor.org/rfc/rfc2681.txt (S2, hạng A); Google AIP-231, Batch methods: Get https://google.aip.dev/231 (S10, hạng A; lô đọc nguyên khối); Firestore REST documents.batchGet https://firebase.google.com/docs/firestore/reference/rest/v1/projects.databases.documents/batchGet (S16, hạng A; báo từng món); Google AIP-158, Pagination https://google.aip.dev/158 (S11, hạng A); RFC 9112, mục 9.3.2 và 9.4 https://www.rfc-editor.org/rfc/rfc9112.txt (S6, hạng A; gửi song song và giới hạn kết nối). Số bát, số xóm và "ba giờ" trong phim chỉ là minh hoạ; video không đưa ra con số độ trễ nào. "Số chuyến, không phải số chữ" là quy tắc kinh nghiệm cho yêu cầu nhỏ, không phải định luật.

(Lưu ý khi trả lời comment: không trích tên công ty/khách hàng nếu ai kể chuyện thực tế; không nêu số liệu của hệ thống cụ thể như một sự thật chung; **không** khẳng định batch luôn nhanh hơn, không nêu con số độ trễ hay tỉ lệ "RTT chiếm bao nhiêu phần trăm" (video chỉ nói "phần đáng kể" cho câu hỏi nhỏ). Với câu hỏi về HTTP/2, GraphQL hay giao thức cụ thể: nói thẳng là video không đề cập, không trả lời như thể có trong video. Khi nhắc câu kết, mở bằng "Theo mình" và giữ vế điều kiện.)

## Gợi ý tập tiếp theo
- **Tập 35: "Xóm Chè chờ ba giờ"** (đúng tên trong `series/dinh-sinh/outline-s2.md` hàng 35). Khớp teaser trong video (nhịp 15, chữ "Tập sau: Xóm Chè chờ ba giờ"): gộp rồi vẫn xa, bà Thơm từ xóm Chè đi về ba giờ chỉ để xem mẫu hàng.
- Trong caption chỉ nhắc đúng câu teaser của video ("Tập sau: Xóm Chè chờ ba giờ", đã có ở mô tả YouTube). Không nêu ngày đăng, không nêu khái niệm kỹ thuật hay nội dung tập 35 ngoài những gì video đã nói; "ba giờ" là chi tiết hư cấu.
- Gợi ý nhẹ cho người quản lý kênh (không phải nội dung đăng): sau khi đăng có thể ghim danh sách phát mùa 2 và liên kết ngược tập 33 ("Thư đi qua nhiều tay"), vì teaser ds33 dẫn vào tập này.

## Việc con người làm trước khi đăng
1. **[ĐIỀU KIỆN] Nghe toàn bộ MP4 cuối** theo checklist ở đầu file (round trip, chatty I/O, N+1, batching, pagination, ngắt câu, độ lớn đàn tranh/mõ so với lời). Lỗi nghe thấy rõ thì không đăng. Sau đó cập nhật `gates.qa` (`passed` hoặc `failed` kèm timestamp). Chưa làm bước này thì không đăng.
2. **Bật nhãn AI** theo "Thông tin chung": Facebook Reels bật; TikTok bật; YouTube Shorts không bắt buộc, khai báo trung thực nếu Studio hỏi. Kiểm lại giao diện từng nền tảng vì chính sách thay đổi (docs/04 chưa xác minh điều kiện TikTok).
3. **Xem chạy liền trên điện thoại thật, trong khung UI TikTok/Reels/Shorts:** hook 3s đầu hiểu được khi tắt tiếng (một chồng thư, con đò chở một lá); lật sang mặt sau tờ tranh ≈32,1s (tiếng mõ) và lật về ≈69,4s; safe zone (qa.md: tiêu đề bắt đầu y~275, phụ đề kết thúc y~1450, nội dung x 66-900; dải y 1300-1480 ở nhịp 6/11/12 cố ý để trống). Safe zone chưa xác minh với từng app.
4. **Minor còn mở trong qa.md** (không chặn phần hình; người quyết định chấp nhận hay yêu cầu dựng lại nhỏ):
   - **#1 (33-69s, nhịp 7-13):** hình mờ của cảnh trước ("giấy dó soi ngược", ~8-10% độ đậm) lộ sau cảnh mới, có chỗ xuyên qua vật thể thật (bóng đồng hồ cát trong khung danh sách ở 50,5s và trong "tờ 2" ở 65s). Đề xuất của QA: giảm độ đậm hoặc tắt từ nhịp 9.
   - **#2 (42,08-48,94s, nhịp 9):** storyboard ghi "10 mũi tên nhỏ 'tác giả?' → gộp còn 2 mũi tên"; video chỉ có 1 mũi tên và 10 ô trống, "gộp còn 2" nằm trong chữ. Hình không mâu thuẫn chữ; không phải hồi quy.
   - **#3 (2,5-7s; 73-81s):** tiêu đề "Làng Đình Sinh · 5 xóm" ngắt dòng mồ côi chữ "xóm" ở nửa đầu nhịp 2; phụ đề 70-72s có dòng mồ côi "đắt". Chỉ thẩm mỹ.
   - **#4 (metadata):** `exports/production-check.json` cũ (sha256 `61203aec…`, 2026-11-04) không khớp bản render hiện tại; cần cập nhật khi chốt.
   - Ghi chú của QA (không phải lỗi): nhãn "có thể phải chờ gom" (≈50,5s) cách khung danh sách ~24px, "tốn sức nơi nhận" cách quầy ~20px (chấp nhận được); QA kiểm chuyển cảnh ở 9 ranh giới, còn 5 ranh giới (2,54; 7,0; 14,4; 58,02; 77,76s) chỉ xem qua khung 0,5s/1s.
5. **Kiểm caption sau khi dán** còn đủ **chân mô tả bắt buộc** (hai dòng "làng hư cấu" và TTS, nguyên văn) trên cả ba nền tảng; không có "chatty API"; không có số độ trễ; câu kết luôn mở bằng "Theo mình". qa.md yêu cầu QA kiểm lại mô tả khi có `publish.md` mới; việc này chưa được QA thực hiện, chuyển cho QA/người kiểm.
6. **24 fps chưa xác nhận trên nền tảng thật** (docs/04). Đăng **nháp/riêng tư** trước (TikTok draft, YouTube Shorts Private/Unlisted, Facebook Reels bản nháp), kiểm tra độ mượt sau khi nền tảng re-encode, rồi mới công khai.
7. **Phụ đề SRT:** 31 cue, không chồng. Sau khi upload xem nền tảng hiển thị đúng chưa, đặc biệt các thuật ngữ round trip, chatty I/O, N+1, batching, pagination.
8. **Ảnh bìa:** chọn thủ công (xem "Thông tin chung").
9. Mở lại các link nguồn (S2, S4, S6-S12, S14, S16) trước khi dán; agent này chưa kiểm link. Nếu muốn caption gọn, bỏ dòng "Nguồn" khỏi TikTok/Facebook và chỉ giữ ở pin comment.
10. Chọn lịch đăng; sau khi đăng, người điền URL vào `status.yaml > published` (và cập nhật `stage`).
