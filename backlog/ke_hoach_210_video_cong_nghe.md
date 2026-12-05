# Kế hoạch 210 tập video ngắn về công nghệ

> **Phạm vi:** 7 series × 30 tập = **210 video**. Mục tiêu mỗi video **60–90 giây**, tối đa **100 giây**.  
> **Đối tượng:** Sinh viên IT, lập trình viên mới đi làm và developer muốn củng cố nền tảng.  
> **Nguyên tắc:** Mỗi tập giải quyết một câu hỏi chính, có ví dụ trực quan và đảm bảo chính xác kỹ thuật.  
> **Code ví dụ:** viết bằng **Python** (xem `series/tech-shorts/style.md`).

## 1. Định hướng và cấu trúc

| Thành phần | Thời lượng tham khảo | Mục đích |
|---|---:|---|
| Hook | 0–12 giây | Nêu câu hỏi, tình huống hoặc hiểu lầm gây tò mò |
| Giải thích | 12–67 giây | Trình bày bản chất kỹ thuật bằng ngôn ngữ dễ hiểu |
| Ví dụ / chốt | 67–90 giây | Minh họa, rút ra takeaway |
| Dự phòng | 90–100 giây | Chỉ dùng khi cần; không kéo dài video vô ích |

Mỗi series gồm ba chặng: **10 tập nền tảng**, **10 tập ứng dụng**, **10 tập chuyên sâu hoặc tình huống thực tế**.

## 2. ALG — Algorithms & Data Structures

**Định hướng:** Thuật toán, cấu trúc dữ liệu và tư duy giải quyết vấn đề; làm rõ những khái niệm developer thường dùng nhưng dễ hiểu sai.

### Chặng 1 — Những điều tưởng đơn giản (01–10)

| Tập | Chủ đề / Hook | Ý chính |
|---|---|---|
| 01 | Vì sao `0.1 + 0.2 != 0.3`? | IEEE 754 không biểu diễn chính xác được nhiều phân số thập phân. |
| 02 | Big O thực sự đo cái gì? | Phân biệt độ phức tạp tiệm cận với thời gian chạy thực tế. |
| 03 | Vì sao Binary Search nhanh đến vậy? | Mỗi bước loại bỏ một nửa không gian tìm kiếm. |
| 04 | Array và Linked List: chọn sai sẽ thế nào? | So sánh truy cập, chèn, xóa và locality của bộ nhớ. |
| 05 | Hash Map tìm dữ liệu O(1) bằng cách nào? | Giải thích hash function, bucket và collision; O(1) là **trung bình**, trường hợp xấu để dành cho tập 27. |
| 06 | Vì sao vòng lặp lồng nhau chưa chắc là O(n²)? | Độ phức tạp phụ thuộc tổng số phép toán, không chỉ số vòng lặp. |
| 07 | Stack và Queue có gì đặc biệt? | LIFO và FIFO xuất hiện trong call stack, BFS và xử lý công việc. |
| 08 | Recursion có thể làm chương trình crash? | Mỗi lời gọi đệ quy tiêu tốn stack frame. |
| 09 | Sorting O(n log n) có luôn tốt hơn O(n²)? | Kích thước dữ liệu và constant factor cũng quan trọng. |
| 10 | Vì sao không nên dùng số thực để tính tiền? | Sai số nhị phân khiến decimal hoặc integer minor units phù hợp hơn. |

### Chặng 2 — Thuật toán trong đời thực (11–20)

| Tập | Chủ đề / Hook | Ý chính |
|---|---|---|
| 11 | Ứng dụng bản đồ tìm đường ngắn nhất thế nào? | Giới thiệu Dijkstra và A* qua bài toán đường đi; **không** khẳng định sản phẩm thương mại nào dùng thuật toán gì. |
| 12 | Autocomplete tìm từ nhanh bằng cách nào? | Trie hỗ trợ tìm kiếm theo tiền tố. |
| 13 | Tìm phần tử trùng trong 1 triệu bản ghi | Dùng Set để đánh đổi bộ nhớ lấy tốc độ. |
| 14 | Two Pointers giúp giảm vòng lặp ra sao? | Tận dụng thứ tự dữ liệu để tránh so sánh dư thừa. |
| 15 | Sliding Window: tối ưu một bài toán O(n²) | Duy trì trạng thái của cửa sổ thay vì tính lại. |
| 16 | LRU Cache biết xóa phần tử nào? | Kết hợp Hash Map và Doubly Linked List. |
| 17 | Vì sao nhiều database dùng B-Tree cho index? | Cấu trúc nhiều nhánh giúp giảm số lần truy cập trang dữ liệu; nhiều engine dùng biến thể **B+Tree** — chỉ nêu tên engine khi có tài liệu chính thức. |
| 18 | Bloom Filter trả lời nhanh nhưng có thể sai? | Chấp nhận false positive để tiết kiệm bộ nhớ. |
| 19 | Heap giúp lấy Top K nhanh như thế nào? | Không cần sắp xếp toàn bộ dữ liệu. |
| 20 | Consistent Hashing giúp phân phối dữ liệu ra sao? | Giảm lượng dữ liệu phải di chuyển khi thay đổi số node. |

### Chặng 3 — Tư duy thuật toán nâng cao (21–30)

| Tập | Chủ đề / Hook | Ý chính |
|---|---|---|
| 21 | Greedy: chọn tốt nhất hiện tại có luôn đúng? | Greedy chỉ tối ưu toàn cục khi bài toán có tính chất phù hợp. |
| 22 | Dynamic Programming có thực sự khó? | Lưu lời giải bài toán con để tránh tính toán lặp lại. |
| 23 | BFS và DFS khác nhau ở đâu? | So sánh thứ tự duyệt, bộ nhớ và ứng dụng. |
| 24 | Topological Sort dùng để làm gì? | Sắp xếp các công việc có quan hệ phụ thuộc. |
| 25 | Union-Find giải quyết bài toán gì? | Quản lý nhóm liên thông hiệu quả. |
| 26 | Khi nào dùng Bit Manipulation? | Bitmask có thể biểu diễn tập trạng thái gọn nhẹ. |
| 27 | Vì sao Hash Table có thể chậm thành O(n)? | Collision và chiến lược xử lý quyết định hiệu năng. |
| 28 | O(1) có chắc nhanh hơn O(log n)? | Cache locality và constant factor có thể đảo ngược kết quả; số trên màn hình phải **tự đo**, lưu code + môi trường ở `research/code/`. |
| 29 | Thuật toán nhanh nhưng tốn RAM: có đáng không? | Time–space trade-off là quyết định thiết kế thực tế. |
| 30 | Vì sao benchmark thuật toán dễ đánh lừa bạn? | Warm-up, dữ liệu thử và môi trường chạy ảnh hưởng kết quả; demo bằng benchmark **tự chạy**, ghi rõ máy và phiên bản. |

## 3. SYS — System Design & Architecture

**Định hướng:** Kiến trúc hệ thống, các trade-off và thời điểm nên/không nên áp dụng một giải pháp.

### Chặng 1 — Nền tảng System Design (01–10)

| Tập | Chủ đề / Hook | Ý chính |
|---|---|---|
| 01 | Khi nào KHÔNG nên dùng Microservices? | Chi phí vận hành hệ phân tán có thể lớn hơn lợi ích. |
| 02 | Monolith có thực sự lỗi thời? | Modular Monolith vẫn là lựa chọn tốt cho nhiều sản phẩm. |
| 03 | Load Balancer phân phối request thế nào? | Round Robin, Least Connections và health check. |
| 04 | Scale Up hay Scale Out? | So sánh nâng cấu hình máy với tăng số lượng máy. |
| 05 | Vì sao hệ thống cần Cache? | Giảm latency và tải lên nguồn dữ liệu chính. |
| 06 | Cache có thể khiến dữ liệu sai? | Cache invalidation và consistency là bài toán khó. |
| 07 | Database Replication để làm gì? | Tăng khả năng đọc và dự phòng nhưng phát sinh replication lag. |
| 08 | Sharding khác Partitioning thế nào? | Phân biệt phân vùng logic với phân phối dữ liệu qua nhiều node. |
| 09 | Message Queue giải quyết vấn đề gì? | Tách producer và consumer để xử lý bất đồng bộ. |
| 10 | API Gateway có thực sự cần thiết? | Tập trung routing và chính sách chung nhưng tăng độ phức tạp. |

### Chặng 2 — Hệ thống phân tán (11–20)

| Tập | Chủ đề / Hook | Ý chính |
|---|---|---|
| 11 | CAP Theorem thực sự nói gì? | Khi xảy ra network partition, hệ thống phải cân nhắc availability và consistency. |
| 12 | Strong và Eventual Consistency khác nhau ra sao? | Dữ liệu có thể chưa đồng nhất ngay giữa các replica. |
| 13 | Vì sao một request có thể được xử lý hai lần? | Retry và cơ chế at-least-once tạo ra duplicate. |
| 14 | Idempotency Key cứu hệ thống thanh toán thế nào? | Chống thực hiện trùng tác vụ khi client gửi lại request. |
| 15 | Circuit Breaker hoạt động ra sao? | Ngừng gọi tạm thời một dependency đang lỗi. |
| 16 | Rate Limiting bảo vệ API như thế nào? | Token Bucket và Sliding Window giới hạn lưu lượng. |
| 17 | Vì sao Distributed Lock không đơn giản? | Lease hết hạn và fencing token ảnh hưởng tính đúng đắn. |
| 18 | Saga Pattern thay thế transaction phân tán thế nào? | Phối hợp nhiều bước và thực hiện compensating action. |
| 19 | CQRS có đáng để triển khai? | Tách mô hình đọc và ghi khi lợi ích vượt chi phí đồng bộ. |
| 20 | Event Sourcing có phải lưu mọi sự kiện? | Trạng thái được tái dựng từ chuỗi sự kiện đã ghi. |

### Chặng 3 — Thiết kế hệ thống thực tế (21–30)

| Tập | Chủ đề / Hook | Ý chính |
|---|---|---|
| 21 | Thiết kế URL Shortener trong 90 giây | ID generation, redirect và database lookup. |
| 22 | Thiết kế hệ thống chat realtime | WebSocket, presence và message delivery. |
| 23 | Thiết kế hệ thống Notification | Queue, retry, deduplication và kênh gửi. |
| 24 | Thiết kế hệ thống Upload File lớn | Multipart upload và object storage. |
| 25 | Thiết kế hệ thống Flash Sale | Admission control, inventory reservation và chống oversell. |
| 26 | Vì sao CDN làm website nhanh hơn? | Đưa nội dung đến edge server gần người dùng. |
| 27 | Zero-Downtime Deployment hoạt động thế nào? | Rolling deployment, readiness check và rollback. |
| 28 | Multi-region có thực sự cần thiết? | Độ trễ và khả năng chịu lỗi đổi lấy chi phí và độ phức tạp. |
| 29 | Khi nào nên tách database khỏi ứng dụng? | Đánh giá tài nguyên, khả năng mở rộng và vận hành độc lập. |
| 30 | Thiết kế hệ thống chịu được một server chết | Redundancy, health checks và loại bỏ single point of failure. |

## 4. SEC — Security for Developers

**Định hướng:** Giải thích lỗ hổng, nguyên nhân và cách phòng tránh; chỉ dùng ví dụ an toàn trong môi trường demo.

### Chặng 1 — Lỗ hổng phổ biến (01–10)

| Tập | Chủ đề / Hook | Ý chính |
|---|---|---|
| 01 | SQL Injection xảy ra như thế nào? | Prepared statement tách dữ liệu khỏi cấu trúc câu SQL. |
| 02 | XSS: vì sao một đoạn text có thể nguy hiểm? | Nội dung không tin cậy có thể bị trình duyệt diễn giải thành mã. |
| 03 | CSRF: bị lợi dụng khi đang đăng nhập | Trình duyệt tự gửi credential trong request không mong muốn. |
| 04 | Authentication khác Authorization thế nào? | Biết người dùng là ai không đồng nghĩa họ được phép truy cập. |
| 05 | Vì sao không được lưu password dạng plain text? | Password hashing chậm và có salt giúp giảm rủi ro lộ mật khẩu. |
| 06 | Hashing và Encryption có giống nhau? | Hash một chiều, mã hóa có thể giải mã bằng khóa. |
| 07 | JWT có thực sự an toàn? | Token cần được xác minh signature, claim và thời hạn. |
| 08 | HTTPS có bảo vệ mọi thứ? | TLS bảo vệ dữ liệu trên đường truyền, không sửa lỗi ứng dụng. |
| 09 | CORS có phải cơ chế bảo mật API? | CORS chủ yếu kiểm soát việc đọc response bởi JavaScript trên trình duyệt. |
| 10 | Vì sao không nên để API Key trong frontend? | Mã và request phía client có thể bị quan sát. |

### Chặng 2 — Bảo mật API và hệ thống (11–20)

| Tập | Chủ đề / Hook | Ý chính |
|---|---|---|
| 11 | IDOR: đổi ID là xem được dữ liệu người khác? | Kiểm tra quyền ở từng object, không chỉ ở endpoint. |
| 12 | SSRF nguy hiểm như thế nào? | Server bị lợi dụng để truy cập tài nguyên không được phép. |
| 13 | Path Traversal là gì? | Đường dẫn đầu vào có thể vượt ra ngoài thư mục dự kiến. |
| 14 | File Upload có thể thành lỗ hổng? | Kiểm tra loại file, nội dung, kích thước và nơi lưu. |
| 15 | Brute Force khác Credential Stuffing thế nào? | Phân biệt đoán mật khẩu với tái sử dụng credential bị lộ. |
| 16 | Rate Limit có ngăn được tấn công? | Giảm một số kiểu lạm dụng nhưng không thay thế xác thực. |
| 17 | Refresh Token bị đánh cắp thì sao? | Rotation và phát hiện reuse giúp giảm thiệt hại. |
| 18 | Cookie HttpOnly và Secure để làm gì? | Giảm nguy cơ JavaScript đọc cookie và truyền qua kết nối không mã hóa. |
| 19 | Secret trong Git nguy hiểm đến mức nào? | Xóa commit không đủ; cần thu hồi và thay thế secret. |
| 20 | Dependency độc hại xâm nhập dự án ra sao? | Supply-chain attack khai thác niềm tin vào thư viện bên thứ ba; chỉ ở mức cơ chế và phòng thủ, **không** nêu tên package/CVE thật nếu chưa kiểm chứng. |

### Chặng 3 — Security Engineering (21–30)

| Tập | Chủ đề / Hook | Ý chính |
|---|---|---|
| 21 | Zero Trust nghĩa là gì? | Không mặc định tin tưởng chỉ vì request đến từ mạng nội bộ. |
| 22 | Principle of Least Privilege | Mỗi tài khoản và dịch vụ chỉ nhận quyền cần thiết. |
| 23 | Vì sao cần MFA? | Bổ sung yếu tố xác thực khi mật khẩu bị lộ. |
| 24 | Password Reset có thể là điểm yếu? | Token đặt lại mật khẩu cần ngẫu nhiên, ngắn hạn và dùng một lần. |
| 25 | Timing Attack là gì? | Thời gian phản hồi có thể làm rò rỉ thông tin bí mật; demo chỉ là so sánh chuỗi trên máy local, cách phòng là so sánh constant-time. |
| 26 | SQL Injection đã hết thời? | ORM giảm rủi ro nhưng raw query không an toàn vẫn có thể gây lỗi. |
| 27 | Logging có thể làm lộ dữ liệu? | Không nên ghi password, token và dữ liệu nhạy cảm vào log. |
| 28 | Security Header nào developer nên biết? | CSP, HSTS và các header hỗ trợ giảm bề mặt tấn công. |
| 29 | Threat Modeling trong 90 giây | Xác định tài sản, luồng dữ liệu, điểm tin cậy và mối đe dọa. |
| 30 | Checklist bảo mật trước khi deploy | Tổng hợp auth, validation, secrets, dependency và monitoring. |

## 5. SWE — Software Engineering & Clean Code

**Định hướng:** Code thực chiến; ưu tiên code-in-60s, bad code vs good code, debugging và lỗi production.

### Chặng 1 — Code tưởng đúng nhưng có vấn đề (01–10)

| Tập | Chủ đề / Hook | Ý chính |
|---|---|---|
| 01 | Gọi API không có timeout nguy hiểm thế nào? | Request có thể chờ quá lâu, làm cạn tài nguyên và gây lỗi dây chuyền. |
| 02 | Vì sao không nên `except` rồi bỏ qua exception? | Nuốt lỗi khiến hệ thống khó phát hiện và chẩn đoán sự cố. |
| 03 | `None`, chuỗi rỗng và giá trị falsy | Phân biệt giá trị vắng mặt với dữ liệu rỗng; `if not x` gộp cả hai nên dễ xử lý sai. |
| 04 | Magic Number khiến code khó bảo trì ra sao? | Đặt tên cho hằng số giúp làm rõ ý nghĩa nghiệp vụ. |
| 05 | Vì sao function 200 dòng khó bảo trì? | Quá nhiều trách nhiệm làm tăng chi phí đọc, sửa và test. |
| 06 | Early Return giúp code dễ đọc thế nào? | Guard clause giảm nesting và làm rõ điều kiện lỗi. |
| 07 | DRY có phải lúc nào cũng đúng? | Trừu tượng hóa quá sớm có thể tạo coupling không cần thiết. |
| 08 | Vì sao không nên lạm dụng `try-except`? | Bắt lỗi ở tầng phù hợp để có ngữ cảnh xử lý. |
| 09 | Hardcode Configuration gây vấn đề gì? | Tách cấu hình khỏi code để hỗ trợ nhiều môi trường. |
| 10 | Vì sao không nên log mọi thứ? | Log quá nhiều gây tốn tài nguyên và che khuất tín hiệu quan trọng. |

### Chặng 2 — Kỹ thuật viết code production (11–20)

| Tập | Chủ đề / Hook | Ý chính |
|---|---|---|
| 11 | Retry đúng cách: Exponential Backoff | Giãn thời gian thử lại và thêm jitter để tránh dồn tải. |
| 12 | Debounce và Throttle khác nhau thế nào? | Kiểm soát tần suất xử lý event theo hai cách khác nhau. |
| 13 | Race Condition xuất hiện ở đâu? | Các thao tác đồng thời có thể làm kết quả phụ thuộc thứ tự thực thi. |
| 14 | N+1 Query âm thầm làm API chậm | Nhiều truy vấn phát sinh từ một thao tác lấy dữ liệu. |
| 15 | Memory Leak trong ứng dụng | Object còn reference khiến bộ nhớ không được thu hồi. |
| 16 | Unit Test và Integration Test | Mỗi loại kiểm tra một phạm vi và loại rủi ro khác nhau. |
| 17 | Mock quá nhiều có thể làm test vô nghĩa | Test implementation detail dễ vỡ khi refactor. |
| 18 | Vì sao nên dùng Static Analysis? | Phát hiện một số lỗi trước runtime. |
| 19 | Feature Flag giúp deploy an toàn thế nào? | Tách thời điểm triển khai code khỏi thời điểm bật tính năng. |
| 20 | Graceful Shutdown là gì? | Dừng nhận việc mới và hoàn thành công việc đang xử lý. |

### Chặng 3 — Engineering Practices (21–30)

| Tập | Chủ đề / Hook | Ý chính |
|---|---|---|
| 21 | Clean Code không phải code ngắn nhất | Ưu tiên tính rõ ràng và khả năng thay đổi. |
| 22 | SOLID có cần áp dụng mọi nơi? | Nguyên tắc thiết kế là công cụ, không phải luật tuyệt đối. |
| 23 | Dependency Injection giải quyết điều gì? | Giảm coupling và hỗ trợ thay thế dependency. |
| 24 | Code Review tốt nên nhìn vào đâu? | Kiểm tra tính đúng đắn, rủi ro và khả năng bảo trì. |
| 25 | Refactoring khác Rewrite thế nào? | Refactor giữ nguyên hành vi quan sát được, rewrite có phạm vi lớn hơn. |
| 26 | Technical Debt có luôn xấu? | Nợ kỹ thuật có thể là đánh đổi có chủ đích nhưng cần quản lý. |
| 27 | Semantic Versioning có ý nghĩa gì? | Major, Minor, Patch truyền đạt mức thay đổi tương thích. |
| 28 | Vì sao CI Pipeline thường thất bại? | Flaky test, môi trường không ổn định và dependency bên ngoài. |
| 29 | Observability khác Monitoring thế nào? | Metrics, logs và traces hỗ trợ tìm nguyên nhân sự cố. |
| 30 | Làm thế nào biết code đã sẵn sàng production? | Đánh giá test, rollback, bảo mật, hiệu năng và khả năng quan sát. |

## 6. IT — Computer Science & Internet Fundamentals

**Định hướng:** Kiến thức nền tảng về máy tính, mạng, hệ điều hành và Internet; phù hợp học tập, phỏng vấn và công việc.

### Chặng 1 — Internet hoạt động thế nào? (01–10)

| Tập | Chủ đề / Hook | Ý chính |
|---|---|---|
| 01 | Gõ URL rồi Enter: chuyện gì xảy ra? | DNS, kết nối mạng, TLS, HTTP và browser rendering. |
| 02 | DNS là gì và vì sao cần nó? | Chuyển tên miền thành thông tin địa chỉ cần thiết để kết nối. |
| 03 | TCP 3-Way Handshake trong 60 giây | SYN, SYN-ACK và ACK thiết lập kết nối TCP. |
| 04 | TCP và UDP khác nhau thế nào? | So sánh cơ chế đảm bảo truyền dữ liệu và chi phí giao thức. |
| 05 | HTTP và HTTPS khác gì nhau? | HTTPS sử dụng TLS để bảo vệ trao đổi HTTP. |
| 06 | HTTP Status Code 200, 301, 404, 500 | Hiểu các nhóm phản hồi và ý nghĩa thực tế. |
| 07 | REST API có phải chỉ là JSON? | REST là phong cách kiến trúc với các ràng buộc cụ thể. |
| 08 | Cookie, Session và Local Storage | Phân biệt cơ chế lưu trạng thái và dữ liệu phía trình duyệt. |
| 09 | IP Address và Domain khác nhau? | Địa chỉ mạng khác với tên định danh dễ nhớ. |
| 10 | Vì sao Ping thấp nhưng website vẫn chậm? | Latency tổng còn phụ thuộc DNS, server, tải tài nguyên và rendering. |

### Chặng 2 — Hệ điều hành và phần cứng (11–20)

| Tập | Chủ đề / Hook | Ý chính |
|---|---|---|
| 11 | Process và Thread khác nhau thế nào? | Process có không gian tài nguyên riêng, thread chia sẻ tài nguyên trong process. |
| 12 | RAM và SSD khác nhau ra sao? | So sánh tốc độ, tính bền vững và vai trò lưu trữ. |
| 13 | Virtual Memory hoạt động thế nào? | Hệ điều hành ánh xạ địa chỉ ảo sang bộ nhớ vật lý. |
| 14 | Context Switching có tốn chi phí? | Chuyển ngữ cảnh làm phát sinh overhead. |
| 15 | Deadlock xảy ra khi nào? | Các tiến trình chờ tài nguyên của nhau và không thể tiến tiếp. |
| 16 | Mutex và Semaphore khác nhau? | Hai cơ chế đồng bộ có mô hình sử dụng khác nhau. |
| 17 | CPU Cache nhanh đến mức nào? | Locality và phân cấp bộ nhớ ảnh hưởng hiệu năng; độ trễ khác nhau theo từng CPU — nói theo **bậc độ lớn** có nguồn hoặc tự đo, không dùng một bảng số "chuẩn". |
| 18 | 32-bit và 64-bit có nghĩa gì? | Khác biệt về kiến trúc thanh ghi, địa chỉ và môi trường thực thi. |
| 19 | Garbage Collection hoạt động thế nào? | Runtime phát hiện và thu hồi các object không còn reachable. |
| 20 | Compiler và Interpreter khác nhau? | So sánh cách biên dịch, diễn giải và các mô hình kết hợp. |

### Chặng 3 — Kiến thức hạ tầng hiện đại (21–30)

| Tập | Chủ đề / Hook | Ý chính |
|---|---|---|
| 21 | Docker khác Virtual Machine thế nào? | Container chia sẻ kernel, VM ảo hóa phần cứng. |
| 22 | Kubernetes giải quyết bài toán gì? | Điều phối workload, networking và trạng thái mong muốn. |
| 23 | Reverse Proxy là gì? | Nhận request thay cho backend và thực hiện routing. |
| 24 | Firewall bảo vệ hệ thống thế nào? | Lọc lưu lượng dựa trên các quy tắc. |
| 25 | VPN thực sự làm gì? | Tạo đường hầm kết nối bảo vệ lưu lượng giữa các điểm. |
| 26 | IPv4 và IPv6 khác nhau ra sao? | Không gian địa chỉ và một số đặc điểm giao thức. |
| 27 | WebSocket khác HTTP thế nào? | Kết nối hai chiều lâu dài so với mô hình request–response thông thường. |
| 28 | HTTP/2 và HTTP/3 cải thiện điều gì? | Multiplexing và QUIC giải quyết các hạn chế truyền tải. |
| 29 | Vì sao đồng hồ server phải chính xác? | Clock drift ảnh hưởng log, token và hệ thống phân tán. |
| 30 | Linux File Permission trong 90 giây | User, group, others và quyền read, write, execute. |

## 7. AI — Artificial Intelligence for Developers

**Định hướng:** AI, LLM, RAG và ứng dụng thực tế; giải thích cả khả năng lẫn giới hạn khi xây dựng sản phẩm.

### Chặng 1 — Hiểu đúng về AI (01–10)

| Tập | Chủ đề / Hook | Ý chính |
|---|---|---|
| 01 | RAG là gì? Tra sách trước khi trả lời | Kết hợp truy xuất tài liệu với mô hình tạo câu trả lời. |
| 02 | LLM tạo câu trả lời như thế nào? | Mô hình học quy luật từ dữ liệu và tạo đầu ra theo ngữ cảnh; "có hiểu hay không" là tranh luận mở — nếu nhắc thì đánh dấu là quan điểm. |
| 03 | Token là gì và vì sao API AI thường tính phí theo token? | Văn bản được chia thành đơn vị xử lý ảnh hưởng chi phí và giới hạn ngữ cảnh. |
| 04 | Context Window là gì? | Giới hạn lượng thông tin mô hình có thể xử lý trong một lượt. |
| 05 | Temperature làm AI sáng tạo hơn thế nào? | Điều chỉnh độ ngẫu nhiên khi lấy mẫu token. |
| 06 | Hallucination: vì sao AI trả lời sai rất tự tin? | Mô hình có thể tạo câu trả lời hợp lý về ngôn ngữ nhưng sai sự thật. |
| 07 | Embedding là gì? | Biểu diễn dữ liệu bằng vector để so sánh ngữ nghĩa. |
| 08 | Vector Database khác database thường? | Tối ưu truy vấn tương đồng vector và lọc dữ liệu liên quan. |
| 09 | Prompt Engineering có thực sự quan trọng? | Cấu trúc chỉ dẫn và ngữ cảnh ảnh hưởng chất lượng đầu ra. |
| 10 | Fine-tuning khác RAG thế nào? | Một bên điều chỉnh hành vi mô hình, một bên cung cấp thông tin khi truy vấn. |

### Chặng 2 — Xây dựng ứng dụng AI (11–20)

| Tập | Chủ đề / Hook | Ý chính |
|---|---|---|
| 11 | AI Agent khác Chatbot thế nào? | Agent có thể lập kế hoạch và sử dụng công cụ theo vòng lặp. |
| 12 | Function Calling hoạt động ra sao? | Mô hình đề xuất lời gọi công cụ, ứng dụng thực thi và trả kết quả. |
| 13 | Vì sao RAG vẫn trả lời sai? | Retrieval kém, chunking sai hoặc mô hình diễn giải không đúng. |
| 14 | Chunking tài liệu thế nào cho tốt? | Kích thước và ranh giới chunk ảnh hưởng khả năng truy xuất. |
| 15 | Semantic Search khác Keyword Search? | Tìm theo ý nghĩa thay vì chỉ khớp từ khóa. |
| 16 | Hybrid Search có lợi ích gì? | Kết hợp lexical search và vector search. |
| 17 | Reranking giúp RAG chính xác hơn? | Sắp xếp lại tài liệu đã truy xuất theo mức độ liên quan. |
| 18 | Structured Output giải quyết điều gì? | Giúp ứng dụng nhận dữ liệu có cấu trúc và dễ kiểm tra hơn. |
| 19 | Vì sao cần AI Evaluation? | Đo chất lượng thay vì chỉ đánh giá bằng cảm giác. |
| 20 | Cache kết quả AI có an toàn không? | Cân nhắc tính đúng, tính riêng tư và độ mới của kết quả. |

### Chặng 3 — AI Engineering nâng cao (21–30)

| Tập | Chủ đề / Hook | Ý chính |
|---|---|---|
| 21 | Prompt Injection là gì? | Nội dung không tin cậy có thể cố điều khiển hành vi mô hình. |
| 22 | AI Agent có thể mắc vòng lặp vô hạn? | Cần giới hạn bước, chi phí và thời gian thực thi. |
| 23 | Vì sao AI cần Human-in-the-loop? | Hành động rủi ro cao cần cơ chế phê duyệt và giám sát. |
| 24 | Model nhỏ có thể tốt hơn model lớn? | Chọn mô hình theo độ chính xác, latency, chi phí và nhiệm vụ. |
| 25 | Quantization giúp chạy AI nhẹ hơn thế nào? | Giảm độ chính xác số học để tiết kiệm bộ nhớ và tài nguyên. |
| 26 | AI Streaming hoạt động ra sao? | Trả từng phần kết quả để giảm thời gian chờ cảm nhận. |
| 27 | LLM Observability cần theo dõi gì? | Token, latency, chi phí, lỗi và chất lượng đầu ra. |
| 28 | Vì sao không nên tin 100% JSON do AI tạo? | Schema validation và kiểm tra nghiệp vụ vẫn cần thiết. |
| 29 | Xây dựng AI Assistant đọc tài liệu nội bộ | Quy trình ingestion, retrieval, generation và kiểm soát quyền. |
| 30 | Khi nào KHÔNG nên dùng AI? | Những tác vụ deterministic có thể phù hợp hơn với logic thông thường. |

## 8. EXP — Engineering Incident Stories

**Định hướng:** Kể chuyện theo cấu trúc **Sự cố → Triệu chứng → Nguyên nhân → Bài học**. Các tình huống dưới đây là **giả định hoặc tổng hợp từ kiểu sự cố phổ biến**, không được kể như sự kiện có thật khi chưa xác minh nguồn.

### Chặng 1 — Những lỗi nhỏ gây hậu quả lớn (01–10)

| Tập | Chủ đề / Hook | Ý chính |
|---|---|---|
| 01 | Một dòng retry khiến hệ thống sập dây chuyền | Retry không giới hạn khuếch đại lưu lượng lên dịch vụ đang lỗi. |
| 02 | Quên timeout, toàn bộ request bị treo | Dependency chậm làm cạn connection pool. |
| 03 | Một câu query khiến database quá tải | Truy vấn thiếu index gây full scan trên dữ liệu lớn. |
| 04 | Deploy thứ Sáu và mất cả cuối tuần | Thiếu rollback và kiểm thử trước triển khai. |
| 05 | Một cache key sai khiến người dùng thấy nhầm dữ liệu | Cache không phân tách đúng ngữ cảnh người dùng. |
| 06 | Một log debug làm đầy ổ cứng | Log tăng không kiểm soát khiến hệ thống hết dung lượng. |
| 07 | Cron Job chạy hai lần và gửi email hàng loạt | Job thiếu cơ chế idempotency. |
| 08 | Quên đóng connection khiến API ngừng hoạt động | Connection leak làm cạn tài nguyên. |
| 09 | Một config sai làm toàn bộ server lỗi | Cấu hình không được kiểm tra trước khi rollout. |
| 10 | Một API bên thứ ba chậm kéo sập cả hệ thống | Thiếu timeout, bulkhead và cơ chế fallback. |

### Chặng 2 — Sự cố hệ thống phân tán (11–20)

| Tập | Chủ đề / Hook | Ý chính |
|---|---|---|
| 11 | Người dùng bị trừ tiền hai lần | Retry thanh toán thiếu idempotency key. |
| 12 | Database replica trả dữ liệu cũ | Replication lag gây read-after-write inconsistency. |
| 13 | Cache Stampede làm database sập | Nhiều request đồng thời tái tạo dữ liệu vừa hết hạn. |
| 14 | Flash Sale bán vượt số lượng tồn kho | Race condition trong kiểm tra và cập nhật tồn kho. |
| 15 | Message Queue xử lý trùng đơn hàng | At-least-once delivery cần consumer idempotent. |
| 16 | Một service chết khiến 10 service khác chậm theo | Cascading failure do dependency và tài nguyên chung. |
| 17 | Một deploy khiến CPU tăng 100% | Thay đổi thuật toán hoặc vòng lặp gây tăng tải CPU. |
| 18 | Autoscaling không cứu được hệ thống | Bottleneck nằm ở database hoặc dependency dùng chung. |
| 19 | Dữ liệu biến mất sau khi failover | Cơ chế replication và durability chưa đáp ứng kỳ vọng. |
| 20 | Hệ thống báo healthy nhưng người dùng vẫn lỗi | Health check không phản ánh luồng nghiệp vụ thực tế. |

### Chặng 3 — Bài học của Engineering Team (21–30)

| Tập | Chủ đề / Hook | Ý chính |
|---|---|---|
| 21 | Một migration khiến ứng dụng ngừng chạy | Schema change không tương thích với phiên bản ứng dụng cũ. |
| 22 | Test đều xanh nhưng production vẫn lỗi | Môi trường test không đại diện cho điều kiện thực tế. |
| 23 | Feature Flag bật nhầm cho toàn bộ người dùng | Thiếu kiểm soát phạm vi và quy trình rollout. |
| 24 | Một dependency update gây sự cố | Thay đổi thư viện có thể tạo breaking change. |
| 25 | Monitoring không phát hiện outage | Alert chỉ theo dõi hạ tầng mà bỏ qua chỉ số người dùng. |
| 26 | Một lỗi timezone làm sai dữ liệu báo cáo | Xử lý thời gian không nhất quán giữa các thành phần. |
| 27 | Một secret bị lộ trong log | Thiếu redaction và kiểm soát dữ liệu nhạy cảm. |
| 28 | Rollback nhưng hệ thống vẫn không phục hồi | Database migration hoặc state change không thể đảo ngược đơn giản. |
| 29 | Postmortem không phải để tìm người có lỗi | Phân tích nguyên nhân hệ thống và cải thiện biện pháp phòng ngừa. |
| 30 | 5 bài học sau 30 tình huống production | Tổng kết timeout, idempotency, observability, rollback và kiểm soát thay đổi. |

## 9. Lịch đăng đề xuất

**Chiến lược:** Luân phiên các series thay vì đăng hết 30 tập của một series trước khi chuyển series khác.

| Ngày | Series | Định dạng chính |
|---|---|---|
| Thứ 2 | ALG | Giải thích bằng hình ảnh, animation |
| Thứ 3 | SYS | Trade-off, sơ đồ kiến trúc |
| Thứ 4 | SEC | Mô phỏng lỗ hổng và cách phòng tránh |
| Thứ 5 | SWE | Code before/after, demo |
| Thứ 6 | IT | Giải thích luồng hoạt động |
| Thứ 7 | AI | Ví dụ thực tế, demo AI |
| Chủ nhật | EXP | Kể chuyện sự cố, rút kinh nghiệm |

**Quy mô:** 210 video / 7 video mỗi tuần = **30 tuần**, tương đương khoảng **7 tháng** nếu đăng đều và không nghỉ.

## 10. Mẫu triển khai kịch bản cho từng tập

Khi sản xuất, mỗi ý tưởng nên được phát triển thành một hồ sơ kịch bản gồm:

1. **Hook:** Một câu gây tò mò trong 3–8 giây đầu.
2. **Voice-over:** Lời thoại hoàn chỉnh, thường khoảng 150–210 từ tiếng Việt tùy tốc độ đọc.
3. **Visual:** Hình ảnh, animation, sơ đồ hoặc đoạn code cần xuất hiện.
4. **Demo:** Ví dụ thực tế hoặc tình huống minh họa.
5. **Takeaway:** Một thông điệp kỹ thuật chính xác, dễ nhớ.
6. **Metadata:** Tiêu đề, caption, hashtag và mã series/tập.

### Template Markdown cho một tập

```markdown
# [SERIES]-[SỐ TẬP] — [TIÊU ĐỀ]

- Thời lượng mục tiêu: 60–90 giây (tối đa 100 giây)
- Format: explainer / trade-off / code-in-60s / incident-story
- Đối tượng: ...
- Ý chính: ...

## Hook (0–8s)
[Lời thoại mở đầu]

## Giải thích (8–65s)
[Lời thoại chính; 1–2 luận điểm]

## Ví dụ / Demo (65–85s)
[Minh họa, đoạn code hoặc tình huống]

## Takeaway (85–95s)
[Câu kết ngắn, dễ nhớ]

## Hướng dẫn dựng hình
| Thời gian | Voice-over | Visual / On-screen text |
|---|---|---|
| 0–8s | ... | ... |
| 8–30s | ... | ... |
| 30–65s | ... | ... |
| 65–95s | ... | ... |

## Metadata
- Caption: ...
- Hashtag: ...
- Nguồn tham khảo / ghi chú xác minh: ...
```

## 11. Nguyên tắc biên tập

- **Một video, một câu hỏi chính.** Không cố nhồi mọi khía cạnh của một chủ đề lớn vào 90 giây.
- **Chính xác hơn giật gân.** Hook có thể tạo tò mò nhưng phần giải thích phải làm rõ điều kiện và ngoại lệ.
- **Ưu tiên ví dụ có thể hình dung ngay.** Với SWE/SEC nên có code; SYS/IT dùng sơ đồ; ALG/AI dùng mô phỏng; EXP dùng timeline sự cố.
- **Tách tập khi cần.** CAP Theorem, OAuth/JWT, Kubernetes, RAG... có thể mở rộng thành các tập chuyên sâu về sau.
- **Phân biệt chuyện giả định và sự kiện có thật.** Đặc biệt với series EXP, cần ghi rõ tình huống mô phỏng/tổng hợp hoặc dẫn nguồn cho incident thực tế.
- **Đánh giá trước khi phát hành.** Kiểm tra tính đúng đắn kỹ thuật, độ dài voice-over, tính dễ hiểu và tính khả thi của visual.

## 12. Lịch sử chỉnh sửa

- **2026-11-27** — Sửa các tập dễ sai về kỹ thuật hoặc khó kiểm chứng: ALG-05 (O(1) trung bình), ALG-11 (bỏ tên sản phẩm cụ thể), ALG-17 (B+Tree), ALG-28/30 (số liệu tự đo), SEC-20/25 (giới hạn ở mức phòng thủ), IT-17 (không dùng bảng số "chuẩn"), AI-02 (bỏ câu hỏi triết học khỏi hook), AI-03 (không phải mọi AI đều tính phí theo token). Đổi code ví dụ sang Python: ALG-01 (`!=`), SWE-02/08 (`except`), SWE-03 (`None`, chuỗi rỗng, falsy). Topic và research có sẵn của từng tập: `research-library/topic-map.md`.

---

**Trạng thái tài liệu:** Đây là **content plan 210 ý tưởng**, chưa phải 210 kịch bản lời thoại hoàn chỉnh. Bước tiếp theo: triển khai theo từng nhóm 5–10 tập hoặc toàn bộ 30 tập của một series, với voice-over và storyboard chi tiết.
