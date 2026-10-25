# Brief — Xóm Chợ quá đông

- **ID:** 2026-015-ds15-xom-cho-qua-dong
- **Series:** Chuyện làng Đình Sinh — tập 15/30
- **Pillar:** SYS
- **Format:** series (explainer dạng truyện ẩn dụ)
- **Level:** intermediate
- **Primary language:** vi
- **Languages:** vi, en
- **Độ dài mục tiêu:** 80–90s

## Ý chính (1 câu)
> Sau khi xem, người xem hiểu: chia dữ liệu theo một khoá không đều thì một shard bị dồn việc (hot partition); hash partitioning rải khoá đều hơn nhưng làm khó các câu hỏi theo nhóm/khoảng, và không cứu được một khoá đơn lẻ quá "nóng".

## Khán giả
Người không học IT lẫn kỹ sư mới vào nghề. Nối tiếp tập 14 (sharding theo xóm).

## Ví dụ thực tế mở đầu
Người giữ sổ xóm Chợ bị vây kín, bốn người giữ sổ xóm khác ngồi quạt.

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. Hot partition: một partition chịu tải cao bất thường so với các partition khác. [S2]
2. Data skew / shard key không đều → hotspot; chia theo nhóm (vùng, chữ cái đầu) dễ lệch. [S1][S2]
3. Range: tốt cho range query nhưng không cân bằng tải. [S1]
4. Hash: tính shard từ hash của khoá, phân bố đều hơn; đổi lại, truy vấn theo khoảng phải hỏi nhiều shard. [S1][S3]
5. Một giá trị khoá chỉ nằm ở một chỗ; khoá quá phổ biến/nóng thành nút thắt; cần kỹ thuật khác (thêm hậu tố, khoá ghép). [S4][S5][S6]
6. Với `hash(key) mod N`, đổi số shard làm phần lớn khoá phải chuyển chỗ; consistent hashing giảm điều này. [S1]

## Ngoài phạm vi
Consistent hashing chi tiết, virtual nodes, rebalancing tự động, caching (tập 16).

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không
- Nội dung bảo mật? không
- Series / tập liên quan: tập 14, tập 16
