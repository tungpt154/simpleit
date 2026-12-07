# Publish — 2026-084-alg17-vi-sao-database-dung-b-tree

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` trong `status.yaml` để trống. Chỉ có bản vi, bản en đang tạm dừng.

## Điều kiện đầu vào

- Fact-check: **passed** theo `status.yaml` và `fact-check.md`. Gate chính (script v1): 0 blocker, 0 major, 6 minor, 2 nit; các minor m1, m2, m3, m4, m5 và nit n1, n2 đã được scriptwriter áp (mục "Delta sau gate"). Hai delta chữ trên hình (lần 1: D1 đến D6, lần 2: E1 đến E6): passed. Lần dựng lại ngày 2026-12-07 chỉ đổi lời đọc ("B tree", "clustered" đọc tiếng Anh) và sửa vị trí tháp nhịp 4; `fact-check.md` không được chạy lại, chữ trên hình và phụ đề không đổi (qa.md lần 4, 5: khớp storyboard). Chỉ còn nit e2, e5; e5 đã được sửa sau đó (xem QA lần 3, khay 16 ô).
- QA: **passed** theo `status.yaml`, dựa trên `qa.md` lần 5 (2026-12-07, QA delta sau khi đổi giọng đọc "B tree", "clustered" sang tiếng Anh và sửa M3). Lịch sử: lần 1 failed (M1, M2), lần 2 delta passed, lần 3 passed, lần 4 failed (1 major mới M3: tháp 20 khối nhịp 4 xuyên viền hộp), lần 5 passed (M3 đã đóng). Còn các minor không chặn (m3, m5, m8, m9, m10, m11, m12, m13, 24 fps), nằm ở mục "Minor còn mở". **Chưa ai nghe toàn bộ âm thanh** (qa.md lần 1, 3, 4, 5 đều ghi không nghe được; `pronunciation.tsv` vẫn toàn `ear?`).
- `stage` trong `status.yaml` hiện là **qa** (hai gate `fact_check`, `qa` đều `passed`, cập nhật 2026-12-07); `languages: [vi, en]` trong khi bản en tạm dừng (việc của người điều phối, publisher-prep không sửa `status.yaml`). **Chưa chuyển `publish-ready`**: chỉ chuyển sau khi con người nghe xong danh sách nghe dưới đây và xem các minor còn mở.
- Fact-check delta cuối (E1 đến E6) được viết **trước** các sửa nhỏ m6, e2, m7, d1 của dựng lại; các sửa đó chỉ đổi mốc thời gian (nhãn "4 tầng · 1.000.000.000 khoá" dời về 41,8 s), nhãn ngoại lệ trong storyboard, vị trí chú giải và độ dao động khay. Chữ không đổi. Tuy vậy caption/mô tả/ghim dưới đây **chưa được fact-checker đọc với tư cách văn bản đăng bài**. Chúng chỉ dùng lại câu chữ và số của script đã qua fact-check (kèm các delta) và `research/code/output.txt`, không thêm khẳng định mới. Nên cho fact-checker đọc nhanh ba mục nền tảng trước khi đăng.
- Mốc thời gian lấy từ `assets/audio/vo.vi/vo.json` (9 nhịp, kể cả outro; tổng lời 74,94 s) và qa.md lần 4, 5. Cột "planned" của script không dùng. Mốc từng từ nằm ở `video/timeline.json` (publisher-prep chưa mở file này).

## Điều kiện còn mở và checklist nghe tai

QA không nghe được. `pronunciation.tsv` có 20 mục đọc đặc biệt, **tất cả đều `ear?`** (chưa ai nghe), kể cả hai mục đổi ngày 2026-12-07: "B-tree" đọc "B tree" và "clustered" đọc tiếng Anh (ghi "người dùng yêu cầu" trong cột note của tsv). Chỉ có `asr_diffs` trong `vo.json` (Whisper chạy trên lời đọc riêng) làm gợi ý nơi dễ sai, không thay cho nghe thật; `asr_diffs` rỗng ở nhịp 1, 4, 5, 9; nhịp 8 chỉ lệch "tìm". Nghe liền 0,00 đến 74,94 s (đuôi hình giữ tới 76,125 s), rồi xem lại một lượt tắt tiếng.

Mốc nhịp (`vo.json`, bắt đầu mỗi nhịp 0 · 7,58 · 19,16 · 30,18 · 39,52 · 47,90 · 58,84 · 66,34 · 72,14): 1 = 0,00–7,28 · 2 = 7,58–18,86 · 3 = 19,16–29,88 · 4 = 30,18–39,22 · 5 = 39,52–47,60 · 6 = 47,90–58,54 · 7 = 58,84–66,04 · 8 = 66,34–71,54 · 9 (outro) = 72,14–74,94. Khoảng giữa các nhịp là gap 0,3 s.

- [ ] **Nhịp 2, 7,58–18,86 s: bốn tên sản phẩm. Ưu tiên.** "đa-ta-bê" (database), "B tree" (đọc tiếng Anh, 3 lần trong nhịp), "in-đếch" (index), "Post-gres Q L", "In-nô-đi-bi", "mai ét-kiu-eo" (MySQL), "ét-kiu-eo-lai" (SQLite). ASR nghe lệch: "data bê", "B3" (cho "B tree"), "index postgresql ở mặt", "innodb", "mysql chứ index" (cột ASR của lần dựng trước đã lỗi thời, bỏ). Cần nghe ra đúng tên, "B tree" nghe là "bi tri" tiếng Anh chứ không bị dính hay thành "B ba", không dính, không đọc thành chữ khác. Lưu ý "in-đếch" đứng đầu câu ("Index của InnoDB"). Phụ đề vẫn viết "B-tree". Nếu một tên sai hoặc khó nhận ra thì tạo lại nhịp 2, không sửa phụ đề cho khớp lời sai.
- [ ] **Nhịp 6, 47,90–58,54 s: "clustered index của InnoDB". Ưu tiên.** "clustered" đọc tiếng Anh, rồi "in-đếch của In-nô-đi-bi" (qa.md lần 4 chỉ ra "clustered" ở khoảng 50,4–53 s; ASR chỉ nghe "clusterindex", "innodb chen nỗ"), rồi "mười lăm phần mười sáu" (15/16). Nghe có ra "clustered" tiếng Anh không, và nó nối với "in-đếch" tiếng Việt hoá có bị vấp không. Kiểm "một nửa đến mười lăm phần mười sáu" không bị đọc thành ngày/tháng.
- [ ] **Nhịp 1, 0,00–7,28 s** (không có lệch ASR). "Tìm một khoá trong cỡ một triệu bản ghi", "hai mươi tầng", "một trăm nhánh", "ba tầng". Hook, nghe kỹ thanh điệu "khoá" và "cỡ".
- [ ] **Nhịp 3, 19,16–29,88 s.** "Vì sao cây thấp?" (ASR "sau"), "tám ki-lô-bai" (8 kB), "đa-ta-bê", "Post-gres Q L". Nghe "ki-lô-bai" có tự nhiên không.
- [ ] **Nhịp 4, 30,18–39,22 s.** "một trăm mũ ba là một triệu", "hai nhánh", "hai mươi tầng". Nghe "mũ ba" không bị hiểu nhầm.
- [ ] **Nhịp 5, 39,52–47,60 s.** "một tỉ khoá" (ASR "tỷ", chỉ là biến thể chính tả), "năm trăm nhánh", "bốn tầng", "B tree chỉ cần bốn tầng" (ASR "B3"), "ba mươi" (số tầng của cây nhị phân). Nghe "ba mươi" đứng một mình sau "cần" có rõ nghĩa "ba mươi tầng" không.
- [ ] **Nhịp 7, 58,84–66,04 s.** "B tree còn giữ khoá theo thứ tự", "hát in-đếch chỉ so sánh bằng". Nghe "hát in-đếch" (Hash index) có ra không; "tìm bằng, tìm khoảng" phân biệt được hai chữ.
- [ ] **Nhịp 8, 66,34–71,54 s.** "tìm khoảng" (ASR nghe "tin"). Nghe thanh điệu "tìm".
- [ ] **Outro, 72,14–74,94 s** (thẻ phụ đề outro 72,14–75,54 s trong SRT). Đúng "Follow kênh và ấn thích để không bỏ lỡ video mới!", không có tiếng thừa. Từ 74,94 s đến hết 76,125 s là đuôi hình giữ khung cuối (nhãn "Giọng đọc tạo bằng TTS (AI)" có ở frame 75,8 s theo qa.md lần 4; thời điểm hiện nhãn chưa đo lại ở lần dựng này).
- [ ] **Ba khoảng lặng thật có chủ ý** (qa.md lần 5, đo trên mp4 −45 dB): 10,28–10,54 s (trước thẻ database đầu) · 44,47–44,88 s (trước "gốc tách đôi"; khoảng này còn đuôi nhạc/hơi ~−36 đến −47 dB, không xuống tuyệt đối, minor m9) · 55,22–55,73 s (trước "Khoá dài"). Nghe có tự nhiên hay thành chỗ "treo" không (mỗi chỗ ~0,3 đến 0,5 s).
- [ ] **Ngắt nhịp giữa các câu và giữa các nhịp** (gap 0,3 s theo `vo.json`): nghe có bị dồn không, nhất là chỗ nối nhịp 1 sang nhịp 2 (có lặng 10,28–10,54 s), và nhịp 4 sang nhịp 5.
- [ ] **Nhạc không lấn lời**: theo `mix.py` lời hơn nhạc 10 dB (RMS), hơn foley 19,5 dB (BUILD-NOTES); qa.md không tự đo lại và không nghe. Nghe có lấn lời ở các đoạn tên sản phẩm (nhịp 2) và số (nhịp 4, 5) không. Lần 4, 5 chỉ đo loudness chung của mp4, không đo lại tách lớp.
- [ ] Mọi mục khác trong `pronunciation.tsv` còn `ear?` mà không nêu ở trên: "100 nhánh", "500 nhánh", "100 mũ 3", "30", "20 tầng", "3 tầng", "4 tầng", "2 nhánh", "Tìm 1 khoá", "cỡ 1 triệu", "1 triệu", "database", "index". Đã nằm trong các nhịp trên; khi nghe, đánh dấu từng mục `ok` hoặc ghi cách đọc mới vào `pronunciation.tsv`.

Nếu nghe thấy thiếu hoặc sai chữ hay thuật ngữ không rõ: tạo lại nhịp đó, chạy lại timing, render rồi QA lại. Không sửa phụ đề cho khớp một lời đọc sai.

### Minor còn mở (không chặn, từ qa.md lần 1 đến 5)

- [ ] **m8, khoảng 39,5–41,8 s (tuỳ chọn; mốc do QA lần 3 đo, qa.md lần 4 và 5 ghi "giữ nguyên" chưa đo lại sau lần lồng tiếng mới).** Lời "một tỉ khoá" nói ở khoảng 39,5–40,0 s (theo `video/words.json`) nhưng nhãn dưới bục trái còn "3 tầng · 1.000.000 khoá" tới 41,7 s, đổi sang "4 tầng · 1.000.000.000 khoá" ở 41,8 s (muộn ~1,9 s, số đo cũ). Lúc đó bảng trên đã có hàng `1000000000` và phụ đề nói "1 tỉ khoá". Không sai sự thật, nhãn đúng với hình; xem có chấp nhận không (qa.md gợi ý dời về ~40,0 s).
- [ ] **m3, 18,6–29,3 s:** nhịp 3 thưa (trang xanh lơ lửng 8 s đầu, trụ con trỏ chỉ mọc cuối nhịp 28,8–29,6 s). Không lỗi, giữ chú ý yếu. Phần dưới màn hình (y > ~1450) trống ở mọi nhịp (tránh UI nên chủ ý).
- [ ] **m5 (nay ở khoảng 39,5 s) và m13 (47,9 s):** ở chuyển cảnh nhịp 4 sang 5 và nhịp 5 sang 6, bục mới trượt vào sát hoặc chồng đáy thẻ phụ đề cũ ~0,1 s, trong khung chuyển cảnh (storyboard cho phép; mốc m5 lần 2 là 38,96–39,10 s trước khi đổi nhịp).
- [ ] **m7 (đã ghi storyboard), 43,5–47,4 s:** cụm nhãn dưới hai bục có bbox tâm 531 (trục từng cột đúng 359,5 và 719,5, đối xứng quanh 539,5). Ngoại lệ đã ghi ở dòng "Căn giữa" của `storyboard.md`. Chỉ cần xem bằng mắt có thấy lệch không.
- [ ] **d1, 0–8 s:** chú giải hook "1 khối ~ 1 trang (mô hình)" hở 18 đến 27 px với tháp và nền sàn (qa.md lần 3, ≥ 12 px, đạt). Xem bằng mắt.
- [ ] **Phụ đề kiểu wipe nửa chữ khi chuyển cụm** (qa.md m2, chấp nhận). Số cụm và độ dài cụm đã đổi theo lần dựng lại (29 cụm); qa.md lần 4 ghi cụm ngắn nhất "Hash index chỉ so sánh bằng." 1,68 s, ổn.
- [ ] **m9, m10, m11, m12 (qa.md lần 4, không chặn):** m9 lặng 44,47–44,88 s có đuôi tới −36 dB; m10 nhịp 2 (7,58 đến ~11 s) chỉ có phụ đề trên nền trống ~3,4 s trước thẻ database đầu; m11 ~34 s phụ đề nói "cần 20 tầng" khi hộp 2^20 chưa có chữ; m12 ~39,5–39,9 s bảng chưa có hàng 1000000000 khi lời đã nói "1 tỉ khoá" (~0,5 s).
- [ ] **Cột tháp nhịp 4 (qa.md lần 5):** icon tháp 20 khối ở x ~249,5, cùng cột icon với khối 3 tầng (thiết kế icon-trái), không đặt trên trục 540; hộp và chữ vẫn căn x=540. M3 đã đóng (tháp cách viền hộp 14 px). Chỉ cần xem bằng mắt.
- [ ] **24 fps** (ngoại lệ Lemo, `docs/04`): chưa thử trên nền tảng thật; xem preview sau khi nền tảng mã hoá lại.
- [ ] **Quan sát khi xem `poster.jpg` (không có trong qa.md; đã xem lại bản poster dựng 2026-12-07, vẫn còn):** chấm khối xanh nhỏ của vòng "đường tìm" (y ≈ 1295 đến 1330) chạm mép trên thẻ phụ đề (mép trên thẻ ≈ y 1318). Chấm chỉ đè vài px lên viền thẻ. Xem phóng to trước khi dùng làm bìa (xem mục Ảnh bìa).

## Thông tin chung

- **Nội bộ (không đưa lên caption):** mã tập ALG-17, tập 17/30 của series ALG. Pillar Thuật toán & Lập trình, hình thức explainer. Khái niệm: B-tree là cấu trúc cây nhiều nhánh; trong mô hình "mỗi nút là một trang", số tầng là số trang phải đi qua từ gốc đến lá, nên fan-out lớn thì cây thấp. Là **một lý do** (không phải lý do duy nhất) nhiều database dùng B-tree cho index; lý do thứ hai là khoá có thứ tự nên tìm bằng, tìm khoảng và lấy dữ liệu theo thứ tự đều dùng được. Số 20/3 và 30/4 là **cây đầy lý tưởng, fan-out giả định (100 và 500)**, do `research/code/btree_levels.py` tính, không phải số của sản phẩm nào.
- **File:** `exports/alg17-vi-sao-database-dung-b-tree.vi.mp4` (mtime 2026-12-07 01:39; publisher-prep **chưa tính md5**; người đăng tự tính nếu cần). Số đo lấy từ `qa.md` lần 4 và 5 (đo độc lập, bản dựng lại sau đổi giọng): h264 yuv420p 1080×1920, **24 fps**, AAC 48 kHz stereo, video **76,125 s**, audio 76,100 s (lời 74,94 s), **−14,1 LUFS**, LRA **2,0 LU**, true peak **−2,3 dBTP** (≤ −1,5 đạt; không clip). Số cũ (76,46 s, LRA 2,2, TP −2,1) đã lỗi thời. Chưa có md5 hay hash đối chiếu với bản cũ.
- Tên file không theo quy ước `<id>.<lang>.<platform|all>.mp4` của docs/04. Không ảnh hưởng việc đăng.
- **SRT:** `exports/subtitles_vi.srt` (**29 cụm**, có cả câu outro, đã đếm lại trên file; qa.md lần 5: khớp từng chữ với `vo.json`; ≤ 2 dòng × 30 ký tự; cụm outro 72,14–75,54 s). Phụ đề đã burn vào hình từ 0 s. Số viết bằng chữ số.
- **Giọng:** VieNeu-TTS, giọng Hải Đăng, chạy local. Giấy phép chỉ dựa trên xác nhận của người dùng ngày 2026-11-27 (mục mở của dự án). Font (Be Vietnam Pro, JetBrains Mono: OFL 1.1), nhạc (sample CC0), foley tự tạo: `video/CREDITS`, `assets/LICENSES.md`, qa.md kết luận đạt. Dữ liệu trên hình do code tính, không có số đo thật.
- **Nhãn AI** (theo `series/tech-shorts/publish-notes.md` và docs/04, như các tập ALG trước): Facebook Reels **bật** khai báo AI (giọng TTS thuộc diện "realistic-sounding audio"). TikTok **bật** nhãn AI-generated cho tới khi xác minh được quy định (docs/04: chưa xác minh điều kiện bắt buộc). YouTube Shorts không bắt buộc với hoạt hình đồ hoạ, vẫn giữ dòng TTS trong mô tả và trả lời trung thực nếu Studio hỏi. Trên video đã có nhãn "Giọng đọc tạo bằng TTS (AI)" ở outro. Publisher-prep không xác minh lại chính sách nền tảng; người đăng kiểm giao diện lúc đăng.
- **Giới hạn ký tự từng nền tảng:** `docs/04` ghi **chưa xác minh**. Caption TikTok và Facebook dưới đây được viết gọn (khoảng 900 đến 1.100 ký tự, ước tính bằng mắt, chưa đếm máy), mô tả YouTube dài hơn (khoảng 2.600 ký tự). Nếu nền tảng báo vượt, áp quy tắc cắt bên dưới.
- **Lịch đăng:** con người chọn, giờ Việt Nam. Theo lịch xoay vòng (§9 backlog) ALG đăng **thứ 2**. Agent không lên lịch, không đăng.
- **Chân mô tả bắt buộc**, nguyên văn trên cả ba nền tảng. Đây không phải tập EXP nên **không** thêm dòng "tình huống giả định" của EXP (nhãn giả định của số liệu đã có trên hình và ghi trong caption). Không dùng dòng "làng hư cấu".

```text
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- **Khi phải cắt vì giới hạn ký tự:** cắt đoạn diễn giải (nhịp 6 caveat dài, ví dụ 15/16) và nguồn phụ trước; **không** cắt câu "fan-out 100 và 500 là giả định, không phải số của sản phẩm nào". Luôn giữ **ít nhất một link hạng A (S1)** và dòng chân mô tả. Nguồn đầy đủ để ở mô tả YouTube và comment ghim.
- **Hashtag:** 5–7 thẻ, không dấu, chữ thường; riêng `#Shorts` viết hoa. Chưa có hashtag kênh (tên kênh chưa chốt), không tự đặt. Bộ thẻ dùng: `#btree #database #cautrucdulieu #thuattoan #laptrinh` (5 thẻ), YouTube thêm `#Shorts` (6 thẻ). Không dùng thẻ mã tập, không thẻ tên sản phẩm (tránh gợi ý "chính thức").
- **Số và tên:** số bằng chữ số, khớp phụ đề (1 triệu, 20 tầng, 100 nhánh/nút, 3 tầng, 1 tỉ, 500 nhánh/nút, 4 tầng, 30 tầng, 8 kB, 15/16). Tên sản phẩm chỉ gồm những tên có tài liệu trong `research/sources.md` và có trên video: PostgreSQL, MySQL (InnoDB), SQLite. Không thêm benchmark, số giây, số tầng thật của sản phẩm nào, hay phiên bản ngoài "docs PostgreSQL 19, MySQL 8.4" như trên hình.
- **Không dùng mã tập ALG-17 trong tiêu đề hay caption.**
- **Ảnh bìa:** `exports/poster.jpg` (1080×1920, lấy ở t = 4,2 s theo BUILD-NOTES: hook, vòng "đường tìm" đang đi xuống; file dựng lại 2026-12-07 01:39, qa.md lần 4 xác nhận là hook hợp lệ). Đã xem: có đủ tiêu đề "Vì sao nhiều database dùng B-Tree cho index?", dòng "1.000.000 khoá · fan-out là ví dụ giả định", hai tháp 20 tầng và 3 tầng kèm nhãn "Nhiều nhánh (giả định 100 nhánh/nút)", chú giải "1 khối ~ 1 trang (mô hình)"; hook đọc được trong một khung và nhãn giả định có mặt, nên **dùng được làm bìa**. Hai lưu ý: (1) chấm khối xanh của vòng chạm viền trên thẻ phụ đề (xem minor cuối mục trên); (2) thẻ phụ đề đang cắt dở "Cây nhiều nhánh,". Nếu không chấp nhận, chọn khung khác ở 0–2 s (hook, trước khi vòng chạy; theo qa.md hở tháp–dòng phụ ≥ 12 px ở mọi frame 0–7 s) hoặc xuất poster mới ở bước dựng. Không tự cắt/xuất poster ở bước này. Xem crop từng nền tảng (tránh vùng UI bên phải và đáy).

### Nguồn

ID và URL lấy từ `research/sources.md` của tập này. Publisher-prep không có công cụ web nên **chưa kiểm link**. Theo `fact-check.md`, S1, S2, S3, S5, S6, S7 đã được mở lại ngày 2026-12-06 (S4 không dùng trong script). Người đăng mở lại link trước khi dán. Các URL trỏ trang "current" của PostgreSQL (ghi 19.0 lúc truy cập) nên có thể đổi phiên bản.

| ID | Hạng | Nguồn / URL | Hỗ trợ |
|---|---|---|---|
| S1 | A | PostgreSQL 19 Docs, 11.2 Index Types — https://www.postgresql.org/docs/current/indexes-types.html | "By default, CREATE INDEX creates B-tree indexes"; B-tree cho equality và range trên dữ liệu sắp xếp được, lấy dữ liệu theo thứ tự; Hash index chỉ so sánh bằng |
| S2 | A | PostgreSQL 19 Docs, 65.1 B-Tree Indexes — https://www.postgresql.org/docs/current/btree.html | "multi-way balanced tree"; nhiều tầng; root split thêm một tầng. Trang không nói "B+tree", không nêu fan-out/chiều cao |
| S3 | A | MySQL 8.4 Reference Manual, physical structure of an InnoDB index — https://dev.mysql.com/doc/refman/8.4/en/innodb-physical-structure.html | "Trừ spatial index, index InnoDB là B-tree"; trang mặc định 16KB; clustered index chèn tuần tự ~15/16, ngẫu nhiên 1/2 đến 15/16 |
| S5 | A | MySQL 8.4 Reference Manual, Comparison of B-Tree and Hash Indexes — https://dev.mysql.com/doc/refman/8.4/en/index-btree-hash.html | B-tree dùng được với `= > >= < <= BETWEEN`; hash chỉ so sánh bằng, không dùng cho range/ORDER BY |
| S6 | A | SQLite, Database File Format (mục 1.2 Pages, 1.6 B-tree Pages) — https://www.sqlite.org/fileformat2.html | rowid table có table b-tree, mỗi index có index b-tree (WITHOUT ROWID/virtual table là ngoại lệ); interior page chứa K khoá + K+1 con trỏ; trang kích thước 512 đến 65536 |
| S7 | A | PostgreSQL 19 Docs, 65.6 Database Page Layout — https://www.postgresql.org/docs/current/storage-page-layout.html | Bảng và index lưu thành mảng trang cố định, "usually 8 kB" |
| E1 | A (tự chạy) | `research/code/btree_levels.py` + `output.txt` (Python 3.9.6) | `1000000 \| 20 \| 3 \| 3` và `1000000000 \| 30 \| 5 \| 4` (N, nhị phân, F=100, F=500); không có URL |

S4 (Clustered and Secondary Indexes) có trong `sources.md` nhưng **không dùng** trong script nên không đưa vào caption. Bayer & McCreight 1972 và Comer 1979 **không đọc được** (xem `sources.md`), nên **không** nêu năm/tác giả phát minh B-tree ở bất cứ đâu.

Caption dùng S1 (bắt buộc), thêm S3 và S6 ở Facebook/YouTube nếu còn chỗ. S2, S5, S7 dùng ở mô tả YouTube/comment ghim.

### Bám fact-check

- Mọi số tầng (20, 3, 30, 4) chỉ đúng cho **cây đầy lý tưởng với fan-out giả định 100 và 500**, trong mô hình "mỗi nút ≈ một trang". Luôn kèm chữ "ví dụ giả định" hoặc "trong mô hình của video". **Không viết** "database X chỉ cần 3 tầng cho 1 triệu bản ghi", "PostgreSQL/MySQL/SQLite có fan-out 100 hay 500", hay bất kỳ số tầng của sản phẩm nào.
- **Không viết "B+tree"** (nguồn S1, S2, S6 dùng "B-tree"/"b-tree", không dùng chữ B+tree; backlog yêu cầu chỉ nêu tên engine khi có tài liệu chính thức). Không nói "mọi database" hay "tất cả": video chỉ nói "nhiều"/"một số phổ biến, không phải tất cả".
- **Không viết** "vì thế các database chọn B-tree" hay "đó là lý do": nguồn chỉ nói engine nào dùng B-tree, không nói vì sao chọn (fact-check m1). Dùng "một lý do". Không nói đọc đĩa, I/O, cache, "nhanh hơn X lần" hay "luôn nhanh hơn": video chỉ so **số tầng = số trang phải đi qua**, không so tốc độ.
- 100 mũ 3 = 1.000.000 là **mô hình xấp xỉ** F^h ≥ N (fact-check m2: nếu đếm chặt, đúng 1.000.000 khoá cần thêm một tầng). Có chữ "cỡ 1 triệu" trong lời. Không viết "đúng 1 triệu bản ghi thì chắc chắn 3 tầng".
- SQLite: viết "index là b-tree" (như trên hình). **Không viết** "mỗi bảng là một b-tree" (fact-check m3: WITHOUT ROWID và virtual table là ngoại lệ). InnoDB: "trừ index không gian (spatial)". PostgreSQL: "mặc định CREATE INDEX tạo B-tree".
- Kích thước trang: "ví dụ thường 8 kB ở PostgreSQL". **Không viết** 8 kB là kích thước chung; InnoDB mặc định 16KB (S3), SQLite 512 đến 65536 (S6). Nếu nhắc 15/16, **chỉ** nói cho clustered index của InnoDB, chèn ngẫu nhiên (fact-check m5); không áp cho PostgreSQL/SQLite.
- "Chỉ cao thêm một tầng khi nút gốc đầy" (S2): không viết "chiều cao tăng chậm" (đã bị bỏ ở m4). "Khoá dài thì ít nhánh hơn, nên cây thật có thể nhiều tầng hơn" là suy luận có nhãn "có thể", không viết "chắc chắn nhiều tầng hơn".
- Nhịp 7: "lấy dữ liệu theo thứ tự" (không viết "sắp xếp nhanh hơn"; S1 nói không phải lúc nào cũng nhanh hơn quét rồi sort). "Hash index chỉ so sánh bằng": không viết "hash index vô dụng" hay "không bao giờ dùng hash".
- Script không có OPINION/EXPERIENCE. Caption không thêm ý kiến; nếu buộc phải thêm, câu đó mở bằng "Theo mình".

## TikTok

Caption vi:

```text
Nhiều database dùng B-tree cho index. Một lý do: trong mô hình mỗi nút ≈ một trang, cây nhiều nhánh có ít tầng hơn cây nhị phân.

Ví dụ giả định (cây đầy lý tưởng): cỡ 1 triệu khoá, cây nhị phân cân bằng cần 20 tầng, cây 100 nhánh/nút chỉ cần 3 tầng. 1 tỉ khoá, giả định 500 nhánh/nút: 4 tầng so với 30. Fan-out 100 và 500 là giả định, không phải số của sản phẩm nào; cây thật có thể nhiều tầng hơn.

B-tree giữ khoá theo thứ tự nên dùng được cho tìm bằng, tìm khoảng và lấy dữ liệu theo thứ tự. Hash index chỉ so sánh bằng.

Nguồn hạng A: PostgreSQL docs https://www.postgresql.org/docs/current/indexes-types.html

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#btree #database #cautrucdulieu #thuattoan #laptrinh
```

Bật nhãn AI-generated. Bản en tạm dừng.

## YouTube Shorts

Tiêu đề: **Vì sao nhiều database dùng B-Tree cho index?** (44 ký tự)

Biến thể (< 100 ký tự):
- **Vì sao nhiều database dùng B-Tree cho index? (ví dụ giả định)** (63 ký tự)
- **Cỡ 1 triệu khoá: cây nhị phân 20 tầng, cây nhiều nhánh 3 tầng?** (62 ký tự; hook của video, kèm "giả định" ở dòng đầu mô tả)

Mô tả vi:

```text
Nhiều database dùng B-tree cho index. Video giải thích một lý do bằng số tầng của cây: trong mô hình mỗi nút ≈ một trang, cây nhiều nhánh có ít tầng hơn cây nhị phân, tức ít trang phải đi qua từ gốc đến lá.

Ví dụ giả định trong video (cây đầy lý tưởng):
- Cỡ 1 triệu khoá: cây nhị phân cân bằng cần 20 tầng; giả định 100 nhánh mỗi nút thì 3 tầng (100 mũ 3 là 1.000.000).
- 1 tỉ khoá, giả định 500 nhánh mỗi nút: B-tree 4 tầng, cây nhị phân 30 tầng.
Fan-out 100 và 500 là giả định, không phải số của sản phẩm nào. Cách tính là mô hình xấp xỉ, chưa kể cache hay chi phí ghi.

Theo tài liệu chính thức:
- PostgreSQL: CREATE INDEX mặc định tạo B-tree.
- MySQL InnoDB: trừ index không gian (spatial), index là B-tree.
- SQLite: index là b-tree.
Đây là một số database phổ biến, không phải tất cả.

Vì sao cây thấp: database lưu dữ liệu thành các trang kích thước cố định (ví dụ thường 8 kB ở PostgreSQL). Có thể hiểu mỗi nút là một trang, một trang chứa được nhiều khoá nên mỗi nút có nhiều nhánh.

Lưu ý: số tầng trên tính cho cây đầy. Khoá dài thì ít nhánh hơn nên cây thật có thể nhiều tầng hơn. Ở clustered index của InnoDB, chèn ngẫu nhiên thì trang đầy từ khoảng một nửa đến 15/16. Cây tự cân bằng và chỉ cao thêm một tầng khi nút gốc đầy.

Lý do thứ hai: B-tree giữ khoá theo thứ tự nên tìm bằng, tìm khoảng và lấy dữ liệu theo thứ tự đều dùng được. Hash index chỉ so sánh bằng.

Nguồn:
S1 — PostgreSQL docs, Index Types: https://www.postgresql.org/docs/current/indexes-types.html
S2 — PostgreSQL docs, B-Tree Indexes: https://www.postgresql.org/docs/current/btree.html
S3 — MySQL 8.4, cấu trúc vật lý của index InnoDB: https://dev.mysql.com/doc/refman/8.4/en/innodb-physical-structure.html
S5 — MySQL 8.4, so sánh B-tree và hash: https://dev.mysql.com/doc/refman/8.4/en/index-btree-hash.html
S6 — SQLite, Database File Format: https://www.sqlite.org/fileformat2.html
S7 — PostgreSQL docs, Database Page Layout: https://www.postgresql.org/docs/current/storage-page-layout.html
Số tầng được tính bằng code Python chạy thật; fan-out là giả định, không phải số đo.

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#btree #database #cautrucdulieu #thuattoan #laptrinh #Shorts
```

Phụ đề đã burn vào hình. Chỉ upload `subtitles_vi.srt` làm phụ đề rời nếu cần, và xem preview để tránh hai lớp phụ đề chồng nhau. Khai báo giọng tổng hợp trung thực nếu Studio hỏi. Bản en tạm dừng.

## Facebook Reels

Caption vi:

```text
Nhiều database dùng B-tree cho index. Một lý do: trong mô hình mỗi nút ≈ một trang, cây nhiều nhánh có ít tầng hơn cây nhị phân, tức ít trang phải đi qua từ gốc đến lá.

Ví dụ giả định (cây đầy lý tưởng): cỡ 1 triệu khoá, cây nhị phân cân bằng 20 tầng, cây 100 nhánh/nút 3 tầng. Với 1 tỉ khoá, giả định 500 nhánh/nút: 4 tầng so với 30. Fan-out 100 và 500 là giả định, không phải số của sản phẩm nào; cây thật có thể nhiều tầng hơn (khoá dài thì ít nhánh hơn).

Ngoài ra B-tree giữ khoá theo thứ tự nên tìm bằng, tìm khoảng và lấy dữ liệu theo thứ tự đều dùng được; hash index chỉ so sánh bằng.

Nguồn hạng A: https://www.postgresql.org/docs/current/indexes-types.html
Đọc thêm: https://dev.mysql.com/doc/refman/8.4/en/innodb-physical-structure.html

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#btree #database #cautrucdulieu #thuattoan #laptrinh
```

Bật công cụ khai báo AI khi đăng. Bản en tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Bạn đã từng chọn loại index (B-tree hay hash) cho một cột chưa, và vì sao chọn vậy?** (Cố ý không hỏi "bao nhiêu tầng" để tránh kéo bình luận sang số liệu của sản phẩm cụ thể.)

Nội dung ghim:

> Tóm tắt: trong mô hình mỗi nút ≈ một trang, số tầng là số trang phải đi qua từ gốc đến lá. Ví dụ giả định (cây đầy lý tưởng): cỡ 1 triệu khoá, cây nhị phân cân bằng cần 20 tầng, cây giả định 100 nhánh/nút cần 3 tầng; 1 tỉ khoá, giả định 500 nhánh/nút: 4 tầng so với 30. Fan-out 100 và 500 là giả định, không phải số của sản phẩm nào; cây thật có thể nhiều tầng hơn (khoá dài thì ít nhánh hơn). B-tree còn giữ khoá theo thứ tự nên dùng được cho tìm bằng, tìm khoảng và lấy dữ liệu theo thứ tự; hash index chỉ so sánh bằng. Nguồn A: S1 https://www.postgresql.org/docs/current/indexes-types.html ; S3 https://dev.mysql.com/doc/refman/8.4/en/innodb-physical-structure.html ; S6 https://www.sqlite.org/fileformat2.html

Khi trả lời comment:
- Giữ đúng "ví dụ giả định": các con số chỉ là kết quả tính cho fan-out 100 và 500 trên cây đầy. Không nói database nào có đúng các số này; không nêu số tầng thật của sản phẩm nào.
- Nếu có người hỏi "có phải B+tree không?" hoặc "SQLite/InnoDB lưu dữ liệu ở lá hay ở nút trong?": video không dùng chữ B+tree và các nguồn S1, S2, S6 cũng không dùng. S6 nói table b-tree lưu dữ liệu ở lá, index b-tree chỉ lưu khoá (SQLite); S2 nói leaf page trỏ tới dòng bảng (PostgreSQL). Chỉ dẫn nguồn, không khẳng định "engine nào là B+tree" nếu chưa có tài liệu chính thức.
- Nếu có người hỏi "đúng 1 triệu khoá có chắc 3 tầng không?": đó là mô hình xấp xỉ F^h ≥ N cho cây đầy; đếm chặt thì 100^3 − 1 = 999.999 khoá, nên đúng 1.000.000 khoá có thể cần thêm một tầng. Video đã nói "cỡ 1 triệu".
- Nếu có người hỏi "trang 8 kB hay 16 KB?": PostgreSQL thường 8 kB (S7), InnoDB mặc định 16KB (S3), SQLite 512 đến 65536 (S6). Video chỉ nêu 8 kB làm ví dụ ở PostgreSQL.
- Nếu có người hỏi "database nào khác dùng B-tree / khác LSM / khác hash?" hoặc "B-tree nhanh hơn bao nhiêu?": video không nói tới. Không có số đo; không so tốc độ; dẫn S1/S5 cho phần B-tree với hash. Không khẳng định engine khác dùng B-tree khi chưa kiểm tài liệu.
- Nếu có người hỏi về đọc đĩa, cache, chi phí ghi, chia/hợp nhất trang: video không nói tới (mô hình bỏ qua). Trả lời "để dành cho tập sau" hoặc dẫn S2 (page split) mà không đưa số liệu.
- Nếu có người kể sự cố hay tên công ty: không trích tên khách hàng, tên công ty hay dữ liệu nội bộ; không bàn lỗ hổng cụ thể.

## Gợi ý tập tiếp theo

- **Tập kế tiếp cùng series ALG:** **"Bloom Filter trả lời nhanh nhưng có thể sai?"** (nội bộ: ALG-18; repo đã có thư mục `2026-085-alg18-bloom-filter-tra-loi-nhanh-co-the-sai`), dự kiến thứ 2 tuần sau. Mạch nối: từ cấu trúc cho tìm chính xác (B-tree) sang cấu trúc đánh đổi độ chính xác lấy bộ nhớ.
- **Lên lịch xoay vòng (§9 backlog):** ALG đăng thứ 2 nên video kế tiếp theo vòng là SYS ngày thứ 3. Backlog không chỉ rõ tập SYS nào (repo hiện có `2026-069-sys21-thiet-ke-url-shortener`, SYS-21, làm trước); thứ tự đăng do con người chọn, agent không tự chọn.
- Không hứa ngày phát hành trong caption.

## Việc con người làm trước khi đăng

1. Nghe hết checklist ở trên, **ưu tiên**: "B tree" (nhịp 2, 7, 8; nay đọc tiếng Anh) và nhịp 2 (bốn tên sản phẩm: PostgreSQL, InnoDB, MySQL, SQLite, 7,58–18,86 s), nhịp 6 ("clustered" đọc tiếng Anh, "15/16", 47,90–58,54 s), nhịp 1 (hook, 0,00–7,28 s), nhịp 5 ("ba mươi", "một tỉ", 39,52–47,60 s), nhịp 7 ("hát in-đếch", 58,84–66,04 s), ba khoảng lặng (10,28–10,54 · 44,47–44,88 · 55,22–55,73 s), ngắt nhịp và nhạc có lấn lời không. Đánh dấu từng mục `ear?` trong `pronunciation.tsv` thành `ok` hoặc sửa. Nếu có lỗi: tạo lại nhịp đó, render và QA lại.
2. Xem bằng mắt các minor còn mở: m8 (nhãn "4 tầng · 1.000.000.000 khoá" đổi muộn ~1,9 s so với lời "một tỉ khoá" theo số đo lần 3, chưa đo lại; quyết có dời mốc về ~40,0 s không hay chấp nhận), m3 (nhịp 3 thưa, 19,16–29,88 s), m5/m13 (bục sát thẻ phụ đề ~0,1 s ở chuyển cảnh ~39,5 s và 47,9 s), m9 đến m12 (xem mục Minor), cụm nhãn nhịp 5 tâm 531 (43,5–47,4 s), chấm khối chạm thẻ phụ đề trên `poster.jpg`.
3. Nếu sửa bất kỳ chữ trên hình hay lời đọc (ví dụ dời mốc m8 chỉ đổi thời điểm, không đổi chữ): chạy lại build, QA lại các frame bị ảnh hưởng; đổi chữ thì cần fact-check delta.
4. Cho fact-checker đọc nhanh caption/mô tả/ghim trên cả ba nền tảng (chưa được đọc làm văn bản đăng bài). Đối chiếu mục "Bám fact-check": không có "mọi database", "B+tree", "vì thế/đó là lý do", "nhanh hơn X lần", số tầng của sản phẩm cụ thể, "8 kB chung", "15/16" ngoài InnoDB clustered.
5. Người điều phối: đồng bộ `status.yaml` (`stage` hiện là `qa`, hai gate đã passed; `languages` còn `en`). **Chỉ chuyển `stage: publish-ready` sau khi các bước 1 đến 4 xong.** Không tự điền `published`.
6. Xem preview trên ba app: 24 fps sau khi nền tảng mã hoá lại; nút UI bên phải so với nhãn gần x 900 và phụ đề; chuyển cảnh bảng ~39,5 s và 41,5–42,5 s; chữ nhỏ nhất (nhãn, ~30 px) có đọc được trên điện thoại.
7. Bật nhãn AI: Facebook Reels bật khai báo AI, TikTok bật AI-generated, YouTube trả lời trung thực nếu Studio hỏi. Giữ nguyên dòng chân mô tả (TTS) và ít nhất link S1 trên mỗi caption. Kiểm giới hạn ký tự từng nền tảng (docs/04 ghi chưa xác minh); nếu vượt thì cắt theo quy tắc ở "Thông tin chung".
8. Mở lại S1, S3, S6 (và S2, S5, S7 nếu dùng) trước khi dán; publisher-prep chưa kiểm link. Các URL PostgreSQL trỏ trang "current" (19.0 lúc truy cập), có thể đổi.
9. Chọn bìa: `poster.jpg` (4,2 s, dùng được; lưu ý chấm khối chạm thẻ phụ đề) hoặc khung khác ở 0–2 s; xem crop từng nền tảng.
10. Xác nhận giấy phép VieNeu-TTS (mục mở của dự án; hiện chỉ dựa trên xác nhận ngày 2026-11-27).
11. Chọn lịch đăng (ALG vào thứ 2). Con người tự đăng. Đăng xong mới ghi URL vào `status.yaml` và chuyển stage. Agent không publish.
