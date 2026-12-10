# SWE-06 · Lớp còn chỗ nhưng đã đóng

## Ba cấu trúc

1. **Đặt câu hỏi rồi lần theo luồng:** mở bằng trường hợp tưởng mâu thuẫn, đi từ hàm lồng nhau sang hàm trả sớm và quay về đáp án. Chọn vì người xem có một tình huống để nhớ và thấy điều kiện nào có ưu tiên.
2. **Đặt hai phiên bản code cạnh nhau:** nhìn được bố cục cùng lúc, nhưng mã quá hẹp trên khung dọc.
3. **Đố trên bảng trạng thái:** vui và gọn, nhưng phần cơ chế có thể bị lướt qua. Dùng bảng thử cuối phim để giữ ưu điểm.

## Hình

Thiết kế Dark Tech Keynote dọc. Tham chiếu [SWE-05](../../2026-100-swe05-function-200-dong-kho-bao-tri/storyboard.md) về cỡ mã, vị trí phụ đề và nhịp đọc. Phim này dùng đường dọi theo một kết quả, thay cho tách các phần của hàm. Tông nền xanh đen, lưới 48 px, một điểm nhấn màu lục lam. Đầu phim đã có đầy đủ chữ và thẻ. Điểm sáng dừng tại lệnh trả, một dải sáng dọc làm rõ kết quả trước khi thẻ bên dưới mở ra. Đoạn so sánh giữ cùng trục và đủ thời gian đọc. Khi quay về ca đầu, hình nối thêm trường hợp hai điều kiện cùng đúng. Sau bảng đối chiếu, trở lại mã để minh họa giảm lồng, dễ đọc, bớt phức tạp khi theo luồng, dễ bảo trì và tránh xử lý dư. Chuyển sang thẻ ứng dụng và thẻ lưu ý dọn tài nguyên. Cảnh cuối là CTA của series.

Dùng toàn cảnh khóa trục cho hook, đi gần một ít ở cửa sổ mã, điều hướng qua vạch sáng cạnh dòng lệnh, trở lại cùng điểm nhìn để so sánh, rồi thu cửa sổ về một bảng kết. Chi tiết từng cảnh và mốc xem [storyboard](../storyboard.md).

## Âm

Toàn bộ nhạc hiệu và tiếng cửa sổ synth bằng mã, không dùng mẫu ghi bên ngoài. Mốc lời đọc thật, nhấn dòng code và nốt gõ lấy từ cùng `timeline.json`. Ba nhánh có điểm âm ngắn, thấp khi trả về đóng, hơi cao hơn khi hết chỗ và sáng khi qua hai bước. Nhạc nền lùi dưới giọng.

| Phần | Cú nhấn |
|---|---|
| Hook | Cú gõ mở cửa sổ, dải sáng nhẹ |
| Hàm lồng nhau | Cặp nốt lệch độ cao theo hai tầng |
| Các lý do dừng | Tiếng nhấn tại thẻ kết quả, cùng họ âm gõ |
| Chạy lại | Nốt gõ khi đối chiếu ca cùng lý do ưu tiên |
| Lợi ích | Hai nốt báo chuyển phần nhấn từ điều kiện sang cặp điều kiện–kết quả và dòng cuối |
| Tình huống và lưu ý | Thẻ sáng thay phiên theo lời. Dọn tài nguyên hiện ở thẻ cuối phần giải thích. |
| Chốt và outro | Nốt ngân dưới thẻ kết, giọng đọc trước nền |

## Phụ đề và khác biệt

Inter 40 px cho phụ đề và JetBrains Mono 36 px giữ nguyên thụt lề của Python. Ô tiêu đề, nội dung giữa và phụ đề chung tâm x=540. So với demo thư viện, tập mở bằng câu hỏi tĩnh, theo một đường điều kiện thay vì nhiều cửa sổ dồn lại, kết bằng kết quả kiểm tra và CTA, dùng họ âm ngắn bám lời thay cho bản nhạc phasing.

Tổng giọng và khoảng nghỉ theo VO là 83,98 giây. Bản dựng giữ thẻ cuối đến 85,00 giây.
