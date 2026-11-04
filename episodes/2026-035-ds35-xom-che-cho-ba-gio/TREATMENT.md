# Treatment — Xóm Chè chờ ba giờ

2026-11-04 · script v4 · Đông Hồ · Thanh Bình · tiếng Việt · 1080×1920, 24 fps.

## Ba cấu trúc
1. **Con đường dài, quầy hàng gần (chọn):** bà Thơm trên đồi, bóng nắng qua ba mốc; giữ cùng con đường khi gộp thư vẫn mất ba giờ. Quầy nhánh giải quyết khoảng cách, đường về kho vẫn dành cho chốt đơn. Dễ phân biệt CDN với batching tập trước.
2. Tranh đối chiếu hai nửa trước/sau: rõ lợi ích nhưng thu nhỏ nhân vật trong khung dọc.
3. Theo cuốn danh mục từ kho lên đồi: rõ bản sao nhưng yếu tình huống bà Thơm phải chờ.

## Dàn dựng
Hook đường ngoằn ngoèo dưới đồi chè; bà Thơm và danh mục đủ lớn. Bản đồ đúng năm xóm, xóm Chợ ở giữa. Một chuyến mua mùa chuyển sang nhiều lần hỏi; lá thư gộp vẫn đi hết đường. Đồng hồ cát tách thời gian xem và thời gian đi. Cụ Bá chốt mở quầy nhánh, bản sao danh mục và mẫu hàng ở gần; giá chốt đơn và trừ kho còn đi về kho. Cam gửi tin bỏ bản cũ, khách vẫn có thể cầm danh mục cũ.

Tiếng mõ sang mặt giấy dó ở nhịp 8. Origin ở trung tâm, các edge gần nhóm người dùng; icon kho/quầy giữ liên hệ truyện. So sánh hai lượt đi về có cùng số mũi tên, chiều dài khác nhau. Luồng nội dung tĩnh dừng tại edge, nội dung riêng từng người về origin. TTL chưa hết có thể dùng bản cũ; purge cần thời gian. Cache miss đầu tiên về gốc, người sau nhận bản lưu. Câu kết trở về quầy dưới đồi; teaser bốn cổng kiểm thẻ khác nhau. Outro đúng nguyên văn cùng miễn trừ làng hư cấu và giọng TTS.

## Sản xuất và kiểm tra
Timeline từ vo.json, căn từ bằng ASR chỉ dùng mốc thời gian; chữ phụ đề từ script. Giữ engine/cast/font của series, khối mực cả trang tránh xén viền. Camera push/pull/pan nhẹ 24 fps; nhân vật bước 8 fps; không lật 3D. Nhạc đàn tranh gốc, mõ duy nhất tại Engineering, tiếng giấy và gỗ, nhạc hạ dưới VO. Fact-check độc lập trước dựng; QA độc lập sau render, soát các mép nét, toàn bộ cảnh, phụ đề, codec và âm lượng. Không tự đăng.
