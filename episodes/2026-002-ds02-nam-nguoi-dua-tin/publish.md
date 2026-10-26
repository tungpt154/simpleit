# Publish — 2026-002-ds02-nam-nguoi-dua-tin

> Agent chỉ chuẩn bị. Con người kiểm tra lại và tự đăng. Chưa đăng; `status.yaml > published` để trống.
> Chỉ bản **vi**. Bản **en**: tạm dừng (xem docs/03), không soạn.

## Thông tin chung
- File đăng: `exports/2026-002-ds02-nam-nguoi-dua-tin.vi.all.mp4` (85.00s, 1080x1920, 24 fps) · phụ đề: `captions/ds02.vi.srt`
- Nhãn nội dung AI cần bật: **có** (giọng đọc TTS) — chi tiết từng nền tảng:
  - Facebook Reels: **BẬT** công cụ khai báo AI ("realistic-sounding audio digitally created") — docs/04.
  - TikTok: **BẬT** nhãn AI-generated (điều kiện bắt buộc chưa xác minh; chọn phương án an toàn) — publish-notes.
  - YouTube Shorts: theo tiêu chí hiện tại **không bắt buộc** (phim hoạt hình, không người/cảnh thật bị làm giả); vẫn giữ dòng TTS trong mô tả; nếu Studio hỏi về giọng tổng hợp thì khai báo trung thực. (Ghi chú 2026-10-26 nói "vẫn bật khai báo AI như bảng trên" — hiểu theo bảng: YouTube không bắt buộc. Nếu muốn bật cho chắc thì bật cũng không sai.)
- Cả ba nền tảng cho phép nội dung AI; licence TTS VieNeu v3 Turbo được phép (xác nhận 2026-10-26).
- Nguồn chính đưa vào mô tả: **S1** (NGINX HTTP Load Balancing), **S3** (NGINX HTTP Health Checks), **S4** (AWS ELB) — cả ba hạng A. Không đưa S2 (hạng B).
- Chân mô tả bắt buộc (chèn nguyên văn, cả 3 nền tảng):
  ```
  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
  ```
- Giới hạn ký tự: docs/04 chưa xác minh giới hạn caption TikTok/Facebook. Mọi bản dưới đây giữ ngắn (YouTube tiêu đề < 100 ký tự; caption TikTok ngắn hơn bản YouTube). Người đăng kiểm tra lại khi dán.
- Ảnh bìa: khung 0 của video chưa có chữ hook (QA minor) — nên chọn bìa thủ công ở khoảng 0:01–0:03 (có plaque "5 NGƯỜI ĐƯA TIN / 1 người ngập thư").
- Lịch đăng dự kiến: _do người quyết định_ (YYYY-MM-DD HH:MM giờ VN).
- Trước khi đăng, người kiểm: nghe lại TTS ("Một người" B1, "tự dò" B12), nhạc/đuôi (QA info), xem preview safe zone trên app, thử đăng nháp xác nhận 24 fps.

## TikTok
- **vi** — Caption:
  ```
  Thêm người đưa tin chưa đủ: phải chia việc cho đều. Chuyện làng Đình Sinh kể về load balancer, round robin, least connections và health check.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #loadbalancer #chuyenlangdinhsinh #hethongphanmem #laptrinh #hoccongnghe #systemdesign #backend
  ```
  Hashtag (7): #loadbalancer #chuyenlangdinhsinh #hethongphanmem #laptrinh #hoccongnghe #systemdesign #backend
- Nhãn AI: bật AI-generated.
- **en** — tạm dừng.

## YouTube Shorts
- **vi** — Tiêu đề (≈58 ký tự): `Năm người đưa tin, một hàng dài | Load balancer là gì?`
- Mô tả:
  ```
  Làng có năm người đưa tin, nhưng thư vẫn dồn hết vào một người. Làm sao chia việc cho đều? Tập 2/30 "Chuyện làng Đình Sinh" kể bằng hình ảnh về load balancer (bộ cân bằng tải), hai cách chia phổ biến là round robin và least connections, và health check để không giao việc cho máy đang hỏng.

  Nguồn tham khảo:
  - NGINX Docs, HTTP Load Balancing: https://docs.nginx.com/nginx/admin-guide/load-balancer/http-load-balancer/
  - NGINX Docs, HTTP Health Checks: https://docs.nginx.com/nginx/admin-guide/load-balancer/http-health-check/
  - AWS, How Elastic Load Balancing works: https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #loadbalancer #chuyenlangdinhsinh #hethongphanmem #systemdesign #backend #Shorts
  ```
  Hashtag (6, gồm #Shorts): #loadbalancer #chuyenlangdinhsinh #hethongphanmem #systemdesign #backend #Shorts
- Phụ đề: tải `captions/ds02.vi.srt` (phụ đề cháy đã có trong video).
- Nhãn AI: không bắt buộc theo tiêu chí hiện tại; trả lời trung thực nếu Studio hỏi.
- **en** — tạm dừng.

## Facebook Reels
- **vi** — Caption:
  ```
  Năm người đưa tin mà thư vẫn dồn hết vào một người. Thêm người chưa đủ, phải có chỗ chia việc cho đều.

  Tập 2/30 "Chuyện làng Đình Sinh": load balancer (bộ cân bằng tải), round robin, least connections và health check.

  Nguồn: NGINX Docs (HTTP Load Balancing) https://docs.nginx.com/nginx/admin-guide/load-balancer/http-load-balancer/ · AWS (How Elastic Load Balancing works) https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #loadbalancer #chuyenlangdinhsinh #hethongphanmem #systemdesign #backend
  ```
  Hashtag (5): #loadbalancer #chuyenlangdinhsinh #hethongphanmem #systemdesign #backend
- Nhãn AI: **bật** công cụ khai báo AI khi đăng.
- **en** — tạm dừng.

## Câu hỏi gợi thảo luận (pin comment)
> Trong hệ thống bạn từng làm, request được chia cho các server theo cách nào: lần lượt hay theo máy đang ít việc nhất? Và có health check không, hay phải đợi người dùng báo lỗi mới biết máy hỏng?

(Lưu ý: nếu ai kể chuyện thực tế ở comment, người quản lý kênh không trích tên công ty/khách hàng.)

## Gợi ý tập tiếp theo
- **Tập 3 — "Người đưa tin đứng chờ ở ngõ"** (đồng bộ vs bất đồng bộ, message queue). Mầm đã có ở cuối tập 2: Cam đứng chờ ngoài lò rèn bác Thiết. Có thể nhắc cuối pin comment sau khi tập 3 lên: "Tập sau: người đưa tin đứng chờ ở ngõ."
