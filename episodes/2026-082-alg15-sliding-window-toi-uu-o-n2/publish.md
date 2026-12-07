# Publish — 2026-082-alg15-sliding-window-toi-uu-o-n2

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` trong `status.yaml` để trống. Chỉ có bản vi, bản en đang tạm dừng.

## Điều kiện đầu vào

- Fact-check: **passed** theo `status.yaml` và `fact-check.md`. Lần 1 failed (1 major M1 nhịp 7, 6 minor, 2 nit); lần 2 (delta, 2026-12-06) passed, M1 và m1 đến m6 đã đạt. Delta chữ trên hình (phim marker-paper): passed, 0 blocker, 0 major, còn hai nit không chặn: d1 (đã bỏ "nhưng" ở tờ 7b, ý phản chứng còn nguyên) và d2 (chấm đỏ ở hook to hơn tỉ lệ thật 149.999/2.499.999.999, không có chữ nào hứa đúng tỉ lệ). Còn r1 đến r4 (không chặn).
- QA: **passed** theo `status.yaml` và `qa.md` (lần 2, delta, 2026-12-07, sau khi đổi giọng đọc: "moving average" và "max" đọc tiếng Anh; lần 1 2026-12-06): 0 blocker, 0 major; minor m1 đến m8 của lần 1 còn nguyên (m2 và m7 cải thiện nhẹ; m8 là ghi nhận "chưa nghe, chưa thử nền tảng", không phải lỗi hình) và minor mới **n1** (dòng "✗ max của cửa sổ: không trừ được," ở tờ 7b lệch tâm +2,5 px). **Chưa ai nghe VO mới**: qa.md chỉ đối chiếu âm thanh bằng số đo, `vo.json` và `words.json`; mọi mục `pronunciation.tsv` vẫn `ear?` (hai mục `moving_average` và `max` chỉ ghi "người dùng yêu cầu 2026-12-07: đọc đúng tiếng Anh", đó là yêu cầu đổi cách đọc, không phải đã nghe duyệt).
- `stage` trong `status.yaml` hiện là `qa`. `languages: [vi, en]` trong khi bản en tạm dừng. Publisher-prep không sửa `status.yaml`. **Giữ `stage` ở `qa` (chưa chuyển `publish-ready`) cho tới khi con người (1) nghe xong danh sách `ear?` dưới đây và (2) xem bản nháp trên nền tảng thật** (24 fps, bitrate sẽ bị nền tảng nén lại).
- Caption/mô tả/ghim dưới đây **chưa được fact-checker đọc với tư cách văn bản đăng bài**. Chúng chỉ dùng lại câu chữ và số của script đã qua fact-check (kèm delta) và `research/code/output.txt`, không thêm khẳng định mới. Nên cho fact-checker đọc nhanh ba mục nền tảng trước khi đăng.
- Mốc thời gian lấy từ `assets/audio/vo.vi/vo.json` (9 nhịp kể cả outro; `total` 72,61 s; mốc `start` đã tính cả khoảng nghỉ 0,3 s giữa nhịp). Cột "planned" của script không dùng (script ước 80 đến 86 s, đo thật 72,61 s, nên không phải áp "Thứ tự cắt"). Mốc từng từ nằm ở `video/words.json` và `video/timeline.json` (publisher-prep chưa mở).

## Điều kiện còn mở và checklist nghe tai

QA không nghe được. `pronunciation.tsv` có 22 mục (15 mục đọc đặc biệt và 7 số trần thêm tự động), **tất cả đều `ear?`**. Cột ASR lấy từ `asr_diffs` trong `vo.json` (Whisper chạy trên lời đọc riêng): chỉ là gợi ý nơi dễ sai, không thay cho nghe thật. Nghe liền 0,00 đến 72,61 s (phim dài 73,79 s, audio 73,70 s theo qa.md lần 2, đuôi hình giữ khung cuối), rồi xem lại một lượt tắt tiếng.

Mốc nhịp (`vo.json`, start đến start + duration): 1 = 0,00–10,64 · 2 = 10,94–18,14 · 3 = 18,44–26,60 · 4 = 26,90–31,70 · 5 = 32,00–42,00 · 6 = 42,30–48,30 · 7 = 48,60–63,87 · 8 = 64,17–69,21 · 9 (outro) = 69,81–72,61.

- [ ] **Nhịp 1, 0,00–10,64 s: hook. Ưu tiên.** "một trăm nghìn", "năm mươi nghìn", "hai phẩy năm tỉ" (2,5 tỉ), "một trăm năm mươi nghìn" (150 nghìn). Nghe số không bị ngắt sai, "gần hai phẩy năm tỉ" có rõ là "gần" không, và câu cuối "Đều là ví dụ giả định." phải nghe rõ vì là nhãn giả định của cả tập. ASR chỉ lệch "tìm" thành "tim". Lời đọc tách "phép cộng, trừ" qua hai cụm phụ đề (cụm 3 và 4): nghe có ra "phép cộng, trừ" không bị hiểu thành "cộng trừ" một phép.
- [ ] **Nhịp 2, 10,94–18,14 s.** "sáu số", "ba số", "bốn cửa sổ", "chín", "cộng lại từ đầu". Số trần đọc "sáu, ba, bốn, chín" nghe có đúng không (các mục `ear?` số trần).
- [ ] **Nhịp 3, 18,44–26,60 s: "k trừ một số". Ưu tiên.** "chung k trừ một số" (tts "ca trừ một"). ASR nghe "ca chứ" (lệch "k trừ"), "rời" nghe "dài". Nghe có ra "k" (đọc "ca") và "trừ" không bị nuốt, vì câu này nói số phần tử chung của hai cửa sổ kề nhau; nếu nghe thành "ca chứ" thì tạo lại nhịp.
- [ ] **Nhịp 4, 26,90–31,70 s: code và moving average. Ưu tiên.** "Trong cốt chỉ là một dòng" (code đọc "cốt") và "moving average" (moving_average, `tts` nay là "moving average", đọc tiếng Anh theo yêu cầu 2026-12-07; ASR nay không lệch, `asr_diffs` rỗng). Nghe có nhận ra là tên hàm tiếng Anh moving_average không, và phát âm tiếng Anh có tự nhiên trong câu tiếng Việt không; nếu không thì đổi `tts` trong `pronunciation.tsv` và tạo lại nhịp.
- [ ] **Nhịp 5, 32,00–42,00 s: Big-O. Ưu tiên.** "ô n nhân ca" (O(n·k)), "ô n bình phương" (O(n²)), "ca cỡ nửa n", "phụ thuộc ca", "tỉ lệ với n". ASR nghe "ô n" thành "owner" (cả hai lần) và "k tỉ" thành "ca tỷ". Nghe có ra "ô n" là chữ O của n không; "sau cửa sổ đầu, mỗi bước hai phép" rõ không. `pronunciation.tsv` ghi sẵn có thể đọc "ô của n nhân ca"/"ô của n bình phương".
- [ ] **Nhịp 6, 42,30–48,30 s.** "Mảng nhỏ thì chưa thấy lợi" (ASR nghe "mằng"), "sáu số ở trên, cả hai cách đều tám phép", "n và ca lớn" (ASR nghe "nở"). Nghe "mảng" thanh điệu đúng, và "cả hai cách đều tám phép" rõ (câu này không được nuốt).
- [ ] **Nhịp 7, 48,60–63,87 s: điều kiện và max. Ưu tiên.** "Cách cộng mới, trừ cũ dùng được khi…" (chủ ngữ phải nghe rõ, đây là điểm sửa M1), "Số âm vẫn ổn", "max" (tts nay là "max", đọc tiếng Anh; xuất hiện 3 chỗ: "Còn max của cửa sổ thì…", "khi số lớn nhất rời đi, chỉ từ max cũ thì không biết max mới"), "không trừ được", "Bài đó cần cách khác". `asr_diffs` của nhịp 7 nay rỗng (Whisper nghe đúng "max"), nhưng đó chưa phải nghe thật. Nghe "max" có nhận ra rõ là tiếng Anh không, và "trừ" khác "từ" không; "chỉ từ max cũ" mà nghe thành "chữ" thì nghĩa đổi.
- [ ] **Nhịp 8, 64,17–69,21 s.** "Tóm lại: đừng tính lại phần chung giữa hai cửa sổ. Chỉ cập nhật phần thay đổi, khi bài toán cho phép." ASR không lệch. Cụm "khi bài toán cho phép" là hedge, không được nuốt.
- [ ] **Outro, 69,81–72,61 s.** Đúng "Follow kênh và ấn thích để không bỏ lỡ video mới!", không có tiếng thừa. Nhãn "Giọng đọc tạo bằng TTS (AI)" hiện ở outro theo qa.md.
- [ ] **Hai khoảng lặng** (theo qa.md, `silencedetect` −45 dB): 56,63–57,05 s (0,42 s; trùng chỗ lời nghỉ giữa cụm 24 hết 56,98 và cụm 25 bắt đầu 57,02, peel tờ 7a sang 7b ~56,83) và 63,82–64,20 s (0,38 s; sau "cần cách khác", trước nhịp 8 bắt đầu 64,17, peel sang tờ 8 ~63,94 sát mép). Nghe có tự nhiên hay thành chỗ "treo" không. Lặng cuối 73,15–73,70 s (outro xong).
- [ ] **Ngắt nhịp giữa các câu và giữa các nhịp** (gap 0,3 s theo `vo.json`): nghe có bị dồn không, nhất là nhịp 7 dài 15,27 s với bốn câu liền.
- [ ] **Nhạc không lấn lời**: theo qa.md lời hơn nhạc ~10 dB (số đo, chưa ai nghe). Nghe ở các đoạn số (nhịp 1, 5) và nhịp 7. Tiếng foley (peel giấy ở 10,7 · 26,5 · ~56,83 · ~63,94 · ~69,7–69,8 s; hai mốc giữa theo qa.md lần 2, các mốc còn lại giữ theo lần 1) không che từ.
- [ ] Các mục `ear?` còn lại trong `pronunciation.tsv` chưa nêu riêng: "Python", "cỡ n" (chữ n đọc "en"), "n và ca", và số trần 1, 2, 3, 4, 6, 8, 9. Đã nằm trong các nhịp trên; khi nghe, đánh dấu từng mục `ok` hoặc ghi cách đọc mới vào `pronunciation.tsv`.

Nếu nghe thấy thiếu hoặc sai chữ hay thuật ngữ không rõ: tạo lại nhịp đó, chạy lại timing, render rồi QA lại. Không sửa phụ đề cho khớp một lời đọc sai.

### Minor còn mở (không chặn, đều từ qa.md)

- [ ] **m1, outro 70,25–72,3 s:** chữ viết bằng mặt nạ nên tâm trượt 254 đến 539; dòng 2 "để không bỏ lỡ video mới!" tâm 525 trong ~1,1 s (71,25–72,3 s). Chấp nhận theo style; xem bằng mắt.
- [ ] **m2, tờ 8 (68–69,7 s):** vòng đỏ ôm câu tâm 536,5–538 (vẽ tay, lệch ~2 đến 3,5 px). Nhãn hedge "cách này chỉ đúng khi cửa sổ liên tiếp và giá trị cập nhật được bằng thêm rồi bỏ" nay hiện đủ chữ từ ~69,0 s đến peel ~69,7 s (~0,7 s, lần 1 ~0,4 s; còn dưới 1 s): người xem có thể không kịp đọc. Hedge vẫn có trong lời đọc ("khi bài toán cho phép") và trong caption dưới đây.
- [ ] **m3, tờ 7a và bảng nhịp 5:** dòng "✓ số âm vẫn ổn" đủ chữ sát peel (~56,83 s theo qa.md lần 2; lần 1 ghi ~0,3 s trước peel 57,3 s); dòng "· không phải thời gian chạy" đủ chữ ~1 s (41,15–42,2 s). Nhãn này cũng có trong caption.
- [ ] **m4, hook 0–10,7 s và poster:** vòng đỏ ("chấm") đứng một mình bên trái (x~213, y~943), không gắn với chữ nào, trông như biểu tượng lạc. Liên quan nit d2 của fact-check: chấm to hơn tỉ lệ thật, caption không nêu tỉ lệ.
- [ ] **m5, hook:** hở giữa chân chữ "149.999 phép cộng/trừ" và gạch đỏ ~6 px (không chạm).
- [ ] **m6, 7a (22,5–26 s) và 7b (62–64 s):** số 2 / số 5 "rời đi" bị nét zigzag che gần hết; nghĩa được nhãn "(rời đi)" và "cùng số rời đi 5" gánh.
- [ ] **m7, phụ đề ngắn:** sau khi dựng lại, ngắn nhất 1,48 s (cụm 13 "tên moving_average."), 1,52 s (cụm 26), 1,68 s (cụm 11); mốc 1,40 s của lần 1 đã hết. Đều ≤ 28 ký tự, đọc được.
- [ ] **m8, 24 fps** (ngoại lệ Lemo, docs/04 ghi chưa xác nhận từng nền tảng): chưa thử trên nền tảng thật. Xem preview sau khi nền tảng mã hoá lại, nhất là chữ nhỏ nhất ~34 px (qa.md) và nét giấy mực.
- [ ] **n1 (mới, qa.md lần 2), tờ 7b:** dòng "✗ max của cửa sổ: không trừ được," ink x 235–850, tâm 542,5, lệch +2,5 px so với 540 (ngưỡng docs/04 là 1 px); không thấy bằng mắt; storyboard không ghi lệch có chủ ý. Cùng loại m2, chấp nhận được; QA đề xuất căn ink cả dòng (gồm dấu ✗) về 540 hoặc ghi lệch vào storyboard. Các cụm hình ổn định còn lại tâm 539,5–540.
- [ ] **Hai nit fact-check delta (d1, d2):** d1, thiếu "nhưng" nối tương phản ở tờ 7b; d2, chấm đỏ hook không đúng tỉ lệ. Không bắt buộc sửa.

## Thông tin chung

- **Nội bộ (không đưa lên caption):** mã tập ALG-15, tập 15/30 của series ALG. Pillar Thuật toán & Lập trình, hình thức explainer. Khái niệm: muốn tổng của mọi đoạn k phần tử liên tiếp, đừng cộng lại từng đoạn; khi cửa sổ trượt một bước thì cộng số mới và trừ số vừa rời đi (chi phí cỡ n·k xuống cỡ n). Chỉ áp dụng khi đoạn liên tiếp, độ dài cố định và giá trị cập nhật được bằng "thêm rồi bỏ" (tổng, trung bình); max của cửa sổ thì cách **cộng mới, trừ cũ** không áp dụng được (video không nêu cách giải max, không nêu độ phức tạp). Mọi số trên hình (2.499.999.999 · 149.999 · bảng 8.919/1.989 · 249.999/1.499 · 8 phép = 8 phép) là **số đếm của code** (`research/code/window_demo.py`), riêng hàng n = 100.000 tính theo công thức `(n-k+1)(k-1)` và `(k-1)+2(n-k)` đã assert và kiểm bằng code ở n nhỏ; không phải benchmark thời gian.
- **File:** `exports/alg15-sliding-window-toi-uu-o-n2.vi.mp4` (publisher-prep không có công cụ chạy lệnh nên **chưa tính md5**). Số đo theo qa.md (đo lại thật): h264 yuv420p 1080×1920, **24 fps** (1771 khung), AAC 48 kHz stereo, video **73,79 s**, audio 73,70 s (≤ 100 s; mục tiêu dựng 73,81 s, lệch 0,02 s do làm tròn khung), loudness **−14,0 LUFS**, LRA 1,8 LU, true peak **−2,1 dBTP** (≤ −1,5 đạt; không clip). Số đo lần 2, ngày 2026-12-07. Bitrate video chưa có số trong qa.md của tập này; không suy từ tập khác.
- Tên file không theo quy ước `<id>.<lang>.<platform|all>.mp4` của docs/04. Không ảnh hưởng việc đăng.
- **SRT:** `exports/subtitles_vi.srt` (30 cụm kể cả câu outro; ≤ 2 dòng × 30 ký tự theo qa.md; đọc trực tiếp file: 30 cụm). Phụ đề đã burn vào hình từ 0 s. Số viết bằng chữ số.
- **Giọng:** VieNeu-TTS, giọng Hải Đăng, chạy local. Giấy phép chỉ dựa trên xác nhận của người dùng ngày 2026-11-27 (mục mở của dự án). Font Patrick Hand, Be Vietnam Pro, JetBrains Mono (OFL), sample CC0, foley tự tạo: `assets/LICENSES.md`, qa.md kết luận đủ.
- **Style:** `marker-paper` (giấy và mực), thay cho ứng viên `telestrator` vì style đó cần footage trận bóng thật (`video/TREATMENT.md`, qa.md chấp nhận). Brief hoặc script còn ghi `telestrator`; publisher-prep không sửa.
- **Nhãn AI** (theo `series/tech-shorts/publish-notes.md` và docs/04): Facebook Reels **bật** khai báo AI (giọng TTS). TikTok **bật** nhãn AI-generated cho tới khi xác minh được quy định (docs/04: chưa xác minh điều kiện bắt buộc). YouTube Shorts không bắt buộc với hoạt hình đồ hoạ, vẫn giữ dòng TTS trong mô tả và trả lời trung thực nếu Studio hỏi. Trên video đã có nhãn "Giọng đọc tạo bằng TTS (AI)" ở outro. Publisher-prep không xác minh lại chính sách nền tảng; người đăng kiểm giao diện lúc đăng.
- **Giới hạn ký tự từng nền tảng:** `docs/04` ghi **chưa xác minh**. Publisher-prep không có công cụ chạy lệnh nên **đếm tay** (độ chính xác ± vài chục ký tự, đếm cả dấu cách và dòng trống): TikTok ≈ 780, Facebook ≈ 880, mô tả YouTube ≈ 2.050. Nếu nền tảng báo vượt, áp quy tắc cắt bên dưới.
- **Lịch đăng:** con người chọn, giờ Việt Nam. Theo lịch xoay vòng (§9 backlog, publisher-prep chưa mở lại backlog) ALG đăng **thứ 2**. Agent không lên lịch, không đăng.
- **Chân mô tả bắt buộc**, nguyên văn trên cả ba nền tảng. Đây không phải tập EXP nên **không** thêm dòng "tình huống giả định" của EXP (nhãn giả định của số đã có trên hình và trong caption). Không dùng dòng "làng hư cấu".

```text
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- **Khi phải cắt vì giới hạn ký tự:** cắt đoạn diễn giải (ví dụ nhỏ 6 số, nhãn float) và nguồn phụ trước; **không** cắt cụm "ví dụ giả định", cụm "số đếm, không phải thời gian chạy" và câu giới hạn phạm vi ("chỉ dùng được khi…", "max thì không trừ được"). Luôn giữ **link hạng A (S1)** và dòng chân mô tả.
- **Hashtag:** 5–7 thẻ, không dấu, chữ thường; riêng `#Shorts` viết hoa. Chưa có hashtag kênh (tên kênh chưa chốt), không tự đặt. Bộ thẻ dùng: `#slidingwindow #thuattoan #laptrinh #python #bigo` (5 thẻ), YouTube thêm `#Shorts` (6 thẻ). Không dùng thẻ mã tập.
- **Số và tên:** số bằng chữ số, khớp phụ đề (100.000, 50.000, 2,5 tỉ, 150 nghìn, 2.499.999.999, 149.999, 8 phép, O(n·k), O(n²)). Không có tên sản phẩm, công ty hay thư viện ngoài tên hàm `moving_average` của tài liệu Python (có trong video). Không thêm benchmark, số giây, hay số liệu ngoài `research/code/output.txt`. Số n = 1.000/10.000 và k khác trong output.txt chỉ dùng khi đã có trên hình (bảng nhịp 5); không đưa thêm.
- **Không dùng mã tập ALG-15 trong tiêu đề hay caption.**
- **Ảnh bìa:** `exports/poster.jpg` (1080×1920, đã xem). Có tiêu đề "Sliding Window: tối ưu một bài toán O(n²)", "n = 100.000 · k = 50.000", "tính lại từng đoạn: 2.499.999.999 phép cộng", "cộng mới, trừ cũ: 149.999 phép cộng/trừ", "chưa tính phép so sánh max", "Mảng và số phần tử là ví dụ giả định", "số phép tính theo công thức, đã kiểm bằng code". Hook đọc được trong một khung và nhãn giả định có mặt. **Lưu ý:** poster đang có phụ đề nửa câu "trừ. Đều là ví dụ giả định." (qa.md m4) và chấm đỏ lẻ bên trái; phần dưới y > ~1450 trống. Dùng được, nhưng nên cân nhắc chọn khung 0–2 s hoặc khung khác nếu không muốn nửa câu phụ đề. Không tự cắt/xuất poster ở bước này.

### Nguồn

ID và URL lấy từ `research/sources.md` của tập này. Publisher-prep không có công cụ web nên **chưa kiểm link**. Theo `sources.md`, S1, S2, S3, S4 đã được researcher mở ngày 2026-12-06; theo `fact-check.md`, fact-checker mở lại S1 và S2 cùng ngày (S3, S4 không mở lại vì không dùng trong VO/hình). Người đăng mở lại link trước khi dán.

| ID | Hạng | Nguồn / URL | Hỗ trợ |
|---|---|---|---|
| S1 | A | Python 3 Library, `collections`, mục `deque` và "deque Recipes" — https://docs.python.org/3/library/collections.html | Recipe `moving_average(iterable, n=3)` giữ tổng chạy: `s += elem - d.popleft()` (cộng phần tử mới, trừ phần tử rời đi). Chỉ hỗ trợ "cùng ý" với công thức trên hình; recipe dùng deque, chia ra trung bình, khác code `a[i - k]` trên hình, nên video nói "cùng ý", không "giống hệt" |
| S2 | A | Python 3 Library, `itertools`, mục Recipes (`sliding_window`) — https://docs.python.org/3/library/itertools.html | Recipe sinh các cửa sổ chồng nhau độ dài cố định. **Không dùng** trong VO/hình/caption (chỉ ở research); `tuple(window)` mỗi bước tốn O(k), không phải trình tính tổng O(1) |
| S3 | C | Wikipedia, Sliding window protocol — https://en.wikipedia.org/wiki/Sliding_window_protocol | Chỉ để phân biệt thuật ngữ mạng; hạng C, đã truy về S4. **Không đưa vào caption** |
| S4 | A | RFC 9293, Transmission Control Protocol (TCP), STD 7 — https://www.rfc-editor.org/rfc/rfc9293.html | TCP có "send window" và "receive window" (§3.3.1); chỉ để nói cụm "sliding window" ở mạng là chủ đề khác. Trang không dùng đúng cụm "sliding window" ở phần đã đọc. Video không nói về TCP; chỉ dùng một câu phân biệt trong mô tả YouTube |
| E1 | A (tự chạy) | `research/code/window_demo.py` + `output.txt`, `snippet.py` + `snippet_output.txt` (Python 3.9.6, `python3 -I`) | Ví dụ `[2, 1, 5, 1, 3, 2]`, k = 3: tổng 8, 7, 9, 6, max 9. Bảng số phép: (1.000, 10) 8.919 vs 1.989; (1.000, 500) 249.999 vs 1.499; (100.000, 50.000) 2.499.999.999 vs 149.999. 2.000 ca ngẫu nhiên có số âm khớp. Float: `[0.1,0.1,0.1,1e16,…]` tính lại 0.30000000000000004, trượt 0.0 (không bằng nhau). Phản chứng max `[5,1,1,1]` → 1 và `[5,4,1,1]` → 4 (mục 7b). `snippet.py` in `114 114`. Fact-checker tự chạy lại, `diff` với output.txt rỗng. Không có URL |

Caption dùng S1 (bắt buộc, hạng A). S4 chỉ ở mô tả YouTube. Không có nguồn A/B định nghĩa chính thức "sliding window technique" (`sources.md`), nên caption không nói "theo sách", "kỹ thuật chuẩn" hay "định nghĩa".

### Bám fact-check

- Mọi con số (2,5 tỉ, 150 nghìn, 2.499.999.999, 149.999, 8 phép) là **số đếm** trên **ví dụ giả định**, không phải thời gian đo hay benchmark. Luôn kèm "ví dụ giả định" và "không phải thời gian chạy". Hàng n = 100.000: vế tính lại là công thức (đã kiểm bằng code ở n nhỏ), nên nói "theo công thức, đã kiểm bằng code", không nói "do máy đếm 2,5 tỉ lần". **Không viết** "nhanh hơn X lần", "tiết kiệm Y giây", hay so sánh thời gian chạy.
- Đơn vị: vế tính lại là "phép cộng"; vế cộng mới, trừ cũ là "phép cộng/trừ" (149.999 gồm cả phép trừ). Cả hai **chưa tính phép so sánh max**. Không viết "150 nghìn phép cộng" một mình.
- **Phạm vi:** "Cách cộng mới, trừ cũ" chỉ dùng được khi đoạn liên tiếp, độ dài cố định, giá trị cập nhật được bằng thêm rồi bỏ (tổng, trung bình); số âm vẫn ổn. Với max của cửa sổ thì **cách này không áp dụng được**. **Không viết** "sliding window luôn dùng được", "sliding window không làm được max", "sliding window chỉ cho cửa sổ cố định", "luôn O(n)", "mọi bài O(n²) đều giảm được", tên hay độ phức tạp của cách giải max (monotonic deque không có nguồn), "theo sách/CLRS", "hay gặp khi phỏng vấn".
- **Điều kiện O(n²):** tính lại là O(n·k), chỉ thành O(n²) khi k tỉ lệ với n (như k cỡ nửa n ở ví dụ đầu); k nhỏ (hàng k = 10) chỉ là cỡ n·k. Không viết "tính lại luôn O(n²)". Mảng nhỏ (6 số) hai cách đều 8 phép: không viết "luôn ít phép hơn".
- **Nguồn S1:** chỉ hỗ trợ "công thức cùng ý". Điều kiện áp dụng (nhịp 7) là **suy luận đã kiểm bằng code, không có nguồn trích**; video có nhãn "suy luận, không phải định nghĩa chính thức". Caption không gắn S1 cho điều kiện hay cho đếm số phép.
- Float: cộng trừ lặp có thể lệch so với tính lại (E1). Chỉ nói "có thể lệch", không nói "số thực không dùng được". Nhãn này có trên hình; có thể bỏ khỏi caption nếu hết chỗ.
- "Sliding window" ở mạng (TCP) là khái niệm khác; chỉ phân biệt, không giải thích.
- Script không có OPINION/EXPERIENCE. Caption không thêm ý kiến; nếu buộc phải thêm, câu đó mở bằng "Theo mình".

## TikTok

Caption vi:

```text
Cần tổng của mọi đoạn k số liền nhau? Đừng cộng lại từng đoạn: khi cửa sổ trượt một bước, cộng số mới và trừ số vừa rời đi.

Ví dụ giả định, n = 100.000 và k = 50.000: tính lại từng đoạn gần 2,5 tỉ phép cộng, cộng mới trừ cũ chưa tới 150 nghìn phép cộng/trừ. Đây là số đếm theo công thức (đã kiểm bằng code), không phải thời gian chạy.

Cách cộng mới, trừ cũ chỉ dùng được khi đoạn liên tiếp, độ dài cố định và giá trị cập nhật được bằng thêm rồi bỏ (tổng, trung bình). Max của cửa sổ thì không trừ được, bài đó cần cách khác.

Nguồn hạng A: https://docs.python.org/3/library/collections.html (mục deque Recipes: moving_average, cùng ý cộng mới, trừ cũ)

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#slidingwindow #thuattoan #laptrinh #python #bigo
```

Độ dài ước (đếm tay) ≈ 780 ký tự. Bật nhãn AI-generated. Bản en tạm dừng.

## YouTube Shorts

Tiêu đề: **Sliding Window: tối ưu một bài toán O(n²)** (41 ký tự, đếm tay)

Biến thể (< 100 ký tự):
- **Sliding Window: tối ưu một bài toán O(n²) (ví dụ giả định)** (58 ký tự)
- **Tính lại từng đoạn hay cộng mới, trừ cũ? (ví dụ giả định)** (57 ký tự)

Mô tả vi:

```text
Cần tổng của mọi đoạn k số liền nhau? Thay vì cộng lại từng đoạn, khi cửa sổ trượt một bước ta cộng số mới và trừ số vừa rời đi. Video giải thích cơ chế, số phép tính trên một ví dụ giả định, và khi nào cách này dùng được.

Ví dụ giả định, là số đếm chứ không phải thời gian chạy:
- n = 100.000 số, k = 50.000: tính lại từng đoạn gần 2,5 tỉ phép cộng (2.499.999.999); cộng mới, trừ cũ chưa tới 150 nghìn phép cộng/trừ (149.999). Hai số này tính theo công thức, đã kiểm bằng code; chưa tính phép so sánh max.
- Mảng nhỏ [2, 1, 5, 1, 3, 2], k = 3: tổng các cửa sổ là 8, 7, 9, 6, lớn nhất là 9; cả hai cách đều 8 phép, nên mảng nhỏ chưa thấy lợi.

Tính lại từng đoạn là O(n·k); chỉ thành O(n²) khi k tỉ lệ với n (như k cỡ nửa n ở ví dụ đầu). Cách cộng mới, trừ cũ: sau cửa sổ đầu, mỗi bước 2 phép, không phụ thuộc k, tổng cỡ n.

Khi nào dùng được (suy luận, không phải định nghĩa chính thức): đoạn liên tiếp, độ dài cố định, và giá trị cập nhật được bằng thêm rồi bỏ, như tổng hay trung bình; số âm vẫn ổn. Max của cửa sổ thì cách này không trừ được: khi số lớn nhất rời đi, chỉ từ max cũ thì không biết max mới (ví dụ [5, 1, 1, 1] và [5, 4, 1, 1] với k = 3 cho max mới là 1 và 4). Bài đó cần cách khác. Với số thực (float), cộng trừ lặp có thể lệch so với tính lại.

Nguồn:
S1, Python docs, collections, mục deque Recipes, hàm moving_average (giữ tổng chạy, cộng phần tử mới, trừ phần tử rời đi; cùng ý, không giống hệt code trong video): https://docs.python.org/3/library/collections.html
Số đếm tính bằng code Python chạy thật (Python 3.9.6); dữ liệu là ví dụ giả định, không phải số đo.
Lưu ý: "sliding window" trong mạng (cửa sổ gửi và nhận của TCP, ví dụ RFC 9293: https://www.rfc-editor.org/rfc/rfc9293.html) là khái niệm khác; video không nói về nó.

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#slidingwindow #thuattoan #laptrinh #python #bigo #Shorts
```

Độ dài ước (đếm tay) ≈ 2.050 ký tự. Phụ đề đã burn vào hình. Chỉ upload `subtitles_vi.srt` làm phụ đề rời nếu cần, và xem preview để tránh hai lớp phụ đề chồng nhau. Khai báo giọng tổng hợp trung thực nếu Studio hỏi. Bản en tạm dừng.

## Facebook Reels

Caption vi:

```text
Cần tổng của mọi đoạn k số liền nhau? Đừng cộng lại từng đoạn: khi cửa sổ trượt một bước, cộng số mới và trừ số vừa rời đi.

Ví dụ giả định, n = 100.000 và k = 50.000: tính lại từng đoạn gần 2,5 tỉ phép cộng, cộng mới trừ cũ chưa tới 150 nghìn phép cộng/trừ. Đây là số đếm theo công thức (đã kiểm bằng code), không phải thời gian chạy; chưa tính phép so sánh max. Với mảng nhỏ 6 số, cả hai cách đều 8 phép, nên mảng nhỏ chưa thấy lợi.

Cách cộng mới, trừ cũ chỉ dùng được khi đoạn liên tiếp, độ dài cố định và giá trị cập nhật được bằng thêm rồi bỏ (tổng, trung bình). Max của cửa sổ thì không trừ được, bài đó cần cách khác.

Nguồn hạng A: https://docs.python.org/3/library/collections.html (mục deque Recipes: moving_average, cùng ý cộng mới, trừ cũ)

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#slidingwindow #thuattoan #laptrinh #python #bigo
```

Độ dài ước (đếm tay) ≈ 880 ký tự. Bật công cụ khai báo AI khi đăng. Bản en tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Bạn đã gặp bài nào có thể thay "tính lại từng đoạn" bằng "cộng mới, trừ cũ" chưa, và bài đó tính gì (tổng, trung bình, hay thứ khác)?** (Cố ý không hỏi về tốc độ chạy thực tế, tránh kéo bình luận sang benchmark.)

Nội dung ghim:

> Tóm tắt: muốn tổng của mọi đoạn k số liền nhau, đừng cộng lại từng đoạn; mỗi lần cửa sổ trượt một bước thì cộng số mới và trừ số vừa rời đi. Ví dụ giả định, là số đếm chứ không phải thời gian chạy: n = 100.000, k = 50.000, tính lại gần 2,5 tỉ phép cộng so với chưa tới 150 nghìn phép cộng/trừ (theo công thức, đã kiểm bằng code, chưa tính phép so sánh max). Mảng nhỏ 6 số, k = 3 thì cả hai cách đều 8 phép. Chỉ dùng được khi đoạn liên tiếp, độ dài cố định và giá trị cập nhật được bằng thêm rồi bỏ (tổng, trung bình); max của cửa sổ thì cách này không trừ được. Nguồn A: https://docs.python.org/3/library/collections.html (deque Recipes, moving_average, cùng ý).

Khi trả lời comment:
- Giữ đúng "ví dụ giả định" và "số đếm": 2.499.999.999 và 149.999 là số phép tính cho n = 100.000, k = 50.000, không phải thời gian đo. Không nói "nhanh hơn X lần" hay đưa số giây.
- Nếu có người hỏi "max của cửa sổ giải thế nào / có deque không?": video chỉ nói cách cộng mới, trừ cũ không dùng được cho max và "bài đó cần cách khác". `sources.md` của tập không có nguồn A/B cho cách giải max (monotonic deque ghi là ngoài phạm vi). Không khẳng định tên cách hay độ phức tạp.
- Nếu có người hỏi "vậy sliding window không làm được max?": không phải ý của video. Chỉ cách cộng mới, trừ cũ không áp dụng cho max; video không nói sliding window nói chung không giải được bài max.
- Nếu có người hỏi "cửa sổ co giãn / điều kiện đơn điệu?": video không nói tới (chỉ cửa sổ độ dài cố định). Không khẳng định.
- Nếu có người hỏi "sliding window luôn O(n)?": không. Video chỉ nói cách cộng mới, trừ cũ cho tổng trên cửa sổ cố định là cỡ n (sau cửa sổ đầu, mỗi bước 2 phép), và hedge "khi bài toán cho phép".
- Nếu có người hỏi "số thực thì sao?": chỉ nói cộng trừ lặp với float có thể lệch so với tính lại (ví dụ trong code của tập); không nói "không dùng được".
- Nếu có người hỏi "có nguồn/sách cho điều kiện áp dụng?": không có nguồn A/B định nghĩa chính thức; phần điều kiện là suy luận đã kiểm bằng code (video có nhãn "suy luận, không phải định nghĩa chính thức"). S1 chỉ hỗ trợ công thức moving_average cùng ý.
- Nếu có người nhầm với "sliding window" của TCP: đó là khái niệm khác (S4, RFC 9293 nói về cửa sổ gửi/nhận); video không nói về nó.
- Nếu có người kể sự cố hay tên công ty: không trích tên công ty hay dữ liệu nội bộ.

## Gợi ý tập tiếp theo

- **Tập kế tiếp cùng series ALG:** **"LRU Cache biết xóa phần tử nào?"** (nội bộ: ALG-16; repo có thư mục `2026-083-alg16-lru-cache-xoa-phan-tu-nao`, hiện `stage: production`, `gates.qa: pending` theo `status.yaml`, nên chưa sẵn sàng đăng). Mạch nối: từ cập nhật phần thay đổi trên cửa sổ trượt sang bộ nhớ đệm giữ phần tử dùng gần đây. Tên tập lấy từ `status.yaml` của thư mục đó, publisher-prep chưa đối chiếu với `backlog/ke_hoach_210_video_cong_nghe.md`.
- **Lịch xoay vòng (§9 backlog):** ALG đăng thứ 2 nên video kế tiếp theo vòng là SYS ngày thứ 3. Backlog không chỉ rõ tập SYS nào (publisher-prep chưa mở lại backlog); thứ tự đăng do con người chọn.
- Không hứa ngày phát hành trong caption.

## Việc con người làm trước khi đăng

1. Nghe hết checklist ở trên, **ưu tiên**: nhịp 1 (hook: hai phẩy năm tỉ, một trăm năm mươi nghìn, "Đều là ví dụ giả định", 0,00–10,64 s), nhịp 3 ("chung k trừ một số", 18,44–26,60 s), nhịp 4 (cốt, moving average, 26,90–31,70 s), nhịp 5 ("ô n nhân ca", "ô n bình phương", 32,00–42,00 s), nhịp 7 (chủ ngữ "Cách cộng mới, trừ cũ", "max" ba chỗ, 48,60–63,87 s), hai khoảng lặng (56,63–57,05 · 63,82–64,20 s), ngắt nhịp và nhạc có lấn lời không. Đánh dấu từng mục `ear?` trong `pronunciation.tsv` thành `ok` hoặc sửa. Nếu có lỗi: tạo lại nhịp đó, render và QA lại.
2. Xem bằng mắt các minor còn mở: m1 (outro lệch tạm 71,25–72,3 s), m2 và m3 (nhãn hedge tờ 8 ~0,7 s đủ chữ, dòng "số âm vẫn ổn" ~0,3 s), n1 (dòng "✗ max" tờ 7b lệch tâm 2,5 px), m4 (chấm đỏ lẻ ở hook và poster), m6 (số "rời đi" bị gạch che), nit d1, d2.
3. Nếu sửa bất kỳ chữ trên hình hay lời đọc: chạy lại build, QA lại các frame bị ảnh hưởng; đổi chữ thì cần fact-check delta.
4. Cho fact-checker đọc nhanh caption/mô tả/ghim trên cả ba nền tảng (chưa được đọc làm văn bản đăng bài). Đối chiếu mục "Bám fact-check": không có "nhanh hơn X lần", "sliding window luôn dùng được / không làm được max", "luôn O(n)", "theo sách", cách giải max, số liệu ngoài `output.txt`; đơn vị "cộng/trừ" cho vế 149.999.
5. Người điều phối: `status.yaml` đã `stage: qa`, hai gate passed; còn `languages: [vi, en]` trong khi bản en tạm dừng. Cập nhật dòng "Sửa sau FAIL" cuối `script.vi.md` (còn ghi gate pending, "chưa chạy TTS", ước 80–86 s so với đo thật 72,61 s; fact-check r3). **Giữ `stage` ở `qa`, chưa chuyển `publish-ready`, cho tới khi bước 1 (nghe `ear?`) và bước 6 (xem bản nháp trên nền tảng) xong.** Không tự điền `published`.
6. Đăng bản nháp/riêng tư trên ba app để xem preview: 24 fps sau khi nền tảng mã hoá lại (chữ nhỏ nhất ~34 px và nét giấy mực còn đọc rõ không); nút UI bên phải so với nhãn và phụ đề; các peel chuyển cảnh (10,7 · 26,5 · ~56,83 · ~63,94 · ~69,7–69,8 s).
7. Bật nhãn AI: Facebook Reels bật khai báo AI, TikTok bật AI-generated, YouTube trả lời trung thực nếu Studio hỏi. Giữ nguyên dòng chân mô tả (TTS) và link S1 trên mỗi caption. Kiểm giới hạn ký tự từng nền tảng (docs/04 ghi chưa xác minh; số trong file này là đếm tay); nếu vượt thì cắt theo quy tắc ở "Thông tin chung".
8. Mở lại S1 (và S4 nếu giữ câu phân biệt TCP ở YouTube) trước khi dán; publisher-prep chưa kiểm link.
9. Chọn bìa: `poster.jpg` (có nửa câu phụ đề và chấm đỏ lẻ) hoặc khung khác ở 0–2 s; xem crop từng nền tảng.
10. Xác nhận giấy phép VieNeu-TTS (mục mở của dự án; hiện chỉ dựa trên xác nhận ngày 2026-11-27).
11. Chọn lịch đăng (ALG vào thứ 2). Con người tự đăng. Đăng xong mới ghi URL vào `status.yaml` và chuyển stage. Agent không publish.
