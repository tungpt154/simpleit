# Publish — 2026-004-ds04-hom-thu-tran

> Agent chỉ chuẩn bị. Con người kiểm tra lại và tự đăng. Chưa đăng; `status.yaml > published` để trống.
> Chỉ bản **vi**. Bản **en**: tạm dừng (xem docs/03), không soạn.

## Thông tin chung
- File đăng: `exports/2026-004-ds04-hom-thu-tran.vi.all.mp4` (82.7s, 1080x1920, **24 fps**) · phụ đề: `captions/ds04.vi.srt`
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
- Giới hạn ký tự: docs/04 chưa xác minh giới hạn caption TikTok/Facebook. Mọi bản dưới đây giữ ngắn (YouTube tiêu đề < 100 ký tự; caption TikTok ngắn hơn bản YouTube). Người đăng kiểm tra lại khi dán; nếu bị cắt, bỏ phần nguồn trước, **không bao giờ bỏ chân mô tả bắt buộc**.
- Lịch đăng dự kiến: _do người quyết định_ (YYYY-MM-DD HH:MM giờ VN).

### Nguồn (từ `research/sources.md`)
| ID | Hạng | Nguồn | Dùng trong |
|---|---|---|---|
| S1 | A | Azure Architecture Center — Queue-Based Load Leveling pattern | YouTube, Facebook, TikTok (không link), pin comment |
| S4 | A | Azure Architecture Center — Competing Consumers pattern | YouTube, Facebook, pin comment |
| S3 | B | Google SRE Book, ch. 22 Addressing Cascading Failures (hàng đợi đầy thì thường từ chối việc mới) | pin comment |
| S2 | B | AWS Builders' Library — Avoiding insurmountable queue backlogs | pin comment |

- Mô tả/caption chỉ đưa S1 và S4 (hạng A). S2, S3 (hạng B) để ở pin comment cho người muốn đọc thêm.
- Lưu ý từ `sources.md`: S2, S3 được trích qua WebFetch có bước tóm tắt; fact-check đã passed, nhưng người đăng nên mở lại hai link trước khi ghim. S2 **không** khuyến nghị giới hạn độ dài hàng đợi; ý "bounded queue → từ chối việc mới" dựa trên S3, nên không dùng S2 để chống lưng cho ý đó.
- Bám nội dung đã fact-check: "đầy thì **thường** từ chối" (không nói "luôn"); "thêm consumer xử lý nhanh hơn **miễn là** chỗ phía sau chịu nổi"; "không lưu bền thì máy sập **có thể** làm mất message". Số "1.000 người", "ba người đọc" là minh hoạ (ASSUMPTION), không trình bày như số liệu thật.

### Điều kiện còn mở trước khi đăng
1. **Nghe VO và mix một lượt** (qa.md vòng 2: phần người nghe). Đặc biệt B7–B9: giọng đọc "queue backlog", "backlog", "bounded queue" (`tts_text` khác `text`: "kiu bách-lốc", "bách-lốc", "bounded kiu"; Whisper nghe "Cư Bách Lốc", "Bao Địt Kiều") — phải nhận ra được là thuật ngữ và nhất quán. Cũng nghe "message" (B12), "chú Tào", "xóm Bến", "backpressure", "producer", "consumer"; nhạc không lấn lời; mõ chỉ một tiếng ở 36.03s. Nếu nghe thấy lỗi phát âm thì mở lại QA, không đăng.
2. **24 fps chưa thử trên nền tảng thật** (docs/04: "chưa xác nhận với từng nền tảng, thử đăng nháp trước"). Đăng **nháp/riêng tư** lên từng nền tảng trước (TikTok draft, YouTube Shorts "Private/Unlisted", Facebook Reels bản nháp), kiểm tra chuyển động mưa 12 fps, lật 2D, độ mượt sau khi nền tảng re-encode, rồi mới đăng công khai. True peak hiện -1.6 dBTP (vòng 2), còn dư địa nhỏ cho re-encode.
3. Xem chuyển động trên điện thoại thật: mưa B1/B5, vòng chấm đỏ B6, đồng hồ B8, rửa mực B14 sang đuôi.
4. Xem preview safe zone trên từng app (docs/04: số liệu safe zone là biên nội bộ, chưa xác minh).
5. **Ảnh bìa:** khung 0 là bản nét đen chưa tô, chưa có chữ (qa.md) — chọn bìa thủ công ở khoảng 0:01–0:03 (có plaque "HÒM THƯ TRÀN", hòm đầy ứ, mưa).
6. Khai báo AI: làm theo mục "Thông tin chung" ở trên; kiểm tra lại giao diện từng nền tảng vì chính sách thay đổi.

## TikTok
- **vi** — Caption:
  ```
  Thư dồn trong hòm, việc đến nhanh hơn việc được xử lý thì hàng cứ dài ra. Chuyện làng Đình Sinh kể về hàng đợi: backlog, bounded queue, backpressure, producer và consumer. Nguồn: Microsoft Azure Architecture Center (Queue-Based Load Leveling, Competing Consumers).

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #messagequeue #backpressure #chuyenlangdinhsinh #hethongphanmem #laptrinh #hoccongnghe #systemdesign
  ```
  Hashtag (7): #messagequeue #backpressure #chuyenlangdinhsinh #hethongphanmem #laptrinh #hoccongnghe #systemdesign
- Nhãn AI: bật AI-generated.
- **en** — tạm dừng.

## YouTube Shorts
- **vi** — Tiêu đề (≈66 ký tự): `Hòm thư tràn | Hàng đợi chỉ là chỗ chờ, backlog và backpressure`
- Mô tả:
  ```
  Hòm thư kho lương đầy ứ, thư rơi xuống đất ướt mưa. Trong hệ thống, hòm thư là hàng đợi (queue). Tập 4/30 "Chuyện làng Đình Sinh" kể bằng hình ảnh về: queue backlog (phần việc tồn đọng), bounded queue (hàng đợi có giới hạn), backpressure (đẩy ngược để bên gửi chậm lại), producer và consumer. Hàng đợi chỉ là chỗ chờ: nếu việc đến nhanh hơn việc được xử lý mãi thì backlog cứ dài ra. Video cũng nói rõ cái giá của mỗi cách xử lý.

  Nguồn tham khảo:
  - Microsoft Azure Architecture Center, Queue-Based Load Leveling pattern: https://learn.microsoft.com/en-us/azure/architecture/patterns/queue-based-load-leveling
  - Microsoft Azure Architecture Center, Competing Consumers pattern: https://learn.microsoft.com/en-us/azure/architecture/patterns/competing-consumers

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #messagequeue #backpressure #chuyenlangdinhsinh #hethongphanmem #systemdesign #Shorts
  ```
  Hashtag (6, gồm #Shorts): #messagequeue #backpressure #chuyenlangdinhsinh #hethongphanmem #systemdesign #Shorts
- Phụ đề: tải `captions/ds04.vi.srt` (phụ đề cháy đã có trong video).
- Nhãn AI: không bắt buộc theo tiêu chí hiện tại; trả lời trung thực nếu Studio hỏi.
- **en** — tạm dừng.

## Facebook Reels
- **vi** — Caption:
  ```
  Thư dồn trong hòm kho lương, thư rơi xuống đất ướt mưa. Trong hệ thống, hòm thư là hàng đợi. Hàng đợi chỉ là chỗ chờ: việc đến nhanh hơn việc được xử lý thì backlog cứ dài ra.

  Tập 4/30 "Chuyện làng Đình Sinh": queue backlog, bounded queue, backpressure, producer và consumer, cùng cái giá của từng cách.

  Nguồn: Azure Architecture Center, Queue-Based Load Leveling https://learn.microsoft.com/en-us/azure/architecture/patterns/queue-based-load-leveling · Competing Consumers https://learn.microsoft.com/en-us/azure/architecture/patterns/competing-consumers

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #messagequeue #backpressure #chuyenlangdinhsinh #hethongphanmem #systemdesign
  ```
  Hashtag (5): #messagequeue #backpressure #chuyenlangdinhsinh #hethongphanmem #systemdesign
- Nhãn AI: **bật** công cụ khai báo AI khi đăng.
- **en** — tạm dừng.

## Câu hỏi gợi thảo luận (pin comment)
> Hàng đợi trong hệ thống bạn từng làm có giới hạn độ dài không? Khi đầy, nó từ chối việc mới, đẩy ngược về bên gửi, hay cứ để backlog dài ra? Bạn theo dõi độ sâu hàng đợi bằng cách nào?

Gợi ý nội dung ghim kèm (sau câu hỏi, tuỳ nền tảng cho phép):
> Đọc thêm: Azure Queue-Based Load Leveling (S1), Azure Competing Consumers (S4), Google SRE Book ch. 22 "Addressing Cascading Failures" https://sre.google/sre-book/addressing-cascading-failures/ (S3), AWS Builders' Library "Avoiding insurmountable queue backlogs" https://aws.amazon.com/builders-library/avoiding-insurmountable-queue-backlogs/ (S2). Số người và số người đọc trong phim chỉ là minh hoạ.

(Lưu ý: nếu ai kể chuyện thực tế ở comment, người quản lý kênh không trích tên công ty/khách hàng.)

## Gợi ý tập tiếp theo
- **Tập 5 — "Chờ đến bao giờ?"** (đúng dòng teaser `next_ep` cuối video: Cam đi xóm Bến, trời tối mà chưa về; không tiết lộ thêm vì chưa có nội dung đã fact-check). Có thể nhắc cuối pin comment sau khi tập 5 lên: "Tập sau: Chờ đến bao giờ?"
- Người làm đối chiếu lại tên/số tập với `series/dinh-sinh/outline.md` trước khi nhắc.
