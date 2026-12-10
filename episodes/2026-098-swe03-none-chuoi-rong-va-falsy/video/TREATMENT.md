# SWE-03 · Câu đố lời chào

## Ba cấu trúc

1. **Đoán kết quả rồi chạy lại.** Khán giả thấy lời chào bất ngờ xuất hiện, đoán sai ở đâu, nhìn ba phép thử, sau đó xem kết quả đúng khi sửa. Chọn cấu trúc này vì thử đúng/sai là một lượt chơi ngắn có kết quả đọc được ngay.
2. **Đưa ba thẻ giá trị vào hộp phân loại.** Giàu nhịp, nhưng nếu cho `0` vào cùng luồng cài đặt thì dễ gây hiểu sai kiểu dữ liệu của ví dụ.
3. **Đặt hai hàm cạnh nhau.** Cho phép đối chiếu dòng lệnh ngay lập tức, nhưng làm hẹp cột mã dọc. Hai hàm chỉ thay một điều kiện, nên giữ cùng cỡ khung và chuyển theo nhịp.

## Arc và tham chiếu

Cài đặt để trống đi vào hàm rồi quay ra thành một lời chào. Các phép thử cho thấy vì sao hàm cũ gộp dữ liệu, sau đó phép kiểm tra `is None` giữ lựa chọn để trống. Tham chiếu [tập SWE-02](../../2026-097-swe02-dung-nuot-exception/storyboard.md) cho cỡ chữ và cách đặt khung code, rồi chuyển sang bảng đáp án phẳng có viền mực và nét mặt hoạt họa của Rhythm Game Show. Nội dung, nhân vật, bảng kết quả và âm thanh đều riêng của tập.

## Hình và mốc

Theo [storyboard](../storyboard.md). Khung đầu trực diện, thấy đủ hai thẻ input và output. Bảng code mở ở đúng tâm, thẻ kết quả nảy bên dưới. Cảnh chính dành cho ba đáp án `False` rơi xuống lần lượt trên mỗi nhịp. Đặt hàm sửa lại cùng góc để chỉ ra dòng thay đổi. Quay về bảng cài đặt lúc chạy lại. Kết bằng thẻ chốt nguyên tắc và CTA của series.

- **Bộ màu:** tím cho câu hỏi, lam cho phép thử đúng/sai, vàng cho bản sửa, hồng cho outro. Mỗi set có nền phẳng, họa tiết cùng tông, nền sàn, đường viền mực và bóng lệch cứng.
- **Nhân vật:** một linh vật hồng hình hạt đậu đeo tai nghe, giữ màu qua các set. Nhún trên phách mạnh và đổi nét mặt ở lúc đáp án xuất hiện. Không có logo hay tài sản từ trò chơi thật.
- **Chữ:** Inter đậm cho tiêu đề và phụ đề telop, JetBrains Mono cho kết quả và code. Nét viền đen dưới chữ trắng. Phần code nổi sáng bằng bản lề màu ở dòng đang đọc. Thẻ phụ đề dọc theo trục giữa.
- **Máy quay:** toàn cảnh thẳng trục cho câu hỏi, cú nảy quanh tâm khi các thẻ đáp án xuất hiện, khuôn hình cố định ở cảnh đọc code và cắt khớp góc khi đổi hàm. Các set đổi trực tiếp ở vạch đầu ô nhịp.

## Nhịp và âm thanh

120 BPM, ô 4 phách. Thời điểm đổi set tại 00, 20, 28, 50 giây. Cue nói, cắt hình và nốt hiệu ứng lấy từ một `timeline.json`. Các đoạn nói bám từng tệp giọng đã kiểm. Thời điểm đóng dấu và chuyển cảnh nằm trên phách.

| Set | Nhạc | Hiệu ứng |
|---|---|---|
| Câu hỏi | Nhịp trầm và gảy ngắn trên vòng trưởng | Tiếng mở bảng, tiếng trầm khi ghi đè lựa chọn |
| Phép thử | Giữ vòng nhạc, nhấn nhịp khi vào set lam | Ba tiếng tăng cao dần khi đóng dấu False |
| Bản sửa | Giữ tempo và hạ nhạc dưới lời đọc | Tiếng nhấn điều kiện, tiếng báo kết quả |
| Outro | Bỏ vòng nhạc, giữ điểm rơi của thẻ | Một tiếng chuông ngắn, sau đó chỉ có giọng |

Đối chiếu với demo sau khi chốt treatment. Đây là một câu đố dữ liệu liền mạch chứ không phải các trò chơi nối tiếp nhau, mở bằng tình huống trong một khung, điểm nhấn là ba phép thử Python, kết lại ở lựa chọn của người dùng và dùng vòng nhạc ngắn chung thay cho từng khẩu hiệu.
