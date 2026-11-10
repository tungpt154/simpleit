# Storyboard — Luật mới ban cùng một sáng

Lemo Opuscar · tranh Đông Hồ · 1080×1920 · 24 fps. Chưa có VO: `assets/audio/vo.vi/vo.json` chưa tồn tại (kiểm 2026-11-10), nên **mọi mốc thời gian dưới đây là ước lượng**. Cách ước (giống ds52): lệnh bible §6 cho 323 âm tiết; chia theo số từ từng nhịp (1 → 12: 16 · 19 · 23 · 28 · 39 · 29 · 31 · 31 · 35 · 32 · 14 · 19, fact-check vòng 3) rồi quy ra giây với tốc độ Thanh Bình đo ở ds50 (≈ 4,29 âm tiết/s, đã tính nghỉ giữa câu); cộng các khoảng nghỉ đọc chữ dự kiến (`tools/extend-pauses.py`). Cột thời gian trong `script.vi.md` (kết ở 85 s) cũng chỉ là giả định. Khi có VO: thu → `build.sh` (extend-pauses → align → prepare) → thay toàn bộ mốc ở đây bằng mốc `vo.json`, rồi chạy `tools/check-sync.py` (cue lệch lời đọc ≤ 0,25 s). Bố cục, tiêu đề, hình chính, phụ đề, outro căn x=540; đo bằng `video/tools/check-layout.mjs` (sai số ≤ 1 px) và xem frame render.

> **Trạng thái:** `script.vi.md` v1.2 (concept xóm), fact-check vòng 3 `passed` 2026-11-10 (0 blocker · 0 major · 5 minor G1–G5). Lời đọc và chữ trên hình copy từ script v1.2, không sửa; storyboard không thêm khẳng định kỹ thuật nào. Áp các ghi chú của fact-check: **F5** (nhịp 9: bóng lọt qua chỉ khi quầy thử mở lúc vắng khách, không vẽ như quy luật), **F8a** (không dùng ký tự ⚠ ✗ ⇄ trên màn hình; thay bằng chữ hoặc nét khắc), **F4** (nhịp 4–5 trong **một** chợ; nhịp 5 dừng ở lệnh thu về, không vẽ đổi lại cân; nhịp 12 mới mở phần thu lại), **G2** (độ dài, xem "Rủi ro thời lượng"), **G5** (chữ "quả cân" cả tập).

**Công cụ chính:** Lemo Opuscar (style `dong-ho`, 24 fps theo ngoại lệ trong `docs/06-tooling.md`). Lý do: tập thuộc series Đình Sinh, dựng bằng engine này từ ds01 (ds52 cùng engine); cần nhân vật cố định (`cast.js`, cast-sheet-5) và nhắc lại đúng nét vẽ cũ (thầy Phúc bắt mạch ds29, năm quầy cuối ds52); phần kỹ thuật là sơ đồ mặt sau tờ giấy, không có code. Mặt trước = tranh in (nhịp 1–5, 11–12); nhịp 6–10 = mặt sau (sơ đồ), tiếng mõ + giấy lật ở nhịp 6, lật về mặt trước ở nhịp 11.

**Phần tử dùng lại:** `cast.js` (cuBa, camLon, chuTao, thầy Phúc, bà Hai, ongSanh, baThom, ongKinh, baTo, danNonLa/danQuaiThao; motion-producer kiểm mã thầy Phúc và bà Hai trong `cast.js`/`cast.md`, mình chưa mở được mã của hai người này), `props.js`/`scene.js`/`kit.js`/`print.js` của ds29, ds30, ds52 (xem "Cảnh mới và cảnh dùng lại"). **Nhạc / SFX:** đàn tranh + sáo nền; tiếng chợ sáng rộn (nhịp 1a), chợ lặng hơn (1b, 3); gỗ gõ nhẹ khi đặt quả cân (nhịp 1a, 2b); trống lệnh/giấy lật nhẹ khi Cam chạy (nhịp 5b); mõ + giấy lật (nhịp 6); "tinh" nhẹ khi vòng blast radius thu nhỏ (nhịp 8); đồng hồ cát rơi cát khẽ (nhịp 9a); giấy lật về mặt trước (nhịp 11); cửa kho kẽo kẹt (nhịp 12). Không nhạc doạ. Licence ghi vào `assets/LICENSES.md`. **Giọng đọc:** Thanh Bình (VieNeu-TTS v3 Turbo), nhãn AI theo `docs/04`.

## Beats

Cột "Ước" = thời điểm bắt đầu nhịp trong **bản dựng dự kiến** (đã gồm nghỉ đọc chữ). "Nghỉ" = khoảng nghỉ chèn **sau** nhịp, lời nói giữ nguyên. Ước tổng: VO 75,3 s + outro 3,3 s = 78,6 s; nghỉ chèn 5,0 s; đuôi 0,5 s → **≈ 84 s** (trần 90 s). Nhưng ds52 ước 85 s mà dựng thật ra 88,96 s (+4,7 %); cùng độ trôi ấy ds53 ≈ **88 s**, và nếu Thanh Bình chậm hơn ~3 % nữa thì vượt 90 s. Xem "Rủi ro thời lượng" và **điểm cắt dự phòng** (nhịp 5 trước, rồi nhịp 9).

| Nhịp | Ước | Nghỉ | Lời đọc | Chữ trên hình | Hình và hành động |
|---|---:|---:|---|---|---|
| 1 (hook) | 0,0 | +0,3 | Một sáng, năm chợ cùng đổi quả cân. Chiều đến, cả năm xóm đã bán sai. | **Một sáng · năm chợ · một quả cân mới** | Nối thẳng hình nhịp 14b của ds52: **năm quầy** (xóm Chợ, Gốm, Chè, Chài, Lụa) nhìn ngang, hàng ngang tâm 540; phân biệt quầy bằng hàng hoá (gạo, bát, chè, cá/lưới, lụa), không bằng nhân vật. 1a (câu 1, ~1,9 s): sáng sớm (dải trời nhạt, mặt trời thấp nhỏ), năm bàn cùng lúc đặt lên **một quả cân mới giống hệt nhau** (một hàm vẽ); Cam (`camLon`) mang tờ lệnh chạy ngang phía trước. 1b (câu 2, ~1,9 s): cắt sang chiều (mặt trời ngả, cùng dải trời, không tối cả khung): **đĩa cân ở cả năm quầy hơi nghiêng như nhau** (cùng một hàm, cùng góc); mỗi quầy một khách cầm gói gạo/hàng, chưa ai để ý. Quả cân không đổi nét giữa sáng và chiều; chỉ đĩa nghiêng. Không số, không chữ độ lệch. |
| 2 | 4,1 | +0,3 | Sáng ấy, sau khi nghe các trưởng xóm, cụ Bá ban quả cân mới cho chợ cả năm xóm. | Cartouche: **Cụ Bá ban · chợ cả năm xóm** · *một sáng* | Cartouche cố định trên đỉnh cả nhịp. 2a (nửa đầu VO, "sau khi nghe các trưởng xóm"): sân đình, cụ Bá đứng giữa tay cầm tờ lệnh cuộn; bốn trưởng xóm (ông Sành, bà Thơm, ông Kình, bà Tơ) **hai bên đối xứng, hai người mỗi bên**, đứng nghe, gật đầu hoặc khoanh tay, không ai giơ tay cản (season-2 §1: góp ý, không phủ quyết). 2b (nửa sau, "ban quả cân mới cho chợ cả năm xóm"): **nhìn từ trên cao**, làng Đình Sinh: xóm Chợ ở tâm (540, 800), bốn xóm quanh ở bốn góc đối xứng (xem sơ đồ nhịp 2); cờ sáng ở cả năm xóm cùng lúc (cờ bật lên từng cụm, nối bằng nét chỉ tới xóm Chợ). Không vẽ nhân vật ở 2b, chỉ cờ và nhà. |
| 3 | 8,9 | +0,5 | Quả cân mới đúc lệch một chút. Đến chiều, bà Hai nhẩm tính mới thấy. Cả năm xóm đã bán sai một ngày. | **Quả cân lệch → cả năm xóm bán sai một ngày** | 3a (hai câu đầu, ~3 s): bà Hai (một ngón tay tính nhẩm) đứng sau bàn, nhìn gói gạo, nhìn quả cân, lắc đầu; cận quả cân mới cùng đĩa cân nghiêng. 3b (câu cuối, ~2,3 s): cắt nhanh về **hàng năm quầy của nhịp 1b**, nay có nét hiệu nhấn mảnh (đỏ mảnh) dọc từng đĩa nghiêng; chợ nào cũng quả cân y hệt, đĩa nghiêng y hệt. **Không vẽ con số độ lệch.** Chữ chỉ hiện ở 3b để không chồng 3a. |
| 4 | 14,9 | 0 | Lần sau, cụ Bá bảo: thử ở một quầy nhỏ trước. Thầy Phúc bắt mạch quầy ấy, so riêng với quầy dùng cân cũ cùng buổi, cùng chợ. | **Thử ở một quầy nhỏ trước** · bắt mạch (ds29): **so riêng**, cùng buổi | Cả nhịp trong **một** chợ (chợ xóm Chợ). 4a (câu 1, ~2,6 s): cụ Bá vuốt râu, tay chỉ vào **một quầy nhỏ** vừa đặt quả cân mới (quả cân mới sáng, nét sạch). 4b (~2,4 s): hai quầy cạnh nhau đối xứng quanh 540: quầy thử (trái, cân mới) và quầy cân cũ (phải, quả cân cũ **sờn, sẫm hơn**, cùng chợ, khách xếp hàng như nhau); thầy Phúc đứng giữa, hai ngón bắt mạch lần lượt từng quầy (nhắc ds29), ghi **hai cột riêng** vào sổ trực. 4c (~1,7 s): tấm bảng đếm chung của cả chợ hiện bên cạnh, thầy chỉ liếc rồi lắc đầu (số chung loãng, **không viết chữ "bảng"**). 4a, 4b, 4c thay nhau, không đồng thời. |
| 5 | 21,6 | +0,4 | Lần này cân lại lệch. Quầy thử tụt khỏi quầy cũ, cụ Bá ra lệnh thu về, các quầy khác vẫn bán đúng. Ổn thì mở thêm quầy, lệch thì thu về. Giá: phải có cách đo để so. | **Ổn → mở thêm quầy** · **Lệch → thu về** · **Giá: phải có cách đo để so** | **Nhịp dày nhất (39 từ, ~9,3 s)**: bốn cảnh nối nhau, mỗi cảnh ≤ 3 phần tử chính. 5a (~3,0 s, "cân lại lệch… tụt khỏi quầy cũ"): quầy thử, vài khách cầm gói gạo thiếu; sổ của thầy Phúc: cột quầy thử **tụt khỏi** cột quầy cũ (hai cột, không số). 5b (~2,6 s, "ra lệnh thu về, các quầy khác vẫn bán đúng"): cụ Bá giơ tờ lệnh; Cam cầm tờ lệnh chạy đi; **dừng ở đây, không vẽ đổi lại cân cũ**; các quầy khác trong cùng chợ vẫn bán như thường (cân cũ, khách vui). 5c (~2,1 s, "Ổn thì mở thêm quầy, lệch thì thu về"): lịch tờ lệnh dài hơn trước: dãy tờ lệnh nhỏ, mở thêm từng quầy mỗi lần một bước (hình, không số); nhánh "lệch" quay lại tờ thu về. 5d (~1,6 s, "Giá: phải có cách đo để so"): thầy Phúc cầm sổ hai cột (tái dùng 4b), chip chữ. **5d + vế "Giá: phải có cách đo để so" là điểm cắt dự phòng số 1** (xem rủi ro thời lượng). Không vẽ độ lệch. |
| 6 | 31,3 | +0,4 | *(tiếng mõ)* Trong hệ thống, đây là **canary release**, phát hành thử: bản mới đến một phần nhỏ người dùng thật trước, phần còn lại vẫn dùng bản cũ. | **CANARY RELEASE** · phát hành thử · một phần nhỏ người dùng thật nhận bản mới trước | Tiếng mõ, tờ giấy lật sang mặt sau. Chunk 1: ô đỏ `canary release` (điểm nhấn đỏ duy nhất của nhịp) + dòng nhỏ "phát hành thử". Chunk 2: **lưới 5×3 ô mực chàm** biểu diễn người dùng (xem sơ đồ nhịp 6; số ô chỉ để minh hoạ, không ứng với tỉ lệ nào, không chữ %). Chunk 3: **một ô** (hàng trên, cột phải) gắn biểu tượng quầy thử, nét dày hơn, nhãn `canary`; các ô còn lại gắn biểu tượng quầy cân cũ, nhãn `control` bằng ngoặc dưới lưới. Dòng nhỏ "một phần nhỏ người dùng thật nhận bản mới trước" ở khe nhãn. |
| 7 | 38,6 | +0,5 | Số đo của phần thử được so riêng với phần còn lại, gọi là control. Ổn thì mở rộng dần, gọi là progressive rollout. Lệch thì thu về, gọi là rollback. | `canary` so với `control` · so **riêng** từng nhóm · ổn → `progressive rollout` · lệch → `rollback` | Ba chunk nối nhau trên cùng trục 540 (xem sơ đồ nhịp 7). Chunk 1 ("so riêng… control"): hai cột `canary` (trái) và `control` (phải) đối xứng quanh 540, mũi tên so sánh hai chiều ở giữa; ô "số chung" nằm ngoài, bên dưới, ghi nhỏ "loãng". Chunk 2 ("mở rộng dần… progressive rollout"): hai cột nhỏ lại rồi nhường chỗ cho **bậc thang** bốn bước tăng dần (không số, không %), nhãn `progressive rollout`. Chunk 3 ("lệch… rollback"): từ mỗi bậc **một mũi tên đỏ mảnh** quay về ô "bản cũ" ở giữa dưới bậc thang (điểm nhấn đỏ duy nhất của nhịp), nhãn `rollback`. |
| 8 | 46,5 | +0,4 | Nhờ vậy, lỗi chạm ít người hơn: phạm vi ảnh hưởng của lỗi, gọi là blast radius, nhỏ lại. Nhưng vẫn là người dùng thật, nên vài người vẫn chịu lỗi. | `blast radius` · phạm vi ảnh hưởng của lỗi · lỗi chạm **phần nhỏ hơn** | Dùng lại lưới 5×3 của nhịp 6. 8a (câu 1): đầu nhịp **một vòng tròn đỏ bao hết mọi ô** (nhắc "cả năm xóm cùng đổi" ở nhịp 1, kèm hình thu nhỏ hàng năm quầy ở góc nếu chỗ), rồi **thu nhỏ lại** quanh ô `canary` duy nhất (chuyển động chính; điểm nhấn đỏ = vòng). 8b (câu 2): cận ô `canary`: bên trong vẫn là **biểu tượng người** (vài người), một vài người nét đậm hơn (chịu lỗi); không vẽ lỗi lan sang ô khác. Nhãn `blast radius` hiện khi VO đọc đến nó. |
| 9 | 54,3 | +0,5 | Cái giá: mỗi lần phát hành mất thêm thời gian, phải có hệ thống đo, và phần thử phải đủ lớn, đủ lâu mới có tín hiệu. Canary cũng chưa chắc bắt được mọi lỗi. | **Giá:** mỗi lần mất thêm thời gian · cần hệ thống đo · phần thử đủ lớn, đủ lâu · **chưa chắc bắt mọi lỗi** | **Bốn chunk nối nhau, thay nhau trong cùng vùng giữa** (không đồng thời; ~2 s mỗi chunk, xem rủi ro chữ ngắn). 9a ("mất thêm thời gian"): dãy bước của nhịp 7 **kéo dài ra** + một đồng hồ cát. 9b ("hệ thống đo"): hộp "hệ thống đo" nối vào hai cột `canary` / `control`. 9c ("đủ lớn, đủ lâu"): một ô nhỏ ghi "quá ít" kèm **dấu hỏi nét khắc** (tín hiệu yếu; không dùng ký tự ⚠). 9d ("chưa chắc bắt mọi lỗi"): quầy thử **mở lúc vắng khách** (đồng hồ chỉ giờ vắng, khách thưa); một bóng lỗi nét đứt lọt qua dãy thử (điểm nhấn đỏ = bóng). **Không vẽ như quy luật** (F5): chỉ một trường hợp, canary chạy lúc đông thì có thể bắt được. Hình trừu tượng, không công cụ, không số. |
| 10 | 63,1 | +0,6 | Khác với làng ở chỗ: quầy thử và quầy cũ có thể dùng chung dữ liệu, nên không cách ly tuyệt đối. Có hệ còn không chạy nổi hai bản cùng lúc. | **Khác với làng:** quầy thử và quầy cũ có thể **dùng chung dữ liệu** → không cách ly tuyệt đối · có hệ **không chạy nổi hai bản cùng lúc** | **Chia đôi đối xứng quanh 540** (xem sơ đồ nhịp 10), tâm khung 540, tiêu đề y 300–390. Trái (mặt trước mờ, tag "làng"): quầy thử và quầy cũ đứng **riêng hai bàn, hai cuốn sổ**. Phải (sơ đồ, tag "hệ thống"): chunk 1 ("dùng chung dữ liệu… không cách ly tuyệt đối"): `canary` và `control` cùng nối vào **một ô dữ liệu chung** (viền đỏ, điểm nhấn đỏ duy nhất). Chunk 2 ("không chạy nổi hai bản cùng lúc"): ngay dưới, sơ đồ nhỏ hai ô "bản cũ" / "bản mới" có **nét gạch chéo khắc** (không chạy song song); khung trái giữ nguyên, mờ hơn. Không vẽ lỗi lan từ canary sang control. |
| 11 | 71,3 | +0,6 | Luật mới thì thử ở một quầy trước, đừng thử ở cả năm xóm. | Cartouche đỏ son: *"Luật mới thì thử ở một quầy trước, đừng thử ở cả năm xóm."* | Lật về mặt trước. Cụ Bá ở giữa tay cầm tờ lệnh; trái: một quầy nhỏ đặt cân mới, thầy Phúc bắt mạch bên cạnh; phải: hai quầy cân cũ bán như thường (đối xứng). Phía sau, ở tầng xa, một dãy năm mái chợ nhỏ mờ nhắc "cả năm chợ" (bỏ nếu chật). Con ấn đỏ góc tranh (in sau cartouche). |
| 12 (teaser) | 75,2 | +0,5 | Nhưng rồi… lúc thu lại mới biết quả cân cũ đã cất kho, mất nửa ngày mới lấy ra. | **Tập sau:** Không quay lại được | Mặt trước. 12a: chú Tào mở cửa kho, lục sau bao thóc; người đưa tin (Cam) đứng chờ ngoài cửa, tay cầm tờ lệnh; 12b: mặt trời đã lên cao (không đồng hồ, không số), quả cân cũ **sờn, sẫm** nằm cuối kho, chú Tào kéo ra (dùng đúng hàm quả cân cũ của nhịp 4, 11; ds54 nhịp 3 dùng lại hình này). Quầy thử không đổi lại cân cũ ở đây, chỉ cần cân cũ cất kho. |
| 13 (outro) | 80,2 | 0 | Follow kênh và ấn thích để không bỏ lỡ video mới! | `disclaimer_fiction`: Làng Đình Sinh là làng hư cấu · `disclaimer_tts`: Giọng đọc được tạo bằng TTS | Giấy trống, con ấn đỏ giữa khung, hai dòng tuyên bố trong cartouche; phụ đề lời kêu gọi. Kết ≈ 84 s (đã gồm đuôi 0,5 s). |

## Phần tử trên màn hình, vùng, chống chồng (theo nhịp)

Quy ước vùng (giống ds52): tiêu đề/cartouche y 290–400; cụm hình chính y 450–1180 (trục x=540, cụm ≤ x 900); nhãn/dòng nhỏ y 1190–1270; phụ đề dưới y≈1290. Mọi cụm tâm 540 theo bbox.

| Nhịp | Phần tử (tối đa) | Chia vùng |
|---|---|---|
| 1 | 5 quầy, 5 quả cân, 5 đĩa, Cam, vài khách, trời, chữ | chữ y 300–390; năm quầy rộng 130, bước 140 → x 260–820 (tâm 540), y 620–1020; Cam chạy ngang phía trước y 1040–1180 (1a), 1b không có Cam; 1a và 1b thay nhau |
| 2 | cartouche; 2a: cụ Bá + 4 trưởng xóm; 2b: 5 cụm nhà + 5 cờ + nét chỉ | cartouche y 290–390; 2a: cụ Bá tâm 540, trưởng xóm x 250/390 và 690/830; 2b: xóm Chợ (540, 800), bốn xóm ở (330, 600), (750, 600), (330, 1000), (750, 1000); 2a và 2b nối nhau |
| 3 | 3a: bà Hai, gói gạo, quả cân, đĩa; 3b: hàng 5 quầy | chữ chỉ ở 3b y 300–390 (không chồng 3a); 3a cụm tâm 540 y 520–1100; 3b như nhịp 1 |
| 4 | cụ Bá, 2 quầy, thầy Phúc, 2 cột sổ, tấm đếm chung | 4a, 4b, 4c thay nhau; 4b: quầy x 270–480 và 600–810, Phúc ở 540; 4c: tấm đếm thay chỗ quầy phải; nhãn y 1190–1260 |
| 5 | 4 cảnh nối nhau (không đồng thời) | mỗi cảnh ≤ 3 phần tử chính; nhãn thay nhau trong một khe y 1190–1270 |
| 6 | ô đỏ, lưới 15 ô, 2 nhãn, dòng nhỏ | ô đỏ y 300–390; lưới 664×392 tại x 208–872, y 480–872; nhãn `canary` y 430–470, `control` y 890–940; dòng nhỏ y 1190–1260. Ba chunk hiện lần lượt |
| 7 | 2 cột + mũi tên + ô số chung → bậc thang + bản cũ + mũi tên đỏ | chunk 1: cột x 230–490 và 590–850, y 460–900, ô số chung y 940–1030 (tâm 540); chunk 2, 3 thay chỗ: bậc thang x 250–830, y 480–860, ô "bản cũ" x 440–640, y 940–1020; nhãn y 1190–1270 |
| 8 | lưới 15 ô, vòng đỏ, hình thu nhỏ 5 quầy (tuỳ), nhãn | lưới như nhịp 6; hình thu nhỏ nhịp 1 (tuỳ chọn) y 940–1060; 8a rồi 8b, không đồng thời |
| 9 | 4 chunk thay nhau: dãy bước + đồng hồ cát; hộp đo + 2 cột; ô "quá ít" + dấu hỏi; quầy vắng + bóng lỗi | vùng y 460–1100 tâm 540, mỗi chunk ≤ 4 phần tử; nhãn y 1190–1270 |
| 10 | 2 khung × 330 rộng, tag, ô dữ liệu chung, sơ đồ gạch chéo | trái x 180–510, phải x 570–900 (tâm 540); tiêu đề y 300–390; phải: ô dữ liệu y 480–780, hai ô bản cũ/mới y 840–1040 |
| 11 | cụ Bá, 3 quầy, thầy Phúc, dãy mái mờ, cartouche, ấn | cartouche y 300–470; cảnh y 560–1100; ấn góc tranh |
| 12 | kho, chú Tào, bao thóc, quả cân cũ, Cam, mặt trời, chữ | chữ y 300–390; cảnh y 520–1100; Cam bên cửa trái, đối trọng chú Tào bên phải để bbox tâm 540 |
| 13 | ấn, 2 dòng tuyên bố | giữa khung |

## Sơ đồ kỹ thuật cần dựng (trục x=540)

Nhịp 1 và 3b, hàng năm quầy (giống ds52 14b):

```
  quầy1   quầy2   quầy3   quầy4   quầy5       rộng 130, bước 140 → x 260–820
  [gạo]   [bát]   [chè]   [cá]    [lụa]       phân biệt bằng hàng hoá
   (o)     (o)     (o)     (o)     (o)        cùng một hàm quả cân
  1a: đĩa cân ngang | 1b: đĩa nghiêng như nhau (cùng góc)
```

Nhịp 2b, nhìn từ trên (đối xứng quanh 540):

```
   xóm Chè (đồi)  (330,600)        (750,600)  xóm Lụa (cánh đồng)
                       \            /
                        xóm Chợ (540,800)  ← cụ Bá, sân đình
                       /            \
   xóm Gốm (sông) (330,1000)       (750,1000)  xóm Chài (đầm)
   cờ sáng lần lượt ở cả năm cụm, nét chỉ nối về xóm Chợ
```

Nhịp 6, lưới người dùng 5×3 (ô 120, khe 16, x 208–872):

```
 canary ┐                  (nhãn y 430–470)
 [C][ ][ ][ ][ ]   C = ô quầy thử (nét dày hơn)
 [ ][ ][ ][ ][ ]
 [ ][ ][ ][ ][ ]
 └──────── control ────────┘ (ngoặc dưới lưới, y 890–940)
 (số ô chỉ minh hoạ, không tỉ lệ nào, không chữ %)
```

Nhịp 7, ba chunk cùng trục 540:

```
 chunk 1                 chunk 2               chunk 3
 [canary]⇄[control]      bậc thang tăng dần    bậc thang + 4 mũi tên đỏ mảnh
  cột      cột             ▁▃▅█  progressive     ↓ ↓ ↓ ↓ về [ bản cũ ]
  [số chung · loãng]       rollout                rollback
```

Nhịp 10, chia đôi:

```
 ┌─ làng (mờ) ───┐ │ ┌─ hệ thống ───────────────┐
 │ quầy thử  sổ  │ │ │ canary   control          │
 │ quầy cũ   sổ  │ │ │    └──[ dữ liệu chung ]──┘│  chunk 1 (ô viền đỏ)
 │ (hai bàn riêng)│ │ │ [bản cũ]╳[bản mới]        │  chunk 2 (gạch chéo khắc)
 └───────────────┘ │ └──────────────────────────┘
   x 180–510       │       x 570–900
```

## Cảnh mới và cảnh dùng lại

Tôi **không liệt kê được thư mục `video/` của ds29, ds30, ds52**, nên cột "có sẵn?" cần motion-producer kiểm trong `props.js`/`scene.js` trước khi dựng.

| Nhịp | Cảnh | Trạng thái |
|---|---|---|
| 1 | Năm quầy, quả cân, Cam chạy, trời sáng/chiều, đĩa nghiêng | Hàng năm quầy + quả cân **dùng lại hàm của ds52 nhịp 14b** (bắt buộc giống từng nét); **mới**: biến thể đĩa nghiêng (tham số góc), trời chiều |
| 2 | Sân đình có cụ Bá + bốn trưởng xóm; bản đồ nhìn từ trên | Sân đình/cụ Bá/trưởng xóm có sẵn (kiểm); **bản đồ từ trên mới** (xóm Chợ + bốn xóm + cờ); ds52 nhịp 3 là cảnh từ trên của ds52, kiểm tái dùng khung/giấy |
| 3 | Bà Hai tính nhẩm; hàng quầy lệch | Bà Hai có sẵn; hàng quầy tái dùng nhịp 1 |
| 4 | Hai quầy cạnh nhau, thầy Phúc bắt mạch, sổ hai cột, tấm đếm chung | Thầy Phúc + bắt mạch + tấm đếm **tái dùng ds29**; quầy cân cũ/mới (khác độ sờn) **mới** |
| 5 | Khách thiếu gạo, hai cột tụt, lệnh thu về, Cam, lịch tờ lệnh | Cam/cụ Bá có sẵn; **lịch tờ lệnh mở thêm quầy** mới (đơn giản) |
| 6 | Lưới 15 ô, biểu tượng quầy thử/cân cũ | **Mới** (lưới, ô, biểu tượng); khung chàm tái dùng `codeBox` dạng hộp |
| 7 | Hai cột, mũi tên, ô số chung, bậc thang, mũi tên đỏ về | **Mới** (bậc thang, ô số chung); cột tái dùng từ ds29 (nếu có) |
| 8 | Vòng thu nhỏ quanh ô canary; biểu tượng người | **Mới**: vòng thu nhỏ có chuyển động; biểu tượng người thu nhỏ |
| 9 | Đồng hồ cát, hộp đo, ô "quá ít", quầy vắng, bóng lỗi | **Mới** (đồng hồ cát, hộp đo, bóng lỗi nét đứt); quầy vắng tái dùng nhịp 4 |
| 10 | Chia đôi, ô dữ liệu chung, gạch chéo | Mặt trước mờ tái dùng nhịp 4; **mới**: ô dữ liệu chung, nét gạch chéo khắc |
| 11 | Cụ Bá + quầy thử + thầy Phúc + hai quầy cũ | Ghép từ nhịp 4; dãy mái chợ mờ là mới (tuỳ) |
| 12 | Cửa kho, chú Tào lục bao thóc, quả cân cũ, Cam | Kho/chú Tào/bao thóc dùng lại ds52 (nhịp 4, 5); quả cân cũ = hàm nhịp 4 |

**Cast:** cuBa (nhịp 2, 4, 5, 11), camLon (1, 5, 12), thầy Phúc (4, 5, 11), bà Hai (3), chú Tào (12), ongSanh/baThom/ongKinh/baTo (chỉ nhịp 2a, không lời), danNonLa/danQuaiThao (khách, người làng). **Không dùng** anhTuan, ongCong, ongLanh, chiLai, bacThiet, nguoiLa (không cần). Không nhân vật hay dáng mới trong `cast.js`. Màu khăn: bà Tơ không đứng cùng Mít, chị Lái không có mặt, nên không có xung đột màu; Cam khăn đỏ ở nhịp 1, 5, 12.

## Rủi ro nét vẽ (engine `carve()` không vẽ đoạn đóng của hình kín)

`carve()` không vẽ đoạn từ điểm cuối về điểm đầu: hình cong hở một khe nhỏ ở điểm đầu, hình góc cạnh (`sharp`, `rect`) mất cạnh cuối, thường là **cạnh trái** (`cast.md`, mùa 2 §2 #3). Ds52 ghi nhận engine ds50 đã đóng vòng, nhưng vẫn soát từng mốc và ghi vào `qa.md`:

- **Lưới 15 ô (nhịp 6, 8):** 15 hình `rect` nhỏ cùng lúc, dễ mất cạnh trái cả 15 lần; ô `canary` nét dày hơn càng lộ.
- **Vòng thu nhỏ (nhịp 8):** vòng kín **chuyển động và đổi kích thước**; soát khe hở tại điểm đầu khi đang co, không chỉ khi đứng yên.
- **Năm quả cân (nhịp 1, 3, 11, 12):** một hàm vẽ, năm bản **giống từng nét**; không quả nào có khe lệch trông như "lệch cân" (rủi ro đặc thù: cần phân biệt khe nét vẽ với đĩa nghiêng có chủ ý). Quả cân cũ (sờn) cũng cùng hàm, thêm nét sờn.
- **Đĩa cân nghiêng (nhịp 1b, 3b):** hình nghiêng phải do góc, không do nét hở.
- **Hai cột, bậc thang, ô số chung, hộp đo, ô dữ liệu chung, hai khung nhịp 10, cartouche, con ấn:** hình chữ nhật lớn; ô viền đỏ nhịp 10 và nét gạch chéo kiểm đầu/cuối đoạn.
- **Đồng hồ cát, kho, bao thóc, mái chợ mờ:** hình kín nhỏ.
- **Vàng tràn khung:** tránh vàng phẳng ở mái quầy, nón lá, hàng hoá; vàng chỉ vài mảng nhỏ (gạo, nón). Trời sáng/chiều nhịp 1 dùng dải mỏng, không phủ khung.

## Mốc ước (chỉ để lập kế hoạch, thay bằng `vo.json`)

Bản dựng dự kiến: nhịp 1 0,0 · 2 4,1 · 3 8,9 · 4 14,9 · 5 21,6 · 6 31,3 · 7 38,6 · 8 46,5 · 9 54,3 · 10 63,1 · 11 71,3 · 12 75,2 · 13 (outro) 80,2 · kết ≈ 84 s. VO gốc (không nghỉ): 0,0 · 3,8 · 8,3 · 13,8 · 20,5 · 29,8 · 36,7 · 44,1 · 51,5 · 59,9 · 67,5 · 70,8 · 75,3 (outro) · 78,6.

## Rủi ro thời lượng (G2) và điểm cắt dự phòng

- Tổng ước ≈ 84 s, nhưng ds52 ước 85 s dựng ra 88,96 s; cùng độ trôi → ds53 ≈ 88 s. Hook nhịp 1 là 16 từ trong ~3,8 s (rất dày), nhịp 5 là 39 từ.
- **Thứ tự cắt khi bấm giờ bằng Thanh Bình > 90 s** (không ai tự sửa script ở bước này; cắt cần scriptwriter làm v1.3, sau đó fact-checker xác nhận không đổi nội dung kỹ thuật, rồi thu lại VO nhịp liên quan):
  1. Bớt **nghỉ chèn** (5,0 s): giảm nghỉ nhịp 3 (+0,5), 7 (+0,5), 9 (+0,5), 10 (+0,6), 11 (+0,6), 12 (+0,5) xuống một nửa, được khoảng 2,5 s. Lời nói không đổi.
  2. **Điểm cắt dự phòng chính: nhịp 5, vế "Giá: phải có cách đo để so"** (≈ 7 âm tiết, ≈ 1,6 s + nghỉ 0,4 s ≈ 2,0 s; bỏ chip chữ và cảnh 5d). Lý do chọn nhịp 5: nhịp 5 là nhịp dày nhất; nhịp 9 mới là nơi nói đủ ("phải có hệ thống đo", "đủ lớn, đủ lâu") và có hình riêng (hộp đo nối hai cột), nên giữ vế ở nhịp 9. Cắt vế này không làm mất ý đã cần cho câu kết hay nhịp 6–10.
  3. Chỉ khi vẫn > 90 s: cân nhắc vế lặp ở nhịp 9 ("phải có hệ thống đo") giữ lại trên chữ và hình (hộp đo) nhưng bỏ khỏi lời đọc; hoặc rút nhịp 2 (nhịp ít ý kỹ thuật nhất). **Không cắt** nhịp 8 ("vài người vẫn chịu lỗi"), nhịp 9 ("chưa chắc bắt mọi lỗi") hay nhịp 10 (vì là các giới hạn bắt buộc theo fact-check).
- Nếu cắt nhịp 5: sửa lại hàng nhịp 5 trong bảng này (bỏ 5d và chip "Giá: …"), thời gian dịch sớm hơn khoảng 2 s.

## Lưu ý dựng

- **Số âm tiết (lệnh bible §6):** 323 (fact-check vòng 3 chạy 2026-11-10), trần ≤ 330.
- **Căn giữa x=540:** tiêu đề, phụ đề, outro, sơ đồ mặt sau cùng trục 540; nhịp mặt trước dùng bbox tự căn (`main.js dxFor`). **Không nhịp nào lệch có chủ ý.** Nhịp 6 đặt ô `canary` ở góc trên phải của lưới nhưng lưới tổng đối xứng 208–872 (tâm 540); bậc thang nhịp 7 tăng dần sang phải nhưng bbox của nó + ô "bản cũ" cân về 540 (bù bằng cách đặt ô bản cũ và nhãn ở giữa). Cụm hình chính ≤ x 900 ở mọi nhịp.
- **Điểm nhấn đỏ trên mặt sau:** nhịp 6 ô `canary release`; 7 mũi tên rollback (chunk 3); 8 vòng; 9 bóng lỗi (9d); 10 ô dữ liệu chung. `k.accent` đặt theo bảng này (nhịp 7 chunk 1–2 không đỏ). `check-layout` báo lỗi "red ink" nếu có đỏ ngoài điểm nhấn.
- **Không vẽ quả cân lệch ở ds52, ds53 tự mở:** quả cân của ds53 chỉ khác ds52 ở đĩa nghiêng (nhịp 1b, 3); quả cân giữ nguyên nét và hình y hệt ds52 nhịp 14b (continuity ds52 nhịp 14 → hook ds53). Không vẽ con số độ lệch, không vẽ thước.
- **Không chữ "bảng" cho tấm đếm chung** (nhịp 4), không ký hiệu ⚠ ✗ ⇄; mũi tên `→` ở nhịp 3, 7, 10 phải kiểm font (fact-check F8a).
- **Không thêm khẳng định mới:** nhịp 8 "vài người vẫn chịu lỗi" chỉ là biểu tượng người; nhịp 9d chỉ là một trường hợp lúc vắng khách (S12), không thêm nhãn "lúc vắng khách" nếu người quyết không đồng ý (xem điểm cần quyết).
- **Thuật ngữ trên chữ lớn:** `canary release` (nhịp 6 chữ lớn); `canary`, `control`, `progressive rollout`, `rollback` (nhịp 6, 7); `blast radius` (nhịp 8). Mỗi chữ hiện khi VO đang nói tới nó (m5 kiểu ds50). Không tên công cụ, không %, không con số thời gian.
- **Nghe tai ASR:** "canary release", "progressive rollout", "rollback", "blast radius", "control". Kiểm `pronunciation.tsv`.
- **Thời lượng chữ:** nhịp 5 (chip thay nhau ~2 s), nhịp 9 (bốn chunk ~2 s), nhịp 1 (chữ 3,8 s, ok). Các chữ ngắn hơn 1,2 s ghi vào `qa.md` là ngoại lệ có chủ ý nếu có.
- **Tiếng mõ chỉ ở nhịp 6** (tín hiệu chuyển sang Engineering, bible/season-2 §5); không dùng mõ làm hình trong truyện.
- **Soát lại với ds52:** hàng năm quầy và quả cân nhịp 1 phải lấy đúng hàm ds52 nhịp 14b (sau khi ds52 dựng xong); soát lại với ds54 nhịp 3 (quả cân cũ cất kho) khi ds54 vào storyboard.

## Cần vẽ mới (cho motion-producer, lập `video/props.js` / `scene.js`)

Biến thể đĩa cân nghiêng (tham số góc) và trời sáng/chiều; bản đồ làng từ trên cao nhịp 2b (xóm Chợ + bốn xóm + cờ + nét chỉ); quả cân cũ (sờn, sẫm) cùng hàm với quả cân mới; lịch tờ lệnh mở thêm quầy (nhịp 5c); lưới 5×3 ô + biểu tượng quầy thử/cân cũ (nhịp 6, 8); hai cột canary/control, ô số chung, bậc thang, ô "bản cũ", mũi tên đỏ mảnh về (nhịp 7); vòng thu nhỏ có chuyển động (nhịp 8); đồng hồ cát, hộp hệ thống đo, ô "quá ít" + dấu hỏi nét khắc, bóng lỗi nét đứt, quầy vắng khách (nhịp 9); khung chia đôi, ô dữ liệu chung, nét gạch chéo khắc (nhịp 10); dãy mái chợ mờ (nhịp 11, tuỳ). Dùng lại từ ds29, ds30, ds52: thầy Phúc + bắt mạch + tấm đếm, sân đình, cụ Bá, bà Hai, chú Tào, kho + bao thóc, hàm quả cân + năm quầy (ds52 nhịp 14b), Cam chạy.

## Metadata đăng bài (nháp)
- Tiêu đề: Luật mới ban cùng một sáng
- Mô tả: Phát hành thử (canary release): đưa bản mới cho một phần nhỏ người dùng thật trước, phần còn lại vẫn dùng bản cũ. Số đo của phần thử được so riêng với phần còn lại (control); ổn thì mở rộng dần (progressive rollout), lệch thì thu về (rollback). Nhờ vậy phạm vi ảnh hưởng của lỗi (blast radius) nhỏ lại, nhưng vẫn là người dùng thật nên một số người vẫn chịu lỗi. Cái giá: mỗi lần phát hành mất thêm thời gian, phải có hệ thống đo, phần thử phải đủ lớn và đủ lâu mới có tín hiệu, và canary chưa chắc bắt được mọi lỗi. Phần thử và phần còn lại có thể dùng chung dữ liệu nên không cách ly tuyệt đối; có hệ còn không chạy nổi hai bản cùng lúc. Canary là thực hành phổ biến, chưa có tiêu chuẩn riêng. Truyện làng chỉ là minh hoạ.
  Nguồn: Kubernetes, "Deploy a Release Using a Canary Deployment": https://kubernetes.io/docs/tutorials/stateless-application/canary-deployment/ · Microsoft Learn, Azure Well-Architected, "Architecture strategies for safe deployment practices": https://learn.microsoft.com/en-us/azure/well-architected/operational-excellence/safe-deployments · Google Cloud Deploy, "Use a canary deployment strategy": https://docs.cloud.google.com/deploy/docs/deployment-strategies/canary · Argo Rollouts, Concepts (hệ không chạy song song được hai bản): https://argo-rollouts.readthedocs.io/en/stable/concepts/ · Google SRE Workbook, "Canarying Releases" (nguồn hạng B): https://sre.google/workbook/canarying-releases/
  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
- Hashtag: #DinhSinh #CanaryRelease #KienTrucHeThong #DevOps #PhatHanhPhanMem

Mô tả và hashtag là nháp; `publisher-prep` làm `publish.md` đầy đủ (nguồn hạng A, nhãn AI, bản rút gọn khi caption bị giới hạn ký tự vẫn giữ **ít nhất một link hạng A**, theo `season-2.md` §2.2). Không dùng S8 làm link (URL đã chuyển hướng, fact-check G3). Không nêu tên công ty hay sản phẩm trên video; tên nền tảng chỉ xuất hiện ở danh sách nguồn.
