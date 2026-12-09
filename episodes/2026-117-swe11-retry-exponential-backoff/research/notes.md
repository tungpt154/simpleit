# Notes — SWE-11 Retry + exponential backoff

## Khẳng định đã có nguồn
- Chỉ retry lỗi tạm thời (408, 429, 5xx, timeout, ngắt kết nối) [S3]. Lỗi vĩnh viễn (xác thực, yêu cầu không hợp lệ) retry vô ích, có thể vòng lặp vô tận [S3].
- 503 = quá tải tạm thời/bảo trì [S4]; 429 = rate limiting [S5].
- Idempotent: nhiều yêu cầu giống nhau cho cùng tác dụng như một; PUT, DELETE, method an toàn là idempotent [S1]. Client SHOULD NOT tự retry method không idempotent trừ khi biết chắc [S1]; Google cũng cảnh báo retry vô điều kiện thao tác không idempotent gây tác dụng phụ [S3].
- Retry ngay hoặc trễ rất ngắn có thể gây cascading failure [S3]; nên dùng exponential backoff có jitter [S3].
- Capped exponential backoff: nhân khoảng chờ với hằng số mỗi lần, tới tối đa [S2]. Backoff một mình chỉ giảm ít vì vẫn còn cụm lần gọi; jitter tản đều [S2].
- Retry-After: số giây hoặc HTTP-date [S4]; 429 và 503 có thể kèm Retry-After [S4][S5]. RFC chỉ nói server "MAY" gửi; "nên tôn trọng nếu có" là khuyến nghị của brief, diễn đạt trong script bằng "nên" (OPINION nhẹ), không phải "bắt buộc".
- Có giới hạn (số lần/thời gian): S3 nêu vòng lặp vô tận và cấu hình thời gian tối đa; số lần cụ thể là tham số giả định.

## Sắc thái / hiểu lầm
- Bài AWS đo trên mô phỏng OCC, 100 client tranh chấp; không đồng nhất với mọi hệ thống. Không trích con số "giảm hơn một nửa" trong script.
- Jitter "full" có thể cho khoảng chờ rất gần 0 (code D1 ra 0.0 s ở một client). Đó là tính chất của biến thể đang minh hoạ; nhiều biến thể khác có tồn tại [S2].
- Retry-After chỉ là gợi ý của server; client vẫn nên có trần thời gian.
- Idempotent là thuộc tính của ý định yêu cầu, không phải mọi tác dụng phụ (log vẫn ghi) [S1].
- POST có thể an toàn để retry nếu có idempotency key... KHÔNG có nguồn đã mở -> bỏ.

## Ví dụ giả định
Dịch vụ quá tải trả 503; 3 client; base 1 s, cap 30 s, tối đa 5 lần (tham số tự chọn). Output D1: không jitter 1,3,7,15 s (cùng nhau); jitter seed 7 lần đầu 0.3 / 0.5 / 0.0 s.
Không có postmortem công khai nào được mở/đọc, nên không dùng ví dụ thật.
