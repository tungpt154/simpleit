# Brief — Sổ chính ngập nước

- **ID:** 2026-011-ds11-so-chinh-ngap-nuoc
- **Series:** Chuyện làng Đình Sinh — tập 11/30
- **Pillar:** SYS
- **Format:** series (explainer dạng truyện ẩn dụ)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi, en
- **Độ dài mục tiêu:** 80–90s

## Ý chính (1 câu)
> Sau khi xem, người xem hiểu: failover là chuyển sang bản dự phòng khi bản chính hỏng; với replication bất đồng bộ, những dòng đã báo "xong" nhưng chưa kịp chép có thể mất; chờ ít nhất một bản chép xác nhận rồi mới báo "xong" (đồng bộ) tránh được điều đó, đổi lại mỗi lần ghi chậm hơn.

## Khán giả
Người không học IT lẫn kỹ sư mới vào nghề. Nối tiếp tập 10 (leader–follower).

## Ví dụ thực tế mở đầu
Lụt, không ai vào được nhà ông Lành; làng lấy bản ở đình làm sổ chính — nhưng bản này thiếu dòng bác Thiết đã trả nợ.

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. Failover: khi primary hỏng, standby được chuyển lên làm primary. [S1][S7]
2. Heartbeat: gửi tín hiệu định kỳ để biết server còn sống; bên nghe chờ một khoảng timeout. [S5][S1]
3. Async replication: commit ở primary rồi mới chép; khi failover có thể mất các giao dịch đã commit nhưng chưa chép; lượng mất tỉ lệ với độ trễ. [S2][S3][S4]
4. Sync replication: chờ standby xác nhận rồi mới báo commit; dữ liệu chỉ mất nếu cả primary và standby cùng hỏng một lúc. [S2][S4][S6]
5. Cái giá: tăng thời gian phản hồi; tối thiểu một vòng đi-về giữa primary và standby. [S2]
6. Phải có cơ chế báo cho primary cũ biết nó không còn là primary (mầm tập 12). [S1]

## Ngoài phạm vi
Split brain, quorum, fencing (tập 12). Không đi vào RPO/RTO (tập 30), witness server chi tiết.

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không
- Nội dung bảo mật? không
- Series / tập liên quan: tập 6 (biên nhận = ack), tập 10, tập 12
