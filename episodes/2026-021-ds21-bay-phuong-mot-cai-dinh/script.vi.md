# Script (vi) — Bảy phường cho một cái đinh

- **ID:** 2026-021-ds21-bay-phuong-mot-cai-dinh
- **Series:** Chuyện làng Đình Sinh — tập 21/30 (xem `series/dinh-sinh/bible.md`)
- **Phiên bản:** v2.2
- **Số âm tiết (VO):** ~319 → **Ước lượng:** ~88–90s
- **Ý chính:** Tách ra có giá: mỗi lần đi qua ranh giới là chậm hơn và có thể hỏng; nếu tách, tách theo việc độc lập, không theo công đoạn.

## Phương án hook
1. (Hình) Một cái đinh nhỏ xíu được chuyền tay qua bảy cổng phường, mỗi cổng một người đưa tin, một tờ biên nhận. VO: "Một cái đinh… đi qua bảy phường."
2. "Ở Đình Sinh, rèn một cái đinh mất hai ngày. Không phải vì rèn khó."
3. "Cả làng tách phường cho nhanh. Cái đinh lại chậm nhất từ trước tới nay."
**Chọn:** #1 — sự vô lý (đinh nhỏ, đường dài) tự kể chuyện khi tắt tiếng; được giải ở nhịp 4–5.

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–3s | Một cái đinh… đi qua bảy phường. | **1 cái đinh · 7 phường** | Bản đồ làng: đường chấm đỏ son nối bảy cổng phường, cái đinh nhỏ ở đầu đường. | ASSUMPTION |
| 2 | 3–8s | Làng Đình Sinh, năm ấy có bảy nghìn người. Cả làng thi nhau tách phường. | Cartouche: **Làng Đình Sinh · 7.000 người** | Biển phường mới treo khắp các xóm; người khiêng đe, khiêng bễ đi ngang làng. | ASSUMPTION |
| 3 | 8–13s | Cái đinh có bảy công đoạn — mỗi công đoạn thành một phường. | **Mỗi công đoạn — một phường** | Bảy cổng phường rải ở năm xóm, mỗi cổng một biển: Nung · Kéo · Chặt · Đập mũ · Mài · Tôi · Gói. | ASSUMPTION |
| 4 | 13–23s | Lúc hai phường: thêm một lá thư, không sao. Bảy phường: mỗi lần chuyển là một lá thư, một lần chờ, một tờ biên nhận. | **2 phường: ổn · 7 phường: thư, chờ, biên nhận × 7** | Đội đưa tin (khăn màu, từ tập 2) chạy giữa các cổng; chồng biên nhận đóng dấu cao dần. | ASSUMPTION |
| 5 | 23–30s | Hôm phường tôi thép nghỉ, sáu phường kia đứng chờ. Bà Hai đặt một cái đinh, chờ hai ngày. | **Một phường nghỉ — cả bảy đứng** | Cổng phường tôi thép đóng then; sáu phường kia ngồi chờ; bà Hai chống cằm ở quầy. | ASSUMPTION |
| 6 | 30–44s | Cụ Bá họp làng: công đoạn nào luôn đi cùng nhau thì gộp về phường rèn, làm trọn cái đinh. Chỉ tách những việc độc lập: than cho cả làng, rèn, nồi, sửa xe. Cái giá: các phường vẫn phải đặt hàng nhau — rèn cần than, xe cần đinh. | **Gộp công đoạn đi cùng nhau · tách việc độc lập** · Than · Rèn · Nồi · Sửa xe · *cái giá: các phường vẫn đặt hàng nhau* | Cụ Bá vuốt râu ở đình; bảy cổng công đoạn gộp thành phường Rèn; cạnh đó là ba phường độc lập: Than (cấp than cho rèn, nồi và các nhà), Nồi, Sửa xe. Mũi tên đặt hàng: Than → Rèn → Sửa xe. | ASSUMPTION |
| 7 | 44–50s | *(tiếng mõ)* Trong hệ thống, mỗi phường ấy là một **microservice**: service nhỏ, chạy riêng, nói chuyện qua mạng, triển khai độc lập. | **MICROSERVICES** | Mặt sau tờ giấy: các ô service nhỏ (biểu tượng cổng phường) nối nhau bằng mũi tên mạng. | FACT [S1][S2] |
| 8 | 50–56s | Nhưng gọi qua mạng đắt hơn gọi trong cùng một chỗ. Chuỗi A gọi B, B gọi C càng dài, độ trễ càng cộng dồn. | `network cost` · A → B → C… độ trễ cộng dồn | Chuỗi bảy ô; đồng hồ cát nhỏ ở mỗi mũi tên, cộng thành đồng hồ lớn. | FACT [S1][S2] |
| 9 | 56–62s | Lời gọi nào cũng có thể hỏng vì bên kia không sẵn sàng — **partial failure**. Hệ thống phải được thiết kế để chịu được. | `partial failure` · một ô hỏng, cả chuỗi kẹt | Một ô xám (biểu tượng cổng đóng then); các mũi tên sau nó đứt. | FACT [S1] |
| 10 | 62–67s | Mỗi service thêm là thêm việc triển khai, theo dõi, xử lý lỗi — **operational overhead**. | `operational overhead` · deploy · monitoring · xử lý lỗi | Mỗi ô có thêm một sổ trực, một người canh. | FACT [S4][S2] |
| 11 | 67–74s | Tách theo công đoạn thì các service phải đổi cùng nhau, gọi nhau liên tục — dấu hiệu chúng nên là một. Hãy tách theo **năng lực nghiệp vụ** độc lập. | ✗ tách theo bước xử lý · ✓ tách theo `business capability` | Bảy ô nhỏ "chatty" gộp lại thành ô "Rèn"; bên cạnh là ba ô độc lập "Than", "Nồi", "Sửa xe". | FACT [S1][S2][S3] |
| 12 | 74–79s | Khác với làng ở chỗ: mạng nhanh hơn người đưa tin rất nhiều. Nhưng một yêu cầu có thể đi qua rất nhiều lời gọi. | **Khác với làng:** mạng nhanh — nhưng lời gọi nhiều, và lời gọi nào cũng có thể hỏng | Người đưa tin thu nhỏ thành tia chớp; số tia chớp nhân lên dày đặc. | FACT [S2][S5] |
| 13 | 79–85s | Tách ra không tự làm việc đơn giản hơn. Nó chuyển một phần cái phức tạp ra đường làng. | Cartouche đỏ son: *"Tách ra không tự làm việc đơn giản hơn. Nó chuyển một phần cái phức tạp ra đường làng."* | Mặt trước tờ tranh: bốn phường Than, Rèn, Nồi, Sửa xe; đường làng giữa chúng tấp nập người đưa phiếu đặt hàng; dấu đỏ góc tranh. | OPINION (câu kết của series, đúng về kỹ thuật [S2]) |
| 14 | 85–89s | Nhưng rồi… phường rèn đổi mẫu phiếu đặt hàng. | **Tập sau:** Phiếu mới, phường cũ | Bác Thiết đóng đinh treo một mẫu phiếu mới lên cổng phường rèn. | ASSUMPTION |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` (hư cấu / minh hoạ)

## Code trên màn hình
Không có code. Thuật ngữ trên màn hình: `microservices`, `network cost`, `partial failure`, `operational overhead`, `business capability`.

## Takeaway (1 câu)
Microservices đổi cái phức tạp bên trong lấy cái phức tạp trên mạng; nếu tách, hãy tách theo những việc nghiệp vụ độc lập — không theo từng bước của một việc.

## Ghi chú cho fact-checker
- Mốc 7.000 người, "hai ngày", "bảy phường" là **minh hoạ**.
- Nhất quán series (v2): kết thúc tập với bốn phường Than · Rèn · Nồi · Sửa xe, đặt hàng nhau (rèn cần than, xe cần đinh). Tập 22 dựa trên phường Rèn và mẫu phiếu đặt hàng; tập 23 dựng chuỗi Than → Rèn → Xe → Chợ giữa các phường độc lập phụ thuộc nhau — đây chính là cái giá "các phường vẫn phải đặt hàng nhau" ở nhịp 6.
- Tên tập nói "cái đinh"; outline kể "con dao" — mình dùng "cái đinh" cho khớp tên tập, không đổi ý.
- ⚠ **Lệch outline (tối thiểu):** outline liệt kê khái niệm liên quan "distributed monolith". Mình **không** đưa cụm này lên video vì chưa tìm được nguồn A/B mở được có định nghĩa cụm này (xem `research/sources.md`). Hiện tượng vẫn được mô tả ở nhịp 11 bằng lời có nguồn: S2 "Functions that are likely to change together should be packaged and deployed together. If they reside in separate services, those services end up being tightly coupled"; S3 "If splitting functionality into two services causes them to be overly chatty, it might be a symptom that these functions belong in the same service" và "no interdependencies that require two or more services to be deployed together". Nếu fact-checker có nguồn A/B cho "distributed monolith", có thể thêm cụm này vào on-screen nhịp 11.
- ⚠ Microservices có chi phí thật (không nói "microservices là tệ"): nhịp 8 — S1 "Remote calls are more expensive than in-process calls", S2 chuỗi A→B→C "the extra latency can become a problem"; nhịp 9 — S1 "Any service call could fail due to unavailability of the supplier"; nhịp 10 — S4 "automated deployment, monitoring, dealing with failure, eventual consistency", S2 "requires a mature DevOps culture".
- Nhịp 11: "tách theo business capability" — S1 "organized around business capability"; S2 "should implement a single business capability within a bounded context"; S3 aggregate "derived from business requirements, rather than technical concerns". Trong truyện (v2): bảy công đoạn làm đinh (nung, kéo, chặt, đập mũ, mài, tôi, gói — chỉ hiện trên màn hình) là các bước luôn đi cùng nhau của **một** việc → gộp về phường Rèn; còn Than (cấp than cho cả làng: rèn, nồi, các nhà), Rèn, Nồi, Sửa xe là bốn năng lực độc lập → tách. Than **không** nằm trong danh sách công đoạn bị gộp, vì nó phục vụ nhiều phường chứ không phải một bước của việc rèn.
- Nhịp 12: "mạng nhanh hơn người đưa tin rất nhiều" là so sánh hiển nhiên với ẩn dụ (không phải số liệu); vế sau dựa trên S5 "crossing the network, which adds latency and decreases reliability with every call" và S2 ("more interservice communication").
- Câu kết (v2): bỏ chữ "chỉ" và thêm "tự", "một phần" để không hàm ý tách ra không có lợi gì (tập 20 đã nêu lợi ích triển khai/scale độc lập). Nguồn: S2 "Each service is simpler, but the entire system as a whole is more complex"; S4 "microservices introduce complexity on their own account". "Đường làng" = mạng giữa các service (bible §4: cây cầu/bến đò/đường = network).

## Lịch sử sửa
- **v2 (2026-10-26)** — theo `fact-check.md` và quyết định của lead:
  - major #1 (nhất quán series): nhịp 3 không còn liệt kê "than" như một công đoạn; bảy công đoạn làm đinh (nung, kéo, chặt, đập mũ, mài, tôi, gói) chỉ hiện ở on-screen/visual. Nhịp 6: gộp các công đoạn về phường Rèn; chỉ tách bốn việc độc lập "than cho cả làng, rèn, nồi, sửa xe"; cái giá đổi thành "các phường vẫn phải đặt hàng nhau — rèn cần than, xe cần đinh" để nối tự nhiên sang tập 22 (phiếu đặt hàng của phường Rèn) và tập 23 (Than → Rèn → Xe → Chợ). Visual nhịp 6, 11, 13 đổi thành bốn phường.
  - minor #9: câu kết → "Tách ra không tự làm việc đơn giản hơn. Nó chuyển một phần cái phức tạp ra đường làng."
  - Thời lượng: rút nhịp 2, 3, 4, 6, 7; căn lại thời điểm, kết thúc ~89s.
- v2.1 (2026-10-26, lead) — theo re-check: "phường tôi" → "phường tôi thép" để khỏi nghe nhầm là "phường của tôi".
- **v2.2 (2026-10-29)** — nhịp 7: "Trong phần mềm" → "Trong hệ thống" theo bible §5 (câu dẫn cố định). Chỉ đổi cách dẫn, không đổi khẳng định kỹ thuật. Tạo lại VO (thêm nhịp outro). (Đánh số v2.2 vì v2.1 đã dùng cho "phường tôi thép".)
