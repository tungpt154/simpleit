# Sửa theo QA — 2026-11-07

Bản xuất sau sửa: SHA-256 `ee3eadc81a66f9428f3cd7c99fcb783a0000bdf37a02ab06166a458152cccb9f`.

- Q1: toàn bộ nhãn art dùng cỡ từ44px; sơ đồ đổi bốn đăng ký thành hai cột; so sánh hàng đợi tách ra sau nửa nhịp7. Không thay VO/script.
- Q2: nhịp9 hiện rõ `số hiệu = idempotency key`, `nhận ra tin trùng,`, `không sắp lại thứ tự`; sau đó đổi sang hai giá nhận theo thứ tự khác nhau.
- Q3: đăng ký mới nối từ chủ đề; tuyến biên nhận về broker; mũi tên phát tin vòng ngoài nhãn.
- Q4: cảnh kết có đủ bốn hòm có thư.
- Q5: tên đăng ký hiện lần lượt; teaser có dòng `xuất mười bao` và lời gọi chú Tào.

Build thành công. ffprobe xác nhận1080×1920,24fps,H.264/AAC,79.458333s. Log mux ghi-14.0LUFS,peak-1.7dBFS. Những số này là kiểm producer; không thay QA độc lập. Reviewer đã nhận hash mới để kiểm.

Vòng sửa sau reviewer: dịch nhãn biên nhận sang (390,700) tránh đường ngang; tăng trang teaser từ340 lên430px tránh chữ chạm viền. Render lại thành công, hash ở trên.
