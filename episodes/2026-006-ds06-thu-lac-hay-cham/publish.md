# Publish — 2026-006-ds06-thu-lac-hay-cham

> Agent chỉ chuẩn bị. Con người kiểm tra lại và tự đăng. Chưa đăng; `status.yaml > published` để trống.
> Chỉ bản **vi**. Bản **en**: tạm dừng (xem docs/03), không soạn.

## Thông tin chung
- File đăng: `exports/2026-006-ds06-thu-lac-hay-cham.vi.all.mp4` (79.500s, 1908 frame, 1080x1920, **24 fps**) · phụ đề: `captions/ds06.vi.srt` (32 cue)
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
- Câu chốt kênh "Follow kênh và ấn thích để không bỏ lỡ video mới!" đã có trong lời đọc, phụ đề cháy và SRT (cue 30). Không lặp lại trong caption.
- Giới hạn ký tự caption TikTok/Facebook chưa xác minh (docs/04). Các bản dưới giữ ngắn (tiêu đề YouTube < 100 ký tự; TikTok ngắn nhất). Nếu bị cắt: bỏ phần nguồn trước, **không bao giờ bỏ chân mô tả bắt buộc**.
- Lịch đăng dự kiến: _do người quyết định_ (YYYY-MM-DD HH:MM giờ VN).
- Hashtag viết không dấu, theo quy ước ds05.

### Nguồn (từ `research/sources.md`)
| ID | Hạng | Nguồn | Dùng trong |
|---|---|---|---|
| S1 | **A** | Microsoft Azure Architecture Center — Retry pattern | caption (cả 3), pin comment |
| S2 | B | AWS Builders' Library — Timeouts, retries, and backoff with jitter | pin comment |
| S3 | **A** | Microsoft Azure Architecture Center — Asynchronous messaging options | pin comment |
| S4 | **A** | Microsoft Azure Architecture Center — Idempotent Consumer pattern | YouTube, Facebook, pin comment |
| S5 | B | Stripe Engineering Blog — Designing robust and predictable APIs with idempotency | pin comment |
| S6 | **A** | Amazon SQS Developer Guide — at-least-once delivery | YouTube, pin comment |

- Caption chỉ dẫn 1–3 nguồn hạng A (S1, S4, S6); S2/S5 (hạng B, trích qua WebFetch) chỉ để pin comment. Không nâng hạng nguồn.
- Link S2 trong `sources.md` là builder.aws.com (URL ds05 dùng aws.amazon.com chuyển hướng sang đó). Người đăng mở lại mọi link trước khi dán.
- "1.000 người", bà Hai, bác Thiết, Na, giờ Ngọ, lò rèn, hai lá thư đều là **minh hoạ/hư cấu** (ASSUMPTION), không trình bày như số liệu thật. Tập này không có số liệu kỹ thuật nào khác; "ba chấm" ở bộ đếm retry chỉ là hình, không phải số lần chuẩn.
- Bám nội dung đã fact-check: retry "thường được" (không "luôn"); "phải có giới hạn số lần" (không nêu con số, không nói về backoff/jitter); hết giờ không có nghĩa là thất bại, request **có thể** đã xử lý xong; at-least-once = ít nhất một lần, **có thể** tới hai lần; máy không tự nhận ra bản trùng nếu **không được thiết kế** để làm vậy. Không nhắc cách chữa (idempotency để tập 7), không thêm khẳng định ngoài script.
- Không nhắc địa danh thật nào (không "Hải Dương", không "Gia Lộc").

## TikTok
- **vi** — Caption:
  ```
  Quá giờ Ngọ mà chưa có tin, bà Hai không biết thư đã tới lò rèn hay đã lạc. Trong hệ thống, biên nhận là ack. Gửi lại khi chưa thấy ack là retry, nhưng phải có giới hạn số lần. Hết giờ không có nghĩa là thất bại: request có thể đã xử lý xong, chỉ là câu trả lời bị mất. Gửi lại tới khi có ack thì message tới ít nhất một lần, đổi lại có thể tới hai lần. Nguồn: Azure Architecture Center, Retry pattern.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #retry #systemdesign #laptrinh #kysuphanmem #hocit
  ```
  Hashtag (6): #chuyenlangdinhsinh #retry #systemdesign #laptrinh #kysuphanmem #hocit
- Nhãn AI: **bật** AI-generated.
- **en** — tạm dừng.

## YouTube Shorts
- **vi** — Tiêu đề (≈75 ký tự, dưới 100): `Thư lạc hay chỉ đến chậm? ack và retry | Chuyện làng Đình Sinh #6`
  - Ngắn hơn nếu cần: `Thư lạc hay chỉ đến chậm? ack và retry`.
- Mô tả:
  ```
  Quá giờ Ngọ mà chưa có tin, bà Hai không biết thư đã tới lò rèn hay đã lạc. Nhìn từ chợ, ba chuyện có thể xảy ra trông giống hệt nhau: im lặng.

  Video nói về: trong hệ thống, biên nhận là acknowledgement, gọi tắt là ack (bên nhận báo đã nhận, hoặc đã xử lý xong). Gửi lại khi chưa thấy ack là retry; nhiều lỗi chỉ thoáng qua nên thử lại thường được, nhưng phải có giới hạn số lần. Hết giờ không có nghĩa là thất bại: request có thể đã xử lý xong, chỉ là câu trả lời bị mất. Cứ gửi lại tới khi có ack thì message tới nơi ít nhất một lần (at-least-once delivery), đổi lại nó có thể tới hai lần, và máy không tự nhận ra bản trùng nếu không được thiết kế để làm vậy.

  Lưu ý: số dân (1.000 người) và câu chuyện trong phim là minh hoạ. Ack có thể có nghĩa "đã nhận" hoặc "đã xử lý xong" tuỳ hệ thống.

  Nguồn tham khảo:
  - Azure Architecture Center, Retry pattern: https://learn.microsoft.com/en-us/azure/architecture/patterns/retry
  - Azure Architecture Center, Idempotent Consumer pattern: https://learn.microsoft.com/en-us/azure/architecture/patterns/idempotent-consumer
  - Amazon SQS Developer Guide, at-least-once delivery: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues-at-least-once-delivery.html

  Chuyện làng Đình Sinh, tập 6/30.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #retry #systemdesign #laptrinh #kysuphanmem #Shorts
  ```
  Hashtag (6, gồm #Shorts): #chuyenlangdinhsinh #retry #systemdesign #laptrinh #kysuphanmem #Shorts
- Phụ đề: tải `captions/ds06.vi.srt` (phụ đề cháy đã có). Xem việc còn mở #6 (cue chồng nhau).
- Nhãn AI: không bắt buộc theo tiêu chí hiện tại; trả lời trung thực nếu Studio hỏi.
- **en** — tạm dừng.

## Facebook Reels
- **vi** — Caption:
  ```
  Quá giờ Ngọ mà chưa có tin, bà Hai không biết thư đã tới lò rèn hay đã lạc. Nhìn từ chợ, ba chuyện có thể xảy ra trông giống hệt nhau: im lặng.

  Trong hệ thống, biên nhận là acknowledgement (ack): bên nhận báo đã nhận, hoặc đã xử lý xong. Gửi lại khi chưa thấy ack là retry; thử lại thường được vì nhiều lỗi chỉ thoáng qua, nhưng phải có giới hạn số lần. Hết giờ không có nghĩa là thất bại: request có thể đã xử lý xong, chỉ là câu trả lời bị mất.

  Cứ gửi lại tới khi có ack thì message tới nơi ít nhất một lần (at-least-once delivery), đổi lại có thể tới hai lần, và máy không tự nhận ra bản trùng nếu không được thiết kế để làm vậy.

  Tập 6/30 "Chuyện làng Đình Sinh". Số dân (1.000 người) và câu chuyện trong làng là minh hoạ.

  Nguồn: Azure Architecture Center, Retry pattern https://learn.microsoft.com/en-us/azure/architecture/patterns/retry · Idempotent Consumer pattern https://learn.microsoft.com/en-us/azure/architecture/patterns/idempotent-consumer

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #retry #systemdesign #laptrinh #kysuphanmem
  ```
  Hashtag (5): #chuyenlangdinhsinh #retry #systemdesign #laptrinh #kysuphanmem
- Nhãn AI: **bật** công cụ khai báo AI khi đăng.
- **en** — tạm dừng.

## Câu hỏi gợi thảo luận (pin comment)
> Hệ thống bạn từng làm xử lý "hết giờ mà chưa có ack" thế nào: gửi lại ngay, gửi lại có giới hạn, hay báo lỗi luôn? Có lần nào request đã xử lý xong mà bên gọi tưởng thất bại không?

Nội dung ghim kèm (tuỳ nền tảng cho phép):
> Đọc thêm: Azure Retry pattern https://learn.microsoft.com/en-us/azure/architecture/patterns/retry (S1); Asynchronous messaging options https://learn.microsoft.com/en-us/azure/architecture/guide/technology-choices/messaging (S3); Idempotent Consumer https://learn.microsoft.com/en-us/azure/architecture/patterns/idempotent-consumer (S4); Amazon SQS at-least-once delivery https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues-at-least-once-delivery.html (S6); AWS Builders' Library, Timeouts, retries, and backoff with jitter (S2) và Stripe, Designing robust and predictable APIs with idempotency https://stripe.com/blog/idempotency (S5) — hai nguồn hạng B. Số người và câu chuyện trong phim chỉ là minh hoạ.

(Lưu ý: nếu ai kể chuyện thực tế ở comment, người quản lý kênh không trích tên công ty/khách hàng.)

## Gợi ý tập tiếp theo
- **Tập 7 — "Hai con dao cho một đơn hàng"** (idempotency; đúng dòng teaser cuối video). Chỉ nhắc đúng tên tập, không tiết lộ cách chữa vì chưa có nội dung đã fact-check. Có thể thêm cuối pin comment: "Tập sau: Hai con dao cho một đơn hàng". Đối chiếu tên/số tập với `series/dinh-sinh/outline.md` trước khi nhắc.

## Điều kiện còn mở trước khi đăng (việc của con người)
1. **Nghe toàn bộ VO và mix một lượt** (qa.md "Cần người" #1–2). Trọng điểm: **"Ngọ" ở hook ~0.4s (ASR nghe "ngọt"; nếu nghe thật như "ngọt" thì là lỗi major, mở lại QA, không đăng)**; "rèn" (12.9s, 15.5s; ASR "dèn"); "Làng" (3.1s); "Khác với làng" (59.9–61.2s; ASR sai nặng); "ack" (3 lần, ASR "Arc"); "âm thầm"; "Follow" (không có trong `pronunciation.tsv`); nhịp ngắt ở dấu "—" nhịp 5, 6, 7, 9; giọng/tốc độ đều giữa các nhịp; mõ đúng một tiếng ~31.14s; nhạc không lấn lời.
2. **Xem chạy liền trên điện thoại thật** (qa.md #3): lật 31–31.6s và 67.2–67.8s, nhịp chuyển động 8/24 fps, reveal plaque outro, UI app che safe zone.
3. **Năm lỗi minor trong qa.md** (người quyết định chấp nhận hay yêu cầu sửa):
   - #1 plaque disclaimer hiện trễ ~0.14–0.23s so với lúc outro bắt đầu đọc (74.94s); đủ ~4.3s để đọc.
   - #2 SRT cue 30–32 cùng bắt đầu 74.94 và chồng nhau: khi upload SRT, kiểm tra nền tảng có báo lỗi/ghi đè cue không. Nếu lỗi, có thể bỏ cue 31–32 (disclaimer vẫn có trên hình và trong chân mô tả) nhưng phải báo QA xác nhận lại.
   - #3 phụ đề nhịp 9 (52.0–56.0s) 3 dòng, vượt quy ước 2 dòng nhưng nằm trong safe zone.
   - #4 plaque hook tách "THƯ TỚI / hay thư lạc?" thay cho dấu "—", không đổi nghĩa.
   - #5 hai nét đỏ ở chỗ câu trả lời đứt (50.2–51.6s) có thể bị đọc như dấu "hỏng"; cân nhắc đổi sang chàm nếu muốn tuyệt đối tránh gợi thất bại.
4. **24 fps chưa xác nhận trên nền tảng thật** (docs/04). Đăng **nháp/riêng tư** trước (TikTok draft, YouTube Shorts Private/Unlisted, Facebook Reels bản nháp), kiểm tra độ mượt sau khi nền tảng re-encode, rồi mới công khai. True peak hiện -1.6 dBTP, dư địa nhỏ cho re-encode.
5. **Safe zone** chưa xác minh với từng app: xem preview trên TikTok/Reels/Shorts.
6. **Ảnh bìa:** khung 0 chỉ có nét đen chưa tô (khối màu vào dần). Chọn bìa thủ công ở khoảng 0:01–0:03 (có plaque "THƯ TỚI / hay thư lạc?", bà Hai và mặt trời).
7. **Khai báo AI:** làm theo mục "Thông tin chung"; kiểm tra lại giao diện từng nền tảng vì chính sách thay đổi (docs/04 chưa xác minh điều kiện TikTok).
8. Mở lại các link nguồn trước khi dán; S2 và S5 được trích qua WebFetch (có bước tóm tắt), fact-checker đã đối chiếu.
9. Kiểm tra caption sau khi dán còn đủ chân mô tả bắt buộc (hai dòng "làng hư cấu" và TTS) trên cả ba nền tảng (qa.md yêu cầu kiểm lại ở publish-ready).
10. Chọn lịch đăng; sau khi đăng, người điền URL vào `status.yaml > published`.
