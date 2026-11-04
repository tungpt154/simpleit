# Publish — 2026-035-ds35-xom-che-cho-ba-gio

> Agent chỉ chuẩn bị. Con người kiểm tra lại và tự đăng. Chưa đăng; `status.yaml > published` để trống.
> Chỉ bản **vi**. Bản **en**: tạm dừng (xem docs/03), không soạn.
> Điều kiện đầu vào (theo `status.yaml`, cập nhật 2026-11-05): `gates.fact_check: passed` (re-check độc lập script v4, 2026-11-04, 0 blocker, 0 major; các vòng v1/v2 trong fact-check.md là lịch sử); `gates.qa: pending`, **chưa passed**. `qa.md` (QA lần 2, 2026-11-05, trên MP4 mới md5 cfa7e83e…): hình đạt, 0 blocker, 0 major, 4 minor (m1-m4, không chặn); **còn 1 việc bắt buộc cần người: Q1, nghe toàn bộ MP4** (QA không nghe VO; chưa ai nghe; `pronunciation.tsv` còn `ear?`). **Chưa đăng trước khi gate QA chuyển `passed` (người nghe xong Q1 và cập nhật `status.yaml`).**

## Điều kiện QA: nghe tai (Q1, bắt buộc trước khi đăng)
QA không nghe được audio. Nghe thấy lỗi rõ thì **không đăng**, báo lại để tạo lại VO nhịp tương ứng. Nghe toàn bộ MP4 0-82.96s. Mốc dưới đây lấy từ `captions/ds35.vi.srt` (khớp VO thật theo qa.md), chỉ để tìm chỗ nghe.
- [ ] **Thuật ngữ tiếng Anh/viết tắt:** "CDN" (≈34.0-37.3s, **ngay sau tiếng mõ**), "origin" (≈37.4s, ≈50.9-55.6s), "edge" (≈40.1s, ≈57-61s), "latency" (≈46-48.6s), "static content" (≈51-53s), "TTL" (≈58s), "purge" (≈61-63s). Phải nghe ra từng thuật ngữ rõ, phân biệt được "origin" và "edge".
- [ ] **Tên riêng và từ tiếng Việt:** "danh mục" (≈0s, ≈7s, ≈24s, ≈28.7s), "cụ Bá" (≈19.6s), "xóm Chè" (≈3-6s, ≈20s), "bà Thơm" (≈8s), "Đình Sinh", "Khác với làng ở chỗ" (≈63.3s).
- [ ] **Câu dẫn cố định "Trong hệ thống"** (≈34.0s), ngay sau **đúng một tiếng mõ** (nhịp 8, chỉ một lần trong video).
- [ ] **"Follow kênh và ấn thích để không bỏ lỡ video mới!"** (≈79.84-82.40s): nghe "Follow" tự nhiên, đúng câu outro.
- [ ] **Nhịp ngắt và nhạc:** các dấu "—" (nhịp 1, 4, 10, 12...) ngắt tự nhiên; nền đàn tranh **không lấn lời** ở mọi nhịp.
- [ ] Sau khi nghe: cập nhật trạng thái trong `pronunciation.tsv` (`ear-ok` hoặc ghi lỗi) và đặt `gates.qa` theo kết quả. (Người viết file này không mở được `pronunciation.tsv`; không xác nhận được nội dung từng dòng.)

## Thông tin chung
- File đăng: `exports/2026-035-ds35-xom-che-cho-ba-gio.vi.all.mp4` (theo qa.md: 82.958s, 1080x1920, H.264/AAC 48 kHz stereo, **24 fps**, −14.0 LUFS integrated, LRA 2.5 LU, true peak −1.7 dBFS; không clip). Các số này do QA đo; người viết file này không chạy được lệnh nên không tự kiểm. Nếu dựng lại video, mọi số đo phải kiểm lại. · phụ đề: `captions/ds35.vi.srt` (31 cue, đếm từ file SRT: cue 31 là outro nguyên văn, 79.84-82.40s; không chồng cue; ≤ 2 dòng).
- Tập 35/60 (mùa 2, chương I "Đường giữa các xóm"), "Xóm Chè chờ ba giờ" (khái niệm chính: CDN / edge cache; liên quan: origin, edge, latency (độ trễ), static content và dynamic content, TTL, purge).
- Nhãn nội dung AI cần bật: **có** (giọng đọc TTS). Từng nền tảng:
  - Facebook Reels: **BẬT** công cụ khai báo AI ("realistic-sounding audio digitally created") - docs/04.
  - TikTok: **BẬT** nhãn AI-generated (điều kiện bắt buộc chưa xác minh; chọn phương án an toàn) - publish-notes.
  - YouTube Shorts: theo tiêu chí hiện tại **không bắt buộc** (phim hoạt hình, không người/cảnh thật bị làm giả); vẫn giữ dòng TTS trong mô tả; nếu Studio hỏi về giọng tổng hợp thì khai báo trung thực. (Bật thêm cũng không sai.)
- Cả ba nền tảng cho phép nội dung AI; licence TTS VieNeu v3 Turbo được phép (người làm xác nhận 2026-10-26, `series/dinh-sinh/publish-notes.md`).
- **Chân mô tả bắt buộc** (dòng "làng hư cấu" + ghi chú giọng TTS; chèn nguyên văn, cả 3 nền tảng):
  ```
  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
  ```
- Câu chốt kênh "Follow kênh và ấn thích để không bỏ lỡ video mới!" đã có trong lời đọc, phụ đề cháy và SRT (cue 31). Không lặp lại trong caption.
- Giới hạn ký tự caption TikTok/Facebook chưa xác minh (docs/04). Bản TikTok giữ ngắn nhất; tiêu đề YouTube < 100 ký tự. Nếu bị cắt: bỏ phần nguồn trước, **không bao giờ bỏ chân mô tả bắt buộc**.
- Lịch đăng dự kiến: _do người quyết định_ (YYYY-MM-DD HH:MM giờ VN), sau khi gate QA `passed`.
- Hashtag viết không dấu, chữ thường, 5-6 thẻ, `#chuyenlangdinhsinh` đứng đầu. Người đăng có thể đổi.
- **Không nêu tên nhà cung cấp CDN/sản phẩm trong caption** (video không có, brief ghi ngoài phạm vi). Tên Microsoft/Azure/AWS chỉ xuất hiện trong tiêu đề nguồn ở mô tả YouTube/pin comment. **Không nêu số liệu kỹ thuật:** không con số tăng tốc, % giảm độ trễ, mili-giây; **không đưa con số thời gian của S11 ("10 phút") lên bất kỳ caption/comment nào** (con số của một nhà cung cấp, không phải của CDN nói chung). "Ba giờ" và "năm xóm" là minh hoạ (ASSUMPTION), luôn gọi là "chi tiết hư cấu/minh hoạ".
- **Ảnh bìa / thumbnail:** khung hook 0-2.6s có tiêu đề "Bà Thơm xem danh mục — mất ba giờ đường" và bà Thơm leo đồi (qa.md: hook rõ khi tắt tiếng). Phương án khác: bản đồ năm xóm ≈5.5s (đường từ xóm Chè dài nhất; nhưng tiêu đề "Làng Đình Sinh · 5 xóm" đang rớt chữ "xóm" xuống dòng 2, qa m1). Người viết file này chưa xem frame; chọn bìa thủ công trong khung UI nền tảng, tránh vùng bị che bởi UI.

### Nguồn (từ `research/sources.md`, ID đúng như research của tập này; truy cập lần cuối 2026-11-01, fact-checker mở lại 2026-11-04; chưa kiểm link trong lần soạn này)
| ID | Hạng | Nguồn | Dùng trong |
|----|------|-------|------------|
| S1 | **A** (RFC Informational) | RFC 3466, "A Model for Content Internetworking (CDI)" (https://www.rfc-editor.org/rfc/rfc3466.html) | caption (cả 3), YouTube, pin comment (CDN, origin, bản sao gần người dùng) |
| S3 | **A** (Standards Track) | RFC 9111, "HTTP Caching" (https://www.rfc-editor.org/rfc/rfc9111.html) | caption (cả 3), YouTube, pin comment (bản còn hạn dùng; yêu cầu riêng từng người) |
| S4 | **A** (Standards Track) | RFC 8007, "CDNI Control Interface / Triggers" (https://www.rfc-editor.org/rfc/rfc8007.html) | YouTube, pin comment (purge, thời điểm thực hiện do bên nhận quyết). Lưu ý: đặc tả giữa hai CDN, nên đi kèm S11 khi nói "purge không xong ngay" nói chung |
| S11 | **A** | Microsoft Learn, Azure Front Door, "Cache purging" (https://learn.microsoft.com/en-us/azure/frontdoor/standard-premium/how-to-cache-purge) | YouTube, pin comment (purge cần thời gian lan tới các edge). Fact-checker ghi trang này chuyển hướng sang https://learn.microsoft.com/en-us/azure/frontdoor/cache-purge; mở lại cả hai |
| S6 | **A** | Microsoft Azure Architecture Center, "Caching guidance" (https://learn.microsoft.com/en-us/azure/architecture/best-practices/caching) | YouTube, pin comment (không dùng cache làm nơi giữ thông tin có thẩm quyền; cache chọn lọc) |
| S7 | **A** | Amazon CloudFront Developer Guide, "How CloudFront delivers content" (https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/HowCloudFrontWorks.html) | YouTube, pin comment (yêu cầu động về origin; lấy từ origin khi chưa có bản lưu) |
| S2 | **A** (RFC Informational) | RFC 6707, "CDNI Problem Statement" (https://www.rfc-editor.org/rfc/rfc6707.html) | dự phòng (định nghĩa CDN, lấy theo yêu cầu vs đặt sẵn); không bắt buộc đưa vào caption |
| S5 | **A bổ trợ** | Microsoft Azure Architecture Center, "CDN guidance" (https://learn.microsoft.com/en-us/azure/architecture/best-practices/cdn) | **không dùng làm link caption** (fact-checker: trang có `ai-usage: ai-assisted`; không chọn S5 cho caption) |
| S9 | **A** | ITU-T G.114 (05/2003), One-way transmission time (https://www.itu.int/rec/T-REC-G.114-200305-I/en) | không đưa vào caption (chỉ là cơ sở "xa hơn thì lâu hơn"; không đưa con số) |

- S8 (CloudFront Invalidation) và S10 (Steam) **không dùng** trong video nên không đưa vào caption/mô tả. Không dùng ví dụ Steam trong mô tả; nếu muốn dùng thì fact-checker phải mở lại S10 (số "about 34k users").
- **Lưu ý đánh số:** ID theo `research/sources.md` của **tập này**. Không chép ID từ tập khác.
- Người đăng mở lại link trước khi dán (kiểm tra còn mở được).
- Bám nội dung đã fact-check (passed, v4, 2026-11-04), không thêm khẳng định mới:
  - CDN (content delivery network, mạng phân phối nội dung): các máy đặt gần người dùng giữ bản sao; **origin** giữ bản gốc, **edge** gần người dùng giữ bản sao (S1, S2). Cả hai cách mở rộng Delivery/Distribution đều có trong RFC; video dùng "content delivery network";
  - xa thì mỗi lượt đi về lâu hơn; bản sao gần làm **mỗi lượt ngắn hơn**, **số lượt không đổi** (giảm số lượt là gộp thư/batching, tập 34); "gần" theo độ trễ, không hẳn gần nhất trên bản đồ (S9, S5, S7, S1);
  - hợp với thứ ít đổi, ai xem cũng như nhau (static content); thứ đổi từng lúc hay riêng từng người **thường** vẫn về origin (S5, S6, S7, S3);
  - bản ở edge có thể khác gốc trong hạn dùng (TTL); muốn bỏ sớm thì purge, **không xong ngay** (S3, S4, S11);
  - khác với làng: edge thật **thường** không chép sẵn mọi thứ; người đầu tiên hỏi thì edge về origin lấy rồi giữ lại cho người sau (S1, S2, S3, S7);
  - cái giá: thêm quầy phải giữ, báo bỏ bản cũ có khi chậm (S5, S4, S11);
  - câu kết "Thứ ít đổi thì nên đến gần người cần. Thứ cần đúng từng lúc thì vẫn phải hỏi tận kho." là `OPINION` (câu kết series, đúng về kỹ thuật, S6); trong caption luôn mở bằng "Theo mình".
  - **Không** viết "CDN chỉ dùng cho nội dung tĩnh" hay "vô dụng với dữ liệu động"; **không** viết "giá không bao giờ được cache" (giá chốt đơn và trừ kho hỏi kho chính là **lựa chọn** vì cần đúng từng lúc, không phải luật của CDN); **không** viết CDN giảm số lượt hay "mọi thứ nhanh hơn"; **không** viết purge tức thì; **không** nêu giá trị/thời gian/% cụ thể; **không** nêu nhà cung cấp hay công cụ cụ thể.
- Bà Thơm, cụ Bá, chú Tào, chị Lái, Cam, bà Hai, năm xóm, "ba giờ", quầy nhánh và kho lương là **minh hoạ/hư cấu** (ASSUMPTION), không phải số liệu thật. Độ dài mũi tên trên hình chỉ là minh hoạ, không mang ý nghĩa tỉ lệ.

## TikTok
- **vi** - Caption:
  ```
  Xem cuốn danh mục, bà Thơm ở xóm Chè xa nhất làng phải đi về ba giờ. Cụ Bá chốt mở quầy nhánh giữ bản sao thứ ít đổi; giá lúc chốt đơn và trừ kho vẫn hỏi kho chính. Trong hệ thống, đó là CDN: bản sao ở edge gần người dùng, mỗi lượt đi về ngắn hơn, số lượt vẫn vậy. Bản ở edge có thể cũ tới hết hạn (TTL); purge không xong ngay. Theo mình, thứ ít đổi thì nên đến gần người cần, thứ cần đúng từng lúc thì vẫn phải hỏi tận kho. Nguồn: RFC 3466, RFC 9111.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #cdn #systemdesign #caching #latency
  ```
  Hashtag (5): #chuyenlangdinhsinh #cdn #systemdesign #caching #latency
- Nhãn AI: **bật** AI-generated.
- **en** - tạm dừng.

## YouTube Shorts
- **vi** - Tiêu đề (≈63 ký tự, dưới 100): `Xóm Chè chờ ba giờ — CDN, origin, edge và purge không xong ngay`
  - Có nhãn series nếu muốn: `CDN là gì? Xóm Chè chờ ba giờ (Đình Sinh #35)` (≈45 ký tự).
- Mô tả:
  ```
  Ở làng Đình Sinh, xóm Chè nằm trên đồi, xa nhất. Muốn xem một cuốn danh mục, bà Thơm phải về tận Đình Sinh, đi về mất ba giờ. Gộp cả danh sách vào một lá thư thì vẫn ba giờ, vì ba giờ ấy là để đi đường chứ không phải để xem hàng. Cụ Bá chốt mở một quầy nhánh ở xóm Chè, giữ sẵn bản sao mẫu hàng và danh mục, là thứ ít đổi; còn giá lúc chốt đơn và việc trừ kho vẫn hỏi kho chính vì cần đúng từng lúc. Cái giá: thêm một quầy phải giữ, báo bỏ bản cũ có khi chậm.

  Trong hệ thống, đây là CDN, mạng phân phối nội dung (content delivery network). Kho chính là origin, nơi giữ bản gốc; quầy nhánh là edge, máy đặt gần người dùng, giữ bản sao. Đi càng xa càng lâu; gần lại thì mỗi lượt đi về ngắn hơn (độ trễ, latency, giảm), còn số lượt thì vẫn vậy. Cách này hợp với thứ ít đổi, ai xem cũng như nhau (static content); thứ đổi từng lúc hay riêng từng người thường vẫn về tận origin. Bản ở edge có thể cũ: trong hạn dùng (TTL) mà gốc có đổi, edge vẫn đưa bản cũ; muốn bỏ sớm thì purge, nhưng không xong ngay. Khác với làng: edge thật thường không chép sẵn mọi thứ; người đầu tiên hỏi thì edge mới về origin lấy, rồi giữ lại cho người sau.

  Theo mình, thứ ít đổi thì nên đến gần người cần, thứ cần đúng từng lúc thì vẫn phải hỏi tận kho. Việc giữ giá chốt đơn ở kho chính là lựa chọn của câu chuyện, không phải luật của CDN.

  Lưu ý: "ba giờ", năm xóm và câu chuyện trong làng là minh hoạ hư cấu, không phải số liệu thật; video không đưa ra con số tăng tốc hay thời gian purge nào. Video chỉ giới thiệu ý tưởng, không phải hướng dẫn cấu hình CDN cho hệ thống của bạn.

  Nguồn tham khảo:
  - S1: RFC 3466, A Model for Content Internetworking (CDN, origin, bản sao gần người dùng): https://www.rfc-editor.org/rfc/rfc3466.html
  - S3: RFC 9111, HTTP Caching (bản còn hạn dùng, yêu cầu riêng từng người): https://www.rfc-editor.org/rfc/rfc9111.html
  - S4: RFC 8007, CDNI Control Interface/Triggers (purge, thời điểm thực hiện do bên nhận quyết): https://www.rfc-editor.org/rfc/rfc8007.html
  - S11: Microsoft Learn, Azure Front Door, Cache purging (purge cần thời gian để lan tới các edge): https://learn.microsoft.com/en-us/azure/frontdoor/standard-premium/how-to-cache-purge
  - S7: Amazon CloudFront Developer Guide, How CloudFront delivers content (yêu cầu động về origin; lấy từ origin rồi giữ lại): https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/HowCloudFrontWorks.html
  - S6: Microsoft Azure Architecture Center, Caching guidance (không dùng cache làm nơi giữ thông tin có thẩm quyền): https://learn.microsoft.com/en-us/azure/architecture/best-practices/caching

  Chuyện làng Đình Sinh, mùa 2, tập 35/60. Tập sau: Mỗi phường một cái cổng.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #cdn #systemdesign #caching #kientrucphanmem #Shorts
  ```
  Hashtag (6, gồm #Shorts): #chuyenlangdinhsinh #cdn #systemdesign #caching #kientrucphanmem #Shorts
- Phụ đề: tải `captions/ds35.vi.srt` (phụ đề cháy đã có). Theo qa.md SRT không có cue chồng nhau (cue 31 outro 79.84-82.40s đứng sau cue 30 kết thúc 79.48s); nên không cần bỏ cue nào. Lưu ý: SRT không chứa dòng disclaimer; disclaimer đã có cháy trên hình và trong mô tả. Sau khi upload, xem nền tảng hiển thị đúng chưa.
- Nhãn AI: không bắt buộc theo tiêu chí hiện tại; trả lời trung thực nếu Studio hỏi.
- **en** - tạm dừng.

## Facebook Reels
- **vi** - Caption:
  ```
  Xóm Chè trên đồi xa nhất làng: xem một cuốn danh mục, bà Thơm phải đi về ba giờ, gộp cả danh sách vào một lá thư thì vẫn ba giờ. Cụ Bá chốt mở quầy nhánh ở xóm Chè, giữ bản sao mẫu hàng và danh mục; giá lúc chốt đơn và trừ kho vẫn hỏi kho chính vì cần đúng từng lúc. Cái giá: thêm một quầy phải giữ, báo bỏ bản cũ có khi chậm.

  Trong hệ thống, đây là CDN (mạng phân phối nội dung): origin giữ bản gốc, edge gần người dùng giữ bản sao. Gần lại thì mỗi lượt đi về ngắn hơn (latency giảm), số lượt thì vẫn vậy. Hợp với thứ ít đổi, ai xem cũng như nhau; thứ riêng từng người hay đổi từng lúc thường vẫn về origin. Bản ở edge có thể cũ trong hạn dùng (TTL); muốn bỏ sớm thì purge, nhưng không xong ngay.

  Theo mình, thứ ít đổi thì nên đến gần người cần, thứ cần đúng từng lúc thì vẫn phải hỏi tận kho.

  Tập 35/60 "Chuyện làng Đình Sinh". "Ba giờ", năm xóm và câu chuyện trong làng là minh hoạ hư cấu, không phải số liệu thật.

  Nguồn: RFC 3466, A Model for Content Internetworking https://www.rfc-editor.org/rfc/rfc3466.html · RFC 9111, HTTP Caching https://www.rfc-editor.org/rfc/rfc9111.html

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #cdn #systemdesign #caching #kientrucphanmem
  ```
  Hashtag (5): #chuyenlangdinhsinh #cdn #systemdesign #caching #kientrucphanmem
- Nhãn AI: **bật** công cụ khai báo AI khi đăng.
- **en** - tạm dừng.

## Câu hỏi gợi thảo luận (pin comment)
> Nếu hệ thống của bạn có một "quầy nhánh" ở gần người dùng, bạn sẽ cho nó giữ những thứ nào, và thứ nào vẫn phải hỏi tận kho chính? Vì sao?

Nội dung ghim kèm (tuỳ nền tảng cho phép):
> Đọc thêm: RFC 3466, A Model for Content Internetworking https://www.rfc-editor.org/rfc/rfc3466.html (S1, hạng A; CDN, origin, bản sao gần người dùng); RFC 9111, HTTP Caching https://www.rfc-editor.org/rfc/rfc9111.html (S3, hạng A; bản còn hạn dùng); RFC 8007, CDNI Control Interface/Triggers https://www.rfc-editor.org/rfc/rfc8007.html (S4, hạng A; purge); Microsoft Learn, Azure Front Door, Cache purging https://learn.microsoft.com/en-us/azure/frontdoor/standard-premium/how-to-cache-purge (S11, hạng A; purge cần thời gian lan tới các edge); Azure Architecture Center, Caching guidance https://learn.microsoft.com/en-us/azure/architecture/best-practices/caching (S6, hạng A; không dùng cache làm nơi giữ thông tin có thẩm quyền). "Ba giờ", năm xóm và câu chuyện trong phim chỉ là minh hoạ; video không đưa ra con số tăng tốc hay thời gian purge nào.

(Lưu ý: nếu ai kể chuyện thực tế ở comment, người quản lý kênh không trích tên công ty/khách hàng; không nêu số liệu của hệ thống cụ thể như một sự thật chung. Khi trả lời comment hỏi "CDN chỉ cho nội dung tĩnh?" hay "giá có cache được không?": trả lời đúng sắc thái của video, tức nội dung riêng từng người hoặc đổi từng lúc **thường** vẫn về origin, và giá chốt đơn hỏi kho chính là lựa chọn vì cần đúng từng lúc, không phải luật. Không bình luận so sánh nhà cung cấp, không nêu con số thời gian purge của một nhà cung cấp như quy tắc chung.)

## Gợi ý tập tiếp theo
- Tập 36/60: **"Mỗi phường một cái cổng"** (theo `series/dinh-sinh/outline-s2.md` hàng 36). Video đã nói mầm tập sau ở nhịp 15 (chữ trên hình "Tập sau: Mỗi phường một cái cổng"): "khách các xóm đổ về xóm Chợ, mỗi phường tự kiểm thẻ bài một kiểu". Caption chỉ nhắc tên tập như trên; không hứa ngày đăng, không nêu giải pháp hay khái niệm (API gateway) trước khi tập đó ra.
- Gợi ý nhẹ cho người quản lý kênh (không phải nội dung đăng): sau khi đăng có thể liên kết/ghim tập 34 ("Một trăm lá thư cho một trăm cái bát", chủ đề gộp thư) vì tập 35 nhắc lại hình gộp thư.

## Việc con người làm trước khi đăng
1. **[ĐIỀU KIỆN QA, bắt buộc] Nghe tai** theo checklist (Q1) toàn bộ MP4 0-82.96s. Chưa nghe thì không đăng. Lỗi nghe thấy rõ thì không đăng, báo lại để tạo lại VO. Sau đó cập nhật `pronunciation.tsv` và `gates.qa` trong `status.yaml` (hiện `pending`).
2. **Bật nhãn AI** theo "Thông tin chung": Facebook Reels bật; TikTok bật; YouTube Shorts không bắt buộc, khai báo trung thực nếu Studio hỏi. Kiểm lại giao diện từng nền tảng vì chính sách thay đổi (docs/04 chưa xác minh điều kiện TikTok).
3. **Xem chạy liền trên điện thoại thật, trong khung UI TikTok/Reels/Shorts:** hook 3s đầu hiểu được khi tắt tiếng; lật sang mặt sau (CDN, ≈34.0s) và lật về mặt trước (≈70.4s); safe zone phụ đề (chữ nằm trong y 250-1470, x 60-900 theo storyboard; docs/04 chưa xác minh với từng app).
4. **Minor còn mở trong qa.md** (không chặn theo kết quả QA; người quyết định chấp nhận hay yêu cầu dựng lại nhỏ):
   - **m1 (0.6-6.2s):** tiêu đề nhịp 2 "Làng Đình Sinh · 5 xóm" ngắt dòng làm chữ "xóm" đứng một mình ở dòng 2.
   - **m2 (cue 11.22-14.04s, 22.44s, 31.14s, 40.12s):** phụ đề ngắt giữa cụm ("Gộp / cả danh sách", "bản / sao", "Cái / giá", "Quầy nhánh / là edge"). Tồn tại từ QA 11-04, chưa sửa. SRT trong `captions/` cũng ngắt như vậy; nếu tải SRT lên YouTube làm phụ đề rời thì cách ngắt giữ nguyên.
   - **m3 (nhịp 13, 63.28-70.38s):** title nhiều chữ, ngắn hơn 0.3s/từ, chữ trùng phụ đề; cần người xem ở tốc độ thật.
   - **m4 (nhịp 6, ≈22-34s):** bảng giá/khách/quầy sát nhau (khe ≈20-25px), đạt check-layout nhưng khá chật.
   - Ghi chú QA: nhãn TTL cách đáy sách ≈20px (không chạm); hash audio `-c copy` ADTS (5aee41dfbcb8f5ba…) khác giá trị người sửa báo (3a8fb908…), còn giải mã s16le khớp (c1fbf684…); QA kết luận audio không đổi, người nghe xác nhận khi làm Q1.
5. **Kiểm caption sau khi dán** còn đủ **chân mô tả bắt buộc** (hai dòng "làng hư cấu" và TTS, nguyên văn) trên cả ba nền tảng; không có con số tăng tốc/thời gian purge; chữ "thường" ở các câu về dynamic content và edge không bị cắt khi rút gọn. qa.md đã kiểm sơ bộ rằng `publish.md` (bản cũ) có hai dòng này; bản mới này chưa được QA kiểm lại.
6. **24 fps chưa xác nhận trên nền tảng thật** (docs/04). Đăng **nháp/riêng tư** trước (TikTok draft, YouTube Shorts Private/Unlisted, Facebook Reels bản nháp), kiểm tra độ mượt sau khi nền tảng re-encode, rồi mới công khai.
7. **Phụ đề SRT:** 31 cue; sau khi upload xem nền tảng hiển thị đúng chưa.
8. **Ảnh bìa:** chọn thủ công (xem "Thông tin chung").
9. Mở lại các link nguồn (S1, S3, S4, S11, S7, S6) trước khi dán; S11 có thể chuyển hướng. Nếu muốn caption gọn, bỏ dòng "Nguồn" khỏi TikTok/Facebook và chỉ giữ ở pin comment (bản FB/TikTok nên giữ ít nhất một link hạng A trung lập theo season-2 §2: RFC 3466 hoặc RFC 9111).
10. Chọn lịch đăng; sau khi đăng, người điền URL vào `status.yaml > published`.
