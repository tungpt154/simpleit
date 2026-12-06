# QA — 2026-068-alg02-big-o-thuc-su-do-cai-gi (Big O thực sự đo cái gì?)

## Lần 1 — bản Lemo `dataviz` (2026-12-06), QA độc lập

- **File kiểm:** `exports/alg02-big-o-thuc-su-do-cai-gi.vi.mp4`, `exports/subtitles_vi.srt`, `exports/poster.jpg`; đối chiếu `script.vi.md` v1.1, `storyboard.md` (bảng "Chữ trên màn hình của bản Lemo"), `fact-check.md`, `video/TREATMENT.md`, `video/BUILD-NOTES.md`, `video/timeline.json`, `video/words.json`, `video/onscreen.json`; luật `series/tech-shorts/style.md` + `production-lemo.md`, `docs/04-platform-specs.md`, `~/lemo-opuscar/DIRECTOR.md` §11, `styles/dataviz/DEMO.md` + `poster.jpg`.
- **Cách kiểm:** trích frame 1080×1920 từ chính file mp4 bằng ffmpeg tại 0 / 1 / 3 / 7 / 10 / 13 / 16 / 17,5 / 18 / 19 / 19,5 / 20 / 21 / 24 / 28 / 29,0 / 29,2 / 30 / 30,5 / 31,5 / 32 / 33 / 36 / 38 / 38,7 / 41,5 / 42 / 44 / 46 / 48 / 50 / 52 / 53 / 53,7 / 56 / 58 / 59,5 / 60,5 / 61 / 61,2 / 62 / 64 / 66 / 67,4 / 68 / 70 / 72 / 73 / 73,8 / 74,5 / 75,4 s; crop phóng to ×3 vùng nhãn `100000`/`a(n)` (19,5 s) và ×2 vùng chữ nhịp 7 (6 mốc 49,5–53,2 s), vùng "Đo giây: timeit · profiler" (5 mốc 55,8–57,5 s); đếm điểm ink trên vùng nội dung (bước 0,2 s ở 29,4–33,2 s; bước 0,25 s toàn phim) để tìm khoảng trống; chạy lại `check_center.mjs`, `check_clusters.mjs`, `check_layout.mjs`; ffprobe, ebur128, silencedetect; đo mốc cụm phụ đề so với đường bao năng lượng `stem_voice.wav`; Whisper medium (`scripts/tts` venv) trên **audio của file export**, từng nhịp theo `vo.json`. Không sửa video/code.
- **Kết quả: PASSED kèm ghi chú** — 0 blocker · 0 major · 11 minor (không chặn) + danh sách "người phải tự nghe".

### Spec (ffprobe / ebur128 / silencedetect)
1080×1920 · 24/1 CFR (1812 khung; style Lemo cố định 24 fps, docs/04 cho phép) · H.264 High **yuv420p, tv, bt709** / AAC LC 48 kHz stereo · **75,500 s** (30–90 s) · **−14,1 LUFS**, LRA 1,6 LU, true peak **−1,8 dBTP** (≤ −1,5) · poster 1080×1920 (t = 19,7 s, không bút). silencedetect −55 dB / 0,3 s: **31,69–32,13** và **67,20–67,64** (đúng 2 khoảng lặng thiết kế). Ở −80 dB không có đoạn nào: nền ≈ −48 dBFS của chính file lời đọc còn trong khoảng nghỉ (BUILD-NOTES đã ghi; các lớp nhạc/foley bằng 0).

### Công cụ kiểm của dự án (chạy lại)
- `check_center.mjs` (1511 khung, bước 0,05 s): tiêu đề, cờ giả định, phụ đề, câu trả lời, ghi chú, outro, nhãn TTS: lệch lớn nhất **0,00 px**.
- `check_clusters.mjs`: khối code tâm **540,00**; cụm 5 thanh **bars_full x 207,3–872,7, tâm 540,00** (khi mới có 4 hàng thì lệch −46 px — xem minor m9).
- `check_layout.mjs`: **chồng 0 · sát 0 · ngoài vùng an toàn 13** (đúng 13 mục ghi trong BUILD-NOTES: tiêu đề/cờ/nhãn `n`/`a(n)` ở 15,65–16,85 s lúc đẩy vào ×1,2; thẻ code trượt ra phải 62,7–62,95 s). 192 khung đang chuyển máy được tool bỏ qua → tôi xem tay các khung đó (xem bảng lỗi).

### Lỗi

| Timestamp | Mô tả | Hạng mục | Mức |
|---|---|---|---|
| 18,3–20,0 và poster (19,7 s) | **Nhãn `100000` (nhãn mới dời) ổn:** chữ xanh x 657–765, y 730–757, cách đường `a(n)` ≈ 35 px, cách nhãn `a(n)` ≈ 35 px theo chiều ngang, không đè đường xanh/đỏ, trong x 180–900 (xem crop ×3 ở 19,5 s). **Nhưng** đường ngoặc nối hai chấm (x≈805) kết thúc **đâm vào chữ `a` của nhãn `a(n)`**, và đuôi đường đỏ đi **xuyên chữ `b` của `b(n)`** (chỉ ~12 px dưới nhãn). Cả hai nằm trên poster. Đề xuất: kết thúc ngoặc cách nhãn ≥ 8 px (hoặc dịch nhãn `a(n)`/`b(n)` sang phải 12–15 px, vẫn ≤ 900); đuôi `b(n)` đặt nhãn phía trên-phải của đường chứ không đè lên. | chồng hình nhỏ | minor |
| 30,00–32,25 (S5 mở) | **Khung gần trống 2,25 s**: sau pedestal xuống trang 2 chỉ còn nền giấy + phụ đề (phụ đề tắt ở 31,58, nên 31,58–32,42 trống hoàn toàn, im thật 31,69–32,13). Có chủ ý ("Im lặng thật 31,59–32,33" trong storyboard) nên không phải lỗi sai, nhưng 2,25 s không có hình nội dung dễ bị hiểu là treo, đặc biệt khi vuốt/tắt tiếng. Đề xuất: hiện nhẹ nhãn/chì "3n² + 5n + 7" sớm hơn (vd. bút vào khung ở 31,9 s) hoặc giữ phụ đề tới 32,2 s. | hình / nhịp | minor |
| 3,0 · 38,0 · 44,0 · 56,0 · 62,0 · 70,0 s | **Bút chì (đạo cụ) che chữ đang cần đọc thoáng qua**: 3,0 s thân bút vắt qua `1000):` và `b(n))` (chưa cần đọc); 38,0 s qua `O(n²)` và dấu `+` của dòng "n = 10⁶…" lúc VO nói "n² lấn át"; 44,0 s qua `n` của `O(n)` và mũi tên đúng lúc VO "Hai hàm cùng O(n)"; 56,0 s qua chữ `m` của "timeit" trong "Đo giây: timeit · profiler" khi VO nói "timeit" (≈ 0,5 s, sạch ở 56,3); 62,0 s qua `O(n)` và đường cong khi viết dòng đáp án; 70,0 s qua nhãn "Ví dụ 100·n và n² là giả định". Đều ≤ ~0,6 s rồi bút lùi, chữ đọc lại được ngay. Đề xuất: tăng độ lệch bút khi đang đọc chữ then chốt (44 s, 56 s). | khả năng xem | minor |
| 46,0 · 70,0 s (và thoáng ở 3,0 s) | **Đuôi bút (mờ dần) vắt qua phụ đề**: 46,0 s qua "có thể / nhanh chậm", 70,0 s qua "chậm hơn / sẽ ít". Đã mờ ~20 %, phụ đề đọc được, nhưng vẫn là hình đè chữ. Đề xuất: ẩn đuôi bút khi y > 1340 (vùng dải phụ đề). | chồng hình nhỏ | minor |
| 15,65–16,85 s | Lúc đẩy vào ×1,2 (S3) **tiêu đề trượt sát mép trên**: ink y 1–72 (trong vùng UI trên < 250), x 176–904 (vượt 900 mỗi bên 4 px). Tool đã bắt (13 mục). Tiêu đề đã đọc xong ở 0–14 s, nên chỉ thẩm mỹ; storyboard "Chỗ lệch có chủ ý" #1 liệt kê plot/thẻ code, **chưa liệt kê tiêu đề**. Đề xuất: ghi thêm vào storyboard hoặc giảm zoom còn ×1,1. | safe zone / tài liệu | minor |
| 69,20–70,96 | **Cụm phụ đề 31 chậm ≈ 0,22 s** so với lời: Whisper (words.json) "hàm" kết thúc 68,98, "có" bắt đầu 68,98; cụm 31 ("có số bước tăng chậm hơn…") lên ở 69,20 và cụm 30 ("Nhưng khi n đủ lớn, hàm") còn tới 69,20. Các cụm khác lệch ≤ ±0,14 s so với đường bao năng lượng (cụm 5 +0,08, cụm 9 −0,11, cụm 22–23 ≈ 0, cụm 24 +0,10 …). | đồng bộ phụ đề | minor |
| 8 cụm 1,50–1,76 s | Phụ đề ngắn hơn mục tiêu 1,8 s: cụm 1 (1,50), 6 (1,50), 10 (1,50), 25 (1,50), 30 (1,52), 28 (1,53), 11 (1,63), 16 (1,65), 31 (1,76). Đều ≥ sàn 1,5 s của production-lemo và đã ghi ở storyboard "Chỗ lệch #7"; không đủ để chia thêm. Đọc được. | phụ đề | minor |
| 15,3–17,1 / 62,7–63,0 s | **Thẻ code lệch tâm lúc đẩy vào**: thẻ x 155–925 (tâm 540) vượt x 900 ≈ 25 px (đã ghi storyboard #1); 62,7–62,95 s thẻ trượt ra phải khỏi khung (ghi BUILD-NOTES #3). Không mất thông tin vì code đã hiện trọn từ 0 s. | căn giữa / safe zone | minor (đã ghi) |
| 49,3–52,4 (nhịp 7) | Khi mới có 4 hàng thanh, **bbox cụm bars lệch tâm −46 px** (check_clusters: `bars` 494); đủ 5 hàng thì **540,00**. Trên hình nhãn hàng canh trái x 207, nên 4 hàng đầu nặng về trái. BUILD-NOTES #8 đã ghi là có chủ ý; storyboard "Chỗ lệch" #4 chỉ nói bbox cả cụm. Nên ghi thêm "trạng thái dựng dần" (như ALG-01 Lần 4). | căn giữa (trạng thái animation) | minor |
| toàn phim | **Cỡ chữ dưới docs/04** (nội dung ≥ 44, code ≥ 36): phụ đề 40, code 34, nhãn chì 28–34, SourceTag/nhãn giả định ≈ 28–30 px màu xám mờ ("MIT 6.006", "Ví dụ 100·n và n² là giả định", nhãn TTS). Đọc được ở full-res, khó hơn trên điện thoại; nhãn giả định (bắt buộc theo script) xám nhạt nhất. Mục mở chờ chủ kênh như các tập trước; đề xuất tối thiểu: đậm nhãn "Ví dụ 100·n và n² là giả định" lên mực tối, ≥ 32 px. | khả năng xem | minor (mục mở) |
| nhãn trục nhịp 7 | "thang log (mỗi vạch ×1000)" **chưa áp m7 của fact-check** (nên là "mỗi vạch gấp 1000 lần vạch trước"). fact-check đánh m7 là minor, "×1000" dễ đọc thành "nhân 1000 với thanh trước". Hình có đúng toán (1, 1000, 1000000 trên thang log). | nội dung (nhãn) | minor |
| chuyển 60,0–61,2 (whip ngược) | Khung đang vụt có nhiều lớp chữ mờ chồng nhau (xem 60,5 và 61,0 s) — đúng ngôn ngữ "vụt ngược" của TREATMENT, phụ đề đứng yên đọc được, không có chữ cần đọc. Không nhấp nháy mạnh (không strobe; luma chuyển đổi mượt) — **tôi xem bằng mắt, không đo luma**. Ghi nhận, không tính lỗi. | ghi chú | — |

### Checklist

**Nội dung**
- [x] **Chữ trên hình khớp script v1.1 và bảng "Chữ trên màn hình"** (đối chiếu từng frame đã liệt kê; số chuỗi do `onscreen.json` + `output.txt`):
  - Tiêu đề `Big O thực sự đo cái gì?`, "Ví dụ giả định · đếm bước, không đo giây", 6 dòng code (khớp `onscreen.json`), nhãn `O(n)` xanh / `O(n²)` đỏ, 3 dòng output `10 1000 100` / `100 10000 10000` / `1000 100000 1000000` (khớp E1).
  - S2/S3: chip "b ít bước hơn", "b gấp 10 lần a" (xuất hiện 19,0–19,5 s khớp "gấp 10 lần" ở 18,92 s); nhãn `n = 10 / 100 / 1000`, vạch đứt `n = 100`; giá trị `1000`/`100`, `10000`, `100000`/`1000000` đúng N5; tick thang 1/2/3 đúng N2.
  - S4: "Big O ≠ số giây" (gạch ngang "giây"), subline "Big O = cận trên của tốc độ tăng số bước theo n, khi n đủ lớn" (đúng m1), SourceTag "MIT 6.006 · ICS 311 (Hawaii)".
  - S5: `3n² + 5n + 7 → O(n²)` (đường nối vẽ bằng nét, không ký tự →), "n = 10⁶: 3n² + 5n + 7 ≈ 3,000005 · n²" (x 203–877).
  - S6: `100 * n → O(n)` ("100" mờ đi), "vẫn ảnh hưởng đến giây thật" (đúng m3, **không còn "quyết định"**), "cùng O(n) ≠ cùng nhanh: hằng số, máy, ngôn ngữ".
  - S7: "Bảng n = 1000, giá trị g(n) (đã bỏ hằng số):" (đúng M1), 5 hàng `O(1)` … `O(n²)` với `1`, `≈ 10`, `1000`, `≈ 10000`, `1000000`; "log là logarit cơ số 2 (cơ số nào cũng chỉ khác một hằng số)"; SourceTag "MIT 6.006 (Lecture 1)"; "thang log" + vạch `1`, `1000`, `1000000`.
  - S8: "pseudo-code", `import timeit`, `timeit.timeit(stmt)` (đúng m4), "stmt: đoạn code cần đo", "Đo giây: timeit · profiler", "Python docs".
  - S9: dòng lớn "Big O: số bước tăng theo n, không cho biết giây" (đúng m2), "n nhỏ: chưa chắc ít bước hơn", "n đủ lớn: hàm tăng chậm hơn ít bước hơn" (đúng m5), "Ví dụ 100·n và n² là giả định".
  - Outro "Follow kênh và ấn thích để không bỏ lỡ video mới!" (khớp `outro.vi.txt`), "Giọng đọc tạo bằng TTS (AI)".
  - **Không có chữ lạ**; **không có `→ ∞ ₙ`** (các glyph `≠ ≈ ² ⁶` vẽ đúng, không ô vuông); chữ số viết bằng số; **không chip mã tập** (grep `ALG ?[·-] ?0` chỉ ra comment đầu `film.js`, không vẽ lên hình; không có trong 51 frame đã xem).
- [x] **Phụ đề**: 32 cụm `.srt` = `timeline.json`; chữ khớp VO script (nhịp 1–9) và outro; ≤ 2 dòng × ≤ 30 ký tự: **không cụm nào vượt** (kiểm tự động); số bằng chữ số; không ngắt "ít bước hơn", "số bước", "O(n log n)". "thế nào / bao nhiêu / n đủ lớn" nguyên cụm. .srt có cả câu outro (cụm 32). Thuật ngữ đúng chính tả (timeit, profiler, O(n²)).
- [~] **Giọng TTS (QA không nghe được)**: Whisper medium trên mix, từng nhịp: không thiếu/thừa câu; nghe đúng toàn bộ nhịp 2, 9 (trừ thanh điệu) và 10. Chỗ cần người nghe ở bảng dưới (chủ yếu: "n nhân n" nhịp 1, "O(n)" nhịp 7, `timeit` / `profiler` nhịp 8, "Big O → bích ô").
- [x] **Nhãn giả định** hiện ở nhịp 1 (frame 0, "Ví dụ giả định · đếm bước, không đo giây") và nhịp 9 (64–75 s); không có opinion/experience trong script nên không cần nhãn khác.
- [x] **PII/nhạy cảm**: không có (nền giấy, chữ vẽ bằng code). CREDITS đủ: font OFL, VCSL CC0, foley tổng hợp, giọng VieNeu-TTS (người dùng xác nhận được phép), nguồn trích dẫn.
- [ ] Mô tả đăng bài có dòng ghi chú TTS: metadata nháp trong `storyboard.md` đã có "Giọng đọc được tạo bằng TTS"; `publish.md` chưa tạo (bước publisher-prep, ngoài phạm vi QA). Cần delta fact-check cho văn bản đăng bài (storyboard đã ghi).

**Kỹ thuật**
- [x] 1080×1920, 24 fps (theo style), H.264 yuv420p/AAC, 75,5 s.
- [x] −14,1 LUFS / −1,8 dBTP, không clip; 2 khoảng lặng đúng (silencedetect).
- [~] **Nhạc không lấn lời**: không thể nghe; theo `mix.py` nhạc ≈ 14 dB dưới lời (BUILD-NOTES). Whisper trên mix không bỏ nhịp, nhưng nhịp 7/8 nghe kém (xem bảng nghe).

**Khả năng xem**
- [x] **Mở đầu hiện đủ thông tin** (frame 0–1 s): tiêu đề, cờ giả định, **cả 6 dòng code thấy trọn hai mép thẻ** (x 220–860), khung plot trống, phụ đề "Ví dụ giả định, hai hàm." Không cận cảnh cắt số; output chưa chạy ở frame 0 (đúng REPL) — kết quả đầu tiên ở 9,5 s. Hook 3 s khi tắt tiếng: câu hỏi tiêu đề + code đọc được ngay; phụ đề burn từ 0 s.
- [x] **Tâm x=540**: mọi nhóm đo đạt (xem công cụ); frame đã xem: tiêu đề 235–845, flag 313–767, câu trả lời S9 321–760, outro 335–745, nhãn TTS 390–690, thẻ pseudo-code 250–830. Poster: tiêu đề, plot, thẻ code, phụ đề (không có).
- [x] **Vùng an toàn**: nội dung y 250–1320; phụ đề y 1350–1430 ≤ 1440; chữ trong x 180–900 ngoại trừ chuyển cảnh đã ghi.
- [x] **Không có khung đen/phẳng bất thường** (đếm ink 0,25 s; chỉ có đoạn trống 30,00–32,25 s đã ghi).
- [~] **Chồng hình**: không chồng rõ ngoài 3 loại minor ở bảng (nhãn a(n)/b(n), bút, đuôi bút trên phụ đề).
- [x] **Thanh nhịp 7 đúng lúc nói** (mốc đo trên video): `O(1)` hiện thanh 49,33 (VO "O của 1" 49,58–49,9, Whisper nghe "O" 49,58); `O(log n)` thanh 49,96 khớp "O của log n" 49,96–50,82; `O(n)` thanh 50,42 (frame 50,6 đã có); `O(n log n)` thanh 51,22 (51,5 s đang mọc, 52,2 s đủ); `O(n²)` thanh 52,35 (VO 52,44–53,30; 52,7 s thanh dài nhất + giá trị `1000000`; 53,2 đủ). Giá trị đuôi thanh hiện sau thanh. Thứ tự hàng đúng thứ tự đọc (tăng dần). Không lệch.
- [x] **Nhịp 8 pseudo-code ghi nhãn** "pseudo-code" (xám 30 px, trên thẻ, hiện từ ≈ 54,0 s), chú thích "stmt: đoạn code cần đo" ở ≈ 57,0 s, vòng xanh quanh `stmt`. Gõ `import timeit` (≈ 55,1) → `timeit.timeit(stmt)` (≈ 55,6–57). Đúng như storyboard.
- [x] **Hai khoảng lặng**: 31,69–32,13 và 67,20–67,64, trùng khoảng nghỉ lời đọc; hình ở 67,4 s đứng yên (biểu đồ thang 1), phụ đề trống, không cắt vào giữa từ.
- [x] **Cú vụt ngược 59,9–61,2**: phụ đề đứng yên ở y 1340–1440; chữ tiêu đề đo "bị khoanh" ở 61,2 s (frame 61,2 còn mờ nhẹ, chữ đã đọc được).
- [x] **Outro 69–75,5 s**: bút viết "Follow kênh và ấn thích để / không bỏ lỡ video mới!" từ 72,0 đến 74,4 s theo thứ tự lời; **bút không che chữ "video mới!"**: ở 73,8 s đầu bút ở sau chữ `vid` (chỗ chưa viết), ở 74,5 s đầu bút nằm **dưới-phải** chữ `mới!` (x≈718, y≈1295; chữ cuối ở y 1262–1298), cách ≈ 10 px, không đè; ở 75,4 s bút đã rời khung, chỉ còn chữ + nhãn TTS. **Nhãn TTS đọc được** (Patrick Hand ≈ 30 px, xám trung tính, x 390–690, y ≈ 1366) nhưng nhạt/nhỏ (minor ở bảng cỡ chữ). Hai ghi chú "n nhỏ…" và "n đủ lớn…" và nhãn giả định vẫn đọc được phía trên, câu outro không đè lên chúng (cách ≥ 60 px).

### Mục từng frame yêu cầu
- **18–20 s:** nhãn `100000` hợp lệ (xem lỗi dòng 1), `1000000` đỏ ở y 555–585 cách đường cong ≥ 22 px. Chip "b gấp 10 lần a" hiện mờ dần 19,0 → rõ 19,5, nằm trong khung plot, không chạm vạch `n = 100`.
- **30–33 s:** có khoảng trống 2,25 s (lỗi dòng 2).
- **41–42 s:** `100 * n → O(n)` ("100" mờ), phụ đề "Số 100 của hàm A cũng biến mất trong O(n)." tới 41,95; 42 s phụ đề mới crossfade (mờ), bút vắt qua `O(n)`. Chữ đọc được.
- **59–62 s:** whip (không có chữ cần đọc) → 61,2 tiêu đề + đáp án đang viết. Dòng "Big O: số bước tăng theo n, không cho biết giây" cách cờ giả định ≈ 20 px và cách khung plot ≈ 15 px (sát nhưng không chồng; check_layout báo `tight` 0 với ngưỡng 12 px).
- **69–75 s:** xem Outro ở trên.

### So style với demo (DIRECTOR §11 / TREATMENT §10)
So frame poster ALG-02 (đứng dọc: tiêu đề câu hỏi, đồ thị 2 đường + thẻ code) với `styles/dataviz/poster.jpg` (ngang 16:9: chuỗi 101 điểm nhiệt độ). Theo 6 mục: (1) cấu trúc — khác (hai hàm giả định trên tờ giấy dài, 5 trang) · (2) mở đầu — khác (toàn cảnh đầu tờ vs cận cảnh một chấm) · (3) cảnh chữ ký — **khác một phần** (cùng cơ chế đổi thang ratchet; ALG-02 nén giao điểm, không punch-in/rung) · (4) đường đi máy — **gần giống** (khoá, đẩy vào, kéo ra, pedestal; thêm vụt ngược lên) · (5) nhạc — khác (72 BPM Sol, hai giọng hội tụ unison tại giao điểm vs 90 BPM Rê trưởng) · (6) kết — khác (về khung 0 + khoanh "đo" + câu trả lời vs đẩy vào ô trống). **4 mục khác rõ + 1 khác một phần + 1 gần giống ⇒ đạt ≥ 4/6**, nhưng **sát ngưỡng** nếu chủ kênh coi mục 3 là "giống" (khuyến nghị: ghi rõ trong TREATMENT rằng ratchet là nghĩa khác — đã ghi ở "Rủi ro đã nhận diện"). `grep -rniE "lemo ?lab|opus 5\.5"` trên `video/` (trừ `fonts/`, `out/`) và `LIB=`: không ra chữ ký LemoLab; đã xem các frame cuối (74,5 / 75,4 s): chỉ có đồ thị, các ghi chú, câu outro, nhãn TTS. Bàn giao đủ: mp4, `subtitles_vi.srt` (đặt đúng tên vì phụ đề burn), `poster.jpg`, `TREATMENT.md`, `CREDITS`, `build.sh`.

### Người phải tự nghe (QA không nghe được)
Whisper medium trên **audio của mp4 export**, mốc theo `vo.json`:

| Thời điểm | Chữ đúng | ASR nghe (mix) | Cần nghe |
|---|---|---|---|
| **0–8,5 (nhịp 1)** | "Hàm B làm n nhân n bước, tức O(n²)" | "hàm B là **manh nhân em đước**, tức ô của n bình phương" (`words.json` cũng nghe "mang nhân em đước") | **ưu tiên**: "n nhân n bước" có bị đọc sai/ngắt không ("en nhân en bước"); "Hàm A" (nghe "A") |
| **46,9–53,5 (nhịp 7)** | "O(1), O(log n), O(n), O(n log n), O(n²)" | "ô của một, ô của lốc n, ô của n lốc n, ô của n bình phương" — **thiếu `O(n)`** (cả `words.json` cũng thiếu "O" thứ tư) | **ưu tiên**: nghe đủ 5 mục không (storyboard đã ghi Whisper thiếu 1 mục; mốc thanh dựa đường bao năng lượng) |
| **53,8–57,5 (nhịp 8)** | "timeit hoặc profiler" | "tay Myth / tay M.I.T hoặc Pyro Filer / P.R.O. Filer" | **ưu tiên**: "tai-mít" và "prô-phai-lơ" có nghe ra tên thật không |
| 0–2 · 20,0 · 29,5 | "Big O" | "bích O" (`pronunciation.tsv`: `bích ô`, ear?) | cách đọc "Big O" (chốt "bích ô" hay "biếc ô") |
| 21,0 / 26,3 | "cái gì?" / "Nói gọn" | "thế gì?" / "Nó gọi" | thanh điệu/phụ âm đầu |
| 22,8 | "giây" | "dây" | thanh điệu |
| 36,5 | "n² lấn át" | "n bình phương lớn át" | thanh điệu "lấn" |
| 43,4 | "ảnh hưởng" | nghe đúng | — |
| 14,6 · 20,3 | "Tăng n lên 100 … Đến n bằng 1000" | "Tăng em lên … để nên bằng 1000" | cách đọc chữ "n" ("en") |
| 5,0 · 34,7 · 40,3 | "O(n²)" "O(n)" | "ô của n bình phương" / "ô của N" | nhịp đọc "ô của en" |

Ngoài ra: (1) xem một lượt đủ tốc độ có tiếng, nhất là 0–9 s, 29,4–32,5 s (im lặng có tự nhiên không; hình trống 2,25 s), 60–61,2 s (whip) và 66,9–67,7 s; (2) preview trên app thật (TikTok/Shorts/Reels): 24 fps, nút UI phải so với nhãn chạm x 900; (3) bật nhãn AI khi đăng (giọng TTS, docs/04).

### Khuyến nghị sửa (không bắt buộc cho pass)
1. Nhãn `a(n)`/`b(n)` S3/S9 và poster: tách khỏi đầu đường ngoặc/đường cong ≥ 8 px.
2. S5 mở 30,0–32,25 s: thêm tín hiệu hình (bút vào khung / chữ mờ).
3. Ẩn đuôi bút ở vùng phụ đề; né bút khỏi `O(n)` lúc 44 s và `timeit` lúc 56 s.
4. Nhãn "Ví dụ 100·n và n² là giả định" và nhãn TTS đậm hơn.
5. m7: đổi "mỗi vạch ×1000" → "mỗi vạch gấp 1000 lần vạch trước" (cần delta fact-check nhỏ).
6. Storyboard: ghi thêm tiêu đề trượt sát mép trên 15,65–16,85 s và cụm thanh lệch 4 hàng đầu là chủ ý.
