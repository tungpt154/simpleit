# Publish — 2026-025-ds25-cho-phien-muoi-lang

> Agent chỉ chuẩn bị. Con người kiểm tra lại và tự đăng. Chưa đăng; `status.yaml > published` để trống.
> Chỉ bản **vi**. Bản **en**: tạm dừng (xem docs/03), không soạn.
> Điều kiện đầu vào: `gates.fact_check: passed` (script v2.1, changelog v2.1); `gates.qa: passed` **có điều kiện** (qa.md vòng 1, 2026-10-29: 0 blocker, 0 major, 6 minor, 6 mục cần người nghe tai, 4 info). **Checklist nghe tai ngay dưới là bắt buộc: chưa nghe xong thì chưa đăng.**

## Điều kiện QA: checklist nghe tai (làm trước mọi việc khác)
QA không nghe được audio (chỉ có Whisper medium làm proxy, không ổn định). Nếu nghe thấy lỗi rõ, **không đăng**, báo lại để tạo lại VO nhịp tương ứng.
- [ ] **"HTTP 429"** và **"Too Many Requests"** nhịp 10 (≈50-54s): ASR nghe ra "ATP429" / "to many requests". Phải nghe "HTTP" đọc rõ từng chữ cái, số 429 đúng, cụm tiếng Anh nhận ra được. **Nếu lạc: tạo lại nhịp 10 (major), không đăng.**
- [ ] **"quota" / "quô-ta"** nhịp 11 (≈62s): ASR nghe ra "cua ta" (tsv ghi ear-ok `quô-ta`). Phải nghe ra "quota".
- [ ] **"token bucket"** nhịp 8, **"burst"** nhịp 9 (≈48s), **"rate limiting"** nhịp 7: ASR nghe đúng, vẫn cần tai.
- [ ] **"Trong hệ thống"** nhịp 7 (≈30.6s, **ngay sau tiếng mõ**): câu dẫn cố định của series (bible §5). Phải nghe ra "Trong hệ thống".
- [ ] **"Làng Đình Sinh"** nhịp 2 (ASR "tặng đường sinh"; phải nghe ra "Làng"), **"Mở cổng"** nhịp 13 (ASR "Bởi cộng"), **"ống tre"** nhịp 6, 8 (ASR "ống che"; phải nghe ra "tre"), **"mỗi khắc"** nhịp 6 (ASR "mỗi khách"), **"ống rỗng"** nhịp 8 (ASR "ống giống"), "Khác với làng ở chỗ" nhịp 12.
- [ ] Ngắt nhịp ở dấu "—" (nhịp 6, 7, 9, 10, 12) tự nhiên; **nhạc không lấn lời**; **đúng một tiếng mõ** ở 30.42s (lúc lật sang mặt sau); "Follow" ≈79.14s đúng câu outro.
- [ ] Mốc con hình/phụ đề căn bằng silencedetect, chưa kiểm bằng tai: B6 (ba dòng ống + bảng đếm), B8 (ba bước), B9 (burst), B10 (429 / Retry-After), B11 (ống / quota), B12.

## Thông tin chung
- File đăng: `exports/2026-025-ds25-cho-phien-muoi-lang.vi.all.mp4` (84.0s, 2016 frame, 1080x1920, **24 fps**, -14.0 LUFS, true peak -1.7 dBFS) · phụ đề: `captions/ds25.vi.srt` (44 cue: cue 43 outro nguyên văn, cue 44 disclaimer; xem "Việc con người làm trước khi đăng" #9).
- Tập 25/30, "Chợ phiên mười làng" (Chương III; khái niệm chính: rate limiting; liên quan: token bucket, burst, HTTP 429, quota).
- Nhãn nội dung AI cần bật: **có** (giọng đọc TTS). Từng nền tảng:
  - Facebook Reels: **BẬT** công cụ khai báo AI ("realistic-sounding audio digitally created") — docs/04.
  - TikTok: **BẬT** nhãn AI-generated (điều kiện bắt buộc chưa xác minh; chọn phương án an toàn) — publish-notes.
  - YouTube Shorts: theo tiêu chí hiện tại **không bắt buộc** (phim hoạt hình, không người/cảnh thật bị làm giả); vẫn giữ dòng TTS trong mô tả; nếu Studio hỏi về giọng tổng hợp thì khai báo trung thực. (Bật thêm cũng không sai.)
- Cả ba nền tảng cho phép nội dung AI; licence TTS VieNeu v3 Turbo được phép (người làm xác nhận 2026-10-26, `series/dinh-sinh/publish-notes.md`).
- **Chân mô tả bắt buộc** (dòng "làng hư cấu" + ghi chú giọng TTS; chèn nguyên văn, cả 3 nền tảng):
  ```
  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
  ```
- Câu chốt kênh "Follow kênh và ấn thích để không bỏ lỡ video mới!" đã có trong lời đọc, phụ đề cháy và SRT (cue 43). Không lặp lại trong caption.
- Giới hạn ký tự caption TikTok/Facebook chưa xác minh (docs/04). Bản TikTok giữ ngắn nhất; tiêu đề YouTube < 100 ký tự. Nếu bị cắt: bỏ phần nguồn trước, **không bao giờ bỏ chân mô tả bắt buộc**.
- Lịch đăng dự kiến: _do người quyết định_ (YYYY-MM-DD HH:MM giờ VN).
- Hashtag viết không dấu, chữ thường như ds05-ds21. Nháp storyboard gồm 8 thẻ (#ChuyenLangDinhSinh #SystemDesign #RateLimiting #TokenBucket #HTTP429 #KienTrucPhanMem #Backend #HocIT); rút còn 5-6 thẻ cho gọn. Người đăng có thể đổi.
- Không nêu tên sản phẩm/công ty trong caption (video không có). Tên Stripe/AWS chỉ xuất hiện trong tiêu đề nguồn S1, S3, S5 ở mô tả YouTube/pin comment. **Không nêu số liệu kỹ thuật, không nêu ngưỡng hay thuật toán cụ thể** (không số thẻ, không tốc độ nạp, không số yêu cầu/giây, không nêu thuật toán nào khác ngoài token bucket như video). Video chỉ có "8.000 người", "10 làng", "đông gấp 10", "+5", "30", "≤ 10 thẻ" (đều minh hoạ) và mã 429 (thật, S2); caption không lặp lại các số minh hoạ ấy.
- **Ảnh bìa / thumbnail:** khung hook (plaque "CHỢ ĐÔNG NHẤT NĂM / không ai mua được gì" hiện từ ≈0.3s; cổng chợ chật, quầy bà Hai nghiêng, bao gạo rơi; khung 0.1s là nét đen vẽ dở theo thiết kế). Nên chọn bìa thủ công ở khoảng **1.3-2.0s** (bao gạo rơi 1.30-1.80), xem trong khung UI nền tảng.

### Nguồn (từ `research/sources.md`, ID đúng như research của tập này; truy cập lần cuối 2026-10-26)
| ID | Hạng | Nguồn | Dùng trong |
|----|------|-------|------------|
| S2 | **A** | RFC 6585, "Additional HTTP Status Codes", §4 "429 Too Many Requests" (https://www.rfc-editor.org/rfc/rfc6585) | caption (cả 3), pin comment |
| S4 | **A** | Microsoft Azure Architecture Center, "Throttling pattern" (https://learn.microsoft.com/en-us/azure/architecture/patterns/throttling) | caption (cả 3), pin comment |
| S3 | **A** | AWS Docs, "Throttle requests to your REST APIs" (API Gateway) (https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-request-throttling.html) | caption (Facebook), YouTube, pin comment |
| S5 | **A** | AWS Docs, "Usage plans and API keys for REST APIs in API Gateway" (https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-api-usage-plans.html) | YouTube, pin comment (định nghĩa quota) |
| S1 | B | Stripe Engineering Blog, "Scaling your API with rate limiters" (Paul Tarjan, 2017) (https://stripe.com/blog/rate-limiters) | YouTube, pin comment |

- **Lưu ý đánh số:** ID nguồn theo `research/sources.md` của **tập này** (S2-S5 hạng A, S1 hạng B), khác với ds20/ds21. Không chép ID từ tập khác.
- Caption dẫn S2, S4 (hạng A) cho 429/Retry-After và token bucket/burst; S3, S5 (hạng A) cho token bucket/quota ở bản dài hơn.
- Người đăng mở lại link trước khi dán (kiểm tra còn mở được).
- Bám nội dung đã fact-check (passed, v2 + changelog v2.1), không thêm khẳng định mới:
  - rate limiting (giới hạn tần suất): chỉ cho một số yêu cầu đi qua trong một khoảng thời gian (S1, S2);
  - token bucket: mỗi yêu cầu lấy một thẻ, thẻ được thêm đều đặn, ống rỗng thì từ chối (S1, S3);
  - burst: ống đầy thì một đợt dồn vào ngay, tối đa bằng số thẻ trong ống (S3, S4);
  - bị từ chối, máy nhận HTTP 429 "Too Many Requests"; **có thể** kèm Retry-After (S2; RFC 6585 ghi MAY);
  - có thể thêm giới hạn riêng cho từng người dùng (mỗi người một ống) và quota là hạn mức cho cả kỳ, để một người gửi dồn không làm khó tất cả (S1, S3, S4, S5);
  - khác với làng: không có thẻ tre, máy chỉ giữ một con số đếm; nhiều máy thì giữ con số ấy khớp nhau là một bài toán (S1, S4);
  - câu kết "Mở cổng cho tất cả cùng lúc thì không ai vào được." là `OPINION` (câu kết series, đúng về kỹ thuật); trong caption luôn mở bằng "Theo mình".
  - **Không** viết rằng token bucket là cách duy nhất, **không** nêu thuật toán khác, **không** nêu giá trị Retry-After hay số yêu cầu/giây.
- 8.000 người, 10 làng, đông gấp 10, ống tre, ông Cổng, bà Hai là **minh hoạ/hư cấu** (ASSUMPTION), không phải số liệu thật. Hình số hàng thẻ trong ống và số vạch bộ đếm cũng chỉ là hình minh hoạ.

## TikTok
- **vi** — Caption:
  ```
  Chợ phiên cuối năm, khách đông gấp chục, cổng tắc, không ai mua được gì. Ông Cổng đặt một ống tre thẻ: mỗi khắc thêm thẻ, vào phải nộp một thẻ, hết thẻ thì chờ. Trong hệ thống, đó là rate limiting với token bucket: mỗi yêu cầu lấy một thẻ, thẻ được thêm đều đặn, ống rỗng thì từ chối. Ống đầy thì một đợt dồn (burst) vào ngay, tối đa bằng số thẻ trong ống. Bị từ chối, máy nhận HTTP 429 (có thể kèm Retry-After). Theo mình, mở cổng cho tất cả cùng lúc thì không ai vào được. Nguồn: RFC 6585 (429 Too Many Requests); Microsoft Azure Architecture Center (Throttling pattern).

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #systemdesign #ratelimiting #tokenbucket #http429 #backend
  ```
  Hashtag (6): #chuyenlangdinhsinh #systemdesign #ratelimiting #tokenbucket #http429 #backend
- Nhãn AI: **bật** AI-generated.
- **en** — tạm dừng.

## YouTube Shorts
- **vi** — Tiêu đề (≈58 ký tự, dưới 100): `Chợ phiên mười làng — rate limiting và token bucket là gì?`
  - Có nhãn series nếu muốn: `Rate limiting và token bucket là gì? Chợ phiên mười làng (Đình Sinh #25)` (≈72 ký tự).
- Mô tả:
  ```
  Ở làng Đình Sinh, chợ phiên cuối năm khách mười làng kéo đến, đông gấp chục. Ai cũng chen vào cùng lúc, cổng tắc, một nhóm khách chiếm kín quầy bà Hai, người khác đứng ngoài cả buổi. Ông Cổng đặt một ống tre thẻ ở cổng: mỗi khắc thêm thẻ, ống đầy thì thôi, ai vào phải nộp một thẻ, hết thẻ thì chờ, mỗi làng cả phiên có hạn mức. Cái giá: có người phải chờ, có người về tay không.

  Trong hệ thống, đây là rate limiting (giới hạn tần suất): chỉ cho một số yêu cầu đi qua trong một khoảng thời gian. Cái ống tre là token bucket: mỗi yêu cầu lấy một thẻ (token), thẻ được thêm vào đều đặn, ống rỗng thì từ chối. Ống đầy thì một đợt khách dồn tới vào ngay được, tối đa bằng số thẻ trong ống; gọi là burst. Bị từ chối, máy nhận mã HTTP 429 "Too Many Requests"; có thể kèm lời dặn bao lâu nữa thử lại (Retry-After). Có thể thêm giới hạn riêng cho từng người dùng (mỗi người một ống), hoặc một hạn mức tổng cho cả kỳ gọi là quota, để một người gửi dồn không làm khó tất cả. Khác với làng: không có thẻ tre nào, máy chỉ giữ một con số đếm cho mỗi người; khi chạy nhiều máy, giữ con số ấy khớp nhau lại là một bài toán.

  Theo mình, mở cổng cho tất cả cùng lúc thì không ai vào được.

  Lưu ý: số dân (tám nghìn người), mười làng, "đông gấp chục", số thẻ thêm mỗi khắc, sức chứa ống, hạn mức mỗi làng và câu chuyện trong làng đều là minh hoạ, không phải số liệu thật. Video chỉ giới thiệu ý tưởng, không phải hướng dẫn cấu hình cho hệ thống của bạn.

  Nguồn tham khảo:
  - S2: RFC 6585, 429 Too Many Requests: https://www.rfc-editor.org/rfc/rfc6585
  - S4: Microsoft Azure Architecture Center, Throttling pattern: https://learn.microsoft.com/en-us/azure/architecture/patterns/throttling
  - S3: AWS Docs, Throttle requests to your REST APIs: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-request-throttling.html
  - S5: AWS Docs, Usage plans and API keys for REST APIs: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-api-usage-plans.html
  - S1: Stripe Engineering Blog, "Scaling your API with rate limiters": https://stripe.com/blog/rate-limiters

  Chuyện làng Đình Sinh, tập 25/30. Tập sau: Hội làng không đủ cơm.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #systemdesign #ratelimiting #tokenbucket #http429 #Shorts
  ```
  Hashtag (6, gồm #Shorts): #chuyenlangdinhsinh #systemdesign #ratelimiting #tokenbucket #http429 #Shorts
- Phụ đề: tải `captions/ds25.vi.srt` (phụ đề cháy đã có). Cue 43 (outro) và cue 44 (disclaimer) cùng bắt đầu 1:19.14, chồng thời gian; nếu YouTube Studio báo lỗi hoặc hiển thị chồng thì bỏ cue 44 (disclaimer đã có cháy trên hình và trong mô tả).
- Nhãn AI: không bắt buộc theo tiêu chí hiện tại; trả lời trung thực nếu Studio hỏi.
- **en** — tạm dừng.

## Facebook Reels
- **vi** — Caption:
  ```
  Chợ phiên cuối năm, khách mười làng kéo đến, đông gấp chục. Cổng tắc, một nhóm khách chiếm kín quầy bà Hai, không ai mua được gì. Ông Cổng đặt một ống tre thẻ ở cổng: mỗi khắc thêm thẻ, ai vào phải nộp một thẻ, hết thẻ thì chờ. Cái giá: có người phải chờ, có người về tay không.

  Trong hệ thống, đây là rate limiting (giới hạn tần suất): chỉ cho một số yêu cầu đi qua trong một khoảng thời gian. Cái ống tre là token bucket: mỗi yêu cầu lấy một thẻ, thẻ được thêm đều đặn, ống rỗng thì từ chối. Ống đầy thì một đợt dồn (burst) vào ngay được, tối đa bằng số thẻ trong ống. Bị từ chối, máy nhận HTTP 429 "Too Many Requests", có thể kèm lời dặn bao lâu nữa thử lại (Retry-After). Có thể thêm ống riêng cho từng người dùng, hoặc quota là hạn mức cho cả kỳ, để một người gửi dồn không làm khó tất cả.

  Theo mình, mở cổng cho tất cả cùng lúc thì không ai vào được.

  Tập 25/30 "Chuyện làng Đình Sinh". Số dân, số làng, "đông gấp chục" và câu chuyện trong làng là minh hoạ, không phải số liệu thật. Tập sau: Hội làng không đủ cơm.

  Nguồn: RFC 6585, 429 Too Many Requests https://www.rfc-editor.org/rfc/rfc6585 · Microsoft Azure Architecture Center, Throttling pattern https://learn.microsoft.com/en-us/azure/architecture/patterns/throttling · AWS Docs, Throttle requests to your REST APIs https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-request-throttling.html

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #systemdesign #ratelimiting #tokenbucket #kientrucphanmem
  ```
  Hashtag (5): #chuyenlangdinhsinh #systemdesign #ratelimiting #tokenbucket #kientrucphanmem
- Nhãn AI: **bật** công cụ khai báo AI khi đăng.
- **en** — tạm dừng.

## Câu hỏi gợi thảo luận (pin comment)
> API hay dịch vụ bạn đang làm có giới hạn tần suất chưa? Nếu có, bạn giới hạn chung cho cả hệ thống, theo từng người dùng, hay cả hai? Và khi từ chối, bạn trả mã 429 kèm Retry-After hay xử lý cách khác?

Nội dung ghim kèm (tuỳ nền tảng cho phép):
> Đọc thêm: RFC 6585, 429 Too Many Requests https://www.rfc-editor.org/rfc/rfc6585 (S2, hạng A); Microsoft Azure Architecture Center, Throttling pattern https://learn.microsoft.com/en-us/azure/architecture/patterns/throttling (S4, hạng A); AWS Docs, Throttle requests to your REST APIs https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-request-throttling.html (S3, hạng A) và Usage plans and API keys https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-api-usage-plans.html (S5, hạng A); Stripe Engineering Blog, "Scaling your API with rate limiters" https://stripe.com/blog/rate-limiters (S1, hạng B). Số người, số làng, số thẻ và câu chuyện trong phim chỉ là minh hoạ.

(Lưu ý: nếu ai kể chuyện thực tế ở comment, người quản lý kênh không trích tên công ty/khách hàng; không nêu số liệu của hệ thống cụ thể như một sự thật chung.)

## Gợi ý tập tiếp theo
- **Tập 26** — "Hội làng không đủ cơm" (kiểm khớp `series/dinh-sinh/outline.md` dòng tập 26: tên tập đúng, khái niệm graceful degradation; khớp teaser trong video "TẬP SAU / Hội làng không đủ cơm" và nhịp 14 "hội làng còn đông hơn, không thể từ chối mãi"). Caption chỉ nhắc đúng tên tập, không tiết lộ nội dung.

## Việc con người làm trước khi đăng
1. **[ĐIỀU KIỆN QA] Nghe tai** theo checklist ở đầu file. Lỗi nghe thấy rõ thì không đăng. Riêng nhịp 10 ("HTTP 429", "Too Many Requests") lạc là major: phải tạo lại nhịp 10.
2. **Bật nhãn AI** theo "Thông tin chung": Facebook Reels bật; TikTok bật; YouTube Shorts không bắt buộc, khai báo trung thực nếu Studio hỏi. Kiểm lại giao diện từng nền tảng vì chính sách thay đổi (docs/04 chưa xác minh điều kiện TikTok).
3. **Xem chạy liền trên điện thoại thật, trong khung UI TikTok/Reels/Shorts:** hook 3s đầu hiểu được khi tắt tiếng; mặt sau (B7-B12, 30.6-72.9s); lật mặt sau ≈30.4s và lật về ≈73.0s; safe zone phụ đề (y 1306-1462).
4. **Minor còn mở trong qa.md** (không chặn theo kết quả QA `passed`; người quyết định chấp nhận hay yêu cầu dựng lại nhỏ, không cần tạo lại VO; QA gợi ý một lần dựng lại nhỏ cho #1, #2, #5, và #4, #6 nếu tiện):
   - **#1 (B6 18.14-~20.3s):** thân plaque "ỐNG THẺ" trống khoảng 2s (18.4 plaque, ông Cổng ~18.6, ống ~19.2, dòng "mỗi khắc +5" ~20.3) trong khi VO đã nói "Ông Cổng đặt một ống tre… mỗi khắc bỏ thêm năm thẻ"; tắt tiếng thấy plaque rỗng. Đề xuất: in dòng "mỗi khắc +5" sớm ~1s, hoặc cho ống vào cùng ông Cổng.
   - **#2 (B6 26.2-30.3s):** bảng đếm 3 làng đè lên mái cổng và đỉnh ống; bụi tre che một phần người ngồi chờ, bảng/mái che một phần đồng hồ cát. Hình vẫn đọc được "bảng ≤ 10 thẻ" nhưng đông, rối. Đề xuất: dời bảng sang phải/xuống, thu nhỏ ~0.85x.
   - **#3 (B5 15.1-17.8s):** bà Hai chỉ lộ nón sau nhóm 5 người; khó biết đó là "quầy bà Hai" (plaque và phụ đề có nêu tên). Đúng ý "bị chiếm kín quầy"; QA chấp nhận.
   - **#4 (B11 61.5-64.7s):** chip `quota = hạn mức cả kỳ` cách phụ đề chỉ ~19px (hẹp, không đè). Đề xuất dời chip lên ~30px. Kiểm trong khung UI thật.
   - **#5 (B11 58.8-64.7s):** "mỗi người một ống" vẽ ba ống nhỏ xếp chồng thành một cột có đai, thoạt nhìn giống một ống dài ba ngăn; X đỏ chỉ ở ngăn trên giúp hiểu. Đề xuất: tách ba ống với khoảng hở.
   - **#6 (B4 13.4-13.85s):** vòng đỏ ở cổ chai kín ~13.85 ngay khi lật sang B5, người xem chỉ thấy oval kín ~0.1-0.2s. Đề xuất: bắt đầu vẽ sớm ~0.3s.
   - **Info #7:** nhãn mono `API`, `bucket` cỡ ~40-42px (nhỏ hơn quy ước 44px); lúc thẻ rơi (39.5-41.5s) thẻ/mũi tên che chữ `bucket`. Vẫn đọc ra.
   - **Info #8 (B9 44-48s):** ống 5 hàng + 5 mũi tên + mũi tên thứ sáu bị chặn có thể bị đọc "burst = 5"; script chỉ nói "tối đa bằng số thẻ trong ống" (sub "≤ sức chứa của ống" cứu nghĩa). **Caption đã không nêu con số nào cho burst**; đừng thêm số vào comment trả lời.
   - **Info #9 (teaser 76-78.5s):** "nồi cơm cạn" vẽ như nồi lớn bốc khói trên lửa, không thấy đáy/hạt; đọc như "đang nấu" hơn là "cạn". VO vẫn khớp.
   - **Info #10 (SRT cue 43/44):** outro (1:19.14-1:21.56) và disclaimer (1:19.14-1:23.94) bắt đầu cùng lúc, chồng nhau; chỉ ảnh hưởng nếu dùng SRT làm phụ đề rời.
   - Info khác: header `script.vi.md` còn ghi "~85-90s" và mốc thời gian tới 92s, trong khi VO thật 81.46s (kể hết 78.54s, hình hết 84.0s); tài liệu lịch sử, không dùng con số 92s trong caption. Header fact-check còn "(v1)".
5. **Kiểm caption sau khi dán** còn đủ **chân mô tả bắt buộc** (hai dòng "làng hư cấu" và TTS) trên cả ba nền tảng. qa.md yêu cầu QA kiểm lại mô tả khi có `publish.md`; việc này chưa được QA thực hiện, chuyển cho QA/người kiểm.
6. **24 fps chưa xác nhận trên nền tảng thật** (docs/04). Đăng **nháp/riêng tư** trước (TikTok draft, YouTube Shorts Private/Unlisted, Facebook Reels bản nháp), kiểm tra độ mượt sau khi nền tảng re-encode, rồi mới công khai.
7. **Safe zone** chưa xác minh với từng app: xem preview trên TikTok/Reels/Shorts (đặc biệt chip `quota`, #4).
8. **Phụ đề SRT:** 44 cue; xem Info #10. Sau khi upload xem nền tảng hiển thị đúng chưa; nếu lỗi, bỏ cue 44.
9. **Ảnh bìa:** chọn thủ công khoảng 1.3-2.0s (xem "Thông tin chung").
10. Mở lại các link nguồn (S1-S5) trước khi dán. Nếu muốn caption gọn, bỏ dòng "Nguồn" khỏi TikTok/Facebook và chỉ giữ ở pin comment.
11. Chọn lịch đăng; sau khi đăng, người điền URL vào `status.yaml > published`.
