# Script (vi) — Một phường giữ hết người khuân vác

- **ID:** 2026-024-ds24-mot-phuong-giu-het-nguoi
- **Series:** Chuyện làng Đình Sinh — tập 24/30 (xem `series/dinh-sinh/bible.md`)
- **Phiên bản:** v2.1
- **Số âm tiết (VO):** ~325 → **Ước lượng:** ~85–90s
- **Ý chính:** Dùng chung một nhóm người thì một chỗ chậm có thể giữ hết; chia thành từng ngăn riêng thì chỗ hỏng chỉ hỏng ngăn của nó.

## Phương án hook
1. (Hình) Hai mươi người khuân vác ngồi kín trước lò than; bên kia làng, kho gạo mở cửa, bao gạo chất đống, không ai khiêng. VO: "Hai mươi người khuân vác… mà kho gạo không còn ai."
2. "Một lò than chậm làm cả chợ thiếu gạo."
3. "Kho gạo chẳng hỏng gì — chỉ là không còn ai để khiêng."
**Chọn:** #1 — hai nửa khung hình đối lập tự kể vấn đề; được chứng minh ở nhịp 5.

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–3s | Hai mươi người khuân vác… mà kho gạo không còn ai. | **20 người khuân vác — kho gạo không còn ai** | Chia đôi khung: trái, đám đông khuân vác ngồi chờ ở lò than; phải, kho gạo của chú Tào chất đầy bao, vắng người. | ASSUMPTION |
| 2 | 3–11s | Làng Đình Sinh, năm ấy có bảy nghìn rưỡi người. Làng có một đội hai mươi người khuân vác, dùng chung: phường nào cần thì gọi. | Cartouche: **Làng Đình Sinh · 7.500 người** · **Đội khuân vác chung: 20 người** | Hai mươi người đội nón ngồi gốc đa; các phường giơ phiếu gọi người. | ASSUMPTION |
| 3 | 11–17s | Ngày thường: không sao. Ai gọi thì có người, khiêng xong lại về gốc đa. | **Ngày thường — ai gọi cũng có người** | Người khuân vác đi về nhịp nhàng giữa các phường. | ASSUMPTION |
| 4 | 17–25s | Hôm ấy lò than lại chậm. Phường nào cần than cũng sai người sang khiêng. Người đến, than chưa ra, cứ thế đứng chờ. | **Lò than chậm — người sang là đứng chờ** | Từng nhóm khuân vác tới lò than, đặt quang gánh xuống, ngồi đợi. | ASSUMPTION |
| 5 | 25–35s | Đến trưa, cả hai mươi người đều ở lò than. Chú Tào cần chuyển gạo ra chợ: không còn ai. Kho chẳng hỏng gì — chỉ là hết người. | **Trưa — 20/20 người kẹt ở lò than** | Chú Tào đứng giữa kho, nhìn quanh; bà Hai ở chợ chờ gạo. Cầu dao "TẠM HẾT" của bác Thiết (tập 23) treo ở lò rèn, nhưng người đã kẹt cả bên lò than. | ASSUMPTION |
| 6 | 35–48s | Làng chia lại đội: sáu người cho phường than, tám người cho kho gạo, sáu người cho phường rèn. Như vách ngăn khoang thuyền: một khoang thủng, các khoang khác vẫn nổi. Cái giá: lúc rảnh, nhóm này ngồi chơi, nhóm kia vẫn không mượn được. | **Chia đội: 6 · 8 · 6** · như vách ngăn khoang thuyền | Ba nhóm đeo ba màu khăn; hình chiếc thuyền có vách ngăn, một khoang ngập nước, thuyền vẫn nổi. Rồi cảnh nhóm than ngồi chơi trong khi nhóm kho tất bật. | ASSUMPTION |
| 7 | 48–53s | *(tiếng mõ)* Trong hệ thống, cách chia này gọi là **bulkhead** — vách ngăn. | **BULKHEAD** · vách ngăn | Tờ giấy lật sang mặt sau: thân tàu mực chàm chia nhiều khoang; một khoang tô nước. | FACT [S1] |
| 8 | 53–61s | Bên gọi giữ tài nguyên trong lúc chờ một dịch vụ chậm, ví dụ các kết nối trong **connection pool**. Dịch vụ không trả lời, kết nối cạn dần, đến dịch vụ khác cũng không gọi được. | `connection pool` cạn → gọi dịch vụ khác cũng hỏng | Biểu tượng người khuân vác thu nhỏ thành các ô "connection" trong một pool, lần lượt bị kéo về ô "Service chậm". | FACT [S1] |
| 9 | 61–68s | Bulkhead chia tài nguyên thành từng **pool** riêng — mỗi dịch vụ một pool. Dịch vụ nào hỏng thì chỉ cạn pool của nó. | `Pool A` · `Pool B` · `Pool C` — tách rời | Ba pool ba màu khăn; pool than cạn, hai pool kia vẫn chạy. | FACT [S1] |
| 10 | 68–74s | Cái giá: dùng tài nguyên kém hiệu quả hơn, và thêm việc phải quản lý. Bulkhead nên dùng cùng circuit breaker. | `trade-off`: kém hiệu quả hơn · thêm chi phí quản lý | Nhóm than ngồi chơi; cạnh đó biểu tượng cầu dao "TẠM HẾT" từ tập 23. | FACT [S1] |
| 11 | 74–83s | Khác với làng ở chỗ: vách ngăn trong phần mềm có nhiều cỡ — một nhóm luồng riêng, một tiến trình, một container, hay cả một máy riêng. Cách ly càng chắc thì thường càng tốn kém. | **Khác với làng:** nhiều cỡ vách — `thread pool` · `process` · `container` · `VM` | Bốn vách dày dần, kèm đồng xu chồng cao dần. | FACT [S1] |
| 12 | 83–88s | Dùng chung thì tiết kiệm. Nhưng khi hỏng thì cũng hỏng chung. | Cartouche đỏ son: *"Dùng chung thì tiết kiệm. Nhưng khi hỏng thì cũng hỏng chung."* | Quay về mặt trước: lò than vẫn chậm, nhưng nhóm kho gạo khiêng gạo ra chợ; con dấu đỏ góc tranh. | OPINION (câu kết của series, đúng về kỹ thuật) |
| 13 | 88–91s | Nhưng rồi… chợ phiên cuối năm, khách mười làng kéo đến. | **Tập sau:** Chợ phiên mười làng | Đường làng kín người, cờ phướn chợ phiên, cổng chợ chật cứng. | ASSUMPTION |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` (hư cấu / minh hoạ)

## Code trên màn hình
Không có code. Thuật ngữ trên màn hình: `bulkhead`, `connection pool`, `pool`, `thread pool`, `process`, `container`, `VM`, `trade-off`.

## Takeaway (1 câu)
Đừng để mọi việc dùng chung một túi tài nguyên: chia ngăn riêng cho từng phụ thuộc để một chỗ chậm không giữ hết của cả hệ thống — chấp nhận lúc rảnh sẽ có phần ngồi không.

## Ghi chú cho fact-checker
- 20 người, cách chia 6/8/6 và 7.500 người là **minh hoạ** (ASSUMPTION).
- Nhịp 8–9 bám sát ví dụ connection pool trong S1 ("a consumer that calls multiple services might be assigned a connection pool for each service. If a service begins to fail, it only affects the connection pool assigned for that service").
- Nhịp 10: "kém hiệu quả hơn" theo S1 ("Less efficient use of resources"); "thêm việc phải quản lý" theo S1 ("overhead in terms of cost, performance, and manageability"); "nên dùng cùng circuit breaker" theo S1 ("consider combining bulkheads with retry, circuit breaker, and throttling patterns") — v2 bỏ chữ "thường" vì nguồn không nói về tần suất.
- Nhịp 11: danh sách mức cách ly lấy từ S1 ("processes, thread pools, and semaphores"; "separate virtual machines, containers, or processes"). "Cách ly càng chắc thì thường càng tốn kém" (v2, thêm "thường" để không tuyệt đối hoá) là đơn giản hoá của câu S1 về việc cân nhắc mức cách ly và overhead — nói gọn, nhìn chung đúng, không phải quy luật tuyệt đối.
- Nhịp 5: hình cầu dao của tập 23 vẫn treo nhưng người đã kẹt — khớp S2 (breaker với timeout dài vẫn để nhiều luồng bị giữ trước khi ngắt). Không nói thành lời để giữ một ý chính.
- Bulkhead trong S1 còn có nghĩa chia instance của service theo nhóm consumer; tập này chỉ dùng nghĩa phía bên gọi (chia pool tài nguyên) cho gọn.

## Lịch sử sửa
- **v2 (2026-10-26)** — theo `fact-check.md` (v1):
  - #8 (minor): "Bulkhead thường đi cùng circuit breaker" → "Bulkhead nên dùng cùng circuit breaker" (S1 chỉ khuyến nghị kết hợp, không nói tần suất).
  - #10 (minor): "Cách ly càng chắc, chi phí càng cao" → "Cách ly càng chắc thì thường càng tốn kém" (không tuyệt đối hoá).
- **v2.1 (2026-10-29)** — nhịp 7: "Trong phần mềm" → "Trong hệ thống" theo bible §5 (câu dẫn cố định). Chỉ đổi cách dẫn, không đổi khẳng định kỹ thuật. Tạo lại VO (thêm nhịp outro).
