# Brief — Ai cũng hỏi giá gạo

- **ID:** 2026-016-ds16-ai-cung-hoi-gia-gao
- **Series:** Chuyện làng Đình Sinh — tập 16/30
- **Pillar:** SYS
- **Format:** series (explainer dạng truyện ẩn dụ)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi, en
- **Độ dài mục tiêu:** 80–90s

## Ý chính (1 câu)
> Sau khi xem, người xem hiểu: dữ liệu được hỏi đi hỏi lại có thể giữ một bản sao ở chỗ gần và nhanh hơn (cache), để trả lời nhanh hơn và đỡ việc cho nơi gốc — đổi lại, bản sao có thể cũ.

## Khán giả
Người không học IT lẫn kỹ sư mới vào nghề. Đã xem (hoặc không cần xem) các tập về sổ sách của làng.

## Ví dụ thực tế mở đầu
Cả chợ chạy vào kho lương hỏi đúng một câu "giá gạo hôm nay bao nhiêu?"; chú Tào trả lời cùng một câu cả ngày.

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. Cache giữ bản sao dữ liệu hay được truy cập ở nơi gần/nhanh hơn nguồn gốc → giảm thời gian phản hồi và giảm tải cho nguồn.
2. Cache hit / cache miss; khi miss thì lấy từ nguồn rồi đưa vào cache (cache-aside).
3. Cache hợp với dữ liệu đọc nhiều, ít đổi (read-heavy); nếu hầu như toàn miss thì cache chỉ thêm chi phí.
4. Dữ liệu trong cache có thể không còn khớp với nguồn (stale).
5. Cache thường có dung lượng giới hạn, đầy thì loại bớt (eviction).

## Ngoài phạm vi
Cách làm mới/xoá cache (tập 17), cache stampede (tập 18), so sánh sản phẩm cache cụ thể, số liệu benchmark.

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không
- Nội dung bảo mật? không
- Series / tập liên quan: tập 14–15 (sổ từng xóm), tập 17
