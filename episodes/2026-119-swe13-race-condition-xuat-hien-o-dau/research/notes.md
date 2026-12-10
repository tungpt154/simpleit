# Notes — SWE-13 Race condition xuất hiện ở đâu?

## Khẳng định đã có nguồn
1. **Định nghĩa.** Race condition (CWE-362): có đoạn mã cần truy cập độc quyền tạm thời vào tài nguyên dùng chung, nhưng có khoảng thời gian trong đó đoạn mã khác chạy đồng thời có thể sửa tài nguyên đó [S1]. TOCTOU (kiểm tra rồi dùng) là một biến thể con (CWE-367) [S1].
2. **Đọc-sửa-ghi không nguyên tử.** Python FAQ liệt kê `i = i+1` và `D[x] = D[x] + 1` là không nguyên tử, dù có GIL [S2]. Nguyên nhân theo tài liệu: Python chỉ chuyển luồng giữa các lệnh bytecode, mỗi lệnh riêng là nguyên tử, còn cả dòng thì không đảm bảo [S2]. GIL không làm cả dòng đó thành nguyên tử.
3. **Mô phỏng** (ví dụ giả định, xác định): A đọc 0, B đọc 0, A ghi 1, B ghi 1 -> kết quả 1 thay vì 2 (mất cập nhật) [D1]. Cùng lịch ưu tiên có Lock: B phải chờ, kết quả 2 [D1, S3].
4. **Khoá.** Khi một luồng đã giữ `threading.Lock`, luồng khác `acquire` phải chờ đến khi nhả; dùng được với `with` [S3]. FAQ khuyên "when in doubt, use a mutex" [S2].
5. **Giảm chia sẻ.** CWE-362 liệt kê giảm thiểu: giảm dùng tài nguyên dùng chung [S1].
6. **DB.** PostgreSQL Read Committed: hai UPDATE đồng thời lên cùng hàng thì lệnh sau chờ lệnh trước kết thúc, rồi áp dụng lên phiên bản mới của hàng [S4]. Chỉ nói đúng phạm vi này (UPDATE gộp một lệnh, mức Read Committed, PostgreSQL).
7. **Khó bắt.** Kiểm thử hộp đen có thể bỏ sót race có khung thời gian hẹp [S1]. Không nói tần suất.

## Sắc thái / hiểu lầm
- "Có GIL thì không có race trong Python": sai theo [S2] (`i = i+1` không nguyên tử). Nhưng đừng nói "Python luôn race"; không có nguồn về tần suất.
- Đừng nói `+=` cụ thể trong lời; dùng `counter = counter + 1`. (D2 chỉ cục bộ 3.9.6.)
- Mô phỏng không chứng minh race thật xảy ra khi nào; nó chỉ cho thấy một thứ tự hợp lệ có thể xảy ra.
- Bài này không nói deadlock (IT-15) và memory model.
- Lock giải quyết việc đọc-sửa-ghi trong một tiến trình; nhiều tiến trình/máy cần cơ chế khác (DB, v.v.) — không đào sâu, chỉ nhắc DB qua [S4].
