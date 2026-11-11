# QA — tập 58 «Đêm ai cũng chạy đi sửa»

## QA lần 1 (2026-11-11) — bản MD5 `d040d2e6551f0ac651586a335039dff8`

**Kết quả: FAILED.** Hình và kỹ thuật: **0 blocker, 2 major, 13 minor**. Còn mục **cần người nghe** (cuối file), chưa ai nghe, nên dù sửa xong 2 major thì gate chỉ `passed` sau khi người nghe VO và mix.

Người kiểm độc lập, chỉ đọc và đo, không sửa video, script hay storyboard. Không dựa vào `layout-check.json`/`extents`/`centre.mjs`. Đã tự trích frame: 2 khung/giây toàn tập ở 1080×1920, quét tâm bằng PIL ở 6 khung/giây (496 khung), crop full-res ở các nhịp 1–12 và chuỗi 24 khung/giây quanh 3,3–3,9 s, 36,3–37,5 s, 72,3–73,8 s.

## Major (phải sửa, cần dựng lại)

**MJ1 — Chuyển cảnh nhịp 10 → 11 (~72,9–73,5 s): cartouche đỏ son bật–tắt–bật.** Ở 24 fps: cartouche «Lúc cháy nhà…» hiện đủ đỏ ở ~72,9 s (cùng lúc tranh hiện), **biến mất hẳn** ~73,0–73,25 s (tranh sân đình còn nguyên, phần trên trống), rồi **fade-in lần nữa** đến đủ đỏ ~73,5 s. Khối đỏ lớn nhấp nháy ~0,5 s, trông như lỗi dựng (hai lớp chuyển cảnh chồng nhau), ngay trước câu kết của series. Không gây co giật mạnh nhưng là lỗi hình rõ. Đề xuất: sửa để cartouche chỉ fade-in một lần.

**MJ2 — Nhịp 12 teaser (76,1–79,8 s): hình không khớp script v1.3 và không khớp mở đầu ds59.**
- Script nhịp 12 và ds59 nhịp 1 (đã đọc `script.vi.md` của ds59): bác Thiết **đứng cúi đầu, tay còn cầm quả cân**, cả làng **quay nhìn bác**. Bản render dùng `bacThietSit` (đã nêu ở D2 là phương án thay): bác **ngồi** trên ghế, khoanh tay trên tờ giấy lớn, **mặt hơi cười**, quả cân (túi đen có quai) **đặt dưới đất** cạnh ghế, không cầm; bốn dân **đứng nhìn thẳng ra trước**, không quay vào bác. Người xem không đọc được «cả làng nhìn bác Thiết đang cúi đầu» và hình bác ngồi cười nhẹ trái với ý «ai có lỗi». ds59 hook #1 («bác cúi đầu, tay còn cầm quả cân… cụ Bá ngồi trên chiếu») sẽ không nối được với cảnh này.
- Cảnh thưa, cụm hình chỉ cao ~230 px giữa thân trống.
- Đề xuất: duyệt dáng `bow` + quả cân cầm tay (D2) hoặc đổi sang hình khác đọc được ý; không được để lệch hai tập kề.

## Kỹ thuật (đo trên chính file mp4)
- MD5 khớp `exports/render-log.json`. `ffprobe`: H.264, **1080×1920, 24 fps** (ngoại lệ Lemo theo `docs/04` + `docs/06`), AAC 48 kHz stereo; video 82,625 s, audio 82,609 s. **≤ 90 s đạt** (lề 7,4 s).
- `ebur128` chạy lại: **−14,0 LUFS** tích hợp, LRA 3,0 LU, **true peak −1,7 dBFS** (không clip). Đạt. Nhạc có lấn lời hay không: cần người nghe.
- Tâm x=540 (tự đo PIL trên pixel, ≤1 px là ngưỡng):
  - **Khung tiêu đề/cartouche, plaque phụ đề, nhãn khe, toàn bộ sơ đồ mặt sau nhịp 6–10, nhịp 11–12 và outro: tâm 539,5–540,5 ở mọi khung quét (đạt, ≤1 px).** Dải trời và đường nền đều đối xứng (x 183–897), nên không tính vào đánh giá cụm.
  - **Cụm hình mặt trước (loại trời/đường): đa số nhịp 539–541 nhưng một số lệch 1,5–3 px**, ghi dưới: hook ổn định ~+1,5…+2,5 px (đo gồm mặt trăng; nhóm chính cổng–cửa–hai người ~+1); 2a −2 px (houses 197–881); 2c −2,5 px (259–816); 3b ~+2,5 px; 3e −2 px (181–895); 4c +2 px (186–898); 4d +1,5 px (209–874); 4e1 +3 px (321–765); 4f −3 px, 4g −2,5 px (≈217–860 đo bằng mắt trên crop full-res); 5a +1 px; 5b +1,5 px (338–745); nhịp 11 +1,5 px (187–896). Nhịp 4a, 4b, 4e2, 5a, 3c, 3d: 539,5–540.
  - **Đánh giá:** không phải lệch có chủ ý (storyboard ghi «không nhịp nào lệch có chủ ý») nên chưa đạt đúng ngưỡng ≤1 px của `docs/04`, nhưng độ lệch ≤3 px (≈0,3% bề rộng), mắt thường không thấy, nguyên nhân là bbox nhân vật bất đối xứng (gậy, búa, đèn lồng). Khác hẳn ds57 (−88 px / −7…−14 px). Xếp **minor (m1)**, không vi phạm luật #10 ở mức làm hỏng bố cục; `tools/centre.mjs` mặc định TOL=4 px, lỏng hơn tài liệu (1 px) nên nên chỉnh về 1 px khi dựng lại.
  - **Ngoại lệ đáng ghi, nhịp 3a (8,7–10,6 s): bbox cân bằng nhờ cột đình + ván vai ở mép phải, nhưng khối chính (mái đình + hai nhóm dân, x ~190–686) nằm lệch trái ~100 px so với trục** (khối nặng ở trái, chỉ cột ván nhẹ ở phải). Số đo bbox ~540, mắt thấy lệch. Xếp **minor (m2)**.
- Safe zone: tiêu đề bắt đầu y ≥ 275 (≥ 250), plaque kết thúc y ≤ ~1450 (< 1470), hình trong x 180–901; plaque x 137–942 đối xứng quanh 540 theo quy tắc không dịch tâm. Chữ nhỏ nhất khai báo 36 px, khe nhãn 44 px, tiêu đề front 3 dòng ≈ 50–54 px do engine thu nhỏ khi xuống 3 dòng (nhịp 3, 5): chấp nhận (đọc rõ, tương phản cao), ghi nhận thấp hơn mục tiêu 64 px.
- Nhấp nháy: chuyển cảnh dissolve qua giấy 0,25–0,4 s tại 3,4 s, 36,4–36,9 s, 72,3–73,0 s; độ tương phản thấp, không có nhấp nháy tần số cao. Riêng MJ1 là bật–tắt–bật khối đỏ (nêu trên).

## Nội dung
- **Chữ trên hình ↔ script v1.3:** khớp từng ký tự: tiêu đề nhịp 1 «Ai cũng chạy đi sửa · chẳng ai nghe ai»; cartouche «Đình Sinh · năm xóm» + «đêm giao trễ»; nhịp 3 «Mười người · mười lệnh ngược nhau» + «các xóm bên: không ai báo»; nhịp 4 «Cụ Bá đã cử từ trước» + «một chỉ huy · một người báo tin» → «ai cũng chỉ nghe một người» → «ghi sổ diễn biến · thợ làm việc được giao» → «chặn lan trước, tìm vì sao sau»; nhịp 5 «Giá: định vai từ trước · tập đều»; nhịp 6 `INCIDENT RESPONSE`, «ứng phó sự cố», `incident commander`, `báo tin`, `documentation`, `operations`, «ví dụ chia vai, tên theo cách kể của tập», «vai này có gốc từ NIMS/ICS (FEMA, Mỹ) · không phải từ NIST»; nhịp 7 `UNITY OF COMMAND`, «mỗi người chỉ báo cáo cho một người», **«ví dụ chia vai, không phải danh sách chuẩn» hiện đủ suốt 7c (52–54,7 s)**, bốn hộp không viền đôi, không số thứ tự; nhịp 8 `CONTAINMENT`, «= chặn sự cố lan ra», «ưu tiên chặn lan trước», «nguyên nhân gốc (root cause) sau», «vẫn nên giữ bằng chứng»; nhịp 9 «Giá», «định vai · quyền · tập đều exercise», «định vai, quyền từ trước · tập đều», «chưa ai»; nhịp 10 «Khác với làng:», «sự cố nhỏ → một người giữ nhiều vai», «sự cố lớn → chỉ huy điều phối, không tự tay sửa»; nhịp 11 cartouche nguyên văn; nhịp 12 «Tập sau: Họp làng không tìm người để phạt». Không số, không chữ «thị trấn», không số dân, không tên hãng.
- **Nhịp 11 không trình bày như số liệu:** chỉ cartouche đỏ + ấn + cảnh sân đình, không sơ đồ/nguồn/nhãn OPINION trên hình (đúng M2 fact-check). Đạt.
- **Phụ đề ↔ VO:** SRT 32 cue = chuỗi lời đọc của 12 nhịp + outro «Follow kênh và ấn thích để không bỏ lỡ video mới!» (bỏ «(tiếng mõ)» đúng ý). Thuật ngữ `incident response`, `incident commander`, `unity of command`, `containment` viết đúng. Phụ đề trống 42,7–45,96 s (nghỉ nhịp 6, nhãn NIMS vẫn hiện). Cue dòng đầu sát lời (theo `vo.json`).
- **Nhãn opinion/experience:** câu kết nhịp 11 giữ dạng trích dẫn trong cartouche (OPINION kiểu câu kết series). Có «ưu tiên», «nên», «dễ muộn», «ví dụ». Đạt.
- **Hình ↔ fact-check (⚠):** ván vai có mặt từ 3a (nhỏ, tối) và sáng lên ở 4b; cụ Bá chỉ vào ván, **không** vẽ lập vai mới. Cuộn lệnh có dấu đỏ (không thẻ tre). «Sổ diễn biến» là tờ sổ gấp (không sổ gáy đỏ). Tiếng mõ chỉ nhịp 6 (kiểm bằng nghe). Chỉ huy ở nhịp 10 không cầm búa, bác Thiết cầm búa. Đạt.
- **Đỏ mặt sau chỉ là điểm nhấn:** nhịp 6, 7, 8 ô tiêu đề đỏ; nhịp 9 viền ô vòng tập; nhịp 10 viền ô chỉ huy; con ấn nhỏ ở plaque là chung series. Đạt.
- **Nhất quán màu khăn:** Cam khăn đỏ + túi chàm; bác Thiết khăn đỏ; anh Tuần mũ đen; ông Lành áo đỏ (D10). Cam và bác Thiết cùng khăn đỏ nhưng khác dáng/đồ vật, đọc được. Đạt.
- **Nối ds57 nhịp 14:** ds57 có chữ «Mọi đơn giao trong ngày» trên biển; ds58 hook/nhịp 2 chỉ vẽ **hình** (gói hàng + mặt trời) trên cổng, **không chữ**. Cổng ds58 trên hook có trụ đỏ trắng/mái đỏ, ban ngày ở 2a có mái xanh lục: cùng một cổng nhưng khác màu mái giữa hai lần in. Biển ds57 có chữ còn ds58 không là **mâu thuẫn nhỏ giữa hai tập kề (minor, m6)**; storyboard đã định chuẩn «chỉ hình» nên cần ds57 khớp lại hoặc ds58 thêm chữ.
- **Nối ds59 nhịp 1–2:** xem MJ2. ds59 nhịp 2 «Làng giờ có năm xóm» khớp ds58 nhịp 2.
- **Outro:** có `Làng Đình Sinh là làng hư cấu` + `Giọng đọc được tạo bằng TTS`, con ấn đỏ giữa, lời kêu gọi nguyên văn đúng `series/dinh-sinh/outro.vi.txt`, tâm 539,5. Đạt.
- **PII/nhạy cảm:** không có (hình vẽ bằng mã, không terminal/tab/tên thật/số dân). Đạt.
- **Licence:** `assets/LICENSES.md` + `CREDITS.md` khớp (VieNeu-TTS Apache-2.0 có xác nhận chủ series 2026-10-26; engine Lemo MIT; font OFL; VCSL, VSCO CC0; SFX tổng hợp bằng mã). Đạt.
- **Mô tả video (dòng TTS + dòng «làng hư cấu»):** nháp trong storyboard đã có cả hai; `publish.md` thuộc `publisher-prep`, chưa có ở bước này.
- **Các lệch storyboard người dựng đã nêu:** D1 (anh Tuần dáng cuộn lệnh/ chỉ tay): dùng mũi tên đen thay chỉ tay ở 4f, cuộn lệnh nằm ngang trước mặt ở 4b–4c: chấp nhận. D2: gãi đầu = vài nét «mồ hôi» + búa vẫn giơ cao, đọc được «bối rối» nhưng không «gãi» (minor m5); `bow` không dựng → MJ2. D3 dân đứng thay ngồi: chấp nhận được về nghĩa, nhưng dân không quay nhìn bác (MJ2). D4 Cam trượt ra: chấp nhận. D6 «bản in đêm» thu thành dải trời xanh lục chiếm ~12% khung: không vượt 25%, chấp nhận (khung không tối như mô tả «đêm» nhưng đọc được nhờ mặt trăng/đèn).

## Khả năng xem
- **Hook (0–3,3 s):** đọc được khi tắt tiếng (tiêu đề «Ai cũng chạy đi sửa · chẳng ai nghe ai» + hai người cạnh cửa kho + bóng người chạy hai bên). Đạt, nhưng xem m3.
- **Chồng hình/chạm mép — đã xem full-res hoặc crop lớn:** hook (2 s), 2a (4,5), 2b (5,5), 2c (7,5), 3a (9,5), 3b (10,5), 3c (11,5 / 13,0), 3d (14,5), 3e (16,5), 4a (19), 4b (21,5), 4c (23), 4d (25), 4e1 (26), 4f (28,5 / 30), 5a (32,5), 5b (35,5), nhịp 6 (38 / 41,5), 7a–7c (46,5 / 49 / 52,5), 8 (56 / 60), 9 (63,5 / 65), 10 (68,5 / 71), 11 (74,5), 12 (78,5), outro. Không có người chồng thân lên người; khe tay–ván ở 4b ≈ 70 px (đạt ≥ 60). Không nhân bản nhân vật (hai cặp dân giống nhau ở 4d/11/12 là có chủ ý; nhịp 11–12 cùng dân lặp bốn người, minor). Lỗi nhỏ liệt kê ở bảng minor.
- **Nét hở do `carve()`:** không thấy nét hở ở ván vai (3a, 4a–4b, 5a–5b, 11), gậy tre và cổ áo đỏ anh Tuần (2c, 4a, 4f, 11), cổng chợ, cửa kho khi dịch ±16 px, cuộn lệnh, tờ sổ gấp, rào tre, các hộp mặt sau. Quả cân/kính lúp đóng kín. Đạt.
- **Thời gian đọc chữ:** nhãn «ghi sổ diễn biến · thợ làm việc được giao» (9 từ) hiện ~2,3 s (≈0,26 s/từ, dưới 0,3), giảm nhẹ vì trùng lời đọc/phụ đề; các nhãn khác ≥ 0,3 s/từ (nhịp 6: NIMS ~5 s, ví dụ ~7 s; 7c ≥ 2,4 s; 10c khe ~4 s).

## Lỗi minor
- **m1** Cụm hình mặt trước lệch 1,5–3 px so với 540 ở nhiều nhịp (xem Kỹ thuật); nên chỉnh `centre.mjs` TOL=1.
- **m2 (3a, 8,7–10,6 s)** Khối đình + nhóm dân lệch trái ~100 px, bbox cân bằng nhờ cột ván ở mép phải; mái đình đè lên đáy dải trời ~17 px; mặt trăng chồng lên mép trên dải trời ở 3a–3e (8,7–18 s).
- **m3 (hook 2,4–3,3 s và 3b 10,5–11,5 s)** Hai mũi tên dưới cửa kho **cùng chỉ sang phải** (kéo vào/đẩy ra phải ngược chiều theo storyboard); mũi tên phải chạm mép váy bà áo đen (~5 px). Ý «đóng/mở ngược nhau» được lời đọc và chữ nói, hình không truyền đủ.
- **m4 (3c, 13,0 s)** Ô lệnh thứ hai ở hai cột cắt qua đáy dải trời; mũi tên chéo chạm viền các ô; nét chồng dày nhưng vẫn đọc được «lệnh ngược».
- **m5 (3d, 13,6–16 s)** «Đứng gãi đầu»: bác Thiết giơ búa, chỉ có vài nét mồ hôi, không có tay gãi.
- **m6** Biển cổng chợ ds58 không chữ, ds57 có «Mọi đơn giao trong ngày»; màu mái cổng khác giữa hook và 2a.
- **m7 (3e, 16–18 s)** Ba thúng chờ hàng cách ông Sành ~20 px; dây lồng đèn chạm đáy dải trời; bố cục thưa.
- **m8 (4f–4g, 28,7–31,3 s)** Gậy đòn gánh của hàng ùn cách kính lúp ~13 px (gần chạm) và rào–hàng ùn ~30 px (< 40 px); kính lúp đã hiện từ đầu 4f chứ không đặt xuống ở 4g; cụm lệch −2,5…−3,5 px.
- **m9 (khe nhãn–plaque, nhiều nhịp)** Khe giữa nhãn khe và plaque phụ đề chỉ ~15–20 px (nhịp 6 nhãn NIMS, 7, 9, 10 khe 3 dòng), dưới 40 px; không chạm.
- **m10 (7b, 46,5–50,5 s)** Nhãn «mỗi người chỉ báo / cáo cho một người» ngắt giữa «báo cáo»; hai đường gạch chéo chạm các ô lệnh ở đỉnh khung trái. Mũi tên lên ở 7c: đầu mũi dài nhất cách đáy hộp `incident commander` ~10 px.
- **m11 (6, 37–40 s)** Khối rỗng ~3,3 s trước khi cây tổ chức hiện (khớp storyboard 6b nhưng thân hơi trống trong lúc đọc «incident response»); icon `báo tin` giống cái xô hơn túi vải; ván vai ở nhịp 5a cũng hơi giống xô.
- **m12 (11, 74,5 s)** Anh Tuần không ở giữa trục: đầu ở x≈513 (−27 px), cụm bbox đối xứng nhờ lồng đèn và hai nhóm dân; ván vai nhỏ chạm mái đình bên phải.
- **m13 (tài liệu)** `storyboard.md` vẫn ghi «Chưa có VO … mọi mốc là ước lượng»; bản render đã dựng theo `vo.json`. Cũng `script.vi.md` header «~84 s», thực tế 82,6 s.

## Cần người nghe (không thể kiểm bằng công cụ; chưa đánh dấu passed)
Nghe hết VO trên bản mix, đối chiếu `pronunciation.tsv` của tập (đang `ear?`) và của series. ASR (`asr_diffs`) nghe lệch nhiều chỗ; không phân biệt được lỗi TTS hay nhiễu ASR, **cần tai người**:
- **Đầu nhịp 2: «Làng giờ có năm xóm»** (Whisper bản align nghe «Tạm giờ»). Nếu tai người cũng nghe «Tạm giờ» thì **blocker về nghĩa**; nếu chỉ là nhiễu đầu đoạn thì bỏ qua.
- «trễ» (nhịp 2, nghe «chế/chễ»; từ trung tâm), «dồn» (nghe «rồi»), «gãi» (nghe «gái»), «sân đình» (nghe «sân đỉnh»), «ùn» (nghe «ủn»), «kẻo» (nghe «kéo»), «cháy» (nghe «trái» một lần), «ưu tiên» (nghe «lưu tiên»), cùng đồng âm/thanh điệu «chặn», «chỉ huy», «báo tin».
- Thuật ngữ tiếng Anh: `incident response`, `incident commander`, `unity of command`, `containment` (nghe thành tiếng Anh tự nhiên hay phiên âm méo), «ứng phó sự cố».
- Tiếng mõ/log drum ở nhịp 6 (có lấn lời không), trống dồn nhịp 1–3 ngừng ở 4a, nhạc đàn tranh/sáo + ồn người có che VO không, khoảng lặng 42,7–45,96 s (3,3 s) có tự nhiên không, nhịp ngắt câu ở nhịp 3–4 (dày ~250 âm tiết/phút).
Nếu có từ đọc sai: ghi vào `pronunciation.tsv`, thu lại nhịp, dựng lại, chạy lại QA.

## Kết luận
Nội dung, chữ trên màn hình, phụ đề, kỹ thuật (độ dài, âm lượng), licence, outro, an toàn PII: đạt. Tâm bố cục (tiêu đề, phụ đề, mặt sau, outro) đạt ≤1 px; cụm mặt trước lệch ≤3 px (minor, không có lệch lớn kiểu ds57). **Không qua cổng vì 2 major:** MJ1 (cartouche nhịp 11 nhấp nháy) và MJ2 (teaser nhịp 12 không khớp script/ds59). Sau khi sửa và dựng lại: chạy lại QA hình nhịp 11–12 và chuyển cảnh, rồi người nghe VO + mix (đặc biệt «Làng giờ», «trễ», thuật ngữ tiếng Anh). Nên sửa cùng đợt các minor m3, m9, m10.

---

## QA lần 2 (2026-11-11) — bản MD5 `85cf447e879f096f380c9bd7645e0843` (82,625 s)

**Kết quả: FAILED (còn 1 major: MJ2 chưa giải quyết xong).** MJ1 đã hết. 0 blocker. Âm thanh không đổi (captions/`ds58.vi.srt` giữ nguyên, ebur128 y hệt vòng 1). Người kiểm độc lập, tự trích khung (24 fps quanh 71,5–74,5 s; 2 khung/giây toàn tập) và tự đo PIL trên pixel, không dùng `layout-check.json`. Không có bản vòng 1 trên đĩa nên không so khung được; so số đo tâm với bảng vòng 1 thì các nhịp khác khớp, không thấy regression.

### MJ1 — ĐÃ HẾT
Đếm pixel đỏ (R>170, G,B<100) từng khung 24 fps 71,5–74,5 s: sân đình hiện ở ~72,7 s; cartouche đỏ xuất hiện **một lần** (đếm đỏ tăng 8.4k → 129k → 148k trong 73,42–73,50 s, rồi ổn định 148k đến hết nhịp). Khoảng 72,5–72,7 s chỉ có giấy dissolve, không có khối đỏ nào bật–tắt–bật. Xem full-res + lưới 12 khung/giây: một lần fade-in, không nhấp nháy. Lưu ý nhỏ: cartouche vào hơi nhanh (~0,1–0,3 s) và hiện sau tranh ~0,5 s; chấp nhận được.

### MJ2 — CÒN (giữ major, chờ chủ series)
Nhịp 12 (76,1–79,8 s, xem full-res crop): bác Thiết **đứng**, khăn đỏ, **mặt hơi cười**, **búa giơ cao** tay phải, quả cân (túi đen) ở tay trái thấp; hai dân nón và hai dân mũ tròn đứng thành hàng hai bên, **mặt nhìn thẳng ra trước**, không quay vào bác; không ai cúi đầu. Cụm hình cao ~190 px giữa thân trống (cảnh thưa).
- **(a) Với ý script:** script ds58 nhịp 12 viết «ai cũng quay nhìn bác Thiết đang cúi đầu», không chỉ tay, không phạt. Hình hiện không thể hiện «quay nhìn» hay «cúi đầu». Không vi phạm tinh thần «không chỉ tay, không phạt, không đổ lỗi»: không có ai chỉ tay, quát hay hành động hung hăng; búa giơ bằng tay chính chủ, dân đứng xa hai bên, ngữ cảnh chữ «Họp làng không tìm người để phạt». Rủi ro hiểu nhầm là doạ/đánh: **thấp** (búa không hướng về ai, mặt cười). Nhưng hình đọc thành «bác Thiết chào/khoe búa, vui vẻ», **không phải «bác bị cả làng nhìn vì có lỗi»**: tắt tiếng thì teaser không gợi «họp tìm người có lỗi».
- **(b) Mâu thuẫn hook ds59:** ds59 hook #1 (nhịp 1, 0–3 s): «dân làng giơ tay chỉ vào bác Thiết, bác cúi đầu, tay còn cầm quả cân mới (khớp teaser ds58 nhịp 12)», cụ Bá ngồi chiếu. So với ds58 nhịp 12 hiện tại: khớp **một phần** (bác đứng, cầm quả cân), **trái** ở cảm xúc/dáng (cười, giơ búa vs cúi đầu) và ds58 nêu rõ «không ai chỉ tay» còn ds59 hook có «giơ tay chỉ» (đây là chuyển có chủ ý teaser → kể, tự nhiên được). Mâu thuẫn chính: **dáng cúi đầu ↔ giơ búa cười** ở hai tập kề, ds59 tự tuyên bố «khớp teaser ds58». Mức: **major** (lệch continuity giữa hai tập kề, hình trái ý script đã qua fact-check, teaser mất chức năng nối). Không phải blocker (không sai kỹ thuật/an toàn).
- **Phương án** (chủ series chọn một): (1) **duyệt dáng cast mới** `bow` (đứng cúi đầu, quả cân cầm tay) cho bác Thiết, dựng lại nhịp 12; sạch nhất, giữ nguyên script hai tập. (2) **Sửa ds59 hook #1** cho khớp hình hiện tại: bỏ «cúi đầu», đổi thành «bác Thiết đứng giữa sân, tay cầm quả cân, cả làng đứng nhìn» và sửa ghi chú «khớp teaser ds58»; chi phí thấp (chỉ script/nhịp 1 ds59 chưa dựng) nhưng hình cười + giơ búa vẫn trái ý «ai có lỗi», nên cần thêm bỏ búa hoặc hạ búa (xem 3). (3) **Sửa cảnh nhịp 12** không cần dáng mới: hạ búa xuống/đặt xuống đất hoặc thay bằng cảnh khác (vd. sân đình trống + giấy dán ở cột đình, như ds59 nhịp 6 «tờ giấy»), bỏ nụ cười; đổi script ds58 nhịp 12 cho khớp. Khuyến nghị: (1), nếu chưa kịp thì (3) + (2). Nếu chủ series chấp nhận bằng văn bản cảnh hiện tại kèm sửa ds59, có thể **hạ MJ2 xuống minor**.

### Kỹ thuật (đo lại trên file)
- ffprobe: H.264, **1080×1920, 24 fps** (ngoại lệ Lemo), AAC 48 kHz stereo, 82,625 s (video) / 82,609 s (audio); **≤ 90 s đạt**. MD5 khớp `render-log.json` (85cf447e…).
- ebur128: **−14,0 LUFS**, LRA 3,0 LU, true peak **−1,7 dBFS**. Đạt.
- Phụ đề: `captions/ds58.vi.srt` 32 cue, không đổi (mtime 03:44, trước render); cue 30–32 khớp chữ: «Nhưng rồi… sáng hôm sau, / cả làng họp để tìm xem ai có lỗi.» + outro «Follow kênh và ấn thích để không bỏ lỡ video mới!»; chữ nhịp 11–12 trên hình khớp script (cartouche nguyên văn; «Tập sau: Họp làng không tìm người để phạt»). Đạt.
- **Tâm x (PIL, ngưỡng ≤1 px), quét 2 khung/giây, 3 vùng:** tiêu đề/cartouche **539,5** mọi khung; plaque phụ đề **539,5** mọi khung (nhịp 12 sau 80 s: 137–942 → 539,5); outro 539,5. Khối hình giữa (đã gồm trời/đường nền): hook đầu–giữa–cuối 541,0–541,5; 2a 538,0; 2b 540,5; 3a 541,0 (bbox gồm dải trời đối xứng, xem dưới); 3b 539,5–540; 4a–5b 539,5–541,0; nhịp 6–10 **539,5–540,0**; nhịp 11 (73,5 / 74,5 / 75,5 s) **540,5** (bbox 183–898; ngoài ấn, trên dải trời); nhịp 12 (76,5 / 78,5 / 79,5 s) bbox cả nền+đường **539,5–541,5**: nhóm năm nhân vật (loại đường) 190–893 → **541,5** (+1,5 px; đo thêm: ground-line 186–893 cho 539,5). Kết luận: lệch 1,0–3,0 px ở cụm mặt trước như vòng 1 (m1); **nhịp 11 và 12 không quá +1,5 px, không tệ hơn vòng 1**. Mặt sau và chữ đạt.
- **Nhịp 3a (8,7–10,6 s) vẫn lệch trái (m2):** crop full-res: mái đình ~245–690 (crop) + hai nhóm dân ~90–235 và ~430–580 nằm lệch trái; chỉ cột ván vai + dải trời phải kéo bbox về 540,5. Khối chính thị giác lệch trái khoảng 90–100 px; mắt thấy, số đo bbox không thấy. Không sửa nên giữ minor, nhưng **nên xếp minor-cao**: luật #10 yêu cầu cụm hình chính căn giữa, storyboard không ghi đây là lệch có chủ ý.
- Nhấp nháy: không có tần số cao; dissolve 0,25–0,4 s như vòng 1.

### Đánh giá lại minor chưa sửa
| Mã | Trạng thái | Mức |
|---|---|---|
| m1 lệch 1,5–3 px | giữ nguyên (nhịp 11 +1,0; 12 +1,5) | minor |
| m2 nhịp 3a lệch trái ~100 px | chưa sửa, thấy được bằng mắt | **minor-cao** (nên sửa cùng đợt dựng lại) |
| m3 mũi tên cửa kho hook/3b cùng chiều | chưa sửa; ý «đóng/mở ngược» do lời + chữ truyền | minor |
| m4, m5, m6, m7, m8, m11, m12 | chưa sửa, không đổi | minor |
| m9 khe nhãn–plaque 15–20 px | chưa sửa, không chạm | minor |
| m10 nhãn nhịp 7 ngắt «báo/cáo» | chưa sửa; ngắt giữa từ ghép làm chữ khó đọc hơn khi tắt tiếng | minor (nên sửa) |
| m13 tài liệu storyboard/header | chưa sửa | minor |
Không có minor nào nâng lên major. Gom vào đợt dựng lại để sửa MJ2: m2, m10, m3.

### Cần NGƯỜI NGHE (chưa ai nghe, âm thanh không đổi so vòng 1)
- **Đầu nhịp 2 «Làng giờ có năm xóm»** (Whisper nghe «Tạm giờ»): nếu tai người cũng nghe «Tạm giờ» thì **blocker nghĩa**, thu lại nhịp 2.
- Từ nghi: «trễ», «dồn», «gãi», «sân đình», «ùn», «kẻo», «cháy», «ưu tiên», cùng «chặn», «chỉ huy», «báo tin».
- Thuật ngữ Anh: `incident response`, `incident commander`, `unity of command`, `containment`; «ứng phó sự cố».
- Mõ/log drum nhịp 6 có lấn lời không; trống dồn nhịp 1–3; nhạc đàn tranh/sáo + ồn người có che VO không; khoảng lặng 3,3 s (42,7–45,96 s) sau nhịp 6 có tự nhiên không; nhịp ngắt câu nhịp 3–4 (dày ~250 âm tiết/phút).

### Kết luận vòng 2
Hình và kỹ thuật: MJ1 hết; MJ2 còn (continuity ds58 nhịp 12 ↔ ds59 hook #1). **`gates.qa: failed`** cho đến khi chủ series chọn phương án MJ2 và (nếu sửa cảnh) dựng lại nhịp 12; sau đó QA vòng 3 chỉ cần xem lại nhịp 12 + người nghe VO/mix. Nếu chủ series chấp nhận cảnh hiện tại và sửa ds59 hook #1, hạ MJ2 thành minor thì trạng thái chuyển `pending` với comment «hình/kỹ thuật đạt vòng 2, chờ người nghe VO + mix».

---

## QA lần 3 (2026-11-11) — bản MD5 `c05ebcc8228ae47ab3aece4c08a58f6c` (82,625 s) — GHI DẦN, kết quả đầu tiên

Độc lập; tự trích khung và tự đo, không dùng `layout-check.json`. (PIL chạy qua `uv run --python 3.11 --with pillow`.)

### MJ2 nhịp 12 — kết quả đầu: ĐÃ SỬA (hạ khỏi major, còn minor)
Crop full-res 78,0 s và 79,6 s (hình ổn định từ ~76,5 s): bác Thiết đứng giữa, khăn đỏ, **không búa**, **miệng một nét phẳng, không cười**, đầu hạ/chếch trước, hai tay thả, **tay trái cầm quả cân (túi đen có quai)**; bốn dân đứng hai bên, mặt chếch về phía bác, tay buông, không cầm gì, không chỉ tay/quát/phạt. Khớp script ds58 nhịp 12 và ds59 hook #1 (đứng, cúi đầu, cầm quả cân, làng nhìn bác; ds59 có thêm «giơ tay chỉ» là chuyển cảnh kể, chấp nhận). Mâu thuẫn «cười + búa» đã hết.
- Minor n12-a: «cúi đầu» đọc yếu (đầu chỉ hạ ~19 px, mặt vẫn thấy rõ); «quay nhìn» chỉ là mắt chếch nhẹ, dân vẫn quay mặt gần thẳng. Đọc được là «bác đứng buồn, cầm quả cân», đủ để nối ds59.
- Minor n12-b: cụm cao ~220 px giữa thân trống (cảnh thưa), nhưng nhân vật đọc rõ ở full-res; không nét hở carve(), khe bác–dân ≥ 80 px, không chồng hình.
- Kỹ thuật: ffprobe H.264 1080×1920 24 fps, AAC; −14,0 LUFS, LRA 3,0; âm thanh/SRT không đổi (mtime 03:44).
- `git diff` `brand/styles/dong-ho/demo/cast.js`: chỉ thêm nhánh `opt.bow` (bác Thiết), `opt.look` (danNonLa, danQuaiThao); nhánh mặc định giữ nguyên trong `else`/điều kiện. `cast.js` các tập 52–57, 60 là bản sao riêng, không bị sửa (git không báo đổi).

### 3 minor vòng 2 — kiểm lại (full-res)
- **m10 nhãn nhịp 7b (49 s):** «mỗi người chỉ báo cáo / cho một người» ngắt sau «báo cáo», không ngắt giữa từ ghép. ĐÃ SỬA. Còn: khe nhãn–plaque ~18 px (m9) và hai gạch chéo ô trái chạm các ô lệnh ở đỉnh (không đổi, minor).
- **m3 mũi tên cửa kho:** hook (3,1 s) và 3b (11 s): hai mũi tên **ngược chiều** (← bên trái, → bên phải), khe tới váy bà áo đen ~20–25 px, không chạm. ĐÃ SỬA, không lỗi mới.
- **m2 nhịp 3a (9–10,5 s):** khối đình + hai nhóm dân + cột ván nay cân hơn: bbox hình 190–890 (tâm 540,0), trọng tâm mực (đo trên pixel) x ≈ 554 (+14 px, nhẹ về phải nhờ cột ván; trước lệch trái ~100 px). Chấp nhận, ĐÃ SỬA. Còn minor cũ: mặt trăng vắt qua mép trên dải trời (3a–3b, y ≈ 560–620 so với mép trời 580), mái đình đè đáy dải trời ~17 px.
- Không thấy lỗi mới: mũi tên không chạm váy; không chồng chữ–hình.

### Tâm x (PIL trên pixel, 2 khung/giây, 165 khung, loại nền/dải trời/đường)
- Khung tiêu đề và plaque phụ đề (đo viền): tâm **539,5** mọi khung, outro 539,5. Chữ trong plaque (ink): 538–540 (≤2 px do sidebearing/dấu câu, không phải dịch bố cục).
- Cụm hình (loại hàng rộng): hook 541,5–542 (đo gồm trăng; nhóm chính ~+1); 2a **533** (đo 195–871 gồm mặt trời/mây đối xứng ngầm; cổng + nhà mắt thấy cân) — số đo thô, cần xét: cổng/nhà ở 4,0–5,0 s đối xứng quanh 540 khi đo bằng mắt (nhà 197–881 → 539, đã ghi vòng 1); 2c–3e 539,5–541; 4a–4e 539–542; **4g 30–31 s +4 (217–871, tâm 544)** (vòng 1 ghi −2,5…−3); nhịp 6–10 539–540,5; 11 539,0–540,0; 12 **539,0** (181–897, gồm đường nền; nhóm 5 nhân vật loại đường: cân).
- Kết luận: không có cụm lệch >4 px; cụm mặt trước lệch 1–4 px như vòng 1–2 (m1, minor), mặt sau/chữ/outro đạt ≤1 px. Không có ngoại lệ lớn.

### Chống regression
Xem full-res nhịp 2 (5 s), 4 (30 s), 11 (75 s), 3a, 3b, 7b, hook, 12: bố cục, chữ, cartouche nhịp 11 (một lần fade-in, đo đỏ không bật–tắt) y như vòng 2. Chữ trên hình khớp script; SRT 32 cue, không đổi (mtime 03:44, trước render). ffprobe: H.264 1080×1920 **24 fps** (ngoại lệ Lemo theo docs/04+06), AAC; 82,625 s (≤ 90 s). ebur128 chạy lại: **−14,0 LUFS**, LRA 3,0 LU. MD5 `c05ebcc8…` khớp. `git diff` cast.js demo: chỉ thêm `opt.bow/look`, nhánh mặc định giữ nguyên (`face(..., {fx:0})` = mặc định `fx=0`); cast.js riêng của ds52–57, 60 không bị đổi. Không có lỗi mới ngoài mục «còn lại» dưới đây.

### Còn lại (minor, không chặn)
n12-a «cúi đầu» đọc yếu / dân chỉ chếch mắt; n12-b cảnh thưa (cụm ~220 px); m1 lệch 1–4 px; m4–m9, m11–m13 như vòng 2; mặt trăng vắt mép trời 3a–3b.

### Cần NGƯỜI NGHE (không có tai; âm thanh không đổi)
- **Đầu nhịp 2 «Làng giờ có năm xóm»** (Whisper nghe «Tạm giờ»): nếu người nghe cũng nghe «Tạm giờ» thì **blocker nghĩa**, thu lại nhịp 2.
- «trễ», «dồn», «gãi», «sân đình», «ùn», «kẻo», «cháy», «ưu tiên»; «chặn», «chỉ huy», «báo tin».
- `incident response`, `incident commander`, `unity of command`, `containment`; «ứng phó sự cố».
- Tiếng mõ/log drum nhịp 6 có lấn lời không; khoảng lặng 3,3 s (42,7–45,96 s) sau nhịp 6; nhạc/ồn người có che VO không; nhịp ngắt câu nhịp 3–4 (~250 âm tiết/phút).

### Kết luận vòng 3
Hình và kỹ thuật **đạt**: 0 blocker, 0 major (MJ1 và MJ2 đã hết); còn minor. `gates.qa: pending`, chờ người nghe VO + mix. Nếu người nghe phát hiện từ đọc sai: ghi `pronunciation.tsv`, thu lại nhịp, dựng lại, QA lại phần bị ảnh hưởng.
