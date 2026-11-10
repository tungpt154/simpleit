# QA — tập 50 «Sổ ra vào bị sửa»

## QA lần 2 (2026-11-10) — bản MD5 `37ef44413b43f0e911c638e2fc17cf54`

**Kết quả: PENDING — chờ người nghe VO + bản mix.** Hình và kỹ thuật: **0 blocker, 0 major**; 4 minor còn lại + 2 minor mới (bên dưới). Hai major lần 1 **đã sửa thật** (M1 phụ đề lệch lời đọc; M2 luỹ tre nhịp 14a lệch tâm). Gate **không được `passed`**: VO chưa ai nghe, Whisper `medium` vẫn nhận lệch cùng các từ lõi (nặng nhất nhịp 10, 3, 4, 9, 14), VO không thu lại nên bảng ASR lần 1 vẫn đúng nguyên.

Người kiểm độc lập, không phải người dựng; chỉ đọc và đo, không sửa video/script/storyboard. Kết quả chỉ áp dụng cho hash trên. Không có công cụ nghe; Whisper chỉ để ước phát âm và lấy mốc, **không thay cho nghe**.

### Kỹ thuật (tự đo lại)
- MD5 `37ef44413b43f0e911c638e2fc17cf54` **khớp** `exports/render-log.json`. `ffprobe`: H.264 High yuv420p, **1080×1920, 24 fps** (ngoại lệ Lemo theo `docs/04`), AAC LC 48 kHz stereo; video **80,250s**, audio 80,241s (30–90s đạt). `mix.wav` 80,240s.
- `ebur128`: **−14,0 LUFS**, LRA 2,7 LU, **true peak −1,4 dBFS** (≤ −1 dBTP đạt, không clip).
- `layout-check.json` (người dựng chạy, chỉ tham khảo): 34 cue (khớp 34 cue SRT), 15 nhịp, 624 khung, 29 plaque, 0 lỗi.
- **Đúng thứ tự dựng**: `build.sh` giờ chạy `extend-pauses` → `align.py` → `prepare.py` (nguyên nhân M1 đã chặn); `tools/check-sync.py` mới. `words.json` hiện khớp mốc `vo.json` (xem dưới).

### Kiểm lại hai major lần 1
**M1 — phụ đề ↔ lời đọc: ĐÃ SỬA.** Làm độc lập, ba lớp:
1. Chạy lại Whisper `medium` (beam 5, word timestamps) **riêng từng `beat_NN.wav`** rồi cộng `start` của `vo.json`: mốc từng từ **trùng `video/words.json` tuyệt đối** (chênh tối đa 0,000s, cùng số từ mọi nhịp) → `words.json` đã đo trên VO đã chèn khoảng nghỉ.
2. Đo trên **khung mp4 (12 fps và 24 fps)**: thời điểm đổi vùng phụ đề so với `captions/ds50.vi.srt`: 34/34 cue khớp ≤0,06s. So từ đầu mỗi cue với mốc Whisper của từ đó: cue 25 «Mốc chỉ che các mục ghi trước lần gửi.» hiện **56,98–57,00s, lời «Mốc» 56,98s (lệch +0,02s**; lần 1: sớm 1,84s); cue 30 «không ai thấy…» 67,09–67,12s so với 67,09s (**+0,03s**; lần 1: sớm 2,34s); cue 29 64,75s so với 64,75s; cue 24 54,12s so với 54,12s; cue 27 60,99s so với 60,99s; cue 33 74,64s so với 74,64s; cue 22 48,21s so với 48,21s; cue 21 46,19s so với 46,19s; cue 10 20,70s so với 21,06s «Mỗi» theo Whisper nhưng bắt đầu nhịp 20,70s. **Nhịp 4, 9, 10, 11, 12, 14: mọi cue ≤0,05s so với Whisper.**
3. Đối chiếu **sóng âm** `vo.vi.wav` (RMS 10ms, tìm điểm bắt đầu có tiếng sau khoảng lặng ≥60ms gần mốc cue): 34 cue, **30/34 lệch ≤0,13s; ngoại lệ (minor m6)**: cue 15 «và phải có người thật sự so.» đổi lúc 32,54s trong khi tiếng «và» thật tới **32,75s** (cue sớm 0,21s; từ 32,40 đến 32,70 là lặng, nên phụ đề kế tiếp hiện sớm trong khoảng nghỉ); cue 21 «từ mã mục…» 46,19s trong khi tiếng bắt đầu 46,00 (muộn 0,19s; mốc Whisper đặt «tính» 46,09, «từ» 46,19); cue 12 (−0,20) và cue 6 (+0,24) là do dò điểm lặng ngắn giữa cụm (dưới 60ms, biên từ), không phải lệch thật (Whisper và RMS cùng nhau ≤0,1s). Không còn cue nào lệch cỡ giây; nhịp 1–15 đều ≤0,21s.
- **Câu «Mốc chỉ che các mục ghi trước lần gửi»**: cue 25 56,98s và plaque «mốc chỉ che mục ghi trước lần gửi» đổi ở 57,00s (xem khung 12 fps), lời đọc bắt đầu 56,98s, kết thúc ~58,3s; plaque và cue **khớp** thời điểm. Nội dung phụ đề đúng script; chỉ Whisper nhận «tre cấp một» (xem ASR).
- **SRT ↔ VO**: ghép chữ phụ đề (bỏ dấu cách/dấu câu) so với `text` trong `vo.json` (bỏ «(tiếng mõ)»): **984/984 ký tự trùng khít**. `cues.json` 34 cue = SRT 34 cue.

**M2 — luỹ tre nhịp 14a: ĐÃ SỬA.** Quét lại **963 khung 12 fps** (cùng phương pháp mặt nạ lần 1, tránh vùng giữa hai plaque): nhịp 14 (73,3–77,2s) tâm **539,5** ổn định, biên **x 192–887** (lần 1: 136–978, tâm 557). Mép trái cách khung 192 px, phải 193 px (1080−887): đối xứng. Dưới vùng tránh nút phải (x>900): đạt. Xem 73,8s: hai đoạn luỹ vàng, ông Cổng (nón rơm) bên trái luỹ, dân nón lá giữa, người lạ mặt trống nón đen bên luỹ phải. Đạt.

### Tâm cụm hình mọi nhịp (963 khung 12 fps, ≤1 px)
| Nhịp | Tâm (px) | Biên x |
|---|---|---|
| 1 | 538,5–539,0 | 189–889 |
| 2 | 539,5 | 190–889 |
| 3 | 539,5 | 185–894 |
| 4 | 539,0–543,0 *(chỉ ở khung đổi cảnh 16,67s; còn lại 539,5)* | 184–893 |
| 5 | 539,5 | 192–887 |
| 6 | 539,5 | 186–893 |
| 7 | 539,5 | 207–872 |
| 8 | 540,0 | 361–719 |
| 9 | 539,5 | 269–810 |
| 10 | 539,0 | 220–858 |
| 11 | 539,5 | 269–810 |
| 12 | 539,5 | 187–892 |
| 13 | 539,5 | 193–886 |
| 14 | 539,5 | 192–887 |
| 15 (outro) | 539,5 | 137–942 |

Các giá trị 490–517 chỉ ở **khung hoà tan** (5,58s, 13,08s, 16,67s, 18,92s, 32,58s), không tính. Nhịp 1 có 538,5–539,0 (zoom 3%), ≤1,5 px, trong sai số. **Plaque tiêu đề và phụ đề**: 154 khung đo viền ngoài, mép 138–941, **tâm 539,5** ở 100% khung (sai ≤0,5 px). m1 cũ (hình chạm x>900) **đã sửa**: biên phải lớn nhất giờ 894.

### Xem khung đổi và chuyển cảnh ở độ phân giải lớn
Đã xem ở khung đầy đủ hoặc crop 2× các khung ở 4,5s, 11s, 20s, 26s, 53s, 56,5s, 60,5s, 66s, 73,8s và dải 24 fps quanh chuyển cảnh nhịp 2→3 (5,3–5,75s), 3→4 (12,8–13,5s), 4a→4b (18,75–19,25s), cộng nhịp 10, 11, 12, 13, 14.
- **Chuyển cảnh lộ mực 5,6s và 13,1s: ổn.** Dải hoa văn dưới (xoắn ốc + hình thoi) bị hoà tan theo kiểu mực loang từ phải sang trái: vài mảnh xoắn/thoi bị cắt dở, lốm đốm trắng-đỏ, nhưng **chỉ trong 2–3 khung (≈0,1s)**, hết ngay ở khung kế; plaque tiêu đề/phụ đề và khung viền không bị đứt. Ở 13,0–13,1s cả hai dải hoa văn (trên và dưới) tạm biến mất vài khung (khung nền giấy trơn) rồi hiện lại; nhìn như một lần đổi trang giấy, **không nhấp nháy mạnh** (độ đổi nhỏ, chữ giữ nguyên). Không thấy tofu hay vỡ hình ở mép cắt. Chỉ ghi nhận (m7).
- Nhịp 2: «Sổ ra vào = một loại sổ trực» sang «ai · lấy gì · lúc nào» đổi sạch; cuốn sổ ba cột (người, bao, đồng hồ) rõ.
- Nhịp 3: 3a người lạ + hai bao + trang «lấy 2 bao», 3b «lấy 1 bao» (không thấy tay hay cách sửa), 3c chú Tào + bàn + cụ Bá: rõ, không chồng nhau.
- Nhịp 10–11: **⇒ ≠ không tofu**: ở «f16b2c71 ≠ c351df0e ⇒ LỘ» và «tamper-evident ≠ tamper-proof», ký hiệu «≠» (Noto Sans Math) hiển thị đúng, gạch xiên dài, đọc được (khe giữa gạch xiên và «c» ~25 px sau khi thêm khoảng em, khá thoáng hơn lần 1). «⇒» hiện đúng. ⚠ ở nhịp 5 (26s) hiện đúng. → đúng.
- **Chồng chữ/hình**: không thấy hình hay chữ chồng nhau ngoài ý đồ ở các khung đã xem. Ô trống ở nhịp 12 (m3 cũ) **đã sửa**: hộp mảnh giấy giờ ghi `c351df0e` ngay giữa hai panel; ba ô nhỏ bên dưới panel trái là bố cục chủ ý (hàng ô tính lại). Ô «ĐÚNG» và các nhãn nhỏ cách nhau ≥25 px.

### Lỗi còn lại
**Blocker: 0. Major: 0.** Tất cả dưới đây là minor, không chặn gate; điều **bắt buộc** còn lại là nghe VO.

| Mức | Khoảng / nhịp | Phát hiện | Đề xuất |
|---|---|---|---|
| Minor (m2, còn) | 44–70s (mặt sau) | Bóng mờ của tranh mặt trước (ba người, điếm canh) vẫn xuyên qua nền mặt sau, thấy rõ nhất quanh «ĐÚNG» và các hộp ở 53–60s, 66s (nhịp 10, 12); độ đậm thấp, chữ vẫn đọc dễ. | Giảm bóng ma hoặc né vùng nhãn. |
| Minor (m4, còn) | 46,2–50s | Hai khoảng im: 50,2–51,35s (sau nhịp 9) và 71,2–72,6s (sau nhịp 13), phụ đề tắt, plaque còn. Chủ ý để đọc plaque. | **Người nghe** quyết định có hẫng không. |
| Minor (m5, còn) | 53s, 60s | «≠» đậm, gạch xiên dài (Noto Sans Math); đọc được, không tofu. | Tuỳ ý. |
| **Minor (m6, mới)** | 32,4–32,75s (cue 15) | Cue «và phải có người thật sự so.» hiện sớm ~0,2s so với tiếng «và» (đổi trong khoảng lặng giữa hai cụm), cue 21 («từ mã mục…», 46,19s) muộn ~0,19s so với điểm có tiếng; trên ngưỡng 0,15s nhưng không đáng kể khi xem. | Dời `t0` cue 15 về ~32,70s nếu muốn khít tuyệt đối. |
| Minor (m7, mới) | 13,0–13,1s | Hai dải hoa văn tạm mất ~0,1s trong khung chuyển «ink reveal» sau nhịp 3; chỉ ghi nhận. | Không cần sửa. |
| Minor (tài liệu) | `script.vi.md`, `fact-check.md` | Số âm tiết: script ghi 313, fact-check 325 (đo thật nên ghi lại); storyboard ghi «pause sau nhịp 2» nhưng thực tế khoảng thêm sau nhịp 2 ≈0,01s (thêm ở nhịp 4, 8, 9, 10, 13). | Đồng bộ. |

m1 (hình chạm x>900), m3 (hộp rỗng nhịp 12) **đã sửa**. Các mục lần 1 khác (kỹ thuật VO, chữ on-screen, PII, luật bất biến, fiction/TTS disclaimer, hook, liên tục ds49/ds51, license, tiếng mõ log drum) **không đổi** vì `overlays.json`, `vo.vi.wav`, `assets/LICENSES.md` không thay nội dung; xem lần 1 bên dưới.

### Nội dung, an toàn (đối chiếu lại)
- **Chữ on-screen vs script v2.2** (`overlays.json` ↔ cột «On-screen»): khớp từng ký tự mọi nhịp (gồm «Kho thiếu gạo · sổ vẫn sạch», «Sổ ra vào = một loại sổ trực», «Lệ mới: chỉ ghi thêm / sổ ở điếm canh / người vào kho không cầm sổ», «⚠ cầm cả cuốn thì tính lại được hết», `f16b2c71 ≠ c351df0e ⇒ LỘ`, «mốc chỉ che mục ghi trước lần gửi», `tamper-evident ≠ tamper-proof`, «muốn ngăn sửa: phương tiện ghi một lần», «Tập sau: Trong luỹ tre là người nhà?»). Mã hash 8 ký tự khớp `research/code/output.txt`. Không tên người trong ô log.
- **Luật #9**: nhịp 3 (kết quả «lấy 2 bao» → «lấy 1 bao», không thấy tay, dụng cụ), 5c (ôm cả cuốn sổ, không bước tính lại), 12 (người thức đêm bên đèn), 14 (không vẽ cách vào luỹ) **đạt**. Không số liệu, không tên công ty, không PII/terminal/tab.
- **Outro, hook, liên tục**: không đổi từ lần 1, đạt.

### Âm thanh — bắt buộc nghe (VO không đổi, ASR như lần 1)
Whisper `medium` (beam 5, từng `beat_NN.wav`, chạy lại lần này) cho **cùng** kết quả như lần 1:

| Nhịp | Nhận dạng | Khác script | Ghi chú |
|---|---|---|---|
| 1 | «Câu thiếu 1 bao gạo, sổ ra vào thì **chăng** nào cũng sạch.» | «Kho»→«Câu», «trang»→«chăng» | Hook; nghe. |
| 2 | «**Cổ giao** vào kho cũng là sổ trực…» | «Sổ ra»→«Cổ giao» | |
| 3 | «**Rổ** để ngay trong kho…» | «Sổ»→«Rổ» | **Bắt buộc nghe** từ «sổ» đầu câu. |
| 4 | «**U3** đổi lệ… anh **Tuấn**…» | «Cụ Bá»→«U3», «Tuần»→«Tuấn» | **Bắt buộc nghe** «Cụ Bá», «anh Tuần». |
| 5 | «ghi **ma** tóm tắt…» | «mã»→«ma» ở câu đầu | |
| 6 | «**Mền mối tối Mã** … xóm **lộ** giữ» | «Nên mỗi tối… Lụa» | Nghe «xóm Lụa». |
| 7 | «audit log, **vi** làm gì» | «ghi ai»→«vi» | |
| 8 | «**Ôc** chỉ ghi thêm… quản **lóc**» | «Log»→«Ôc»/«lóc» | Nghe «log». |
| 9 | «**Vối** mục mang mã…» (hash, hash chain đúng) | «Mỗi»→«Vối» | **Bắt buộc nghe.** |
| 10 | «**Hatch** không có **khóa**… giữ **lóc**… Mốc chỉ **tre cấp một** ghi trước lần gửi.» | `Hash`→«Hatch», `log`→«lóc», «che các mục»→«tre cấp một» | **Nặng nhất tập; bắt buộc nghe** câu «Mốc chỉ che các mục ghi trước lần gửi» là ⚠ phạm vi của mốc ngoài. |
| 11 | «Cách này phát hiện việc sửa, không ngăn được việc sửa.» | khớp | |
| 12 | «**Các** với làng ở chỗ…» | «Khác»→«Các» | Nghe «Khác với làng». |
| 13 | «Sổ ghi việc của ai thì người đó không được giữ.» | khớp | Câu kết. |
| 14 | «…người lạ đã ở trong **lũy tre** kho chỉ hỏi tên, trong lũy là người nhà.» | đúng (dấu «lũy»/«luỹ») | Nghe «luỹ tre». |
| 15 | khớp | — | |

Điểm khớp `pronunciation.tsv` (hàng `ear?`): audit log, hash, sổ, mục, anh Tuần, luỹ tre, xóm Lụa / mã. Không clip (true peak −1,4 dBFS); nhạc đàn tranh/sáo ducking theo `mix.py`, **chưa kiểm bằng tai**.

### Việc cần làm
1. **Nghe toàn bộ VO + bản mix (80s)**, nhất nhịp **3, 4, 9, 10, 14**, rồi 1, 2, 6, 8, 12; nhạc không lấn lời, tiếng log drum nhịp 7, hai khoảng im 50,2–51,35s và 71,2–72,6s. Nếu có từ lõi đọc sai (đặc biệt «che các mục ghi» ở nhịp 10), thu lại beat đó, chạy lại `build.sh` rồi QA lại.
2. Nếu tai nghe ổn (hoặc đã thu lại): đổi `gates.qa` thành `passed`. Khi đó cân nhắc m6.
3. Khi `publish.md` có: kiểm mô tả, nhãn AI/TTS, nguồn hạng A.
4. ds51 chưa qua QA; teaser ds50 phụ thuộc hook ds51.

### Cách kiểm lần 2
- `md5`, `ffprobe`, `ffmpeg ebur128=peak=true` trên MP4.
- Whisper `medium` (beam 5) chạy lại từng `beat_NN.wav` + `start` của `vo.json` → so từng từ với `words.json` (trùng), so với thời điểm đổi cue trên 1926 khung 24 fps vùng phụ đề (so với SRT), và với điểm bắt đầu tiếng trong `vo.vi.wav` (RMS).
- 963 khung 12 fps: tâm cụm hình chính (cùng thuật toán lần 1), tâm plaque tiêu đề/phụ đề.
- Xem trực tiếp khung/crop ở độ phân giải lớn các nhịp 2, 3, 4, 10, 11, 12, 14 và dải 24 fps quanh 5,6s, 13,1s, 19s.
- **Chưa làm**: nghe thật; xem hết mọi trạng thái giữa giây của hoạt ảnh; chạy `check-layout.mjs`.

---

## Lần QA 1 — 2026-11-10, bản MD5 `923752a819caafb378df84592d4ea0d6`

**Kết quả: FAILED — 0 blocker, 2 major, 6 minor.** Hai lỗi major (phụ đề lệch lời đọc tới 2,3s ở nhịp 10 và 12; cụm luỹ tre nhịp 14 lệch trục +17 px và chạm x=978) cần sửa, render lại và QA lại. Ngoài ra, dù sửa xong, gate **chưa được `passed`** cho tới khi con người nghe VO nhịp 3, 4, 9, 10, 14: Whisper nhận lệch nhiều từ lõi mà chưa ai nghe thật.

Người kiểm độc lập, không phải người dựng. Chỉ đọc và đo, không sửa video, script, storyboard. Kết quả chỉ áp dụng cho hash trên. Có dùng Whisper `medium` của repo (`scripts/tts/tts.sh`) để ước phát âm và để lấy mốc từng từ; **không thay cho nghe**.

### Lỗi major

| Mức | Khoảng / nhịp | Phát hiện | Đề xuất |
|---|---|---|---|
| **Major (M1)** | 52,1–69,2s (nhịp 10, 11, 12); nhẹ hơn ở 5,8s, 45,9–48,2s, 73,9s | **Phụ đề cháy (khớp từng cue với `captions/ds50.vi.srt`) hiện SỚM hơn lời đọc.** Đo mốc từng từ bằng Whisper trên `vo.vi.wav` rồi so với thời điểm đổi cue trên khung hình (12 fps): cue 25 «Mốc chỉ che các mục ghi trước lần gửi.» hiện 55,14s, lời đọc «Mốc» bắt đầu **56,98s (sớm 1,84s)**; cue 24 «ngoài tay người giữ log…» 53,34s so với 54,12s (sớm 0,78s); cue 29 «làng mất cả đêm. Máy làm xong rất nhanh,» 63,55s so với 64,75s (sớm 1,20s); cue 30 «không ai thấy, mà tự kiểm vẫn đúng.» 64,75s so với 67,09s (**sớm 2,34s**: lúc ấy lời đọc còn «làng mất cả đêm»); cue 27 60,61s so với 60,99s (0,38s); cue 33 73,86s so với 74,64s (0,78s); cue 21–22 sớm 0,31s; cue 4 «lúc nào.» sớm 0,48s. Ví dụ: ở 65s màn hình ghi «không ai thấy, mà tự kiểm vẫn đúng» trong khi giọng đang đọc «mất cả đêm». Nhịp 1–8 khớp ≤0,14s. Vi phạm checklist «phụ đề phải khớp lời đọc» (`docs/04`). `layout-check.json` không bắt được vì chỉ kiểm số cue, độ dài, chồng cue. **Nguyên nhân (suy từ mã):** `video/words.json` (01:06) còn mốc tuyệt đối của timeline *trước* khi `extend-pauses.py` chèn 3,48s im lặng (nhịp 10: `words.json` start 50,30 trong khi `vo.json` start 52,14; nhịp 11–13 lệch 2,41s, nhịp 14–15 lệch 3,48s), còn `prepare.py` dùng mốc tuyệt đối đó để cắt cue. `extend-pauses.py` thì dùng mốc tương đối nên plaque chữ lớn vẫn đúng (đã kiểm: plaque «Mốc chỉ che…» hiện 56,86s, lời 56,98s; «máy tính lại rất nhanh» 65,85s, lời 65,97s). | Chạy lại `tools/align.py` (hoặc `align.py` cho nhịp 5–14 để dời mốc) sau mỗi lần `extend-pauses`, rồi `prepare.py` và render lại; đưa `align.py` vào `build.sh` trước `prepare.py` để không tái phát. Sau đó kiểm lại mốc cue với lời đọc. |
| **Major (M2)** | 72,7–75,1s, nhịp 14a (tiêu đề «Tập sau: Trong luỹ tre là người nhà?») | **Cụm hình chính lệch trục.** Hai đoạn luỹ tre (phần tử lớn nhất khung) chiếm **x 136–978, tâm 557,0 (+17 px)**; luỹ trái bắt đầu x 137–142, luỹ phải kết thúc x 971–978. Mép phải **vượt vùng tránh nút phải (x>900) tới 78 px** và vượt cả mép plaque (942) 36 px, còn mép trái chỉ bằng mép plaque 137, nên nhìn thấy lệch phải (cách viền khung trái ~82 px, phải ~47 px; xem 73s). Đo trên 22 khung 12 fps liên tiếp (73,3–75,1s). Mã dựng đánh dấu luỹ là nền (`{bg:true}` trong `scene.js` SC[14]), nên `check-layout.json` (tâm `bboxArt` không tính nền) báo 0 lỗi. Người trong cảnh (ông Cổng, dân nón lá, người lạ) tâm ước ~541 nên đúng, nhưng luỹ là phần lớn nhất của khung hình. Cùng kiểu lỗi mà ds49 nhịp 6a bị bắt. Luật bất biến #10, `docs/04`: tâm cụm hình chính ≤1 px, lệch phải ghi trong storyboard. Storyboard không ghi lệch có chủ ý. | Đặt hai đoạn luỹ đối xứng quanh x=540 và thu vào ≤900 (hiện `fence(k,820,1180,130,950,…)` bất đối xứng quanh 540 sau khi `dx` bù cho người), hoặc ghi lệch có chủ ý trong storyboard nếu người duyệt chấp nhận. |

### Lỗi minor

| Mức | Khoảng / nhịp | Phát hiện | Đề xuất |
|---|---|---|---|
| Minor (m1) | 0–3s; 3–7s; 7–14s; 14–21s; 28–34s; 69,8–72,5s; 73–75s | Hình chạm vùng tránh nút phải x>900 (không phải chữ; chữ chính đều trong plaque 138–941): nhịp 1 đến x≈920 (người chỉ tay), nhịp 2 x≈934 (người nón rộng), nhịp 3 x≈931, nhịp 4 x≈956 (cảnh 4a), nhịp 6 x≈925, nhịp 13 x≈931. Nhịp 1 tâm 538,5–539,0 (zoom 3%), sai ≤1,5 px, trong sai số đo. | Thu cụm vào ≤900 nếu muốn khít safe zone; cần xem thử trên app thật. |
| Minor (m2) | 34–70s (mặt sau) | **Bóng mờ của tranh mặt trước** (điếm canh, ba người, mảnh giấy) xuyên qua các hộp và chữ nhỏ mặt sau: «(rút gọn, minh hoạ)» (nhịp 9, 44–50s), hộp `c351df0e` (nhịp 9), hộp `ĐÚNG` (nhịp 10), hộp thứ tư của bảng nhịp 12 (mảnh giấy mờ xuyên qua). Chữ vẫn đọc được. | Giảm độ đậm bóng ma hoặc né vùng nhãn. |
| Minor (m3) | 65–69s, nhịp 12 | Một **khung chữ nhật rỗng** (x≈465–615, y≈1017–1078) nằm dưới hai panel, không có chữ hay mã bên trong (storyboard: «mảnh giấy xóm Lụa ở giữa dưới»); có thể đọc thành ô trống. | Điền mã mảnh giấy (`c351df0e`) hoặc bỏ. |
| Minor (m4) | 46,2–50s | Khoảng im sau nhịp 9 (50,2–51,35s, 1,2s) và sau nhịp 13 (71,2–72,6s, 1,5s); phụ đề tắt, plaque vẫn hiển thị. Chủ ý để đọc plaque. **Chờ người nghe** có hẫng không. | Người nghe quyết định. |
| Minor (m5) | 53,0s | Ký hiệu «≠» ở tiêu đề nhịp 10 và 11 (Noto Sans Math) dạng «≠» khá đậm, gạch xiên dài; trong «f16b2c71 ≠ c351df0e» khe giữa gạch xiên và chữ «c» chỉ vài px. Không tofu, đọc được (xem phóng to 4× ở 53s và 60s). ⇒ và ⚠ hiển thị đúng. | Thêm khoảng trắng hai bên «≠» nếu muốn thoáng. |
| Minor (tài liệu) | `storyboard.md`, `script.vi.md` | Storyboard ghi «pause sau nhịp 2» nhưng thực tế khoảng thêm sau nhịp 2 ≈0,01s (thêm ở nhịp 4, 8, 9, 10, 13: +0,13/+0,17/+1,53/+0,57/+1,07s = 3,47s). `script.vi.md` header ghi 313 âm tiết, `fact-check.md` ghi 325; ghi lại số đo thật. | Đồng bộ. |

Không thấy hình hay chữ chồng nhau ngoài ý đồ ở các khung đã xem (ngoài bóng ma m2). Không phát hiện blocker.

### Kỹ thuật (tự đo)
- MD5 `923752a819caafb378df84592d4ea0d6` khớp `exports/render-log.json`. `ffprobe`: H.264 High yuv420p, **1080×1920, 24 fps** (ngoại lệ Lemo theo `docs/04`), AAC LC 48 kHz stereo; video 80,250s, audio 80,241s (nằm trong 30–90s).
- `ebur128`: **−14,0 LUFS**, LRA 2,7 LU, **true peak −1,4 dBFS** (≤ −1 dBTP đạt).
- `layout-check.json` (người dựng chạy, tôi chỉ đọc): 34 cue (khớp 34 cue SRT), 15 nhịp, 624 khung, 29 plaque, 0 lỗi. Chỉ tham khảo, nó **bỏ sót M1 và M2**.
- **extend-pauses**: tương quan `vo.original.wav` ↔ `vo.vi.wav` theo từng nhịp (lệch tối đa ±40 mẫu): hệ số **1,000 ở 15/15 nhịp, lag 0** (nhịp 5 và 13 do gối rìa nên 0,99; sau khi cắt theo mốc thì 1,000). Im lặng chỉ chèn **sau** mỗi nhịp, tổng 79,74 − 76,26 = 3,48s, không xen giữa câu, nên **không đứt, không lệch nhịp**. Khoảng thêm: sau nhịp 4 (+0,13s), 8 (+0,17), 9 (+1,53), 10 (+0,57), 13 (+1,07). Khoảng nghỉ đo trong WAV đúng với `vo.json`.
- **VO ↔ script.vi.md v2.2**: `text` trong `vo.json` khớp từng ký tự cột VO của bảng script ở 14/14 nhịp (chỉ khác ghi chú «(tiếng mõ)»). Câu outro đúng `series/dinh-sinh/outro.vi.txt`.

### Nội dung trên hình, an toàn
- **Chữ trên hình vs script v2.2**: đã so từng chunk `overlays.json` với cột «On-screen» của script, khớp từng ký tự: «Kho thiếu gạo · sổ vẫn sạch», «Lệ mới: chỉ ghi thêm / sổ ở điếm canh / người vào kho không cầm sổ», «⚠ cầm cả cuốn thì tính lại được hết», `append-only = chỉ ghi thêm`, `separation of duties = tách nhiệm vụ`, `hash = mã tóm tắt`, `hash chain`, `f16b2c71 ≠ c351df0e ⇒ LỘ`, «mốc chỉ che mục ghi trước lần gửi», `tamper-evident ≠ tamper-proof`, dòng nhỏ «muốn ngăn sửa: phương tiện ghi một lần», cartouche nhịp 13 và teaser nhịp 14. Có thêm nhãn nhỏ nhịp 12 «tự kiểm = soi lại chuỗi mã trong sổ» (m3 của fact-check) và «(rút gọn, minh hoạ)».
- **Mã 8 ký tự** khớp `research/code/output.txt`: `33e264a2`, `a2aab424`, `a9fbc78c`, `c351df0e` (kịch bản 0); `a4371b1f`, `184f155c`, `f16b2c71` (kịch bản 2). Ô log chỉ hiện mã và «lấy 2 bao» → «lấy 1 bao», không hiện tên người (F7).
- **Font ký hiệu**: ⇒ ≠ (Noto Sans Math) và ⚠ (Noto Sans Symbols 2) hiển thị đúng, không tofu, xem phóng to ở 26s (⚠), 53s, 56s, 60s, 67s. → và ✕/⊗ đúng.
- **Luật #9 (không dạy tấn công/sửa sổ)**: nhịp 3 chỉ thấy người lạ cạnh hai bao, trang sổ «lấy 2 bao» rồi «lấy 1 bao»; không thấy tay, dụng cụ, hay cách sửa. Nhịp 5c: người lạ mặt trống ôm cả cuốn sổ, các ô mã đổi hình, sợi chỉ liền lại; không có bước tính lại. Nhịp 12: bóng người thức đêm bên đèn và chuỗi ô tính lại; không có thuật toán, lệnh hay công cụ. Nhịp 14: không vẽ cách vào luỹ, không vẽ thẻ của người lạ. **Đạt.**
- **#2, #7, #8**: không số liệu, không tên công ty/sản phẩm, không PII/terminal/tab trình duyệt. Mã hash là mã demo, không phải credential.
- **Fiction/TTS disclaimer + outro**: khung outro (xem 78–79s) có ấn đỏ x≈457–623 (tâm 540), plaque «Làng Đình Sinh là làng hư cấu / Giọng đọc được tạo bằng TTS», phụ đề «Follow kênh và ấn thích để không bỏ lỡ video mới!». Đạt.
- **Hook** 0–3s: kho với ô trống nét đứt giữa hai chồng bao gạo, chú Tào chỉ tay, cuốn sổ mở trên bàn; tiêu đề «Kho thiếu gạo · sổ vẫn sạch» tâm 539,5; hiểu được khi tắt tiếng.
- **Liên tục**: hook ↔ teaser ds49 nhịp 16 («lần theo sổ, mới thấy sổ ra vào kho tuần trước đã bị chính người vào kho sửa»; hình trang sổ sạch) **khớp** hook ds50. Teaser nhịp 14 ↔ hook ds51 (`episodes/2026-051-*/script.vi.md` v2.3: «Cổng soi thẻ bài kỹ. Vậy mà người lạ vẫn đi khắp xóm Chợ.», hình ông Cổng soi thẻ ở trạm, người lạ ở bên trong luỹ): **khớp ý**; tiêu đề «Trong luỹ tre là người nhà?» trùng tên tập 51. Hình 14a có ông Cổng với thẻ treo trên luỹ, dân nón lá giữa, người lạ bên luỹ phải: không rõ hẳn người lạ «bên trong» luỹ (xem 73–75s), nhưng không mâu thuẫn ds51. ds51 chưa qua QA; chỉ đối chiếu script.
- **Tâm plaque**: tiêu đề và phụ đề **mép 137–942, tâm 539,5** ở cả 80 khung 1 fps (trừ khung chuyển cảnh không có plaque).
- **Tâm cụm hình chính** (quét 963 khung 12 fps, mặt nạ màu/đen trong khoảng giữa hai plaque): nhịp 1 538,5–539,0; 2: 539,5; 3: 539,0–539,5 (3c, tức người lạ + 2 bao + sổ: 539,5 ổn định); 4: 539,0–539,5 (4a, 4b, 4c: 539,0/539,5); 5: 539,5; 6: 539,5; 7: 539,5; 8: 540,0; 9: 539,5; 10: 539,0; 11: 539,5; 12: 539,5; 13: 539,5; 15: 539,5; **nhịp 14a: 557,0 (M2)**; 14b: 539,5. Các giá trị lẻ (480–563) chỉ xuất hiện ở đúng một khung chuyển cảnh (hoà tan hai tranh), không tính.
- **Chữ trên hình đủ lớn, đủ thời gian đọc**: tiêu đề ≥64 px, phụ đề ~46 px, mono ≥44 px. Plaque ngắn nhất 1,17–1,25s (3 từ trở lên không dưới 0,3s/từ; plaque «hash chain» 2 từ ~1,2s). Plaque tiêu đề bắt đầu y≈275 (>250), đáy plaque phụ đề y≈1451.
- **Không nhấp nháy mạnh**: chuyển cảnh bằng hoà tan, một lần lật giấy ở 34s và lật về ở 69s.

### Âm thanh
- **Chưa nghe VO hay bản mix thật** (agent không nghe được). Whisper `medium` chạy lại từng `beat_NN.wav` (beam 1 và 5). Điểm khác bắt buộc nghe:

| Nhịp | Nhận dạng (beam 5) | Khác script | Ghi chú |
|---|---|---|---|
| 1 | «Câu thiếu 1 bao gạo, sổ ra vào thì chăng nào cũng sạch.» | «Kho»→«Câu», «trang»→«chăng» | Hook; cần nghe. |
| 2 | «Bộ giao vào kho cũng là sổ trực…» | «Sổ ra»→«Bộ giao» | |
| 3 | «Giồn để ngay trong kho, … tự sửa trang mình. Một người lạ lấy hai bao, sửa thành một, chẳng ai biết…» (beam 1: «Rổ để ngay…») | «Sổ»→«Giồn/Rổ»; phần còn lại đúng | **Nhịp bắt buộc nghe**: từ «sổ» ở đầu câu. |
| 4 | «U3 đổi lệ, sổ chỉ ghi thêm, đặt ở điếm canh, anh Tuấn ghi thay…» | «Cụ Bá»→«U3»; «Tuần»→«Tuấn» | **Bắt buộc nghe**: «Cụ Bá», «anh Tuần». |
| 5 | «…ghi ma tóm tắt…» | «mã»→«ma» ở câu đầu; «mã lệch», «mã mọi trang» nhận đúng | |
| 6 | «nên mối tối…xóm lụa giữ» | «mỗi»→«mối» | |
| 7 | «đây là audit log, ghi ai làm gì…» (beam 1: «vi làm gì») | đúng ở beam 5 | |
| 8 | «Lóc chỉ ghi thêm… quản lóc của mình… tách nhiệm vụ.» | «Log»→«Lóc» | Nhận «log» thành «lóc» ở 3 chỗ; cần nghe. |
| 9 | «Gối mục mang mà tóm tắt, gọi là hash… hash chain, sửa mục cũ là lệch mã.» | «Mỗi»→«Gối», «mã»→«mà» ở một chỗ; `hash`, `hash chain` đúng | **Bắt buộc nghe.** |
| 10 | «Hatch không có khóa… giữ lóc như mã mới nhất. Mốc chỉ tre cấp một ghi trước lần gửi.» | `Hash`→«Hatch», `log`→«lóc», «che các mục»→«tre cấp một» | **Nặng nhất tập; bắt buộc nghe**: câu «Mốc chỉ che các mục ghi trước lần gửi» là ⚠ phạm vi của mốc ngoài. |
| 11 | khớp | — | |
| 12 | «Các với làng ở chỗ…» (beam 5 và 1) | «Khác»→«Các»; phần còn lại đúng | Cụm «Khác với làng ở chỗ» cần nghe. |
| 13 | khớp | — | Câu kết. |
| 14 | beam 5: «Nhưng rồi, người lạ đã ở trong lũy tre, kho chỉ hỏi tên, trong lũy là người nhà.» (beam 1: «Chương rồi… lưới che…») | beam 1 sai, beam 5 đúng | **Bắt buộc nghe**: «luỹ tre». |
| 15 (outro) | khớp | — | |

  Điểm khớp `pronunciation.tsv` (hàng `ear?`): audit log, hash, sổ, mục, anh Tuần, luỹ tre, xóm Lụa / mã. Whisper không thay cho nghe; chưa thể kết luận TTS đọc sai.
- Không clip: true peak −1,4 dBFS. Nhạc đàn tranh/sáo ducking 0,32–0,58 theo `mix.py`; chưa kiểm bằng tai.
- Tiếng mõ nhịp 7 (34,04s và 34,26s, trước VO 34,34s) là mẫu **VSCO CE `log_drum`** (`vsco2ce/Percussion/LogDrum…`), CC0 1.0 theo `core/audio/INSTRUMENTS.md` của Lemo Opuscar (dòng `log_drum` và bảng giấy phép VSCO). `assets/LICENSES.md` có ghi đúng, kể cả chú thích «không phải bản thu mõ Việt Nam». **Đạt**; lưu ý lời tập nói «tiếng mõ» nhưng âm là log drum thay thế. Không dùng bản thu ngoài nào khác.

### Metadata, license
- `assets/LICENSES.md` và `CREDITS.md`: có VieNeu-TTS v3 Turbo (Apache-2.0), engine Lemo (MIT), Alfa Slab One, Noto Serif, Noto Sans Mono, **Noto Sans Math, Noto Sans Symbols 2** (SIL OFL 1.1; bản font và file OFL có trong `video/fonts/`: `NotoSansMath-Regular.ttf`, `NotoSansSymbols2-Regular.ttf`, `OFL-NotoSansMath.txt`, `OFL-NotoSansSymbols2.txt`), VCSL (CC0), VSCO CE (CC0), SFX tổng hợp bằng mã. **Đủ cho mọi asset đã thấy.** Chưa kiểm hash hay phiên bản thư viện mẫu.
- `storyboard.md` có mục **Metadata đăng bài (nháp)**: tiêu đề, mô tả có dòng «Làng Đình Sinh là làng hư cấu…» và dòng TTS, hashtag. Đạt. `publish.md` chưa có; kiểm khi `publisher-prep` làm.
- Nhãn `[OPINION]` câu kết nhịp 13 («Sổ ghi việc của ai thì người đó không được giữ.»): có trong script, trên video là cartouche kết của series; không có lời «theo kinh nghiệm mình» vì là câu kết series (như các tập trước).

### Việc cần làm
1. **Sửa M1**: chạy lại `align.py` cho toàn bộ nhịp (hoặc ít nhất nhịp 5–14), chạy `prepare.py` và render lại, rồi kiểm lại mốc cue so với lời đọc (đặc biệt cue 4, 21–22, 24–25, 27, 29–30, 33). Cân nhắc đưa `align.py` vào `build.sh` trước `prepare.py`.
2. **Sửa M2** (hoặc ghi lệch có chủ ý): luỹ tre nhịp 14a đối xứng quanh x=540 và ≤900.
3. **Nghe toàn bộ VO + bản mix (80s)**, nhất nhịp **3, 4, 9, 10, 14**, rồi 1, 2, 8, 12; nhạc không lấn lời, tiếng log drum, hai khoảng im 50,2–51,35s và 71,2–72,6s. Thu lại beat nào đọc sai từ lõi (đặc biệt «che các mục ghi» ở nhịp 10).
4. Quyết định m1–m5. Sau khi sửa, render lại và QA lại (hash mới).
5. Khi `publish.md` có: kiểm mô tả, nhãn AI/TTS, nguồn hạng A.
6. ds51 chưa qua QA và còn cần thu lại VO nhịp 1, 5 theo ghi chú v2.3; teaser ds50 dựa vào hook ds51 hiện tại.

### Cách kiểm
- Trích 80 khung 1 fps và 963 khung 12 fps từ MP4 vào thư mục tạm; **mở xem ở độ phân giải đầy đủ 1080×1920**: hook (0, 1, 2s), mọi nhịp ở đầu/giữa/cuối (1–15, gồm 2a/2b, 3a/3b/3c/3d, 4a/4b/4c, 5a/5b/5c, 6a/6b/6c, 7 hai chunk, 8 ba chunk, 9 ba chunk, 10 hai chunk, 11, 12 ba trạng thái, 13, 14a/14b), chuyển cảnh (lật sang mặt sau 34s, lật về 69–70s, hoà tan 5,6s, 13s, 16,7s, 32,6s, 62,5s), outro; phóng to 4× vùng ký hiệu ⇒ ≠ ⚠.
- Đo pixel tâm plaque (80 khung), tâm cụm chính ở 963 khung (quét lệch >1,5 px); đối chiếu thay đổi vùng phụ đề theo khung với mốc SRT (34/34 cue khớp thời điểm đổi cue ≤0,13s; **nhưng cue đổi sớm hơn lời nói** như M1), `chunks.json`, `cues.json`, `vo.json`, `words.json`.
- Tương quan sóng giữa `vo.original.wav` và `vo.vi.wav`; mốc từng từ bằng Whisper `medium` (beam 5) trên `vo.vi.wav`.
- **Chưa làm**: nghe thật; xem hết mọi trạng thái giữa giây của hoạt ảnh (mẫu 12 fps); chạy `check-layout.mjs` (tin số liệu của người dựng chỉ để tham khảo).
