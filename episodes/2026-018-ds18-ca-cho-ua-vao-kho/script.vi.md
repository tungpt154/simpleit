# Script (vi) — Bảng vừa xoá, cả chợ ùa vào kho

- **ID:** 2026-018-ds18-ca-cho-ua-vao-kho
- **Series:** Chuyện làng Đình Sinh — tập 18/30 (xem `series/dinh-sinh/bible.md`)
- **Phiên bản:** v2.1
- **Số âm tiết (VO):** ~326 → **Ước lượng:** ~85–90s
- **Ý chính:** Một mục cache được đọc nhiều vừa hết hạn có thể kéo cả đám đông về nguồn cùng lúc — phải gom, làm mới sớm, và cho hết hạn lệch giờ.

## Phương án hook
1. (Hình) Một bàn tay xoá phấn trên bảng giá; ngay khung sau, cả chợ quay đầu chạy về phía kho. VO: "Tấm bảng vừa xoá… cả chợ ùa vào kho."
2. "Mười giây không có bảng giá, kho lương ngập người."
3. "Cái bảng không có lỗi gì — chỉ là nó bị xoá đúng lúc."
**Chọn:** #1 — nguyên nhân và hậu quả nằm trong hai khung liên tiếp, xem không tiếng vẫn hiểu.

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–3s | Tấm bảng vừa xoá… cả chợ ùa vào kho. | **Bảng vừa xoá — cả chợ ùa vào kho** | Tay xoá phấn; khung sau: dòng người đổ về cửa kho lương. | ASSUMPTION |
| 2 | 3–11s | Làng Đình Sinh, năm ấy có năm nghìn người. Xóm nào cũng có bảng giá riêng. Luật làng: giờ Thìn, mọi bảng xoá đi, chép lại từ kho. | Cartouche: **Làng Đình Sinh · 5.000 người** · **Giờ Thìn: xoá bảng** | Năm tấm bảng ở năm xóm; cạnh mỗi bảng một cái mõ nhỏ đánh giờ Thìn. | ASSUMPTION |
| 3 | 11–17s | Lúc chợ vắng: bảng xoá, vài người vào kho hỏi, rồi chép lại lên bảng. Xong. | **Chợ vắng — không sao** | Hai người đi vào kho, một người quay ra chép bảng. | ASSUMPTION |
| 4 | 17–27s | Hôm ấy chợ đông. Đúng giờ Thìn, bảng trắng trơn. Hai trăm người không thấy giá, cùng chạy vào kho — cùng hỏi đúng một câu. | **200 người · 1 câu hỏi** | Bảng trắng; dòng người chen ở cửa kho, bong bóng thoại "Giá gạo?" chồng lên nhau. | ASSUMPTION |
| 5 | 27–36s | Năm xóm xoá cùng một giờ, nên cả năm xóm cùng kéo đến. Kho ngập người, gạo không xuất được. | **5 xóm · cùng một giờ** | Từ năm hướng, năm dòng người đổ về kho; chú Tào bị vây kín, bao gạo nằm im. | ASSUMPTION |
| 6 | 36–50s | Cụ Bá ra ba lệ. Bảng trống thì chỉ một người đi hỏi, ai cũng đợi người ấy. Chép giá mới lên trước, rồi mới xoá giá cũ. Và mỗi xóm xoá lệch nhau một lúc. Cái giá: phải có người canh bảng, và có lúc phải đứng đợi. | **1. Một người đi hỏi · 2. Chép trước, xoá sau · 3. Mỗi bảng lệch giờ** · *cái giá: có người canh, có lúc phải đợi* | Ba ô tranh: một người chạy vào kho, đám đông ngồi chờ ở cổng chợ; tay viết giá mới đè lên trước khi xoá dòng cũ; năm cái mõ đánh ở năm thời điểm khác nhau. | ASSUMPTION |
| 7 | 50–56s | *(tiếng mõ)* Trong hệ thống, chuyện này gọi là **cache stampede** — hay **thundering herd**. | **CACHE STAMPEDE** · thundering herd | Mặt sau tờ giấy: ô "Cache" (bảng giá) trống; rất nhiều mũi tên cùng lao vào ô "Database" (kho lương). | FACT [S1][S2][S3] |
| 8 | 56–63s | Một mục được đọc nhiều vừa hết hạn: rất nhiều yêu cầu cùng miss, cùng đi hỏi nguồn. Nguồn chậm đi, yêu cầu lại dồn thêm. | `expire` → nhiều `miss` cùng lúc → database quá tải | Một ô cache chuyển trắng; mũi tên miss nhân lên; database đỏ dần. | FACT [S1][S3] |
| 9 | 63–68s | Cách thứ nhất là **request coalescing**: cùng một câu hỏi, chỉ một yêu cầu đi lấy, những yêu cầu khác chờ kết quả đó. | `request coalescing` · nhiều yêu cầu → 1 lần đi lấy | Nhiều mũi tên gộp lại thành một trước khi vào database. | FACT [S2] |
| 10 | 68–73s | Cách thứ hai: làm mới trước khi hết hạn — **refresh-ahead**. | `refresh-ahead` · làm mới trước hạn | Thanh thời gian TTL; vạch "làm mới" nằm trước vạch "hết hạn". | FACT [S1][S2][S4] |
| 11 | 73–78s | Cách thứ ba: cộng thêm một chút ngẫu nhiên vào thời hạn — **TTL jitter** — để các mục không hết hạn cùng lúc. | `TTL + ngẫu nhiên` → hết hạn rải rác | Năm vạch hết hạn đang chồng lên nhau tản ra hai bên. | FACT [S3] |
| 12 | 78–84s | Khác với làng ở chỗ: dân làng còn nhìn thấy đám đông, được dặn là biết đứng đợi. Các yêu cầu trong máy thì không thấy nhau — việc gom phải được viết sẵn vào hệ thống. | **Khác với làng:** yêu cầu không tự xếp hàng — phải có cơ chế gom | Các mũi tên giống hệt nhau, không mũi tên nào "nhìn" mũi tên khác; một cái phễu được lắp vào. | FACT [S2] |
| 13 | 84–89s | Cái bảng không chỉ giúp trả lời nhanh. Nó đang che chắn cho cả cái kho. | Cartouche đỏ son: *"Cái bảng không chỉ giúp trả lời nhanh. Nó đang che chắn cho cả cái kho."* | Mặt trước tờ tranh: tấm bảng như tấm khiên đứng trước cửa kho, đám đông dừng lại trước bảng; dấu đỏ góc tranh. | OPINION (câu kết của series, đúng về kỹ thuật [S2]) |
| 14 | 89–92s | Nhưng rồi… xóm Đông chuyển mười bao gạo sang xóm Đoài. | **Tập sau:** Mười bao gạo đi nửa đường | Xe bò chở mười bao gạo lăn bánh trên đường đất giữa hai xóm. | ASSUMPTION |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` (hư cấu / minh hoạ)

## Code trên màn hình
Không có code chạy được. Chữ `TTL + ngẫu nhiên` ở nhịp 11 là **mô tả ý**, không phải cú pháp (S3 có ví dụ dạng `ttl = 3600 + (rand() * 120)`; không đưa lên màn hình). Thuật ngữ: `cache stampede`, `thundering herd`, `request coalescing`, `refresh-ahead`, `TTL jitter`.

## Takeaway (1 câu)
Khi cache trống, đám đông dồn về nguồn; gom các yêu cầu giống nhau, làm mới trước hạn, và cho hết hạn lệch giờ để cái kho không bị ngập.

## Ghi chú cho fact-checker
- Mốc 5.000 người, "200 người", "giờ Thìn" là **minh hoạ**.
- Ánh xạ ba lệ của làng → ba biện pháp ⚠: (1) "chỉ một người đi hỏi, ai cũng đợi" = request coalescing (S2: "only one pending request is out for uncached resources"); cùng ý với "Locking" trong S1. Thuật ngữ "single-flight" trong brief gốc **không** đưa lên màn hình vì chưa mở nguồn. (2) "chép giá mới lên trước rồi mới xoá giá cũ" = làm mới trước khi hết hạn: refresh-ahead (S4, Oracle Coherence), soft TTL (S2), probabilistic early expiration và external re-computation (S1). Trong lúc làm mới, người đọc vẫn nhận giá trị hiện có (S4: "the current value in the cache is returned"). (3) "mỗi xóm xoá lệch giờ" = thêm ngẫu nhiên vào TTL (S3).
- Nhịp 8: "nguồn chậm đi, yêu cầu lại dồn thêm" — S1: các lần tính lại đồng thời "increase the time of each individual recomputation by bogging down the system, in turn causing even more requests to be part of the stampede".
- Nhịp 11: S3 nêu thêm ngẫu nhiên vào TTL như một chiến lược "easy to implement"; không hứa nó loại bỏ hoàn toàn stampede. Lưu ý: jitter giúp **nhiều khoá khác nhau** không hết hạn cùng lúc; với **một khoá rất nóng** thì cần coalescing hoặc refresh-ahead. Câu VO "để các mục không hết hạn cùng lúc" đã giới hạn đúng phạm vi đó.
- Nhịp 12 (v2): vế làng không còn mâu thuẫn với nhịp 4–5 — dân làng chỉ biết đứng đợi **sau khi được dặn** (lệ của cụ Bá ở nhịp 6). S2 nói việc gom do "the servers or external cache ensure" — tức là phải cài đặt, không tự xảy ra.
- Câu kết: S2 mô tả dịch vụ "addicted to its cache" — cache trống có thể gây "a surge of traffic to downstream services that can lead to outages"; cache từ "helpful addition" thành "necessary and critical part". "Che chắn" là cách nói làng cho việc cache gánh phần lớn lượt đọc thay nguồn.
- (Tuỳ chọn cho storyboard) có thể gợi lại tập 8 bằng hình thăm giấy cuộn ở nhịp 6 khi nói các bảng không xoá cùng giờ.

## Lịch sử sửa
- **v2 (2026-10-26)** — theo `fact-check.md` (minor #8): nhịp 12 sửa chỗ tự mâu thuẫn ("dân làng thấy đám đông thì tự đứng đợi" trái với nhịp 4–5) → "dân làng còn nhìn thấy đám đông, được dặn là biết đứng đợi. Các yêu cầu trong máy thì không thấy nhau…".
- v2.1 (2026-10-26, lead) — theo re-check: sửa ghi chú về hình "bốc thăm" cho khớp visual thực tế.
- v2.1 (2026-10-29) — quy tắc series (bible §5): nhịp 7 "Trong phần mềm" → "Trong hệ thống". Không đổi nội dung kỹ thuật nào khác.
