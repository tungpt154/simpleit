# QA — 2026-062-sys01-khi-nao-khong-nen-microservices

- **File kiểm:** `exports/sys01-khi-nao-khong-nen-microservices.vi.mp4`, `exports/subtitles_vi.srt`, `exports/poster.jpg`; đối chiếu `script.vi.md` v2, `fact-check.md` (Delta v2 + Delta chữ trên hình, đều passed), `storyboard.md`, `video/TREATMENT.md`, `video/timeline.json`, `video/words.json`, `video/mix.py`, `video/CREDITS`, `assets/LICENSES.md`, `assets/audio/vo.vi/vo.json`; luật `CLAUDE.md` (luật 10), `docs/04`, `series/tech-shorts/style.md`, Lemo game-show STYLE + DIRECTOR §7, §11.
- **Ngày / người kiểm:** 2026-11-30 · qa-reviewer (độc lập; không sửa video/code)
- **Kết quả: FAILED** — 0 blocker · **1 major** · 8 minor · 1 mục nghe ưu tiên (có thể thành major nếu nghe sai).
- **Cách kiểm:** trích frame 0–5 s mỗi 0,2 s (25 frame) và 2 fps toàn phim (177 frame); frame seek chính xác ở các chuyển cảnh (6,75–7,0 / 14,7–14,9 / 27,4–27,6 / 37,7–38,0 / 54,7–54,9 / 63,7–64,0 / 72,6–73,7 / 84,6–85,3 s) và quanh từng con dấu phán quyết (36,6–37,4 / 46,0–46,5 / 62,6–63,4 s); xem full-res 82,0 / 83,5 / 46,3 / 52,0 / 69,5 s và crop phóng to (nhãn nguồn, S8). Đo pixel: bbox mực (<48), bbox kem (thẻ/nhãn/tấm phụ đề), quét cột x=540 y 1200–1460 mọi frame 24 fps; signalstats (YAVG) cả 2119 frame; ebur128, silencedetect, astats; mức stem voice/music/foley theo cửa sổ 0,25 s; Whisper medium (`scripts/tts/tts.sh` + `lib.transcribe`) trên **audio của file export**, từng nhịp theo `vo.json`.

## Spec (ffprobe / ebur128)
1080×1920 · 24/1 CFR (2119 frame; STYLE game-show không đặt fps khác, mặc định 24, docs/04 có ghi ngoại lệ Lemo) · H.264 **yuv420p, tv, bt709** (cả color_space/transfer/primaries) / AAC LC 48 kHz stereo · **88,29 s** (≤ 90 s, mục tiêu storyboard 88,3 s) · **−14,1 LUFS**, LRA 1,7 LU, **true peak −1,6 dBTP**, sample peak −1,72 dB · poster 1080×1920.

## Lỗi

| Timestamp | Mô tả | Hạng mục | Mức |
|---|---|---|---|
| **29,8–37,4 (S4) và 73,3–84,4 (S9)** | **Nhãn nguồn "Nguồn: Azure Architecture Center…" dính tấm phụ đề.** Quét cột x=540: mực liên tục y=1299–1314 (viền đáy nhãn nguồn + bóng cứng đổ xuống chạm viền trên tấm phụ đề, bắt đầu y≈1310): **hở 0 px** trong ≈7,6 s ở S4 và ≈11 s ở S9 (xem crop 82,0 s: bóng nhãn nguồn dính viền tấm phụ đề). Hai hộp nhìn như một khối, chữ nguồn và phụ đề sát nhau. Storyboard/layout.mjs khai "hở ≥ 12 px" nhưng không đúng ở hai đoạn này (tool chỉ kiểm hộp chữ, không kiểm bóng cứng). Luật "nhãn dính hộp" = major. Đề xuất: nâng nhãn nguồn ≥ 14 px (hoặc dời lên cạnh sàn) để hở ≥ 12 px giữa bóng nhãn và viền phụ đề; đo lại. | khả năng xem (chồng/chạm) | **major** |
| **0,5–5,0 (nghe)** | **"hàm giờ" có thể bị đọc sai thành "hamster/ham giờ".** `vo.json` ghi `asr_diffs: ['hàm giờ','hamster']`; Whisper trên bản mix nghe "Gọi **Hamster** thành gọi qua mạng"; `words.json` ghi "ham giơ". Phụ đề đúng "Gọi hàm giờ thành gọi qua mạng". Nếu người nghe thấy "ham-xtơ" hoặc "ham" thì là lỗi TTS ở **câu hook** (đổi nghĩa, gây cười). QA không nghe được nên chưa xếp mức; nếu nghe sai → major (đổi chữ trong `pronunciation.tsv`, vd. "hàm giờ" → "hàm rồi giờ"… hoặc tạo lại nhịp 1; fact-checker kiểm lại nếu đổi lời). | âm thanh/TTS | cần nghe (nghi major) |
| 46,2–46,35 (S5) | Khi con dấu "Ý MÌNH" bật vào (back-ease vượt cỡ) nó che gần hết chữ "nên!" của từ phán quyết ("Chưa nên!") trong ≈2–3 frame (frame 46,3 s); sau đó thu về cỡ nhỏ, chồng nhẹ góc dưới phải "nên!". Chồng có chủ ý (đã gộp nhóm trong storyboard) nhưng khoảnh khắc che chữ phán quyết chính. S4 (37,2 s) và S7 (62,8–63,4 s) đều đúng, không che. | chồng hình | minor |
| 83,5–84,2 (S9) | Con dấu "Ý MÌNH" chạm đáy chữ "đắt" của câu chốt (viền dấu tiếp mép dưới "t"). Chủ ý (dấu đóng cạnh câu), nhưng chạm nét. | chồng hình | minor |
| 27,5–37,0; 46,0–47,5; 54,5–62,5 | Viền trên ô tracker "Vòng 1–4" nảy lên y=244–245 (<250); chữ trong ô y≈270–305 nên không lấn. Khung hai nửa sân khấu S5 (38–46 s) mép mực 175–918 gồm bóng cứng (thân khung ≈180–908, chỉ viền, không chữ). | safe zone | minor |
| 41,78; 65,36–67,17; 67,17 | **Phụ đề đổi cụm sớm hơn lời tới ≈1,0 s ở vài chỗ.** Theo đường bao âm lượng `stem_voice`: cụm 19 ("chuyển chức năng giữa service khó hơn") hiện 41,78 s trong khi lời còn "và theo Fowler," tới ≈42,2 và "chuyển" bắt đầu ≈42,4 (sớm ≈0,6 s); cụm 30 ("Theo mình, cách này không…") hiện 67,17 s, lời đọc "…rõ ràng" tới ≈67,6, nghỉ, rồi "Theo mình" ≈68,2 (sớm ≈1,0 s; cụm 29 mất "ràng." sớm ≈0,4 s). Đa số cụm đổi đúng chỗ ngắt (cuối nhịp, dấu phẩy: lệch ≤ 0,25 s). Mốc lấy từ Whisper `words.json` nên lệch tới ~1 s ở mấy cụm giữa nhịp 5 và nhịp 8. | phụ đề (đồng bộ) | minor |
| 7,0–8,5; 36,75–37,0; 46,0–46,25; 58–62,5 | **Mức nhạc/foley sát lời.** Cửa sổ 0,25 s: foley "thả thí sinh" 7,0–8,5 s ≈ bằng lời (0 dB); buzzer phán quyết 36,75–37,0 và 46,0–46,25 s cao hơn đuôi lời +13…+14 dB lúc lời nghỉ (−2,6 dB khi trùng chữ "nên!"); S7 58–62,5 nhạc chỉ thấp hơn lời 3–11 dB (RMS 2 s: −9 dB), chỗ sát nhất 60,5 và 62,5 s (−3 / −0,5 dB). Nhạc thấp hơn lời 9–17 dB ở phần lớn phim, 31–39 dB ở 48–53 s, 84–88 s. Whisper trên mix nghe đủ chữ ở mọi nhịp, nên chưa chắc gây khó nghe; cần người nghe. | âm thanh | minor |
| 46,0–46,3; 36,7–37,0 | Từ phán quyết ("nên!") đồng thời với buzzer foley (+14 dB so với lời lúc đó): có thể che âm cuối của lời. Gộp với dòng trên (người nghe). | âm thanh | minor |
| 71,0 (S8) | Gạch chéo đỏ trên ô "tách sau = dễ?" nhô ra ngoài ô, đầu trái chạm bóng ô "Không hứa tách sau dễ" ngay trên; hai ô cách nhau ≈ 6 px; dấu "=" gần như bị gạch che. Gạch chéo là ý đồ (nghĩa "không đảm bảo"), chữ vẫn đọc được. | chồng hình | minor |
| 1–84 (tấm phụ đề) | Thân tấm phụ đề y 1316–1432 (≤ 1440), nhưng bóng cứng/viền tới y=1445 (>1440 khoảng 5 px). Không ảnh hưởng chữ. | safe zone (ghi chú) | minor |
| 24,0–25,0 | Phụ đề "Mình chơi **bốn** vòng nhé": số đếm viết chữ (VO nói "bốn"; script v2 cũng viết chữ). Quy tắc style "số bằng chữ số" áp cho giá trị số; "bốn vòng" là từ đếm, ALG-01 đã chấp nhận cách này ("hai dấu bằng"). Ghi để chủ kênh quyết, không tính lỗi nếu giữ. | phụ đề | minor (ghi chú) |

Không có lỗi: black frame (YAVG nhỏ nhất 45,7 ở frame cuối, do mờ về mực chủ ý ở 0,5 s cuối), NaN/frame phẳng, chữ bị cắt, chữ ngoài vùng 180–900 (trừ viền/bóng nêu trên), PII.

## Checklist

### Nội dung
- [x] **Chữ trên hình khớp bảng storyboard (và script v2, delta fact-check):** đối chiếu trên frame full-res + 2 fps. S1: "Ví dụ giả định" / "12 service" / "Lỗi ở đâu?" + dấu "?"; S2: "Microservices" · "Mỗi service: tiến trình riêng" · "Gọi nhau qua API" · "Triển khai độc lập" (+ dấu tích) · thẻ tên Monolith/Microservices; S3: "Cái giá phải trả" + 4 dòng + "Phán quyết: ý mình" + tracker; S4–S7: thẻ vòng, từ phán quyết, dấu Ý MÌNH/Ý KIẾN, "Nguồn: Azure Architecture Center"; S8: "Vòng thưởng" · "Chưa chắc thì sao?" · "Monolith chia module rõ" · "Không hứa tách sau dễ" · "tách sau = dễ?" gạch; S9: bảng 4 ô, "(so với monolith / tương đương)" còn nguyên, "Đúng chỗ thì tốt, sai chỗ thì đắt" + Ý MÌNH, "Hệ của bạn ở vòng mấy?", "Nguồn: Azure Architecture Center; M. Fowler"; S10: câu outro + "Giọng đọc tạo bằng TTS (AI)". Không có chữ thừa.
- [x] **Không chip mã tập:** không thấy ở frame nào; `SYS-01` chỉ trong comment `film.js` và `<title>` của `index.html`, không vẽ lên hình.
- [x] **Chữ số trong phụ đề/hình:** "12 service", "Vòng 1…4" ở hình và phụ đề (ghi chú "bốn vòng" ở bảng lỗi).
- [x] **Phụ đề = VO (nhịp 1–9) + outro:** `subtitles_vi.srt` 37 cụm = 37 cụm `timeline.json` (t0/t1 ±3 ms, chữ trùng); 36 cụm burn + cụm outro 37 (`burn=false`, chữ đã nằm trên thẻ). Thuật ngữ đúng chính tả (Microservices, monolith, Fowler, DevOps, API, service, cloud, module).
- [~] **Giọng TTS:** QA không nghe được. Whisper trên mix xem bảng "Người phải nghe". Không có câu thiếu/thừa; khác biệt đều là thanh điệu/từ mượn.
- [ ] **Mô tả có ghi chú TTS:** chưa có `publish.md` (thuộc publisher-prep), không kiểm ở bước này. Nhãn TTS có trên hình (outro). Không áp dụng "làng hư cấu" (không phải Đình Sinh).
- [x] **Nhãn opinion/experience:** mọi phán quyết có "Theo mình" trong lời + dấu "Ý MÌNH"/"Ý KIẾN" trên hình; "Phán quyết: ý mình" từ S3. Nhãn giả định "Ví dụ giả định" từ frame 0. (Delta fact-check m11–m13 là minor mở của fact-check, không tính lại.)
- [x] **PII/nhạy cảm:** không. Chỉ tên tài liệu "Azure Architecture Center"/"M. Fowler" ở dòng nguồn nhỏ (đã chấp nhận ở fact-check m7).

### Kỹ thuật
- [x] 1080×1920, 24 fps, H.264/AAC, yuv420p tv bt709, 88,3 s (≤ 90 s).
- [x] −14,1 LUFS, TP −1,6 dBTP (≤ −1), không clip (sample peak −1,72 dB).
- [x] **Khoảng lặng thật:** silencedetect −60 dB: 72,31–73,14 s (0,83 s, trước câu chốt) và 83,85–84,38 s (0,53 s, trước outro). `stem_voice` có khoảng nghỉ giữa các cụm (42 khoảng ≥0,18 s).
- [~] **Nhạc ducking dưới lời:** nhạc −26…−32 dB (RMS) so với lời −15…−18 dB, tức thấp hơn 9–17 dB; có duck mạnh ở S6 (−48…−50 dB) và outro. Chỗ sát nhất ở S7 (bảng lỗi).

### Khả năng xem
- [x] **Hook, luật người dùng 1:** 25 frame 0–5 s (0,2 s/frame) đều thấy trọn "Ví dụ giả định", "12 service", lưới 12 ô nối dây, "?" lớn (nhấp nháy 1 Hz: tắt 1 frame mỗi giây, nhãn "Lỗi ở đâu?" luôn còn), "Lỗi ở đâu?", phụ đề "Giả sử một app nhỏ bị tách thành 12 service." ngay frame 0. Không cận cảnh cắt thông tin. Hook rõ khi tắt tiếng. Cụm hook x 210–867 (không kể bóng), y 300–1277.
- [x] **Căn giữa x=540:** hook: thân kem 217–862 → tâm **540,0**; thẻ/bảng S2–S8 (cream, 2 fps): 185–893 → **539,5–540,0**; tracker 213–865 (tâm 539); phụ đề: thân kem tâm **540,0** ở mọi cụm kiểm (337–742, 315–764, 350–729, 362–717…); nhãn nguồn 285–794 (540,0), 202–877 và 212–867 ở S9 (540,0); bảng 4 ô S9 tâm ≈538–540; thẻ outro 186–907 (ink) tâm ≈540. Lệch có chủ ý: con dấu Ý MÌNH/Ý KIẾN (góc phải, đã ghi storyboard). Từ phán quyết xoay −6° tâm ≈540 theo storyboard (không đo lại sai số ≤1 px do xoay).
- [~] **Safe zone:** chữ nằm trong x 180–900 ở mọi cảnh; thân tấm phụ đề ≤ 1432; viền/bóng tới 1445 và viền ô tracker lên 244 (minor).
- [~] **Chồng/chạm hình:** nhãn nguồn dính phụ đề (**major**); dấu Ý MÌNH bật che "nên!" 2–3 frame (minor); gạch chéo S8 (minor). Không thấy nhân vật/đồ vật đè chữ; chuyển cảnh (cuộn dọc S9, màn hạ outro, thả thí sinh S2) không có chữ chồng.
- [x] **Đọc được:** Việt có đủ dấu (Baloo 2), viền mực dày; phụ đề 2 dòng ≤ 30 ký tự (kiểm 37 cụm: không cụm nào > 2 dòng/> 30 ký tự); **cụm ngắn nhất 1,535 s** (≥ 1,5 s). Chữ nhỏ nhất: dòng nguồn (~26 px), nhãn thẻ tên (~24 px), tracker (~30 px): nhỏ so với docs/04 nhưng đọc được ở full-res; là nhãn phụ.
- [x] **Không nhấp nháy mạnh:** 9 lần loé trắng ở chỗ cắt (6,5 / 14,5 / 27,25 / 37,5 / 46,5 / 54,5 / 63,5 / 72,5 / 84,5 s), mỗi lần 1–3 frame (0,04–0,12 s), cách nhau ≥ 7 s (≤ 3 lần/s, xa ngưỡng). Chỉ số nền sáng 201 ở S5 (nền lime) là màu nền, không phải loé. Dấu "?" nhấp nháy 1 Hz.

### DIRECTOR §11
- [x] **Khác DEMO ≥ 4/6:** (1) cấu trúc: demo = mở count-in + 7 level 9 ô nhịp + REMIX; phim này = hook tình huống + 4 vòng + vòng thưởng + bảng phiếu — khác; (2) mở đầu: demo mở bằng cả đàn thả vào và đếm 1-2-3-4, ở đây là sân khấu 12 ô + "?" — khác; (3) cảnh chữ ký: S5 sân khấu hai nửa (demo không có) — khác; (4) máy: cả hai đều khoá/punch, phim này thêm split + cuộn dọc nền, ít khác — gần; (5) nhạc: 120 BPM, C–Am–F–G, half-time ở vòng thưởng, im lặng thật vs demo 150 BPM, F–G–Em–Am — khác; (6) kết: màn đỏ hạ từng nấc + thẻ outro vs demo trứng → report card → credit — khác. 5/6 khác. Khung dọc 9:16 vs demo 16:9 và chủ đề khác.
- [x] **Không chữ ký LemoLab:** `grep -rniE "lemo ?lab|opus 5\.5" video/` (loại `fonts/`, `out/`) không ra kết quả nào ngoài dòng `LIB=`; đã xem 5 frame cuối (84,6–88,25 s): chỉ màn đỏ và thẻ outro.
- [x] **CREDITS đầy đủ:** font Baloo 2 (OFL 1.1, link), VCSL (CC0, link), âm thanh tổng hợp bằng code, giọng VieNeu-TTS v3 Turbo (xác nhận của người dùng 2026-11-27: QA không kiểm lại được), engine tự viết. Khớp `assets/LICENSES.md`.
- [x] **Bàn giao:** mp4, `poster.jpg` (frame 37,4 s: thẻ vòng 1 + "Chưa nên!" + Ý MÌNH, tâm 540, không phụ đề), `subtitles_vi.srt` (đặt tên đúng vì phụ đề đã burn), TREATMENT.md, CREDITS, `build.sh` một lệnh.
- [x] **Nhịp điệu game-show (luật 7):** `mix.py` không có tiếng hô/số đọc; từ phán quyết ("Chưa nên!", "Nên cân nhắc!") chỉ nằm trong lời đọc VO và trên chữ, không có "shout" số.

## Người phải tự nghe / kiểm (QA không nghe được)

ASR Whisper medium trên **mix cuối** (mốc giây trên video):

| Thời điểm | Chữ đúng | ASR nghe (mix) | Cần nghe |
|---|---|---|---|
| **2,9–3,3 (nhịp 1)** | "Gọi **hàm giờ** thành gọi qua mạng" | "Gọi **Hamster** thành gọi qua mạng" (`vo.json` cũng ghi `hàm giờ` → `hamster`) | **ưu tiên số 1**: có nghe "ham-xtơ" không |
| **73–81 (nhịp 9)** | "so với **monolith** tương đương" | "so với **manualit** tương đương" (`words.json` cũng "manualit") | **ưu tiên**: "monolith" ở câu quan trọng nhất của S9 có rõ không (các chỗ khác ASR nghe đúng) |
| 27,4–35 (nhịp 4) | "văn hoá **DevOps**" (TTS `đép ốp`) | "văn hóa **đẹp ốp**" | chấp nhận được không (fact-check đã ghi "đép ốp"); nghe có ra "đép-ốp" tự nhiên |
| 27,4–35 và 54,4–62; 72,9–81 | "hãng **cloud**" (TTS `cờ-lao`) | "hãng **cửa Lao / cờ Lao**" (3 lần: 30–31, 59–61, 73–75) | nghe "cờ-lao" có ra "cloud" không, hay thành "cửa lao" (nghĩa lạ) |
| 54,4–60 (nhịp 7) | "thay đổi thường xuyên, đội đủ năng lực" | "…đổi đủ năng lực" (lặp "đổi") | có lặp từ không |
| 46,6–54 (nhịp 6) | "Fowler **khuyên** bắt đầu" | "Fowler **Quyen** bắt đầu" | thanh/phụ âm "khuyên" |
| 37,3–46 (nhịp 5) | "**Ranh** giới service dễ **lệch**" | "**Danh** giới … dễ **lạch**" | phụ âm đầu "ranh" (dễ thành "danh"), "lệch" |
| 21–22 (nhịp 3) | "Log một yêu cầu **rải** ở nhiều service" | "…**giải**…" (`vo.json`: log → "lọc") | "log" nghe thành "lọc"? "rải" thành "giải" (đổi nghĩa) |
| 24–25 (nhịp 3) | "Mình chơi bốn vòng nhé" | "Mình chơi 4 vòng nhé" | OK nếu nghe là "bốn" |
| 84,4–87 (outro) | "Follow kênh **và ấn** thích" | "Follow kênh **bạn** thích" | "và ấn" có nghe thành "bạn" không; câu outro cố định |
| 6,5–14,5 (nhịp 2) | "Microservices", "API" (TTS `ây-pi-ai`) | "Microservices… API" đúng | giọng đọc "ây-pi-ai" có tự nhiên |
| 36,7–37,0; 46,0–46,35 | "chưa nên!" | ASR nghe đúng | buzzer foley có che âm cuối "nên!" |
| 7,0–8,5; 58–62,5 | – | – | foley thả thí sinh và nhạc S7 có lấn lời không |
| 72,3–73,1 | im lặng thật 0,83 s | – | có tự nhiên không; nốt đầu sau im lặng |

Ngoài ra: xem một lượt có tiếng toàn phim (đặc biệt 0–5 s, 36,5–37,5 s, 46–47 s, 72–74 s); xem preview trên app thật (TikTok/Shorts/Reels): 24 fps, nút UI bên phải, tấm phụ đề y ≤ 1445; bật nhãn AI khi đăng (giọng TTS, docs/04).

## Sửa tối thiểu để pass
1. Nhãn nguồn S4/S9: nâng cao hoặc thu bóng để hở ≥ 12 px so với tấm phụ đề; đo lại cột x=540 y 1290–1320.
2. Nghe 2,9–3,3 s ("hàm giờ"); nếu sai thì sửa `pronunciation.tsv` và tạo lại nhịp 1 (kèm kiểm lại mốc thời gian, mix, phụ đề).
3. Khuyến nghị (minor, rẻ): con dấu Ý MÌNH ở S5 không vượt cỡ lúc bật (hoặc đặt cạnh chứ không đè "nên!"); đồng bộ lại cụm phụ đề 19 và 30 theo khoảng nghỉ thật của `stem_voice`; hạ buzzer/foley dưới lời 3–5 dB ở 36,7 / 46,0 s; hạ nhạc S7 thêm 3–4 dB; gạch chéo S8 gọn trong ô.


## Sửa sau QA (2026-11-30) — CHƯA được kiểm lại độc lập

Người sửa: motion-producer. **Đây không phải kết quả kiểm lại của qa-reviewer**; gate `qa` giữ nguyên, cần qa-reviewer kiểm lần 2.
- MAJOR nhãn nguồn: S4 nâng y 1274→1234, hở đo ≥ 19 px (viền+bóng cứng tới viền tấm phụ đề); S9 chuyển nhãn lên đầu khung (y=296). layout.mjs đo cả bóng cứng (≥ 14 px), sạch.
- Minor: con dấu không vượt cỡ (vào 1,12×); tracker ≥ y=250 (vẽ ngoài punch), khung S5 mực 180–895; phụ đề: cụm 19→42,50 s, 20→44,30, 29→65,63, 30→68,18, 31→70,40 (≥ 1,8 s); buzzer −7 dB, foley −4 dB thêm, nhạc S7 −17,5 dB so với lời; S8 gạch chỉ qua "dễ?", chừa "="; đáy phụ đề+bóng 1439.
- Spec cuối: 1080×1920, 24 fps, yuv420p tv bt709, H.264/AAC 48 kHz, 88,29 s, −14,0 LUFS, TP −1,68 dBTP, LRA 1,7.
- KHÔNG xử lý: "hàm giờ" nghe thành "hamster" (cần người nghe; beat 1 đã dùng `--verify`); các mục "Người phải tự nghe" vẫn mở.
- Chi tiết thay đổi và khoảng cách đo: `storyboard.md` mục "Sửa sau QA lần 1".


---

# Lần 2 (2026-11-30) — qa-reviewer độc lập, kiểm lại sau vòng sửa

- **Kết quả: PASSED (có điều kiện nghe)** — 0 blocker · **0 major** · 5 minor còn lại · các mục nghe (ưu tiên 1 "hàm giờ") **vẫn phải do người nghe** trước khi đăng.
- **File kiểm:** `exports/sys01-khi-nao-khong-nen-microservices.vi.mp4` (mới 10:55), `subtitles_vi.srt`, `poster.jpg`. Số liệu của motion-producer không được tin; mọi số dưới đây do QA đo lại.
- **Cách đo:** giải mã toàn bộ 2119 frame ở độ phân giải đầy đủ (rgb24, numpy), bbox mực (<56) và bbox kem trên từng frame 24 fps ở S4/S9/S5; crop phóng to 2–3x cho tag nguồn, con dấu, từ phán quyết, S8; ebur128, silencedetect; mức voice/music/foley dựng lại **đúng chuỗi duck của `mix.py`** (dựng lại khớp `mix.wav` r=0,9999) vì `stem_*.wav` lưu trước duck; Whisper (`lib.transcribe`) từng nhịp trên audio file export.

## Spec
1080×1920 · 24 fps CFR 2119 frame · H.264 yuv420p tv bt709 / AAC 48 kHz stereo · 88,32 s · **−14,0 LUFS** · **true peak −1,7 dBTP** (≤ −1,5 ✓) · LRA 1,7 · silencedetect −60 dB: 72,31–73,14 và 83,85–84,38 s (khớp). Không frame đen (độ sáng nhỏ nhất = frame cuối, mờ về mực chủ ý); 9 lần loé trắng 1–3 frame ở chỗ cắt, cách nhau ≥ 7 s (≤ 3/s ✓).

## Kết quả các mục bắt buộc

| Mục | Đo được | Kết luận |
|---|---|---|
| Hở nhãn nguồn S4 ↔ tấm phụ đề (cả bóng cứng/viền hai phía), mọi frame 24 fps 29,5–37,8 s | **min 20 px** (36,75 s lúc punch); tĩnh ≈ 24–30 px; 1–2 frame ở 31,5 / 35,25 s tấm phụ đề đang đổi cụm (rơi xuống, hở lớn hơn) | **Đạt (≥ 14)** — major cũ đã sửa |
| S9: nhãn nguồn ở đầu khung (y thân kem ≈ 271–320; viền+bóng 265–≈330), hở với bảng 4 ô | tĩnh **20 px**; min **14 px** ở 73,75–73,79 s (bảng còn đang dừng sau cuộn); 18 px ở 82,0 s (nhãn nảy) | Đạt (≥ 14, sát ngưỡng ở 2–3 frame đầu). Tâm kem **539,5**, rộng 212–867; không va tiêu đề/tracker (S9 không có tracker/thẻ vòng). Đọc rõ; chữ ~26 px nhỏ nhưng ở độ phân giải đủ vẫn đọc. Đỉnh viền nhãn 265 (nảy chớp 1 frame lên 245 ở 82,0 s: ngoài ý nghĩa, bỏ qua) |
| Con dấu "Ý MÌNH" S5 46,2–46,5 s | không còn che "nên!"; con dấu vào cỡ nhỏ, từ 46,29 s chỉ **chạm bóng/đáy "n" và "!"**, mép dưới con dấu sát viền trên khung sân khấu (≈ vài px) | Đạt "không che chữ"; chạm bóng là minor (ghi dưới) |
| Con dấu S9 vs "đắt" (83,5–84,3 s) | chữ trắng "đắt" cách con dấu ≈ 18 px, nhưng **viền+bóng đen của chữ chạm viền đen con dấu (hở 0)** ở mọi frame | Không che nét; chạm ink-on-ink = minor (producer ghi "≥ 10 px" chỉ đúng với phần chữ trắng) |
| Tracker "Vòng 1–4" | đỉnh mực min **y=250** (S4–S7, mọi frame), thân tâm ≈ 539 (ink tới 872 gồm bóng) | Đạt (≥ 250) |
| S5 khung hai nửa | mực **180–895** ở 200/216 frame; 1–2 px lệch ở các frame punch (178–179/896–897) và **168–907 ở đúng 1 frame 46,02 s** (buzzer) | Đạt |
| Thẻ vòng (tiêu đề) S2–S8 | thân kem 185–893 (tâm 539,5); **viền+bóng mực 175–918** (bóng tràn 18 px qua x=900) trong mọi cảnh có thẻ; chữ ≤ 860 | minor (không phải sai mới; trước đây ghi nhầm cho khung S5) |
| Phụ đề: cụm 19, 20, 29, 30, 31 vs lời (words.json + đường bao voice) | 19 @42,50 (chữ "chuyển" 42,58: sớm 0,08); 20 @44,30 (từ "nhiều" bắt đầu 44,08: **muộn** 0,22); 29 @65,63 ("vẫn" 65,66: sớm 0,03); 30 @68,18 ("theo" 68,24: sớm 0,06); 31 @70,40 ("nhưng" 70,48: sớm 0,08) | Đạt (không sớm > 0,1). Cụm ngắn nhất 1,8 s (≥ 1,5), mọi cụm ≤ 2 dòng, dòng dài nhất 30 ký tự. SRT = `timeline.json` |
| Buzzer 36,75–37,0 và 46,0–46,25 s (mix thật, sau duck) | buzzer thấp hơn lời **−12 → −23 dB** (cửa sổ 0,25 s: −15,7 / −15,8 dB) | Đạt |
| Foley thả thí sinh 7–8,5 s | foley thấp hơn lời **≈ −8…−11 dB** (cửa 0,25 s; RMS 7–8,5 = −12,3 dB gồm nhạc) | Đạt |
| S7 58–62,5 s | nhạc+foley thấp hơn lời **−17,5 dB** (RMS); cửa sổ sát nhất −10 dB ở 60,5 s | Đạt (≥ 6) |
| Khoảng lặng 72,31–73,14 và 83,85–84,38 s | silencedetect −60 dB đúng hai đoạn đó; mã `mix.py` đặt `buf[a:b]=0` | Đạt |
| S8 gạch chéo vs "=" | gạch chỉ đi qua "dễ?", đầu trái cách "=" ≈ 14 px, "=" rõ; ô "tách sau = dễ?" cách ô trên ≈ 30 px | Đạt |
| Đáy tấm phụ đề gồm bóng | max **1439** ≤ 1440 (khi tấm hiện); tâm kem **539,5–540,0** ở mọi frame có tấm | Đạt |
| Căn giữa mọi cảnh (0–5 s mỗi 0,5 s + 30 frame nghỉ mỗi cảnh) | mọi ô lớn (lưới hook 217–862, thẻ 185–894, tag nguồn, bảng 4 ô, phụ đề, thẻ outro 185–894 / 195–884) tâm **539,5–540,0**; tracker thân ≈ 539 | Đạt (≤ 2 px). Lệch có chủ ý: con dấu (góc phải), nhãn S9 ở đầu khung |
| Chữ mới so với bảng đã duyệt | xem ≥ 1 frame mỗi cảnh S1–S10 (1,0 / 10,5 / 24,8 / 33 / 41 / 46,3 / 50 / 60 / 71,6 / 78 / 82 / 84,3 / 86,5 s): không chữ nào ngoài bảng; chỉ vị trí nhãn S9 đổi | Đạt |
| TREATMENT §10 / §11 vs DEMO | §10 cue map khớp `timeline.json` (phán quyết 36,75/46,0/62,75, im lặng 72,31–73,14 và 83,85–84,38, S9 từ 72,5). §11 tự chấm 6/6 khác; QA chấm **5/6** (đường máy cùng ngữ pháp khoá/punch) ≥ 4/6 | Đạt, trung thực |

## Lỗi còn lại (không chặn)

| Timestamp | Mô tả | Mức |
|---|---|---|
| 37,00–37,05 và 46,25–46,30 | Foley con dấu (thump 95 Hz) vào lúc đuôi "nên!" còn −20 / −21,5 dB: cao hơn đuôi lời +2,6 / +4 dB ở cửa 50 ms (cao hơn +6 / +7,5 dB ở cửa 0,25 s) — không đạt "≥ 6 dB dưới đuôi lời" cho **thump con dấu** (buzzer thì đạt). Có thể che ~50 ms cuối của "nên!"; cần người nghe | minor |
| 83,5–84,3 (S9) | Viền+bóng đen chữ "đắt" chạm viền đen con dấu "Ý MÌNH" (hở 0), không che nét | minor |
| 46,29–46,5 (S5) | Con dấu chạm đáy "n"/"!" (khai báo chủ ý) và gần sát viền trên khung sân khấu | minor |
| 27,3–63,5 | Bóng thẻ vòng tới x=918 (>900), thân/chữ trong 185–893 | minor |
| 73,75–73,79 | Hở nhãn nguồn S9–bảng chỉ 14 px (bằng ngưỡng) trong 2–3 frame đầu sau cuộn | minor (ghi chú) |
| 73,2–73,4 | Frame chuyển cảnh cuộn dọc: không chữ chồng; ô "Nên cân nhắc!" trong bảng 4 ô S9 rộng 565–890 trong ô 553–895, đệm ~5 px (chữ sát viền ô, vẫn đọc) | minor (đã có từ lần 1, chưa ghi) |

Không còn major/blocker. Lỗi major lần 1 (nhãn nguồn dính phụ đề) **đã sửa và đo đạt**; các minor lần 1: dấu che "nên!" (sửa), tracker 244 (sửa), phụ đề cụm 19/30 sớm (sửa), buzzer/foley/nhạc S7 (sửa), gạch S8 (sửa), đáy tấm phụ đề 1445 (sửa, 1439); "bốn vòng" giữ nguyên (ghi chú, không lỗi).

## ASR trên mix cuối (Whisper, từng nhịp)
Giống lần 1: nhịp 1 nghe "Gọi **ham giờ** thành gọi qua mạng" (lần này không ra "Hamster"); "hãng **cửa Lao**/cờ Lao" (cloud) 3 lần; "văn hóa **đẹp ốp**"; "Fowler **Quyên**"; "Danh giới … dễ lạch"; "so với **manualit** tương đương"; "rải" → "giải"; "đội đủ" → "đổi đủ"; outro "Follow kênh và ấn thích" nghe đúng. Whisper không phân biệt thanh điệu/từ mượn nên chưa kết luận lỗi — cần người nghe.

## Người phải nghe/kiểm trước khi đăng
1. **Ưu tiên 1:** 2,9–3,3 s "hàm giờ" (có nghe "ham-xtơ/hamster" hoặc "ham" không; nếu có → major, sửa `pronunciation.tsv`, tạo lại nhịp 1).
2. 73–81 s "so với **monolith** tương đương" (ASR "manualit") — câu quan trọng nhất.
3. "**cloud**" (30–31, 59–61, 73–75 s) có ra "cờ-lao/cloud" hay thành "cửa lao"; "**DevOps**" (31–32 s); "**Fowler khuyên**" (≈ 51 s); "Ranh giới … lệch" (39–40 s); "Log … **rải**" (21 s).
4. 36,9–37,1 và 46,1–46,3 s: thump con dấu có che âm cuối "nên!" không.
5. 72,3–73,2 s: im lặng thật 0,83 s tự nhiên không; nốt đầu sau im lặng.
6. Xem một lượt có tiếng; xem preview trên app thật (nút UI bên phải; nhãn nguồn S9 ở đầu khung có bị thanh tên/tiêu đề app che không); bật nhãn AI khi đăng (TTS). `publish.md` chưa có (ngoài phạm vi QA).
