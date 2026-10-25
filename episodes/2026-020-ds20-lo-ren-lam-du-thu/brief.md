# Brief — Lò rèn làm đủ thứ

- **ID:** 2026-020-ds20-lo-ren-lam-du-thu
- **Series:** Chuyện làng Đình Sinh — tập 20/30
- **Pillar:** SYS
- **Format:** series (explainer dạng truyện ẩn dụ)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi, en
- **Độ dài mục tiêu:** 80–90s

## Ý chính (1 câu)
> Sau khi xem, người xem hiểu: monolith (mọi thứ chạy và triển khai chung một khối) không xấu — nó đơn giản và nhanh lúc đầu; vấn đề là sự dính chặt (coupling) khi lớn lên; chia ranh giới rõ bên trong (modular monolith) trước, chỉ tách hẳn phần nào có lý do riêng.

## Khán giả
Người không học IT lẫn kỹ sư mới vào nghề. Mở đầu chương III.

## Ví dụ thực tế mở đầu
Một mẻ nồi hỏng, bác Thiết phải tắt cả lò — dao, cuốc, bản lề cũng ngừng theo.

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. Monolith: đổi một phần nhỏ cũng phải build và deploy lại cả khối; scale thì scale cả ứng dụng.
2. Monolith có lợi ích thật: một repo, một pipeline, gọi trực tiếp không qua mạng.
3. Lớn lên dễ dẫn tới coupling cao: thay đổi nhỏ làm vỡ chỗ không liên quan; người mới cần nhiều ngữ cảnh.
4. Modular monolith: một ứng dụng, ranh giới giữa các miền được giữ nghiêm, mỗi phần có giao diện công khai và tự giữ dữ liệu — không tăng số đơn vị triển khai.
5. Chỉ khi tách thành service riêng mới deploy/scale độc lập được.

## Ngoài phạm vi
Chi phí microservices (tập 21), API contract (tập 22), cascading failure (tập 23).

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không
- Nội dung bảo mật? không
- Series / tập liên quan: tập 3, 6–7 (lò rèn, đơn hàng), 21
