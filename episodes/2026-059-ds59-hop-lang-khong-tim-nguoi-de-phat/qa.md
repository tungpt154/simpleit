# QA — tập 59 «Họp làng không tìm người để phạt»

## QA lần 1 (2026-11-11), bản MD5 `fd656778ece344d5f92d4ec0e2ebb861`

**Kết quả: ĐẠT, 0 blocker, 0 major, 8 minor. `gates.qa: passed`**, kèm xác nhận của chủ kênh (mục cuối).

Người kiểm độc lập, chỉ đọc và đo, không sửa video/script. Đã trích 167 khung (2 khung/giây) ở 1080×1920 gốc; xem full-res các nhịp 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13 và outro (đặc biệt 6, 7, 10, 11), crop phóng 3× quanh tờ biên bản, đồng hồ cát nhỏ, quả cân.

## Kỹ thuật (đo trên file)
- ffprobe: H.264, **1080×1920, 24 fps** (ngoại lệ Lemo theo `docs/04`/`docs/06`, như ds58/ds60), AAC 48 kHz stereo; **83,33 s** (≤ 90 s đạt). MD5 khớp `render-log.json`.
- ebur128: **−14,0 LUFS** tích hợp, LRA 2,7 LU, **true peak −1,8 dBFS** (không clip). Đạt.
- Khoảng lặng ≥ 0,7 s: 19,4; 31,0; **43,6–45,5 (1,9 s)**; 51,5; 74,8; 79,9 s. Phần lớn là ngắt nhịp tự nhiên; khoảng 1,9 s giữa nhịp 7 và 8 hơi dài (m4).
- `layout-check.json`: 0 lỗi, 650 khung, plaque không tràn (chỉ tham khảo).
- Nhấp nháy: chỉ dissolve giấy/lật mặt, không có nhấp nháy tần số cao.

## Tâm x=540 (luật #10), tự đo trên pixel
- Đo bằng ffmpeg (lọc mực tối, cột x 80–1000 để bỏ viền khung) trên 167 khung, không dùng `layout-check.json`.
- **Cartouche tiêu đề: 159/159 khung có chữ nằm trong ±1 px của 540** (8 khung không có tiêu đề: 70,0–70,5 s lật mặt; outro 80,5–83 s, outro không có cartouche đầu). **Plaque phụ đề: 156/156 khung có chữ trong ±1 px** (11 khung trống giữa các cue). Đạt.
- Outro (ấn đỏ + khung «làng hư cấu/TTS» + khung «Follow…»): nhìn full-res, đều đối xứng trục giữa. Đạt.
- Cụm hình chính: ước lượng bbox mực tối không đủ tin cho nhân vật/đồ vàng (khung 6–8 s ra 465, 52,5–54,5 s ra 532, 14,5–18 s ra 537–548 chỉ vì phần vàng/nhạt không tính). Xem tay full-res: nhịp 1, 3, 5, 8–13 đối xứng quanh 540; nhịp 2 (cây đa trái, quả cân phải) và nhịp 13 (cụ Bá trái, nhà phải) có bbox cụm ≈ 182–898 → tâm ≈ 540, bù đúng như storyboard. Không thấy lệch lớn kiểu ds57. Không có khung nào cần ghi lệch.

## Nội dung
- **Chữ trên hình ↔ script v1.2:** khớp: «Cả làng chỉ một người · chưa ai hỏi "vì sao"», «Đình Sinh · năm xóm», «Họp để tìm người có lỗi» + «bác Thiết: nhận lỗi, chịu phạt», «Tháng sau: thấy sai · lặng lẽ sửa · không nói» + «lần sau: ai cũng giấu», «Đổi cách họp» + «không ghi để phạt», `BLAMELESS POSTMORTEM` + `impact` / `contributing factors` / `action items` + «biên bản sau sự cố», «Hỏi: vì sao cách làm để lỗi xảy ra?» / «không hỏi: ai gây ra?» + hai dòng nhỏ «giả định mọi người có thiện chí, làm đúng với thông tin họ có» và «vẫn ghi rõ việc đã làm, không gắn tên lỗi», «Đổ lỗi → dễ giấu vấn đề» + «đổi một người → cách làm vẫn y nguyên → lỗi dễ lặp lại», «Không đổ lỗi ≠ không ai chịu trách nhiệm sửa» + «mỗi việc sửa: owner + priority + theo dõi đến khi xong», «Giá: tốn thời gian» + «viết cả khi đã yên», «Khác với làng:» + «không nhờ trí nhớ» + «việc sửa theo dõi đến khi xong», cartouche đỏ nhịp 12 nguyên văn, «Tập sau: Cố tình đóng cây cầu một khắc».
- **VO ↔ phụ đề ↔ script (qua SRT/`cues.json`):** 34 cue (33 lời + outro) khớp từng nhịp script. «Họp để tìm người có lỗi.» (cue 5, 8,44–9,96 s) đúng chữ ở phụ đề và tiêu đề nhịp 3. Thuật ngữ `blameless postmortem` đúng chính tả. Không cue quá 2 dòng, không cue < 1,2 s, không chồng thời gian. Teaser nhịp 13 khớp script.
- **Không có:** «thị trấn», «vùng», số dân, tên hãng, «mùa 3» (grep SRT + `content.json` + xem hết khung).
- **Nhãn opinion/experience:** câu kết nhịp 12 là câu kết series (OPINION kiểu trích dẫn, có ngoặc kép); «dễ», «thường», «Ở nơi làm tốt» còn nguyên, không câu nào tuyệt đối hoá. Đạt. Không có số liệu trên màn hình.
- **Outro:** ấn đỏ + «Làng Đình Sinh là làng hư cấu» + «Giọng đọc được tạo bằng TTS» + «Follow kênh và ấn thích để không bỏ lỡ video mới!» nguyên văn. Đạt.
- **PII/nhạy cảm:** không có (hình vẽ, không terminal/tab/tên thật). Đạt.
- **Không bạo lực:** phạt chỉ là bó gậy tre vàng nằm đất trước chân bác Thiết (nhịp 3, ≈11–14 s); không ai cầm/giơ gậy, không đánh, không máu. Nhịp 5: gậy chỉ là biểu tượng gạch chéo nằm ngoài tờ. Đạt.
- **Mũi tên đen thay dáng giơ tay chỉ (nhịp 1, 3):** hiểu được. Bốn mũi tên đen hướng vào bác Thiết (nhịp 1), đầu mũi tên cách người ≈ 45 px, kèm tiêu đề «Cả làng chỉ một người»; nhịp 3 mũi tên hướng vào khoảng trống giữa vòng người rồi bác bước vào. Chấp nhận. Biểu tượng «ngón chỉ» ở nhịp 7/8 (hộp «ai gây ra?») nhìn giống tờ giấy gấp hơn là bàn tay; vẫn hiểu nhờ chữ và nét gạch chéo (m3).
- **Nhịp 10 thay ông Lành bằng biểu tượng người ngồi viết cạnh chồng biên bản:** ổn. Đồng hồ cát to + chồng biên bản + biểu tượng người đọc rõ, khớp lời «viết cả khi sự cố đã yên»; không mất ý so với script (script không nêu tên nhân vật cho nhịp 10).
- **Mô tả:** `publish.md` thuộc `publisher-prep`, chưa có ở tập này; không chặn gate QA (theo mẫu ds60). Khi viết phải có dòng TTS, dòng «làng hư cấu», ghi chú F7 trong script (≥ 1 link nguồn A + S1).
- **Licence:** `assets/LICENSES.md` + `CREDITS.md` có mặt (không kiểm lại từng mục, cùng bộ asset các tập trước).

## Khả năng xem
- **Hook (0–3 s):** đọc được khi tắt tiếng (tiêu đề 3 dòng + bác Thiết giữa cầm quả cân + bốn mũi tên chỉ vào + cụ Bá phía sau). Đạt.
- **Safe zone / độ đọc:** cartouche y ≈ 275–550, plaque y 1300–1450 (< 1470), hình trong x ≈ 180–900. Chữ nhỏ nhất ≈ 36 px (dòng nhỏ nhịp 7, `impact`/`contributing factors` đơn cách), tương phản cao. Dòng nhỏ nhịp 7 giữ ≥ 3 s. Đạt.
- **Chồng hình/chạm mép (full-res, 3×):** không có chữ/nhãn/khung chồng nhau. Khe nhãn nhịp 7, 9, 10 cách plaque ≈ 25–30 px (< 40 nhưng không chạm). Nhịp 6, 7, 10, 11: carve() sạch ở tờ biên bản, quả cân, đồng hồ cát lớn, gậy; không hở cạnh. Hai chỗ chạm nhỏ ghi ở m1, m2.

## Lỗi minor (không chặn gate)
- **m1 (nhịp 5, ≈ 24–31 s)** Trên tờ biên bản dán cột đình, đồng hồ cát nhỏ ở ô 3 chạm vạch đáy ô và sát đồng hồ cát lớn (khe ≈ 3 px ở 1×). Nhìn như hai đồng hồ lồng nhau. Nên dịch lên/trái 8–10 px nếu dựng lại.
- **m2 (nhịp 8, ≈ 47–50 s)** Biểu tượng «ngón chỉ» ô 1 hàng trên chạm mép phải khung ô (≈ 5 px). Mũi tên đỏ cong tới sát cạnh ô 3 (chủ ý).
- **m3 (nhịp 7–8)** Biểu tượng ngón chỉ khó nhận ra là bàn tay (xem trên).
- **m4 (43,6–45,5 s)** Im lặng 1,9 s giữa nhịp 7 và 8 (do kéo dãn đọc chữ); dài hơn các nghỉ khác (~0,7–0,8 s). Người nghe nên xác nhận có thấy hụt nhịp không.
- **m5 (nhịp 4, ≈ 19 s)** Vạch dọc nhỏ giữa mái quầy thứ hai ngay dưới tờ ghi (nét đen), không có ở hai quầy kia.
- **m6** Dấu nháy thẳng `"vì sao"` (nhịp 1) và `"…"` ở cartouche nhịp 12 dùng ngoặc kép thẳng, không phải “ ”. Nhỏ.
- **m7 (nhịp 2, ≈ 4–8 s)** Script viết «sân đình đông người», hình chỉ có 2 dân + đình + cây đa; thiếu cân bằng nhưng không sai nội dung.
- **m8** `pronunciation.tsv` vẫn toàn `ear?` (11 từ); header script ghi «~88 s», thực tế 83,3 s; storyboard còn ghi «Chưa có VO / mốc ước». Tài liệu cũ, không ảnh hưởng video.

## Việc chỉ tai người xác nhận được (reviewer không giả vờ đã nghe)
Reviewer **không nghe** VO/mix; ASR chỉ gợi ý, không thay tai người. Cần người nghe, theo `pronunciation.tsv`:
- **«Họp để tìm người có lỗi»** (ASR cũ nghe «học đề»), «bác Thiết» (nghe «bắc»), «bác nhận lỗi», «chợ rối», «Không ghi để phạt», «giấu vấn đề», «Cái giá», «nhờ trí nhớ ai», «Khác với làng», «theo dõi đến khi xong»; `blameless postmortem`.
- Khoảng lặng 1,9 s (m4), nhạc/tiếng mõ có lấn lời không, nhịp đọc nhịp 5 (~257 âm tiết/phút).

## Xác nhận của chủ kênh
Chủ kênh vừa nói **«ổn rồi»** sau khi nghe VO + mix (2026-11-11). Ghi nhận nguyên văn như xác nhận của chủ kênh cho mục nghe (phát âm, nhịp, mix); reviewer không suy diễn thêm phạm vi của câu này, và `pronunciation.tsv` vẫn để `ear?` cho tới khi chủ kênh tự điền.

## Kết luận
Hình, chữ, phụ đề, tâm x (cartouche/plaque/outro ±1 px), safe zone, kỹ thuật (83,33 s, −14,0 LUFS, −1,8 dBTP), không bạo lực, không «thị trấn/vùng/số dân», outro nguyên văn: **đạt, 0 blocker, 0 major**. Phần nghe được chủ kênh xác nhận «ổn rồi» (2026-11-11). **`gates.qa: passed`.**
