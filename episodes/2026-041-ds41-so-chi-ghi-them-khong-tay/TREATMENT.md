# Treatment — Sổ chỉ ghi thêm, không tẩy

Kế thừa phong cách Đông Hồ và giọng Thanh Bình đã duyệt của series; ngôn ngữ vi, dọc 1080×1920, 24 fps. Nội dung theo script v1.3, không thêm khẳng định kỹ thuật.

## Ba cấu trúc cân nhắc
1. **Vết tẩy → từng dòng → dựng lại con số (chọn).** Mở bằng câu hỏi của chị Lái; biến một ô số dư mất lịch sử thành cuốn sổ nhật ký còn nguyên từng việc. Nửa sau chuyển cùng hình sổ thành event store, replay, event bù và snapshot nằm ngoài dải event.
2. Theo một quan tiền qua năm xóm: dễ thấy hành trình nhưng loãng trọng tâm lịch sử.
3. Mở bằng dải event rồi trở lại làng: thuật ngữ đến quá sớm, mất hook nối tập 40.

## Hình ảnh và nhịp
Nửa đầu giữ sổ lớn trong trung tâm khung, ông Lành và chị Lái đứng hai bên ở các cảnh đối chất. Dòng cũ không biến mất khi có dòng bù. Cảnh signature: replay làm số dư thay đổi lần lượt, rồi snapshot cho phép đi tắt qua phần đầu mà dải event vẫn nguyên vẹn. Đường nét, giấy điệp, mảng màu tự nhiên, bản in lệch nhẹ theo style cố định. Các cảnh engineering dùng giấy dó ấm và một điểm nhấn đỏ.

Chuyển cảnh bằng in từng bản màu, push chậm khi xem vết tẩy, pull-back khi sổ dài ra, slide ngang khi theo thứ tự event, khung tĩnh khi đọc snapshot. Mọi chữ chỉ trích nguyên văn các đoạn on-screen của script. Chi tiết dài chia thành các trạng thái lần lượt, không thu nhỏ chữ để nhét vào khung. Phụ đề từ nguyên văn script, thời gian căn lời đọc thật.

## Âm thanh
| Nhịp | Âm thanh | Ý nghĩa |
|---|---|---|
| 1–4 | đàn tranh thưa, tiếng giấy và tiếng bút gỗ nhẹ | con số bị tẩy, mất dấu |
| 5–7 | đàn tranh ngũ cung theo nhịp các dòng mới | ghi thêm, sổ dài |
| 8 | dừng nền ngắn, một tiếng mõ | chuyển engineering |
| 9–13 | đàn tranh thấp dưới VO, giấy theo sự kiện | replay, snapshot |
| 14 | nghỉ ngắn trước câu kết | giữ ý chính |
| 15–outro | đàn tranh và giấy nhẹ | mầm tập sau, disclaimer |

## Kiểm tra và đầu ra
Đợi fact-check hiện tại passed trước sản xuất. Tạo VO bằng công cụ TTS dự án với kiểm tra ASR; storyboard lấy vo.json làm mốc. Xuất MP4 H.264/AAC, SRT, poster; kiểm bounding box mọi phase, phụ đề ≤2 dòng, trích frame các nhịp/chuyển cảnh và đo loudness. QA độc lập quyết định gate cuối; không tự đánh dấu passed.
