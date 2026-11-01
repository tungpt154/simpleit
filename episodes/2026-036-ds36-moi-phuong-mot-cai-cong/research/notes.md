# Research notes — 2026-036-ds36-moi-phuong-mot-cai-cong

> Researcher, 2026-11-01. Tiêu chuẩn mùa 2 (`season-2.md` §2): mỗi giải pháp ≥ 1 nguồn hạng A đã mở và đọc; nhịp "Khác với làng ở chỗ…" có nguồn. ID nguồn theo `sources.md`.

## 1. Tóm tắt một đoạn (cho scriptwriter)

API gateway là **một lối vào chung** đứng giữa người dùng (client) và các service phía sau. Mọi request đi qua đó trước, rồi được chỉ tới đúng service [S1][S2][S5]. Vì đứng ở cửa nên gateway thường làm luôn những việc **service nào cũng phải làm**: kiểm "bạn là ai" (authentication), giới hạn tần suất, ghi log, có khi đổi giao thức [S1][S3][S5]. Cái giá: gateway thêm một chặng cho mọi request, thành **chỗ mọi người phải qua** — một bản thì là SPOF, yếu thì là nút thắt — nên phải chạy nhiều bản [S2][S3][S4]. Và nó **không thay** việc kiểm quyền chi tiết trong từng service, vì chỉ service mới biết luật nghiệp vụ của mình [S5]; ngoài ra, service phải được cấu hình chỉ nhận request qua gateway, nếu không người ta đi vòng qua được [S3][S5].

## 2. Kiểm từng "Khẳng định dự kiến" trong brief

| # | Khẳng định (brief) | Kết luận | Nguồn | Ghi chú |
|---|---|---|---|---|
| 1 | Gateway: điểm vào duy nhất cho client, định tuyến request tới service phía sau | **verified** | S1, S2, S4, S5 (A) | S1 "centralized entry point… routes clients requests to the appropriate services"; S5 "single entry point for all clients"; "All requests from clients first go through the API gateway". Sắc thái: S2 nói "single-entry point for **certain groups** of microservices" và khuyên tách thành **nhiều gateway** (theo loại client / ranh giới nghiệp vụ) → "duy nhất" là duy nhất *với client của nhóm đó*, không phải cả công ty chỉ được có một gateway. Trong truyện "một trạm ở cổng thị trấn" vẫn đúng mức beginner; đừng thêm câu "mọi hệ thống chỉ có một gateway". |
| 2 | Gateway thường đảm nhận cross-cutting concerns: authentication, rate limiting, logging, có thể chuyển đổi giao thức | **verified** (giữ chữ "thường"/"có thể") | S1, S3, S5 (A); S2 | S1 danh sách: Authentication, Client rate limiting (throttling), Logging and monitoring; S3 "authentication, TLS termination, monitoring, protocol translation, and throttling"; S5 "optionally perform protocol translation". Chữ "có thể" là bắt buộc: S1 "support for other features, such as authentication, rate limiting… can vary". |
| 3 | Khác load balancer: LB chia tải giữa các bản của cùng một service; gateway định tuyến theo API tới nhiều service và thêm chính sách (có thể kết hợp) | **partially** — phải sửa cách nói | S6, S1, S4, S5 (A) | Đúng ở mức **chức năng**: load balancing = rải request lên nhiều đích/bản [S6 "distributes your incoming traffic across multiple targets"]; gateway = một lối vào cho nhiều service + chính sách [S1][S5]. **Sai nếu nói như phân loại sản phẩm**: load balancer tầng 7 cũng định tuyến theo URL tới các service khác nhau [S6 path conditions: "route requests to the correct service based on the content of the URL"], cũng có thể xác thực người dùng [S6]; ngược lại gateway thường có sẵn load balancing [S2][S5], và Gateway Routing pattern gồm cả "multiple instances of the same service… for load balancing" [S4]. Có gateway lại **không** tự chia tải, phải đặt thêm LB [S1 về API Management]. → Cách nói an toàn: "Chia tải là rải khách lên nhiều quầy **cùng một việc**. Cổng thì chỉ đường tới **nhiều phường khác nhau** và áp luật chung. Hai việc này hay được làm chung một chỗ." Khuyến nghị: nếu thiếu giờ thì **bỏ** khẳng định 3 khỏi VO, chỉ giữ một dòng nhỏ trên màn hình. |
| 4 | Gateway thành điểm phải qua — cần nhiều bản để tránh bottleneck/SPOF | **verified** | S3, S4 (A); S2 | S4 "can introduce a single point of failure"/"can introduce a bottleneck"; S3 "Avoid single points of failure by running multiple instances of your gateway"; S2 "If not scaled out properly, the API Gateway can become a bottleneck". Thêm cái giá đã có nguồn: thêm một chặng mạng cho mọi request [S3 "adds a network hop to every request"; S2]; gateway là mục tiêu giá trị cao — chiếm được nó là lộ mọi service sau nó [S3]. Khớp hình "mở vài quầy ở trạm" (outline). |
| 5 | Service phía sau vẫn nên tự kiểm quyền (không tin hoàn toàn vào gateway) | **verified**, với sắc thái | S5 (A); S3 (A); S7 (B) | S5 MS-SS-2: gateway kiểm **thô** ("Permit to Call for a given set of addressable functionalities"), quyền **chi tiết theo nghiệp vụ** kiểm "closer to the location of the microservices… or sometimes at the microservice itself"; §2.7.2 "fine-grained authorization may still need to be performed at the microservice since that is the only entity that has the full knowledge of the business logic"; §3.2 đừng để dev nghĩ "an API gateway… will provide all security". S3: mỗi backend phải định rõ mình phân quyền cho ai; "Don't treat unverified forwarded headers as proof of identity". S7: phân quyền theo từng đối tượng "usually implemented at the code level". **Sắc thái**: NIST dùng "should"/"may"/"sometimes", và S5 thừa nhận *có thể* chọn gom cả xác thực lẫn phân quyền về gateway — nhưng khi đó phải chặn đường vòng (mutual authentication). → Nói "vẫn nên tự kiểm quyền chi tiết", **đừng** nói "bắt buộc mọi service phải kiểm lại mọi thứ". |

## 3. Nhịp "Khác với làng ở chỗ…" — đề xuất có nguồn

Chọn **một** câu. Ứng viên theo thứ tự ưu tiên:

**(a) Đề xuất chính — không có luỹ tre tự nhiên.**
> "Khác với làng ở chỗ: không có luỹ tre nào bắt khách phải qua cổng. Phường nào vẫn mở cửa ra đường thì người lạ đi thẳng vào, khỏi qua trạm — nên phường phải chỉ mở cửa cho người từ trạm tới."

Nguồn: S3 "Gateway bypass prevention… Otherwise, clients can connect directly to a backend and bypass authentication, throttling, request inspection, and logging at the gateway"; S4 "making the services only accessible via the gateway or via a private virtual network"; S5 MS-SS-2 ("bypassing the API gateway and its protections"). Lý do chọn: đây đúng là chỗ ẩn dụ không khớp (thị trấn có luỹ/cổng vật lý; phần mềm thì không, phải cấu hình), và nối sang ⚠ 36 mà không lặp nhịp giải pháp.

**(b) Phương án thay — trạm không biết luật trong phường.**
> "Khác với làng ở chỗ: trạm chỉ biết ai được vào thị trấn; ai được lấy món hàng nào trong phường thì chỉ phường biết — nên phường vẫn tự kiểm."

Nguồn: S5 MS-SS-2, §3.2 (§2.7.2 là mục Service Mesh); S3 "Keep… application-specific authorization in the application"; S7 (B). Dùng nếu (a) đã được nói ở nhịp giải pháp. Lưu ý: không nói "trạm không kiểm quyền gì" — S5 cho gateway kiểm quyền thô.

Không đề xuất: câu kiểu "gateway là phần mềm nên không bao giờ tắc" (sai, S2/S4), hay "trạm thật chỉ có một" (sai, S3 khuyên nhiều bản).

## 4. Ánh xạ truyện → kỹ thuật (kiểm cho hình ảnh trong outline)

| Trong truyện (outline hàng 36) | Kỹ thuật | Nguồn | Lưu ý |
|---|---|---|---|
| Bốn phường mỗi nơi tự kiểm thẻ, tự phát thẻ tre, tự ghi sổ | "Redundant handling of concerns: Each public-facing service must handle concerns such as authentication, SSL, and client rate limiting" | S1, S2 | Bốn phường theo ds21 v2: **Than · Rèn · Nồi · Sửa xe** (đã kiểm `episodes/2026-021…/script.vi.md`). |
| Người làng khác đi lạc | client phải biết từng endpoint; coupling client–service | S1 ("Complex client code… track multiple endpoints"), S2 ("Coupling"), S4 | — |
| Phường quên kiểm | mỗi service tự làm → dễ thiếu/không nhất quán; gom về một chỗ "improves consistency" | S3, S1 ("Expanded attack surface") | — |
| Trạm ở cổng: kiểm thẻ bài một lần | authentication offload | S1, S3, S5 | Dùng **thẻ bài** (ds27 = xác thực). **Không** viết "kiểm thẻ tre" — thẻ tre là rate-limit token (bible §4, ds25). |
| Trạm phát thẻ tre | rate limiting / throttling ở gateway | S1, S3 | Nối ds25. |
| Trạm ghi sổ | logging & monitoring ở gateway | S1, S3 ("baseline level of monitoring and logging") | Sắc thái: log ở cổng không thay log trong phường — S5 MS-SS-5 "at both the gateway and service level". |
| Trạm chỉ đường tới phường | routing (layer 7) | S1, S4, S5 | — |
| Mở vài quầy ở trạm cho khỏi tắc | nhiều instance gateway, tránh SPOF/bottleneck | S3, S4 | Nhắc ds01 (bottleneck), ds09 (SPOF) bằng hình ảnh. |
| Phường vẫn kiểm sổ quyền ở cửa kho | fine-grained authZ ở service | S5, S7 | Nhắc hình "sổ quyền" ds27; ⚠ 36. |

## 5. Hiểu lầm phổ biến & sắc thái (để không đơn giản hoá sai)

1. **"Có gateway thì service khỏi lo bảo mật."** Sai. S5 §3.2 nói rõ đừng để dev tin như vậy; phân quyền chi tiết theo nghiệp vụ nằm gần/trong service [S5]; phân quyền theo từng đối tượng nằm trong code [S7]. (⚠ 36)
2. **"Gateway chặn được mọi đường vào."** Chỉ khi service được cấu hình chỉ nhận request qua gateway [S3][S4][S5]. Không thì đi vòng được.
3. **"Gateway = load balancer."** Hai chức năng khác nhau nhưng sản phẩm hay gộp; LB tầng 7 cũng định tuyến theo URL [S6]; có gateway không tự chia tải [S1]. Xem khẳng định 3.
4. **"Một công ty chỉ có một gateway."** Không: S2 khuyên tách nhiều gateway; S5 mô tả kiến trúc gateway phân tán / microgateway. (Ngoài phạm vi chi tiết — BFF — nhưng đừng nói ngược lại.)
5. **"Gateway miễn phí."** Thêm một chặng mạng cho mọi request [S3][S2]; là mục tiêu giá trị cao [S3]; phải cập nhật luật định tuyến khi thêm/sửa service [S1].
6. **"Bỏ logic nghiệp vụ vào gateway cho tiện."** S3: "Never offload business logic to the gateway." S2: gateway phình to có thể giống một monolith. Không cần nói trong tập, nhưng đừng để truyện cho trạm quyết việc của phường (vd. trạm quyết giá hàng).
7. **Tin header do gateway chuyển tiếp mà không kiểm.** S3: "Don't treat unverified forwarded headers as proof of identity." Mức khái niệm; không cần lên video.

## 6. Ví dụ thực tế

- Không tìm được case study/postmortem công khai đã đọc được nguồn A/B (xem `sources.md` mục "Không tìm được nguồn"). Mở đầu bằng **truyện làng** như brief (ASSUMPTION) — đúng format series.
- Ví dụ minh hoạ có nguồn dùng được nếu cần (mức khái niệm, không phải sự cố có thật): S4 nêu ví dụ cửa hàng online có các service "search, reviews, cart, checkout, and order history" — client phải biết từng endpoint nếu không có gateway. Có thể dùng làm hình ở nhịp Engineering (bốn phường ↔ bốn ô service).

## 7. Đề xuất sửa brief / outline

1. **Brief, khẳng định 3** — sửa thành: "Load balancing rải request lên nhiều bản của cùng một service; gateway là lối vào chung tới nhiều service và áp chính sách chung. Trên thực tế hai chức năng hay nằm chung một sản phẩm (LB tầng 7 cũng định tuyến theo URL)." [S1][S4][S6]
2. **Brief, khẳng định 5** — thêm chữ "chi tiết": "Service phía sau vẫn nên tự kiểm **quyền chi tiết theo nghiệp vụ**; gateway chỉ kiểm thô; service phải chặn đường đi vòng qua gateway." [S3][S5]
3. **Brief/outline, "tự kiểm thẻ"** — ghi rõ **thẻ bài** (xác thực, ds27) để không lẫn với **thẻ tre** (rate limit, ds25/bible §4). Outline hàng 36, cột giải pháp: "kiểm thẻ một lần" → "kiểm thẻ bài một lần".
4. **Outline hàng 36, cột nguồn** — ⚠ "cần nguồn A" đã có: Azure Architecture Center (S1, S3, S4) và NIST SP 800-204 (S5). ⚠ "gateway không thay kiểm quyền trong từng phường" có nguồn A: S5 MS-SS-2, §3.2; S3.
5. Không cần sửa ý chính, hook hay câu kết đề xuất ("Việc nào phường nào cũng phải làm thì nên làm một lần ở cổng.") — khớp S1 "Redundant handling of concerns" và S3. Lưu ý chữ "nên" là OPINION/khuyến nghị; S3 có mục "might not be suitable when…" (việc quá nhẹ mà hệ thống nhạy độ trễ) → câu kết đúng ở mức "nên", đừng đổi thành "phải".
6. Teaser tập sau ("trạm ghi giờ theo trống Đình Sinh; thư làng Chè ghi giờ theo trống làng Chè") là truyện, không cần nguồn ở tập này; sắc thái ⚠ 37 do ds37 kiểm.

## Không tìm được nguồn

- Vụ việc thật (Optus 2022 qua thông cáo OAIC): trang trả về 403, chưa đọc được → **bỏ**.
- Mọi con số về độ trễ thêm của gateway, tỉ lệ sự cố → **không có nguồn**, không đưa lên video.
