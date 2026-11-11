# Storyboard — Đêm ai cũng chạy đi sửa

Lemo Opuscar · tranh Đông Hồ · 1080×1920 · 24 fps (ngoại lệ Lemo, `docs/04`). Chưa có VO: `assets/audio/vo.vi/vo.json` chưa tồn tại (kiểm 2026-11-11), nên **mọi mốc thời gian dưới đây là ước lượng**. Cách ước: số âm tiết từng nhịp (đếm tay từ cột VO của script v1.3: ≈ 305; lệnh bible §6 trong header script ra **299**, nên **số tay chỉ dùng để chia nhịp, không thay số của header**; tên thuật ngữ tiếng Anh tính theo cách đọc: `incident response` ≈ 5, `unity of command` ≈ 6, `incident commander` ≈ 6, `containment` ≈ 3) chia cho tốc độ Thanh Bình ≈ 4,29 âm tiết/s (đo ở ds50, dùng lại ở ds52, ds54, ds56), cộng khoảng nghỉ đọc chữ dự kiến (`tools/extend-pauses.py`). Cột thời gian trong `script.vi.md` (kết ở 84 s) cũng chỉ là giả định. Khi có VO: thu **lại cả tập** (v1.2 đổi nhịp 2, 3, 4; v1.3 đổi nhịp 4) → `build.sh` (extend-pauses → align → prepare) → thay toàn bộ mốc ở đây bằng mốc `vo.json`, rồi chạy `tools/check-sync.py` (cue lệch lời đọc ≤ 0,25 s). Bố cục, tiêu đề, hình chính, phụ đề, outro căn x=540; đo bằng `video/tools/check-layout.mjs` (sai số ≤ 1 px) và xem frame render.

> **Trạng thái:** `script.vi.md` v1.3 (concept xóm + "cụ Bá cử trước"), fact-check `passed` vòng 3 ngày 2026-11-11 (0 blocker · 0 major · 2 minor không chặn: M1 nhãn nhịp 7, M2 nhịp 11). Lời đọc và chữ trên hình copy từ script v1.3, **không sửa**. Bốn lưu ý của fact-check được áp:
> **(1) Vai đã cử từ trước nhưng nhịp 3 không ai nghe, nhịp 4 phải diễn rõ.** Cách diễn: tấm **ván vai** (hai ô: chỉ huy, báo tin) đã treo ở cột đình từ trước, *hiện nhỏ, cũ, không ai nhìn* ở nhịp 3a; anh Tuần ở nhịp 2–3 còn đứng bên trống (ngoài khung nhịp 3, chính trống dồn là việc của anh), Cam đứng ngoài khung; ở nhịp 4a trống **ngừng**, cụ Bá bước ra, **chỉ vào tấm ván cũ** ("nhắc, không lập mới"): ván sáng lên hai ô, anh Tuần rời trống bước vào giữa sân, Cam nhận túi. Người xem thấy: vai có sẵn, cả làng quên đọc, cụ nhắc. Không có cảnh cụ Bá "lập lệ", không có chữ "lập".
> **(2) Nhịp 7: bốn vai chỉ là ví dụ.** Chữ trên màn hình giữ nguyên *ví dụ chia vai, không phải danh sách chuẩn* trong suốt 7c; nhịp 6 giữ *ví dụ chia vai, tên theo cách kể của tập*; vai nào được "sáng lên" theo VO cũng không vẽ thành khung "chuẩn" (không viền đôi, không số thứ tự, không chữ "ICS có bốn vai").
> **(3) Nhịp 11 là câu kết/quan điểm của series**, không trình bày như số liệu: không sơ đồ, không dòng nguồn, không khung đo đạc; chỉ cartouche đỏ son + ấn + cảnh sân đình.
> **(4) Khớp hai tập kề:** hình mở đầu nối ds57 nhịp 14 (biển lời hứa **ở cổng chợ**, không phải trạm ở cổng Đình Sinh; chỉ có hình, không chữ số) và nhịp 12 khớp mở đầu ds59 (bác Thiết cúi đầu, tay còn cầm quả cân; **không chỉ tay, không quát, không vẽ ai bị trách**; gậy tre phạt là của ds59, không vẽ ở đây). Ghi chú: ds57 và ds59 chưa có `storyboard.md` (kiểm 2026-11-11), nên hình ở đây là chuẩn mà hai tập kia phải khớp (xem D7).

**Công cụ chính:** Lemo Opuscar (style `dong-ho`, 24 fps theo ngoại lệ trong `docs/06-tooling.md`). Lý do: tập thuộc series Đình Sinh dựng bằng engine này từ ds01, cần nhân vật cố định (`cast.js`) và nét vẽ làng nhất quán với ds29 (trống anh Tuần), ds56/ds57 (chợ, cổng chợ); phần kỹ thuật là sơ đồ tổ chức mặt sau tờ giấy, không có code. Remotion/Hyperframes không dùng vì làm lệch phong cách series. Mặt trước = tranh in (nhịp 1–5, 11–12); nhịp 6–10 = mặt sau (sơ đồ), tiếng mõ + giấy lật ở nhịp 6, lật về mặt trước ở nhịp 11.

**Phần tử dùng lại:** `cast.js`: `cuBa`, `cuBaSeated` (không dùng), `anhTuan`, `camLon`, `ongLanh`, `bacThiet`, `danNonLa`, `danQuaiThao`, `ongSanh`, `baTo`; `props.js`/`scene.js`/`kit.js`/`print.js` (`lantern`, `paperSlip`, `userI`, `arr`, `block`, `node`, `cell`, `crossI`, `bookI`, `ground`, kho thóc, bến đò, cổng chợ, trống của ds29 và mái đình/cột đình của các tập sân đình; kiểm lại tên hàm trong `video/props*.js` của ds03, ds29, ds56 lúc dựng). Không dùng đội đưa tin Quýt/Dừa/Mít/Na, chị Lái, bà Hai, bà Thơm, ông Kình, chú Tào, người lạ. **Nhạc / SFX:** đàn tranh + sáo nền; **trống dồn** (`frame_drum`, nhịp 1–3, **ngừng hẳn ở nhịp 4a**, rồi chỉ còn một tiếng trống thưa lúc anh Tuần đứng vào giữa sân); ồn người chạy, gỗ cửa kẹt (nhịp 1, 3b); xào xạc giấy lệnh bay (3c); nước sông, gió (3e); "cạch" gỗ khi ván vai sáng (4b); bút lông sột soạt (4e); **mõ + giấy lật (chỉ nhịp 6)**; "tinh" nhẹ khi mỗi vai sáng ở 7c; một nốt đàn tranh để ngân ở nhịp 11; nốt sáo thưa ở nhịp 12; giấy lật về mặt trước (nhịp 11). Licence ghi vào `assets/LICENSES.md`. **Giọng đọc:** Thanh Bình (VieNeu-TTS v3 Turbo), nhãn AI theo `docs/04`.

**Quy ước hướng (xuyên tập):** sơ đồ mặt sau của tập này là **cây tổ chức**: chỉ huy ở **trên**, ba vai ở **dưới**, mũi tên báo cáo chỉ **lên**. Trục thời gian của nhịp 8 đi **trái → phải** (chặn lan ở trái, tìm nguyên nhân ở phải, khớp quy ước cũ-trái/mới-phải). Anh Tuần (chỉ huy) luôn ở **giữa** khung mặt trước từ nhịp 4c trở đi; dân làng quay mặt **vào giữa** khi "chỉ nghe một người" (nhịp 4d, 5a, 11, 12). Mọi cảnh đối xứng quanh x=540 theo bbox; **không nhịp nào lệch có chủ ý**. Các cảnh nhân vật đứng không đối xứng (nhịp 3d, 3e, 4a, 4c, 4e) được bù để bbox cụm hình tâm 540, ghi ở bảng "Phần tử".

## Bài học từ ds54 và cách tránh (áp cho mọi nhịp)

| Lỗi ở ds54 (QA 2026-11-10) | Quy tắc cho ds58 |
|---|---|
| M1: tay người chỉ lối chạm đầu/vai người khác | Mọi tay giơ cao (cụ Bá `opt.point`, anh Tuần chỉ, búa bác Thiết) cách đầu/nón người khác **≥ 60 px** theo bbox từng nhân vật; đo bằng `tools/extents.mjs` trước khi dựng khung tiếp. Không để thân người chồng lên thân người; chỉ cho người đè lên **đồ vật nền** (cổng, ván, rào). |
| M2: cảnh chật | **Ngân sách**: ≤ 3 phần tử chính mỗi khung (hàng người nền/cụm giấy lệnh tính một phần tử; nhịp 5a và 12 là ngoại lệ có tính khoảng cách); mỗi phần tử một ô x riêng, khe ≥ 40 px (≥ 60 px giữa hai người). Phương án rút gọn ghi sẵn ở nhịp 4 và 12. |
| M3: chữ trong khung 20–24 px | Chữ nhỏ nhất **36 px**; nhãn khe ≥ 44 px; tiêu đề ≥ 64 px (`docs/04`). Hộp nào không đủ chỗ cho 36 px thì tách dòng hoặc đổi bố cục, không thu chữ. Tên vai dài nhất `documentation` (13 ký tự mono ≈ 281 px) quyết định bề rộng hộp (≥ 440 px). Ván vai **không có chữ**, chỉ biểu tượng. |
| M4: đoạn chỉ có tiêu đề, thân trống | Mọi thời điểm, vùng thân (y 470–1150) có **ít nhất một phần tử chính đã hiện**; phần tử vào trước hoặc cùng lúc tiêu đề; không để "chỉ tiêu đề" quá 0,4 s. Mặt sau luôn có hình tờ trước mờ xuyên qua và khối/sơ đồ nhịp trước còn nằm lại (nhịp 7 giữ cây của nhịp 6; nhịp 9 giữ ba ô biểu tượng ngay từ giây đầu). |
| Nhãn thay nhau đặt ở khung tiêu đề | **Khung tiêu đề cố định**: mỗi nhịp một tiêu đề, không đổi chữ trong nhịp. Nhãn thay nhau chỉ ở **khe nhãn** (y 1170–1290, ≤ 2 dòng 44 px; nhịp 10 được 3 dòng, y 1140–1290) hoặc gắn thẳng vào hình. |
| Bảng màu chỉ 4 tông | Mặt trước dùng đủ **năm mực** + hai màu chồng (lục = chàm+vàng; nâu gỉ = đỏ+vàng); mỗi cảnh mặt trước ≥ 5 trong 7 tông. Cảnh **đêm** (nhịp 1–5, 11) có trời chàm lớn: xem D6 (ngoại lệ 25%). Mặt sau giữ luật mùa 2: **đỏ chỉ ở một điểm nhấn mỗi nhịp**. |
| Hứa hình nhân vật chưa có dáng | Chỉ hứa dáng có trong `cast.js` (đã kiểm). Chỗ script gợi ý dáng chưa có (chỉ tay + cuộn lệnh của anh Tuần, bác Thiết gãi đầu/cúi đầu, dân chạy/giằng cửa, dân ngồi, Cam chạy) được ghi ở mục "Cần vẽ mới" và "Quyết định cần duyệt" kèm phương án thay. |

**Bảng màu mặt trước (ý định):** đen = nét, khăn xếp anh Tuần, khăn đen, bóng người chạy nền, thân trống; **đỏ son** = đèn lồng, khăn Cam, khăn bác Thiết, dấu đỏ cuộn lệnh, ấn; **vàng** = gỗ ván, cửa kho, trống, đèn; **chàm** = trời đêm (dải), áo, sông; **giấy trắng** = mặt, tờ lệnh, tờ sổ gấp, ván khi sáng lên; **lục** (chàm+vàng) = dây đèn, lá tre; **nâu gỉ** (đỏ+vàng) = thúng hàng ùn, gánh. Mỗi tông không phủ quá ~25% khung (feedback ds04), trừ trời đêm (D6).

## Beats

Cột "Ước" = thời điểm bắt đầu nhịp trong **bản dựng dự kiến** (đã gồm nghỉ đọc chữ). "Nghỉ" = khoảng nghỉ chèn **sau** nhịp, lời nói giữ nguyên. Ước tổng: VO ≈ 71,7 s + nghỉ chèn ≈ 7,7 s + outro 3,3 s + đuôi 0,5 s → **≈ 83 s** (trong khoảng 70–90 s của bible; nếu Thanh Bình chậm hơn 8% thì ≈ 89 s, sát trần: khi đó cắt nghỉ, không cắt chữ đang đọc). Nhịp > 6 s tách thành các phần a, b, c, …; mỗi phần một ý hình, khớp một câu VO. Các mốc "phần" tính tương đối từ đầu nhịp.

| Nhịp | Ước | Nghỉ | Lời đọc | Chữ trên hình (khung tiêu đề / khe nhãn) | Hình và hành động |
|---|---:|---:|---|---|---|
| 1 (hook) | 0,0 | +0,3 | Đêm ấy, ai cũng chạy đi sửa. Mà chẳng ai nghe ai. | Tiêu đề: **Ai cũng chạy đi sửa · chẳng ai nghe ai** (2 dòng, 64 px) | **Bản in đêm** (trời chàm, đèn vàng, lồng đỏ), nhìn ngang. **Nền xa:** cổng chợ (mái ngói, hai trụ) tâm x=540, y 480–700, trên xà **tấm biển gỗ lời hứa** (chỉ **hình**: gói hàng + mặt trời, không chữ, không số; đúng hình ds57 nhịp 14). **Tiền cảnh:** **cửa kho** hai cánh (kho lương cạnh cổng chợ) tâm 540, w 300, nền y≈1100, chồng lên chân cổng (đồ vật đè đồ vật). Hai người giằng cửa, đối xứng: `danNonLa` (s≈.62, dir=+1) ở trái, `danQuaiThao` (s≈.62, dir=−1) ở phải, chân y≈1160; tay mỗi người đặt lên mép cánh (tay xa của dáng mặc định, y≈1050), cánh cửa dịch ±16 px theo bước 8 fps ("cạch"), **mũi tên nét đen ngược chiều**: bên trái chỉ vào (kéo vào), bên phải chỉ ra (đẩy ra). **Nền giữa:** cụm 6–8 bóng người nhỏ (s≈.3, đen, y≈980) chạy từ các ngả về sân, mỗi người một vật khác nhau (thúng, cuốc, đèn, gậy), trượt theo bước 8 fps; dây đèn lồng đỏ-vàng chao ngang y≈560–640. **1a** (0–1,4 s, "Đêm ấy, ai cũng chạy đi sửa"): bóng người ùa vào khung từ hai mép; **1b** (1,4–2,8 s, "Mà chẳng ai nghe ai"): cửa kho giằng, hai mũi tên hiện. Ba phần tử chính: cổng+biển (nền), cửa+hai người, cụm bóng chạy. Chưa có anh Tuần (trống dồn chỉ là âm thanh). |
| 2 | 3,1 | +0,3 | Làng giờ có năm xóm. Một đêm, đơn giao trễ hàng loạt. Anh Tuần đánh trống dồn. | Cartouche: **Đình Sinh · năm xóm** (y 290–440, tâm 540) · khe nhãn (2b): *đêm giao trễ* | *In lại cùng bản khắc (alternate impressions).* **2a** (0–1,2 s, "Làng giờ có năm xóm"): **ban ngày hôm trước**, cổng chợ và biển của nhịp 1 in lại bằng giấy trắng + vàng (hình biển nguyên, **không chữ, không số**); sau cổng, **năm cụm mái nhà nhỏ** rải hai bên (nền, không chữ) gợi năm xóm; không người. **2b** (1,2–2,8 s, "Một đêm, đơn giao trễ hàng loạt"): in đêm, trượt phải→trái sang **bến đò**: **đống hàng ùn** (thúng, đòn gánh dồn lại, màu nâu gỉ) chắn ngả ra bến, không vẽ nguyên nhân; vài thúng nghiêng. **2c** (2,8–4,0 s, "Anh Tuần đánh trống dồn"): trượt tiếp sang **trống**: `anhTuan` (s≈.85, dir=+1, gậy tre + đèn lồng đỏ, dáng có sẵn) đứng bên trống (trống gỗ vàng, prop ds29), **gậy gõ mặt trống** theo bước 8 fps, vài nét gợn âm thanh; đúng cách ds29 đã dựng (kiểm lại, D5). Mỗi khung ≤ 3 phần tử. |
| 3 | 7,4 | +0,5 | Cả làng chạy ra. Người bảo đóng kho, người bảo mở. Mười người, mười lệnh ngược nhau. Bác Thiết nhận ba lệnh một lúc, đứng gãi đầu. Các xóm bên chờ hàng, không ai báo họ một lời. | Tiêu đề: **Mười người · mười lệnh ngược nhau** (2 dòng) · khe nhãn (3e): *các xóm bên: **không ai báo*** | **3a** (0–1,1 s, "Cả làng chạy ra"): sân đình đêm nhìn xa; dân (nhỏ, cụm nền) chạy ra từ nhiều ngả; **ở rìa phải, trên cột đình, tấm ván vai đã treo từ trước** (w≈150, gỗ vàng **cũ, góc sờn, mờ, hai ô: đèn lồng và túi chàm**), đèn lồng chao nên ván **tối**, không ai nhìn nó. Phần tử: sân đình + cụm dân, ván nhỏ. Anh Tuần **không** trong khung (còn bên trống). **3b** (1,1–2,6 s, "Người bảo đóng kho, người bảo mở"): hai cánh cửa kho đối xứng quanh 540: trái, `danNonLa` (s≈.6, dir=+1) **đẩy cánh đóng** (mũi tên vào); phải, `danQuaiThao` (s≈.6, dir=−1) **kéo cánh mở** (mũi tên ra): hai cánh nghịch nhau. **3c** (2,6–4,0 s, "Mười người, mười lệnh ngược nhau"): mười **tờ lệnh** (`paperSlip` ×2, không chữ) bay vào giữa khung từ hai phía, **năm từ trái, năm từ phải**, mũi tên đen chéo nhau; hai nhóm bóng người nhỏ ở hai mép làm nguồn (không vẽ mặt). **3d** (4,0–6,3 s, "Bác Thiết nhận ba lệnh một lúc, đứng gãi đầu"): `bacThiet` (s≈.85, dir=+1) giữa khung tâm 540; **ba mũi tên + ba tờ lệnh** cùng chĩa vào đầu bác từ ba hướng (trái, phải, trên); hai người ra lệnh nhỏ (`danNonLa` s≈.45 trái, `danQuaiThao` s≈.45 phải), người thứ ba ở ngoài khung. Gãi đầu: **dáng mới `bacThiet.opt.scratch`** (D2); phương án thay: dáng mặc định + ba nét "gãi" tay ở trên đầu (như chú Tào) + búa hạ thấp. Búa/tay cách đầu người nhỏ ≥ 60 px. **3e** (6,3–8,9 s, "Các xóm bên chờ hàng, không ai báo họ một lời"): trượt sang **bên kia sông**: dải sông chàm giữa khung; **bờ xa trái** `ongSanh` (s≈.55, dir=+1, tay bình gốm) và **bà Tơ** `baTo` (s≈.55, dir=+1) đứng chờ ở bến, nhìn sang; bờ gần **Đình Sinh sáng đèn** (mái đình + vài lồng đỏ) và **không có người đưa tin** nào trên đò/ cầu (đò buộc yên). Bên cạnh hai người, **thúng hàng chờ** (nâu gỉ). Ba phần tử chính: hai người, sông+bờ Đình Sinh, thúng. **Không** có Cam trong khung, **không** vẽ nguyên nhân trễ. |
| 4 | 16,8 | +0,8 | Cụ Bá bước ra sân đình. Chỉ huy và người lo báo tin, cụ đã cử từ trước: anh Tuần chỉ huy, Cam báo tin cho các xóm. Ai cũng chỉ nghe một người. Một người ghi sổ diễn biến, thợ chỉ làm việc được giao. Việc đầu: chặn chỗ ùn lan ra. Tìm vì sao, để sau. | Tiêu đề: **Cụ Bá đã cử từ trước: một chỉ huy · một người báo tin** (2 dòng) · khe nhãn lần lượt: 4d *ai cũng chỉ nghe một người* → 4e *ghi sổ diễn biến · thợ làm việc được giao* → 4f/4g ***chặn lan trước, tìm vì sao sau*** | Xem sơ đồ nhịp 4. **Nhịp dày (~250 âm tiết/phút, 7 phần):** QA bấm giờ kỹ; phương án rút gọn: gộp 4d vào 4c, bỏ 4g (kính lúp gác sẵn trong 4f). **4a** (0–1,4 s, "Cụ Bá bước ra sân đình"): **trống ngừng** (SFX cắt, ồn lắng một nhịp). Sân đình đêm: `cuBa` (s≈.85, dir=+1, `opt.stroke` vuốt râu) bước vào giữa-phải, cột đình bên phải có **ván vai cũ** (to hơn ở 3a, w≈300); anh Tuần nhỏ (s≈.5) ở mép trái bên trống đã ngừng gõ. **4b** (1,4–4,0 s, "Chỉ huy và người lo báo tin, cụ đã cử từ trước"): cụ Bá `opt.point` **chỉ vào ván**; ván **sáng lên** (in lại): ô trên **đèn lồng đỏ** (chỉ huy), ô dưới **túi chàm + khăn đỏ** (báo tin); giữa ván và cụ có khe ≥ 60 px; cụ **chỉ vào vai đã có, không viết gì mới**. **4c** (4,0–6,3 s, "anh Tuần chỉ huy, Cam báo tin cho các xóm"): `anhTuan` rời trống, bước vào **giữa sân** (x=540, s≈.85) với **cuộn lệnh có dấu đỏ** (giao quyền, không thẻ tre; dáng mới `opt.command`, D1); `camLon` (s≈.8, dir=+1, túi chàm, thư trong tay) ở mép phải **trượt ra khỏi khung** về phía các xóm theo bước 8 fps (không có dáng chạy, D4). Ván nhỏ sáng ở nền trái. **4d** (6,3–7,7 s, "Ai cũng chỉ nghe một người"): `anhTuan` giữa; **bốn dân** (`danNonLa` ×2 trái, `danQuaiThao` ×2 phải, s≈.5, **quay vào giữa**) mỗi người **một mũi tên mảnh** hướng vào anh (không mũi tên nào chéo nhau; đối ứng cảnh 3c). **4e** (7,7–10,7 s): **4e1** (7,7–9,1 s, "Một người ghi sổ diễn biến"): `ongLanh` (s≈.8, **áo đỏ `opt.robe:'R'`**, `opt.noLedger`) bên trái cầm **tờ sổ gấp dài** (không phải sổ gáy đỏ của ds29), bút lông viết, từng **vạch ghi** hiện theo thứ tự; **4e2** (9,1–10,7 s, "thợ chỉ làm việc được giao"): `bacThiet` (s≈.8) bên phải, **búa giơ cao** làm việc; một tờ lệnh bay từ `anhTuan` (nhỏ, giữa, s≈.6) sang bác Thiết, bác **làm đúng việc**, không đứng gãi đầu. **4f** (10,7–12,6 s, "Việc đầu: chặn chỗ ùn lan ra"): trượt sang **bến đò** của 2b: `anhTuan` (s≈.7, chỉ tay, `opt.command`) bên trái, **ngả ra bến chắn bằng rào tre**, đống hàng ùn dừng lại không tràn thêm (nét đen dày quanh rào = chặn). **4g** (12,6–13,8 s, "Tìm vì sao, để sau"): cùng khung, **kính lúp** (prop) được **đặt xuống góc phải, mờ đi**, chưa ai cầm. **Không** vẽ cụ Bá "lập lệ"; không viết chữ lên ván. |
| 5 | 31,4 | +0,4 | Cái giá: nên định vai từ trước, và tập đều. Kẻo đến lúc cháy mới đi chọn người thì dễ muộn. | Tiêu đề: **Giá: định vai từ trước · tập đều** (2 dòng) | **5a** (0–2,3 s, "Cái giá: nên định vai từ trước, và tập đều"): cận **ván vai** ở sân đình (w≈380, tâm 540, y 480–720: hai ô đèn lồng và túi chàm, chưa ô thứ ba) và, bên dưới, **hàng người đứng theo vai** tập một lượt buổi tối: `camLon`, `anhTuan` (giữa), `ongLanh` (áo đỏ), `bacThiet`, s≈.55, **đều quay vào anh Tuần**, khe ≥ 60 px (nếu bốn người không vừa: bỏ `ongLanh`, giữ ba). Vài lồng đèn êm, **không trống**. **5b** (2,3–4,9 s, "Kẻo đến lúc cháy mới đi chọn người thì dễ muộn"): giữ ván nhưng **hai ô trống** (biểu tượng nhạt đi, mờ chỉ còn khung); hai dân (`danNonLa` trái, `danQuaiThao` phải, s≈.55, **mặt nhìn nhau**) đứng trước ván, **chưa ai bước**; **một ngọn lồng đèn trên dây thôi sáng** (đỏ → mờ). Không số, không đồng hồ, không "muộn" bằng chữ. |
| 6 | 36,7 | +1,2 | *(tiếng mõ)* Trong hệ thống, đây là **incident response**, ứng phó sự cố. Người chỉ huy gọi là **incident commander**. | Tiêu đề: **INCIDENT RESPONSE** (ô đỏ, điểm nhấn đỏ duy nhất của nhịp) · dòng dưới: *ứng phó sự cố* · hộp: `incident commander`, `báo tin`, `documentation`, `operations` · khe nhãn (6c): *vai này có gốc từ NIMS/ICS (FEMA, Mỹ) · không phải từ NIST* · dòng nhỏ trong khối (6c): *ví dụ chia vai, tên theo cách kể của tập* | Tiếng mõ (0,4 s), tờ giấy lật sang mặt sau (giấy dó, sân đình + ván vai mờ xuyên qua rất nhẹ). Xem sơ đồ nhịp 6. **6a** (mõ 0,4 s). **6b** (0,4–3,7 s, "…incident response, ứng phó sự cố"): ô đỏ `incident response` ở khung tiêu đề; **khối chàm** (x 180–900, y 530–1150) hiện ngay, rỗng, là "đội ứng phó"; dòng *ứng phó sự cố* y 450–500. **6c** (3,7–6,2 s + nghỉ 1,2 s = 3,7 s giữ; "Người chỉ huy gọi là incident commander"): trong khối hiện **hộp mực chàm `incident commander`** (x 260–820, y 560–670; biểu tượng `anhTuan` giơ đèn lồng, s≈.22) và, nối bằng **thân trục dọc** x=290, **ba hàng vai** (x 320–760, h 100, y 720–820 / 840–940 / 960–1060): `báo tin` (biểu tượng `camLon`, túi chàm), `documentation` (`ongLanh` áo đỏ, tờ sổ gấp), `operations` (`bacThiet`, búa). Hai dòng chữ nhỏ (≥ 36 px): *ví dụ chia vai, tên theo cách kể của tập* (trong khối, y 1075–1145) và *vai này có gốc từ NIMS/ICS (FEMA, Mỹ) · không phải từ NIST* (khe nhãn, 2 dòng). Mỗi dòng giữ ≥ 3,3 s. Không chữ "NIST khuyến nghị", không chữ "ngành IT dùng ICS". |
| 7 | 44,1 | +0,8 | Nguyên tắc **unity of command**: mỗi người chỉ báo cáo cho một người, để khỏi nhận lệnh ngược nhau. Ví dụ, việc chia vai: chỉ huy, báo tin, ghi chép, xử lý. | Tiêu đề: **`unity of command`** (ô đỏ, điểm nhấn đỏ duy nhất) · khe nhãn: *mỗi người chỉ báo cáo cho một người* (7a–b) → *ví dụ chia vai, không phải danh sách chuẩn* (7c) | Giữ cây của nhịp 6. **7a** (0–1,9 s, "Nguyên tắc unity of command"): thân trục của nhịp 6 thành **ba mũi tên riêng**, mỗi hàng vai một mũi tên đen **chỉ lên** `incident commander` (mỗi người đúng một mũi tên). **7b** (1,9–5,2 s, "mỗi người chỉ báo cáo cho một người, để khỏi nhận lệnh ngược nhau"): chia đôi đối xứng 540, trái x 180–510, phải x 570–900 (y 540–1100), vạch giữa x=540. **Trái (mặt trước mờ, hình lúc nãy):** `bacThiet` (s≈.5) với **ba mũi tên ba tờ lệnh** chĩa vào, **gạch chéo** nét đen dày (không đỏ). **Phải (sơ đồ):** cùng bác Thiết (biểu tượng) với **một mũi tên duy nhất** lên `anhTuan` nhỏ (biểu tượng chỉ huy). **7c** (5,2–8,2 s + nghỉ 0,8, "Ví dụ, việc chia vai: chỉ huy, báo tin, ghi chép, xử lý"): cây quay lại; theo từng cụm từ **một hộp sáng lên** (nét dày + "tinh"): `incident commander` → `báo tin` → `documentation` (VO "ghi chép") → `operations` (VO "xử lý"), mỗi hộp ≈ 0,7 s; **không** viền đôi, **không** số thứ tự; dòng nhỏ *ví dụ chia vai, không phải danh sách chuẩn* hiện suốt 7c (khe nhãn). Đỏ ở nhịp 7 chỉ là ô `unity of command`. |
| 8 | 53,1 | +0,8 | Ưu tiên chặn sự cố lan ra, gọi là **containment**. Tìm nguyên nhân gốc đi sau, nhưng vẫn nên giữ lại bằng chứng. | Tiêu đề: **`containment`** (ô đỏ, hiện từ đầu nhịp, **nháy nhẹ lúc VO đọc "containment"**, D8) · dòng dưới: *= chặn sự cố lan ra* · trong hình: **ưu tiên** *chặn lan trước* · *nguyên nhân gốc (`root cause`) sau* · khe nhãn: *vẫn nên giữ bằng chứng* | Xem sơ đồ nhịp 8. **Thân không trống:** cây của nhịp 7 thu nhỏ còn **biểu tượng** góc trên-trái (y 500–560, 90 px) hoặc bỏ nếu chật. **8a** (0–2,8 s, "Ưu tiên chặn sự cố lan ra, gọi là containment"): **trục thời gian** ngang x 180–900; ở **đầu trục** (trái) **trống** nhỏ (alerting, ds29) với mũi tên vào hộp; hộp **chặn lan** (to, nét đen dày, x 180–530, y 580–820; chữ *ưu tiên chặn lan trước*) hiện, trong hộp **rào tre chắn** biểu tượng. **8b** (2,8–4,4 s, "Tìm nguyên nhân gốc đi sau"): bên phải hộp **tìm nguyên nhân gốc** (x 550–900, nét **xanh**, mảnh hơn; chữ *nguyên nhân gốc (`root cause`) sau*) hiện, mũi tên trục nối hai hộp. **8c** (4,4–6,1 s, "nhưng vẫn nên giữ lại bằng chứng"): **hộp nhỏ giữ "bằng chứng"** (x 180–900, y 880–990) trượt vào **nằm ngay dưới cả hai hộp**, không đi sau (hai đường chấm nối hộp với cả hai); khe nhãn *vẫn nên giữ bằng chứng*. Không chữ "luôn", "phải", không con số, không "tức thì". |
| 9 | 60,0 | +0,5 | Cái giá: vai và quyền nên định sẵn, rồi tập đều. Đến lúc cần mới tìm thì dễ muộn. | Tiêu đề: **Giá** · khe nhãn: *định vai, quyền từ trước · tập đều* · trong hình: nhãn ba ô `định vai` · `quyền` · `tập đều` + `exercise` | Giữ khối mặt sau. **9a** (0–2,6 s, "Cái giá: vai và quyền nên định sẵn, rồi tập đều"): ba ô biểu tượng trong một hàng đối xứng (mỗi ô 220×260, khe 30 px, x 180–900, y 560–820): **ván vai** thu nhỏ (`định vai`), **cuộn lệnh có dấu đỏ** (`quyền`, giao quyền), **vòng tập** mũi tên vòng (`tập đều` + `exercise`); ô vòng tập có **viền đỏ** (điểm nhấn đỏ duy nhất). Từng ô hiện theo VO (0,0 / 0,9 / 1,7 s). **9b** (2,6–4,4 s, "Đến lúc cần mới tìm thì dễ muộn"): dưới ba ô (y 880–1100) hiện **ô nét đứt** với bóng một người rỗng (`userI` nét đứt, "chưa ai") và **ngọn lồng đèn nhỏ co dần** cạnh đó: chọn lúc cần thì thiếu. Không con số, không "luôn", không "đã muộn". |
| 10 | 64,9 | +0,9 | Khác với làng ở chỗ: sự cố nhỏ thì một người giữ nhiều vai. Sự cố lớn thì chỉ huy lo điều phối, không tự tay sửa. | Tiêu đề: **Khác với làng:** · khe nhãn 3 dòng: 10b *sự cố nhỏ → một người giữ nhiều vai*; 10c *sự cố lớn → chỉ huy điều phối, **không tự tay sửa*** · đề mục trong khung phải: *sự cố nhỏ* / *sự cố lớn* (36 px) | Chia hai khung **đối xứng quanh 540**: trái x 180–510, phải x 570–900 (y 480–1100), vạch giữa x=540. **10a** (0–1,4 s, "Khác với làng ở chỗ"): khung **trái** (mặt trước **mờ**): **làng có đủ người cho từng vai**, mỗi người đứng một ô riêng dưới ván vai (`anhTuan`, `camLon`, `ongLanh`, `bacThiet` s≈.32, khe ≥ 20 px giữa các ô; chỉ hình, không chữ). **10b** (1,4–3,5 s, "sự cố nhỏ thì một người giữ nhiều vai"): khung **phải trên** (y 480–770): đề mục *sự cố nhỏ*; **một ô duy nhất** với **một người** (`userI`) mang **ba biểu tượng vai** (đèn lồng, túi chàm, sổ gấp) dồn vào chung. **10c** (3,5–6,5 s, "Sự cố lớn thì chỉ huy lo điều phối, không tự tay sửa"): khung **phải dưới** (y 790–1100): đề mục *sự cố lớn*; **ô chỉ huy** (viền đỏ mảnh, điểm nhấn đỏ duy nhất; biểu tượng `anhTuan`, đèn lồng, **tay không cầm búa**) nối bằng **ba đường dây** tới ba ô vai nhỏ (chỉ biểu tượng; `bacThiet` ở ô `operations` **cầm búa**, anh Tuần không). Chữ ≥ 36 px; nếu đề mục không vừa thì bỏ biểu tượng nhỏ chứ không thu chữ. |
| 11 | 72,3 | +0,6 | Lúc cháy nhà không cần mười người chỉ huy. Cần một. | Cartouche đỏ son: *"Lúc cháy nhà không cần mười người chỉ huy. Cần một."* (3 dòng, y 290–470) | Lật về mặt trước (giấy lật). **Bản in đêm, sân đình sáng đèn** (dây lồng đỏ-vàng rực; mái đình, cột đình, **ván vai** nhỏ ở cột). `anhTuan` (s≈.9, dir=+1) **giơ đèn lồng, đứng giữa** x=540; dân làng **đứng theo hàng** hai bên, quay vào anh: `danNonLa` ×2 trái, `danQuaiThao` ×2 phải (s≈.5, khe ≥ 60 px, mỗi nhóm không chạm bóng anh). **Con ấn đỏ** góc tranh (in sau cartouche). Không sơ đồ, không dòng nguồn, không khung đo; không chữ "OPINION" trên hình (giữ đúng vai trò câu kết, M2 fact-check). Cartouche giữ ≥ 3,2 s (VO 2,6 + nghỉ 0,6). |
| 12 | 75,5 | +0,6 | Nhưng rồi… sáng hôm sau, cả làng họp để tìm xem ai có lỗi. | Plaque: dòng nhỏ **Tập sau:** (44 px) trên tiêu đề **Họp làng không tìm người để phạt** (2 dòng, 64 px; plaque y 290–510, D9) | *In lại cùng bản khắc: **sáng hôm sau**, bản in ban ngày (giấy điệp sáng, vàng nhẹ) của sân đình.* **Khớp mở đầu ds59:** `bacThiet` (s≈.78, dir=+1, giữa tâm 540) **cúi đầu**, **tay còn cầm quả cân** (prop quả cân, ở tay gần, buông thấp; dáng mới `opt.bow`, D2); **không búa**. Hai bên, **dân làng quay nhìn bác** (`danNonLa` ×2 trái, `danQuaiThao` ×2 phải, s≈.5, mặt vào giữa; hai tay **buông xuôi**, `noLetter`, D3), khe ≥ 60 px (bbox ≈ x 200–880), **đứng** vòng quanh vì cast chưa có dáng ngồi (D3). **Không ai chỉ tay, không giơ gậy, không quát, không vẽ lời phán xử, không vẽ phạt, không vẽ cụ Bá trên chiếu** (ds59 mới vẽ). Sáo một nốt, trống không. Khe nhãn trống. |
| 13 (outro) | 79,4 | 0 | Follow kênh và ấn thích để không bỏ lỡ video mới! | `disclaimer_fiction`: Làng Đình Sinh là làng hư cấu · `disclaimer_tts`: Giọng đọc được tạo bằng TTS | Giấy trống, con ấn đỏ giữa khung, hai dòng tuyên bố trong cartouche; phụ đề lời kêu gọi. Kết ≈ 83 s (đã gồm đuôi 0,5 s). |

## Phần tử trên màn hình, vùng, chống chồng (theo nhịp)

Quy ước vùng (khớp ds52/ds54/ds56, nằm trong safe zone `docs/04`: trên > 250 px, dưới < 1470 px, lề 180–900 đối xứng quanh 540): **khung tiêu đề/cartouche y 290–440** (tối đa 2 dòng 64 px; cartouche nhịp 11 tối đa 3 dòng, y 290–470; plaque nhịp 12 y 290–510); **cụm hình chính y 470–1150** (trục x=540, cụm ≤ x 900; nhịp 12 thân từ y 560); **khe nhãn y 1170–1290** (≤ 2 dòng 44 px; nhịp 10: y 1140–1290, cụm kết thúc y 1110); phụ đề y≈1310–1430. Mọi cụm tâm 540 theo bbox, đo bằng `check-layout`. Toạ độ x dưới đây là chỉ dẫn; dùng `main.js dxFor` để bbox tâm 540.

| Nhịp | Phần tử chính (tối đa) | Chia vùng (chỉ dẫn) |
|---|---|---|
| 1 | tiêu đề; nền: cổng chợ + biển (hình); cửa kho + 2 người; cụm bóng chạy; dây đèn | cổng y 480–700 tâm 540; cửa kho w 300, nền y≈1100; người trái x≈400, phải x≈680, chân y≈1160; bóng chạy y≈980; ba phần tử chính |
| 2 | cartouche; 2a cổng+biển+5 mái; 2b hàng ùn+bến; 2c anh Tuần+trống | cartouche y 290–440; cảnh y 560–1130; 2c: anh Tuần x≈420, trống x≈680; mỗi khung ≤ 3 |
| 3 | tiêu đề; 3a sân đình+cụm dân+ván nhỏ; 3b hai người+hai cánh; 3c mười tờ lệnh; 3d bác Thiết+3 mũi tên+2 dân nhỏ; 3e sông+hai người+Đình Sinh+thúng | 3d: bác Thiết x=540 s≈.85, dân nhỏ x≈250/830; 3e ông Sành x≈300, bà Tơ x≈420 (bờ trái), Đình Sinh x≈720; thay nhau, không đồng thời |
| 4 | tiêu đề; 4a cụ Bá+ván+anh Tuần nhỏ; 4c anh Tuần+Cam+ván; 4d anh Tuần+2 nhóm dân; 4e ông Lành+bác Thiết+tờ lệnh (anh Tuần nhỏ nền); 4f anh Tuần+rào+hàng ùn; 4g thêm kính lúp | 4a cụ Bá x≈480, ván x≈760 (cột đình), Tuần x≈250; 4c Tuần x=540, Cam x≈780 (ra); 4d dân x≈230/340 và 740/850; 4e Lành x≈330, Tuần x=540 (s≈.6), Thiết x≈750; bbox từng khung tâm 540; **ba phần tử chính mỗi khung** |
| 5 | tiêu đề; 5a ván cận+hàng 4 người; 5b ván 2 ô trống+2 dân | ván x 350–730 y 480–720; hàng người y 760–1140, bbox x≈210–870, s≈.55 |
| 6 | ô đỏ; dòng phụ; khối chàm; hộp chỉ huy; 3 hàng vai; 2 dòng nhỏ | ô đỏ y 290–440; dòng phụ y 450–500; khối x 180–900 y 530–1150; chỉ huy x 260–820 y 560–670; vai x 320–760; NIMS ở khe nhãn y 1170–1290 |
| 7 | ô đỏ; 7a–c cây; 7b hai khung | khung trái x 180–510, phải x 570–900, y 540–1100; khe nhãn y 1170–1290 |
| 8 | ô đỏ; dòng phụ; trục: trống, hộp chặn, hộp tìm; hộp bằng chứng | dòng phụ y 450–500; hộp y 580–820; bằng chứng y 880–990; x 180–900 |
| 9 | tiêu đề; 3 ô biểu tượng; ô nét đứt+lồng đèn | ô x 180–900 y 560–820; ô nét đứt y 880–1100; khe nhãn y 1170–1290 |
| 10 | tiêu đề; khung trái; khung phải (nhỏ/lớn) | trái x 180–510 y 480–1100; phải x 570–900: nhỏ y 480–770, lớn y 790–1100; khe 3 dòng y 1140–1290 |
| 11 | cartouche; anh Tuần; 2 nhóm dân; ấn | cartouche y 290–470; cảnh y 560–1130; anh Tuần x=540; dân x≈230/340 và 740/850 |
| 12 | plaque; bác Thiết; 2 nhóm dân | plaque y 290–510; hàng y 600–1130, bbox x≈200–880; khe nhãn trống |
| 13 | giấy, ấn, 2 tuyên bố, phụ đề | cartouche tâm 540; phụ đề y≈1310 |

## Sơ đồ kỹ thuật cần dựng (trục x=540)

Nhịp 4a–4c, sân đình đêm (các phần tử thay nhau, mỗi khung ≤ 3):

```
 4a: [anh Tuần nhỏ + trống đã ngừng]      cụ Bá (vuốt râu → chỉ)      ┃ cột đình
       x≈250                                x≈480                   ┃ [ván vai cũ w≈300]
                                                                    ┃  ┌───────────┐
                                                                    ┃  │ đèn lồng  │ ô chỉ huy
                                                                    ┃  ├───────────┤
                                                                    ┃  │ túi chàm  │ ô báo tin
                                                                    ┃  └───────────┘
 4b: cụ Bá (opt.point) ───chỉ──▶ ván sáng lên (in lại)
 4c:        anh Tuần (giữa, x=540, cuộn lệnh dấu đỏ)         Cam (x≈780) → trượt ra phải
```

Nhịp 6, định nghĩa incident response + cây tổ chức (mặt sau):

```
        [ INCIDENT RESPONSE ]  ô đỏ, y 290-440
        ứng phó sự cố                                    (44 px, y 450-500)
  ┌─ khối chàm x 180-900, y 530-1150 ───────────────────────────┐
  │        ┌──────────────────────────────────────┐             │
  │        │ [Tuần]  incident commander           │  x 260-820  │
  │        └─────────────────┬────────────────────┘  y 560-670  │
  │   trục x=290 ────────────┤                                   │
  │          ┌───────────────────────────────┐                   │
  │     ┌────┤ [Cam]  báo tin                │ x 320-760  y 720-820
  │     │    └───────────────────────────────┘                   │
  │     │    ┌───────────────────────────────┐                   │
  │     ├────┤ [Lành] documentation          │            y 840-940
  │     │    └───────────────────────────────┘                   │
  │     │    ┌───────────────────────────────┐                   │
  │     └────┤ [Thiết] operations            │            y 960-1060
  │          └───────────────────────────────┘                   │
  │   ví dụ chia vai, tên theo cách kể của tập   (36 px, y 1075-1145)
  └─────────────────────────────────────────────────────────────┘
  vai này có gốc từ NIMS/ICS (FEMA, Mỹ) · không phải từ NIST     (khe nhãn, 2 dòng)
```

Nhịp 7, unity of command:

```
 7a: cây như nhịp 6 nhưng thân trục thành 3 mũi tên riêng:  ↑ báo tin   ↑ documentation   ↑ operations  → incident commander
 7b (đối xứng quanh 540):
   x 180-510 (mặt trước mờ)   │   x 570-900 (sơ đồ)
        ↘ ↓ ↙  3 lệnh         │        [anh Tuần nhỏ]
       [bác Thiết]  ╳ (đen)   │            ↑ 1 mũi tên
                              │       [bác Thiết]
 7c: cây trở lại; sáng lần lượt: incident commander → báo tin → documentation → operations
     khe nhãn: ví dụ chia vai, không phải danh sách chuẩn
```

Nhịp 8, containment:

```
  [ CONTAINMENT ]  ô đỏ        = chặn sự cố lan ra
  (trống alerting)──▶ ┌──────────────────┐ ──▶ ┌──────────────────────┐   y 580-820
                      │ ưu tiên          │     │ nguyên nhân gốc      │
                      │ chặn lan trước   │     │ (root cause) sau     │
                      │ (nét đen dày)    │     │ (nét xanh)           │
                      └────────┬─────────┘     └─────────┬────────────┘
                               ┆ (chấm)                  ┆
                      ┌────────┴─────────────────────────┴────────────┐   y 880-990
                      │ vẫn nên giữ bằng chứng (nằm dưới cả hai)      │
                      └───────────────────────────────────────────────┘
```

Nhịp 9, cái giá:

```
  [ Giá ]
  ┌───────────┐ ┌───────────┐ ┌───────────┐     y 560-820 (mỗi ô 220x260, khe 30)
  │ [ván vai] │ │ [cuộn lệnh│ │ [vòng tập]│     ô thứ ba viền ĐỎ
  │  định vai │ │  dấu đỏ]  │ │  tập đều  │
  │           │ │   quyền   │ │ exercise  │
  └───────────┘ └───────────┘ └───────────┘
  ┌┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┐  ô nét đứt (người rỗng) + lồng đèn co dần     y 880-1100
  khe nhãn: định vai, quyền từ trước · tập đều
```

Nhịp 10, chia đôi (đối xứng quanh 540):

```
  Khác với làng:                                          (tiêu đề)
 ┌─ (mặt trước mờ) ──────────┐ │ ┌─ sự cố nhỏ ──────────────────────┐ y 480-770
 │ ván vai + 4 ô, mỗi người  │ │ │  [1 ô] 1 người + 3 biểu tượng vai │
 │ một ô riêng               │ │ └───────────────────────────────────┘
 │ (Tuần, Cam, Lành, Thiết)  │ │ ┌─ sự cố lớn ──────────────────────┐ y 790-1100
 │                           │ │ │  [chỉ huy, viền đỏ mảnh, không búa]
 │                           │ │ │    ├── ô vai   ├── ô vai   └── ô vai (Thiết cầm búa)
 └───────────────────────────┘ │ └───────────────────────────────────┘
        x 180-510              540             x 570-900
 khe nhãn (3 dòng, y 1140-1290)
```

Nhịp 12, teaser (một hàng, bbox tâm 540):

```
   dân  dân  →   bác Thiết (cúi đầu, quả cân ở tay)   ←  dân  dân     x≈200-880, y 600-1130
   (mặt vào giữa; tay buông; khe ≥ 60 px; không ai giơ tay/ gậy; không vẽ lời phán xử)
```

## Biến chữ (i18n; không chữ nào bake vào hình)

Chữ lên màn hình đều là lớp chữ biến do `main.js` đặt: `t1_title`, `t2_cartouche`, `t2_label`, `t3_title`, `t3_label`, `t4_title`, `t4_label_d|e|f`, `t5_title`, `t6_title` (`incident response`), `t6_sub`, `t6_commander` (`incident commander`), `t6_role_comm` (`báo tin`), `t6_role_doc` (`documentation`), `t6_role_ops` (`operations`), `t6_note` (*ví dụ chia vai, tên theo cách kể của tập*), `t6_label` (*vai này có gốc từ NIMS/ICS (FEMA, Mỹ) · không phải từ NIST*), `t7_title` (`unity of command`), `t7_label_a`, `t7_label_c`, `t8_title` (`containment`), `t8_sub`, `t8_box_a`, `t8_box_b` (+ `root cause`), `t8_label`, `t9_title`, `t9_label`, `t9_tile_a|b|c` (+ `exercise`), `t10_title`, `t10_label_b|c`, `t10_head_small`, `t10_head_large`, `t11_cartouche`, `t12_kicker`, `t12_title`, `disclaimer_fiction`, `disclaimer_tts`. Thuật ngữ tiếng Anh (`incident response`, `incident commander`, `documentation`, `operations`, `unity of command`, `containment`, `root cause`, `exercise`, `NIMS/ICS`, `FEMA`, `NIST`) giữ đúng chính tả gốc ở mọi ngôn ngữ. Các cảnh mặt trước (1–5, 11–12) **không có chữ bake** nào ngoài tiêu đề/nhãn biến; **tấm ván vai chỉ có biểu tượng** nên không phụ thuộc ngôn ngữ; biển lời hứa ở cổng chợ chỉ có hình.

## Cảnh mới và cảnh dùng lại so với ds45–56

`video/` của ds56 đã kiểm: engine, `cast.js`, `props.js`/`kit.js`. Chưa kiểm `scene.js`/`main.js` của ds57 (chưa có storyboard).

| Nhịp | Cảnh | Trạng thái |
|---|---|---|
| 1 | Cổng chợ + biển (hình), cửa kho hai cánh, hai người giằng, cụm bóng chạy, dây đèn | Cổng chợ/kho thóc/đèn lồng **có sẵn** (ds03, ds56); **cánh cửa dịch ±16 px, mũi tên ngược chiều, cụm bóng chạy mang vật khác nhau** là mới; hình biển phải khớp ds57 (D7) |
| 2 | Alternate impression ngày/đêm của cổng chợ; năm mái xóm; bến đò + hàng ùn; trống anh Tuần | Cổng chợ **dùng lại hook**; **năm mái xóm nhỏ, hàng ùn bến đò** mới nhỏ; trống ds29 **có sẵn** (kiểm, D5) |
| 3 | Sân đình đêm xa + ván vai nhỏ; hai cánh cửa nghịch; mười tờ lệnh bay; bác Thiết ba lệnh; sông + bờ Đình Sinh + hai trưởng xóm | `paperSlip` **có sẵn**; **ván vai, tờ lệnh bay có mũi tên, sông/bờ** mới; ông Sành, bà Tơ **có sẵn** |
| 4 | Ván vai cận (hai ô biểu tượng, sáng lên), cuộn lệnh dấu đỏ, tờ sổ gấp, rào tre chặn, kính lúp đặt xuống | **Mới** (`tamVanVai`, `cuonLenh`, `soGap`, `raoTre`); `kính lúp` mới nhỏ; cụ Bá `opt.point`/`opt.stroke` **có sẵn**; anh Tuần `opt.command` **mới** (D1) |
| 5 | Ván vai cận + hàng người; ván ô trống + lồng đèn tắt | Ghép từ nhịp 4; hàng người dùng cast có sẵn |
| 6–10 | Khối chàm, hộp chỉ huy, ba hàng vai, mũi tên báo cáo, hai khung 7b, trục thời gian + hộp, ba ô biểu tượng, chia đôi | `block`/`node`/`cell`/`arr`/`userI`/`bookI`/`crossI` **có sẵn**; **cây tổ chức, trục + hộp bằng chứng, biểu tượng cuộn lệnh/vòng tập, biểu tượng cast thu nhỏ (s≈.22–.5)** mới; cấu trúc chia đôi dùng lại ds52/ds54/ds56 |
| 11 | Sân đình sáng đèn + anh Tuần giữa + hàng dân + ấn | Ghép từ nhịp 4/5 |
| 12 | Bác Thiết cúi đầu + quả cân + bốn dân | Cast có sẵn; **dáng cúi đầu/quả cân mới** (D2); `noLetter` (D3) |

**Cast** (mã trong `cast.js`): `cuBa` (4a, 4b; dáng `opt.stroke`, `opt.point` có sẵn), `anhTuan` (2c, 3: không, 4a, 4c–4f, 5a, 6–7, 10, 11), `camLon` (4c, 5a, 6–7, 10), `ongLanh` (4e, 5a, 6–7, 10; `opt.robe:'R'`, `opt.noLedger` có sẵn từ ds09), `bacThiet` (3d, 4e, 5a, 6–7, 10, 12), `danNonLa`/`danQuaiThao` (1, 3, 4d, 5, 11, 12), `ongSanh`, `baTo` (3e). **Không dùng** đội đưa tin (khỏi trùng màu khăn: Cam trưởng thành khăn đỏ ở đây không cùng khung với Quýt/Dừa/Mít/Na), `chiLai` (không có Dừa trong tập), bà Tơ không cùng khung với Mít (không có Mít).

## Rủi ro nét vẽ (engine `carve()` không vẽ đoạn đóng của hình kín)

`carve()` không vẽ đoạn từ điểm cuối về điểm đầu: hình cong hở khe nhỏ ở điểm đầu, hình góc cạnh mất cạnh cuối (thường cạnh trái); xem `cast.md`, mùa 2 §2 #3 và ghi chú khi dựng của ds52/ds54/ds56. Soát từng mốc, ghi vào `qa.md`. **Lưu ý riêng:** gậy tre của anh Tuần và cổ áo đỏ của anh **đã được biết là thiếu cạnh trái** (`cast.md`), và anh Tuần xuất hiện ở nhiều nhịp (2c, 4, 5, 11).

- **Ván vai (nhịp 3a, 4, 5, 9, 10, 11):** khung chữ nhật + hai ô + biểu tượng; soát cạnh trái của khung, ô và dây treo ở các độ sáng khác nhau (tối ở 3a, sáng ở 4b).
- **Cánh cửa kho, cổng chợ, cột đình, mái, rào tre (nhịp 1, 2, 3, 4, 11, 12):** đa giác lớn/chữ nhật; soát khi cánh dịch ±16 px (nét không đứt khi dịch 8 fps).
- **Cuộn lệnh dấu đỏ, tờ lệnh bay, tờ sổ gấp (nhịp 3c, 4, 6–10):** hình góc cạnh nhỏ; soát cạnh trái ở kích thước nhỏ; mười tờ lệnh ở 3c giống từng nét.
- **Khối chàm, các hộp vai/hộp trục/ba ô biểu tượng/hai khung chia đôi (nhịp 6–10):** chữ nhật lớn nhiều lớp; soát cạnh trái ở cả mặt sau mờ.
- **Biểu tượng cast thu nhỏ (s≈.22 trong hộp nhịp 6–7): nét 3–4 px có thể dính, mặt chỉ còn chấm;** kiểm ở 1080 px (nếu dính, tăng s lên .3 hoặc dùng `userI`).
- **Quả cân, kính lúp, vòng tập, ngọn lồng đèn, sông, ấn đỏ:** hình tròn/cong dễ hở khe; soát.
- **Màu:** trời đêm chàm (D6); ván sáng/tối bằng in lại (không gradient); đỏ mặt sau chỉ ở điểm nhấn từng nhịp (bảng dưới).

## Mốc ước (chỉ để lập kế hoạch, thay bằng `vo.json`)

Bản dựng dự kiến: nhịp 1 0,0 · 2 3,1 · 3 7,4 · 4 16,8 · 5 31,4 · 6 36,7 · 7 44,1 · 8 53,1 · 9 60,0 · 10 64,9 · 11 72,3 · 12 75,5 · 13 (outro) 79,4 · kết ≈ 83 s. VO gốc (không nghỉ): 0,0 · 2,8 · 6,8 · 15,7 · 29,5 · 34,4 · 40,6 (gồm mõ 0,4) · 48,8 · 54,9 · 59,3 · 65,8 · 68,4 · 71,7 (outro) · 75,0.

Chia phần trong nhịp (ước, giây): 1: a 1,4 · b 1,4 · 2: a 1,2 · b 1,6 · c 1,2 · 3: a 1,1 · b 1,5 · c 1,4 · d 2,3 · e 2,6 · 4: a 1,4 · b 2,6 · c 2,3 · d 1,4 · e1 1,4 · e2 1,6 · f 1,9 · g 1,2 · 5: a 2,3 · b 2,6 · 6: mõ 0,4 + b 3,3 + c 2,5 · 7: a 1,9 · b 3,3 · c 3,0 · 8: a 2,8 · b 1,6 · c 1,7 · 9: a 2,6 · b 1,8 · 10: a 1,4 · b 2,1 · c 3,0.

## Lưu ý dựng

- **Số âm tiết:** header script 299 (lệnh bible §6), trần ≤ 330; đếm tay ≈ 305. Nhịp 3 (~253/phút) và 4 (~250/phút) dày: nếu Thanh Bình gấp, **cắt khoảng nghỉ chứ không cắt chữ**; nếu vẫn dài (kết > 88 s), áp phương án rút gọn nhịp 4 (gộp 4d vào 4c, bỏ 4g). Nếu chậm hơn 8% thì kết ≈ 89 s: sát trần 90 s.
- **Khoảng nghỉ chèn dự kiến** (≈ 7,7 s): sau nhịp 1 +0,3 · 2 +0,3 · 3 +0,5 · 4 +0,8 · 5 +0,4 · 6 **+1,2** · 7 +0,8 · 8 +0,8 · 9 +0,5 · 10 +0,9 · 11 +0,6 · 12 +0,6. Nhịp 6 cần nghỉ nhất: chữ *vai này có gốc từ NIMS/ICS (FEMA, Mỹ) · không phải từ NIST* (11 từ ≈ 3,3 s) phải giữ đủ; nhịp 10 khe 3 dòng cũng cần.
- **Căn giữa x=540:** tiêu đề, cartouche, phụ đề, outro, sơ đồ mặt sau cùng trục 540; nhịp mặt trước dùng bbox tự căn (`dxFor`); cụm hình ≤ x 900. **Không nhịp nào lệch có chủ ý.**
- **Điểm nhấn đỏ mặt sau:** nhịp 6 ô `incident response`; 7 ô `unity of command` (gạch chéo 7b màu đen); 8 ô `containment`; 9 viền ô vòng tập; 10 viền ô chỉ huy. Mỗi nhịp một điểm đỏ, `k.accent` đặt theo bảng này (`check-layout` báo "red ink" nếu đỏ ngoài điểm nhấn).
- **Nhịp 8, tiêu đề hiện trước khi VO nói tên:** "containment" là cuối câu đầu (≈ 2,5 s); tiêu đề đứng sẵn cho thân không trống, nháy nhẹ khi VO đọc (D8).
- **⚠ hình (kiểm khi dựng, không có trong lời):** (1) vai đã cử từ trước: ván treo ở cột **từ nhịp 3a** (tối, nhỏ) và cụ chỉ vào nó ở 4b; **không** vẽ cụ Bá lập vai mới, **không** vẽ ván chưa có trước 3a. (2) Nhịp 7: bốn vai chỉ là ví dụ; hộp sáng lần lượt không số, không viền "chuẩn". (3) Nhịp 11: không sơ đồ, không "OPINION" trên hình. (4) Nhịp 12: không ai chỉ tay/quát/phạt; **không** gậy tre; **không** cụ Bá trên chiếu. (5) Nhịp 10: "nhỏ/lớn" không ngưỡng, không con số; chỉ huy không cầm búa. (6) Không con số nào ngoài chữ trong script (không số xóm ngoài lời "năm xóm", không số dân, không span of control), không "tức thì/ngay lập tức".
- **Quy ước ẩn dụ:** "cuộn lệnh có dấu đỏ" = lệnh giao quyền (dấu = chữ ký, đúng bible §4); **không** dùng thẻ tre (rate limit), hòm thư (message queue), số hiệu (idempotency key), "bảng" (cache), "mã tóm tắt"; trống anh Tuần = alerting (ds29); "sổ diễn biến" là **tờ sổ gấp dài** khác sổ gáy đỏ của ông Lành/ds29 (sổ trực = logs); tiếng mõ **chỉ** ở nhịp 6; con ấn đỏ nhịp 11 không chữ.
- **Không số dân, không chữ "thị trấn", không "các làng":** cartouche nhịp 2 chỉ "Đình Sinh · năm xóm"; "xóm" cho các nơi bên kia sông.
- **Thời lượng chữ:** mọi chữ ≥ 1,2 s, ~0,3 s/từ; nhịp 6: hai dòng nhỏ giữ ≥ 3,3 s mỗi dòng; 7c ≥ 2,4 s; 8c ≥ 1,5 s + nghỉ 0,8 s; 10c khe ≈ 11 từ ≈ 3,3 s trong 3,0 s VO + nghỉ 0,9 s; 12 plaque ≈ 9 từ ≈ 2,7 s trong 3,3 s VO + 0,6 s nghỉ + đuôi. Nếu có nhãn < 1,2 s thì ghi ngoại lệ vào `qa.md`.
- **Nghe tai ASR:** `incident response`, `incident commander`, `unity of command`, `containment`, `root cause`, `exercise`, "ứng phó sự cố", "chỉ huy", "báo tin", "ùn", "chặn". Kiểm `pronunciation.tsv` của tập và của series (các thuật ngữ mới đang `untested`).
- **Font:** → từ Noto Sans Mono (đã dùng ds52, ds54, ds56) cho thuật ngữ nhịp 6–10; ghi vào `assets/LICENSES.md`.
- **Ds57 nhịp 14 / ds59 nhịp 1–2:** khi hai tập có storyboard, nhắc ds57 dùng cùng hình cổng chợ + biển (hình, không chữ) và ds59 dùng đúng cảnh nhịp 12 (bác Thiết cúi đầu, quả cân ở tay, dân quay nhìn; gậy tre phạt chỉ thêm ở ds59 nhịp 3).

## Cần vẽ mới (cho motion-producer, lập `video/props.js` / `scene.js`)

`tamVanVai` (ván vai gỗ vàng, hai ô biểu tượng đèn lồng + túi chàm, tham số `age` cũ/sờn/tối và `lit` sáng, `empty` ô trống), `cuonLenh` (cuộn giấy có dấu đỏ, cầm tay anh Tuần), `soGap` (tờ sổ gấp dài, dòng ghi hiện từng vạch), `raoTre` (rào tre chắn ngả ra bến), `hangUn` (đống thúng ùn, nâu gỉ), `quaCan` (quả cân đồng nhỏ có quai), `kinhLup` (có thể lấy từ ds56), cánh cửa kho dịch ±16 px, mười tờ lệnh bay có mũi tên, bóng người chạy nhỏ mang vật, sông + bờ Đình Sinh (3e), cây tổ chức (hộp + trục + ba hàng vai + mũi tên lên), trục thời gian + hộp bằng chứng (nhịp 8), ba ô biểu tượng (ván, cuộn lệnh, vòng tập), ô nét đứt + lồng đèn co dần, hai khung chia đôi (nhịp 7b, 10). **Dáng cộng thêm vào `cast.js` (không đổi dáng cũ), cần duyệt:** `anhTuan.opt.command` (D1), `bacThiet.opt.scratch` và `bacThiet.opt.bow` (D2), `danNonLa`/`danQuaiThao` `opt.noLetter` (D3, kiểm đã có chưa). Dáng có sẵn dùng: `cuBa.opt.stroke|point`, `ongLanh.opt.robe|noLedger`, `anhTuan` mặc định, `camLon`, `ongSanh`, `baTo`, `danNonLa`, `danQuaiThao`.

## Quyết định cần người duyệt

- **D1 (anh Tuần cầm cuộn lệnh, chỉ tay — dáng cộng thêm `anhTuan.opt.command`, nhịp 4c, 4f):** cast hiện chỉ có anh Tuần cầm gậy tre (tay xa) và đèn lồng (tay gần); chưa có "chỉ tay" hay "cuộn lệnh". Đề xuất: tay xa cầm **cuộn giấy có dấu đỏ giơ về phía trước/chỉ**, gậy tre **dựa vai** (hoặc bỏ ở dáng này), đèn lồng vẫn ở tay gần (giữ dấu hiệu cố định: khăn xếp + gậy + đèn). Phương án nếu không duyệt: dáng mặc định, cuộn lệnh buộc lủng lẳng ở gậy (prop), "chỉ" bằng **mũi tên nét đen lớn** từ đèn lồng đến ngả ra bến.
- **D2 (bác Thiết: gãi đầu và cúi đầu cầm quả cân — `bacThiet.opt.scratch`, `bacThiet.opt.bow`, nhịp 3d và 12):** script gợi ý "đứng gãi đầu" (nhịp 3) và "cúi đầu" (nhịp 12, khớp ds59: tay còn cầm quả cân); cast chỉ có búa giơ cao, ngồi khoanh tay, không có cả hai. Đề xuất `scratch`: tay xa gãi đầu, búa hạ; `bow`: đầu cúi (đầu hạ ≈ 20 px, mắt nhìn xuống), búa bỏ, quả cân (prop) ở tay gần buông thấp. Phương án nếu không duyệt: 3d dáng mặc định + ba nét "gãi" ở trên đầu (như chú Tào) và búa hạ thấp; 12 dùng `bacThietSit` (ngồi khoanh tay, đã có) cạnh quả cân đặt dưới đất — **lệch** hình mở đầu ds59 (bác Thiết đứng cầm quả cân), nên đề xuất duyệt dáng mới.
- **D3 (dân làng: `noLetter`, chạy, ngồi):** `danNonLa`/`danQuaiThao` trong `cast.js` hiện vẽ **cầm thư/thúng** ở tay xa và chỉ có dáng đứng (không chạy, không ngồi); storyboard ds56 nhắc `opt.noLetter` mà tôi **chưa tìm thấy trong `cast.js`** (có thể là mã cục bộ ở `video/` của ds54). Cần: tay buông xuôi không thư (nhịp 1, 3b, 4d, 11, 12), và nhịp 12 **đứng** thay vì "ngồi quanh sân đình" của script (không đổi nội dung kỹ thuật). Chạy ở nhịp 1: bóng nhỏ trượt 8 fps, không cần dáng chạy.
- **D4 (Cam đi báo tin):** `camLon` chỉ có dáng đứng cầm thư; "chạy sang các xóm" thể hiện bằng **trượt ra khỏi khung** (nhịp 4c). Nếu muốn dáng chạy: thêm `camLon.opt.run` (cộng thêm), hoặc dùng `drawCourier('cam', …, 'run')` (Cam nhỏ) — **không đề xuất** vì lệch ds56/ds57 (Cam đã lớn).
- **D5 (trống anh Tuần):** `anhTuan` không có dáng đánh trống; hình ds29 dùng prop trống và gậy. Kiểm cách ds29 đã dựng trước khi chốt 2c; nếu ds29 dựng khác (vd. Tuần đứng cạnh trống, dùi riêng), theo ds29.
- **D6 (bản in đêm):** nhịp 1–5 và 11 là bản in đêm (trời chàm lớn, đèn vàng, lồng đỏ, đúng ví dụ "night print" của STYLE). Mảng chàm trời có thể vượt ~25% khung; đề xuất ngoại lệ ≤ ~40% cho trời đêm, vàng chỉ ở đèn/ván/cửa (không tràn).
- **D7 (hình biển cổng chợ, nối ds57 nhịp 14):** ds57 chưa có storyboard/video; hình biển ở đây (hình gói hàng + mặt trời, **không chữ, không số**, treo xà cổng chợ) là chuẩn ds57 nhịp 14 phải khớp. Đối chiếu lại khi ds57 xong.
- **D8 (nhịp 8):** tiêu đề `containment` hiện từ đầu nhịp (đề xuất, tránh thân trống) hay chỉ hiện lúc VO đọc. Hiện từ đầu nói tên trước VO ~2,5 s.
- **D9 (plaque nhịp 12 ba tầng):** "Tập sau:" (44 px) + tiêu đề 2 dòng 64 px chiếm y 290–510 (vượt khung 440 của ds56); thân bắt đầu y 560. Ngoại lệ có chủ ý, vì tiêu đề tập sau dài.
- **D10 (ông Lành áo đỏ):** `ongLanh.opt.robe:'R'` (có từ ds09) ở các cảnh có cụ Bá/anh Tuần/Cam/bác Thiết cùng áo chàm, để tách nhân vật; ds56 dùng áo chàm mặc định. Duyệt dùng áo đỏ cho cả tập này, hay giữ chàm (tách bằng vị trí).

## Vấn đề script cần báo lại (không sửa script)

- Không phát hiện lỗi kỹ thuật cần quay về fact-check. Chỗ **gợi ý hình** của script cần cast mới hoặc đổi nhẹ: anh Tuần chỉ tay/cuộn lệnh (D1), bác Thiết gãi đầu/cúi đầu (D2), dân "ngồi quanh sân đình" → đứng (D3). Không đụng lời đọc hay chữ on-screen.
- **Nhãn nhịp 7 (M1 của fact-check):** nhãn trong script còn ghi "FACT … vế chia vai FACT [S1][S4]"; theo fact-check nên đổi thành "ví dụ (cách gom của tập), từng vai có nguồn [S1][S4]". Không ảnh hưởng hình; để scriptwriter xử lý nếu muốn.
- **Nhịp 6, hai dòng nhỏ cùng lúc:** *ví dụ chia vai, tên theo cách kể của tập* và *vai này có gốc từ NIMS/ICS (FEMA, Mỹ) · không phải từ NIST* (tổng 21 từ) cùng hiện trong ~3,7 s; đã tách vị trí (khối vs khe nhãn) và kéo nghỉ nhịp 6 lên +1,2 s. Nếu QA thấy quá tải: rút gọn bố cục, không cắt chữ (hai dòng này là bắt buộc theo fact-check F2, F3).
- Header script nói "~84s": bản dựng ước ≈ 83 s (gồm outro).

## Metadata đăng bài (nháp)
- Tiêu đề: Đêm ai cũng chạy đi sửa
- Mô tả: Một đêm đơn giao trễ hàng loạt, cả làng chạy ra sửa mà chẳng ai nghe ai: mười người, mười lệnh ngược nhau, các xóm bên chờ hàng mà không ai báo. Cụ Bá đã cử trước một chỉ huy và một người báo tin; ai cũng chỉ nghe một người. Trong hệ thống, đây là ứng phó sự cố (incident response). Vai incident commander có gốc từ NIMS/ICS của FEMA (Mỹ), không phải từ NIST. Unity of command: mỗi người chỉ báo cáo cho một người. Việc chia vai (ví dụ: chỉ huy, báo tin, ghi chép, xử lý) chỉ là một cách gom, không phải danh sách chuẩn. Ưu tiên chặn sự cố lan ra (containment), tìm nguyên nhân gốc sau, nhưng vẫn nên giữ bằng chứng. Cái giá: nên định vai, giao quyền và tập từ trước. Sự cố nhỏ thì một người có thể giữ nhiều vai; sự cố lớn thì chỉ huy điều phối, không tự tay sửa.
  Nguồn: NIST SP 800-61r3, "Incident Response Recommendations and Considerations for Cybersecurity Risk Management": https://doi.org/10.6028/NIST.SP.800-61r3 · FEMA EMI, "ICS Review Document" (ICS 300): https://training.fema.gov/emiweb/is/icsresource/assets/ics%20review%20document.pdf · FEMA EMI, "Glossary of Related Terms": https://training.fema.gov/emiweb/is/icsresource/assets/glossary%20of%20related%20terms.pdf · FEMA, trang chương trình NIMS (Third Edition, October 2017): https://training.fema.gov/programs/nims-ics-position-specific/ · Google SRE Book, ch. 14 "Managing Incidents" (hạng B, bổ trợ, kể cách làm của một công ty): https://sre.google/sre-book/managing-incidents/
  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
- Hashtag: #DinhSinh #IncidentResponse #IncidentCommander #UngPhoSuCo #VanHanh #KienTrucHeThong #CongNgheThongTin

Mô tả và hashtag là nháp; `publisher-prep` làm `publish.md` đầy đủ (ít nhất một link hạng A trong caption khi bị giới hạn ký tự, ưu tiên NIST DOI + một trang FEMA mở được; **không** dùng URL Wayback của bản NIMS PDF; người xuất bản mở PDF `fema.gov` bằng trình duyệt trước khi đưa link; S6 chỉ ở mô tả YouTube/comment ghim và ghi rõ hạng B; nhãn AI). Không nêu tên công ty hay sản phẩm trong video; tên tổ chức nguồn (FEMA, NIST, NIMS/ICS) xuất hiện trong video chỉ ở dòng nhịp 6 như trích dẫn công khai, và tên Google chỉ ở mô tả nguồn.

- **2026-11-11 (dựng lại sau QA vòng 2):** nhịp 12 dùng dáng cast mới `bacThiet` opt `bow` + `danNonLa`/`danQuaiThao` opt `look` (chủ series duyệt, xem `series/dinh-sinh/cast.md`). Nhịp 3a cân lại khối chính; mũi tên cửa kho (hook, 3b) kéo ra hai phía, ngược chiều nhau; nhãn nhịp 7 giữ «báo cáo» không ngắt.
