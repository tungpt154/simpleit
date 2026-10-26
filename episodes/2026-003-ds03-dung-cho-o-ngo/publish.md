# Publish — 2026-003-ds03-dung-cho-o-ngo

> Agent chỉ chuẩn bị. Con người kiểm tra lại và tự đăng. Chưa đăng; `status.yaml > published` để trống.
> Chỉ bản **vi**. Bản **en**: tạm dừng (xem docs/03), không soạn.

## Thông tin chung
- File đăng: `exports/2026-003-ds03-dung-cho-o-ngo.vi.all.mp4` (80.46s, 1080x1920, 24 fps) · phụ đề: `captions/ds03.vi.srt`
- Nhãn nội dung AI cần bật: **có** (giọng đọc TTS) — chi tiết từng nền tảng:
  - Facebook Reels: **BẬT** công cụ khai báo AI ("realistic-sounding audio digitally created") — docs/04.
  - TikTok: **BẬT** nhãn AI-generated (điều kiện bắt buộc chưa xác minh; chọn phương án an toàn) — publish-notes.
  - YouTube Shorts: theo tiêu chí hiện tại **không bắt buộc** (phim hoạt hình, không người/cảnh thật bị làm giả); vẫn giữ dòng TTS trong mô tả; nếu Studio hỏi về giọng tổng hợp thì khai báo trung thực. (Bật thêm cũng không sai.)
- Cả ba nền tảng cho phép nội dung AI; licence TTS VieNeu v3 Turbo được phép (người làm xác nhận 2026-10-26, `series/dinh-sinh/publish-notes.md`).
- Nguồn chính đưa vào mô tả: **S1** (Azure, Asynchronous messaging options), **S2** (Azure, Queue-Based Load Leveling), **S4** (Azure, Asynchronous Request-Reply) — cả ba hạng A. Không đưa S3 để giữ mô tả ngắn (vẫn hạng A, có thể thêm nếu muốn).
- Chân mô tả bắt buộc (chèn nguyên văn, cả 3 nền tảng):
  ```
  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
  ```
- Giới hạn ký tự: docs/04 chưa xác minh giới hạn caption TikTok/Facebook. Mọi bản dưới đây giữ ngắn (YouTube tiêu đề < 100 ký tự; caption TikTok ngắn hơn bản YouTube). Người đăng kiểm tra lại khi dán.
- Ảnh bìa: khung 0 của video gần như trống, chưa có chữ hook (QA minor) — chọn bìa thủ công ở khoảng 0:01–0:03 (có plaque "5 NGƯỜI ĐƯA TIN / 5 người đứng chờ").
- Lịch đăng dự kiến: _do người quyết định_ (YYYY-MM-DD HH:MM giờ VN).

### Điều kiện còn mở trước khi đăng
1. **Nghe VO và mix một lượt** (qa.md vòng 2: điều kiện của `gates.qa: passed`). Đặc biệt: nhịp 7 ("Trong hệ thống" tự nhiên chưa), nhịp 9 ("message queue" đọc là "message kiu", từ điển `ear-ok`, ghi "cần nghe lại"), "asynchronous", "decoupling", "Quýt", "Bác Thiết"; nhạc không lấn lời, mõ chỉ một tiếng ở 34.11s. Nếu nghe thấy lỗi phát âm thì mở lại QA, không đăng.
2. Xem chuyển động liên tục trên điện thoại thật (ngáp B1, lật 2D B7/B13, các ô B5).
3. Xem preview safe zone trên từng app; thử đăng nháp để xác nhận 24 fps.
4. Licence TTS: publish-notes đã ghi "được phép dùng", nhưng `assets/LICENSES.md` của tập vẫn ghi "còn mở". Cần người làm cập nhật LICENSES cho khớp (agent này không sửa).
5. Các minor QA chưa sửa (không chặn): chip B2 hiện quá ngắn, ổ khoá/"việc khác" ở B8 quá nhỏ, glyph "≠" ở B12 giống "=/", khăn vàng/trắng ở B5 khó phân biệt cỡ nhỏ.

## TikTok
- **vi** — Caption:
  ```
  Đứng chờ trả lời không làm việc xong nhanh hơn, chỉ khiến người chờ không làm được gì khác. Chuyện làng Đình Sinh kể về đồng bộ, bất đồng bộ và message queue.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #messagequeue #chuyenlangdinhsinh #hethongphanmem #laptrinh #hoccongnghe #systemdesign #backend
  ```
  Hashtag (7): #messagequeue #chuyenlangdinhsinh #hethongphanmem #laptrinh #hoccongnghe #systemdesign #backend
- Nhãn AI: bật AI-generated.
- **en** — tạm dừng.

## YouTube Shorts
- **vi** — Tiêu đề (≈62 ký tự): `Năm người đưa tin đứng chờ | Đồng bộ và message queue`
- Mô tả:
  ```
  Năm người đưa tin, cả năm đang đứng chờ trước cửa nhà người khác để lấy thư trả lời, còn thư mới ùn lại ở sân đình. Tập 3/30 "Chuyện làng Đình Sinh" kể bằng hình ảnh về giao tiếp đồng bộ (synchronous) và bất đồng bộ (asynchronous), message queue (hàng đợi tin nhắn) và decoupling (tách rời). Cái giá cũng được nói rõ: hàng đợi chỉ chuyển tin một chiều, muốn biết kết quả phải có đường trả lời riêng.

  Nguồn tham khảo:
  - Microsoft Azure Architecture Center, Asynchronous messaging options: https://learn.microsoft.com/en-us/azure/architecture/guide/technology-choices/messaging
  - Microsoft Azure Architecture Center, Queue-Based Load Leveling pattern: https://learn.microsoft.com/en-us/azure/architecture/patterns/queue-based-load-leveling
  - Microsoft Azure Architecture Center, Asynchronous Request-Reply pattern: https://learn.microsoft.com/en-us/azure/architecture/patterns/async-request-reply

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #messagequeue #chuyenlangdinhsinh #hethongphanmem #systemdesign #backend #Shorts
  ```
  Hashtag (6, gồm #Shorts): #messagequeue #chuyenlangdinhsinh #hethongphanmem #systemdesign #backend #Shorts
- Phụ đề: tải `captions/ds03.vi.srt` (phụ đề cháy đã có trong video).
- Nhãn AI: không bắt buộc theo tiêu chí hiện tại; trả lời trung thực nếu Studio hỏi.
- **en** — tạm dừng.

## Facebook Reels
- **vi** — Caption:
  ```
  Năm người đưa tin, cả năm đang đứng chờ trước cửa nhà người khác. Đứng chờ không làm việc xong nhanh hơn, chỉ làm người chờ không làm được việc gì khác.

  Tập 3/30 "Chuyện làng Đình Sinh": đồng bộ (synchronous), bất đồng bộ (asynchronous), message queue (hàng đợi tin nhắn) và cái giá phải trả.

  Nguồn: Azure Architecture Center, Asynchronous messaging options https://learn.microsoft.com/en-us/azure/architecture/guide/technology-choices/messaging · Asynchronous Request-Reply pattern https://learn.microsoft.com/en-us/azure/architecture/patterns/async-request-reply

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #messagequeue #chuyenlangdinhsinh #hethongphanmem #systemdesign #backend
  ```
  Hashtag (5): #messagequeue #chuyenlangdinhsinh #hethongphanmem #systemdesign #backend
- Nhãn AI: **bật** công cụ khai báo AI khi đăng.
- **en** — tạm dừng.

## Câu hỏi gợi thảo luận (pin comment)
> Trong hệ thống bạn từng làm, chỗ nào bên gọi phải đứng chờ kết quả, và chỗ nào bỏ việc vào hàng đợi rồi đi tiếp? Khi đã bất đồng bộ, bạn nhận kết quả về bằng cách nào?

(Lưu ý: nếu ai kể chuyện thực tế ở comment, người quản lý kênh không trích tên công ty/khách hàng.)

## Gợi ý tập tiếp theo
- **Tập 4 — "Hòm thư tràn"** (hòm thư trước kho lương của chú Tào bắt đầu tràn; mầm đã có ở cuối tập 3, nhịp 14). Có thể nhắc cuối pin comment sau khi tập 4 lên: "Tập sau: hòm thư nhà kho lương bắt đầu tràn."
