# Publish — 2026-087-alg20-consistent-hashing-phan-phoi-du-lieu

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` trong `status.yaml` để trống. Chỉ có bản vi, bản en đang tạm dừng.

## Điều kiện đầu vào

- Fact-check: **passed** theo `status.yaml` và `fact-check.md`. Lần 1 failed (1 major M1 "1/N" không nhất quán với N = số nút cũ, 5 minor, 2 nit); delta lần 2 (2026-12-06) passed, M1 và m1 đến m3 đã đóng. Delta chữ trên hình (lần 1 và lần 2, video đã dựng): passed, 0 blocker, 0 major, không còn "1/N" trên hình; poster t = 3 s đã được đối chiếu với `output.txt`. Bản dựng lại 2026-12-07 chỉ đổi giọng đọc ("cache" đọc tiếng Anh) và nhịp; `fact-check.md` không có mục riêng cho lần này (qa.md lần 3 ghi chữ trên hình và phụ đề khớp script v2).
- QA: **passed** theo `status.yaml` và `qa.md` lần 3 (delta sau khi đổi giọng đọc và dựng lại, 2026-12-07): 0 blocker, 0 major, 4 minor mới/còn mở cần ghi nhận (m8, m9, m10, m11, xem bên dưới); lần 2 passed (2026-12-06); lần 1 failed (3 major M1 đến M3, đã sửa). **Chưa ai nghe toàn bộ âm thanh**: QA chỉ kiểm âm thanh bằng số đo; mọi mục `pronunciation.tsv` vẫn `ear?` (file ghi "Chưa nghe thử"), kể cả cách đọc "cache" tiếng Anh mới.
- `stage` trong `status.yaml` hiện là `qa`. `languages: [vi, en]` trong khi bản en tạm dừng. Publisher-prep không sửa `status.yaml`. **Giữ `stage` ở `qa` (chưa chuyển `publish-ready`) cho tới khi con người (1) nghe xong danh sách `ear?` dưới đây và (2) xem bản nháp trên nền tảng thật** (24 fps, bitrate sẽ bị nền tảng nén lại).
- Caption/mô tả/ghim dưới đây **chưa được fact-checker đọc với tư cách văn bản đăng bài**. Chúng chỉ dùng lại câu chữ của script đã qua fact-check (kèm delta) và `research/code/output.txt`, không thêm khẳng định mới. Nên cho fact-checker đọc nhanh ba mục nền tảng trước khi đăng.
- Mốc thời gian lấy từ `assets/audio/vo.vi/vo.json` (8 nhịp + outro; `total` 76,94 s; `gap` 0,3 s; bản VO render lại 2026-12-07). Cột "planned" và ước lượng 82 đến 92 s của script không dùng: đo thật 76,94 s (lời) / 78,125 s (phim) nên không phải áp "Thứ tự cắt".

## Điều kiện còn mở và checklist nghe tai

QA không nghe được. `pronunciation.tsv` có 22 mục, **tất cả `ear?`**. Cách đọc ghi theo `tts_text` và `asr_diffs` trong `vo.json` bản 2026-12-07 (Whisper chạy trên lời đọc riêng; cột ASR của bản trước đã lỗi thời): chỉ là gợi ý nơi dễ sai, không thay cho nghe thật. Nghe liền 0,00 đến 76,94 s (phim dài 78,125 s theo qa.md lần 3), rồi xem lại một lượt tắt tiếng.

Mốc nhịp (`vo.json`, start đến start + duration): 1 = 0,00–9,36 · 2 = 9,66–17,82 · 3 = 18,12–26,12 · 4 = 26,42–34,50 · 5 = 34,80–44,48 · 6 = 44,78–54,46 · 7 = 54,76–66,28 · 8 = 66,58–73,54 · outro = 74,14–76,94.

- [ ] **Nhịp 1, 0,00–9,36 s: hook. Ưu tiên.** "tám mươi phần trăm" (80%), "hai mươi phần trăm" (20%), "N" (đọc "nờ"; ASR nghe thành "nờ", bản trước từng ra "n"), "Cụm cache bốn nút, thêm nút thứ năm" ("cache" đọc tiếng Anh, khoảng 0,46–0,64 s; Whisper ra "cache" nhưng chưa ai nghe tai: nghe có giống tiếng Anh, không bị đọc thành "ca-sơ" hay nuốt). Nghe "khoảng" không bị nuốt ở cả hai vế. Câu cuối "Đây là mô phỏng, dữ liệu giả định." là nhãn giả định của cả tập, phải nghe rõ. Phụ đề cụm 1 đến 4 (0,00–9,62 s) khớp lời.
- [ ] **Nhịp 2, 9,66–17,82 s. Ưu tiên.** "a-giua" (Azure; ASR nghe "azure", tức ra đúng), "sác" (shard; ASR lệch "sắc"), "gán" (ASR lệch "gắn"), "N" (ASR lệch "nở"/"nơ"), "N từ bốn sang năm". Nghe có ra "Azure" và "shard" không; nếu không thì đổi `tts` trong `pronunciation.tsv` (có thể giữ nguyên chữ) và tạo lại nhịp. "gán lại hầu hết khoá" không bị nuốt.
- [ ] **Nhịp 3, 18,12–26,12 s (dài 8,00 s). Ưu tiên.** "năm nghìn chín trăm tám mươi" (5980; phụ đề ghi "5980"), "Còn phí hơn" (bản này ASR không còn báo lệch; vẫn chưa nghe tai, nghe có thành "phía hơn" không), "cache" (đọc tiếng Anh, khoảng 23,7–23,98 s, trong câu "Với cache, bản sao đó nằm ở nút không còn được tra tới"). Nghe "chỉ xáo giữa các nút cũ, không sang nút mới" rõ, vì đây là ý chính của nhịp.
- [ ] **Nhịp 4, 26,42–34,50 s.** Không có lệch ASR. Nghe "chiều kim đồng hồ", "nút đầu tiên" rõ.
- [ ] **Nhịp 5, 34,80–44,48 s. Ưu tiên.** "hai nghìn không trăm bốn mươi chín" (2049), "không khoá chuyển giữa các nút cũ" (0 khoá), "chỉ khoá mà đi theo chiều kim đồng hồ gặp điểm của E đầu tiên mới đổi chủ, và đều sang E". Không lệch ASR. Nghe "không khoá" (số 0) không bị đọc thành "khoá" trơn. Trên hình phụ đề (khung 43,5 s) số 0 của font Be Vietnam Pro đậm trông gần chữ "O" (m11, xem dưới).
- [ ] **Nhịp 6, 44,78–54,46 s. Ưu tiên cao nhất.** "một phần ên cộng một" (1/(N+1); ASR vẫn nghe "ên" thành "n", tức ra "một phần n cộng một"), "với N là số nút cũ", "kỳ vọng chứ không đảm bảo", "chín mươi chín phần trăm" (99,0%), "không phẩy chín phần trăm" (0,9%), "tỉ lệ" (ASR lệch "tỷ"). Nghe có hiểu "1/(N+1)" không và "N là số nút cũ" không bị nuốt; nếu "ên cộng một" nghe khó hiểu thì đổi `tts` rồi tạo lại nhịp. Câu "Đó là kỳ vọng chứ không đảm bảo" là hedge, không được nuốt. Hình: cụm phụ đề 19 đến 22 (khoảng 44,8–54,5 s; cụm đầu nhịp bắt đầu 44,78 s).
- [ ] **Nhịp 7, 54,76–66,28 s. Ưu tiên.** "một phẩy tám mươi mốt" (1,81), "một phẩy mười" (1,10; `pronunciation.tsv` ghi có thể đổi thành "một phẩy một không" sau khi nghe), "vơ-chu-ồ nốt" (virtual node; ASR nghe "virtue or not", lệch nhiều; chữ "virtual node" trên hình hiện cùng lúc lời khoảng 59,7–60,5 s), "tải" (ASR lệch "tài"), "một trăm điểm". Nghe có ra "virtual node" không; nếu không thì đổi `tts` (có thể giữ nguyên chữ) và tạo lại nhịp. "mỗi nút chỉ một điểm" rõ (câu này không được cắt).
- [ ] **Nhịp 8, 66,58–73,54 s. Ưu tiên.** "vơ-chu-ồ nốt" (ASR nghe "virtual note"), "một phần ên cộng một khoá" (ASR "n"), "chỉ sang nút mới". Nghe "khoảng" và "chỉ sang nút mới" rõ.
- [ ] **Outro, 74,14–76,94 s.** Đúng "Follow kênh và ấn thích để không bỏ lỡ video mới!", không có tiếng thừa. Nhãn "Giọng đọc tạo bằng TTS (AI)" hiện ở outro (qa.md lần 3: khung outro 74,6–78 s, hai dòng "Follow kênh..." tâm 540,0).
- [ ] **Ba khoảng lặng** (theo qa.md lần 3, silencedetect −50 dB): 34,49–34,89 · 44,35–44,84 · 54,43–54,81 s (khớp khe giữa nhịp 4/5, 5/6, 6/7; ngưỡng đuôi lệch so với mốc vo.json 34,37–34,89 · 44,29–44,84 · 54,36–54,82 s). Nghe có tự nhiên hay thành chỗ "treo" không.
- [ ] **Ngắt nhịp ở cụm ngắn** (qa.md lần 2 nêu cụm 13 "Khoá băm ra một vị trí," 1,38 s và cụm 20 "Đó là kỳ vọng chứ không / đảm bảo." 1,64 s; lần 3 ghi cụm 4, 10, 14 giữ thêm ~0,1–0,3 s qua hết VO): nghe có bị dồn không.
- [ ] **Nhạc/foley không lấn lời** (chỉ kiểm bằng số đo; mix.py ghi lời hơn nhạc 10 dB, chưa ai tách lớp nghe): nghe ở nhịp 1, nhịp 6 (nhiều số) và nhịp 7.
- [ ] Các mục `ear?` còn lại trong `pronunciation.tsv` chưa nêu riêng ("nút cũ", "bản sao", "từ 99 lên 100", "Với 100 điểm", "Cụm cache 4 nút" (cache đọc tiếng Anh), "nút thứ 5"): đã nằm trong các nhịp trên; khi nghe, đánh dấu từng mục `ok` hoặc ghi cách đọc mới vào `pronunciation.tsv`.

Nếu nghe thấy thiếu hoặc sai chữ hay thuật ngữ không rõ: tạo lại nhịp đó, chạy lại timing, render rồi QA lại. Không sửa phụ đề cho khớp một lời đọc sai.

### Minor và việc còn mở (không chặn, từ qa.md lần 2 và lần 3)

Chủ kênh quyết định có sửa các dấu thừa dưới đây hay chấp nhận. Sửa chữ trên hình thì phải dựng lại, QA lại các khung bị ảnh hưởng và (nếu đổi nghĩa) fact-check delta.

- [ ] **m8, nhịp 7, 60,2–60,7 s (100 chấm hiện dần):** thân vòng giữ tâm 539,5; chỉ bbox tính cả chấm vệ tinh trôi 539,5 → 537,5 (60,3 s) → 540,5 (60,5 s), lệch tạm tối đa ~5,5 px trong ~0,4 s (qa.md ghi 5 px). Là hiệu ứng "mọc dần"; qa.md đánh giá chấp nhận, nên ghi ngoại lệ vào storyboard. Lần 3: vòng 100 điểm bắt đầu hiện cùng lúc VO nói "virtual node" (~60,2 s), hình khớp lời.
- [ ] **m9, nhịp 6 (45–54 s; xem khung 47 s và 54,2 s):** dòng "N = số nút cũ (N = 4 → 20%);" kết thúc bằng dấu ";" thừa rồi xuống khối "20 bộ khoá giả định". Đề xuất bỏ ";" hoặc đổi thành ".". Chỉ là dấu câu, không đổi nghĩa.
- [ ] **m10, nhịp 8 (khung ~70 s):** "(N = số nút cũ)," kết thúc dấu phẩy khi dòng tiếp theo chưa gõ xong; nhãn "Mô phỏng, dữ liệu giả định" nằm sát "kiến thức lập trình" nên dễ đọc liền thành một câu. qa.md: chấp nhận. Nếu sửa, tách hai nhãn hoặc bỏ dấu phẩy.
- [ ] **m11 (mới, qa.md lần 3), nhịp 5, khung 43,5 s:** phụ đề "0 khoá chuyển giữa các nút cũ." số 0 của font Be Vietnam Pro đậm trông gần chữ "O" (khác số 0 của font mono trên hình "chuyển giữa nút cũ: 0"). Đọc được trong ngữ cảnh; qa.md gợi ý font tabular/gạch chéo nếu sửa sau; chủ kênh quyết định sửa hay chấp nhận.
- [ ] **Ghi nhận khác từ qa.md:** viền hộp code/trích lấn x 178–179 (viền 2 px); chữ code 32 px (< 34 px docs/04, mục mở của series); tốc độ đọc phụ đề sát giới hạn ở cụm 12 và 20 nhưng khớp lời đọc (m5); màu coral/vàng dùng với nghĩa hơi khác nhau giữa các nhịp (m7), không gây hiểu sai lớn.
- [ ] **24 fps** (ngoại lệ series Lemo, docs/04 ghi chưa xác nhận từng nền tảng): chưa thử trên nền tảng thật. Xem preview sau khi nền tảng mã hoá lại, nhất là chữ nhỏ nhất ~30 px (qa.md).
- [ ] **Chuyển cảnh có chủ ý** (thanh lăn ~0,3 s mỗi lần, ink ngoài x 180–900): quanh 9,6 · 18,1 · 26,3 · 34,5 · 44,3 · 54,2 · 65,8 · 73,5 s (điểm quét của qa.md lần 3, không phải khoảng đo chính xác; các điểm sau 18 s đã dịch theo nhịp mới). Xem bằng mắt trên máy thật.

## Thông tin chung

- **Nội bộ (không đưa lên caption):** mã tập ALG-20, tập 20/30 của series ALG (chặng 2). Pillar Thuật toán & Lập trình, hình thức explainer. Khái niệm: chia dư theo N (`hash(key) % N`) khiến gần hết khoá đổi nút khi N đổi; vòng băm (consistent hashing) chỉ chuyển khoảng 1/(N+1) khoá (N = số nút cũ trước khi thêm), chỉ sang nút mới (khi thêm nút); virtual node (nhiều điểm trên vòng cho mỗi nút) để cân tải, đổi lại phải lưu nhiều điểm hơn. **Mọi số liệu 7955/10000 (79,5%), 2049/10000 (20,5%), 5980, 99,0%, 0,9%, 1,81, 1,10, 19,1%–20,7% là kết quả MÔ PHỎNG trên dữ liệu giả định** (10.000 khoá `key-0`..`key-9999`, nút A đến E, 4 → 5 nút, vòng 100 điểm/nút) từ `research/code/snippet.py` và `consistent_hash_demo.py` (Python 3.9.6, SHA-256, tất định), **không phải benchmark hay đo trên hệ thống thật**.
- **File:** `exports/alg20-consistent-hashing-phan-phoi-du-lieu.vi.mp4` (tên theo qa.md; không theo quy ước `<id>.<lang>.<platform|all>.mp4` của docs/04, publisher-prep chưa mở thư mục `exports/` để liệt kê và **chưa tính md5**). Số đo theo qa.md lần 3 (đo lại thật, bản dựng lại 2026-12-07): h264 yuv420p 1080×1920, **24 fps** (1875 khung = **78,125 s**; AAC 78,10 s; ≤ 100 s), AAC 48 kHz stereo, video ~1,36 Mbps, loudness **−14,1 LUFS**, LRA 2,2 LU, true peak **−2,4 dBTP** (≤ −1,5 đạt; 1,2 s đầu −2,8 dBTP, không clip). Lời đọc (`vo.json total`) 76,94 s.
- **SRT:** `exports/subtitles_vi.srt` (31 cụm kể cả câu outro; ≤ 2 dòng × 30 ký tự theo qa.md lần 3, ghép lại khớp lời đọc trong `vo.json`; đã đếm lại 31 cụm trong file; **không tự đếm lại từng ký tự**). Cụm 1 viết "cache". Phụ đề đã burn vào hình từ 0 s. Số viết bằng chữ số. Cụm đầu mỗi nhịp bắt đầu 9,66 · 18,12 · 26,42 · 34,80 · 44,78 · 54,76 · 66,58 · 74,14 s; cụm cuối 74,14–77,54 s theo srt.
- **Giọng:** VieNeu-TTS, giọng Hải Đăng, chạy local. Giấy phép chỉ dựa trên xác nhận của người dùng ngày 2026-11-27 (mục mở của dự án). Font, sample CC0, foley: `assets/LICENSES.md`, qa.md lần 1 kết luận đạt.
- **Style:** Lemo-Opuscar (`risograph` theo script; storyboard/`film.js` là nguồn chính thức, publisher-prep không đối chiếu lại).
- **Nhãn AI** (theo `series/tech-shorts/publish-notes.md` và docs/04): Facebook Reels **bật** khai báo AI (giọng TTS). TikTok **bật** nhãn AI-generated cho tới khi xác minh được quy định (docs/04: chưa xác minh điều kiện bắt buộc). YouTube Shorts không bắt buộc với hoạt hình đồ hoạ, vẫn giữ dòng TTS trong mô tả và trả lời trung thực nếu Studio hỏi. Trên video đã có nhãn "Giọng đọc tạo bằng TTS (AI)" ở outro. Publisher-prep không xác minh lại chính sách nền tảng; người đăng kiểm giao diện lúc đăng.
- **Giới hạn ký tự từng nền tảng:** `docs/04` ghi **chưa xác minh**. Publisher-prep không có công cụ chạy lệnh nên **đếm tay** (± vài chục ký tự, đếm cả dấu cách và dòng trống): TikTok ≈ 950, Facebook ≈ 1.150, mô tả YouTube ≈ 2.200. Chưa chạy bộ đếm tự động. Nếu nền tảng báo vượt, áp quy tắc cắt bên dưới.
- **Lịch đăng:** con người chọn, giờ Việt Nam. Theo lịch xoay vòng (§9 backlog; publisher-prep chưa mở lại §9) ALG đăng **thứ 2**. Agent không lên lịch, không đăng.
- **Chân mô tả bắt buộc**, nguyên văn trên cả ba nền tảng. Đây không phải tập EXP nên **không** thêm dòng "tình huống giả định" của EXP (nhãn "mô phỏng, dữ liệu giả định" đã có trên hình và trong caption). Không dùng dòng "làng hư cấu".

```text
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- **Khi phải cắt vì giới hạn ký tự:** cắt đoạn diễn giải (virtual node, nhịp 7) và nguồn phụ (S3) trước; **không** cắt cụm "mô phỏng, dữ liệu giả định", "không phải benchmark hay đo trên hệ thống thật", "N là số nút cũ", "kỳ vọng chứ không đảm bảo", "khoảng". Luôn giữ ít nhất **một link hạng A (S1 hoặc S2)** và dòng chân mô tả.
- **Hashtag:** 5–6 thẻ, không dấu, chữ thường; riêng `#Shorts` viết hoa. Chưa có hashtag kênh (tên kênh chưa chốt), không tự đặt. Bộ thẻ dùng: `#consistenthashing #thuattoan #laptrinh #python #systemdesign` (5 thẻ), YouTube thêm `#Shorts` (6 thẻ). Không dùng thẻ mã tập.
- **Số và tên:** số bằng chữ số, khớp phụ đề (4 → 5 nút, 10.000 khoá, 7955/10000, 2049/10000, 79,5%, 20,5%, 1/(N+1), 99,0%, 0,9%, 1,81, 1,10, 100 điểm). Tên ngoài video không đưa thêm: chỉ **Azure** (tên có trong VO nhịp 2 và trích dẫn trên hình, nguồn S1) và Python 3.9.6 (nhãn "chạy thử Python 3.9.6" trên hình). **Không** nêu tên hệ thống hay công ty thương mại nào khác (Redis, Cassandra, DynamoDB, Memcached, CDN…); S4 (bài báo Dynamo 2007) có trong `sources.md` nhưng video không nhắc tên nên caption cũng không đưa. "shard" có trong VO nhịp 2 (trích Azure); caption chỉ dùng trong ngữ cảnh trích dẫn Azure ở mô tả YouTube. Không thêm benchmark, độ trễ, số vnode "chuẩn", số giây ngoài `output.txt`.
- **Không dùng mã tập ALG-20 trong tiêu đề hay caption.**
- **Ảnh bìa:** `exports/poster.jpg` = **khung t = 3 s** (qa.md lần 2 M3 đã sửa; fact-check delta lần 2 đã đối chiếu chữ; qa.md lần 3 có xem poster, tâm x=540 đạt). Có tiêu đề "Consistent Hashing giúp phân phối dữ liệu ra sao?", hai thanh 7955/10000 (79,5%) và 2049/10000 (20,5%), chú giải "khoá đổi nút"/"khoá giữ nguyên", nhãn "Mô phỏng, dữ liệu giả định: 10.000 khoá, 4 → 5 nút, vòng 100 điểm/nút", "chạy thử Python 3.9.6", phụ đề "Chia dư theo N thì khoảng 80% khoá phải đổi nút." (theo qa.md và fact-check; publisher-prep không mở lại ảnh). Không tự cắt/xuất poster ở bước này; người đăng xem lại poster trước khi chọn bìa.

### Nguồn

ID và URL lấy từ `research/sources.md` của tập này. Publisher-prep không có công cụ web nên **chưa kiểm link**. Theo `sources.md`, mọi nguồn đã được researcher mở lại ngày 2026-12-06; theo `fact-check.md`, fact-checker tự mở lại S1 đến S4 và chạy lại code cùng ngày. Người đăng mở lại link trước khi dán (S1 là tài liệu sống, có thể đã đổi).

| ID | Hạng | Nguồn / URL | Hỗ trợ |
|---|---|---|---|
| S1 | A | Microsoft Azure Architecture Center, Sharding pattern — https://learn.microsoft.com/en-us/azure/architecture/patterns/sharding | Với `hash(key) mod N`, "adding or removing a shard reassigns most keys and triggers large-scale data migration" (đúng nguyên văn trích trên hình). Hỗ trợ nhịp 2 |
| S2 | A | Karger, Lehman, Leighton, Panigrahy, Levine, Lewin, "Consistent Hashing and Random Trees…", STOC '97 — https://www.cs.princeton.edu/courses/archive/fall09/cos518/papers/chash.pdf | "almost every item would be hashed to a new location" khi range đổi; §4.2 "No items move between old buckets"; Thm 4.4 kỳ vọng tỉ lệ giữ chỗ → trung bình 1/(N+1) khoá đổi khi thêm 1 nút. Bài báo dùng đoạn [0,1], **không** dùng chữ "circle/clockwise": không gán hình vòng/kim đồng hồ cho Karger |
| S3 | A | Stoica, Morris, Karger, Kaashoek, Balakrishnan, "Chord: A Scalable Peer-to-peer Lookup Service for Internet Applications", SIGCOMM 2001 — https://pdos.csail.mit.edu/papers/chord:sigcomm01/chord_sigcomm.pdf | "successor(k) is the first node clockwise from k"; khi nút gia nhập/rời chỉ O(1/N) khoá đổi chỗ, "only to or from the joining or leaving node"; virtual node giảm lệch tải (S3 dùng N = số nút sau khi thêm, tương đương) |
| S4 | A | DeCandia et al., "Dynamo: Amazon's Highly Available Key-value Store", SOSP 2007 — https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf | Vòng, đi theo chiều kim đồng hồ, tải lệch khi mỗi nút một điểm, virtual node. **Không đưa vào caption** (video không nhắc Dynamo; tránh bị đọc nhầm là DynamoDB) |
| E1 | A (tự chạy) | `research/code/consistent_hash_demo.py` + `snippet.py`, `output.txt`, `snippet_output.txt` (Python 3.9.6, `python3 -I`) | 7955/10000 và 2049/10000; 5980 khoá chuyển giữa nút cũ; 0 khoá sang nút cũ trên vòng; 99,0% vs 0,9% (N = 99 → 100); lệch tải 1,81/0,30 (1 điểm) và 1,10/0,88 (100 điểm); 19,1%–20,7% trên 20 bộ khoá. Fact-checker tự chạy lại, khớp. Không có URL |

Caption dùng S2 (link hạng A bắt buộc, vế 1/(N+1)) và S1 (vế Azure/mod N) ở Facebook và YouTube; TikTok chỉ S2 (ngắn). S3 chỉ ở mô tả YouTube. S4 không dùng. Không có nguồn cho việc hệ thống thật nào dùng consistent hashing (`sources.md` mục "Không tìm được nguồn"), nên caption không nói.

### Bám fact-check

- **1/(N+1), N = số nút cũ:** luôn viết "1/(N+1)" kèm "N là số nút cũ" (N = 4 → 20%). **KHÔNG viết** "1/N" (lỗi M1 đã sửa, ra 25% ở N = 4), "luôn đúng 1/(N+1)", "đảm bảo". Luôn kèm "kỳ vọng chứ không đảm bảo" (mô phỏng dao động 14,5%–27,7% tuỳ số điểm/nút; 19,1%–20,7% trên 20 bộ khoá ở 100 điểm).
- **Số là mô phỏng:** 7955/10000 (79,5%) và 2049/10000 (20,5%) chỉ đúng với dữ liệu giả định (10.000 khoá, 4 → 5 nút, vòng 100 điểm/nút). **KHÔNG viết** "benchmark", "đo trên hệ thống thật", "hệ thống X giảm 80% xuống 20%". "Khoảng 20%" chỉ đúng với 100 điểm/nút (1 điểm/nút ~27,7%, 10 điểm ~14,5% theo `output.txt`, không đưa lên caption).
- **80% là suy luận toán:** N/(N+1) = 80% khi N = 4 là suy ra toán, khớp 79,5% đo, không phải trích nguồn. **KHÔNG viết** "theo Karger/Azure, 80%".
- **Chỉ sang nút mới:** đúng khi **thêm** nút (S3 Thm 1: "only to or from the joining or leaving node"). Giữ ngữ cảnh "khi thêm nút". **KHÔNG viết** "consistent hashing không bao giờ di chuyển dữ liệu giữa nút cũ" ngoài ngữ cảnh mô phỏng/khi thêm nút.
- **Vòng/kim đồng hồ:** gắn S3 (và S4), **không** gán cho Karger 1997.
- **Azure:** chỉ trích đúng "adding or removing a shard reassigns most keys" (S1); **KHÔNG viết** Azure dùng consistent hashing hay khuyến nghị sản phẩm nào.
- **Virtual node:** "mỗi nút nhiều điểm trên vòng"; 100 là tham số của demo, **KHÔNG viết** "100 vnode là chuẩn". Cái giá chỉ nói "phải lưu nhiều điểm hơn" (400 điểm thay vì 4); **KHÔNG viết** số byte, bộ nhớ, độ trễ.
- **Phạm vi:** **KHÔNG viết** hệ thống thương mại nào dùng gì (kể cả Redis Cluster, Cassandra, DynamoDB), hot key, benchmark, lịch sử/nguồn gốc ngoài S2, "luôn đúng".
- Hình nhịp 2 (hàng 20 ô, h = 0..19) và hình "minh hoạ: 1 điểm/nút" ở nhịp 4 là minh hoạ khái niệm, không phải số đo; caption không trích số từ hai hình này.
- Script không có OPINION/EXPERIENCE. Caption không thêm ý kiến; nếu buộc phải thêm, câu đó mở bằng "Theo mình".

## TikTok

Caption vi:

```text
Cụm cache 4 nút, thêm nút thứ 5: chia dư theo N thì khoảng 80% khoá phải đổi nút, vòng băm (consistent hashing) chỉ khoảng 20%. Đây là mô phỏng dữ liệu giả định (10.000 khoá, 4 → 5 nút, vòng 100 điểm/nút): 7955/10000 (79,5%) so với 2049/10000 (20,5%), không phải benchmark hay đo trên hệ thống thật.

Tỉ lệ khoảng 1/(N+1), với N là số nút cũ; đó là kỳ vọng chứ không đảm bảo. Khi thêm nút, khoá chỉ chuyển sang nút mới. Nếu mỗi nút chỉ 1 điểm trên vòng, tải bị lệch (nút nặng nhất gấp 1,81 lần trung bình); virtual node với 100 điểm/nút còn 1,10, đổi lại phải lưu nhiều điểm hơn.

Nguồn hạng A: https://www.cs.princeton.edu/courses/archive/fall09/cos518/papers/chash.pdf (Karger và cộng sự, Consistent Hashing)

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#consistenthashing #thuattoan #laptrinh #python #systemdesign
```

Độ dài ước (đếm tay) ≈ 950 ký tự. Bật nhãn AI-generated. Bản en tạm dừng.

## YouTube Shorts

Tiêu đề: **Consistent Hashing giúp phân phối dữ liệu ra sao?** (49 ký tự, đếm tay)

Biến thể (< 100 ký tự):
- **Consistent Hashing giúp phân phối dữ liệu ra sao? (mô phỏng)** (≈ 62 ký tự)
- **Chia dư đổi ~80% khoá, vòng băm ~20%: Consistent Hashing (mô phỏng)** (≈ 69 ký tự)

Mô tả vi:

```text
Cụm cache 4 nút, thêm nút thứ 5: chia dư theo N thì khoảng 80% khoá phải đổi nút, vòng băm (consistent hashing) chỉ khoảng 20%. Video giải thích vì sao, bằng một mô phỏng dữ liệu giả định.

Mô phỏng (10.000 khoá giả định, 4 → 5 nút, vòng 100 điểm/nút, code Python chạy thật): chia dư đổi 7955/10000 khoá (79,5%), vòng băm đổi 2049/10000 (20,5%), không phải benchmark hay đo trên hệ thống thật. Trong 7955 khoá đó, 5980 khoá chỉ xáo giữa các nút cũ, không sang nút mới: với cache, bản sao đó nằm ở nút không còn được tra tới.

Vòng băm: coi không gian băm là một vòng tròn, mỗi nút có vị trí trên vòng, khoá băm ra một vị trí rồi đi theo chiều kim đồng hồ tới nút đầu tiên. Khi thêm nút E, chỉ khoá đi theo chiều kim đồng hồ gặp điểm của E đầu tiên mới đổi chủ, và đều sang E; trong mô phỏng có 0 khoá chuyển giữa các nút cũ.

Tỉ lệ khoá phải chuyển khoảng 1/(N+1), với N là số nút cũ (N = 4 → 20%). Đó là kỳ vọng chứ không đảm bảo: 20 bộ khoá giả định cho 19,1%–20,7%. Từ 99 lên 100 nút, mô phỏng cho chia dư đổi 99,0% khoá, vòng chỉ 0,9%.

Nếu mỗi nút chỉ một điểm trên vòng, tải bị lệch: nút nặng nhất gấp 1,81 lần trung bình. Virtual node (mỗi nút có nhiều điểm trên vòng) với 100 điểm/nút còn 1,10; đổi lại phải lưu nhiều điểm hơn (400 điểm thay vì 4). 100 điểm là tham số của mô phỏng, không phải con số chuẩn.

Nguồn:
- Karger và cộng sự, Consistent Hashing and Random Trees (STOC 1997), kỳ vọng tỉ lệ khoá đổi chỗ: https://www.cs.princeton.edu/courses/archive/fall09/cos518/papers/chash.pdf
- Microsoft Azure Architecture Center, Sharding pattern ("adding or removing a shard reassigns most keys" khi dùng hash(key) mod N): https://learn.microsoft.com/en-us/azure/architecture/patterns/sharding
- Stoica và cộng sự, Chord (SIGCOMM 2001), nút đầu tiên theo chiều kim đồng hồ, virtual node: https://pdos.csail.mit.edu/papers/chord:sigcomm01/chord_sigcomm.pdf
Các con số 7955, 2049, 5980, 99,0%, 0,9%, 1,81, 1,10 đến từ code Python 3.9.6 chạy thật trên dữ liệu giả định.

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#consistenthashing #thuattoan #laptrinh #python #systemdesign #Shorts
```

Độ dài ước (đếm tay) ≈ 2.200 ký tự. Phụ đề đã burn vào hình. Chỉ upload `subtitles_vi.srt` làm phụ đề rời nếu cần, và xem preview để tránh hai lớp phụ đề chồng nhau. Khai báo giọng tổng hợp trung thực nếu Studio hỏi. Bản en tạm dừng.

## Facebook Reels

Caption vi:

```text
Cụm cache 4 nút, thêm nút thứ 5: chia dư theo N thì khoảng 80% khoá phải đổi nút, vòng băm (consistent hashing) chỉ khoảng 20%. Đây là mô phỏng dữ liệu giả định (10.000 khoá, 4 → 5 nút, vòng 100 điểm/nút): 7955/10000 (79,5%) so với 2049/10000 (20,5%), không phải benchmark hay đo trên hệ thống thật.

Tỉ lệ khoảng 1/(N+1), với N là số nút cũ; đó là kỳ vọng chứ không đảm bảo. Khi thêm nút, khoá chỉ chuyển sang nút mới. Nếu mỗi nút chỉ 1 điểm trên vòng, tải bị lệch (nút nặng nhất gấp 1,81 lần trung bình); virtual node với 100 điểm/nút còn 1,10, đổi lại phải lưu nhiều điểm hơn.

Nguồn hạng A:
- https://www.cs.princeton.edu/courses/archive/fall09/cos518/papers/chash.pdf (Karger và cộng sự, Consistent Hashing)
- https://learn.microsoft.com/en-us/azure/architecture/patterns/sharding (Azure, Sharding pattern: mod N gán lại hầu hết khoá)

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#consistenthashing #thuattoan #laptrinh #python #systemdesign
```

Độ dài ước (đếm tay) ≈ 1.150 ký tự. Bật công cụ khai báo AI khi đăng. Bản en tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Bạn đã từng thêm hoặc bớt một nút trong hệ thống của mình chưa, và cách chia dữ liệu đó có buộc phải chuyển nhiều khoá không?** (Cố ý không hỏi về tốc độ hay benchmark, tránh kéo bình luận sang so sánh hiệu năng hoặc tên sản phẩm.)

Nội dung ghim:

> Tóm tắt: chia dư theo N khiến khoảng 80% khoá đổi nút khi thêm nút thứ 5 vào 4 nút; vòng băm chỉ khoảng 20%. Hai số này (7955/10000 và 2049/10000) là mô phỏng trên dữ liệu giả định (10.000 khoá, vòng 100 điểm/nút), không phải benchmark hay đo trên hệ thống thật. Tỉ lệ khoảng 1/(N+1), với N là số nút cũ, là kỳ vọng chứ không đảm bảo. Virtual node giúp cân tải, đổi lại phải lưu nhiều điểm hơn. Nguồn A: https://www.cs.princeton.edu/courses/archive/fall09/cos518/papers/chash.pdf

Khi trả lời comment:
- Giữ đúng "mô phỏng, dữ liệu giả định": 7955/10000 và 2049/10000 chỉ đúng với 10.000 khoá giả định, 4 → 5 nút, 100 điểm/nút; không phải benchmark.
- Nếu có người hỏi "sao 1/(N+1) chứ không phải 1/N?": N trong video là số nút **cũ** (N = 4 → 20%). Nguồn S3 dùng N là số nút **sau** khi thêm nên viết O(1/N); hai cách tương đương. Đây là kỳ vọng, không đảm bảo (mô phỏng 14,5%–27,7% tuỳ số điểm/nút).
- Nếu có người hỏi "hệ thống X/DB Y có dùng consistent hashing không?": video và `sources.md` không có nguồn cho việc này; không khẳng định, nên dẫn họ tới tài liệu chính thức của sản phẩm đó.
- Nếu có người hỏi "số vnode nên chọn bao nhiêu?": video không nêu số chuẩn; 100 chỉ là tham số của mô phỏng. Không khẳng định số "chuẩn".
- Nếu có người hỏi "bớt nút thì sao?": S3 Thm 1 nói chỉ khoá của nút rời phải chuyển; video chỉ nói trường hợp thêm nút.
- Nếu có người hỏi về hot key, độ trễ tra cứu, chi phí di chuyển dữ liệu thực tế: video không đề cập, `sources.md` không có số để dẫn; không trả lời bằng số.
- Nếu có người kể sự cố hay tên công ty: không trích tên công ty hay dữ liệu nội bộ.

## Gợi ý tập tiếp theo

- **Tập kế tiếp cùng series ALG:** **"Greedy: chọn tốt nhất hiện tại có luôn đúng?"** (nội bộ: ALG-21, chặng 3; tên lấy từ `backlog/ke_hoach_210_video_cong_nghe.md`; publisher-prep chưa kiểm thư mục tập 21 đã có chưa). Mạch nối: từ bài toán phân phối khoá sang nhóm tập "tư duy thuật toán nâng cao".
- **Lịch xoay vòng (§9 backlog):** ALG đăng thứ 2 nên video kế tiếp theo vòng là SYS ngày thứ 3. Publisher-prep chưa mở lại §9 nên không chỉ rõ tập SYS nào; thứ tự đăng do con người chọn.
- Không hứa ngày phát hành trong caption.

## Việc con người làm trước khi đăng

1. Nghe hết checklist ở trên, **ưu tiên**: nhịp 6 ("một phần ên cộng một", "N là số nút cũ", "kỳ vọng chứ không đảm bảo", 99,0%, 0,9%; 44,78–54,46 s), nhịp 1 (80%, 20%, "cache" đọc tiếng Anh, "mô phỏng, dữ liệu giả định"; 0,00–9,36 s), nhịp 2 (Azure, shard; 9,66–17,82 s), nhịp 3 (5980, "cache"; 18,12–26,12 s), nhịp 5 (2049, "không khoá"; 34,80–44,48 s), nhịp 7 (1,81, 1,10, virtual node; 54,76–66,28 s), nhịp 8 ("chỉ sang nút mới"; 66,58–73,54 s), ba khoảng lặng (34,49–34,89 · 44,35–44,84 · 54,43–54,81 s), ngắt nhịp và nhạc có lấn lời không. Đánh dấu từng mục `ear?` trong `pronunciation.tsv` thành `ok` hoặc sửa. Nếu có lỗi: tạo lại nhịp đó, render và QA lại.
2. Chủ kênh quyết định m8 (chấm hiện dần 60,2–60,7 s, lệch tạm ≤ ~5,5 px), m9 (dấu ";" thừa dòng "N = số nút cũ (N = 4 → 20%);", nhịp 6, khung 47 s và 54,2 s), m10 (dấu phẩy thừa và nhãn "Mô phỏng…" sát "kiến thức lập trình", nhịp 8, ~70 s), m11 (số 0 phụ đề giống chữ "O", nhịp 5, 43,5 s): sửa hay chấp nhận. m9 và m10 chỉ là dấu câu; nếu sửa thì dựng lại và QA lại các khung đó.
3. Xem bằng mắt: poster = khung t = 3 s (hai thanh 79,5% và 20,5%, nhãn giả định đủ); chữ "1/(N+1)" và "N = số nút cũ" ở nhịp 6 và 8 (không còn "1/N"); nhãn "mô phỏng, dữ liệu giả định" có ở mọi nhịp 1 đến 8 (qa.md: không khung nào thiếu); nhãn "minh hoạ, không phải số đo: h = 0..19" ở nhịp 2 và "minh hoạ: 1 điểm/nút" ở nhịp 4; chuyển cảnh nhịp 4 → 5 (~34,5 s) và 6 → 7 (~54,2 s).
4. Nếu sửa bất kỳ chữ trên hình hay lời đọc: chạy lại build, QA lại các frame bị ảnh hưởng; đổi chữ có nghĩa thì cần fact-check delta.
5. Cho fact-checker đọc nhanh caption/mô tả/ghim trên cả ba nền tảng (chưa được đọc làm văn bản đăng bài). Đối chiếu mục "Bám fact-check": không có "1/N", "benchmark", "đo trên hệ thống thật", tên hệ thống thương mại, "100 vnode là chuẩn".
6. Người điều phối: `status.yaml` đang `stage: qa`, hai gate passed; còn `languages: [vi, en]` trong khi bản en tạm dừng. Mục "Sửa sau FAIL" cuối `script.vi.md` còn ghi "gate vẫn chưa passed", "chưa đo thật", ước 82–92 s so với đo thật 76,94 s (VO) / 78,125 s (phim); `pronunciation.tsv` vẫn ghi "Chưa nghe thử". **Giữ `stage` ở `qa`, chưa chuyển `publish-ready`, cho tới khi bước 1 (nghe `ear?`) và bước 7 (xem bản nháp trên nền tảng) xong.** Không tự điền `published`.
7. Đăng bản nháp/riêng tư trên ba app để xem preview: 24 fps sau khi nền tảng mã hoá lại (chữ nhỏ nhất ~30 px còn đọc rõ không); nút UI bên phải so với nhãn và phụ đề; thanh lăn chuyển cảnh.
8. Bật nhãn AI: Facebook Reels bật khai báo AI, TikTok bật AI-generated, YouTube trả lời trung thực nếu Studio hỏi. Giữ nguyên dòng chân mô tả (TTS) và link hạng A trên mỗi caption. Kiểm giới hạn ký tự từng nền tảng (docs/04 ghi chưa xác minh; số trong file này là đếm tay); nếu vượt thì cắt theo quy tắc ở "Thông tin chung".
9. Mở lại các link S1, S2, S3 trước khi dán; publisher-prep chưa kiểm link.
10. Chọn bìa: `poster.jpg` (khung t = 3 s) hoặc khung khác ở 0–3 s; xem crop từng nền tảng.
11. Xác nhận giấy phép VieNeu-TTS (mục mở của dự án; hiện chỉ dựa trên xác nhận ngày 2026-11-27).
12. Chọn lịch đăng (ALG vào thứ 2). Con người tự đăng. Đăng xong mới ghi URL vào `status.yaml` và chuyển stage. Agent không publish.
