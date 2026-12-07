# Publish — 2026-083-alg16-lru-cache-xoa-phan-tu-nao

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` trong `status.yaml` để trống. Chỉ có bản vi, bản en đang tạm dừng.

## Điều kiện đầu vào

- Fact-check: **passed** theo `status.yaml` và `fact-check.md`. Lần 1 failed (1 major M1 "CPython dùng khóa", 3 minor m1 đến m3); delta lần 2 (2026-12-06) passed, M1 và m1 đến m3 đã đóng. Delta chữ trên hình (lần 1 và lần 2): passed, 0 blocker, 0 major, N13 và N14 đạt, không còn "CPython" trong `film.js`/`onscreen.json`.
- QA: **passed** theo `status.yaml` và `qa.md` lần 4 (delta sau sửa M4, 2026-12-07; bản dựng lại sau khi đổi giọng đọc): không còn major/blocker. Lần 1 failed (M1 đến M3, đã sửa); lần 2 passed; lần 3 failed (M4: hộp `CacheInfo(...)` bị cắt, chưa hiện đủ); lần 4 M4 đã sửa. Minor còn mở: m8, m9, m10, m11 (xem mục Minor bên dưới). qa.md ghi điều kiện: người nghe VO trước khi đăng. **Chưa ai nghe VO bản mới**: QA chỉ kiểm âm thanh bằng số đo và kiểm hình bằng mắt; mọi mục `pronunciation.tsv` vẫn `ear?`.
- `stage` trong `status.yaml` hiện là `qa`. `languages: [vi, en]` trong khi bản en tạm dừng. Publisher-prep không sửa `status.yaml`. **Giữ `stage` ở `qa` (chưa chuyển `publish-ready`) cho tới khi con người (1) nghe xong danh sách `ear?` dưới đây và (2) xem bản nháp trên nền tảng thật** (24 fps, bitrate sẽ bị nền tảng nén lại).
- Caption/mô tả/ghim dưới đây **chưa được fact-checker đọc với tư cách văn bản đăng bài**. Chúng chỉ dùng lại câu chữ của script đã qua fact-check (kèm delta) và `research/code/output.txt`, không thêm khẳng định mới. Nên cho fact-checker đọc nhanh ba mục nền tảng trước khi đăng.
- Mốc thời gian lấy từ `assets/audio/vo.vi/vo.json` (9 nhịp + outro; lời đọc `total` 73,0 s; mốc `start` đã tính khoảng nghỉ 0,3 s giữa nhịp). Phim 74,20 s (video 74,17 s, audio 74,20 s; qa.md lần 4), đuôi hình giữ khung cuối. Cột "planned" của script không dùng (script ước ≈ 80 s + outro, đo thật lời đọc 73,0 s nên không phải áp "Thứ tự cắt").

## Điều kiện còn mở và checklist nghe tai

QA không nghe được. `pronunciation.tsv` có 24 mục, **tất cả `ear?`**. Cột ASR lấy từ `asr_diffs` trong `vo.json` bản dựng lại 2026-12-07 (Whisper chạy trên lời đọc riêng): chỉ là gợi ý nơi dễ sai, không thay cho nghe thật. Bốn thuật ngữ nay đọc tiếng Anh theo yêu cầu 2026-12-07: "Cache"/"cache", "least recently used", "lru cache" (thay cho functools.lru_cache), "all keys lru" (thay cho allkeys-lru). Nghe liền 0,00 đến 73,0 s (phim dài 74,20 s, đuôi hình giữ khung cuối), rồi xem lại một lượt tắt tiếng.

Mốc nhịp (`vo.json`, start đến start + duration): 1 = 0,00–5,76 · 2 = 6,06–12,94 · 3 = 13,24–22,68 · 4 = 22,98–32,66 · 5 = 32,96–40,00 · 6 = 40,30–48,30 · 7 = 48,60–57,08 · 8 = 57,38–62,58 · 9 = 62,88–69,60 · outro = 70,20–73,00.

- [ ] **Nhịp 1, 0,00–5,76 s: hook. Ưu tiên.** "cache" (đọc tiếng Anh, `tts` = "cache"), "ba phần tử", "ki A, B, C, D" (key). ASR lệch "cache" thành "các" (và "giả" thành "giá"). Nghe "Cache" có nhận ra là cache không (nếu thành "các" khó hiểu thì đổi `tts` và tạo lại nhịp). Câu cuối "Key A, B, C, D là ví dụ giả định." là nhãn giả định của cả tập, phải nghe rõ.
- [ ] **Nhịp 2, 6,06–12,94 s. Ưu tiên.** "eo a diu" (LRU, đọc theo chữ cái; ASR nghe thành "lru") và "least recently used" (nay đọc tiếng Anh, `tts` giữ nguyên chữ; ASR không báo lệch cụm này, chỉ lệch "tử" thành "từ"). Nghe có ra "LRU" và "least recently used" không; nếu không, đổi `tts` trong `pronunciation.tsv` rồi tạo lại nhịp. Câu "Nó hợp khi lần dùng gần đây đoán tốt lần dùng sắp tới" không bị nuốt.
- [ ] **Nhịp 3, 13,24–22,68 s.** "Thêm A, B, C. Đọc A. Thêm D." rồi "Cache đầy nên bỏ B, không phải A" ("cache" đọc tiếng Anh) và "mà đọc cũng là dùng", "C, A, D". ASR không lệch. Nghe "bỏ B" và "không phải A" tách rõ (B và A đọc theo chữ cái); thứ tự C, A, D rõ.
- [ ] **Nhịp 4, 22,98–32,66 s. Ưu tiên.** "hát mép" (hash map), "nốt" (node), "ki", "ô một" (O(1)), "trung bình". ASR chỉ lệch "ki". Nghe "trung bình ô một" có đủ chữ "trung bình" (không được nuốt, đây là hedge) và "ô một" có ra O(1) không (ghi sẵn có thể đọc "ô của một"). "Có nốt trong tay, tháo ra chỉ cần sửa hai con trỏ, không phải duyệt" nghe rõ "hai con trỏ".
- [ ] **Nhịp 5, 32,96–40,00 s.** "ghét" (get), "nốt", "mép" (map), "ki". ASR nghe "ghét" thành "get" (tức ra đúng) và "ki" thành "key". Nghe "Thêm ki đã có chỉ làm mới, không bỏ ai" không bị nuốt.
- [ ] **Nhịp 6, 40,30–48,30 s: lru cache và chuỗi gọi. Ưu tiên.** "Bản Python thuần" (chữ "thuần" phải rõ, đây là điểm sửa M1), "lru cache" (nay đọc tiếng Anh, thay cho "functools.lru_cache" đọc kiểu Việt; ASR nghe "elocache", lệch), "đích" (dict; ASR nghe "bích"), "mác xai hai" (maxsize 2), "một, hai, một, ba, hai, một", "một hít và năm mít". Lời đọc chỉ nói "lru cache", không đọc "functools"; chữ `functools.lru_cache` có trên hình. Nghe có ra "lru cache" không; nếu không thì đổi `tts` và tạo lại nhịp. **Đối chiếu hình: sáu thẻ lời gọi phải khớp lời "gọi 1, 2, 1, 3, 2, 1": miss, miss, hit, miss, miss, miss** (qa.md lần 3 và 4 xác nhận khớp; mốc ~44,8–47,5 s là của lần 2, chưa đo lại sau khi nhịp 6 ngắn đi). **Hộp `CacheInfo(hits=1, misses=5, maxsize=2, currsize=2)` gõ từ ~46,04 s, đủ chuỗi từ ~46,54 s đến ~48,17 s (~1,6 s) rồi mới trượt khi nghiêng sang nhịp 7; hai dòng "hit = lấy từ cache" / "miss = không có trong cache" hiện ~47,16 s; cụm phụ đề "1 cho 1 hit và 5 miss." 46,96–48,56 s.** Hộp lộ kết quả sớm ~0,4 s so với chữ "hit" trong VO (~47,4 s): qa.md ghi chấp nhận được, là lựa chọn nhịp. Nhãn "kết quả chạy trên Python 3.9.6" hiện từ ~45,0 s đến hết nhịp (qa.md lần 3).
- [ ] **Nhịp 7, 48,60–57,08 s: Redis. Ưu tiên.** "rê-đít" (ASR nghe "vedit"), "all keys lru" (allkeys-lru, nay đọc tiếng Anh; ASR nghe "onki ze laurel", lệch nhiều), "xấp xỉ eo a diu" (ASR nghe "xấp" thành "sắp", "eo a diu" thành "lrz"), "lấy mẫu ngẫu nhiên", "trong mẫu", "LRU thật tốn thêm bộ nhớ". Nghe "xấp xỉ" rõ (không được nuốt) và cụm "trong mẫu" rõ; nếu nghe thành "lấy mẫu ngẫu nhiên vài ki rồi bỏ ki lâu nhất chưa truy cập" mà thiếu "trong mẫu" thì nghĩa đổi.
- [ ] **Nhịp 8, 57,38–62,58 s: hai lưu ý. Ưu tiên.** "ô một là trung bình, vì dựa vào đích", "Bản tự cài này chưa an toàn khi nhiều thờ-rét cùng dùng". ASR nghe "cài" thành "cao", "rét" thành "z". Nghe "thờ-rét" (thread) và "bản tự cài" rõ: câu này giới hạn ở bản tự cài, không phải `functools.lru_cache`.
- [ ] **Nhịp 9, 62,88–69,60 s.** "eo a diu bỏ phần tử lâu chưa dùng nhất", "hát mép" (ASR nghe "hardmap"), "ghét và pút", "trung bình ô một". ASR nghe "eo a diu" thành "la diêu". Nghe "trung bình" không bị nuốt. Nhịp 7 và 9 dùng `seed: 2` (các nhịp còn lại seed 0, nhịp 1 seed 1), nên nghe kỹ giọng có đồng nhất giữa các nhịp không.
- [ ] **Outro, 70,20–73,00 s.** Đúng "Follow kênh và ấn thích để không bỏ lỡ video mới!", không có tiếng thừa. Nhãn "Giọng đọc tạo bằng TTS (AI)" hiện ở outro (qa.md: từ ~70,5 s đến hết).
- [ ] **Khoảng lặng cố ý** (silencedetect −45 dB trên mp4, qa.md lần 3 và 4; dự kiến theo vo.json 12,82–13,28 · 28,64–29,11 · 56,92–57,46): 12,85–13,28 s (trước "Thêm A, B, C"), 28,73–29,11 s (giữa nhịp 4, trước khi A nhấc lên), 56,99–57,46 s (trước "Lưu ý"). Nghe có tự nhiên hay thành chỗ "treo" không.
- [ ] **Ngắt nhịp giữa các câu và giữa các nhịp** (gap 0,3 s theo `vo.json`): nghe có bị dồn không, nhất là nhịp 3 (9,44 s với bốn câu) và nhịp 6 (nay ngắn hơn bản trước 0,88 s).
- [ ] **Nhạc không lấn lời** (chỉ kiểm bằng số đo trong qa.md, chưa ai nghe): nghe ở nhịp 1, nhịp 6 (chuỗi số) và nhịp 7. Tiếng foley không che từ.
- [ ] Các mục `ear?` còn lại trong `pronunciation.tsv` chưa nêu riêng ("ba phần tử", "nốt", "mép", "ghét", "pút", "đích", "hít/mít"): đã nằm trong các nhịp trên; khi nghe, đánh dấu từng mục `ok` hoặc ghi cách đọc mới vào `pronunciation.tsv`.

Nếu nghe thấy thiếu hoặc sai chữ hay thuật ngữ không rõ: tạo lại nhịp đó, chạy lại timing, render rồi QA lại. Không sửa phụ đề cho khớp một lời đọc sai.

### Minor và việc còn mở (không chặn, từ qa.md lần 3 và 4)

- [ ] **m11 (trước đây m4), hook 0–5,8 s và poster:** dấu mũ Ỗ/Ầ trong "CACHE: 3 CHỖ, ĐÃ ĐẦY" cách đỉnh khung ~5 px (lần 2 đo y1062 so với y1057); không chạm/chồng. Chân chữ p của "phần" cách đáy biển tiêu đề ~20 px (đạt). qa.md đề xuất tăng đệm trên khung ≥ 7 px. Xem bằng mắt; không bắt buộc sửa.
- [ ] **m8, nhịp 6, ~46,2–46,5 s:** thẻ trắng đang rơi đè thẻ "1", thẻ "2" chạm nắp thùng (check_layout: gap 5 px); chồng ngắn, nghĩa hình đúng, đã chấp nhận như ngoại lệ.
- [ ] **m9, nhịp 5, ~39 s:** thẻ C sát thẻ A ~4 px lúc làm mới; chuyển động có chủ ý, ngắn.
- [ ] **m10, nhịp 5:** chip "mới dùng" đơn lẻ lệch phải (x 703–900), không đối xứng; chủ ý nhãn đầu băng nhưng chưa ghi trong storyboard.
- [ ] **Thẻ phụ đề và chữ gõ dần ở chuyển cảnh** (qa.md m6/m7, đã chấp nhận): đổi cụm và chạm mép phòng khi nghiêng 1–4 frame; chữ gõ dở ở đầu nhịp 5 (~33,5 s) và nhịp 6 (~40,5 s) là bình thường.
- [ ] **Chưa quét từng 0,5 s:** qa.md lần 4 quét toàn phim 4 s/lần (chỉ nhịp 6 quanh 46–48,5 s xem từng khung). Xem lại toàn phim bằng mắt.
- [ ] **24 fps** (ngoại lệ series Lemo, docs/04 ghi chưa xác nhận từng nền tảng): chưa thử trên nền tảng thật. Xem preview sau khi nền tảng mã hoá lại, nhất là chữ nhỏ nhất ~30 px (qa.md).

## Thông tin chung

- **Nội bộ (không đưa lên caption):** mã tập ALG-16, tập 16/30 của series ALG. Pillar Thuật toán & Lập trình, hình thức explainer. Khái niệm: cache đầy thì LRU bỏ phần tử lâu nhất chưa được dùng; cài bằng hash map (tìm node theo key, trung bình O(1)) cộng danh sách liên kết đôi (giữ thứ tự cũ đến mới, tháo node chỉ sửa hai con trỏ). Mọi key/giá trị (A, B, C, D, 1, 2, 3) là **ví dụ giả định**; kết quả `CacheInfo(hits=1, misses=5, maxsize=2, currsize=2)` là số đếm của code chạy thật (`research/code/lru_demo.py`, Python 3.9.6), không phải benchmark.
- **File:** `exports/alg16-lru-cache-biet-xoa-phan-tu-nao.vi.mp4`. **Tên file lệch slug thư mục** (`...-lru-cache-xoa-phan-tu-nao` so với `...-lru-cache-biet-xoa-phan-tu-nao`): đã ghi nhận ở qa.md, không phải lỗi nội dung và không ảnh hưởng việc đăng; cũng không theo quy ước `<id>.<lang>.<platform|all>.mp4` của docs/04. Publisher-prep không có công cụ chạy lệnh nên **chưa tính md5** và chưa mở thư mục `exports/` để liệt kê. Số đo theo qa.md lần 4 (đo thật trên mp4 hiện tại): h264 yuv420p 1080×1920, **24 fps**, AAC 48 kHz stereo, **74,20 s** (video 74,17 s, audio 74,20 s; ≤ 100 s; lời đọc 73,0 s), loudness **−14,0 LUFS**, LRA 1,5 LU, true peak **−1,9 dBFS** (≤ −1,5 đạt nhưng sát ngưỡng, chỉ cách 0,4 dB; không clip). Bitrate video chưa có số trong qa.md; không suy từ tập khác.
- **SRT:** `exports/subtitles_vi.srt` (30 cụm kể cả câu outro; ≤ 2 dòng × 30 ký tự theo qa.md lần 4; ghép lại khớp 285/285 từ với `vo.json`; đọc trực tiếp file: 30 cụm; **không tự đếm lại từng ký tự**). Cụm 1 bắt đầu 0,00 s; cụm outro 70,20–73,60 s; cụm nhịp 6 "Với maxsize 2, gọi / 1, 2, 1, 3, 2," rồi "1 cho 1 hit và 5 miss." (46,96–48,56 s). Phụ đề đã burn vào hình từ 0 s. Số viết bằng chữ số.
- **Giọng:** VieNeu-TTS, giọng Hải Đăng, chạy local. Giấy phép chỉ dựa trên xác nhận của người dùng ngày 2026-11-27 (mục mở của dự án). Font Be Vietnam Pro, Big Shoulders Display, JetBrains Mono (OFL 1.1), sample CC0, foley tự tạo: `assets/LICENSES.md`, qa.md kết luận đạt.
- **Style:** Lemo-Opuscar `assembly-line-diagram` (băng chuyền, thùng, thợ).
- **Nhãn AI** (theo `series/tech-shorts/publish-notes.md` và docs/04): Facebook Reels **bật** khai báo AI (giọng TTS). TikTok **bật** nhãn AI-generated cho tới khi xác minh được quy định (docs/04: chưa xác minh điều kiện bắt buộc). YouTube Shorts không bắt buộc với hoạt hình đồ hoạ, vẫn giữ dòng TTS trong mô tả và trả lời trung thực nếu Studio hỏi. Trên video đã có nhãn "Giọng đọc tạo bằng TTS (AI)" ở outro. Publisher-prep không xác minh lại chính sách nền tảng; người đăng kiểm giao diện lúc đăng.
- **Giới hạn ký tự từng nền tảng:** `docs/04` ghi **chưa xác minh**. Publisher-prep không có công cụ chạy lệnh nên **đếm tay** (± vài chục ký tự, đếm cả dấu cách và dòng trống): TikTok ≈ 900, Facebook ≈ 1.050, mô tả YouTube ≈ 2.300. Nếu nền tảng báo vượt, áp quy tắc cắt bên dưới.
- **Lịch đăng:** con người chọn, giờ Việt Nam. Theo lịch xoay vòng (§9 backlog, publisher-prep chưa mở lại backlog) ALG đăng **thứ 2**. Agent không lên lịch, không đăng.
- **Chân mô tả bắt buộc**, nguyên văn trên cả ba nền tảng. Đây không phải tập EXP nên **không** thêm dòng "tình huống giả định" của EXP (nhãn "ví dụ giả định" của key đã có trên hình và trong caption). Không dùng dòng "làng hư cấu".

```text
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- **Khi phải cắt vì giới hạn ký tự:** cắt đoạn diễn giải (ví dụ A, B, C, D chi tiết; đoạn Redis) và nguồn phụ trước; **không** cắt cụm "ví dụ giả định", "O(1) là trung bình", "xấp xỉ", "chưa an toàn khi nhiều thread" (của bản tự cài). Luôn giữ **link hạng A (S1)** và dòng chân mô tả.
- **Hashtag:** 5–6 thẻ, không dấu, chữ thường; riêng `#Shorts` viết hoa. Chưa có hashtag kênh (tên kênh chưa chốt), không tự đặt. Bộ thẻ dùng: `#lrucache #cache #thuattoan #laptrinh #python` (5 thẻ), YouTube thêm `#Shorts` (6 thẻ). Không dùng thẻ mã tập.
- **Số và tên:** số bằng chữ số, khớp phụ đề (3 phần tử, maxsize 2, 1 hit và 5 miss, O(1), Python 3.9.6). Tên ngoài video không đưa thêm: chỉ Python (`functools.lru_cache`) và Redis (`allkeys-lru`), đều có trong video. Không thêm benchmark, hit-rate, số giây, hay số liệu ngoài `research/code/output.txt`.
- **Không dùng mã tập ALG-16 trong tiêu đề hay caption.**
- **Ảnh bìa:** `exports/poster.jpg` (qa.md: đúng khung hook, 1080×1920). Có tiêu đề "LRU Cache biết xóa phần tử nào?", băng 3 ô A B C đầy, D đang chờ, "CACHE: 3 CHỖ, ĐÃ ĐẦY", "Key A, B, C, D là ví dụ giả định" (theo storyboard nhịp 1; publisher-prep không mở lại ảnh). Còn m11 (dấu mũ ~5 px đỉnh khung nhãn) xuất hiện trên poster; qa.md lần 3 xác nhận poster khớp khung hook, chân p hở ~20 px. Không tự cắt/xuất poster ở bước này; người đăng xem lại poster trước khi chọn bìa.

### Nguồn

ID và URL lấy từ `research/sources.md` của tập này. Publisher-prep không có công cụ web nên **chưa kiểm link**. Theo `sources.md`, mọi nguồn đã được researcher mở ngày 2026-12-06; theo `fact-check.md`, fact-checker mở lại S1, S3, S4, S5 cùng ngày (S2 không dùng trong VO/hình nên không mở lại). Người đăng mở lại link trước khi dán.

| ID | Hạng | Nguồn / URL | Hỗ trợ |
|---|---|---|---|
| S1 | A | Python 3.15.2 Library, `functools.lru_cache` — https://docs.python.org/3/library/functools.html | Định nghĩa "LRU (least recently used)"; "hợp khi lần gọi gần đây là dự báo tốt cho lần gọi sắp tới"; `cache_info()` trả hits, misses, maxsize, currsize. Trang **không** mô tả cấu trúc bên trong của `lru_cache`, nên caption không gắn S1 cho "hash map + danh sách liên kết đôi". Trang còn nói `lru_cache` là threadsafe: caption không được nói ngược lại |
| S2 | A | Python 3.15.2 Library, `collections.OrderedDict` — https://docs.python.org/3/library/collections.html | **Không dùng** trong VO/hình/caption (chỉ ở research). Docs không nêu Big-O và không nhắc doubly linked list của OrderedDict |
| S3 | A | Python 3.15.2, Time complexity of built-in types — https://docs.python.org/3/builtins/time-complexity.html | dict get/set/delete O(1) là thời gian trung bình (giả định hàm băm đủ tốt; mọi key cùng hash thì O(n)). Hỗ trợ "O(1) trung bình" |
| S4 | A | CPython source, `Lib/functools.py`, `_lru_cache_wrapper` (bản Python thuần, nhánh main) — https://raw.githubusercontent.com/python/cpython/main/Lib/functools.py | **Bản Python thuần** dùng `cache = {}`, vòng tròn danh sách liên kết đôi, `lock = RLock()` "because linkedlist updates aren't threadsafe". CPython mặc định dùng bản C nếu có (`from _functools import _lru_cache_wrapper`); **mã C chưa ai đọc**. Nhánh `main` thay đổi theo thời gian, nên link có thể lệch dòng so với lúc kiểm |
| S5 | A | Redis docs, Key eviction — https://redis.io/docs/latest/develop/reference/eviction/ | `allkeys-lru`: "approximation of the least recently used keys… samples a small number of keys at random and then evicts the ones with the longest time since last access"; không dùng LRU thật vì "costs more memory". Docs có nêu `maxmemory-samples` (ví dụ 5, tăng 10) và pool ứng viên từ Redis 3.0: **hình/caption không nêu số mẫu hay số thùng thật** (lưới 12 thùng/4 mẫu là minh hoạ, có nhãn "số thùng chỉ để minh hoạ") |
| E1 | A (tự chạy) | `research/code/lru_demo.py` + `output.txt`; `snippet.py`, `snippet_check.py` (Python 3.9.6, `python3 -I`) | Dung lượng 3: put A, B, C, get A, put D → thứ tự cũ→mới `['C','A','D']`, bỏ B. Key có sẵn: làm mới, không bỏ ai. `lru_cache(maxsize=2)` gọi 1, 2, 1, 3, 2, 1 → miss, miss, hit, miss, miss, miss; `CacheInfo(hits=1, misses=5, maxsize=2, currsize=2)`. Fact-checker tự chạy lại, `diff` với `output.txt` rỗng. Không có URL |

Caption dùng S1 (bắt buộc, hạng A) và S5 (cho vế Redis, ở Facebook và YouTube). S3, S4 chỉ ở mô tả YouTube. Không có nguồn hạng A/B cho "tháo node chỉ sửa hai con trỏ" ngoài mã S4 và E1 (sách CLRS không đọc được, `sources.md`), nên caption không nói "theo sách".

### Bám fact-check

- **Khoá và thread-safe:** chỉ được viết "**bản Python thuần** của `lru_cache` (`Lib/functools.py`) dùng khoá (RLock) khi cập nhật danh sách". **KHÔNG viết** "CPython dùng khoá" hay "lru_cache dùng khoá" chung chung (CPython mặc định dùng bản C nếu có, chưa đọc mã C; đây là lỗi M1 đã sửa). **KHÔNG viết** "`lru_cache` không an toàn khi nhiều thread" (S1 nói threadsafe). "Chưa an toàn khi nhiều thread" chỉ áp cho **bản tự cài trong video** (không có khoá, E1).
- **Redis:** chỉ "xấp xỉ LRU": lấy mẫu ngẫu nhiên vài key, bỏ key lâu nhất chưa truy cập **trong mẫu**, vì LRU thật tốn thêm bộ nhớ (S5). **KHÔNG viết** số mẫu (5, 10), số thùng, chính sách mặc định, hiệu năng, hay "Redis luôn dùng LRU". Không nói "Redis bỏ key lâu nhất" không kèm "trong mẫu".
- **O(1) là trung bình:** luôn kèm "trung bình" (dict average-case, S3). **KHÔNG viết** "luôn O(1)", "O(1) đảm bảo".
- **Kết quả chạy:** `hits=1, misses=5` là kết quả chạy trên **Python 3.9.6** với chuỗi 1, 2, 1, 3, 2, 1; docs trên video là Python 3.15.2. Hành vi LRU như nhau, nhưng đừng gắn "3.9.6" thành hành vi riêng của một phiên bản.
- **Ví dụ giả định:** key A, B, C, D và dung lượng 3 là giả định; kết quả đến từ code chạy thật (E1). **KHÔNG viết** "OrderedDict là dict + linked list", "LRU luôn tốt", lịch sử/nguồn gốc LRU, benchmark, hit-rate, "scan pollution", tên công ty/sản phẩm ngoài Python và Redis.
- "Tháo node chỉ cần sửa hai con trỏ" có điều kiện "có node trong tay" (map trỏ thẳng tới node). Nếu viết câu này phải giữ điều kiện đó.
- Sơ đồ trên hình có head/tail giả (sentinel) giống `snippet.py`; bản `functools.py` dùng một `root` vòng tròn. Không viết "bản trong video giống hệt `functools`".
- Script không có OPINION/EXPERIENCE. Caption không thêm ý kiến; nếu buộc phải thêm, câu đó mở bằng "Theo mình".

## TikTok

Caption vi:

```text
Cache đầy thì bỏ phần tử nào? LRU bỏ phần tử lâu nhất chưa được dùng. Ví dụ giả định, dung lượng 3: thêm A, B, C, đọc A, thêm D thì bị bỏ là B chứ không phải A, vì A vừa được đọc.

Cài nhanh bằng hash map (tìm node theo key, trung bình O(1)) cộng danh sách liên kết đôi giữ thứ tự cũ đến mới; có node trong tay thì tháo ra chỉ cần sửa hai con trỏ. O(1) ở đây là trung bình. Bản tự cài trong video chưa an toàn khi nhiều thread cùng dùng.

Redis allkeys-lru chỉ xấp xỉ LRU: lấy mẫu ngẫu nhiên vài key rồi bỏ key lâu nhất chưa truy cập trong mẫu.

Nguồn hạng A: https://docs.python.org/3/library/functools.html (functools.lru_cache, định nghĩa LRU)

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#lrucache #cache #thuattoan #laptrinh #python
```

Độ dài ước (đếm tay) ≈ 900 ký tự. Bật nhãn AI-generated. Bản en tạm dừng.

## YouTube Shorts

Tiêu đề: **LRU Cache biết xóa phần tử nào?** (31 ký tự, đếm tay)

Biến thể (< 100 ký tự):
- **LRU Cache biết xóa phần tử nào? (ví dụ giả định)** (50 ký tự)
- **Cache đầy thì bỏ phần tử nào? LRU hoạt động ra sao** (52 ký tự)

Mô tả vi:

```text
Cache chỉ chứa được 3 phần tử và đã đầy, phần tử mới đến thì bỏ cái nào? Video giải thích LRU (least recently used) bỏ phần tử lâu nhất chưa được dùng, cách cài bằng hash map và danh sách liên kết đôi, và những giới hạn cần nhớ.

Ví dụ giả định (key A, B, C, D, dung lượng 3): thêm A, B, C, đọc A, thêm D thì bị bỏ là B, không phải A, vì A vừa được đọc và đọc cũng là dùng. Thứ tự cũ đến mới lúc này là C, A, D.

Cách cài nhanh: hash map tìm node theo key, trung bình O(1); danh sách liên kết đôi giữ thứ tự cũ đến mới. Khi đã có node trong tay, tháo ra chỉ cần sửa hai con trỏ, không phải duyệt. Mỗi lần get thì đưa node về phía mới nhất; khi đầy thì bỏ node phía cũ nhất và xóa key khỏi map; thêm key đã có chỉ làm mới, không bỏ ai.

Trong Python: bản Python thuần của functools.lru_cache cũng dùng dict và danh sách liên kết đôi. Với maxsize 2, gọi 1, 2, 1, 3, 2, 1 cho 1 hit và 5 miss (kết quả chạy trên Python 3.9.6).

Redis allkeys-lru chỉ xấp xỉ LRU: lấy mẫu ngẫu nhiên vài key rồi bỏ key lâu nhất chưa truy cập trong mẫu, vì LRU thật tốn thêm bộ nhớ. Số thùng trên hình chỉ để minh hoạ.

Lưu ý: O(1) là trung bình, vì dựa vào dict. Bản tự cài trong video chưa an toàn khi nhiều thread cùng dùng. Bản Python thuần của lru_cache dùng khóa (RLock) khi cập nhật danh sách.

Nguồn:
- Python docs, functools.lru_cache (định nghĩa LRU, cache_info): https://docs.python.org/3/library/functools.html
- Python docs, độ phức tạp thời gian của dict (trung bình O(1)): https://docs.python.org/3/builtins/time-complexity.html
- Mã nguồn Lib/functools.py, bản Python thuần (dict, danh sách liên kết đôi, RLock): https://raw.githubusercontent.com/python/cpython/main/Lib/functools.py
- Redis docs, Key eviction: https://redis.io/docs/latest/develop/reference/eviction/
Số hit/miss tính bằng code Python chạy thật (Python 3.9.6); key và giá trị là ví dụ giả định.

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#lrucache #cache #thuattoan #laptrinh #python #Shorts
```

Độ dài ước (đếm tay) ≈ 2.300 ký tự. Phụ đề đã burn vào hình. Chỉ upload `subtitles_vi.srt` làm phụ đề rời nếu cần, và xem preview để tránh hai lớp phụ đề chồng nhau. Khai báo giọng tổng hợp trung thực nếu Studio hỏi. Bản en tạm dừng.

## Facebook Reels

Caption vi:

```text
Cache đầy thì bỏ phần tử nào? LRU bỏ phần tử lâu nhất chưa được dùng. Ví dụ giả định, dung lượng 3: thêm A, B, C, đọc A, thêm D thì bị bỏ là B chứ không phải A, vì A vừa được đọc.

Cài nhanh bằng hash map (tìm node theo key, trung bình O(1)) cộng danh sách liên kết đôi giữ thứ tự cũ đến mới; có node trong tay thì tháo ra chỉ cần sửa hai con trỏ. O(1) ở đây là trung bình. Bản tự cài trong video chưa an toàn khi nhiều thread cùng dùng.

Redis allkeys-lru chỉ xấp xỉ LRU: lấy mẫu ngẫu nhiên vài key rồi bỏ key lâu nhất chưa truy cập trong mẫu, vì LRU thật tốn thêm bộ nhớ.

Nguồn hạng A:
- https://docs.python.org/3/library/functools.html (functools.lru_cache, định nghĩa LRU)
- https://redis.io/docs/latest/develop/reference/eviction/ (Redis, Key eviction)

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#lrucache #cache #thuattoan #laptrinh #python
```

Độ dài ước (đếm tay) ≈ 1.050 ký tự. Bật công cụ khai báo AI khi đăng. Bản en tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Trong hệ thống bạn làm, "dùng gần đây" có đoán tốt "sắp dùng tới" không, hay có dữ liệu nào bạn muốn giữ lại dù lâu chưa được dùng?** (Cố ý không hỏi về tốc độ hay benchmark, tránh kéo bình luận sang so sánh hiệu năng.)

Nội dung ghim:

> Tóm tắt: LRU bỏ phần tử lâu nhất chưa được dùng. Ví dụ giả định, dung lượng 3: thêm A, B, C, đọc A, thêm D thì bị bỏ là B, không phải A, vì A vừa được đọc. Cài nhanh bằng hash map (tìm theo key, trung bình O(1)) cộng danh sách liên kết đôi; có node trong tay thì tháo ra chỉ cần sửa hai con trỏ. O(1) ở đây là trung bình; bản tự cài trong video chưa an toàn khi nhiều thread cùng dùng. Redis allkeys-lru chỉ xấp xỉ LRU (lấy mẫu, bỏ key lâu nhất trong mẫu). Nguồn A: https://docs.python.org/3/library/functools.html

Khi trả lời comment:
- Giữ đúng "ví dụ giả định": key A, B, C, D và dung lượng 3 là giả định. `hits=1, misses=5` là kết quả chạy thật trên Python 3.9.6 với chuỗi 1, 2, 1, 3, 2, 1, không phải benchmark.
- Nếu có người hỏi "functools.lru_cache có thread-safe không?": S1 nói threadsafe (nhưng hàm vẫn có thể bị gọi nhiều hơn một lần nếu thread khác gọi trước khi lần đầu xong). Câu "chưa an toàn" trong video chỉ nói về bản tự cài. Không khẳng định bản C dùng khoá hay cơ chế nào (chưa đọc mã C).
- Nếu có người hỏi "CPython/bản C của lru_cache có dùng danh sách liên kết đôi không?": video chỉ nói về bản Python thuần (`Lib/functools.py`). Mã C chưa được đọc; không khẳng định.
- Nếu có người hỏi "Redis lấy mấy mẫu/mặc định là gì?": video không nêu số. Docs (S5) có `maxmemory-samples` nhưng số trên hình chỉ để minh hoạ; không khẳng định mặc định, hãy dẫn link S5.
- Nếu có người hỏi "LRU với FIFO khác gì / LFU / hit-rate?": video không so sánh; `sources.md` không dùng nguồn cho các so sánh này. Chỉ trả lời trong phạm vi ví dụ (A được đọc nên ở lại).
- Nếu có người hỏi "O(1) luôn đúng không?": không. Video nói O(1) là trung bình, dựa vào dict; trường hợp xấu (mọi key cùng hash) là O(n) theo S3.
- Nếu có người hỏi "OrderedDict có làm LRU được không?": video không nói tới; `sources.md` ghi docs OrderedDict không nêu Big-O hay doubly linked list. Không khẳng định cấu trúc bên trong.
- Nếu có người kể sự cố hay tên công ty: không trích tên công ty hay dữ liệu nội bộ.

## Gợi ý tập tiếp theo

- **Tập kế tiếp cùng series ALG:** **"Vì sao nhiều database dùng B-Tree cho index?"** (nội bộ: ALG-17; thư mục `2026-084-alg17-vi-sao-database-dung-b-tree`, `stage: qa`, hai gate `passed` theo `status.yaml`; tên lấy từ `title` ở đó, publisher-prep chưa đối chiếu với `backlog/ke_hoach_210_video_cong_nghe.md`). Mạch nối: từ bộ nhớ đệm giữ dữ liệu dùng gần đây sang cấu trúc dữ liệu giúp tìm nhanh trong lưu trữ.
- **Lịch xoay vòng (§9 backlog):** ALG đăng thứ 2 nên video kế tiếp theo vòng là SYS ngày thứ 3. Publisher-prep chưa mở lại backlog nên không chỉ rõ tập SYS nào; thứ tự đăng do con người chọn.
- Không hứa ngày phát hành trong caption.

## Việc con người làm trước khi đăng

1. Nghe hết checklist ở trên, **ưu tiên**: nhịp 1 (hook, "Cache", "Key A, B, C, D là ví dụ giả định", 0,00–5,76 s), nhịp 2 (LRU, least recently used, 6,06–12,94 s), nhịp 4 ("trung bình ô một", 22,98–32,66 s), nhịp 6 ("Bản Python thuần", "lru cache", "1 hit và 5 miss", 40,30–48,30 s), nhịp 7 ("all keys lru", "xấp xỉ", "trong mẫu", 48,60–57,08 s), nhịp 8 ("bản tự cài", thread, 57,38–62,58 s), ba khoảng lặng cố ý (12,85–13,28 · 28,73–29,11 · 56,99–57,46 s), ngắt nhịp và nhạc có lấn lời không. Đánh dấu từng mục `ear?` trong `pronunciation.tsv` thành `ok` hoặc sửa. Nếu có lỗi: tạo lại nhịp đó, render và QA lại.
2. Xem bằng mắt: **sáu thẻ lời gọi nhịp 6 khớp lời "gọi 1, 2, 1, 3, 2, 1" và hit/miss (miss, miss, hit, miss, miss, miss)**; hộp `CacheInfo(hits=1, misses=5, maxsize=2, currsize=2)` hiện đủ chuỗi (~46,5–48,2 s) trước khi nghiêng sang nhịp 7; nhãn "kết quả chạy trên Python 3.9.6" đọc đủ; subline nhịp 8 ghi đúng "Bản Python thuần của lru_cache dùng khóa (RLock)…" (không có chữ "CPython"); nhãn "số thùng chỉ để minh hoạ" ở nhịp 7; minor m11 (dấu mũ ~5 px ở hook và poster), m8 (hoán đổi thùng ~46,2–46,5 s), m9, m10, chuyển cảnh ~47,5–48,5 s.
3. Nếu sửa bất kỳ chữ trên hình hay lời đọc: chạy lại build, QA lại các frame bị ảnh hưởng; đổi chữ thì cần fact-check delta.
4. Cho fact-checker đọc nhanh caption/mô tả/ghim trên cả ba nền tảng (chưa được đọc làm văn bản đăng bài). Đối chiếu mục "Bám fact-check": không có "CPython dùng khoá", "lru_cache không thread-safe", số mẫu hay số thùng của Redis, "luôn O(1)", "theo sách", benchmark/hit-rate.
5. Người điều phối: `status.yaml` đã `stage: qa`, hai gate passed; còn `languages: [vi, en]` trong khi bản en tạm dừng. Cập nhật mục "Sửa sau FAIL" cuối `script.vi.md` (còn ghi `gates.fact_check: failed`, "chưa chạy TTS", "chưa đo thật", ước ≈ 80 s so với lời đọc đo thật 73,0 s, phim 74,20 s). **Giữ `stage` ở `qa`, chưa chuyển `publish-ready`, cho tới khi bước 1 (nghe `ear?`) và bước 6 (xem bản nháp trên nền tảng) xong.** Không tự điền `published`.
6. Đăng bản nháp/riêng tư trên ba app để xem preview: 24 fps sau khi nền tảng mã hoá lại (chữ nhỏ nhất ~30 px còn đọc rõ không); nút UI bên phải so với nhãn và phụ đề; các chuyển cảnh nghiêng giữa nhịp.
7. Bật nhãn AI: Facebook Reels bật khai báo AI, TikTok bật AI-generated, YouTube trả lời trung thực nếu Studio hỏi. Giữ nguyên dòng chân mô tả (TTS) và link S1 trên mỗi caption. Kiểm giới hạn ký tự từng nền tảng (docs/04 ghi chưa xác minh; số trong file này là đếm tay); nếu vượt thì cắt theo quy tắc ở "Thông tin chung".
8. Mở lại các link S1, S3, S4, S5 trước khi dán (S4 là nhánh `main`, có thể đã đổi); publisher-prep chưa kiểm link.
9. Chọn bìa: `poster.jpg` (còn m11) hoặc khung khác ở 0–2 s; xem crop từng nền tảng.
10. Xác nhận giấy phép VieNeu-TTS (mục mở của dự án; hiện chỉ dựa trên xác nhận ngày 2026-11-27).
11. Chọn lịch đăng (ALG vào thứ 2). Con người tự đăng. Đăng xong mới ghi URL vào `status.yaml` và chuyển stage. Agent không publish.
