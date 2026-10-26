# Script (vi) — Hòm thư tràn

- **ID:** 2026-004-ds04-hom-thu-tran
- **Series:** Chuyện làng Đình Sinh — tập 4/30 (xem `series/dinh-sinh/bible.md`)
- **Phiên bản:** v3
- **Số âm tiết (VO):** ~328 → **Ước lượng:** ~85–90s
- **Ý chính:** Hàng đợi chỉ cho việc một chỗ để chờ; việc đến nhanh hơn việc được làm thì hàng cứ dài ra.

## Phương án hook
1. (Hình) Hòm thư kho lương đầy ứ, thư rơi xuống bùn dưới mưa. VO: "Hòm thư kho lương đầy ứ. Thư rơi xuống đất, ướt mưa."
2. "Có hòm thư rồi — sao thư vẫn mất?"
3. "Chú Tào đọc thư cả ngày, mà hòm vẫn đầy hơn sáng nay."
**Chọn:** #1 — nối thẳng hình "Nhưng rồi…" của tập 3; được chứng minh ở nhịp 5.

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–3s | Hòm thư kho lương đầy ứ. Thư rơi xuống đất, ướt mưa. | **Hòm thư tràn** | Hòm gỗ trước kho lương, thư trào khỏi miệng hòm, rơi xuống vũng nước. | ASSUMPTION |
| 2 | 3–11s | Làng Đình Sinh, năm ấy có một nghìn người. Nhà nào cũng có hòm thư. Thư xin gạo, đổi thóc của cả làng đều bỏ vào hòm kho lương. Một mình chú Tào đọc. | Cartouche: **Làng Đình Sinh · 1.000 người · 1 người đọc thư** | Người đưa tin thả thư vào hòm (từ tập 3); chú Tào ngồi trong kho, gãi đầu, lật thư vội. | ASSUMPTION |
| 3 | 11–16s | Ngày thường: thư đến bao nhiêu, chú đọc hết bấy nhiêu. | **Ngày thường — hòm vơi** | Hòm lưng lửng, chú Tào thong thả. | ASSUMPTION |
| 4 | 16–24s | Mùa giáp hạt: thư đến nhanh hơn chú đọc. Hòm đầy dần. Sáng nay vẫn còn thư từ hôm kia. | **Giáp hạt — thư đến nhanh hơn đọc** | Vạch mực bên hòm dâng lên từng ngày; tờ thư ghi "hôm kia" nằm dưới đáy. | ASSUMPTION |
| 5 | 24–32s | Phiên chợ: hòm tràn. Thư rơi xuống đất, mưa làm nhoè mực. Có lá, đến lượt đọc thì người gửi đã thôi cần. | **Phiên chợ — hòm tràn, thư hỏng** | Thư ướt nhoè chữ; một bà cụ lắc đầu bỏ về. | ASSUMPTION |
| 6 | 32–47s | Làng đóng hòm có ngăn đếm: đầy rồi thì treo biển "khoan đã", người gửi giữ thư lại mai gửi. Kho gọi thêm hai người cùng chú Tào đọc thư. Cái giá: người gửi phải chậm lại, và kho tốn thêm người. | **Hòm có giới hạn · biển "khoan đã" · thêm người đọc** | Tấm biển tre "khoan đã" treo trên hòm; ba người cùng đọc thư; dân cầm thư quay về. | ASSUMPTION |
| 7 | 47–53s | *(tiếng mõ)* Trong hệ thống, hòm thư là hàng đợi. Thư dồn trong hòm là **queue backlog** — phần việc tồn đọng. | **QUEUE BACKLOG** · việc tồn đọng | Tờ giấy lật sang mặt sau: sơ đồ mực chàm. Hòm thư thu nhỏ thành biểu tượng hàng đợi, có cột "tồn đọng". | FACT [S1][S2] |
| 8 | 53–61s | Hàng đợi chỉ là chỗ chờ. Nếu việc đến nhanh hơn việc được xử lý mãi, backlog cứ dài ra, và thời gian chờ tăng theo. | `arrival rate > processing rate` → hàng đợi dài mãi | Hai mũi tên: vào to, ra nhỏ; cột tồn đọng cao dần; đồng hồ quay nhanh. | FACT [S1][S2] |
| 9 | 61–67s | Hòm có giới hạn là **bounded queue**: đầy thì thường từ chối việc mới, thay vì để tồn đọng mãi. | `bounded queue` = hàng đợi có giới hạn | Biểu tượng hòm có vạch "đầy"; message mới bị bật ra. | FACT [S3] |
| 10 | 67–72s | Biển "khoan đã" là **backpressure**: bên nhận đẩy ngược lại, để bên gửi chậm lại hoặc bị từ chối bớt. | `backpressure` = đẩy ngược để bên gửi chậm lại | Mũi tên chàm đi ngược từ hòm về "Bên gửi". | FACT [S1][S2] |
| 11 | 72–79s | Người gửi là **producer**, người đọc là **consumer**. Thêm consumer cùng đọc một hàng đợi thì xử lý nhanh hơn — miễn là chỗ phía sau chịu nổi. | `producer` → queue → `consumer` ×3 | Ba biểu tượng người đọc thư lấy từ một hàng đợi; phía sau là kho lương. | FACT [S1][S4] |
| 12 | 79–84s | Khác với làng ở chỗ: hàng đợi trong máy không ướt mưa. Nhưng nếu không được lưu bền, máy sập vẫn có thể làm mất message. | **Khác với làng:** không ướt mưa — nhưng vẫn có thể mất | Biểu tượng hòm thư; một tia sét đánh vào máy chủ, vài message tan biến. | FACT [S1] |
| 13 | 84–89s | Hòm thư không làm việc thay ai. Nó chỉ cho việc một chỗ để chờ. | Cartouche đỏ son: *"Hòm thư không làm việc thay ai. Nó chỉ cho việc một chỗ để chờ."* | Quay về mặt trước: hòm có biển tre, ba người đọc thư trong kho, con dấu đỏ ở góc tranh. | OPINION (câu kết của series, đúng về kỹ thuật) |
| 14 | 89–92s | Nhưng rồi… Cam đi xóm Bến, trời tối mà chưa về. | **Tập sau:** Chờ đến bao giờ? | Đêm (bản in thứ hai, nền chàm): lại khung "Na ở bến đò" của tập 3, nhưng là Cam, nhỏ, khăn đỏ, đứng trên cầu bến, dưới đèn lồng; trăng khuyết thay mặt trời; quầng đèn nhỏ dần khi trời tối. | ASSUMPTION |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` (hư cấu / minh hoạ)

## Code trên màn hình
Không có code. Thuật ngữ trên màn hình: `queue backlog`, `arrival rate > processing rate`, `bounded queue`, `backpressure`, `producer`, `consumer`.

## Takeaway (1 câu)
Hàng đợi chỉ làm phẳng những đợt dồn ngắn; nếu việc đến lâu dài nhanh hơn sức xử lý, phải giới hạn hàng đợi, báo bên gửi chậm lại, hoặc thêm người xử lý.

## Ghi chú cho fact-checker
- Mốc 1.000 người, "hai người đọc thêm" là **minh hoạ**. Nhịp tăng dần dựa trên lượng thư (ngày thường → giáp hạt → phiên chợ).
- Sắc thái ⚠ theo yêu cầu: nhịp 8 nói rõ hàng đợi **chỉ là chỗ chờ** — S1: "If your average producer rate exceeds the consumer rate, the queue continues to grow and latency increases." Câu kết nhắc lại ý này.
- Nhịp 9: S2 (AWS) **không** khuyến nghị giới hạn độ dài hàng đợi (SQS gần như không giới hạn số message), mà tập trung vào từ chối ở producer, đo tuổi message, bỏ message quá cũ. "Bounded queue → thường từ chối việc mới" dựa trên S3 (Google SRE: "Usually, if the queue is full, the server will reject new requests"); khi đầy, hệ thống cũng có thể bắt bên gửi chờ hoặc bỏ việc cũ. Video không nói đây là cách duy nhất.
- Nhịp 10: định nghĩa backpressure là cách nói gọn: bên nhận/hệ thống phát tín hiệu ngược để bên gửi giảm tốc hoặc bị từ chối. Hỗ trợ: S2 ("start rejecting work more aggressively in the producer", "backpressure"), S1 ("shed work at the producer"). S2 cũng lưu ý backpressure không hợp với mọi hệ thống.
- Nhịp 11: "miễn là chỗ phía sau chịu nổi" — S1: "Autoscaling without bounding consumers' aggregate downstream rate only moves the overload to downstream dependencies." Ở làng, "phía sau" là chính kho lương.
- Nhịp 5 ("đến lượt đọc thì người gửi đã thôi cần") minh hoạ cho việc message quá cũ mất giá trị (S2 có nhắc "Some systems can tolerate very old messages being dropped"); không nêu thành khẳng định trên video.
- Nhịp 12: S1 — message có thể mất nếu broker không lưu bền.

## Lịch sử sửa
- **v2 (2026-10-26)** — sửa theo `fact-check.md`:
  - Visual nhịp 2: bỏ chi tiết chú Tào đeo kính (kính là dấu hiệu của ông Lành theo bible §3) → "gãi đầu, lật thư vội".
  - Nhịp 6: nói đủ cái giá của cả hai phần giải pháp — "người gửi phải chậm lại, và kho tốn thêm người".
  - Nhịp 9: "đầy thì từ chối" → "đầy thì thường từ chối" (S3: "Usually…"); cập nhật ghi chú.
- **v3 (2026-10-26)** — theo yêu cầu của người dùng: nhịp 7 "Trong phần mềm" → "Trong hệ thống" (câu dẫn chuẩn của series, áp dụng cho mọi tập sau). Chỉ đổi cụm này; cần fact-check nhẹ cho nhịp 7.
- **v3 (ghi chú hình, 2026-10-26)** — nhịp 14 cột Visual: Cam xuất hiện trên cầu bến (theo yêu cầu người dùng); không đổi VO/on-screen.
