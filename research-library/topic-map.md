# Bản đồ chủ đề — 210 tập ↔ research

> Mỗi tập của `backlog/ke_hoach_210_video_cong_nghe.md` được gắn một **topic** (= tên file trong `topics/`).
> Cột *Research có sẵn*: tập Đình Sinh đã đọc nguồn cho khái niệm này (`~` = chỉ liên quan một phần). Đó là chỗ bắt đầu, **không phải** nguồn đã đủ cho tập mới.
> Trạng thái: `—` chưa research · `◐` có research liên quan ở tập khác · `●` đã có `topics/<topic>.md`. Cập nhật cột này mỗi khi research xong một tập.
> Nhiều tập dùng chung một topic (vd. ALG-05/27, SEC-01/26, SYS-14/EXP-07/EXP-11) — research một lần, mỗi tập chỉ bổ sung phần riêng.

## ALG

| Tập | Chủ đề | Topic | Research có sẵn | Trạng thái |
|---|---|---|---|---|
| ALG-01 | Vì sao `0.1 + 0.2 != 0.3`? | `floating-point-ieee754` |  | — |
| ALG-02 | Big O thực sự đo cái gì? | `big-o` | [alg02](topics/big-o.md) | ● |
| ALG-03 | Vì sao Binary Search nhanh đến vậy? | `binary-search` | [alg03](topics/binary-search.md) | ● |
| ALG-04 | Array và Linked List: chọn sai sẽ thế nào? | `array-vs-linked-list` | [alg04](topics/array-vs-linked-list.md) | ● |
| ALG-05 | Hash Map tìm dữ liệu O(1) bằng cách nào? | `hash-table` | [alg05](topics/hash-table.md) | ● |
| ALG-06 | Vì sao vòng lặp lồng nhau chưa chắc là O(n²)? | `complexity-analysis` | [alg06](topics/complexity-analysis.md) | ● |
| ALG-07 | Stack và Queue có gì đặc biệt? | `stack-queue` | [alg07](topics/stack-queue.md), [ds04~][ds04] | ● |
| ALG-08 | Recursion có thể làm chương trình crash? | `recursion-call-stack` | [alg08](topics/recursion-call-stack.md) | ● |
| ALG-09 | Sorting O(n log n) có luôn tốt hơn O(n²)? | `sorting` | [alg09](topics/sorting.md) | ● |
| ALG-10 | Vì sao không nên dùng số thực để tính tiền? | `money-decimal` | [alg10](topics/money-decimal.md) | ● |
| ALG-11 | Ứng dụng bản đồ tìm đường ngắn nhất thế nào? | `shortest-path` | [alg11](topics/shortest-path.md) | ● |
| ALG-12 | Autocomplete tìm từ nhanh bằng cách nào? | `trie` | [alg12](topics/trie.md) | ● |
| ALG-13 | Tìm phần tử trùng trong 1 triệu bản ghi | `hash-set-dedup` | [alg13](topics/hash-set-dedup.md) | ● |
| ALG-14 | Two Pointers giúp giảm vòng lặp ra sao? | `two-pointers` | [alg14](topics/two-pointers.md) | ● |
| ALG-15 | Sliding Window: tối ưu một bài toán O(n²) | `sliding-window` | [alg15](topics/sliding-window.md) | ● |
| ALG-16 | LRU Cache biết xóa phần tử nào? | `lru-cache` | [alg16](topics/lru-cache.md), [ds16~][ds16] | ● |
| ALG-17 | Vì sao nhiều database dùng B-Tree cho index? | `b-tree` | [alg17](topics/b-tree.md) | ● |
| ALG-18 | Bloom Filter trả lời nhanh nhưng có thể sai? | `bloom-filter` | [alg18](topics/bloom-filter.md) | ● |
| ALG-19 | Heap giúp lấy Top K nhanh như thế nào? | `heap-top-k` | [alg19](topics/heap-top-k.md) | ● |
| ALG-20 | Consistent Hashing giúp phân phối dữ liệu ra sao? | `consistent-hashing` | [alg20](topics/consistent-hashing.md), [ds44][ds44] | ● |
| ALG-21 | Greedy: chọn tốt nhất hiện tại có luôn đúng? | `greedy` |  | — |
| ALG-22 | Dynamic Programming có thực sự khó? | `dynamic-programming` |  | — |
| ALG-23 | BFS và DFS khác nhau ở đâu? | `bfs-dfs` |  | — |
| ALG-24 | Topological Sort dùng để làm gì? | `topological-sort` |  | — |
| ALG-25 | Union-Find giải quyết bài toán gì? | `union-find` |  | — |
| ALG-26 | Khi nào dùng Bit Manipulation? | `bit-manipulation` |  | — |
| ALG-27 | Vì sao Hash Table có thể chậm thành O(n)? | `hash-table` | [ds15~][ds15] | ◐ |
| ALG-28 | O(1) có chắc nhanh hơn O(log n)? | `cache-locality` |  | — |
| ALG-29 | Thuật toán nhanh nhưng tốn RAM: có đáng không? | `time-space-tradeoff` |  | — |
| ALG-30 | Vì sao benchmark thuật toán dễ đánh lừa bạn? | `benchmarking` |  | — |

## SYS

| Tập | Chủ đề | Topic | Research có sẵn | Trạng thái |
|---|---|---|---|---|
| SYS-01 | Khi nào KHÔNG nên dùng Microservices? | `microservices` | [ds21][ds21] | ◐ |
| SYS-02 | Monolith có thực sự lỗi thời? | `monolith` | [ds20][ds20] | ◐ |
| SYS-03 | Load Balancer phân phối request thế nào? | `load-balancing` | [ds02][ds02] | ◐ |
| SYS-04 | Scale Up hay Scale Out? | `scaling` | [ds01~][ds01], [ds02~][ds02] | ◐ |
| SYS-05 | Vì sao hệ thống cần Cache? | `caching` | [ds16][ds16] | ◐ |
| SYS-06 | Cache có thể khiến dữ liệu sai? | `cache-invalidation` | [ds17][ds17], [ds18][ds18] | ◐ |
| SYS-07 | Database Replication để làm gì? | `replication` | [ds09][ds09], [ds10][ds10] | ◐ |
| SYS-08 | Sharding khác Partitioning thế nào? | `sharding` | [ds14][ds14], [ds15][ds15] | ◐ |
| SYS-09 | Message Queue giải quyết vấn đề gì? | `message-queue` | [ds03][ds03], [ds04][ds04], [ds42][ds42] | ◐ |
| SYS-10 | API Gateway có thực sự cần thiết? | `api-gateway` | [ds36][ds36] | ◐ |
| SYS-11 | CAP Theorem thực sự nói gì? | `cap` | [ds13][ds13] | ◐ |
| SYS-12 | Strong và Eventual Consistency khác nhau ra sao? | `consistency-models` | [ds10][ds10], [ds39~][ds39], [ds40~][ds40] | ◐ |
| SYS-13 | Vì sao một request có thể được xử lý hai lần? | `retry-at-least-once` | [ds06][ds06] | ◐ |
| SYS-14 | Idempotency Key cứu hệ thống thanh toán thế nào? | `idempotency` | [ds07][ds07] | ◐ |
| SYS-15 | Circuit Breaker hoạt động ra sao? | `circuit-breaker` | [ds23][ds23] | ◐ |
| SYS-16 | Rate Limiting bảo vệ API như thế nào? | `rate-limiting` | [ds25][ds25] | ◐ |
| SYS-17 | Vì sao Distributed Lock không đơn giản? | `distributed-lock` | [ds12~][ds12] | ◐ |
| SYS-18 | Saga Pattern thay thế transaction phân tán thế nào? | `saga` | [ds19][ds19] | ◐ |
| SYS-19 | CQRS có đáng để triển khai? | `cqrs` | [ds41~][ds41] | ◐ |
| SYS-20 | Event Sourcing có phải lưu mọi sự kiện? | `event-sourcing` | [ds41][ds41] | ◐ |
| SYS-21 | Thiết kế URL Shortener trong 90 giây | `url-shortener` | [sys21](topics/url-shortener.md) | ● |
| SYS-22 | Thiết kế hệ thống chat realtime | `realtime-chat` |  | — |
| SYS-23 | Thiết kế hệ thống Notification | `notification-system` | [ds42~][ds42] | ◐ |
| SYS-24 | Thiết kế hệ thống Upload File lớn | `large-file-upload` |  | — |
| SYS-25 | Thiết kế hệ thống Flash Sale | `flash-sale` | [ds25~][ds25] | ◐ |
| SYS-26 | Vì sao CDN làm website nhanh hơn? | `cdn` | [ds35][ds35] | ◐ |
| SYS-27 | Zero-Downtime Deployment hoạt động thế nào? | `zero-downtime-deploy` | [ds53][ds53], [ds54][ds54], [ds55][ds55] | ◐ |
| SYS-28 | Multi-region có thực sự cần thiết? | `multi-region` | [ds35~][ds35] | ◐ |
| SYS-29 | Khi nào nên tách database khỏi ứng dụng? | `database-separation` |  | — |
| SYS-30 | Thiết kế hệ thống chịu được một server chết | `redundancy-spof` | [ds09][ds09], [ds11][ds11] | ◐ |

## SEC

| Tập | Chủ đề | Topic | Research có sẵn | Trạng thái |
|---|---|---|---|---|
| SEC-01 | SQL Injection xảy ra như thế nào? | `sql-injection` |  | — |
| SEC-02 | XSS: vì sao một đoạn text có thể nguy hiểm? | `xss` | [sec02](topics/xss.md) | ◐ (đã research, chờ fact-check gate → ●) |
| SEC-03 | CSRF: bị lợi dụng khi đang đăng nhập | `csrf` | [sec03](../episodes/2026-089-sec03-csrf-bi-loi-dung-khi-dang-nhap/research/sources.md) | ◐ |
| SEC-04 | Authentication khác Authorization thế nào? | `authn-vs-authz` | [sec04](topics/authn-vs-authz.md) (nháp, chờ fact-check), [ds27][ds27] | ◐ |
| SEC-05 | Vì sao không được lưu password dạng plain text? | `password-hashing` | [sec05](topics/password-hashing.md) | ● |
| SEC-06 | Hashing và Encryption có giống nhau? | `hashing-vs-encryption` | [sec06 (chờ fact-check)](topics/hashing-vs-encryption.md), [ds48~][ds48], [ds50~][ds50] | ◐ |
| SEC-07 | JWT có thực sự an toàn? | `jwt` | [sec07 (chờ fact-check)](topics/jwt.md), [ds46~][ds46] | ◐ |
| SEC-08 | HTTPS có bảo vệ mọi thứ? | `tls-https` | [sec08 (chờ fact-check)](topics/tls-https.md), [ds33][ds33] | ◐ (đã research, chờ chủ kênh/fact-check gate → ●) |
| SEC-09 | CORS có phải cơ chế bảo mật API? | `cors` | [sec09 (chờ fact-check)](topics/cors.md) | ◐ (đã research, chờ fact-check gate → ●) |
| SEC-10 | Vì sao không nên để API Key trong frontend? | `api-key-frontend` | [sec10 (chờ fact-check)](topics/api-key-frontend.md), [ds47~][ds47] | ◐ |
| SEC-11 | IDOR: đổi ID là xem được dữ liệu người khác? | `idor` | [ds27~][ds27] | ◐ |
| SEC-12 | SSRF nguy hiểm như thế nào? | `ssrf` |  | — |
| SEC-13 | Path Traversal là gì? | `path-traversal` |  | — |
| SEC-14 | File Upload có thể thành lỗ hổng? | `file-upload` |  | — |
| SEC-15 | Brute Force khác Credential Stuffing thế nào? | `credential-stuffing` |  | — |
| SEC-16 | Rate Limit có ngăn được tấn công? | `rate-limiting` | [ds25~][ds25] | ◐ |
| SEC-17 | Refresh Token bị đánh cắp thì sao? | `refresh-token` | [ds45~][ds45] | ◐ |
| SEC-18 | Cookie HttpOnly và Secure để làm gì? | `cookie-flags` |  | — |
| SEC-19 | Secret trong Git nguy hiểm đến mức nào? | `secrets-management` | [ds47][ds47] | ◐ |
| SEC-20 | Dependency độc hại xâm nhập dự án ra sao? | `supply-chain` | [ds49][ds49] | ◐ |
| SEC-21 | Zero Trust nghĩa là gì? | `zero-trust` | [ds51][ds51] | ◐ |
| SEC-22 | Principle of Least Privilege | `least-privilege` | [ds47~][ds47] | ◐ |
| SEC-23 | Vì sao cần MFA? | `mfa` |  | — |
| SEC-24 | Password Reset có thể là điểm yếu? | `password-reset` |  | — |
| SEC-25 | Timing Attack là gì? | `timing-attack` |  | — |
| SEC-26 | SQL Injection đã hết thời? | `sql-injection` |  | — |
| SEC-27 | Logging có thể làm lộ dữ liệu? | `log-redaction` | [ds47~][ds47] | ◐ |
| SEC-28 | Security Header nào developer nên biết? | `security-headers` |  | — |
| SEC-29 | Threat Modeling trong 90 giây | `threat-modeling` |  | — |
| SEC-30 | Checklist bảo mật trước khi deploy | `deploy-security-checklist` | [ds52~][ds52] | ◐ |

## SWE

| Tập | Chủ đề | Topic | Research có sẵn | Trạng thái |
|---|---|---|---|---|
| SWE-01 | Gọi API không có timeout nguy hiểm thế nào? | `timeout` | [ds05][ds05] | ◐ |
| SWE-02 | Vì sao không nên `except` rồi bỏ qua exception? | `error-handling` | [2026-097](../episodes/2026-097-swe02-dung-nuot-exception/research/sources.md) | ● |
| SWE-03 | `None`, chuỗi rỗng và giá trị falsy | `none-empty-falsy` | [2026-098](../episodes/2026-098-swe03-none-chuoi-rong-va-falsy/research/sources.md) | ● |
| SWE-04 | Magic Number khiến code khó bảo trì ra sao? | `magic-number` |  | — |
| SWE-05 | Vì sao function 200 dòng khó bảo trì? | `function-size` | [2026-100](../episodes/2026-100-swe05-function-200-dong-kho-bao-tri/research/sources.md) | ● |
| SWE-06 | Early Return giúp code dễ đọc thế nào? | `guard-clause` | [2026-101](../episodes/2026-101-swe06-early-return-giam-long-nhau/research/sources.md) | ● |
| SWE-07 | DRY có phải lúc nào cũng đúng? | `dry` |  | — |
| SWE-08 | Vì sao không nên lạm dụng `try-except`? | `error-handling` |  | — |
| SWE-09 | Hardcode Configuration gây vấn đề gì? | `configuration` | [ds47~][ds47] | ◐ |
| SWE-10 | Vì sao không nên log mọi thứ? | `logging` | [ds29~][ds29] | ◐ |
| SWE-11 | Retry đúng cách: Exponential Backoff | `retry-backoff` | [ds08][ds08] | ◐ |
| SWE-12 | Debounce và Throttle khác nhau thế nào? | `debounce-throttle` |  | — |
| SWE-13 | Race Condition xuất hiện ở đâu? | `race-condition` |  | — |
| SWE-14 | N+1 Query âm thầm làm API chậm | `n-plus-one` | [ds34~][ds34] | ◐ |
| SWE-15 | Memory Leak trong ứng dụng | `memory-leak` |  | — |
| SWE-16 | Unit Test và Integration Test | `testing-levels` |  | — |
| SWE-17 | Mock quá nhiều có thể làm test vô nghĩa | `mocking` |  | — |
| SWE-18 | Vì sao nên dùng Static Analysis? | `static-analysis` |  | — |
| SWE-19 | Feature Flag giúp deploy an toàn thế nào? | `feature-flags` | [ds56][ds56] | ◐ |
| SWE-20 | Graceful Shutdown là gì? | `graceful-shutdown` |  | — |
| SWE-21 | Clean Code không phải code ngắn nhất | `clean-code` |  | — |
| SWE-22 | SOLID có cần áp dụng mọi nơi? | `solid` |  | — |
| SWE-23 | Dependency Injection giải quyết điều gì? | `dependency-injection` |  | — |
| SWE-24 | Code Review tốt nên nhìn vào đâu? | `code-review` |  | — |
| SWE-25 | Refactoring khác Rewrite thế nào? | `refactoring` |  | — |
| SWE-26 | Technical Debt có luôn xấu? | `technical-debt` |  | — |
| SWE-27 | Semantic Versioning có ý nghĩa gì? | `semver` | [ds22~][ds22] | ◐ |
| SWE-28 | Vì sao CI Pipeline thường thất bại? | `ci-flaky-tests` |  | — |
| SWE-29 | Observability khác Monitoring thế nào? | `observability` | [ds29][ds29] | ◐ |
| SWE-30 | Làm thế nào biết code đã sẵn sàng production? | `production-readiness` | [ds57~][ds57] | ◐ |

## IT

| Tập | Chủ đề | Topic | Research có sẵn | Trạng thái |
|---|---|---|---|---|
| IT-01 | Gõ URL rồi Enter: chuyện gì xảy ra? | `url-to-page` | [ds31~][ds31], [ds33~][ds33] | ◐ |
| IT-02 | DNS là gì và vì sao cần nó? | `dns` | [ds31][ds31] | ◐ |
| IT-03 | TCP 3-Way Handshake trong 60 giây | `tcp-handshake` |  | — |
| IT-04 | TCP và UDP khác nhau thế nào? | `tcp-vs-udp` |  | — |
| IT-05 | HTTP và HTTPS khác gì nhau? | `tls-https` | [sec08 (chờ fact-check)](topics/tls-https.md), [ds33][ds33] | ◐ |
| IT-06 | HTTP Status Code 200, 301, 404, 500 | `http-status` |  | — |
| IT-07 | REST API có phải chỉ là JSON? | `rest` |  | — |
| IT-08 | Cookie, Session và Local Storage | `browser-storage` |  | — |
| IT-09 | IP Address và Domain khác nhau? | `ip-vs-domain` | [ds31~][ds31] | ◐ |
| IT-10 | Vì sao Ping thấp nhưng website vẫn chậm? | `web-latency` | [ds34~][ds34] | ◐ |
| IT-11 | Process và Thread khác nhau thế nào? | `process-thread` |  | — |
| IT-12 | RAM và SSD khác nhau ra sao? | `memory-storage` |  | — |
| IT-13 | Virtual Memory hoạt động thế nào? | `virtual-memory` |  | — |
| IT-14 | Context Switching có tốn chi phí? | `context-switch` |  | — |
| IT-15 | Deadlock xảy ra khi nào? | `deadlock` |  | — |
| IT-16 | Mutex và Semaphore khác nhau? | `mutex-semaphore` |  | — |
| IT-17 | CPU Cache nhanh đến mức nào? | `cache-locality` |  | — |
| IT-18 | 32-bit và 64-bit có nghĩa gì? | `32-vs-64-bit` |  | — |
| IT-19 | Garbage Collection hoạt động thế nào? | `garbage-collection` |  | — |
| IT-20 | Compiler và Interpreter khác nhau? | `compiler-interpreter` |  | — |
| IT-21 | Docker khác Virtual Machine thế nào? | `container-vs-vm` |  | — |
| IT-22 | Kubernetes giải quyết bài toán gì? | `kubernetes` | [ds32~][ds32] | ◐ |
| IT-23 | Reverse Proxy là gì? | `reverse-proxy` | [ds36~][ds36] | ◐ |
| IT-24 | Firewall bảo vệ hệ thống thế nào? | `firewall` |  | — |
| IT-25 | VPN thực sự làm gì? | `vpn` |  | — |
| IT-26 | IPv4 và IPv6 khác nhau ra sao? | `ipv4-ipv6` |  | — |
| IT-27 | WebSocket khác HTTP thế nào? | `websocket` |  | — |
| IT-28 | HTTP/2 và HTTP/3 cải thiện điều gì? | `http2-http3` |  | — |
| IT-29 | Vì sao đồng hồ server phải chính xác? | `clock-sync` | [ds37][ds37] | ◐ |
| IT-30 | Linux File Permission trong 90 giây | `linux-permissions` |  | — |

## AI

| Tập | Chủ đề | Topic | Research có sẵn | Trạng thái |
|---|---|---|---|---|
| AI-01 | RAG là gì? Tra sách trước khi trả lời | `rag` |  | — |
| AI-02 | LLM tạo câu trả lời như thế nào? | `llm-basics` |  | — |
| AI-03 | Token là gì và vì sao API AI thường tính phí theo token? | `tokens` |  | — |
| AI-04 | Context Window là gì? | `context-window` |  | — |
| AI-05 | Temperature làm AI sáng tạo hơn thế nào? | `sampling-temperature` |  | — |
| AI-06 | Hallucination: vì sao AI trả lời sai rất tự tin? | `hallucination` |  | — |
| AI-07 | Embedding là gì? | `embeddings` |  | — |
| AI-08 | Vector Database khác database thường? | `vector-database` |  | — |
| AI-09 | Prompt Engineering có thực sự quan trọng? | `prompt-engineering` |  | — |
| AI-10 | Fine-tuning khác RAG thế nào? | `fine-tuning-vs-rag` |  | — |
| AI-11 | AI Agent khác Chatbot thế nào? | `ai-agents` |  | — |
| AI-12 | Function Calling hoạt động ra sao? | `function-calling` |  | — |
| AI-13 | Vì sao RAG vẫn trả lời sai? | `rag-failures` |  | — |
| AI-14 | Chunking tài liệu thế nào cho tốt? | `chunking` |  | — |
| AI-15 | Semantic Search khác Keyword Search? | `semantic-search` |  | — |
| AI-16 | Hybrid Search có lợi ích gì? | `hybrid-search` |  | — |
| AI-17 | Reranking giúp RAG chính xác hơn? | `reranking` |  | — |
| AI-18 | Structured Output giải quyết điều gì? | `structured-output` |  | — |
| AI-19 | Vì sao cần AI Evaluation? | `llm-evaluation` |  | — |
| AI-20 | Cache kết quả AI có an toàn không? | `llm-caching` |  | — |
| AI-21 | Prompt Injection là gì? | `prompt-injection` |  | — |
| AI-22 | AI Agent có thể mắc vòng lặp vô hạn? | `agent-limits` |  | — |
| AI-23 | Vì sao AI cần Human-in-the-loop? | `human-in-the-loop` |  | — |
| AI-24 | Model nhỏ có thể tốt hơn model lớn? | `model-selection` |  | — |
| AI-25 | Quantization giúp chạy AI nhẹ hơn thế nào? | `quantization` |  | — |
| AI-26 | AI Streaming hoạt động ra sao? | `streaming` |  | — |
| AI-27 | LLM Observability cần theo dõi gì? | `llm-observability` |  | — |
| AI-28 | Vì sao không nên tin 100% JSON do AI tạo? | `structured-output` |  | — |
| AI-29 | Xây dựng AI Assistant đọc tài liệu nội bộ | `internal-docs-assistant` |  | — |
| AI-30 | Khi nào KHÔNG nên dùng AI? | `when-not-ai` |  | — |

## EXP

| Tập | Chủ đề | Topic | Research có sẵn | Trạng thái |
|---|---|---|---|---|
| EXP-01 | Một dòng retry khiến hệ thống sập dây chuyền | `retry-storm` | [ds06][ds06], [ds08][ds08] | ◐ |
| EXP-02 | Quên timeout, toàn bộ request bị treo | `timeout` | [ds05][ds05] | ◐ |
| EXP-03 | Một câu query khiến database quá tải | `missing-index` |  | — |
| EXP-04 | Deploy thứ Sáu và mất cả cuối tuần | `deploy-rollback` | [ds53][ds53], [ds54][ds54] | ◐ |
| EXP-05 | Một cache key sai khiến người dùng thấy nhầm dữ liệu | `cache-key` | [ds17~][ds17] | ◐ |
| EXP-06 | Một log debug làm đầy ổ cứng | `log-disk-full` |  | — |
| EXP-07 | Cron Job chạy hai lần và gửi email hàng loạt | `idempotency` | [ds07][ds07] | ◐ |
| EXP-08 | Quên đóng connection khiến API ngừng hoạt động | `connection-leak` |  | — |
| EXP-09 | Một config sai làm toàn bộ server lỗi | `config-rollout` | [ds53~][ds53] | ◐ |
| EXP-10 | Một API bên thứ ba chậm kéo sập cả hệ thống | `cascading-failure` | [ds23][ds23], [ds24][ds24] | ◐ |
| EXP-11 | Người dùng bị trừ tiền hai lần | `idempotency` | [ds07][ds07] | ◐ |
| EXP-12 | Database replica trả dữ liệu cũ | `replication-lag` | [ds10][ds10] | ◐ |
| EXP-13 | Cache Stampede làm database sập | `cache-stampede` | [ds18][ds18] | ◐ |
| EXP-14 | Flash Sale bán vượt số lượng tồn kho | `race-condition` |  | — |
| EXP-15 | Message Queue xử lý trùng đơn hàng | `at-least-once` | [ds07][ds07], [ds43~][ds43] | ◐ |
| EXP-16 | Một service chết khiến 10 service khác chậm theo | `cascading-failure` | [ds23][ds23] | ◐ |
| EXP-17 | Một deploy khiến CPU tăng 100% | `cpu-regression` |  | — |
| EXP-18 | Autoscaling không cứu được hệ thống | `shared-bottleneck` | [ds01~][ds01] | ◐ |
| EXP-19 | Dữ liệu biến mất sau khi failover | `failover-data-loss` | [ds11][ds11] | ◐ |
| EXP-20 | Hệ thống báo healthy nhưng người dùng vẫn lỗi | `health-checks` | [ds29~][ds29], [ds32~][ds32] | ◐ |
| EXP-21 | Một migration khiến ứng dụng ngừng chạy | `zero-downtime-migration` | [ds55][ds55] | ◐ |
| EXP-22 | Test đều xanh nhưng production vẫn lỗi | `test-prod-parity` |  | — |
| EXP-23 | Feature Flag bật nhầm cho toàn bộ người dùng | `feature-flags` | [ds56][ds56] | ◐ |
| EXP-24 | Một dependency update gây sự cố | `dependency-update` | [ds22~][ds22] | ◐ |
| EXP-25 | Monitoring không phát hiện outage | `user-facing-monitoring` | [ds29][ds29], [ds57][ds57] | ◐ |
| EXP-26 | Một lỗi timezone làm sai dữ liệu báo cáo | `timezone` | [ds37~][ds37] | ◐ |
| EXP-27 | Một secret bị lộ trong log | `log-redaction` | [ds47][ds47] | ◐ |
| EXP-28 | Rollback nhưng hệ thống vẫn không phục hồi | `irreversible-migration` | [ds54][ds54], [ds55][ds55] | ◐ |
| EXP-29 | Postmortem không phải để tìm người có lỗi | `blameless-postmortem` | [ds59][ds59] | ◐ |
| EXP-30 | 5 bài học sau 30 tình huống production | `incident-response` | [ds58][ds58], [ds59][ds59] | ◐ |

<!-- đường dẫn tới research của các tập Đình Sinh -->
[ds01]: ../episodes/2026-001-ds01-tin-nhan-qua-truong-lang/research/sources.md
[ds02]: ../episodes/2026-002-ds02-nam-nguoi-dua-tin/research/sources.md
[ds03]: ../episodes/2026-003-ds03-dung-cho-o-ngo/research/sources.md
[ds04]: ../episodes/2026-004-ds04-hom-thu-tran/research/sources.md
[ds05]: ../episodes/2026-005-ds05-cho-den-bao-gio/research/sources.md
[ds06]: ../episodes/2026-006-ds06-thu-lac-hay-cham/research/sources.md
[ds07]: ../episodes/2026-007-ds07-hai-con-dao-mot-don/research/sources.md
[ds08]: ../episodes/2026-008-ds08-ca-lang-gui-lai/research/sources.md
[ds09]: ../episodes/2026-009-ds09-mot-cuon-so/research/sources.md
[ds10]: ../episodes/2026-010-ds10-hai-cuon-so-hai-con-so/research/sources.md
[ds11]: ../episodes/2026-011-ds11-so-chinh-ngap-nuoc/research/sources.md
[ds12]: ../episodes/2026-012-ds12-hai-so-cung-lam-chu/research/sources.md
[ds13]: ../episodes/2026-013-ds13-duong-dut-giua-hai-xom/research/sources.md
[ds14]: ../episodes/2026-014-ds14-cuon-so-day-qua/research/sources.md
[ds15]: ../episodes/2026-015-ds15-xom-cho-qua-dong/research/sources.md
[ds16]: ../episodes/2026-016-ds16-ai-cung-hoi-gia-gao/research/sources.md
[ds17]: ../episodes/2026-017-ds17-bang-gia-noi-doi/research/sources.md
[ds18]: ../episodes/2026-018-ds18-ca-cho-ua-vao-kho/research/sources.md
[ds19]: ../episodes/2026-019-ds19-muoi-bao-gao-nua-duong/research/sources.md
[ds20]: ../episodes/2026-020-ds20-lo-ren-lam-du-thu/research/sources.md
[ds21]: ../episodes/2026-021-ds21-bay-phuong-mot-cai-dinh/research/sources.md
[ds22]: ../episodes/2026-022-ds22-phieu-moi-phuong-cu/research/sources.md
[ds23]: ../episodes/2026-023-ds23-mot-lo-than-tat/research/sources.md
[ds24]: ../episodes/2026-024-ds24-mot-phuong-giu-het-nguoi/research/sources.md
[ds25]: ../episodes/2026-025-ds25-cho-phien-muoi-lang/research/sources.md
[ds27]: ../episodes/2026-027-ds27-nguoi-la-trong-kho/research/sources.md
[ds29]: ../episodes/2026-029-ds29-lang-om-khong-ai-biet/research/sources.md
[ds31]: ../episodes/2026-031-ds31-thu-gui-lang-khong-biet-duong/research/sources.md
[ds32]: ../episodes/2026-032-ds32-quay-mo-roi-lai-dong/research/sources.md
[ds33]: ../episodes/2026-033-ds33-thu-di-qua-nhieu-tay/research/sources.md
[ds34]: ../episodes/2026-034-ds34-mot-tram-la-thu-mot-tram-cai-bat/research/sources.md
[ds35]: ../episodes/2026-035-ds35-xom-che-cho-ba-gio/research/sources.md
[ds36]: ../episodes/2026-036-ds36-moi-phuong-mot-cai-cong/research/sources.md
[ds37]: ../episodes/2026-037-ds37-trong-xom-nao-gio-xom-ay/research/sources.md
[ds39]: ../episodes/2026-039-ds39-hai-xom-cung-sua-mot-mon-no/research/sources.md
[ds40]: ../episodes/2026-040-ds40-so-dem-khong-bao-gio-cai-nhau/research/sources.md
[ds41]: ../episodes/2026-041-ds41-so-chi-ghi-them-khong-tay/research/sources.md
[ds42]: ../episodes/2026-042-ds42-mot-tin-bon-hom-thu/research/sources.md
[ds43]: ../episodes/2026-043-ds43-ghi-so-roi-quen-bao/research/sources.md
[ds44]: ../episodes/2026-044-ds44-them-mot-cuon-so-chep-lai-ca-kho/research/sources.md
[ds45]: ../episodes/2026-045-ds45-dua-the-bai-cho-nguoi-khac/research/sources.md
[ds46]: ../episodes/2026-046-ds46-nam-xom-nam-cai-the/research/sources.md
[ds47]: ../episodes/2026-047-ds47-chia-khoa-treo-o-cot-dinh/research/sources.md
[ds48]: ../episodes/2026-048-ds48-mat-so-la-lo-ca-lang/research/sources.md
[ds49]: ../episodes/2026-049-ds49-lo-sat-bi-danh-trao/research/sources.md
[ds50]: ../episodes/2026-050-ds50-so-ra-vao-bi-sua/research/sources.md
[ds51]: ../episodes/2026-051-ds51-trong-luy-tre-la-nguoi-nha/research/sources.md
[ds52]: ../episodes/2026-052-ds52-bay-lop-rao-quanh-kho-luong/research/sources.md
[ds53]: ../episodes/2026-053-ds53-luat-moi-ban-cung-mot-sang/research/sources.md
[ds54]: ../episodes/2026-054-ds54-khong-quay-lai-duoc/research/sources.md
[ds55]: ../episodes/2026-055-ds55-doi-mau-so-khi-cho-dang-mo/research/sources.md
[ds56]: ../episodes/2026-056-ds56-cong-tac-o-quay-ba-hai/research/sources.md
[ds57]: ../episodes/2026-057-ds57-loi-hua-voi-xom-ben/research/sources.md
[ds58]: ../episodes/2026-058-ds58-dem-ai-cung-chay-di-sua/research/sources.md
[ds59]: ../episodes/2026-059-ds59-hop-lang-khong-tim-nguoi-de-phat/research/sources.md
