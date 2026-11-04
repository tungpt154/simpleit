# Storyboard — Mỗi phường một cái cổng

Lemo Opuscar / Đông Hồ, 1080×1920, 24 fps. Kịch bản v3 đã fact-check độc lập passed 2026-11-04. Mốc lấy từ VO Thanh Bình thực tế; tổng phim 83.00s (gồm outro và đuôi; cập nhật 2026-11-05 sau khi đổi "kiểm tra", bỏ tiếng lạ cuối nhịp 13, khoảng lặng trước nhịp 14 còn ~1s).

| Nhịp | Mốc thực (s) | Hình / hành động | Chữ |
|---|---|---|---|
| 1 | 0.00–4.06 | Ngã tư giữa bốn phường; ba cổng phường có người cầm thẻ bài soi; cổng phường nồi bỏ trống, người lạ mặt trống (`nguoiLa`) bước qua. | **Bốn phường, bốn chỗ kiểm — người lạ vẫn lọt** |
| 2 | 4.06–10.92 | Từ trên cao: cổng làng cũ của ông Cổng (ds25, ds27) nằm lọt giữa Đình Sinh đã lớn; nhà cửa, phường nghề toả ra ngoài luỹ tre cũ. Bốn phường (khói lò than, đe rèn, chồng nồi, bánh xe), mỗi phường trổ một cổng thẳng ra con đường lớn, nơi đường từ bốn xóm (Gốm, Chè, Chài, Lụa) dồn về. | Cartouche: **Làng Đình Sinh · tràn qua cổng làng cũ** · `Than · Rèn · Nồi · Sửa xe` — **mỗi phường một cổng** |
| 3 | 10.92–15.62 | Ở mỗi cổng phường: một người soi thẻ bài, một ống thẻ tre (nhắc ds25), một cuốn sổ; vài khách vào ra thong thả. | **Phường nào tự lo phường nấy** |
| 4 | 15.62–20.00 | Chị Lái (đòn gánh, khăn mỏ quạ xanh) đứng ở ba hàng chờ nối tiếp nhau; bộ đếm "1 · 2 · 3" cạnh mỗi hàng. | **3 phường = 3 lần trình thẻ bài, 3 lần xếp hàng lấy thẻ tre** |
| 5 | 20.00–24.30 | Bà Thơm (nón lá, giỏ chè đeo hông) đứng giữa ngõ rẽ, ngơ ngác; cảnh lặp lại hook: cổng phường nồi trống, người lạ đi vào. | **Khách đi lạc · Một phường quên kiểm** |
| 6 | 24.30–34.60 | Cụ Bá vuốt râu chỉ tay ra cổng Đình Sinh; trạm dựng lên, ông Cổng ngồi ghế tre ở trạm: người soi thẻ bài, ống thẻ tre, cuốn sổ, tấm biển chỉ đường bốn hướng. Trong phường rèn, người giữ cửa kho vẫn mở sổ quyền (nhắc ds27). Giữa hai phường, người phường rèn vẫn sang thẳng phường than đặt than, không qua trạm (nhắc ds21–23). Trạm lúc đầu một quầy: hàng người dài uốn quanh (nhắc ds01); quầy đóng cửa, cả hàng đứng im (nhắc ds09); rồi trạm mở thêm hai quầy, hàng chia ba, chạy đều. Phần này chỉ có hình, không có lời; nhịp 10 nói thành lời. | **Trạm ở cổng Đình Sinh:** kiểm thẻ bài · phát thẻ tre · ghi sổ · chỉ đường · **Phường vẫn giữ sổ quyền** · **Giá: thêm một chặng — khách nào cũng phải qua trạm** |
| 7 | 34.60–39.78 | Tờ giấy lật sang mặt sau: một ô đỏ "API gateway" (điểm nhấn đỏ duy nhất) đứng giữa ô "client" (bên ngoài) và bốn ô service mực chàm; hình trạm thu nhỏ thành biểu tượng cạnh ô đỏ, bốn phường thành biểu tượng cạnh bốn ô service. Giữa ô "Rèn" và ô "Than" có một mũi tên mảnh nối thẳng (service gọi service). | **API GATEWAY** · một lối vào chung |
| 8 | 39.78–45.68 | Mũi tên từ ô client vào ô gateway rồi rẽ đúng một trong bốn ô; biểu tượng tấm biển chỉ đường cạnh mũi tên. Mũi tên mảnh Rèn → Than vẫn để nguyên. Dòng nhỏ dưới đáy kèm biểu tượng bàn phân thư (ds02). | `routing` · định tuyến · *(dòng nhỏ)* chia tải giữa nhiều bản của **cùng một** service là việc của `load balancer` — hai việc này hay nằm chung một chỗ |
| 9 | 45.68–51.18 | Ba nhãn gắn vào ô gateway, mỗi nhãn kèm biểu tượng làng: thẻ bài, ống thẻ tre, cuốn sổ. Ở bốn ô service, ba nhãn trùng lặp mờ dần đi (không xoá hẳn). | `cross-cutting concerns` · `authentication` = xác thực · `rate limiting` = giới hạn tần suất · `logging` = ghi log |
| 10 | 51.18–57.56 | Mũi tên client → service dài thêm một đoạn; một ô gateway duy nhất chuyển xám kèm nhãn SPOF, rồi hàng đợi phình trước nó; tách thành ba ô gateway song song (biểu tượng ba quầy ở trạm). | `+1 network hop` · `single point of failure` · `bottleneck` → **chạy nhiều bản** |
| 11 | 57.56–62.82 | Ô gateway có ổ khoá to, đơn giản; bên trong mỗi ô service có thêm một ổ khoá nhỏ kèm biểu tượng sổ quyền. | gateway: kiểm thô (được gọi tới đâu) · service: **phân quyền chi tiết** theo nghiệp vụ (`authorization`) |
| 12 | 62.82–71.52 | Luỹ tre quanh sơ đồ hiện thành nét đứt, có một chỗ hở; một mũi tên từ ngoài lách qua chỗ hở, đi vòng ô gateway, cắm thẳng vào mặt ngoài một ô service. Rồi nét đứt được vẽ liền lại thành luỹ tre: **chỉ mặt hướng ra ngoài** của các ô service bị khoanh kín, cửa ngoài duy nhất là ô gateway. Bên trong luỹ, mũi tên mảnh Rèn → Than vẫn còn nguyên. | **Khác với làng:** luỹ tre phải tự dựng — **yêu cầu từ ngoài** chỉ vào qua gateway |
| 13 | 71.52–75.02 | Quay về mặt trước: trạm ở cổng Đình Sinh ba quầy chạy đều, chị Lái và bà Thơm đi thẳng tới đúng phường; con dấu đỏ góc tranh. | Cartouche đỏ son: *"Việc nào phường nào cũng phải làm thì nên làm một lần ở cổng."* |
| 14 | 75.02–79.86 | Chia đôi khung: người ở trạm ghi giờ lên lá thư vừa qua trạm, phía sau là trống đình Đình Sinh; trên đồi xóm Chè, một người đánh trống xóm mình; hai lá thư đặt cạnh nhau, hai giờ khác nhau. | **Tập sau:** Trống xóm nào giờ xóm ấy |
| 15 | 79.86–83.00 | Ấn đỏ; Làng hư cấu · Giọng đọc TTS, outro cố định | Làng hư cấu · Giọng đọc TTS |

## Chỉ dẫn dựng
Giữ mũi tên Rèn → Than ở nhịp 6/7/8/12. Luỹ tre chỉ chặn yêu cầu từ ngoài đi vòng; không cắt đường nội bộ. Ở nhịp 9 các nhãn tác vụ ở service chỉ giảm nhấn, không hàm ý bỏ hết kiểm tra/log tại service. Nhịp 10 nhiều gateway là nhiều bản, không phải thêm tầng gateway. Bỏ dòng nhỏ LB theo cho phép trong script vì chật. Overlay dài chia cụm nguyên văn. Nhạc/f​​oley theo TREATMENT.md, mõ nhịp 7 tại 33.32s. Phụ đề theo VO, chữ chuẩn từ script.

## Metadata đăng bài (nháp)
- Tiêu đề: Mỗi phường một cái cổng | Chuyện làng Đình Sinh #36
- Mô tả: API gateway gom việc chung ở lối vào. Service vẫn kiểm quyền chi tiết; chặn yêu cầu từ ngoài đi vòng.
- Hashtag: #ChuyenLangDinhSinh #APIGateway #SystemDesign #KienTrucPhanMem
- Bản hoàn chỉnh kèm nguồn và chân mô tả tại publish.md.
