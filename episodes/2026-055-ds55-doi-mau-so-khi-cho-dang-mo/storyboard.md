# Storyboard — Đổi mẫu sổ khi chợ đang mở

Lemo Opuscar · tranh Đông Hồ · 1080×1920 · 24 fps (ngoại lệ Lemo, `docs/04`). Chưa có VO: `assets/audio/vo.vi/vo.json` chưa tồn tại (kiểm 2026-11-11), nên **mọi mốc thời gian dưới đây là ước lượng**. Cách ước (giống ds52, ds53): số từ thật theo nhịp (fact-check vòng 4: 1 → 13 = 11 · 16 · 29 · 25 · 29 · 21 · 24 · 35 · 27 · 32 · 25 · 16 · 19 = 309; lệnh bible §6 ra 319, trần 330) chia cho tốc độ Thanh Bình ≈ 4,29 âm tiết/s (đo ở ds50, đã tính nghỉ giữa câu) rồi cộng khoảng nghỉ đọc chữ dự kiến (`tools/extend-pauses.py`). **Cột thời gian trong `script.vi.md` chỉ là giả định**: đặc biệt nhịp 9 ghi 55–60 s (5 s), nhưng 27 từ ở tốc độ Thanh Bình ≈ **6,3 s**; "324 từ/phút" của H3 là con số của cột giả định, không phải của VO thật. Khi có VO: thu → `build.sh` (extend-pauses → align → prepare) → thay toàn bộ mốc ở đây bằng mốc `vo.json`, rồi `tools/check-sync.py` (cue lệch lời đọc ≤ 0,25 s). Bố cục, tiêu đề, hình chính, phụ đề, outro căn x=540; đo bằng `video/tools/check-layout.mjs` (sai số ≤ 1 px) và xem frame render.

> **Trạng thái:** `script.vi.md` v1.3 (concept xóm), fact-check vòng 4 `passed` 2026-11-11 (0 blocker · 0 major · 5 minor H1–H5). Lời đọc và chữ trên hình copy từ script v1.3, không sửa; storyboard không thêm khẳng định kỹ thuật nào. Áp các ghi chú fact-check: **concept xóm** (đổi chữ "Xóm" ở nhịp 2, 3, 4, 5, 12, 13; **H1**: nhịp 5 và 12 chỉ đổi chữ trên hình, VO không đổi; VO phải thu lại ở nhịp 2, 3, 4, 13, nên thu lại cả tập); **F7** (ô "Xóm" để trống, không vẽ chữ hay hình "bắt buộc"); **N1** ("quầy cũ / chương trình cũ" ở mỗi bước là bản liền trước bước ấy, không phải bản gốc); **N2** (không đánh số, không "N bước" trên chữ; nhãn "Trước hết / Rồi / Cuối cùng"); **N3** (dòng nhỏ nhịp 11 giữ "PostgreSQL 11 trở lên"); **H3** (nhịp 9 dày, xem bên dưới); **F2/F3** (ô lệnh `DEFAULT` vẫn đi qua thanh khoá, chỉ nhanh; `contract` bao hai ô cuối).

**Công cụ chính:** Lemo Opuscar (style `dong-ho`, 24 fps theo ngoại lệ trong `docs/06-tooling.md`). Lý do: tập thuộc series Đình Sinh dựng bằng engine này từ ds01; cần nhân vật cố định (`cast.js`: ông Lành, cụ Bá, bà Hai, chị Lái, Cam) và **nối hình trực tiếp với ds54** (hai dãy quầy cũ trái / mới phải, ông Lành giữa hai dãy với một cuốn sổ, hình đã có sẵn trong `video/props54.js`, `scene.js` nhịp 6 và 13 của ds54) và với ds56 (tấm biển phủ vải); phần kỹ thuật là sơ đồ mặt sau tờ giấy, không có code. Remotion/Hyperframes không dùng vì làm lệch phong cách series. Mặt trước = tranh in (nhịp 1–6, 12–13); nhịp 7–11 = mặt sau (sơ đồ), tiếng mõ + giấy lật ở nhịp 7, lật về mặt trước ở nhịp 12.

**Phần tử dùng lại (đã đọc mã, không phải đoán):**
- Từ ds54 (`video/props54.js`): `stall`, `row` (hai dãy quầy cũ/mới giống hệt từng nét, `LC=332`, `RC=748`), `miniStall`, `block`, `guideI`, `arr`, `lamp` (đèn tròn: xanh = viền mảnh lòng giấy; đỏ đặc), `cell` (ô sổ: `ok` / `cross` / `empty` nét đứt / `new` viền xanh), `hourglass`. Từ `scene.js` ds54: nhịp 6 (ông Lành giữa hai dãy, sợi chỉ đỏ nối sổ) và nhịp 13 (ông Lành bút treo, ô "xóm" nét đứt) là **chính xác hình nhịp 3 và nhịp 1 của ds55**; chép hàm, không vẽ lại.
- Từ ds53 (`video/props53.js`, `props.js`): `xom` + `threadBand` (bản đồ làng nhìn từ trên, nhịp 2a, y hệt ds53 nhịp 2b), `hoiI` (nét hỏi khắc), `arrow2`, `paperSlip` (tờ lịch), `dashRect`, `soOpen`/`tableSo`/`userI`/`tickI`/`node`/`glyph`.
- `cast.js` (ds54 và ds53): `ongLanh` (tuỳ chọn `noLedger`, `noBrush` như ds54), `cuBa`, `baHai`, `chiLai`, `camLon`, `danNonLa`, `danQuaiThao`. Motion-producer kiểm `chiLai` có trong `cast.js` chưa (season-2 §4 ghi đã dựng, mình chưa mở được mã của nhân vật này). Engine `print.js` ds53 đã vá `carve` đóng vòng; vẫn soát từng mốc.
- **Nhạc / SFX:** đàn tranh + sáo nền; ồn chợ (nhịp 1, 3, 12); bút lông sột soạt khi kẻ ô (nhịp 1, 4) và chép dần (nhịp 5b); gỗ gõ nhẹ khi treo biển "đọc ô mới" (nhịp 5c); **mõ + giấy lật (chỉ nhịp 7)**; "tinh" nhẹ khi từng hàng hiện (nhịp 8); chuông nhỏ không doạ khi đèn xanh sáng lần lượt (nhịp 9); sột soạt khi thanh khoá hạ xuống (nhịp 11); giấy lật về mặt trước (nhịp 12); tiếng vải rũ khẽ (nhịp 13). Không nhạc doạ. Licence ghi vào `assets/LICENSES.md`. **Giọng đọc:** Thanh Bình (VieNeu-TTS v3 Turbo), nhãn AI theo `docs/04`.

**Quy ước hình xuyên tập (khớp ds54):** mọi cảnh có hai dãy: **cũ trái, mới phải**, ông Lành / mũi tên / sổ ở giữa x=540. Ở sơ đồ mặt sau: cột "chương trình cũ" trái, "chương trình mới" phải. **"Ô cũ" / "ô mới"**: ô cũ vẽ viền nét đơn, ô mới viền xanh dày (hàm `cell` ds54); trên mọi cảnh của nhịp 5–10 ô không đeo chữ (trừ chỗ script ghi chữ), để khỏi mâu thuẫn chữ "Tên" với nhịp 12 (xem điểm cần quyết #1). Không đánh số, không chữ "6 bước" ở bất kỳ nhịp nào.

**Quy tắc chữ (ds55):** mọi chữ trên hình ≥ **44 px** (tiêu đề ≥ 64 px; phụ đề ~46 px). Không có nhãn nào 30–40 px như ds53 (m2). Hộp/nhãn phải có lề chữ-viền ≥ 14 px mỗi bên; nếu chữ không vừa thì **nới hộp, không thu chữ**. Ngoại lệ dự kiến: **không có**; ngoại lệ duy nhất có thể xảy ra là dòng nhỏ nhịp 11 (xem rủi ro). Không dùng ký tự % ⚠ ✗ ⇄. Dấu tích "đúng" vẽ bằng nét (`tickI`), không dùng ký tự ✓. Mũi tên `→` chỉ ở nhịp 3 (tiêu đề) và nhịp 10 (một chip): **kiểm font** (Noto Sans Mono đã dùng ở ds52, ds53; Alfa Slab One không chắc có `→`), nếu thiếu thì vẽ mũi tên bằng `arrow`/`arrow2`. Mũi tên hai chiều ở nhịp 9 vẽ bằng `arrow2`, không dùng ký tự `↔`.

## Beats

Cột "Ước" = thời điểm bắt đầu nhịp trong **bản dựng dự kiến** (đã gồm nghỉ đọc chữ). "Nghỉ" = khoảng nghỉ chèn **sau** nhịp, lời nói giữ nguyên. Ước tổng: VO 72,0 s + outro 3,3 s + nghỉ chèn 8,0 s + đuôi 0,5 s → **≈ 84 s** (trần 90 s). Nhưng ds52 ước 85 s dựng ra 88,96 s (+4,7 %), ds53 ước 84 s dựng ra 86,0 s (+2,4 %); cùng độ trôi ds55 ≈ **86–88 s**, và nếu Thanh Bình chậm hơn ~5 % nữa thì chạm 90 s. Xem "Rủi ro thời lượng". Nhịp > 6 s hoặc nhiều ý được tách thành chunk a, b, c… thay nhau, không đồng thời.

| Nhịp | Ước | Nghỉ | Lời đọc | Chữ trên hình | Hình và hành động |
|---|---:|---:|---|---|---|
| 1 (hook) | 0,0 | +0,3 | Thêm một ô vào sổ nợ. Mà không được đóng chợ. | **Thêm một ô · không đóng chợ được** (tiêu đề 2 dòng, y 300–400) | Nối thẳng hình cuối ds54 (ds54 `SC[13]`): ông Lành đứng giữa x=540 cạnh cuốn sổ nợ mở rộng, bút lông treo lơ lửng trên một **ô mới kẻ trống** (nét đứt) bên phải ô cũ; sau lưng, hai dãy quầy (cũ trái x 190–470, mới phải x 610–890) vẫn bán, **hàng khách bước đều qua, không ai dừng**. Khác ds54: sổ to hơn (rộng 400, không còn 280) và ông Lành lớn hơn (scale ≥ 0,75) để hình không nhỏ lọt thỏm như ds53 nhịp 1–5. 1a (~1,4 s, "Thêm một ô vào sổ nợ"): bút run nhẹ trên ô trống. 1b (~1,2 s, "Mà không được đóng chợ"): máy quay lùi nhẹ, thấy chợ đông phía sau (khách vẫn đi, không dừng). Không chữ trong ô (ô "Xóm" chưa hiện tên). |
| 2 | 2,9 | +0,4 | Trong làng có mấy người cùng tên Hai, mà sổ nợ chỉ có một ô tên. | Cartouche cố định y 290–390 (56 px): 2a **Làng Đình Sinh** → 2b Sổ nợ: `Tên`; trong sổ ở 2b: ba dòng chữ **Hai** (52 px) | 2a (~1,9 s, "Trong làng có mấy người cùng tên Hai"): nhìn từ trên cao, làng Đình Sinh: xóm Chợ ở tâm, bốn xóm quanh, **dùng đúng hàm `xom` + `threadBand` và toạ độ của ds53 nhịp 2b** (Chợ giữa; Chè trên-trái, Lụa trên-phải, Gốm dưới-trái, Chài dưới-phải; cờ bật lần lượt), không nhân vật. 2b (~1,8 s, "mà sổ nợ chỉ có một ô tên"): thu vào trang sổ nợ ở nhà ông Thủ Bạ (ds39–ds41): trang sổ rộng 720 (x 180–900), đầu cột một ô `Tên`; **ba dòng cùng chữ Hai**, mỗi dòng một biểu tượng người khác nhau (ba dáng `userI` khác nón/khăn/đầu), **một nét hỏi khắc `hoiI` cỡ vừa** đặt bên phải cả ba dòng (không mỗi dòng một nét hỏi). Không số, không mốc dân số. |
| 3 | 7,0 | +0,5 | Phải tách thành hai ô: tên và xóm. Đóng chợ để chép lại sổ thì không được: quầy cũ, quầy mới vẫn cùng đọc, cùng ghi một cuốn sổ. | **Tên → Tên + Xóm** (tiêu đề 64 px, 3a) · **Đóng chợ** (chữ trên biển, 52 px, 3b) · không đóng chợ để chép lại · quầy cũ + quầy mới: **cùng một cuốn sổ** · **SẮP BỎ** (nhãn chữ, 48 px, 3a) | 3a (~1,9 s, "Phải tách thành hai ô: tên và xóm"): đầu cột `Tên` của trang sổ (nối từ 2b, thu nhỏ y 480–720) **chia đôi** thành `Tên` và `Xóm` (ô `Xóm` nét đứt, trống). Phía dưới (y 800–1060, nhắc ds22): **hai mẫu phiếu cạnh nhau**, mẫu cũ một ô buộc **nhãn giấy ghi chữ SẮP BỎ** (nhãn chữ buộc dây, không phải con dấu, không viền đỏ tròn), mẫu mới hai ô; cả hai vẫn đứng cạnh nhau. Phần nhắc ds22 là phụ: bỏ nếu chật (xem điểm cần quyết #5). 3b (~2,1 s, "Đóng chợ để chép lại sổ thì không được"): một tấm biển treo chữ **Đóng chợ**, **bị hai nét chéo cắt hẳn qua cả tấm (hình X lớn), không dùng một gạch chéo đơn** (ds53 m4); sau lưng hai dãy quầy nhỏ vẫn bán, chợ đông. 3c (~2,8 s, "quầy cũ, quầy mới vẫn cùng đọc, cùng ghi một cuốn sổ"): **ds54 `SC[6]`**: hai dãy (cũ trái, mới phải), ông Lành giữa với sổ lớn, hai sợi chỉ nối dãy với sổ; người từ cả hai dãy cùng chìa tay đọc, ghi (hai người mỗi bên, tay chìa về sổ). Mỗi chunk ≤ 3 phần tử chính. |
| 4 | 14,3 | +0,4 | Cụ Bá bảo: đổi từng bước. Trước hết thêm ô "xóm" bên cạnh, để trống. Ô tên giữ nguyên, quầy cũ chẳng hay biết gì. | **Trước hết: thêm ô "Xóm", để trống** (4b, 52 px) · ô "Tên": giữ nguyên (4c, 52 px); trong sổ: hai ô có chữ `Tên`, `Xóm` (52 px) | Sổ lớn rộng 560 ở giữa (x 260–820, y 780–1010), ông Lành sau sổ; hai dãy quầy nền nhỏ (x 190–470, 610–890) đối xứng. 4a (~1,4 s, "Cụ Bá bảo: đổi từng bước"): cụ Bá (vuốt râu) đứng chính giữa phía trước, chỉ tay vào sổ; **cụ rút khỏi khung sau 4a** để 4b, 4c bớt đông. 4b (~2,1 s, "Trước hết thêm ô xóm… để trống"): ông Lành **kẻ thêm ô `Xóm` bên phải ô `Tên`**, ô nét đứt, **để trống thật** (không chữ "bắt buộc", F7); các dòng cũ không đổi. 4c (~2,3 s, "Ô tên giữ nguyên, quầy cũ chẳng hay biết gì"): một người ở dãy cũ cầm bút ghi như cũ, sợi chỉ chỉ chạm ô `Tên`, ô `Xóm` vẫn trống; người dãy mới đứng yên. |
| 5 | 20,5 | +0,7 | Quầy mới ghi cả hai ô. Ông Lành chép dần dòng cũ sang ô mới. Rồi mọi quầy chuyển sang đọc ô mới. Cuối cùng mới bỏ ô cũ. | Hai chip xếp chồng ở khe y 1170–1270 (48 px, mỗi chip một dòng): 5a **Trước hết: thêm ô mới** + **Rồi: quầy mới ghi cả hai ô** · 5b **Rồi: chép dần dòng cũ** · 5c **Rồi: chuyển sang đọc ô mới** · 5d **Rồi: ngừng ghi ô cũ** + **Cuối cùng: bỏ ô cũ** | **Dày thứ hai của tập (29 từ, ~6,8 s)**: bốn cảnh nối nhau, mỗi cảnh ≤ 3 phần tử chính, thêm một **dải sáu biểu tượng nhỏ** (không chữ, không số) ở y 1090–1160 thắp lần lượt theo từng chip để người xem biết "đang ở đâu" mà không phải đọc (cùng sáu biểu tượng sẽ lên dải nhịp 8). 5a (~1,4 s, "Quầy mới ghi cả hai ô"): một quầy mới + sổ hai ô, người ở quầy ghi một dòng, bút chạm cả ô cũ lẫn ô mới. 5b (~2,1 s, "Ông Lành chép dần…"): ông Lành ngồi chép từng dòng cũ sang ô mới (nét bút chạy từ trên xuống ô mới); **một dòng ông ngẩng lên hỏi người nợ** (dáng `danNonLa`, nét hỏi khắc) rồi mới viết. 5c (~1,9 s, "Rồi mọi quầy chuyển sang đọc ô mới"): ba quầy (cũ, mới), **tấm biển nhỏ mặt hình ô mới (không chữ) treo lần lượt lên từng quầy**. 5d (~2,1 s gồm nghỉ, "Cuối cùng mới bỏ ô cũ"): quầy mới **dừng bút trước ô cũ** (bút nhấc lên, ô cũ nhạt); rồi ông Lành **gạch hẳn ô cũ bằng hình X** (như ds54 `cell 'cross'`), ô cũ thành nét đứt. Cả hai chip của 5d hiện cùng lúc để mỗi chip ≥ 1,2 s. |
| 6 | 28,0 | +0,6 | Quầy cũ dùng được cho tới bước cuối. Giá: nhiều bước, kéo dài, sổ giữ cả hai ô một thời gian. | 6a: **Các bước trước: quầy cũ + quầy mới đều dùng được** (chip 1) · bước cuối, bỏ ô cũ: **chỉ khi không còn quầy cũ dùng** (chip 2, giữ đến hết nhịp) · 6b: **Giá: nhiều bước · kéo dài · giữ hai ô** (chip 3); chip 48 px | 6a (~2,1 s, "Quầy cũ dùng được cho tới bước cuối"): ds54 `SC[6]` làm nền (hai dãy, ông Lành, sổ, hai sợi chỉ) **thu nhỏ còn khoảng 60 %** và đẩy lên y 520–850; **dải sáu biểu tượng** của nhịp 5 ở y 940–1030; mỗi biểu tượng có cặp quầy mini cũ/mới cùng đưa tay vào sổ, **không quầy nào bị đuổi ra**; năm biểu tượng đầu sáng lần lượt; biểu tượng thứ sáu **viền khác** (nét đứt đậm) gắn chip 2. "Quầy cũ" ở mỗi biểu tượng là bản liền trước bước ấy (N1), vẽ cùng tông, không cần chú thích. 6b (~2,8 s, "Giá: nhiều bước, kéo dài…"): chỉ còn sổ có **cả hai ô** (cũ, mới), ông Lành chấm bút, **tờ lịch dài ra** bên cạnh (dãy tờ `paperSlip` kéo dài từ 3 lên nhiều tờ, không số). Chip 1 hiện 0–2,1 s; chip 2 hiện từ 0,7 s và **giữ đến hết nhịp** (≈ 4,2 s) để kịp đọc; chip 3 từ 2,1 s. |
| 7 | 33,5 | +0,4 | *(tiếng mõ)* Trong hệ thống, đổi cấu trúc dữ liệu mà vẫn chạy gọi là **zero-downtime schema migration**, đổi mà không dừng hệ thống. | **ZERO-DOWNTIME SCHEMA MIGRATION** (ô đỏ, 3 dòng 64 px: ZERO-DOWNTIME / SCHEMA / MIGRATION, y 290–540) · đổi cấu trúc dữ liệu khi hệ thống vẫn chạy · `ô` = cột (`column`); hai hộp "chương trình cũ", "chương trình mới" (44 px) | Tiếng mõ, tờ giấy lật sang mặt sau (VO thực tế hơi dài vì từ tiếng Anh). 7a (~1,1 s, mõ + "Trong hệ thống"): lật, mặt trước mờ xuyên. 7b (~1,9 s, "đổi cấu trúc dữ liệu mà vẫn chạy gọi là"): chip "đổi cấu trúc dữ liệu khi hệ thống vẫn chạy" (y 580–690, 2 dòng 48 px) và sơ đồ: **biểu tượng cuốn sổ (database)** y 740–920 có hai cột con (ô cũ viền đơn, ô mới viền xanh); dưới sổ hai hộp x 180–520 và 560–900, y 1000–1130: "chương trình cũ" (trái), "chương trình mới" (phải), mỗi hộp một `miniStall`, **hai đường cùng nối vào sổ** (cùng chạy). 7c (~2,6 s, "zero-downtime schema migration, đổi mà không dừng hệ thống"): **ô đỏ ZERO-DOWNTIME SCHEMA MIGRATION rơi vào y 290–540** (điểm nhấn đỏ duy nhất); đến "đổi mà không dừng hệ thống" hiện chip `ô` = cột (`column`) ở y 1190–1260 kèm đường chỉ lên hai cột con của sổ. Vùng y 290–540 trống tới ~3 s đầu (có mặt trước mờ xuyên). |
| 8 | 39,5 | +0,6 | Thường làm kiểu expand rồi contract: thêm cấu trúc mới trước, ghi cả hai nơi, backfill, chép dữ liệu cũ sang, chuyển sang đọc cái mới, ngừng ghi cái cũ, bỏ cái cũ sau cùng. | Cột sáu hàng (44 px, mono cho thuật ngữ): hàng 1 chỉ biểu tượng · **ghi cả hai** · `backfill` · **chuyển đọc** · **ngừng ghi cũ** · **bỏ cũ**; ngoặc `expand` (hàng 1–2) và `contract` (hàng 5–6); dòng nhỏ còn gọi `parallel change` (y 400, 44 px) | **Không đánh số, không "N bước"; số hàng là hình truyện, không phải chuẩn.** Dải **sáu hàng dọc** (không nằm ngang vì nhãn 44 px không vừa ô ngang): y tâm hàng = 520, 638, 756, 874, 992, 1110, mỗi hàng một biểu tượng làng đã thấy (84×84, x 180–264): ô mới kẻ thêm · quầy mới ghi hai ô · ông Lành chép dần · biển "đọc ô mới" · quầy thôi ghi ô cũ · gạch ô cũ; giữa các hàng mũi tên nhỏ hướng xuống vẽ bằng hình. Nhãn bên phải biểu tượng (bắt đầu x 290, rộng ≤ 300). Ngoặc phải x 610–634; thẻ `expand` (mono 44, ≈ 160 px) và `contract` (≈ 211 px) đặt x 660–900. **Hàng hiện theo VO**: 8a (~1,4 s) thẻ `expand`, `contract` hiện, dòng nhỏ `parallel change` hiện; 8b hàng 1 ("thêm cấu trúc mới trước") và hàng 2 ("ghi cả hai nơi"); 8c hàng 3 `backfill` ("chép dữ liệu cũ sang"); 8d hàng 4 ("chuyển sang đọc cái mới"); 8e hàng 5, 6 ("ngừng ghi cái cũ, bỏ cái cũ sau cùng"). Mặt sau, **không có điểm nhấn đỏ** ở nhịp này. |
| 9 | 48,3 | +0,8 | Các bước trước đều phải tương thích ngược: bản cũ và bản mới cùng chạy được. Riêng bước bỏ cuối chỉ làm khi bản cũ đã hết. | 9a `backward compatibility` = tương thích ngược · 9b bản cũ ⟷ bản mới cùng chạy (mũi tên hai chiều vẽ, dấu tích vẽ) (trừ bước bỏ cuối) · 9c bước bỏ cuối: **chỉ khi bản cũ đã hết**; hai hộp đầu cột "chương trình cũ" / "chương trình mới"; chip 48 px | **Nhịp dày nhất theo nội dung (27 từ ≈ 6,3 s thật, không phải 5 s của cột script).** Thiết kế để **hình gánh nghĩa, chữ chỉ ba chip ngắn**. Một **bảng tín hiệu 6 hàng** (không phải chữ): hai hộp đầu cột (cũ x 180–520, mới x 560–900, y 470–590, chữ 44 px), một **thanh sổ đứng ở giữa** (x 500–580, y 640–1154); mỗi hàng (tâm y 692, 776, 860, 944, 1028, 1112) có biểu tượng bước (64 px, x 200–264), `miniStall` cũ ở x 350, `miniStall` mới ở x 730, mũi tên từ mỗi quầy vào sổ, và một **đèn tròn** (r 22, x 850). 9a (~1,9 s): hộp và sáu hàng hiện, chip `backward compatibility` = tương thích ngược. 9b (~1,9 s): **hàng 1 đến 5 sáng lần lượt**, cả hai mũi tên cùng chạm sổ, đèn xanh viền mảnh (như ds54 `lamp 'green'`); chip bản cũ ⟷ bản mới cùng chạy. 9c (~2,6 s + nghỉ 0,8): **hàng 6**: khung **viền đỏ** (điểm nhấn đỏ duy nhất), mũi tên từ quầy cũ **mờ đi thành nét đứt** (không còn chạm sổ), mũi tên quầy mới vẫn chạm; đèn viền đỏ (lòng vàng nhạt rất nhỏ nếu mặt sau cho phép, xem điểm cần quyết #4); chip **chỉ khi bản cũ đã hết**. "Chương trình cũ" ở mỗi hàng là bản liền trước bước đó (N1). **Mốc cắt dự phòng nếu VO dài:** (1) gộp 9a + 9b thành một lần hiện (cả sáu hàng sáng cùng lúc, hai chip chồng nhau) để dồn thời gian cho 9c; (2) rút nghỉ sau nhịp 9 từ 0,8 xuống 0,5 s; (3) **không bao giờ cắt 9c** (điều kiện bước bỏ cuối, M1). Không sửa lời. |
| 10 | 55,4 | +0,8 | Cái giá: nhiều bước, kéo dài, giữ hai cấu trúc cùng lúc. Bỏ dở bước cuối có thể tệ hơn lúc đầu. Và bỏ cấu trúc cũ thì rất khó quay lại. | 10a **Giá:** nhiều bước · kéo dài · giữ hai cấu trúc · 10b bỏ dở bước cuối → **có thể tệ hơn lúc đầu** · 10c bỏ cấu trúc cũ: **rất khó quay lại**; chip 48 px, 1–2 dòng, y 1180–1270 | Ba chunk thay chip, **cùng một khung hình** (dải sáu ô + tờ lịch + sổ). Dải sáu ô (96×96, pitch 124, x 182–898, y 500–596; ô thứ sáu = ô cuối). **Tờ lịch**: thanh dài y 690 với vạch chia, dài dần từ x 540 ra hai phía tới 180–900. **Sổ phình** y 760–980: sổ mở 360×200 (`soOpen`) chứa hai ô (cũ viền đơn, mới viền xanh), phồng nhẹ (scale 1 → 1,1, giữ tâm 540). 10a (~3,0 s): lịch dài ra + sổ phình. 10b (~2,3 s): ô cuối (ô thứ sáu) **mờ, nét đứt, có nét hỏi khắc `hoiI`** (chưa làm); sổ vẫn hai ô. 10c (~2,2 s): ô cuối **viền đỏ** (điểm nhấn đỏ duy nhất) và **mũi tên quay lại bị đứt (hai đoạn có khe giữa)** từ ô cuối về ô thứ tư (x 840 → 592, y 640). Không con số, không "tệ hơn N lần". |
| 11 | 63,7 | +1,4 | Khác với làng ở chỗ: sổ thật có lệnh đổi cấu trúc phải khoá hoặc chép lại cả cuốn sổ. Tuỳ lệnh, tuỳ hệ thống. | **Khác với làng:** (tiêu đề 64 px, y 300–390) · làng (tag 44 px) · ví dụ PostgreSQL · `ALTER TABLE` · `ACCESS EXCLUSIVE` · `table` · có lệnh phải **khoá** hoặc **chép lại cả `table`** · tuỳ lệnh, tuỳ hệ thống · thêm cột có `DEFAULT` không-volatile: không chép lại `table`, nên nhanh · (PostgreSQL 11 trở lên) | **Bố cục trên/dưới thay cho trái/phải** (chữ 44 px không vừa khung rộng 330; ghi chú lệch quy ước ds53, ds54, xem điểm cần quyết #3). 11a (~1,2 s, "Khác với làng ở chỗ"): **dải làng (y 440–620, mặt trước mờ xuyên qua)**: ông Lành kẻ thêm ô vào sổ giấy, chợ vẫn bán; tag `làng`. 11b1 (~1,8 s, "sổ thật có lệnh đổi cấu trúc phải khoá"): sơ đồ (y 700–900, xem sơ đồ nhịp 11): tiêu đề nhỏ "ví dụ PostgreSQL" y 650; **ô lệnh `ALTER TABLE` hạ một thanh khoá `ACCESS EXCLUSIVE` ngang cả cuốn sổ `table`** (thanh là điểm nhấn đỏ duy nhất), **hàng bốn quầy mini xếp chờ bên trái thanh**. Chip "có lệnh phải **khoá** hoặc **chép lại cả `table`**" (y 1180–1270). 11b2 (~1,7 s, "hoặc chép lại cả cuốn sổ"): bên cạnh, **ô lệnh thứ hai (`DEFAULT`)**: **vẫn chạm thanh khoá rồi đi qua rất nhanh** (chuyển động ngắn, không bản sao nào hiện ra); khối chữ nhỏ 4 dòng ở y 930–1150: "thêm cột có `DEFAULT` không-volatile: không chép lại `table`, nên nhanh (PostgreSQL 11 trở lên)", hiện từ 3,0 s và giữ tới hết nghỉ (≈ 4,2 s). 11c (~1,1 s + nghỉ 1,4 s): chip đổi thành "tuỳ lệnh, tuỳ hệ thống". Không ghi thời gian. **Không vẽ ô lệnh `DEFAULT` né khoá** (F2); không vẽ hàng chờ như "chặn mọi truy vấn phía sau" (S2 chỉ nói chờ khoá). |
| 12 | 70,9 | +0,6 | Đổi sổ khi chợ đang mở thì phải đổi từng bước, bước nào cũng dùng được. | Cartouche đỏ son 3 dòng: *"Đổi sổ khi chợ đang mở thì phải đổi từng bước, bước nào cũng dùng được."* (52 px, y 300–520) · trong sổ: ô `Tên`, ô `Xóm` (52 px) | Lật về mặt trước. **H1: chỉ đổi chữ "Làng" → "Xóm" trên hình; VO không đổi.** Ba người đứng cạnh cuốn sổ nợ: bà Hai bên trái (x≈330, nhìn vào), ông Lành chính giữa x=540 (cầm sổ), chị Lái bên phải (x≈750, đòn gánh, khăn mỏ quạ xanh, **không có Dừa trong khung**; bà Hai khăn đen); sổ mở trước mặt ông Lành (y ~1090, rộng 400) với hai ô `Tên` và `Xóm` đã có chữ; phía sau hai dãy quầy cũ/mới nhỏ (dãy cũ trái, mới phải) vẫn đông khách. Con ấn đỏ góc tranh in sau cartouche. Cảnh y 600–1110. |
| 13 (teaser) | 75,2 | +0,5 | Nhưng rồi… cách bán chịu cho xóm khác đã dựng xong ở mọi quầy, mà chưa ai dám mở. | **Tập sau:** Công tắc ở quầy bà Hai (chip 52 px, y 1170–1270) | Mặt trước. Hai dãy quầy cũ/mới (ds54 `row`, nhỏ hơn nhịp 3 một chút, ~hai quầy mỗi dãy), **mỗi quầy một tấm biển phủ vải treo trên mái**, bốn tấm **giống hệt** (một hàm vẽ, gọi bốn lần), vải rủ che kín, **không chữ lộ, không góc vải vén** (biển "bán chịu xóm khác" đã bị che, VO nói ra). **Cam** (`camLon`) đứng giữa x=540 phía trước, **ngó vào biển rồi lùi một bước** (hai khung, không chạm vải). **Không vẽ công tắc**. Khách mua bán bình thường. Chip "Tập sau" hiện từ "Nhưng rồi…" giữ đến hết nghỉ. |
| 14 (outro) | 80,1 | 0 | Follow kênh và ấn thích để không bỏ lỡ video mới! | `disclaimer_fiction`: Làng Đình Sinh là làng hư cấu · `disclaimer_tts`: Giọng đọc được tạo bằng TTS | Giấy trống, con ấn đỏ giữa khung, hai dòng tuyên bố trong cartouche; phụ đề lời kêu gọi. **Chuyển cảnh 13 → 14: chỉ hoà tan vùng giữa; hai dải hoạ tiết trên, dưới (lớp `bg` `ornament`) đứng yên, không vỡ hạt** (ds53 m8). Kết ≈ 84 s (đã gồm đuôi 0,5 s). |

### Nhãn nguồn từng nhịp (để QA, publisher-prep đối chiếu; không hiện trên màn hình)

- Nhịp 1–6, 12 (phần truyện), 13: ASSUMPTION / OPINION (nhịp 12) theo script; không khẳng định kỹ thuật mới.
- Nhịp 7: FACT [S4][S6][S14]; "cột" theo glossary (ô là chi tiết truyện).
- **Nhịp 8: FACT [S14] cho tên expand/migrate/contract (hạng A, tài liệu dự án); trình tự đầy đủ, tên gọi `parallel change` [S8][S10][S11][S15] là hạng B; thêm trước, backfill, bỏ sau [S13][S14] hạng A.** Mô tả video phải nói trình tự đến từ nguồn hạng B và số bước khác nhau theo nguồn; không gọi là chuẩn.
- Nhịp 9: FACT [S12][S13][S14]; vế "bỏ cuối chỉ khi bản cũ đã hết" [S13][S15]. S12 mức RECOMMENDED, đừng nâng thành "bắt buộc" trong mô tả.
- Nhịp 10: FACT [S8][S9][S6][S13][S15] (hạng B cho phần giá).
- Nhịp 11: FACT [S1][S2][S3][S4]; "PostgreSQL 11 trở lên" [S16].

## Phần tử trên màn hình, vùng, chống chồng (theo nhịp)

Quy ước vùng (giống ds53, nằm trong safe zone `docs/04`: trên > 250 px, dưới < 1470 px, lề 180–900 đối xứng quanh 540): tiêu đề/cartouche y 290–400 (chiều cao đến 520 khi cartouche ba dòng ở nhịp 12); cụm hình chính y 450–1160 (trục x=540, cụm ≤ x 900); nhãn/chip y 1170–1270; phụ đề plaque y≈1300–1450 (tâm đo ở ds53 là 539,5). Mọi cụm tâm 540 theo bbox, dùng `k.reserve` đối xứng khi cụm bất đối xứng.

| Nhịp | Phần tử (tối đa) | Chia vùng |
|---|---|---|
| 1 | tiêu đề, ông Lành, sổ (2 ô), 2 dãy quầy nền, khách đi | tiêu đề y 300–400; ông Lành x=540 y 640–1130; sổ y 1100–1220 (rộng 400); dãy nền x 190–470 / 610–890, y 600–1000 |
| 2 | cartouche; 2a: 5 cụm làng + cờ + chỉ; 2b: sổ, 3 dòng "Hai" + 3 người, nét hỏi | cartouche y 290–390; 2a như ds53 (Chợ ở (540, yM), bốn xóm (330/750, yA/yB)); 2b sổ x 180–900, y 480–1000 |
| 3 | 3a: sổ thu nhỏ + hai mẫu phiếu + nhãn; 3b: biển + 2 dãy nhỏ; 3c: 2 dãy, ông Lành, sổ, 4 người | tiêu đề y 290–390 (3a); 3a sổ y 480–720, phiếu y 800–1060; 3b biển y 520–900, dãy nhỏ sau y 920–1100; 3c như ds54 nhịp 6 (dãy x 190–470 / 610–890, sổ ông Lành x=540 y 700–1100); chip y 1180–1260 |
| 4 | 4a: cụ Bá + sổ; 4b: ông Lành + ô `Xóm` mới; 4c: người dãy cũ ghi | sổ x 260–820, y 780–1010; ông Lành sau sổ; dãy nền x 190–470 / 610–890, y 560–760; chip y 1180–1260 |
| 5 | 4 cảnh nối; dải sáu biểu tượng; 1–2 chip | cảnh y 480–1060 (mỗi cảnh ≤ 3 phần tử); dải biểu tượng y 1090–1160 (sáu × 84, pitch 120, x 180–900); chip y 1170–1270 |
| 6 | 6a: nền thu nhỏ + dải sáu biểu tượng + chip 1, 2; 6b: sổ + ông Lành + lịch + chip 2, 3 | nền y 520–850; dải y 940–1030; chip y 1060–1270 (chip 1 y 1060–1130, chip 2 y 1140–1230, chip 3 thay chip 1) |
| 7 | ô đỏ, chip, sổ + 2 cột, 2 hộp chương trình, chip `ô` = cột | ô đỏ y 290–540; chip y 580–690; sổ y 740–920 (x 360–720); hộp x 180–520 / 560–900, y 1000–1130; chip `column` y 1190–1260 |
| 8 | dòng nhỏ; 6 hàng (biểu tượng + nhãn); 2 ngoặc + 2 thẻ | dòng nhỏ y 380–430; hàng tâm y 520…1110; biểu tượng x 180–264; nhãn x 290–590; ngoặc x 610–634; thẻ x 660–900; cách ngoặc–nhãn ≥ 16 |
| 9 | 2 hộp đầu cột, thanh sổ, 6 hàng (biểu tượng, 2 quầy mini, 2 mũi tên, đèn), chip | hộp y 470–590; thanh sổ x 500–580, y 640–1154; hàng tâm y 692…1112; đèn x 850; chip y 1190–1270 |
| 10 | dải sáu ô, lịch, sổ phình, mũi tên đứt, nét hỏi, chip | dải y 500–596; mũi tên đứt y 640; lịch y 690; sổ y 760–980; chip y 1180–1270 |
| 11 | tiêu đề, dải làng, tiêu đề nhỏ, sơ đồ khoá, khối chữ nhỏ 4 dòng, chip | tiêu đề y 300–390; dải làng y 440–620; "ví dụ PostgreSQL" y 650; sơ đồ y 700–900; khối chữ y 930–1150; chip y 1180–1270 |
| 12 | cartouche, 3 người, sổ, 2 dãy nền, ấn | cartouche y 300–520; người y 600–1110; sổ y 1040–1150; ấn góc |
| 13 | 2 dãy với 4 biển phủ vải, Cam, khách, chip | dãy y 560–1000; Cam x=540 y 760–1130; chip y 1170–1270 |
| 14 | ấn, 2 dòng tuyên bố | giữa khung |

## Sơ đồ kỹ thuật cần dựng (trục x=540)

Nhịp 2b, trang sổ nợ (đối xứng quanh 540, x 180–900):

```
 ┌────────────────────────────────────────────┐   cartouche: Sổ nợ: `Tên`  (y 290–390)
 │ Tên                                        │   đầu cột (mono 44)
 ├────────────────────────────────────────────┤
 │  Hai     [người A]                         │   dòng 1  (y 620)
 │  Hai     [người B]                    ?    │   dòng 2  (y 760)   ? = một nét hỏi khắc
 │  Hai     [người C]                         │   dòng 3  (y 900)
 └────────────────────────────────────────────┘
```

Nhịp 3c, 6a nền (ds54 `SC[6]`):

```
   dãy cũ (trái)        ông Lành + sổ lớn (x=540)        dãy mới (phải)
   x 190–470                                              x 610–890
   [quầy][quầy] ──chỉ──▶ [   Tên | Xóm   ] ◀──chỉ── [quầy][quầy]
```

Nhịp 5, dải sáu biểu tượng (không chữ, thắp lần lượt theo chip):

```
 [ô mới kẻ thêm] [quầy mới ghi 2 ô] [ông Lành chép dần] [biển đọc ô mới] [quầy thôi ghi ô cũ] [gạch ô cũ]
   x 180..900, mỗi biểu tượng 84, pitch 120, y 1090–1160
```

Nhịp 7:

```
        ┌───────────── ZERO-DOWNTIME ─────────────┐  ô đỏ, 3 dòng (y 290–540)
        │              SCHEMA / MIGRATION         │
        └─────────────────────────────────────────┘
        đổi cấu trúc dữ liệu khi hệ thống vẫn chạy      (chip, y 580–690)
                 ┌── [sổ] ──┐  (cột cũ | cột mới)       (y 740–920)
             ┌────┴──┐   ┌──┴─────┐
   [chương trình cũ]   [chương trình mới]                (y 1000–1130)
            `ô` = cột (`column`)                         (chip, y 1190–1260)
```

Nhịp 8, cột sáu hàng (y tâm 520, 638, 756, 874, 992, 1110):

```
  còn gọi `parallel change`                              (y 400)
  [icon ô mới kẻ thêm]            ┐
        ↓                          ├ `expand`  (ngoặc hàng 1–2)
  [icon quầy ghi 2 ô]  ghi cả hai ┘
        ↓
  [icon chép dần]      `backfill`
        ↓
  [icon biển đọc]      chuyển đọc
        ↓
  [icon thôi ghi]      ngừng ghi cũ ┐
        ↓                            ├ `contract` (ngoặc hàng 5–6)
  [icon gạch ô cũ]     bỏ cũ        ┘
  ngoặc đặt x 610–634, cách nhãn ≥ 16 px, ôm đúng hai hàng, không ôm hàng thứ ba
```

Nhịp 9, bảng tín hiệu (hộp đầu cột cách thanh sổ 20; mũi tên là hình, không chữ):

```
   [ chương trình cũ ]         |sổ|         [ chương trình mới ]     y 470–590
  [b1]  (quầy)  ──────▶       |  |       ◀────── (quầy)     ( ) xanh viền mảnh    y 692
  [b2]  (quầy)  ──────▶       |  |       ◀────── (quầy)     ( )                   y 776
  [b3]  ...                                                                        
  [b5]  (quầy)  ──────▶       |  |       ◀────── (quầy)     ( )                   y 1028
 ┌[b6]──────────────────────────────────────────────────────────────┐ viền ĐỎ
 │       (quầy)  ╌ ╌ ╌ (mờ)   |  |       ◀────── (quầy)     (đèn đỏ)  chip: chỉ khi bản cũ đã hết
 └──────────────────────────────────────────────────────────────────┘          y 1112
  9a: hộp + hàng hiện · 9b: hàng 1→5 sáng lần lượt · 9c: hàng 6 viền đỏ, mũi tên cũ mờ
```

Nhịp 10, khung chung:

```
   [ô][ô][ô][ô][ô][ô*]   dải sáu ô, ô* = ô cuối        y 500–596
       ╌╌▶ (mũi tên quay lại, hai đoạn đứt, 10c)         y 640
   ├──┼──┼──┼──┼──┼──┼──┼──┤  tờ lịch dài ra               y 690
        ┌────── sổ phình (2 ô) ──────┐                    y 760–980
   10a lịch + sổ · 10b ô* nét đứt + nét hỏi · 10c ô* viền đỏ + mũi tên đứt
```

Nhịp 11, trên/dưới:

```
              Khác với làng:                              (y 300–390)
   ┌──── làng (mặt trước mờ): ông Lành kẻ ô, chợ bán ────┐  (y 440–620)
        ví dụ PostgreSQL                                    (y 650)
   (quầy)(quầy)(quầy)(quầy) ▶▌▶ ┌─────────────┐              (y 700–900)
   hàng chờ        thanh khoá ▌  │   table     │
              `ALTER TABLE` ▼   └─────────────┘
              `ACCESS EXCLUSIVE` (nhãn thanh khoá, ĐỎ)
   11b2: ô lệnh `DEFAULT` chạm thanh khoá rồi đi qua nhanh
   thêm cột có `DEFAULT` không-volatile: không chép lại `table`,
   nên nhanh (PostgreSQL 11 trở lên)                          (y 930–1150, 4 dòng)
   chip: có lệnh phải khoá hoặc chép lại cả `table` → tuỳ lệnh, tuỳ hệ thống (y 1180–1270)
```

## Cảnh mới và cảnh dùng lại

| Nhịp | Cảnh | Trạng thái |
|---|---|---|
| 1 | Ông Lành, sổ, bút treo, hai dãy, khách | **Dùng lại ds54 `SC[13]`** (đã đọc mã); mới: ô `Tên` cạnh ô trống, sổ lớn hơn, ông Lành lớn hơn |
| 2 | Bản đồ làng từ trên; trang sổ ba dòng "Hai" | 2a **dùng lại ds53 `SC[2]` phần 2b** (`xom`, `threadBand`); 2b trang sổ + ba người + `hoiI` là mới nhỏ (`soOpen`, `userI`, `hoiI` có sẵn) |
| 3 | Ô chia đôi; hai mẫu phiếu + nhãn; biển bị X; hai dãy + sổ lớn | 3c **dùng lại ds54 `SC[6]`**; **mới**: ô chia đôi, biển treo + X lớn, nhãn giấy buộc dây (SẮP BỎ); mẫu phiếu ds22 (kiểm mã ds22, nếu không còn thì vẽ lại theo `cast.md`/`CHANGES.md` ds22) |
| 4 | Sổ lớn hai ô, ô `Xóm` nét đứt, cụ Bá | `cell 'empty'`/`'ok'` và `cuBa` có sẵn; sổ rộng 560 hai ô là **mới nhỏ** |
| 5 | Sổ hai ô ghi một dòng; ông Lành chép + ngẩng hỏi; biển ô mới treo; bút nhấc, gạch X; dải sáu biểu tượng | `cell`, `row`, `ongLanh`, `hoiI` có sẵn; **mới**: biển ô mới (không chữ), dải sáu biểu tượng (cùng bộ sẽ dùng nhịp 6, 8, 9), nét bút nhấc |
| 6 | Nền ds54 `SC[6]` thu nhỏ; cặp quầy mini; tờ lịch | nền dùng lại; `paperSlip` (ds50) cho lịch; **mới**: cặp quầy mini trong biểu tượng |
| 7 | Ô đỏ ba dòng; sổ database hai cột; hai hộp chương trình | `node` ô đỏ và `miniStall` có sẵn; **mới**: biểu tượng sổ hai cột con |
| 8 | Cột sáu hàng, ngoặc `expand`/`contract` | **Mới** (ngoặc phải vẽ hình; sáu biểu tượng cùng bộ nhịp 5); `arrow` có sẵn |
| 9 | Bảng tín hiệu 6 hàng, thanh sổ, đèn | `lamp`, `arr`, `miniStall` có sẵn (ds54); **mới**: bố cục bảng, mũi tên nét đứt, `arrow2`, `tickI` |
| 10 | Dải sáu ô, lịch dài ra, sổ phình, mũi tên đứt | `cell`, `soOpen`, `hoiI`, `dashRect` có sẵn; **mới**: mũi tên đứt hai đoạn, lịch thanh vạch |
| 11 | Dải làng mờ; thanh khoá; ô lệnh; hàng quầy mini; sổ `table` | **Mới** (thanh khoá, ô lệnh, hàng chờ); dải làng ghép từ nhịp 4, 5 |
| 12 | Ba người + sổ + hai dãy nền + ấn | `ongLanh`, `baHai`, `chiLai` có sẵn; sổ hai ô có chữ là mới nhỏ; hai dãy dùng lại ds54 `row` |
| 13 | Hai dãy + bốn biển phủ vải + Cam | `row` dùng lại; **mới**: biển phủ vải (một hàm, gọi bốn lần). **Nên dùng chung hàm với ds56 nhịp 1** để biển giống hệt |

**Cast:** `ongLanh` (nhịp 1, 2 nếu có, 3c, 4, 5b, 6, 12), `cuBa` (nhịp 4a), `baHai` (nhịp 12), `chiLai` (nhịp 12), `camLon` (nhịp 13), `danNonLa`/`danQuaiThao` (khách, người ở quầy, người nợ, người dãy cũ/mới). Không dùng thầy Phúc, chú Tào, ông Cổng, anh Tuần, người lạ. Không nhân vật hay dáng mới. Màu khăn: chị Lái xanh, bà Hai đen, Cam đỏ; không có Dừa/Mít cùng khung chị Lái nên không xung đột (season-2 §4). **Bà Hai và ba dòng "Hai" ở nhịp 2 là hai thứ khác nhau**: không vẽ bà Hai ở nhịp 2.

## Rủi ro nét vẽ (engine `carve()` không vẽ đoạn đóng của hình kín)

`carve()` vốn không vẽ đoạn từ điểm cuối về điểm đầu: hình cong hở khe nhỏ ở điểm đầu, hình góc cạnh (`sharp`, `rect`) mất cạnh cuối, thường cạnh trái (`cast.md`, season-2 §2 #3). Ds53 đã vá `print.js`; vẫn soát từng mốc và ghi vào `qa.md`.

- **Cột sáu hàng nhịp 8, bảng 6 hàng nhịp 9, dải sáu ô nhịp 10:** ba nhóm có nhiều hình chữ nhật nhỏ cùng lúc (sáu biểu tượng 84, sáu hàng 64, sáu ô 96, đèn tròn, ngoặc): dễ mất cạnh trái cả loạt; ô thứ sáu viền đỏ nét dày càng lộ. **Ngoặc `expand`/`contract`, khung viền đỏ hàng 6, mũi tên đứt**: là hình mở hoặc hình kín nối bằng nhiều đoạn, soát đầu và cuối đoạn.
- **Sổ database, sổ phình, sổ lớn nhịp 3, 4, 12, thanh sổ nhịp 9, thanh khoá nhịp 11:** hình chữ nhật lớn.
- **Ô chia đôi (3a), ô nét đứt `Xóm` (4b, 10b), biển bị X (3b):** ô nét đứt phải **vẽ xong đủ** trước khi cắt cảnh (ds53 m7: ô nét đứt thứ 4 còn dang dở ở khung chuyển); X lớn phải chạm đủ bốn góc biển.
- **Bốn biển phủ vải (nhịp 13):** một hàm, bốn bản **giống từng nét**; vải rủ là đường cong, soát khe tại điểm đầu.
- **Hai dãy quầy giống hệt (nhịp 1, 3, 4, 12, 13):** một hàm, gọi hai lần (ds54 `row`); soát hai dãy không khác nét nào.
- **Đèn tròn nhịp 9:** đèn xanh viền mảnh dễ hở khe; soát khi sáng và khi tắt. Đèn hàng 6 viền đỏ.
- **Cartouche nhịp 2, 12, con ấn, ô đỏ nhịp 7:** hình chữ nhật lớn, soát cạnh trái.
- **Vàng tràn khung:** tránh vàng phẳng ở mái quầy, nón lá; vàng chỉ vài mảng nhỏ. Mặt sau chỉ đen + xanh + một điểm nhấn đỏ mỗi nhịp.

**Các lỗi hình của ds53 và cách tránh ở ds55 (từ `qa.md` ds53):**
- **m3 (vòng nét chạm viền ô):** mọi khung bao (ngoặc `expand`/`contract`, viền đỏ hàng 6, viền đỏ ô cuối) chừa **≥ 12 px** giữa nét bao và nét của ô/biểu tượng/chữ bên trong; không dùng vòng tròn ôm ô vuông. Kiểm hai mốc: lúc đứng yên và lúc đang co/đang hiện.
- **m4 (gạch chéo đọc nhầm, nhãn sát viền hộp):** không dùng một gạch chéo đơn giữa hai nhãn. "Bỏ/không" luôn là hình X trùm cả đối tượng (biển nhịp 3b, ô cũ nhịp 5d) hoặc mũi tên đứt (nhịp 9, 10). Mọi nhãn trong hộp có lề ≥ 14 px; ô "chương trình mới" rộng 340 đủ cho 44 px, hai dòng.
- **m8 (dải hoạ tiết vỡ trước outro):** dải trên, dưới là lớp `bg` đứng yên qua chuyển cảnh 13 → 14, chỉ hoà tan vùng giữa; kiểm frame 80–82 s ở 1080×1920.
- **m2 (nhãn mặt sau 30–40 px):** xem quy tắc chữ ≥ 44 px ở đầu file; hộp nào chật thì nới hộp.
- **Hình nhỏ giữa khoảng trống (ds53 nhịp 1–5 cao ~230–300 px):** cảnh mặt trước ở ds55 phủ y 480–1160, người scale ≥ 0,6, sổ rộng ≥ 400; cảnh mặt sau cụm chính tâm 540, phủ y 470–1150.

## Mốc ước (chỉ để lập kế hoạch, thay bằng `vo.json`)

Bản dựng dự kiến: nhịp 1 0,0 · 2 2,9 · 3 7,0 · 4 14,3 · 5 20,5 · 6 28,0 · 7 33,5 · 8 39,5 · 9 48,3 · 10 55,4 · 11 63,7 · 12 70,9 · 13 75,2 · 14 (outro) 80,1 · kết ≈ 84 s. VO gốc (không nghỉ): 0,0 · 2,6 · 6,3 · 13,1 · 18,9 · 25,7 · 30,6 · 36,2 · 44,4 · 50,7 · 58,2 · 64,0 · 67,7 · 72,1 (outro) · 75,4. Nghỉ chèn sau nhịp: 1 +0,3 · 2 +0,4 · 3 +0,5 · 4 +0,4 · 5 +0,7 · 6 +0,6 · 7 +0,4 · 8 +0,6 · 9 +0,8 · 10 +0,8 · 11 +1,4 · 12 +0,6 · 13 +0,5 = **8,0 s**. Nghỉ nhiều nhất ở nhịp 11 (khối chữ nhỏ dài), 9 và 10 (điều kiện, cái giá).

## Rủi ro thời lượng và điểm cắt dự phòng

- Tổng ước ≈ 84 s; với độ trôi của ds52 (+4,7 %) và ds53 (+2,4 %) thành ≈ 86–88 s; trần 90 s. Nhịp có mật độ chữ cao: 5 (29 từ), 8 (35 từ), 10 (32 từ), 9 (27 từ), 11 (25 từ nhưng chữ nhỏ dài).
- **Thứ tự cắt khi bấm giờ bằng Thanh Bình > 90 s** (storyboard không sửa script; cắt lời cần scriptwriter v1.4, rồi fact-checker xác nhận không đổi nội dung kỹ thuật, rồi thu lại VO nhịp liên quan):
  1. Bớt **nghỉ chèn** (8,0 s): nhịp 3 (+0,5), 4 (+0,4), 8 (+0,6), 12 (+0,6), 13 (+0,5) xuống một nửa được ≈ 1,3 s; nhịp 11 từ 1,4 xuống 1,0 chỉ khi khối chữ nhỏ vẫn giữ ≥ 3,5 s. **Không bớt nghỉ nhịp 9 (+0,8) trước.**
  2. Gộp chunk hình (không đổi lời): nhịp 9 gộp 9a + 9b; nhịp 5 chip 1 gộp vào chip 2; nhịp 3a bỏ phần nhắc ds22.
  3. Chỉ khi vẫn > 90 s, ứng viên cắt lời (đề xuất cho scriptwriter, **không làm ở bước này**): nhịp 6 vế "Giá: nhiều bước, kéo dài, sổ giữ cả hai ô một thời gian" (nhịp 10 lặp lại đầy đủ và có nguồn); hoặc nhịp 2 (ít ý kỹ thuật nhất). **Không cắt** nhịp 9 vế "riêng bước bỏ cuối chỉ làm khi bản cũ đã hết" (M1), nhịp 10 "bỏ dở… tệ hơn", nhịp 11 "tuỳ lệnh, tuỳ hệ thống", câu kết nhịp 12.
- **Nhịp 9 (H3):** khi thu VO, nghe kỹ nhịp 9 và nhịp 7 (từ tiếng Anh kéo dài); nếu VO nhịp 9 nhanh quá, scriptwriter/QA quyết thu chậm hơn hoặc tách câu, không tự dồn chữ. Storyboard đã dành nghỉ +0,8 s sau nhịp 9 và đã làm hình gánh nghĩa.

## Lưu ý dựng

- **Số âm tiết (lệnh bible §6):** 319 (fact-check vòng 4, locale mặc định), số từ thật 309; trần ≤ 330.
- **Căn giữa x=540:** tiêu đề, cartouche, phụ đề, outro, sơ đồ mặt sau cùng trục 540; nhịp mặt trước dùng bbox tự căn (`main.js dxFor`); cụm hình ≤ x 900. **Không nhịp nào lệch có chủ ý.** Hai chỗ cần `k.reserve` đối xứng: nhịp 8 (nhãn trái, thẻ phải, `k.reserve(180, 470, 900, 1160)`) và nhịp 9 (cột hộp 180–900). Nhịp 11 chia **trên/dưới** thay trái/phải: tâm 540 vẫn đúng, nhưng lệch quy ước hình ds53, ds54 (xin duyệt, điểm cần quyết #3).
- **Điểm nhấn đỏ trên mặt sau:** nhịp 7 ô `ZERO-DOWNTIME SCHEMA MIGRATION`; **8 không có**; 9 khung viền đỏ hàng 6 (và đèn); 10 chỉ ở 10c (ô cuối viền đỏ); 11 thanh khoá `ACCESS EXCLUSIVE`. `k.accent` đặt theo bảng này (nhịp 8 để trống) vì `check-layout` báo "red ink" nếu có đỏ ngoài điểm nhấn.
- **Không con số, không %, không ⚠ ✗ ⇄:** không số bước, không thời gian giữa các bước, không số mẻ. Không "6 bước" hay "5 bước". Không "chuẩn". Không tên công cụ migration, không tên hãng; `PostgreSQL` chỉ ở chữ nhỏ nhịp 11.
- **Quy ước ẩn dụ:** "cuốn sổ" = database; "ô" = cột; "dãy quầy cũ/mới" = bản chương trình cũ/mới; mẫu phiếu ds22 chỉ nhắc bằng hình, nhãn chữ SẮP BỎ; **không dùng "dấu" (trừ chữ ký số), "bảng" (cache), "hòm thư", "thẻ", "số hiệu", "mã tóm tắt"**. Tiếng mõ chỉ ở nhịp 7. Hình "nét hỏi" là nét khắc, không phải con dấu.
- **Thời lượng chữ (docs/04):** mọi chip hiện ≥ 1,2 s; những chỗ gần ngưỡng đã xếp chồng hoặc kéo dài để đạt: nhịp 5a (hai chip chồng 1,4 s), 5d (hai chip chồng 2,1 s), nhịp 6 chip 2 giữ cả nhịp, nhịp 11 khối chữ nhỏ 4,2 s.
- **Nghe tai ASR:** `zero-downtime schema migration`, `expand`, `contract`, `backfill`, `parallel change`, `backward compatibility`, `ACCESS EXCLUSIVE`, `DEFAULT`, "xóm" (nghe dễ lẫn "sóm"), "cụ Bá bảo" (ds53 nghe thành "bạo"). Kiểm `pronunciation.tsv`; thêm hàng cho các thuật ngữ chưa có.
- **Font:** `→` ở nhịp 3 (tiêu đề) và nhịp 10 (chip 10b) dùng Noto Sans Mono nếu Alfa Slab One thiếu glyph; mũi tên hai chiều nhịp 9 và dấu tích vẽ bằng nét. Ghi vào `assets/LICENSES.md` các font thực dùng.
- **Biển phủ vải (nhịp 13) khớp ds56 nhịp 1:** ds56 vẽ lại đúng hình này (mọi quầy có biển "bán chịu xóm khác" phủ vải, chưa quầy nào dám mở). Hàm vẽ phải xuất ra dùng chung; ds56 chỉ vén vải ở một quầy (bà Hai).

## Cần vẽ mới (cho motion-producer, lập `video/props55.js` / `scene.js`)

Ô chia đôi; hai mẫu phiếu + nhãn giấy buộc dây SẮP BỎ (kiểm mã ds22 trước); biển treo "Đóng chợ" + X lớn; sổ lớn hai ô có chữ `Tên`/`Xóm` (nhịp 3, 4, 12); dải sáu biểu tượng (ô mới kẻ thêm, quầy ghi hai ô, ông Lành chép dần, biển đọc ô mới, quầy thôi ghi ô cũ, gạch ô cũ) dùng chung nhịp 5, 6, 8, 9, 10; biển nhỏ mặt hình ô mới (không chữ); nét bút nhấc lên; tờ lịch dài ra (nhịp 6b, 10); biểu tượng sổ hai cột con (nhịp 7); ngoặc `expand`/`contract` (nhịp 8); bảng tín hiệu 6 hàng, thanh sổ đứng, mũi tên nét đứt, đèn viền đỏ (nhịp 9); sổ phình, mũi tên quay lại đứt đoạn (nhịp 10); thanh khoá, ô lệnh, hàng quầy mini chờ, sổ `table` (nhịp 11); sổ hai ô có chữ và ba người đứng quanh (nhịp 12); biển phủ vải (nhịp 13, dùng chung ds56). **Dùng lại:** ds54 `props54.js` (`stall`, `row`, `miniStall`, `block`, `guideI`, `arr`, `lamp`, `cell`, `hourglass`) và `scene.js` nhịp 6, 13; ds53 `props53.js` (`xom`, `hoiI`, `arrow2`) và `props.js` (`threadBand`, `paperSlip`, `soOpen`, `userI`, `tickI`, `dashRect`, `node`); `cast.js` (ongLanh, cuBa, baHai, chiLai, camLon, danNonLa, danQuaiThao).

## Điểm cần người quyết định

1. **"Ô cũ" bị bỏ ở nhịp 5, 8 và sổ nhịp 12 vẫn còn ô `Tên`.** Script nhịp 4 nói "Ô tên giữ nguyên" nhưng nhịp 5 "cuối cùng mới bỏ ô cũ", nhịp 12 hai ô `Tên` + `Xóm` còn nguyên. Storyboard tránh mâu thuẫn trên hình bằng cách **không đeo chữ lên ô ở nhịp 5–10** (chỉ ô cũ viền đơn / ô mới viền xanh) và để nhịp 12 vẽ sổ mẫu mới theo script. Nếu muốn khớp hẳn, scriptwriter nên xác định ô cũ là "ô tên kiểu cũ (viết gộp)" khác ô `Tên` mới. Không sửa script ở đây.
2. **Nhịp 11, khối chữ nhỏ dài:** "thêm cột có `DEFAULT` không-volatile: không chép lại `table`, nên nhanh (PostgreSQL 11 trở lên)" ≈ 16 từ hiện ~4,2 s (≈ 0,26 s/từ, mức sát). Nếu bấm giờ thấy khó đọc: chọn (a) nâng nghỉ nhịp 11 lên 2,0 s (+0,6 s tổng), hoặc (b) chuyển "(PostgreSQL 11 trở lên)" khỏi hình sang mô tả (đòi scriptwriter + fact-checker xác nhận vì đổi cột on-screen). Mình chọn mặc định (a) nếu thời lượng cho phép.
3. **Nhịp 11 chia trên/dưới** (làng ở trên, hệ thống ở dưới) thay cho trái/phải như ds53, ds54: đổi vì chữ 44 px không vừa khung rộng 330. Tâm 540 không đổi. Cần duyệt vì lệch quy ước hình xuyên tập.
4. **Đèn hàng 6 nhịp 9:** script ghi "đèn vàng viền đỏ", mặt sau chỉ cho vàng vài mảng nhỏ. Mặc định: viền đỏ + lòng vàng nhạt đường kính ≤ 40 px; nếu `check-layout` hay mắt người thấy vàng phá luật mặt sau thì bỏ vàng, chỉ viền đỏ + khung đỏ hàng.
5. **Nhắc ds22 (hai mẫu phiếu, nhãn SẮP BỎ) ở nhịp 3a:** phụ, thêm một nhãn chữ và hai hình mà lời đọc không nhắc tới; fact-check F6 đã chấp nhận hình này. Mặc định giữ; bỏ nếu 3a chật (đã ghi trong cắt dự phòng).
6. **Biển "Đóng chợ" nhịp 3b có chữ trên biển** (chữ biến, tiếng Việt) hay biển hình thuần (rào chắn)? Mặc định có chữ "Đóng chợ" 52 px theo script ("tấm biển 'Đóng chợ' bị gạch chéo").
7. **Thời lượng:** ước ≈ 84 s, có thể 86–88 s; thu VO xong mới biết. Cần nghe nhịp 7 (từ tiếng Anh) và nhịp 9.

## Metadata đăng bài (nháp)
- Tiêu đề: Đổi mẫu sổ khi chợ đang mở
- Mô tả: Muốn đổi cấu trúc dữ liệu (ví dụ tách một ô thành hai) khi hệ thống vẫn phải chạy, thường phải đổi từng bước nhỏ (zero-downtime schema migration). Cách hay gặp là expand rồi contract (còn gọi parallel change): thêm cấu trúc mới trước, ghi cả hai nơi, chép dần dữ liệu cũ (backfill), chuyển sang đọc cấu trúc mới, ngừng ghi cái cũ, bỏ cấu trúc cũ sau cùng. Tên gọi và số bước khác nhau theo nguồn; trình tự chi tiết dựa chủ yếu vào nguồn hạng B, đây không phải một chuẩn. Các bước trước cần tương thích ngược để bản chương trình cũ và mới cùng chạy được; riêng bước bỏ cuối chỉ làm khi bản cũ đã hết. Cái giá: nhiều bước, kéo dài, phải giữ hai cấu trúc một thời gian; bỏ dở bước cuối có thể tệ hơn lúc đầu; bỏ cấu trúc cũ rất khó quay lại. Khác với truyện: trong cơ sở dữ liệu thật, có lệnh đổi cấu trúc phải khoá hoặc chép lại cả bảng, tuỳ lệnh, tuỳ hệ thống (ví dụ PostgreSQL; thêm cột có DEFAULT không-volatile không chép lại bảng, từ PostgreSQL 11 trở lên). Truyện làng chỉ là minh hoạ.
  Nguồn: PostgreSQL 18, ALTER TABLE: https://www.postgresql.org/docs/18/sql-altertable.html · PostgreSQL 18, Explicit Locking: https://www.postgresql.org/docs/18/explicit-locking.html · PostgreSQL, Release 11 (ADD COLUMN có DEFAULT không chép lại bảng): https://www.postgresql.org/docs/release/11.0/ · AWS Well-Architected DevOps Guidance, DL.ADS.5 (tương thích ngược cho dữ liệu và lược đồ): https://docs.aws.amazon.com/wellarchitected/latest/devops-guidance/dl.ads.5-ensure-backwards-compatibility-for-data-store-and-schema-changes.html · OpenStack Glance, Writing Database Migrations for Zero-Downtime Upgrades (expand, migrate, contract): https://docs.openstack.org/glance/latest/contributor/database_migrations.html · Martin Fowler, Parallel Change (hạng B, bổ trợ): https://martinfowler.com/bliki/ParallelChange.html · Tim Wellhausen, Expand and Contract (hạng B, bổ trợ): https://tim-wellhausen.de/papers/ExpandAndContract/ExpandAndContract.html
  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
- Hashtag: #DinhSinh #SchemaMigration #ExpandContract #KienTrucHeThong #CoSoDuLieu

Mô tả và hashtag là nháp; `publisher-prep` làm `publish.md` đầy đủ (nguồn hạng A đặt trước, ghim S1 bản `/docs/18/` không dùng `/docs/current/`, nhãn AI, bản rút gọn khi caption bị giới hạn ký tự vẫn giữ **ít nhất một link hạng A**, theo `season-2.md` §2.2). Không nêu "N bước", không gọi là chuẩn, không nâng S12 từ khuyến nghị thành bắt buộc. S3 (MySQL) trả 403 với curl, mở bằng trình duyệt hoặc Wayback; không dựa vào S3 cho link caption (H5). Không nêu tên công ty hay sản phẩm trên video; tên PostgreSQL chỉ ở dòng nhỏ nhịp 11 và danh sách nguồn.
