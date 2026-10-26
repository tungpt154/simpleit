# Brief — Năm người đưa tin, một hàng dài

- **ID:** 2026-002-ds02-nam-nguoi-dua-tin
- **Series:** Chuyện làng Đình Sinh — tập 2/30
- **Pillar:** SYS
- **Format:** series (explainer dạng truyện ẩn dụ)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi, en
- **Độ dài mục tiêu:** 80–90s

## Ý chính (1 câu)
> Sau khi xem, người xem hiểu: thêm máy chưa đủ — cần một chỗ chia việc (load balancer) cho đều và tránh giao việc cho máy đang hỏng (health check).

## Khán giả
Người không học IT lẫn kỹ sư mới vào nghề. Đã xem (hoặc không cần xem) tập 1.

## Ví dụ thực tế mở đầu
Năm người đưa tin: Cam bị vây kín thư, bốn người kia ngồi chơi dưới gốc đa; Quýt ốm vẫn bị dúi thư.

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. Load balancer nhận request và chia cho nhiều server phía sau.
2. Round robin chia lần lượt; có thể lệch tải khi request nặng nhẹ khác nhau.
3. Least connections gửi request tới server có ít kết nối đang mở nhất.
4. Health check: server không khoẻ tạm không nhận request, khoẻ lại thì được giao tiếp; có kiểu kiểm tra chủ động (gửi request kiểm tra định kỳ) và bị động (đếm lần gửi hỏng).
5. Mọi request đi qua load balancer, nên bản thân nó cần dự phòng.

## Ngoài phạm vi
Thuật toán khác (hash, weighted…), session affinity, DNS load balancing, con số benchmark; sync/async (tập 3).

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không
- Nội dung bảo mật? không
- Series / tập liên quan: tập 1 (đội đưa tin), tập 3 (đứng chờ ở ngõ)
