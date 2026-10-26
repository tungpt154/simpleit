# Publish — 2026-005-ds05-cho-den-bao-gio

> Agent chỉ chuẩn bị. Con người kiểm tra lại và tự đăng. Chưa đăng; `status.yaml > published` để trống.
> Chỉ bản **vi**. Bản **en**: tạm dừng (xem docs/03), không soạn.

## Thông tin chung
- File đăng: `exports/2026-005-ds05-cho-den-bao-gio.vi.all.mp4` (80.667s, 1936 frame, 1080x1920, **24 fps**) · phụ đề: `captions/ds05.vi.srt` (33 cue)
- Nhãn nội dung AI cần bật: **có** (giọng đọc TTS) — chi tiết từng nền tảng:
  - Facebook Reels: **BẬT** công cụ khai báo AI ("realistic-sounding audio digitally created") — docs/04.
  - TikTok: **BẬT** nhãn AI-generated (điều kiện bắt buộc chưa xác minh; chọn phương án an toàn) — publish-notes.
  - YouTube Shorts: theo tiêu chí hiện tại **không bắt buộc** (phim hoạt hình, không người/cảnh thật bị làm giả); vẫn giữ dòng TTS trong mô tả; nếu Studio hỏi về giọng tổng hợp thì khai báo trung thực. (Bật thêm cũng không sai.)
- Cả ba nền tảng cho phép nội dung AI; licence TTS VieNeu v3 Turbo được phép (người làm xác nhận 2026-10-26, `series/dinh-sinh/publish-notes.md`).
- Chân mô tả bắt buộc (chèn nguyên văn, cả 3 nền tảng):
  ```
  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
  ```
- Câu chốt kênh trong video (từ ds05): "Follow kênh và ấn thích để không bỏ lỡ video mới!" — đã có trong lời đọc, phụ đề cháy và SRT (cue 31). Không cần lặp lại trong caption.
- Giới hạn ký tự: docs/04 chưa xác minh giới hạn caption TikTok/Facebook. Mọi bản dưới đây giữ ngắn (YouTube tiêu đề < 100 ký tự; caption TikTok ngắn hơn bản YouTube). Người đăng kiểm tra lại khi dán; nếu bị cắt, bỏ phần nguồn trước, **không bao giờ bỏ chân mô tả bắt buộc**.
- Lịch đăng dự kiến: _do người quyết định_ (YYYY-MM-DD HH:MM giờ VN).

### Nguồn (từ `research/sources.md`)
| ID | Hạng | Nguồn | Dùng trong |
|---|---|---|---|
| S1 | **B** | AWS Builders' Library — Timeouts, retries, and backoff with jitter (Marc Brooker) | YouTube, Facebook, TikTok (không link), pin comment |
| S2 | **B** | Google SRE Book, ch. 22 Addressing Cascading Failures | pin comment |

- **Lưu ý hạng nguồn:** CLAUDE.md/yêu cầu ưu tiên nguồn hạng A, nhưng cả S1 và S2 của tập này đều ghi **hạng B** trong `sources.md` (không có nguồn A). Đã dùng S1 làm nguồn chính trong caption vì đúng với ví dụ 0,1% / p99.9; S2 chỉ để ở pin comment. Không nâng hạng nguồn trong publish.
- **0,1% và p99.9 là ví dụ trong S1** ("such as 0.1%", "p99.9 in this example"), không phải chuẩn chung. Mọi bản đều ghi "ví dụ" và nói rõ đây là ví dụ minh hoạ trong bài của AWS.
- "1.000 người", "một khắc", "nửa buổi", Cam, bà Hai, bến đò hỏng đều là **minh hoạ/hư cấu** (ASSUMPTION), không trình bày như số liệu thật.
- Bám nội dung đã fact-check: "request **có thể** treo mãi" (không nói "luôn"); "dài quá thì timeout **mất tác dụng**"; "chờ đợi **có thể** không có hồi kết" (câu kết OPINION); hết giờ = thôi chờ, request không tự bị huỷ, bên kia có thể vẫn đang làm hoặc đã làm xong. Không thêm khẳng định ngoài script (không nói về retry/backoff/jitter, thư viện mặc định, hay bất kỳ số nào khác).
- Link S1: URL gốc `https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/` (chuyển hướng sang builder.aws.com khi truy cập 2026-10-26). Người đăng mở lại link trước khi dán.
- Không nhắc địa danh thật nào (không "Hải Dương", không "Gia Lộc") trong mọi văn bản bên dưới.

## TikTok
- **vi** — Caption:
  ```
  Bà Hai chờ một lá thư, khách chờ bà. Trong hệ thống, giờ hẹn ấy là timeout: thời gian tối đa bên gọi chịu chờ một request. Không có timeout, request có thể treo mãi; chọn giá trị là chuyện khó. Hết giờ chỉ là thôi chờ, request không tự bị huỷ. Ví dụ 0,1% và p99.9 là ví dụ trong AWS Builders' Library (Timeouts, retries, and backoff with jitter).

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #timeout #systemdesign #hethongphanmem #laptrinh #hoccongnghe
  ```
  Hashtag (6): #chuyenlangdinhsinh #timeout #systemdesign #hethongphanmem #laptrinh #hoccongnghe
- Nhãn AI: **bật** AI-generated.
- **en** — tạm dừng.

## YouTube Shorts
- **vi** — Tiêu đề (≈76 ký tự, dưới 100): `Chờ đến bao giờ? Timeout là giờ hẹn cho việc chờ | Chuyện làng Đình Sinh #5`
  - Ghi chú: nếu muốn ngắn hơn: `Chờ đến bao giờ? Timeout là giờ hẹn cho việc chờ`.
- Mô tả:
  ```
  Bà Hai chờ một lá thư, khách của bà chờ bà. Chờ một khắc thì bình thường, chờ nửa buổi thì khách bỏ đi, còn đặt giờ hẹn sớm quá thì bỏ cuộc oan. Trong hệ thống, giờ hẹn ấy là timeout: thời gian tối đa bên gọi chịu chờ một request.

  Video nói về: không có timeout thì request có thể treo mãi, giữ chặt tài nguyên; chọn giá trị timeout là chuyện khó (dài quá thì mất tác dụng, ngắn quá thì báo lỗi oan rồi bị gửi lại, càng thêm tải); một cách hay dùng là đo thời gian phản hồi thường ngày rồi chọn mức chỉ rất ít request bị cắt oan. Hết giờ chỉ là thôi chờ: request không tự bị huỷ, bên kia có thể vẫn đang làm hoặc đã làm xong.

  Lưu ý: 0,1% và p99.9 (mốc mà 99,9% request xong trước đó) chỉ là ví dụ minh hoạ lấy từ bài của AWS, không phải con số chuẩn chung. Số dân, "một khắc", "nửa buổi" và câu chuyện trong phim là minh hoạ.

  Nguồn tham khảo:
  - AWS Builders' Library, Timeouts, retries, and backoff with jitter: https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/

  Chuyện làng Đình Sinh, tập 5/30.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #timeout #systemdesign #hethongphanmem #Shorts
  ```
  Hashtag (5, gồm #Shorts): #chuyenlangdinhsinh #timeout #systemdesign #hethongphanmem #Shorts
- Phụ đề: tải `captions/ds05.vi.srt` (phụ đề cháy đã có trong video). Xem việc còn mở #6 về cue chồng nhau.
- Nhãn AI: không bắt buộc theo tiêu chí hiện tại; trả lời trung thực nếu Studio hỏi.
- **en** — tạm dừng.

## Facebook Reels
- **vi** — Caption:
  ```
  Bà Hai chờ một lá thư, khách của bà chờ bà. Trong hệ thống, giờ hẹn ấy là timeout: thời gian tối đa bên gọi chịu chờ một request. Không có timeout, request có thể treo mãi và giữ chặt tài nguyên. Chọn giá trị là chuyện khó: dài quá thì mất tác dụng, ngắn quá thì báo lỗi oan rồi bị gửi lại.

  Một cách hay dùng là đo thời gian phản hồi thường ngày rồi chọn mức chỉ rất ít request bị cắt oan. 0,1% và p99.9 trong video chỉ là ví dụ minh hoạ từ bài của AWS. Hết giờ chỉ là thôi chờ: request không tự bị huỷ.

  Tập 5/30 "Chuyện làng Đình Sinh". Câu chuyện và số liệu trong làng (1.000 người, một khắc, nửa buổi) là minh hoạ.

  Nguồn: AWS Builders' Library, Timeouts, retries, and backoff with jitter https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #timeout #systemdesign #hethongphanmem
  ```
  Hashtag (4): #chuyenlangdinhsinh #timeout #systemdesign #hethongphanmem
- Nhãn AI: **bật** công cụ khai báo AI khi đăng.
- **en** — tạm dừng.

## Câu hỏi gợi thảo luận (pin comment)
> Hệ thống bạn từng làm đặt timeout theo cách nào: con số cố định, hay dựa trên thời gian phản hồi đo được? Có lần nào timeout đặt quá ngắn làm báo lỗi oan, hoặc quá dài làm request treo lâu không?

Gợi ý nội dung ghim kèm (sau câu hỏi, tuỳ nền tảng cho phép):
> Đọc thêm: AWS Builders' Library "Timeouts, retries, and backoff with jitter" https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/ (S1); Google SRE Book ch. 22 "Addressing Cascading Failures" https://sre.google/sre-book/addressing-cascading-failures/ (S2). 0,1% và p99.9 chỉ là ví dụ trong bài của AWS. Số người và các mốc thời gian trong phim chỉ là minh hoạ.

(Lưu ý: nếu ai kể chuyện thực tế ở comment, người quản lý kênh không trích tên công ty/khách hàng.)

## Gợi ý tập tiếp theo
- **Tập 6** — teaser cuối video: "Tập sau: Thư lạc hay chỉ đến chậm?" (mầm: hết giờ không có nghĩa việc chưa xảy ra). Chỉ nhắc đúng dòng teaser, không tiết lộ thêm vì chưa có nội dung đã fact-check.
- Có thể thêm cuối pin comment sau khi tập 6 lên: "Tập sau: Thư lạc hay chỉ đến chậm?". Người làm đối chiếu tên/số tập với `series/dinh-sinh/outline.md` trước khi nhắc.

## Điều kiện còn mở trước khi đăng (việc của con người)
1. **Nghe toàn bộ VO và mix một lượt** (qa.md vòng 2). Trọng điểm: "Ngọ" (ASR nghe thành "ngọt" ở nhịp 6–7), "timeout" đọc như "tham ao" (ASR nghe 3 biến thể; `pronunciation.tsv` ghi "chưa ai nghe xác nhận"), "request", "Follow" (không có trong `pronunciation.tsv`), "báo về" (ASR "bảo vệ"), "dao", "bến", "dọn", "mai tính"; nhịp ngắt ở dấu "—" nhịp 6 và 11; giọng/tốc độ giữa các nhịp có đều không; mõ một tiếng ~35.04s; nhạc không lấn lời. Nếu thấy lỗi phát âm thì mở lại QA, không đăng.
2. **Xem chạy liền trên điện thoại thật:** hai lần wash ngày/đêm (~20s, ~25.7s), lật tờ ~34.8–35.3 và ~69.6–70.3, khối chữ B10 hiện tuần tự (nhãn trục, chú thích p99.9, ví dụ, nguồn khá dày, qa minor #2), chữ 0,1%/p99.9 hiện sớm 0.5–1.2s so với lời đọc (qa minor #1), khe giữa hai tờ, UI app che safe zone.
3. **24 fps chưa xác nhận trên nền tảng thật** (docs/04). Đăng **nháp/riêng tư** trước (TikTok draft, YouTube Shorts Private/Unlisted, Facebook Reels bản nháp), kiểm tra độ mượt chuyển động 8/12 fps và lật 2D sau khi nền tảng re-encode, rồi mới công khai. True peak hiện -1.6 dBTP, dư địa nhỏ cho re-encode.
4. **Safe zone** chưa xác minh với từng app (docs/04): xem preview trên TikTok/Reels/Shorts.
5. **Ảnh bìa:** khung 0 chỉ có nét đen chưa tô, chưa có chữ — chọn bìa thủ công ở khoảng 0:01–0:03 (có plaque "BÀ HAI CHỜ THƯ / khách chờ bà", bà Hai che nắng nhìn ngõ).
6. **SRT có cue chồng nhau ở cuối:** cue 31 (outro), 32, 33 (hai dòng disclaimer) cùng bắt đầu 76.12 và chồng nhau (qa minor #4). Khi upload SRT lên từng nền tảng, kiểm tra xem có báo lỗi/ghi đè cue không. Nếu bị lỗi: có thể bỏ cue 32–33 khỏi file tải lên (disclaimer vẫn có plaque cháy trên hình và trong chân mô tả) — nhưng khi sửa SRT thì báo lại để QA xác nhận, vì vòng 1 đã từng yêu cầu disclaimer có mặt trong SRT.
7. **Khai báo AI:** làm theo mục "Thông tin chung"; kiểm tra lại giao diện từng nền tảng vì chính sách thay đổi (docs/04 chưa xác minh điều kiện TikTok).
8. Mở lại link S1/S2 trước khi dán (nguồn trích qua WebFetch có bước tóm tắt; fact-checker đã đối chiếu nguyên văn 2026-10-26, nhưng link có chuyển hướng).
9. Chọn lịch đăng; sau khi đăng, người điền URL vào `status.yaml > published`.
