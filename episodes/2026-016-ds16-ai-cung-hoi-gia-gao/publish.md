# Publish — 2026-016-ds16-ai-cung-hoi-gia-gao

> Agent chỉ chuẩn bị. Con người kiểm tra lại và tự đăng. Chưa đăng; `status.yaml > published` để trống.
> Chỉ bản **vi**. Bản **en**: tạm dừng (xem docs/03), không soạn.
> Điều kiện đầu vào: `gates.fact_check: passed`; `gates.qa: passed` **có điều kiện** (qa.md vòng 1: 0 blocker, 0 major, 5 minor, còn mục cần người nghe tai, xem "Việc con người làm trước khi đăng" #1).

## Thông tin chung
- File đăng: `exports/2026-016-ds16-ai-cung-hoi-gia-gao.vi.all.mp4` (81.000s, 1944 frame, 1080x1920, **24 fps**) · phụ đề: `captions/ds16.vi.srt` (37 cue: cue 36 outro nguyên văn, cue 37 disclaimer; xem mục "Việc con người làm trước khi đăng" #8).
- Tập 16/30, "Ai cũng hỏi giá gạo" (khái niệm chính: caching; liên quan: cache hit / cache miss, latency, read-heavy, bản sao có thể cũ, cache có chỗ hạn chế).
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
- Câu chốt kênh "Follow kênh và ấn thích để không bỏ lỡ video mới!" đã có trong lời đọc, phụ đề cháy và SRT (cue 36). Không lặp lại trong caption.
- Giới hạn ký tự caption TikTok/Facebook chưa xác minh (docs/04). Bản TikTok giữ ngắn nhất; tiêu đề YouTube < 100 ký tự. Nếu bị cắt: bỏ phần nguồn trước, **không bao giờ bỏ chân mô tả bắt buộc**.
- Lịch đăng dự kiến: _do người quyết định_ (YYYY-MM-DD HH:MM giờ VN).
- Hashtag viết không dấu, theo quy ước ds05–ds13.
- Không nêu con số kỹ thuật (tỷ lệ hit/miss, mức giảm latency, thời gian...): video cố ý không có. Không nêu tên sản phẩm/công ty cache, không nêu tên pattern (cache-aside, LRU, eviction, TTL) trong phần kể và phần giải thích. Tên tài liệu/nhà xuất bản nguồn chỉ xuất hiện ở dòng "Nguồn".
- **Ảnh bìa / thumbnail:** khung 0.1s là nét đen (theo thiết kế). Chọn bìa thủ công ở khoảng **1.6s**: plaque "MỘT CÂU HỎI / trả lời cả ngày", chú Tào ở cửa kho, hàng người, bốn bong bóng "Giá gạo?". Lưu ý qa.md lỗi #1: bong bóng trên cùng sát biên phải (chữ tới x ≈ 975), xem bìa trong khung UI nền tảng, chọn khung không bị che.

### Nguồn (từ `research/sources.md`, ID đúng như script; truy cập lần cuối 2026-10-26)
| ID | Hạng | Nguồn | Dùng trong |
|----|------|-------|------------|
| S1 | **A** | Microsoft Azure Architecture Center, "Caching guidance" (https://learn.microsoft.com/en-us/azure/architecture/best-practices/caching) | caption (cả 3), pin comment |
| S2 | **A** | Microsoft Azure Architecture Center, "Cache-Aside pattern" (https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside) | caption (cả 3), pin comment |
| S3 | B | AWS Builders' Library, "Caching challenges and strategies" (https://builder.aws.com/content/3K9TeXp6strMiJ4vhakpRD7BQWO/caching-challenges-and-strategies) | chỉ pin comment (YouTube/Facebook) |
| S4 | B | AWS, "Caching Best Practices" (https://aws.amazon.com/caching/best-practices/) | không đưa vào caption; có trong research |

- Caption dẫn S1, S2 (hạng A). S3, S4 (hạng B) chỉ nằm trong pin comment (S3) hoặc không đưa (S4), để caption gọn và ưu tiên hạng A.
- Người đăng mở lại link trước khi dán (S3 từng chuyển hướng từ aws.amazon.com/builders-library; kiểm tra link còn mở được).
- Bám nội dung đã fact-check (passed, re-check v2), không thêm khẳng định mới:
  - cache giữ tạm bản sao dữ liệu hay được hỏi, ở chỗ gần hơn nơi gốc; nhờ vậy trả lời nhanh hơn (latency giảm), nơi gốc đỡ phải gánh (S1, S3);
  - cache hit: thấy ngay trong cache; cache miss: phải vào kho (database), rồi ghi lên cache cho lần sau (S2, S4);
  - hợp với dữ liệu đọc nhiều, ít đổi (read-heavy); nếu hầu như lần nào cũng miss thì cache chỉ thêm việc (S1, S2);
  - bản sao có thể cũ hơn nơi gốc (S2, S3); tập này không giải thích cách làm mới cache (để tập 17);
  - cache có chỗ hạn chế, thường nhỏ hơn nơi gốc; đầy thì xoá bớt, thường là thứ lâu rồi không ai hỏi; một số cache cho cấu hình chính sách khác (S2). Giữ chữ "thường", không viết thành quy tắc tuyệt đối.
- "Năm nghìn người", "trăm lần", chú Tào, bà Hai, hàng người, bảng giá ở cổng chợ, số vạch giá là **minh hoạ/hư cấu** (ASSUMPTION), không phải số liệu thật.
- Câu kết "Câu hỏi giống nhau không cần đi tận kho để trả lời." là `OPINION` (câu kết series, đúng về kỹ thuật).

## TikTok
- **vi** — Caption:
  ```
  Ai mua bán cũng chạy vào kho hỏi cùng một câu: giá gạo hôm nay bao nhiêu? Chú Tào viết giá lên bảng ở cổng chợ; cái giá phải trả là bảng chỉ đúng khi giá chưa đổi. Trong hệ thống, tấm bảng ấy gọi là cache (bộ nhớ đệm): giữ tạm bản sao của dữ liệu hay được hỏi, ở chỗ gần hơn nơi gốc, nên trả lời nhanh hơn (latency giảm) và nơi gốc đỡ phải gánh. Thấy ngay là cache hit; chưa có là cache miss. Cache hợp với dữ liệu đọc nhiều, ít đổi; bản sao có thể cũ hơn nơi gốc. Nguồn: Microsoft Azure Architecture Center, Caching guidance và Cache-Aside pattern.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #cache #caching #systemdesign #kysuphanmem #hocit
  ```
  Hashtag (6): #chuyenlangdinhsinh #cache #caching #systemdesign #kysuphanmem #hocit
- Nhãn AI: **bật** AI-generated.
- **en** — tạm dừng.

## YouTube Shorts
- **vi** — Tiêu đề (≈78 ký tự, dưới 100): `Cache là gì? Chuyện bảng giá ở cổng chợ (Chuyện làng Đình Sinh #16)`
  - Ngắn hơn nếu cần: `Cache: giữ sẵn câu trả lời ở chỗ gần — chuyện bảng giá gạo`.
- Mô tả:
  ```
  Làng Đình Sinh có năm nghìn người, nhưng giá gạo hôm nay thì chỉ kho lương biết. Lúc chợ vắng thì không sao; lúc chợ đông, ai cũng chạy vào kho hỏi cùng một câu, trả lời trăm lần. Bà Hai chạy đi chạy về, khách đứng chờ ở quầy; trong kho, gạo cần xuất thì nằm đó vì chú Tào còn bận trả lời. Chú Tào nghĩ ra một cách: viết giá lên tấm bảng ở cổng chợ. Ai cần thì nhìn bảng; bảng chưa có thứ mình cần thì mới vào kho hỏi, rồi chép lên cho người sau. Cái giá phải trả: bảng chỉ đúng khi giá chưa đổi.

  Video nói về: trong hệ thống, tấm bảng ấy gọi là cache (bộ nhớ đệm): giữ tạm bản sao của dữ liệu hay được hỏi, ở chỗ gần hơn nơi gốc. Nhờ vậy trả lời nhanh hơn (latency giảm) và nơi gốc đỡ phải gánh. Nhìn bảng thấy ngay là cache hit; bảng chưa có là cache miss: phải vào kho, rồi ghi lên bảng cho lần sau. Cache hợp với dữ liệu đọc nhiều, ít đổi (read-heavy), như giá gạo; nếu hầu như lần nào cũng miss, cái bảng chỉ thêm việc. Và vì là bản sao, dữ liệu trong cache có thể cũ hơn nơi gốc. Khác với làng ở chỗ: chỗ trong cache có hạn, thường nhỏ hơn nơi gốc; đầy rồi thì phải xoá bớt, thường là thứ lâu rồi không ai hỏi.

  Câu hỏi giống nhau không cần đi tận kho để trả lời.

  Lưu ý: số dân (năm nghìn người), "trăm lần", bảng giá, số vạch giá và câu chuyện trong phim là minh hoạ, không phải số liệu thật. Video chỉ giới thiệu khái niệm cache, không đưa tỷ lệ hit/miss hay mức giảm latency cụ thể, không phải hướng dẫn chọn sản phẩm. Cách làm mới cache khi dữ liệu đổi sẽ ở tập sau.

  Nguồn tham khảo:
  - S1: Microsoft Azure Architecture Center, Caching guidance: https://learn.microsoft.com/en-us/azure/architecture/best-practices/caching
  - S2: Microsoft Azure Architecture Center, Cache-Aside pattern: https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside

  Chuyện làng Đình Sinh, tập 16/30. Tập sau: Bảng giá nói dối.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #cache #caching #systemdesign #kysuphanmem #Shorts
  ```
  Hashtag (6, gồm #Shorts): #chuyenlangdinhsinh #cache #caching #systemdesign #kysuphanmem #Shorts
- Phụ đề: tải `captions/ds16.vi.srt` (phụ đề cháy đã có). Cue 37 (disclaimer) cùng mốc bắt đầu 76.10s với cue 36 (outro), hai cue chồng thời gian; nếu YouTube Studio báo lỗi hoặc hiển thị chồng thì bỏ cue 37 khỏi file tải lên (disclaimer đã có cháy trên hình và trong mô tả).
- Nhãn AI: không bắt buộc theo tiêu chí hiện tại; trả lời trung thực nếu Studio hỏi.
- **en** — tạm dừng.

## Facebook Reels
- **vi** — Caption:
  ```
  Ai mua bán cũng chạy vào kho hỏi cùng một câu: giá gạo hôm nay bao nhiêu? Chú Tào trả lời trăm lần, bà Hai và khách đứng chờ. Chú nghĩ ra một cách: viết giá lên tấm bảng ở cổng chợ. Ai cần thì nhìn bảng; chưa có thì mới vào kho hỏi, rồi chép lên cho người sau. Cái giá phải trả: bảng chỉ đúng khi giá chưa đổi.

  Trong hệ thống, tấm bảng ấy gọi là cache (bộ nhớ đệm): giữ tạm bản sao của dữ liệu hay được hỏi, ở chỗ gần hơn nơi gốc. Nhờ vậy trả lời nhanh hơn (latency giảm) và nơi gốc đỡ phải gánh. Thấy ngay là cache hit; chưa có là cache miss: phải vào kho, rồi ghi lên bảng cho lần sau. Cache hợp với dữ liệu đọc nhiều, ít đổi (read-heavy); nếu hầu như lần nào cũng miss thì chỉ thêm việc. Bản sao có thể cũ hơn nơi gốc. Khác với làng: chỗ trong cache có hạn, đầy thì phải xoá bớt, thường là thứ lâu rồi không ai hỏi.

  Tập 16/30 "Chuyện làng Đình Sinh". Số dân (năm nghìn người), "trăm lần" và câu chuyện trong làng là minh hoạ, không phải số liệu thật. Tập sau: Bảng giá nói dối.

  Nguồn: Microsoft Azure Architecture Center, Caching guidance https://learn.microsoft.com/en-us/azure/architecture/best-practices/caching · Cache-Aside pattern https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #cache #caching #systemdesign #kysuphanmem
  ```
  Hashtag (5): #chuyenlangdinhsinh #cache #caching #systemdesign #kysuphanmem
- Nhãn AI: **bật** công cụ khai báo AI khi đăng.
- **en** — tạm dừng.

## Câu hỏi gợi thảo luận (pin comment)
> Trong hệ thống bạn đang làm, dữ liệu nào được hỏi đi hỏi lại nhiều lần mà ít khi đổi, và bạn có đang giữ sẵn một bản sao ở gần không? Nếu có, bạn xử lý chuyện bản sao có thể cũ ra sao?

Nội dung ghim kèm (tuỳ nền tảng cho phép):
> Đọc thêm: Microsoft Azure Architecture Center, Caching guidance https://learn.microsoft.com/en-us/azure/architecture/best-practices/caching (S1); Cache-Aside pattern https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside (S2); AWS Builders' Library, Caching challenges and strategies https://builder.aws.com/content/3K9TeXp6strMiJ4vhakpRD7BQWO/caching-challenges-and-strategies (S3, hạng B). Số người, "trăm lần", bảng giá và câu chuyện trong phim chỉ là minh hoạ.

(Lưu ý: nếu ai kể chuyện thực tế ở comment, người quản lý kênh không trích tên công ty/khách hàng; không nêu số liệu hit/miss hay latency của hệ thống cụ thể như một sự thật chung.)

## Gợi ý tập tiếp theo
- **Tập 17 — "Bảng giá nói dối"** (đúng dòng teaser cuối video "Tập sau: Bảng giá nói dối"; khớp `series/dinh-sinh/outline.md`). Chỉ nhắc đúng tên tập, không tiết lộ nội dung vì chưa có kịch bản đã fact-check.

## Việc con người làm trước khi đăng
1. **[ĐIỀU KIỆN QA] Nghe tai** (qa.md: PASSED có điều kiện; QA không nghe được audio, chỉ có Whisper làm proxy, không ổn định). Nếu lỗi nghe thấy rõ thì **không đăng**, báo lại để tạo lại VO:
   - **"latency" nhịp 8 (≈44–45s):** ASR nghe "lệ thân xị". Có đọc ra được "latency" không? Nếu nghe lạc là major: tạo lại nhịp 8 (qa.md).
   - **"cache hit" nhịp 9 (≈47.5s):** ASR nghe "cache it"; `pronunciation.tsv` ghi ear-ok (người dùng đã nghe 2026-10-26). Xác nhận "hit" nghe rõ; nghe luôn "cache", "cache miss" cùng nhịp và "thấy ngay" (ASR "kính ngay").
   - **"bản sao" nhịp 11 (≈60s):** ASR nghe "bảng sao". Nghe nhầm "bảng" sẽ sai nghĩa; nếu nghe là "bảng" thì tạo lại nhịp 11 (major).
   - **"Follow" (≈76.1–77s):** đọc rõ, đúng câu outro.
   - Nghe thêm: tên "Làng Đình Sinh" nhịp 2; hai chỗ em dash ("nằm đó —", "latency giảm —") ngắt nhịp tự nhiên; nhịp 12 (ba dấu "—"/":" liền nhau); nhạc không lấn lời; đúng một tiếng mõ ≈35.70s; các mốc con hình/phụ đề đã căn bằng silencedetect nhưng chưa kiểm bằng tai: B6 (năm đoạn), B8 ("latency giảm"), B9 (hit/miss), B12 (ba chip + xoá dòng).
2. **Bật nhãn AI** theo mục "Thông tin chung": Facebook Reels bật; TikTok bật; YouTube Shorts không bắt buộc, khai báo trung thực nếu Studio hỏi. Kiểm lại giao diện từng nền tảng vì chính sách thay đổi (docs/04 chưa xác minh điều kiện TikTok).
3. **Xem chạy liền trên điện thoại thật, trong khung UI TikTok/Reels/Shorts:** hook 3s đầu hiểu được khi tắt tiếng; bong bóng "Giá gạo?" trên cùng và đầu người thứ 4 sát biên phải (qa.md lỗi #1, x tới ≈975, nút like/share có thể che: nếu che thì yêu cầu dịch hàng người + bong bóng sang trái ≈100px, hoặc chấp nhận); lật mặt sau ≈35.7s và lật về ≈69.4–69.9s; teaser 72.8–75.5s còn nhận ra bảng con 7 vạch và bảng giá 4 vạch trên khung nhỏ; safe zone phụ đề/cartouche.
4. **Minor còn mở trong qa.md** (không chặn theo kết quả QA `passed`; người quyết định chấp nhận hay yêu cầu sửa):
   - #1 (1.0–2.8s): bong bóng hook sát biên phải (xem mục 3).
   - #2 (52.7–54.3s, B10): ~1.6s đầu gần như giấy trống, plaque `read-heavy` chỉ rơi ≈54.95; người xem tắt tiếng mất ngữ cảnh một lúc.
   - #3 (57.0–59.2s, B10): hàng vòng miss đếm được khoảng 6 miss + 1 hit trước "…" nên có thể bị đọc thành tỷ lệ (video không có ý nói tỷ lệ); bảng giá mini cạnh cân không nhãn.
   - #4 (60.5–62.6s, B11): biểu tượng "bao gạo" vẽ giống hình tròn có gạch ngang (mặt người / số 0); giá 4 → 7 vạch vẫn rõ nhờ dấu ≠ đỏ.
   - #5 (SRT cue 36–37): chồng thời gian; vài cue đọc nhanh (~22 ký tự/giây) tại ≈29.46, 66.72, 67.98 (khớp nhịp VO, chấp nhận).
5. **Kiểm caption sau khi dán** còn đủ **chân mô tả bắt buộc** (hai dòng "làng hư cấu" và TTS) trên cả ba nền tảng. qa.md (mục "Mô tả (publish)") yêu cầu QA kiểm lại mô tả khi `publish.md` có; việc này chưa được QA thực hiện, chuyển cho QA/người kiểm.
6. **24 fps chưa xác nhận trên nền tảng thật** (docs/04). Đăng **nháp/riêng tư** trước (TikTok draft, YouTube Shorts Private/Unlisted, Facebook Reels bản nháp), kiểm tra độ mượt sau khi nền tảng re-encode, rồi mới công khai. Loudness -14.0 LUFS, true peak -1.7 dBFS (đạt).
7. **Safe zone** chưa xác minh với từng app: xem preview trên TikTok/Reels/Shorts.
8. **Phụ đề SRT:** 37 cue. Cue 36 (outro) và cue 37 (disclaimer) cùng bắt đầu 76.10s nên chồng thời gian. Sau khi upload xem nền tảng hiển thị đúng chưa; nếu lỗi, bỏ cue 37.
9. **Ảnh bìa:** chọn thủ công khoảng 1.6s (xem "Thông tin chung").
10. Mở lại các link nguồn (S1, S2, S3) trước khi dán. Nếu muốn caption gọn, bỏ dòng "Nguồn" khỏi TikTok/Facebook và chỉ giữ ở pin comment.
11. Chọn lịch đăng; sau khi đăng, người điền URL vào `status.yaml > published`.
