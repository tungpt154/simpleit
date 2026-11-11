# Storyboard — Lời hứa với xóm bên

Lemo Opuscar · tranh Đông Hồ · 1080×1920 · 24 fps (ngoại lệ Lemo, `docs/04`). Chưa có VO: `assets/audio/vo.vi/vo.json` chưa tồn tại (kiểm 2026-11-11), nên **mọi mốc thời gian dưới đây là ước lượng**. Cách ước: số âm tiết từng nhịp (đếm tay từ cột VO của script v1.2, đọc tên `SLI`/`SLO`/`SLA` là 3 âm tiết mỗi chữ, `error budget` 4 âm tiết, cộng 2 chữ "(tiếng mõ)" không đọc: tổng ≈ 300; lệnh bible §6 trong header script ra **294** vì đếm theo token, nên **số tay chỉ dùng để chia nhịp, không thay số của header**) chia cho tốc độ Thanh Bình ≈ 4,29 âm tiết/s (đo ở ds50, dùng lại ở ds52, ds54, ds56), cộng khoảng nghỉ đọc chữ dự kiến (`tools/extend-pauses.py`). Cột thời gian trong `script.vi.md` (kết ở 85 s) cũng chỉ là giả định. Khi có VO: thu **lại cả tập** (v1.2 đổi nhịp 2, 3, 5) → `build.sh` (extend-pauses → align → prepare) → thay toàn bộ mốc ở đây bằng mốc `vo.json`, rồi chạy `tools/check-sync.py` (cue lệch lời đọc ≤ 0,25 s). Bố cục, tiêu đề, hình chính, phụ đề, outro căn x=540; đo bằng `video/tools/check-layout.mjs` (sai số ≤ 1 px) và xem frame render.

> **Trạng thái:** `script.vi.md` v1.2 (concept xóm), fact-check `passed` vòng 3 ngày 2026-11-11 (0 blocker · 0 major · 2 minor). Lời đọc và chữ trên hình copy từ script v1.2, **không sửa**. Ghi chú của fact-check được áp: **(a) M1 (= N1 vòng 2):** nhịp 9 khối `SLI` dùng biểu tượng **bảng đếm** của anh Tuần (không phải sổ trực), thống nhất với nhịp 4 và 8; sổ trực chỉ là nơi chép lại số đếm của ngày (nhịp 4, 7). Đây là sửa ở **hình**, lời đọc và chữ trên hình không đổi; `script.vi.md` vẫn ghi "(sổ trực)" ở cột visual nhịp 9, nên scriptwriter nên cập nhật ở v1.3 (xem "Vấn đề script cần báo lại"). **(b) N2:** tờ `SLA` mực chàm ở nhịp 8 (ô đỏ `error budget` là điểm nhấn đỏ duy nhất); dấu đỏ trên tờ `SLA` chỉ xuất hiện ở nhịp 9 như điểm nhấn mới của nhịp ấy. **(c) F7:** nhịp 9 dưới `SLO` ghi "một mình, không kèm cam kết", dưới `SLA` chỉ hình thúng gạo "đền" và dòng nhỏ về giảm phí/tín dụng. **(d) F2:** khoảng đỏ gắn vào thanh `SLO`, không gắn `SLA` (nhịp 10). **(e) F3:** thanh nhịp 10, 11 mang nhãn "số trong truyện: ví dụ", không ghi số chuẩn, không "số chín". **(f)** §2.3 mùa 2: soát mép thanh gỗ vạch, tờ lời hứa, ba khối `SLI/SLO/SLA` (mục "Rủi ro nét vẽ"). **(g)** Không con số nào ngoài những số đã có trong script (98, 99, 100, "1 trên 100"); không tên hãng; không chữ "thị trấn", không số dân.

**Công cụ chính:** Lemo Opuscar (style `dong-ho`, 24 fps theo ngoại lệ trong `docs/06-tooling.md`). Lý do: tập thuộc series Đình Sinh dựng bằng engine này từ ds01, cần nhân vật cố định (`cast.js`) và nét vẽ làng nhất quán với ds29 (anh Tuần, điếm canh, bảng đếm), ds53, ds54–56 (quả cân, quầy, công tắc); phần kỹ thuật là sơ đồ mặt sau tờ giấy, không có code. Remotion/Hyperframes không dùng vì làm lệch phong cách series. Mặt trước = tranh in (nhịp 1–7, 13–14); nhịp 8–12 = mặt sau (sơ đồ), tiếng mõ + giấy lật ở nhịp 8, lật về mặt trước ở nhịp 13.

**Cấu trúc hình (nước đi xuyên tập):** một chủ thể không đổi là **cổng chợ có tấm biển lời hứa** (move "series of views" + "alternate impressions" của `dong-ho`): cùng một khối nét khắc cổng chợ in lại ở **chiều tà (nhịp 1)**, **buổi sáng lúc treo biển (nhịp 2c)**, **ban ngày yên (nhịp 13a)** và **đêm (nhịp 14)**, chỉ đổi khối màu. Nhờ vậy nhịp 14 nối thẳng sang ds58 (đêm, biển còn treo ở cổng chợ).

**Phần tử dùng lại:** `cast.js` (cuBa, anhTuan, ongLanh, bacThiet, bacThietSit, ongSanh, baThom, ongKinh, baTo, chiLai, danNonLa, danQuaiThao), `props.js`/`props54.js`/`scene.js`/`kit.js`/`print.js` (`lantern`, `soOpen`, `tableSo`, `paperSlip`, `bookI`, `tickI`, `crossI`, `userI`, `arr`, `block`, `node`, `cell`, `ground`, theo danh sách ds56 đã kiểm). **Chưa kiểm trong lần viết này (kiểm khi dựng, lập thành một hàm dùng chung nếu thiếu):** bảng đếm, điếm canh, trống (ds29), quả cân (ds53), cần gạt `canGat` (ds56: ds56 hiện chỉ có storyboard, chưa có code). Không dùng đội đưa tin, Cam, bà Hai, chú Tào, người lạ ở tập này. **Nhạc / SFX:** đàn tranh + sáo nền; tiếng chiều (dế, nước) nhịp 1; ồn chợ nhẹ (nhịp 2, 13a); mưa (nhịp 3a); búa gõ nhỏ khi nét đếm hiện (nhịp 4b) và "cạch" gỗ khi vạch rơi (nhịp 6c); ấn dấu "thịch" + nhấc dính (nhịp 5b); sột soạt vải đỏ phủ (nhịp 6d); **mõ + giấy lật (chỉ nhịp 8)**; "tinh" nhẹ khi điểm đỏ hiện (nhịp 8–12); "cạch" gỗ nặng khi cổng phát hành đóng (nhịp 10c); giấy lật về mặt trước (nhịp 13); **trống dồn tăng nhịp + bước chân gấp** (nhịp 14, nhạc nền tắt, không dùng mõ). Licence ghi vào `assets/LICENSES.md`. **Giọng đọc:** Thanh Bình (VieNeu-TTS v3 Turbo), nhãn AI theo `docs/04`.

**Quy ước hướng (xuyên tập, khớp ds54–56):** cũ ở trái, mới ở phải. Áp vào tập này: thanh `SLO` dài hơn thanh `SLA` một nấc, cùng căn mép trái; **khoảng error budget nằm ở mép phải thanh `SLO`**, bị ăn dần từ trái sang phải mỗi khi có đơn trễ; cổng "phát hành mới" nằm bên phải kệ có quả cân. Mọi cảnh đối xứng quanh x=540 theo bbox; **không nhịp nào lệch có chủ ý**. Cảnh mà nhân vật đứng không đối xứng (nhịp 1, 4, 6, 13a) được bù để bbox cụm hình tâm 540, ghi ở bảng "Phần tử".

## Bài học từ ds54 và ds56 (áp cho mọi nhịp)

| Lỗi ở ds54 (QA 2026-11-10) | Quy tắc cho ds57 |
|---|---|
| M1: tay người chỉ lối chạm đầu/vai khách; đám khách chen sát | Mọi tay/búa/gậy giơ cao (búa bác Thiết, gậy anh Tuần, tay cụ Bá) cách đầu/nón người khác **≥ 60 px** theo bbox từng nhân vật; đo bằng `tools/extents.mjs` trước khi dựng khung tiếp. Không để thân người chồng lên thân người; chỉ cho người đè lên **đồ vật nền** (cổng, bàn, kệ). Cảnh đám đông nhịp 14: mỗi người một ô x riêng. |
| M2: cảnh chật | **Ngân sách ≤ 3 phần tử chính mỗi khung**; khe giữa hai phần tử ≥ 40 px. Ngoại lệ ghi rõ: nhịp 2b (hàng 4 trưởng xóm + cụ Bá đứng bậc cao, hai hàng xếp tầng, không chồng), nhịp 13a (4 trưởng xóm), nhịp 14 (đám đông tính là một cụm). Có phương án rút gọn ghi sẵn. |
| M3: chữ trong khung 20–24 px | Chữ nhỏ nhất **36 px** trong khung hình (nhãn, thẻ, hộp sơ đồ, dòng nhỏ); chữ ở khe nhãn ≥ 44 px; tiêu đề ≥ 64 px (`docs/04`). Hộp nào không đủ chỗ cho 36 px thì tách dòng hoặc để chữ ở khe nhãn, không thu nhỏ chữ. Chữ trên tấm biển lời hứa: 2 dòng, ≥ 44 px, biển rộng ≥ 340 px. |
| M4: đoạn chỉ có tiêu đề, thân trống | Mọi thời điểm, vùng thân (y 470–1150) có **ít nhất một phần tử chính đã hiện**; phần tử vào trước hoặc cùng lúc tiêu đề; không để "chỉ tiêu đề" quá 0,4 s. Mặt sau luôn có hình tờ trước mờ xuyên qua và sơ đồ nhịp trước còn nằm lại (nhịp 9 giữ ba khối của nhịp 8, nhịp 10–11 giữ thanh `SLO`). |
| Nhãn thay nhau đặt ở khung tiêu đề | **Khung tiêu đề cố định**: mỗi nhịp một tiêu đề, không đổi chữ trong nhịp. Nhãn thay nhau chỉ nằm ở **khe nhãn** (y 1170–1290, ≤ 2 dòng 44 px; nhịp 9, 10, 12 được 3 dòng, khe y 1140–1290) hoặc gắn thẳng vào hình nó chỉ. |
| Bảng màu chỉ 4 tông | Mặt trước dùng đủ **năm mực** + hai màu chồng: đen, đỏ son, vàng, chàm/xanh, giấy trắng; **lục** = chàm chồng vàng (lá, mái tre, dây đèn); **nâu gỉ** = đỏ chồng vàng (gỗ thanh vạch, bàn, kệ). Mỗi cảnh mặt trước có ít nhất 5 trong 7 tông. Mặt sau giữ luật mùa 2: đỏ chỉ ở một điểm nhấn mỗi nhịp. |
| Hứa hình nhân vật chưa có dáng | Chỉ dùng dáng có trong `cast.js` (đã đối chiếu `cast.md`): **không dáng ngồi** cho anh Tuần, ông Lành, cụ Bá, bà Thơm, ông Sành (chỉ bác Thiết có dáng ngồi `bacThietSit`); không có dáng chỉ tay, lắc đầu, gật đầu, nhíu mày. Chỗ script gợi ý dáng chưa có → thay bằng hướng nhìn, nhún thân, prop, mũi tên (xem D1, D3). |

**Bảng màu mặt trước (ý định):** đen = nét, tạp dề ông Sành, khăn vấn bà Tơ, thân vải; **đỏ son** = đèn lồng, dấu ấn, vải phủ nhịp 6d, nét "trễ" trên bảng đếm, mặt trời lặn; **vàng** = gỗ, biển, nón lá, sổ; **chàm** = mái, áo, nước; **giấy trắng** = nón bà Thơm, mây, tờ; **lục** (chàm+vàng) = dây đèn, lá chè, mái tre; **nâu gỉ** (đỏ+vàng) = thanh gỗ vạch, bàn, kệ. Mỗi tông không phủ quá ~25% khung (feedback ds04). Bốn lần in cổng chợ: **chiều tà** (nền vàng, mặt trời đỏ, đèn lồng đỏ), **sáng** (vàng nhạt, mái chàm), **mưa** (nền chàm, vạch mưa trắng), **đêm** (nền chàm đậm/xanh, đèn vàng, lồng đỏ; mẫu "night print" của `dong-ho`).

## Beats

Cột "Ước" = thời điểm bắt đầu nhịp trong **bản dựng dự kiến** (đã gồm nghỉ đọc chữ). "Nghỉ" = khoảng nghỉ chèn **sau** nhịp, lời nói giữ nguyên. Ước tổng: VO ≈ 70,4 s + nghỉ chèn ≈ 9,5 s + outro 3,3 s + đuôi 0,5 s → **≈ 83,7 s** (trong khoảng 70–90 s của bible; nếu Thanh Bình chậm hơn 8% thì ≈ 89 s: cắt khoảng nghỉ, xem "Lưu ý dựng"). Nhịp > 4 s tách thành các phần a, b, c, d; tên phần ứng với từng câu VO, mỗi phần một ý hình. Mọi chữ "Chữ trên hình" lấy nguyên văn cột on-screen của script v1.2.

| Nhịp | Ước | Nghỉ | Lời đọc | Chữ trên hình (khung tiêu đề / khe nhãn) | Hình và hành động |
|---|---:|---:|---|---|---|
| 1 (hook) | 0,0 | +0,3 | Hứa giao trong ngày. Mà đơn nằm lại bến tới tối. | Tiêu đề: **Đơn nằm lại bến** (`t1_title`) · trên tấm biển gỗ: **Mọi đơn giao trong ngày** (`t1_sign`, 2 dòng 44 px) | **Chiều tà, nhìn ngang, khung đứng yên.** Cổng chợ quen (hai trụ gạch + mái ngói cong, rộng ~340 px, tâm 540; **không phải trạm ở cổng Đình Sinh**) với tấm biển gỗ treo ngang xà (w≈340, y≈640–780). Ba phần tử: **cổng + biển** (giữa), **bến đò bên trái** (x≈180–330: cọc, mép nước, một chiếc đò neo trống, **đống gói hàng chưa xuống đò** chất cao, đèn lồng đã thắp), **ông Sành** (`ongSanh`, s≈.7, tạp dề đen viền đỏ, tay dính đất) đứng **ngoài cổng bên phải** (x≈750–900), dir=+1 nhìn ra con đường chạy ra rìa phải khung. Bbox cụm x≈180–900, tâm 540. **1a** (0–1,0 s, "Hứa giao trong ngày"): chỉ cổng + biển, mặt trời đỏ hạ chậm sau mái, dây đèn lồng đỏ-vàng đung đưa; tiêu đề hiện cùng lúc với biển. **1b** (1,0–2,6 s, "Mà đơn nằm lại bến tới tối"): đống gói hiện ở bến (in khối nét → khối màu), đèn lồng bật từng chiếc (so le 0,15 s), bóng đò neo trống; ông Sành đứng yên (nhún nhẹ 8 fps). Giữ khung 0,3 s. **Alternate impression**: khối nét cổng chợ này in lại ở nhịp 2c, 13a, 14. Không chữ số, không đồng hồ. |
| 2 | 2,9 | +0,7 | Làng giờ có năm xóm. Làng hứa với bốn xóm: mọi đơn giao trong ngày. | Cartouche: **Đình Sinh · năm xóm** (`t2_cartouche`, y 290–440, tâm 540) · khe nhãn từ 2b: *hứa với bốn xóm: mọi đơn giao trong ngày* (`t2_label`) | **2a** (0–1,2 s, "Làng giờ có năm xóm"): nhìn từ trên cao, **xóm Chợ ở giữa**, bốn xóm quanh (xóm Gốm có khói lò, xóm Chè có dải đồi, xóm Chài có vệt nước, xóm Lụa có thửa ruộng), nối nhau bằng bốn con đường; **chỉ hình, không viết tên xóm trên hình**. Bốn xóm đối xứng quanh 540. **2b** (1,2–2,4 s, "Làng hứa với bốn xóm"): sân đình, **hai hàng xếp tầng**: hàng sau trên thềm đình, **cụ Bá** (`cuBa`, s≈.5, `opt.scroll` cuộn giấy + `opt.open` há miệng đọc) ở x=540; hàng trước, chân y≈1130, **bốn trưởng xóm** s≈.55 nhìn lên cụ Bá, bbox hàng x≈230–850, mỗi bộ cách nhau ≥ 60 px: từ trái ông Sành, bà Thơm, (khoảng trống giữa nhìn về cụ Bá, ô x=540) ông Kình, bà Tơ — mỗi người một dáng đã quen. Đầu bốn người thấp hơn chân cụ Bá (y đầu ≥ ~890, chân cụ y≈800), không chồng. **2c** (2,4–3,5 s, "mọi đơn giao trong ngày"): cắt về **cổng chợ buổi sáng** (cùng khối nét nhịp 1), **tấm biển vừa treo** (rơi xuống, plaque drop-in), **chị Lái** (`chiLai`, s≈.6) đứng cạnh gánh hàng ở phía trái (x≈330), bbox tâm 540 bù bằng bến đò trống nhỏ bên phải. Chị Lái **không chung khung với Dừa** (không có Dừa), bà Tơ **không chung khung với Mít** (không có Mít). **Nghỉ +0,7:** 0,3 s đầu nghỉ chữ; 0,4 s cuối là khung **nắng, đò đầy hàng qua sông êm** của nhịp 3a (chỉ hình, vào sớm để có chỗ cho "nắng" mà không đọc "hôm đẹp trời", xem nhịp 3). |
| 3 | 7,1 | +0,5 | Hôm mưa, đò chậm. Hôm lò hỏng, thiếu hàng. Đơn trễ, các xóm nhớ. Rồi chẳng xóm nào tin lời hứa nữa. | Tiêu đề (2 dòng, cố định): **mưa: đò chậm** / **lò hỏng: thiếu hàng** (`t3_title`) · khe nhãn từ 3c: *các xóm không còn tin lời hứa* (`t3_label`) | **3a** (0–0,9 s, "Hôm mưa, đò chậm"): **alternate impression** của sông-bến: cùng khối nét, vừa là **nắng** (đò đầy hàng giữa dòng, từ phần nghỉ nhịp 2), **0,0 s đổi sang mưa** (nền chàm, vạch mưa trắng 12 fps), đò chỉ còn nhích giữa dòng, nước gợn chậm. Không người. **3b** (0,9–2,1 s, "Hôm lò hỏng, thiếu hàng"): lò rèn **tắt lửa** (lò xám, không đỏ), **bác Thiết ngồi khoanh tay** (`bacThietSit`, đã có từ ds01: ngồi ghế đẩu, khoanh tay, thay cho "đứng thở dài"), một làn hơi nhẹ bay ra, **kệ hàng trống** cạnh bên (3 thanh kệ không gói). Hai phần tử chính. **3c** (2,1–3,3 s, "Đơn trễ, các xóm nhớ"): cảnh trước quầy: **bà Thơm** (`baThom`, s≈.7, nón lá trắng, giỏ chè ở hông) đứng cạnh xe tay nhỏ chở giỏ chè, nhìn **một tờ phiếu đơn** đặt trên bệ đá trước mặt (`paperSlip` phóng ×2,4, hoa văn, không chữ); bà nghiêng đầu nhìn phiếu (nhún thân). **3d** (3,3–5,1 s, "Rồi chẳng xóm nào tin lời hứa nữa"): bà Thơm **quay xe về**: dir lật +1 → −1 (hai khung 8 fps), kéo xe rời khung phải, **phiếu vẫn nằm trên bệ**; khe nhãn hiện. Không vẽ cãi vã. "Chẳng xóm nào": chỉ một bà Thơm đi, nhưng dây đèn trên quầy phía sau tối dần (ý "cả các xóm"). |
| 4 | 12,7 | +0,5 | Cụ Bá bảo: đếm trước đã. Mỗi ngày, anh Tuần đếm bao nhiêu đơn kịp trong ngày. | Tiêu đề: **Đếm trước** (`t4_title`) · khe nhãn từ 4b: mỗi ngày: bao nhiêu đơn **kịp trong ngày** (`t4_label`, "kịp trong ngày" đậm) | Cảnh điếm canh, buổi chiều (nền vàng nhạt). Xem sơ đồ nhịp 4. **4a** (0–1,4 s, "Cụ Bá bảo: đếm trước đã"): **cụ Bá** (`cuBa`, s≈.78, `opt.stroke` vuốt râu, `opt.open`) ở trái, dir=+1 hướng về **điếm canh** (nhà gỗ nhỏ có mái, **bảng đếm** treo bên hông, đèn lồng đỏ trước cửa) ở phải; **anh Tuần** (`anhTuan`, s≈.78, gậy tre, đèn lồng) đứng bên bảng. Cụ Bá "chỉ về điếm canh" bằng hướng nhìn + vuốt râu (không có dáng chỉ tay; D3). Ba phần tử: cụ Bá, điếm canh+bảng, anh Tuần. **4b** (1,4–4,0 s, "Mỗi ngày, anh Tuần đếm bao nhiêu đơn kịp trong ngày"): cụ Bá **trượt ra khỏi khung trái** (nhường chỗ, còn lại hai phần tử); các **gói hàng** lần lượt đi qua trước điếm: gói **kịp** → hiện một **nét đứng ngắn đen** ở cột trái của bảng đếm; gói **trễ** (đến muộn, đèn lồng đã thắp) → một **nét chéo đỏ** ở cột phải (hình khác nhau chứ không chỉ khác màu). Khoảng 7 nét kịp, 1 nét trễ, **không con số, không chữ**. Ở cuối 4b một nét đứt chạy từ bảng đếm xuống một **cuốn sổ trực** nhỏ mở trên bệ (`soOpen`) cạnh chân anh Tuần: **số đếm của ngày được chép lại** (sổ trực = nơi ghi sự kiện, ds29; bảng đếm = đếm, ds29). Anh Tuần đứng cạnh bảng, tay xa cầm gậy; **không có dáng đưa tay lên bảng** (D1, phương án thay: nét tự hiện). |
| 5 | 17,2 | +0,4 | Lời hứa với xóm bên thì nhẹ hơn: chín mươi tám trên một trăm đơn, tính theo tháng. Trễ quá mức thì đền. | Tiêu đề: **Lời hứa: 98 trên 100 đơn** (`t5_title`, 2 dòng) · khe nhãn: 5b *tính theo **tháng*** → 5c *trễ quá mức → **đền*** (`t5_label_b`, `t5_label_c`) | Sân đình. **5a** (0–1,9 s, "Lời hứa với xóm bên thì nhẹ hơn"): bàn án thấp giữa sân, trên bàn **tờ lời hứa** trải ra (giấy trắng, **chỉ hoa văn, không chữ thể lệ**); **cụ Bá** (`cuBa`, s≈.78, x=540 sau bàn) giơ con dấu đỏ lên. Hai phần tử chính: cụ Bá+bàn, tờ. **5b** (1,9–4,2 s, "chín mươi tám trên một trăm đơn, tính theo tháng"): con dấu **hạ xuống**, in một **ấn đỏ** lên tờ (stamp: scale 1,35 → 1 trong 0,2 s, "thịch", dấu nhấc dính); đây là **dấu của cụ Bá, trưởng làng = chữ ký số theo quy ước, không phải mã tóm tắt**. Khe nhãn "tính theo tháng" hiện cùng lúc ấn rõ nét. **5c** (4,2–5,4 s, "Trễ quá mức thì đền"): cận **tờ lời hứa** (w≈460, tâm 540); **dòng cuối tờ** có **hình một thúng gạo đền** (không số lượng); phía dưới tờ một hàng **bốn biểu tượng nhỏ** (bình gốm / giỏ chè / lưới / dải lụa đỏ) = tờ được trao cho **bốn trưởng xóm**, thay cho vẽ bốn người để khỏi chật (D3). Không vẽ cảnh đền thật. |
| 6 | 23,0 | +0,5 | Mục tiêu của làng mình chặt hơn: chín mươi chín. Một đơn trên trăm được phép trễ. Mỗi đơn trễ bỏ một vạch trên thanh gỗ. Hết vạch, dừng đổi luật mới, lo sửa. | Tiêu đề: **Mục tiêu của làng mình: 99 trên 100** (`t6_title`, 2 dòng) · khe nhãn: 6b *phần được phép trễ: 1 trên 100* → 6c *thanh gỗ có vạch* → 6d *hết vạch → **dừng luật mới, lo sửa*** (`t6_label_b|c|d`) | Tường điếm canh (xem sơ đồ nhịp 6). **6a** (0–2,3 s, "Mục tiêu của làng mình chặt hơn: chín mươi chín"): **thanh gỗ dài** (nâu gỉ, đủ vạch khắc đều) treo trên tường điếm canh, tâm 540; **anh Tuần** (`anhTuan`, s≈.78) đứng bên phải thanh, đèn lồng giơ sáng nó. Hai phần tử chính. **6b** (2,3–3,9 s, "Một đơn trên trăm được phép trễ"): các **vạch** hiện lần lượt (in khối nét, mỗi vạch một nhịp 8 fps); thanh gỗ **sáng viền vàng** (nhấn: đây là phần được phép), khe nhãn "phần được phép trễ". **Khác với bảng đếm của nhịp 4**: bảng đếm là khung có hai cột nét, **thanh gỗ vạch là một thanh dài duy nhất, các vạch bị gạt bỏ**; không dùng hạt gạo (retry budget) hay thẻ tre (rate limit). **6c** (3,9–6,0 s, "Mỗi đơn trễ bỏ một vạch trên thanh gỗ"): một gói trễ tới điếm (đèn lồng đỏ), **anh Tuần gạt một vạch**: vạch đầu mép phải **nảy lên rồi rơi xuống chân tường** (cạch, 12 fps), lặp 3 lần (cách nhau ≥ 0,4 s); thanh dần trơ về bên phải. **6d** (6,0–7,9 s + nghỉ 0,5): **6d1** (6,0–6,6 s, "Hết vạch,"): thanh gỗ **trơ**; **6d2** (6,6–7,5 s, "dừng đổi luật mới,"): cắt kệ: **quả cân mới** (ds53) và **công tắc/cần gạt mới** (ds56) nằm trên kệ, hai mảnh **vải đỏ** thả xuống phủ (sột soạt), chữ nhỏ không có; **6d3** (7,5–7,9 s + 0,5 s nghỉ, "lo sửa"): cắt về bến: **ông Lành** (`ongLanh`, dáng mặc định, sổ ở ngực) và **bác Thiết** (`bacThiet`, búa giơ cao theo dáng mặc định, nhún theo nhịp búa) quay sang **sửa đò** (đò nghiêng ở bến). Búa cách đầu ông Lành ≥ 60 px; hai người cách ≥ 90 px. Không ghi tên tập cũ. |
| 7 | 31,4 | +0,5 | Cái giá: ngày nào cũng phải đếm. Hết vạch, việc mới phải chờ. | Tiêu đề: **Giá: đếm đều đặn** (`t7_title`) · khe nhãn từ 7b: hết vạch: việc mới **phải chờ** (`t7_label`) | **7a** (0–1,6 s, "Cái giá: ngày nào cũng phải đếm"): đêm trong điếm canh, **anh Tuần** (`anhTuan`, s≈.82, **đứng** bên bàn thấp, không ngồi: D3) với **sổ trực mở** trên bàn (`tableSo`/`soOpen`) dưới đèn lồng treo; bên phải bàn **một hàng thanh gỗ vạch nhỏ xếp thẳng** (mỗi ngày một thanh), và trên mép tranh một **dải trăng → nắng chạy hai vòng** (y≈450–500, không số, không chữ) gợi "ngày nào cũng". Ba phần tử: anh Tuần+bàn, hàng thanh, dải ngày-đêm. **7b** (1,6–3,0 s, "Hết vạch, việc mới phải chờ"): chuyển nhẹ (trượt) sang **kệ**: **chiếc quả cân mới phủ vải đỏ vẫn nằm trên kệ đợi** (từ nhịp 6d), kệ sát tường; **không vẽ bụi hay mạng nhện** (tránh nhầm với nợ kỹ thuật của ds56); chỉ có vải đỏ và quả cân. Hai phần tử. |
| 8 | 34,9 | +0,6 | *(tiếng mõ)* Trong hệ thống, đây là SLI, SLO, SLA và error budget. | Tiêu đề (ô đỏ, điểm nhấn đỏ duy nhất): **error budget** (`t8_title`) · ba khối mực chàm: **SLI** · **SLO** · **SLA** (`t8_sli`, `t8_slo`, `t8_sla`; Noto Sans Mono) | Tiếng mõ (0,4 s), tờ giấy lật sang **mặt sau** (giấy dó, hình điếm canh + cổng chợ mờ xuyên qua, nhẹ). Xem sơ đồ nhịp 8. **8a** (0,4–1,5 s, "Trong hệ thống, đây là"): ô đỏ `error budget` hiện sớm ở khung tiêu đề (**điểm nhấn đỏ duy nhất của nhịp**; D4), ba khung rỗng nét mảnh hiện bên dưới (x 180–393 / 433–646 / 686–899, tâm giữa 540, y 520–1000). **8b** (1,6–2,3 s, "SLI"): khối chàm `SLI` + **bảng đếm** thu nhỏ (cùng hàm vẽ với mặt trước, mono). **8c** (2,3–3,0 s, "SLO"): khối `SLO` + **thanh gỗ vạch** thu nhỏ. **8d** (3,0–3,7 s, "SLA"): khối `SLA` + **tờ lời hứa dấu mực chàm, không tô đỏ**. **8e** (3,7–4,8 s, "và error budget"): ô đỏ **nháy nhẹ** lúc VO đọc tên; một nét mảnh nối ô đỏ xuống khối `SLO` (error budget thuộc SLO, F2). Mỗi khối chữ mono ≥ 56 px. Hai chấm "·" giữa các khối là phụ đề chữ chứ không phải hình. |
| 9 | 40,3 | +1,3 | SLI là số đo. SLO là mục tiêu cho số đo ấy, trong một kỳ. SLA là cam kết với khách, có hậu quả nếu không đạt. | Tiêu đề: **⚠ SLA ≠ SLO** (`t9_title`; ⚠ là tam giác vẽ, không dùng glyph, D5) · trong khối: `SLI` = số đo · `SLO` = mục tiêu cho SLI, trong một kỳ · `SLA` = cam kết, **có hậu quả** · dưới `SLO`: *một mình, không kèm cam kết* · dưới `SLA`: *đền* (+ thúng gạo) · khe nhãn (3 dòng): 9b *Không có hậu quả rõ → thường chỉ là SLO* → 9c *hậu quả thường là giảm phí hay tín dụng, không phải bồi thường mọi thiệt hại* | Xem sơ đồ nhịp 9. **Giữ ba khối của nhịp 8** (tâm 540), đổi thành chuỗi `SLI` → `SLO` → `SLA` có mũi tên giữa các khối (mũi tên trong khe 40 px giữa khối, chiều trái → phải). **9a** (0–1,4 s, "SLI là số đo"): khối `SLI` sáng, biểu tượng **bảng đếm** (**M1: không phải sổ trực**), gloss `số đo`. **9b** (1,4–4,4 s, "SLO là mục tiêu cho số đo ấy, trong một kỳ"): khối `SLO` sáng, biểu tượng **thanh gỗ vạch + biểu tượng lịch tháng** (ô lưới); gloss "mục tiêu cho SLI, trong một kỳ" (3 dòng 36 px); dưới khối: "một mình, không kèm cam kết" (**không có chữ đền**); khe nhãn 9b hiện. **9c** (4,4–7,7 s, "SLA là cam kết với khách, có hậu quả nếu không đạt"): khối `SLA` sáng, biểu tượng **tờ lời hứa**, **dấu đỏ nảy lên (điểm nhấn đỏ duy nhất của nhịp 9, N2)**; gloss "cam kết, có hậu quả"; dưới khối chữ "đền" + biểu tượng thúng gạo (chàm); khe nhãn 9c thay 9b ở đúng vị trí. Nghỉ +1,3 s cho đọc dòng 9c (17 từ). Hai dòng nhỏ không bao giờ hiện cùng lúc. |
| 10 | 49,3 | +1,2 | SLO thường chặt hơn SLA. Phần SLO cho phép không đạt là error budget. Hết ngân sách, theo luật định từ trước, thường tạm ngừng cái mới để lo sửa. | Tiêu đề: **`SLO` chặt hơn `SLA` (thường)** (`t10_title`) · nhãn nhỏ gắn thanh: *số trong truyện: ví dụ* (`t10_example`) · khe nhãn (3 dòng): 10b *`error budget` = 100% − SLO* → 10c *hết → theo luật định từ trước: thường **tạm ngừng cái mới*** · dòng nhỏ dưới cổng: *luật do các bên định trước · có ngoại lệ* (`t10_note`) | Xem sơ đồ nhịp 10. Mặt sau, tờ trước mờ vẫn xuyên qua. **10a** (0–2,1 s, "SLO thường chặt hơn SLA"): hai thanh nằm ngang, **cùng căn mép trái**: thanh `SLO` (khung 100% x 180–900, phần in x 180–820) trên; thanh `SLA` (**không có khung 100%**, chỉ phần in ngắn hơn thanh SLO **một nấc**, x 180–760) dưới; không ghi số chuẩn. **10b** (2,1–5,1 s, "Phần SLO cho phép không đạt là error budget"): phần còn lại của **khung `SLO`** (x 820–900) tô **đỏ nhạt** = error budget (điểm nhấn đỏ duy nhất của nhịp), một nét nối ghi nó thuộc **thanh SLO**, không gắn vào `SLA`. **10c** (5,1–8,9 s, "Hết ngân sách, theo luật định từ trước, thường tạm ngừng cái mới để lo sửa"): các **vạch trễ** hiện vào khoảng đỏ từ trái sang phải đến hết; khi hết, **cổng "phát hành mới"** (hình cổng nhỏ kèm biểu tượng quả cân + công tắc, y 780–1000) **đóng lại** (cạch); dòng nhỏ hiện dưới cổng. Không ngôn từ "phải/luôn dừng" (D1 fact-check: giữ "thường", "theo luật định từ trước"). |
| 11 | 59,4 | +0,7 | Một trăm phần trăm gần như luôn là mục tiêu sai: đắt, khó đạt, mà khách ít phân biệt. | Tiêu đề: **⚠ 100% gần như luôn là mục tiêu sai** (`t11_title`, 2 dòng) · khe nhãn: 11b *đắt · khó đạt* → 11c *khách ít phân biệt* (`t11_label`) · cạnh thanh trên cùng: *`100%` → không còn error budget* (`t11_note`) · nhãn: *số trong truyện: ví dụ* | Xem sơ đồ nhịp 11. Giữ **thanh `SLO` của nhịp 10** làm mốc. **11a** (0–2,5 s, "Một trăm phần trăm gần như luôn là mục tiêu sai"): hai thanh `SLO`: thanh trên **có khoảng đỏ nhỏ** (error budget, điểm nhấn đỏ duy nhất của nhịp); thanh dưới **kín hết khung, không còn đỏ**; nét nối "100% → không còn error budget" hiện ở thanh dưới. **11b** (2,5–3,1 s, "đắt, khó đạt"): bên phải thanh dưới **bánh răng "chi phí"** to dần (hình, không chữ, không số tiền); **11c** (3,1–4,4 s, "mà khách ít phân biệt"): hai **biểu tượng người dùng** (`userI`), mỗi người dưới một thanh, **cùng gương mặt hài lòng** như nhau (không phân biệt hai thanh). Không ghi "số chín", không thời gian, không số tiền. |
| 12 | 64,5 | +1,4 | Khác với làng ở chỗ: trong hệ thống, "trễ" không tự hiểu. Phải ghi rõ: đếm gì, kỳ nào, cái gì không tính. | Tiêu đề: **Khác với làng:** (`t12_title`) · thẻ đầu khung phải: *"trễ" phải **định nghĩa bằng cách đo*** (`t12_head`, chữ "trễ" gạch đỏ = điểm nhấn đỏ duy nhất) · ba thẻ trên `SLI`: *đếm yêu cầu nào* · *trong kỳ nào* · *loại trừ gì* (`t12_tags`, 36 px) · khe nhãn 2 dòng: 12a *SLO nên nêu cách đo và điều kiện áp dụng* → 12b *ví dụ: yêu cầu vượt hạn mức của khách có thể không tính* (`t12_note_a|b`) | Xem sơ đồ nhịp 12. Chia hai khung **đối xứng quanh 540**: trái x 180–500, phải x 580–900 (y 480–1100), vạch giữa x=540. **12a** (0–3,0 s, "Khác với làng ở chỗ: trong hệ thống, 'trễ' không tự hiểu"): khung **trái** (mặt trước, **mờ**): hai người dân (`danNonLa` và `danQuaiThao`, s≈.5, nhìn nhau, cách ≥ 90 px) **cãi nhẹ về chuyện "trễ là bao lâu"**: trên đầu mỗi người **một biểu tượng khác nhau** (một người mặt trời lặn, một người đèn lồng đã thắp) = hai mốc "trễ" khác nhau; không bong bóng suy nghĩ, không chữ; hai người nhún thân xen kẽ. Khung **phải** (sơ đồ): khối `SLI` trống hiện, thẻ đầu hiện; khe nhãn 12a. **12b** (3,0–5,6 s, "Phải ghi rõ: đếm gì, kỳ nào, cái gì không tính"): ba thẻ hiện lần lượt trên khối `SLI` khớp ba cụm của VO (đếm gì → *đếm yêu cầu nào*; kỳ nào → *trong kỳ nào*; cái gì không tính → *loại trừ gì*); khe nhãn thay bằng 12b. Không vẽ tờ hợp đồng thật, không tên hãng. Nghỉ +1,4 s cho đọc dòng 12b. |
| 13 | 71,5 | +0,5 | Hứa điều mình đo được. Và chừa chỗ cho những ngày không như ý. | Cartouche đỏ son: *"Hứa điều mình đo được. Và chừa chỗ cho những ngày không như ý."* (3 dòng, y 290–470, tâm 540) | **Lật về mặt trước** (giấy lật). **13a** (0–1,2 s, "Hứa điều mình đo được"): cổng chợ (khối nét nhịp 1) **ban ngày yên**, tấm biển vẫn treo; trước cổng **bốn trưởng xóm** (s≈.55, hàng x≈230–850, cách ≥ 60 px) đứng cạnh **tờ lời hứa dựng trên giá** ở giữa (ấn đỏ nhỏ) và **gật đầu** (nhún thân 6 px hai nhịp 8 fps, không đổi dáng). Hai nhóm chính: bốn người, tờ+cổng. **13b** (1,2–3,3 s, "Và chừa chỗ cho những ngày không như ý"): cắt/trượt sang **tường điếm canh**: **thanh gỗ còn nhiều vạch**, anh Tuần không có mặt; ngoài khung bên phải **chị Lái** (`chiLai`, gánh hàng) đi qua cổng chợ, hàng vẫn nguyên. **Con ấn đỏ** ở góc tranh (in sau cartouche, không chữ). |
| 14 (teaser) | 75,3 | +0,4 | Nhưng rồi… một đêm, đơn trễ hàng loạt. Cả làng chạy ra, mỗi người sửa một kiểu. | Tiêu đề: **Tập sau:** Đêm ai cũng chạy đi sửa (`t14_title`) | **Alternate impression ban đêm** của cổng chợ nhịp 1 (nền chàm đậm, đèn vàng, lồng đỏ). **14a** (0–1,9 s, "Nhưng rồi… một đêm, đơn trễ hàng loạt"): mặt trời đỏ của nhịp 1 thay bằng trăng; **tấm biển "Mọi đơn giao trong ngày" vẫn treo ở cổng chợ** (khớp ds58 nhịp 2); ở bến đò và dưới cổng **đống gói hàng chồng lên nhau, cao hơn nhịp 1 nhiều**; **trống** ở điếm canh bên phải bị đánh dồn (que gõ mờ chuyển động, 12 fps), **anh Tuần** (`anhTuan`, s≈.65, đèn lồng) đứng cạnh trống (ds58 nhịp 1: "anh Tuần gõ"). **14b** (1,9–4,2 s, "Cả làng chạy ra, mỗi người sửa một kiểu"): bốn-năm **dân làng** (`danNonLa`, `danQuaiThao`, nameless) từ mọi ngõ **chạy vào** (trượt vào khung, nhún 8 fps, mỗi người một ô x và hướng riêng), mỗi người **một mũi tên chỉ hướng khác nhau** (mũi tên `arr` ngược chiều, như ds58 nhịp 3; không dáng chỉ tay). Một người khiêng gói về một phía, người khác kéo ngược. **Không vẽ ai chịu trách nhiệm, không bác Thiết ở đây, không tay chỉ vào ai, không cãi vã** (để ds58 và ds59 tự mở); không cửa kho (ds58 nhịp 1 giằng cửa kho). Đám đông tính là **một cụm** (ngoại lệ). |
| 15 (outro) | 79,9 | 0 | Follow kênh và ấn thích để không bỏ lỡ video mới! | `disclaimer_fiction`: Làng Đình Sinh là làng hư cấu · `disclaimer_tts`: Giọng đọc được tạo bằng TTS | Giấy trống, con ấn đỏ giữa khung, hai dòng tuyên bố trong cartouche; phụ đề lời kêu gọi. Kết ≈ 83,7 s (đã gồm đuôi 0,5 s). |

## Phần tử trên màn hình, vùng, chống chồng (theo nhịp)

Quy ước vùng (khớp ds52/ds54/ds56, nằm trong safe zone `docs/04`: trên > 250 px, dưới < 1470 px, lề 180–900 đối xứng quanh 540): **khung tiêu đề/cartouche y 290–440** (tối đa 2 dòng 64 px; cartouche nhịp 13 tối đa 3 dòng, y 290–470); **cụm hình chính y 470–1150** (trục x=540, cụm ≤ x 900); **khe nhãn y 1170–1290** (≤ 2 dòng 44 px; nhịp 9, 10, 12: y 1140–1290 tối đa 3 dòng, cụm kết thúc y 1110); phụ đề y≈1310–1430. Mọi cụm tâm 540 theo bbox, đo bằng `check-layout`. Toạ độ x dưới đây là chỉ dẫn; dùng `main.js dxFor` để bbox tâm 540.

| Nhịp | Phần tử chính (tối đa) | Chia vùng (chỉ dẫn) |
|---|---|---|
| 1 | tiêu đề, cổng + biển, bến đò + đống gói, ông Sành | bến x≈180–330, cổng x 370–710 (biển y 640–780), ông Sành x≈750–900, chân y≈1140; ba phần tử chính; khe giữa các phần tử ≥ 40 px |
| 2 | cartouche; 2a bản đồ năm xóm; 2b cụ Bá (thềm) + hàng 4 trưởng xóm; 2c cổng+biển, chị Lái | 2a đối xứng quanh 540; 2b: cụ Bá x=540 chân y≈800, bốn trưởng xóm x≈230–850 chân y≈1130 (đầu ≥ y 890); 2c: chị Lái x≈330, bến trống x≈750; 2b/2c không đồng thời |
| 3 | tiêu đề 2 dòng; 3a sông-đò; 3b lò + bác Thiết ngồi + kệ trống; 3c–3d bà Thơm + xe + phiếu trên bệ | 3a–3d thay nhau, mỗi khung ≤ 3 phần tử; 3b: lò x≈250–420, bác Thiết x≈540, kệ x≈680–850; 3c: bà Thơm x≈440, bệ đá x≈640 (khe ≥ 40 px) |
| 4 | tiêu đề, cụ Bá (4a), điếm canh + bảng đếm, anh Tuần, sổ trực nhỏ (4b) | bbox cụm x≈230–850: cụ Bá x≈300, điếm x≈560–760, anh Tuần x≈820; 4b không có cụ Bá, cụm bù lại để tâm 540; sổ trực y≈1130 |
| 5 | tiêu đề; 5a–5b bàn + tờ + cụ Bá; 5c tờ cận + thúng gạo + hàng 4 biểu tượng | bàn x 290–790 y 900–1100, cụ Bá x=540 sau bàn; 5c tờ w≈460 y 520–960, hàng biểu tượng y 1010–1110 x 250–830 |
| 6 | tiêu đề 2 dòng; 6a–6c thanh gỗ + anh Tuần; 6d kệ + hai vải đỏ / ông Lành + bác Thiết + đò | thanh x 200–880 y 600–720; anh Tuần x≈820 dir −1 (bù để bbox tâm 540); 6d2 kệ x 330–750; 6d3: ông Lành x≈350, đò x≈540, bác Thiết x≈730 (búa hướng ra ngoài) |
| 7 | tiêu đề; 7a anh Tuần + bàn + sổ, hàng thanh, dải ngày-đêm; 7b kệ + quả cân phủ vải | 7a: anh Tuần x≈380, bàn x≈500–640 (đứng sau), hàng thanh x 700–880; dải y 450–500; 7b kệ x 340–740 y 800–1080 |
| 8 | ô đỏ, ba khối mono + biểu tượng | ô đỏ y 290–440; khối x 180–393 / 433–646 / 686–899, y 520–1000 |
| 9 | tiêu đề, ba khối nối mũi tên, gloss, dòng dưới khối, khe nhãn 3 dòng | khối y 480–720; gloss y 740–900; dòng dưới khối y 910–1000; khe nhãn y 1140–1290 (chỉ một dòng nhỏ hiện cùng lúc) |
| 10 | tiêu đề, thanh SLO (khung + đỏ), thanh SLA, cổng phát hành, nhãn ví dụ | thanh SLO y 500–580, SLA y 620–700, cùng căn mép trái x=180; cổng y 780–1000 tâm 540; khe nhãn 3 dòng y 1140–1290 |
| 11 | tiêu đề 2 dòng, hai thanh `SLO`, bánh răng, hai người dùng | thanh x 180–720 y 480–560 và 600–680; bánh răng x 760–900 y 560–700 (bbox cụm 180–900); người dùng y 760–920 mỗi người dưới một thanh |
| 12 | tiêu đề, khung trái mờ (hai người + hai biểu tượng), khung phải (`SLI` + ba thẻ + thẻ đầu), khe nhãn 2 dòng | khung trái x 180–500, phải x 580–900, y 480–1100; thẻ ≥ 36 px xếp dọc, thẻ đầu 3 dòng; khe nhãn y 1170–1290 |
| 13 | cartouche, 13a cổng + bốn trưởng xóm + tờ; 13b thanh gỗ + chị Lái | cartouche y 290–470; 13a: cổng x 370–710, hàng 4 người x≈230–850, tờ x=540; 13b: thanh x 200–880 |
| 14 | tiêu đề, cổng + biển, đống gói, trống + anh Tuần, đám đông | tiêu đề y 290–440; cổng x 370–710; đống gói x 180–330; trống x≈760–900; đám đông chạy qua y 880–1150, mỗi người một ô x riêng, cách ≥ 60 px |
| 15 | giấy, ấn, 2 tuyên bố, phụ đề | cartouche tâm 540; phụ đề y≈1310 |

## Sơ đồ kỹ thuật cần dựng (trục x=540)

Nhịp 4, điếm canh và bảng đếm:

```
        [ Đếm trước ]                                  (tiêu đề, y 290-440)

  cụ Bá (dir +1)        ┌──────── mái điếm canh ────────┐     anh Tuần
  vuốt râu, nhìn →      │  ┌────────────┐                │     gậy tre, đèn lồng
  x≈300                 │  │ bảng đếm   │   cửa          │     x≈820
                        │  │ │ │ │ │ ╲  │                │
                        │  │ nét đứng  nét chéo          │
                        │  │ (kịp,đen) (trễ,đỏ)          │
                        │  └────────────┘                │
                        └────────────────────────────────┘
                                       ◁ nét đứt xuống ▷  [ sổ trực nhỏ mở ]  y≈1130
   mỗi ngày: bao nhiêu đơn kịp trong ngày                  (khe nhãn, y 1170-1290)
   bbox ≈ 230-850, tâm 540. 4b không còn cụ Bá: dịch cụm cho tâm 540.
```

Nhịp 6, thanh gỗ vạch (error budget trong truyện):

```
        [ Mục tiêu của làng mình: 99 trên 100 ]          (tiêu đề 2 dòng)
   tường điếm canh                                            anh Tuần (dir −1)
   ╔══╤══╤══╤══╤══╤══╤══╗  thanh gỗ dài, nâu gỉ              x≈820
   ║  │  │  │  │  │  │  ║  các vạch khắc đều
   ╚══╧══╧══╧══╧══╧══╧══╝  x 200-880, y 600-720
                  └─ 6c: gói trễ tới → vạch mép phải nảy lên, rơi xuống chân tường (×3)
   6d1 thanh trơ  →  6d2 kệ: [quả cân] [công tắc] phủ vải ĐỎ  →  6d3 ông Lành + bác Thiết sửa đò
   phần được phép trễ: 1 trên 100  ->  thanh gỗ có vạch  ->  hết vạch → dừng luật mới, lo sửa   (khe nhãn lần lượt)
```

Nhịp 8, ba khối (mặt sau):

```
        ┌─ error budget ─┐   ô ĐỎ, y 290-440 (điểm nhấn đỏ duy nhất)
        └───────┬────────┘   nét mảnh nối xuống khối SLO (8e)
 ┌──────────┐   ┌──────────┐   ┌──────────┐   mỗi khối 213×480, y 520-1000
 │   SLI    │   │   SLO    │   │   SLA    │   chữ mono ≥ 56 px, chàm
 │ bảng đếm │   │ thanh gỗ │   │ tờ lời   │
 │ (mono)   │   │ vạch     │   │ hứa, dấu │
 │          │   │ (mono)   │   │ MỰC CHÀM │
 └──────────┘   └──────────┘   └──────────┘
 x 180-393      x 433-646      x 686-899      (tâm khối giữa = 539,5 ≈ 540)
```

Nhịp 9, SLA ≠ SLO:

```
        [ ⚠ SLA ≠ SLO ]                                  (tiêu đề; ⚠ vẽ tam giác)
 ┌──────────┐ ──▶ ┌──────────┐ ──▶ ┌──────────┐   khối y 480-720, mũi tên trong khe 40 px
 │ SLI      │     │ SLO      │     │ SLA      │
 │ bảng đếm │     │ thanh gỗ │     │ tờ + dấu │    dấu ĐỎ nảy lên ở 9c (điểm nhấn đỏ duy nhất)
 │          │     │ + lịch   │     │ ĐỎ       │
 └──────────┘     │ tháng    │     └──────────┘
 = số đo          └──────────┘     = cam kết,
                  = mục tiêu cho   có hậu quả
                  SLI, trong       đền ◔ (thúng gạo, chàm)
                  một kỳ
                  một mình, không kèm cam kết   (KHÔNG có chữ đền)
 khe nhãn (3 dòng, một dòng hiện một lúc):
   9b: Không có hậu quả rõ → thường chỉ là SLO
   9c: hậu quả thường là giảm phí hay tín dụng, không phải bồi thường mọi thiệt hại
```

Nhịp 10, hai thanh và cổng phát hành:

```
        [ SLO chặt hơn SLA (thường) ]
  ┌────────────────────────────────────────┐  khung 100%, x 180-900
  │███████████████████████████████████│▒▒▒▒│  SLO: phần in x 180-820; ▒ = error budget (ĐỎ nhạt, x 820-900)
  └────────────────────────────────────────┘
  ███████████████████████████████            SLA: không có khung; ngắn hơn SLO một nấc (x 180-760)
  số trong truyện: ví dụ                     (nhãn nhỏ gắn thanh)
                  ┌─ cổng "phát hành mới" ─┐
                  │ [quả cân] [công tắc]   │  y 780-1000; đóng lại khi ▒ hết (10c)
                  └────────────────────────┘
                   luật do các bên định trước · có ngoại lệ
  error budget = 100% − SLO   |   hết → theo luật định từ trước: thường tạm ngừng cái mới   (khe nhãn 3 dòng)
```

Nhịp 11, 100%:

```
        [ ⚠ 100% gần như luôn là mục tiêu sai ]
  ┌────────────────────────────────┐
  │███████████████████████████│▒▒▒│    thanh trên: có khoảng đỏ nhỏ         x 180-720, y 480-560
  └────────────────────────────────┘
  ┌────────────────────────────────┐        ⚙ bánh răng "chi phí" to dần (x 760-900), 11b
  │████████████████████████████████│  → 100% → không còn error budget      y 600-680
  └────────────────────────────────┘
     (☺)  người dùng, cùng gương mặt      (☺)                       y 760-920
   số trong truyện: ví dụ      đắt · khó đạt   |   khách ít phân biệt   (khe nhãn)
```

Nhịp 12, chia đôi (đối xứng quanh 540):

```
  Khác với làng:                                          (tiêu đề)
 ┌─ mặt trước (mờ) ──────────┐ │ ┌─ sơ đồ ──────────────────────┐
 │  ☀↓        🏮             │ │ │ "trễ" phải định nghĩa          │
 │ (dân)  ⇄  (dân)           │ │ │ bằng cách đo   (gạch đỏ "trễ") │
 │ hai mốc "trễ" khác nhau   │ │ │ ┌─────────┐                   │
 │ không bong bóng, không chữ│ │ │ │  SLI    │ ← đếm yêu cầu nào │
 └───────────────────────────┘ │ │ │         │ ← trong kỳ nào    │
        x 180-500             540│ └─────────┘ ← loại trừ gì      │
                                   x 580-900
 khe nhãn: 12a SLO nên nêu cách đo và điều kiện áp dụng
           12b ví dụ: yêu cầu vượt hạn mức của khách có thể không tính
```

## Biến chữ (i18n; không chữ nào bake vào hình)

Chữ lên màn hình đều là lớp chữ biến do `main.js` đặt: `t1_title`, `t1_sign`, `t2_cartouche`, `t2_label`, `t3_title`, `t3_label`, `t4_title`, `t4_label`, `t5_title`, `t5_label_b|c`, `t6_title`, `t6_label_b|c|d`, `t7_title`, `t7_label`, `t8_title` (`error budget`), `t8_sli|slo|sla` (`SLI`, `SLO`, `SLA`), `t9_title`, `t9_gloss_sli|slo|sla`, `t9_slo_note`, `t9_sla_pay` (`đền`), `t9_note_b|c`, `t10_title`, `t10_example`, `t10_label_b|c`, `t10_note`, `t11_title`, `t11_label_b|c`, `t11_note`, `t12_title`, `t12_head`, `t12_tag_1|2|3`, `t12_note_a|b`, `t13_cartouche`, `t14_title`, `disclaimer_fiction`, `disclaimer_tts`. Thuật ngữ tiếng Anh giữ đúng chính tả gốc ở mọi ngôn ngữ (`SLI`, `SLO`, `SLA`, `error budget`, Noto Sans Mono). Tấm biển `t1_sign` là biến ngôn ngữ (cùng chữ ở nhịp 1, 2c, 13a, 14); các cảnh 3 (hình), 6d, 7b không phụ thuộc ngôn ngữ ngoài tiêu đề.

## Cảnh mới và cảnh dùng lại so với ds45–56

`video/` của ds54 đã kiểm theo ds56: `cast.js`, `props.js`, `props54.js` (có `stall`, `row`, `block`, `arr`, `lamp`, `cell`, `person`), cùng engine. Chưa kiểm `scene.js`/`main.js` của ds55–56 (chưa dựng).

| Nhịp | Cảnh | Trạng thái |
|---|---|---|
| 1, 2c, 13a, 14 | **Cổng chợ** (hai trụ, mái ngói, biển gỗ có chữ biến), bến đò + đống gói, đò, trống; bốn lần in (chiều/sáng/mưa/đêm) | **Mới** (`congCho` với tham số `time`, `bienHua`, `benDo`, `dongGoi`); đèn lồng `lantern` có sẵn; cổng này là hình chuẩn mà **ds58 nhịp 2 phải theo** (D2) |
| 2 | Bản đồ năm xóm nhìn từ trên; sân đình hai hàng xếp tầng | **Mới nhỏ** (ghép từ `ground` + nhà xóm nhỏ); nhân vật có sẵn |
| 3 | Sông-đò nắng/mưa, lò tắt, kệ trống, xe tay, bệ đá + phiếu | `paperSlip`, `bacThietSit` có sẵn; **sông-đò, lò rèn nhỏ (có ở prop ds03), xe tay chè** mới/ghép |
| 4, 6, 7, 13b | Điếm canh, bảng đếm, sổ trực, thanh gỗ vạch (vạch rụng), kệ + quả cân/công tắc + vải đỏ | `soOpen`/`tableSo` có sẵn; **thanh gỗ vạch, vải đỏ phủ, kệ** mới; bảng đếm/điếm canh/quả cân/cần gạt: **kiểm ds29, ds53, ds56 khi dựng** |
| 5 | Bàn án, tờ lời hứa, con dấu + ấn đỏ, thúng gạo, hàng 4 biểu tượng | **Mới** (`toLoiHua`, `conDau`); ấn đỏ đã có trong engine (`stamp`) |
| 8–12 | Khối `SLI/SLO/SLA` + biểu tượng, chuỗi mũi tên, thanh có khung và khoảng đỏ, cổng phát hành, bánh răng, `userI` | `block`/`node`/`arr`/`userI`/`tickI` có sẵn; **thanh có khoảng đỏ ăn dần, cổng phát hành, bánh răng, biểu tượng lịch tháng, tam giác ⚠, khung chia đôi nhịp 12** mới (khung chia đôi dùng lại cấu trúc ds52/54/56) |
| 14 | Đám đông chạy, mũi tên ngược chiều | `arr` có sẵn; trượt vào khung + nhún 8 fps |

**Cast:** `cuBa` (2b, 4a, 5), `anhTuan` (4, 6, 7, 14), `ongLanh` (6d3), `bacThiet` (6d3), `bacThietSit` (3b), `ongSanh` (1, 2b, 13a), `baThom` (2b, 3c–3d, 13a), `ongKinh` (2b, 13a), `baTo` (2b, 13a), `chiLai` (2c, 13b), `danNonLa`/`danQuaiThao` (12, 14). Không dùng đội đưa tin (khỏi trùng màu khăn); chị Lái không chung khung với Dừa, bà Tơ không chung khung với Mít (không có hai người này). Khăn đen duy nhất trong tập là khăn vấn của bà Tơ (không có bà Hai); khăn đỏ của bác Thiết không đứng cạnh Cam.

## Rủi ro nét vẽ (engine `carve()` không vẽ đoạn đóng của hình kín)

`carve()` không vẽ đoạn từ điểm cuối về điểm đầu: hình cong hở khe nhỏ ở điểm đầu, hình góc cạnh mất cạnh cuối (thường cạnh trái); xem `cast.md`, mùa 2 §2 #3. Soát từng mốc, ghi vào `qa.md` (mùa 2 §2.3 bắt buộc).

- **Cổng chợ (nhịp 1, 2c, 13a, 14):** hai trụ gạch + mái ngói cong + biển là đa giác lớn nhiều lớp; soát cạnh trái ở cả bốn lần in; tấm biển chữ nhật có chữ (mép trái dễ mất).
- **Thanh gỗ vạch (nhịp 6, 8, 9, 13b) và vạch rơi:** thanh chữ nhật dài + vạch nhỏ; soát cạnh trái ở mọi trạng thái (đủ vạch, hết vạch).
- **Tờ lời hứa, ấn đỏ, thúng gạo (nhịp 5, 8, 9):** tờ chữ nhật; ấn là hình vuông có hình cắt; thúng tròn dễ hở khe.
- **Ba khối `SLI/SLO/SLA` (nhịp 8–9), thanh có khung 100% (nhịp 10–11), khung chia đôi (nhịp 12), cổng phát hành:** chữ nhật lớn; soát cạnh trái từng khối, nhất là khối `SLI` ở cột trái.
- **Bảng đếm, điếm canh, bàn, kệ (nhịp 4, 6d, 7):** hình góc cạnh; soát.
- **Bánh răng, mặt trời, trăng, biểu tượng lịch tháng, `userI`, tam giác ⚠:** hình tròn/đa giác nhỏ dễ hở khe; soát.
- **Alternate impression (bốn lần in cổng chợ):** cùng khối nét nên lỗi nét lặp lại ở cả bốn; soát từng bản.
- **Màu:** gỗ thanh vạch nâu gỉ (đỏ chồng vàng), mái tre/lá chè lục (chàm chồng vàng), vàng không phủ quá ~25% khung; `k.accent` mặt sau đặt theo bảng điểm nhấn đỏ dưới.

## Mốc ước (chỉ để lập kế hoạch, thay bằng `vo.json`)

Bản dựng dự kiến: nhịp 1 0,0 · 2 2,9 · 3 7,1 · 4 12,7 · 5 17,2 · 6 23,0 · 7 31,4 · 8 34,9 · 9 40,3 · 10 49,3 · 11 59,4 · 12 64,5 · 13 71,5 · 14 75,3 · 15 (outro) 79,9 · kết ≈ 83,7 s. VO gốc (không nghỉ), thời lượng từng nhịp: 2,6 · 3,5 · 5,1 · 4,0 · 5,4 · 7,9 · 3,0 · 4,8 (gồm mõ 0,4) · 7,7 · 8,9 · 4,4 · 5,6 · 3,3 · 4,2 · 3,3 (outro) → ≈ 73,7 s VO + 9,5 s nghỉ chèn + 0,5 s đuôi.

Chia phần trong nhịp (ước, giây): 1: a 1,0 · b 1,6 · 2: a 1,2 · b 1,2 · c 1,1 · 3: a 0,9 · b 1,2 · c 1,2 · d 1,8 · 4: a 1,4 · b 2,6 · 5: a 1,9 · b 2,3 · c 1,2 · 6: a 2,3 · b 1,6 · c 2,1 · d 1,9 · 7: a 1,6 · b 1,4 · 8: mõ 0,4 + a 1,1 · b 0,7 · c 0,7 · d 0,7 · e 1,1 · 9: a 1,4 · b 3,0 · c 3,3 · 10: a 2,1 · b 3,0 · c 3,8 · 11: a 2,5 · b 0,6 · c 1,3 · 12: a 3,0 · b 2,6 · 13: a 1,2 · b 2,1 · 14: a 1,9 · b 2,3.

## Lưu ý dựng

- **Số âm tiết:** header script 294 (lệnh bible §6), trần ≤ 330; đếm tay ≈ 300 (đọc `SLI`/`SLO`/`SLA` thành 3 âm tiết mỗi chữ). Ước tốc độ 4,29 âm tiết/s là phỏng đoán; nếu Thanh Bình chậm hơn 8% thì kết ≈ 89 s (sát mốc 90 s): cắt khoảng nghỉ của nhịp 1–7 trước (mỗi cái 0,1–0,2 s), **không cắt** khoảng nghỉ nhịp 9, 10, 12 (chữ nhỏ dài), **không cắt** nhịp 13. QA bấm giờ nhịp 10 và 14 (fact-check dặn).
- **Khoảng nghỉ chèn dự kiến** (≈ 9,5 s): sau nhịp 1 +0,3 · 2 +0,7 · 3 +0,5 · 4 +0,5 · 5 +0,4 · 6 +0,5 · 7 +0,5 · 8 +0,6 · 9 +1,3 · 10 +1,2 · 11 +0,7 · 12 +1,4 · 13 +0,5 · 14 +0,4. Nhịp 9, 10, 12 cần nghỉ nhất (nhiều chữ nhỏ, ⚠ cần đọc). Dòng nhỏ dài nhất: nhịp 9c (17 từ ≈ 4,5 s trên màn hình = 3,3 s VO + 1,3 s nghỉ ≈ 0,26 s/từ, hơi dưới 0,3 s/từ của `docs/04`; ghi `qa.md` nếu QA thấy thiếu, D6).
- **Căn giữa x=540:** tiêu đề, cartouche, phụ đề, outro, sơ đồ mặt sau cùng trục 540; nhịp mặt trước dùng bbox tự căn (`main.js dxFor`); cụm hình ≤ x 900. **Không nhịp nào lệch có chủ ý.** Cảnh nhịp 1, 4, 6, 13a bất đối xứng nội dung (nhân vật một bên) nhưng bbox cụm đối xứng quanh 540, đã nêu ở bảng phần tử.
- **Điểm nhấn đỏ mặt sau:** nhịp 8 ô `error budget`; 9 dấu đỏ trên tờ `SLA` (nhịp 9, không phải nhịp 8: N2); 10 khoảng đỏ của thanh `SLO`; 11 khoảng đỏ nhỏ của thanh `SLO` trên; 12 gạch dưới đỏ ở chữ "trễ". Mỗi nhịp một điểm đỏ, `k.accent` đặt theo bảng này (nhịp 8–12), vì `check-layout` báo "red ink" nếu đỏ ngoài điểm nhấn. Mặt trước tự do dùng đỏ.
- **Nhịp 8, ô đỏ hiện trước khi VO nói tên:** "error budget" là cụm cuối của nhịp; ô đứng sẵn để thân không trống, nháy khi VO đọc tên (D4 để người duyệt chọn).
- **⚠ hình (kiểm khi dựng, không có trong lời):** (1) **SLA ≠ SLO** (nhịp 9): dưới `SLO` có dòng "một mình, không kèm cam kết" và **không** có chữ "đền"; không có chữ "nội bộ", "vi phạm SLA", "SLA gồm SLO", "SLO nằm ngoài SLA". (2) **100%** (nhịp 11): chỉ "gần như luôn", không "không bao giờ"; không số chín; không số tiền. (3) **SLO chặt hơn SLA** (nhịp 10): giữ "(thường)"; thanh không số chuẩn, nhãn "số trong truyện: ví dụ". (4) **Error budget thuộc SLO** (nhịp 10): khoảng đỏ gắn khung SLO, không gắn SLA. (5) **Đền** (nhịp 5, 9): chỉ hình thúng gạo, không số lượng; dòng nhỏ nhịp 9c nói rõ thường là giảm phí/tín dụng. (6) **Ngừng cái mới** (nhịp 10): "thường", "theo luật định từ trước", dòng nhỏ "có ngoại lệ" (D1 fact-check). (7) Không con số nào ngoài 98, 99, 100, "1 trên 100".
- **Quy ước ẩn dụ:** "dấu/ấn đỏ" chỉ chữ ký của cụ Bá trên tờ lời hứa (không phải mã tóm tắt); **bảng đếm = đếm (SLI, ds29)**, **sổ trực chỉ chép lại số đếm**, **thanh gỗ vạch = error budget** (không phải hạt gạo = retry budget, không phải thẻ tre = rate limit); "bảng" trong "bảng đếm" là **tên đồ vật của anh Tuần**, không phải bảng giá (cache): không có chữ "bảng" trong lời đọc hay chữ trên hình; không dùng "hòm thư", "số hiệu", "mã tóm tắt". Tiếng mõ chỉ ở nhịp 8.
- **Không số dân, không chữ "thị trấn"**; cartouche nhịp 2 chỉ "Đình Sinh · năm xóm"; tên xóm (Gốm, Chè, Chài, Lụa, Chợ) chỉ trong lời/ở trang phục, không viết trên hình.
- **Thời lượng chữ:** mọi chữ ≥ 1,2 s (tối thiểu `docs/04`), ~0,3 s/từ; khe nhãn nhịp 6 có ba nhãn bám theo câu VO (b, c, d); nhịp 9 chỉ một dòng khe nhãn hiện một lúc; nhịp 12 nhãn a (3,0 s VO) và b (2,6 s VO + 1,4 s nghỉ). Nếu có nhãn < 1,2 s thì ghi ngoại lệ vào `qa.md`.
- **Nghe tai ASR:** `SLI`, `SLO`, `SLA`, `error budget` (trong `pronunciation.tsv` ở trạng thái `untested`: kiểm bằng tai trước khi dựng tiếng), "chín mươi tám/chín", "vạch", "thanh gỗ", "đền", "kịp".
- **Font:** chữ thuật ngữ nhịp 8–12 Noto Sans Mono (đã dùng ds52, ds54), chữ biển/cartouche Noto Serif, tiêu đề Alfa Slab One; ghi vào `assets/LICENSES.md`. ⚠ vẽ bằng tam giác (không lệ thuộc glyph); các ký hiệu → ≠ − · kiểm glyph trong Noto Sans Mono trước khi build (thiếu glyph thì vẽ).
- **Nối ds56 → ds57:** ds56 nhịp 12 (bà Thơm, ông Sành giơ một ngón, bà Hai, ông Kình trước quầy bà Hai, hỏi "Đình Sinh hứa giao hàng trong bao lâu?"); ds57 nhịp 1 trả lời trực tiếp bằng **ông Sành và cổng chợ** (cùng tạp dề đen viền đỏ). Nếu D1 của ds56 (`ongSanh opt.finger`) được duyệt, ds57 không cần dáng này.
- **Nối ds57 → ds58:** ds57 nhịp 14 là hình đêm của cổng chợ nhịp 1 (biển còn treo, gói chồng, trống dồn, dân chạy ra mọi ngõ); ds58 nhịp 1 (trống dồn do anh Tuần gõ, hai người giằng cửa kho) và nhịp 2 (biển ở cổng chợ ban ngày, đêm hàng ùn ở bến đò, anh Tuần chạy tới trống) khớp. ds58 nhịp 3 (ông Sành, bà Tơ chờ ở bến) cùng bến đò của nhịp 1 ở đây. Nhắc ds58 dùng cùng hàm `congCho`/`bienHua`/`benDo`.

## Cần vẽ mới (cho motion-producer, lập `video/props.js` / `scene.js`)

`congCho` (cổng chợ, tham số `time` ∈ chiều/sáng/mưa/đêm, một khối nét in lại bốn khối màu), `bienHua` (tấm biển gỗ chữ biến, rơi vào khi treo), `benDo` + `dongGoi` (bến, cọc, đò, đống gói chất cao, tham số `count`), sông-đò nắng/mưa, lò rèn nhỏ tắt lửa + kệ trống, xe tay chè, bệ đá + phiếu, bản đồ năm xóm, thềm đình, bàn án + `toLoiHua` + `conDau` + thúng gạo + hàng 4 biểu tượng trưởng xóm, điếm canh + bảng đếm (nét đứng / nét chéo) + trống (kiểm ds29), `thanhGo` (thanh vạch, vạch rụng có thể chạy trên một hàm), kệ + vải đỏ phủ (`vaiDo`), thanh có khung 100% + khoảng đỏ ăn dần (`thanhSLO`), cổng phát hành (`congPhatHanh`), bánh răng, biểu tượng lịch tháng, tam giác `warnI`, khung chia đôi nhịp 12. **Không bắt buộc dáng mới**; hai dáng cộng thêm **tùy chọn** vào `cast.js` (không đổi dáng cũ), xin duyệt ở D1: `anhTuan opt.mark` (tay xa đưa lên chạm bảng đếm/gạt vạch, gậy tre tựa vai) và `baThom opt.slip` (cầm phiếu đơn thay cành chè). Dáng có sẵn dùng: `cuBa opt.scroll/opt.open/opt.stroke`, `ongLanh` mặc định, `bacThiet` (búa giơ cao), `bacThietSit`, `ongSanh`, `ongKinh`, `baTo`, `chiLai`.

## Quyết định cần người duyệt

- **D1 (hai dáng cộng thêm, tùy chọn):** `anhTuan.opt.mark` (nhịp 4b, 6c: đưa tay lên bảng đếm, gạt vạch) và `baThom.opt.slip` (nhịp 3c: cầm phiếu thay cành chè). **Nếu không duyệt:** (a) nhịp 4b nét đếm tự hiện, anh Tuần đứng yên cạnh bảng; nhịp 6c vạch tự nảy rồi rơi, tay anh Tuần không chạm (đèn lồng nghiêng về phía thanh); (b) nhịp 3c phiếu nằm trên bệ đá và bà Thơm nhìn phiếu (nhún thân), như đã vẽ ở bảng beats. Phương án thay giữ nguyên nội dung kỹ thuật, nên **có thể dựng không cần duyệt**.
- **D2 (hình chuẩn nối ds58):** cổng chợ (hai trụ gạch + mái ngói cong + biển gỗ w≈340 chữ "Mọi đơn giao trong ngày"), bến đò bên trái cổng, con đường chạy ra bên phải; ds58 nhịp 2 và 1–3 phải theo hình này (ds58 chưa có storyboard).
- **D3 (chỗ hình lệch gợi ý của script vì cast chưa có dáng; không đổi nội dung kỹ thuật):** nhịp 2: script gom cụ Bá, bốn trưởng xóm và chị Lái cùng một cảnh sân đình; để khỏi chật, chị Lái tách sang khung 2c (đứng cạnh gánh hàng trước cổng chợ, nơi biển được treo); nhịp 3: bác Thiết **ngồi khoanh tay** (`bacThietSit`) thay "đứng thở dài", bà Thơm **quay xe** (dir lật) thay "lắc đầu"; nhịp 4: cụ Bá **vuốt râu nhìn về điếm canh** thay "chỉ"; nhịp 5: cụ Bá đóng dấu bằng prop con dấu (stamp), **bốn trưởng xóm = bốn biểu tượng** thay vì bốn người; nhịp 7: anh Tuần **đứng ghi** bên bàn (không ngồi); nhịp 13: trưởng xóm **gật bằng nhún thân**; nhịp 14: "chỉ tay các hướng khác nhau" bằng **mũi tên ngược chiều**; nhịp 6d: quả cân và công tắc phủ vải đỏ đặt chung một kệ (khung riêng), rồi mới cắt sang ông Lành và bác Thiết sửa đò, để mỗi khung ≤ 3 phần tử.
- **D4 (nhịp 8):** ô đỏ `error budget` hiện từ đầu nhịp (đề xuất) hay chỉ hiện ở 8e. Hiện từ đầu tránh thân/tiêu đề trống nhưng nói tên trước khi VO đọc.
- **D5 (⚠):** ⚠ ở nhịp 9, 11 vẽ bằng tam giác chấm than (không lệ thuộc glyph Noto), nằm bên trái tiêu đề, tiêu đề vẫn căn 540 theo bbox gồm cả biểu tượng.
- **D6 (thời lượng chữ):** nhịp 9c dòng nhỏ dài (17 từ) hiện ~4,5 s (0,26 s/từ). Đã nới nghỉ nhịp 9 lên +1,3 s. Nếu QA muốn đủ 0,3 s/từ, thêm ≈ 0,6 s nghỉ nữa (tổng ≈ 84,3 s) hoặc tách dòng thành hai lần hiện.
- **D7 (đếm âm tiết):** hand-count ≈ 300 so với header 294; không ảnh hưởng gate, chỉ ghi để QA biết khi bấm giờ.
- **D8 (khung nhịp 2b):** hai hàng xếp tầng (cụ Bá trên thềm, bốn trưởng xóm phía trước) là ngoại lệ ≤ 3 phần tử chính; phương án rút gọn nếu chật: bỏ bà Tơ khỏi 2b (bốn người còn lại cụ Bá + ba trưởng xóm; bà Tơ vẫn có mặt ở nhịp 5c qua dải lụa và nhịp 13a).

## Vấn đề script cần báo lại (không sửa script)

- **M1 vẫn còn trong script (fact-check vòng 3):** cột visual nhịp 9 ghi `SLI` (sổ trực). Storyboard áp dụng `SLI` (bảng đếm) ở hình; **scriptwriter nên sửa ở v1.3** để script và storyboard khớp. Không đổi VO, chữ trên hình hay số âm tiết.
- **M2 (tài liệu, fact-check vòng 3):** header "chạy trong thư mục tập 2026-11-03", ghi chú TTS nói `pronunciation.tsv` chưa có `SLI/SLO/SLA` (thực tế đã có, `untested`), dòng "Lịch sử sửa" v1.2 còn nói "cần fact-check lại". Không ảnh hưởng video.
- **Cột visual nhịp 14 (script) ghi "trống ở điếm canh đánh dồn":** storyboard thêm anh Tuần cạnh trống để khớp ds58 nhịp 1 ("anh Tuần gõ"); script không nói ai gõ, nên không mâu thuẫn.
- Không phát hiện lỗi kỹ thuật cần quay về fact-check. Các chỗ cast chưa có dáng (D1, D3) chỉ ảnh hưởng gợi ý hình, không đụng lời đọc hay chữ on-screen.

## Metadata đăng bài (nháp)
- Tiêu đề: Lời hứa với xóm bên
- Mô tả: Làng hứa với bốn xóm "mọi đơn giao trong ngày", nhưng hôm mưa đò chậm, hôm lò hỏng thiếu hàng, các xóm không còn tin lời hứa. Trong hệ thống, cách làng sửa là: đo cái khách quan tâm (SLI, số đo), đặt mục tiêu cho số đo ấy trong một kỳ (SLO, thường chặt hơn lời hứa), chỉ hứa với khách mức mình giữ được, có hậu quả nếu không đạt (SLA, hậu quả thường là giảm phí hay tín dụng). Phần SLO cho phép không đạt là error budget; hết ngân sách, theo luật định từ trước, thường tạm ngừng cái mới để lo sửa. Một trăm phần trăm gần như luôn là mục tiêu sai: đắt, khó đạt, khách ít phân biệt. Cái giá: phải đo đều đặn, và việc mới có lúc bị chậm. Con số 98, 99, 100 trong truyện chỉ là ví dụ minh hoạ.
  Nguồn: Google Cloud Observability, "Concepts in service monitoring" (hạng A): https://docs.cloud.google.com/stackdriver/docs/solutions/slo-monitoring · Microsoft Learn, Azure Well-Architected, "Architecture strategies for defining reliability targets": https://learn.microsoft.com/en-us/azure/well-architected/reliability/metrics · NIST SP 500-307, "Cloud Computing Service Metrics Description": https://doi.org/10.6028/NIST.SP.500-307 · NIST CSRC Glossary, "service level agreement (SLA)": https://csrc.nist.gov/glossary/term/service_level_agreement · Google, Site Reliability Engineering, ch. 3 và ch. 4 (hạng B, nguồn gốc khái niệm): https://sre.google/sre-book/embracing-risk/ · https://sre.google/sre-book/service-level-objectives/ · Google, The Site Reliability Workbook, ch. 2 và Appendix B (hạng B; chính sách ví dụ, không phải chuẩn): https://sre.google/workbook/implementing-slos/ · https://sre.google/workbook/error-budget-policy/
  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
- Hashtag: #DinhSinh #SLO #SLA #ErrorBudget #DoTinCay #KienTrucHeThong #CongNgheThongTin

Mô tả và hashtag là nháp; `publisher-prep` làm `publish.md` đầy đủ (ít nhất một link hạng A trong caption khi bị giới hạn ký tự, ưu tiên link Google Cloud docs (S5) kèm S8 hoặc S9 cho vế "tạm ngừng cái mới" theo fact-check D1; nhãn AI; không viết "phải/luôn dừng", giữ "thường", "theo luật định từ trước"). Không nêu tên hãng hay con số SLA thật trong video; link hợp đồng SLA của nhà cung cấp (S3) và bài blog (S10) chỉ là nguồn nghiên cứu, cân nhắc không đưa vào caption.
