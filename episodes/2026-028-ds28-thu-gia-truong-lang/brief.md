# Brief — Thư giả của trưởng làng

- **ID:** 2026-028-ds28-thu-gia-truong-lang
- **Series:** Chuyện làng Đình Sinh — tập 28/30
- **Pillar:** SEC
- **Format:** series (explainer dạng truyện ẩn dụ)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi, en
- **Độ dài mục tiêu:** 80–90s

## Ý chính (1 câu)
> Sau khi xem, người xem hiểu: chữ ký số chứng minh lá thư đúng là của người ký (authenticity) và không bị sửa (integrity) — nó gắn với chính nội dung, khác con dấu; nhưng nó **không** giấu nội dung (ký ≠ mã hoá).

## Khán giả
Người không học IT lẫn kỹ sư mới vào nghề. Nối tiếp tập 27.

## Ví dụ thực tế mở đầu
Lá thư "cụ Bá lệnh xuất 50 bao gạo", nét chữ giống hệt, chú Tào làm theo.

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. Chữ ký số dùng để phát hiện sửa đổi trái phép và xác thực danh tính người ký.
2. Ký bằng khoá bí mật (private key), kiểm bằng khoá công khai (public key); ai cũng kiểm được; chỉ người có khoá bí mật mới ký được.
3. Chữ ký được tính trên bản tóm tắt (message digest) của chính dữ liệu → sửa dữ liệu thì phát hiện được (với xác suất cao).
4. Chữ ký số không cung cấp tính bí mật; bí mật là việc của mã hoá.
5. An toàn phụ thuộc vào việc giữ kín khoá bí mật; suy khoá bí mật từ khoá công khai là bất khả thi về tính toán.

## Ngoài phạm vi
Chứng chỉ/PKI chi tiết, thuật toán cụ thể (RSA, ECDSA…), MAC, bất kỳ kỹ thuật giả mạo nào.

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không
- Nội dung bảo mật? **có** → checklist bảo mật: chỉ cơ chế phòng thủ; không mô tả cách làm giả chữ viết, con dấu hay chữ ký. Kẻ gian là "người lạ" không mặt.
- Series / tập liên quan: tập 27, 29
