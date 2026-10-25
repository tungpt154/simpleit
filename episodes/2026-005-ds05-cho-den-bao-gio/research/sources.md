# Sources — 2026-005-ds05-cho-den-bao-gio

| ID | Hạng | Tiêu đề | URL | Truy cập | Hỗ trợ khẳng định |
|----|------|---------|-----|----------|-------------------|
| S1 | B | AWS Builders' Library — Timeouts, retries, and backoff with jitter (Marc Brooker) | https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter (chuyển hướng từ https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/) | 2026-10-26 | "Timeouts are the maximum amount of time that a client waits for a request to complete."; "it also holds on to the resources it was using for that request for a longer time"; "When a number of requests hold on to resources for a long time, the server can run out of those resources."; "Setting a timeout too high reduces its usefulness"; quá thấp → "Increased traffic on the backend and increased latency because too many requests are retried."; "we choose an acceptable rate of false timeouts (such as 0.1%)" rồi "look at the corresponding latency percentile on the downstream service (p99.9 in this example)"; "A timeout or failure doesn't necessarily mean that side effects haven't happened." |
| S2 | B | Google SRE Book — Ch. 22 Addressing Cascading Failures | https://sre.google/sre-book/addressing-cascading-failures/ | 2026-10-26 | "It's usually wise to set a deadline."; "High deadlines can result in resource consumption in higher levels of the stack"; "Short deadlines can cause some more expensive requests to fail consistently." |

Ghi chú truy xuất: S1, S2 trích qua công cụ WebFetch (có bước tóm tắt); fact-checker nên mở lại trang để đối chiếu câu chữ.

## Không tìm được nguồn (phải bỏ khỏi script)
- Ý "nhiều thư viện mặc định không có timeout / chờ vô hạn" — chưa mở được nguồn A/B xác nhận cho trường hợp chung → **không đưa vào script**.
