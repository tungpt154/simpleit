# Sources — 2026-117-swe11-retry-exponential-backoff

| ID | Hạng | Tiêu đề | URL | Truy cập | Hỗ trợ khẳng định |
|----|------|---------|-----|----------|-------------------|
| S1 | A | RFC 9110 · HTTP Semantics, §9.2.2 Idempotent Methods (mở bản .txt) | https://www.rfc-editor.org/rfc/rfc9110.txt | 2026-12-10 | Idempotent = nhiều yêu cầu giống nhau có cùng tác dụng dự kiến như một yêu cầu; PUT, DELETE và các method an toàn là idempotent; client SHOULD NOT tự thử lại method không idempotent trừ khi biết chắc ngữ nghĩa idempotent hoặc phát hiện được yêu cầu gốc chưa được áp dụng. |
| S2 | B | AWS Architecture Blog · Exponential Backoff and Jitter (Marc Brooker, 2015-03-04; cập nhật 2023-05) | https://aws.amazon.com/blogs/architecture/exponential-backoff-and-jitter/ | 2026-12-10 | Capped exponential backoff = nhân khoảng chờ với hằng số sau mỗi lần thất bại, tới giá trị tối đa; backoff một mình giảm ít, vẫn còn các cụm lần gọi (clusters); giải pháp không phải bỏ backoff mà thêm jitter, làm tỉ lệ gọi tản đều. (Công thức trong bài là hình ảnh, KHÔNG đọc được bằng văn bản nên không trích.) Bối cảnh bài: mô phỏng OCC với client tranh chấp một database. |
| S3 | A | Google Cloud · Cloud Storage · Retry strategy (cập nhật 2026-12-03) | https://cloud.google.com/storage/docs/retry-strategy | 2026-12-10 | Lỗi tạm thời đáng thử lại: HTTP 408, 429, 5xx, socket timeout, TCP disconnect; lỗi vĩnh viễn (lỗi xác thực/quyền, yêu cầu không hợp lệ) thử lại vô ích và có thể vào vòng lặp vô tận; thử lại ngay/trễ rất ngắn có thể gây cascading failure; nên dùng exponential backoff có jitter, tăng dần khoảng chờ tới mức tối đa; không thử lại vô điều kiện thao tác không idempotent. |
| S4 | A | RFC 9110 §10.2.3 Retry-After và §15.6.4 503 Service Unavailable | https://www.rfc-editor.org/rfc/rfc9110.txt | 2026-12-10 | Retry-After = HTTP-date hoặc số giây (delay-seconds, số nguyên không âm); với 503 cho biết dịch vụ dự kiến không khả dụng bao lâu; 503 = tạm thời quá tải hoặc bảo trì; server MAY gửi Retry-After gợi ý thời gian chờ. |
| S5 | A | RFC 6585 §4 · 429 Too Many Requests | https://www.rfc-editor.org/rfc/rfc6585.html | 2026-12-10 | 429 = gửi quá nhiều yêu cầu trong một khoảng thời gian (rate limiting); phản hồi MAY có Retry-After. |
| D1 | A (tự chạy) | Demo backoff + jitter, đồng hồ giả | [backoff.py](code/backoff.py), [verify.py](code/verify.py), [onscreen_backoff.py](code/onscreen_backoff.py), [output.txt](code/output.txt) | 2026-12-10 | Trần 1,2,4,8,16,30,30; 3 client không jitter thử lại cùng lúc 1,3,7,15 s; có jitter (seed 7) tản ra; lỗi vĩnh viễn không retry; giới hạn 5 lần; tôn trọng Retry-After. |

## Không tìm được nguồn (phải bỏ khỏi script)
- Thuật ngữ "thundering herd" gắn với jitter: bài AWS (S2) dùng "contention"/"clusters", không dùng cụm này; không dùng trong script.
- Công thức "Full Jitter" của AWS (sleep = random_between(0, min(cap, base*2^n))): công thức là hình ảnh, không đọc được văn bản. Script chỉ nói "thêm ngẫu nhiên"; code D1 là biến thể minh hoạ tự viết, ghi là giả định.
- Con số "chuẩn" của base, cap, số lần thử: không có (brief cấm); chỉ là tham số giả định. Mặc định của C++ client Google (1 s, x2, 5 phút, 15 phút) là cấu hình của một thư viện, không dùng như luật.
- Circuit breaker: không nhắc.
- Việc 404 không nên thử lại: S3 chỉ nói chung "lỗi xác thực/yêu cầu không hợp lệ"; script không nêu 404 cụ thể.
