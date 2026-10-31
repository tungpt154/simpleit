# Publish — 2026-017-ds17-bang-gia-noi-doi

> Agent chỉ chuẩn bị. Con người kiểm tra lại và tự đăng. Chưa đăng; `status.yaml > published` để trống.
> Chỉ bản **vi**. Bản **en**: tạm dừng (xem docs/03), không soạn.
> Điều kiện đầu vào: `gates.fact_check: passed`; `gates.qa: passed` **có điều kiện** (qa.md vòng 1: 0 blocker, 0 major, 4 minor, còn 5 mục cần người nghe tai). **Checklist nghe tai bắt buộc ở "Việc con người làm trước khi đăng" #1: chưa nghe xong thì chưa đăng.**

## Điều kiện QA: checklist nghe tai (làm trước mọi việc khác)
QA không nghe được audio (chỉ có Whisper làm proxy, không ổn định). Nếu nghe thấy lỗi rõ, **không đăng**, báo lại để tạo lại VO nhịp tương ứng.
- [ ] **"Trong hệ thống"** nhịp 7 (≈33.8s, ngay sau tiếng mõ 33.62): nghe rõ không? (ASR "Không vệ thống"). Nếu lạc: major, tạo lại nhịp 7.
- [ ] **"Phil Karlton"** nhịp 8 (≈40.5s): nhận ra "Kar-l-ton"? (ASR "Phil Cardon"). Nếu không: cập nhật `pronunciation.tsv`, tạo lại nhịp 8.
- [ ] **"Khác với làng"** nhịp 12 (≈63.5s; ASR "Cao với làng") và **"ngắn quá"** nhịp 10 (≈50.3s; ASR "nắn quá"): nghe thành "nắn" là sai nghĩa. **"bản sao"** nhịp 7 (ASR "bảng sao", nhẹ).
- [ ] Ngắt nhịp ở các dấu "—" ("cache invalidation —", "trong cache —"), nhịp 6 (năm đoạn nối), nhịp 11 (dài, bốn ý); "Follow" ≈77.3s đúng câu outro; "Làng Đình Sinh" nhịp 2; nhạc không lấn lời; **đúng một tiếng mõ** ở 33.62s.
- [ ] Mốc con hình/phụ đề căn bằng silencedetect/align, chưa kiểm bằng tai: B6 (hai ô + "chép giờ Thìn"), B10 (đồng hồ cát cạn + thanh trượt), B11 (hai sơ đồ), B12 (thứ tự sai).

## Thông tin chung
- File đăng: `exports/2026-017-ds17-bang-gia-noi-doi.vi.all.mp4` (82.208s, 1973 frame, 1080x1920, **24 fps**) · phụ đề: `captions/ds17.vi.srt` (42 cue: cue 41 outro nguyên văn, cue 42 disclaimer; xem "Việc con người làm trước khi đăng" #8).
- Tập 17/30, "Bảng giá nói dối" (khái niệm chính: cache invalidation; liên quan: stale data, TTL, invalidate on write, write-through, thứ tự "sửa kho trước, xoá cache sau", nơi lưu gốc là nguồn sự thật).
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
- Hashtag viết không dấu, theo quy ước ds05–ds16.
- Không nêu con số kỹ thuật (giá trị TTL, mức giảm latency...): video cố ý không có. Không nêu tên sản phẩm/công ty cache. Tên tài liệu/nhà xuất bản nguồn chỉ xuất hiện ở dòng "Nguồn".
- **Ảnh bìa / thumbnail:** khung 0.05s chỉ có nét (theo thiết kế). Chọn bìa thủ công ở khoảng **1.2s** (storyboard): plaque "BÁN ĐÚNG GIÁ BẢNG / vẫn lỗ", bà Hai, chồng xu, bảng giá sau lưng. Mũi tên đỏ chỉ xuống chỉ hiện từ 1.9s; nếu muốn bìa có mũi tên thì chọn ≈2.0s. Xem bìa trong khung UI nền tảng.

### Nguồn (từ `research/sources.md`, ID đúng như script; truy cập lần cuối 2026-10-26)
| ID | Hạng | Nguồn | Dùng trong |
|----|------|-------|------------|
| S1 | **A** | Microsoft Azure Architecture Center, "Cache-Aside pattern" (https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside) | caption (cả 3), pin comment |
| S2 | **A** | Microsoft Azure Architecture Center, "Caching guidance" (https://learn.microsoft.com/en-us/azure/architecture/best-practices/caching) | caption (cả 3), pin comment |
| S3 | B | AWS Builders' Library, "Caching challenges and strategies" (https://builder.aws.com/content/3K9TeXp6strMiJ4vhakpRD7BQWO/caching-challenges-and-strategies) | chỉ pin comment |
| S4 | B | Martin Fowler, bliki "TwoHardThings" (https://martinfowler.com/bliki/TwoHardThings.html) | YouTube (dòng về câu trích), pin comment |
| S5 | B | AWS, "Caching Best Practices" (https://aws.amazon.com/caching/best-practices/) | không đưa vào caption; có trong research |

- Lưu ý số thứ tự: **S1 = Cache-Aside, S2 = Caching guidance** (ngược với ds16). Caption dẫn S1, S2 (hạng A). S3, S4 (hạng B) chỉ ở YouTube/pin comment. S5 không đưa.
- Người đăng mở lại link trước khi dán (S3 từng chuyển hướng từ aws.amazon.com/builders-library; kiểm tra link còn mở được).
- Bám nội dung đã fact-check (passed, re-check v2, changelog v2.1), không thêm khẳng định mới:
  - cache invalidation: làm cho bản sao trong cache khỏi nói chuyện cũ (S1, S2);
  - stale data: dữ liệu đã cũ mà vẫn được trả ra (S1, S3);
  - TTL: hết hạn sau một khoảng thời gian; ngắn quá thì cứ phải vào kho, dài quá thì bảng cũ lâu; không đưa giá trị cụ thể, không gọi là "chuẩn" (S1, S2, S3);
  - invalidate on write: ghi vào kho trước rồi xoá mục trong cache; write-through: ghi kho và cache trong cùng một lần, tươi ngay nhưng ghi chậm hơn (S1, S2);
  - thứ tự: sửa kho trước, xoá cache sau; xoá cache trước thì giá cũ có thể bị chép lại ngay (S1); "rất nhiều việc cùng lúc" là cách nói gọn, không phải số liệu;
  - kết: nơi lưu gốc là nguồn sự thật (S2); câu "Bảng giá nhanh hơn kho. Nhưng kho mới là nơi nói thật." là `OPINION` (câu kết series, đúng về kỹ thuật).
- Câu "There are only two hard things in Computer Science: cache invalidation and naming things." chỉ được nói "**thường được cho là** của Phil Karlton"; không gọi là định luật/nghiên cứu; Fowler (S4) không tìm được URL gốc thoả đáng. Giữ nguyên cách nói này ở mọi chỗ.
- Năm nghìn người, "cả tháng mới đổi giá", bà Hai, chú Tào, sổ nợ, số vạch giá là **minh hoạ/hư cấu** (ASSUMPTION), không phải số liệu thật.

## TikTok
- **vi** — Caption:
  ```
  Bà Hai bán đúng giá trên bảng mà vẫn lỗ: kho đã đổi giá, ngoài cổng chợ bảng vẫn con số hôm qua. Trong hệ thống, đây là cache invalidation: làm cho bản sao trong cache khỏi nói chuyện cũ; dữ liệu đã cũ mà vẫn được trả ra gọi là stale data. Hai cách: TTL (hết hạn sau một khoảng thời gian) và ghi vào kho trước rồi xoá mục trong cache (invalidate on write); ghi cả kho lẫn cache cùng lúc là write-through: tươi ngay nhưng ghi chậm hơn. Nguồn: Microsoft Azure Architecture Center, Cache-Aside pattern và Caching guidance.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #cache #caching #systemdesign #kysuphanmem #hocit
  ```
  Hashtag (6): #chuyenlangdinhsinh #cache #caching #systemdesign #kysuphanmem #hocit
- Nhãn AI: **bật** AI-generated.
- **en** — tạm dừng.

## YouTube Shorts
- **vi** — Tiêu đề (≈82 ký tự, dưới 100): `Cache invalidation là gì? Chuyện bảng giá ở cổng chợ (Chuyện làng Đình Sinh #17)`
  - Ngắn hơn nếu cần: `Cache invalidation: bảng giá cũ, kho giá mới (Đình Sinh #17)`.
- Mô tả:
  ```
  Bà Hai bán đúng giá trên bảng mà vẫn lỗ. Làng Đình Sinh có năm nghìn người; từ hôm có tấm bảng ở cổng chợ, chẳng ai phải vào kho hỏi giá nữa. Giá ít đổi thì bảng gần như luôn đúng. Rồi giá đổi trong một buổi sáng: kho đã sửa sổ, ngoài cổng chợ bảng vẫn con số hôm qua. Làng bàn ra hai cách: mỗi sáng xoá bảng chép lại từ kho, hoặc kho đổi giá thì cử người chạy ra xoá dòng ấy ngay. Bảng càng tươi, người càng phải chạy nhiều.

  Trong hệ thống, đây là cache invalidation: làm cho bản sao trong cache khỏi nói chuyện cũ. Dữ liệu đã cũ mà vẫn được trả ra gọi là stale data. Cách thứ nhất là TTL: hết hạn sau một khoảng thời gian, ngắn quá thì cứ phải vào kho, dài quá thì bảng cũ lâu. Cách thứ hai: ghi vào kho trước rồi xoá mục trong cache (invalidate on write); nếu muốn ghi kho và sửa bảng trong cùng một lần thì đó là write-through: tươi ngay, nhưng ghi chậm hơn. Khác với làng ở chỗ: máy làm rất nhiều việc cùng lúc nên thứ tự cũng quan trọng; xoá bảng trước khi sửa kho, giá cũ có thể bị chép lại ngay.

  Bảng giá nhanh hơn kho. Nhưng kho mới là nơi nói thật.

  Lưu ý: số dân (năm nghìn người), "cả tháng mới đổi giá", chuyện ghi nợ cuối tháng, sổ kho và số vạch giá là minh hoạ, không phải số liệu thật. Video chỉ giới thiệu khái niệm, không đưa giá trị TTL cụ thể và không phải hướng dẫn chọn cách làm cho hệ thống của bạn. Câu "chỉ có hai việc khó trong ngành: cache invalidation và đặt tên" thường được cho là của Phil Karlton, chưa có nguồn gốc chắc chắn.

  Nguồn tham khảo:
  - S1: Microsoft Azure Architecture Center, Cache-Aside pattern: https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside
  - S2: Microsoft Azure Architecture Center, Caching guidance: https://learn.microsoft.com/en-us/azure/architecture/best-practices/caching
  - S4: Martin Fowler, TwoHardThings: https://martinfowler.com/bliki/TwoHardThings.html

  Chuyện làng Đình Sinh, tập 17/30. Tập sau: Bảng vừa xoá, cả chợ ùa vào kho.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #cache #caching #systemdesign #kysuphanmem #Shorts
  ```
  Hashtag (6, gồm #Shorts): #chuyenlangdinhsinh #cache #caching #systemdesign #kysuphanmem #Shorts
- Phụ đề: tải `captions/ds17.vi.srt` (phụ đề cháy đã có). Cue 41 (outro) và cue 42 (disclaimer) cùng bắt đầu 77.30s, chồng thời gian; nếu YouTube Studio báo lỗi hoặc hiển thị chồng thì bỏ cue 42 (disclaimer đã có cháy trên hình và trong mô tả).
- Nhãn AI: không bắt buộc theo tiêu chí hiện tại; trả lời trung thực nếu Studio hỏi.
- **en** — tạm dừng.

## Facebook Reels
- **vi** — Caption:
  ```
  Bà Hai bán đúng giá trên bảng mà vẫn lỗ. Từ hôm có tấm bảng ở cổng chợ, chẳng ai phải vào kho hỏi giá nữa; giá ít đổi thì bảng gần như luôn đúng. Rồi giá đổi trong một buổi sáng: kho đã sửa sổ, ngoài cổng chợ bảng vẫn con số hôm qua. Làng bàn ra hai cách: mỗi sáng xoá bảng chép lại từ kho, hoặc kho đổi giá thì cử người chạy ra xoá dòng ấy ngay. Bảng càng tươi, người càng phải chạy nhiều.

  Trong hệ thống, đây là cache invalidation: làm cho bản sao trong cache khỏi nói chuyện cũ. Dữ liệu đã cũ mà vẫn được trả ra gọi là stale data. Cách thứ nhất là TTL: hết hạn sau một khoảng thời gian, ngắn quá thì cứ phải vào kho, dài quá thì bảng cũ lâu. Cách thứ hai: ghi vào kho trước rồi xoá mục trong cache (invalidate on write); ghi kho và sửa bảng trong cùng một lần là write-through: tươi ngay nhưng ghi chậm hơn. Máy làm rất nhiều việc cùng lúc nên thứ tự cũng quan trọng: xoá bảng trước khi sửa kho, giá cũ có thể bị chép lại ngay.

  Bảng giá nhanh hơn kho. Nhưng kho mới là nơi nói thật.

  Tập 17/30 "Chuyện làng Đình Sinh". Số dân (năm nghìn người), "cả tháng mới đổi giá" và câu chuyện trong làng là minh hoạ, không phải số liệu thật. Tập sau: Bảng vừa xoá, cả chợ ùa vào kho.

  Nguồn: Microsoft Azure Architecture Center, Cache-Aside pattern https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside · Caching guidance https://learn.microsoft.com/en-us/azure/architecture/best-practices/caching

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #cache #caching #systemdesign #kysuphanmem
  ```
  Hashtag (5): #chuyenlangdinhsinh #cache #caching #systemdesign #kysuphanmem
- Nhãn AI: **bật** công cụ khai báo AI khi đăng.
- **en** — tạm dừng.

## Câu hỏi gợi thảo luận (pin comment)
> Trong hệ thống bạn đang làm, khi dữ liệu gốc đổi thì cache được làm mới bằng cách nào: để hết hạn (TTL), xoá khi ghi, hay ghi cả hai cùng lúc? Và bạn chấp nhận để người dùng thấy dữ liệu cũ trong bao lâu?

Nội dung ghim kèm (tuỳ nền tảng cho phép):
> Đọc thêm: Microsoft Azure Architecture Center, Cache-Aside pattern https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside (S1); Caching guidance https://learn.microsoft.com/en-us/azure/architecture/best-practices/caching (S2); AWS Builders' Library, Caching challenges and strategies https://builder.aws.com/content/3K9TeXp6strMiJ4vhakpRD7BQWO/caching-challenges-and-strategies (S3, hạng B); Martin Fowler, TwoHardThings https://martinfowler.com/bliki/TwoHardThings.html (S4, hạng B; câu "two hard things" chỉ là thường được cho là của Phil Karlton). Số người, "cả tháng mới đổi giá", sổ nợ và câu chuyện trong phim chỉ là minh hoạ.

(Lưu ý: nếu ai kể chuyện thực tế ở comment, người quản lý kênh không trích tên công ty/khách hàng; không nêu giá trị TTL hay số liệu của hệ thống cụ thể như một sự thật chung.)

## Gợi ý tập tiếp theo
- **Tập 18** — đúng dòng teaser cuối video "Tập sau: Bảng vừa xoá, cả chợ ùa vào kho" (khớp `series/dinh-sinh/outline.md` theo fact-check #13). Chỉ nhắc đúng dòng teaser, không tiết lộ nội dung vì chưa có kịch bản được duyệt cho tập này ở đây. Tên tập chính thức: người đăng lấy từ outline khi có.

## Việc con người làm trước khi đăng
1. **[ĐIỀU KIỆN QA] Nghe tai** theo checklist ở đầu file. Lỗi nghe thấy rõ thì không đăng.
2. **Bật nhãn AI** theo "Thông tin chung": Facebook Reels bật; TikTok bật; YouTube Shorts không bắt buộc, khai báo trung thực nếu Studio hỏi. Kiểm lại giao diện từng nền tảng vì chính sách thay đổi (docs/04 chưa xác minh điều kiện TikTok).
3. **Xem chạy liền trên điện thoại thật, trong khung UI TikTok/Reels/Shorts:** hook 3s đầu hiểu được khi tắt tiếng; hộp Database ở B11 (55.0–62.5s) chạm x ≈ 900 (qa.md lỗi #3): xem nút like/share có che không, nếu che thì yêu cầu dịch cụm sơ đồ sang trái ≈40px, hoặc chấp nhận; lật mặt sau ≈33.4–33.9s và lật về ≈70.8–71.3s; teaser 74.4–76.7s còn nhận ra bảng bị xoá và đám đông quay về kho; safe zone phụ đề/cartouche.
4. **Minor còn mở trong qa.md** (không chặn theo kết quả QA `passed`; người quyết định chấp nhận hay yêu cầu sửa):
   - #1 (12.0–13.4s B4 đầu; 23.5–24.6s B6 đầu): khung gần trống ≈1s; tắt tiếng mất ngữ cảnh ngắn.
   - #2 (63.5–65.0s, B12 đầu): ≈1.5s đầu chỉ có plaque "KHÁC VỚI LÀNG" + phụ đề.
   - #3 (55.0–62.5s, B11): hộp Database sát biên phải (xem mục 3).
   - #4 (77.30–77.7s, đuôi): phụ đề outro hiện trước plaque disclaimer ≈0.3–0.4s.
   - Info: Cam (khăn đỏ) làm người chạy ở B6/B13 là hợp lệ theo cast.md; SRT cue 41–42 chồng thời gian; script.vi.md dòng 48 còn "Hàng nghìn việc cùng lúc" trong ghi chú (không lên video).
5. **Kiểm caption sau khi dán** còn đủ **chân mô tả bắt buộc** (hai dòng "làng hư cấu" và TTS) trên cả ba nền tảng. qa.md (mục "Mô tả (publish)") yêu cầu QA kiểm lại mô tả khi có `publish.md`; việc này chưa được QA thực hiện, chuyển cho QA/người kiểm.
6. **24 fps chưa xác nhận trên nền tảng thật** (docs/04). Đăng **nháp/riêng tư** trước (TikTok draft, YouTube Shorts Private/Unlisted, Facebook Reels bản nháp), kiểm tra độ mượt sau khi nền tảng re-encode, rồi mới công khai. Loudness -14.0 LUFS, true peak -1.6 dBFS (đạt).
7. **Safe zone** chưa xác minh với từng app: xem preview trên TikTok/Reels/Shorts.
8. **Phụ đề SRT:** 42 cue. Cue 41 (outro) và cue 42 (disclaimer) cùng bắt đầu 77.30s nên chồng thời gian. Sau khi upload xem nền tảng hiển thị đúng chưa; nếu lỗi, bỏ cue 42.
9. **Ảnh bìa:** chọn thủ công khoảng 1.2s (xem "Thông tin chung").
10. Mở lại các link nguồn (S1, S2, S3, S4) trước khi dán. Nếu muốn caption gọn, bỏ dòng "Nguồn" khỏi TikTok/Facebook và chỉ giữ ở pin comment.
11. Chọn lịch đăng; sau khi đăng, người điền URL vào `status.yaml > published`.
