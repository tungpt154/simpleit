# QA — IT-21 Docker khác Virtual Machine thế nào? (bản render swiss-motion, vi)

Ngày: 2026-12-08. Reviewer độc lập. Kết quả: **FAILED** (3 major, 0 blocker, 9 minor). Không sửa video/script.
Phương pháp: ffprobe/ffmpeg, đọc toàn bộ 1911 frame từ mp4 (numpy), đo bbox mực từng frame (mực = pixel lệch nền >45, trừ thanh xám "máy chủ" và đường kẻ), xem ~30 frame ở 1080x1920 (gồm frame chuyển cảnh). Không dùng số đo của producer.
**Âm thanh: reviewer KHÔNG nghe được. Chưa nghe. Không phán phát âm.**

## Major
1. **M1 (59,5–63,2 s, trang 8) "process isolation" đứng riêng, không nằm dưới "Windows".** Fact-check (Delta chữ trên hình) đặt điều kiện: nhãn phải nằm dưới tiêu đề "Windows", không đứng riêng. Trên mp4 nhãn "process isolation" hiện từ 59,5 s (film.js `cap('p8l'…, t8.dg)`), dưới tiêu đề "ranh giới phụ thuộc kernel dùng chung" và trên khối kernel, còn thanh "Windows" chỉ vào ở 63,3 s (`t8.win`), "Hyper-V isolation" ở 64,1 s. Suốt ~3,8 s người xem chỉ thấy "process isolation" cạnh "kernel dùng chung", dễ đọc là tên cơ chế chung của mọi container (đúng điều fact-checker muốn tránh). Đề xuất: đưa thanh/nhãn "Windows" vào cùng lúc hoặc trước "process isolation" (hoặc ghi "Windows: process isolation"), hoặc để nhãn xuất hiện sau 63,3 s.
2. **M2 (cả phim, nhất là 74–79,6 s) Không có nhãn "Giọng đọc tạo bằng TTS (AI)" trên hình.** `series/tech-shorts/style.md` (Quy tắc kỹ thuật): nhãn này ở cảnh cuối. Đã xem frame 75,6 / 77,0 / 78,0 / 79,0 / 79,58: không có chữ nào ngoài "có thể kết hợp". `video/CREDITS` ghi chủ ý "not on screen" (để ở metadata); chưa có `publish.md` nên cũng chưa kiểm được dòng TTS trong mô tả. docs/04: Facebook Reels coi giọng TTS thuộc diện khai báo AI. Đề xuất: thêm nhãn ở cảnh cuối (trong vùng an toàn, tâm 540), hoặc chủ kênh chấp nhận miễn trừ bằng văn bản (hạ minor).
3. **M3 (75,3–78,1 s) Câu outro đọc nhưng không có phụ đề cháy.** Cue 32 "Follow kênh và ấn thích để không bỏ lỡ video mới!" (75,32–78,72) chỉ nằm trong .srt; hộp phụ đề biến mất sau cue 31 (75,24 s), 4,4 s cuối chỉ có hình tĩnh "có thể kết hợp". TREATMENT mục 7 ghi chủ ý "Outro chỉ vào .srt", nhưng docs/04 đòi phụ đề cháy khớp lời đọc (người xem tắt tiếng không thấy lời kêu gọi; IT-19 burn tới hết outro). Đề xuất: burn cue 32, hoặc chủ kênh miễn trừ (hạ minor).

## Minor
- m1 (59,6–65,9 s trang 8; 69,9–71,9 s trang 9) Trạng thái "một cột": ink không phải cụm đối xứng. Trang 8: kernel + hai khối ở nửa trái (ink thấp x 180–~520), nửa phải chỉ có khung placeholder đứt nét xám nhạt (có từ 59,6 s, giữ cân thị giác); trang 9: chỉ cột container x 180–518, nửa phải trống, không placeholder (2,0 s). Storyboard có ghi mục "Lệch tâm có chủ ý" (cột 354/726; "thanh nền giữ tâm 540 ngay cả khi mới có một cột") nên không tính lỗi luật 10, nhưng đây là lệch cụm hình chính ≥1 px trong thời gian đáng kể: chủ kênh cần xác nhận chấp nhận. Trạng thái cuối trang 9 (74,4–79,6 s) tâm 540 đạt.
- m2 Lệch tâm thoáng qua trong lúc dựng/wipe/pan (đo nb): 10,7–11,0; 20,5; 21,5–21,8; 43,0–43,6; 45,5; 47,6; 48,6–48,8; 51,6–51,8; 55,3–55,4; 73,7–74,4 s (mỗi lần ≤0,33 s, tâm 394–661). Là chuyển động; storyboard ghi chuyển cảnh nhưng không liệt kê từng wipe. Ghi nhận.
- m3 Vượt vùng an toàn thoáng qua: x 172–907 ở 37,9–38,2 s (pull-back trang 5, storyboard có ghi) và x 168 ở 73,7–74,0 s (slide trang 9); y<250 và đáy >1470 chỉ ở các frame pan (1–2 frame mỗi lần ở 9,5; 19,3; 27,2; 35,2; 41,3; 49,8; 59,5; 69,6 s). Trạng thái nghỉ đều trong x 180–900, y 262–1264.
- m4 Nhãn cuối trang đứng yên: pan 19,15 (1,50 s), 9,4 (1,88), 59,35 (1,88) đạt; 35,1 (1,42 s), 41,15 (1,46), 69,4 (1,46) hơi dưới 1,5 s theo đo thay đổi pixel (gồm cả hoạt ảnh khối, không chỉ nhãn); trang 3 (0,62 s) và trang 6 (0,79 s) chỉ do hoạt ảnh cắt/tẩy cuối, chữ nhãn đã đứng yên lâu. Chấp nhận.
- m5 Phụ đề trễ so với lời: cue 10 "Nó là một process…" bắt đầu 20,36 s trong khi "Nó" đọc ~19,9 s (trễ ~0,44 s, vì cue 9 "Container thì khác." kéo dài đến đủ 1,5 s); cue 28 "một virtual machine…" bắt đầu 67,30 s, lời "một" ~66,9 s (trễ ~0,4 s). Đánh giá: chấp nhận (đổi lấy ≥1,5 s/cue; trễ <0,6 s, không đổi nghĩa). Cue 6, 9, 27 dài đúng 1,50 s (đạt, sát ngưỡng).
- m6 Frame 0 chưa có hộp phụ đề (cue 1 bắt đầu 0,000 nhưng chữ hiện từ ~0,5 s); chữ hook đã đủ nên không ảnh hưởng. Poster (t=0,5 s) đủ thông tin chính.
- m7 Trang 9 "container: chung kernel" không hedge "Linux thông thường" (fact-check đã chấp nhận vì trang 3 và 8 nêu ngoại lệ; VO nhịp 9 cũng không hedge). Ghi nhận, tuỳ chọn thêm "(Linux thông thường)".
- m8 Một frame phụ đề hụt/clip khi đổi cue (vd. 61,0 s dòng 1 "của container phụ" bị cắt đáy chữ, 69,0 s tâm chữ 535,5): hiệu ứng chuyển cue, thoáng qua (<0,1 s).
- m9 `assets/LICENSES.md`: electric_bass ghi FreePats/CC0 theo INSTRUMENTS.md của thư viện Lemo (khớp), chưa đối chiếu nguồn gốc FreePats; hi-hat là tick tổng hợp (mix.py), không cần license. VCSL, Inter OFL, VieNeu Apache-2.0 đủ dòng. Không chip mã tập. Video 24 fps (chuẩn Lemo, docs/04 chưa xác nhận nền tảng).

## Kỹ thuật (đo trên mp4)
- H.264 High yuv420p 1080x1920, 24 fps (r_frame_rate 24/1), video 79,625 s, AAC-LC 48 kHz stereo 79,60 s. Trong mục tiêu 30–90 s.
- ebur128: integrated **−14,0 LUFS**, LRA 1,7 LU. True peak (ebur128 và astats oversample 192 kHz) **−2,2 dBTP** (≤ −1,5 đạt), sample peak −2,2 dB, không clip. Nhạc có lấn lời không: chưa nghe.
- Video bitrate ≈145 kbps (nền phẳng), không thấy nhấp nháy mạnh; wipe/pan 0,45 s.

## Căn giữa x=540 (đo bbox mực trên mp4, trạng thái nghỉ)
| Thành phần | Thời điểm | Tâm đo | Kết luận |
|---|---|---|---|
| Hộp phụ đề (bbox viền) | 0,5–75 s, mọi cue | 539,5 (sống ±0; 539,0 ở 41–44 s, 535,5 ở 69,0 s thoáng) | đạt (mép 272/808 … 389/690) |
| Chữ phụ đề (ink tối) | mọi cue | lệch 0–2,5 px do glyph; đổi cue thoáng qua tới 566 | glyph, chấp nhận |
| Hook: toàn cụm, tiêu đề (249–830), cờ "Ví dụ giả định" | 0–9 s | 539,5 | đạt |
| Hai cột hook (180–899), thanh "máy chủ" | 0–9 s | 539,5 | đạt |
| Trang 2, 3 tiêu đề/cụm | 12–26 s | 539,5 | đạt |
| Trang 4 (kernel, hai thẻ) | 28–34 s | 539,5 | đạt |
| Trang 5 Docker/container/OCI | 38–41 s | 539,5 | đạt |
| Trang 6 image | 42–49 s | 539,5 | đạt |
| Trang 7 | 50–59 s | 540,0 | đạt |
| Trang 8 tiêu đề dòng 1–2 | 59,7–69,5 s | nhãn "process/Hyper-V isolation" trong cùng băng: 541,0 ở 64,2–69,5 s | đạt (≤1,5 px do glyph) |
| Trang 8 cụm hình (một cột) | 59,6–65,9 s | ink trái ~180–520 | m1 (storyboard có ghi, cần xác nhận) |
| Trang 9 cột container một mình | 69,9–71,9 s | 180–518 | m1 |
| Trang 9 cuối + outro | 74,4–79,6 s | 539,5 (bbox 370–709 nội dung ngăn xếp, 180–899 thanh) | đạt |

## Hook, cờ giả định, chữ trên hình
- Frame 0 đã đủ: cờ "Ví dụ giả định", "VIRTUAL MACHINE hay CONTAINER?", "khác biệt: kernel", hai ngăn xếp (VM: phần mềm+kernel+hypervisor; container: phần mềm+kernel dùng chung), "máy chủ". Không viết dần, không chip mã tập. Tắt tiếng vẫn hiểu câu hỏi.
- Cờ "Ví dụ giả định" ở 0–27,29 s (trang 1–3), rời khi pan sang trang 4 (không còn ở 33,5 s). Đúng lúc.
- "(minh hoạ)" ở "layer chỉ đọc (minh hoạ)" trang 6 (xem frame 43,0; 45,5; 47,5).
- Hedge "container Linux thông thường" hiện đúng lúc nói (22,4 s, trang 3). Không có số khởi động/dung lượng/hiệu năng, không "nhẹ hơn/yếu hơn".
- Chữ trên hình khớp bảng "Chữ trên màn hình" của storyboard (đối chiếu từng trang); không thấy chữ ngoài bảng. Ngoại lệ: thời điểm của "process isolation" (M1).
- Chữ nhỏ nhất 30 px (nhãn "phần mềm", "kernel" trong hộp, "lớp ghi mỏng…"), tiêu đề ≥ 52 px; phụ đề 40 px, đáy ≤ y1418 (<1440), ≤2 dòng ≤30 ký tự (cue dài nhất 30).
- Chồng hình: không thấy chữ đè chữ ở trạng thái nghỉ. Chuyển cảnh/knife cut (25,9–26,4; 73,6–74,0 s: hai đường gạch cắt qua "kernel") là hiệu ứng có chủ ý, thoáng qua.

## Phụ đề
- `captions/subtitles_vi.srt` giống hệt `exports/subtitles_vi.srt` (cmp). 32 cue; cue 1–31 trùng hộp phụ đề trên hình. Chữ gốc "Docker", "kernel", "Mac", "Hyper-V" (không "Dokker"/"Kernel" của cột tts). Không số trong lời. Mốc cue bám vo.json/words.json (K trong timeline.json lấy từ words.json, snap ≤0,04 s; mốc hình khớp lời ±0,1 s ở các điểm kiểm: b3_linux 22,43; b8_win 63,3; b9_kh 74,1).

## Cần người NGHE (reviewer chưa nghe)
"Kernel" viết hoa ở cột tts (nhịp 6/mọi nhịp: dễ thành "CURN-M" theo en_check), "boot" (nhịp 3), "mac" (tts viết thường, nhịp 7), "O S" (guest OS), "OCI" (en_check: "O C I" FAIL, dùng "OCI"), "Dokker"/"Dokker Desktop" (tts phiên âm Việt, en_check nguyên chữ FAIL, ASR nghe "docking"), "Hyper V isolation", "hypervisor", "cgroups", "namespace", khoảng ngắt câu, nhạc có lấn lời không, khoảng lặng 8,12–8,53 và 62,3–63,3 s. Dòng ghi chú TTS và dòng mô tả: chưa có `publish.md` để kiểm.

## Verdict
**FAILED**: 3 major (M1 nhãn "process isolation" đứng riêng 59,5–63,2 s; M2 thiếu nhãn TTS AI trên hình; M3 outro không có phụ đề cháy). Kỹ thuật (độ phân giải, LUFS −14,0, TP −2,2 dBTP), tâm x=540 ở trạng thái nghỉ, vùng an toàn, phụ đề ≤2×30 và ≥1,5 s, hook frame 0, cờ giả định/minh hoạ đều đạt. Sau khi sửa (hoặc chủ kênh miễn trừ M2/M3 bằng văn bản) cần QA delta trên mp4 mới. Không đặt publish-ready.


## Sửa sau QA lần 1 (producer, 2026-12-08) — CHƯA qua QA độc lập, cần QA lần 2
Không đổi lời đọc/TTS/Whisper; dựng lại bằng build.sh, loudnorm một lần (TP −2,5).
- **M1**: thanh "Windows" vào 63,2 s; nhãn "process isolation" vào 63,28 s (Windows đọc ~63,3 s) và "Hyper-V isolation" 64,07 s, cả hai nằm dưới thanh "Windows" (y 1210). Trước 63,2 s không còn nhãn nào đứng riêng. Chữ không mới.
- **M2**: nhãn "Giọng đọc tạo bằng TTS (AI)" Inter 600 32 px, từ 75,32 s đến hết (79,6 s), ink x 337–742 (tâm 539,5), y 301–336, trong vùng an toàn. `video/CREDITS` cập nhật.
- **M3**: cue 32 outro cháy trên hình 75,32–78,72 s (2 dòng ≤30 ký tự, 3,4 s); đo trên mp4 bbox x 312–767 (tâm 539,5), đáy y 1412 (<1440). `captions/subtitles_vi.srt` = `exports/subtitles_vi.srt` (cmp), 32 cue.
- **m4**: pan dời +0,08/+0,07/+0,05 s; hold (check-layout) 9,4 / 1,57 / 1,50 / 2,08 / 1,55 / 2,75 / 1,88 / 1,55 s, đều ≥ 1,5. (QA đo bằng pixel có thể lệch vài chục ms.)
- **m1 (hai cột)**: trang 9 thêm khung nét đứt nửa phải (không chữ) 69,9–71,6 s; trang 8 giữ nguyên (đã có). Cột container vẫn một bên (chủ ý, storyboard).
- Không sửa m2, m3, m5–m9 (chấp nhận/ghi nhận như QA).
### Số đo lại trên mp4 xuất ra
- check-layout (bước 0,1 s): 0 lỗi, maxCenterError 0. 1080x1920, 24 fps, 79,625 s, AAC 48 kHz.
- ebur128: −14,0 LUFS, LRA 1,7; true peak/sample peak −2,2 dB (≤ −1,5). Nhạc/lời: chưa nghe.
- Tâm ink x (loại đường kẻ hai bên): trang 8 (60,0–69,0 s) 539,5; trang 9 (70,5/72,0/74,5 s) 539,5–540; cuối 76,0 và 79,5 s 539,5; nhãn TTS 539,5; hộp phụ đề 539,5 (535,0 chỉ ở 69,0 s khi đổi cue, như QA m8).
- Phụ đề: đáy ≤ y 1419 tại mọi mẫu (cue outro 1412); không có ink dưới y 1440 hay trên y 250 ở các mẫu 60–79,5 s.
- Đã xem frame 1080 px: 63,5 / 70,5 / 77,0 s (sheet), và số đo ở 60–79,5 s. Reviewer QA lần 2 nên xem lại hook/transition như cũ.
- Chưa nghe âm thanh (phát âm "Dokker", OCI… vẫn chờ người nghe).

## QA lần 2 (reviewer độc lập, 2026-12-08) — PASSED (0 blocker, 0 major)
Tự đo trên mp4 mới (đọc toàn bộ 1911 frame, bbox mực; xem frame 1080 px quanh 62,5/63,3/63,5/64,2/70,5/76,5 s và 26,75 s). Không dùng số của producer. **Chưa nghe audio.**
- Kỹ thuật: H.264 High yuv420p 1080x1920, 24 fps, 79,625 s; AAC-LC 48 kHz stereo. ebur128 −14,0 LUFS, LRA 1,7; true peak −2,2 dBTP (astats oversample 192 kHz: −2,15 dB) ≤ −1,5 đạt.
- M1 đã sửa: thanh "Windows" vào ~63,2–63,3 s (63,25 s chưa có, 63,4 s đã có), "process isolation" cùng lúc dưới thanh, "Hyper-V isolation" ~64,07 s (frame 64,2 s). Trước 63,2 s không còn nhãn đứng riêng (frame 62,5 s chỉ có tiêu đề + khối). Khớp lời ~63,3 s.
- M2 đã sửa: nhãn "Giọng đọc tạo bằng TTS (AI)" xám, bbox x 337–742 (tâm 539,5), y 302–336, hiện từ 75,33 s đến hết 79,6 s, đứng yên (mẫu 76,0/77,0/79,0/79,5 s giống nhau), trong vùng an toàn.
- M3 đã sửa: cue 32 cháy trên hình, bbox x 312–767 (tâm 539,5), đáy y 1412 (<1440), hai dòng ≤30 ký tự (frame 76,5 s).
- Phụ đề: 32 cue, mọi cue ≥1,5 s, ≤2 dòng ≤30 ký tự; srt exports = captions (cmp). Quét 0,25 s: tâm hộp 539,5, đáy ≤1418; ngoại lệ chỉ thoáng qua lúc đổi cue (26,75 s, 59,25 s, 69,0 s: chữ clip/lệch, <0,1 s, cùng loại m8).
- Tâm 540±1: trang 8 một cột (60–65 s) và trang 9 một cột (70–71,5 s) vẫn lệch trái có chủ ý (m1, storyboard ghi, khung nét đứt nửa phải); trang 8 từ 66 s ink 539,5; trang 9 sau 72 s 539,5; cảnh cuối 74,5–79,5 s 539,5; thanh/hook/trang khác 539,5 ở mọi mẫu (5, 15, 25, 30, 40, 45, 52, 56 s). Không lỗi mới.
- Hold nhãn cuối trang (đo thay đổi pixel vùng giữa): trước pan 35,2 s = 1,54 s; 41,2 s = 1,54 s; 69,46 s = 1,54 s; pan 59,4 s = 1,9 s: đều ≥1,5 s (m4 đã khắc phục).
- Hồi quy: hook frame 0, cờ "Ví dụ giả định", "(minh hoạ)", hedge Linux thông thường, không số liệu: không thay đổi (lời/hình không đổi ngoài các sửa trên). Chồng hình: không thấy mới ở frame đã xem.
- Còn nguyên, chấp nhận: m1 (một cột, có chủ ý), m2, m3, m5–m9 (m7: trang 9 "container: chung kernel" không hedge, minor đã chấp nhận). m9: 24 fps.
- Mới (minor): nhãn TTS xám nhạt, 32 px, nhỏ nhưng đọc được trên nền; chấp nhận.
### Người phải NGHE (chưa nghe)
"Kernel", "boot", "mac", "O S", "OCI", "Dokker"/"Dokker Desktop", "Hyper V isolation", "hypervisor", "cgroups", "namespace", ngắt câu, nhạc có lấn lời không, khoảng lặng 8,12–8,53 và 62,3–63,3 s, outro. Chưa có publish.md: dòng ghi chú TTS trong mô tả chưa kiểm được.
**Verdict: PASSED** (gate qa). Không phải publish-ready: cần người nghe audio và publish.md.
