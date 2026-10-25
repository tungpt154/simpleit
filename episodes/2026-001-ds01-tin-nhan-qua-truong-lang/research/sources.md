# Sources — 2026-001-ds01-tin-nhan-qua-truong-lang

| ID | Hạng | Tiêu đề | URL | Truy cập | Hỗ trợ khẳng định |
|----|------|---------|-----|----------|-------------------|
| S1 | A | Microsoft Azure Architecture Center — Design to scale out | https://learn.microsoft.com/en-us/azure/architecture/guide/design-principles/scale-out | 2026-10-26 | "Scalability is typically limited by the introduction of bottlenecks or synchronization points within the system"; "Avoid needless communication, coordination, and waiting"; scale out = adding instances; "if your backend database is the bottleneck, it won't help to add more web servers" |
| S2 | B | Brendan Gregg — The USE Method | https://www.brendangregg.com/usemethod.html | 2026-10-26 | Saturation = "the degree to which the resource has extra work which it can't service, often queued"; "100% utilization is usually a sign of a bottleneck" |
| S3 | B | Google SRE Book — Ch. 21 Handling Overload | https://sre.google/sre-book/handling-overload/ | 2026-10-26 | Khi quá tải, việc dồn lại ("work piles up") và "latency suffers"; mỗi task có giới hạn xử lý (ví dụ "up to 500 requests per second") |
| S4 | B | AWS — The difference between throughput and latency | https://aws.amazon.com/compare/the-difference-between-throughput-and-latency/ | 2026-10-26 | Định nghĩa latency (độ trễ) và throughput (lượng dữ liệu đi qua trong một khoảng thời gian), theo nghĩa mạng |
| S5 | A | Microsoft Azure Architecture Center — Competing Consumers pattern | https://learn.microsoft.com/en-us/azure/architecture/patterns/competing-consumers | 2026-10-26 | "Tasks must run synchronously, and the application logic must wait for each task to complete before it continues" |

## Không tìm được nguồn (phải bỏ khỏi script)
- (không có)
