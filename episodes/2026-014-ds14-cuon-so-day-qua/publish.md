# Publish — 2026-014-ds14-cuon-so-day-qua

> Agent chỉ chuẩn bị. Con người kiểm tra lại và tự đăng. Chưa đăng; `status.yaml > published` để trống.
> Chỉ bản **vi**. Bản **en**: tạm dừng (xem docs/03), không soạn.
> **ĐIỀU KIỆN QA CÒN MỞ:** qa.md PASSED có điều kiện nghe tai. Chưa ai nghe audio thật. Xem mục "Việc con người làm trước khi đăng" #1 trước khi đăng.

## Thông tin chung
- File đăng: `exports/2026-014-ds14-cuon-so-day-qua.vi.all.mp4` (≈83.75s, 1080x1920, **24 fps**) · phụ đề: `captions/ds14.vi.srt` (36 cue: cue 35 outro nguyên văn, cue 36 hai dòng disclaimer).
- Tập 14/30, "Cuốn sổ dày quá" (khái niệm chính: sharding; liên quan: shard, partition key, scale out, cross-shard query, shard không phải bản sao).
- Nhãn nội dung AI cần bật: **có** (giọng đọc TTS VieNeu-TTS v3 Turbo, giọng Thanh Bình). Từng nền tảng:
  - Facebook Reels: **BẬT** công cụ khai báo AI ("realistic-sounding audio digitally created") — docs/04.
  - TikTok: **BẬT** nhãn AI-generated (điều kiện bắt buộc chưa xác minh; chọn phương án an toàn) — publish-notes.
  - YouTube Shorts: theo tiêu chí hiện tại **không bắt buộc** (phim hoạt hình, không người/cảnh thật bị làm giả); vẫn giữ dòng TTS trong mô tả; nếu Studio hỏi về giọng tổng hợp thì khai báo trung thực.
- Cả ba nền tảng cho phép nội dung AI; licence TTS được phép (người làm xác nhận 2026-10-26, `series/dinh-sinh/publish-notes.md`).
- **Chân mô tả bắt buộc** (dòng "làng hư cấu" + ghi chú giọng TTS; chèn nguyên văn, cả 3 nền tảng):
  ```
  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
  ```
- Câu chốt kênh "Follow kênh và ấn thích để không bỏ lỡ video mới!" đã có trong lời đọc, phụ đề cháy và SRT (cue 35). Không lặp lại trong caption.
- Giới hạn ký tự caption TikTok/Facebook chưa xác minh (docs/04). Bản TikTok giữ ngắn nhất; tiêu đề YouTube < 100 ký tự. Nếu bị cắt: bỏ phần nguồn trước, **không bao giờ bỏ chân mô tả bắt buộc**.
- Lịch đăng dự kiến: _do người quyết định_ (YYYY-MM-DD HH:MM giờ VN).
- Hashtag viết không dấu, theo quy ước ds05–ds13.
- Không nêu con số kỹ thuật, không nêu tên công ty/sản phẩm trong phần kể. Tên tài liệu/nhà cung cấp chỉ xuất hiện ở dòng "Nguồn".
- **Ảnh bìa / thumbnail:** khung 0.1s là nét đen (theo thiết kế). Chọn bìa thủ công ở khoảng **1.8s**: plaque "5.000 NGƯỜI", người giữ sổ nhỏ cạnh cuốn sổ dày, ông Lành đứng cạnh, hàng người chờ.

### Nguồn (từ `research/sources.md`, ID đúng như script; truy cập lần cuối 2026-10-26)
| ID | Hạng | Nguồn | Dùng trong |
|----|------|-------|------------|
| S1 | **A** | Microsoft Azure Architecture Center, "Sharding pattern" (https://learn.microsoft.com/en-us/azure/architecture/patterns/sharding) | caption (cả 3), pin comment |
| S2 | **A** | Microsoft Azure Well-Architected Framework, "Data partitioning recommendations for reliability" (https://learn.microsoft.com/en-us/azure/well-architected/design-guides/partition-data) | caption (YouTube, Facebook), pin comment |
| S3 | **A** | MongoDB Manual, "Choose a Shard Key" (https://www.mongodb.com/docs/manual/core/sharding-choose-a-shard-key/) | caption (YouTube, Facebook), pin comment |
| S4 | **A** | Microsoft Azure Well-Architected Framework, "Architecture strategies for designing for redundancy" (https://learn.microsoft.com/en-us/azure/well-architected/reliability/redundancy) | caption (YouTube, Facebook), pin comment |

- Cả S1–S4 hạng A. Caption TikTok dẫn S1 (ngắn nhất); Facebook và YouTube dẫn đủ S1–S4. Người đăng mở lại link trước khi dán.
- Bám nội dung đã fact-check (passed, re-check v2.3), không thêm khẳng định mới:
  - một người giữ sổ (một máy) không gánh xuể việc ghi của cả làng; không phải vì sổ dày (S1);
  - sharding = chia mảnh dữ liệu: khi dữ liệu và việc quá sức một máy, chia ra nhiều phần, mỗi phần một máy giữ (S1, S2);
  - shard: cùng kiểu sổ (cùng cấu trúc), giữ những dòng khác nhau (S1, S2); partition key quyết định dòng nào vào shard nào (S1);
  - thêm shard để có thêm sức, miễn là khoá còn chia nhỏ được (S1, S3);
  - cross-shard query: phải hỏi mọi shard rồi gộp lại, nhanh nhất cũng chỉ bằng shard chậm nhất (S1, S2);
  - shard không phải bản sao, mỗi shard vẫn cần bản sao riêng (S4, S2).
- "Năm nghìn người", mốc 1.000 / 3.000 / 5.000, "dăm chục việc", "nửa buổi", năm xóm, người giữ sổ, ông Lành, Cam là **minh hoạ/hư cấu** (ASSUMPTION), không phải số liệu thật.
- Câu kết "Không ai đọc nhanh được một cuốn sổ quá dày. Nhưng năm người đọc được năm cuốn mỏng." là `OPINION` (câu kết series, đúng về kỹ thuật).

## TikTok
- **vi** — Caption:
  ```
  Một người giữ sổ không gánh xuể việc ghi của cả làng, nên làng tách sổ: mỗi xóm một cuốn, một người giữ. Trong hệ thống, đó là sharding (chia mảnh dữ liệu): khi dữ liệu và việc đã quá sức một máy, chia ra nhiều phần, mỗi phần một máy giữ. Cái giá: câu hỏi cho cả làng phải hỏi mọi shard rồi gộp lại, nhanh nhất cũng chỉ bằng shard chậm nhất. Nguồn: Microsoft Azure Architecture Center, Sharding pattern.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #sharding #systemdesign #database #kysuphanmem #hocit
  ```
  Hashtag (6): #chuyenlangdinhsinh #sharding #systemdesign #database #kysuphanmem #hocit
- Nhãn AI: **bật** AI-generated.
- **en** — tạm dừng.

## YouTube Shorts
- **vi** — Tiêu đề (≈80 ký tự, dưới 100): `Khi một cuốn sổ không gánh nổi cả làng: sharding là gì? (Chuyện làng Đình Sinh #14)`
  - Ngắn hơn nếu cần: `Sharding: chia sổ cho năm người giữ — Chuyện làng Đình Sinh #14`
- Mô tả:
  ```
  Làng Đình Sinh có năm nghìn người. Các bản chép đỡ được việc tra, nhưng mọi việc ghi vẫn dồn về một sổ chính, một người giữ: ghi một dòng phải chờ nửa buổi. Không phải vì sổ dày, mà vì một người phải ghi việc của cả làng. Ông Lành tách sổ: mỗi xóm một cuốn, một người giữ; biết hộ ấy ở xóm nào là biết tìm sổ nào. Cái giá: hỏi cả làng còn nợ bao nhiêu thì phải chạy hỏi đủ năm xóm.

  Video nói về: trong hệ thống, đó là sharding (chia mảnh dữ liệu): khi dữ liệu và việc đã quá sức một máy, chia ra nhiều phần, mỗi phần một máy giữ. Mỗi phần là một shard: cùng kiểu sổ, nhưng giữ những dòng khác nhau. Thứ quyết định dòng nào vào shard nào gọi là partition key. Cần thêm sức thì thêm shard, miễn là khoá còn chia nhỏ được. Cái giá: câu hỏi cho cả làng là cross-shard query, phải hỏi mọi shard rồi gộp lại, và nhanh nhất cũng chỉ bằng shard chậm nhất. Khác với làng ở chỗ: shard không phải bản sao, nên mỗi shard vẫn cần bản sao của chính nó.

  Không ai đọc nhanh được một cuốn sổ quá dày. Nhưng năm người đọc được năm cuốn mỏng.

  Lưu ý: số dân (năm nghìn người), các mốc một nghìn / ba nghìn người, "dăm chục việc", "nửa buổi" và câu chuyện trong phim là minh hoạ, không phải số liệu thật. Video chỉ giới thiệu khái niệm, không phải hướng dẫn thiết kế hay chọn sản phẩm.

  Nguồn tham khảo (đều là nguồn hạng A):
  - S1: Microsoft Azure Architecture Center, Sharding pattern: https://learn.microsoft.com/en-us/azure/architecture/patterns/sharding
  - S2: Microsoft Azure Well-Architected Framework, Data partitioning recommendations for reliability: https://learn.microsoft.com/en-us/azure/well-architected/design-guides/partition-data
  - S3: MongoDB Manual, Choose a Shard Key: https://www.mongodb.com/docs/manual/core/sharding-choose-a-shard-key/
  - S4: Microsoft Azure Well-Architected Framework, Architecture strategies for designing for redundancy: https://learn.microsoft.com/en-us/azure/well-architected/reliability/redundancy

  Chuyện làng Đình Sinh, tập 14/30. Tập sau: Xóm Chợ quá đông.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #sharding #systemdesign #database #kysuphanmem #Shorts
  ```
  Hashtag (6, gồm #Shorts): #chuyenlangdinhsinh #sharding #systemdesign #database #kysuphanmem #Shorts
- Phụ đề: tải `captions/ds14.vi.srt` (phụ đề cháy đã có). Nếu cue 36 (disclaimer) chồng thời gian với cue 35 (outro) và Studio báo lỗi/hiển thị chồng thì bỏ cue 36 (disclaimer đã có cháy trên hình và trong mô tả).
- Nhãn AI: không bắt buộc theo tiêu chí hiện tại; trả lời trung thực nếu Studio hỏi.
- **en** — tạm dừng.

## Facebook Reels
- **vi** — Caption:
  ```
  Làng Đình Sinh có năm nghìn người, nhưng mọi việc ghi vẫn dồn về một sổ chính, một người giữ. Không phải vì sổ dày, mà vì một người phải ghi việc của cả làng. Ông Lành tách sổ: mỗi xóm một cuốn, một người giữ. Biết hộ ấy ở xóm nào là biết tìm sổ nào. Cái giá: hỏi cả làng thì phải chạy hỏi đủ năm xóm.

  Trong hệ thống, đó là sharding (chia mảnh dữ liệu): khi dữ liệu và việc đã quá sức một máy, chia ra nhiều phần, mỗi phần một máy giữ. Mỗi phần là một shard: cùng kiểu sổ, nhưng giữ những dòng khác nhau. Thứ quyết định dòng nào vào shard nào gọi là partition key. Cần thêm sức thì thêm shard, miễn là khoá còn chia nhỏ được. Cái giá: cross-shard query phải hỏi mọi shard rồi gộp lại, nhanh nhất cũng chỉ bằng shard chậm nhất.

  Khác với làng: shard không phải bản sao, nên mỗi shard vẫn cần bản sao của chính nó.

  Tập 14/30 "Chuyện làng Đình Sinh". Số dân (năm nghìn người), các mốc dân số, "nửa buổi" và câu chuyện trong làng là minh hoạ, không phải số liệu thật. Tập sau: Xóm Chợ quá đông.

  Nguồn: Microsoft Azure, Sharding pattern https://learn.microsoft.com/en-us/azure/architecture/patterns/sharding · Microsoft Azure, Data partitioning recommendations for reliability https://learn.microsoft.com/en-us/azure/well-architected/design-guides/partition-data · MongoDB Manual, Choose a Shard Key https://www.mongodb.com/docs/manual/core/sharding-choose-a-shard-key/ · Microsoft Azure, Designing for redundancy https://learn.microsoft.com/en-us/azure/well-architected/reliability/redundancy

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #sharding #systemdesign #database #kysuphanmem
  ```
  Hashtag (5): #chuyenlangdinhsinh #sharding #systemdesign #database #kysuphanmem
- Nhãn AI: **bật** công cụ khai báo AI khi đăng.
- **en** — tạm dừng.

## Câu hỏi gợi thảo luận (pin comment)
> Trong hệ thống bạn đang làm, nếu phải chia dữ liệu thành nhiều phần, bạn sẽ chọn khoá nào để chia, và những câu hỏi nào sẽ phải hỏi nhiều phần cùng lúc? Bạn đã gặp cái giá của việc đó chưa?

Nội dung ghim kèm (tuỳ nền tảng cho phép):
> Đọc thêm: Microsoft Azure, Sharding pattern https://learn.microsoft.com/en-us/azure/architecture/patterns/sharding (S1); Data partitioning recommendations for reliability https://learn.microsoft.com/en-us/azure/well-architected/design-guides/partition-data (S2); MongoDB, Choose a Shard Key https://www.mongodb.com/docs/manual/core/sharding-choose-a-shard-key/ (S3); Designing for redundancy https://learn.microsoft.com/en-us/azure/well-architected/reliability/redundancy (S4). Số người, các mốc dân số và câu chuyện trong phim chỉ là minh hoạ.

(Lưu ý: nếu ai kể chuyện thực tế ở comment, người quản lý kênh không trích tên công ty/khách hàng.)

## Gợi ý tập tiếp theo
- **Tập 15 — "Xóm Chợ quá đông"** (đúng dòng teaser cuối video "Tập sau: Xóm Chợ quá đông"). Chỉ nhắc đúng tên tập, không tiết lộ nội dung vì chưa có kịch bản đã fact-check. Đối chiếu tên/số tập với `series/dinh-sinh/outline.md` trước khi nhắc.

## Việc con người làm trước khi đăng
1. **[ĐIỀU KIỆN QA] Nghe tai** (qa.md vòng 1: PASSED có điều kiện; QA không nghe được audio, chỉ có ASR Whisper không ổn định). Nếu nghe sai bất kỳ thuật ngữ nào thì **không đăng**, báo lại để sửa pronunciation/`tts_text` và tạo lại nhịp (major). Cần nghe:
   - **"Trong hệ thống"** (nhịp 7, ≈34.9s): có đúng "Trong", không bị nuốt thành "Đông" (ASR nghe "Đông hệ thống"). Đây là điểm sửa v2.3.
   - **"cross-shard query"** (nhịp 11, ≈58s): có đủ âm "sh" không (ASR nghe "cross-hard").
   - **"Mỗi shard"** (nhịp 10 và 12): không thành "Mối shard". Nghe kèm sharding, shard, partition key, "Follow".
   - **"xóm Chợ"** (nhịp 6 và nhịp 14; ASR nghe "xóm chịu"), "Khác với làng" (nhịp 12; ASR "Tắc với làng").
   - **"Làng Đình Sinh"** (nhịp 2; ASR "Lành đỉnh sinh", nhiễu đã gặp ở ds13).
   - Nghe thêm: nhịp ngắt câu, nhạc có lấn lời không, đúng một tiếng mõ ≈34.74s, phụ đề khớp tiếng ở B3, B8, B12.
2. **Đuôi im ≈2.46s** (qa.md lỗi #1, minor; 81.28–83.74s): âm thanh im cuối video, hình giữ disclaimer tới ≈83.69s. Người xem có thể tưởng video lỗi/bị cắt. Người quyết định chấp nhận hay yêu cầu motion-producer cắt còn ≈1s hoặc để nhạc nhỏ dần.
3. **Bật nhãn AI** theo mục "Thông tin chung": Facebook Reels bật; TikTok bật; YouTube Shorts không bắt buộc, khai báo trung thực nếu Studio hỏi. Kiểm lại giao diện từng nền tảng vì chính sách thay đổi.
4. **Xem chạy liền trên điện thoại thật** (khung UI TikTok/Reels/Shorts): hook 3s đầu hiểu được khi tắt tiếng; teaser và sổ ở khung nhỏ; safe zone.
5. **Minor còn mở trong qa.md** (không chặn theo kết quả QA `passed`; người quyết định chấp nhận hay yêu cầu sửa):
   - #2 (0–10s): "cuốn sổ dày" vẽ giống bảng xanh/màn hình hơn là sổ (plaque và phụ đề bù lại).
   - #3 (73.5–75.5s): cartouche đỏ câu kết hiện gõ chữ từng phần, hơi gấp với người tắt tiếng.
   - #4 (≈63s): mặt sau B11 mũi tên hơi rối.
   - #5 (75.8–78.5s): plaque "TẬP SAU" sát mái bốn quầy.
6. **Kiểm caption sau khi dán** còn đủ **chân mô tả bắt buộc** (hai dòng "làng hư cấu" và TTS) trên cả ba nền tảng. qa.md mục A yêu cầu QA kiểm lại mô tả khi publish.md có; QA chưa kiểm publish.md này.
7. **24 fps chưa xác nhận trên nền tảng thật** (docs/04). Đăng **nháp/riêng tư** trước (TikTok draft, YouTube Shorts Private/Unlisted, Facebook Reels bản nháp), kiểm tra độ mượt sau khi nền tảng re-encode, rồi mới công khai. Loudness -14.0 LUFS, true peak -1.6 dBFS (đạt).
8. **Phụ đề SRT:** 36 cue. Sau khi upload xem nền tảng hiển thị đúng chưa; nếu lỗi do cue 36 chồng cue 35, bỏ cue 36.
9. **Ảnh bìa:** chọn thủ công khoảng 1.8s (xem "Thông tin chung").
10. Mở lại các link nguồn trước khi dán. Nếu muốn caption gọn, bỏ dòng "Nguồn" khỏi TikTok/Facebook và chỉ giữ ở pin comment.
11. Chọn lịch đăng; sau khi đăng, người điền URL vào `status.yaml > published`.
