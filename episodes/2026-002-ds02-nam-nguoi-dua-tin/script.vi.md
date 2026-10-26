# Script (vi) — Năm người đưa tin, một hàng dài

- **ID:** 2026-002-ds02-nam-nguoi-dua-tin
- **Series:** Chuyện làng Đình Sinh — tập 2/30 (xem `series/dinh-sinh/bible.md`)
- **Phiên bản:** v2
- **Số âm tiết (VO):** ~325 → **Ước lượng:** ~85–90s
- **Ý chính:** Thêm người chưa đủ — phải có chỗ chia việc cho đều, và đừng giao việc cho người đang ốm.

## Phương án hook
1. (Hình) Cam bị vây kín thư; bốn người kia ngồi gốc đa. VO: "Năm người đưa tin. Một người ngập thư, bốn người ngồi chơi."
2. "Làng có năm người đưa tin, mà thư vẫn chờ cả buổi."
3. "Quýt ốm ba ngày — thư vẫn dúi vào tay Quýt."
**Chọn:** #1 — nối thẳng hình "Nhưng rồi…" cuối tập 1, tự kể chuyện khi tắt tiếng, được chứng minh ở nhịp 4.

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–3s | Năm người đưa tin. Một người ngập thư, bốn người ngồi chơi. | **5 người đưa tin — 1 người ngập thư** | Cam bị vây kín thư giữa ngõ; Quýt, Dừa, Mít, Na ngồi gốc đa phe phẩy quạt. | ASSUMPTION |
| 2 | 3–10s | Làng Đình Sinh, năm ấy có một nghìn người, và một đội đưa tin năm người. Ai gửi thư thì tự tìm một người. | Cartouche: **Làng Đình Sinh · 1.000 người · 5 người đưa tin** | Năm người đưa tin, mỗi người một khăn màu, đứng ở năm ngõ; dân cầm thư đi tìm. | ASSUMPTION |
| 3 | 10–15s | Lúc thư còn ít: không sao. Ai rảnh thì chạy. | **Thư ít — không vấn đề** | Vài lá thư, năm người thay nhau chạy. | ASSUMPTION |
| 4 | 15–24s | Lúc thư nhiều: dân quen ai thì tìm người đó. Mà cả làng đều quen Cam. Cam chạy không xuể, bốn người kia ngồi gốc đa. | **Thư nhiều — dồn hết vào Cam** | Hàng người xếp sau Cam dài ra; gốc đa yên ả. | ASSUMPTION |
| 5 | 24–32s | Rồi Quýt ốm. Không ai biết, vẫn dúi thư cho Quýt. Thư nằm im ba ngày. | **Quýt ốm — thư vẫn tới tay Quýt** | Quýt đắp chăn trên chõng; chồng thư phủ bụi bên cạnh. | ASSUMPTION |
| 6 | 32–48s | Cụ Bá cho đặt một bàn phân thư ở sân đình. Lúc đầu, bàn chia lần lượt: người này rồi người kế. Sau, bàn giao cho ai đang cầm ít thư nhất. Ai ốm thì tạm không giao. Có điều: giờ lá thư nào cũng phải qua cái bàn ấy. | **Bàn phân thư** · lần lượt → ít thư nhất → ai ốm thì nghỉ | Bàn gỗ dưới cây đa; người ngồi bàn chia thư vào năm ô theo năm màu khăn; ô của Quýt úp tấm thẻ "ốm". | ASSUMPTION |
| 7 | 48–54s | *(tiếng mõ)* Trong hệ thống, cái bàn ấy là **load balancer** — bộ cân bằng tải. Nó nhận request rồi chia cho nhiều server phía sau. | **LOAD BALANCER** · bộ cân bằng tải | Tờ giấy lật sang mặt sau: sơ đồ mực chàm. Bàn phân thư thu nhỏ thành biểu tượng giữa "Client" và năm ô "Server". | FACT [S1][S4] |
| 8 | 54–61s | Chia lần lượt gọi là **round robin**. Đơn giản, nhưng việc nặng nhẹ khác nhau thì máy vẫn có thể lệch tải. | `round robin` = chia lần lượt | Mũi tên đi vòng 1→2→3→4→5; một ô nhận "thư nặng" phồng to hơn. | FACT [S1][S2] |
| 9 | 61–66s | Giao cho người ít thư nhất gọi là **least connections**: request đi tới server đang có ít kết nối nhất. | `least connections` = ít việc đang làm nhất | Bên cạnh mỗi ô có một cột thư nhỏ; mũi tên chọn cột thấp nhất. | FACT [S1] |
| 10 | 66–73s | Bỏ qua người ốm là **health check**: server bị coi là không khoẻ thì tạm không nhận request, khoẻ lại mới được giao việc tiếp. | `health check` · ✓ khoẻ / ✗ không khoẻ | Ô có biểu tượng Quýt đắp chăn chuyển xám, mũi tên vòng qua; sau đó ô sáng lại. | FACT [S2][S3][S4] |
| 11 | 73–78s | Cái giá: mọi request đều qua load balancer, nên chính nó cũng cần có bản dự phòng. | **Cái giá:** một chỗ mọi request phải qua | Biểu tượng bàn phân thư được nhân đôi, nét chấm. | FACT [S4] |
| 12 | 78–84s | Khác với làng ở chỗ: ở làng, ghé hỏi là biết ai ốm. Máy hỏng thì thường không nói được gì. Load balancer phải tự dò — gửi yêu cầu kiểm tra định kỳ, hoặc đếm những lần gửi bị hỏng. | **Khác với làng:** máy hỏng không nói được — phải dò | Biểu tượng "bắt mạch" gõ vào từng ô; một bộ đếm lỗi cạnh ô xám. | FACT [S3] |
| 13 | 84–88s | Thêm người chưa đủ. Phải chia việc cho đều. | Cartouche đỏ son: *"Thêm người chưa đủ. Phải chia việc cho đều."* | Quay về mặt trước: năm người đưa tin cùng chạy, bàn phân thư dưới cây đa, con dấu đỏ ở góc tranh. | OPINION (câu kết của series, đúng về kỹ thuật) |
| 14 | 88–92s | Nhưng rồi… người đưa tin lại phải đứng chờ người nhận viết thư trả lời. | **Tập sau:** Người đưa tin đứng chờ ở ngõ | Cam đứng ngoài lò rèn bác Thiết, tay cầm thư, mặt trời ngả bóng. | ASSUMPTION |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` (hư cấu / minh hoạ)

## Code trên màn hình
Không có code. Thuật ngữ trên màn hình: `load balancer`, `round robin`, `least connections`, `health check`.

## Takeaway (1 câu)
Có nhiều server chưa đủ: cần load balancer chia request cho đều (lần lượt, hoặc cho máy ít việc nhất) và health check để không gửi việc tới máy đang hỏng.

## Ghi chú cho fact-checker
- Mốc 1.000 người và chi tiết "ba ngày" là **minh hoạ**. Dân số giữ ở ~1.000 cho tập 2–8 (bible §2: tập 1–8 từ 50 → ~1.000); nhịp tăng dần trong tập này dựa trên **lượng thư**, không phải dân số.
- Nhịp 4 ("dân quen ai thì tìm người đó") là hình ảnh cho việc không có bộ chia tải: mỗi client tự chọn đích, dẫn tới dồn tải. Không khẳng định kỹ thuật nào ở nhịp này.
- Nhịp 8: "có thể lệch tải" dựa trên S2 (round robin có thể chênh tới 2x CPU giữa task nhẹ nhất và nặng nhất do chi phí request khác nhau). Không đưa con số 2x lên video vì đó là số đo trong môi trường riêng của Google.
- Nhịp 9: "least connections" theo định nghĩa NGINX (S1: "least number of active connections"). Ẩn dụ "cầm ít thư nhất" = ít việc **đang làm**. Sắc thái chưa nói trên video: S2 cảnh báo nếu máy hỏng trả lỗi rất nhanh, nó trông như "ít việc" và hút thêm request (sinkholing); vì thế least connections nên đi kèm health check — đúng thứ tự trong tập.
- Nhịp 10–12: health check có hai kiểu theo S3 — bị động (đếm lần gửi thất bại, `max_fails`/`fail_timeout`) và chủ động (gửi request kiểm tra định kỳ; trong NGINX đây là tính năng NGINX Plus). Video nói chung, không gắn với sản phẩm.
- Nhịp 11: "chính nó cũng cần có bản dự phòng" dựa **gián tiếp** trên S4 (AWS khuyến nghị bật nhiều Availability Zone để load balancer tiếp tục route được); S4 không nói thẳng "load balancer cần dự phòng", nhưng ý này đúng về kỹ thuật. Đây là mầm của chủ đề single point of failure (tập 9), không đào sâu ở đây.
- Chuyển sang tập 3: bàn phân thư giải quyết việc chia thư, nhưng người đưa tin vẫn đứng chờ trả lời (giao tiếp đồng bộ) — tập 3.

## Lịch sử sửa
- **v2 (2026-10-26)** — sửa theo `fact-check.md`:
  - Nhịp 10: "được giao tiếp" → "được giao việc tiếp" (tránh hiểu thành "trò chuyện").
  - Nhịp 12: bỏ ý "Quýt tự báo ốm" (mâu thuẫn với nhịp 5); chỗ khác với làng giờ là: ở làng ghé hỏi là biết ai ốm, máy hỏng thì không nói được gì — load balancer phải tự dò. On-screen sửa theo.
  - Ghi chú nhịp 11 + sources.md: ghi rõ S4 chỉ hỗ trợ gián tiếp ý "load balancer cần bản dự phòng".
  - Rút gọn vài câu VO (không đổi nội dung) để giữ ≤ ~330 âm tiết sau khi sửa.
- **v3 (2026-10-26)** — theo yêu cầu của người làm: người ốm đổi từ Dừa sang Quýt (nhịp 5, 10, hook #3; Dừa vào chỗ Quýt ở gốc đa); nhịp 7 "Trong phần mềm" → "Trong hệ thống". Cần fact-check lại nhịp 7 và VO nhịp 5, 7 phải tạo lại.
