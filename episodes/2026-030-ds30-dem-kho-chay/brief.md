# Brief — Đêm kho lương cháy

- **ID:** 2026-030-ds30-dem-kho-chay
- **Series:** Chuyện làng Đình Sinh — tập 30/30 (kết mùa 1)
- **Pillar:** SYS
- **Format:** series (explainer dạng truyện ẩn dụ)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi, en
- **Độ dài mục tiêu:** 85–95s

## Ý chính (1 câu)
> Sau khi xem, người xem hiểu: bản chép chạy theo sổ chính (replica) không phải là bản sao lưu (backup); backup phải cất ở nơi khác, có mục tiêu rõ về mất bao nhiêu dữ liệu (RPO) và ngừng bao lâu (RTO), và chỉ đáng tin khi đã thử khôi phục.

## Khán giả
Người không học IT lẫn kỹ sư mới vào nghề. Tập kết mùa — người xem đã theo làng từ 50 người.

## Ví dụ thực tế mở đầu
Đêm kho lương cháy, lửa lan sang gian đình nơi để bản chép sổ.

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. Replication/redundancy không phải khả năng khôi phục; replica chép theo cả lỗi ghi/xoá nhầm.
2. Replication liên tục không bảo vệ tốt bằng point-in-time backup trước hỏng/xoá dữ liệu.
3. Nên cất backup ở nơi khác (offsite), đủ xa để không cùng chịu một thảm hoạ.
4. RTO = thời gian ngừng tối đa chấp nhận được; RPO = lượng thời gian tối đa kể từ điểm khôi phục cuối (= lượng dữ liệu được phép mất).
5. Tần suất backup quyết định RPO đạt được.
6. Phải thử khôi phục; "what people really want are restores".

## Ngoài phạm vi
Chiến lược DR chi tiết (pilot light, warm standby…), sản phẩm cụ thể, con số RPO/RTO khuyến nghị.

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không
- Nội dung bảo mật? không
- Series / tập liên quan: tập 9–11 (bản chép sổ, replication, failover), 29; đoạn nhìn lại toàn mùa 1; mồi mùa 2.
