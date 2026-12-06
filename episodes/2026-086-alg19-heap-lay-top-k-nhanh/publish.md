# Publish — 2026-086-alg19-heap-lay-top-k-nhanh

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` trong `status.yaml` để trống. Chỉ có bản vi, bản en đang tạm dừng.

## Điều kiện đầu vào

- Fact-check: **passed** theo `status.yaml` và `fact-check.md`. Lần đầu passed (0 blocker, 0 major, 5 minor m1 đến m5, 2 nit); "Delta sau gate" đã áp m1 đến m5 vào script; hai delta chữ trên hình (video đã dựng, và lần 2): PASS, 0 blocker, 0 major, 0 minor, 2 nit (d1 thứ tự ô `88 95 91` ở nhịp 6 không phải mảng thật; d2 ~320 chấm rung nhịp 1 là trang trí).
- QA: **passed** theo `status.yaml` và `qa.md` lần 2 (delta, 2026-12-06): 0 blocker, 0 major, minor còn lại ghi ở mục dưới. Lần 1 failed (1 major M1 nhãn `heap[0]` dính viền ô vàng, đã sửa).
- **Chưa ai nghe toàn bộ âm thanh**: QA chỉ kiểm âm thanh bằng số đo; mọi mục `pronunciation.tsv` vẫn `ear?` (file ghi "Chưa nghe thử").
- `stage` trong `status.yaml` hiện là `qa`; `languages: [vi, en]` trong khi bản en tạm dừng. Publisher-prep không sửa `status.yaml`. **Giữ `stage` ở `qa` (chưa chuyển `publish-ready`) cho tới khi con người (1) nghe xong danh sách `ear?` dưới đây và (2) xem bản nháp trên nền tảng thật** (24 fps, nền tảng sẽ mã hoá lại).
- Caption/mô tả/ghim dưới đây **chưa được fact-checker đọc với tư cách văn bản đăng bài**. Chúng chỉ dùng lại câu chữ của script đã qua fact-check (kèm delta) và `research/code/output.txt`, không thêm khẳng định mới. Nên cho fact-checker đọc nhanh ba mục nền tảng trước khi đăng.
- Mốc thời gian lấy từ `assets/audio/vo.vi/vo.json` (7 nhịp + outro; `total` 75,34 s; `gap` 0,3 s) và `exports/subtitles_vi.srt`. Ước lượng 81 s và cột "planned" của script không dùng; đo thật 75,34 s (VO) nên không phải áp "Thứ tự cắt".

## Điều kiện còn mở và checklist nghe tai

QA không nghe được. `pronunciation.tsv` có 20 mục, **tất cả `ear?`** (đếm tay từ file). Cột ASR lấy từ `asr_diffs` trong `vo.json` (Whisper chạy trên lời đọc riêng): chỉ là gợi ý nơi dễ sai, không thay cho nghe thật. Nghe liền 0,00 đến 75,34 s (phim dài 76,54 s theo qa.md lần 2), rồi xem lại một lượt tắt tiếng.

Mốc nhịp (`vo.json`, start đến start + duration): 1 = 0,00–7,36 · 2 = 7,66–17,18 · 3 = 17,48–24,36 · 4 = 24,66–36,10 · 5 = 36,40–52,62 · 6 = 52,92–62,60 · 7 = 62,90–71,94 · outro = 72,54–75,34. Mốc cụm trích từ `subtitles_vi.srt`.

- [ ] **Nhịp 1, 0,00–7,36 s: hook.** "một triệu điểm số", "mười điểm cao nhất", "Không nhất thiết", và câu "Dữ liệu đều là ví dụ giả định." (nhãn giả định của cả tập, phải nghe rõ; phụ đề cụm 3 ở 5,88–7,62 s). Không lệch ASR.
- [ ] **Nhịp 2, 7,66–17,18 s. Ưu tiên.** "en lốc en" (n log n; ASR nghe "n lớp n", tức chưa ra "n log n"; cụm 5 ở 10,58–12,64 s) và "ca" cho k (ASR nghe "ca"; cụm 6 ở 12,68–14,96 s). Nghe có hiểu là "n log n" không; nếu không thì đổi `tts` trong `pronunciation.tsv` ("lốc" hay "lô-ga", xem ghi chú file) rồi tạo lại nhịp.
- [ ] **Nhịp 3, 17,48–24,36 s. Ưu tiên.** "min híp" (ASR "minhip"), "híp không" (heap[0]), "híp kiu" (heapq; cụm 9 ở 19,44–22,28 s). Nghe có ra "heap[0]" và "heapq" không; nếu chữ "híp" nghe khó hiểu thì cân nhắc giữ nguyên chữ "heap" (ghi chú file nêu khả năng này).
- [ ] **Nhịp 4, 24,66–36,10 s.** Không có lệch ASR. "híp không" lặp hai lần (cụm 12 và 14), số "tám mươi tám", "sáu mươi bốn", "chín mươi lăm", "ba mươi", "bảy mươi bảy" đọc đúng thứ tự; "bị bỏ ngay" rõ; câu "Kết quả: chín mươi lăm, chín mươi mốt, tám mươi tám" (cụm 15, 34,04–36,36 s).
- [ ] **Nhịp 5, 36,40–52,62 s. Ưu tiên cao nhất.** "log ca" (log k; ASR "lo ca"), "en lốc ca" (n log k; ASR "n lo ...") và "en lốc en" (ASR "n loc n"): nghe có phân biệt được n log **k** với n log **n** không, đây là ý chính của tập (cụm 17 ở 39,90–42,74 s, cụm 18 ở 42,78–45,30 s). Nghe "suy ra" và "tối đa" không bị nuốt (hedge). "một lần chạy thử", "một trăm nghìn điểm", "ca bằng mười", "một trăm ba mươi mốt" (cụm 19, 20 ở 45,34–50,30 s). "híp" (ASR "hiếp"). Câu "Dữ liệu tăng dần thì cả n điểm đều vào" (ASR nghe "n" thành "nơ").
- [ ] **Nhịp 6, 52,92–62,60 s. Ưu tiên.** "híp không chỉ là điểm thấp nhất trong nhóm", "không phải danh sách đã sắp xếp" (cụm 22 đến 23), "sót ca phần tử cuối" (sort k; ASR "xót cao": nghe có ra "sort k" không), "tấp-pồ" (tuple; ASR "tuất bồ"), "có thể cần bộ đếm phá hoà" (cụm 25, 59,82–62,86 s): nghe "có thể" không bị nuốt.
- [ ] **Nhịp 7, 62,90–71,94 s. Ưu tiên.** "Heap không phải lúc nào cũng thắng" (cụm 26), "Theo mình" (cụm 27, 64,62 s; là dấu OPINION phải nghe rõ), "ca gần en" (k gần n; ASR "n" cho "en", "nơi" cho "n"), "sót-tịt" (sorted(); cụm 28 ở 66,76–68,20 s), **"thường" (ASR nghe thành "cần", tức có thể bị đọc sai thành "cần đủ dùng": nghe kỹ, vì hedge "thường" là điều kiện của câu OPINION)**, "min híp cỡ ca" (cụm 30, 70,72–72,50 s).
- [ ] **Outro, 72,54–75,34 s.** Đúng "Follow kênh và ấn thích để không bỏ lỡ video mới!", không có tiếng thừa. Nhãn "Giọng đọc tạo bằng TTS (AI)" hiện ở outro.
- [ ] **Khoảng lặng** (theo qa.md lần 1; lần 2 không đo lại, chỉ ghi chuyển động cố ý): 35,99–36,46 (khe nhịp 4/5) · 47,19–47,57 (giữa cụm 19 và 20, sau "điểm ngẫu nhiên,") · 67,61–68,24 s (giữa cụm 28 "sorted() thường đủ dùng." và cụm 29 "Tóm lại"). Nghe có tự nhiên hay thành chỗ "treo" không.
- [ ] **Ngắt nhịp ở cụm ngắn** (cụm 3, 13 "64 và 95 cũng thay," 1,80 s, cụm 28 1,44 s ngắn nhất theo qa.md): nghe có bị dồn không.
- [ ] **Nhạc/foley không lấn lời** (chỉ kiểm bằng số đo, agent ghi lời hơn nhạc ~11 dB; chưa ai tách lớp nghe): nghe ở nhịp 4 (nhiều số) và nhịp 5, và stab ở đầu phim.
- [ ] Các mục `ear?` còn lại (số trần "ba", "tám", "mười", "ba mươi"…) nằm trong các nhịp trên; khi nghe, đánh dấu từng mục `ok` hoặc ghi cách đọc mới vào `pronunciation.tsv`.

Nếu nghe thấy thiếu hoặc sai chữ hay thuật ngữ không rõ: tạo lại nhịp đó, chạy lại timing, render rồi QA lại. Không sửa phụ đề cho khớp một lời đọc sai.

### Minor và việc còn mở (không chặn, từ qa.md lần 2)

Chủ kênh quyết định có sửa hay chấp nhận. Sửa chữ trên hình thì phải dựng lại, QA lại các khung bị ảnh hưởng và (nếu đổi nghĩa) fact-check delta.

- [ ] **m1 còn một phần (≈ 33,3 s, khối 4 dòng dưới nhóm):** từ đáy ô nhóm (≈1007 px) đến dòng đầu (1017 px) chỉ ≈10 px (< 12 px). Khoảng giữa các dòng 17–18 px đạt; chữ cuối cách viền TV 15 px. Đề xuất của QA: dời khối xuống ≥ 2 px nếu còn chỗ.
- [ ] **Hồi quy nhỏ (≈ 28,58 s):** 1 khung in chồng "52" lên "17" trong hiệu ứng thay số ô heap; **(≈ 30,35 s):** "88" chồng "64" khi nhóm xếp lại (91/88/64 trượt qua nhau). Mỗi lần 1–2 khung (< 0,1 s), khung ngay sau rõ. Đề xuất QA: crossfade hoặc ẩn số cũ trước khi hiện số mới nếu cần sạch tuyệt đối.
- [ ] **m3 (chấp nhận), ≈ 34,0–36,4 s:** thẻ code 14 dòng đủ từ ≈ 34,0 s; dòng `[95, 91, 88]` đầy đủ từ ≈ 35,9 s đến chuyển cảnh ≈ 36,4 s (~0,5 s, kèm dấu ✓). Người xem tắt tiếng khó đọc; kết quả lặp ở lời đọc và phụ đề.
- [ ] **m5 (ngoại lệ), ≈ 76,1 s:** vạch trắng "TV tắt" xuyên chữ outro ~0,1 s, sau khi lời outro đã đọc xong; nhãn TTS không bị ảnh hưởng.
- [ ] **m6 (chủ kênh quyết):** chữ code 27 px, nhãn nhỏ nhất 30 px (< 34 px của docs/04, mục mở của series); đã ghi trong storyboard "Căn giữa và ngoại lệ".
- [ ] **24 fps** (ngoại lệ series Lemo, docs/04 ghi chưa xác nhận từng nền tảng): chưa thử trên nền tảng thật. Xem preview sau khi nền tảng mã hoá lại, nhất là chữ 27–30 px của thẻ code.
- [ ] **Chuyển cảnh tối ~0,25 s mỗi lần và TV tắt** (qa.md: không khung nửa chữ lọt ra): xem bằng mắt trên máy thật.

## Thông tin chung

- **Nội bộ (không đưa lên caption):** mã tập ALG-19, tập 19/30 của series ALG. Pillar Thuật toán & Lập trình, hình thức explainer. Khái niệm: lấy k phần tử lớn nhất trong n phần tử khi k nhỏ bằng min-heap cỡ k, so mỗi phần tử mới với `heap[0]`; chi phí suy ra tối đa khoảng n log k so với khoảng n log n khi sắp xếp hết; heap không phải lúc nào cũng thắng. **Mọi dữ liệu là ví dụ giả định.** "1.000.000 điểm lấy 10 điểm" chỉ là tình huống minh hoạ, không đo. **131 và 100000** là kết quả **một lần chạy thử** (seed 7, Python 3.9.6, n = 100000, k = 10, dữ liệu ngẫu nhiên và dữ liệu tăng dần) từ `research/code/topk_demo.py`, `output.txt`, **không phải benchmark**. Danh sách 8 điểm `[52, 91, 17, 88, 64, 95, 30, 77]`, k = 3, đầu ra `[95, 91, 88]` từ `snippet.py`.
- **File:** `exports/alg19-heap-lay-top-k-nhanh.vi.mp4` (tên theo qa.md; không theo quy ước `<id>.<lang>.<platform|all>.mp4` của docs/04; publisher-prep chưa mở thư mục `exports/` để liệt kê và **chưa tính md5**). Số đo theo qa.md lần 2 (đo lại thật): h264 yuv420p 1080×1920, **24 fps**, AAC 48 kHz stereo, **76,54 s** (≤ 100 s), loudness **−14,1 LUFS**, LRA 1,8–2,0 LU, true peak **−2,2 dBTP** (≤ −1,5 đạt). Bitrate bản mới chưa có số trong qa.md lần 2; không ghi.
- **SRT:** `exports/subtitles_vi.srt` (31 cụm kể cả câu outro; đã đọc trực tiếp file: 31 cụm, mỗi cụm 2 dòng hoặc ít hơn; ≤ 30 ký tự/dòng theo qa.md, **không tự đếm lại từng ký tự**). Phụ đề đã burn vào hình. Số viết bằng chữ số ("1 triệu", "100000", "131"). Cụm cuối 72,54–75,94 s theo srt.
- **Giọng:** VieNeu-TTS, giọng Hải Đăng, chạy local. Giấy phép chỉ dựa trên xác nhận của người dùng ngày 2026-11-27 (mục mở của dự án). Font (Be Vietnam Pro, JetBrains Mono, OFL), sample CC0, foley tự tạo: `assets/LICENSES.md`, qa.md lần 1 kết luận đạt.
- **Style:** Lemo-Opuscar, microgame (theo storyboard).
- **Nhãn AI** (theo `series/tech-shorts/publish-notes.md` và docs/04): Facebook Reels **bật** khai báo AI (giọng TTS). TikTok **bật** nhãn AI-generated cho tới khi xác minh được quy định. YouTube Shorts không bắt buộc với hoạt hình đồ hoạ, vẫn giữ dòng TTS trong mô tả và trả lời trung thực nếu Studio hỏi. Trên video đã có nhãn "Giọng đọc tạo bằng TTS (AI)" ở outro. Publisher-prep không xác minh lại chính sách nền tảng; người đăng kiểm giao diện lúc đăng.
- **Giới hạn ký tự từng nền tảng:** `docs/04` ghi **chưa xác minh**. Publisher-prep không có Bash nên **đếm tay** (± vài chục ký tự, tính cả dấu cách và dòng trống): TikTok ≈ 950, Facebook ≈ 1.100, mô tả YouTube ≈ 1.900. Chưa chạy bộ đếm tự động. Nếu nền tảng báo vượt, áp quy tắc cắt bên dưới.
- **Lịch đăng:** con người chọn, giờ Việt Nam. Theo lịch xoay vòng (§9 backlog; publisher-prep chưa mở lại §9) ALG đăng **thứ 2**. Agent không lên lịch, không đăng.
- **Chân mô tả bắt buộc**, nguyên văn trên cả ba nền tảng. Đây không phải tập EXP nên **không** thêm dòng "tình huống giả định" của EXP (nhãn "ví dụ giả định" đã có trên hình và trong caption). Không dùng dòng "làng hư cấu".

```text
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- **Khi phải cắt vì giới hạn ký tự:** cắt đoạn diễn giải (đoạn tie-break/tuple, đoạn `heap[0]` khác danh sách đã sắp xếp) và nguồn phụ (S4) trước; **không** cắt cụm "ví dụ giả định", "một lần chạy thử", "không phải benchmark", "suy ra", "trường hợp xấu", "Theo mình", "thường". Luôn giữ ít nhất **một link hạng A (S1 hoặc S2)** và dòng chân mô tả.
- **Hashtag:** 5–6 thẻ, không dấu, chữ thường; riêng `#Shorts` viết hoa. Chưa có hashtag kênh (tên kênh chưa chốt), không tự đặt. Bộ thẻ dùng: `#heap #topk #thuattoan #laptrinh #python` (5 thẻ), YouTube thêm `#Shorts` (6 thẻ). Không dùng thẻ mã tập.
- **Số và tên:** số bằng chữ số, khớp phụ đề (1 triệu, 10 điểm, 8 điểm, k = 3, 100000, k = 10, 131, seed 7, Python 3.9.6). Tên ngoài video không đưa thêm: chỉ **Python**, `heapq`, `heap[0]`, `sorted()` (có trong VO/hình). **Không** nêu tên sản phẩm hay công ty nào (bảng xếp hạng, game, mạng xã hội, cơ sở dữ liệu…), không Python 3.14 `heappush_max`, không mẹo đảo dấu. Không thêm benchmark, thời gian chạy, ngưỡng k/n, độ phức tạp bộ nhớ.
- **Không dùng mã tập ALG-19 trong tiêu đề hay caption.**
- **Ghi chú tiêu đề ("nhanh"):** slug và tiêu đề trên hình là "Heap giúp lấy Top K **nhanh** như thế nào?" (câu hỏi của backlog; fact-check #2 chấp nhận vì "nhanh" chỉ được chứng minh ở mức số phép suy ra và số lần vào heap, không phải thời gian). Vì vậy tiêu đề/caption **không** được viết "nhanh hơn sorted()", "nhanh gấp N lần", "luôn nhanh", "nhanh nhất"; mọi caption đều phải đi kèm "không phải benchmark" và "heap không phải lúc nào cũng thắng". Nếu muốn tránh hẳn chữ "nhanh", dùng biến thể ở mục YouTube.
- **Ảnh bìa:** `exports/poster.jpg` = **khung t = 4,2 s** (theo qa.md: đủ tiêu đề, nhãn giả định, "LẤY TOP 3!", 1.000.000 điểm → 10 điểm, 8 ô, k = 3, phụ đề; đạt). Publisher-prep không mở lại ảnh và không tự cắt/xuất poster; người đăng xem lại poster trước khi chọn bìa.

### Nguồn

ID và URL lấy từ `research/sources.md` của tập này. Publisher-prep không có công cụ web nên **chưa kiểm link**. Theo `sources.md`, các trang đã được researcher đọc ngày 2026-12-06 (qua tóm tắt trích, không đọc toàn trang); theo `fact-check.md`, fact-checker tự mở lại S1, đọc từng dòng S2 (`heapreplace`, `nlargest`), mở lại `listsort.txt` (S4) và chạy lại code cùng ngày; S3 không mở lại. Người đăng mở lại link trước khi dán (S1 là tài liệu sống, S2 là nhánh `main` nên có thể đổi).

| ID | Hạng | Nguồn / URL | Hỗ trợ |
|---|---|---|---|
| S1 | A | Python 3.15.2 Library, `heapq` — https://docs.python.org/3/library/heapq.html | Min-heap: "smallest element is always the root, `heap[0]`"; `heapreplace` cho heap cỡ cố định; thao tác heap logarithmic theo số phần tử; `nlargest`/`nsmallest` "perform best for smaller values of n. For larger values, it is more efficient to use the sorted() function" (n của docs = k của video); ghi chú entry count làm tie-break. Hỗ trợ nhịp 2 đến 7 |
| S2 | A | CPython `Lib/heapq.py` (nhánh main) — https://raw.githubusercontent.com/python/cpython/main/Lib/heapq.py | `nlargest` dùng heap cỡ n (= k trong video), so với `result[0][0]`, `heapreplace` khi phần tử lớn hơn; "When n>=size, it's faster to use sorted()". Hỗ trợ "k gần n" ở nhịp 7 và cách làm nhịp 2 |
| S3 | B | Sedgewick & Wayne, Algorithms 4th ed, 2.4 Priority Queues — https://algs4.cs.princeton.edu/24pq/ | insert ≤ 1 + lg n so sánh (n = cỡ heap), remove-max ≤ 2 lg n. **Trang không nêu độ phức tạp của TopM**: n log k là suy ra. Hạng B nên không ưu tiên đưa vào caption |
| S4 | A/B | Tập ALG-09 (topic `sorting`) và Timsort `listsort.txt` — https://github.com/python/cpython/blob/main/Objects/listsort.txt (kèm `research-library/topics/sorting.md`) | "Sắp xếp hết ≈ n log n so sánh" (nhịp 2, 5). Không nói "Timsort O(n log n) worst case" |
| E1 | A (tự chạy) | `research/code/topk_demo.py` + `output.txt`, `snippet.py` + `snippet_output.txt` (Python 3.9.6, `python3 -I`) | `[95, 91, 88]`; heap[0] từng bước 52, 52, 17, 52, 64, 88, 88, 88; n = 100000, k = 10 ngẫu nhiên (seed 7): 131 lần vào heap; tăng dần: 100000 lần. Fact-checker chạy lại, `diff` rỗng. Không có URL |

Caption dùng S1 (link hạng A bắt buộc) ở cả ba nền tảng, thêm S2 ở Facebook và YouTube. S4 chỉ ở mô tả YouTube (vế "sắp xếp hết ≈ n log n"). S3 không đưa vào caption (hạng B, không nêu TopM). Không có nguồn cho việc sản phẩm thật nào dùng Top K bằng heap (`sources.md` mục "Không tìm được nguồn"), nên caption không nói.

### Bám fact-check

- **Dữ liệu giả định:** 1.000.000 điểm lấy 10 điểm cao nhất là tình huống minh hoạ, không đo. **KHÔNG viết** như thể đã chạy 1 triệu điểm hay có số thời gian.
- **131 và 100000 chỉ là một lần chạy thử** (seed 7, Python 3.9.6, n = 100000, k = 10) và phụ thuộc dữ liệu. **KHÔNG viết** "benchmark", "heap nhanh gấp N lần", "hầu hết điểm bị bỏ" như quy luật (VO không nói), hay "luôn chỉ ~131". Dữ liệu tăng dần (cả n điểm đều vào) là ví dụ trường hợp xấu.
- **n log k là suy ra, cận trên:** viết "suy ra tổng tối đa khoảng n log k (trường hợp xấu)", so với "khoảng n log n khi sắp xếp hết". **KHÔNG viết** "O(n log k)" như trích nguồn, "theo docs heapq là n log k", "chi phí điển hình", hay "n log k luôn nhanh hơn n log n về thời gian". Nguồn A/B không trích nguyên "O(n log k)".
- **Sắp xếp ≈ n log n:** chỉ ở mức số phép so sánh "khoảng"; **KHÔNG viết** "Timsort O(n log n) trường hợp xấu nhất".
- **Heap không luôn thắng:** nửa "n nhỏ → sorted() thường đủ dùng" là **[OPINION]**, luôn mở bằng "Theo mình" và giữ "thường". Nửa "k gần n" là theo docs `heapq` (S1) và `Lib/heapq.py` (S2): với số phần tử cần lấy lớn, `sorted()` hiệu quả hơn. **KHÔNG viết** ngưỡng k/n cụ thể, "heap luôn nhanh hơn", "heap luôn thua khi n nhỏ".
- **heap[0] không phải danh sách đã sắp xếp:** `heap[0]` chỉ là phần tử nhỏ nhất trong nhóm; muốn thứ tự thì `sorted(heap, reverse=True)` trên k phần tử. Hình nhóm xếp giảm dần ở nhịp 4 chỉ để dễ nhìn, **không phải mảng `heap` thật**; caption không mô tả thứ tự mảng heap.
- **Tie-break:** chỉ nói "có thể cần bộ đếm phá hoà (theo docs)". Hai ô `88` với bộ đếm 0/1 trên hình chỉ là minh hoạ. **KHÔNG viết** "heapq không stable" (VO không nói), "tuple luôn cần bộ đếm".
- **Min-heap:** `heapq` là min-heap; để lấy điểm cao nhất ta giữ nhóm các điểm cao nhất và gốc là người yếu nhất. **KHÔNG viết** về `heappush_max`/`heapify_max` (chỉ từ Python 3.14), mẹo đảo dấu, hay "nlargest làm y hệt đoạn code này" (nlargest dựng heap bằng `heapify`, thêm chỉ số tie-break, sort cuối).
- **Phạm vi:** **KHÔNG viết** tên công ty/sản phẩm/bảng xếp hạng thật, bộ nhớ O(k), streaming, benchmark, thời gian chạy.
- **OPINION duy nhất** của script: câu "Theo mình, khi n nhỏ hoặc k gần n, sorted() thường đủ dùng" (nửa "n nhỏ"). Không có EXPERIENCE hay UNVERIFIED. Caption không thêm ý kiến mới; nếu buộc phải thêm, câu đó mở bằng "Theo mình".

## TikTok

Caption vi:

```text
Có 1 triệu điểm số, chỉ cần 10 điểm cao nhất: có phải sắp xếp hết không? Không nhất thiết. Khi k nhỏ, giữ một min-heap cỡ k và so mỗi điểm mới với heap[0] (điểm thấp nhất trong nhóm). Mọi dữ liệu trong video là ví dụ giả định.

Sắp xếp hết khoảng n log n. Heap chỉ có k phần tử nên mỗi lần chỉnh khoảng log k, suy ra tổng tối đa khoảng n log k (suy ra, trường hợp xấu). Một lần chạy thử (seed 7, Python 3.9.6) với 100000 điểm ngẫu nhiên, k = 10: 131 điểm vào heap; dữ liệu tăng dần thì cả 100000 điểm đều vào. Không phải benchmark.

Heap không phải lúc nào cũng thắng. Theo mình, khi n nhỏ thì sorted() thường đủ dùng; khi k gần n, docs heapq cũng nói sorted() hiệu quả hơn.

Nguồn hạng A: https://docs.python.org/3/library/heapq.html (Python docs, heapq)

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#heap #topk #thuattoan #laptrinh #python
```

Độ dài ước (đếm tay) ≈ 950 ký tự. Bật nhãn AI-generated. Bản en tạm dừng.

## YouTube Shorts

Tiêu đề: **Heap giúp lấy Top K nhanh như thế nào?** (38 ký tự, đếm tay; trùng tiêu đề trên hình)

Biến thể (< 100 ký tự), ưu tiên khi muốn tránh hẳn chữ "nhanh":
- **Lấy Top K bằng min-heap: không cần sắp xếp hết?** (≈ 50 ký tự)
- **Heap lấy Top K: khi nào không cần sắp xếp hết? (ví dụ giả định)** (≈ 66 ký tự)
- **Heap giúp lấy Top K nhanh như thế nào? (Python, ví dụ giả định)** (≈ 66 ký tự)

Mô tả vi:

```text
Có 1 triệu điểm số, chỉ cần 10 điểm cao nhất: có phải sắp xếp hết không? Không nhất thiết. Video chạy từng bước một ví dụ nhỏ (8 điểm, lấy 3 điểm cao nhất) bằng min-heap cỡ k. Mọi dữ liệu trong video là ví dụ giả định.

Cách làm: giữ nhóm k điểm cao nhất đang thấy, so mỗi điểm mới với phần tử nhỏ nhất của nhóm, tức heap[0] của min-heap (heapq của Python là min-heap). Điểm mới lớn hơn heap[0] thì thay vào (heapreplace), nhỏ hơn thì bỏ. Với 8 điểm [52, 91, 17, 88, 64, 95, 30, 77] và k = 3, kết quả là [95, 91, 88].

Chi phí: sắp xếp hết khoảng n log n so sánh. Heap chỉ có k phần tử nên mỗi lần chỉnh khoảng log k; với n phần tử, suy ra tổng tối đa khoảng n log k (suy ra, trường hợp xấu, không phải trích nguồn). Một lần chạy thử (seed 7, Python 3.9.6) với 100000 điểm ngẫu nhiên, k = 10: 131 điểm vào heap; dữ liệu tăng dần thì cả 100000 điểm đều vào. Đây là một lần chạy minh hoạ, phụ thuộc dữ liệu, không phải benchmark.

Hai lưu ý: heap[0] chỉ là điểm thấp nhất trong nhóm, không phải danh sách đã sắp xếp (muốn có thứ tự thì sort k phần tử cuối); và điểm trùng trong tuple thì có thể cần bộ đếm phá hoà (theo docs).

Heap không phải lúc nào cũng thắng. Theo mình, khi n nhỏ thì sorted() thường đủ dùng; khi k gần n, docs heapq cũng nói sorted() hiệu quả hơn. Cần k phần tử lớn nhất mà k nhỏ so với n thì hãy giữ min-heap cỡ k.

Nguồn:
- Python docs, heapq (min-heap, heap[0], heapreplace, nlargest/sorted): https://docs.python.org/3/library/heapq.html
- CPython Lib/heapq.py (nlargest dùng heap cỡ k; n >= size thì dùng sorted): https://raw.githubusercontent.com/python/cpython/main/Lib/heapq.py
- CPython listsort.txt (sắp xếp dựa trên so sánh khoảng n log n): https://github.com/python/cpython/blob/main/Objects/listsort.txt
Số 131 và 100000 đến từ code Python 3.9.6 chạy thật trên dữ liệu giả định, một lần chạy với seed 7.

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#heap #topk #thuattoan #laptrinh #python #Shorts
```

Độ dài ước (đếm tay) ≈ 2.000 ký tự. Phụ đề đã burn vào hình. Chỉ upload `subtitles_vi.srt` làm phụ đề rời nếu cần, và xem preview để tránh hai lớp phụ đề chồng nhau. Khai báo giọng tổng hợp trung thực nếu Studio hỏi. Bản en tạm dừng.

## Facebook Reels

Caption vi:

```text
Có 1 triệu điểm số, chỉ cần 10 điểm cao nhất: có phải sắp xếp hết không? Không nhất thiết. Khi k nhỏ, giữ một min-heap cỡ k và so mỗi điểm mới với heap[0] (điểm thấp nhất trong nhóm). Mọi dữ liệu trong video là ví dụ giả định.

Sắp xếp hết khoảng n log n. Heap chỉ có k phần tử nên mỗi lần chỉnh khoảng log k, suy ra tổng tối đa khoảng n log k (suy ra, trường hợp xấu). Một lần chạy thử (seed 7, Python 3.9.6) với 100000 điểm ngẫu nhiên, k = 10: 131 điểm vào heap; dữ liệu tăng dần thì cả 100000 điểm đều vào. Không phải benchmark.

Lưu ý: heap[0] chỉ là điểm thấp nhất trong nhóm, không phải danh sách đã sắp xếp. Heap cũng không phải lúc nào cũng thắng: theo mình, khi n nhỏ thì sorted() thường đủ dùng; khi k gần n, docs heapq cũng nói sorted() hiệu quả hơn.

Nguồn hạng A:
- https://docs.python.org/3/library/heapq.html (Python docs, heapq)
- https://raw.githubusercontent.com/python/cpython/main/Lib/heapq.py (CPython, nlargest và sorted)

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#heap #topk #thuattoan #laptrinh #python
```

Độ dài ước (đếm tay) ≈ 1.100 ký tự. Bật công cụ khai báo AI khi đăng. Bản en tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Bạn từng gặp bài toán "lấy k phần tử lớn nhất" chưa, và bạn chọn sắp xếp hết hay giữ một nhóm cỡ k?** (Cố ý không hỏi về tốc độ hay benchmark, tránh kéo bình luận sang so sánh hiệu năng hoặc tên sản phẩm.)

Nội dung ghim:

> Tóm tắt: cần k phần tử lớn nhất mà k nhỏ so với n thì giữ một min-heap cỡ k và so mỗi phần tử mới với heap[0] (phần tử thấp nhất trong nhóm). Chi phí suy ra tối đa khoảng n log k, so với khoảng n log n khi sắp xếp hết (là suy ra, trường hợp xấu). Dữ liệu trong video là ví dụ giả định; 131 và 100000 chỉ là một lần chạy thử (seed 7), không phải benchmark. Heap không phải lúc nào cũng thắng: theo mình, khi n nhỏ thì sorted() thường đủ dùng; khi k gần n, docs heapq nói sorted() hiệu quả hơn. Nguồn A: https://docs.python.org/3/library/heapq.html

Khi trả lời comment:
- Giữ đúng "ví dụ giả định" và "một lần chạy thử": 131/100000 chỉ đúng với một lần chạy seed 7, n = 100000, k = 10; không phải benchmark.
- Nếu có người hỏi "n log k nhanh hơn n log n bao nhiêu lần?" hoặc "nhanh hơn sorted() thật không?": video không đo thời gian; n log k là suy ra, cận trên. Không đưa số "nhanh gấp N lần"; khuyên tự đo trên dữ liệu và máy của họ.
- Nếu có người hỏi "k bao nhiêu thì nên chuyển sang sorted()?": docs `heapq` chỉ nói định tính (k lớn thì `sorted()` hiệu quả hơn); video và `sources.md` không có ngưỡng. Nửa "n nhỏ" là ý kiến "Theo mình", không phải quy tắc cứng.
- Nếu có người hỏi "sao giữ min-heap mà lấy điểm cao nhất?": gốc `heap[0]` là điểm thấp nhất trong nhóm k điểm cao nhất, tức ngưỡng để điểm mới vào nhóm; không nói đảo dấu hay `heappush_max`.
- Nếu có người hỏi "heap[0] có phải danh sách đã sắp xếp không?": không, chỉ đảm bảo phần tử nhỏ nhất ở gốc; muốn thứ tự thì `sorted(heap, reverse=True)` trên k phần tử.
- Nếu có người hỏi bộ nhớ O(k), dữ liệu dạng luồng, hay `nlargest` có y hệt code không: video không đề cập, `sources.md` không có nguồn cho bộ nhớ/streaming; `nlargest` cùng ý tưởng nhưng dựng heap bằng `heapify`, thêm chỉ số tie-break và sort cuối (S2).
- Nếu có người hỏi hệ thống/công ty nào dùng Top K bằng heap: không có nguồn; không khẳng định.
- Nếu có người kể sự cố hay tên công ty: không trích tên công ty hay dữ liệu nội bộ.

## Gợi ý tập tiếp theo

- **Tập kế tiếp cùng series ALG:** **"Consistent Hashing giúp phân phối dữ liệu ra sao?"** (nội bộ: ALG-20; tên lấy từ tiêu đề tập `episodes/2026-087-alg20-consistent-hashing-phan-phoi-du-lieu`; publisher-prep **chưa mở** `backlog/ke_hoach_210_video_cong_nghe.md` nên chưa đối chiếu tên với backlog). Mạch nối: từ lấy Top K bằng heap sang phân phối khoá ra nhiều nút.
- **Lịch xoay vòng (§9 backlog):** ALG đăng thứ 2 nên video kế tiếp theo vòng là SYS ngày thứ 3. Publisher-prep chưa mở lại §9 nên không chỉ rõ tập SYS nào; thứ tự đăng do con người chọn.
- Không hứa ngày phát hành trong caption.

## Việc con người làm trước khi đăng

1. Nghe hết checklist ở trên, **ưu tiên**: nhịp 5 (n log **k** so với n log **n**, "suy ra", "tối đa"; 36,40–52,62 s), nhịp 3 ("híp không", "híp kiu"; 17,48–24,36 s), nhịp 2 ("en lốc en", ASR nghe "n lớp n"; 7,66–17,18 s), nhịp 6 ("sót ca", "tấp-pồ", "có thể cần"; 52,92–62,60 s), nhịp 7 ("Theo mình", "sót-tịt", **"thường" mà ASR nghe thành "cần"**; 62,90–71,94 s), khoảng lặng (35,99–36,46 · 47,19–47,57 · 67,61–68,24 s), ngắt nhịp và nhạc có lấn lời không. Đánh dấu từng mục `ear?` trong `pronunciation.tsv` thành `ok` hoặc sửa. Nếu có lỗi: tạo lại nhịp đó, render và QA lại.
2. Chủ kênh quyết định: m1 còn lại (khối 4 dòng dưới nhóm ≈ 33,3 s cách ô nhóm ≈10 px), hồi quy nhỏ (≈ 28,58 s "52" chồng "17"; ≈ 30,35 s "88" chồng "64", mỗi lần < 0,1 s), m5 (vạch TV tắt xuyên chữ outro ≈ 76,1 s, ~0,1 s) và m6 (chữ code 27 px, nhãn 30 px): sửa hay chấp nhận. Nếu sửa thì dựng lại và QA lại các khung đó.
3. Xem bằng mắt: poster = khung t = 4,2 s (tiêu đề, nhãn giả định, "LẤY TOP 3!", 1.000.000 điểm → 10 điểm, 8 ô, k = 3, phụ đề); nhãn "Mọi dữ liệu trong video là ví dụ giả định" có suốt phim; nhãn "một lần chạy thử (seed 7, Python 3.9.6) … không phải benchmark" ở nhịp 5; "(suy ra, trường hợp xấu)" ở nhịp 5; "n nhỏ: Theo mình" ở nhịp 7 (≈ 65 s); dải heap[0] `52 52 17 52 64 88 88 88` ở nhịp 4.
4. Nếu sửa bất kỳ chữ trên hình hay lời đọc: chạy lại build, QA lại các frame bị ảnh hưởng; đổi chữ có nghĩa thì cần fact-check delta.
5. Cho fact-checker đọc nhanh caption/mô tả/ghim trên cả ba nền tảng (chưa được đọc làm văn bản đăng bài). Đối chiếu mục "Bám fact-check": không có "nhanh gấp N lần", "nhanh hơn sorted()" như số đo, "benchmark" như nhãn của số liệu, "O(n log k)" trích nguồn, tên sản phẩm/công ty.
6. Người điều phối: `status.yaml` đang `stage: qa`, hai gate passed; còn `languages: [vi, en]` trong khi bản en tạm dừng. Một số chỗ lệch cần biết, không tự chọn: `script.vi.md` còn ghi ước lượng ≈ 81 s và "chưa đo thật" (đo thật VO 75,34 s, phim 76,54 s); `storyboard.md` ghi phim 76,54 s và VO 75,34 s (khớp); `qa.md` lần 1 ghi 3 khoảng lặng (35,99 · 47,19 · 67,61 s) chưa đo lại ở lần 2; `pronunciation.tsv` vẫn ghi "Chưa nghe thử". Mục `storyboard.md` hiện không có phần "Metadata đăng bài" nên tiêu đề/caption ở đây soạn mới từ script đã qua fact-check. **Giữ `stage` ở `qa`, chưa chuyển `publish-ready`, cho tới khi bước 1 (nghe `ear?`) và bước 7 (xem bản nháp trên nền tảng) xong.** Không tự điền `published`.
7. Đăng bản nháp/riêng tư trên ba app để xem preview: 24 fps sau khi nền tảng mã hoá lại (chữ code 27 px và nhãn 30 px còn đọc rõ không); nút UI bên phải so với nhãn và phụ đề; chuyển cảnh tối và TV tắt.
8. Bật nhãn AI: Facebook Reels bật khai báo AI, TikTok bật AI-generated, YouTube trả lời trung thực nếu Studio hỏi. Giữ nguyên dòng chân mô tả (TTS) và link hạng A trên mỗi caption. Kiểm giới hạn ký tự từng nền tảng (docs/04 ghi chưa xác minh; số trong file này là đếm tay); nếu vượt thì cắt theo quy tắc ở "Thông tin chung".
9. Mở lại link S1, S2, S4 (và S3 nếu dùng) trước khi dán; publisher-prep chưa kiểm link.
10. Chọn bìa: `poster.jpg` (khung t = 4,2 s) hoặc khung khác; xem crop từng nền tảng. Chọn tiêu đề YouTube (gốc hoặc biến thể không chứa "nhanh").
11. Xác nhận giấy phép VieNeu-TTS (mục mở của dự án; hiện chỉ dựa trên xác nhận ngày 2026-11-27).
12. Chọn lịch đăng (ALG vào thứ 2). Con người tự đăng. Đăng xong mới ghi URL vào `status.yaml` và chuyển stage. Agent không publish.
