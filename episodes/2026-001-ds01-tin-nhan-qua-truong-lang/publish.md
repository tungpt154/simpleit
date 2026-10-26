# Publish — 2026-001-ds01-tin-nhan-qua-truong-lang

> Agent chỉ chuẩn bị. Con người kiểm tra lại và tự đăng. Chưa đăng; `status.yaml > published` để trống.
> Chỉ bản **vi**. Bản **en**: tạm dừng (xem docs/03 và `series/dinh-sinh/publish-notes.md`, cập nhật 2026-10-26), không soạn. (Dù đã có `script.en.md` và `captions/ds01.en.srt`, bản EN còn `fact_check` chờ gate riêng và chưa chọn giọng EN.)

## ĐIỀU KIỆN CHẶN TRƯỚC KHI ĐĂNG
`gates.qa` hiện là **pending** (xem `qa.md`). KHÔNG đăng cho tới khi:
1. Người **nghe thử toàn bộ giọng TTS** và xác nhận không phát âm sai (QA ghi major: nhiều chỗ ASR nghe lệch, vd. "làng Đình Sinh", "Cụ Bá vuốt râu", "bottleneck", "throughput", "latency", "scale out"; đối chiếu `series/dinh-sinh/pronunciation.tsv`). Nên xem nhanh cả chuyển động và nhạc không lấn lời.
2. `gates.qa` được chuyển sang `passed` (do người/qa-reviewer, không phải publisher-prep).
3. Licence TTS: `qa.md` và `assets/LICENSES.md` còn ghi "còn mở", nhưng `publish-notes.md` (cập nhật 2026-10-26) ghi người làm đã xác nhận VieNeu v3 Turbo **được phép**. Người đăng cần xác nhận `assets/LICENSES.md` đã được cập nhật cho khớp.

Nếu nghe thấy phát âm sai và render lại, kiểm tra lại độ dài và tên file bên dưới.

## Thông tin chung
- File đăng: `exports/2026-001-ds01-tin-nhan-qua-truong-lang.vi.all.mp4` (79.00s theo qa.md, 1080x1920, 24 fps) · phụ đề: `captions/ds01.vi.srt`
- Nhãn nội dung AI cần bật: **có** (giọng đọc TTS) — chi tiết từng nền tảng:
  - Facebook Reels: **BẬT** công cụ khai báo AI ("realistic-sounding audio digitally created") — docs/04.
  - TikTok: **BẬT** nhãn AI-generated (điều kiện bắt buộc chưa xác minh; chọn phương án an toàn) — publish-notes.
  - YouTube Shorts: theo tiêu chí hiện tại **không bắt buộc** (phim hoạt hình, không người/cảnh thật bị làm giả); vẫn giữ dòng TTS trong mô tả; nếu Studio hỏi về giọng tổng hợp thì khai báo trung thực. Bật cho chắc cũng không sai.
- Cả ba nền tảng cho phép nội dung AI (xác nhận 2026-10-26).
- Nguồn chính đưa vào mô tả: **S1** (Microsoft Azure Architecture Center, Design to scale out) và **S5** (Azure, Competing Consumers pattern) — cả hai hạng A. Không đưa S2, S3, S4 (hạng B).
- Chân mô tả bắt buộc (chèn nguyên văn, cả 3 nền tảng):
  ```
  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
  ```
- Lưu ý nội dung: mốc 50 / 200 / 1.000 người và đội 5 người là **minh hoạ trong truyện**, không phải ngưỡng thật. Caption không nêu chúng như số liệu kỹ thuật.
- Giới hạn ký tự: docs/04 chưa xác minh giới hạn caption TikTok/Facebook. Mọi bản giữ ngắn (YouTube tiêu đề < 100 ký tự). Người đăng kiểm tra lại khi dán.
- Ảnh bìa: khung 0 gần như giấy trắng (QA minor); chọn bìa thủ công ở khoảng 0:01.5–0:03 (có hình hàng người dài + plaque "Cả làng xếp hàng — để nhắn một câu").
- Lịch đăng dự kiến: _do người quyết định_ (YYYY-MM-DD HH:MM giờ VN).
- Tập 1/30: nên đăng trước tập 2 (tập 2 đã có publish.md), vì cuối tập 1 là teaser sang tập 2.
- Người kiểm thêm: xem preview safe zone trên app, thử đăng nháp để xác nhận 24 fps.

## TikTok
- **vi** — Caption:
  ```
  Cả làng xếp hàng chỉ để nhắn một câu, vì mọi tin đều phải đi qua trưởng làng. Tập 1 "Chuyện làng Đình Sinh" kể về bottleneck (nút thắt cổ chai), throughput, latency và scale out.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #bottleneck #chuyenlangdinhsinh #hethongphanmem #laptrinh #hoccongnghe #systemdesign #backend
  ```
  Hashtag (7): #bottleneck #chuyenlangdinhsinh #hethongphanmem #laptrinh #hoccongnghe #systemdesign #backend
- Nhãn AI: bật AI-generated.
- **en** — tạm dừng.

## YouTube Shorts
- **vi** — Tiêu đề (≈57 ký tự): `Cả làng xếp hàng để nhắn một câu | Bottleneck là gì?`
- Mô tả:
  ```
  Mọi tin nhắn trong làng đều phải đi qua cụ Bá, trưởng làng. Làng càng đông, cả làng càng phải chờ. Tập 1/30 "Chuyện làng Đình Sinh" kể bằng hình ảnh về bottleneck (nút thắt cổ chai): khi mọi yêu cầu phải đi qua một chỗ, cả hệ thống chỉ chạy nhanh bằng chỗ đó. Video cũng nhắc tới throughput, latency, giao tiếp đồng bộ và scale out (thêm người làm song song).

  Các mốc 50 / 200 / 1.000 người trong truyện chỉ là minh hoạ.

  Nguồn tham khảo:
  - Microsoft Azure Architecture Center, Design to scale out: https://learn.microsoft.com/en-us/azure/architecture/guide/design-principles/scale-out
  - Microsoft Azure Architecture Center, Competing Consumers pattern: https://learn.microsoft.com/en-us/azure/architecture/patterns/competing-consumers

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #bottleneck #chuyenlangdinhsinh #hethongphanmem #systemdesign #backend #Shorts
  ```
  Hashtag (6, gồm #Shorts): #bottleneck #chuyenlangdinhsinh #hethongphanmem #systemdesign #backend #Shorts
- Phụ đề: tải `captions/ds01.vi.srt` (phụ đề cháy đã có trong video).
- Nhãn AI: không bắt buộc theo tiêu chí hiện tại; trả lời trung thực nếu Studio hỏi.
- **en** — tạm dừng.

## Facebook Reels
- **vi** — Caption:
  ```
  Cả làng xếp hàng chỉ để nhắn một câu, vì mọi tin đều phải đi qua trưởng làng. Khi mọi việc phải đi qua một chỗ, cả hệ thống chỉ nhanh bằng chỗ đó.

  Tập 1/30 "Chuyện làng Đình Sinh": bottleneck (nút thắt cổ chai), throughput, latency, giao tiếp đồng bộ và scale out.

  Nguồn: Microsoft Azure Architecture Center (Design to scale out) https://learn.microsoft.com/en-us/azure/architecture/guide/design-principles/scale-out · (Competing Consumers pattern) https://learn.microsoft.com/en-us/azure/architecture/patterns/competing-consumers

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #bottleneck #chuyenlangdinhsinh #hethongphanmem #systemdesign #backend
  ```
  Hashtag (5): #bottleneck #chuyenlangdinhsinh #hethongphanmem #systemdesign #backend
- Nhãn AI: **bật** công cụ khai báo AI khi đăng.
- **en** — tạm dừng.

## Câu hỏi gợi thảo luận (pin comment)
> Trong hệ thống bạn từng làm, đã bao giờ mọi yêu cầu phải đi qua một chỗ duy nhất chưa (một service, một database, một người duyệt)? Bạn nhận ra đó là chỗ nghẽn bằng cách nào?

(Lưu ý: nếu ai kể chuyện thực tế ở comment, người quản lý kênh không trích tên công ty/khách hàng.)

## Gợi ý tập tiếp theo
- **Tập 2 — "Năm người đưa tin, một hàng dài"** (load balancer, round robin, least connections, health check). Mầm đã có ở cuối tập 1: Cam bị vây kín thư, bốn người ngồi gốc đa. Có thể nhắc cuối pin comment khi tập 2 lên: "Tập sau: năm người đưa tin, ai nhận thư nào?" Publish.md tập 2: `episodes/2026-002-ds02-nam-nguoi-dua-tin/publish.md`.
