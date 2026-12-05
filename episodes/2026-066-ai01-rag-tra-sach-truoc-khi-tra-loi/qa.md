# QA — 2026-066-ai01-rag-tra-sach-truoc-khi-tra-loi

- **File kiểm:** exports/ai01-rag-tra-sach-truoc-khi-tra-loi.vi.mp4 (+ subtitles_vi.srt, poster.jpg)
- **Ngày:** 2026-11-30
- **Người/agent kiểm:** qa-reviewer (độc lập; không sửa video/code)
- **Kết quả:** **failed** — 0 blocker · **2 major** · 12 minor (+ mục chờ người nghe). Chỉ còn minor thì pass theo docs/03; hai major đều sửa nhỏ.
- **Cách kiểm:** trích frame 2 fps (154 frame) + frame full-res tại các điểm nghỉ và chuyển cảnh (0, 0,5, 1, 1,6, 2,5, 4,2, 6,5, 9,9, 11,5, 14, 16, 19, 21, 25, 27,5, 30,3, 32,9, 33, 35, 37,5, 41, 44,5, 47,8, 49,3, 50,5–64,8, 66, 68, 71,5, 72, 75, 76,6); crop phóng to các chỗ nghi; đo bbox mực từng frame; `ebur128`, `volumedetect`, `blackdetect`, `signalstats` (1850 frame); đo mức stem (`out/stems`) trong lúc có lời; Whisper (`lib.get_asr` qua `scripts/tts/tts.sh`) trên **bản mix cuối** và trên VO sạch `vo.vi.wav`, rồi so cụm phụ đề với mốc từ.

## Spec (ffprobe / ebur128)
- 1080×1920 · **24/1 fps** (STYLE.md whiteboard không đặt fps riêng, DIRECTOR §11 mặc định 24) · H.264 High, **yuv420p, tv, bt709** (primaries/transfer bt709) · AAC LC 48 kHz stereo 192 kb/s · **77,08 s** (video 77,083 / audio 77,075; ≤ 90 s) · 1850 frame.
- Loudness: **−14,3 LUFS** (LRA 2,4 LU) · true peak **−1,1 dBTP** (đạt ≤ −1; nhưng TREATMENT ghi mục tiêu ≤ −1,5, xem lỗi 12) · không clip.
- Khoảng lặng thật: 48,8–49,9 s mix −33 dB (VO/foley/nhạc ≈ digital zero, chỉ còn tiếng phòng) và 71,7–72,7 s −34 dB (chỉ phòng), so với ≈ −14 dB lúc có lời. Đạt (đúng 48,68–49,98 và 71,57–72,77 như storyboard).
- Không frame đen (`blackdetect` 0); độ sáng trung bình 206,7–228,3, bước nhảy lớn nhất giữa hai frame liền kề 5,3/255 (24,17 s, cú whip) → không nhấp nháy.

## Lỗi

| Timestamp | Mô tả | Hạng mục | Mức độ |
|---|---|---|---|
| 71,5–76,2 (cả `poster.jpg`) | **Vòng cam quanh `RAG:` dính vào đáy thân con bot.** Đo cột x=540 ở frame 72,0: nét đen đáy bot (4 px) nối liền nét cam, khoảng hở 0 px (ở x=460 còn 6 px, ở x=620 còn 4 px). Vòng khoanh ôm sát mép đáy "bàn phím" của bot, nhìn như hai khung dính nhau; có mặt ≈ 5 s ở khung kết và trên poster. Checklist coi khung/nhãn/nhân vật chạm mép nhau là chồng hình. Đề xuất: hạ tiêu đề `RAG:` + ba dòng xuống ≥ 20 px (hoặc nâng bot lên hoặc thu nhỏ vòng) để còn khe ≥ 12 px; chụp lại poster. | khả năng xem (chồng hình) | **major** |
| `TREATMENT.md` §10 | **Chưa chứng minh "≥ 4/6 khác DEMO" (DIRECTOR §11).** §10 chỉ ghi "xem cuối file — phần được thêm sau", cuối file không có gì. Tôi tự so với `styles/whiteboard/DEMO.md`: **khác rõ** 3/6: mở đầu (câu hỏi + bot thay vì chiếc ghim), vật chủ đạo (thẻ nam châm sai/đúng), đường máy (bảng dựng đứng 2 cột, ziczac). **Giống** 3/6: (a) cấu trúc: móc → cơ chế 3 bước → **im lặng + "Nhưng/But"** → bước ngoặt → kéo ra toàn cảnh → thẻ cuối; (b) nhạc: 3 mảnh rời nhau dùng cùng công thức demo: D trưởng, marimba + pizz + woodblock + glockenspiel, **phasing hai bản lệch tempo rồi về unison ở chỗ sửa**; (c) kết: kéo ra toàn cảnh tường có khung nhôm và khay bút, rồi quay lại tiêu đề, **thẻ cuối viết dưới tiêu đề**. Bảng màu mực cũng trùng 3 mã demo (`#23262c`, `#2a5cb3`, `#d97757`, đó là STYLE nên không tính). Đề xuất: điền §10 trung thực và đổi ít nhất 1 trong 3 mục giống (vd. kết không qua tường/khay bút, hoặc thay phasing bằng thủ pháp khác ở điểm "truy xuất sai"); bản hiện tại lệch 3/6. | quy trình / DIRECTOR §11 | **major** |
| 00:00.0–01.6 (D2) | **Khung 0 trống** (chỉ hai cây bút); nhãn `Ví dụ giả định` viết trong ≈ 0,2–1,6 s, bong bóng câu hỏi viết 0,5–3,0 s; ô tin nhắn đủ chữ lúc ≈ 3,0 s, con bot đủ lúc ≈ 3,5 s. **Phán quyết luật người dùng số 1: đạt, không cần pre-draw.** Lý do: luật cấm *cắt/ẩn* thông tin (cận cảnh, cửa sổ tràn mép). Ở đây máy đứng yên ở zoom 1,0 trên ô TL đầy đủ, mọi nét (nhãn, hai mép bong bóng, bot) nằm trong x 174–904, y 288–891 ngay khi xuất hiện; không nội dung nào hiện thiếu nhãn "giả định" (viết trước cả câu hỏi); bảng viết trực tiếp là yêu cầu của STYLE. Sát giới hạn "hook rõ trong 3 s" khi tắt tiếng (câu hỏi đủ ở ≈ 3,0 s). Tuỳ chọn: vẽ sẵn khung nhãn ở frame 0 hoặc viết nhanh hơn 0,3 s để frame 0 không trống (thumbnail tự chọn của nền tảng). Nên sửa câu "nhãn ở frame đầu" trong fact-check gốc như D2 đề xuất. | hook / khả năng xem | minor |
| 22,8–36,5 (D1) | **`Mô phỏng đơn giản.` (dấu CHẤM) vẫn nằm trong bản render** (crop 35,0 s: "Mô phỏng đơn giản." / "không phải hệ RAG thật"), trong khi script và bảng storyboard ghi dấu phẩy. Chữ trên hình không khớp từng ký tự với bảng đã duyệt. Sửa glyph thành `,` (hoặc sửa bảng và chạy delta lại). | nội dung | minor |
| 50,0–64,2 (D3) | Storyboard hàng cảnh 11 ghi thẻ `VPN` cạnh `Nghi phep`. **Thực tế:** nhãn `VPN` có trên hình 50,0–53,5 s (hàng thẻ `Nghi phep | VPN` ở đầu ô BR), rồi thẻ trượt vào ô prompt và **chỉ còn là biểu tượng thẻ không nhãn** (56–64 s); câu "mang nhầm thẻ VPN" trong TREATMENT/storyboard không đọc được từ hình sau 53,5 s. Cần sửa bảng ("VPN hiện 50–53,5 s rồi thành biểu tượng") hoặc ghi nhãn `VPN` lên thẻ trong prompt cho khớp "đoạn tìm được mà sai". | nội dung / storyboard | minor |
| xem cột "lệch" bên dưới (10 cụm) | **Phụ đề sớm hơn lời đọc 0,4–0,86 s** (so mốc từ Whisper trên VO sạch, mốc này trùng mix): cụm 27 "Theo mình, đoạn…" bật ở 60,40 trong khi "Theo" nói lúc 61,26 (sớm 0,86 s), cụm 6 "RAG làm 3 bước." (sớm 0,74 s), 19 (0,65), 22 (0,60), 14 (0,56), 28 (0,56), 8 (0,54), 16 (0,54), 25 (0,44), 26 (0,40). Cụm 26 tắt ở 60,40 khi "sai" còn đọc tới 60,78. Cụm 6 hiện ở 10,04 lúc VO còn im (từ đầu nhịp 3 là 10,78). Ghi nhận: cụm sớm thì ít hại hơn muộn, và ở phần còn lại sync trong ±0,3 s. Đề xuất: lấy biên cụm từ mốc từ của audio thật (không từ `beat.start`). | nội dung (sync) | minor |
| 55,6–58,1 (cụm 24) | Phụ đề viết "với **sáu** mô hình" (script v1.1 viết chữ), trong khi luật người dùng số 3: số viết bằng chữ số, và các số khác trong phim đều là chữ số (3, 6, 12, 2020, 2023). Cột VO của script nên là `6 mô hình`, `pronunciation.tsv` thêm "6 mô hình → sáu mô hình" cho TTS. Sửa ở script cần fact-check delta nhỏ (không đổi nghĩa). | nội dung (quy tắc người dùng 3) | minor |
| 6,0–6,6; 64,8–68,5 | Cục tẩy bị mép phải khung cắt lúc vào (6,5 s: khối tẩy nửa trong khung). Ở cú kéo ra toàn cảnh 64,8–68,5 s thẻ phụ đề nằm đè lên phần dưới mini-board (68 s), và 66 s thẻ "Tóm lại…" cắt đuôi dòng "dễ trả lời sai" đang trôi. Chuyển cảnh/đạo cụ nên chấp nhận được theo storyboard ("cảnh chuyển không căn tâm"), ghi để chủ kênh biết. Chữ ở toàn cảnh (10–12,4 s và 64,5–68,5 s ≈ 7 s) không đọc được, chủ ý. | khả năng xem | minor |
| 1,0–76 (tâm) | **Căn giữa theo luật 10:** `out/measure.json` của nhà sản xuất có sai lệch tâm mực −6 px (TL sau tẩy 9,9 s), +4 px (TR kệ 16,0 s), +3,5 (TR điểm 25,0 s), −4,5 (TR thẻ mới 35,0 s); báo cáo TREATMENT nói ≤ 1–2 px. Tôi đo lại bbox mực (không tính mũi tên nối ra mép khung, bút, phụ đề): TL 539 (174–904), BL 538 (175–901), BR 539,5 (189–890), ML 541 (178–904), MR 538 (173–903), TR ≈ 540–542 (190–890). Tức tâm các nhịp nghỉ **538–542**, không vượt 4 px; lệch do cụm không đối xứng (số `6 |` bên trái thẻ), không do dịch tâm ô. Luật ghi ≤ 1 px cho tâm khung; xin chủ kênh xác nhận bbox mực ±4 là chấp nhận được, hoặc chỉnh khoảng cách cột số ở TR. Phụ đề và nhãn TTS: tâm 540 (đã đo ở 76,6 s: x 268–812). | khả năng xem (căn giữa) | minor |
| 1,0–76 (safe zone) | Chữ nằm trong x 180–900, y 250–1270; thẻ phụ đề y 1296–1440 (≤ 1440). **Vi phạm nhỏ:** viền bong bóng câu hỏi ở TL và hộp `Lewis…`/`prompt` có nét ở x=173–175 (< 180), 5–7 px, chỉ là viền, không phải chữ. Mũi tên/đường nối xanh chạy ra tới mép khung (x=8) và đi *dưới* thẻ phụ đề (11–36 s) là đường nối bảng, không phải thông tin. | khả năng xem | minor |
| 30,3 (MR) | Prompt 9 dòng chữ ≈ 32 px/ô, giữ yên 31,0–33,0 ≈ 2–3 s; người xem đọc kịp khi nó đang được viết (27,4–31 s) nhưng đoạn đầu rời màn lúc whip; số `12` cam và dòng `Nghi phep` cam được nhấn đúng. Chữ dưới ~34 px ở cỡ điện thoại hơi nhỏ nhưng dấu thanh rõ ở mọi chữ có dấu đã xem (giả, định, nghỉ, phép, mấy, ngày, Truy xuất, đoạn, liên quan, Ghép, Mô hình, trả lời, đã học sẵn, tra cứu ngoài, Giảm bịa, triệt tiêu, dễ). Cỡ ghi `Giọng đọc tạo bằng TTS (AI)` ≈ 36 px, đủ đọc, hoàn chỉnh từ 75,5 s (≈ 1,6 s trước hết phim). | khả năng xem | minor |
| 24–50, 64–71 | **Mix khó nhận hơn VO sạch.** Whisper trên VO sạch nghe đúng gần hết; trên bản mix nghe sai "đếm→đến" (24,0), "dựa→dựng" (22), "cho→trong" (20), "Hệ→Hề" (27), "Thuật ngữ→Bận nữa" (37,4), "bộ nhớ mô hình→bộ những mô hình" (41–43), "giảm bịa→giảm biện" và "triệt→truyệt" (50–52). Mức đo (nhạc sau duck so với lời, chỉ lúc có lời): 0–10 s −24 dB, 10–25 −11 dB, **25–37 s −6,4 dB**, 37–48 −12, 50–64 −10, **64–71,5 −8 dB**; foley ≈ −14 dB dưới lời. Nhạc không vượt lời nhưng ở 25–37 s chỉ cách 6,4 dB (cùng mức "chỗ sát nhất" mà QA tập 061 từng ghi minor). Nghe thử các chỗ trên; nếu lấn thì tăng duck nhạc 25–37 s thêm 3–4 dB. | âm thanh | minor |
| toàn bài (TP) | True peak −1,1 dBTP đạt ngưỡng ≤ −1, nhưng TREATMENT mục 7 và `build.sh` hứa ≤ −1,5 dBTP (ghi "mux đo −1,4 rồi hạ 0,2 dB"). Sau AAC đo −1,1. Không chặn; nên đồng bộ con số hoặc hạ thêm 0,4 dB. | kỹ thuật | minor |
| 72,77–76,17 | Câu outro cố định có trong `.srt` (cụm 32) nhưng **không burn lên hình** (theo thiết kế TREATMENT §8: chỉ viết nhãn TTS). Người tắt tiếng không thấy câu "Follow kênh…" trong ≈ 3 s cuối. Chấp nhận như thiết kế; nhắc để `publisher-prep` biết `.srt` có outro, hình không. | khả năng xem | minor |

### Phụ đề lệch lời (đo trên mốc từ thật; "sớm" = phụ đề bật trước lời)
Cụm / lệch bắt đầu: 6 (−0,74), 8 (−0,54), 14 (−0,56), 16 (−0,54), 19 (−0,65), 22 (−0,60), 25 (−0,44), 26 (−0,40), 27 (−0,86), 28 (−0,56), 31 (−0,38). Các cụm còn lại trong ±0,3 s.

## Checklist

**Nội dung**
- [x] Chữ/số trên màn hình khớp bảng storyboard (đã đọc từng cảnh: `Ví dụ giả định`; `Công ty cho nghỉ phép / mấy ngày?`; `RAG: / tra tài liệu trước / rồi mới trả lời`; `1.` `2.` `3.`; `1. Truy xuất / đoạn liên quan`; `Nghi phep` `VPN` `Mat khau` `Ho tro`; `prompt`; `✗`; `2. Ghép vào / prompt`; `3. Mô hình / trả lời`; `mô hình`; điểm `6 | 0 | 2 | 0` + khoanh cam ở 6; prompt 9 dòng; `12 ngày phép / mỗi năm`; `+`; `Lewis et al., / NeurIPS 2020`; `đã học sẵn` `+` `tra cứu ngoài`; `Giảm bịa, / không triệt tiêu`; `Truy xuất sai → / dễ trả lời sai`; `Giọng đọc tạo bằng TTS (AI)`). Chỗ lệch: D1 (dấu chấm), D3 (VPN), "sáu" ở phụ đề.
- [~] Phụ đề khớp lời đọc, chính tả thuật ngữ đúng (RAG, prompt, chatbot). `.srt` = 31 cụm burn + 1 cụm outro, ghép lại khớp VO (fact-check delta đã xác nhận); lệch thời gian xem bảng trên.
- [~] **Giọng TTS: không nghe được.** Whisper trên VO sạch ≈ khớp chữ; trên mix có lỗi nghe nhầm (xem lỗi mix). Danh sách người nghe phải kiểm ở cuối file.
- [ ] Mô tả: chưa có `publish.md` ở bước này. Cần dòng ghi chú TTS; **không áp dụng** dòng "làng hư cấu" (không phải series Đình Sinh). Nhãn TTS có trên hình.
- [x] Nhãn opinion còn: VO + phụ đề "Theo mình, đoạn tìm được mà sai thì câu trả lời khó mà đúng" (cụm 27–28). Nhãn giả định: `Ví dụ giả định` ở cảnh 1, 8 và VO "Giả sử" (nhịp 1, 6) (D4: chấp nhận).
- [x] Không PII/credential/tên sản phẩm, hãng, tab trình duyệt, terminal. Toàn bộ ví dụ (nghỉ phép, 12 ngày) là giả định. Tên duy nhất: `Lewis et al., NeurIPS 2020` (nguồn S1).

**Kỹ thuật**
- [x] 1080×1920, 24 fps, H.264/AAC, yuv420p tv bt709, 77,08 s.
- [~] Âm lượng −14,3 LUFS, không clip, TP −1,1 dBTP (≤ −1 đạt, lệch mục tiêu TREATMENT). Nhạc có duck dưới lời nhưng thấp nhất 6,4 dB ở 25–37 s (xem lỗi).
- [x] Mọi hàng bảng âm thanh có trong mix: stem foley có năng lượng ở mọi cửa sổ 2 s trừ khoảng lặng; tiếng nam châm "cạch" 12–16 s và 49,98 s; nét viết, tẩy ở 6–9 s; khoảng lặng thật hai chỗ. Chưa đối chiếu từng nét với `events.json` (cần nghe).

**Khả năng xem**
- [x] **Luật người dùng 1:** tại mọi điểm nghỉ (TL 4,2/9,9; TR 16/25/35; MR 30,3; ML 32,9; BL 47,8; BR 54–64; TL 71,5/75) nội dung chính nằm trọn x 173–904 (không chữ/số/khối nào bị cắt), tâm 538–542. Cú whip/kéo ra toàn cảnh chỉ ở chuyển cảnh; sau mỗi cú, máy nghỉ ≥ 2 s trước khi viết tiếp. Khung 0 trống: xem D2 ở trên, đạt, minor.
- [x] **Luật 2:** không có chip mã tập ở bất kỳ frame nào; "AI" chỉ xuất hiện trong `(AI)` của nhãn TTS.
- [x] **Luật 3:** số trên hình/phụ đề là chữ số (3, 6, 0, 2, 12, 2020, 2023), trừ "sáu mô hình" (minor).
- [~] Chữ trong safe zone, đủ lớn, đủ thời gian: đạt, trừ prompt 9 dòng ≈ 32 px giữ 2–3 s (minor).
- [ ] **Không chồng hình ngoài ý đồ:** **không đạt** do vòng `RAG:` dính đáy bot (major). Các chỗ khác đã xem ở full-res: ghi chú `Mô phỏng…` cách thẻ `+` ≈ 30 px; biểu tượng thẻ trong hộp `prompt` cách mép ≈ 15 px; mũi tên xanh cách số `1.` ≈ 40 px; `Giảm bịa,` cách hàng thẻ ≈ 30 px; bút đè chữ chỉ lúc đang viết (ngôn ngữ của style).
- [x] Bố cục căn giữa x=540 (xem lỗi tâm, minor); phụ đề và nhãn TTS ở 540.
- [~] Hook trong 3 s khi tắt tiếng: nhãn + câu hỏi đọc được ở ≈ 3,0 s (sát giới hạn).
- [x] Không nhấp nháy: bước độ sáng lớn nhất 5,3/255.

## DIRECTOR §11 và bản quyền
- [ ] ≥ 4/6 khác DEMO: **không chứng minh được** (3/6 khác rõ, xem major).
- [x] `grep -rniE "lemo ?lab|opus 5\.5" video/` (loại trừ `out/`): 0 kết quả; khung cuối (72,8–77,1 s) chỉ có tiêu đề + nhãn TTS, không chữ nhúng ngoài danh sách.
- [x] `CREDITS` đủ: Itim (SIL OFL 1.1), Pangolin (SIL OFL 1.1), VCSL (CC0: marimba, harp, glockenspiel), âm tổng hợp bằng code, giọng VieNeu-TTS v3 Turbo (chủ kênh xác nhận 2026-11-27; QA không kiểm lại được), engine chép/chỉnh từ Lemo. Tôi kiểm `fontTools`: cả hai font phủ đủ ăâđêôơư và 5 dấu thanh (0 ký tự thiếu), tên chứa giấy phép OFL. `assets/LICENSES.md` khớp CREDITS. Lưu ý (không phải lỗi): license "engine Lemo" ghi "theo license của thư viện", chủ kênh tự xác nhận được dùng.
- [x] Độ dài 77,08 s ≤ 90 s.

## Việc người phải nghe/kiểm trước khi qua gate lần sau
1. **"R A G"** đọc từng chữ cái thật không ("rờ-a-gờ" hay "ây-a-gi")? Whisper nghe "ZAG" ở mọi chỗ (cả VO sạch); `words.json` của nhà sản xuất có một lượt nghe "laser AR". Nghe ở 6,9–7,5; 10,5; 37,5; 44; 50; 57; 65,4 s.
2. **"prompt"** TTS đọc theo `prom` (pronunciation.tsv): có ra "prôm" tự nhiên không (14,5; 17; 47,5; 67,1 s)? Whisper nghe "PROM".
3. **"chatbot"** (≈ 0,9–1,4 s): đọc "chat bốt" ổn?
4. **Năm "hai nghìn không trăm hai mươi" (≈ 39 s) và "…hai mươi ba" (≈ 55 s):** cách đọc năm tự nhiên hơn là "hai nghìn không trăm hai mươi"? Quyết định người nghe.
5. Các chỗ mix bị Whisper nghe sai (24,0 "đếm từ trùng"; 27 "Hệ thật"; 37,4 "Thuật ngữ"; 41–43 "bộ nhớ"; 50–52 "giảm bịa… triệt tiêu"): có nghe rõ không khi nhạc/foley vào?
6. **"mô phỏng"** (22,9–23,4 s): Whisper nghe "mô phòng" cả trên VO sạch, nghe thử có thành "phòng" không.
7. Nhịp ngắt sau "bước một:", "đoán.", khoảng im 48,7–49,98 và 71,6–72,8 có tự nhiên, không bị tắt nhạc đột ngột.
8. Xem một lần có tiếng ở full tốc độ chỗ cú whip 33,4–37,2 s và kéo ra toàn cảnh 64,5–68,5 s (motion blur có chịu được trên điện thoại).

## Kết quả
**failed** (0 blocker · 2 major · 12 minor). Sửa: (1) tách vòng `RAG:` khỏi bot (và chụp lại poster), (2) điền TREATMENT §10 trung thực và đổi ≥ 1 điểm giống DEMO cho đủ ≥ 4/6 (hoặc chủ kênh chấp nhận ngoại lệ bằng văn bản). Nên gom luôn D1, D3, "sáu"→"6", nhịp phụ đề trong cùng một vòng sửa, rồi QA lại delta (frame 71–77 s, poster, `.srt`, TREATMENT §10).

## Sửa sau QA (nhà sản xuất, 2026-11-30) — CHƯA được QA độc lập kiểm lại

Lời đọc (`vo.json`) giữ nguyên; không thêm chữ mới trên hình. Gate giữ nguyên (không chạm `status.yaml`). Cần qa-reviewer kiểm lại delta trước khi đổi gate.

| Lỗi QA | Đã làm | Số đo sau sửa |
|---|---|---|
| MAJOR 1 vòng `RAG:` dính bot | Hạ `RAG:` + 2 dòng 20–30 px, thu nhỏ vòng khoanh (ry 58/64), nhãn TTS hạ 10 px; con bot nay bị tẩy ở đoạn kết (65,7–66,3 s) nên khung kết/poster không còn bot. Poster chụp lại ở 76,0 s (đủ tiêu đề + khoanh + nhãn TTS). | Khe vòng cam ↔ đáy bot lúc cả hai cùng có mặt (trước khi tẩy, không có vòng): khung bot cách chữ `RAG:` ≥ 40 px (đo 9,6 s). Khung kết 71,5 s: trên vòng cam không còn vật nào; vòng cách dòng `tra tài liệu trước` ≈ 25 px. |
| MAJOR 2 §10 | Đổi kết (tẩy dần về tiêu đề, không còn tường/khay bút làm ý chính), đổi nhạc (hocket + bớt dần thay phasing → unison); viết §10 6 hàng. | 5/6 khác, 1/6 giống (cấu trúc im lặng → "Nhưng"); xem `video/TREATMENT.md` §10, kèm rủi ro mục 6. |
| minor a (dấu chấm) | Glyph `,` vẽ đuôi dài hơn; chữ đã đúng `Mô phỏng đơn giản,`. | Crop 35,0 s đọc thấy dấu phẩy. |
| minor b (VPN) | Sửa bảng storyboard (VPN hiện 50–53,5 s, sau đó biểu tượng thẻ). | — |
| minor c (phụ đề sớm) | Bật cụm theo mốc từ Whisper (10 cụm dời 0,4–0,8 s); sàn 1,5 s giữ nguyên (ngắn nhất 1,50 s). Cụm 6 giữ 10,04 (sóng âm: "R A G" bắt đầu 10,17 s, không phải 10,78). | `subtitles_vi.srt` 32 cụm. |
| minor d | "sáu mô hình" → `6 mô hình` trong phụ đề/.srt; lời đọc giữ nguyên. | — |
| minor e (nhạc) | Duck −14,5 dB, trim thêm ở 10–37 s và 64,5–71 s, mức nhạc −8,5 dB. Hai khoảng lặng giữ. | Nhạc dưới lời (chỉ lúc có lời): 0–10 −20,9; 10–25 −13,3; 25–37 −13,2; 37–48 −13,8; 50–64 −13,5; 64–71,5 −14,7 dB. Khoảng lặng 48,8–49,9: −35,8 dB; 71,7–72,7: −35,4 dB. |
| minor f (TP) | `loudnorm.py` với `LOUDNORM_TP=-2.5` (2 lượt) trong `build.sh`, thay bước hạ 0,2 dB. | Bản export: −14,1 LUFS, LRA 2,0, **true peak −2,3 dBTP**. |
| minor g | Cục tẩy vào/ra khung bằng dịch ngắn + mờ dần (không bị cạnh khung cắt). Cú kéo ra cuối chuyển sang zoom 0,185 với tâm máy dời để cả bảng + khay nằm trên thẻ phụ đề (khe ≈ 60 px). | Frame 64,8–70,0 s đã xem: thẻ phụ đề không chạm bảng. |
| minor h (tâm) | Tâm máy ở mỗi điểm nghỉ dịch theo tâm mực đo. | Tâm mực (lệch so với 540): 1,0–5,0 s mọi 0,5 s ±0,0 (0,5 s chỉ mới có nhãn + mép bong bóng nên +18, chưa phải cụm đủ); TL 9,6 s 0,0; TR 16,0 −0,5; MR 20,0 0,0; TR 25,0 0,0; MR 30,3 0,0; ML 32,9 0,0; TR 35,0 +0,5; BL 47,8 0,0; BR 64,0 −0,5; TL tiêu đề 70,3 −2,0; TL khoanh 71,5 −1,5; TL nhãn TTS 76,0 −0,5 (`video/out/measure.json`). Ngoại lệ: ML 22,2 s (−69,5) là lúc mới có tiêu đề trái + khối `mô hình` (chưa có cụm trả lời), đoạn bám nét bút, không phải điểm nghỉ đầy đủ. |

Spec bản mới: 1080×1920, 24/1 fps, H.264 yuv420p tv bt709, AAC 48 kHz stereo, 77,08 s, 1850 frame. Whisper trên bản mix: nghe đúng gần hết (còn "RAG→ZAG", "prompt→PROM", "bộ nhớ→bộ nhóm", "triệt→truyệt", "Hệ→Hề", "mô phỏng→mô phòng" như đã ghi ở danh sách người nghe).
Chưa làm: lỗi minor về khung 0 trống, safe-zone viền 173–175 px, prompt 9 dòng ≈ 32 px, câu outro chỉ có trong `.srt`; mục "người phải nghe" vẫn còn nguyên.

## Lần 2 (QA độc lập, 2026-11-30) — kết quả: **failed** (0 blocker · 1 major · 7 minor)

Cách kiểm: ffprobe/ebur128/blackdetect/signalstats trên bản export; trích 2 fps (154 frame) + 6 fps cho 64–72,5 s ở độ phân giải đủ; đo bbox mực bằng `still.mjs` (nosub/nopens) tại mọi điểm nghỉ 0,5–5 s và từng cảnh; phóng crop 3×/8× vòng khoanh; Whisper chạy lại trên mix cuối (có mốc từ); đo stem nhạc/lời; đọc `mix.py`, TREATMENT §10, DEMO.md.

**Đã đạt:** 1080×1920 · 24 fps · H.264 yuv420p tv bt709 · AAC 48k · 77,08 s · −14,1 LUFS · true peak −2,3 dBTP · 0 frame đen · bước sáng lớn nhất 4,0/255 (69,7 s, cú dồn vào tiêu đề) → không nhấp nháy · hai khoảng lặng −34,9 và −35,0 dB · phụ đề 32 cụm ≤ 2 dòng × 30 ký tự, ≥ 1,5 s, `.srt` = 31 cụm + outro · "6 mô hình" · `Mô phỏng đơn giản,` thấy rõ dấu phẩy (35,0 s) · hàng cảnh 11 khớp hình (VPN 50–53,5 s rồi thẻ không nhãn) · không chữ mới ngoài bảng · grep `lemo lab|opus 5.5`: 0 · tâm mực ±2 px ở mọi điểm nghỉ (0–5 s mỗi 0,5 s: 0,0; 9,6/20/25/30,3/32,9/47,8: 0,0; 16: −0,5; 35: ±0,5; 64: −0,5; 70,3: −2,0; 71,5: −1,5/0; 76: −0,5), ngoại lệ đã công bố: 0,5 s (+18, mới có nhãn + mép bong bóng) và 22,2 s (−69,5, đoạn bám nét bút) · chữ trong y 268–1268 (≤ 1470), thẻ phụ đề x 305–774 (tâm 539,5), y 1296–1439 (≤ 1440) · khung 0: chỉ hai cây bút + nét đầu, nhãn "Ví dụ giả định" viết 0,2–1,6 s (giữ phán quyết lần 1: đạt).

| Timestamp | Mô tả | Mức |
|---|---|---|
| 71,5–77,08 và `poster.jpg` | **Vòng cam `RAG:` chạm chữ: cung đáy của vòng đè lên chấm dưới của dấu `:` (khe 0–1 px) và chân trái chữ `R` (≈ 1 px)**; đo khoảng cách nhỏ nhất vòng↔glyph = 1,0 px ở (672,1024); crop 8× thấy nét cam chạm nét đen. Khe vòng ↔ dòng `tra tài liệu trước` = 23 px (đạt ≥ 14), đỉnh vòng ↔ chữ 31 px; vòng bao chữ lệch lên trên (khe trái/phải 78/77 px nhưng đáy chỉ ~1 px). Lỗi MAJOR 1 (bot) đã hết (bot bị tẩy từ 65,7 s, poster không còn bot) nhưng vòng thu nhỏ đã sinh va chạm mới trên cùng cụm, kéo dài ≈ 5,6 s + poster. Đề xuất: nâng tâm vòng ≈ 8–10 px hoặc tăng ry thêm ≥ 14 px (đáy vòng vẫn cách dòng 2 ≥ 14 px: hiện dư 23), chụp lại poster. | **major** |
| 67,2–67,6 (phim) | Hai cục tẩy cùng lúc ở TL: một cái nhỏ còn nằm cạnh `tra tài liệu trước` (rìa tẩy ↔ chữ ≈ 13 px), cái lớn vào từ trái và đè lên cái nhỏ (67,5 s); hai cỡ khác nhau gây cảm giác lệch phối cảnh. Không che chữ tiêu đề. Chuyển cảnh/đạo cụ, ngắn. | minor |
| 69,0–70,0 | Tàn dư tẩy: vài vệt nhỏ (nét cam, gạch đứng) còn trên bảng ở toàn cảnh, lộ thành vệt mờ khi máy lao vào; sạch ở 70,3 s. Storyboard nói "chỉ còn RAG…". | minor |
| 65,5–69 | Ở toàn cảnh khung nhôm, khay và tường vẫn hiện (cùng nhóm ý với DEMO mục 6, §10 đã tự ghi rủi ro). | minor (nhắc) |
| phụ đề 10 (18,86) và 9 (16,58), 12 (22,80) | Sớm hơn lời: cụm 10 sớm 0,28 s ("tức" nói 19,14), cụm 9 sớm 0,12, cụm 12 sớm 0,10 (vượt ngưỡng 0,1 ≈ biên); `.srt` cụm 32 outro sớm 0,17. Các cụm khác −0,08…+0,36 s (muộn thì chấp nhận). | minor |
| 10–37 | Mix: lời − nhạc đo bằng khối 0,1 s có lời: 25–37 s −11,6 dB; 10–25 −9,9; 50–64 −10,1; 64–71,5 −14,0; 0–10 −18 (nhà sản xuất đo −13,2…−14,7 bằng cách khác). Không thấy nhạc lấn trong số đo, nhưng mục tiêu ≥ 12 dB ở 25–37 s không chứng minh chắc → người nghe. | minor |
| 1,0–76 | Viền hộp/bong bóng x 173–175 (< 180) ở TL/BL/MR (chỉ nét viền); mũi tên nối ra mép khung (giữ lần 1). | minor |
| Whisper trên mix | Nghe sai: RAG→ZAG/ZR-AG/Giờ AG, prompt→PROM, "Thuật ngữ→Bận nữa" (37,2), "bộ nhớ→bộ những" (41–42), "giảm bịa→bĩa", "triệt→truyệt" (51,5), "mô phỏng→mô phòng", "Hệ→hề", "đếm→đến". Chữ phụ đề đúng; cần người nghe. | cần nghe |

**Tẩy 66–69 s:** cục tẩy xoá đúng vùng (TL gồm thẻ nhãn/bong bóng/bot 65,65–66,25 → TR kệ thẻ 66,4–67,05 → các hàng còn lại 67,15–69,25); không xoá `RAG: / tra tài liệu trước / rồi mới trả lời`. Thẻ phụ đề không chạm mini-board: board+bóng đổ kết thúc y ≈ 1257, thẻ bắt đầu 1290–1296 (khe ≥ 33 px); đáy thẻ 1439 ≤ 1440.

**DIRECTOR §11 / TREATMENT §10:** kiểm DEMO.md và `mix.py`: nhạc đoạn sai là hocket (dòng 69–70 ghi "không phải phasing"), đoạn kết bớt dần lớp (dòng 83) → mục 5 khác thật; mục 2 (mở đầu), 4 (bảng dựng đứng zigzag) khác; mục 3 (thẻ nam châm so với ghim nam châm) khác nhưng cùng ý "nam châm là vật chủ" (rủi ro nhỏ); mục 1 giống (tự thừa nhận); mục 6 khác một phần (vẫn kéo ra tường/khung/khay và viết nhãn dưới tiêu đề). Trung thực: **≥ 4/6 đạt** (2, 3, 4, 5; mục 6 nửa); §10 tự ghi rủi ro nên không phải lỗi.

**Cần người nghe/kiểm trước khi qua gate:** (1) "R A G" đọc từng chữ (ASR: ZAG; nghe 6,9–7,5; 10,5; 37,5; 44; 50; 57; 65,4 s); (2) "prompt" (14,5; 17; 47,5; 67,1 s); (3) "chatbot" (0,9–1,4 s); (4) "hai nghìn không trăm hai mươi" (≈ 39 s) và "…hai mươi ba" (≈ 53,7 s); (5) "mô phỏng" (22,9–23,4 s); (6) mix 25–37 s, 37,2, 41–43, 50–52 s: lời có rõ khi nhạc/foley vào; (7) nhịp hai khoảng lặng 48,7–49,98 và 71,6–72,8; (8) xem có tiếng cú dồn 69,3–70,3 s và hai cục tẩy 67,2–67,6 s trên điện thoại.

**Kết luận Lần 2: failed** — một major còn lại (vòng `RAG:` chạm `:` và `R`). Sửa vòng + chụp lại poster rồi QA delta (frame 71,5–77 s + poster); các minor còn lại không chặn.

### Sửa sau QA lần 2 (nhà sản xuất, 2026-11-30) — CHƯA được QA độc lập kiểm lại
Vòng khoanh cam quanh `RAG:` đổi từ elip sang siêu elip (n=3) rộng hơn (rx 262/268, ry 66/62, tâm hạ về y=986), nên ôm sát các góc chữ mà không chạm chân `R` và hai chấm của `:`. Đo trên frame 71,5 / 72,5 / 74 / 76,9 s của file mp4 xuất ra và trên `poster.jpg` (khoảng cách pixel nhỏ nhất, so với mặt nạ chữ `RAG:` ở frame tiêu đề không vòng): vòng ↔ mọi nét `RAG:` (kể cả chấm `:` và chân `R`) = **15 px**; vòng ↔ dòng `tra tài liệu trước` = **16 px**; tâm ngang vòng = 540,0; xem crop 8× không có điểm chạm. Poster chụp lại ở 76,0 s (vòng đã vẽ xong, nhãn TTS đầy đủ). Nhạc hạ thêm cho 10–37 s (chuẩn hoá mức nhạc lấy trước khi trim): trung bình dB theo khối 0,1 s có lời, nhạc − lời = −19,2 (10–25 s), −17,0 (25–37 s), −19,2 (37–48,5 s), −17,8 (50–64 s), −24,6 (64–71,5 s); các khối nhạc to nhất (phân vị 90) vẫn cách lời 6,6–11,8 dB. Hai khoảng lặng giữ nguyên (−36,0 và −34,9 dB). Bản export: −14,1 LUFS, true peak −2,3 dBTP, 24 fps, yuv420p tv bt709, 77,08 s. Chưa chạy lại Whisper trên bản mix này (mix chỉ đổi mức nhạc).

## Lần 3 (delta, QA độc lập, 2026-11-30) — kết quả: **passed** (0 blocker · 0 major · 3 minor)

Cách kiểm: đo trên bản export `ai01-rag-tra-sach-truoc-khi-tra-loi.vi.mp4` (không tin số của nhà sản xuất). Trích đủ 134 frame (24 fps) 71,5–77,08 s + `poster.jpg`; tách mặt nạ cam (vòng) và mặt nạ mực (R, A, G, hai chấm `:` và dòng `tra tài liệu trước`), tính khoảng cách pixel nhỏ nhất; xem crop 8× (chân `R`, chấm dưới `:`). Contact sheet 6 fps cho 65,5–70,6 s; ffprobe/ebur128/blackdetect; đo nhạc/lời trên stem + hai khoảng lặng trên mp4; kiểm `.srt`.

**(1) Vòng `RAG:` — ĐẠT (major lần 2 đã hết).** Vòng cam bbox x 268–811 (tâm 539,5; poster 540,0), y 915–1055; nằm trong safe zone x 180–900, không bị cắt. Khoảng cách nhỏ nhất (tâm pixel) vòng ↔ mực: `R` 13,9 px (nhỏ nhất, cạnh chân `R` ở ≈ (465,1031)↔(460,1044)), `A` 15,0, `G` 17,0, chấm `:` 14,0; vòng ↔ dòng `tra tài liệu trước` 20,0 px. Poster: 14,0 / 20,0. Crop 8×: khe trắng ≈ 13 px rõ ràng giữa chân `R`/chấm `:` và nét cam, không chạm. Con số 13,9 nhỉnh dưới ngưỡng 14 chỉ do cách đo tâm pixel và ngưỡng nhị phân (khe trắng thực ≈ 13 px), tôi coi là đạt; nhà sản xuất nêu 15 / 16 (cách đo khác). Ổn định trên mọi frame tĩnh (83 frame cùng giá trị 13,9). Ngoại lệ có chủ ý: bút cam rời khung 71,6–71,7 s và bút đen viết nhãn TTS 72,7–74,7 s đi ngang vòng/dòng chữ (đạo cụ viết tay, tạm thời) nên các frame đó có "khoảng cách 1 px" là do mực của thân bút, không phải vòng chạm chữ.

**(2) Cuối phim — không lùi.** Tẩy 66–69 s: thứ tự TL → TR → các hàng còn lại như lần 2, không xoá `RAG: / tra tài liệu trước / rồi mới trả lời`; thẻ phụ đề không chạm bảng (board kết thúc ≈ y 1257, thẻ từ ≈ 1290). Tâm mực tiêu đề: 70,3 s 538,0 (−2,0), 71,5 s 539,5, 76,0 s 539,5. Thẻ phụ đề 305–774. Hai cục tẩy cùng lúc 67,2–67,6 s vẫn như lần 2 (minor đã ghi, không đổi).

**(3) Nhạc dưới lời (stem `vo.wav`/`music.wav`, khối 0,1 s có lời):** phương pháp lần trước không được ghi rõ, nên báo ba cách. (a) Trung bình dB theo khối, lời > −35 dBFS: 10–25 s **−19,1**; 25–37 s **−17,0**; 37–48,5 **−19,1**; 50–64 **−17,7** (trung vị −18,9/−16,0; phân vị 90: −8,0/−6,6). (b) Năng lượng nhạc/lời chỉ trên khối có lời > −35: **−15,3** (10–25) và **−13,9** (25–37). (c) Năng lượng cả đoạn, ngưỡng lời > −45 (gồm cả đuôi lời rất nhỏ): −11,6 (10–25), −11,2 (25–37). (a),(b) đạt ≥ 12 dB; (c) thiếu < 1 dB và gần như không đổi so với số lần 2 (−9,9 / −11,6) nếu lần 2 dùng cách (c) → nghe lại. Số khối nhạc cao hơn lời−8 dB: 12/113 (10–25), 14/89 (25–37).
**Hai khoảng lặng không phải digital zero** (khác mô tả trong yêu cầu): 48,8–49,9 s và 71,7–72,7 s là nền phòng ≈ −47…−48 dBFS (nhạc đã cắt) cộng một cú foley đỉnh 0,77 / 0,70 FS tại 49,0 và 72,0 s; RMS cửa sổ −34,0 và −32,9 dB, cùng bản chất với −34,9/−35,0 lần 2 — không đổi, không phải lỗi mới; để người nghe xác nhận cú ở 49,0/72,0 s là chủ ý.

**(4) Kỹ thuật — ĐẠT:** 1080×1920, 24/1 fps, H.264 yuv420p tv bt709, AAC 48 kHz stereo, 1850 frame (video 77,08 s, container 77,14 s), −14,1 LUFS, LRA 2,0, **true peak −2,3 dBTP**, blackdetect 0 frame.

**(5) Phụ đề — không đổi so với bộ đã duyệt:** 32 cụm (31 + outro), không cụm nào < 1,5 s, ≤ 2 dòng × 30 ký tự; cụm 29–31 và outro đúng như lần 2.

| Timestamp | Mô tả | Mức |
|---|---|---|
| 71,6–71,7; 72,7–74,7 | Bút (cam rời / đen viết nhãn TTS) đi qua vòng và chữ; chồng hình có chủ ý, tạm thời (đạo cụ viết) | minor (ghi nhận) |
| 10–37 | Nhạc vs lời: số đo phụ thuộc cách tính (−11,2 … −19,1 dB); cần nghe | minor |
| 71,5–77 | Khe vòng ↔ chân `R` = 13,9 px tâm-pixel (≈ 13 px trắng), sát ngưỡng 14 nhưng không chạm | minor |

Các minor lần 2 còn lại (cục tẩy 67,2–67,6; vệt tẩy 69–70; toàn cảnh khung/khay; viền 173–175 px; Whisper nghe sai thuật ngữ) giữ nguyên, không chặn.

**Danh sách người nghe (giữ nguyên):** "R A G" (6,9–7,5; 10,5; 37,5; 44; 50; 57; 65,4 s); "prompt" (14,5; 17; 47,5; 67,1 s); "chatbot" (0,9–1,4 s); năm 2020 (≈ 39 s) / 2023 (≈ 53,7–55 s); "mô phỏng" (22,9–23,4 s); nhạc so với lời 25–37 s; hai khoảng lặng 48,7–49,98 và 71,6–72,8 (cú foley 49,0 / 72,0 s); cục tẩy 67,2–67,6 s.

**Kết luận Lần 3: passed** (không blocker/major). Gate chỉ nên coi là chốt sau khi người nghe xác nhận các mục trên.
