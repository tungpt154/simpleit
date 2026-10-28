# Bộ nhân vật cố định — Chuyện làng Đình Sinh

Đã dựng bằng mã (style `dong-ho`): `brand/styles/dong-ho/demo/cast.js`. Ảnh tham chiếu: [`cast-sheet-1.jpg`](../../brand/styles/dong-ho/cast-sheet-1.jpg), [`cast-sheet-2.jpg`](../../brand/styles/dong-ho/cast-sheet-2.jpg), [`cast-sheet-3.jpg`](../../brand/styles/dong-ho/cast-sheet-3.jpg) (dáng ngồi), [`cast-sheet-4.jpg`](../../brand/styles/dong-ho/cast-sheet-4.jpg) (năm người giữ sổ, tập 12). Nhân vật xuất hiện ở tập nào: xem [bible.md](bible.md) §3.

**Quy tắc:** mỗi nhân vật có một hoặc hai dấu hiệu nhận biết **không bao giờ đổi** giữa các tập. Muốn đổi → sửa ở đây và trong `cast.js`, rồi dựng lại cả hai tờ mẫu.

| Nhân vật | Vai | Dấu hiệu cố định | Mã |
|---|---|---|---|
| Cụ Bá | trưởng làng | khăn xếp đen, râu bạc dài, áo dài chàm viền vàng; đứng hoặc ngồi | `cuBa`, `cuBaSeated` |
| Cam | người đưa tin đầu tiên | **khăn đỏ**, dáng chạy, túi vải | `cam` |
| Quýt | đội đưa tin | **khăn vàng**, áo đen, chống nạnh | `quyt` |
| Dừa | đội đưa tin | **khăn xanh**, bím tóc, áo đỏ | `dua` |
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
| Bác Thiết (ngồi) | thợ rèn, tập 1 (nhịp 5) | ngồi ghế đẩu, **khoanh tay**; cùng khăn đỏ, tạp dề da, lông mày rậm | `bacThietSit` |
| Đội đưa tin (ngồi) | tập 1 (nhịp 14, gốc đa) | ngồi xếp bằng; **giữ nguyên** khăn/áo/tóc của từng người (Quýt vàng, Dừa xanh, Mít đen, Na trắng) | `quytSit`, `duaSit`, `mitSit`, `naSit` (tạo từ `drawCourier(id, …, 'sit')`) |
| Quýt (nằm ốm) | đội đưa tin, tập 2 (nhịp 5, 10, 12) | **nằm trên chõng**, đầu gối gối, **nhắm mắt**, đắp chăn hoa thoi, một tay áo đen đặt trên chăn; cùng khăn vàng/áo đen/tóc cắt ngắn của Quýt | `quytLie` (`drawQuytLie(k, cx, by, s, dir, {sweat, blanket, bed})`; chõng: `chongShape`) |
| Người giữ sổ đình | giữ sổ đình; **thắng cử "Khoá 2"** ở tập 12 (nối tập 13–14: người giữ sổ đình "không gánh xuể") | **đầu hói, tóc mai bạc** · râu quai nón ngắn bạc · áo đen cổ trắng, nút trắng · sổ bìa xanh ôm ngực | `giuSoDinh` |
| Nhà cụ Bá (người giữ sổ) | một trong năm người giữ sổ (tập 12); **không phải cụ Bá** | búi tó nhỏ **không băng đầu** · ria thưa · áo vàng nhạt · cao, gầy, hơi gù | `giuSoBa` |
| Nhà thứ tư (người giữ sổ) | một trong năm người giữ sổ (tập 12) | **tóc bạc cắt ngắn dựng** · râu dài chia hai chòm · áo trắng giấy viền cổ và vạt đen | `giuSoHai` |
| Nhà thứ năm (người giữ sổ) | một trong năm người giữ sổ (tập 12) | **đầu tròn trọc**, không râu, lông mày bạc dài · áo chàm nút đen · thấp, tròn, chống gậy tre; sổ cầm bên hông | `giuSoNam` |
| Người dân (không tên) | dân làng | nón lá + áo chàm; nón quai thao + yếm đỏ; em bé hai búi tóc | `danNonLa`, `danQuaiThao`, `beHaiBui` |

Màu khăn của đội đưa tin dùng để **phân biệt từng người** khi nhiều người cùng xuất hiện (tập 1–8): đỏ, vàng, xanh, đen, trắng. Đừng dùng màu này cho người khác trong cùng cảnh.

## Quyết định thiết kế do tôi đưa ra (bible chưa nói) — có thể đổi
- Dừa và Na là bé gái; Cam, Quýt, Mít là bé trai. Cả năm khoảng tuổi thiếu niên (vẽ nhỏ hơn người lớn khoảng 20%).
- Anh Tuần còn trẻ; thầy Phúc và ông Cổng cao tuổi; bác Thiết trạc trung niên.
- **Người lạ** cố ý không gắn với vùng miền, tôn giáo hay nhóm người nào: quần áo đen thường, nón mê, mặt trống. Tránh áo choàng trùm kín (có thể gợi y phục tôn giáo).
- Da là giấy để trống cho mọi nhân vật; khác biệt về tuổi và vóc dáng thể hiện bằng hình dáng, râu tóc, trang phục.

## Chưa dựng
- ~~**Năm người giữ sổ** (tập 12)~~ → **Đã dựng (ds12)**: ông Lành (áo đỏ, sổ bìa xanh: `k.opt = { robe: 'R', sleeve: 'K', book: 'teal' }`) + bốn người mới ở bảng trên, cùng khung `elderHead` và áo dài với ông Lành/cụ Bá, **phân biệt bằng hình đầu, râu, màu áo và dáng — không bằng khăn tô màu** (khăn màu là của đội đưa tin). Dáng tay dùng `k.opt.pose`: `hold|raise|shake|down|point`; `k.opt.noBook` bỏ cuốn sổ ôm ngực (khi sổ nằm trên chiếu). Ảnh tham chiếu: `cast-sheet-4.jpg`. **Quyết định cần người dùng xác nhận:** "nhà cụ Bá" ở ds12 là một **người giữ sổ khác cụ Bá** (cụ Bá không xuất hiện ở ds12); nếu muốn là chính cụ Bá, đổi `giuSoBa` thành `CAST.cuBa` (không cần dựng mới) và ghi vào đây + `bible.md`.
- Thêm tư thế (chỉ tay, …) khi storyboard đòi hỏi: thêm vào `cast.js`. Đã thêm (tập 2): dáng **nằm ốm** của Quýt (`quytLie`) và biến thể **nhắm mắt** `drawCourier(id, …, pose, { closed: true })` (giọt mồ hôi do prop vẽ thêm). Đã thêm (tập 1): dáng ngồi của bác Thiết và của bốn bạn trong đội đưa tin; `drawCourier(id, k, cx, by, s, dir, pose)` vẽ bất kỳ người nào trong đội ở dáng `run|stand|wave|hips|hold|sit`; `cuBa` nhận thêm `k.opt = {stroke, scroll, open}` (vuốt râu, cuộn giấy trong tay, há miệng). Ảnh tham chiếu dáng mới: `brand/styles/dong-ho/cast-sheet-3.jpg` (chạy `sh brand/styles/dong-ho/demo/pages.sh`).
- **Thêm (tập 3, cộng thêm, không đổi gì đã có):** dáng **ngáp** của đội đưa tin: `drawCourier(id, k, cx, by, s, dir, 'stand', { closed: true, yawn: true })` (mắt nhắm, miệng há đỏ, tay đưa lên miệng, thư cầm lủng lẳng ở tay kia); `Bà Hai` đưa tay che nắng: đặt `k.opt = { shade: true }` trước `CAST.baHai.draw(...)`. Hòm thư gỗ, cổng nhà, lò rèn cỡ nhỏ, ruộng, bến đò, quầy chợ, kho thóc là prop vẽ trong `episodes/2026-003-ds03-dung-cho-o-ngo/video/props.js` (chưa đưa vào `cast.js`; cân nhắc nếu tập sau dùng lại, nhất là hòm thư và kho thóc ở tập 4). Chưa dựng lại tờ mẫu `cast-sheet-*.jpg` cho dáng ngáp.
- **Thêm (tập 9, cộng thêm, không đổi gì đã có):** `ongLanh` nhận `k.opt = { noLedger: true }`: tay gần buông thõng, không vẽ cuốn sổ nhỏ vàng trong tay (dùng khi sổ lớn nằm trên án thư). Mặc định không đổi (ds01–08 render y như cũ, đã so khung hình).
- **Thêm (tập 9, cộng thêm):** `ongLanh` nhận `k.opt.robe` (màu áo) và `k.opt.sleeve` (màu tay áo); mặc định vẫn là `ROBE` = teal, ds01–08 không đổi. ds09 dùng `robe: 'R'` (áo và tay áo đỏ; có thể đặt `sleeve: 'K'` cho tay áo đen) để ông Lành khác cụ Bá (áo teal). Các tập sau nên dùng cùng cách; ds01–08 giữ áo teal như đã dựng.
- **Thêm (tập 12, cộng thêm, không đổi gì đã có):** `elderHead` nhận thêm `o.turban: 'bald'|'crop'|'none'`, `o.band: false` (búi tó không băng đầu), `o.beard: 'short'|'split'`, `o.longBrow`; `ongLanh` nhận thêm `k.opt = { pose: 'raise', lean, book: 'teal' }` (tay xa giơ cao mở bàn tay thay cho bút lông; đầu nghiêng; sổ nhỏ bìa xanh thay cho sổ vàng); thân chung `giuSoBody` cho bốn người mới. Đã so khung hình ds01, ds05, ds09, ds10, ds11 và ba tờ mẫu cũ trước/sau khi thêm: **giống từng byte**. Dựng lại `cast-sheet-1..3.jpg` bằng `sh brand/styles/dong-ho/demo/pages.sh` (hai tờ 1–2 cũ đã lệch so với `cast.js` hiện tại từ các tập trước) và thêm `cast-sheet-4.jpg`.
