# Ghi chú dựng / QA đang mở

- TTS: các thuật ngữ publish/subscribe, topic, subscription đạt ASR câu mẫu. Fan-out bị nhận nhầm trong một lần; thử biến thể 2 hạt giống không ổn định. Cần nghe toàn bộ VO, nhất là nhịp 6–7, và kiểm tra ASR của bản cuối.
- Bố cục: `exports/layout-check.json` lưu kết quả chạy thử trước một số sửa hình. Không dùng kết quả ấy làm QA cuối. Cần chạy lại và xem từng cảnh/khung chuyển.
- Hoạt hình, phụ đề, nhạc và dữ liệu `content.json` phải đồng bộ lại với `vo.json` cuối. Chưa có render đã QA.
- Luôn giữ gate QA pending cho tới khi người kiểm độc lập nghe và xem bản xuất.
