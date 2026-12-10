# SWE-12 · Debounce và throttle

**Ý chính:** debounce chạy sau khi event ngừng đến một khoảng yên lặng; throttle chạy tối đa một lần mỗi khoảng.

## Đã có nguồn
1. Debounce gộp nhiều lần gọi sát nhau thành một, đợi đến khi các lần gọi ngừng đủ một khoảng. [S1]
2. Mỗi lần gọi trong khoảng `wait` kể từ lần gọi trước vẫn thuộc cùng "batch"; hết `wait` kể từ lần gọi cuối thì tới trailing edge. Vì vậy event mới làm khoảng chờ tính lại từ lần gọi đó. [S1]
3. Debounce thường chạy ở trailing edge; đôi khi leading hoặc cả hai. [S1] Lodash có tuỳ chọn leading/trailing; mặc định debounce: leading=false, trailing=true. [S3]
4. Throttle bảo đảm thao tác vẫn chạy ở tần suất tối đa khi lời gọi liên tục; debounce thì đợi vô thời hạn đến khi lời gọi ngừng. [S2]
5. Throttle thường chạy ở leading edge; đôi khi trailing hoặc cả hai. Lodash throttle: "at most once per every wait milliseconds", mặc định leading=true và trailing=true. [S2][S3]
6. Ví dụ điển hình trong MDN: ô tìm kiếm với debounce (xử lý khi người dùng dừng gõ) [S1]; sự kiện scroll với throttle (hiệu ứng vẫn cập nhật liên tục khi cuộn) [S2]. Lodash docs: debounce cho resize, throttle cho scroll. [S3]
7. Mô phỏng giả định (events 0..1200 mỗi 100 ms, rồi 3000 và 3100; wait=500; debounce chỉ trailing, throttle chỉ leading): debounce chạy ở 1700 và 3600; throttle chạy ở 0, 500, 1000, 3000. [D1]

## Sắc thái cho scriptwriter
- Mô phỏng KHÔNG phải lodash: throttle của lodash mặc định cả leading và trailing, nên với cùng event có thể có thêm một lần chạy cuối đợt. Script phải nói rõ mô hình đơn giản.
- Không nói debounce nhanh hơn/tốt hơn, không có "wait chuẩn". Số 500 ms là giả định.
- MDN nói debounce "đợi vô thời hạn" nếu event không ngừng: hệ quả là nếu event liên tục mãi thì debounce trailing không chạy. [S2] (không cần đưa vào VO).

## Không tìm được nguồn / đã bỏ
- "Debounce cho resize" trong lodash có thật, nhưng "resize" của MDN không có; chỉ dùng search box (S1) và scroll (S2) làm ví dụ điển hình.
- Mọi nhận định về hiệu năng, tốc độ, số ms phù hợp: bỏ (không nguồn, ngoài phạm vi brief).
- Nguồn gốc từ "debounce" (cơ học công tắc): không tìm/mở nguồn, bỏ.
- Ví dụ sự cố thực tế/postmortem: không dùng.
