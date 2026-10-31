# Publish — 2026-021-ds21-bay-phuong-mot-cai-dinh

> Agent chỉ chuẩn bị. Con người kiểm tra lại và tự đăng. Chưa đăng; `status.yaml > published` để trống.
> Chỉ bản **vi**. Bản **en**: tạm dừng (xem docs/03), không soạn.
> Điều kiện đầu vào: `gates.fact_check: passed` (script v2.2, changelog v2.2); `gates.qa: passed` **có điều kiện** (qa.md vòng 1, 2026-10-29: 0 blocker, 0 major, 5 minor, 5 mục cần người nghe tai). **Checklist nghe tai ngay dưới là bắt buộc: chưa nghe xong thì chưa đăng.**

## Điều kiện QA: checklist nghe tai (làm trước mọi việc khác)
QA không nghe được audio (chỉ có Whisper medium làm proxy, không ổn định). Nếu nghe thấy lỗi rõ, **không đăng**, báo lại để tạo lại VO nhịp tương ứng.
- [ ] **"tôi thép"** nhịp 5 (≈15.5s, "phường tôi thép nghỉ"): **chưa có trong `pronunciation.tsv`**. Phải nghe ra "tôi" là **động từ** (tôi thép), không phải "của tôi". Nếu nghe ra đại từ: major, tạo lại nhịp 5 hoặc đổi cách nói. Sau khi nghe, nên bổ sung dòng `tôi thép` vào tsv.
- [ ] **"phường rèn"** nhịp 6 (≈22.0s) và nhịp 14 (≈73.3s): ASR nghe ra "phường gen/Zen". Từ then chốt cho tập 22; phải nghe ra "rèn" rõ.
- [ ] **"partial failure"** nhịp 9 (≈47.5s): ASR nghe ra "pass or failure" (tsv ghi `ok`). Nghe ra đúng thuật ngữ không? Kèm **"microservice"** nhịp 7 và "operational overhead" nhịp 10.
- [ ] **"Trong hệ thống"** nhịp 7 (≈32.2s, ngay sau tiếng mõ/lật): ASR nghe ra "Câu hệ thống". Đây là câu dẫn cố định của series (bible §5); nghe ra "Trong" rõ không?
- [ ] **"Cụ Bá"** (ASR "Cụ báo"), **"Chuỗi A gọi B"** nhịp 8 (ASR "Surell gọi B"; phải nghe ra "Chuỗi"), **"độ trễ"** nhịp 8 (ASR "độ chế"), **"Làng Đình Sinh"** nhịp 2 (ASR "tạm bình sinh"; phải nghe ra "Làng").
- [ ] Ngắt nhịp ở dấu "—" (nhịp 3, 6, 9, 10, 11) tự nhiên; **nhạc không lấn lời**; **đúng một tiếng mõ** ở 31.96s (lúc lật sang mặt sau); "Follow" ≈75.7s đúng câu outro.
- [ ] Mốc con hình/phụ đề căn bằng silencedetect/align.py, chưa kiểm bằng tai: B4 (bảy hàng), B5 (cổng đóng, đồng hồ cát, hai mặt trời), B6 (gộp thành Rèn, mũi tên đặt hàng), B8-B12.

## Thông tin chung
- File đăng: `exports/2026-021-ds21-bay-phuong-mot-cai-dinh.vi.all.mp4` (80.5s, 1932 frame, 1080x1920, **24 fps**, -14.0 LUFS, true peak -1.7 dBFS) · phụ đề: `captions/ds21.vi.srt` (42 cue: cue 41 outro nguyên văn, cue 42 disclaimer; xem "Việc con người làm trước khi đăng" #8).
- Tập 21/30, "Bảy phường cho một cái đinh" (Chương III; khái niệm chính: microservices trade-off; liên quan: network cost, partial failure, operational overhead, business capability).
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
- Câu chốt kênh "Follow kênh và ấn thích để không bỏ lỡ video mới!" đã có trong lời đọc, phụ đề cháy và SRT (cue 41). Không lặp lại trong caption.
- Giới hạn ký tự caption TikTok/Facebook chưa xác minh (docs/04). Bản TikTok giữ ngắn nhất; tiêu đề YouTube < 100 ký tự. Nếu bị cắt: bỏ phần nguồn trước, **không bao giờ bỏ chân mô tả bắt buộc**.
- Lịch đăng dự kiến: _do người quyết định_ (YYYY-MM-DD HH:MM giờ VN).
- Hashtag viết không dấu, chữ thường như ds05-ds20. Nháp storyboard gồm 7 thẻ (#ChuyenLangDinhSinh #SystemDesign #Microservices #KienTrucPhanMem #LapTrinh #Backend #HocIT); rút còn 5-6 thẻ cho gọn. Người đăng có thể đổi.
- Không nêu tên sản phẩm/công ty trong caption (video không có). Tên Shopify chỉ xuất hiện trong tiêu đề nguồn S5 ở mô tả YouTube/pin comment. Không nêu số liệu kỹ thuật (không mili-giây, không tỉ lệ lỗi); video chỉ có "7.000 người", "bảy phường", "hai ngày" (đều minh hoạ).
- **Ảnh bìa / thumbnail:** khung hook (đinh lớn, đường chấm đỏ xuyên bảy cổng, plaque "1 cái đinh · 7 phường"; đủ chữ từ ≈0.4s, khung 0.0-0.3s là nét giấy và plaque mờ dần). Nên chọn bìa thủ công ở khoảng **1.6-2.0s** (bảy cổng đã hiện đủ từ 1.58s). Xem bìa trong khung UI nền tảng.

### Nguồn (từ `research/sources.md`, ID đúng như research của tập này; truy cập lần cuối 2026-10-26)
| ID | Hạng | Nguồn | Dùng trong |
|----|------|-------|------------|
| S2 | **A** | Microsoft Azure Architecture Center, "Microservices architecture style" (https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/microservices) | caption (cả 3), pin comment |
| S3 | **A** | Microsoft Azure Architecture Center, "Identify microservice boundaries" (https://learn.microsoft.com/en-us/azure/architecture/microservices/model/microservice-boundaries) | caption (YouTube, Facebook), pin comment |
| S1 | B | James Lewis & Martin Fowler, "Microservices" (2014-03-25) (https://martinfowler.com/articles/microservices.html) | caption (TikTok, YouTube, Facebook), pin comment |
| S4 | B | Martin Fowler, bliki "MicroservicePremium" (2015-05-13) (https://martinfowler.com/bliki/MicroservicePremium.html) | YouTube, pin comment (operational overhead) |
| S5 | B | Shopify Engineering, "Deconstructing the Monolith" (https://shopify.engineering/deconstructing-monolith-designing-software-maximizes-developer-productivity) | YouTube, pin comment (qua mạng thêm độ trễ, giảm độ tin cậy) |

- **Lưu ý đánh số:** ID nguồn theo `research/sources.md` của **tập này** (S2, S3 là hạng A; S1, S4, S5 hạng B), khác với bảng nguồn của ds20. Không chép ID từ ds20.
- Caption dẫn S2 (hạng A) và S3 (hạng A) cho ý kỹ thuật, kèm S1 cho định nghĩa microservice.
- Người đăng mở lại link trước khi dán (kiểm tra còn mở được).
- Bám nội dung đã fact-check (passed, v2 + changelog v2.2), không thêm khẳng định mới:
  - microservice: service nhỏ, chạy riêng, nói chuyện qua mạng, triển khai độc lập (S1, S2);
  - gọi qua mạng đắt hơn gọi trong cùng một chỗ; chuỗi A gọi B, B gọi C càng dài thì độ trễ càng cộng dồn (S1, S2, S5);
  - lời gọi nào cũng có thể hỏng vì bên kia không sẵn sàng (partial failure); hệ thống phải được thiết kế để chịu được (S1);
  - mỗi service thêm là thêm việc triển khai, theo dõi, xử lý lỗi (operational overhead) (S4, S2);
  - tách theo bước xử lý thì các service phải đổi cùng nhau, gọi nhau liên tục, là dấu hiệu chúng nên là một; nên tách theo năng lực nghiệp vụ độc lập (business capability) (S1, S2, S3);
  - khác với làng: mạng nhanh hơn người đưa tin rất nhiều, nhưng một yêu cầu có thể đi qua rất nhiều lời gọi và lời gọi nào cũng có thể hỏng (S2, S5);
  - **không** dùng cụm "distributed monolith" (không có nguồn A/B; đã loại ở fact-check). **Không** viết "microservices là tệ" hay "luôn nên gộp";
  - câu kết "Tách ra không tự làm việc đơn giản hơn. Nó chuyển một phần cái phức tạp ra đường làng." là `OPINION` (câu kết series, đúng về kỹ thuật theo S2, S4); trong caption luôn mở bằng "Theo mình".
- Bảy nghìn người (7.000), bảy phường, "chờ hai ngày", bà Hai, cụ Bá, bác Thiết là **minh hoạ/hư cấu** (ASSUMPTION), không phải số liệu thật.

## TikTok
- **vi** — Caption:
  ```
  Một cái đinh đi qua bảy phường: mỗi lần chuyển là một lá thư, một lần chờ, một tờ biên nhận; một phường nghỉ thì cả chuỗi đứng chờ. Trong hệ thống, đó là microservices: gọi qua mạng đắt hơn gọi trong cùng một chỗ, độ trễ cộng dồn, lời gọi nào cũng có thể hỏng (partial failure), thêm việc vận hành (operational overhead). Nếu tách, hãy tách theo năng lực nghiệp vụ độc lập (business capability), không theo từng bước của một việc. Theo mình, tách ra không tự làm việc đơn giản hơn: nó chuyển một phần cái phức tạp ra đường làng. Nguồn: Microsoft Azure Architecture Center (Microservices architecture style); Lewis & Fowler, "Microservices".

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #systemdesign #microservices #backend #kientrucphanmem #kythuat
  ```
  Hashtag (6): #chuyenlangdinhsinh #systemdesign #microservices #backend #kientrucphanmem #kythuat
- Nhãn AI: **bật** AI-generated.
- **en** — tạm dừng.

## YouTube Shorts
- **vi** — Tiêu đề (≈55 ký tự, dưới 100): `Bảy phường cho một cái đinh — microservices có giá gì?`
  - Có nhãn series nếu muốn: `Microservices có giá gì? Bảy phường cho một cái đinh (Đình Sinh #21)` (≈68 ký tự).
- Mô tả:
  ```
  Ở làng Đình Sinh, mỗi công đoạn làm đinh thành một phường riêng. Lúc hai phường thì thêm một lá thư cũng không sao; đến bảy phường, mỗi lần chuyển là một lá thư, một lần chờ, một tờ biên nhận. Một phường nghỉ, sáu phường kia đứng chờ, bà Hai đặt một cái đinh phải chờ hai ngày. Cụ Bá họp làng: công đoạn nào luôn đi cùng nhau thì gộp về phường rèn; chỉ tách những việc độc lập (than, rèn, nồi, sửa xe). Cái giá: các phường vẫn phải đặt hàng nhau.

  Trong hệ thống, mỗi phường ấy là một microservice: service nhỏ, chạy riêng, nói chuyện qua mạng, triển khai độc lập. Cái giá của nó: gọi qua mạng đắt hơn gọi trong cùng một chỗ, và chuỗi A gọi B, B gọi C càng dài thì độ trễ càng cộng dồn (network cost). Lời gọi nào cũng có thể hỏng vì bên kia không sẵn sàng (partial failure), nên hệ thống phải được thiết kế để chịu được. Mỗi service thêm là thêm việc triển khai, theo dõi, xử lý lỗi (operational overhead). Nếu tách, hãy tách theo năng lực nghiệp vụ độc lập (business capability), không theo từng bước xử lý: các service phải đổi cùng nhau và gọi nhau liên tục là dấu hiệu chúng nên là một. Khác với làng: mạng nhanh hơn người đưa tin rất nhiều, nhưng một yêu cầu có thể đi qua rất nhiều lời gọi, và lời gọi nào cũng có thể hỏng.

  Theo mình, tách ra không tự làm việc đơn giản hơn. Nó chuyển một phần cái phức tạp ra đường làng.

  Lưu ý: số dân (bảy nghìn người), bảy phường, "hai ngày", cụ Bá, bà Hai và câu chuyện trong làng là minh hoạ, không phải số liệu thật. Video chỉ giới thiệu cái giá của microservices, không phải hướng dẫn chọn kiến trúc cho hệ thống của bạn.

  Nguồn tham khảo:
  - S2: Microsoft Azure Architecture Center, Microservices architecture style: https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/microservices
  - S3: Microsoft Azure Architecture Center, Identify microservice boundaries: https://learn.microsoft.com/en-us/azure/architecture/microservices/model/microservice-boundaries
  - S1: Lewis & Fowler, "Microservices" (2014): https://martinfowler.com/articles/microservices.html
  - S4: Martin Fowler, MicroservicePremium (2015): https://martinfowler.com/bliki/MicroservicePremium.html
  - S5: Shopify Engineering, "Deconstructing the Monolith": https://shopify.engineering/deconstructing-monolith-designing-software-maximizes-developer-productivity

  Chuyện làng Đình Sinh, tập 21/30. Tập sau: Phiếu mới, phường cũ.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #systemdesign #microservices #backend #kientrucphanmem #Shorts
  ```
  Hashtag (6, gồm #Shorts): #chuyenlangdinhsinh #systemdesign #microservices #backend #kientrucphanmem #Shorts
- Phụ đề: tải `captions/ds21.vi.srt` (phụ đề cháy đã có). Cue 41 (outro) và cue 42 (disclaimer) cùng bắt đầu 1:15.62, chồng thời gian; nếu YouTube Studio báo lỗi hoặc hiển thị chồng thì bỏ cue 42 (disclaimer đã có cháy trên hình và trong mô tả).
- Nhãn AI: không bắt buộc theo tiêu chí hiện tại; trả lời trung thực nếu Studio hỏi.
- **en** — tạm dừng.

## Facebook Reels
- **vi** — Caption:
  ```
  Một cái đinh đi qua bảy phường: mỗi lần chuyển là một lá thư, một lần chờ, một tờ biên nhận; một phường nghỉ thì cả chuỗi đứng chờ. Cụ Bá họp làng: công đoạn nào luôn đi cùng nhau thì gộp về phường rèn; chỉ tách những việc độc lập (than, rèn, nồi, sửa xe). Cái giá: các phường vẫn phải đặt hàng nhau.

  Trong hệ thống, mỗi phường ấy là một microservice: service nhỏ, chạy riêng, nói chuyện qua mạng, triển khai độc lập. Cái giá: gọi qua mạng đắt hơn gọi trong cùng một chỗ, chuỗi gọi càng dài thì độ trễ càng cộng dồn; lời gọi nào cũng có thể hỏng (partial failure); mỗi service thêm là thêm việc triển khai, theo dõi, xử lý lỗi (operational overhead). Nếu tách, hãy tách theo năng lực nghiệp vụ độc lập (business capability), không theo từng bước của một việc.

  Theo mình, tách ra không tự làm việc đơn giản hơn. Nó chuyển một phần cái phức tạp ra đường làng.

  Tập 21/30 "Chuyện làng Đình Sinh". Số dân (bảy nghìn người), bảy phường, "hai ngày" và câu chuyện trong làng là minh hoạ, không phải số liệu thật. Tập sau: Phiếu mới, phường cũ.

  Nguồn: Microsoft Azure Architecture Center, Microservices architecture style https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/microservices · Microsoft Azure Architecture Center, Identify microservice boundaries https://learn.microsoft.com/en-us/azure/architecture/microservices/model/microservice-boundaries · Lewis & Fowler, "Microservices" https://martinfowler.com/articles/microservices.html

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #systemdesign #microservices #backend #kientrucphanmem
  ```
  Hashtag (5): #chuyenlangdinhsinh #systemdesign #microservices #backend #kientrucphanmem
- Nhãn AI: **bật** công cụ khai báo AI khi đăng.
- **en** — tạm dừng.

## Câu hỏi gợi thảo luận (pin comment)
> Hệ thống bạn đang làm đã tách thành nhiều service chưa? Nếu rồi, cái giá nào bạn thấy rõ nhất: độ trễ qua mạng, một service hỏng kéo cả chuỗi, hay công vận hành thêm? Và bạn chọn ranh giới tách theo bước xử lý hay theo việc độc lập?

Nội dung ghim kèm (tuỳ nền tảng cho phép):
> Đọc thêm: Microsoft Azure Architecture Center, Microservices architecture style https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/microservices (S2, hạng A) và Identify microservice boundaries https://learn.microsoft.com/en-us/azure/architecture/microservices/model/microservice-boundaries (S3, hạng A); Lewis & Fowler, "Microservices" https://martinfowler.com/articles/microservices.html (S1, hạng B); Martin Fowler, MicroservicePremium https://martinfowler.com/bliki/MicroservicePremium.html (S4, hạng B); Shopify Engineering, "Deconstructing the Monolith" https://shopify.engineering/deconstructing-monolith-designing-software-maximizes-developer-productivity (S5, hạng B). Số người, số phường và câu chuyện trong phim chỉ là minh hoạ.

(Lưu ý: nếu ai kể chuyện thực tế ở comment, người quản lý kênh không trích tên công ty/khách hàng; không nêu số liệu của hệ thống cụ thể như một sự thật chung.)

## Gợi ý tập tiếp theo
- **Tập 22** — "Phiếu mới, phường cũ" (kiểm khớp `series/dinh-sinh/outline.md` dòng tập 22: tên tập đúng, khái niệm API contract; khớp teaser trong video "TẬP SAU / Phiếu mới, phường cũ" và nhịp 14 "phường rèn đổi mẫu phiếu đặt hàng"). Caption chỉ nhắc đúng tên tập, không tiết lộ nội dung.

## Việc con người làm trước khi đăng
1. **[ĐIỀU KIỆN QA] Nghe tai** theo checklist ở đầu file. Lỗi nghe thấy rõ thì không đăng.
2. **Bật nhãn AI** theo "Thông tin chung": Facebook Reels bật; TikTok bật; YouTube Shorts không bắt buộc, khai báo trung thực nếu Studio hỏi. Kiểm lại giao diện từng nền tảng vì chính sách thay đổi (docs/04 chưa xác minh điều kiện TikTok).
3. **Xem chạy liền trên điện thoại thật, trong khung UI TikTok/Reels/Shorts:** hook 3s đầu hiểu được khi tắt tiếng; mặt sau (B7-B12, 32.12-68.42s); lật mặt sau ≈32.0s và lật về ≈68.4s; safe zone phụ đề (phụ đề y 1306-1462, hở với chip B12 ≈97px).
4. **Minor còn mở trong qa.md** (không chặn theo kết quả QA `passed`; người quyết định chấp nhận hay yêu cầu dựng lại nhỏ, không cần tạo lại VO):
   - **#1 (B7 33-38s, B8 39.8-44.3, B9 45.3-50.3, B11 56.3-61.0, B12 63.8-66.3):** mặt sau lệch lên trên, nửa dưới trống 346-612px liền giữa nội dung và phụ đề (B9 ≈5s, B11 ≈5s, B12 ≈2.5s); hình nhỏ (ô ~60-90px, chuỗi 5-7 ô ~40-60px) nên tắt tiếng khó nhìn chuỗi A→B→C và đồng hồ cát. Đề xuất QA: phóng to ~1.3-1.5x hoặc dời khối xuống y ~600-700.
   - **#2 (B12 64.8-68.3s):** chip "mạng nhanh" có mép phải **x=922** (> 900, vượt ≈22px) và sát/vượt biên UI nút bên phải trên Reels/TikTok; chip B10 (902), B11 (899-902) sát giới hạn. Kiểm trong khung UI thật; đề xuất dời trái hoặc thu nhỏ ≈25px.
   - **#3 (B12 67.5-68.4s; B13 71.8-72.5s):** thời gian đọc ngắn: dòng 2 chip B12 "và lời gọi nào cũng có thể hỏng" chỉ ≈0.8s, vòng đỏ ô hỏng ≈0.4s trước lật; cartouche dòng 4 "ra đường làng." giữ ≈0.6s. VO vẫn nói trọn; tắt tiếng đọc không kịp.
   - **#4 (B5 19.3-19.76s):** "hai ngày" chỉ thể hiện bằng hai mặt trời nhỏ (~35px) hiện ≈0.4s cuối nhịp, dễ bỏ sót khi tắt tiếng (VO vẫn nói "chờ hai ngày").
   - **#5 (a) cái đinh giống chữ "T"** trong bong bóng bà Hai (B5) và biển nhỏ (B2): có VO "cái đinh" cùng lúc nên không gây hiểu sai. **(b)** hàng mái nhà trong B2 tăng lên **9 mái** trong khi nói "bảy phường" và có **7** biển phường (có thể bị đếm thành 9), và biển thứ 6 (kìm) vẽ giống dấu "X". Không cần sửa để đăng nếu chấp nhận; teaser nhịp 14 không đếm số nên không có lỗi kiểu ds20.
   - **#6 (info, SRT):** cue 41 (outro 1:15.62-1:18.04) và cue 42 (disclaimer 1:15.62-1:20.44) chồng thời gian; cue 39 có xuống dòng trong cue.
   - **Info D:** header `script.vi.md` còn ghi "~319 âm tiết, ước lượng ~88-90s" và cột thời điểm 0-89s, trong khi VO thật **75.02s** (outro hết 77.94s, hình hết 80.5s). Chỉ là tài liệu lịch sử, không ảnh hưởng video; header fact-check còn "(v1)". Không dùng con số 89s trong caption.
   - Info khác (không phải lỗi): B3 hàng 2 nhãn đọc trái sang phải là Gói · Tôi · Mài (theo đường chấm rắn), "Đập mũ" chạm "Chặt" (qa.md C).
5. **Kiểm caption sau khi dán** còn đủ **chân mô tả bắt buộc** (hai dòng "làng hư cấu" và TTS) trên cả ba nền tảng. qa.md yêu cầu QA kiểm lại mô tả khi có `publish.md`; việc này chưa được QA thực hiện, chuyển cho QA/người kiểm.
6. **24 fps chưa xác nhận trên nền tảng thật** (docs/04). Đăng **nháp/riêng tư** trước (TikTok draft, YouTube Shorts Private/Unlisted, Facebook Reels bản nháp), kiểm tra độ mượt sau khi nền tảng re-encode, rồi mới công khai.
7. **Safe zone** chưa xác minh với từng app: xem preview trên TikTok/Reels/Shorts (đặc biệt chip "mạng nhanh" B12, #2).
8. **Phụ đề SRT:** 42 cue. Cue 41 (outro) và cue 42 (disclaimer) cùng bắt đầu 1:15.62 nên chồng thời gian. Sau khi upload xem nền tảng hiển thị đúng chưa; nếu lỗi, bỏ cue 42.
9. **Ảnh bìa:** chọn thủ công khoảng 1.6-2.0s (xem "Thông tin chung").
10. Mở lại các link nguồn (S1-S5) trước khi dán. Nếu muốn caption gọn, bỏ dòng "Nguồn" khỏi TikTok/Facebook và chỉ giữ ở pin comment.
11. Chọn lịch đăng; sau khi đăng, người điền URL vào `status.yaml > published`.
