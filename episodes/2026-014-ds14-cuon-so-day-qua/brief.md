# Brief — Cuốn sổ dày quá

- **ID:** 2026-014-ds14-cuon-so-day-qua
- **Series:** Chuyện làng Đình Sinh — tập 14/30
- **Pillar:** SYS
- **Format:** series (explainer dạng truyện ẩn dụ)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi, en
- **Độ dài mục tiêu:** 80–90s

## Ý chính (1 câu)
> Sau khi xem, người xem hiểu: khi dữ liệu và lượng việc đã quá sức một máy, có thể chia nó thành nhiều phần (shard), mỗi phần một máy giữ; một khoá (partition key) cho biết dòng nào ở phần nào — đổi lại, câu hỏi cần mọi phần trở nên chậm và phức tạp.

## Khán giả
Người không học IT lẫn kỹ sư mới vào nghề. Nối tiếp chương II.

## Ví dụ thực tế mở đầu
Làng 5.000 người, một mình ông Lành ghi và tra cho cả làng: tra một tên phải chờ nửa buổi.

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. Một server có giới hạn; quá tải dẫn tới thời gian phản hồi dài và timeout. [S1]
2. Sharding: chia data store thành các phần ngang cùng schema, mỗi phần một tập con riêng. [S1][S2]
3. Shard key / partition key quyết định dữ liệu ở shard nào; sharding logic chuyển yêu cầu tới đúng shard. [S1]
4. Mỗi shard chỉ gánh một phần việc; thêm shard để scale out. [S1][S2]
5. Truy vấn nhiều shard tốn hơn; shard chậm nhất quyết định độ trễ. [S1][S2]
6. Shard không phải bản sao; mỗi shard nên có replica riêng. [S4][S2]
7. Số shard có ích bị giới hạn bởi số giá trị của khoá. [S3]

## Ngoài phạm vi
Hot partition, hash vs range (tập 15), rebalancing, distributed transaction (tập 19).

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không
- Nội dung bảo mật? không
- Series / tập liên quan: tập 9 (replica), tập 13, tập 15
