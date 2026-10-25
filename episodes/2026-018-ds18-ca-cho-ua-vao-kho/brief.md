# Brief — Bảng vừa xoá, cả chợ ùa vào kho

- **ID:** 2026-018-ds18-ca-cho-ua-vao-kho
- **Series:** Chuyện làng Đình Sinh — tập 18/30
- **Pillar:** SYS
- **Format:** series (explainer dạng truyện ẩn dụ)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi, en
- **Độ dài mục tiêu:** 80–90s

## Ý chính (1 câu)
> Sau khi xem, người xem hiểu: khi một mục cache được đọc nhiều vừa hết hạn, rất nhiều yêu cầu cùng miss và cùng dồn vào nguồn (cache stampede); giảm bằng cách gom yêu cầu, làm mới trước khi hết hạn, và cho các mục hết hạn lệch giờ nhau.

## Khán giả
Người không học IT lẫn kỹ sư mới vào nghề; nên xem tập 16–17 trước.

## Ví dụ thực tế mở đầu
Đúng lúc chợ đông nhất, đến giờ xoá bảng giá; hai trăm người không thấy giá, cùng chạy vào kho hỏi.

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. Cache stampede / thundering herd: mục hay đọc hết hạn → nhiều request miss cùng lúc → cùng tính lại/hỏi nguồn; các lần tính lại làm hệ thống chậm thêm.
2. Request coalescing: chỉ một yêu cầu đang chờ cho mục chưa có trong cache.
3. Refresh-ahead / soft TTL / early expiration: làm mới trước khi hết hạn.
4. TTL jitter: thêm chút ngẫu nhiên vào TTL để các khoá không hết hạn cùng lúc.
5. Hệ thống có thể trở nên phụ thuộc vào cache; cache trống có thể gây dồn tải và sự cố ở nguồn.

## Ngoài phạm vi
Chi tiết thuật toán probabilistic early expiration; rate limiting (tập 25); circuit breaker (tập 23).

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không
- Nội dung bảo mật? không
- Series / tập liên quan: tập 8 (retry storm, jitter), 16, 17, 19
