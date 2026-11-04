# Fact-check — 2026-036-ds36-moi-phuong-mot-cai-cong

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-11-01
- **Kết quả:** v1 **failed** (0 blocker · 1 major · 7 minor) → re-check v2 **passed** (0 blocker · 0 major · 4 minor)

Phương pháp: tự mở lại toàn bộ nguồn, không dựa vào tóm tắt của researcher.
- S1, S2, S3, S4, S6: tải lại qua WebFetch (có metadata trang). Mọi câu trích trong `research/sources.md` đều có nguyên văn trong nguồn.
  - S1 `ms.date 2025-02-01`. S4 `ms.date 2022-08-29`. S2 `ms.date 2021-01-13`, là trích đoạn của eBook *.NET Microservices Architecture for Containerized .NET Applications*.
  - **S3 kiểm lại câu chữ theo yêu cầu:** `ms.date 2026-09-23`, `updated_at 2026-10-09`, `ai-usage: ai-assisted`. Bảy câu trích trong sources.md vẫn còn **nguyên văn**: offload list, "running multiple instances", bottleneck, "adds a network hop to every request", "A compromise of the gateway…", "Gateway bypass prevention…", "Never offload business logic…", "Identity propagation…". Trang còn có hai câu có ích chưa được trích: "Keep redirects that depend on business state or application-specific authorization in the application." và "Treat all networks as untrusted."
- S5: tải lại PDF gốc NIST SP 800-204 (August 2019) từ nvlpubs.nist.gov, trích bằng `pdftotext -layout` rồi grep từng câu. Tất cả câu trích đều có. Riêng **câu "§2.7.2" nằm trong mục Service Mesh**, không phải mục API gateway (xem #F2).
- S7: tải lại qua WebFetch, câu trích khớp. Trang không nhắc tới API gateway (đúng như researcher ghi).
- Kiểm tính liên tục: ds21 v2.2 (bốn phường Than · Rèn · Nồi · Sửa xe; các phường đặt hàng nhau), ds25 (ông Cổng, ống thẻ tre ở cổng chợ), ds27 (ông Cổng ở cổng làng, thẻ bài, sổ quyền, "kiểm quyền ở mọi yêu cầu"), bible §2/§4/§6/§7, season-2.md §2–§5, outline-s2 hàng 35–37 và ghi chú ⚠. ds31–ds35 **chưa có script** (mới ở stage research), nên chỉ đối chiếu được với outline.

## Hạng nguồn (quyết định của fact-checker)

| ID | Researcher ghi | Fact-checker | Lý do |
|---|---|---|---|
| S2 | A (để fact-checker quyết) | **B** | Đây là một chương trong eBook hướng dẫn kiến trúc (bản 2021, có quan điểm tác giả, ví dụ nhắc tới "the new ESB" và GOTO 2016), không phải tài liệu đặc tả hay tài liệu sản phẩm. Theo docs/07 thì sách xếp hạng B. Không ảnh hưởng gì: mọi ý lấy từ S2 đều đã có nguồn A đỡ (SPOF: S3, S4. Bottleneck: S3, S4. Thêm chặng mạng: S3. Lối vào chung: S1, S4, S5). |
| S3 | A, có cờ ai-assisted | **A (giữ)** | Tài liệu chính thức do Microsoft đăng trên Azure Architecture Center, có tác giả, có lịch sử git, mới cập nhật. Đây không phải "nội dung AI không nguồn" (hạng X). Để thận trọng, mình đã kiểm rằng mỗi ý dùng từ S3 còn có thêm một nguồn A khác: offload (S1, S5), nhiều bản (S4 "resiliency and fault tolerance"), đi vòng (S4, S5 MS-SS-2). Riêng "+1 network hop" thì chỉ S3 nói thẳng, nhưng ý này suy ra trực tiếp từ định nghĩa ở S5: "All requests from clients first go through the API gateway, which then routes…". S2 (B) cũng nói ý này. |
| S7 | B | B | OWASP Top 10 là nguồn cộng đồng chuyên gia, chỉ dùng bổ trợ. Đúng tiêu chuẩn mùa 2. |

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Bốn phường, bốn chỗ kiểm tra thẻ bài… mà người lạ vẫn lọt vào." | Hook (VO + on-screen) | ASSUMPTION | — | Nhịp 5 chứng minh (phường nồi quên kiểm). Không clickbait. | — | — |
| 2 | "Làng Đình Sinh giờ có bốn phường nghề: than, rèn, nồi, sửa xe. Khách các xóm đổ về." (bản cũ; VO v3 xem script) · bốn xóm Gốm, Chè, Chài, Lụa | Nhịp 2 | ASSUMPTION | — | Khớp ds21 v2.2 (Than · Rèn · Nồi · Sửa xe) và season-2 §3. Biến thể câu mốc hợp lệ theo bible §5. | — | — |
| 3 | Mỗi phường tự kiểm tra thẻ bài, phát thẻ tre, ghi sổ; khách đông thì trình thẻ 3 lần, xếp hàng 3 lần; khách đi lạc; một phường quên kiểm | Nhịp 3–5 | ASSUMPTION | (S1 "Redundant handling of concerns"; S1 "Complex client code… track multiple endpoints"; S3 "Centralization improves consistency") | Truyện ánh xạ đúng các vấn đề có nguồn. Nhưng có một lỗ hổng liên tục với mùa 1 (xem #F4). | minor (F4) | Xem F4 |
| 4 | Trạm ở cổng: kiểm tra thẻ bài một lần, phát thẻ tre, ghi sổ, chỉ đường; "phường vẫn tự xem sổ quyền"; "ai cũng thêm một chặng"; "một quầy thì tắc, quầy nghỉ là cả làng đứng — nên trạm mở vài quầy" | Nhịp 6 | ASSUMPTION | (S1, S3, S4, S5) | Ánh xạ đúng: offload authN, rate limit, logging, routing. Cái giá đã được nói (bible §7.3). Trạm không quyết việc của phường, khớp S3 "Never offload business logic". "Thẻ bài" = xác thực (ds27), "thẻ tre" = token (ds25, bible §4), không lẫn. | — | — |
| 5 | "Trong hệ thống, cái trạm ấy là **API gateway** — một lối vào chung cho các service phía sau." | Nhịp 7 | FACT | S1, S4, S5 (A); S2 (B) | **verified**. S1: "centralized entry point for managing interactions between clients and application services". S5 §2.7.1: "single entry point for all clients". Chọn chữ "một lối vào chung" thay vì "duy nhất" là đúng với S2 ("for certain groups of microservices"; khuyên nên tách thành nhiều gateway). | — | — |
| 6 | "Mọi yêu cầu qua gateway trước, rồi được chuyển tới đúng service. Gọi là định tuyến — **routing**." | Nhịp 8 VO | FACT | S1, S4, S5 | **verified** cho yêu cầu **từ client** (S5: "All requests from clients first go through the API gateway"). Chữ "mọi yêu cầu" không có giới hạn nên cộng hưởng với lỗi #F1: các service vẫn gọi thẳng nhau, không qua gateway. | minor (F3) | Xem F3 |
| 7 | On-screen nhỏ: "chia tải giữa nhiều bản của **cùng một** service là việc của `load balancer` — hai việc này hay nằm chung một chỗ" | Nhịp 8 on-screen | FACT | S1, S4, S6 (A); S2 (B) | **verified** ở mức chức năng. S6: "distributes your incoming traffic across multiple targets"; ALB cũng "route requests to the correct service based on the content of the URL". S4: gateway cũng "Expose multiple instances of the same service… for load balancing". S1: API Management "doesn't perform any load balancing", tức là không phải sản phẩm gateway nào cũng có chia tải. Câu "hay nằm chung một chỗ" vì vậy đúng, không tuyệt đối. Bàn phân thư = LB, khớp bible §4. | — | — |
| 8 | "Việc service nào cũng phải làm — xác thực, giới hạn tần suất, ghi log — gateway có thể làm thay, một lần." · `cross-cutting concerns` · `authentication` · `rate limiting` · `logging` | Nhịp 9 | FACT | S1, S3, S5 | **verified**. S1 offload list: "Authentication", "Client rate limiting (throttling)", "Logging and monitoring". S1: "Each public-facing service must handle concerns such as authentication, SSL, and client rate limiting". Có chữ "có thể" (S1: "support for other features… can vary"). Visual làm mờ, không xoá, nhãn ở service là đúng với S5 MS-SS-5 ("at both the gateway and service level"). | — | — |
| 9 | "Cái giá: mọi yêu cầu thêm một chặng." · `+1 network hop` | Nhịp 10 | FACT | S3 (A); S2 (B) | **verified**. S3: "The gateway adds a network hop to every request." Không có con số độ trễ, đúng. | — | — |
| 10 | "Một bản gateway thì hỏng là đứng cả, quá tải là nghẽn — nên chạy nhiều bản." · `single point of failure` · `bottleneck` | Nhịp 10 | FACT | S3, S4 (A); S2 (B) | **verified**. S4: "can introduce a single point of failure" / "can introduce a bottleneck". S3: "Avoid single points of failure by running multiple instances of your gateway", "Make sure the gateway doesn't become a bottleneck… sufficiently scalable". | — | — |
| 11 | "Gateway thường chỉ kiểm thô." · on-screen "gateway: kiểm thô (được gọi tới đâu)" | Nhịp 11 | FACT | S5 MS-SS-2 | **partially**. S5 nói gateway **nên** giữ chính sách mức thô ("Permit to Call for a given set of addressable functionalities"). Đó là khuyến nghị, không phải mô tả rằng thực tế gateway "thường" làm vậy. S5 còn nêu phương án gom hết authN lẫn access control về gateway, và S2 viết sản phẩm gateway "apply authorization to the published APIs". Chữ "thường" vì vậy là một khẳng định về thực tế mà nguồn không đỡ. Sai lệch nhỏ, không đổi bài học. | minor (F5) | Xem F5 |
| 12 | "Ai được làm gì với dữ liệu nào — phân quyền chi tiết — service vẫn nên tự kiểm." · `authorization` | Nhịp 11 | FACT | S5 (A); S3 (A); S7 (B) | **verified** ở mức beginner. S5 MS-SS-2: quyền chi tiết "closer to the location of the microservices (e.g., at the micro gateway) or sometimes at the microservice itself". S5 §3.2: "many of the controls… still need to be implemented in the microservice code… not under the impression that an API gateway… will provide all security". S3: "Keep… application-specific authorization in the application"; "Define whether each backend authorizes the original caller…". S7 (B): "usually implemented at the code level". Chữ "nên" đúng với sắc thái của nguồn. Ghi chú: S5 ưu tiên micro gateway đặt sát service, gộp vào "service" ở mức beginner thì chấp nhận được. **⚠ 36 (authZ) đạt.** Sources.md trích sai mục (xem F2), không ảnh hưởng verdict. | minor (F2, chỉ ở sources) | Xem F2 |
| 13 | "Khác với làng ở chỗ: không có luỹ tre nào bắt khách qua trạm. Service còn mở cửa ra ngoài thì người ta đi vòng được" · on-screen "không có luỹ tre tự nhiên" | Nhịp 12 | FACT | S3, S4, S5 | **verified** về nội dung. S3: "Otherwise, clients can connect directly to a backend and bypass authentication, throttling, request inspection, and logging at the gateway". S5 MS-SS-2: "bypassing the API gateway and its protections". Nhịp "Khác với làng" đã có nguồn A, đạt season-2 §2.1. Cách nói về luỹ tre lệch với bảng ẩn dụ series (xem F6). | minor (F6) | Xem F6 |
| 14 | "…nên phải cấu hình service chỉ nhận yêu cầu từ gateway." · on-screen "service chỉ nhận yêu cầu từ gateway" · visual "ô service ấy được khoanh kín, chỉ chừa một cửa nối với gateway" · Takeaway "chỉ nhận yêu cầu đi qua gateway" | Nhịp 12 + Takeaway | FACT | S3, S4, S5 | **partially, gây hiểu lầm**. Xem **F1**. | **major (F1)** | Xem F1 |
| 15 | "Việc nào phường nào cũng phải làm thì nên làm một lần ở cổng." | Câu kết | OPINION | (S1, S3) | Câu của series, khớp outline. Chữ "nên" đúng với S3 ("might not be suitable when… lightweight and… latency-sensitive"). Không đổi thành "phải". | — | — |
| 16 | "Nhưng rồi… trạm ghi giờ theo trống Đình Sinh, thư xóm Chè ghi theo trống xóm Chè." | Teaser | ASSUMPTION | — | Khớp outline hàng 36, cột teaser, và mở đầu hàng 37 ("trạm ở cổng đánh số theo lúc nhận"). ⚠ 37 để ds37 kiểm. | — | — |
| 17 | Outro "Follow kênh và ấn thích để không bỏ lỡ video mới!" | Đuôi tập | — | outro.vi.txt | Đúng nguyên văn, không gắn nhãn, đúng bible §5. | — | — |

## Danh sách lỗi và đề xuất sửa

| # | Mức độ | Nhịp | Vấn đề | Đề xuất sửa (scriptwriter quyết câu chữ) |
|---|---|---|---|---|
| **F1** | **major** | 12 (VO, on-screen, visual) + Takeaway | "phải cấu hình service **chỉ nhận yêu cầu từ gateway**". Hình kèm theo: ô service "khoanh kín, chỉ chừa một cửa nối với gateway". Hai chỗ này cộng lại dạy người mới rằng **mọi** yêu cầu vào service đều phải đi qua gateway, kể cả service gọi service. Điều đó sai. (a) Nguồn chỉ nói về yêu cầu **từ client/bên ngoài**: S3 "accept requests only through the intended gateway path… Otherwise, **clients** can connect directly"; S4 "limiting **public** network access… only accessible via the gateway **or via a private virtual network**"; S5 MS-SS-4 tách riêng "Client to API gateway" và "Service to Service communication", tức là service vẫn nói chuyện trực tiếp với nhau. (b) Mâu thuẫn ngay trong series: ds21–ds23 dựng các phường **đặt hàng trực tiếp với nhau** (rèn cần than, chuỗi Than → Rèn → Xe). Nếu phường Than chỉ nhận người từ trạm thì phường Rèn không đặt than được. (c) Bắt mọi lưu lượng nội bộ vòng qua gateway là cách làm S2 cảnh báo (gateway thành "monolithic aggregator… coupling all the microservices"). | VO, ví dụ: "…Service còn mở cửa ra ngoài thì người ta đi vòng được — nên phải cấu hình để **yêu cầu từ bên ngoài** chỉ vào được qua gateway." On-screen: "**Khác với làng:** luỹ tre phải tự dựng — **yêu cầu từ ngoài** chỉ vào qua gateway". Visual: khoanh kín **mặt hướng ra ngoài** của ô service. Mũi tên service ↔ service bên trong vẫn để nguyên (nếu khung còn chỗ thì thêm một mũi tên mảnh giữa hai ô service). Takeaway: "…và chỉ nhận yêu cầu từ bên ngoài đi qua gateway." Nhãn giữ [S3][S4][S5]. |
| F2 | minor | Ghi chú cho fact-checker / sources.md S5 / notes §2 dòng 5 | Câu "fine-grained authorization may still need to be performed at the microservice since that is the only entity that has the full knowledge of the business logic" được ghi là "§2.7.2" như thể nói về API gateway. Thực ra **§2.7.2 là mục Service Mesh** (PDF dòng 849–861). Nguyên lý vẫn áp dụng được, nhưng trích dẫn đang gán sai ngữ cảnh. Nguồn A đỡ trực tiếp cho ⚠ 36 là MS-SS-2 và §3.2. | sources.md S5: ghi "§2.7.2 (mục Service Mesh): …", đưa MS-SS-2 và §3.2 lên làm căn cứ chính cho nhịp 11. Có thể thêm câu của S3 "Keep… application-specific authorization in the application" làm nguồn A thứ hai. Không cần sửa VO. |
| F3 | minor | 8 (VO) | "Mọi yêu cầu qua gateway trước" không giới hạn là yêu cầu từ client, nên cộng hưởng với F1. | "Mọi yêu cầu **từ ngoài** vào qua gateway trước, rồi được chuyển tới đúng service." Hoặc giữ nguyên nếu đã sửa F1 rõ ràng. Hình mũi tên đã xuất phát từ ô "client", nên đây chỉ là minor. |
| F4 | minor | 3–5 (liên tục với mùa 1) | Ở mùa 1, làng **đã có** một chốt chung: ông Cổng kiểm thẻ bài ở cổng làng (ds27), phát thẻ tre ở cổng chợ (ds25). ds36 mở bằng cảnh mỗi phường tự kiểm mà không nói vì sao, nên người xem mùa 1 sẽ hỏi "ông Cổng đâu?". | Thêm nửa câu ở nhịp 2 hoặc 3, ví dụ: "Đình Sinh lớn tràn ra ngoài cổng làng cũ; phường nào cũng mở cổng riêng ra đường." Câu này còn gài sẵn ý "service mở cửa ra ngoài" của nhịp 12. Có thể cho ông Cổng (bible §3) đứng ở trạm mới. Nếu không đủ âm tiết thì chỉ xử lý bằng visual: cổng làng cũ nằm lọt giữa Đình Sinh đã lớn. |
| F5 | minor | 11 | "Gateway **thường** chỉ kiểm thô" khẳng định một tần suất trong thực tế. Nguồn (S5 MS-SS-2) chỉ **khuyến nghị** gateway giữ phần kiểm thô. | "Gateway **hợp với** kiểm thô: ai được gọi tới đâu." hoặc "Ở gateway, **nên** chỉ kiểm thô." On-screen giữ nguyên. |
| F6 | minor | 12 (VO + on-screen) | "không có luỹ tre nào bắt khách qua trạm" lệch với bảng ẩn dụ của series: bible §2 đặt **luỹ tre = ranh giới mạng**, và ranh giới này có thật trong hệ thống. Chính cách sửa ở S4 ("via a private virtual network") là dựng một luỹ tre. outline-s2 hàng 51 (zero trust: "kể cả trong luỹ tre") cũng cần luỹ tre tồn tại trong hệ thống. Ý đúng ở đây là luỹ tre **không tự có** (on-screen "không có luỹ tre tự nhiên" đã gần đúng ý này). | VO: "Khác với làng ở chỗ: luỹ tre trong hệ thống không tự mọc." Gộp với sửa F1. Visual "luỹ tre mờ thành nét đứt" vẫn dùng được. |
| F7 | minor | sources.md | S2 do researcher xếp hạng A. Fact-checker xếp **B** (sách/eBook hướng dẫn, 2021). | Đổi hạng S2 → B trong sources.md. Không cần đổi nhãn nhịp, vì mọi nhịp có [S2] đều đã có nguồn A đi kèm. |
| F8 | minor (độ dài, không phải lỗi chính xác) | Toàn tập | Header ghi "lệnh đếm của bible §6 sẽ ra khoảng 333". Chạy đúng lệnh của bible trong repo (locale mặc định) thì ra **360**, vượt trần ~330. Con số 333 chỉ ra được khi chạy với `LC_ALL=C`. So sánh cùng một cách đếm với các tập mùa 1: ds25 = 332 (C-locale 316) và đã chạy tới **92s**; ds27 = 329 (308); ds30 = 331 (317); ds36 = 360 (333). Tức là ds36 dài hơn ds25 khoảng 5–8%, nên có nguy cơ quá 90s. | Sửa câu đếm trong header cho đúng. Cắt khoảng 25–30 từ: nhịp 6 (59 từ) có thể dồn "Một quầy thì tắc, quầy nghỉ là cả làng đứng" sang visual, vì nhịp 10 đã nói lại ý này. Bấm giờ bằng giọng Thanh Bình trước storyboard. |

## Kiểm từng ⚠ (season-2 §2.4)

| ⚠ (outline-s2) | Ở đâu trong script | Kết quả |
|---|---|---|
| 36: gateway **không thay** authZ chi tiết trong từng phường | Nhịp 6 ("phường vẫn tự xem sổ quyền"), nhịp 11, Takeaway | **Đạt.** Có nguồn A (S5 MS-SS-2, §3.2; S3), dùng chữ "nên", không tuyệt đối hoá. Visual ổ khoá nhỏ trong mỗi service là đúng. Chỉ có sửa trích dẫn F2 và chữ "thường" ở F5 (minor). |
| 36 (cột nguồn): phải chặn đường đi vòng | Nhịp 12 | **Có nói, có nguồn A**, nhưng phát biểu rộng quá thành "service chỉ nhận yêu cầu từ gateway" → **F1 (major)**. |
| Brief: gateway vs load balancer (outline cột kỹ thuật) | Nhịp 8, dòng nhỏ trên màn hình | **Đạt.** Phân biệt ở mức chức năng, có nói "hay nằm chung một chỗ", không biến thành phân loại sản phẩm. |
| Quy ước thẻ bài / thẻ tre / "dấu" / tiếng mõ (season-2 §5, bible §4) | Toàn tập | **Đạt.** Không có chỗ nào viết "kiểm thẻ tre". Tiếng mõ chỉ xuất hiện ở nhịp 7. Không dùng "dấu" cho hash. |

## Tiêu chuẩn mùa 2 (season-2 §2.1)
- Mỗi giải pháp có ≥1 nguồn A đã mở lại. Lối vào chung / routing: S1, S4, S5. Offload: S1, S3, S5. Cái giá (chặng mạng, SPOF, nghẽn, nhiều bản): S3, S4. AuthZ ở service: S5, S3. Chặn đi vòng: S3, S4, S5. **Đạt.**
- Nhịp "Khác với làng" có nguồn A (S3, S4, S5). **Đạt** về nguồn. Câu chữ cần sửa theo F1 và F6.
- Không có tên sản phẩm nào lên video (bible §7.6). Không có con số kỹ thuật nào. Không dùng vụ Optus. **Đạt.**

## Liên tục series
- ds21: bốn phường đúng. Việc các phường đặt hàng nhau (ds21 nhịp 6) đang **mâu thuẫn** với F1. Đây là lý do chính F1 xếp mức major.
- ds25 / ds27: ánh xạ thẻ tre, thẻ bài, sổ quyền đúng. Chưa giải thích vì sao chốt chung ở cổng làng của mùa 1 không còn (F4).
- ds01 / ds02 / ds09: chỉ nhắc bằng hình (hàng dài, bàn phân thư, quầy đóng). Đúng bible §7.7.
- ds35 → ds36: ds35 chưa có script. Outline hàng 35, cột teaser, đang viết "người lạ đi lạc giữa các phường". Ở mùa 2 "người lạ" là kẻ gian (`nguoiLa`), còn ds36 lại tách hai ý: *khách xóm Chè* đi lạc, *người lạ* lọt vào. **Ghi chú cho ds35 (không tính lỗi cho ds36):** teaser ds35 nên viết "khách các xóm đi lạc giữa các phường; có phường quên kiểm thẻ bài" cho khớp với ds36.
- ds36 → ds37: teaser khớp outline hàng 37. Ghi chú nhỏ: ở ds36 yêu cầu được vẽ thành *khách*, còn teaser nói *thư*. Bible §4 cho phép cả hai ("người dân gửi/nhận tin"), nên không tính là lỗi. Storyboard có thể cho vài lá thư đi qua trạm ở nhịp 6 để nối sang tập sau.

## Code
- Không có code trên màn hình, không có `research/code/`, nên không có gì để chạy lại. Thuật ngữ trên màn hình là đúng tên khái niệm chuẩn.

## Hook & tiêu đề
- Hook #1 được nhịp 5 (vấn đề) và nhịp 9/12 (giải pháp kèm giới hạn) chứng minh. Tiêu đề "Mỗi phường một cái cổng" mô tả đúng vấn đề. Không clickbait.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII. Không có tên công ty, sản phẩm hay sự cố thật trên video.
- [x] Checklist ẩn danh: không áp dụng (không có EXPERIENCE).
- [x] Checklist bảo mật (authN/authZ ở mức khái niệm): chỉ có nội dung phòng thủ (kiểm quyền ở service, chặn đường đi vòng). Không có exploit, payload hay CVE. Nhịp 12 chỉ mô tả *rằng* có thể đi vòng và cách phòng, không hướng dẫn tấn công.
- [x] Kẻ gian là người lạ mặt trống, không gắn với xóm hay nhóm người nào (season-2 §4). Không xóm nào là "xóm xấu".

## Tổng kết
- Blocker: 0 · **Major: 1** (F1) · Minor: 7 (F2–F8)
- **Verdict: failed.** Chỉ cần sửa F1 (vài chữ ở nhịp 12, on-screen, visual và Takeaway) là có thể re-check nhanh. Các lỗi minor nên sửa cùng lúc, nhất là F6 (gộp được với F1) và F8 (độ dài).

## Re-check (v2) — 2026-11-01

- **Script đã kiểm:** script.vi.md (v2). Lệnh bible §6 (locale mặc định) ra **330** (C-locale ra 299), vừa đúng trần ≤ 330. Timeline kết thúc 84s, chưa tính outro.
- Phương pháp: đọc lại toàn bộ 14 nhịp, Takeaway và ghi chú. Đối chiếu sources.md mới (S2 → B; S5 §2.7.2 ghi rõ là mục Service Mesh; thêm câu S3 "Keep redirects that depend on business state or application-specific authorization in the application."). Các câu này đã được kiểm nguyên văn ở vòng 1 (PDF NIST, trang S3 `ms.date 2026-09-23`). Không có nguồn mới cần mở.

| Lỗi vòng 1 | Trạng thái | Ghi chú |
|---|---|---|
| F1 (major) "service chỉ nhận yêu cầu từ gateway" | **resolved** | Nhịp 12, VO: "phải cấu hình để yêu cầu từ ngoài chỉ vào qua gateway". On-screen: "**yêu cầu từ ngoài** chỉ vào qua gateway". Visual chỉ khoanh mặt hướng ra ngoài, giữ mũi tên Rèn → Than ở nhịp 6/7/8/12. Takeaway có thêm "Các service vẫn gọi trực tiếp cho nhau được", đúng với S5 MS-SS-4 (tách "Client to API gateway" và "Service to Service communication"). Khớp S3 ("clients can connect directly") và S4 ("public network access… or via a private virtual network"), cũng khớp ds21–23. |
| F2 (minor) trích §2.7.2 | resolved (sources.md) | sources.md S5 đã ghi mục Service Mesh, chỉ là nguyên lý chung. Nhãn nhịp 11 là [S5][S3] + bổ trợ [S7], có nguồn A. Còn sót trong `research/notes.md` dòng 31 và 69 (vẫn ghi "S5 §2.7.2" như căn cứ) → N4. |
| F3 (minor) "Mọi yêu cầu" | resolved | "Mọi yêu cầu từ ngoài vào qua gateway trước", đúng S5 "All requests from clients first go through…". |
| F4 (minor) chốt chung mùa 1 | resolved | Nhịp 2: "tràn ra ngoài cổng làng cũ… mỗi phường mở cổng riêng ra đường". Visual: cổng làng cũ của ông Cổng lọt giữa Đình Sinh đã lớn. Ông Cổng ngồi ghế tre ở trạm mới, đúng dấu hiệu nhân vật trong bible §3. Câu mới là ASSUMPTION, không mâu thuẫn với ds25/ds27, đồng thời gài sẵn "service mở cửa ra ngoài" cho nhịp 12. |
| F5 (minor) "thường chỉ kiểm thô" | resolved | "Gateway hợp với kiểm thô" là khuyến nghị, khớp S5 MS-SS-2. VO bỏ cụm "phân quyền chi tiết" nhưng on-screen vẫn giữ; câu "Ai được làm gì với dữ liệu nào, service vẫn nên tự kiểm" vẫn đúng. ⚠ 36 (authZ) vẫn đạt. |
| F6 (minor) luỹ tre | resolved | "luỹ tre trong hệ thống không tự mọc" / "luỹ tre phải tự dựng". Luỹ tre vẫn là ranh giới mạng (bible §2), khớp cách sửa "private virtual network" của S4, và không chặn ý zero trust ở hàng 51. Nhịp "Khác với làng" vẫn có nguồn A (S3, S4, S5). |
| F7 (minor) hạng S2 | resolved | S2 = B. Nhãn nhịp 7 và 10 bỏ [S2]; nhịp 7 vẫn có S1, S4, S5, nhịp 10 vẫn có S3, S4 (đều hạng A). |
| F8 (minor) độ dài | resolved (cần bấm giờ) | Lệnh bible ra 330 = trần. Cùng cách đếm thì ds27 ra 329, ds30 ra 331, còn ds25 ra 332 và dựng ra 92s, nên ds36 v2 có thể sát 90s. QA phải bấm giờ bằng Thanh Bình. Header còn chưa cập nhật số đếm → N2. |

### Lỗi mới

| # | Vị trí | Vấn đề | Mức độ | Đề xuất sửa |
|---|---|---|---|---|
| N1 | Nhịp 6 VO + on-screen | "trạm thành chỗ **ai cũng** phải qua" / "ai cũng phải qua trạm", trong khi visual cùng nhịp cho người phường rèn sang thẳng phường than, không qua trạm. Hai chỗ này lệch nhau một chút, và đang ngược đúng bài học của F1. | minor | "**khách nào cũng** phải qua trạm" (on-screen: "khách nào cũng phải qua trạm"). Câu này không làm tăng số âm tiết. |
| N2 | Header script | Câu đếm vẫn ghi "Mình không có shell… v2 ra khoảng ~325–330". Số đo thật: 330 (locale mặc định), 299 (C-locale). | minor | Ghi đúng "lệnh bible §6: 330" và để lại việc bấm giờ cho QA. |
| N3 | Nhịp 9 VO | Sau khi bỏ dấu "—", câu thành "Việc service nào cũng phải làm, xác thực, giới hạn tần suất, ghi log, gateway có thể làm thay một lần." Danh sách lẫn với chủ ngữ, TTS dễ đọc thành một chuỗi khó hiểu. Đây không phải lỗi chính xác. | minor | Dùng dấu hai chấm, ví dụ "Việc service nào cũng phải làm: xác thực, giới hạn tần suất, ghi log. Gateway có thể làm thay, một lần." Dấu ":" và "." không bị `wc -w` đếm thành từ. |
| N4 | research/notes.md dòng 31, 69 | Vẫn ghi "S5 §2.7.2" là căn cứ cho ý authZ ở gateway, chưa sửa theo F2. | minor | Sửa notes cho khớp sources.md ("§2.7.2, mục Service Mesh, chỉ là nguyên lý chung; căn cứ chính MS-SS-2, §3.2, S3"). |

**Nhất quán:** bốn phường, ông Cổng, thẻ bài, thẻ tre, sổ quyền đều đúng bible và mùa 1. Teaser khớp hàng 37; visual nhịp 14 có "lá thư vừa qua trạm" để nối khách sang thư. Không có tên sản phẩm, con số kỹ thuật hay PII. Nội dung bảo mật vẫn chỉ ở mức phòng thủ.

**Verdict:** **passed**, gồm 0 blocker, 0 major, và 4 minor mới (N1–N4). Nên sửa N1 và N3 trước khi dựng VO. QA phải bấm giờ (F8).


## Re-check độc lập v3 — 2026-11-04

**Bản đã kiểm:** `script.vi.md` v3 (2026-11-03, concept xóm), toàn bộ VO, on-screen, visual, Takeaway và outro. Reviewer độc lập với người viết/dựng; không sửa script. **Kết luận hiện hành: passed** (0 blocker, 0 major). Các kết luận failed phía trên là lịch sử vòng v1.

### Nguồn đã tự mở lại

Ngày 2026-11-04, mở và đọc trực tiếp các tài liệu chính thống sau bằng web tool; không chỉ dựa trên tóm tắt researcher:

- [S1 — API gateways](https://learn.microsoft.com/en-us/azure/architecture/microservices/design/gateway): lối vào tập trung, reverse proxy/routing, các chức năng chung có thể offload, sản phẩm tầng 7 có thể kiêm chia tải.
- [S3 — Gateway Offloading](https://learn.microsoft.com/en-us/azure/architecture/patterns/gateway-offloading): khả năng gom việc chung, thêm chặng mạng, nhiều instance, nguy cơ nghẽn, cấu hình chống client đi vòng, giữ logic nghiệp vụ trong ứng dụng. Nội dung hiện hành tiếp tục hỗ trợ script.
- [S4 — Gateway Routing](https://learn.microsoft.com/en-us/azure/architecture/patterns/gateway-routing): định tuyến nhiều service hoặc nhiều instance, nguy cơ SPOF/nghẽn, hạn chế đường public vào backend.
- [S5 — NIST SP 800-204, PDF gốc](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-204.pdf): MS-SS-2, PDF trang 26–27 (số in 18–19), phân biệt quyền thô ở gateway với quyền chi tiết ở gần/trong microservice; MS-SS-4, PDF trang 30 (số in 22), phân biệt client–gateway và service–service; MS-SS-5 yêu cầu theo dõi ở cả gateway và service.
- [S6 — AWS Application Load Balancer](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/introduction.html): chia lưu lượng tới nhiều target, định tuyến theo nội dung tầng ứng dụng. Không biến gateway/LB thành hai loại sản phẩm loại trừ nhau.

### Đối chiếu khẳng định v3

| Phần | Phân loại / verdict | Căn cứ và giới hạn |
|---|---|---|
| Nhịp 1–6: mỗi phường tự kiểm, khách đi lạc, trạm chung, cái giá | ASSUMPTION, đạt | Truyện hư cấu, không có số liệu thật. Bốn phường Than/Rèn/Nồi/Sửa xe đúng series. Cụ Bá quyết việc chung đúng season-2 §1. Ông Cổng chuyển về trạm; thẻ bài = authN, thẻ tre = rate-limit token, sổ quyền = authZ. |
| Nhịp 7: API gateway là lối vào chung | FACT, verified | S1/S4/S5. Không khẳng định cả hệ thống chỉ được có một gateway. |
| Nhịp 8: request bên ngoài qua gateway và routing; dòng nhỏ LB | FACT, verified | S1/S4/S5/S6. Dòng nhỏ nói về hai chức năng, có thể cùng một chỗ; không phủ nhận L7 LB định tuyến nhiều service. |
| Nhịp 9: có thể gom xác thực, rate limiting, logging | FACT, verified | S1/S3/S5. Giữ chữ “có thể”; nhãn trong service chỉ mờ, không xoá hẳn. Log gateway không thay log nghiệp vụ. |
| Nhịp 10: thêm chặng, một bản có thể thành SPOF/nghẽn, nhiều bản | FACT, verified | S3/S4. Cụm “mọi yêu cầu” đọc trong ngữ cảnh request từ ngoài đã xác định ở nhịp 8; không đổi hình thành mọi lưu lượng nội bộ phải qua gateway. Không có benchmark độ trễ. |
| Nhịp 11: gateway hợp kiểm thô, service nên kiểm quyền chi tiết | FACT, verified | S5 MS-SS-2 là nguồn A trực tiếp; S3 bổ trợ. Giữ “nên”, không tuyệt đối hoá mọi hệ thống. |
| Nhịp 12: cấu hình chặn đi vòng từ ngoài | FACT, verified | S3/S4/S5. VO/on-screen đều giới hạn “từ ngoài”; visual giữ Rèn → Than bên trong ranh giới. “Luỹ tre không tự mọc” nói về cấu hình, không phủ nhận ranh giới mạng. |
| Nhịp 13: câu kết | OPINION, đạt | Khuyến nghị của series, có chữ “nên”; khi dựng giữ ngữ cảnh câu kết, không trình bày như định luật kỹ thuật. |
| Nhịp 14 và outro | ASSUMPTION / CTA, đạt | Teaser “Trống xóm nào giờ xóm ấy” (người dùng đổi từ “giờ làng ấy” ngày 2026-11-05; đã đổi tên ds37 và outline-s2 hàng 37 cho khớp); outro nguyên văn file series. |

### Kiểm các ⚠ và thay đổi sau vòng v2

- **⚠ 36 authZ:** đạt; service vẫn kiểm quyền chi tiết. **⚠ 36 bypass chỉ cho bên ngoài:** đạt; giữ liên lạc nội bộ Rèn → Than ở nhịp 6/7/8/12. Đây là yêu cầu bắt buộc chuyển tiếp sang storyboard/QA.
- N1 đã sửa thành “khách nào cũng”; N2 header đã có số đếm; N3 nhịp 9 đã tách danh sách và câu; N4 notes dòng 31/69 đã dùng MS-SS-2 và §3.2 làm căn cứ chính. Bảng notes dòng 17 còn nhắc §2.7.2 nhưng không dùng đơn độc; không ảnh hưởng script.
- V3 chỉ thay bối cảnh thị trấn/làng khác sang làng và các xóm; các FACT kỹ thuật không đổi. Không có dân số mùa 2; bà Thơm có giỏ đeo hông, không biến người lạ thành người thuộc một xóm cụ thể.
- Chạy đúng lệnh bible §6, locale mặc định: **326**, đạt trần ≤330. Chưa có VO v3 tại thời điểm kiểm; **độ dài thực và phát âm phải đo/nghe ở production/QA**, không dùng timeline giả định để chứng nhận thời lượng.
- Hook được nhịp 5 và giải pháp chứng minh; không clickbait. Không code để chạy, không số liệu kỹ thuật, PII, credentials hay ví dụ sự cố thật. Bảo mật chỉ ở mức khái niệm phòng thủ.

**Gate fact-check v3: passed.** Gate QA vẫn pending; chỉ sản xuất bản vi, không tự publish.

## Re-check wording 2026-11-05

Phạm vi: diff `/tmp/ds36-script-before.md` với `script.vi.md`. Chỉ đổi VO: "kiểm" thành "kiểm tra" ở nhịp 1 (+ dòng hình/VO mục hook), 3, 5, 6, 11 (gồm "kiểm tra thô", "tự kiểm tra"). Không có thay đổi nào khác (diff chỉ 5 dòng bảng + 1 dòng hook).

1. **Nghĩa kỹ thuật: không đổi.** "kiểm tra thẻ bài" = xác thực (authN), "kiểm tra thô" = quyền mức thô ở gateway, "tự kiểm tra" = service tự kiểm quyền chi tiết. Phân loại ASSUMPTION (nhịp 1–6) và FACT [S5][S3] (nhịp 11) và các nguồn [S#] giữ nguyên, vẫn đúng. Khuyến nghị "hợp với", "nên" (F5) giữ nguyên.
2. **Thuật ngữ:** "kiểm tra thô" là dạng đầy đủ của "kiểm thô" trong fact-check (F5, hàng 11, hàng 12) và notes; glossary không có mục riêng cho "kiểm thô". Khác biệt VO "kiểm tra thô" với on-screen nhịp 11 "kiểm thô" và on-screen nhịp 1/5/6 ("kiểm", "kiểm thẻ bài") là khác biệt kiểu chữ rút gọn, không phải khác nghĩa; chữ on-screen ngắn là thông lệ. Khuyến nghị (không bắt buộc, chưa đổi): để đồng bộ có thể đổi on-screen thành "kiểm tra thô", nhưng cần kiểm tra vừa khung chữ. Không phải lỗi.
3. **Chỗ trích nguyên văn VO cũ cần đồng bộ (minor, chưa sửa):**
   - `fact-check.md` hàng 1, 3, 4 (trích "kiểm thẻ bài", "tự kiểm", "quên kiểm") và hàng 11/12 ("kiểm thô", "tự kiểm"): là trích cũ, nên cập nhật khi tiện.
   - `publish.md` dòng 9: "Bốn phường, bốn chỗ kiểm thẻ bài…" (nên khớp VO mới); dòng 13 "tự kiểm quyền chi tiết" là câu caption riêng, không cần.
   - `storyboard.md` dòng 12, 17: cột on-screen giữ nguyên là đúng; cột VO nếu có trích thì cần cập nhật.
   - Artifact đã dựng/đã render vẫn mang VO cũ: `video/content.json` (text + tts_text), `assets/audio/vo.vi/vo.json`, `video/words.json`, `video/cues.json`, `captions/ds36.vi.srt`, `exports/*.vi.srt`, và audio TTS đã sinh. Nếu muốn video khớp script mới thì phải sinh lại TTS, align và render lại; ngược lại script và video lệch nhau.
4. **Độ dài (minor, phát sinh do đổi chữ):** lệnh bible §6 (locale mặc định) nay ra **332** (trước đổi: 326), vượt trần mùa 2 ≤ 330 (season-2 §2.4) 2 từ. Header script dòng 6 vẫn ghi 326, cần cập nhật. Đây không phải lỗi chính xác kỹ thuật; scriptwriter quyết định hoặc chấp nhận (ds25 = 332 đã chạy ~92s) hoặc quay lại một số chỗ "kiểm tra" thành "kiểm" (ví dụ nhịp 6, nhịp 11 câu hai) để về ≤ 330. Bấm giờ vẫn ở QA.

**Kết luận: pass về nội dung/độ chính xác.** `gates.fact_check` giữ `passed`. Hai việc cần xử lý: số đếm 332 và đồng bộ trích dẫn/artifact (mục 3, 4).

## Ghi chú 2026-11-05 — "giờ Mão / giờ Thìn" (nhịp 14)
Chữ trên hai lá thư ở nhịp 14 là minh hoạ hư cấu (ASSUMPTION), không phải claim kỹ thuật; khớp outline-s2 hàng 37 ("thư xóm Chè ghi giờ Thìn, thư Đình Sinh ghi giờ Mão"). Người dùng quyết định giữ (2026-11-05). Không cần nguồn ở tập này; ds37 chịu trách nhiệm kiểm chứng phần giờ cổ truyền.
