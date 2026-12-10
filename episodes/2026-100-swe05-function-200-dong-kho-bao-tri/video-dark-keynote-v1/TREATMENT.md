# SWE-05 · Tìm chỗ sửa

## Ba cách kể

1. Bám yêu cầu đổi cách trình bày, tìm dòng cần sửa rồi tách và chạy lại. Chọn hướng này vì khán giả thấy ngay việc cần làm và có kết quả để đối chiếu.
2. Câu đố về số dòng. Hook nhanh, nhưng trọng tâm dễ lệch thành một ngưỡng đếm dòng.
3. Hai cột mã trước/sau. Đối chiếu trực tiếp, nhưng giảm chữ khi xem dọc. Giữ bố cục nối tiếp cùng trục thay cho hai cột.

## Mạch hình

Tham chiếu [SWE-02](../../2026-097-swe02-dung-nuot-exception/storyboard.md) cho khoảng đọc giữa mã và phụ đề. Phim này là một lần đổi cách tổ chức mã. Từ cảnh đầu thấy toàn bộ yêu cầu và kích cỡ giả định. Mở rộng thẻ thành cửa sổ code, cho một điểm sáng đi từ khối làm sạch đến vị trí trình bày. Cao trào là ba trách nhiệm rời cùng một cửa sổ thành ba thẻ dọc có tên, sau đó bó lại thành thứ tự gọi của hàm xuất. Đặt hai kết quả thành cặp thẻ, giữ đủ thời gian đọc để kết trước outro.

Khung mở đầu trực diện. Cảnh mã dùng khuôn cố định để đọc trọn mã. Scene tách dùng kéo giãn theo trục và một dải sáng. Tới đoạn kiểm riêng thì đưa cửa sổ kết quả về giữa, rồi giữ khung toàn cảnh cho hai đầu ra. Xem [storyboard](../storyboard.md) cho nội dung từng cảnh.

## Nhịp và âm

Giọng Hải Đăng 51,04 giây gồm outro. Hình giữ khoảng 1 giây sau lời. Cue dùng timeline sinh từ mốc từ thực. Tông tím xanh là điểm nhấn chính. Lưới mảnh và nền xanh đen. Phụ đề Inter khoảng 40 px, mono JetBrains 36 px cho mã.

| Cảnh | Mốc VO vào | Tiếng chính |
|---|---:|---|
| Yêu cầu | 0,00 | Gõ mở thẻ và giữ phần lời ở trước |
| Trước | 7,10 | Nốt riêng ở vùng tính tổng và trình bày |
| Tìm chỗ sửa | 12,68 | Gõ ngắn tại dòng cuối |
| Tách | 20,98 | Âm nâng cao khi từ các thẻ chuyển về hàm điều phối |
| Thử riêng | 26,56 | Tiếng nẩy khi nhập kết quả |
| Đối chiếu | 33,02 | Hai cao độ đồng âm khi nốt chuyển sang thẻ kết quả |
| Chốt | 40,20 | Nốt ngân qua thẻ tóm tắt |
| Outro | 48,24 | Một tiếng đặt thẻ và lời outro |

Các lớp âm nhạc/foley được tổng hợp trong tập, đồng hồ chung với hình. Không dùng âm nhạc hay mẫu ghi bên ngoài. Nền nhẹ và lùi dưới lời.

## Đối chiếu demo

Phim dùng yêu cầu đổi báo cáo, mở toàn khung thay cho cận con trỏ, tách theo chiều dọc thay vì gom một cụm phần tử, giữ máy thẳng để đọc mã, gõ vào cue lời đọc thay cho hai bè đuổi pha và kết bằng thẻ CTA của series.
