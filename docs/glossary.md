# Glossary Việt – Anh

Quy tắc: cột **Dùng trên video** là cách viết chuẩn. Giải thích dùng khi thuật ngữ xuất hiện lần đầu trong một tập.

| Thuật ngữ (EN) | Dùng trên video (VI) | Giải thích ngắn (VI) |
|---|---|---|
| cache | cache (bộ nhớ đệm) | Nơi giữ tạm kết quả để lần sau lấy nhanh hơn |
| latency | độ trễ (latency) | Thời gian từ lúc gửi yêu cầu đến lúc nhận phản hồi |
| throughput | thông lượng (throughput) | Số việc hệ thống xử lý được trong một đơn vị thời gian |
| trade-off | đánh đổi (trade-off) | Được cái này thì mất cái kia |
| idempotent | idempotent | Làm một lần hay nhiều lần, kết quả như nhau |
| race condition | race condition | Kết quả sai vì hai tiến trình "tranh nhau" truy cập cùng dữ liệu |
| load balancer | load balancer (bộ cân bằng tải) | Chia request ra nhiều server |
| SQL injection | SQL injection | Chèn câu lệnh SQL độc hại qua dữ liệu đầu vào |
| hashing | hash / băm | Biến dữ liệu thành chuỗi cố định, không đảo ngược được |
| hash table | bảng băm (hash table) | Cấu trúc dùng hàm băm biến khoá thành chỉ số ô để nhảy thẳng tới dữ liệu; tra cứu O(1) là trung bình, không phải mọi trường hợp |
| bucket | ô (bucket) | Một ô của bảng băm; nhiều khoá có thể rơi vào cùng một ô |
| collision | collision (đụng độ) | Hai khoá khác nhau cho cùng một ô của bảng băm; bình thường, không làm mất dữ liệu |
| encryption | mã hoá (encryption) | Biến dữ liệu thành dạng chỉ người có khoá mới đọc được |
| LLM | LLM (mô hình ngôn ngữ lớn) | Mô hình AI được huấn luyện để dự đoán và sinh văn bản |
| RAG | RAG | Cho AI tra tài liệu trước rồi mới trả lời |
| prompt | prompt | Câu lệnh/hướng dẫn đưa cho AI |
| hallucination | ảo giác (hallucination) | AI nói sai một cách tự tin |
| bottleneck | nút thắt cổ chai (bottleneck) | Một chỗ mà mọi việc phải đi qua, giới hạn tốc độ của cả hệ thống |
| load balancing | cân bằng tải (load balancing) | Chia đều việc cho nhiều người/máy cùng làm |
| health check | kiểm tra sức khoẻ (health check) | Hỏi định kỳ xem máy còn làm việc được không, để thôi giao việc cho máy hỏng |
| synchronous / asynchronous | đồng bộ / bất đồng bộ | Đứng chờ trả lời rồi mới làm tiếp / gửi đi rồi làm việc khác |
| message queue | hàng đợi tin nhắn (message queue) | Chỗ để việc nằm chờ đến lượt xử lý, như hòm thư |
| backpressure | backpressure | Báo người gửi chậm lại khi bên nhận không kịp xử lý |
| timeout | timeout (giờ hẹn) | Thời gian chờ tối đa; quá giờ thì thôi không chờ nữa |
| retry | thử lại (retry) | Gửi lại một yêu cầu khi chưa biết nó có thành công không |
| acknowledgement (ack) | xác nhận (ack) | Bên nhận báo lại "đã nhận" |
| exponential backoff / jitter | backoff / jitter | Mỗi lần thử lại chờ lâu hơn, cộng thêm một khoảng ngẫu nhiên để không ai thử lại cùng lúc |
| single point of failure | điểm lỗi duy nhất (SPOF) | Một thứ mà nếu hỏng thì cả hệ thống dừng |
| replication / replica | sao chép (replication) / bản sao (replica) | Giữ nhiều bản dữ liệu ở nhiều nơi, cùng cập nhật |
| replication lag | độ trễ sao chép | Khoảng thời gian bản sao chưa kịp có dữ liệu mới nhất |
| eventual consistency | nhất quán sau cùng | Các bản rồi sẽ giống nhau, nhưng có lúc tạm khác nhau |
| failover | chuyển đổi dự phòng (failover) | Khi máy chính hỏng, chuyển sang dùng máy dự phòng |
| split brain | split brain | Hai nơi cùng tưởng mình là "chính", ghi đè lên nhau |
| quorum | đa số (quorum) | Số phiếu tối thiểu cần để ra quyết định, thường là quá nửa |
| network partition | phân mảnh mạng (network partition) | Đường liên lạc giữa các phần của hệ thống bị đứt |
| sharding / partitioning | chia mảnh dữ liệu (sharding) | Chia dữ liệu ra nhiều nơi, mỗi nơi giữ một phần |
| hot partition | mảnh nóng (hot partition) | Một mảnh dữ liệu phải làm nhiều việc hơn hẳn các mảnh khác |
| cache invalidation | làm mới cache | Xoá/cập nhật dữ liệu trong cache khi dữ liệu gốc đã đổi |
| TTL (time to live) | TTL | Thời hạn dữ liệu được giữ trong cache trước khi bị coi là cũ |
| cache stampede | cache stampede | Cache vừa hết hạn, mọi người cùng dồn vào nguồn gốc một lúc |
| saga | saga | Chia một giao dịch lớn thành các bước nhỏ, bước nào cũng có cách hoàn tác |
| two-phase commit (2PC) | commit hai pha | Mọi bên "giữ chỗ" trước, rồi cùng ghi khi có lệnh chung |
| monolith | monolith (khối liền) | Cả ứng dụng là một khối, triển khai cùng nhau |
| microservices | microservices | Ứng dụng tách thành nhiều dịch vụ nhỏ, độc lập |
| API contract | giao ước API (API contract) | Thoả thuận về cách hai bên gửi/nhận dữ liệu |
| backward compatibility | tương thích ngược | Thay đổi mới mà bên cũ vẫn dùng được |
| circuit breaker | cầu dao (circuit breaker) | Tạm ngừng gọi sang chỗ đang hỏng để khỏi bị kéo theo |
| bulkhead | vách ngăn (bulkhead) | Chia tài nguyên thành từng ngăn để một chỗ hỏng không lan ra |
| rate limiting | giới hạn tần suất (rate limiting) | Chỉ cho phép một số yêu cầu trong một khoảng thời gian |
| graceful degradation | suy giảm có kiểm soát | Khi quá tải, tắt bớt phần phụ để giữ phần quan trọng |
| authentication / authorization | xác thực / phân quyền | "Bạn có đúng là bạn không?" / "Bạn được làm gì?" |
| digital signature | chữ ký số | Bằng chứng toán học rằng nội dung đến từ đúng người và chưa bị sửa |
| observability | khả năng quan sát (observability) | Hiểu được bên trong hệ thống đang xảy ra gì, qua metrics, logs, traces |
| backup / disaster recovery | sao lưu / khôi phục sau thảm hoạ | Bản lưu riêng để dựng lại hệ thống khi mất mát lớn |
| RPO / RTO | RPO / RTO | Mất tối đa bao nhiêu dữ liệu / bao lâu phải hoạt động lại |
| centralized coordination | điều phối tập trung (centralized coordination) | Mọi yêu cầu phải đi qua một chỗ để được điều phối |
| scale out | scale out | Thêm người/máy làm song song thay vì làm một máy mạnh hơn |
| synchronous communication | giao tiếp đồng bộ (synchronous communication) | Gửi đi rồi đợi trả lời xong mới làm tiếp (không đồng nghĩa với "bị chặn") |

| access token | access token | Thông tin cấp cho ứng dụng để truy cập tài nguyên theo phạm vi và thời hạn được cấp |
| bearer token | bearer token | Token mà bên cầm có thể dùng, không cần chứng minh giữ khoá mật mã đi kèm |
| expiry | expiry (thời hạn) | Thời điểm hoặc khoảng thời gian mà quyền truy cập của token hết hiệu lực |
| OAuth 2.0 | OAuth 2.0 (uỷ quyền có giới hạn) | Khuôn khổ cho ứng dụng nhận quyền truy cập hạn chế; tự nó không xác thực danh tính người dùng cho ứng dụng |
| OpenID Connect | OpenID Connect | Lớp định danh trên OAuth 2.0 để ứng dụng xác minh danh tính người dùng |
| revocation | revocation (rút quyền) | Vô hiệu hoá token hoặc quyền được cấp; việc truyền thông tin thu hồi có thể bị trễ |
| scope | scope (phạm vi) | Phạm vi truy cập được cấp cho ứng dụng |

### Series "Chuyện làng Đình Sinh" — tên và cách gọi EN (thêm từ ds01)

| Tiếng Việt | EN dùng trên video | Ghi chú |
|---|---|---|
| Làng Đình Sinh | Dinh Sinh (village) | Bỏ dấu theo `series/dinh-sinh/publish-notes.md`; tên bản EN của series: *The Village of Dinh Sinh* |
| trưởng làng | village head | Gloss lần đầu cho Cụ Bá |
| Cụ Bá, Bà Hai, Bác Thiết | Cụ Bá, Bà Hai, Bác Thiết | Giữ nguyên tên và dấu; kính ngữ không dịch (chưa chốt cách gloss, xem script.en.md ds01) |
| người đưa tin / đội đưa tin | courier / courier team | Tập 2 dùng cùng từ |
| thời gian chờ (ds01, nghĩa rộng của latency) | waiting time / the wait | Nhãn: `latency = waiting time` |
| số việc xong mỗi giờ (ds01) | jobs done per hour | Đơn vị minh hoạ |

_Thêm thuật ngữ mới theo thứ tự alphabet của cột EN khi danh sách đủ dài._
