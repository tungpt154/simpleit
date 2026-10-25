# Bộ nhân vật cố định — Chuyện làng Đình Sinh

Đã dựng bằng mã (style `dong-ho`): `brand/styles/dong-ho/demo/cast.js`. Ảnh tham chiếu: [`cast-sheet-1.jpg`](../../brand/styles/dong-ho/cast-sheet-1.jpg), [`cast-sheet-2.jpg`](../../brand/styles/dong-ho/cast-sheet-2.jpg). Nhân vật xuất hiện ở tập nào: xem [bible.md](bible.md) §3.

**Quy tắc:** mỗi nhân vật có một hoặc hai dấu hiệu nhận biết **không bao giờ đổi** giữa các tập. Muốn đổi → sửa ở đây và trong `cast.js`, rồi dựng lại cả hai tờ mẫu.

| Nhân vật | Vai | Dấu hiệu cố định | Mã |
|---|---|---|---|
| Cụ Bá | trưởng làng | khăn xếp đen, râu bạc dài, áo dài chàm viền vàng; đứng hoặc ngồi | `cuBa`, `cuBaSeated` |
| Tí | người đưa tin đầu tiên | **khăn đỏ**, dáng chạy, túi vải | `ti` |
| Tèo | đội đưa tin | **khăn vàng**, áo đen, chống nạnh | `teo` |
| Bống | đội đưa tin | **khăn xanh**, bím tóc, áo đỏ | `bong` |
| Mít | đội đưa tin | **khăn đen**, áo vàng, mập tròn | `mit` |
| Na | đội đưa tin | **khăn trắng** (để trống giấy), tóc đuôi gà | `na` |
| Bà Hai | bán gạo ở chợ | khăn mỏ quạ đen, yếm đỏ, váy đen, thúng gạo, một ngón tay tính nhẩm | `baHai` |
| Bác Thiết | thợ rèn | khăn đỏ buộc đầu, tạp dề da vàng, búa, lông mày rậm | `bacThiet` |
| Ông Lành | thủ bạ | kính tròn, râu dê, sổ (gáy đỏ) và bút lông | `ongLanh` |
| Chú Tào | thủ kho | mập tròn, gãi đầu, chùm chìa khoá, bao thóc | `chuTao` |
| Ông Cổng | gác cổng làng | nón mê, ngồi ghế tre, điếu cày | `ongCong` |
| Anh Tuần | trương tuần | khăn xếp, gậy tre, đèn lồng đỏ | `anhTuan` |
| Thầy Phúc | thầy lang | búi tó bạc, áo trắng viền xanh, thúng thuốc, hai ngón tay bắt mạch | `thayPhuc` |
| Người lạ | tập 27–28 | quần áo đen trơn, nón mê sùm sụp, **mặt để trống**, một bọc nhỏ | `nguoiLa` |
| Người dân (không tên) | dân làng | nón lá + áo chàm; nón quai thao + yếm đỏ; em bé hai búi tóc | `danNonLa`, `danQuaiThao`, `beHaiBui` |

Màu khăn của đội đưa tin dùng để **phân biệt từng người** khi nhiều người cùng xuất hiện (tập 2–8): đỏ, vàng, xanh, đen, trắng. Đừng dùng màu này cho người khác trong cùng cảnh.

## Quyết định thiết kế do tôi đưa ra (bible chưa nói) — có thể đổi
- Bống và Na là bé gái; Tí, Tèo, Mít là bé trai. Cả năm khoảng tuổi thiếu niên (vẽ nhỏ hơn người lớn khoảng 20%).
- Anh Tuần còn trẻ; thầy Phúc và ông Cổng cao tuổi; bác Thiết trạc trung niên.
- **Người lạ** cố ý không gắn với vùng miền, tôn giáo hay nhóm người nào: quần áo đen thường, nón mê, mặt trống. Tránh áo choàng trùm kín (có thể gợi y phục tôn giáo).
- Da là giấy để trống cho mọi nhân vật; khác biệt về tuổi và vóc dáng thể hiện bằng hình dáng, râu tóc, trang phục.

## Chưa dựng
- **Năm người giữ sổ** (tập 12): dự kiến dùng ông Lành cộng thêm bốn biến thể "người lớn tuổi" (khác khăn, râu, màu áo).
- Thêm tư thế (ngồi, chạy, vẫy tay, chỉ tay) khi storyboard đòi hỏi: thêm vào `cast.js`.
