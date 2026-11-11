# Storyboard — Họp làng không tìm người để phạt

Lemo Opuscar · tranh Đông Hồ · 1080×1920 · 24 fps (ngoại lệ Lemo, `docs/04`). Chưa có VO: `assets/audio/vo.vi/vo.json` chưa tồn tại (kiểm 2026-11-11), nên **mọi mốc thời gian dưới đây là ước lượng**. Cách ước: số âm tiết từng nhịp (đếm tay từ cột VO của script v1.2: ≈ 318; lệnh bible §6 trong header ra **323**, nên **số tay chỉ dùng để chia nhịp, không thay số của header**; `blameless postmortem` tính ≈ 5 âm tiết) chia cho tốc độ Thanh Bình ≈ 4,29 âm tiết/s (đo ở ds50, dùng lại ds52–ds58), cộng khoảng nghỉ đọc chữ dự kiến (`tools/extend-pauses.py`). Cột thời gian trong `script.vi.md` (kết ở 81 s + outro) chỉ là giả định. Khi có VO: v1.2 đổi VO nhịp 2 nên **thu lại cả tập** → `build.sh` (extend-pauses → align → prepare) → thay toàn bộ mốc ở đây bằng mốc `vo.json`, rồi chạy `tools/check-sync.py` (cue lệch lời đọc ≤ 0,25 s). Bố cục, tiêu đề, hình chính, phụ đề, outro căn x=540; đo bằng `video/tools/check-layout.mjs` (sai số ≤ 1 px) và xem frame render.

> **Trạng thái:** `script.vi.md` v1.2 (concept xóm), fact-check `passed` vòng 3 ngày 2026-11-11 (0 blocker · 0 major). Lời đọc và chữ trên hình copy từ script v1.2, **không sửa**. Các lưu ý áp vào hình:
> **(1) Nhịp 1 nối ds58 nhịp 12** (bác Thiết đứng giữa, cúi đầu, tay còn cầm quả cân, bốn dân hai bên). ds58 cố ý *không* ai chỉ tay; ds59 là buổi họp **sáng hôm sau**, nên 0,0–0,3 s giữ đúng khung ds58 rồi các mũi tên "chỉ" hiện (0,3–0,8 s). Hai tập khớp nhau: ds58 là khung gốc, ds59 thêm tay chỉ.
> **(2) Nhịp 3: không vẽ đánh đập, không vẽ ai hành hình.** Phạt = cây gậy tre **nằm trên đất** trước chân bác Thiết (F4 fact-check: "như lời phạt", không "dấu phạt").
> **(3) Nhịp 7: "vẫn ghi rõ việc đã làm, không gắn tên lỗi" (F5)** phải hiện trên màn hình để không ai hiểu "blameless = không ghi ai làm gì".
> **(4) Nhịp 9: ⚠ 59.** Tiêu đề giữ đủ chữ "**sửa**" (F2). Ô "cố ý gây hại: xử khác" là ô **tách riêng**, không vẽ cảnh phạt. Phần Engineering (6–11) **không có chữ "hạn"**; "hạn" (đồng hồ cát) chỉ ở nhịp 5 (truyện).
> **(5) Nhịp 11: nhãn "(hạng B)"** của "chia sẻ rộng", "theo dõi" không lên hình (script chỉ có nhãn nội bộ); hình không vẽ như mọi nơi đều làm (VO đã hạ giọng "Ở nơi làm tốt").
> **(6) Nhịp 12 là câu kết/OPINION của series:** không sơ đồ, không dòng nguồn, không chữ "OPINION" trên hình; chỉ cartouche đỏ son + ấn + cảnh sân đình.
> **(7) Không tên hãng/sản phẩm/sự cố thật, không con số** (không số dân, không tỉ lệ, không "tuần/ngày" của hạn). Không chữ Google/NIST/FEMA trên hình.

**Công cụ chính:** Lemo Opuscar (style `dong-ho`, 24 fps theo ngoại lệ `docs/06-tooling.md`). Lý do: tập thuộc series Đình Sinh dựng bằng engine này từ ds01, cần nhân vật cố định (`cast.js`) và nét vẽ làng nhất quán với ds53 (quả cân), ds58 (sân đình đêm, bác Thiết cúi đầu); phần kỹ thuật là sơ đồ biên bản trên mặt sau tờ giấy, không có code. Remotion/Hyperframes không dùng vì làm lệch phong cách series. Mặt trước = tranh in (nhịp 1–5, 12–13); nhịp 6–11 = mặt sau (sơ đồ), tiếng mõ + giấy lật ở nhịp 6, lật về mặt trước ở nhịp 12.

**Phần tử dùng lại:** `cast.js`: `cuBa` (`opt.stroke`, `opt.point`), `cuBaSeated` (ngồi chiếu, nhịp 1, 3, 12), `bacThiet` (+ `bacThietSit` ngồi khoanh tay, nhịp 12), `danNonLa`, `danQuaiThao`, `ongLanh` (`opt.robe:'R'`, `opt.noLedger`, nhịp 10; theo D10 của ds58); `props.js`/`scene.js`/`kit.js`/`print.js`: `paperSlip`, `userI`, `arr`, `block`, `node`, `cell`, `crossI`, `bookI`, mái đình/cột đình/cây đa/chiếu của các tập sân đình, quầy chợ (ds03, ds53, ds56), **đồng hồ cát** (hạn của làng, ds46, ds51), `quaCan` (ds58), bút lông của ds58, cây cầu và đầm xóm Chài nếu ds56/ds57 đã dựng (kiểm lúc dựng). Không dùng anh Tuần, Cam, đội đưa tin, trống, kẻ lạ (tập này không có sự cố nóng). **Nhạc / SFX:** đàn tranh + sáo nền (êm, không trống, không nhạc doạ); gió sân đình, xì xào dân làng (nhịp 1–3); "cạch" khi gậy tre đặt xuống (3c); giấy sột soạt khi liếc quanh giấu tờ (4b–4c); giấy dán lên cột (5b); bút lông (5d, 10b); **mõ + giấy lật (chỉ nhịp 6)**; "tinh" nhẹ khi mỗi hộp sáng ở 7a–c và khi ô tích ở 9, 11d; một nốt đàn tranh ngân ở nhịp 12; nốt sáo thưa ở nhịp 13; giấy lật về mặt trước (nhịp 12). Licence ghi vào `assets/LICENSES.md`. **Giọng đọc:** Thanh Bình (VieNeu-TTS v3 Turbo), nhãn AI theo `docs/04`.

**Quy ước hướng (xuyên tập):** người bị chỉ (bác Thiết) luôn ở **giữa** khung mặt trước (nhịp 1, 3). Từ nhịp 5 người xem thấy **tờ biên bản dán ở cột đình** (giấy lớn, ba ô: *chuyện gì · vì sao · việc sửa*, chỉ biểu tượng, không chữ), nhịp 6–11 là mặt sau của chính tờ đó. Trục dọc ba ô biểu tượng của nhịp 6 (impact → contributing factors → action items) đọc **từ trên xuống**; chuỗi nhân quả ở nhịp 8 đọc **trái → phải**, hàng "đổi người" nằm **dưới** hàng "giấu". Mọi cảnh đối xứng quanh x=540 theo bbox; **không nhịp nào lệch có chủ ý**. Các cảnh không đối xứng (nhịp 4a–b, 5, 13) được bù để bbox cụm hình tâm 540, ghi ở bảng "Phần tử".

## Bài học từ ds54 và ds58 (áp cho mọi nhịp)

| Lỗi từng gặp | Quy tắc cho ds59 |
|---|---|
| Tay người chỉ chạm đầu/vai người khác (ds54 M1) | Nhịp 1 và 3 có nhiều tay chỉ: mỗi **mũi tên/ngón chỉ** cách đầu/nón người khác **≥ 60 px** theo bbox; cụ Bá `opt.point` ở 5e cũng vậy. Đo bằng `tools/extents.mjs` trước khi dựng khung tiếp. Không để thân người chồng lên thân người; chỉ cho người đè lên đồ vật nền. |
| Cảnh chật (M2) | **Ngân sách ≤ 3 phần tử chính mỗi khung** (hàng dân nền tính một phần tử); mỗi phần tử một ô x riêng, khe ≥ 40 px (≥ 60 px giữa hai người). Nhịp 1 và 3 chỉ có bác Thiết + hàng dân + cụ Bá; phương án rút gọn ở nhịp 3 và 5. |
| Chữ trong khung 20–24 px (M3) | Chữ nhỏ nhất **36 px**; nhãn khe ≥ 44 px; tiêu đề ≥ 64 px. Hộp nào không đủ chỗ cho 36 px thì tách dòng hoặc đổi bố cục, không thu chữ. `contributing factors` (20 ký tự mono ≈ 432 px) quyết định bề rộng hộp ở nhịp 6 (≥ 560 px). Tờ biên bản trên cột (mặt trước) **không có chữ**. |
| Đoạn chỉ có tiêu đề, thân trống (M4) | Mọi thời điểm, vùng thân (y 470–1150) có **ít nhất một phần tử chính**; phần tử vào trước hoặc cùng lúc tiêu đề. Mặt sau luôn có tờ mặt trước mờ xuyên qua + khối nhịp trước còn nằm lại. |
| Nhãn thay nhau đặt ở khung tiêu đề | **Khung tiêu đề cố định**: mỗi nhịp một tiêu đề, không đổi chữ trong nhịp. Nhãn thay nhau chỉ ở **khe nhãn** (y 1170–1290, ≤ 2 dòng 44 px) hoặc gắn thẳng vào hình. Với nhịp có on-screen dài (4, 5, 9, 10, 11) *câu chữ của script giữ nguyên, chỉ chia chỗ hiện giữa khung tiêu đề và khe nhãn* (xem ghi chú cuối). |
| Bảng màu chỉ 4 tông | Mặt trước ≥ 5 trong 7 tông (đen, đỏ son, vàng, chàm, giấy, lục, nâu gỉ); mỗi tông không phủ quá ~25% khung. **Nhịp 1–5 và 13 là ban ngày/sáng** (giấy điệp sáng, vàng nhẹ), không cần ngoại lệ trời đêm D6 của ds58. Mặt sau giữ luật mùa 2: **đỏ chỉ ở một điểm nhấn mỗi nhịp**. |
| Hứa hình nhân vật chưa có dáng | Chỉ hứa dáng có trong `cast.js` (đã đối chiếu storyboard ds58). Chỗ script gợi ý dáng chưa có (dân giơ tay chỉ, bác Thiết cúi đầu cầm quả cân, dân ngồi, người viết ngồi) ghi ở "Cần vẽ mới" và "Quyết định cần duyệt" kèm phương án thay. |

**Bảng màu mặt trước (ý định):** đen = nét, mực, bóng; **đỏ son** = khăn bác Thiết, ấn, cartouche câu kết; **vàng** = gỗ cột, chiếu, nắng sớm, quầy; **chàm** = áo, nước ở nhịp 13, mực mặt sau; **giấy trắng** = mặt, tờ biên bản, ô sáng; **lục** (chàm+vàng) = tán cây đa, lá; **nâu gỉ** (đỏ+vàng) = thúng, quầy cũ, gậy tre.

## Beats

Cột "Ước" = thời điểm bắt đầu nhịp trong **bản dựng dự kiến** (đã gồm nghỉ đọc chữ). "Nghỉ" = khoảng nghỉ chèn **sau** nhịp, lời nói giữ nguyên. Ước tổng: VO ≈ 73,8 s + nghỉ chèn ≈ 8,2 s + outro 3,3 s + đuôi 0,5 s → **≈ 86 s** (trong 70–90 s của bible; nếu Thanh Bình chậm hơn 8% thì ≈ 92 s, vượt trần: khi đó **cắt nghỉ chứ không cắt chữ đang đọc**; nhịp 5, 7, 9, 11 dày ≈ 255/phút). Nhịp > 6 s tách thành các phần a, b, c, …; mỗi phần một ý hình, khớp một câu VO. Mốc "phần" tính tương đối từ đầu nhịp.

| Nhịp | Ước | Nghỉ | Lời đọc | Chữ trên hình (khung tiêu đề / khe nhãn) | Hình và hành động |
|---|---:|---:|---|---|---|
| 1 (hook) | 0,0 | +0,3 | Cả làng chỉ vào bác Thiết. Chưa ai hỏi: vì sao chuyện này xảy ra được? | Tiêu đề: **Cả làng chỉ một người · chưa ai hỏi "vì sao"** (2 dòng, 64 px) | **Bản in sáng** (giấy điệp sáng, nắng vàng nhẹ), sân đình, nhìn ngang. **Khớp ds58 nhịp 12**: `bacThiet` (s≈.78, dir=+1) giữa tâm 540, **cúi đầu** (`opt.bow`, D2), **tay còn cầm quả cân** (ở tay gần, buông thấp), không búa; bốn dân hai bên (`danNonLa` ×2 trái, `danQuaiThao` ×2 phải, s≈.5, mặt vào giữa, khe ≥ 60 px, bbox ≈ x 200–880, y 800–1130). **Nền:** `cuBaSeated` (s≈.55) ngồi trên chiếu giữa-sau, tâm 540, y 480–720 (vuốt râu `opt.stroke`), cách đầu bác Thiết ≥ 60 px. Ba phần tử chính: bác Thiết, hàng dân, cụ Bá. **1a** (0–1,4 s, "Cả làng chỉ vào bác Thiết"): 0,0–0,3 s đúng khung ds58 (không ai chỉ); 0,3–0,8 s **bốn mũi tên nét đen mảnh** (hoặc ngón chỉ nếu D11 được duyệt) hiện lần lượt từ bốn dân hướng vào bác, không mũi tên nào chéo nhau, đầu mũi tên cách đầu bác ≥ 60 px. **1b** (1,4–3,7 s, "Chưa ai hỏi: vì sao…"): giữ nguyên nhóm, máy đẩy chậm vào giữa (≤ 4%); cụ Bá nhìn xuống, tay vuốt râu; **không** dấu hỏi vẽ trên hình (chữ biến ở tiêu đề). Quả cân là hình nối ds53/ds58. |
| 2 | 4,0 | +0,3 | Làng giờ có năm xóm. Sáng sau đêm chợ rối, cả làng họp ở sân đình. | Cartouche: **Đình Sinh · năm xóm** (y 290–440, tâm 540) · khe nhãn (2b): *sáng sau đêm rối* | *In lại cùng bản khắc (alternate impressions).* **2a** (0–1,2 s, "Làng giờ có năm xóm"): nhìn từ trên cao, **năm cụm mái nhà nhỏ** rải quanh sân đình (đúng hình 2a của ds58: không chữ, không số, không người); sân đình ở giữa. **2b** (1,2–3,7 s, "Sáng sau đêm chợ rối, cả làng họp ở sân đình"): zoom xuống **sân đình**: mái đình giữa-sau, **cây đa** (tán lục) bên trái, dân (nhỏ, cụm) từ các ngả tụ vào giữa sân; xa phía phải, chỉ **vài thúng nghiêng ở rìa chợ** (dấu vết đêm qua, không vẽ nguyên nhân, không trống, không hàng ùn). Hai khung, mỗi khung ≤ 3 phần tử; bbox 2b tâm 540 (cây đa trái bù thúng+dân phải). |
| 3 | 8,0 | +0,5 | Họp để tìm người có lỗi. Bác Thiết đổi quả cân bị trách trước cả làng. Bác nhận lỗi, chịu phạt. Cả làng hả giận. | Tiêu đề: **Họp để tìm người có lỗi** (2 dòng) · khe nhãn (3c): *bác Thiết: nhận lỗi, chịu phạt* | Cùng sân đình sáng. **3a** (0–1,4 s, "Họp để tìm người có lỗi"): **vòng người** (`danNonLa` ×2 trái, `danQuaiThao` ×2 phải, s≈.55) đứng chừa **khoảng trống ở giữa**, mặt vào giữa; mũi tên "tìm" (nét đen, chỉ vào khoảng trống); `cuBaSeated` nền (như nhịp 1). **3b** (1,4–3,7 s, "Bác Thiết đổi quả cân bị trách trước cả làng"): `bacThiet` bước vào giữa vòng (tâm 540), **quả cân đặt trên một khay/chiếu nhỏ trước chân bác** (đồ vật rõ ràng), bốn mũi tên đen từ bốn dân vào bác (như nhịp 1, mỗi người một mũi). **3c** (3,7–5,8 s, "Bác nhận lỗi, chịu phạt. Cả làng hả giận"): bác Thiết **cúi đầu** (`opt.bow`), **cây gậy tre nằm trên đất** trước chân bác (hiện bằng "cạch"), **không ai cầm gậy, không ai giơ tay**; dân **gật gù** (đầu nhún 8 fps); cụ Bá nền **lặng**, tay dừng vuốt râu. Không vẽ đánh đập, không máu, không ai bị trói. Ba phần tử chính: bác Thiết + gậy, hàng dân, cụ Bá nền. |
| 4 | 14,3 | +0,5 | Tháng sau, một người khác thấy lệ cân sai. Anh lặng lẽ sửa, không nói ai. Rồi ai cũng giấu. | Tiêu đề: **Tháng sau: thấy sai** / **lặng lẽ sửa · không nói** (2 dòng) · khe nhãn (4c): *lần sau: **ai cũng giấu*** | *In lại cùng bản khắc: **chợ ban ngày**, quầy cân.* Người thợ là **dân làng không tên** (`danNonLa`, s≈.8, **không phải bác Thiết**, không khăn đỏ). **4a** (0–2,1 s, "…một người khác thấy lệ cân sai"): quầy cân ở giữa (tâm 540), người thợ bên trái quầy nhìn **quả cân**; trên cột quầy **tờ lệ cũ** (giấy ố, vài dòng kẻ biểu tượng, không chữ) ở giữa-trên, to rõ; ba phần tử: thợ, quầy+quả cân, tờ lệ. **4b** (2,1–3,7 s, "Anh lặng lẽ sửa, không nói ai"): thợ chỉnh quả cân, **quay đầu liếc hai bên** (dir +1 → −1 → +1, 8 fps), rồi **tờ ghi nhỏ trượt vào áo** (prop `paperSlip` chồng lên ngực, rồi biến mất sau áo; D12). **4c** (3,7–4,7 s, "Rồi ai cũng giấu"): lùi xa: **ba quầy** cạnh nhau, mỗi quầy một thợ (bóng s≈.4) cùng giấu tờ vào áo; **tờ lệ cũ vẫn nguyên ở cột giữa** (không ai gỡ, không ai nói). Đối xứng: hai quầy hai bên, quầy giữa có tờ lệ. |
| 5 | 19,5 | +1,0 | Cụ Bá đổi cách họp. Hỏi: chuyện gì xảy ra, và vì sao cách làm của làng để nó xảy ra được. Mỗi việc sửa có một người nhận và hạn. Cụ nhớ nhắc. Không ghi để phạt. Giá: tốn một buổi, họp cả khi chuyện đã yên. | Tiêu đề: **Đổi cách họp** (1 dòng) · khe nhãn lần lượt (cùng chữ script, chia theo VO): 5b *chuyện gì xảy ra* → 5c *vì sao cách làm để nó xảy ra* → 5d *mỗi việc sửa: **một người nhận + hạn*** → 5e *không ghi để phạt* → 5f ***Giá: tốn một buổi, họp cả khi đã yên*** | **Nhịp dày (51 âm tiết, 257/phút), 6 phần.** Sân đình sáng, vòng người **ngồi/đứng cùng vòng**, bác Thiết đứng trong vòng (không bị chỉ nữa). **5a** (0–1,2 s, "Cụ Bá đổi cách họp"): `cuBa` (s≈.85, dir=+1, `opt.stroke`) đứng giữa sân, tâm 540; vòng dân đứng (mặt vào giữa, **tay buông, không mũi tên chỉ**); cột đình ở sau. **5b** (1,2–2,4 s, "Hỏi: chuyện gì xảy ra"): **tờ giấy lớn dán lên cột đình** (w≈520, tâm 540, y 480–1000; giấy dó, ba ô xếp dọc, mỗi ô ≈160 px): ô 1 sáng, biểu tượng **quả cân + sạp chợ**; hai ô dưới trống. **5c** (2,4–5,4 s, "…vì sao cách làm của làng để nó xảy ra được"): ô 2 sáng: biểu tượng **tờ lệ cũ + quả cân không ai kiểm** (như 4a), mũi tên nhỏ từ ô 2 chỉ về ô 1; cụ Bá `opt.point` chỉ ô 2, tay cách tờ giấy ≥ 60 px. **5d** (5,4–7,7 s, "Mỗi việc sửa có một người nhận và hạn"): ô 3 sáng: **biểu tượng người** (`userI`) + **đồng hồ cát nhỏ** bên cạnh (hạn của làng, không con số, như ds46/ds51); đồng hồ chảy. **5e** (7,7–9,5 s, "Cụ nhớ nhắc. Không ghi để phạt"): cụ Bá quay lại, tay vuốt râu rồi chỉ ô 3 (nhắc); **cây gậy tre biểu tượng nhỏ nét đứt** bên cạnh tờ giấy bị **gạch chéo đen dày** (không đỏ), nằm ngoài tờ. **5f** (9,5–11,9 s, "Giá: tốn một buổi, họp cả khi chuyện đã yên"): cảnh mở rộng: **chợ phía sau bình thường** (quầy, người qua lại, mờ), còn **sân đình vẫn họp**: vòng người quanh tờ giấy, **đồng hồ cát nhỏ** trên cột; không vẽ "một buổi" bằng con số. Phương án rút gọn nếu QA thấy dày: gộp 5b+5c thành một khung (hai ô sáng liên tiếp 0,6 s), bỏ mũi tên nhỏ nối ô 2→1. |
| 6 | 32,4 | +1,0 | *(tiếng mõ)* Trong hệ thống, đây là **blameless postmortem**: biên bản sau sự cố, không buộc tội người nào. | Tiêu đề: **BLAMELESS POSTMORTEM** (ô đỏ, 2 dòng, điểm nhấn đỏ duy nhất của nhịp) · dòng dưới: *biên bản sau sự cố* · ba hộp: `impact` · `contributing factors` · `action items` | Tiếng mõ (0,4 s), tờ giấy lật sang **mặt sau** (giấy dó; tờ trước mờ xuyên qua rất nhẹ: **tờ biên bản trên cột** thu nhỏ). Xem sơ đồ nhịp 6. **6a** (mõ 0,4 s). **6b** (0,4–3,0 s, "…blameless postmortem"): ô đỏ ở khung tiêu đề; dòng *biên bản sau sự cố* y 450–500 hiện **ngay khi VO đọc "biên bản"** (6c); **khung ba hộp mực chàm rỗng** (x 180–900, y 530–1090) đã đứng sẵn (M4). **6c** (3,0–5,5 s + nghỉ 1,0 s, "biên bản sau sự cố, không buộc tội người nào"): trong từng hộp lần lượt hiện **biểu tượng** (trái) + tên mono (≥ 36 px): `impact` (biểu tượng **chợ rối**: thúng nghiêng), `contributing factors` (**quả cân + tờ lệ cũ**), `action items` (**tên người + đồng hồ cát**). Chữ giữ ≥ 3,3 s tổng. Không chữ "buộc tội" trên hình (chỉ VO). |
| 7 | 38,9 | +1,2 | Biên bản ghi tác động, các yếu tố góp phần, và việc cần sửa. Hỏi vì sao hệ thống để lỗi xảy ra được, không hỏi ai gây ra. | Tiêu đề: **BLAMELESS POSTMORTEM** (ô đỏ giữ từ nhịp 6, đỏ duy nhất) · hai ô: **Hỏi:** vì sao cách làm để lỗi xảy ra? · **không hỏi:** ai gây ra? · khe nhãn: 7a–c *giả định mọi người có thiện chí, làm đúng với thông tin họ có* → 7d–e *vẫn ghi rõ việc đã làm, không gắn tên lỗi* | Giữ ba hộp nhịp 6. **7a** (0–1,2 s, "Biên bản ghi tác động"): hộp `impact` **sáng** (nét dày + "tinh"). **7b** (1,2–2,4 s, "các yếu tố góp phần"): `contributing factors` sáng. **7c** (2,4–3,6 s, "và việc cần sửa"): `action items` sáng; mỗi hộp sáng ≈ 1,2 s, **không viền đôi, không số**. Khe nhãn: dòng *giả định…* hiện từ 7a, giữ tới 4,2 s (gồm 0,6 s sang 7d; 16 từ ≈ 4,8 s, nên nghỉ nhịp 7 kéo +1,2 s). **7d** (3,6–5,9 s, "Hỏi vì sao hệ thống để lỗi xảy ra được"): ba hộp thu nhỏ lên thành **một hàng biểu tượng** (y 530–600, 90 px) hoặc mờ; thân là **hai ô cạnh nhau đối xứng quanh 540**: trái x 180–510 ô "ai?" (biểu tượng **ngón tay chỉ**), phải x 570–900 ô "vì sao?" (**tờ lệ cũ + quả cân**), **viền xanh** khi VO nói "vì sao…". Chữ: ô phải *Hỏi:* vì sao cách làm để lỗi xảy ra?; ô trái *không hỏi:* ai gây ra? (36 px, 3 dòng trong ô 330 px). **7e** (5,9–7,0 s, "không hỏi ai gây ra"): ô "ai?" bị **gạch nhẹ** (nét đen mảnh, không đỏ); khe nhãn đổi sang dòng *vẫn ghi rõ việc đã làm, không gắn tên lỗi*, giữ ≥ 3,3 s (gồm nghỉ 1,2 s). |
| 8 | 47,1 | +0,6 | Vì sao? Đổ lỗi dễ làm người ta giấu vấn đề. Mà đổi một người thì cách làm vẫn y nguyên, lỗi dễ lặp lại. | Tiêu đề: **Đổ lỗi → dễ giấu vấn đề** (2 dòng, 64 px) · khe nhãn (8b): *đổi một người → cách làm vẫn y nguyên → **lỗi dễ lặp lại*** | Xem sơ đồ nhịp 8. **8a** (0–2,6 s, "Vì sao? Đổ lỗi dễ làm người ta giấu vấn đề"): hàng trên (y 560–800), ba ô x 180–900 (mỗi ô 200×240, khe 60): **ngón chỉ → người thợ (biểu tượng, như nhịp 4) → tờ ghi chìm vào áo**; mũi tên đen nối, chỉ trái → phải. **8b** (2,6–5,8 s, "Mà đổi một người thì cách làm vẫn y nguyên, lỗi dễ lặp lại"): hàng dưới (y 860–1100) hiện: ô 1 **người mới** (`userI`, thay bác Thiết, ô cũ nét đứt), ô 2 **tờ lệ cũ + quả cân nguyên vẹn** (đậm hơn, nét dày), ô 3 **thúng nghiêng** (biểu tượng chợ rối, như nhịp 6); **mũi tên cong** từ ô 3 quay lại ô 2 (lặp). Hàng trên mờ đi nhưng còn nằm lại (M4). Đỏ ở nhịp 8: không (điểm nhấn đỏ nhịp 8 là mũi tên cong ô 3). Không số, không "luôn", không "chắc chắn". |
| 9 | 53,5 | +0,8 | Nhưng không đổ lỗi không có nghĩa là không ai chịu trách nhiệm sửa. Mỗi việc sửa có một chủ, có ưu tiên, và được theo dõi đến khi xong. | Tiêu đề: **Không đổ lỗi ≠ không ai chịu trách nhiệm sửa** (3 dòng, y 290–470) · khe nhãn (9b–d): *mỗi việc sửa: `owner` + `priority` + theo dõi đến khi xong* · ô riêng (9d): *cố ý gây hại: chuyện khác* | Xem sơ đồ nhịp 9. Thân từ y 540 (do tiêu đề 3 dòng, D9'). **9a** (0–3,3 s, "Nhưng không đổ lỗi … trách nhiệm sửa"): **ba hàng việc sửa** (x 180–900, mỗi hàng h 130, khe 20, y 540–1000): mỗi hàng 3 ô: ô trái **người nhận** (`userI`), ô giữa **mức ưu tiên** (thanh nhỏ/lớn), ô phải **ô tích** (vuông trống); ba hàng cùng hiện lần lượt 0,4 s. **9b** (3,3–4,7 s, "Mỗi việc sửa có một chủ"): cột người nhận sáng; khe nhãn hiện cả dòng `owner` + `priority` + theo dõi…. **9c** (4,7–5,4 s, "có ưu tiên"): cột ưu tiên sáng. **9d** (5,4–7,3 s + nghỉ 0,8 s, "và được theo dõi đến khi xong"): cột ô tích sáng, **một hàng tích** ("tinh"), hai hàng chưa; **ô riêng** y 1040–1130 (tách bằng nét đứt, w 720): biểu tượng nhỏ + *cố ý gây hại: chuyện khác* (36 px), **không vẽ cảnh phạt**. Điểm nhấn đỏ: viền ô tích đã tích (hàng 1). |
| 10 | 61,6 | +0,6 | Cái giá: tốn thời gian, và phải viết cả khi sự cố đã yên. | Tiêu đề: **Giá: tốn thời gian** (1 dòng) · khe nhãn (10b): *viết cả khi đã yên* | Quay về bản sáng (alternate impressions, mặt sau vẫn còn tờ mờ). **10a** (0–1,2 s, "Cái giá: tốn thời gian"): ở giữa **đồng hồ cát** to (w≈200, tâm 540, y 480–760), cát chảy (cạnh **ngăn** tờ biên bản dày thêm); **10b** (1,2–3,3 s, "…và phải viết cả khi sự cố đã yên"): `ongLanh` (áo đỏ, `opt.noLedger`, s≈.75, dir=+1) **ngồi/đứng viết** (bút lông, như ds58 4e1) bên **chồng biên bản dày thêm** ở giữa-dưới (y 800–1130); nền xa mờ: **chợ đã bình thường** (người qua lại, quầy mở). Ba phần tử: đồng hồ cát, chồng biên bản + người viết, nền chợ. Nếu bbox lệch, bù đồng hồ cát. |
| 11 | 65,5 | +0,6 | Khác với làng ở chỗ: không nhờ trí nhớ ai. Ở nơi làm tốt, biên bản được ghi lại, chia sẻ rộng, và việc sửa được theo dõi đến khi xong. | Tiêu đề: **Khác với làng:** (1 dòng) · khe nhãn lần lượt: 11b *không nhờ trí nhớ* → 11c *biên bản **ghi lại, chia sẻ rộng*** → 11d *việc sửa **theo dõi đến khi xong*** | Mặt sau, chia đôi **đối xứng quanh 540**: trái x 180–510, phải x 570–900 (y 480–1100), vạch giữa x=540. **11a** (0–1,2 s, "Khác với làng ở chỗ"): hai khung viền hiện. **11b** (1,2–2,4 s, "không nhờ trí nhớ ai"): khung **trái (mặt trước mờ)**: `cuBa` nhỏ (s≈.4, `opt.point`) trước **ba ô việc sửa** (thu nhỏ từ nhịp 9); hai ô sáng, **một ô nhạt** (bị quên, cụ Bá chưa chỉ tới); cụ Bá một mình. **11c** (2,4–5,2 s, "Ở nơi làm tốt, biên bản được ghi lại, chia sẻ rộng"): khung **phải (sơ đồ)**: **sạp ở sân đình** (mái nhỏ) có **chồng biên bản** xếp trên (hình biên bản nhỏ, không chữ), **ba biểu tượng người** (`userI`) mỗi người **một tờ đang mở** (đọc). **11d** (5,2–7,2 s + nghỉ 0,6 s, "và việc sửa được theo dõi đến khi xong"): khung phải thêm **bảng ba hàng ô trạng thái** y 900–1090 (mỗi hàng: tên người + ô); ô **đổi dần từ trống sang tích** từng hàng ("tinh"). Khung trái mờ giữ nguyên. Không chữ "chia sẻ sớm" (S6), không "mọi tổ chức". Điểm nhấn đỏ: viền khung phải (đỏ mảnh). |
| 12 | 73,3 | +0,5 | Phạt một người thì lần sau cả làng giấu. Sửa cách làm thì lần sau cả làng kể. | Cartouche đỏ son: *"Phạt một người thì lần sau cả làng giấu. Sửa cách làm thì lần sau cả làng kể."* (3 dòng, y 290–470) | Lật về mặt trước (giấy lật + một nốt đàn tranh). **Bản sáng, sân đình.** Ở giữa, trên chiếu: **tờ biên bản** (tờ giấy lớn trải trên chiếu, tâm 540, y 880–1100). Quanh tờ: `bacThietSit` bên trái (ngồi, **cùng nói chuyện**, mặt hướng vào giữa), `danNonLa` bên phải (đứng cúi nhìn tờ, tay buông; cast chưa có dáng ngồi cho dân: D3) — hai bên bù để bbox tâm 540; `cuBaSeated` ở giữa-sau, vuốt râu, tâm 540, y 560–800. **Con ấn đỏ** góc tranh (in sau cartouche, không chữ). Không sơ đồ, không dòng nguồn, không khung đo, không chữ "OPINION". Cartouche giữ ≥ 3,2 s (VO 4,4 + 0,5 nghỉ, chữ 3 dòng). |
| 13 (teaser) | 78,2 | +0,3 | Nhưng rồi… chờ có chuyện mới học thì đắt. Sao không tự tạo chuyện nhỏ? | Plaque: dòng nhỏ **Tập sau:** (44 px) trên tiêu đề **Cố tình đóng cây cầu một khắc** (2 dòng, 64 px; plaque y 290–510, D9 của ds58) | *In lại cùng bản khắc: **buổi sáng** (giấy điệp sáng), cây cầu sang xóm Chài.* **Chưa vẽ cảnh đóng cầu** (để ds60 tự mở). `cuBa` (s≈.8, dir=+1) đứng **đầu cầu** nhìn xuống nước, tay vuốt râu (`opt.stroke`); **cây cầu gỗ** (hơi cũ) bắc qua đầm/nước, **xa phía bên kia vài mái nhà xóm Chài**. Ba phần tử: cầu, cụ Bá, xóm Chài. Bù bbox: cụ Bá bên trái (x≈370), cầu kéo qua giữa, mái nhà bên phải; tâm cụm 540. Sáo một nốt, đàn tranh nhỏ. Khe nhãn trống. |
| 14 (outro) | 82,0 | 0 | Follow kênh và ấn thích để không bỏ lỡ video mới! | `disclaimer_fiction`: Làng Đình Sinh là làng hư cấu · `disclaimer_tts`: Giọng đọc được tạo bằng TTS | Giấy trống, con ấn đỏ giữa khung, hai dòng tuyên bố trong cartouche; phụ đề lời kêu gọi (đúng `series/dinh-sinh/outro.vi.txt`, ghép tự động bởi `render.py`, `kind:"outro"`). Kết ≈ 86 s (đã gồm đuôi 0,5 s). |

## Phần tử trên màn hình, vùng, chống chồng (theo nhịp)

Quy ước vùng (khớp ds52–ds58, nằm trong safe zone `docs/04`: trên > 250 px, dưới < 1470 px, lề 180–900 đối xứng quanh 540): **khung tiêu đề/cartouche y 290–440** (tối đa 2 dòng 64 px; nhịp 9 và 12 tối đa 3 dòng, y 290–470; plaque nhịp 13 y 290–510); **cụm hình chính y 470–1150** (trục x=540, cụm ≤ x 900; nhịp 9 và 13 thân từ y 540–560); **khe nhãn y 1170–1290** (≤ 2 dòng 44 px); phụ đề y≈1310–1430. Mọi cụm tâm 540 theo bbox, đo bằng `check-layout`. Toạ độ x dưới đây là chỉ dẫn; dùng `main.js dxFor` để bbox tâm 540.

| Nhịp | Phần tử chính (tối đa 3) | Chia vùng (chỉ dẫn) |
|---|---|---|
| 1 | tiêu đề; bác Thiết (giữa); hàng 4 dân; cụ Bá chiếu (nền) | cụ Bá tâm 540 y 480–720; bác Thiết tâm 540 y 760–1130; dân x≈220/330 và 750/860, chân y≈1130; mũi tên cách đầu bác ≥ 60 px |
| 2 | cartouche; 2a năm mái + sân; 2b sân đình + cây đa + dân + thúng nghiêng | cartouche y 290–440; cảnh y 560–1130; 2b cây đa trái, thúng phải, bù để tâm 540; khe nhãn y 1170–1290 |
| 3 | tiêu đề; 3a vòng dân + cụ Bá nền; 3b bác Thiết + khay quả cân + 4 mũi tên + dân; 3c bác Thiết + gậy + dân + cụ Bá nền | bác Thiết tâm 540; gậy nằm y≈1120; dân x≈220–860; cụ Bá y 480–720; khe nhãn (3c) y 1170–1290 |
| 4 | tiêu đề; 4a thợ + quầy + tờ lệ; 4b thợ + quả cân + tờ ghi; 4c ba quầy + tờ lệ | 4a thợ x≈360, quầy x=540, tờ lệ x=540 (y 540–700); 4c quầy x≈280/540/800, tờ lệ giữa, bbox tâm 540 |
| 5 | tiêu đề; 5a cụ Bá + vòng dân; 5b–e tờ giấy ba ô + cụ Bá; 5f vòng họp + chợ nền | tờ giấy w 520 x 280–800 y 480–1000; cụ Bá x≈250 (trái), bù bằng anh thợ/dân x≈830 (phải); khe nhãn y 1170–1290 |
| 6 | ô đỏ; dòng phụ; ba hộp | ô đỏ y 290–440; dòng phụ y 450–500; hộp x 180–900, y 530–690 / 710–870 / 890–1050 (mỗi hộp 160) |
| 7 | ô đỏ; ba hộp (7a–c); hai ô (7d–e) | hai ô x 180–510 / 570–900, y 560–1100; khe nhãn y 1170–1290 |
| 8 | tiêu đề; hàng trên (ngón, thợ, tờ); hàng dưới (người mới, lệ+cân, thúng) | hàng trên y 560–800, hàng dưới y 860–1100; ô 200×240, khe 60, x 180–900; khe nhãn y 1170–1290 |
| 9 | tiêu đề 3 dòng; ba hàng việc sửa; ô riêng | hàng y 540–1000 (h 130, khe 20); ô riêng y 1040–1130; khe nhãn y 1170–1290 |
| 10 | tiêu đề; đồng hồ cát; chồng biên bản + ông Lành; nền chợ | đồng hồ cát tâm 540 y 480–760; chồng + người viết y 800–1130; khe nhãn y 1170–1290 |
| 11 | tiêu đề; khung trái (cụ Bá + 3 ô); khung phải (sạp + 3 người + bảng trạng thái) | trái x 180–510, phải x 570–900, y 480–1100, vạch x=540; khe nhãn y 1170–1290 |
| 12 | cartouche; cụ Bá chiếu; tờ biên bản; bác Thiết ngồi + dân | cartouche y 290–470; cụ Bá y 560–800; tờ y 880–1100; người x≈300 / 780 |
| 13 | plaque; cầu; cụ Bá; mái xóm Chài | plaque y 290–510; cầu y 700–1000; cụ Bá x≈370; mái xóm x≈720–860; bbox tâm 540 |
| 14 | giấy, ấn, 2 tuyên bố, phụ đề | cartouche tâm 540; phụ đề y≈1310 |

## Sơ đồ kỹ thuật cần dựng (trục x=540)

Nhịp 1 / 3 (người bị chỉ, bbox tâm 540):

```
              cụ Bá (ngồi chiếu, vuốt râu)           x=540, y 480-720
                    ↓ (khe ≥ 60)
   dân   dân  →→   bác Thiết (cúi đầu, quả cân)   ←←  dân   dân     x≈220-860, y 760-1130
   mũi tên đen mảnh, mỗi dân một mũi, không cắt nhau, cách đầu bác ≥ 60 px
   3c: gậy tre nằm trên đất trước chân bác (không ai cầm)
```

Nhịp 5, tờ biên bản trên cột (chỉ biểu tượng, không chữ):

```
         cụ Bá (x≈250)         ┃ cột đình
                               ┃  ┌──────────────────────────────┐ y 480-640
                               ┃  │ [quả cân + sạp]  chuyện gì   │ ô 1
                               ┃  ├──────────────────────────────┤ y 660-820
                               ┃  │ [lệ cũ + quả cân]  vì sao    │ ô 2
                               ┃  ├──────────────────────────────┤ y 840-1000
                               ┃  │ [người] [đồng hồ cát]  sửa   │ ô 3
                               ┃  └──────────────────────────────┘ tâm x=540, w 520
   khe nhãn: chuyện gì xảy ra · vì sao cách làm để nó xảy ra · mỗi việc sửa: một người nhận + hạn
```

Nhịp 6, blameless postmortem + ba mục (mặt sau):

```
      [ BLAMELESS     ]  ô đỏ, y 290-440
      [ POSTMORTEM    ]
      biên bản sau sự cố                                   (44 px, y 450-500)
  ┌──────────────────────────────────────────────────────┐ x 180-900
  │ [chợ rối]        impact                              │ y 530-690
  ├──────────────────────────────────────────────────────┤
  │ [quả cân+lệ cũ] contributing factors                 │ y 710-870
  ├──────────────────────────────────────────────────────┤
  │ [tên + đồng hồ cát] action items                     │ y 890-1050
  └──────────────────────────────────────────────────────┘
```

Nhịp 7, hỏi vì sao không hỏi ai:

```
  [ BLAMELESS POSTMORTEM ] ô đỏ (giữ từ nhịp 6)
   7a-c: ba hộp nhịp 6 sáng lần lượt (impact → contributing factors → action items)
   7d-e (đối xứng quanh 540):
   x 180-510                │ x 570-900
   ┌───────────────┐        │  ┌───────────────┐
   │ [ngón chỉ]    │        │  │ [lệ cũ + cân] │ viền xanh
   │ không hỏi:    │        │  │ Hỏi: vì sao   │
   │ ai gây ra?    │ (gạch) │  │ cách làm để   │
   └───────────────┘        │  │ lỗi xảy ra?   │
                                └───────────────┘
   khe nhãn: giả định mọi người có thiện chí, làm đúng với thông tin họ có
          →  vẫn ghi rõ việc đã làm, không gắn tên lỗi
```

Nhịp 8, đổ lỗi và đổi người:

```
  Đổ lỗi → dễ giấu vấn đề
  hàng trên:  [ngón chỉ] ──▶ [người thợ] ──▶ [tờ ghi chìm vào áo]   y 560-800
  hàng dưới:  [người mới] ┄ [lệ cũ + cân (nguyên)] ◀──╮
                                         ╰──▶ [thúng nghiêng] ──╯     y 860-1100
  khe nhãn: đổi một người → cách làm vẫn y nguyên → lỗi dễ lặp lại
```

Nhịp 9, ba việc sửa:

```
  Không đổ lỗi ≠ không ai chịu trách nhiệm sửa      (3 dòng)
  ┌────────┬─────────┬─────┐
  │ [người]│ [ưu tiên]│ [✓] │  hàng 1 (đã tích, viền đỏ)   y 540-670
  │ [người]│ [ưu tiên]│ [ ] │  hàng 2                      y 690-820
  │ [người]│ [ưu tiên]│ [ ] │  hàng 3                      y 840-970
  └────────┴─────────┴─────┘
  ┌┄┄ cố ý gây hại: chuyện khác ┄┄┐                         y 1040-1130 (tách riêng, không cảnh phạt)
  khe nhãn: mỗi việc sửa: owner + priority + theo dõi đến khi xong
```

Nhịp 11, chia đôi (đối xứng quanh 540):

```
  Khác với làng:                                          (tiêu đề)
 ┌─ (mặt trước mờ) ──────────┐ │ ┌─ sơ đồ ───────────────────────────┐ y 480-1100
 │ cụ Bá nhỏ chỉ ba ô        │ │ │ sạp + chồng biên bản + 3 người đọc │
 │ [✓] [✓] [nhạt: quên]      │ │ │ ┌─────────────┬────┐              │
 │                           │ │ │ │ tên người   │ ☐→✓│ ×3 hàng     │
 └───────────────────────────┘ │ │ └─────────────┴────┘              │
        x 180-510              540            x 570-900
 khe nhãn: không nhờ trí nhớ → ghi lại, chia sẻ rộng → theo dõi đến khi xong
```

Nhịp 13, teaser (bbox tâm 540):

```
   cụ Bá (x≈370, vuốt râu) ── cây cầu gỗ ───────────▶  mái xóm Chài (xa)   x≈180-900, y 700-1000
   (chưa vẽ cảnh đóng cầu)
```

## Biến chữ (i18n; không chữ nào bake vào hình)

Chữ lên màn hình đều là lớp chữ biến do `main.js` đặt: `t1_title`, `t2_cartouche`, `t2_label`, `t3_title`, `t3_label`, `t4_title`, `t4_label`, `t5_title`, `t5_label_b|c|d|e|f`, `t6_title` (`blameless postmortem`), `t6_sub`, `t6_box_a|b|c` (`impact`, `contributing factors`, `action items`), `t7_ask_not`, `t7_ask_yes`, `t7_label_a`, `t7_label_b`, `t8_title`, `t8_label`, `t9_title`, `t9_label` (+ `owner`, `priority`), `t9_aside`, `t10_title`, `t10_label`, `t11_title`, `t11_label_b|c|d`, `t12_cartouche`, `t13_kicker`, `t13_title`, `disclaimer_fiction`, `disclaimer_tts`. Thuật ngữ tiếng Anh (`blameless postmortem`, `impact`, `contributing factors`, `action items`, `owner`, `priority`) giữ đúng chính tả gốc ở mọi ngôn ngữ. **Tờ biên bản trên cột và các biểu tượng (quả cân, lệ cũ, người, ô tích, đồng hồ cát) không có chữ**, nên không phụ thuộc ngôn ngữ.

## Cảnh mới và cảnh dùng lại so với ds45–58

`video/` của ds58 đã tồn tại (chưa kiểm hết); engine, `cast.js`, `props.js`/`kit.js` lấy từ ds56/ds58. Kiểm lại tên hàm lúc dựng.

| Nhịp | Cảnh | Trạng thái |
|---|---|---|
| 1 | Sân đình sáng, bác Thiết cúi đầu + quả cân, bốn dân, cụ Bá chiếu, mũi tên chỉ | Cast có sẵn; **dáng cúi đầu/quả cân (`opt.bow`, D2 của ds58), `noLetter` (D3 của ds58)**; `cuBaSeated` có sẵn; mũi tên chỉ mới nhỏ (D11) |
| 2 | Năm mái xóm trên cao; sân đình + cây đa + thúng nghiêng | Năm mái dùng lại 2a ds58; cây đa/mái đình **có sẵn**; thúng nghiêng nhỏ có sẵn |
| 3 | Vòng người, khay quả cân, gậy tre nằm đất, dân gật | Mới nhỏ: khay + **gậy tre** (D13), dân gật gù (dịch đầu 8 fps) |
| 4 | Quầy cân + tờ lệ cũ (giấy ố); giấu tờ vào áo; ba quầy | Quầy/quả cân **có sẵn** (ds53, ds56); **tờ lệ cũ**, "giấu tờ" mới (D12) |
| 5 | Tờ giấy lớn ba ô dán cột; đồng hồ cát; gậy tre gạch chéo; chợ nền | Mới: **`tamBienBan`** (ba ô); đồng hồ cát **có sẵn**; cụ Bá `opt.point`/`opt.stroke` **có sẵn** |
| 6–9 | Ba hộp; hai ô; hai hàng chuỗi; ba hàng việc sửa | `block`/`node`/`cell`/`arr`/`userI`/`crossI` **có sẵn**; **hàng bảng việc sửa, biểu tượng ngón chỉ/quả cân thu nhỏ** mới |
| 10 | Đồng hồ cát to + chồng biên bản + ông Lành viết | Có sẵn (ds58 4e1 `ongLanh`, `soGap`); chồng biên bản mới |
| 11 | Chia đôi; cụ Bá nhỏ + ba ô; sạp biên bản + 3 người đọc + bảng trạng thái | Cấu trúc chia đôi dùng lại ds52–ds58; **sạp biên bản, bảng trạng thái** mới |
| 12 | Sân đình sáng, tờ biên bản trên chiếu, cụ Bá chiếu, bác Thiết ngồi + dân | Cast có sẵn (`bacThietSit`, `cuBaSeated`); dân đứng (D3) |
| 13 | Cây cầu + đầm xóm Chài, cụ Bá đầu cầu | Cầu xóm Chài có hay không phụ thuộc ds56/ds57 (kiểm); cụ Bá có sẵn |

**Cast** (mã trong `cast.js`): `cuBa` (5, 11, 13), `cuBaSeated` (1, 3, 12), `bacThiet` (1, 3), `bacThietSit` (12), `danNonLa`/`danQuaiThao` (1, 3, 4, 5, 12), `ongLanh` (10). **Không dùng** anh Tuần, Cam, đội đưa tin, người lạ, chị Lái, ông Sành, bà Tơ (tập này không có sự cố nóng).

## Rủi ro nét vẽ (engine `carve()` không vẽ đoạn đóng của hình kín)

`carve()` không vẽ đoạn từ điểm cuối về điểm đầu: hình cong hở khe nhỏ ở điểm đầu, hình góc cạnh mất cạnh cuối (thường cạnh trái); xem `cast.md`, mùa 2 §2 #3 và ghi chú ds52–ds58. Soát từng mốc, ghi vào `qa.md`.

- **Tờ biên bản trên cột (nhịp 5, 6, 12), tờ lệ cũ (4, 5, 6, 8):** chữ nhật có ba ô; soát cạnh trái của khung, ô và dây treo ở các độ sáng khác nhau.
- **Quả cân, đồng hồ cát, ô tích, tờ ghi nhỏ (1, 3, 4, 5, 9, 10, 11):** hình tròn/cong hoặc chữ nhật nhỏ, dễ hở khe/mất cạnh trái; soát ở kích thước thật.
- **Cột đình, mái đình, quầy, sạp (2, 4, 11, 12):** đa giác lớn; soát cạnh trái.
- **Gậy tre (3, 5):** hình dài, đầu mút dễ cụt; soát cả hai đầu.
- **Ba hộp mặt sau, bảng việc sửa (6–9, 11):** chữ nhật lớn nhiều lớp; soát cạnh trái ở cả tờ mờ xuyên qua.
- **Biểu tượng cast thu nhỏ (cụ Bá nhỏ ở nhịp 11):** nét 3–4 px có thể dính, mặt chỉ còn chấm; kiểm ở 1080 px (nếu dính, tăng s lên .45 hoặc dùng `userI`).
- **Màu:** ban ngày giấy điệp sáng, ô sáng/tối bằng in lại (không gradient); đỏ mặt sau chỉ ở điểm nhấn từng nhịp (bảng dưới).

## Mốc ước (chỉ để lập kế hoạch, thay bằng `vo.json`)

Bản dựng dự kiến: nhịp 1 0,0 · 2 4,0 · 3 8,0 · 4 14,3 · 5 19,5 · 6 32,4 · 7 38,9 · 8 47,1 · 9 53,5 · 10 61,6 · 11 65,5 · 12 73,3 · 13 78,2 · 14 (outro) 82,0 · kết ≈ 86 s. VO gốc (không nghỉ): 0,0 · 3,7 · 7,4 · 13,2 · 17,9 · 29,8 · 35,3 (gồm mõ 0,4) · 42,3 · 48,1 · 55,4 · 58,7 · 65,9 · 70,3 · 73,8 (outro) · 77,1.

Chia phần trong nhịp (ước, giây): 1: a 1,4 · b 2,3 · 2: a 1,2 · b 2,5 · 3: a 1,4 · b 2,3 · c 2,1 · 4: a 2,1 · b 1,6 · c 1,0 · 5: a 1,2 · b 1,2 · c 3,0 · d 2,3 · e 1,8 · f 2,4 · 6: mõ 0,4 + b 2,6 + c 2,5 · 7: a 1,2 · b 1,2 · c 1,2 · d 2,3 · e 1,1 · 8: a 2,6 · b 3,2 · 9: a 3,3 · b 1,4 · c 0,7 · d 1,9 · 10: a 1,2 · b 2,1 · 11: a 1,2 · b 1,2 · c 2,8 · d 2,0 · 12: một khung · 13: một khung.

## Lưu ý dựng

- **Số âm tiết:** header script 323 (lệnh bible §6), trần ≤ 330; đếm tay ≈ 318. Nhịp 5 (≈ 257/phút), 7 (≈ 257/phút), 9, 11 dày: nếu Thanh Bình gấp, **cắt khoảng nghỉ chứ không cắt chữ**; nếu vẫn dài (kết > 88 s), áp phương án rút gọn nhịp 5 (gộp 5b+5c). Nếu chậm hơn 8% thì kết ≈ 92 s, vượt trần 90 s: cần cắt nghỉ ≥ 2,5 s.
- **Khoảng nghỉ chèn dự kiến** (≈ 8,2 s): sau nhịp 1 +0,3 · 2 +0,3 · 3 +0,5 · 4 +0,5 · 5 **+1,0** · 6 **+1,0** · 7 **+1,2** · 8 +0,6 · 9 +0,8 · 10 +0,6 · 11 +0,6 · 12 +0,5 · 13 +0,3. Nhịp 5 và 7 cần nghỉ nhất: nhịp 5 có 5 dòng khe nhãn nối tiếp; nhịp 7 có hai dòng nhỏ (16 từ + 11 từ).
- **Căn giữa x=540:** tiêu đề, cartouche, phụ đề, outro, sơ đồ mặt sau cùng trục 540; nhịp mặt trước dùng bbox tự căn (`dxFor`); cụm hình ≤ x 900. **Không nhịp nào lệch có chủ ý.**
- **Điểm nhấn đỏ mặt sau:** nhịp 6 ô `blameless postmortem`; 7 giữ ô đó (gạch "ai?" màu đen, viền xanh ô "vì sao"); 8 mũi tên cong ô 3; 9 viền ô tích hàng 1; 10 không (tờ biên bản thuần mực đen); 11 viền khung phải. Mỗi nhịp một điểm đỏ, `k.accent` đặt theo bảng này (`check-layout` báo "red ink" nếu đỏ ngoài điểm nhấn).
- **⚠ hình (kiểm khi dựng, không có trong lời):** (1) nhịp 3: gậy tre **nằm đất, không ai cầm**, không đánh đập; (2) nhịp 7: dòng nhỏ "vẫn ghi rõ việc đã làm, không gắn tên lỗi" có mặt (F5); (3) nhịp 9: đủ chữ "sửa" ở tiêu đề (F2), ô "cố ý gây hại" tách riêng, không vẽ phạt; (4) nhịp 5 có đồng hồ cát (hạn), nhịp 6–11 **không** đồng hồ cát làm "hạn" của engineering ngoài biểu tượng `action items` (ghi rõ là ô minh hoạ truyện) — nếu fact-checker cho rằng biểu tượng này ngầm nói "hạn" cho engineering, thay bằng thanh trạng thái; (5) nhịp 11: không "mọi nơi", không "chia sẻ sớm"; (6) nhịp 12 không sơ đồ/nguồn/OPINION; (7) nhịp 13 chưa vẽ đóng cầu; (8) không con số, không tên hãng.
- **Quy ước ẩn dụ:** "biên bản" = tờ giấy lớn dán ở cột đình (không "sổ", "hòm thư", "bảng" cache, "dấu", "mã tóm tắt", "thẻ tre", "số hiệu"); bảng trạng thái ở nhịp 11d là **bảng ba hàng ô** vẽ trên mặt sau (sơ đồ), không phải cache; tiếng mõ **chỉ** ở nhịp 6; đồng hồ cát = hạn của làng (ds46, ds51; không con số); con ấn đỏ nhịp 12 không chữ.
- **Không số dân, không chữ "thị trấn", không "các làng":** cartouche nhịp 2 chỉ "Đình Sinh · năm xóm"; "xóm" cho các nơi bên kia sông/đầm.
- **Thời lượng chữ:** mọi chữ ≥ 1,2 s, ~0,3 s/từ; nhịp 5: mỗi nhãn khe giữ ≥ 1,2 s (5b 3 từ, 5e 4 từ); nhịp 7: dòng *giả định…* ≥ 4,2 s, dòng *vẫn ghi rõ…* ≥ 3,3 s; 9: khe nhãn ≥ 3,3 s (gồm nghỉ); 11c ≥ 2,8 s. Nếu có nhãn < 1,2 s thì ghi ngoại lệ vào `qa.md`.
- **Nghe tai ASR:** `blameless postmortem`, `postmortem`, `contributing factors`, `owner`, `priority`, "biên bản", "yếu tố góp phần", "theo dõi". Kiểm `pronunciation.tsv` của tập (chưa có, ds58 đã có) và của series; các thuật ngữ mới đang `untested`.
- **Font:** → từ Noto Sans Mono (đã dùng ds52–ds58) cho thuật ngữ nhịp 6–9; ghi vào `assets/LICENSES.md`.
- **Ds58 nhịp 12 / ds59 nhịp 1:** ds58 là khung gốc (bác Thiết cúi đầu, quả cân ở tay, bốn dân nhìn, không ai chỉ). ds59 giữ đúng khung ấy rồi thêm tay chỉ ở 0,3 s. Khi dựng ds59, **dùng chung hàm cảnh** với ds58 nhịp 12 (nếu ds58 đã có `video/`), không vẽ lại.
- **Ds59 nhịp 13 / ds60 nhịp 1–3:** nhắc ds60 mở bằng đúng cây cầu sang xóm Chài buổi sáng, cụ Bá đứng đầu cầu.

## Cần vẽ mới (cho motion-producer, lập `video/props.js` / `scene.js`)

`tamBienBan` (tờ giấy lớn ba ô dán cột đình: tham số `lit` từng ô, `side` mặt trước/mặt sau thu nhỏ), `leCu` (tờ lệ cũ giấy ố, không chữ), `gayTre` (cây gậy tre nằm đất, ds29 đã có hình gậy), `khayCan` (khay/chiếu nhỏ đặt quả cân), `veoSapBienBan` (sạp ở sân đình + chồng biên bản), `banTrangThai` (ba hàng ô, ô đổi từ trống sang tích), `bangViecSua` (ba hàng ô nhịp 9: người, ưu tiên, ô tích), biểu tượng ngón chỉ, mũi tên chỉ mảnh (nhịp 1, 3), bóng quầy nhỏ (nhịp 4c), `tamBienBan` mặt sau thu nhỏ, hai ô "ai?/vì sao?" (nhịp 7). **Dáng cộng thêm vào `cast.js` (không đổi dáng cũ), cần duyệt:** `bacThiet.opt.bow` (D2 của ds58, nếu ds58 đã dựng thì dùng lại), `danNonLa`/`danQuaiThao` `opt.noLetter` (D3 của ds58) và `opt.point` (D11). Dáng có sẵn dùng: `cuBa.opt.stroke|point`, `cuBaSeated`, `bacThietSit`, `ongLanh.opt.robe|noLedger`, `danNonLa`, `danQuaiThao`.

## Quyết định cần người duyệt

- **D1 (bác Thiết cúi đầu, quả cân ở tay — `bacThiet.opt.bow`, nhịp 1, 3c):** dùng đúng dáng ds58 D2; nếu chưa được duyệt thì dùng `bacThiet` mặc định + quả cân đặt dưới đất cạnh chân, nhưng **lệch** hình ds58 nhịp 12 (bác cầm quả cân), nên đề xuất duyệt.
- **D2 (dân làng "ngồi", cast chỉ có dáng đứng):** script nhịp 5 ("anh thợ ngồi cùng vòng người") và nhịp 12 ("ngồi quanh tờ biên bản") gợi ngồi; `cuBaSeated` và `bacThietSit` có sẵn, dân thì chưa. Đề xuất: nhịp 5 dân **đứng** cùng vòng; nhịp 12 bác Thiết ngồi + cụ Bá ngồi, dân đứng. Không đổi nội dung kỹ thuật.
- **D3 (`noLetter`):** như D3 ds58; dân ở nhịp 1, 3, 5, 12 tay buông không thư/thúng.
- **D4 (tay chỉ):** dân chưa có dáng giơ tay chỉ. Đề xuất mặc định: **mũi tên nét đen mảnh** từ dân vào bác (không cần dáng mới). D11 (dưới) cho phép thêm `opt.point` cho dân.
- **D5 (giấu tờ vào áo, nhịp 4b–c):** không có dáng riêng; đề xuất `paperSlip` trượt chồng lên ngực rồi mất sau lớp áo (mask 8 fps) và đầu quay trái-phải. Phương án thay: thợ **quay lưng** một nhịp.
- **D6 (khung mặt trước ban ngày):** nhịp 1–5, 10, 12, 13 là bản in sáng (không có trời đêm), nên không cần ngoại lệ ≤ 40% chàm của ds58; kiểm tông vàng không tràn (nắng, chiếu, cột).
- **D7 (tiêu đề dài, chia khe nhãn):** nhịp 4, 5, 9, 11 có on-screen dài hơn 2 dòng 64 px. Đề xuất: giữ **một tiêu đề cố định**, phần còn lại của đúng chuỗi script hiện lần lượt ở khe nhãn theo VO (xem ghi chú cuối). Nhịp 9 dùng tiêu đề 3 dòng (y 290–470, thân từ 540), ngoại lệ có chủ ý giống cartouche nhịp 12.
- **D8 (ô đồng hồ cát trong `action items`, nhịp 6):** biểu tượng "tên + đồng hồ cát" gợi "hạn", nhưng phần Engineering không nói "hạn" (fact-check, kiểm từng ⚠). Đề xuất: ở nhịp 6 và 7 biểu tượng `action items` chỉ là **tên + ô tích**, đồng hồ cát chỉ ở nhịp 5 (truyện) và 10 (cái giá). Chờ duyệt.
- **D9 (mũi tên cong đỏ nhịp 8):** điểm nhấn đỏ nhịp 8 đặt ở mũi tên cong ô 3→2 (lỗi lặp); phương án: không đỏ nhịp 8 nếu `check-layout` báo.
- **D10 (ông Lành áo đỏ, nhịp 10):** như D10 ds58; giữ áo đỏ để tách nhân vật hoặc áo chàm mặc định.
- **D11 (dân `opt.point`):** chỉ thêm nếu D4 mũi tên không đủ nhìn; phương án giữ mũi tên.
- **D12 (tờ lệ cũ, không chữ):** "lệ cân" là luật cũ của làng, vẽ thành tờ giấy ố dán cột quầy (không "bảng", không "sổ"); quy ước ẩn dụ chưa có "lệ" riêng, dùng chung với nhịp 5.
- **D13 (gậy tre nhịp 3):** gậy tre là biểu tượng phạt (không "dấu phạt", không đánh); nếu thấy nặng cho khán giả, thay bằng **cái nón/khăn bị gỡ đặt xuống đất** (mất mặt), vẫn không bạo lực.

## Vấn đề script cần báo lại (không sửa script)

- Không phát hiện lỗi kỹ thuật cần quay về fact-check. Chỗ **gợi ý hình** cần đổi nhẹ vì cast: dân/anh thợ "ngồi" → đứng (D2), "giơ tay chỉ" → mũi tên (D4). Không đụng lời đọc hay chữ on-screen.
- **On-screen dài nhịp 4, 5, 9, 11:** script ghi một chuỗi có "·"; storyboard giữ đúng từng chữ nhưng chia chỗ hiện (tiêu đề / khe nhãn) theo VO. Nếu scriptwriter muốn tiêu đề ngắn hơn, nên đề xuất cho `t4_title`, `t5_title`, `t9_title`, `t11_title`.
- **Nhịp 7, dòng nhỏ dài:** hai dòng (*giả định…* 16 từ, *vẫn ghi rõ…* 11 từ) tổng ≈ 8 s đọc trong ≈ 7,0 s VO + 1,2 s nghỉ. Đã tách theo thời điểm; nếu QA thấy quá tải: rút gọn bố cục, không cắt chữ (F5 bắt buộc).
- **Header script "~88s ở 220 âm tiết/phút"; bảng dựng 81 s + outro:** bản dựng ước ≈ 86 s (257 âm tiết/phút theo Thanh Bình, đã gồm nghỉ + outro). Sát trần 90 s khi chậm hơn 8%.
- **Nhịp 2 cũ (v1.1) có "mười chín nghìn"/"thị trấn" trong fact-check vòng 1:** đã bỏ ở v1.2; hình chỉ có năm mái xóm, đúng quy tắc mùa 2 §1.
- **Nhịp 5 và outline hàng 59 có chữ "hạn":** giữ ở truyện (đồng hồ cát); xem D8.

## Metadata đăng bài (nháp)
- Tiêu đề: Họp làng không tìm người để phạt
- Mô tả: Sau một đêm chợ rối, cả làng họp để tìm xem ai có lỗi: bác Thiết bị trách, nhận lỗi, chịu phạt, rồi tháng sau ai cũng giấu lỗi. Cụ Bá đổi cách họp: hỏi chuyện gì xảy ra và vì sao cách làm của làng để nó xảy ra được; mỗi việc sửa có một người nhận. Trong hệ thống, đây là blameless postmortem: biên bản sau sự cố, ghi tác động (impact), các yếu tố góp phần (contributing factors) và việc cần sửa (action items), không buộc tội người nào. Hỏi vì sao hệ thống để lỗi xảy ra được, không hỏi ai gây ra; vẫn ghi rõ việc đã làm, không gắn tên lỗi. Đổ lỗi dễ làm người ta giấu vấn đề; đổi một người thì cách làm vẫn y nguyên, lỗi dễ lặp lại. Không đổ lỗi không có nghĩa là không ai chịu trách nhiệm sửa: mỗi việc sửa có chủ (owner), có ưu tiên (priority), và được theo dõi đến khi xong; cố ý gây hại là chuyện khác. Cái giá: tốn thời gian, và phải viết cả khi sự cố đã yên. Ở nơi làm tốt, biên bản được ghi lại, chia sẻ rộng, việc sửa được theo dõi đến khi xong. Tập sau: Cố tình đóng cây cầu một khắc.
  Nguồn: NIST SP 800-61r3, "Incident Response Recommendations and Considerations for Cybersecurity Risk Management" (họp rút kinh nghiệm sau sự cố, hạng A): https://doi.org/10.6028/NIST.SP.800-61r3 · Reason J., "Human error: models and management", BMJ 2000 (nguyên lý văn hoá, ngành y; hạng A): https://pmc.ncbi.nlm.nih.gov/articles/PMC1117770/ · Institute of Medicine, "To Err Is Human" (ngành y; hạng A): https://nap.nationalacademies.org/read/9728/chapter/5 · Google, "Site Reliability Engineering", ch. 15 "Postmortem Culture: Learning from Failure" (thuật ngữ blameless postmortem; hạng B, kể cách làm của một công ty): https://sre.google/sre-book/postmortem-culture/ · Google, "The Site Reliability Workbook", ch. 10 (chủ, ưu tiên, theo dõi việc sửa; hạng B): https://sre.google/workbook/postmortem-culture/
  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
- Hashtag: #DinhSinh #BlamelessPostmortem #Postmortem #VanHanh #KienTrucHeThong #KyThuatPhanMem #CongNgheThongTin

Mô tả và hashtag là nháp; `publisher-prep` làm `publish.md` đầy đủ. Điều kiện từ fact-check (F7): giữ **≥ 1 link hạng A** (NIST r3 hoặc Reason) cùng link B (S1) kể cả khi caption bị cắt; ghi rõ S4/S5 là y khoa; **không viết** "NIST định nghĩa blameless postmortem" (NIST r3 không có chữ "blame"); không nêu "blameless giúp hệ thống tin cậy hơn" (chỉ là Google tự báo cáo); không nêu tên công ty trong video (tên Google chỉ ở mô tả nguồn).
