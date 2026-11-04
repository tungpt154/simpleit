# Storyboard — ds34

2026-11-04 · Script v3.1, fact-check passed · Đông Hồ / Lemo Opuscar.
Timeline theo Thanh Bình, không dùng mốc ước lượng trong script. Một con đò; không bắt tay lại theo từng lá thư.

| Nhịp | Giây thật | Visual | Chữ màn hình |
|---|---|---|---|
| 1 | 0.00–2.54 | Bến đò tranh Đông Hồ: bà Hai (khăn đen) ngồi cạnh chồng thư cao ngất; bên kia sông là xóm Gốm, khói lò; con đò nhỏ chở đúng **một** lá thư. | **Một trăm cái bát — một trăm chuyến đò** |
| 2 | 2.54–7.00 | Bản đồ làng thu nhỏ, xóm Gốm bên kia sông; mũi tên đi sang rồi quay về qua bến đò. **Tráp thư** có khoá chung (nhắc ds33) chỉ vẽ **một lần** ở đầu cảnh, không lặp lại theo từng lá. | Cartouche: **Làng Đình Sinh · 5 xóm** · `Đình Sinh ⇄ (đò) ⇄ xóm Gốm` |
| 3 | 7.00–10.98 | Bà Hai viết vội một lá; cảnh chuyển sang lái đò chèo chậm qua sông rộng, mặt trời nhích đi một quãng. | **1 món — 1 chuyến** |
| 4 | 10.98–14.40 | Con đò đi rồi về liên tục, mỗi chuyến một lá; lái đò lau mồ hôi; vạch đếm chuyến khắc trên cột bến. | **10 món — 10 chuyến** · *lá này về, lá kia mới đi* |
| 5 | 14.40–20.06 | Một trăm cái bát men khác nhau xếp hàng; vạch đếm kín cột bến; trời chuyển tối, đèn lồng thắp; bà Hai cầm tờ giá mới điền được vài dòng. | **100 kiểu bát — 100 lá thư — 100 chuyến** |
| 6 | 20.06–32.12 | Cam (khăn đỏ, đã lớn, trưởng trạm thư) cầm một tờ dài kẻ dòng. Con đò chở **một** lá dày sang sông. Bên kia, hai quầy gốm: quầy thứ nhất gấp lá trả lại, để trống; quầy thứ hai điền giá từng dòng, khoanh đỏ một dòng "không có". | **Một lá — cả danh sách — một chuyến** · *cái giá: chờ gom · lá có hạn · dòng lỗi: trả cả lá **hoặc** ghi rõ dòng nào* |
| 7 | 32.12–35.06 | Tờ giấy lật sang mặt sau, giấy dó soi ngược: ô "Client" (biểu tượng bà Hai) và ô "Server" (biểu tượng quầy gốm), mũi tên đi rồi về (biểu tượng con đò). | **ROUND TRIP** · một lượt đi về (khứ hồi) |
| 8 | 35.06–42.08 | Mũi tên kéo dài khi hai ô xa nhau; lá thư nhỏ xíu so với độ dài mũi tên. **Không** có con số ms/giây nào trên màn hình. | `request → response` = ≥ 1 round trip · đường xa → mỗi lượt lâu hơn |
| 9 | 42.08–48.94 | Chuỗi mũi tên đi về nối đuôi nhau (biểu tượng vạch đếm ở cột bến). Góc khung: 1 ô "10 cuốn sách" + 10 mũi tên nhỏ "tác giả?" → gộp còn 2 mũi tên. | `chatty I/O` · `N+1` · *ví dụ Rails: 1 + 10 = 11 lần hỏi → gộp còn 2* |
| 10 | 48.94–52.60 | Nhiều lá nhỏ gom vào một phong bì to (biểu tượng tờ danh sách của Cam), một mũi tên đi về. Đồng hồ cát nhỏ cạnh lá đầu tiên (có thể phải chờ gom); thước đo cỡ gói có vạch đỏ "giới hạn". | `batching` · ít lần gửi, mỗi lần to hơn · *cái giá: có thể phải chờ gom · gói có giới hạn* |
| 11 | 52.60–58.02 | Hai nhánh, mỗi nhánh có biểu tượng một quầy gốm của nhịp 6: nhánh trái, cả lô gạch chéo hoặc tích cả lô; nhánh phải, từng dòng ✓/✗, dòng ✗ có số thứ tự (điểm nhấn đỏ). | `partial failure` · **cả lô / không gì** — hoặc — **từng món + chỉ rõ món nào lỗi** |
| 12 | 58.02–62.32 | Lá trả lời tách thành tờ 1, tờ 2…; cuối mỗi tờ có một ô "mốc" (chuỗi mờ); tờ cuối ô mốc để trống. | `pagination` · `page token` |
| 13 | 62.32–69.42 | Bên trái: một con đò đơn lẻ của làng, lá này về lá kia mới đi (hình đã quen từ nhịp 4). Bên phải: nhiều mũi tên đi về chồng lên nhau theo thời gian giữa Client và Server; khi số đường tăng quá mức, ô Server đổ mồ hôi (điểm nhấn đỏ). **Không** có vòng bắt tay hay trao chìa. | **Khác với làng:** không cần chờ từng lá · gửi song song được · nhiều đường quá → tốn sức nơi nhận |
| 14 | 69.42–73.24 | Quay về mặt trước tờ tranh: một con đò thong thả chở một lá dày qua sông; bà Hai cầm tờ giá điền đủ; dấu đỏ góc tranh. | Cartouche đỏ son: *"Thư nhẹ mà đường xa, thì cái đắt là số chuyến, không phải số chữ."* |
| 15 | 73.24–77.76 | Bà Thơm (nón lá, giỏ chè đeo hông) trên đồi xa nhất; con đường quanh co, bóng nắng dịch qua ba vạch mốc (ba giờ); trong tay một cuốn danh mục mẫu hàng. | **Tập sau:** Xóm Chè chờ ba giờ |
| 16 | 77.76–80.88 | Ấn đỏ, Làng hư cấu, Giọng đọc TTS; phụ đề outro nguyên văn. | Làng hư cấu · Giọng đọc TTS |

## Metadata đăng bài (nháp)
Tiêu đề: Một trăm lá thư cho một trăm cái bát | Chuyện làng Đình Sinh #34

Mô tả: Bà Hai hỏi giá từng món và chờ từng chuyến đò. Cam gộp danh sách: batching giảm số lượt, đổi lại có giới hạn và cách trả lỗi tuỳ nơi. Nguồn: https://learn.microsoft.com/en-us/azure/architecture/antipatterns/chatty-io/

#ChuyenLangDinhSinh #Batching #SystemDesign #LapTrinh

Đình Sinh là làng hư cấu, dùng để minh hoạ khái niệm phần mềm — không phải địa danh hay câu chuyện có thật.
Giọng đọc trong video là giọng tổng hợp (TTS).
