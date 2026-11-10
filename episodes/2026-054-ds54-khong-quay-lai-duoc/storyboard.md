# Storyboard — Không quay lại được

Lemo Opuscar · tranh Đông Hồ · 1080×1920 · 24 fps (ngoại lệ Lemo, `docs/04`). Chưa có VO: `assets/audio/vo.vi/vo.json` chưa tồn tại (kiểm 2026-11-10), nên **mọi mốc thời gian dưới đây là ước lượng**. Cách ước: số âm tiết từng nhịp (đếm tay, tổng 299, khớp 301 của lệnh bible §6 trong header script) chia cho tốc độ Thanh Bình ≈ 4,29 âm tiết/s (đo ở ds50, dùng lại ở ds52), cộng khoảng nghỉ đọc chữ dự kiến (`tools/extend-pauses.py`). Cột thời gian trong `script.vi.md` (kết ở 84 s) cũng chỉ là giả định. Khi có VO: thu **lại cả tập** (v1.2 đổi nhịp 2 và 13) → `build.sh` (extend-pauses → align → prepare) → thay toàn bộ mốc ở đây bằng mốc `vo.json`, rồi chạy `tools/check-sync.py` (cue lệch lời đọc ≤ 0,25 s). Bố cục, tiêu đề, hình chính, phụ đề, outro căn x=540; đo bằng `video/tools/check-layout.mjs` (sai số ≤ 1 px) và xem frame render.

> **Trạng thái:** `script.vi.md` v1.2 (concept xóm), fact-check `passed` 2026-11-10 (0 blocker · 0 major; F1–F8 vòng 1 đã xử lý, G1 vòng 2 áp ở đây). Lời đọc và chữ trên hình copy từ script v1.2, không sửa. Các ghi chú storyboard của fact-check được áp: **F4** (bán thử = người làng/người nhà đến mua thử ở dãy mới đang đóng với khách; không phải một phần khách đang xếp hàng; không có chữ "canary"; cả hàng khách chỉ đổi hướng sau thử), **F5** (nhịp 7 ghi `blue`/`green` là vai lúc đầu, trước khi chuyển; nhịp 8 vẽ mũi tên green→blue là vai sau khi chuyển), **F6c** (nhịp 3 chỉ nhắc ds53 bằng một chi tiết nhỏ), **F6d** (người chỉ lối đứng ở đầu chợ cạnh hai dãy, không ở trạm cổng Đình Sinh của ds36; DNS ở nhịp 11 luôn là trang "dùng đến ngày…" của sổ ở đình ds31, không vẽ người chỉ lối thành sổ ở đình), **G1** (nhịp 10: "thêm ô" dùng đèn xanh **nhạt** kèm chữ "thường", không tô đặc).

**Công cụ chính:** Lemo Opuscar (style `dong-ho`, 24 fps theo ngoại lệ trong `docs/06-tooling.md`). Lý do: tập thuộc series Đình Sinh dựng bằng engine này từ ds01, cần nhân vật cố định (`cast.js`) và nét vẽ làng nhất quán với ds53 (tập trước) và ds55 (tập sau, dùng lại cùng hình hai dãy quầy + người chỉ lối + ông Lành với cuốn sổ); phần kỹ thuật là sơ đồ mặt sau tờ giấy, không có code. Remotion/Hyperframes không dùng vì làm lệch phong cách series. Mặt trước = tranh in (nhịp 1–6, 12–13); nhịp 7–11 = mặt sau (sơ đồ), tiếng mõ + giấy lật ở nhịp 7, lật về mặt trước ở nhịp 12.

**Phần tử dùng lại:** `cast.js` (cuBa, baHai, chuTao, ongLanh, danNonLa, danQuaiThao), `props.js`/`scene.js`/`kit.js`/`print.js` của ds45–53 (xem "Cảnh mới và cảnh dùng lại"). **Nhạc / SFX:** đàn tranh + sáo nền; ồn chợ (nhịp 1, 3, 4); gõ búa gỗ dỡ/dựng (nhịp 2, 5); gió nhẹ (nhịp 1); bút lông sột soạt khi gạch ô (nhịp 6); **mõ + giấy lật (chỉ nhịp 7)**; "tinh" nhẹ khi mũi tên chuyển sang bên kia (nhịp 7); mũi tên đổi chiều "vút" khẽ (nhịp 8); chuông nhỏ không doạ khi đèn xanh nhạt sáng (nhịp 10); giấy lật về mặt trước (nhịp 12). Licence ghi vào `assets/LICENSES.md`. **Giọng đọc:** Thanh Bình (VieNeu-TTS v3 Turbo), nhãn AI theo `docs/04`.

**Quy ước hướng (xuyên tập):** mọi cảnh có hai dãy/hai khối: **cũ/`blue` bên trái, mới/`green` bên phải**, người chỉ lối/mũi tên chuyển ở giữa x=540. Nhịp 7 mũi tên đi trái → phải; nhịp 8 đi phải → trái. Bố cục đối xứng quanh 540, **không nhịp nào lệch có chủ ý**; cảnh nhịp 1 (bên trái đông, bên phải nền trống) được bù bằng cách đặt bà Hai ở đúng x=540 và hai bên rộng như nhau (x 180–470 và 610–900).

## Beats

Cột "Ước" = thời điểm bắt đầu nhịp trong **bản dựng dự kiến** (đã gồm nghỉ đọc chữ). "Nghỉ" = khoảng nghỉ chèn **sau** nhịp, lời nói giữ nguyên. Ước tổng: VO ≈ 69,7 s + nghỉ chèn ≈ 7,8 s + outro 3,3 s + đuôi 0,5 s → **≈ 82 s** (trần 90 s; xem Lưu ý dựng). Nhịp > 6 s tách thành các phần a, b, c, d (chunk) để mỗi phần có một ý hình.

| Nhịp | Ước | Nghỉ | Lời đọc | Chữ trên hình | Hình và hành động |
|---|---:|---:|---|---|---|
| 1 (hook) | 0,0 | +0,3 | Quầy mới trục trặc. Quầy cũ thì đã dỡ rồi. | **Quầy mới trục trặc · quầy cũ đã dỡ** (tiêu đề, y 300–390) | Sáng chợ. Trái (x 180–470): dãy quầy mới, mái tre còn mới, khách chen chúc, một hai người nhăn mặt chỉ vào quầy. Phải (x 610–900): chỗ dãy quầy cũ chỉ còn **nền đất và mấy cột gỗ chất đống**, không người. Giữa x=540: bà Hai đứng, nhìn trái rồi phải (đầu quay theo nhịp VO: "mới" nhìn trái, "cũ" nhìn phải). Camera đẩy rất chậm vào bà Hai. Không hiện chi tiết "trục trặc" nào là kỹ thuật. |
| 2 | 2,6 | 0 | Mỗi lần đổi quầy, làng dỡ dãy cũ rồi dựng dãy mới ngay chỗ ấy. | Cartouche: **Làng Đình Sinh** · *dỡ cũ, dựng mới* (y 290–390) | Góc nhìn cao chếch xuống chợ lớn ở xóm Chợ, một hàng bốn quầy ngang (x 230–850, tâm 540). 2a (~1,2 s): thợ dỡ từng quầy cũ, khuân cột đi. 2b (~1,2 s): đúng chỗ ấy, thợ dựng quầy mới (mái mới). 2c (~1,1 s): sáng ra, khách vào bình thường. Dải trăng→mặt trời nhỏ ở mép trên để gợi "một đêm". Mỗi cảnh ≤ 3 phần tử chính (thợ, quầy, cột). Không số dân, không nhãn "thị trấn". |
| 3 | 6,1 | +0,6 | Lần này quầy mới có chỗ lỗi. Muốn bán như cũ, phải dựng lại dãy cũ từ đầu. Cả chợ ngồi chờ. | **Quầy mới có lỗi → dựng lại dãy cũ từ đầu** (tiêu đề, y 290–400) · *cả chợ chờ* (nhãn, y 1190–1260) | 3a (~2,0 s): chú Tào mở cửa kho, lục sau bao thóc tìm cột và tấm ván; **chi tiết nhỏ ở góc kho: quả cân cũ nằm cuối kho (nhắc ds53 nhịp 12), kích thước nhỏ, không là trọng tâm, không ai chạm** (F6c). 3b (~2,0 s): thợ dựng lại từng quầy trên nền đất (cột lên từng cái một, chậm). 3c (~1,6 s): khách ngồi chờ ngoài sân chợ, bà Hai ở x=540 ngước nhìn mặt trời (mặt trời đã lên cao). Mỗi cảnh ≤ 3 phần tử. |
| 4 | 12,3 | +0,8 | Cụ Bá ra lệ: dựng dãy mới ngay cạnh dãy cũ. Dãy mới bán thử cho vài người làng. Ổn rồi, người chỉ lối ở đầu chợ dẫn khách sang. Dãy cũ cứ để nguyên, có chuyện thì dẫn khách về. | Nhãn thay nhau trong một khe cố định (y 1190–1270): **Dãy mới dựng cạnh dãy cũ** → *thử trước* → **người chỉ lối dẫn khách sang** → **dãy cũ để nguyên → có chuyện, dẫn về** | Hai dãy quầy **giống hệt nhau** song song: **cũ trái (x 190–470), mới phải (x 610–890)**, khe giữa 140. Người chỉ lối đứng ở đầu chợ, giữa x=540, phía trước hai dãy (không ở trạm cổng ds36). 4a (~2,6 s): cụ Bá vuốt râu chỉ tay, dãy mới được dựng cạnh dãy cũ. 4b (~1,9 s): dãy mới **đóng với khách**; chỉ vài người làng (thợ, người nhà) vào mua thử; **hàng khách vẫn xếp ở dãy cũ** (F4: không phải một phần khách đang xếp hàng, khác canary ds53). 4c (~2,3 s): người chỉ lối giơ tay chỉ sang phải, **cả hàng khách** quay hướng sang dãy mới (cả hàng, không tách). 4d (~2,5 s): dãy cũ **đóng cửa nhưng vẫn đứng đó** (mái, cột còn nguyên); ở dãy mới xảy ra chút lục đục (mái nghiêng, khách nhíu mày, không chi tiết kỹ thuật); người chỉ lối đổi tay chỉ sang trái, cả hàng khách quay về dãy cũ, dãy cũ mở lại. |
| 5 | 22,4 | +0,3 | Cái giá: phải nuôi hai dãy quầy một thời gian. Chắc ổn rồi mới dỡ dãy cũ. | **Giá: nuôi hai dãy quầy một thời gian** · *chắc ổn rồi mới dỡ dãy cũ* (hai nhãn thay nhau, y 1190–1270) | 5a (~2,3 s): hai dãy cùng cần người trông, cùng cần quét dọn: hai người quét trước hai dãy đối xứng; cột và mái dãy cũ vẫn dựng. 5b (~1,7 s): **sau một thời gian** (dải ngày-đêm chuyển hai vòng, không số, không "vài ngày"), thợ dỡ dần dãy cũ, mái cũ lìa từng mảng; dãy mới đứng một mình. |
| 6 | 26,7 | +0,6 | Có điều hai dãy dùng chung một cuốn sổ. Sổ mà đổi kiểu bỏ ô, dãy cũ đọc không nổi. Dẫn khách về cũng vô ích. | **Hai dãy chung một cuốn sổ** · *sổ đổi kiểu, bỏ ô cũ* → **dãy cũ đọc không nổi** (hai nhãn thay nhau, y 1190–1270) | Ông Lành ngồi giữa hai dãy (x=540) với cuốn sổ lớn; hai dãy (cũ trái, mới phải) nối vào sổ bằng hai sợi chỉ, cả hai cùng ghi và đọc. 6a (~2,1 s): sổ ở tâm, hai sợi chỉ sáng. 6b (~2,3 s): ông gạch một ô; người ở dãy cũ cầm bút, nhìn sổ, ngơ ngác (hai tay mở, không chữ "?"); người ở dãy mới vẫn ghi bình thường. 6c (~1,4 s): người chỉ lối dẫn khách về dãy cũ, người dãy cũ lắc đầu, trang nợ không ghi được. |
| 7 | 33,1 | +0,4 | *(tiếng mõ)* Trong hệ thống, đây là **blue-green deployment**: hai môi trường giống nhau, một cái đang phục vụ, một cái dựng sẵn bản mới. Thử xong thì chuyển lưu lượng sang. | **BLUE-GREEN DEPLOYMENT** · `blue` = đang phục vụ · `green` = dựng sẵn bản mới *(lúc đầu, trước khi chuyển; vai đổi qua mỗi đợt)* · chuyển lưu lượng | Tiếng mõ, tờ giấy lật sang mặt sau. Xem sơ đồ nhịp 7. 7a (~2,3 s sau mõ 0,4 s): ô đỏ `blue-green deployment` (**điểm nhấn đỏ duy nhất của nhịp**), y 300–390. 7b (~3,8 s): hai khối chàm **giống hệt** (nét, kích thước bằng nhau; chỉ đổi tông: `blue` chàm, `green` xanh lá nhạt), ghi `blue` và `green`, mỗi khối một biểu tượng hai dãy quầy; dưới mỗi khối nhãn "đang phục vụ" / "dựng sẵn bản mới". 7c (~1,6 s): mũi tên chàm "chuyển lưu lượng" vòng trên hai khối từ `blue` sang `green`, đi qua biểu tượng người chỉ lối ở giữa. Dòng nhỏ về "vai" hiện từ 7b. Hình làng mờ xuyên qua rất nhẹ. |
| 8 | 41,1 | +0,8 | Có chuyện thì chuyển ngược về. Nhanh hơn cài lại bản cũ từ đầu, miễn là bên cũ chưa bị dỡ. | **Chuyển ngược về** (`rollback`) · nhanh hơn cài lại bản cũ · ⚠ *miễn bên cũ chưa bị dỡ* | Giữ hai khối nhịp 7, nhỏ lại (240 rộng). Xem sơ đồ nhịp 8. 8a (~1,6 s): mũi tên **đổi chiều**, từ `green` về `blue` (**điểm nhấn đỏ**). 8b (~1,7 s): đối chiếu: trái là một khối `blue` **nét liền nguyên vẹn** nhận mũi tên; phải thu nhỏ "cách cũ": một khối dựng lại từ đầu bằng nhiều nét nhỏ rời, ghi "cài lại từ đầu". Hai bên đặt đối xứng quanh 540, không số, không "gấp N lần". 8c (~1,6 s): khối `blue` bị gạch bỏ, mũi tên trỏ vào chỗ trống; ⚠ hiện cạnh chữ (màu đen, không đỏ). |
| 9 | 46,8 | +0,6 | Thường giữ bên cũ một thời gian rồi mới dỡ. Giá: tốn thêm một môi trường. | **Thường giữ bên cũ một thời gian → rồi dỡ** · **Giá: tốn thêm một môi trường** | 9a (~2,2 s): đồng hồ cát cạnh khối `blue` (đứng đó), cát chảy; rồi khối `blue` thu nhỏ và biến mất. 9b (~1,5 s): hình **hai khối chồng nhau** (một tầng thêm lên), nhãn "tốn thêm" ở khối chồng; không con số. **Không có điểm nhấn đỏ** (không khối nào hơn khối nào). |
| 10 | 51,1 | +1,2 | Chỗ khó là dữ liệu thường dùng chung. Đổi cấu trúc kiểu bỏ bớt thì bản cũ không chạy được. Nên đổi sao cho bản cũ vẫn dùng được. | **Dữ liệu thường dùng chung** (`shared data`) · đổi kiểu *bỏ bớt* → bản cũ không chạy (quay lại không trọn) · *đổi kiểu thêm → thường bản cũ vẫn chạy* | Xem sơ đồ nhịp 10. 10a (~2,1 s): hai khối `blue` (trái) và `green` (phải) nối bằng hai đường xuống **một ô giữa** `database` (x=540), kèm biểu tượng cuốn sổ. 10b (~2,6 s): cách "**bỏ ô**": một ô trong `database` bị gạch; nét nối từ `blue` **đứt**; **đèn đỏ** sáng ở giữa (**điểm nhấn đỏ**), dòng nhỏ "bỏ bớt → bản cũ không chạy (quay lại không trọn)". 10c (~2,1 s): cách "**thêm ô**": một ô mới hiện cạnh ô cũ; nét `blue` **vẫn nối liền**; **đèn xanh NHẠT** (**G1**: chỉ viền xanh lá mảnh, lòng giấy trắng/vàng nhạt, không tô đặc, kèm chữ "thường" cạnh đèn; mọi đèn cùng kích cỡ). Không vẽ từng bước đổi (để ds55); không "database không blue-green được". |
| 11 | 59,1 | +1,0 | Khác với làng ở chỗ: người chỉ lối giơ tay là khách sang ngay. Chuyển qua DNS thì có thể còn phiên dính bên cũ, nên chuyển, cả chuyển ngược, không tức thì. | **Khác với làng:** chuyển qua `DNS` → có thể còn phiên dính bên cũ (`TTL`) → chuyển, cả chuyển ngược, **không tức thì** | Chia hai khung đối xứng quanh 540 (xem sơ đồ nhịp 11). Tiêu đề "Khác với làng:" y 300–390. 11a (~3,1 s): khung **trái** (làng, **mặt trước mờ**): người chỉ lối giơ tay, **cả hàng khách sang ngay** trong một nhịp; tag nhỏ "làng". 11b (~5,1 s): khung **phải** (sơ đồ): mũi tên chuyển sang `green`, nhưng **vài mũi tên nhỏ vẫn trỏ vào `blue`** (**điểm nhấn đỏ**), mất dần theo thời gian; cạnh các mũi tên ấy là biểu tượng trang "**dùng đến ngày…**" của ds31 (sổ ở đình, TTL); người chỉ lối ở nhịp 4 **không** vẽ thành sổ ở đình (F6d). Hai dòng chữ nhỏ hiện lần lượt ở y 1190–1270 (xem Lưu ý dựng). |
| 12 | 68,3 | +0,6 | Muốn quay lại được thì đừng dỡ đường cũ khi chưa chắc đường mới. | Cartouche đỏ son: *"Muốn quay lại được thì đừng dỡ đường cũ khi chưa chắc đường mới."* (y 300–470) | Lật về mặt trước: hai dãy quầy cạnh nhau (cũ trái, mới phải, khớp nhịp 4), **dãy mới đông khách, dãy cũ vẫn dựng đó**, người chỉ lối ở đầu chợ giữa x=540; con ấn đỏ góc tranh (in sau cartouche). Cảnh y 560–1100. |
| 13 | 72,6 | +0,6 | Nhưng rồi… muốn thêm ô "xóm" vào sổ nợ, mà hai dãy quầy dùng chung một cuốn sổ. | **Tập sau:** Đổi mẫu sổ khi chợ đang mở (nhãn, y 1190–1270) | Ông Lành ở giữa (x=540) cầm bút lông, mực sắp chạm trang sổ nợ; hai bên là hai dãy quầy (x 190–470 và 610–890), khách mua bán đều; ô "xóm" **còn bỏ trống** ở mép trang (chữ "xóm" hiện bằng lớp chữ biến, bút dừng trên ô, **không** chạm). Khớp ds55 nhịp 1. Hết nhịp giữ khung ~0,4 s trước outro. |
| 14 (outro) | 77,9 | 0 | Follow kênh và ấn thích để không bỏ lỡ video mới! | `disclaimer_fiction`: Làng Đình Sinh là làng hư cấu · `disclaimer_tts`: Giọng đọc được tạo bằng TTS | Giấy trống, con ấn đỏ giữa khung, hai dòng tuyên bố trong cartouche; phụ đề lời kêu gọi. Kết ≈ 82 s (đã gồm đuôi 0,5 s). |

## Phần tử trên màn hình, vùng, chống chồng (theo nhịp)

Quy ước vùng (dùng lại ds52, nằm trong safe zone `docs/04`: trên > 250 px, dưới < 1470 px, lề 180–900 đối xứng quanh 540): tiêu đề/cartouche y 290–400; cụm hình chính y 450–1180 (trục x=540, cụm ≤ x 900); nhãn/dòng nhỏ y 1190–1270; phụ đề y≈1290. Mọi cụm tâm 540 theo bbox.

| Nhịp | Phần tử (tối đa) | Chia vùng |
|---|---|---|
| 1 | tiêu đề, dãy quầy mới + khách, nền đất + cột gỗ, bà Hai | chữ y 300–390; trái x 180–470, bà Hai x=540, phải x 610–900, cảnh y 560–1050. Tổng bbox tâm 540 |
| 2 | cartouche, 4 quầy, thợ, dải trăng→nắng | cartouche y 290–390; hàng quầy y 600–950 (x 230–850); dải nhỏ y 450–500 mép trên. Ba cảnh thay nhau, không đồng thời |
| 3 | tiêu đề, nhãn, 3 cảnh | tiêu đề y 290–400; cảnh y 560–1100, mỗi cảnh ≤ 3 phần tử; nhãn y 1190–1260. Quả cân cũ ở 3a rất nhỏ, góc kho |
| 4 | 2 dãy quầy, người chỉ lối, cụ Bá (4a), khách, nhãn | dãy cũ x 190–470, dãy mới x 610–890, người chỉ lối x=540 y 900–1100; cụ Bá chỉ xuất hiện ở 4a rồi rút khỏi khung (4b–4d không có cụ Bá để khỏi đông); nhãn y 1190–1270 |
| 5 | 2 dãy, người quét ×2, thợ dỡ, dải ngày-đêm | 5a và 5b thay nhau; dải ngày-đêm ở y 450–500; nhãn y 1190–1270 |
| 6 | cuốn sổ, ông Lành, 2 dãy, 2 sợi chỉ, người dãy cũ, người chỉ lối (6c) | sổ + ông Lành x=540 y 700–1000; dãy x 190–470 / 610–890; người chỉ lối chỉ vào 6c, thay chỗ ông Lành (ông lui sau sổ); nhãn y 1190–1270 |
| 7 | ô đỏ, 2 khối, 2 nhãn, mũi tên, biểu tượng chỉ lối, dòng nhỏ | ô đỏ y 300–390; hai khối 300×300 tại x 215–515 và 565–865, y 560–860; nhãn dưới khối y 880–940; mũi tên vòng y 480–540; dòng nhỏ y 1190–1260. Ba chunk hiện lần lượt |
| 8 | 2 khối nhỏ, mũi tên, khối "cách cũ", ⚠, nhãn | khối 240×240: x 245–485 và 595–835, y 480–720; 8b ở y 780–1050; ⚠ + dòng y 1190–1270 (8a, 8b, 8c tách thời gian) |
| 9 | đồng hồ cát, khối `blue`, hai khối chồng, nhãn | 9a và 9b thay nhau; khối y 560–900; nhãn y 1190–1270 |
| 10 | 2 khối, `database` + sổ, đèn, dòng nhỏ | khối y 450–620 (x 215–445 / 635–865); `database` x 390–690 y 715–845; đèn tâm (540, 960), cỡ 90; dòng nhỏ y 1190–1270; 10b và 10c thay nhau |
| 11 | tiêu đề, 2 khung, người chỉ lối, hàng khách, 2 khối nhỏ, mũi tên, trang "dùng đến ngày…", 2 dòng nhỏ | tiêu đề y 300–390; trái x 180–510, phải x 570–900 (y 480–1100); dòng nhỏ y 1190–1270 hiện lần lượt (11a, rồi 11b có 2 dòng nối tiếp) |
| 12 | cartouche, 2 dãy, người chỉ lối, ấn | cartouche y 300–470; cảnh y 560–1100; ấn góc tranh |
| 13 | ông Lành, bút, sổ, ô "xóm", 2 dãy, khách, nhãn | ông Lành + sổ x=540 y 650–1000; dãy x 190–470 / 610–890 (nền, nhỏ hơn nhịp 4); nhãn y 1190–1270 |
| 14 | giấy, ấn, 2 tuyên bố, phụ đề | cartouche tâm 540; phụ đề y≈1290 |

## Sơ đồ kỹ thuật cần dựng (trục x=540)

Nhịp 7, blue/green (lúc đầu, trước khi chuyển):

```
              [ BLUE-GREEN DEPLOYMENT ]  (ô đỏ, y 300-390)

            ┌─── mũi tên chàm: chuyển lưu lượng ───▶┐        (vòng trên, y 480-540)
            │              [người chỉ lối]            │        (biểu tượng nhỏ ở giữa x=540)
   ┌───────────────┐                       ┌───────────────┐
   │     blue      │                       │     green     │   khối giống hệt 300x300
   │   (2 dãy quầy)│                       │   (2 dãy quầy)│   x 215-515 / 565-865, y 560-860
   └───────────────┘                       └───────────────┘
     đang phục vụ                            dựng sẵn bản mới   (y 880-940)

   (lúc đầu, trước khi chuyển; vai đổi qua mỗi đợt)             (dòng nhỏ y 1190-1260)
```

Nhịp 8, rollback (vai sau khi chuyển):

```
 8a:  blue ◀──────── mũi tên ĐỎ ──────── green      (hai khối 240x240, y 480-720)
 8b:  [ blue nét liền ]     |    [ cách cũ: dựng lại từ đầu, nhiều nét rời ]   (y 780-1050)
 8c:  [ blue ] bị gạch ✗  ◀─── mũi tên trỏ vào chỗ trống        ⚠ miễn bên cũ chưa bị dỡ
```

Nhịp 10, dữ liệu dùng chung:

```
   ┌── blue ──┐                       ┌── green ─┐     y 450-620
        │                                  │
        └──────────┐            ┌──────────┘
                ┌───────────────────┐
                │ database  [sổ]    │    x 390-690, y 715-845
                └───────────────────┘
   10b "bỏ ô":    một ô bị gạch, nét blue ĐỨT,  đèn ĐỎ ở (540, 960)
   10c "thêm ô":  ô mới hiện,    nét blue liền, đèn XANH NHẠT (viền mảnh) + chữ "thường"
```

Nhịp 11, chia đôi:

```
  Khác với làng:                                  (tiêu đề y 300-390)
 ┌─ làng (mặt trước, mờ) ─┐ │ ┌─ hệ thống (DNS) ─────────────┐
 │ người chỉ lối giơ tay   │ │ │ blue    ┌▶ green              │
 │ cả hàng khách sang      │ │ │ ↖ ↖ vài mũi tên nhỏ còn      │
 │ ngay (một nhịp)         │ │ │ trỏ blue (ĐỎ, mất dần)       │
 │                         │ │ │ [trang "dùng đến ngày…"]     │
 └─────────────────────────┘ │ └──────────────────────────────┘
        x 180-510            │            x 570-900            (tâm 540)
```

## Cảnh mới và cảnh dùng lại so với ds45–53

Chưa liệt kê được thư mục `video/` của ds51–53 (storyboard chỉ đọc), nên cột "có sẵn?" cần motion-producer kiểm trong `props.js`/`scene.js` các tập trước khi dựng.

| Nhịp | Cảnh | Trạng thái |
|---|---|---|
| 1 | Chợ sáng: dãy quầy mới + nền đất/cột gỗ | Quầy chợ dùng lại props chợ (ds03/ds17, ds53 nếu có); **nền đất + cột gỗ chất đống, mái tre mới/cũ** là mới nhỏ |
| 2 | Góc cao chếch, thợ dỡ/dựng một hàng quầy | Dùng lại props quầy; cảnh dỡ/dựng **mới**; nếu nhịp 3 của ds52 vẫn là cảnh duy nhất nhìn thẳng từ trên thì ở đây dùng góc chếch (không cần mặt bằng mới) |
| 3 | Chú Tào lục kho, thợ dựng lại, khách ngồi chờ | Kho + chú Tào dùng lại ds53; quả cân cũ nhỏ dùng lại hàm quả cân của ds53 (không vẽ lệch) |
| 4 | Hai dãy quầy giống hệt + người chỉ lối | **Người chỉ lối là nhân vật/hình mới của tập** (cast hoặc danNonLa biến thể, giơ tay trái/phải); hai dãy giống hệt = một hàm vẽ dãy quầy, gọi hai lần |
| 5 | Người quét, thợ dỡ dần | Ghép từ nhịp 2, 4 |
| 6 | Ông Lành + sổ lớn + hai sợi chỉ + gạch ô | Ông Lành, sổ có sẵn; **cuốn sổ lớn tâm cảnh + sợi chỉ nối hai dãy + gạch ô** mới; ds55 dùng lại đúng cảnh này |
| 7 | Hai khối chàm giống hệt + mũi tên + biểu tượng chỉ lối | Khung hộp `codeBox` của ds50 dùng được; **biểu tượng hai dãy quầy thu nhỏ, biểu tượng người chỉ lối thu nhỏ** mới |
| 8–9 | Mũi tên đổi chiều, khối "dựng lại từ đầu", đồng hồ cát | **Mới** (khối nhiều nét rời, đồng hồ cát) |
| 10 | `database` + sổ, hai đèn | **Mới** (đèn xanh nhạt nét mảnh, đèn đỏ đặc) |
| 11 | Chia đôi, trang "dùng đến ngày…" | Trang "dùng đến ngày…" dùng lại ds31; chia đôi dùng lại cấu trúc ds52 nhịp 12 |
| 12 | Hai dãy + người chỉ lối + ấn | Ghép từ nhịp 4 |
| 13 | Ông Lành + bút lông + sổ nợ + ô "xóm" trống | Ghép nhịp 6 + ds55 (hình khớp) |

**Cast:** dùng baHai (nhịp 1, 3), chuTao (nhịp 3), cuBa (nhịp 4), ongLanh (nhịp 6, 13), danNonLa/danQuaiThao (thợ, khách, người quét, người ở dãy cũ/mới, người chỉ lối nếu không tạo mới). Không dùng ongCong/nguoiLa (không cần; người chỉ lối không phải ông Cổng, F6d). Nhân vật hay dáng mới: người chỉ lối (một dáng giơ tay, hai hướng).

## Rủi ro nét vẽ (engine `carve()` không vẽ đoạn đóng của hình kín)

`carve()` không vẽ đoạn từ điểm cuối về điểm đầu: hình cong hở khe nhỏ ở điểm đầu, hình góc cạnh mất cạnh cuối (thường cạnh trái); xem `cast.md`, mùa 2 §2 #3 và ghi chú khi dựng của ds52 (engine ds50 đã đóng vòng với hình kín thường, nhưng vẫn soát từng mốc, ghi vào `qa.md`).

- **Hai khối `blue`/`green` (nhịp 7–11), `database` (nhịp 10), hai khung nhịp 11:** hình chữ nhật lớn, phải **giống từng nét** (một hàm vẽ khối, gọi hai lần với tông khác nhau); soát hai khối không mất cạnh khác nhau trông như "khác nhau".
- **Hai dãy quầy giống hệt (nhịp 4, 6, 12, 13):** một hàm vẽ dãy quầy; soát mái/cột hai dãy không lệch nét.
- **Đèn tròn (nhịp 10):** đèn xanh nhạt nét mảnh (viền) dễ hở khe; soát khi đèn sáng và khi đèn tắt; đèn đỏ đặc.
- **Đồng hồ cát, khối nhiều nét rời (nhịp 8–9):** nét hở có chủ ý ở "cách cũ" phải khác với khe hở do `carve()`; soát.
- **Cartouche nhịp 2, 12, ấn đỏ, khung nhịp 11:** hình chữ nhật lớn; soát cạnh trái.
- **Màu:** `green` là xanh lá nhạt nét mảnh (không tô đặc); mái tre mới/cũ nhịp 1–4 tách bằng tông, không bằng vàng phẳng. Vàng chỉ nón lá/đèn vài %.

## Mốc ước (chỉ để lập kế hoạch, thay bằng `vo.json`)

Bản dựng dự kiến: nhịp 1 0,0 · 2 2,6 · 3 6,1 · 4 12,3 · 5 22,4 · 6 26,7 · 7 33,1 · 8 41,1 · 9 46,8 · 10 51,1 · 11 59,1 · 12 68,3 · 13 72,6 · 14 (outro) 77,9 · kết ≈ 82 s. VO gốc (không nghỉ): 0,0 · 2,3 · 5,8 · 11,4 · 20,7 · 24,7 · 30,5 · 37,7 · 42,6 · 46,3 · 53,1 · 61,3 · 65,0 · 69,7 (outro) · 73,0.

## Lưu ý dựng

- **Số âm tiết (lệnh bible §6):** 301 (header script, fact-check 2026-11-10), trần ≤ 330. Ước tốc độ 4,29 âm tiết/s là phỏng đoán; nếu Thanh Bình đọc chậm hơn 8% thì kết ≈ 88 s: cắt nghỉ, không cắt ⚠ ở nhịp 8 hay dòng "quay lại không trọn" ở nhịp 10.
- **Khoảng nghỉ chèn dự kiến** (≈ 7,8 s tổng): sau nhịp 1 +0,3 · 3 +0,6 · 4 +0,8 · 5 +0,3 · 6 +0,6 · 7 +0,4 · 8 +0,8 · 9 +0,6 · 10 +1,2 · 11 +1,0 · 12 +0,6 · 13 +0,6. Nhịp 10 và 11 cần nghỉ nhất vì nhiều chữ nhỏ; nhịp 8 để đọc ⚠.
- **Căn giữa x=540:** tiêu đề, cartouche, phụ đề, outro, sơ đồ mặt sau cùng trục 540; nhịp mặt trước dùng bbox tự căn (`main.js dxFor`); cụm hình ≤ x 900. **Không nhịp nào lệch có chủ ý.** Cảnh nhịp 1 bất đối xứng nội dung (đông/trống) nhưng bbox đối xứng quanh 540 và bà Hai đặt đúng x=540.
- **Đèn nhịp 10 (G1):** đèn xanh "thêm ô" chỉ là viền xanh lá mảnh, lòng không tô, kèm chữ "thường" ngay cạnh; không dùng dấu ✓. Đèn đỏ "bỏ ô" tô đặc (là điểm nhấn đỏ duy nhất của nhịp). Nếu nhìn lại thấy hai đèn có "trọng lượng" ngang nhau thì giảm thêm độ đậm đèn xanh.
- **Điểm nhấn đỏ trên mặt sau:** nhịp 7 ô `blue-green deployment`; 8 mũi tên ngược (green→blue); 9 không có; 10 đèn đỏ; 11 vài mũi tên nhỏ còn trỏ vào `blue`. `k.accent` đặt theo bảng này (nhịp 9 để trống) vì `check-layout` báo "red ink" nếu có đỏ ngoài điểm nhấn.
- **Nhịp 11 dài chữ:** hai dòng nhỏ nối tiếp ở khe y 1190–1270: (1) "chuyển qua `DNS` → có thể còn phiên dính bên cũ (`TTL`)" khi 11b bắt đầu; (2) "chuyển, cả chuyển ngược, **không tức thì**" khi VO nói câu ấy. Mỗi dòng ≥ 1,2 s. Nếu hai dòng không vừa một khe thì rút bớt `(TTL)` trên chữ, giữ `TTL` trong hình trang "dùng đến ngày…" (tách beat theo `docs/04`).
- **Không vẽ "người chỉ lối" thành sổ ở đình** (nhịp 11), không đặt người chỉ lối ở trạm cổng (nhịp 4). Không có chữ "canary" ở bất kỳ nhịp nào.
- **Không con số:** không phút/giây/ngày, không "gấp đôi", không "tức thì", không "zero downtime". Nhịp 5 "một thời gian" chỉ là dải ngày-đêm không số.
- **Tiếng mõ chỉ ở nhịp 7**, không mõ ở nơi khác (quy ước ẩn dụ).
- **Quy ước ẩn dụ:** "cuốn sổ" = database; không dùng "dấu", "mã tóm tắt", "bảng", "hòm thư", "thẻ tre", "số hiệu" cho khái niệm này.
- **Thời lượng chữ:** nhịp 1, 9, 12 có chữ ngắn; mọi chữ ≥ 1,2 s (tối thiểu `docs/04`); nhịp 4 (bốn nhãn thay nhau) và nhịp 5, 6 (hai nhãn thay nhau) bám theo từng câu VO; nếu có nhãn < 1,2 s thì ghi ngoại lệ vào `qa.md`.
- **Nghe tai ASR:** nhịp 7 (`blue-green deployment`), 11 (`DNS`), "dỡ"/"dãy" ở nhịp 1–6, tên "cụ Bá" (nhịp 4). Kiểm `pronunciation.tsv`; "blue-green deployment" chưa có trong danh sách chung, thêm ở bước TTS.
- **Font:** → từ Noto Sans Mono (đã dùng ds52), ⚠ từ Noto Sans Symbols 2 (có trong `video/fonts/`); ghi vào `assets/LICENSES.md`. Màu ⚠ để đen.

## Cần vẽ mới (cho motion-producer, lập `video/props.js` / `scene.js`)

Người chỉ lối (dáng giơ tay hai hướng); hàm dãy quầy (gọi hai lần, giống hệt) + nền đất/cột gỗ chất đống; cảnh dỡ/dựng quầy (nhịp 2, 5); cuốn sổ lớn + hai sợi chỉ + gạch ô (nhịp 6, 13); khối `blue`/`green` giống hệt + biểu tượng hai dãy quầy + biểu tượng người chỉ lối thu nhỏ (nhịp 7–11); mũi tên đổi chiều; khối "dựng lại từ đầu" nhiều nét rời; đồng hồ cát; `database` + biểu tượng sổ; hai đèn (xanh nhạt nét mảnh, đỏ đặc); khung chia đôi nhịp 11 + mũi tên nhỏ trỏ `blue` mất dần. Dùng lại từ ds03/17/31/53/55 (cần kiểm): quầy chợ, trang "dùng đến ngày…", kho + chú Tào + quả cân, ông Lành + sổ.

## Metadata đăng bài (nháp)
- Tiêu đề: Không quay lại được
- Mô tả: Quầy mới trục trặc mà quầy cũ đã dỡ thì phải dựng lại từ đầu, cả chợ ngồi chờ. Blue-green deployment: giữ hai môi trường giống nhau, một cái đang phục vụ, một cái dựng sẵn bản mới; thử xong mới chuyển lưu lượng sang. Có chuyện thì chuyển ngược về, nhanh hơn cài lại bản cũ từ đầu, miễn là bên cũ chưa bị dỡ. Cái giá: tốn thêm một môi trường trong lúc giữ cả hai. Chỗ khó: dữ liệu thường dùng chung, đổi cấu trúc kiểu bỏ bớt thì bản cũ không chạy được và quay lại không trọn. Chuyển qua DNS cũng có thể còn phiên dính bên cũ nên không tức thì.
  Nguồn: AWS CodeDeploy User Guide, "What is CodeDeploy?": https://docs.aws.amazon.com/codedeploy/latest/userguide/welcome.html · AWS Whitepaper "Blue/Green Deployments on AWS" (tài liệu tự ghi "for historical reference only", chỉ dùng phần nguyên lý): https://docs.aws.amazon.com/pdfs/whitepapers/latest/blue-green-deployments/blue-green-deployments.pdf · AWS Elastic Beanstalk, Blue/Green deployments (DNS và TTL): https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.CNAMESwap.html · RFC 1035 §3.2.1 (nghĩa của TTL): https://www.rfc-editor.org/rfc/rfc1035.txt · Martin Fowler, "BlueGreenDeployment" (hạng B, bổ trợ): https://martinfowler.com/bliki/BlueGreenDeployment.html
  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
- Hashtag: #DinhSinh #BlueGreenDeployment #Rollback #KienTrucHeThong #PhatHanhPhanMem

Mô tả và hashtag là nháp; `publisher-prep` làm `publish.md` đầy đủ (nguồn hạng A đặt S3 trước, rồi S1/S7; nhãn AI; bản rút gọn khi caption bị giới hạn ký tự nhưng vẫn giữ **ít nhất một link hạng A**, theo `season-2.md` §2.2). Không nêu tên công ty hay sản phẩm trong video; tên nhà cung cấp chỉ xuất hiện ở tên tài liệu nguồn trong mô tả.
