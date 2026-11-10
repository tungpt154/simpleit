# QA — tập 51 «Trong luỹ tre là người nhà?»

## QA lần 1 (2026-11-10) — bản MD5 `18fcc21c8e053aac05c0278050ca82e9`

**Kết quả: CHƯA ĐẠT — 0 blocker · 3 major · 12 minor (+ 4 hạng mục bắt buộc chờ người nghe). `gates.qa` giữ `pending`.**
Không phải vì "pending nghĩa là chưa chấm", mà vì **chưa ai nghe VO và bản mix**, nên agent không được chuyển `passed`; còn 3 major dưới đây thì kể cả khi nghe ổn vẫn phải sửa, render lại rồi QA lại (hash mới). Nếu người nghe bác bỏ M1 và chấp nhận M2/M3 (ghi vào storyboard), gate mới có thể `passed`.

Người kiểm độc lập, không phải người dựng. Chỉ đọc, đo, ghi `qa.md`; không sửa video/script/storyboard/SRT. Kết quả chỉ áp dụng cho hash trên. Whisper `medium` (beam 5) chỉ để ước phát âm và lấy mốc: **mọi chỗ lệch ghi bên dưới là kết quả ASR, KHÔNG phải nghe xác nhận.**

### Kỹ thuật (tự đo lại bằng ffprobe/ffmpeg, không dùng render-log)
- `md5` = `18fcc21c8e053aac05c0278050ca82e9` **khớp** `exports/render-log.json`.
- `ffprobe`: H.264 High yuv420p, **1080×1920, 24 fps** (ngoại lệ Lemo, `docs/04`), 2007 khung; AAC LC 48 kHz stereo ~249 kb/s. Video **83,625 s**, audio 83,611 s (≤ 90 s đạt; 30–90 s đạt).
- `ebur128` (peak=true): **−14,0 LUFS** (đạt ±1), LRA 3,3 LU, **true peak −1,7 dBFS** (≤ −1 dBTP đạt, không clip).
- `poster.jpg` 1080×1920, là khung nhịp 12 (cartouche đỏ + luỹ). Đạt.
- `layout-check.json` (người dựng chạy, tôi không chạy lại `check-layout.mjs`; chỉ tham khảo): 38 cue = 38 cue SRT, 14 nhịp, 653 khung, 30 plaque, 0 lỗi. **Nó không thấy M3** vì luỹ tre là nền (`{bg:true}` trong `scene.js`), cùng kiểu lỗi ds50 M2.
- `build.sh` đúng thứ tự `extend-pauses` → `align` → `prepare` → mix → render; `vo.original.*` còn.

### Lỗi major (3)

| # | Khoảng | Phát hiện | Đề xuất |
|---|---|---|---|
| **M1** | **75,87–76,02s** (hết nhịp 12, trước nhịp 13) | **Một cú nổ âm ~0,15 s cỡ tiếng nói, rồi cắt cứng.** `beat_12.wav` (3,60 s): lời kết thúc ~2,64 s (ASR), im −80 dBFS đến 3,38 s, rồi 3,40→3,60 s RMS 10 ms tăng −63 → −9 dBFS và file **dừng đột ngột** (mẫu cuối 0,36 ≈ −9 dBFS). Trong MP4: RMS 75,87–76,02 s = **−11,6 dBFS** (lời nhịp 12 = −13,8), bước nhảy mẫu 0,717 → 0,01 tại 76,02 s (click). Phổ dồn 3–8 kHz (−2,4 dB so với tổng; lời thường dồn 0,3–3 kHz) → giống tiếng rít/xì hơn nguyên âm; có thể là đầu một âm của câu kế bị TTS tràn rồi bị cắt theo độ dài nhịp. 13 nhịp còn lại: 10 ms cuối ≤ −64 dBFS (sạch). `vo.original.wav` cũng có (tương quan 1,0000), `vo.json` `asr_diffs` nhịp 12 không ghi. Whisper trên đoạn này ra "Hãy subscribe cho kênh…": đó là ảo giác quen thuộc của Whisper trên nhiễu, **không** dùng làm bằng chứng nội dung. **Chưa nghe nên không biết tiếng gì; coi là major tới khi người nghe bác bỏ.** | Cắt đuôi `beat_12.wav` quanh ~2,9–3,2 s (sau "cửa."), hoặc thu lại nhịp 12 seed khác; chạy lại `build.sh`; người nghe kiểm 74–77 s. |
| **M2** | 44,44–48,7s (nhịp 7); 63,48–66,1s (nhịp 10); 69,34–72,4s (nhịp 11) | **Chữ nội dung dưới ngưỡng ≥ 44 px của `docs/04`.** Theo `scene.js`: nhãn **«danh tính» / «quyết quyền» = 30 px** (hai nút "chỗ cả hệ thống dựa vào", lõi của nhịp 10); dòng nhỏ **«authentication ở đây: soi thông tin đã cấp, không đăng nhập lại» = 34 px** (đây là chốt chặn F7, hiểu nhầm "xác thực = đăng nhập lại"); nhãn «Rèn» / «Than» = 38 px. Mono (`implicit trust zone` 38, `perimeter firewall` 40) ≥ 36 nên đạt. Xem ảnh 64s và 47s: chữ 30 px nhỏ rõ so với phụ đề. Storyboard không ghi ngoại lệ. | Tăng lên ≥ 44 (tách nhịp/thu hẹp hình nếu chật, không thu nhỏ chữ), hoặc ghi ngoại lệ vào storyboard và để người duyệt. |
| **M3** | 3,74–6,3s (nhịp 2) | **Mái kho và mái đình đè lên hàng cọc luỹ.** Crop 3× ở 5,5s: mái kho (góc trái) che 2–3 cọc luỹ, mái đình (góc phải) che 2 cọc; luỹ chạy "sau" mái. Nhìn như hai nhà đứng trên vòng luỹ chứ không "bên trong luỹ". Các nhịp 3a/4a/5a/12 nhà cách luỹ ≥ 50 px, chỉ nhịp 2 lỗi. Checklist: đồ vật đè/chạm nhau = major. Mức major là phán đoán thẩm mỹ; người dựng/@designer có thể ghi là ý đồ chiều sâu nếu storyboard duyệt. | Dịch kho/đình vào trong hoặc nới ellipse ở hai góc trên, cách luỹ ≥ 12 px. |

### Lỗi minor (12)

| # | Khoảng | Phát hiện | Đề xuất |
|---|---|---|---|
| m1 | 26,98s; 27–29s; 44,44s | **Plaque/hình trễ so với lời đọc** (phụ đề thì khớp). Nhịp 5: lời «Tờ chỉ dùng đến hết buổi» 25,87–27,2s nhưng plaque «tờ: dùng đến hết buổi» + đồng hồ cát lớn mới hiện **26,98s** (trễ 1,1s), và hình chú Tào ✓/✗ (5f) hiện 28,5s khi câu «Vào được kho chưa chắc…» (27,37–29,2s) đã đi hơn nửa; trong 21,58–26,98s plaque «Cửa nào cũng…» đứng yên 5,4s trên 3 cảnh. Nhịp 7: «mỗi tài nguyên…» hiện 44,44s vs lời 43,68s (trễ 0,76s); «least privilege» hiện 47,38s, khi «chỉ đủ quyền cần dùng» đã nói từ 46,96s (trễ 0,4s) và plaque lúc đó còn «theo phiên». Nguyên nhân: quy tắc ≥ 0,3 s/từ, ≥ 1,2 s đẩy chunk (nhịp 5 là nhịp dày nhất: 7 plaque/12s, đúng như người dựng tự thấy). Không vượt khả năng đọc nhưng hình chậm hơn tiếng. | Gộp/rút plaque nhịp 5 (bỏ 2 "hold"), hoặc cho `extend-pauses` chèn thêm sau câu 4. |
| m2 | 72,42–73,28s (nhịp 12) | **Cartouche đỏ son nhấp nháy khi vào**: hiện dần đến đặc (72,61s), **biến mất 72,65–72,94s (0,3s)**, rồi hiện dần lại (72,98–73,28s). Đo vùng 800×300: R-trung bình 204 → 231 (giấy) → 198. Chỉ đọc trọn từ 73,28s đến 76,77s = **3,5 s cho 14 từ** (< 0,3 s/từ = 4,2 s; có phụ đề trùng chữ nên vẫn đọc được). Đây là câu kết của series, mảng màu bão hoà lớn nhất tập. | Xem chuyển cảnh nhịp 11→12; chỉ nên một lần hiện. |
| m3 | 9,0–13,1s; 17,05–19,5s; 63,5–66,1s | **Ngắt dòng phụ đề giữa cụm khoá** (bộ vẽ tự xuống dòng): «luỹ \| tre rồi thì là người nhà» (cue 4), «nhưng chỉ tra tên tự \| xưng» (cue 6, cụm lõi), «sang cả phường. Ở \| đình, chẳng ai hỏi.» (cue 9), «quản lý danh \| tính» (cue 31). Có thể đây là "cue chia cưỡng bức" người dựng nói; cue SRT không cắt giữa cụm (xem phần Phụ đề) nhưng dòng hiển thị thì có. | Dùng `balanced()`/ngắt dòng thủ công cho 4 cue này. |
| m4 | 34,75–36,85s; 48,73–51,4s | **Tiêu đề mồ côi một từ ở dòng cuối**: «trong mạng = vùng / thường được tin / **ngầm**» (nhịp 6), «Hạn chế, không chặn / **hết**» (nhịp 8). | Ngắt dòng cân bằng. |
| m5 | 61–66s; 66–72s | **Ô trống không icon**: nhịp 10a hai ô "chốt" xanh rỗng (khác nhịp 7 có icon tờ+sổ), nhịp 11 ô chốt đỏ rỗng giữa Rèn → Than. Đọc thành ô trống (như ds50 m3). Icon tờ (hình chữ nhật có dòng và ô đỏ góc) cũng gần giống phong bì thư, mà "thư/hòm thư" là message queue (season-2 §5). | Thêm icon tờ+sổ vào chốt; cân nhắc icon tờ khác phong bì. |
| m6 | 0–3,7s (nhịp 1) | Tâm cụm hình **540,5–541,5** (lệch tới +1,5 px) do camera đẩy 3%. Plaque tiêu đề/phụ đề 540,0 ổn định. Ngoài ngưỡng 1 px 0,5 px nhưng nằm trong sai số đo (±0,5) và giống ds50 nhịp 1. | Chấp nhận hoặc ghi vào storyboard. |
| m7 | 12,5–13s; 17–19,5s; 22,5–24,5s | **Bàn sổ + ông Lành giống hệt giữa "gian giữ sổ" (3c/4c) và "nơi cấp" (5b)**. Script F6 / storyboard muốn hai nơi tách hẳn, người lạ không tới bàn cấp, để không ngụ ý nơi cấp bị xâm nhập. Trên hình cùng bàn, cùng sổ mở, cùng ông Lành; ở 4c người lạ đứng sát bàn (≈ 20 px), nên người xem khó phân biệt. Storyboard 3c còn tự ghi "ông Lành ngồi cạnh bàn có sổ" nên chưa nhất quán. Chuyển @fact-checker/@storyboarder quyết. | Đổi hình gian giữ sổ (người giữ sổ khác ông Lành, hoặc bàn khác), hoặc để người duyệt chấp nhận. |
| m8 | 76,8–79,9s (nhịp 13) | Người giữ cửa (xanh, gậy) đứng sát bên trái **cửa nhỏ** đen to; script nói "cửa nhỏ sau kho lương **không có người**". Đọc thành có người canh cửa; cửa đen đặc to hơn nhà bên cạnh. Có 1 vòng tròn trống trên cao (trăng) đọc như ô rỗng. | Dời người giữ cửa ra xa cửa; thu nhỏ/giữ vẻ "cửa nhỏ". |
| m9 | 31,33 / 31,55s; 25,09s | **Âm thanh cần nghe**: hai tiếng log drum (mõ) trong MP4 đo RMS −35,9 dBFS, đỉnh −23,7 dBFS (lời nhịp 5 RMS −13,6 dBFS; thấp hơn lời ~22 dB RMS), nhạc đàn tranh/sáo thấp hơn lời ~40 dB: không lấn lời nhưng "tiếng mõ là tín hiệu cố định" có thể nghe không ra trên loa điện thoại. Tiếng gõ gỗ khẽ ở 25,09s (nhịp 5, gain .025) lệch ~0,8s so với cảnh người lạ bị lắc đầu (5d bắt đầu ~25,87s) mà storyboard mô tả. | Người nghe quyết; cân nhắc tăng nhẹ mõ. |
| m10 | 59,27–60,78s; 79,49–80,82s; 30,61–31,63s | **Khoảng im** do `extend-pauses`: 1,51s (sau nhịp 9), 1,33s (sau nhịp 13), 1,02s (sau nhịp 5); phụ đề tắt, plaque còn. Các khoảng khác 0,30–0,75s. Chủ ý để đọc plaque. | Người nghe quyết có hẫng không. |
| m11 | 72,4–76s | Con ấn đỏ dưới phụ đề (tâm 540, y≈1495–1550) nằm trong vùng tránh UI dưới (y > 1470). Chỉ trang trí (storyboard ghi); phụ đề đáy y≈1411 đạt. | Chấp nhận. |
| m12 | `assets/LICENSES.md`; `CREDITS.md` | Dòng "Đàn tranh, sáo (flute), chiêng nhỏ, trống khung — VCSL": theo `lemo-opuscar/core/audio/INSTRUMENTS.md`, `flute` là **VSCO 2 CE**, chỉ `dan_tranh`, `gong2`, `frame_drum` là VCSL. Đều CC0 nên không rủi ro, chỉ sai nguồn. CREDITS tóm tắt cũng ghi "sáo từ VCSL". | Sửa nguồn của sáo. |

### Hình, bố cục, khả năng đọc

**Tâm x=540** (12 fps, 1004 khung đo pixel; tâm = (trái+phải+1)/2):
- Plaque phụ đề: mép **138–941, tâm 540,0** ở 942/942 khung có plaque; plaque tiêu đề **138–941, 540,0** ở 932/932 khung. Không khung nào lệch.
- Cụm hình chính (vùng giữa hai plaque, ≈700 khung ổn định, bỏ khung chuyển cảnh): **540,0** ở nhịp 2–10, 12–14; nhịp 1 540,5–541,5 (m6); nhịp 11 540–541; độ lệch lớn nhất mọi khung ổn định **1,5 px**, không khung nào > 1,6 px. Biên x: nhịp 1 191–889, 2–4 195–885, 5 190–888, 6–7 197–882, 8 197–882, 9 247–832, 10 213–867, 11 193–886, 12 195–885, 13 190–888; outro 138–941 (plaque), con ấn 457–623 (tâm 540,0). **Không chạm vùng tránh nút phải (x > 900)**; biên trái ≥ 190.
- Các giá trị lệch (453–528) chỉ ở khung chuyển cảnh: 0,17s; 6,75s; 12,0s; 13,33s; 25,92s; 31,5–31,75s; 60,92s; 76,92s; 79,33s.

**Safe zone/cỡ chữ:** plaque tiêu đề bắt đầu y≈261–276 (> 250); tiêu đề 64 px, phụ đề 44 px, mono ≥ 38 px; nhãn nhỏ xem M2. Đáy phụ đề y≈1411 (< 1470). Khoảng art–phụ đề ở nhịp 7 (dòng nhỏ 34 px) = 19 px (≥ 12); vòng nét đứt nhịp 8b cách đáy tiêu đề 3 dòng ≈ 19 px (≥ 12, hơi sát).

**Thời gian đọc plaque** (`chunks.json`): mọi chunk ≥ max(1,2s; 0,3s/từ), ngắn nhất 1,2s («ZERO TRUST», «theo phiên (per-session)»); nhịp 12 xem m2.

**Chuyển cảnh/nhấp nháy:** 21 chỗ đổi khung mạnh (≈ 22–33% độ lệch trung bình khung) đều là hoà tan/đổi chunk 3–7 khung (≤ 0,3s), không lặp liên tục; 76,79s lớn nhất (32,8, chuyển nhịp 12 → 13). Dải hoa văn trên vắng 2–3 khung ở mỗi chuyển chunk, vắng liên tục ở outro (thiết kế). Ngoài m2 không thấy nhấp nháy.

**Khung đã xem bằng mắt** (đa số ở 720×1280; crop 2–3× ở 1080 cho 5,5s, 50,5/53,5s, 79,3s, poster): 1, 5, 8, 10,5, 12,5, 14, 16, 18,5, 20,5, 22,5, 24,5, 26,5, 28,5, 30,2, 31,8, 35,5, 39,5, 43, 45, 47, 47,8, 49, 51, 53,5, 55,5, 57,5, 59, 61,5, 64, 67, 69, 71, 73, 75, 76, 77,5, 79, 81,5, 83s; bảng 3 khung/giây 25,2–30,2s (nhịp 5) và 24 khung/giây 72,25–73,35s (nhịp 11→12). **Không thấy chữ chồng chữ; không tofu.** Hình đè duy nhất: M3. Mép nét: không thấy nét viền bị hở/cụt ở các khung hình đã hiện đủ (soát 5,5s crop kho/đình, mái và cột đình; 50,5/53,5s ô chốt; 79,3s cửa nhỏ). Một vài cọc luỹ có nét "gai" nhỏ ở đầu cọc (nét khắc chủ ý của style), không phải hở.

### Nội dung, an toàn
- **Chữ trên hình ↔ script v2.3** (`overlays.json` + nhãn trong `scene.js` ↔ cột «On-screen»): khớp từng ký tự 13/13 nhịp: «Cổng kiểm kỹ, người lạ vẫn đi khắp nơi»; «Trong luỹ tre · kho lương · đình · bốn phường»; «Trong luỹ = "người nhà"», «kho, phường: chỉ tra tên tự xưng», «đình: không hỏi»; «Một cái tên → vào kho, vào phường», «đình: không ai hỏi»; «Trạm, luỹ vẫn giữ», «Cửa nào cũng: soi tờ có dấu + tra sổ quyền», «tờ: dùng đến hết buổi», «Giá: đi đâu cũng trình tờ»; PERIMETER…, `implicit trust zone`, `lateral movement = …`; ZERO TRUST…, dòng nhỏ F7, `least privilege`; «Hạn chế, không chặn hết», «credential hợp lệ → …»; «Tập nguyên tắc kiến trúc», «thường chạy lai: zero trust + biên», `perimeter firewall`; «Giá: thêm bước kiểm → có thể chậm, phiền hơn», `identity management & policy engine`; «Khác với làng: …»; cartouche nhịp 12; «Tập sau: Bảy lớp rào quanh kho lương».
- **Visual ↔ storyboard/script** (đã thấy): một vòng luỹ bao xóm Chợ với một chỗ hở là trạm (nhịp 2, 3a, 4a, 5a, 12), không vẽ cổng làng cũ, không vẽ xóm khác; nhịp 1 chỉ hai đoạn luỹ hậu cảnh, người lạ giữa hai nhà, ông Cổng soi thẻ ở trạm; kho/phường người giữ cửa nghe bong bóng "…" rồi dò sổ, không nhìn thẻ (3b, 4b); đình để ngỏ, không ai hỏi (3c, 4c; xem m7); nhịp 5: trình thẻ một lần cho ông Lành, tờ có dấu đỏ + đồng hồ cát, mẫu dấu treo trên cửa, **người lạ đưa thẻ bài khác, bị ⊗**, chú Tào ✓ kho / ✗ phường rèn, hàng 3 dân chờ; nhịp 6: vòng nét đứt + ô cổng đỏ + chấm đi ngang; nhịp 7: **vòng nét đứt vẫn còn**, chốt mọc trước mỗi ô, chấm trình tờ + đồng hồ cát, ✓ ✗ ✗ (47,8s); nhịp 8: 3 ✗, rồi chấm cầm tờ thật qua đúng 1 chốt ✓; nhịp 9: danh sách ô đỏ + **hộp quà gạch chéo** + vòng nét đứt giữ nguyên, nhãn `perimeter firewall`; nhịp 10: hai ô viền đậm nối dây về ba chốt; nhịp 11: người/bánh răng → chốt; Rèn → chốt → Than **không qua gateway**; nhịp 12 quay về mặt trước, con ấn dưới phụ đề; nhịp 13: đêm, đèn lồng, cửa nhỏ (m8). Không dỡ luỹ/trạm.
- **Luật #9**: không vẽ cách lọt vào (nhịp 4a người lạ đã ở trong luỹ), không công cụ/bước kỹ thuật; không tên hãng/sản phẩm/số liệu; không mã/credential thật/PII/terminal/tab. **Đạt.**
- **Tiếng mõ chỉ nhịp 6**: `audio-design.json` `mo_at` = 31,33 / 31,55s (hai tiếng log drum trước VO nhịp 6 ở 31,63s) + gong nhỏ/trống khung khép đầu nhịp 6 (không phải mõ). Không thấy mõ ở nơi nào khác. **Đạt**, lưu ý m9.
- **Disclaimer + outro** (81,5s, 83s): con ấn đỏ tâm 540, plaque «Làng Đình Sinh là làng hư cấu» + «Giọng đọc được tạo bằng TTS», phụ đề «Follow kênh và ấn thích để không bỏ lỡ video mới!»; câu outro **nguyên văn** `series/dinh-sinh/outro.vi.txt` và `vo.json` nhịp 14. **Đạt** (bible §5).
- **Hook 0–3s**: tiêu đề «Cổng kiểm kỹ, người lạ vẫn đi khắp nơi» có ngay từ 0s, hiểu được khi tắt tiếng. **Đạt.**
- **Câu dẫn «Trong hệ thống,…»** nhịp 6; nhịp «Khác với làng ở chỗ» nhịp 11; câu kết nhịp 12 (OPINION series); teaser khớp hook ds52 (cửa nhỏ sau kho, đèn lồng; ds52 script nhịp 1). Không "luôn/không bao giờ" tuyệt đối. **Đạt.**

### Phụ đề SRT ↔ vo.json
- Ghép chữ 38 cue (bỏ dấu cách/dấu câu) so với `text` 14 nhịp của `vo.json`: **1057/1057 ký tự trùng khít**; `script.vi.md` cột VO (13 nhịp, bỏ «(tiếng mõ)») trùng khít `vo.json`. `cues.json` = 38 cue = SRT. Chính tả đúng («luỹ», «xưng», «perimeter», «lateral movement», «Zero trust», «Service»).
- Không cue chồng; cue ngắn nhất 1,2 s; cue đầu mỗi nhịp bắt đầu đúng `start` của nhịp (±0,01s); ≤ 2 dòng khi hiển thị (`layout-check` `more_than_two_lines: []`).
- Mốc cue ↔ lời (Whisper theo từng `beat_NN.wav` + `start`; sau đó đối chiếu điểm bắt đầu tiếng trong `vo.vi.wav`): **34/38 cue lệch ≤ 0,08 s** so với từ đầu tiên; 4 cue cho khác biệt lớn hơn vì ASR nhận sai từ đầu (cue 8 +0,32, cue 11 +0,49, cue 20 +0,74: neo vào từ thứ 2–3, không phải cue lệch thật). Cue hiện sớm hơn tiếng thật: cue 11 «cửa nào cũng soi tờ có dấu của đình,» hiện 21,70s trong khi tiếng bắt đầu sau khoảng lặng ở 21,96s (**sớm 0,26 s**, sát ngưỡng 0,25); cue 4 +0,12, cue 8 +0,09, cue 27 +0,10. Không còn lệch cỡ giây như ds50 M1.
- **Cue cắt giữa cụm:** chỉ **cue 25 | 26** («…ai có thông tin đăng nhập \| thật vẫn vào được…»: cắt trong cụm "thông tin đăng nhập thật"). 13/38 cue dài 43–57 ký tự không có ngắt dòng trong file SRT (hiển thị trên video tự xuống 2 dòng; nếu nền tảng nhận SRT thì thành 1 dòng dài). Ngắt dòng khi hiển thị: m3.

### VO và âm thanh — **bắt buộc nghe, chưa ai nghe**
- `extend-pauses`: tương quan `vo.original.wav` ↔ `vo.vi.wav` theo nhịp **1,0000 ở 13/13 nhịp lời, 0,9939 ở outro** (gối rìa); mọi `text` và `duration` giữ nguyên; thời gian chèn sau nhịp 3 (+0,05), 5 (+0,72), 6 (+0,41), 7 (+0,41), 9 (+1,21), 12 (+0,45), 13 (+0,73) = +3,98s (79,16 → 83,14s), khớp storyboard. **Không đứt giữa câu, không lệch nhịp.** Ngoại lệ: tạp âm cuối nhịp 12 (M1) có sẵn trong bản gốc và được giữ nguyên.
- Mức: lời đo −13,8 dBFS RMS ở 73–74,5s; nhạc + SFX thấp hơn lời ~38–51 dB (nhịp 6 −37,9, nhịp 12 −50,3); không lấn lời, nhưng gần như không nghe thấy nhạc (chờ nghe).
- Onset các nhịp 2, 4, 7, 8, 10, 12, 13, 14 bắt đầu ở −12…−23 dBFS ngay mẫu đầu (không fade) → có thể "mất phụ âm đầu"/click nhẹ khi nghe; chờ nghe.
- Phụ âm/từ khoá: bảng ASR (Whisper `medium`, beam 5, từng `beat_NN.wav`, chạy lại trong lần QA này). **Đây là ASR, không phải nghe:**

| Nhịp | ASR nhận | Khác script | Ghi chú |
|---|---|---|---|
| 1 | «Cổng soi thẻ bài kỹ, vậy mà người lạ vẫn đi khắp xóm chợ.» | khớp | |
| 2 | «Trong **lưới** tre là kho lương…» | luỹ→lưới | **luỹ** |
| 3 | «…trong **lý che** rồi… Kho phường có sổ quyền… tên tự **sưng**.» | luỹ tre→lý che; xưng→sưng | **luỹ**, **xưng**; «Kho, phường» nhận đúng (builder ghi "khoa phương", lần này đúng) |
| 4 | «…trong **lũy**, **sưng** tên người…» | xưng→sưng | «luỹ» đúng; **xưng** |
| 5 | «giữ **lưỡi**… **gửa** nào cũng… trong **lưỡi**. **Tơ** chỉ **dung**…» | luỹ→lưỡi (×2); cửa→gửa; Tờ→Tơ; dùng→dung | **luỹ**, **cửa nào cũng**, **tờ… dùng** |
| 6 | «…perimeter… Lateral Movement.» | khớp | tiếng Anh nhận đúng |
| 7 | «**DeloTrust** không tin chỉ vì…» | Zero trust→DeloTrust | **lõi của tập; nghe trực tiếp** |
| 8 | khớp | — | «đăng nhập» đúng (builder từng thấy "nâng") |
| 9 | «…món mua **vậy** là xong…» | về→vậy | **mới, builder chưa ghi**; nghe «mua về» |
| 10 | khớp | — | |
| 11 | «khác với làng ở chỗ… service gọi service…» | khớp | builder ghi "các quán", lần này nhận đúng; nghe để chắc |
| 12 | «đã vào trong **núi** tre…» | luỹ→núi | **luỹ**; + tạp âm đuôi (M1) |
| 13 | khớp | — | |
| 14 | khớp | — | |

  **«luỹ»**: ASR sai ở nhịp 2, 3, 5 (×2), 12; đúng ở nhịp 4 (builder đếm 5 nhịp). Đây là từ trên tiêu đề tập, xuất hiện ở 9 trong 13 nhịp: rủi ro lớn nhất của bản VO; **bắt buộc nghe**, nếu TTS đọc thành "lưới/lưỡi/núi" thì cần dòng trong `pronunciation.tsv` và thu lại nhịp 2, 3, 4, 5, 12. `series/dinh-sinh/pronunciation.tsv` chưa có dòng nào cho luỹ, xưng, zero trust, perimeter, lateral movement.
  Cũng nghe riêng: **«Kho, phường có sổ quyền, nhưng chỉ tra tên tự xưng»**, **«Xưng tên người có trong sổ»**, **«cửa nào cũng soi tờ có dấu của đình»**, **«Zero trust»** (nhịp 7), **«món mua về»**, **«Khác với làng ở chỗ»**, và 74–77s (M1).

### Tài liệu
- **Số âm tiết**: lệnh bible §6 chạy lại trong thư mục tập (`awk -F'|' '/^\| [0-9]/{print $4}' script.vi.md | wc -w`) = **319**, khớp header script v2.3, storyboard, `fact-check.md` (re-check v2.3). ≤ 330. VO thực 83,14s gồm outro và 3,98s nghỉ (319 âm tiết ≈ 230 âm tiết/phút kể cả khoảng nghỉ).
- **Header script** còn m1/m2 của fact-check v2.3: «Ước lượng ~80s ở ~220 âm tiết/phút (~72s ở 250/phút)» không khớp 319 (≈ 87s/77s; bản dựng 83,6s); câu «chạy trong thư mục tập 2026-11-01» đọc nhầm thành thư mục. **Chưa sửa.**
- **Fact-check m3–m6** (brief, sources, outline-s2, ds36 luỹ) là lệch tài liệu ngoài tập này, chưa kiểm lại trong QA này.
- **LICENSES.md**: dòng 1 đúng ID `2026-051-ds51-trong-luy-tre-la-nguoi-nha`; đủ VieNeu-TTS Apache-2.0, engine MIT, 5 font OFL (bản font + OFL trong `video/fonts/`), VCSL, VSCO CE, SFX tổng hợp; sai nguồn của sáo (m12). **CREDITS.md** dòng 1 đúng ID; khớp tóm tắt (cùng lỗi sáo).
- **`pronunciation.tsv` của tập**: 17 dòng toàn `ear?`, chưa có dòng `tts` nào; ghi chú ASR là của lần thu cũ (vd. «Khác với làng → Các quán», «Kho, phường → khoa phương») nay nhận đúng; thiếu nhịp 9 «mua về → mua vậy». Cần cập nhật sau khi người nghe.
- **Storyboard**: Metadata nháp đủ (tiêu đề, mô tả có dòng «làng hư cấu» + dòng TTS, hashtag, không tên hãng); mốc bảng «Mốc hiện hành» khớp `vo.json` mọi nhịp; «phim 83,64s» so với thực tế 83,625s (lệch 0,015s, không đáng kể). Storyboard 3c ghi «ông Lành ngồi cạnh bàn có sổ mở» trong gian giữ sổ (m7). Nhận định «check-layout sạch (653 khung, 0 tight)» đúng nhưng không bao gồm luỹ nền (M3). `publish.md` chưa có: chưa kiểm nhãn AI/nguồn hạng A trong mô tả.
- **`status.yaml`**: `stage: qa`, `fact_check: passed` (ghi chú re-check v2.3 khớp `fact-check.md`), `gates.qa: pending`, `updated: 2026-11-10`. Giữ nguyên `pending`; chỉ thêm ghi chú kết quả QA.

### Việc cần làm
1. **Sửa M1** (tạp âm cuối nhịp 12), **M2** (chữ nhỏ), **M3** (mái đè luỹ), nên sửa m1, m2, m3, m4, m5, m7, m8; render lại → hash mới → QA lần 2.
2. **Người nghe toàn bộ VO + mix (83s)**, nhất: nhịp 2, 3, 4, 5, 12 («luỹ»), 3–4 («xưng», «kho, phường»), 7 («Zero trust»), 9 («mua về»), 11, 74–77s (M1), tiếng mõ 31,3s, các khoảng im 59,3–60,8s / 79,5–80,8s, nhạc không lấn lời. Thu lại nhịp nào đọc sai từ lõi.
3. Nếu tai nghe ổn và đã sửa major: đổi `gates.qa` thành `passed` (chỉ con người).
4. Cập nhật `pronunciation.tsv` (tập hoặc series) theo kết quả nghe; sửa header script m1/m2; sửa nguồn sáo trong LICENSES/CREDITS.
5. Khi có `publish.md`: kiểm mô tả, nhãn AI/TTS, link nguồn hạng A.

### Cách kiểm
- `md5`; `ffprobe`; `ffmpeg ebur128=peak=true`; `silencedetect` trên `vo.vi.wav`; tương quan `vo.original.wav` ↔ `vo.vi.wav` theo nhịp; đo năng lượng/phổ đuôi và đầu mỗi `beat_NN.wav`.
- Whisper `medium` (beam 5, từng `beat_NN.wav` + `start` của `vo.json`) cho mốc từng từ và so với `cues.json`/SRT; so SRT ↔ `vo.json` ↔ `script.vi.md` ↔ `overlays.json` bằng chuẩn hoá chữ.
- Trích 1004 khung 12 fps; đo pixel tâm/biên plaque tiêu đề, plaque phụ đề, cụm hình chính (mặt nạ tối/bão hoà); đo vùng cartouche nhịp 12 ở 24 fps; xem tay ~45 khung + 3 crop + 2 bảng khung (danh sách ở trên).
- **Chưa làm:** nghe VO/mix; chạy lại `check-layout.mjs`; xem mọi trạng thái giữa giây của hoạt ảnh (mẫu 12 fps); xem trên app thật (safe zone UI).

---

## QA lần 2 — 2026-11-10 — bản MD5 `0701c0b99be89339a572ad528c4d2711`

**Kết quả: CHƯA ĐẠT ĐỦ ĐIỀU KIỆN `passed` — 0 blocker · 0 major · 11 minor còn mở (trong đó 5 minor mới: m13–m17; 2 lệch tài liệu m18–m19). `gates.qa` giữ `pending`.**
Ba major lần 1 (M1, M2, M3) **đã sửa thật** (đo và xem khung bên dưới). Gate vẫn `pending` vì **chưa ai nghe VO và bản mix** (agent không có tai; Whisper chỉ là ASR, **ASR ≠ nghe xác nhận**) và vì vài chỗ chỉ nghe mới kết luận được (đầu nhịp 13, «luỹ», «zero trust», mõ). Chỉ con người chuyển `passed`.

Người kiểm độc lập, không phải người dựng. Chỉ đọc, đo, ghi `qa.md` + ghi chú `status.yaml`; không sửa video/storyboard/SRT/script. Kết quả chỉ áp dụng cho hash trên.

### Kỹ thuật (tự đo lại)
- `md5` = `0701c0b99be89339a572ad528c4d2711` **khớp** `exports/render-log.json` và số người dựng báo.
- `ffprobe`: H.264 High yuv420p, **1080×1920, 24 fps** (ngoại lệ Lemo, `docs/04`), **1998 khung**; AAC LC 48 kHz stereo ~250 kb/s. Video **83,250 s**, audio 83,240 s (≤ 90 s, 30–90 s đạt).
- `ebur128` (peak=true): **−14,0 LUFS** (đạt ±1), LRA 3,1 LU, **true peak −1,7 dBFS** (≤ −1 dBTP, không clip).
- `poster.jpg` 1080×1920, là khung nhịp 12 (cartouche đỏ, luỹ + trạm, nhà, con ấn dưới phụ đề). Đạt.
- `layout-check.json` (người dựng chạy, tôi không chạy lại; tham khảo): 38 cue, 14 nhịp, **650 khung**, 30 plaque, 0 lỗi, `layout_tight` rỗng. Nó không kiểm luỹ nền, nên M3 tôi xem bằng mắt.
- `build.sh` đúng thứ tự `extend-pauses` → `align` → `prepare` → mix → render. Mọi `text` trong `vo.json` = `vo.original.json`.

### Kiểm lại ba major lần 1

**M1 — tạp âm cuối nhịp 12: ĐÃ SỬA (về mặt tín hiệu; chờ nghe).**
- Nguyên nhân gốc xác nhận: `vo.original.wav` nhịp 12 có lời tới ~2,6 s, im −80 dBFS đến ~3,38 s, rồi bùng ~0,2 s và dừng cứng (mẫu cuối 11808). `extend-pauses.py` giờ có `TAIL_CUT={12:3.0}` (tắt từ 3,0 s) + fade 4 ms vào / 10 ms ra mọi nhịp.
- Trên **MP4** (giải mã mono 48 kHz): RMS 74,7–76,3 s = −61…−72 dBFS (sàn nhạc), **đỉnh tuyệt đối 74,8–76,3 s ≤ 162 (mẫu 16 bit; 75,0–76,3 ≤ 38)**, bước nhảy mẫu lớn nhất 75,0–76,3 s = 6. **Không còn cú nổ 75,87–76,02 s, không còn click**. Bước nhảy lớn nhất 70–78 s (1126 ở 76,40 s = đầu lời nhịp 13, 6646 ở 72,81 s = nhạc/lời nhịp 12) là tín hiệu lời bình thường.
- **Lời nhịp 12 không mất âm cuối**: bao RMS 100 ms của bản gốc và bản mới **trùng từng khung** tới 2,6 s (−17…−32 dBFS), cả hai rơi xuống −59/−79 dBFS ở 2,6–2,8 s *trước* điểm cắt 3,0 s. Mẫu nhịp 12 giữa fade-in và điểm cắt: **chênh tuyệt đối = 0** so với `vo.original.wav`. ASR nhịp 12 bản gốc và bản mới **giống nhau** («…trong núi tre…»).
- 13 nhịp khác: **mẫu giữa nhịp chênh = 0 so với bản gốc** (chỉ 4 ms đầu / 10 ms cuối bị fade); 10 ms cuối mọi nhịp trong MP4 ≤ −61 dBFS (đa số ≤ −70). Không nhịp nào bị cắt hay lệch. Tổng chèn nghỉ +3,61 s (79,16 → 82,77 s), khớp storyboard.
- Khoảng im sau nhịp 12 (74,66–76,40 s) giờ là **1,74 s gần như tĩnh tuyệt đối** (sàn −70 dBFS; nhạc cũng thấp) trong khi cartouche đang hiện — xem m10.
- Lưu ý: tôi **không nghe** nên không khẳng định tai không còn nhận ra gì; số đo cho thấy không còn năng lượng nào.

**M2 — chữ nội dung < 44 px: ĐÃ SỬA.** `scene.js`: «danh tính»/«quyết quyền» = 44 (`nodeL … 44`, wrap 100, xuống 2 dòng), dòng «authentication ở đây: soi thông tin đã cấp, không đăng nhập lại» = 44 (`label … 44, wrap:740`, 2 dòng), «Rèn»/«Than» = 44, «zero trust» 44. Xem crop 1:1 ở 47,4 s (dòng authentication: chiều cao chữ ngang phụ đề, 2 dòng gọn) và 64,5 s («danh tính»/«quyết quyền» to rõ, hai ô cách nhau ~20 px) và các khung 43, 45, 49, 69, 71. Mono: `implicit trust zone` 38, `perimeter firewall` 40 (≥ 36 đạt). Khoảng cách theo hàng pixel: vòng nét đứt nhịp 7 → dòng authentication ≈ 13 px (≥ 12, sát); dòng authentication → plaque phụ đề ≥ 40 px; tiêu đề → hình nhịp 10 ≈ 32 px. Tâm hình xem bảng bên dưới.

**M3 — mái đè luỹ nhịp 2: ĐÃ SỬA.** Xem crop 3,0× ở 5,5 s: vòng luỹ cao hơn, mái kho (trái) cách cọc gần nhất ≈ 55–60 px, mái đình (phải) ≥ 100 px, các nhà phường không chạm; **không còn mái nào che cọc luỹ**. Khung 4,5 / 5,0 / 6,0 s tương tự. Nhịp 3a/4a/5a/12: nhà cách luỹ rộng, không chạm.

### Tâm x=540 và an toàn (khung 12 fps, 999 khung; tâm = (trái+phải+1)/2)
- Plaque phụ đề: mép **138–941, tâm 540,0 ở 942/942 khung**; plaque tiêu đề **138–941, 540,0 ở 933/933 khung**; outro 138–941.
- Cụm hình chính (mặt nạ tối/bão hoà, bỏ khung hoà tan, mẫu 0,5 s/lần):

| Nhịp | Tâm | Biên x | Ghi |
|---|---|---|---|
| 1 | 541,0–542,5 (zoom đẩy tới +3,5 ở đầu nhịp) | 195–888 | xem m13 |
| 2 | **542,0** (vòng luỹ 202–881) | 197–886 | **+2 px, xem m13** |
| 3 | 539,5–541,0 | 195–884 | |
| 4 | 539,5–541,0 | 189–892 | |
| 5 | 539,5–540,5 | 190–888 | |
| 6, 7, 8 | **540,0** | 197–882 | sơ đồ đã dời |
| 9 | 539,5 | 318–760 | |
| 10 | 540,0–540,5 | 213–867 | |
| 11 | 540,0–540,5 | 193–886 | |
| 12 | 540,0 | 195–884 | |
| 13 | 540,5 | 185–895 | |
| 14 (outro) | 540,0 | 138–941 | |

- Lớn nhất mọi nhịp **sau nhịp 2**: lệch 1,0 px (≤ 1 đạt). Biên phải lớn nhất 895 (< 900), biên trái nhỏ nhất 138 (plaque outro) / 185 (hình). Plaque tiêu đề bắt đầu y≈275 (> 250); đáy phụ đề y≈1451 (< 1470).
- Khoảng cách hình ↔ chữ ở các nhịp dời sơ đồ (đo theo hàng pixel tối): nhịp 6 tiêu đề (3 dòng, đáy y=552) → hình bắt đầu y≈597 (45 px), hình → phụ đề (y=1298) ≥ 250 px; nhịp 7 tiêu đề → ô «zero trust» ≥ 17 px, dòng authentication → phụ đề ≈ 43 px; nhịp 8 tiêu đề → hình 45 px; nhịp 10, 11 ≥ 32 px. **Chữ không sát phụ đề.**

### Kiểm từng nhịp (khung đã xem bằng mắt)
Đã xem ở 720×1280 hoặc 1:1: 0,5 · 2,5 · 4,5 · 5,5 (crop 3×) · 7 · 9,5 · 12,5 · 13,8 · 16,5 · 18,8 · 20 · 22,5 · 24,5 · 25,5 · 27 · 28,5 · 29,8 · 31,3 · 33 · 35 · 37 · 39 · 41,5 · 43,5 · 45,3 · 46,2 · 47,4 (crop) · 49,2 · 51 · 53 · 55 · 57 · 59 · 61,2 · 62,5 · 64,5 (crop) · 66,5 · 68 · 70 · 71,5 · 72,4 · 73,4 · 74,5 · 75,3 · 77 · 78,5 · 80 · 81,5 · 83 s và `poster.jpg`; dải 24 fps 71,8–74,2 s (cartouche).
- **Nhịp 5 (7 plaque/12 s):** `chunks.json` nay gồm 4 plaque khác nhau + 3 chunk giữ hình. Thời lượng hiện: «Trạm, luỹ vẫn giữ» 2,0 s; «Cửa nào cũng: soi tờ có dấu + tra sổ quyền» 4,22 s (cần 3,0); «tờ: dùng đến hết buổi» 3,52 s; «Giá: đi đâu cũng trình tờ» 1,95 s (cần 1,8). Plaque đổi cùng lời: «tờ…» hiện 25,79 s (lời 25,91 s), cảnh ✓/✗ khớp câu «Vào được kho chưa chắc…» 27,37 s. **Đọc kịp** (mọi chunk ≥ max(1,2 s; 0,3 s/từ)); m1 lần 1 (hình trễ so với lời) **đã sửa**. Cảnh người lạ đưa thẻ khác bị ⊗ rõ (khung 25,5 s).
- **Nhịp 12 (cartouche):** 24 fps 71,8–74,2 s: giấy → đỏ dần 72,05–72,30 s rồi **đặc ổn định (R194 G124 B104 không đổi) tới hết nhịp**, không còn hiện – biến mất – hiện lại. m2 lần 1 **đã sửa**. Đọc: hiện 4,35 s cho 14 từ (cần 4,2 s) — đạt sát. Tự nhiên: ổn, chữ kem trên nền đỏ, tương phản cao.
- **Nhịp 13:** cảnh đêm — trăng (nay **đặc vàng**, không còn vòng trống), đèn lồng, nhà phường, ông Lành, nhà kho + người giữ kho, cửa nhỏ đen. **Người giữ cửa đứng cạnh nhà kho, cách cửa nhỏ ≈ 180 px, không còn người sát cửa**; cửa nhỏ không có người ⇒ khớp «cửa sơ hở». m8 lần 1 **đã sửa**. Cửa đen đặc vẫn hơi to so với nhà bên cạnh, chấp nhận.
- **Nhịp 3c/4c:** gian giữ sổ ở đình nay có **người giữ sổ riêng** (đầu hói, áo đen cổ trắng, cầm sổ nhỏ xanh, không bàn) khác ông Lành (tóc bạc, râu, áo trắng, ngồi bàn ở 5b). 4c người lạ (nón rộng, áo đen) đứng giữa đình và người giữ sổ, cách người giữ sổ một đoạn, không chạm bàn cấp. m7 lần 1 **đã sửa**. Lưu ý nhỏ: áo đen người giữ sổ và người lạ cùng tông (m17).
- **Nhịp 6–8:** vòng nét đứt + ô cổng đỏ; chấm đi ngang; nhịp 7 vòng nét đứt còn, chốt mọc dần, ✓ ✗ ✗ khớp; nhịp 8 ✗✗✗ rồi chấm thật qua đúng 1 chốt ✓. Không chạm, không chồng, tâm 540,0.
- **Nhịp 9–11:** hộp đỏ danh sách + hộp quà gạch chéo + vòng nét đứt; nhịp 10 «danh tính»/«quyết quyền» 44 px rõ; nhịp 11 Rèn → chốt đỏ → Than không qua gateway. Ô chốt nay có icon tờ + sổ (m5 lần 1 **đã sửa**).
- **Outro:** con ấn đỏ tâm 540, plaque «Làng Đình Sinh là làng hư cấu», «Giọng đọc được tạo bằng TTS», phụ đề «Follow kênh và ấn thích để không bỏ lỡ video mới!». Đạt.
- **Chồng chữ/hình:** không thấy chữ đè chữ, không tofu, không nét hở ở khung đã xem. Hook 0–3 s: tiêu đề «Cổng kiểm kỹ, người lạ vẫn đi khắp nơi» có từ 0 s, hiểu được khi tắt tiếng.

### Phụ đề SRT ↔ vo.json ↔ ASR
- 38 cue = `cues.json` = layout-check. Ghép chữ 38 cue (bỏ dấu cách/dấu câu) so với `text` 14 nhịp: **1057/1057 ký tự trùng khít**. Không cue chồng nhau; cue ngắn nhất 1,20 s; cue đầu mỗi nhịp bắt đầu đúng `start` nhịp.
- **Cue không ngắt giữa cụm** trong SRT: kiểm tra từng ranh giới 38 cue; cụm khoá «luỹ tre», «tên tự xưng», «thông tin đăng nhập thật», «quản lý danh tính», «cách cũ là bảo vệ theo biên» **không bị cắt**; cue 25|26: lần 1 cắt trong cụm «thông tin đăng nhập \| thật»; nay cue 25 kết thúc ở «…đăng nhập thật» trọn cụm. Đạt.
- **Mốc cue ↔ lời** (hai cách độc lập): (a) `check-sync.py` + tôi so `words.json` (Whisper theo từng `beat_NN.wav` + `start`): mọi cue neo chính xác **|d| ≤ 0,06 s**; (b) điểm bắt đầu tiếng sau khoảng lặng ≥ 0,25 s trong `vo.vi.wav` (silencedetect −45 dB): 38 cue **lệch ≤ 0,15 s** (lớn nhất cue 15 «Giá: đi đâu cũng trình tờ» +0,15 và cue 34 «Service gọi service…» +0,15; không cue nào > 0,25 s).
- **Cue 11 «cửa nào cũng soi tờ có dấu của đình,» (21,96 s):** `check-sync` ghi d=+0,23 s «(anchor tok +1)» **không phải lệch thật**: ASR nghe «cửa» thành «gửa» (`words.json` đặt «gửa» 21,97 s, «nào» 22,19 s) nên công cụ neo vào từ thứ 2. Khoảng lặng thật trước «cửa» kết thúc **21,961 s** → cue hiện đúng lúc (+0,00 s). Lần 1 sớm 0,26 s: **đã sửa**.
- Các cue khác `check-sync` ghi «anchor tok +1/+2» (cue 8 +0,32; cue 20 +0,70; cue 32 +0,36; cue 24 +0,12) cũng là neo vào từ ASR nhận sai («sưng», «DeloTrust», «Các quán», «Có»), không phải lệch; cách (b) cho cue 8 −0,09 s, cue 20 0,00 s. Cue 32 «Khác với làng ở chỗ:» hiện 65,75 s, khoảng lặng trước lời kết thúc 65,788 s ⇒ cue sớm 0,04 s (bộ dò onset thô cho +0,65 s là dò nhầm điểm đầu lời mềm; kết luận theo silencedetect). Tôi tin cách (b) vì đo trên sóng âm.
- **Ngắt dòng hiển thị (xem khung):** cue 4, 6, 31 **đã sửa** («luỹ tre \| rồi…», «tên tự xưng.», «danh tính» liền). Còn lại: cue 9 «sang cả phường. Ở \| đình, chẳng ai hỏi.» (tách «Ở \| đình»), cue 21 «…một tài \| nguyên đều phải xác thực» và cue 26 «…chỗ tài \| khoản ấy được phép» (tách «tài \| nguyên/khoản») — xem m3.
- **ASR (Whisper `medium`, beam 5, từng `beat_NN.wav`, chạy lại ở lần này; ASR KHÔNG phải nghe xác nhận):**

| Nhịp | ASR nhận | Khác script | Ghi chú |
|---|---|---|---|
| 1 | «Cộng so thẻ bài kỹ, vậy mà người lạ vẫn đi khắp xóm chợ.» | Cổng soi→Cộng so | Hook; nghe |
| 2 | «Trong **lưới** tre…» | luỹ→lưới | **luỹ** |
| 3 | «…trong **lý che** rồi… tên tự xưng.» | luỹ tre→lý che | **luỹ**; «xưng» nhận đúng lần này |
| 4 | «…lọt vào trong **lĩ**, **sưng** tên người… vào **đường** kho» | luỹ→lĩ; xưng→sưng; được→đường | **luỹ, xưng, vào được kho** |
| 5 | «giữ **lưỡi**… **gửa** nào cũng… trong **lưỡi**. Tờ chỉ **dung**…» | luỹ→lưỡi (×2); cửa→gửa; dùng→dung | **luỹ, cửa nào cũng, dùng** |
| 6 | «cách **cũng**… perimeter… Lateral Movement» | cũ→cũng | tiếng Anh đúng |
| 7 | «**DeloTrust** không tin…» | Zero trust→DeloTrust | **lõi của tập; nghe trực tiếp** |
| 8 | «**Có** hạn chế kẻ lọt vào…» | Nó→Có | nghe |
| 9 | khớp (**«mua về»** nhận đúng) | — | lần 1 «mua vậy» nay đúng |
| 10 | khớp | — | |
| 11 | «**Các quán** làng ở chỗ…» | Khác với→Các quán | không ổn định (lần 1 đúng); **nghe «Khác với làng»** |
| 12 | «…trong **núi** tre…» | luỹ→núi | **luỹ**; không còn tạp âm đuôi |
| 13 | «Rồi, kiểm nhiều cửa rồi…» | **thiếu «Nhưng»** | xem m14; bản gốc cũng thiếu |
| 14 | khớp | — | |

   «luỹ» ASR sai ở nhịp 2, 3, 4, 5 (×2), 12 → **rủi ro lớn nhất của bản VO**, bắt buộc nghe; nếu TTS đọc thành «lưới/lưỡi/núi» phải thu lại nhịp 2, 3, 4, 5, 12 và ghi `pronunciation.tsv`.

### Âm thanh
- Mức: lời nhịp 5 RMS −15,1 dBFS (22–24 s); outro −17,0; nhạc/SFX thấp hơn lời ~38–50 dB, không lấn lời.
- **Mõ** (`audio-design.json` `mo_at` 30,96 / 31,18 s; sớm 0,37 s so với lần 1 vì nhịp 6 dời): đỉnh −28,8 / −26,7 dBFS, RMS −40,5 / −35,1 dBFS; lời nhịp 6 RMS ~−17 dBFS ⇒ mõ thấp hơn lời **~21–24 dB RMS, đỉnh thấp hơn ~25 dB**. Mõ còn đứng riêng trong khoảng lặng 30,48–31,29 s (0,81 s im quanh nó, sàn −44 dBFS ở 30,5–31,2 s). Có thể nghe được trên tai nghe, **dễ mất trên loa điện thoại** — xem m9.
- Onset đầu nhịp sau fade 4 ms: nhịp 2, 4, 7, 8, 12, 13 vào lời ngay ở −15…−24 dBFS trong 10 ms đầu (lời bắt đầu đột ngột; fade 4 ms chỉ tránh click, không mềm hoá phụ âm). Nhịp 13: ASR bản gốc **và** bản mới đều không nhận «Nhưng» — nguyên nhân có sẵn ở TTS (từ đầu rất ngắn/yếu), **không** do fade-in mới; chờ nghe — m14.
- `pronunciation.tsv` còn 17 dòng `ear?` + 1 dòng `fixed` (nhịp 12 đuôi) viết như đã có người nghe xác nhận 74–77 s: **chưa đúng** (xem Tài liệu).

### Đánh giá lại minor lần 1 mà người dựng chủ ý bỏ
- **m6 (tâm nhịp 1 lệch 1,5 px do zoom 3%)**: lần này đo lệch tới **+2,5 px** (541,0–542,5), ngoài ngưỡng 1 px. Chỉ ở đầu nhịp (camera đẩy), rồi dịu về ~541 rồi 540 ở nhịp 3. Không đủ để nâng; **giữ minor**, nhưng nay phải gộp vào m13 (nhịp 2 cũng +2 px) và nên ghi ngoại lệ vào storyboard.
- **m9 (mõ thấp hơn lời ~22 dB)**: **giữ minor, kèm điều kiện**: mõ là tín hiệu cố định của series; nếu người nghe không nhận ra mõ trên loa điện thoại thì nâng **major** (hỏng tín hiệu chuyển nhịp 6). Đề xuất đo bằng tai trên loa điện thoại trước khi qua gate.
- **m10 (khoảng im 1,2–1,8 s)**: các khoảng im thực nay: 1,64 s sau nhịp 9 (58,77–60,41 s), **1,74 s sau nhịp 12** (74,66–76,40 s, tăng so với ~1,15 s lần 1 vì đuôi tạp bị cắt), 1,44 s sau nhịp 13 (79,01–80,45 s), 0,81 s ở 30,48–31,29 s. Khi im, nhạc cũng gần như tắt (−60…−70 dBFS), nên là **im thật**, không phải nhạc nền. Đủ để đọc plaque/cartouche; **giữ minor**; nếu người nghe thấy hẫng 74,7–76,4 s thì nâng lên (không phải blocker).
- **m11 (con ấn nhịp 12 ở y≈1492–1552 trong vùng tránh UI dưới y>1470)**: storyboard ghi chủ ý, chỉ trang trí, phụ đề đáy 1451 < 1470 đạt. **Giữ minor, chấp nhận**; không nâng.

### Lỗi còn lại (0 blocker · 0 major · 11 minor)

| # | Khoảng | Mức | Phát hiện | Đề xuất |
|---|---|---|---|---|
| m3 | 17,05–19,5 s; 43,31–44,97 s; 52,6–54,4 s | minor (còn lại của m3 lần 1) | Ngắt dòng hiển thị: «sang cả phường. Ở \| đình, chẳng ai hỏi.» (cue 9), «…một tài \| nguyên đều phải xác thực» (cue 21), «…chỗ tài \| khoản ấy được phép» (cue 26). Không tiêu đề mồ côi một từ. | Ngắt dòng thủ công/`balanced` cho 3 cue. |
| m6/m13 | 0–3,7 s; 3,74–6,3 s | minor (m13 mới) | Tâm hình nhịp 1 là 541,0–542,5 và nhịp 2 là **542,0** (vòng luỹ 202–881): vượt ngưỡng ≤ 1 px của `docs/04` từ 1 đến 2,5 px; mắt không thấy. Nhịp 2 lệch có thể do bản sửa M3 (vòng cao hơn, nhà nhỏ hơn đặt không đối xứng); lần 1 đo nhịp 2 ở 540,0. | Căn lại hoặc ghi ngoại lệ storyboard. |
| m9 | 30,96 / 31,18 s | minor (có điều kiện nâng) | Mõ thấp hơn lời ~22 dB RMS. | Nghe trên loa điện thoại; nâng +6 dB nếu mất. |
| m10 | 58,8–60,4; 74,7–76,4; 79,0–80,45 s | minor | Khoảng im 1,4–1,7 s (nhạc cũng tắt). | Người nghe quyết. |
| m11 | 72,05–76,4 s | minor | Con ấn dưới phụ đề trong vùng tránh UI (y>1470). | Chấp nhận. |
| m14 | 76,40–76,6 s (nhịp 13) | minor | Lời vào đột ngột (−15 dBFS ngay 10 ms đầu), ASR cả bản gốc lẫn bản mới **không** nhận «Nhưng» ở đầu «Nhưng rồi… kiểm nhiều cửa rồi,» (cue 36 vẫn ghi «Nhưng»). Có thể TTS nuốt chữ; câu dẫn vào hook tập sau. | **Bắt buộc nghe 76,4–77,0 s**; nếu mất thì thu lại nhịp 13. |
| m15 | 41,97–43,27 s (nhịp 7) | minor | Plaque «không tin chỉ vì vị trí mạng» (7 từ) hiện **1,30 s**, dưới 0,3 s/từ = 2,1 s. Cố ý (`w` 1,3 vì chỉ lặp lời đang nói), phụ đề trùng chữ. «ZERO TRUST» 1,20 s đạt tối thiểu. | Chấp nhận hoặc kéo dài 0,4 s. |
| m16 | 40,77–48,36 s (nhịp 7) | minor | Khoảng cách vòng nét đứt → dòng «authentication ở đây…» ≈ 13 px (ngưỡng 12). Sát nhưng đạt; nhìn hơi dính vào đáy vòng. | Dời xuống 8–10 px nếu còn chỗ. |
| m17 | 13,19–19,5 s (nhịp 4c) | minor | Người giữ sổ đình (áo đen) và người lạ (áo đen, nón rộng) cùng tông, đứng cùng khung 4c; đủ khác (mặt, nón, sổ xanh) nhưng người xem tắt tiếng khó nhận ngay. | Đổi màu áo người giữ sổ nếu @designer đồng ý. |
| m18 | 1 / 2 | tài liệu | `pronunciation.tsv`: dòng `Nhịp 12 đuôi \| fixed` viết «Người nghe xác nhận 74–77 s» khi **chưa ai nghe**; các dòng ASR cũ («Kho, phường → khoa phương», «Xưng», «mua vậy», «Khác với làng») cần cập nhật theo ASR lần này (xem bảng). | Sửa thành `ear?` cho tới khi nghe. |
| m19 | `script.vi.md` dòng 6–7 | tài liệu | Header còn: «Ước lượng ~80s ở ~220 âm tiết/phút…» không khớp 319 âm tiết (bản dựng 82,77 s VO); «chạy trong thư mục tập 2026-11-01» đọc nhầm. Fact-check m1/m2 chưa sửa. | Đồng bộ. |

(11 minor còn mở: m3, m6/m13, m9, m10, m11, m14, m15, m16, m17, m18, m19.)

**Lỗi lần 1 đã đóng:** M1, M2, M3, m1 (plaque trễ lời), m2 (cartouche nhấp nháy), m4 (tiêu đề mồ côi), m5 (ô trống không icon), m7 (bàn ông Lành 3c/4c), m8 (người cạnh cửa nhỏ + vòng trống), m12 (nguồn sáo), phần lớn m3 (cue 4, 6, 31).

### Lệch tài liệu (đối chiếu bản mới)
- **Số liệu khớp**: âm tiết lệnh bible §6 = **319** (= header script v2.3, storyboard, fact-check); storyboard «phim 83.25s», «VO 82.77s», nghỉ chèn sau nhịp 3 +0,05 / 5 +0,35 / 6 +0,41 / 7 +0,41 / 9 +1,21 / 12 +0,45 / 13 +0,73 = **+3,61 s** (tôi tính lại từ `vo.json` − `vo.original.json`: khớp), mốc từng nhịp = `vo.json`, md5 `0701c0b9…` đúng.
- `assets/LICENSES.md` + `CREDITS.md` (dòng 1 đúng ID): đàn tranh, chiêng nhỏ, trống khung = VCSL; **sáo và log drum = VSCO 2 CE** (khớp `INSTRUMENTS.md`). m12 lần 1 đã sửa, không lệch.
- `pronunciation.tsv`: xem m18. `status.yaml`: `stage: qa`, `gates.qa: pending`; đã cập nhật ghi chú theo md5 mới.
- Storyboard 3c/4c, nhịp 2 («cách cọc luỹ ≥ 12 px»), 10/11 (44 px), 12 (con ấn dưới phụ đề) **khớp bản mới**. Chưa có `publish.md`.

### Việc cần làm
1. **Người nghe toàn bộ VO + mix (83 s)**: nhất nhịp 2, 3, 4, 5, 12 («luỹ»), 4 («xưng», «vào được kho»), 7 («Zero trust»), 11 («Khác với làng»), **13 (đầu «Nhưng rồi…» 76,4 s)**, mõ 30,96–31,2 s (loa điện thoại), im 74,7–76,4 s, nhạc không lấn lời. Thu lại nhịp đọc sai từ lõi.
2. Sau nghe ổn: đổi `gates.qa` → `passed` (chỉ con người). Cân nhắc sửa m3, m13, m16, m18, m19.
3. Cập nhật `pronunciation.tsv` (m18); khi có `publish.md` kiểm mô tả, nhãn AI/TTS, nguồn hạng A.

### Cách kiểm lần 2
- `md5`; `ffprobe`; `ffmpeg ebur128=peak=true`; giải mã MP4 → WAV mono 48 kHz đo RMS 5–100 ms, đỉnh, bước nhảy mẫu 70–78 s; so mẫu `vo.vi.wav` với `vo.original.wav` từng nhịp (chênh = 0 giữa fade); `silencedetect` −45 dB cho điểm bắt đầu lời; mốc từng mốc cue ↔ `words.json` (`check-sync.py`) và ↔ khoảng lặng.
- Whisper `medium` (beam 5) từng `beat_NN.wav` + nhịp 1, 12, 13 so bản gốc/bản mới.
- Trích 999 khung 12 fps; đo mép plaque (942 + 933 khung) và tâm cụm hình; 24 fps 71,8–74,2 s (màu cartouche); xem tay ~50 khung + crop 1:1 (47,4 s; 64,5 s; 5,5 s) + poster.
- **Chưa làm:** nghe VO/mix; chạy lại `check-layout.mjs`; xem mọi trạng thái giữa giây của hoạt ảnh; xem trên app thật (safe zone UI).
