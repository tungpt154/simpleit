# QA — tập 60 «Cố tình đóng cây cầu một khắc» (kết mùa 2)

## QA lần 1 (2026-11-11), bản MD5 `db8acf688a54406a4dc2a7fd4891de3b`

**Kết quả hình + kỹ thuật + nội dung: ĐẠT (0 blocker, 0 major, 9 minor).**
**Gate: `pending`**, vì còn mục chỉ tai người xác nhận được (cuối file). Chưa ai nghe VO/mix; reviewer không giả vờ đã nghe.
**Cập nhật 2026-11-11:** chủ kênh đã nghe VO+mix và xác nhận "ổn" (không ghi lỗi cụ thể) → `status.yaml` đặt `gates.qa: passed`. Các mục "cần người nghe" bên dưới giữ làm lịch sử; `pronunciation.tsv` chưa điền từng từ.

Người kiểm độc lập, chỉ đọc và đo, không sửa video/script. Đã tự trích 164 khung (2 khung/giây) ở 1080×1920 gốc, xem full-res các mốc: hook (2,5 s), nhịp 6a/6b (31 s, 32,5 s), nhịp 10 (62,5 s), nhịp 12 (75,5 s), nhịp 13 (78 s), outro (79,5 s), cộng toàn tập qua contact sheet để định hướng. Tâm x tự đo trên pixel (bộ giải PNG viết tay, không dùng `layout-check.json`) cho cả 164 khung.

## Kỹ thuật (đo trên file)
- ffprobe: H.264, **1080×1920, 24 fps** (ngoại lệ Lemo theo `docs/04`/`docs/06`, như ds58), AAC 48 kHz stereo; video 81,958 s, audio 81,939 s; **≤ 90 s đạt**. MD5 khớp `render-log.json`.
- ebur128: **−14,0 LUFS** tích hợp, LRA 2,6 LU, **true peak −1,7 dBFS** (không clip). Đạt. Khoảng lặng: 63,8–65,0 s và 74,9–75,9 s (tự nhiên theo nhịp 9/10, 11/12). Nhạc có lấn lời không: cần tai người.
- `layout-check.json`: 0 lỗi, 641 khung, plaque không tràn (chỉ tham khảo; số đo tâm bên dưới là tự đo).
- Nhấp nháy: chỉ dissolve giấy 0,25–0,5 s, không có nhấp nháy tần số cao.

## Tâm x=540 (luật #10), tự đo trên 164 khung
- Khung tiêu đề/cartouche: **540,0 (540,5 ở nhịp 8–9)** mọi khung. Plaque phụ đề: **540,0** mọi khung. Outro (ấn + hai dòng tuyên bố + lời kêu gọi): 540,0. Đạt ≤1 px.
- Cụm hình chính: đa số 539,5–540,5. Ngoại lệ nhỏ: **nhịp 4a/4b (15,5–17,5 s) 538,5** (−1,5 px), nhịp 4 (26,5–28,5 s) 539,0 (−1,0), nhịp 5/6 phần lớn 540,0. Lệch ≤1,5 px do bbox nhân vật bất đối xứng, mắt thường không thấy, không có lệch lớn kiểu ds57. Xếp **minor m1** (vượt ngưỡng 1 px của docs/04 thêm 0,5 px, chấp nhận như ds58).
- Nhịp 13 toàn cảnh chợ và «Hết mùa 2»: cụm 539,5–540,5; «Hết mùa 2» căn giữa.

## Nội dung
- **Chữ trên hình ↔ script v1.3:** khớp. Tiêu đề hook «Cụ Bá tự cho đóng cây cầu»; «Đình Sinh · năm xóm»; «Chưa lệ nào chạy thật»; «Báo trước cả năm xóm»; «số đo: đơn chốt mỗi khắc»; «giả thuyết: cầu đóng → số đơn gần như thường»; «Chỉ một cầu · chỉ một khắc»; «tụt quá mức đã định → mở lại ngay»; nhịp 6 «Giờ hẹn ✓ · cầu dao ✓ / một quầy gửi lại dồn dập ✗» + «số đơn tụt → mở cầu»; «Ghi chỗ hỏng → sửa», «Giá: tốn công · rủi ro thật»; `CHAOS ENGINEERING` + «thí nghiệm để xây niềm tin» + «⚠ không phải phá bừa»; `1 steady state`, `2 hypothesis`, `3`, `4`; `blast radius = phạm vi ảnh hưởng · giữ nhỏ`; «nên có: điều kiện dừng · đường lui», «sửa → thử lại», **«không thấy chỗ yếu → thêm niềm tin» đã có** (62,5 s, đọc rõ); dòng nhỏ «điều kiện dừng và đường lui là khuyến nghị thực hành, không phải một phần của định nghĩa»; «Khác với làng:» ; cartouche đỏ nguyên văn; nhịp 13 «Năm xóm · một chợ chung» + «Hết mùa 2».
- **Câu chốt mới:** phụ đề cue 33 (1:15,9–1:18,7) **«Năm xóm, một chợ chung. Chợ vẫn mở.»**, tiêu đề «Năm xóm · một chợ chung» khớp script v1.3. Không còn «Từ một làng đến năm xóm». Đạt về chữ; cách đọc «chợ chung» cần tai người.
- **Phụ đề ↔ VO ↔ script:** 34 cue (33 lời + outro), khớp từng nhịp script (đối chiếu `cues.json`/SRT với bảng nhịp); thuật ngữ `chaos engineering`, `steady state`, `blast radius`, `hypothesis` đúng chính tả; không cue quá 2 dòng, không cue <1,2 s, không chồng thời gian (`layout-check`).
- **Không có:** «thị trấn», «vùng», số dân, tên hãng, «mùa 3», teaser «Nhưng rồi…» (grep script + xem hết khung). Chữ lạ trên biển: biển chỉ «ĐÓNG» (biến chữ theo script), không chữ nào khác. Đạt.
- **Nhãn opinion/experience:** câu cartouche nhịp 12 là câu kết series (OPINION kiểu trích dẫn); «nên», «thường», «khuyến nghị thực hành» còn nguyên. Đạt. Không số liệu bịa; không có số trên màn hình.
- **Outro:** ấn đỏ giữa khung + «Làng Đình Sinh là làng hư cấu» + «Giọng đọc được tạo bằng TTS» + «Follow kênh và ấn thích để không bỏ lỡ video mới!» nguyên văn. Đạt.
- **PII/nhạy cảm:** không có (hình vẽ bằng mã, không terminal/tab/tên thật). Đạt.
- **Hình bạo lực nhịp 6b (≈29,5–33 s):** bóng đen 3–4 người «ùa ra đầu cầu» **giơ vật cầm tay** (dụng cụ/xô/gậy ngắn nhỏ, không hướng vào ai), không có đối đầu, không máu, không đập phá; Anh Tuần cầm đèn lồng, gậy tre như cột, mặt cười. Đọc là «quầy gửi lại dồn dập», rủi ro hiểu nhầm là đánh nhau: **thấp**. Cầu không bị phá (hook cầu nguyên, nhịp 3 là hình nhắc cầu gãy trong viền cũ). Đạt, ghi minor m3 vì vật giơ cao nhìn giống gậy/cuốc.
- **Mô tả:** `publish.md` thuộc `publisher-prep`; nháp trong storyboard đã có dòng TTS + dòng «làng hư cấu», không chữ về mùa sau.
- **Licence:** `assets/LICENSES.md` + `CREDITS.md` có mặt (không kiểm lại từng mục ở vòng này, cùng bộ asset ds58).

## Khả năng xem
- **Hook (0–3 s):** đọc được khi tắt tiếng (tiêu đề + cầu nguyên + tấm ĐÓNG đặt ngang cầu + cụ Bá và dân xì xào «…»). Đạt.
- **Safe zone:** tiêu đề y ≥ 275, plaque y ≈ 1300–1450 (<1470), hình trong x ~156–924 (nhịp 5 cụm rộng nhất). Chữ nhỏ nhất ≈ 36 px (khe nhãn nhịp 10), đọc rõ, tương phản cao. Đạt.
- **Chồng hình/chạm mép (full-res):** không có chữ/nhãn/khung chồng nhau. Nhịp 6a: bóng 3 người cách ô ống thăm ~35 px và quầy ~30 px, không chạm. Nhịp 10: 3 dòng khe nhãn kết thúc y≈1275, cách plaque ~25 px (<40 nhưng không chạm). Nhịp 12: dân đứng sau lan can (chủ ý). Không nhân bản nhân vật.
- **Thời gian đọc:** nhịp 10 gom 3 dòng nhãn + câu nhỏ (≈9 từ/câu) hiện ≥ 5 s, đủ.

## Lỗi minor (không chặn gate)
- **m1** Tâm cụm hình lệch tới −1,5 px ở nhịp 4a/4b (15,5–17,5 s); −1,0 ở 26,5–28,5 s.
- **m2 (hook 0–3 s và nhịp 12, 75–78 s)** Phần thân dưới (y ≈ 1200–1590) trống ~1/5 khung; nhịp 12 bảng «ĐÓNG» lệch trái (x≈330) nên cảnh thiếu cân, không phải lỗi tâm (cụm bbox 540) nhưng nhìn lệch.
- **m3 (6b, 29,5–33 s; 13, 76–79 s)** Bóng đen giơ vật cầm tay trông như gậy/cuốc; nên hạ vật hoặc đổi sang gói hàng nếu dựng lại.
- **m4 (nhịp 10, 62–66 s)** Khe nhãn 3 dòng cách plaque ~25 px (<40 px khuyến nghị); khối chữ dày.
- **m5 (nhịp 6, 30–33 s)** Hình bóng đen «người đưa tin» nhỏ, khó nhận ra là cùng quầy (chỉ có chữ giải thích).
- **m6 (nhịp 13)** Chỉ 3 ô nhìn lại (rút từ 6 theo D3 của storyboard), «ô (i) Cam» và (ii),(iii) nhỏ, 0,4 s mỗi ô: gần như không nhận ra khi xem lần đầu. Chấp nhận theo storyboard.
- **m7** `layout-check` xếp 0 lỗi nhưng tâm cụm hình thực lệch 1,5 px: kiểm của agent dựng dùng ngưỡng rộng hơn 1 px của docs/04.
- **m8** `pronunciation.tsv`: toàn bộ 9 từ còn `ear?`.
- **m9** Header script ghi «~81 s … ≈ 90 s», thực tế 81,96 s; storyboard còn ghi «Chưa có VO / mốc ước». Tài liệu cũ, không ảnh hưởng video.

## Cần NGƯỜI NGHE (chưa ai nghe; ASR chỉ gợi ý, không thay tai người)
Nghe hết VO trên bản mix rồi điền `pronunciation.tsv` (`ok`/ghi từ sai):
- **Câu chốt «Năm xóm, một chợ chung. Chợ vẫn mở.»** (75,9–78,7 s): ASR nghe «chợ trung». Nếu tai người cũng nghe «trung» thì **blocker về nghĩa**, thu lại nhịp 13. Cũng nghe ngắt câu ở dấu chấm.
- Từ nghi: «Cụ Bá» (ASR «Cố bá»/«Cụ 3»), «xóm Chài», «dồn dập» (ASR «ruôn dấp»), «giãn cách» (ASR «rãng cách»), «cầu dao» (ASR «cầu rào»), «chợ chung».
- Thuật ngữ Anh: `chaos engineering`, `steady state`, `blast radius` (nghe tự nhiên, không méo); `hypothesis` chỉ ở chữ.
- Tiếng mõ nhịp 8, nhạc/âm nền có lấn lời không; nhịp đọc nhịp 3–5 (~250 âm tiết/phút) có kịp tai không; 2 khoảng lặng ~1 s tự nhiên không.
Nếu có từ đọc sai: ghi `pronunciation.tsv`, thu lại nhịp, dựng lại, QA lại.

## Kết luận
Hình, chữ, phụ đề, tâm x (≤1,5 px, mặt sau/chữ/outro 540,0), safe zone, kỹ thuật (81,96 s, −14,0 LUFS, −1,7 dBTP), không mùa 3/thị trấn/số dân/chữ lạ, câu chốt mới có mặt đúng chữ: **đạt, 0 blocker/0 major**. **`gates.qa: pending`** cho đến khi người nghe VO + mix, đặc biệt «chợ chung». Nên sửa minor m2/m3/m4 nếu phải dựng lại vì âm thanh.
