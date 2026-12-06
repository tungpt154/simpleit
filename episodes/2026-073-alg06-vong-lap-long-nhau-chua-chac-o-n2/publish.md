# Publish — 2026-073-alg06-vong-lap-long-nhau-chua-chac-o-n2

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` trong `status.yaml` để trống. Chỉ có bản vi, bản en đang tạm dừng. **Trạng thái: chờ chủ kênh nghe giọng đọc và duyệt các mục mở. Chưa `publish-ready`.**

## Điều kiện đầu vào

- Fact-check: **passed** theo `status.yaml`. Lượt đầu (script v1) **failed**: 0 blocker, 1 major (M1: nhịp 6 nói "ngắn dần" nhưng `range(i)` chạy 0, 1, …, n−1 lần, tức dài dần), 3 minor (m1 nhịp 5 có bằng chứng E2, m2 nhịp 8 "gấp 2 là n" bị phản ví dụ n log n, m3 thiếu E2 trong sources), 1 nit. Delta v2 (script v2): **passed**, M1/m1/m2/m3 đã sửa, 0 lỗi mới. Delta chữ trên màn hình: **passed**, 0 blocker, 0 major, 0 minor, 1 nit (nhãn `≈×2,2` là làm tròn; có thể ghi "≈×2,2 đến ×2,3", không chặn).
- QA: **passed CÓ ĐIỀU KIỆN NGHE** theo `status.yaml` (`gates.qa: passed`) và verdict ở đầu `qa.md`: 0 blocker, 0 major, 5 minor (#1–#5), 4 nit (#6–#9). Điều kiện còn lại: chủ kênh nghe "Danh sách nghe" (QA không nghe được âm thanh) và duyệt các mục mở bên dưới.
- **`stage` trong `status.yaml` đang là `qa`** (đúng thứ tự pipeline; `pillar` và `format` vẫn trống). Agent publisher-prep không sửa `status.yaml`. **Không chuyển sang `publish-ready`** cho tới khi chủ kênh đã nghe, quyết các mục mở, và nếu nghe sai thì đã sửa `pronunciation.tsv`, tạo lại nhịp liên quan, render lại, QA lại.
- Mốc thời gian lấy theo `video/words.json` (mốc từng từ từ Whisper trên VO hiện hành) đối chiếu `assets/audio/vo.vi/vo.json` (9 nhịp + outro, `gap` 0,3 s, tổng 66,44 s; lời đọc tới 63,04 s; outro 63,64–66,44 s; phim 67,54 s theo qa.md). Lưu ý: `t0` của **từ đầu mỗi nhịp** trong words.json sớm hơn khoảng 0,5 s so với `start` của nhịp (vd. nhịp 2 `start` 8,38 s, từ "Cả" ghi 7,88 s); các mốc từ giữa nhịp khớp. Cột "planned" trong script không dùng.
- Caption/mô tả dưới đây chỉ dùng chữ và số của script v2, của hình đã qua fact-check và `research/code/output.txt`, `check_b_reset_output.txt` (E1, E2). Chúng chưa được fact-checker đọc lại **với tư cách văn bản đăng bài**.
- Tập thuộc chuỗi 210 tập công nghệ: chân mô tả, hashtag, quy ước lấy từ `series/tech-shorts/publish-notes.md`. **Không** dùng dòng "làng hư cấu", hashtag Đình Sinh, hay dòng "tình huống giả định" của tập EXP.

## Điều kiện còn mở và checklist nghe tai

QA không nghe được âm thanh; các điểm dưới đây lấy từ ASR (Whisper) trong `asr_diffs` của `vo.json`, từ `heard` trong `words.json` và từ qa.md "Danh sách nghe". Trong `pronunciation.tsv` các từ kỹ thuật (O(n), 3n, đoạn A/B, n, ops, range, thứ i, chạy i lần, j, là n) đều `ear?`; chỉ số và "cộng một", "về 0", "bằng 0", "n trừ 1 chia 2", "cố định 3 lần", "gấp 4/2" đánh `ok` nhưng cũng chưa ai nghe. Nghe liền toàn bộ lời đọc 0,00–63,04 s, rồi outro, rồi xem lại một lượt tắt tiếng. "tts" là chữ trong `pronunciation.tsv`/`tts_text`.

**Ưu tiên CAO (qa.md "Danh sách nghe"; hai nhịp quyết định):**

- [ ] **"j" (tts "gi") ở nhịp 5, câu quyết định.** "Điều quyết định là **j** không bị đặt lại": Whisper **bỏ mất** "j" (khoảng 30,72–31,10 s, giữa "là" và "không"). "Đặt **j** bằng 0 ngay trong vòng ngoài": mất "j" (khoảng 32,02–32,36 s, giữa "đặt" và "bằng"). "thì **j** quay về đầu": nghe thành "square" (33,40–33,62 s; asr_diffs `gi quay → xquay`). Cũng nghe nhịp 4, "nhưng **j** chỉ tăng" 24,28–24,46 s (Whisper "sỉ"). **Nếu tai người cũng không nghe "gi" ở nhịp 5 thì câu quyết định mất nghĩa** (phụ đề và hình vẫn có chữ `j`, nhưng lời đọc là chỗ giải thích). Khi đó bắt buộc: sửa cách đọc `j` trong `pronunciation.tsv` (thử "gi" có dấu ngắt, "jây", hoặc đổi tên biến trong lời đọc, nhưng đổi chữ trong script/hình thì phải qua fact-check lại), **tạo lại và render lại nhịp 5 (và 4 nếu cần), QA lại**.
- [ ] **"i" (tts "ai") ở nhịp 6.** "Giờ vòng trong chạy **i** lần ở vòng thứ **i**, tức là dài dần": Whisper nghe "trại Allen là vòng thứ 2" (37,16–37,64 s và 37,94–38,30 s, từ "i" lần hai nghe thành "2"). Đây là câu then chốt của nhịp 6 (vòng trong chạy i lần ở vòng thứ i). Nghe có ra "ai" hai lần không, hay thành "ai-len"/"hai".
- [ ] **"gợi ý" ở nhịp 8, hedge của mẹo "gấp đôi n".** "Gần gấp 4 **gợi ý n** bình phương, gần gấp 2 **gợi ý n**": Whisper nghe "GEN" ở 55,54–55,88 s và 57,12–57,80 s, **không có từ "gợi ý"**; "gấp đôi n" nghe "cấp đôi en" (53,98–54,30 s). Nếu tai cũng không nghe "gợi ý", câu thành khẳng định cứng ("gần gấp 4 n bình phương"), trái hẳn bản fact-check m2. Câu kế "Đó là mẹo, không phải chứng minh" (58,08–59,46 s) Whisper nghe đúng. Danh sách này **bổ sung** cho qa.md (QA không nêu mục này).
- [ ] **"n trừ 1 chia 2" ở nhịp 6** (40,14–40,90 s). Whisper chỉ nghe "n -1 -2". Nghe có ra rõ "trừ" và "chia" không (công thức n(n−1)/2).

**Nghe thêm (qa.md "Danh sách nghe"):**

- [ ] **"ops" (tts "óp")**, nhịp 2: 12,48–12,68 s ("dòng ops cộng một"; Whisper "op", "giống op").
- [ ] **"hằng" (số)**, đổi nghĩa nếu sai: nhịp 6 41,46–41,72 s (Whisper "hăng") và nhịp 8 50,84–51,04 s (Whisper "hàng").
- [ ] **"code" (đọc "cốt")**: 0,34–0,62 s (hook, "Hai đoạn code"), 8,98–9,22 s (nhịp 2), 53,36–53,80 s (nhịp 8, "đếm bằng code", Whisper "đến bang cốt"). Phụ đề có chữ `code`; nghe có hiểu là "code".
- [ ] **"lặp" ở câu chốt**, nhịp 9: 61,38–61,84 s ("đừng đếm số vòng lặp", Whisper "lập"; "đếm" nghe "đêm" 60,72–60,96 s). Cũng nghe "vòng lặp" trong hook 1,34–1,54 s (Whisper "lạp").
- [ ] **"đoạn a / đoạn bê"**: hook 3,86–4,16 s ("đoạn a chạy 1 triệu lần") và 5,28–5,54 s ("đoạn bê chỉ chạy 1000 lần"); nhịp 3 15,60–15,94 s ("Đoạn A"); nhịp 4 22,26–22,48 s ("Đoạn B"). Whisper nghe a/b đúng chữ; chưa ai nghe bằng tai. Cũng nghe "n" đọc "en" xuyên suốt (vd. 2,60–2,84 s, 16,40–16,48 s, 35,44–35,64 s).
- [ ] **Số trong hook**: "một triệu" 4,50–4,66 s, "một nghìn" 2,98–3,36 s và 5,94–6,18 s.
- [ ] **Outro 63,64–66,44 s** (từ 63,14 s theo words.json): đúng câu "Follow kênh và ấn thích để không bỏ lỡ video mới!", không tiếng thừa. Cảnh cuối có nhãn "Giọng đọc tạo bằng TTS (AI)" (qa.md: Đạt, xem hình).
- [ ] **Nhạc và mix:** nhạc ≈ 14 dB dưới lời, tắt nhạc lúc đổi bút đỏ (TREATMENT mục 6); qa.md chỉ có LRA 1,7 LU, chưa nghe thật. Nghe mix marimba/vibraphone/glockenspiel/contrabass, tiếng máy vẽ, chuông lúc bút đỏ chạm giấy (≈ 29,75–31,6 s).
- **Khoảng lặng:** qa.md không thấy khoảng lặng ≥ 0,6 s ở −45 dB (chỉ có khe 0,3 s giữa nhịp theo `gap`); nghe nhịp có tự nhiên không.

**Nếu nghe sai** (đặc biệt "gi", "ai", "gợi ý", "hằng", "trừ/chia"): sửa cách đọc trong `pronunciation.tsv` (đổi cột `tts`), tạo lại nhịp liên quan, chạy lại timing, render, QA lại; sau đó đổi `ear?` thành `ok`. **Không sửa phụ đề cho khớp một lời đọc sai.** Agent publisher-prep không sửa `pronunciation.tsv`, video, script hay qa.md.

### Các mục mở chờ chủ kênh quyết

- [ ] **Cỡ chữ dưới docs/04** (tiêu đề 46 px, nhãn 30 px, phụ đề 40 px; chip nhỏ nhất 30 px; docs/04 yêu cầu tiêu đề ≥ 64 px, nội dung ≥ 44 px). Mục mở đã biết (qa.md, storyboard "Ngoại lệ"). Thẻ phụ đề rộng ≤ 612 px, đối xứng 540. Chủ kênh duyệt ngoại lệ hoặc yêu cầu sửa; xem trên điện thoại thật.
- [ ] **Style `pen-plotter` (Lemo-Opuscar) với bản dựng riêng** (TREATMENT mục 3–4): **engine canvas 2D tự viết** vì thư viện máy này chỉ có STYLE.md, DEMO.md, style.json (không có engine/demo); chữ là **Inter + IBM Plex Mono quét lộ**, **không phải font nét đơn** như STYLE §4; không 3D, không bóng đổ chiều sâu; thời gian máy vẽ bị nén (đổi bút) và có jump-cut time-lapse. TREATMENT ghi khác demo 6/6 mục. Chủ kênh quyết chấp nhận độ lệch. `video/fonts/` không commit, tải bằng `video/tools/fonts.sh`.
- [ ] **24 fps chưa thử trên nền tảng thật** (docs/04: 24 fps là chuẩn Lemo, chưa xác nhận từng nền tảng; thử đăng nháp). **Bitrate rất thấp** (≈ 0,1 Mb/s; 671 KB cho ≈ 67 s, cảnh gần tĩnh) nên xem **banding** nền giấy và nét chữ mảnh sau khi nền tảng nén lại, trên cả ba app (qa.md nit #9: các khung xem chưa thấy block/banding). Cũng xem UI nền tảng so với thẻ phụ đề (y 1312–1432).
- [ ] **QA minor còn mở (sửa tuỳ chọn; mốc theo qa.md):**
  - **#1 (26–30 s, nhịp 4):** chip `vòng trong chạy tổng cộng n lần` (y ≈ 1300) cách đỉnh thẻ phụ đề (y 1312) chỉ ≈ 4 px; ở ≈ 29,4 s xe bút che một phần chip và chân chữ (y, g) chạm đỉnh thẻ. Chip mang ý chính nhịp 4. QA đề xuất nâng chip/bảng số ≥ 24 px, dựng lại tờ nhịp 4.
  - **#2 (19,5 s, nhịp 3):** `n × n = n²` (y ≈ 640) cách nhãn `n = 10 · mỗi chấm = 1 lần chạy ops += 1` (y ≈ 678) ≈ 10 px; khi bút viết `n²` đầu bút/xe bút che nhãn. Đề xuất tăng khoảng cách ≈ 10–12 px.
  - **#3 (59,0–59,6 s, nhịp 8): chú thích `n log n cũng ≈×2,2` gần như không đọc kịp.** Bị đầu bút/xe che đến ≈ 59,4 s và đủ chữ chỉ ≈ 0,3 s trước khi tờ trượt (59,6 s). Đây là chú thích giới hạn của heuristic "gấp đôi n" (mẹo chỉ đáng tin kèm câu này); lời đọc "Đó là mẹo, không phải chứng minh" (58,08–59,46 s) và nhãn `mẹo kiểm nhanh (heuristic), không phải chứng minh` vẫn có, nhưng ý "n log n cũng ≈×2,2" gần như không tới người xem. **Nên sửa** (viết sớm hơn, nhịp 8 có ≈ 12 s, hoặc giữ tờ thêm ≈ 1 s) rồi render lại nhịp 8 và QA lại. Nếu chủ kênh không sửa thì caption phải mang ý này (đã đưa vào các caption bên dưới).
  - **#4 (≈ 44,5 s nhịp 7; ≈ 60 s nhịp 9):** dầm bút (y ≈ 1280–1307 ở nhịp 7) chạm/đè bóng đỉnh thẻ phụ đề (y 1312); nhịp 9 dầm (y 555–580) sát đỉnh hai thumbnail (y 588) khi viết `Hãy cộng số lần chạy`. QA: chấp nhận như ngoại lệ "dầm lướt" hoặc dịch dòng cuối lên.
  - **#5 (≈ 6 s, hook):** dầm/xe bút che dòng `def b(n):` của đoạn B và chạm chữ `lần` của `đoạn B: 1.000 lần` khi bút nét đậm số. Đã ghi trong storyboard là ngoại lệ nhưng đây là hook; đề xuất cân nhắc nét đậm số từ phía trên. Khung 0 s đủ thông tin (qa.md).
- [ ] **Khung cuối tắt đèn (66,7 s → hết 67,54 s):** hình đen dần (không nhấp nháy; qa.md nit #9, BUILD-NOTES). Chủ kênh quyết chấp nhận.
- [ ] **Chip nhân đôi `n·⌈log₂ n⌉` ở nhịp 7 đã bỏ** (storyboard ghi, delta chữ trên màn hình xác nhận không còn chuỗi `⌈`/`log₂` hiển thị). Không dùng số 40/700/10.000 trong caption.
- [ ] **Nit (qa.md):** #6 code `def b_reset(n):` với nhãn "đoạn B" (tên hàm khác `b`; có trong storyboard, không sai); #7 số `1.000.000`/`1.000` ở khung 0 nhạt hơn sau khi bút nét đậm (vẫn đọc đủ); #8 24 fps; #9 tắt đèn cuối và bitrate thấp.
- [ ] **Sai khác nhỏ giữa tài liệu cần biết:** (a) số cụm phụ đề: qa.md ghi "27 cụm (26 burned-in + outro trên tờ)", `BUILD-NOTES.md` ghi "27 cụm + outro"; chưa đếm lại `subtitles_vi.srt` (không có shell) nên chưa chốt 27 hay 28; (b) `script.vi.md` ghi 265 từ VO, `fact-check.md` delta đếm 264 (lệch 1, không ảnh hưởng nội dung); (c) `qa.md` mục "Nhãn TTS" ghi "chưa có `publish.md`", đã lỗi thời từ lúc có file này; (d) `status.yaml` `languages: [vi, en]` nhưng bản en tạm dừng (theo quy ước chung); (e) `qa.md` ghi đủ chữ 0,3 s ở chú thích `n log n` trong khi delta fact-check ghi nit "≈×2,2 làm tròn": hai tài liệu nói hai khía cạnh khác nhau (đọc kịp / độ chính xác), không mâu thuẫn.

## Thông tin chung

- **Nội bộ (không đưa lên caption):** mã tập ALG-06 (chuỗi 210 tập; ID thư mục 073); tập 6/30 của series ALG, chặng 1 "những điều tưởng đơn giản". Pillar ALG (Thuật toán & Lập trình), format explainer (có code Python), level beginner. Khái niệm: độ phức tạp của vòng lồng nhau phụ thuộc **tổng số lần chạy phép toán**, không phụ thuộc số chữ `for`. "Phép toán" = một lần chạy `ops += 1`; đếm số lần, không đo giây. Hai đoạn: A (hai `for` tới n) = n²; B (`j` không đặt lại về 0, có `j <= i`) = n; `b_reset` (đưa `j = 0` vào vòng ngoài) = n(n+1)/2, bậc n²; `for j in range(i)` = n(n−1)/2, bậc n² (bỏ hằng số 1/2); `range(3)` = 3n, O(n). Cách làm: viết số lần vòng trong chạy ở từng vòng ngoài, cộng lại, bỏ hằng số và số hạng nhỏ. Mẹo gấp đôi n (gần ×4 gợi ý n², gần ×2 gợi ý n) là **heuristic, không phải chứng minh**; n log n cũng cho ≈×2,2. Hook: n = 1000, A chạy 1.000.000 lần, B chạy 1.000 lần.
- **File:** `exports/alg06-vong-lap-long-nhau-chua-chac-o-n2.vi.mp4`. Theo qa.md (đo bằng ffprobe/ffmpeg, bản render hiện hành): H.264, 1080×1920, yuv420p, 24 fps (ngoại lệ Lemo), AAC 48 kHz stereo, **67,54 s** (mục tiêu 60–90 s, tối đa 100 s); **−14,1 LUFS**, LRA 1,7 LU; true peak **−2,2 dBTP** (ebur128, ngưỡng ≤ −1,5; không clip); khoảng 671 KB (qa.md nit #9). Chưa tính md5, chưa đo lại độc lập sau QA (publisher-prep không có shell). Chỉ có một lần QA (không có bản cũ để nhầm số đo).
- Tên file không theo quy ước `<id>.<lang>.<platform|all>.mp4` của docs/04; không ảnh hưởng việc đăng.
- **SRT:** `exports/subtitles_vi.srt` (số cụm: xem mục sai khác (a); theo qa.md không cụm nào < 1,5 s, ≤ 2 dòng, ≤ 30 ký tự/dòng, số bằng chữ số; văn bản = `text` trong `vo.json`, chỉ khác ở câu outro). Phụ đề đã burn vào hình (trừ cụm outro dùng thẻ).
- **Giọng:** VieNeu-TTS v3 Turbo, giọng Hải Đăng, chạy local; giấy phép theo xác nhận 2026-11-27 (`assets/LICENSES.md`).
- **Ghi chú TTS / nhãn AI** (theo `series/tech-shorts/publish-notes.md`, docs/04): video có nhãn "Giọng đọc tạo bằng TTS (AI)" ở cảnh cuối (qa.md: Đạt) và dòng chân mô tả bên dưới trên cả ba nền tảng.
  - **Facebook Reels: bật** công cụ khai báo AI (giọng TTS thuộc diện âm thanh tổng hợp giống thật).
  - **TikTok: bật** nhãn AI-generated cho tới khi xác minh được quy định (docs/04: chưa xác minh điều kiện bắt buộc).
  - **YouTube Shorts:** không bắt buộc với hoạt hình đồ hoạ, nhưng giữ dòng TTS trong mô tả và trả lời trung thực nếu Studio hỏi về nội dung tổng hợp.
  - Kiểm lại giao diện và chính sách lúc đăng; publisher-prep không xác minh lại chính sách nền tảng.
- **License asset** (từ `assets/LICENSES.md`; qa.md đã mở file thật `vcsl/LICENSE`, `vsco2ce/LICENSE`): nhạc marimba, vibraphone, glockenspiel từ **VCSL** (CC0 1.0); contrabass pizzicato từ **VSCO 2 CE** (CC0 1.0); tiếng máy vẽ/foley tổng hợp bằng code (không ràng buộc); font **Inter**, **IBM Plex Mono**, **Noto Sans Math** (dự phòng) **SIL OFL 1.1** (qa.md: có `video/fonts/OFL-*.txt`); giọng Hải Đăng chạy local, đã chốt 2026-11-27. `video/CREDITS` và `assets/LICENSES.md` khớp (qa.md). Không có asset bên thứ ba nào bắt buộc ghi công trong caption. Ghi chú: `assets/LICENSES.md` không liệt kê kalimba/FreePats (tập khác dùng); không có trong tập này.
- **Ảnh bìa: đề xuất giữ `exports/poster.jpg`** (BUILD-NOTES: khung t = 6,9 s). **Đã mở ảnh xác nhận:** có tiêu đề "Vì sao vòng lặp lồng nhau chưa chắc là O(n²)?" (hai dòng, y ≈ 270–385, trong safe zone trên ≥ 250), `đoạn A: 1.000.000 lần` và `đoạn B: 1.000 lần` (số màu chàm), hai hộp code `def a(n)` và `def b(n)` đủ dòng, nhãn "n = 1000 · số lần chạy (ops), không phải giây · code ví dụ, đã chạy"; tức đủ thông tin hook. Khung **không có thẻ phụ đề burn** và nửa dưới (y ≳ 1240) để trống, nên crop 3:4/lưới hồ sơ ít rủi ro; giá bút/ray ở mép trên và hai bên. Khung 0 s cũng đủ thông tin theo qa.md. Agent không đổi file.
- **Lịch đăng:** con người chọn, giờ Việt Nam; theo lịch xoay vòng (§9 backlog), ALG vào **thứ 2**. Agent không lên lịch, không đăng.
- **Chân mô tả bắt buộc**, nguyên văn trên cả ba nền tảng (không biến thể). Đây không phải tập EXP nên không thêm dòng "tình huống giả định" của EXP; việc "code ví dụ giả định, đã chạy" nói ngay trong caption.

```text
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- **Khi phải cắt vì giới hạn ký tự** (giới hạn từng nền tảng chưa xác minh): cắt đoạn diễn giải và nguồn phụ trước (bỏ đoạn `range(i)` và `3n`, rồi S2). Luôn giữ **ít nhất một link hạng A (S1)**, câu "số lần chạy, không phải giây", câu "mẹo gấp đôi n là heuristic, không phải chứng minh" và dòng chân mô tả. Nguồn đầy đủ để ở mô tả YouTube và comment ghim.
- **Hashtag:** 5 thẻ cho TikTok/Facebook, 6 thẻ cho YouTube (thêm `#Shorts` viết hoa); không dấu, chữ thường. Chưa có hashtag kênh (tên kênh chưa chốt), không tự đặt. Không dùng thẻ mã tập, không dùng `#chuyenlangdinhsinh`. Bộ thẻ: `#python #laptrinh #thuattoan #bigo #vonglap`.
- **Số và tên (quy tắc bắt buộc):**
  - Viết số bằng chữ số, khớp phụ đề/hình: n = 1000, 1.000.000, 1.000, đoạn A 100 / 10.000 / 1.000.000, đoạn B 10 / 100 / 1.000, 55 / 5.050 / 500.500 (chỉ của `b_reset`), 45 / 4.950 / 499.500 (chỉ của `range(i)`), 30 / 300 / 3.000, ×4, ×2, ≈×2,2. Các số 1.000.000 và 1.000 luôn kèm "n = 1000" và "số lần chạy".
  - **Không có số giây, không benchmark, không "B nhanh hơn 1.000 lần".** Chỉ "số lần chạy của `ops += 1`".
  - **Code là ví dụ giả định do mình viết, đã chạy** (Python 3.9.6, macOS arm64, E1; hình ghi "Python 3"). Không gán cho nguồn nào.
  - Không đưa số `55 / 5.050 / 500.500` đi kèm code biến thể khác `b_reset`; không đưa `n·⌈log₂ n⌉ = 40 / 700 / 10.000` (chip đã bỏ khỏi hình).
  - Không nêu tên sản phẩm, công ty, thống kê "bao nhiêu % dev nhầm", sự cố thật.
- **Không dùng mã tập ALG-06 trong tiêu đề hay caption.** Có thể nhắc tập trước **bằng tên** "Big O thực sự đo cái gì?" (ALG-02, thư mục `2026-068-alg02-big-o-thuc-su-do-cai-gi`) cho khái niệm bỏ hằng số; video **không** nhắc tập này trên hình hay lời đọc, nên caption không bắt buộc nhắc. Nếu nhắc ở comment ghim, kiểm tập đã đăng và tên khớp. Không nhắc "Binary Search" (ALG-03) vì tập này không liên quan.

### Nguồn

ID và URL lấy từ `research/sources.md` của tập này (tất cả "truy cập 2026-12-06"). Fact-checker tự mở lại S1 và S2 cùng ngày (S2 đọc bằng `pdftotext`), S3 không dùng trong video nên không mở, S4 không mở lại (chỉ cho "bỏ hằng số và số hạng nhỏ", đã đối chiếu ở ALG-02); E1 và E2 fact-checker tự chạy lại (`python3 -I`, 3.9.6): `ALL ASSERTS PASSED`, diff với output rỗng. Publisher-prep không có công cụ web nên **chưa kiểm link lại**. Người đăng mở lại link trước khi dán.

**Phiên bản:** code chạy Python 3.9.6 (macOS arm64); khái niệm không phụ thuộc phiên bản. S2 là slide Keynote PDF 2014 của Sedgewick & Wayne (không phải trang docs có đổi bản).

| ID | Hạng | Nguồn / URL | Dùng trong video | Dùng trong caption |
|---|---|---|---|---|
| S1 | A | Sedgewick & Wayne, *Algorithms* 4th ed., booksite 1.4 "Analysis of Algorithms" (Princeton) — https://algs4.cs.princeton.edu/14analysis/ | Tổng thời gian chạy phụ thuộc chi phí mỗi câu lệnh và **tần suất chạy**; cách nói "cộng số lần chạy" là diễn đạt của ta từ ý này (không trích nguyên văn); cost model đếm một phép toán đại diện | **Có (hạng A chính)** |
| S2 | A | Sedgewick & Wayne, lecture slides "1.4 Analysis of Algorithms" (Keynote PDF) — https://algs4.cs.princeton.edu/lectures/keynote/14AnalysisOfAlgorithms.pdf | Slide 2-SUM: `0 + 1 + 2 + … + (N−1) = N(N−1)/2` (nhịp 6; slide dùng `j = i+1..N−1`, giảm dần, cùng tổng; ta dùng `range(i)`, tăng dần); cột "typical" cho hai `for` lồng → N² | Mô tả YouTube; Facebook "đọc thêm" |
| S3 | A | J. Erickson, *Algorithms*, Lecture 9 "Amortized Analysis" — https://jeffe.cs.illinois.edu/teaching/algorithms/notes/09-amortize.pdf | Không dùng trong video (bộ đếm nhị phân để dành tập khác) | Không đưa vào |
| S4 | A | MIT 6.006 (Spring 2020) Lecture 1 — https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/477c78e0af2df61fa205bcc6cb613ceb_MIT6_006S20_lec1.pdf | "Bỏ hằng số và số hạng nhỏ", đếm phép toán thay vì giây (tái dùng từ ALG-02, không đọc lại) | Không đưa vào |
| E1 | A (tự chạy) | `research/code/onscreen_alg06.py` + `output.txt` (Python 3.9.6, macOS arm64); không có URL | Mọi số trên hình: A 100 / 10.000 / 1.000.000; B 10 / 100 / 1.000; ×4 và ×2 khi gấp đôi n; `range(i)` 45 / 4.950 / 499.500; `range(3)` 30 / 300 / 3.000 | Chỉ nhắc "code Python đã chạy" |
| E2 | A (tự chạy) | `research/code/check_b_reset.py` + `check_b_reset_output.txt` (fact-checker viết 2026-12-06); không có URL | `b_reset` = n(n+1)/2: 55 / 5.050 / 500.500; n log n gấp đôi n ≈ ×2,286 (100 → 200) và ×2,200 (1000 → 2000); n(n−1)/2 ≈ ×4,002 | Chỉ nhắc "≈×2,2" cho n log n |

### Bám fact-check (điều KHÔNG được viết)

- **Không "hai vòng lồng nhau luôn O(n²)"** và **không "while trong for luôn O(n)"**. Không có nguồn nói như vậy (S2 chỉ ghi hai `for` lồng là mã "typical" của N²). Chỉ viết "chưa chắc", và B là ví dụ cụ thể: `j` không đặt lại về 0, `j <= i`, nên tổng n. Đặt `j = 0` vào vòng ngoài thì lại bậc n² (E2).
- **Không "B nhanh hơn A 1.000 lần"**: 1.000.000 và 1.000 là **số lần chạy** của `ops += 1`, không phải giây.
- **Không "range(i) chạy ngắn dần"**: `for j in range(i)` chạy 0, 1, …, n−1 lần, tức **dài dần** (lỗi M1 đã sửa). Không viết "ít hơn n² nên không còn n²". Bỏ hằng số 1/2 thì vẫn bậc n².
- **Mẹo "gấp đôi n" là heuristic, không phải chứng minh**: "gần gấp 4 gợi ý n², gần gấp 2 gợi ý n"; **n log n cũng cho ≈×2,2** (E2). Không viết "gấp đôi thì ×4 nghĩa là n²", không "chứng minh được". Không viết "gấp 2 thì chắc chắn O(n)".
- **Không trích số của biến thể này cho code của biến thể khác**: 55 / 5.050 / 500.500 là của `b_reset` (giữ `j <= i`); bản bỏ `j <= i` cho n² (100 / 10.000 / 1.000.000), không lên hình.
- **"O(n)" nói như bậc chặt** (Θ), bỏ qua chi phí kiểm điều kiện `while`/khởi tạo (đơn giản hoá đã khai); không bàn cận trên lỏng, không nói amortized.
- **Không gán "hai vòng lồng luôn n²" cho sách/tác giả nào**; không dùng CLRS/Knuth (không mở được toàn văn); không số giây; không case study sự cố thật (không có nguồn A/B).
- Code ví dụ là **giả định, do mình viết, đã chạy** (E1, E2). Nếu nhắc "hai con trỏ" phải nói đó là biến thể của ví dụ, không nói "thuật toán thật này làm vậy" (video không nhắc).
- Script **không có OPINION hay EXPERIENCE**; mẹo "gấp đôi n" là heuristic của ta, nhãn rõ ở hình và lời. Caption không thêm ý kiến; nếu buộc thêm, câu đó phải mở bằng "Theo mình".

## TikTok

Caption vi:

```text
Hai đoạn code, mỗi đoạn hai vòng lặp lồng nhau. Với n = 1000, đoạn A chạy 1.000.000 lần, đoạn B chỉ chạy 1.000 lần (số lần chạy của ops += 1, không phải giây). Code ví dụ do mình viết, đã chạy bằng Python 3.9.6.

Vì sao khác nhau: ở đoạn B, j chỉ tăng, không quay về 0, nên vòng trong chạy tổng cộng n lần. Đặt j = 0 ngay trong vòng ngoài thì lại là n(n+1)/2, bậc n². Đừng đếm số vòng lặp, hãy cộng số lần chạy: viết số lần vòng trong chạy ở từng vòng ngoài, cộng lại, bỏ hằng số và số hạng nhỏ.

Mẹo kiểm nhanh: gấp đôi n, gần gấp 4 gợi ý n², gần gấp 2 gợi ý n. Đó là heuristic, không phải chứng minh (n log n cũng cho khoảng ×2,2).

Nguồn hạng A: Sedgewick & Wayne, Analysis of Algorithms https://algs4.cs.princeton.edu/14analysis/

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#python #laptrinh #thuattoan #bigo #vonglap
```

Bật nhãn AI-generated. Bản en tạm dừng.

## YouTube Shorts

Tiêu đề: **Vì sao vòng lặp lồng nhau chưa chắc là O(n²)?**

Biến thể (< 100 ký tự):
- **Hai vòng lặp lồng nhau: một đoạn chạy 1.000.000 lần, một đoạn chỉ 1.000 lần** (72 ký tự)
- **Đừng đếm vòng lặp, hãy cộng số lần chạy: for lồng nhau chưa chắc là O(n²)** (75 ký tự)

Mô tả vi:

```text
Hai đoạn code, mỗi đoạn hai vòng lặp lồng nhau. Với n = 1000, đoạn A chạy 1.000.000 lần, đoạn B chỉ chạy 1.000 lần. Đây là số lần chạy của dòng ops += 1, không phải giây. Cả hai đoạn là code ví dụ do mình viết, đã chạy bằng Python 3.9.6.

Đoạn A: vòng ngoài n lần, mỗi lần vòng trong n lần, nhân lại ra n². Gấp đôi n (100 lên 200) thì số lần gấp 4.
Đoạn B: j chỉ tăng, không bao giờ quay về 0, nên vòng trong tiếp tục từ chỗ đang dừng; tính tổng, vòng trong chỉ chạy n lần (gấp đôi n thì số lần gấp 2).
Điều quyết định là j không bị đặt lại. Đặt j = 0 ngay trong vòng ngoài (b_reset) thì lại là n(n+1)/2: n = 10, 100, 1000 ra 55, 5.050, 500.500, bậc n².

Biến thể: for j in range(i) cho vòng trong chạy 0, 1, 2, …, n−1 lần (dài dần), tổng n(n−1)/2: 45, 4.950, 499.500; bỏ hằng số 1/2, vẫn là O(n²). Vòng trong chạy cố định 3 lần thì tổng 3n, vẫn là O(n).

Cách làm: viết số lần vòng trong chạy ở từng vòng ngoài, cộng lại, bỏ hằng số và số hạng nhỏ. Đừng đếm số vòng lặp, hãy cộng số lần chạy.

Mẹo kiểm nhanh: đếm bằng code rồi gấp đôi n. Gần gấp 4 gợi ý n², gần gấp 2 gợi ý n. Đó là heuristic, không phải chứng minh; n log n cũng cho khoảng ×2,2 khi gấp đôi n.

Nguồn (hạng A, truy cập 2026-12-06):
S1 — Sedgewick & Wayne, Algorithms 4th ed., 1.4 Analysis of Algorithms: https://algs4.cs.princeton.edu/14analysis/
S2 — Sedgewick & Wayne, slide 1.4 Analysis of Algorithms (2-SUM, tổng 0 + 1 + … + (N−1)): https://algs4.cs.princeton.edu/lectures/keynote/14AnalysisOfAlgorithms.pdf
Các con số trên hình do code Python 3.9.6 tự đếm (E1, E2).

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#python #laptrinh #thuattoan #bigo #vonglap #Shorts
```

Phụ đề đã burn vào hình. Chỉ upload `subtitles_vi.srt` làm phụ đề rời nếu cần, và xem preview để tránh hai lớp phụ đề chồng nhau (srt có cụm outro không burn-in). Khai báo giọng tổng hợp trung thực nếu Studio hỏi. Bản en tạm dừng.

## Facebook Reels

Caption vi:

```text
Hai vòng lặp lồng nhau, nhưng với n = 1000, một đoạn code chạy 1.000.000 lần còn đoạn kia chỉ 1.000 lần (số lần chạy, không phải giây; code ví dụ do mình viết, đã chạy bằng Python 3.9.6). Lý do: ở đoạn B, j không bị đặt lại về 0, nên vòng trong chạy tổng cộng n lần. Đặt j = 0 trong vòng ngoài thì lại là n(n+1)/2, bậc n².

Đừng đếm số vòng lặp, hãy cộng số lần chạy ở từng vòng ngoài, rồi bỏ hằng số và số hạng nhỏ. Mẹo gấp đôi n (gần ×4 gợi ý n², gần ×2 gợi ý n) chỉ là heuristic, không phải chứng minh; n log n cũng cho khoảng ×2,2.

Nguồn hạng A: https://algs4.cs.princeton.edu/14analysis/
Đọc thêm: https://algs4.cs.princeton.edu/lectures/keynote/14AnalysisOfAlgorithms.pdf

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#python #laptrinh #thuattoan #bigo #vonglap
```

Bật công cụ khai báo AI khi đăng. Bản en tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Bạn từng đếm sai bậc của một vòng lặp lồng nhau chưa? Thử đặt `j = 0` ở các vị trí khác nhau trong đoạn B và đếm số lần chạy xem ra bao nhiêu. (Dùng code ví dụ, đừng dán code công ty.)**

Nội dung ghim:

> Tóm tắt (code là ví dụ do mình viết, đã chạy bằng Python 3.9.6; con số là số lần chạy, không phải giây): với n = 1000, đoạn A (hai `for` tới n) chạy 1.000.000 lần, đoạn B (`j` không đặt lại về 0, có `j <= i`) chỉ chạy 1.000 lần. Đặt `j = 0` vào trong vòng ngoài (`b_reset`) thì n(n+1)/2: 55, 5.050, 500.500 cho n = 10, 100, 1000. `for j in range(i)` chạy 0, 1, …, n−1 lần (dài dần), tổng n(n−1)/2: 45, 4.950, 499.500, bỏ hằng số thì vẫn O(n²). Vòng trong chạy cố định 3 lần thì 3n, O(n). Cách làm: viết số lần vòng trong chạy ở từng vòng ngoài, cộng lại, bỏ hằng số và số hạng nhỏ. Mẹo gấp đôi n (gần ×4 gợi ý n², gần ×2 gợi ý n) là heuristic, không phải chứng minh, vì n log n cũng cho khoảng ×2,2. Nguồn A: S1 https://algs4.cs.princeton.edu/14analysis/ ; S2 https://algs4.cs.princeton.edu/lectures/keynote/14AnalysisOfAlgorithms.pdf

Khi trả lời comment:
- Luôn giữ điều kiện đi kèm: "ví dụ do mình viết, đã chạy", "số lần chạy, không phải giây", "gấp đôi n là heuristic". Không viết "hai vòng lồng luôn n²", "while trong for luôn O(n)" hay "B nhanh hơn 1.000 lần".
- Nếu hỏi "vậy hai vòng lồng nhau là bậc mấy?": trả lời theo cách làm trong video (số lần vòng trong chạy ở từng vòng ngoài, cộng lại), kèm ví dụ A = n², B = n, `b_reset` = n(n+1)/2. Không nêu quy tắc chung kiểu "luôn".
- Nếu hỏi "gấp đôi n ×4 có chắc là n² không?": không; đó là gợi ý, chỉ cộng số lần mới chắc. Dẫn n log n ≈ ×2,2 (E2) và n(n−1)/2 ≈ ×4,002 (E2), tức "gần ×4", không đúng ×4.
- Nếu hỏi về Big O, Θ, cận trên/dưới, amortized, thời gian chạy thực tế (giây), cache, benchmark: video không đi sâu; "O(n)" nói như bậc chặt, bỏ chi phí điều kiện/khởi tạo; amortized (S3) không có trong video; không có số giây. Có thể gợi ý xem tập "Big O thực sự đo cái gì?" **nếu đã đăng**.
- Nếu hỏi "đoạn B có thật sự hay gặp không?": B cố ý tối giản để thấy `j` không quay lại 0; ý tưởng hai con trỏ nằm ở E1 nhưng video không nhắc. Không nói sản phẩm hay thư viện cụ thể nào dùng.
- Nếu có người kể sự cố thật: ghi nhận, không trích tên tổ chức hay dữ liệu cá nhân; nhắc rằng video dùng code ví dụ.

## Gợi ý tập tiếp theo

- **Tập kế tiếp cùng chuỗi:** **"Stack và Queue có gì đặc biệt?"** (nội bộ: ALG-07, chặng 1; tên lấy từ `backlog/ke_hoach_210_video_cong_nghe.md` mục 2, đã đối chiếu; thư mục `2026-074-alg07-stack-va-queue-co-gi-dac-biet` tồn tại và đã có `publish.md`). Ý chính: LIFO và FIFO xuất hiện trong call stack, BFS và xử lý công việc. Dự kiến thứ 2 tuần sau theo lịch xoay vòng (§9). Không hứa ngày phát hành trong caption; không nói trước nội dung chưa qua gate đăng.
- Thứ tự đăng giữa các chuỗi (SYS thứ 3, SEC thứ 4…) do con người chọn; agent không tự chọn. Không đăng tập 06 trước khi tập 02 ("Big O thực sự đo cái gì?") đã đăng nếu muốn caption/ghim nhắc tên tập đó.

## Việc con người làm trước khi đăng

1. **Nghe checklist ở trên, ưu tiên CAO:** "j" ở **nhịp 5** (≈ 30,72; 32,02; 33,22–33,62 s) và nhịp 4 (24,28 s); "i" nhịp 6 (37,16; 37,94 s); "gợi ý" nhịp 8 (55,54; 57,12 s); "n trừ 1 chia 2" nhịp 6 (40,14–40,90 s). Nếu "j" ở nhịp 5 không nghe: sửa `pronunciation.tsv`, tạo lại nhịp 5, render lại, QA lại, rồi đổi `ear?` thành `ok`. Nghe thêm "ops" (12,48 s), "hằng" (41,46; 50,84 s), "code" (0,34; 8,98; 53,36 s), "lặp" (61,38 s; hook 1,34 s), "đoạn a/bê" (3,86; 5,28; 15,60; 22,26 s), outro, mix nhạc.
2. **Chủ kênh quyết mục mở:** (a) cỡ chữ dưới docs/04 (tiêu đề 46 px, nhãn 30 px, phụ đề 40 px); (b) style `pen-plotter` với engine canvas 2D tự viết, font Inter/IBM Plex Mono quét lộ (không phải nét đơn như STYLE §4); (c) 24 fps chưa thử nền tảng thật và **banding** (bitrate ≈ 671 KB/67 s), xem preview ba app; (d) QA minor: #1 chip nhịp 4 sát thẻ phụ đề ≈ 4 px (26–30 s), #2 `n × n = n²` cách nhãn ≈ 10 px (19,5 s), **#3 chú thích `n log n cũng ≈×2,2` che đến ≈ 59,4 s và chỉ đủ chữ ≈ 0,3 s (59,0–59,6 s): nên sửa**, #4 dầm sát bóng thẻ ≈ 44,5 s và ≈ 60 s, #5 hook ≈ 6 s dầm che `def b(n):`; (e) khung cuối tắt đèn 66,7 s → hết; (f) chip nhân đôi `n·⌈log₂ n⌉` đã bỏ, không cần làm gì.
3. **Chọn bìa:** đề xuất giữ `exports/poster.jpg` (t = 6,9 s, đã mở xác nhận có tiêu đề và thông tin hook); xem crop từng nền tảng. Phương án khác: khung 0 s. Agent không đổi file.
4. **Chân mô tả và nhãn "số lần chạy, không phải giây", "gấp đôi n là heuristic" phải còn trong caption** khi cắt ký tự (cắt đoạn `range(i)`/`3n` và S2 trước). Nhớ minor #3: nếu chú thích `n log n ≈×2,2` chưa sửa trên hình, caption/ghim là chỗ bù.
5. Cho fact-checker đọc nhanh caption/mô tả/ghim trên cả ba nền tảng, đối chiếu mục "Bám fact-check": không "luôn O(n²)", không "while trong for luôn O(n)", không "nhanh hơn 1.000 lần", `range(i)` là dài dần, 55/5.050/500.500 chỉ của `b_reset`, "gấp đôi n" là heuristic kèm n log n ≈×2,2, không số giây.
6. Bật nhãn AI: Facebook Reels bật, TikTok bật AI-generated, YouTube trả lời trung thực nếu Studio hỏi. Giữ nguyên dòng chân mô tả và ít nhất link S1 trên mỗi caption.
7. Mở lại S1 và S2 trước khi dán (publisher-prep chưa kiểm link). Kiểm số cụm `subtitles_vi.srt` nếu cần (sai khác (a)). Nếu nhắc tập "Big O thực sự đo cái gì?", kiểm đã đăng và tên khớp.
8. Xác nhận giấy phép VieNeu-TTS (mục mở dự án; hiện dựa trên xác nhận 2026-11-27). Cập nhật `status.yaml` (`stage` đang `qa`, `pillar`/`format` trống) do người điều phối, không phải agent này.
9. Chọn lịch đăng (ALG vào thứ 2). Con người tự đăng. Đăng xong mới ghi URL vào `status.yaml` và chuyển stage. **Chỉ chuyển `stage: publish-ready` sau khi các bước 1–5 xong.** Agent không publish.
