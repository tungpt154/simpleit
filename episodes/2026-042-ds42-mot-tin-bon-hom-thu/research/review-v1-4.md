# Đối chiếu thay đổi kịch bản v1.4

Ngày: 2026-11-07. Đây là kiểm tra sơ bộ phần thay đổi, **không phải kết quả fact-check gate**.

- So sánh `script.vi.md` tại commit `ab85508` (v1.2) với bản hiện tại (v1.4): chuyển bối cảnh từ năm làng sang năm xóm, cập nhật tên trưởng xóm, và giới hạn teaser ở bốn xóm xa. Lời giải thích kỹ thuật ở nhịp 6–10 không đổi.
- Đối chiếu `series/dinh-sinh/season-2.md` và `outline-s2.md` hàng 42: bốn trưởng xóm và teaser bốn xóm xa phù hợp bối cảnh hiện tại. Nhịp 4 có đủ bốn đăng ký, tương ứng bốn hòm ở nhịp 5.
- Lệnh đếm theo bible cho kết quả 312 âm tiết theo quy ước của dự án, khớp header. Cần đo thời lượng bằng VO thật.
- Mở lại [Microsoft Publisher-Subscriber pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/publisher-subscriber) và [Google Cloud Subscription overview](https://cloud.google.com/pubsub/docs/subscription-overview): các nguồn tiếp tục hỗ trợ mô hình đầu mối, việc đăng ký, và các giới hạn về giao lại, thứ tự, giữ tin cũ nêu trong kịch bản. Các tính chất mặc định trong nguồn Google là của sản phẩm đó; không coi chúng là bảo đảm cho mọi hệ thống.
- Cần hoàn tất kiểm chứng độc lập theo `docs/07-fact-check-protocol.md` và ghi kết quả cho v1.4 vào `fact-check.md` trước khi chuyển gate. Bản `fact-check.md` hiện tại là cho v1; không dùng kết quả đó để xác nhận v1.4.
