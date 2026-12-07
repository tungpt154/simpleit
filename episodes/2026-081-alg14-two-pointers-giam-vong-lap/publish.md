# Publish — 2026-081-alg14-two-pointers-giam-vong-lap

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` trong `status.yaml` để trống. Chỉ có bản vi, bản en đang tạm dừng.

## Điều kiện đầu vào

- Fact-check: **passed** theo `status.yaml` và `fact-check.md`. Gate chính (script v1): 0 blocker, 0 major, 5 minor (m1 đến m5), 2 nit; m1, m2, m3 và n2 đã được áp ở mục "Delta sau gate", m4 bỏ qua (tuỳ chọn), m5 (số từ) không còn là rủi ro vì `vo.json` (VO render lại 2026-12-07) đo thật 78,22 s. Delta chữ trên hình (D1 đến D5): passed, còn hai minor tuỳ chọn D1-a (nhãn "mỗi ô = 999" thiếu đơn vị) và D4-a (hai thanh nhịp 7 tỉ lệ 3:1 tuỳ ý, không có nhãn "chỉ minh hoạ"); fact-check.md không ghi hai điểm này đã được sửa hay chưa, và publisher-prep không kiểm lại trên video.
- QA: **passed** theo `status.yaml` và `qa.md` (QA lại 2026-12-07 sau khi đổi giọng đọc; "target" đọc tiếng Anh): 0 blocker, 0 major, 9 minor (m1 đến m7 cũ và n1, n2 mới), nằm ở mục "Minor còn mở". **Chưa ai nghe toàn bộ âm thanh**: qa.md chỉ kiểm âm thanh bằng số đo; mọi mục trong `pronunciation.tsv` vẫn `ear?`.
- `stage` trong `status.yaml` hiện là **qa** (cập nhật 2026-12-07; hai gate `fact_check` và `qa` đều `passed`) và `languages: [vi, en]` trong khi bản en tạm dừng. Publisher-prep không sửa `status.yaml`, việc đồng bộ là của người điều phối. **Stage chỉ nên ở mức `qa` (không chuyển `publish-ready`) cho tới khi con người (1) nghe xong danh sách `ear?` dưới đây và (2) xem bản nháp trên nền tảng thật** (24 fps, bitrate video thấp ~80 kbps; nền tảng sẽ nén lại).
- Caption/mô tả/ghim dưới đây **chưa được fact-checker đọc với tư cách văn bản đăng bài**. Chúng chỉ dùng lại câu chữ và số của script đã qua fact-check (kèm delta) và `research/code/output.txt`, không thêm khẳng định mới. Nên cho fact-checker đọc nhanh ba mục nền tảng trước khi đăng.
- Mốc thời gian lấy từ `assets/audio/vo.vi/vo.json` (9 nhịp, kể cả outro; tổng lời 78,22 s). Cột "planned" của script không dùng. Mốc từng từ nằm ở `video/timeline.json` (publisher-prep chưa mở file này; các mốc nhịp dưới đây khớp `vo.json` và qa.md).

## Điều kiện còn mở và checklist nghe tai

QA không nghe được. `pronunciation.tsv` có 31 mục dữ liệu (24 mục đọc đặc biệt và 7 số trần thêm tự động; đếm lại trực tiếp), **tất cả đều `ear?`**. Cách đọc "target" (nhịp 1, 3, 4, 6) đã đổi sang đọc tiếng Anh theo yêu cầu ghi trong `pronunciation.tsv` ngày 2026-12-07; qa.md chưa nghe được. Cột ASR dưới đây lấy từ `asr_diffs` trong `vo.json` mới (Whisper chạy trên lời đọc riêng): chỉ là gợi ý nơi dễ sai, không thay cho nghe thật. Nghe liền 0,00 đến 78,22 s (phim dài 79,42 s theo qa.md, đuôi lặng sau outro), rồi xem lại một lượt tắt tiếng.

Mốc nhịp (`vo.json`): 1 = 0,00–12,08 · 2 = 12,38–17,98 · 3 = 18,28–27,24 · 4 = 27,54–35,70 · 5 = 36,00–47,12 · 6 = 47,42–56,30 · 7 = 56,60–65,80 · 8 = 66,10–74,82 · 9 (outro) = 75,42–78,22.

- [ ] **Nhịp 1, 0,00–12,08 s: ba con số. Ưu tiên (hook).** "một nghìn" (1.000), "bốn trăm chín mươi chín nghìn năm trăm" (499.500), "chín trăm chín mươi chín" (999), và "target" (đọc tiếng Anh). Nghe số không bị đọc ngắt sai (đặc biệt 499.500 là một số dài), "target" có đọc đúng tiếng Anh không. ASR chỉ lệch "lặp" thành "lập". Câu cuối "Đây là số đếm trên ví dụ giả định." phải nghe rõ, vì là nhãn giả định của cả tập.
- [ ] **Nhịp 2, 12,38–17,98 s: công thức. Ưu tiên.** "n nhân n trừ một, chia hai cặp" (n(n-1)/2) và "n bình phương". ASR nghe lệch nhiều ("phô lỏng" cho "for lồng", "nở" cho "n"). Nghe có ra "n" là chữ n không, "for" đọc có tự nhiên không.
- [ ] **Nhịp 3, 18,28–27,24 s: tên biến. Ưu tiên.** "i" và "j" (ASR nghe "y", "dây"), "a của i", "a của j", "target" (đọc tiếng Anh). Nghe "i" và "j" có phân biệt được hai biến không; nếu nghe "dây" thay "j" thì tạo lại nhịp.
- [ ] **Nhịp 4, 27,54–35,70 s.** Dãy "một, ba, bốn, sáu, tám, mười một, mười lăm, target mười", "sáu lần cộng", "bốn cộng sáu", "mười hai cặp". Nghe dãy số có đủ 7 số, không dính vào nhau. ASR không lệch.
- [ ] **Nhịp 5, 36,00–47,12 s.** "một cộng tám đã nhỏ hơn mười", "một cộng bất kỳ số nào còn lại giữa i và j, vốn không lớn hơn tám", "bỏ một không làm mất đáp án". Nghe "bỏ một" không bị hiểu thành "bỏ một (cái)"; "i và j" như nhịp 3.
- [ ] **Nhịp 6, 47,42–56,30 s.** "mảng phải đã sắp xếp", "một, ba, bốn, tám, sáu và target mười hai", "bốn cộng tám", "hai con trỏ báo không có". ASR lần này không lệch ở nhịp 6. Nghe "mảng" có thanh điệu đúng và "target" đọc đúng tiếng Anh.
- [ ] **Nhịp 7, 56,60–65,80 s: Big-O. Ưu tiên.** "ô của n lôg n" (O(n log n)), "ô của n" (O(n)), "ô của n bình phương" (O(n^2)). ASR nghe "lô thân" cho "lôg". `pronunciation.tsv` ghi sẵn "nghe thử, có thể 'ô n lôg n'". Nghe có ra n log n không; nếu không thì đổi cách đọc trong `pronunciation.tsv` và tạo lại nhịp.
- [ ] **Nhịp 8, 66,10–74,82 s.** "ở bài tìm cặp" (ASR nghe "team"), "giảm vòng lặp nhờ dữ liệu có thứ tự" (ASR nghe "lập nhiều"). Nghe "tìm" và "lặp nhờ" có rõ không; cụm "ở bài tìm cặp" là giới hạn phạm vi, không được nuốt.
- [ ] **Outro, 75,42–78,22 s.** Đúng "Follow kênh và ấn thích để không bỏ lỡ video mới!", không có tiếng thừa. Nhãn "Giọng đọc tạo bằng TTS (AI)" hiện cùng outro từ ~75,4 s đến hết 79,4 s theo qa.md (đã thấy ở 77 s và 79,3 s).
- [ ] **Hai khoảng lặng thật có chủ ý** (theo qa.md, đo qua `video/mix.py`): 54,47–54,90 s (sau "báo không có.") và 72,22–72,64 s (sau "mất đáp án."). Nghe có tự nhiên hay thành chỗ "treo" không (mỗi chỗ ~0,4 s). Đây là chỗ lời đọc nghỉ thật, không phải khoảng lặng thêm.
- [ ] **Ngắt nhịp giữa các câu và giữa các nhịp** (gap 0,3 s theo `vo.json`): nghe có bị dồn không.
- [ ] **Nhạc không lấn lời**: theo qa.md và TREATMENT, lời hơn nhạc ~10 dB (RMS); chưa ai nghe. Nghe có lấn lời ở các đoạn số (nhịp 1, 4) và công thức (nhịp 7) không. Tiếng tick/relay của con trỏ không che số.
- [ ] Các mục `ear?` còn lại trong `pronunciation.tsv` chưa nêu riêng: "1 cộng 8", "nhỏ hơn 10", "lớn hơn 8", "target 10", "target 12", "12 cặp", "6 bước", "Hai con trỏ", và 7 số trần (1, 3, 4, 6, 8, 11, 15). Đã nằm trong các nhịp trên; khi nghe, đánh dấu từng mục `ok` hoặc ghi cách đọc mới vào `pronunciation.tsv`.

Nếu nghe thấy thiếu hoặc sai chữ hay thuật ngữ không rõ: tạo lại nhịp đó, chạy lại timing, render rồi QA lại. Không sửa phụ đề cho khớp một lời đọc sai.

### Minor còn mở (không chặn, đều từ qa.md)

- [ ] **m1, ~12,4–13,4 s (nhịp 2):** chữ `for i ...:` hiện một mình, tâm lệch trái 55–150 px, cho tới khi `for j ...:` gõ xong; sau đó cả cụm tâm 539,5. Xem bằng mắt.
- [ ] **m2, phụ đề gõ từng từ từ trái:** khoảnh khắc đầu mỗi cụm chỉ có 1–2 từ lệch trái (vd. 0,0 s), cũng ở các chú thích gõ ("s ==" ở ~22–23 s, "→ bỏ" ở ~45–46 s; mốc dời theo VO mới, qa.md chỉ ước, chưa đo lại). Khi đầy dòng thì tâm đúng. QA chấp nhận, đúng loại "nửa cụm".
- [ ] **m3, hở giữa hai dòng phụ đề:** 9 đến 12 px theo lần QA trước (số đo này **chưa đo lại** sau khi VO đổi và các cụm được đánh số lại, nên không nêu số cụm). Dấu và chân chữ không chạm ở lần đo trước. Chấp nhận.
- [ ] **m4, 0–12,08 s (hook):** ô đơn đại diện "999 bước" rộng 13 px (x534–545, y1079–1098), trên điện thoại nhìn như một chấm; ý nghĩa dựa vào nhãn "hai con trỏ: 999 bước" và "mỗi ô = 999" (màu mờ, 35 px, tương phản thấp). Không bắt buộc sửa (qa.md đề xuất sáng hơn hoặc phóng 20–24 px). Xem trên điện thoại.
- [ ] **m5, ~14,5–18,0 s (nhịp 2):** ký tự `~` trong `~ n^2` vẽ rất nhỏ và nằm cao, có thể giống chữ "N" nhỏ. Xem phóng to.
- [ ] **m6:** nét `+----+` của mảng mảnh; nhãn nhỏ nhất ~35 px (đạt >= 30). Phụ đề viết chữ thường có dấu thay vì IN HOA (lệch STYLE.md của ascii-crt, có lý do trong TREATMENT, ghi nhận).
- [ ] **m7, phụ đề ngắn:** ngắn nhất 1,56 s (cụm 22, 25 ký tự), sát giới hạn đọc; cụm 12 nay 2,06 s.
- [ ] **n1 (mới), ảnh bìa:** `poster.jpg` (trích ở 9,2 s) chỉ có phụ đề đang gõ dở "Hai con trỏ chỉ cần" (thiếu "999 bước."). Hook vẫn đọc được trong một khung nên dùng được; qa.md gợi ý lấy khung ~10,0–10,3 s nếu muốn bìa sạch. Chưa xuất lại.
- [ ] **n2 (mới), phụ đề trễ so với lời đến ~0,5 s ở cuối cụm** (vd. 74,7 s lời đã xong "đúng." mà phụ đề mới gõ tới "không còn"; cụm 21 và 29 còn hiện 0,4–0,5 s trong khoảng lặng). Do thiết kế gõ theo tỉ lệ ký tự; qa.md chấp nhận.
- [ ] **Hai điểm tuỳ chọn của fact-check delta (D1-a, D4-a):** xem nhãn "mỗi ô = 999" ở 0–12,08 s và 66,1–74,8 s có nêu đơn vị chưa; hai thanh `#` ở 56,6–65,8 s (sắp xếp dài, quét ngắn) có thể bị đọc là "sắp xếp tốn gấp 3 lần". Trong caption dưới đây không nêu tỉ lệ này.
- [ ] **24 fps** (ngoại lệ Lemo, docs/04 ghi chưa xác nhận từng nền tảng) và **bitrate video ~80 kbps** (cảnh tối gần tĩnh; qa.md: khung 1080 xem sạch, không thấy khối vỡ): chưa thử trên nền tảng thật. Xem preview sau khi nền tảng mã hoá lại, nhất là chữ VT323 nhỏ và chữ trong mảng.

## Thông tin chung

- **Nội bộ (không đưa lên caption):** mã tập ALG-14, tập 14/30 của series ALG. Pillar Thuật toán & Lập trình, hình thức explainer. Khái niệm: trên mảng **đã sắp xếp**, bài tìm hai số có tổng bằng target, hai con trỏ (đầu và cuối) thay hai vòng lặp lồng O(n^2) bằng một lượt quét O(n), vì mỗi bước loại một phần tử mà không bỏ sót đáp án. Chưa sắp xếp thì phải sắp xếp trước (O(n log n)), và thiếu sắp xếp thì kết quả sai. Số 499.500 và 999 (n = 1000, không có cặp nào) và 12 cặp so với 6 bước (mảng 7 số, target 10) là **số đếm của code** do `research/code/two_pointers_demo.py` tính, không phải benchmark thời gian, không phải số của thư viện nào.
- **File:** `exports/alg14-two-pointers-giam-vong-lap.vi.mp4` (publisher-prep không có công cụ chạy lệnh nên **chưa tính md5**; người đăng tự tính nếu cần). Số đo theo qa.md (đo lại thật): h264 yuv420p 1080×1920, **24 fps**, AAC 48 kHz stereo, **79,42 s** (≤ 100 s; đo lại 2026-12-07), loudness **−14,0 LUFS**, LRA 2,2 LU, true peak **−2,0 dBTP** (≤ −1,5 đạt), bitrate video ~80 kbps. Chưa có md5 hay hash đối chiếu với bản cũ (nếu có).
- Tên file không theo quy ước `<id>.<lang>.<platform|all>.mp4` của docs/04. Không ảnh hưởng việc đăng.
- **SRT:** `exports/subtitles_vi.srt` (31 cụm kể cả câu outro; ≤ 2 dòng × 30 ký tự, theo qa.md; đọc trực tiếp file: 31 cụm). Phụ đề đã burn vào hình từ 0 s, chữ thường có dấu. Số viết bằng chữ số.
- **Giọng:** VieNeu-TTS, giọng Hải Đăng, chạy local. Giấy phép chỉ dựa trên xác nhận của người dùng ngày 2026-11-27 (mục mở của dự án). Font VT323 (SIL OFL), nhạc và foley tổng hợp bằng code, engine Lemo: `assets/LICENSES.md`, qa.md kết luận đủ.
- **Style:** ascii-crt (phosphor hổ phách), thay cho `neon-tubes` đã đề xuất lúc brief; lý do ghi trong `video/TREATMENT.md`, qa.md chấp nhận. Lưu ý `storyboard.md` và `brief` có thể vẫn ghi `neon-tubes`; publisher-prep không so lại.
- **Nhãn AI** (theo `series/tech-shorts/publish-notes.md` và docs/04): Facebook Reels **bật** khai báo AI (giọng TTS). TikTok **bật** nhãn AI-generated cho tới khi xác minh được quy định (docs/04: chưa xác minh điều kiện bắt buộc). YouTube Shorts không bắt buộc với hoạt hình đồ hoạ, vẫn giữ dòng TTS trong mô tả và trả lời trung thực nếu Studio hỏi. Trên video đã có nhãn "Giọng đọc tạo bằng TTS (AI)" ở outro. Publisher-prep không xác minh lại chính sách nền tảng; người đăng kiểm giao diện lúc đăng.
- **Giới hạn ký tự từng nền tảng:** `docs/04` ghi **chưa xác minh**. Caption TikTok và Facebook dưới đây viết gọn (ước tính bằng mắt, chưa đếm máy), mô tả YouTube dài hơn. Nếu nền tảng báo vượt, áp quy tắc cắt bên dưới.
- **Lịch đăng:** con người chọn, giờ Việt Nam. Theo lịch xoay vòng (§9 backlog) ALG đăng **thứ 2**. Agent không lên lịch, không đăng.
- **Chân mô tả bắt buộc**, nguyên văn trên cả ba nền tảng. Đây không phải tập EXP nên **không** thêm dòng "tình huống giả định" của EXP (nhãn giả định của số đếm đã có trên hình và trong caption). Không dùng dòng "làng hư cấu".

```text
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- **Khi phải cắt vì giới hạn ký tự:** cắt đoạn diễn giải (ví dụ mảng 7 số, điều kiện sắp xếp chi tiết) và nguồn phụ trước; **không** cắt câu "số đếm trên ví dụ giả định, không phải benchmark" và cụm "không có cặp nào" (trường hợp xấu nhất). Luôn giữ **ít nhất một link hạng A (S1)** và dòng chân mô tả. Nguồn đầy đủ để ở mô tả YouTube và comment ghim.
- **Hashtag:** 5–7 thẻ, không dấu, chữ thường; riêng `#Shorts` viết hoa. Chưa có hashtag kênh (tên kênh chưa chốt), không tự đặt. Bộ thẻ dùng: `#twopointers #thuattoan #laptrinh #python #bigo` (5 thẻ), YouTube thêm `#Shorts` (6 thẻ). Không dùng thẻ mã tập.
- **Số và tên:** số bằng chữ số, khớp phụ đề (1.000, 499.500, 999, 12 cặp, 6 bước, n = 1000, target 10, O(n log n), O(n^2)). Không có tên sản phẩm, công ty hay thư viện trong video; caption cũng không thêm. Không thêm benchmark, số giây, hay số liệu ngoài `research/code/output.txt`. Số n = 10, 100, 10.000 trong output.txt **không** dùng trên video nên không đưa vào caption.
- **Không dùng mã tập ALG-14 trong tiêu đề hay caption.**
- **Ảnh bìa:** `exports/poster.jpg` (1080×1920). Đã xem: có đủ tiêu đề "Two Pointers giúp giảm vòng lặp ra sao?", dòng "n = 1000, không có cặp nào đạt target", nhãn "Số đếm trên ví dụ giả định, không phải thời gian đo", tường 500 ô `#` kèm "vòng lồng nhau: 499.500 cặp", "hai con trỏ: 999 bước" với ô đơn và nhãn "mỗi ô = 999", cùng phụ đề đang gõ dở "Hai con trỏ chỉ cần" (thiếu "999 bước."; xem n1). Hook đọc được trong một khung và nhãn giả định có mặt, nên **dùng được làm bìa**. Lưu ý ô đơn rất nhỏ (xem minor m4) và nhãn "mỗi ô = 999" mờ. Phần dưới y > ~1450 trống (tránh vùng UI, chủ ý). Không tự cắt/xuất poster ở bước này. Xem crop từng nền tảng (tránh vùng UI bên phải và đáy).

### Nguồn

ID và URL lấy từ `research/sources.md` của tập này. Publisher-prep không có công cụ web nên **chưa kiểm link**. Theo `fact-check.md`, S1 và S2 đã được fact-checker mở lại ngày 2026-12-06; S3, S4, S5 không dùng làm căn cứ trong script và không được mở lại. Người đăng mở lại link trước khi dán.

| ID | Hạng | Nguồn / URL | Hỗ trợ |
|---|---|---|---|
| S1 | A | M. Hoffmann, "12. Visibility Graphs and 3-Sum", ghi chú bài giảng CG 2009, ETH Zürich (mục 12.3) — http://www.ti.inf.ethz.ch/ew/courses/CG09/materials/v12.pdf | Duyệt 3-Sum trên dãy tăng dần bằng hai chỉ số (đầu và cuối) cho O(n^2); "initial sorting can be done in O(n log n) time"; bất biến "không bộ ba hợp lệ nào chứa s_i và s_l với l < j hoặc l > k". Đây là bài **3-Sum** (hai con trỏ là vòng trong); không có phần 2-Sum riêng |
| S2 | A | Sedgewick & Wayne, Algorithms 4e, mục 1.4 Analysis of Algorithms — https://algs4.cs.princeton.edu/14analysis/ | "The brute-force solution takes time proportional to N^2" (chỉ dùng cho brute force). Trang **không** mô tả hai con trỏ tuyến tính cho 2-Sum |
| E1 | A (tự chạy) | `research/code/two_pointers_demo.py` + `output.txt`, `snippet.py` + `snippet_output.txt` (Python 3.9.6, `python3 -I`) | Mảng [1,3,4,6,8,11,15], target 10: cặp chỉ số (2, 3), brute 12 cặp, hai con trỏ 6 bước. n = 1000 không có cặp: 499.500 và 999. 20.000 ca ngẫu nhiên khớp brute (fact-checker tự chạy 100.000 ca). Phản ví dụ chưa sắp xếp [1,3,4,8,6], target 12: brute tìm được, hai con trỏ báo không có; sau `sorted` thì tìm ra. Không có URL |

S3 (CPython listsort.txt), S4 (Python HOWTO Sorting) có trong `sources.md` nhưng **không dùng** trong script; S5 (Wikipedia 3SUM) hạng C chỉ để truy S1. Cả ba **không** đưa vào caption.

Caption dùng S1 (bắt buộc), thêm S2 ở Facebook/YouTube nếu còn chỗ.

### Bám fact-check

- Mọi con số (499.500, 999, 12, 6) là **số đếm của code** trên ví dụ giả định, không phải thời gian đo hay benchmark. Luôn kèm chữ "ví dụ giả định" và "số đếm, không phải benchmark". **Không viết** "nhanh hơn X lần", "tiết kiệm Y giây", hay so sánh thời gian chạy.
- 499.500 và 999 là **trường hợp xấu nhất (không có cặp nào)** ở n = 1000; giữ cụm "không có cặp nào". "Bước" = một lần cộng a[i] + a[j]; 12 "cặp" của vòng lồng cũng là một lần cộng cho tới khi gặp 4 + 6.
- **Phạm vi:** "ở bài tìm cặp có tổng bằng target, trên mảng đã sắp xếp". **Không viết** "hai con trỏ thay mọi vòng lồng", "luôn nhanh hơn", "không thể nhanh hơn" (kể cả 3-Sum), "hai con trỏ là thuật ngữ chính thức" (chỉ "cách gọi phổ biến"), hay đề cập hash map 2-Sum (không có nguồn trong tập này).
- **Điều kiện sắp xếp:** mảng chưa sắp xếp thì kết quả **sai** (ví dụ [1, 3, 4, 8, 6] target 12 bỏ sót 4 + 8). Chưa sắp xếp thì phải sắp xếp trước, tốn O(n log n); O(n) chỉ là phần quét, tổng O(n log n). "Vẫn nhanh hơn O(n^2) khi n lớn" là so sánh tiệm cận, không nói "với mọi n". Không gắn O(n log n) riêng cho `sorted()` của Python (S3/S4 không nêu tường minh).
- **Suy luận từ nguồn:** S1 chỉ viết trực tiếp cho **3-Sum**. Lập luận "bỏ 1 không mất đáp án" cho 2-Sum là suy ra từ bất biến đó (fact-check #11, đúng toán học, kể cả mảng có trùng). Không viết như thể S1 hay S2 mô tả đúng bài này; nếu nêu nguồn, nói "tài liệu về 3-Sum dùng cùng ý tưởng ở vòng trong".
- S2 chỉ hỗ trợ "brute force tỉ lệ N^2"; không gắn S2 cho n(n-1)/2 hay cho hai con trỏ (fact-check m3).
- Không viết tỉ lệ thanh "sắp xếp gấp 3 lần quét" (D4-a): hình chỉ minh hoạ.
- Script không có OPINION/EXPERIENCE. Caption không thêm ý kiến; nếu buộc phải thêm, câu đó mở bằng "Theo mình".

## TikTok

Caption vi:

```text
Mảng đã sắp xếp, tìm hai số có tổng bằng target: hai con trỏ (đầu và cuối) thay hai vòng lặp lồng nhau bằng một lượt quét.

Ví dụ giả định, n = 1000 và không có cặp nào đạt target: vòng lồng nhau xét hết 499.500 cặp, hai con trỏ chỉ cần 999 bước. Đây là số đếm, không phải benchmark thời gian.

Vì sao được? Mảng tăng dần nên mỗi bước loại một phần tử mà không mất đáp án. Chưa sắp xếp thì kết quả có thể sai: phải sắp xếp trước (O(n log n)).

Nguồn hạng A: http://www.ti.inf.ethz.ch/ew/courses/CG09/materials/v12.pdf (tài liệu về 3-Sum, cùng ý tưởng ở vòng trong)

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#twopointers #thuattoan #laptrinh #python #bigo
```

Bật nhãn AI-generated. Bản en tạm dừng.

## YouTube Shorts

Tiêu đề: **Two Pointers giúp giảm vòng lặp ra sao?** (42 ký tự)

Biến thể (< 100 ký tự):
- **Two Pointers giúp giảm vòng lặp ra sao? (ví dụ giả định)** (59 ký tự)
- **Mảng 1.000 số: 499.500 cặp so với 999 bước (số đếm)** (53 ký tự; hook của video, kèm "giả định" ở dòng đầu mô tả)

Mô tả vi:

```text
Trên mảng đã sắp xếp, bài tìm hai số có tổng bằng target có thể giải bằng hai con trỏ (một ở đầu, một ở cuối) thay cho hai vòng lặp lồng nhau. Video giải thích vì sao mỗi bước loại được một phần tử mà không bỏ sót đáp án, và điều kiện để cách này đúng.

Ví dụ giả định, là số đếm của code chứ không phải benchmark thời gian:
- n = 1000, không có cặp nào đạt target (trường hợp xấu nhất): vòng lồng nhau xét hết 499.500 cặp (n(n-1)/2), hai con trỏ chỉ cần 999 bước.
- Mảng 1, 3, 4, 6, 8, 11, 15, target 10: hai con trỏ ra 4 + 6 sau 6 lần cộng, vòng lồng nhau phải xét tới 12 cặp.

Vì sao bỏ qua được các cặp: mảng tăng dần. Nếu 1 + 8 = 9 đã nhỏ hơn 10 thì 1 cộng bất kỳ số nào giữa i và j (không lớn hơn 8) cũng nhỏ hơn 10, nên bỏ 1 không làm mất đáp án. Đây là suy luận từ cùng ý tưởng ở tài liệu về 3-Sum (S1), không phải trích nguyên văn.

Điều kiện: mảng phải đã sắp xếp. Ví dụ [1, 3, 4, 8, 6], target 12 có 4 + 8 nhưng hai con trỏ báo không có; sắp xếp trước thì tìm ra. Nếu phải sắp xếp trước, chi phí là O(n log n), phần quét là O(n), tổng O(n log n), vẫn nhỏ hơn O(n^2) khi n lớn. O(n) chỉ là phần quét trên mảng đã sắp xếp. Phạm vi video: bài tìm cặp, không phải mọi vòng lặp lồng nhau.

Nguồn:
S1 — M. Hoffmann, ghi chú bài giảng "Visibility Graphs and 3-Sum" (ETH Zürich), mục 12.3: http://www.ti.inf.ethz.ch/ew/courses/CG09/materials/v12.pdf
S2 — Sedgewick & Wayne, Algorithms 4e, mục 1.4 (brute force tỉ lệ N^2): https://algs4.cs.princeton.edu/14analysis/
Số đếm được tính bằng code Python chạy thật (Python 3.9.6); dữ liệu là ví dụ giả định, không phải số đo.

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#twopointers #thuattoan #laptrinh #python #bigo #Shorts
```

Phụ đề đã burn vào hình. Chỉ upload `subtitles_vi.srt` làm phụ đề rời nếu cần, và xem preview để tránh hai lớp phụ đề chồng nhau. Khai báo giọng tổng hợp trung thực nếu Studio hỏi. Bản en tạm dừng.

## Facebook Reels

Caption vi:

```text
Mảng đã sắp xếp, tìm hai số có tổng bằng target: hai con trỏ (đầu và cuối) thay hai vòng lặp lồng nhau bằng một lượt quét, vì mỗi bước loại một phần tử mà không mất đáp án.

Ví dụ giả định, n = 1000 và không có cặp nào đạt target: vòng lồng nhau xét hết 499.500 cặp, hai con trỏ chỉ cần 999 bước. Đây là số đếm của code, không phải benchmark thời gian. Với mảng 1, 3, 4, 6, 8, 11, 15 và target 10: 6 lần cộng so với 12 cặp.

Điều kiện: mảng phải đã sắp xếp, nếu không kết quả có thể sai. Phải sắp xếp trước thì tốn O(n log n), tổng vẫn là O(n log n). Phạm vi video là bài tìm cặp.

Nguồn hạng A: http://www.ti.inf.ethz.ch/ew/courses/CG09/materials/v12.pdf (tài liệu về 3-Sum)
Đọc thêm: https://algs4.cs.princeton.edu/14analysis/

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#twopointers #thuattoan #laptrinh #python #bigo
```

Bật công cụ khai báo AI khi đăng. Bản en tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Bạn đã gặp bài nào mà sắp xếp trước rồi dùng hai con trỏ thì gọn hơn hai vòng for lồng nhau chưa?** (Cố ý không hỏi về tốc độ chạy thực tế, tránh kéo bình luận sang benchmark.)

Nội dung ghim:

> Tóm tắt: trên mảng đã sắp xếp, bài tìm hai số có tổng bằng target dùng hai con trỏ (i ở đầu, j ở cuối): tổng nhỏ hơn thì i tiến, lớn hơn thì j lùi. Ví dụ giả định, là số đếm của code chứ không phải benchmark: n = 1000 và không có cặp nào, vòng lồng nhau xét 499.500 cặp, hai con trỏ 999 bước; mảng 1, 3, 4, 6, 8, 11, 15 với target 10: 6 lần cộng so với 12 cặp. Mảng chưa sắp xếp thì kết quả có thể sai (ví dụ [1, 3, 4, 8, 6], target 12 bỏ sót 4 + 8); phải sắp xếp trước, tốn O(n log n). Nguồn A: S1 http://www.ti.inf.ethz.ch/ew/courses/CG09/materials/v12.pdf (tài liệu về 3-Sum) ; S2 https://algs4.cs.princeton.edu/14analysis/ (brute force tỉ lệ N^2).

Khi trả lời comment:
- Giữ đúng "ví dụ giả định" và "số đếm": 499.500 và 999 là kết quả đếm của code cho n = 1000 không có cặp nào (trường hợp xấu nhất), không phải thời gian đo. Không nói "nhanh hơn X lần" hay đưa số giây.
- Nếu có người hỏi "có thể dùng hash map thay không?": video không nói tới và `sources.md` của tập không có nguồn A/B cho cách này. Không khẳng định bên nào nhanh hơn; chỉ nói video chỉ so vòng lồng với hai con trỏ trên mảng đã sắp xếp.
- Nếu có người hỏi "hai con trỏ thay được mọi vòng lồng không?": không. Video giới hạn ở bài tìm cặp trên mảng đã sắp xếp (câu "ở bài tìm cặp"); không nêu rộng hơn.
- Nếu có người hỏi "có nguồn cho bài 2-Sum không?": S1 viết cho 3-Sum (hai con trỏ ở vòng trong), S2 nói brute force tỉ lệ N^2 và bản sắp xếp + tìm nhị phân; lập luận "bỏ một phần tử không mất đáp án" cho 2-Sum là suy luận từ bất biến của S1. Nói thẳng như vậy, không trích như nguyên văn.
- Nếu có người hỏi "sắp xếp xong thì chỉ số gốc ra sao / có trùng lặp, liệt kê mọi cặp?": video không nói tới. Không khẳng định; có thể dẫn `research/code/two_pointers_demo.py` chỉ để minh hoạ trên ví dụ, không hơn.
- Nếu có người hỏi "Two Pointers là thuật ngữ chính thức?": chỉ là cách gọi phổ biến, không có nguồn A/B định nghĩa tên gọi.
- Nếu có người hỏi "sorted() của Python tốn bao nhiêu?": video chỉ nói sắp xếp trước tốn O(n log n) (theo S1), không gắn riêng cho Python.
- Nếu có người kể sự cố hay tên công ty (vd. bài phỏng vấn): không trích tên công ty hay dữ liệu nội bộ.

## Gợi ý tập tiếp theo

- **Tập kế tiếp cùng series ALG:** **"Sliding Window: tối ưu một bài toán O(n²)"** (nội bộ: ALG-15; repo có thư mục `2026-082-alg15-sliding-window-toi-uu-o-n2`, hiện ở `stage: storyboard`, `qa: pending` theo `status.yaml`, nên chưa sẵn sàng đăng), dự kiến thứ 2 tuần sau. Mạch nối: từ hai con trỏ hai đầu sang cửa sổ trượt (cũng giảm vòng lặp lồng nhau trên dãy). Tên tập lấy từ `status.yaml` của thư mục đó, publisher-prep chưa đối chiếu với `backlog/ke_hoach_210_video_cong_nghe.md`.
- **Lên lịch xoay vòng (§9 backlog):** ALG đăng thứ 2 nên video kế tiếp theo vòng là SYS ngày thứ 3. Backlog không chỉ rõ tập SYS nào; thứ tự đăng do con người chọn, agent không tự chọn.
- Không hứa ngày phát hành trong caption.

## Việc con người làm trước khi đăng

1. Nghe hết checklist ở trên, **ưu tiên**: nhịp 1 (hook: 1.000, 499.500, 999, "ví dụ giả định", 0,00–12,08 s), nhịp 7 ("ô của n lôg n", "ô của n bình phương", 56,60–65,80 s), nhịp 2 (n(n-1)/2, 12,38–17,98 s), nhịp 3 (i, j, a[i], a[j], 18,28–27,24 s), nhịp 8 ("ở bài tìm cặp", 66,10–74,82 s), hai khoảng lặng (54,47–54,90 · 72,22–72,64 s), ngắt nhịp và nhạc có lấn lời không. **Nghe riêng cách đọc "target"** ở nhịp 1, 3, 4, 6 (đọc tiếng Anh). Đánh dấu từng mục `ear?` trong `pronunciation.tsv` thành `ok` hoặc sửa. Nếu có lỗi: tạo lại nhịp đó, render và QA lại.
2. Xem bằng mắt các minor còn mở: m1 (`for i ...:` lệch trái ~12,4–13,4 s), m4 (ô hook 13 px và nhãn "mỗi ô = 999" mờ, 0–12,08 s), m5 (`~` trong `~ n^2`, ~14,5–18,0 s), D1-a và D4-a (nhãn đơn vị và hai thanh nhịp 7), phụ đề ngắn/sát giới hạn (cụm 22, 1,56 s), n1 (khung bìa) và n2 (phụ đề trễ cuối cụm).
3. Nếu sửa bất kỳ chữ trên hình hay lời đọc: chạy lại build, QA lại các frame bị ảnh hưởng; đổi chữ thì cần fact-check delta.
4. Cho fact-checker đọc nhanh caption/mô tả/ghim trên cả ba nền tảng (chưa được đọc làm văn bản đăng bài). Đối chiếu mục "Bám fact-check": không có "nhanh hơn X lần", "mọi vòng lồng", "thuật ngữ chính thức", hash map, số liệu ngoài `output.txt`; nguồn nêu S1 là 3-Sum.
5. Người điều phối: đồng bộ `status.yaml` (`stage` hiện là `qa`, hai gate đã passed; `languages` còn `en`). **Giữ `stage` ở `qa`, chưa chuyển `publish-ready`, cho tới khi bước 1 (nghe `ear?`) và bước 6 (xem bản nháp trên nền tảng) xong.** Không tự điền `published`.
6. Đăng bản nháp/riêng tư trên ba app để xem preview: 24 fps và bitrate video ~80 kbps sau khi nền tảng mã hoá lại (chữ VT323 và nét `+----+` của mảng còn đọc rõ không); nút UI bên phải so với nhãn gần x 900 và phụ đề; hai chuyển cảnh (nhịp 1→2 ở ~12,1–12,4 s và nhịp 5→6 ở ~47,0–47,4 s; chưa đo lại, xem bằng mắt); chữ nhỏ nhất (~35 px) trên điện thoại.
7. Bật nhãn AI: Facebook Reels bật khai báo AI, TikTok bật AI-generated, YouTube trả lời trung thực nếu Studio hỏi. Giữ nguyên dòng chân mô tả (TTS) và ít nhất link S1 trên mỗi caption. Kiểm giới hạn ký tự từng nền tảng (docs/04 ghi chưa xác minh); nếu vượt thì cắt theo quy tắc ở "Thông tin chung".
8. Mở lại S1 và S2 trước khi dán (publisher-prep chưa kiểm link). S1 là link `http://` (không phải https) của máy chủ ETH, tải PDF; kiểm link còn sống và trình duyệt/app không chặn.
9. Chọn bìa: `poster.jpg` (dùng được; lưu ý ô đơn nhỏ) hoặc khung khác (0–2 s, hoặc ~10,0–10,3 s có đủ "999 bước", xem n1); xem crop từng nền tảng.
10. Xác nhận giấy phép VieNeu-TTS (mục mở của dự án; hiện chỉ dựa trên xác nhận ngày 2026-11-27).
11. Chọn lịch đăng (ALG vào thứ 2). Con người tự đăng. Đăng xong mới ghi URL vào `status.yaml` và chuyển stage. Agent không publish.
