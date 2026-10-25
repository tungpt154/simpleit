# Brief — Bảng giá nói dối

- **ID:** 2026-017-ds17-bang-gia-noi-doi
- **Series:** Chuyện làng Đình Sinh — tập 17/30
- **Pillar:** SYS
- **Format:** series (explainer dạng truyện ẩn dụ)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi, en
- **Độ dài mục tiêu:** 80–90s

## Ý chính (1 câu)
> Sau khi xem, người xem hiểu: cache là bản sao nên có thể cũ (stale); giữ nó "tươi" có nhiều cách — hết hạn theo thời gian (TTL), xoá khi nguồn đổi (invalidate on write), hay ghi cả hai cùng lúc (write-through) — và cách nào tươi hơn cũng tốn hơn.

## Khán giả
Người không học IT lẫn kỹ sư mới vào nghề; nên xem tập 16 trước.

## Ví dụ thực tế mở đầu
Kho tăng giá gạo từ sáng; bảng ở cổng chợ vẫn ghi giá cũ; bà Hai bán theo bảng, cuối ngày lỗ.

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. Dữ liệu trong cache có thể không còn khớp với nguồn (stale).
2. TTL: dữ liệu hết hạn sau một khoảng; ngắn quá mất lợi ích cache, dài quá dễ cũ.
3. Invalidate on write: ghi vào nguồn rồi xoá mục trong cache; ngay sau đó người đọc có thể miss hoặc thoáng thấy dữ liệu cũ.
4. Write-through: cập nhật nguồn và cache trong cùng một lần ghi; đổi lại ghi chậm hơn, phối hợp phức tạp hơn.
5. Thứ tự: cập nhật nguồn trước rồi mới xoá cache.
6. Câu "two hard things" — chỉ ghi "thường được cho là của Phil Karlton".

## Ngoài phạm vi
Cache stampede khi nhiều mục hết hạn (tập 18); cache phân tán nhiều tầng; sản phẩm cụ thể.

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không
- Nội dung bảo mật? không
- Series / tập liên quan: tập 16, 18; tập 10 (replication lag — cùng họ "bản sao chậm hơn bản gốc")
