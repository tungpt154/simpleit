# Storyboard — Công tắc ở quầy bà Hai

Lemo Opuscar · tranh Đông Hồ · 1080×1920 · 24 fps (ngoại lệ Lemo, `docs/04`). Chưa có VO: `assets/audio/vo.vi/vo.json` chưa tồn tại (kiểm 2026-11-11), nên **mọi mốc thời gian dưới đây là ước lượng**. Cách ước: số âm tiết từng nhịp (đếm tay từ cột VO của script v1.2: 277 âm tiết, cộng 2 chữ "(tiếng mõ)" không đọc; lệnh bible §6 trong header script ra 287 vì đếm cả ký hiệu, nên **số tay chỉ dùng để chia nhịp, không thay số của header**) chia cho tốc độ Thanh Bình ≈ 4,29 âm tiết/s (đo ở ds50, dùng lại ở ds52 và ds54), cộng khoảng nghỉ đọc chữ dự kiến (`tools/extend-pauses.py`). Cột thời gian trong `script.vi.md` (kết ở 84 s) cũng chỉ là giả định. Khi có VO: thu **lại cả tập** (v1.2 đổi nhịp 1, 2, 12) → `build.sh` (extend-pauses → align → prepare) → thay toàn bộ mốc ở đây bằng mốc `vo.json`, rồi chạy `tools/check-sync.py` (cue lệch lời đọc ≤ 0,25 s). Bố cục, tiêu đề, hình chính, phụ đề, outro căn x=540; đo bằng `video/tools/check-layout.mjs` (sai số ≤ 1 px) và xem frame render.

> **Trạng thái:** `script.vi.md` v1.2 (concept xóm), fact-check `passed` vòng 3 ngày 2026-11-11 (0 blocker · 0 major · 0 minor mới). Lời đọc và chữ trên hình copy từ script v1.2, **không sửa**. Ghi chú storyboard của fact-check được áp: **(a)** nhịp 1 nối ds55 nhịp 13: biển "bán chịu xóm khác" phủ vải, chưa ai vén, **vải trước, cần gạt hiện sau** (N2); **(b)** ba trưởng xóm đứng chung khung với bà Hai ở nhịp 12 không trùng màu khăn đội đưa tin; **(c)** chỉ chữ có trong script mới lên màn hình, không số dân, không chữ "thị trấn"; **(d)** F5: gợi ý hình dùng "chấm đỏ", "vạch ghi mốc", không dùng chữ "dấu"; **(e)** ⚠1: dòng ghi lúc đang mở vẫn nằm trong sổ sau khi gạt đậy lại (nhịp 4 và 8, chỉ bằng hình). Ghi chú ds55: ds55 hiện v1.3, `fact_check: pending`, **chưa có storyboard/video**, nên hình nhịp 1 ở đây là chuẩn mà ds55 nhịp 13 phải khớp (xem "Quyết định cần duyệt" D2); đối chiếu lại khi ds55 xong.

**Công cụ chính:** Lemo Opuscar (style `dong-ho`, 24 fps theo ngoại lệ trong `docs/06-tooling.md`). Lý do: tập thuộc series Đình Sinh dựng bằng engine này từ ds01, cần nhân vật cố định (`cast.js`) và nét vẽ làng nhất quán với ds54 (hai dãy quầy, người dân) và ds55 (tập trước, tấm vải phủ biển); phần kỹ thuật là sơ đồ mặt sau tờ giấy, không có code (script không hiện `if/else`). Remotion/Hyperframes không dùng vì làm lệch phong cách series. Mặt trước = tranh in (nhịp 1–5, 11–12); nhịp 6–10 = mặt sau (sơ đồ), tiếng mõ + giấy lật ở nhịp 6, lật về mặt trước ở nhịp 11.

**Phần tử dùng lại:** `cast.js` của ds54 (baHai, bacThiet, ongLanh, chiLai, danNonLa, danQuaiThao, ongSanh, baThom, ongKinh), `props.js`/`props54.js`/`scene.js`/`kit.js`/`print.js` (`stall`, `row`, `lamp`, `userI`, `arr`, `block`, `node`, `cell`, `soOpen`, `tableSo`, `paperSlip`, `lantern`, `bookI`, `tickI`, `crossI`, `ground`). Không dùng đội đưa tin, cụ Bá, chú Tào, người lạ ở tập này. **Nhạc / SFX:** đàn tranh + sáo nền; gió nhẹ (nhịp 1); ồn chợ (nhịp 1, 3, 4, 5, 11); búa gỗ (nhịp 3b, 4a); "cạch" gỗ khi cần gạt đổi vị trí (nhịp 1b, 4, 5, 8a); sột soạt vải khi nắp mở/đậy (nhịp 4); **mõ + giấy lật (chỉ nhịp 6)**; "tinh" nhẹ khi công tắc ở nhịp 7 sáng đỏ; bút lông sột soạt khi dòng ghi hiện (nhịp 4, 8b); giấy lật về mặt trước (nhịp 11). Licence ghi vào `assets/LICENSES.md`. **Giọng đọc:** Thanh Bình (VieNeu-TTS v3 Turbo), nhãn AI theo `docs/04`.

**Quy ước hướng (xuyên tập, khớp ds54):** cũ ở **trái**, mới ở **phải**. Áp vào cần gạt: **cần nghiêng trái = nắp đậy = đường cũ; cần nghiêng phải = nắp mở = đường mới**, ở cả mặt trước và sơ đồ mặt sau (một hàm vẽ cần gạt, hai nơi dùng). Mọi cảnh đối xứng quanh x=540 theo bbox; **không nhịp nào lệch có chủ ý**. Các cảnh mà nhân vật đứng không đối xứng (nhịp 1, 4, 5) được bù để bbox cụm hình tâm 540, ghi rõ ở bảng "Phần tử".

## Bài học từ ds54 và cách tránh (áp cho mọi nhịp)

| Lỗi ở ds54 (QA 2026-11-10) | Quy tắc cho ds56 |
|---|---|
| M1: tay người chỉ lối chạm đầu/vai khách; đám khách chen sát | Mọi tay giơ cao (ngón tay của bà Hai, búa của bác Thiết, ngón của ông Sành) cách đầu/nón của người khác **≥ 60 px** theo bbox từng nhân vật; đo bằng `tools/extents.mjs` trước khi dựng khung tiếp. Không để thân người chồng lên thân người; chỉ cho người đè lên **đồ vật nền** (quầy). |
| M2: cảnh chật, người chồng lên khung quầy | **Ngân sách**: ≤ 3 phần tử chính mỗi khung (nhịp 12 là ngoại lệ: 4 người, đã tính khoảng cách); mỗi phần tử một ô x riêng, khe giữa hai phần tử ≥ 40 px. Có phương án rút gọn ghi sẵn ở nhịp 4. |
| M3: chữ trong khung 20–24 px | Chữ nhỏ nhất **36 px** trong khung hình (nhãn, thẻ, hộp sơ đồ); chữ nhãn khe ≥ 44 px; tiêu đề ≥ 64 px (`docs/04`). Hộp nào không đủ chỗ cho 36 px thì tách dòng hoặc bỏ chữ phụ, không thu nhỏ chữ. Chữ trên biển quầy chỉ hiện ở cảnh cận (nhịp 4c, biển ≥ 240 px rộng), ở cảnh xa biển chỉ có hình. |
| M4: đoạn chỉ có tiêu đề, thân trống | Mọi thời điểm, vùng thân (y 470–1150) có **ít nhất một phần tử chính đã hiện**; phần tử vào trước hoặc cùng lúc tiêu đề; không để "chỉ tiêu đề" quá 0,4 s. Mặt sau luôn có hình tờ trước mờ xuyên qua và sơ đồ của nhịp trước còn nằm lại khi sang nhịp sau (nhịp 8 giữ công tắc của nhịp 7, nhịp 9 giữ khối chương trình của nhịp 6). |
| Nhãn thay nhau đặt ở khung tiêu đề | **Khung tiêu đề cố định**: mỗi nhịp một tiêu đề, không đổi chữ trong nhịp. Nhãn thay nhau chỉ nằm ở **khe nhãn** (y 1170–1290, ≤ 2 dòng 44 px; nhịp 10 được 3 dòng, khe y 1140–1290) hoặc gắn thẳng vào hình nó chỉ. |
| Bảng màu chỉ 4 tông | Mặt trước dùng đủ **năm mực** + hai màu chồng: đen, đỏ son, vàng, chàm/xanh, giấy trắng; **lục** = chàm chồng vàng (lá, mái tre mới, dây đèn); **nâu gỉ** = đỏ chồng vàng (cần gạt gỗ, nút thắt). Mỗi cảnh mặt trước có ít nhất 5 trong 7 tông (xem bảng màu dưới). Mặt sau giữ luật mùa 2: đỏ chỉ ở một điểm nhấn mỗi nhịp. |
| Hứa hình nhân vật chưa có dáng | Chỉ dùng dáng có trong `cast.js` của ds54 (đã kiểm): **không dáng ngồi** cho bà Hai, ông Lành, chị Lái, bác Thiết; bà Hai chỉ có "giơ một ngón" và `opt.shade` (tay che mắt); ông Sành chỉ có "tay cầm bình gốm"; không có biểu cảm nhíu mày. Hai dáng cần **thêm cộng thêm** (không đổi dáng cũ) nằm ở mục "Cần vẽ mới", xin duyệt ở D1; có phương án thay nếu không duyệt. |

**Bảng màu mặt trước (ý định):** đen = nét, khăn bà Hai, tạp dề ông Sành, thân vải phủ có nếp khắc; **đỏ son** = yếm bà Hai, nút thắt vải, đèn lồng, chấm đỏ, ấn; **vàng** = gỗ quầy, biển, nón lá, sổ; **chàm** = mái quầy mới, áo, ván; **giấy trắng** = tấm vải phủ, nón bà Thơm; **lục** (chàm+vàng) = dây đèn, mái tre; **nâu gỉ** (đỏ+vàng) = cần gạt, ván vá. Mỗi tông không phủ quá ~25% khung (feedback ds04: không vàng tràn).

## Beats

Cột "Ước" = thời điểm bắt đầu nhịp trong **bản dựng dự kiến** (đã gồm nghỉ đọc chữ). "Nghỉ" = khoảng nghỉ chèn **sau** nhịp, lời nói giữ nguyên. Ước tổng: VO ≈ 65,2 s + nghỉ chèn ≈ 7,0 s + outro 3,3 s + đuôi 0,5 s → **≈ 76 s** (khoảng 70–90 s của bible; nếu Thanh Bình chậm hơn 8% thì ≈ 81 s). Nhịp > 6 s tách thành các phần a, b, c, d; tên phần ứng với từng câu VO, mỗi phần một ý hình.

| Nhịp | Ước | Nghỉ | Lời đọc | Chữ trên hình (khung tiêu đề / khe nhãn) | Hình và hành động |
|---|---:|---:|---|---|---|
| 1 (hook) | 0,0 | +0,3 | Cách bán chịu cho xóm khác đã dựng xong ở mọi quầy. Chưa quầy nào dám mở. | Tiêu đề: **Dựng xong · chưa ai dám mở** (2 dòng, 64 px) | Sáng chợ xóm Chợ, nhìn ngang. **Hàng 5 quầy** cùng hàm `stall`: bốn quầy nhỏ (w=104, h=300) và **quầy giữa của bà Hai lớn hơn** (w=190, h=380), nền quầy y≈1100, bbox hàng x≈201–879. Mỗi quầy có biển "bán chịu" (ở cảnh xa **chỉ hình**: mái nhà xóm + cái bát, không chữ) **phủ tấm vải**: giấy trắng, ba nếp gấp khắc đen, viền chàm mảnh ở mép dưới, nút thắt đỏ giữa mép dưới (đúng hình teaser ds55 nhịp 13). Dây đèn lồng đỏ-vàng treo ngang các mái (y≈560–640), lá lục ở mái tre mới: lấp phần thân trên, tiêu đề không đứng một mình. Bà Hai (`baHai`, s≈.78, dir=+1) đứng ở **x=540**, trước quầy giữa, chân y≈1160, thấp hơn nền quầy để không che biển (biển ở y≈720–830, đầu bà ở y≈865). **1a** (0–2,8 s, "…ở mọi quầy"): chỉ vải phủ, đèn lồng đung đưa, gió; **chưa có cần gạt**. **1b** (2,8–4,0 s, "Chưa quầy nào dám mở"): ở mỗi quầy trồi ra một **cần gạt** (cạch, so le 0,1 s), gắn vào tấm vải bằng sợi dây đen qua ròng rọc nhỏ ở mái: **tấm vải chính là cái nắp đậy**; cần nghiêng trái (đậy). Bà Hai đặt tay lên cần của quầy mình (cần đặt đúng chỗ bàn tay giơ sẵn trong dáng mặc định), **chưa gạt**; giữ khung 0,4 s. Không người đưa tin trong khung (ds55 có một người ngó vào rồi lùi; ở đây không lặp để khỏi trùng màu khăn). |
| 2 | 4,3 | +0,3 | Cách bán mới sai ở một quầy thì sửa một quầy. | Cartouche: **Làng Đình Sinh** (y 290–440, tâm 540) · khe nhãn: *sai một quầy → sửa một quầy* | Cảnh **giả định "nếu đã mở"**: nhìn chếch cao, hàng 5 quầy nhỏ ở xa (w=84, h=200, y≈560–860), **biển trần không vải, chưa có cần gạt** (nền giấy hơi nhăn, không bong bóng suy nghĩ). Tiền cảnh y≈1150: **ông Lành** (`ongLanh`, s≈.7, dáng mặc định: sổ ở ngực, bút lông) đứng bên một cọc nhỏ có **tờ lệ** kẹp trên cọc (dùng `paperSlip` phóng ×2,4: hàng hoa văn, không chữ); **chị Lái** (`chiLai`, s≈.58, dir=−1) ở rìa phải chờ. Ba phần tử chính: hàng quầy, ông Lành+cọc, chị Lái. **2a** (0–1,3 s): một **chấm đỏ** (`lamp` đỏ, r≈20) hiện trên mái **quầy thứ hai từ trái**, quầy ấy rung nhẹ; bốn quầy kia yên. **2b** (1,3–2,6 s): một tấm ván vá hiện lên quầy ấy, chấm đỏ tan; các quầy khác không bị đụng. |
| 3 | 7,2 | +0,5 | Mở cho cả chợ một lượt mà sai thì sai khắp nơi. Muốn thu lại, phải dựng lại từng quầy. | Tiêu đề: **Mở cả chợ một lượt → sai khắp nơi** (2 dòng) · khe nhãn (3b): *thu lại = dựng lại từng quầy* | **3a** (0–2,8 s): cùng hàng 5 quầy xa nhưng lớn hơn (h=250, y≈640–1000), biển trần. **Chấm đỏ lan** từ quầy hai ra cả năm quầy cùng lúc (gợn lan, mỗi quầy một chấm), mái rung đồng loạt; không người trong khung (thân đã có hàng quầy lớn). **3b** (2,8–4,7 s): hàng quầy co lại thành **một quầy ở trái đang bị dỡ** (cột, ván rời ra xếp thành chồng bên chân), **bác Thiết** (`bacThiet`, s≈.9, dir=−1, búa giơ cao theo dáng mặc định, nhún nhẹ theo nhịp búa) đứng giữa; bên phải **hàng khách chờ** (`danNonLa`/`danQuaiThao`, s≈.5, nhìn trái, `noLetter`) từ 2 người dài ra thành 4, cách nhau ≥ 90 px, **không ai dưới cánh tay/búa của bác Thiết** (búa ở phía trái bác, hàng khách ở phía phải). Không vẽ chuyện sổ nợ sai bao nhiêu. |
| 4 | 12,4 | +0,8 | Bác Thiết gắn cho mỗi quầy một cần gạt, nối với nắp đậy cách bán mới. Dựng xong, nắp vẫn đậy. Bà Hai gạt mở ở quầy mình trước. Có chuyện, bà gạt đậy lại, không phải dựng lại quầy. | Tiêu đề: **Cần gạt ở mỗi quầy** · khe nhãn lần lượt: 4a *dựng xong, nắp vẫn đậy* → 4c *bà Hai mở trước* → 4d *có chuyện → gạt đậy lại, không dựng lại quầy* | Xem sơ đồ nhịp 4. **4a** (0–3,7 s): **cảnh cận một quầy** (w=260, h=430, nền y≈1100): bác Thiết (`bacThiet`, s≈.85, dir=+1) bên trái, búa giơ cao nhún theo nhịp đóng, **đóng cần gạt vào trụ phải của quầy**; hiện sợi dây đen lên ròng rọc ở mái, nối xuống mép tấm vải phủ biển: **"nối với nắp đậy"**. Sau ~2 s camera lùi về **hàng 5 quầy** của nhịp 1: quầy nào cũng đã có cần, vải vẫn phủ, đúng hình nhịp 1b. **4b** (3,7–4,9 s, "Dựng xong, nắp vẫn đậy"): giữ khung xa, bà Hai đứng ở x=540 như nhịp 1, vải rung nhẹ trong gió, **không ai gạt**. **4c** (4,9–6,8 s, "Bà Hai gạt mở ở quầy mình trước"): quay lại **cảnh cận quầy bà Hai**; bà Hai (`baHai`, s≈.82, dir=−1) ở phải quầy gạt cần **sang phải**: tấm vải cuộn lên, biển hiện (chữ biến `bán chịu / xóm khác`, 40 px, 2 dòng); **chị Lái** (`chiLai`, s≈.55) ở trái quầy, một cái **bát** nảy từ thúng của chị lên mặt quầy (tay chị vẫn ở đòn gánh). Chỉ **một** quầy mở; các quầy khác không hiện. Dòng ghi hiện ở 4c cuối: một **vạch ghi** (nét đen + hoa văn nhỏ) mọc ra trên cuốn sổ của ông Lành, xem 4d. **4d** (6,8–9,4 s): **0–0,9 s**: chị Lái rời khung trái, **ông Lành** (`ongLanh`, s≈.78, dáng mặc định) bước vào chỗ ấy, sổ ở ngực có **dòng ghi mới** (nét đen dày, vòng đỏ mảnh nháy 0,5 s quanh sổ). **0,9–1,5 s**: một **chấm đỏ** hiện trên biển đang mở (có chuyện), bà Hai **khựng 0,3 s** (không vẽ nhíu mày: cast không có biểu cảm; ý "nhíu mày" truyền bằng nhịp khựng và chấm đỏ). **1,5–2,6 s**: bà gạt cần **sang trái**, vải thả xuống phủ biển, chấm đỏ khuất, **quầy vẫn nguyên, không ai dỡ**; **dòng ghi trong sổ ông Lành vẫn còn** (nét đen không biến mất; ⚠1, không nói bằng lời). Không vẽ các quầy khác mở dần, không bắt mạch so số đo (khác ds53). |
| 5 | 22,5 | +0,4 | Cái giá: cần gạt đã dùng xong mà không gỡ thì quầy đầy cần gạt, không ai nhớ cái nào để làm gì. | Tiêu đề: **Giá: cần gạt không gỡ** · khe nhãn (5b): *quầy đầy cần gạt, không ai nhớ cái nào để làm gì* | Dựng bằng cảnh cận quầy của nhịp 4, **phần tử: quầy, cụm cần gạt, bà Hai** (ba). **5a** (0–2,3 s): dải trăng → nắng chạy hai vòng ở mép trên cụm hình (y≈450–500, không số, không chữ); trên **xà ngang trước quầy** cần gạt mọc thêm từng chiếc theo thời gian (cạch). **5b** (2,3–5,4 s): xà chi chít **9 cần gạt** nghiêng lệch nhau, mỗi cần một **thẻ nhoè** (hình chữ nhật có nét khắc xước, không chữ) và sợi dây đen rối ra nhiều hướng, đầu dây lơ lửng, không tới đâu. Bà Hai (`baHai`, s≈.82, dir=−1, **`opt.shade`: tay che mắt nhìn**, dáng có sẵn) đứng bên phải. Không gãi đầu (cast không có dáng; ở D3). |
| 6 | 28,3 | +0,5 | *(tiếng mõ)* Trong hệ thống, cần gạt ấy là **feature flag**, công tắc tính năng. Chương trình mang sẵn cả hai đường chạy; công tắc chọn đường nào chạy, lúc đang chạy. | Tiêu đề: **FEATURE FLAG** (ô đỏ, điểm nhấn đỏ duy nhất của nhịp) · dòng dưới: công tắc tính năng · hộp `đường cũ` · `đường mới` · khe nhãn (6b2): *chọn lúc đang chạy* | Tiếng mõ (0,4 s), tờ giấy lật sang mặt sau (giấy dó, hình hàng quầy + bà Hai mờ xuyên qua rất nhẹ). Xem sơ đồ nhịp 6. **6a** (mõ 0,4 s + 3,0 s): ô đỏ `feature flag`; cạnh dòng "công tắc tính năng" là **cần gạt thu nhỏ** (cùng hàm vẽ với mặt trước). **6b1** (1,9 s): hiện khối chàm **chương trình** (x 190–890, y 530–1130) với **hai nhánh** dẫn xuống hai hộp `đường cũ` (trái) và `đường mới` (phải). **6b2** (2,1 s): ở **ngã ba** hiện công tắc (cần gạt) nghiêng sang một nhánh: nhánh được chọn đậm, nhánh kia nét đứt; cần gạt sang trái rồi sang phải một lần để thấy **chọn lúc đang chạy** (một hạt nhỏ chạy dọc nhánh được chọn). Không có `if/else`, không mã. |
| 7 | 36,2 | +0,6 | Đưa tính năng lên môi trường thật gọi là **deploy**. Cho người dùng dùng được gọi là **release**. Có công tắc thì hai việc ấy tách rời, và mở được cho một nhóm nhỏ trước. | Tiêu đề: **Hai việc tách rời** · trong hộp: `deploy` + *đưa lên môi trường thật*; `release` + *cho người dùng dùng* · khe nhãn (7c2): *mở cho một nhóm nhỏ trước* | Xem sơ đồ nhịp 7. Khối chương trình của nhịp 6 thu nhỏ rồi **đi lên** vào hộp. **7a** (2,3 s): hộp `deploy` (x 240–840, y 480–640): khối chương trình nhỏ **đi lên và nằm trong ô "môi trường thật"**. **7b** (1,9 s): hộp `release` hiện bên dưới (y 840–980), giữa hai hộp là **ống nối bị nắp đậy** (khoảng cách có nắp). **7c1** (2,1 s): công tắc (cần gạt) hiện ở nắp, **sáng đỏ** (điểm nhấn đỏ duy nhất của nhịp), "tinh"; hai hộp **tách rời** (ống không thông). **7c2** (1,9 s): cần gạt sang phải, nắp mở, mũi tên đi từ `release` xuống **một nhóm nhỏ**: 3 biểu tượng người sáng, 5 biểu tượng còn lại mờ (y 1040–1120). Không phần trăm, không đồ thị, không mũi tên tăng dần (canary là ds53). |
| 8 | 45,0 | +0,8 | Tính năng lỗi thì tắt công tắc: từ lúc ấy quay về cách cũ, không phải dựng lại bản cũ. Gọi là **kill switch**. | Tiêu đề: **KILL SWITCH** (ô đỏ, hiện từ đầu nhịp, **nháy nhẹ lúc VO đọc "kill switch"**) · trên hình: *từ lúc tắt* · khe nhãn: *quay về cách cũ, không dựng lại bản cũ* | Xem sơ đồ nhịp 8. Giữ khối công tắc/hai nhánh của nhịp 6–7 (thu nhỏ, y 480–720) nên thân không trống. **8a** (0–1,6 s, "…tắt công tắc"): cần gạt **về trái**: `đường mới` mờ đi, `đường cũ` sáng. **8b** (1,6–4,6 s, "từ lúc ấy quay về cách cũ, không phải dựng lại bản cũ"): hiện **trục thời gian** nhỏ (y 780–960): bên trái một đoạn có **vạch ghi** (cùng hoa văn dòng ghi ở nhịp 4); **vạch đứng "từ lúc tắt"** (chữ 40 px) cắt trục; bên phải vạch là đoạn "cách cũ". Dòng ghi bên trái vạch **vẫn còn**. **8c** (4,6–5,6 s): hộp **dựng lại bản cũ** (y 1000–1110) hiện rồi bị **gạch chéo nhẹ**. Không có chữ "tức thì", "ngay lập tức", không con số. |
| 9 | 51,4 | +0,6 | Đổi lại, thêm đường phải thử. Và công tắc mở cho mọi người rồi mà không gỡ thì dễ thành nợ kỹ thuật. | Tiêu đề: **Giá** · khe nhãn: 9a *thêm đường phải thử* → 9b *đã mở cho mọi người, không gỡ → dễ thành nợ kỹ thuật* · trong hình: tag `technical debt` (điểm nhấn đỏ duy nhất của nhịp) | Xem sơ đồ nhịp 9. **9a** (0–1,4 s): khối **chương trình** (giữ từ nhịp 6, thu còn y 480–680) **nặng thêm một nhánh**: nhánh mới hiện, cạnh nhánh có biểu tượng **thử** (`tickI`, nét đứt → liền). **9b** (1,4–5,4 s): dưới khối là **chồng 4 hàng công tắc cũ** (y 720–1120, cùng hàm cần gạt thu nhỏ, mỗi hàng một cần + một thẻ): hai hàng có thẻ `đã mở cho mọi người` (36 px), phủ bụi (chấm bụi, nét tơ mảnh), hai hàng còn lại không thẻ (đang thử); **kính lúp** (`ell`+cán) đi qua dần từ trên xuống; cuối cùng tag đỏ `technical debt` hiện cạnh chồng. Không con số, không "luôn", không tô mọi công tắc là nợ (hai hàng không thẻ = còn dùng). |
| 10 | 57,4 | +1,0 | Khác với làng ở chỗ: ở làng, nắp đậy là xong. Trong hệ thống, đường đang tắt vẫn nằm trong chương trình, vẫn phải thử và giữ. | Tiêu đề: **Khác với làng:** · thẻ đầu hai khung: *ở làng* / *trong hệ thống* · khe nhãn 3 dòng: 10a *nắp đậy là xong*; 10b *đường đang tắt vẫn nằm trong chương trình, vẫn phải thử và giữ* · trong khung phải: 3 thẻ `đã dựng` · `cần thử` · `cần giữ` (36 px, xếp dọc) | Xem sơ đồ nhịp 10. Chia hai khung **đối xứng quanh 540**: trái x 180–510, phải x 570–900 (y 480–1100), vạch giữa x=540. **10a** (2,6 s): khung **trái** (mặt trước **mờ**): một quầy nhỏ, vải phủ biển, **cần nghiêng trái**; vải thả xuống rồi **tấm gỗ phía sau chỉ là đồ vật nằm yên**, không ai ngó tới (không thử, không giữ). **10b** (3,7 s): khung **phải** (sơ đồ): khối `chương trình` có hai nhánh; hộp `đường mới` **xám đi vì tắt nhưng vẫn nằm trong khối**, viền đỏ mảnh (điểm nhấn đỏ duy nhất của nhịp); ba thẻ `đã dựng · cần thử · cần giữ` hiện lần lượt cạnh hộp. Chữ trong khung ≥ 36 px; nếu ba thẻ không vừa thì xếp dọc. |
| 11 | 64,7 | +0,6 | Dựng xong chưa có nghĩa là phải mở. Mở rồi phải đóng lại được. | Cartouche đỏ son: *"Dựng xong chưa có nghĩa là phải mở. Mở rồi phải đóng lại được."* (3 dòng, y 290–470) | Lật về mặt trước (giấy lật). Cảnh y 560–1130: **hàng 5 quầy** như nhịp 1, mỗi quầy một cần gạt; **quầy giữa mở** (vải cuộn lên, biển hiện, cần nghiêng phải), vòng cung **nét đứt** mảnh từ cần sang trái gợi "gạt lại được" (hình, không chữ). **Bà Hai** (`baHai`, s≈.78, **dir=−1** để bàn tay giơ ngón hướng ra xa cần: "tay buông khỏi cần"; **đứng sau/cạnh quầy, không ngồi** vì cast không có dáng ngồi, D3) ở x≈540; **khách xóm khác lại hàng**: chị Lái (x≈310, s≈.55, dir=+1) bên trái, một người dân quai thao (`danQuaiThao`, x≈770, s≈.55, dir=−1) bên phải, cách bà Hai ≥ 55 px. Con ấn đỏ ở góc tranh (in sau cartouche). |
| 12 | 68,6 | +0,6 | Nhưng rồi… các xóm hỏi: Đình Sinh hứa giao hàng trong bao lâu? | Tiêu đề: **Tập sau:** Lời hứa với xóm bên | Trước quầy bà Hai: **bốn nhân vật một hàng**, s≈.62, mặt nhìn vào giữa, không số, không chữ trên biển. Từ trái: **bà Thơm** (`baThom`, nón lá trắng, giỏ chè, dir=+1), **ông Sành** (`ongSanh`, tạp dề đen viền đỏ, dir=+1, **giơ một ngón tay**: dáng mới `opt.finger` ở D1), **bà Hai** (`baHai`, khăn mỏ quạ đen, yếm đỏ, dir=−1, ở giữa-phải), **ông Kình** (`ongKinh`, nón chàm, lưới vắt vai, dir=−1). Bốn hộp bbox cách nhau ≥ 60 px; ngón của ông Sành ≥ 60 px cách nón bà Thơm và đầu bà Hai. **Không đội đưa tin cùng khung** nên màu khăn không trùng: nón bà Thơm trắng và nón ông Kình chàm là nón, không phải khăn; khăn đen duy nhất là khăn mỏ quạ của bà Hai. Sau lưng, quầy giữa mờ (cần gạt ở giữa) làm nền. |
| 13 (outro) | 72,2 | 0 | Follow kênh và ấn thích để không bỏ lỡ video mới! | `disclaimer_fiction`: Làng Đình Sinh là làng hư cấu · `disclaimer_tts`: Giọng đọc được tạo bằng TTS | Giấy trống, con ấn đỏ giữa khung, hai dòng tuyên bố trong cartouche; phụ đề lời kêu gọi. Kết ≈ 76 s (đã gồm đuôi 0,5 s). |

## Phần tử trên màn hình, vùng, chống chồng (theo nhịp)

Quy ước vùng (khớp ds52/ds54, nằm trong safe zone `docs/04`: trên > 250 px, dưới < 1470 px, lề 180–900 đối xứng quanh 540): **khung tiêu đề/cartouche y 290–440** (tối đa 2 dòng 64 px; cartouche nhịp 11 tối đa 3 dòng, y 290–470); **cụm hình chính y 470–1150** (trục x=540, cụm ≤ x 900); **khe nhãn y 1170–1290** (≤ 2 dòng 44 px; nhịp 10: y 1140–1290, cụm kết thúc y 1110); phụ đề y≈1310–1430. Mọi cụm tâm 540 theo bbox, đo bằng `check-layout`. Toạ độ x dưới đây là chỉ dẫn; dùng `main.js dxFor` để bbox tâm 540.

| Nhịp | Phần tử chính (tối đa) | Chia vùng (chỉ dẫn) |
|---|---|---|
| 1 | tiêu đề, hàng 5 quầy + vải + cần, dây đèn lồng, bà Hai | quầy x 201–879, nền y≈1100; dây đèn y 560–640; bà Hai x=540, chân y≈1160; hai phần tử chính: hàng quầy, bà Hai |
| 2 | cartouche, hàng quầy xa, ông Lành + cọc tờ lệ, chị Lái, chấm đỏ | quầy xa x 270–810 y 560–860; ông Lành x≈360, chị Lái x≈720, chân y≈1150; ba phần tử chính |
| 3 | tiêu đề, 3a: hàng quầy; 3b: quầy bị dỡ, bác Thiết, hàng khách | 3a quầy y 640–1000; 3b quầy trái x≈230–420, bác Thiết x≈520, khách x 640–880 (cách ≥ 90 px); 3a và 3b thay nhau, không đồng thời |
| 4 | tiêu đề, quầy cận (w=260), cần + dây, nhân vật (4a: bác Thiết; 4c: bà Hai, chị Lái; 4d: bà Hai, ông Lành) | chân y≈1100–1170; trái-phải: nhân vật trái x≈330, quầy x≈545, cần x≈655, bà Hai x≈745 (dir −1) → bbox x≈236–845; **ba phần tử chính mỗi khung**, chị Lái và ông Lành không đứng cùng lúc |
| 5 | tiêu đề, quầy cận, cụm cần gạt (xà ngang), bà Hai, dải trăng-nắng | quầy x≈440, xà ngang y≈930, bà Hai x≈700 dir −1; dải ngày-đêm y 450–500, không chạm tiêu đề |
| 6 | ô đỏ, dòng phụ + cần nhỏ, khối chương trình, ngã ba + công tắc, 2 hộp | ô đỏ y 290–440; dòng phụ y 450–500; khối x 190–890 y 530–1130; hộp cũ x 240–490, hộp mới x 590–840, y 900–1010 |
| 7 | tiêu đề, hộp deploy, ống + công tắc, hộp release, nhóm người | tiêu đề y 290–440; hộp x 240–840: y 480–640 và 840–980; công tắc y 680–800; nhóm người y 1040–1120 x 250–830 |
| 8 | ô đỏ, fork thu nhỏ, trục thời gian, hộp gạch chéo | fork y 480–720; trục y 780–960 x 200–880; hộp x 330–750 y 1000–1110 |
| 9 | tiêu đề, khối chương trình thu nhỏ, chồng 4 hàng công tắc, kính lúp, tag đỏ | khối y 480–680; hàng y 720–1120 x 200–880; kính lúp chạy dọc; tag cạnh hàng cuối |
| 10 | tiêu đề, hai khung, 3 thẻ | khung trái x 180–510, phải x 570–900, y 480–1100; khe nhãn 3 dòng y 1140–1290 |
| 11 | cartouche, hàng 5 quầy, bà Hai, 2 khách, ấn | cartouche y 290–470; cảnh y 560–1130; bà Hai x≈540, chị Lái x≈310, quai thao x≈770 |
| 12 | tiêu đề, 4 người, quầy mờ nền | tiêu đề y 290–440; hàng 4 người y 640–1130, bbox x≈210–870; khe nhãn trống (không có nhãn khác ngoài tiêu đề) |
| 13 | giấy, ấn, 2 tuyên bố, phụ đề | cartouche tâm 540; phụ đề y≈1310 |

## Sơ đồ kỹ thuật cần dựng (trục x=540)

Nhịp 4, cảnh cận (4c/4d), nhân vật thay nhau ở bên trái:

```
        [ Cần gạt ở mỗi quầy ]   (tiêu đề, y 290-440)

  (chị Lái | ông Lành)        ┌────────── roof ──────────┐   ròng rọc ◯
   s≈.55 / .78  x≈330          │ ▒▒ biển "bán chịu xóm khác" (vải phủ ↕ cuộn)│  y 720-830
                               │                          │    ╱ dây đen
        thúng bát → quầy       │       quầy w=260         │  ╱
                               └─ counter ────────┬───────┘ ◀ cần gạt: nghiêng TRÁI = đậy
                                                  │             nghiêng PHẢI = mở   x≈655
                                              bà Hai (dir −1) x≈745, tay trên cần
   bbox ≈ 236-845, tâm 540. Phương án rút gọn nếu chật: bỏ chị Lái (bát tự nảy lên quầy), giữ ông Lành.
```

Nhịp 6, định nghĩa feature flag (mặt sau):

```
           [ FEATURE FLAG ]  ô đỏ, y 290-440
           công tắc tính năng  ⟨cần nhỏ⟩                    (44 px, y 450-500)
  ┌─ chương trình ──────────────────────────────────┐  khối chàm x 190-890, y 530-1130
  │                      ( công tắc )               │  pivot (540, 700); cần trái = cũ, phải = mới
  │                   ╱                ╲            │
  │    ┌────────────────┐    ┌────────────────┐     │
  │    │  đường cũ      │    │  đường mới     │     │  hai hộp 250×110, y 900-1010, tâm 365 / 715
  │    └────────────────┘    └────────────────┘     │
  └──────────────────────────────────────────────────┘
        chọn lúc đang chạy                             (khe nhãn)
```

Nhịp 7, deploy ≠ release:

```
              [ Hai việc tách rời ]                      (tiêu đề)
      ┌──────────────────────────────────────────┐
      │ deploy   đưa lên môi trường thật         │  y 480-640 (chương trình đi lên, nằm trong)
      └───────────────────┬──────────────────────┘
                     ╔════╧════╗   nắp đậy + cần (ĐỎ khi 7c1)  y 680-800
                     ╚════╤════╝
      ┌───────────────────┴──────────────────────┐
      │ release  cho người dùng dùng             │  y 840-980
      └───────────────────┬──────────────────────┘
              ● ● ●  ○ ○ ○ ○ ○    (nhóm nhỏ sáng, còn lại mờ)   y 1040-1120
              mở cho một nhóm nhỏ trước                         (khe nhãn)
```

Nhịp 8, kill switch:

```
  [ KILL SWITCH ]  ô đỏ
  8a  fork thu nhỏ (y 480-720):  đường cũ ● sáng   ◀─ cần về TRÁI ─   đường mới ○ mờ
  8b  trục thời gian (y 780-960):  ──[ vạch ghi ▤ ]───────┃───────────▶
                                    (lúc đang mở)    từ lúc tắt     cách cũ
  8c  [ dựng lại bản cũ ]  gạch chéo nhẹ   (x 330-750, y 1000-1110)
```

Nhịp 9, cái giá:

```
  [ Giá ]
  khối chương trình (y 480-680): nhánh cũ ✓   nhánh mới ┄✓  (nhánh thêm phải thử)
  chồng công tắc cũ (y 720-1120):
     ⟨cần⟩  [ đã mở cho mọi người ]   bụi
     ⟨cần⟩  [ đã mở cho mọi người ]   bụi
     ⟨cần⟩                              (còn dùng)
     ⟨cần⟩                              (còn dùng)          🔍 chạy dọc      [ technical debt ] (đỏ)
```

Nhịp 10, chia đôi (đối xứng quanh 540):

```
  Khác với làng:                                         (tiêu đề)
 ┌─ ở làng (mặt trước mờ) ────┐ │ ┌─ trong hệ thống ────────────────┐
 │ quầy nhỏ, vải phủ biển     │ │ │ khối chương trình               │
 │ nắp đậy → tấm gỗ nằm yên,  │ │ │  [đường cũ] sáng   [đường mới] XÁM, viền đỏ mảnh │
 │ không ai thử, không ai giữ │ │ │  đã dựng / cần thử / cần giữ (3 thẻ dọc, 36 px) │
 └────────────────────────────┘ │ └─────────────────────────────────┘
        x 180-510               540            x 570-900
 khe nhãn (3 dòng, y 1140-1290)
```

Nhịp 12, teaser (một hàng, bbox tâm 540):

```
   bà Thơm →  ông Sành(☝) →        ← bà Hai   ← ông Kình        x≈210-870, y 640-1130
     (cách nhau ≥ 60 px, ngón ông Sành cách nón bà Thơm và đầu bà Hai ≥ 60 px)
```

## Biến chữ (i18n; không chữ nào bake vào hình)

Chữ lên màn hình đều là lớp chữ biến do `main.js` đặt: `t1_title`, `t2_cartouche`, `t2_label`, `t3_title`, `t3_label`, `t4_title`, `t4_label_a|c|d`, `t4_sign` (`bán chịu` / `xóm khác`, hiện ở 4c), `t5_title`, `t5_label`, `t6_title` (`feature flag`), `t6_sub`, `t6_old` (`đường cũ`), `t6_new` (`đường mới`), `t6_label`, `t7_title`, `t7_deploy` + `t7_deploy_gloss`, `t7_release` + `t7_release_gloss`, `t7_label`, `t8_title` (`kill switch`), `t8_cut` (`từ lúc tắt`), `t8_label`, `t9_title`, `t9_label_a|b`, `t9_tag` (`đã mở cho mọi người`), `t9_debt` (`technical debt`), `t10_title`, `t10_left`, `t10_right`, `t10_label_a|b`, `t10_chips` (`đã dựng` · `cần thử` · `cần giữ`), `t11_cartouche`, `t12_title`, `disclaimer_fiction`, `disclaimer_tts`. Thuật ngữ tiếng Anh giữ đúng chính tả gốc ở mọi ngôn ngữ; biển quầy `t4_sign` là biến ngôn ngữ, ở cảnh xa không có chữ nên các cảnh 1–3, 5, 11 không phụ thuộc ngôn ngữ.

## Cảnh mới và cảnh dùng lại so với ds45–54

`video/` của ds54 đã kiểm: `cast.js`, `props.js`, `props54.js` (có `stall`, `row`, `block`, `guideI`, `arr`, `lamp`, `cell`, `person`), cùng engine. Chưa kiểm `scene.js`/`main.js` của ds55 (chưa dựng).

| Nhịp | Cảnh | Trạng thái |
|---|---|---|
| 1 | Hàng 5 quầy, quầy giữa lớn, tấm vải phủ biển, dây đèn lồng, bà Hai | `stall`/`row` và `lantern` **có sẵn**; **vải phủ biển + cần gạt + ròng rọc + dây** là mới (một hàm `bienChiu` dùng chung với ds55 nhịp 13) |
| 2–3 | Hàng quầy xa/lớn, chấm đỏ lan, quầy dỡ, hàng khách | `stall` + `lamp` đỏ có sẵn; **ván vá, cọc tờ lệ** nhỏ mới (`paperSlip` có sẵn); dỡ quầy dùng `stall(p)` của ds54 |
| 4 | Cảnh cận quầy w=260, cần gạt nghiêng hai hướng, nắp cuộn | **Mới** (`bienChiu` có tham số `cover` 0..1, `canGat` có góc); bác Thiết, bà Hai, chị Lái, ông Lành **có sẵn** |
| 5 | Xà ngang chi chít cần, thẻ nhoè, dây rối | **Mới nhỏ** (ghép từ `canGat` + thẻ chữ nhật khắc xước) |
| 6–9 | Khối chương trình, fork + công tắc, hộp deploy/release, ống + nắp, nhóm người, trục thời gian, chồng công tắc, kính lúp | `block`/`node`/`arr`/`userI`/`tickI`/`crossI` **có sẵn**; **fork có công tắc, ống có nắp, trục thời gian, kính lúp, bụi** là mới |
| 10 | Chia đôi trái (mặt trước mờ) phải (sơ đồ) | Cấu trúc chia đôi dùng lại ds52 nhịp 12/ds54 nhịp 11; nội dung mới |
| 11 | Hàng 5 quầy + 2 khách + ấn | Ghép từ nhịp 1; chị Lái, quai thao có sẵn |
| 12 | Bốn người một hàng | Cast có sẵn; **dáng giơ ngón của ông Sành là mới** (D1) |

**Cast:** `baHai` (1, 4, 5, 11, 12), `bacThiet` (3, 4a), `ongLanh` (2, 4d), `chiLai` (2, 4c, 11), `danNonLa`/`danQuaiThao` (3b, 11), `baThom`, `ongSanh`, `ongKinh` (12). Không dùng đội đưa tin (khỏi trùng màu khăn), `chiLai` không cùng khung với Dừa (không có Dừa).

## Rủi ro nét vẽ (engine `carve()` không vẽ đoạn đóng của hình kín)

`carve()` không vẽ đoạn từ điểm cuối về điểm đầu: hình cong hở khe nhỏ ở điểm đầu, hình góc cạnh mất cạnh cuối (thường cạnh trái); xem `cast.md`, mùa 2 §2 #3 và ghi chú khi dựng của ds52/ds54. Soát từng mốc, ghi vào `qa.md`.

- **Tấm vải phủ biển (nhịp 1–5, 10, 11):** đa giác lớn có nếp gấp khắc; vải ở các mức `cover` trung gian (đang cuộn) dễ mất cạnh. Soát ở cover=1, 0,5, 0.
- **Hàng 5 quầy giống từng nét (nhịp 1, 4b, 11):** một hàm `stall`, gọi năm lần; soát mái/cột năm quầy không lệch nét.
- **Cần gạt (ở mặt trước và thu nhỏ mặt sau):** thanh hình chữ nhật xoay góc, nút tròn ở đầu, trụ; soát cạnh trái ở mọi góc (−35° … +35°); cùng một hàm cho cả hai mặt.
- **Khối `chương trình`, hộp `đường cũ`/`đường mới`, hộp deploy/release (nhịp 6–10):** chữ nhật lớn nhiều lớp; soát cạnh trái.
- **Kính lúp, đồng hồ trăng-nắng, chấm đỏ (nhịp 2–3, 5, 9):** hình tròn dễ hở khe; soát.
- **Cartouche nhịp 2, 11, ấn đỏ, khung chia đôi nhịp 10:** chữ nhật lớn; soát cạnh trái.
- **Màu:** tấm vải giấy trắng + nét khắc; cần gạt nâu gỉ (đỏ chồng vàng); mái tre mới lục (chàm chồng vàng); vàng không phủ quá ~25% khung (nón lá, biển, sổ). `k.accent` mặt sau đặt theo bảng điểm nhấn đỏ dưới.

## Mốc ước (chỉ để lập kế hoạch, thay bằng `vo.json`)

Bản dựng dự kiến: nhịp 1 0,0 · 2 4,3 · 3 7,2 · 4 12,4 · 5 22,5 · 6 28,3 · 7 36,2 · 8 45,0 · 9 51,4 · 10 57,4 · 11 64,7 · 12 68,6 · 13 (outro) 72,2 · kết ≈ 76 s. VO gốc (không nghỉ): 0,0 · 4,0 · 6,6 · 11,3 · 20,6 · 26,0 (gồm mõ 0,4) · 33,4 · 41,6 · 47,2 · 52,6 · 58,9 · 62,2 · 65,2 (outro) · 68,5.

Chia phần trong nhịp (ước, giây): 4: a 3,7 · b 1,2 · c 1,9 · d 2,6 · 6: mõ 0,4 + a 3,0 · b1 1,9 · b2 2,1 · 7: a 2,3 · b 1,9 · c1 2,1 · c2 1,9 · 8: a 1,6 · b 3,0 · c 1,0 · 9: a 1,4 · b 4,0 · 10: a 2,6 · b 3,7.

## Lưu ý dựng

- **Số âm tiết:** header script 287 (lệnh bible §6), trần ≤ 330; đếm tay 277. Ước tốc độ 4,29 âm tiết/s là phỏng đoán; nếu Thanh Bình chậm hơn 8% thì kết ≈ 81 s: cắt khoảng nghỉ, không cắt khung "từ lúc tắt" ở nhịp 8 hay dòng ghi còn nằm trong sổ ở nhịp 4.
- **Khoảng nghỉ chèn dự kiến** (≈ 7,0 s): sau nhịp 1 +0,3 · 2 +0,3 · 3 +0,5 · 4 +0,8 · 5 +0,4 · 6 +0,5 · 7 +0,6 · 8 +0,8 · 9 +0,6 · 10 +1,0 · 11 +0,6 · 12 +0,6. Nhịp 8 và 10 cần nghỉ nhất (nhiều chữ nhỏ, ⚠ cần đọc).
- **Căn giữa x=540:** tiêu đề, cartouche, phụ đề, outro, sơ đồ mặt sau cùng trục 540; nhịp mặt trước dùng bbox tự căn (`main.js dxFor`); cụm hình ≤ x 900. **Không nhịp nào lệch có chủ ý.** Cảnh nhịp 4/5 bất đối xứng nội dung (nhân vật một bên) nhưng bbox cụm đối xứng quanh 540, đã nêu ở bảng phần tử.
- **Điểm nhấn đỏ mặt sau:** nhịp 6 ô `feature flag`; 7 công tắc (7c1); 8 ô `kill switch`; 9 tag `technical debt`; 10 viền `đường mới`. Mỗi nhịp một điểm đỏ, `k.accent` đặt theo bảng này (nhịp 6–10), vì `check-layout` báo "red ink" nếu đỏ ngoài điểm nhấn.
- **Nhịp 8, tiêu đề hiện trước khi VO nói tên:** "kill switch" là câu cuối của nhịp; tiêu đề đứng sẵn để thân không trống, nháy nhẹ khi VO đọc tên (D4 để người duyệt chọn).
- **⚠ hình (kiểm khi dựng, không có trong lời):** (1) nhịp 4 và 8: dòng ghi lúc đang mở **vẫn nằm** sau khi đậy lại/tắt; không vẽ cảnh "sổ tự sạch". (2) Nhịp 10: tấm gỗ ở vế làng **chỉ là đồ vật**, đường tắt ở vế hệ thống **vẫn trong khối chương trình**; không vẽ "mã chưa mở thì vô hại". (3) Nhịp 9: chỉ hai trong bốn công tắc mang thẻ "đã mở cho mọi người" (flag dài hạn/đang dùng có thật, ⚠3); không vẽ mọi công tắc thành nợ. (4) Nhịp 7: **một** nhóm nhỏ, không mũi tên tăng dần, không phần trăm (⚠5, canary là ds53). (5) Không con số nào, không "tức thì/ngay lập tức".
- **Quy ước ẩn dụ:** "cần gạt/công tắc" = feature flag; "tấm vải/nắp" = trạng thái tắt; "cuốn sổ" chỉ xuất hiện như sổ nợ (nhịp 4, 8); không dùng chữ "dấu", "bảng", "hòm thư", "thẻ tre", "số hiệu", "mã tóm tắt" trong lời đọc hay chữ trên hình (tờ lệ ở nhịp 2 là tờ giấy, không phải "bảng"). Tiếng mõ chỉ ở nhịp 6. Con ấn đỏ nhịp 11 không chữ.
- **Không số dân, không chữ "thị trấn"**; cartouche nhịp 2 chỉ "Làng Đình Sinh"; "xóm Chợ" chỉ trong lời, không viết trên hình.
- **Thời lượng chữ:** mọi chữ ≥ 1,2 s (tối thiểu `docs/04`), ~0,3 s/từ; khe nhãn nhịp 4 có ba nhãn bám theo câu VO (a, c, d; câu b "nắp vẫn đậy" nằm chung nhãn a); nhịp 10 khe nhãn 3 dòng (≈ 15 từ, ≈ 4,5 s) hiện trong 3,7 s VO + nghỉ 1,0 s; nhịp 9b khe nhãn ≈ 12 từ trong 4,0 s + nghỉ 0,6 s. Nếu có nhãn < 1,2 s thì ghi ngoại lệ vào `qa.md`.
- **Nghe tai ASR:** `feature flag`, `kill switch`, `release` (đối lập `deploy`), "cần gạt", "gạt", "đậy", "nắp đậy", "gỡ", "bán chịu", "công tắc". Kiểm `pronunciation.tsv` của tập và của series (feature flag, release, kill switch đang `untested`).
- **Font:** → từ Noto Sans Mono (đã dùng ds52, ds54), ⚠ không dùng ở tập này; chữ thuật ngữ nhịp 6–10 Noto Sans Mono; ghi vào `assets/LICENSES.md`.
- **Ds55 nhịp 13:** khi ds55 có storyboard, nhắc ds55 dùng cùng hàm `bienChiu(cover=1)` (không cần gạt), cùng hàng 5 quầy, để cắt từ ds55 sang ds56 liền mạch; ds56 nhịp 1 không lặp người đưa tin.

## Cần vẽ mới (cho motion-producer, lập `video/props.js` / `scene.js`)

`bienChiu` (biển + tấm vải phủ, tham số `cover` 0..1, nút thắt đỏ, nếp khắc), `canGat` (cần gạt gỗ nâu gỉ, góc −35…+35°, bản mặt trước + bản mono thu nhỏ cho mặt sau, **một hàm**), ròng rọc + dây đen từ cần tới mép vải; ván vá; cọc tờ lệ; cụm 9 cần chi chít + thẻ nhoè + dây rối; trục thời gian có vạch đứng; hộp deploy/release có ống nối bị nắp đậy; nhóm 8 biểu tượng người (3 sáng, 5 mờ); chồng 4 hàng công tắc + thẻ + bụi; kính lúp; fork ngã ba có công tắc. **Hai dáng cộng thêm vào `cast.js` (không đổi dáng cũ), cần duyệt D1:** `baHai` `opt.lever` (tay giơ chạm cần, đổi vị trí theo góc cần, nhân vật đứng yên) và `ongSanh` `opt.finger` (tay xa giơ một ngón, bình gốm để xuống/đưa sang tay kia). Dáng có sẵn dùng: `baHai opt.shade`, `ongLanh` mặc định, `bacThiet` (búa giơ cao).

## Quyết định cần người duyệt

- **D1 (hai dáng cộng thêm):** `baHai.opt.lever` (cho nhịp 1b, 4c, 4d) và `ongSanh.opt.finger` (nhịp 12). Nếu không duyệt: (a) bà Hai dùng dáng mặc định, cần gạt đặt dưới bàn tay giơ sẵn và nhân vật dịch ngang ≤ 24 px khi "gạt"; (b) ở nhịp 12 **bà Hai** giơ ngón (dáng có sẵn), ông Sành giữ bình gốm; (b) lệch ngữ nghĩa nhẹ so với gợi ý hình của script ("ông Sành giơ một ngón") nên đề xuất duyệt dáng mới.
- **D2 (hình nối ds55):** chuẩn tấm vải: giấy trắng + nếp khắc đen + nút đỏ, hàng 5 quầy với quầy giữa lớn hơn. ds55 phải theo hình này ở nhịp 13 (ds55 chưa có storyboard).
- **D3 (chỗ hình lệch gợi ý của script vì cast chưa có dáng; không đổi nội dung kỹ thuật):** nhịp 11 bà Hai **đứng** (không "ngồi sau quầy"); nhịp 5 bà Hai **che mắt nhìn** (`opt.shade`) thay "gãi đầu"; nhịp 4 không vẽ "nhíu mày" (thay bằng khựng 0,3 s + chấm đỏ); nhịp 4 chị Lái "đưa thúng bát" bằng một cái bát nảy từ thúng lên quầy, tay chị vẫn ở đòn gánh.
- **D4 (nhịp 8):** tiêu đề `KILL SWITCH` hiện từ đầu nhịp (đề xuất) hay chỉ hiện ở 8c. Hiện từ đầu tránh thân trống nhưng nói tên trước khi VO đọc.
- **D5 (chữ lớn hơn ds54):** chữ trong khung tối thiểu 36 px (ds54 có chỗ 20–24 px). Có thể làm sơ đồ ít chữ hơn ở nhịp 9–10; không giảm chữ.
- **D6 (đếm âm tiết):** hand-count 277 so với header 287; không ảnh hưởng gate, chỉ ghi để QA biết khi bấm giờ.

## Vấn đề script cần báo lại (không sửa script)

- Không phát hiện lỗi kỹ thuật cần quay về fact-check. Hai chỗ **gợi ý hình** của script cần cast mới hoặc đổi nhẹ (D1, D3); không đụng lời đọc hay chữ on-screen.
- Ghi chú trong script ("ds55 v1.1/v1.2") lỗi thời: ds55 nay là v1.3 (fact-check đã ghi ở N1); không ảnh hưởng.

## Metadata đăng bài (nháp)
- Tiêu đề: Công tắc ở quầy bà Hai
- Mô tả: Cách bán chịu mới đã dựng xong ở mọi quầy mà chưa ai dám mở: mở cả chợ một lượt mà sai thì sai khắp nơi, muốn thu lại phải dựng lại từng quầy. Feature flag (công tắc tính năng) tách việc dựng (deploy) một tính năng lên môi trường thật khỏi việc mở (release) nó cho người dùng, cho phép mở trước cho một nhóm nhỏ. Tính năng lỗi thì tắt công tắc để quay về cách cũ từ lúc ấy mà không phải dựng lại bản cũ (kill switch). Cái giá: thêm đường phải thử, và công tắc đã mở cho mọi người mà không gỡ thì dễ thành nợ kỹ thuật.
  Nguồn: Microsoft Learn, "Progressive experimentation with feature flags": https://learn.microsoft.com/en-us/devops/operate/progressive-experimentation-feature-flags · Microsoft Learn, "Understand feature management using Azure App Configuration": https://learn.microsoft.com/en-us/azure/azure-app-configuration/concept-feature-management · Google Cloud, "App Lifecycle Manager feature flags overview": https://docs.cloud.google.com/app-lifecycle-manager/flags/flags-overview · Rahman et al., "Feature toggles: practitioner practices and a case study", MSR 2016, doi:10.1145/2901739.2901745 · AOSP, "Test code within feature launch flags" (chính sách của một dự án, chỉ là ví dụ): https://source.android.com/docs/setup/build/feature-flagging/test-with-flags · OpenFeature Specification, Glossary (chỉ cho định nghĩa feature flag): https://openfeature.dev/specification/glossary · Pete Hodgson trên martinfowler.com (hạng B, bổ trợ): https://martinfowler.com/articles/feature-toggles.html
  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
- Hashtag: #DinhSinh #FeatureFlag #KillSwitch #PhatHanhPhanMem #KienTrucHeThong #CongNgheThongTin

Mô tả và hashtag là nháp; `publisher-prep` làm `publish.md` đầy đủ (ít nhất một link hạng A trong caption khi bị giới hạn ký tự, ưu tiên Microsoft Learn đầu tiên theo `season-2.md` §2.2; không dùng OpenFeature làm nguồn cho deploy ≠ release, kill switch hay flag debt; nhãn AI; không dùng con số 53% của Chrome). Không nêu tên công ty hay sản phẩm trong video; tên nhà cung cấp chỉ xuất hiện ở tên tài liệu nguồn trong mô tả.
