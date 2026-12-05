# Notes — SYS-01 Khi nào KHÔNG nên dùng Microservices?

Tóm tắt: mọi khẳng định bên dưới gắn ID trong `sources.md`. Nhãn **FACT** = nguồn mô tả đặc điểm/cơ chế; **OPINION** = khuyến nghị của tác giả (Fowler) hoặc suy ra từ tiêu chí của vendor, script phải gắn "theo ..." / "nhiều kiến trúc sư khuyên ...", không nói như định luật.

## Khẳng định và mức độ kiểm chứng
| # | Khẳng định (brief) | Loại | Nguồn | Kết quả |
|---|---|---|---|---|
| 1 | Microservices = ứng dụng gồm nhiều service nhỏ, tự chủ, triển khai độc lập, giao tiếp qua mạng/API | FACT | S1, S6 | verified. Lưu ý: S1 nói "well-defined APIs"; S6 nói "lightweight mechanisms, often an HTTP resource API". "Qua mạng" là hệ quả (mỗi service chạy tiến trình riêng, S6 "each running in its own process"). Nên nói "mỗi service một tiến trình riêng, gọi nhau qua API" thay vì khẳng định cứng mọi giao tiếp đều là HTTP. |
| 2a | Gọi hàm thành gọi từ xa: tốn hơn, có thể lỗi | FACT | S6 ("Remote calls are more expensive than in-process calls"; "Any service call could fail...") ; S1 (chuỗi gọi dài thì độ trễ tăng); S2 | verified |
| 2b | Dữ liệu phân tán khó nhất quán | FACT | S1, S3 | verified. Cách nói đúng: mỗi service giữ dữ liệu riêng nên thường không còn giao dịch ACID trọn vẹn qua nhiều service, phải chấp nhận nhất quán cuối cùng (eventual consistency) hoặc dùng pattern bù trừ. Không nói "không bao giờ có ACID" (S1: "it's unlikely..."). |
| 2c | Vận hành/triển khai/giám sát nhiều thành phần hơn | FACT | S1 ("more moving parts", "mature DevOps culture", log tương quan), S2 | verified |
| 2d | "Mỗi service đơn giản hơn nhưng cả hệ phức tạp hơn" | FACT | S1 | verified, nguyên văn là câu tóm gọn rất hợp cho video |
| 3a | Đội nhỏ không nên | PARTIAL / OPINION | S1 ("Skill set"; "mature DevOps culture"), S2 ("more suitable for organizations that have advanced technical capabilities"), S4, S6 ("team skill") | **Cần viết lại.** Không nguồn nào nói thẳng "đội nhỏ thì đừng". Điều nguồn nói là: cần năng lực DevOps/kỹ năng hệ phân tán; microservices được nêu như lợi ích cho nhiều đội làm độc lập. Lưu ý S1 còn nói mỗi microservice nên đủ nhỏ để "a single small team" làm, tức đội nhỏ vẫn có thể sở hữu 1 service. Cách nói đúng: "Nếu đội chưa có năng lực vận hành/giám sát hệ phân tán thì chi phí cao hơn lợi ích" (FACT từ S1/S2) và "nhiều người khuyên 'đa số hệ thống nên bắt đầu monolith'" (OPINION S4). Tránh "dưới N người thì không nên" (không có nguồn cho con số nào). |
| 3b | Ranh giới miền chưa rõ thì không nên | FACT (antipattern) + OPINION | S1 (antipattern: thiếu hiểu biết miền => ranh giới lệch), S5 (khó vạch ranh giới đúng từ đầu; refactor giữa service khó hơn nhiều), S3, S7 (monolith vẫn hợp lệ khi chưa có tri thức miền vững) | verified. Phần "refactor giữa service khó hơn trong monolith" là nhận định của Fowler và cũng có trong S6 (đồng tác giả) — gắn "theo Martin Fowler". S1 là nguồn A cho antipattern. |
| 3c | Sản phẩm đang tìm hướng đi (mới, chưa chắc có người dùng) | OPINION | S5 (Yagni, "build a new application as a monolith initially"), S4, S2 (microservices hợp "frequent updates, complicated domain") | **Chỉ là OPINION của Fowler**, có phản biện ngay trong S5 ("by no means unanimous"). Không có nguồn A nói thẳng. Script nói "Nhiều kiến trúc sư (như Martin Fowler) khuyên...". |
| 3d | "Domain đơn giản thì microservices thừa" | FACT từ bảng S2 + OPINION | S2 (bảng: microservices hợp "Complicated domain. Frequent updates."; "complexity must match the domain") | verified ở mức tiêu chí chọn; "thừa" là diễn giải, nên nói "bảng của Azure xếp microservices cho miền phức tạp, thay đổi thường xuyên". |
| 4 | Modular monolith là phương án giữa | OPINION/phần FACT | S5 ("design a monolith carefully, paying attention to modularity within the software, both at the API boundaries and how the data is stored"), S4 ("good modularity within that monolith") | partially. Có nguồn B cho ý "monolith tổ chức module tốt". **Chưa tìm được nguồn A định nghĩa cụm "modular monolith"** (xem dưới). Dùng cách nói mô tả "chia module rõ ràng trong một ứng dụng", không dựa vào thuật ngữ như khái niệm chuẩn. Sắc thái S5: giữ modular đủ tốt để sau này tách là kỷ luật khó, "I'd feel much more comfortable... if I'd heard a decent number of stories where it worked out that way" — nên không hứa modular monolith "dễ tách sau". |
| 5 | Không nêu tên công ty/vụ việc | quy ước | — | Tuân thủ. Notes này không dùng case study có tên. |

## Ví dụ mở đầu
Brief: "ứng dụng nhỏ tách thành 12 service; gọi hàm thành gọi qua mạng, lỗi không biết ở đâu". Đây là **tình huống giả định**; không tìm được postmortem công khai hạng A/B phù hợp mà không cần nêu tên công ty. Script phải ghi rõ "ví dụ giả định" (hoặc "một tình huống thường gặp" gắn nhãn minh hoạ), không nói "có thật", không nói con số 12 như thống kê. Cơ chế đằng sau có nguồn: log tương quan khó (S1), chuỗi gọi dài tăng độ trễ (S1), chatty => nên gộp service (S3).

## Sắc thái / hiểu lầm phổ biến (để scriptwriter không đơn giản hoá sai)
1. Không phải "microservices tệ". S1/S2/S4 đều nêu lợi ích thật (triển khai độc lập, scale từng phần, cô lập lỗi) khi miền phức tạp, nhiều đội, cập nhật thường xuyên. Thông điệp đúng: "đúng chỗ thì tốt, sai chỗ thì đắt", không phải "đừng bao giờ".
2. Cũng không phải "monolith luôn tốt". S7 (AWS) lưu ý monolith cấu trúc kém sinh khó bảo trì, release phải phối hợp nhiều đội. Monolith không modular không phải phương án giữa.
3. Hiểu lầm "microservices = nhiều service nhỏ nhất có thể". S1: "Avoid creating overly granular services, which can increase complexity and reduce performance." S3: chatty => cân nhắc gộp.
4. "Dùng Kubernetes/container = microservices": không đúng; container và Kubernetes là công cụ triển khai (ngoài phạm vi, S1 chỉ nói container phù hợp với microservices).
5. Nhiều service chung một database là chưa đạt nguyên tắc (S1/S3): shared schema gây coupling. Có thể bỏ khỏi video vì thời lượng.
6. Quan điểm Fowler là 2015 và là của một tác giả; ông tự nói giới trong ngành "by no means unanimous" (S5). Chỉ trích dẫn dưới dạng "theo Martin Fowler", không làm quy tắc chung.
7. Dữ liệu: "microservices không thể có giao dịch" quá cứng. Đúng hơn: giao dịch ACID xuyên service thường không dùng được/không kinh tế, nên dùng nhất quán cuối cùng, saga, bù trừ (S1, S3).
8. Không nêu số "bao nhiêu người", "bao nhiêu service", "chậm hơn bao nhiêu lần" như quy tắc, không nguồn nào cho số.

## Số liệu trên màn hình (khuyến nghị)
**Không có số nào cần/được phép đưa lên hình** từ nguồn. Số "12 service" trong ví dụ mở đầu chỉ là giả định minh hoạ, phải ghi "ví dụ giả định". Demo đo tự làm ở `research/code/` (gọi hàm vs HTTP loopback: ~0,1 µs vs ~115 µs, hàng trăm đến hơn nghìn lần, Python 3.9.6, macOS arm64) **không khuyến nghị đưa lên video**: loopback cùng máy không đại diện mạng thật, đồng hồ đo hàm quá sát độ phân giải, tỉ lệ dao động 900–1400. Nếu muốn, dùng định tính "chậm hơn nhiều bậc độ lớn" kèm "đo trên một máy, ví dụ minh hoạ", và điều này vẫn cần fact-checker cho phép.

## Không tìm được nguồn
- **Nguồn hạng A nói thẳng "đội nhỏ thì đừng dùng microservices"**: không có. Bỏ cách nói tuyệt đối; dùng tiêu chí năng lực/DevOps (S1, S2) và gắn OPINION cho phần còn lại (S4, S5).
- **Nguồn hạng A cho "sản phẩm mới/chưa rõ hướng đi nên bắt đầu monolith"**: chỉ có S5 (B, OPINION). Gắn "theo Martin Fowler".
- **Nguồn hạng A/B định nghĩa "modular monolith" như thuật ngữ**: không mở được trang AWS riêng cho modular monolith (URL dự đoán trả nội dung rỗng), và trong S1/S2/S4/S5/S6 không có cụm này (S5 chỉ mô tả "modularity within the software", chú thích "duolith" cho vài service thô). Không dùng cụm "modular monolith" như thuật ngữ có định nghĩa chuẩn; nếu dùng, nói "monolith chia module rõ ràng" và để fact-checker/scriptwriter cân nhắc. (Đã không thử nguồn hạng C.)
- **Con số cụ thể** (số người tối thiểu, tỉ lệ dự án microservices thất bại, % chậm đi, độ trễ ms): không tìm thấy nguồn A/B => không đưa vào.
- **Postmortem/case study công khai** cho ví dụ "tách 12 service": không tìm; ví dụ mở đầu là giả định.
- Không khẳng định "distributed monolith" (ds21 đã bác: không nguồn A/B định nghĩa cụm này).
