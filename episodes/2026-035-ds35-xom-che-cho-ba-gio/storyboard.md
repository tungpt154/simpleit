# Storyboard — Xóm Chè chờ ba giờ

Script v4; fact-check passed 2026-11-04. Lemo Opuscar / Đông Hồ, Thanh Bình, 1080×1920, 24 fps. Mốc từ VO thật, không dùng thời gian ước lượng trong script.

| Nhịp | Từ–đến (s) | Hình | Chữ |
|---|---|---|---|
| 1 | 0.00–2.62 | Bà Thơm (trưởng xóm Chè; nón lá, giỏ chè đeo hông) trên đỉnh đồi; con đường dài ngoằn ngoèo xuống Đình Sinh ở chân trời; bóng nắng trên đường dịch dần qua ba vạch mốc (ba giờ), bà bước xuống dốc. | **Bà Thơm xem danh mục — mất ba giờ đường** |
| 2 | 2.62–8.68 | Bản đồ làng: xóm Chợ ở giữa, xóm Gốm bên sông, xóm Chài ven đầm, xóm Lụa bên cánh đồng, xóm Chè trên đồi xa nhất; đường từ xóm Chè dài nhất. | Cartouche: **Làng Đình Sinh · 5 xóm** · `Xóm Chè → (đi về ~3 giờ) → Đình Sinh` |
| 3 | 8.68–11.22 | Bà Thơm đi một chuyến ba giờ về tận Đình Sinh, gánh hàng về xếp đầy gian nhà ở xóm Chè. | **Ít buôn — một chuyến là đủ** |
| 4 | 11.22–16.64 | Chị Lái (khăn mỏ quạ xanh, đòn gánh) đi lên đi xuống con dốc; lá thư dài gộp cả danh sách (hình đã quen từ tập 34) vẫn phải đi hết con đường. | **Buôn nhiều — câu nào cũng ba giờ** |
| 5 | 16.64–19.58 | Đồng hồ cát chia hai phần: phần nhỏ xíu "xem hàng", phần lớn "đi đường". | **Không phải xem hàng — mà là đi đường** |
| 6 | 19.58–28.68 | Cụ Bá gật đầu chốt (sau khi nghe bà Thơm); quầy nhỏ mái lá dưới đồi chè, bày mẫu bát, tấm lụa, cuốn danh mục; người xóm Chè đứng xem ngay. Góc khung: hình nhỏ bảng giá cũ và bà Hai cau mày (nhắc tập 17), không lời. Mũi tên "chốt đơn" vẫn chạy về kho lương của chú Tào. | **Cụ Bá chốt quầy nhánh ở xóm Chè:** mẫu hàng, danh mục (ít đổi) · **Giá lúc chốt đơn, trừ kho:** hỏi kho chính |
| 7 | 28.68–34.02 | Cam (trưởng trạm thư, khăn đỏ) sai người mang tin "bỏ danh mục cũ" lên đồi; ở quầy nhánh cuốn danh mục cũ vẫn còn trên bàn một lúc; một khách xóm Chè cầm phiếu hỏi giá, ngồi chờ. | *Cái giá:* thêm quầy phải giữ · báo bỏ bản cũ có khi chậm · hỏi giá vẫn phải chờ |
| 8 | 34.02–37.36 | Tờ giấy lật sang mặt sau, sơ đồ mực chàm: một ô "Origin" ở giữa, nhiều ô "Edge" rải quanh, mỗi ô cạnh một nhóm người dùng. | **CDN** · content delivery network · mạng phân phối nội dung |
| 9 | 37.36–42.86 | Biểu tượng kho lương cạnh ô `origin`; biểu tượng quầy nhánh mái lá cạnh ô `edge`. | `origin` = bản gốc · `edge` = bản sao, gần người dùng |
| 10 | 42.86–48.68 | Hai mũi tên đi về: một dài (người dùng ↔ origin), một ngắn (người dùng ↔ edge); đếm số lượt hai bên bằng nhau. Không ghi con số thời gian. | `latency (độ trễ) ↓` · mỗi lượt ngắn hơn, **số lượt không đổi** · *gần = đi về nhanh, không hẳn gần nhất trên bản đồ* |
| 11 | 48.68–55.70 | Hai luồng: biểu tượng danh mục dừng ở edge; biểu tượng phiếu chốt đơn đi xuyên qua edge về origin. | `static content` → edge · `dynamic content` / riêng từng người → thường về `origin` |
| 12 | 55.70–63.28 | Cuốn danh mục ở edge có thẻ hạn dùng; ở origin trang danh mục đã đổi, edge vẫn đưa bản cũ tới hết hạn; lệnh `purge` đi kèm đồng hồ cát nhỏ. Hình bảng giá cũ (tập 17) thu nhỏ ở góc — chỉ nhắc, không giảng lại. Không ghi con số thời gian purge. | `TTL` = hạn dùng của bản sao · `purge` = xoá bản sao — không tức thì |
| 13 | 63.28–70.38 | Người dùng thứ nhất hỏi edge → mũi tên dài về origin → edge cất bản sao; người thứ hai hỏi → nhận ngay ở edge. | **Khác với làng:** edge thường không chép sẵn mọi thứ · người đầu tiên hỏi → edge về origin lấy → giữ lại cho người sau |
| 14 | 70.38–75.32 | Quay về mặt trước tờ tranh: quầy nhánh dưới đồi chè đông người xem hàng; con đường về kho lương vẫn còn đó; con dấu đỏ góc tranh. | Cartouche đỏ son: *"Thứ ít đổi thì nên đến gần người cần. Thứ cần đúng từng lúc thì vẫn phải hỏi tận kho."* |
| 15 | 75.32–79.84 | Khách các xóm chen vào xóm Chợ; bốn phường, mỗi cửa một người kiểm thẻ bài một kiểu; một người lạ đi lạc giữa các phường. | **Tập sau:** Mỗi phường một cái cổng |
| 16 | 79.84–82.96 | Ấn đỏ; làng hư cấu; giọng đọc TTS | Follow kênh và ấn thích để không bỏ lỡ video mới! |

## Chuyển cảnh và âm thanh

Khối mực in hiện 0,32s; push, pull và pan chậm theo cảnh. Mõ duy nhất vào nhịp 8; nền đàn tranh phối riêng, hạ dưới giọng. Giữ y chữ 250–1470, x 60–900. Phụ đề 44px, tối đa hai dòng. Nhãn dài tách tuần tự theo câu đọc. Nhịp 10 hai lượt đi về bằng số mũi tên, khác chiều dài; nhịp 12 bản cũ và purge có chờ; nhịp 13 lượt đầu lấy gốc, lượt sau dùng bản sao.

## Metadata đăng bài (nháp)

Tiêu đề: Xóm Chè chờ ba giờ | Chuyện làng Đình Sinh #35

Mô tả: Gộp thư rồi vẫn mất ba giờ đường. Bản sao ở gần giúp giảm thời gian mỗi lượt, nhưng phải quản lý bản cũ. Nguồn: https://www.rfc-editor.org/rfc/rfc9111

#ChuyenLangDinhSinh #CDN #SystemDesign

Đình Sinh là làng hư cấu. Giọng đọc trong video là giọng tổng hợp (TTS).
