# Phạm vi

`opened` là bool và `seats` là số nguyên không âm. Hai hàm chỉ trả trạng thái, không đặt chỗ hoặc mở lớp. Kết quả `CLOSED` ưu tiên trước `FULL`. Các giá trị ghế 0, 1 và 2 thử biên và phía dương, nhưng số cụ thể không dùng làm thống kê. Không rút ra quy tắc về tốc độ, độ phức tạp, hay số lần return tối ưu. Demo không chứa công việc sau hàm hoặc khối dọn dẹp.

## Phạm vi phần mở rộng

“Bớt phức tạp” nói về cấu trúc khi đọc luồng và số tầng lồng, không đo độ phức tạp thuật toán hoặc số nhánh quyết định. Khả năng bảo trì và mở rộng là nhận xét có điều kiện khi nhóm được các lý do dừng và giữ thứ tự ưu tiên. Việc bỏ qua đoạn phía sau là hành vi ở đường đã trả về, không hàm ý bản viết lại luôn nhanh hơn bản lồng nhau. Xem S1 và S4 để xử lý phần giải phóng tài nguyên khi rời hàm.
