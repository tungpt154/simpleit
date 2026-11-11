# Bộ nhân vật cố định — Chuyện làng Đình Sinh

Đã dựng bằng mã (style `dong-ho`): `brand/styles/dong-ho/demo/cast.js`. Ảnh tham chiếu: [`cast-sheet-1.jpg`](../../brand/styles/dong-ho/cast-sheet-1.jpg), [`cast-sheet-2.jpg`](../../brand/styles/dong-ho/cast-sheet-2.jpg), [`cast-sheet-3.jpg`](../../brand/styles/dong-ho/cast-sheet-3.jpg) (dáng ngồi), [`cast-sheet-4.jpg`](../../brand/styles/dong-ho/cast-sheet-4.jpg) (năm người giữ sổ, tập 12), [`cast-sheet-5.jpg`](../../brand/styles/dong-ho/cast-sheet-5.jpg) (người các làng, mùa 2). Nhân vật xuất hiện ở tập nào: xem [bible.md](bible.md) §3.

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
| **Mùa 2 (tập 31–60)** — xem `season-2.md` §4 | | | |
| Cam (đã lớn) | trưởng trạm thư liên làng | **khăn đỏ** (cùng nút, hai đuôi sau gáy như Cam nhỏ) · **túi vải chàm** đeo chéo, túi nằm ở hông **dưới vạt áo** · đứng, tay cầm thư; áo cánh chàm, quần trắng xắn | `camLon` |
| Ông Sành | trưởng xóm Gốm | **tạp dề đen viền đỏ**, dây lưng đỏ · **tay dính đất** (vệt đất màu gỉ ở hai bàn tay, cổ tay) · bình gốm đỏ nhỏ; áo cánh trắng, ria mép đen | `ongSanh` |
| Bà Thơm | trưởng xóm Chè | **nón lá trắng** (giấy, gân đen) · **giỏ chè lá xanh lục** ở hông, tay kia cầm cành chè; áo đỏ, váy đen | `baThom` |
| Ông Kình | trưởng xóm Chài | **nón chóp thấp, rộng vành, màu chàm** · **lưới vắt vai** (mắt lưới trắng, viền chì) · áo đen, quần trắng xắn, chân đất; râu thưa | `ongKinh` |
| Bà Tơ | trưởng xóm Lụa | **khăn vấn đen** (vòng khăn dày, có vệt xoắn, không đuôi) · **dải lụa đỏ vắt vai** · áo dài chàm, quần đen | `baTo` |
| Chị Lái | thương lái đi khắp các làng | **khăn mỏ quạ xanh** (teal) · **đòn gánh hai thúng** (một thúng bát của xóm Gốm, một thúng hàng phủ vải đen) · **túi vải nâu** nhỏ ở thắt lưng (đựng thẻ, ds45–46); áo trắng, quần đen | `chiLai` |

Màu khăn của đội đưa tin dùng để **phân biệt từng người** khi nhiều người cùng xuất hiện (tập 1–8): đỏ, vàng, xanh, đen, trắng. Đừng dùng màu này cho người khác trong cùng cảnh.
- Mùa 2: **chị Lái** (khăn xanh) không đứng cùng khung với **Dừa**; **bà Tơ** (khăn vấn đen) không đứng cùng khung với **Mít** — nếu cảnh cần người đưa tin bên cạnh, chọn người khác màu khăn (tiền lệ: bà Hai khăn đen). Hình dáng khăn đã khác hẳn khăn buộc trán có hai đuôi của đội, nhưng màu vẫn trùng.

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
- **Thêm (mùa 2, cộng thêm, không đổi gì đã có):** sáu nhân vật ở bảng trên (`camLon`, `ongSanh`, `baThom`, `ongKinh`, `baTo`, `chiLai`), tờ mẫu `cast5` ("NGƯỜI CÁC XÓM") trong `pages.js`/`pages.sh` → `cast-sheet-5.jpg`. Mã nằm cuối `cast.js` (khối "season 2"); không hàm cũ nào bị sửa. Đã so trước/sau khi thêm: bốn tờ mẫu cũ + mặt Engineering, khung ds02 (5/20/40 s), ds12 (5/20/40/60 s), ds30 (5/20/40/60/80 s) — **giống từng byte**; bốn tờ `cast1..4` do `pages.sh` dựng lại cũng giống từng byte với `cast-sheet-1..4.jpg` đang lưu. *Lưu ý khi so:* trình chụp đôi khi lệch vài mức xám ở một dải ngang ~20–30 px (cả khi mã không đổi: ba lần dựng `cast2` cùng mã ra hai mã băm khác nhau) — chụp lại là khớp; đừng coi đó là thay đổi.
- **Thêm (ds58, 2026-11-11, chủ series duyệt, cộng thêm):** `bacThiet` nhận `k.opt = { bow: true }`: đứng **cúi đầu** (đầu hạ thấp, hơi chúi ra trước), miệng thẳng không cười, **không búa**, hai tay buông, tay gần cầm **quả cân** bằng quai; dùng ở ds58 nhịp 12 và nối hook #1 ds59. `danNonLa`/`danQuaiThao` nhận `k.opt = { look: true }`: mặt **quay nghiêng** về phía người đối diện, hai tay buông, không cầm thư/thúng. Mặc định không đổi (tập khác không bị ảnh hưởng).
- **Lỗi nét hở (gốc của mục §2 #3 mùa 2), đã tìm ra:** `carve()` trong `print.js` vẽ viền khép kín nhưng **không vẽ đoạn nối từ điểm cuối về điểm đầu**. Hình cong (mặt, bàn tay, bàn chân) hở một khe nhỏ ở điểm đầu — với mặt là **bên phải, ngang mắt**; hình góc cạnh (`sharp`, `rect`) **mất hẳn cạnh cuối**, thường là **cạnh trái** (vd. gậy tre của anh Tuần không có nét bên trái; cổ áo đỏ của anh Tuần cũng vậy). Rất có thể đây là nguyên nhân "mái thiếu một nét bên trái" ở ds30, không phải `bbox`. Sáu nhân vật mùa 2 tự đóng khe bằng `S2k(k)` (sau mỗi hình khép kín vẽ thêm đúng đoạn bị thiếu, cùng độ dày). **Chưa sửa `carve()`** vì sửa sẽ làm đổi mọi khung hình cũ (thêm nét bị thiếu) — cần chủ series quyết: (a) sửa `carve()` cho cả mùa 2 (khung mùa 1 dựng lại sẽ khác, thường là tốt hơn), hay (b) chỉ dùng `S2k` cho đồ vật/nhân vật mới.

## Quyết định thiết kế mùa 2 do tôi đưa ra — cần chủ series xem
- **Không vàng phẳng:** sáu nhân vật mới không có mảng vàng phẳng nào; vàng chỉ xuất hiện **in chồng** dưới màu khác: lá chè (xanh + vàng = lục), đất trên tay ông Sành và túi của chị Lái (đỏ + vàng = màu gỉ/nâu đỏ).
- **"Nâu" không có trong năm màu mực.** Đỏ chồng xanh ra gần như đen. Túi của chị Lái và đất trên tay ông Sành dùng **đỏ chồng vàng (màu gỉ, nâu đỏ)**; trên chị Lái bỏ mọi màu đỏ khác (vải phủ thúng màu đen) để túi không bị lẫn với đỏ. **Áo của bà Tơ** ("áo nâu" trong `season-2.md`) dùng **áo dài chàm** — màu gỉ cạnh dải lụa đỏ sẽ không tách được. Nếu muốn khác: áo đen hoặc áo trắng giấy, đổi một dòng trong `baTo`.
- **Túi của Cam là chàm (teal).** Cam nhỏ (`COURIER.cam.bag`) thực ra đeo túi **vàng**; "vẫn túi vải chàm" ở `season-2.md` không khớp mã mùa 1. Tôi làm theo `season-2.md` (đã duyệt) và để túi treo dưới vạt áo chàm, trên quần trắng, để túi tách khỏi áo.
- **Bà Thơm dùng giỏ đeo hông, không dùng gùi đeo lưng**: gùi dễ gợi trang phục của một vùng/dân tộc cụ thể; giỏ hông cũng khác thúng gạo của bà Hai (cao, đan ô vuông, có quai chéo).
- **Ông Kình: nón chóp thấp màu chàm** để khác nón lá trắng của bà Thơm, nón mê vàng của ông Cổng và nón lá vàng của người dân; lưới để trắng giấy có mắt đen trên áo đen.
- **Chị Lái: khăn mỏ quạ cùng kiểu với bà Hai**, khác ở màu (xanh), mỏ ngắn hơn, khăn trùm xuống hai thái dương. Phương án thay (nếu muốn tránh hẳn màu của Dừa): khăn mỏ quạ **trắng giấy viền đen** hoặc **đỏ** (nhưng đỏ là màu Cam).
- Tuổi: ông Sành, ông Kình, bà Thơm, bà Tơ là người lớn tuổi trung niên–già (ông Kình râu thưa, lông mày rậm như các cụ); chị Lái trẻ; Cam là thanh niên. Ông Sành ở ds32 cần **dáng ngồi chép sổ** — chưa dựng, thêm khi làm storyboard ds32.
- Trạm thư của Cam (nhà, biển, hòm thư) là **đồ vật trong tập**, không vẽ kèm nhân vật.
- **Thêm (ds60, 2026-11-11, cộng thêm):** `camLon` nhận `k.opt = { noLetter: true }`: tay giơ không cầm thư (ds60 vẽ tờ thông báo cuộn vào đó). Mặc định không đổi. Chỉ nằm trong `video/cast.js` của ds60; chưa đưa vào `brand/styles/dong-ho/demo/cast.js`. Thợ vá ở nhịp 7 dùng `danNonLa` cầm búa (phương án D1); `thayPhuc`, `ongKinh`, `ongLanh`, `anhTuan`, `camLon` đều có sẵn, không cần dáng mới.
