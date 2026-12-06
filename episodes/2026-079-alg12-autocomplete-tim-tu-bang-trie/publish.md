# Publish — 2026-079-alg12-autocomplete-tim-tu-bang-trie

> ## NHÁP — KHÔNG ĐĂNG
> **Gate QA chưa passed** (`status.yaml`: `gates.qa: pending`, `stage: production`). Cần: (1) loudnorm + (2) QA lần 2 + (3) người nghe VO trước khi dùng file này. Mọi nội dung bên dưới là bản chuẩn bị sớm; số đo và danh sách lỗi có thể đổi sau khi dựng lại video.

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` trong `status.yaml` để trống. Chỉ có bản vi, bản en đang tạm dừng.

## Điều kiện đầu vào

- Fact-check: **passed** theo `status.yaml` và `fact-check.md` (2026-12-06; 0 blocker, 0 major, 8 minor, 1 nit; minor không chặn gate). Script đã kiểm là v1. Chưa có delta fact-check cho chữ trên hình của video đã dựng (không thấy trong `fact-check.md` đã đọc 40 dòng đầu; chưa xác nhận).
- QA: **pending** theo `status.yaml`. `qa.md` hiện có là lần 1 (2026-12-06) với verdict **FAILED** (0 blocker, 3 major M1 đến M3, 6 minor m1 đến m6). Theo người điều phối: lỗi chưa đóng hết; QA lần 2 **chưa chạy**. Publisher-prep không biết M1 đến M3 đã sửa hay chưa; coi như **còn mở**.
- Âm thanh: mp4 **chưa xác nhận đã qua `loudnorm.py`**. Số đo do người điều phối (không phải qa.md): −14,2 LUFS, LRA 2,0, true peak −1,6 dBFS, 77,71 s. qa.md lần 1 ghi −14,0 LUFS, LRA 2,1, true peak −1,9 dBTP, 77,708 s (bản video khác lần đo). Dùng số đo sau khi loudnorm và QA lần 2.
- **Chưa ai nghe toàn bộ âm thanh**: mọi mục `pronunciation.tsv` (27 mục) đều `ear?` (file ghi "Chưa nghe thử").
- `stage` đang `production`; `languages: [vi, en]` trong khi bản en tạm dừng. Publisher-prep không sửa `status.yaml`.
- Caption/mô tả/ghim dưới đây **chưa được fact-checker đọc với tư cách văn bản đăng bài**. Chúng chỉ dùng lại câu chữ của script v1 đã qua fact-check và `research/code/output.txt` (qua `sources.md`), không thêm khẳng định mới.
- Mốc thời gian lấy từ `assets/audio/vo.vi/vo.json` (9 nhịp + outro; `total` 76,52 s; `gap` 0,3 s). Cột "planned" và ước ≈ 80–86 s của script không dùng. Phim dài 77,71 s (số đo của người điều phối), dài hơn VO 76,52 s khoảng 1,2 s (chưa rõ phần đuôi/đầu; chưa kiểm).

## Điều kiện còn mở và checklist nghe tai

Mốc nhịp (`vo.json`, start đến start + duration): 1 = 0,00–6,08 · 2 = 6,38–10,54 · 3 = 10,84–19,64 · 4 = 19,94–27,14 · 5 = 27,44–38,64 · 6 = 38,94–45,98 · 7 = 46,28–58,04 · 8 = 58,34–67,14 · 9 = 67,44–73,12 · outro = 73,72–76,52. Khớp mốc cụm phụ đề trong `subtitles_vi.srt` (35 cụm; cụm 4 bắt đầu 6,38; cụm 6 bắt đầu 10,84; cụm 10 bắt đầu 19,94; cụm 14 bắt đầu 27,44; cụm 19 bắt đầu 38,94; cụm 22 bắt đầu 46,28; cụm 27 bắt đầu 58,34; cụm 32 bắt đầu 67,44; cụm 35 bắt đầu 73,72).

Cột ASR lấy từ `asr_diffs` trong `vo.json` (Whisper chạy trên lời đọc): chỉ gợi ý nơi dễ sai, không thay cho nghe thật. Cần nghe liền 0,00 đến 76,52 s rồi xem lại một lượt tắt tiếng. Lưu ý: qa.md ghi "agent báo Whisper nghe sai car/card/care/cart", nên ASR không đáng tin ở các từ này.

- [ ] **Nhịp 1, 0,00–6,08 s: hook. Ưu tiên cao nhất.** `tts` đọc "Gõ ca, ra ca, các, ke, cát" cho "car, card, care, cart"; ASR nghe "vọ cà da cà" (lệch nhiều). Nghe có nhận ra bốn từ tiếng Anh car, card, care, cart không; nếu không thì đổi `tts` trong `pronunciation.tsv` rồi tạo lại nhịp. "tám từ này là dữ liệu giả định" phải rõ (nhãn giả định của cả tập).
- [ ] **Nhịp 2, 6,38–10,54 s.** "trai" cho "Trie" (ASR không lệch ở "trai"; lệch "từng từ" thành "tương tư"). Nghe "kiểm từng từ trong danh sách" và "Trie đi thẳng tới nhánh của tiền tố" không bị nuốt.
- [ ] **Nhịp 3, 10,84–19,64 s. Ưu tiên cao.** "trai", "ri-tri-vồ" (retrieval; ASR nghe "tư vi chi vô", lệch), "nốt" (node), "hai mươi bảy ký tự", "mười ba nốt", "tính cả gốc" (ASR nghe "gốc" thành "khóc"; **không được nuốt**, đây là hedge đếm cả gốc). Phụ đề cụm 6 đến 9 (10,84–19,90 s).
- [ ] **Nhịp 4, 19,94–27,14 s.** "ca" (car), "ba bước", "xê ích-xì" (cx; ASR nghe "xe", lệch). Nghe "không phụ thuộc số từ trong cây" và "dừng sau một bước" rõ.
- [ ] **Nhịp 5, 27,44–38,64 s. Ưu tiên cao.** "ca, các, ke, cát" (ASR nghe "giá", "cắt cây cắt", lệch), "xê" (c đứng riêng; ASR nghe "c", gần đúng), **"Chỉ bước tìm nốt tăng theo độ dài tiền tố; bước liệt kê tăng theo số nốt phải duyệt"** và chữ **"thường"** ("thường kéo cả cây con lớn") không được nuốt (hedge theo fact-check m3, m4).
- [ ] **Nhịp 6, 38,94–45,98 s. Ưu tiên.** "ca" (ASR nghe "cá"), "ke" (ASR nghe "kè"). Nghe "ca không phải từ trong danh sách, mà vẫn có gợi ý" và phân biệt "ca" (tiền tố) với "ca" (car, vừa là từ). Cụm "cờ kết thúc từ" rõ.
- [ ] **Nhịp 7, 46,28–58,04 s. Ưu tiên cao.** "đích" (dict, đọc "một đích"; ASR không lệch nhưng chữ "dict" phát âm thành "đích" có thể gây hiểu nhầm), "pri" (pre; ASR nghe "chung tiền" thành "trung tiện", chú ý "chung tiền tố" không được nghe thành từ khác), "một trăm lẻ bốn", "tám nghìn năm trăm lẻ chín", "vì ít chia sẻ", "trong demo" (hedge, không được nuốt). Phụ đề cụm 22 đến 26 (46,28–58,30 s).
- [ ] **Nhịp 8, 58,34–67,14 s. Ưu tiên.** "bai-sếch" (bisect; ASR nghe "bài sách", lệch). "Trie không phải cách duy nhất", "chín tiền tố thử", **"Demo này chưa gồm xếp hạng"** và "thứ tự ở đây chỉ là chữ cái" không được nuốt. Phụ đề cụm 27 đến 31.
- [ ] **Nhịp 9, 67,44–73,12 s.** "trai" (ASR nghe "tra"), "đổi lại bằng bộ nhớ", "Demo này chưa gồm xếp hạng" rõ. Đối chiếu dấu đóng đỏ "CHƯA GỒM XẾP HẠNG" trên hình (qa.md M3, xem bên dưới).
- [ ] **Outro, 73,72–76,52 s.** Đúng "Follow kênh và ấn thích để không bỏ lỡ video mới!", không có tiếng thừa. Nhãn "Giọng đọc tạo bằng TTS (AI)" hiện ở outro (qa.md: hiện trọn từ ~76 s; mốc này **lệch** với outro VO bắt đầu 73,72 s, cần xem lại bản mới).
- [ ] **Khoảng lặng giữa nhịp** (đo theo `vo.json`, gap 0,3 s): 6,08–6,38 · 10,54–10,84 · 19,64–19,94 · 27,14–27,44 · 38,64–38,94 · 45,98–46,28 · 58,04–58,34 · 67,14–67,44 · 73,12–73,72 s (khe cuối 0,6 s trước outro). Nghe có tự nhiên không. **Lệch với qa.md:** qa.md ghi hai khoảng lặng đo được (−45 dB) tại 71,42–71,78 s (0,36 s, "trước dấu đóng") và đuôi 77,43–77,7 s; nhưng 71,42–71,78 s nằm **giữa nhịp 9** theo `vo.json` (67,44–73,12 s), không phải khe giữa nhịp. Có thể là bản video khác VO, hoặc ngắt trong nhịp 9: cần nghe. qa.md cũng nói hai khoảng ở ~38,5 s và 71,4 s "cần người nghe".
- [ ] **Cụm ngắn:** cụm 29 "9 tiền tố thử." (1,40 s, ngắn nhất theo qa.md; srt: 62,40–63,80 s), cụm 12–13 và cụm 34 "Demo này chưa gồm xếp hạng." (1,84 s): nghe có bị dồn không.
- [ ] **Nhạc/foley không lấn lời** (qa.md chỉ kiểm bằng số đo; chưa ai tách lớp nghe): nghe ở nhịp 1, nhịp 7 (nhiều số), và **âm thanh dấu đóng** (cuối nhịp 9, ~72,9–73,4 s theo qa.md).
- [ ] Các mục `ear?` còn lại (số trần 1, 3, 9, 10, 13, 26, 27, 30; "Python"): đã nằm trong các nhịp trên; khi nghe, đánh dấu từng mục `ok` hoặc ghi cách đọc mới vào `pronunciation.tsv`. Danh sách đầy đủ cần nghe theo qa.md: "Trie → trai", "car → ca", "card → các", "care → ke", "cart → cát", "node → nốt", "dict → đích", "bisect → bai-sếch", "cx → xê ích-xì", "pre → pri", "như c thường kéo", 8509, 104, 1000.

Nếu nghe thấy thiếu hoặc sai chữ hay thuật ngữ không rõ: tạo lại nhịp đó, chạy lại timing, render rồi QA lại. Không sửa phụ đề cho khớp một lời đọc sai.

### Lỗi/blocker còn mở (từ qa.md lần 1, VERDICT FAILED; chưa có QA lần 2)

Trạng thái đã sửa hay chưa: **không biết**. Chỉ được bỏ khỏi danh sách sau QA lần 2.

- [ ] **M1 (50,5–54,0 s, hình 4, nhịp 7):** cụm một cột lệch tâm −42 px so với x=540 (47,5–48,5 s lệch −32 px). Đề xuất của qa.md: dấu giữ chỗ cho cột phải hoặc vẽ hai cột đồng thời.
- [ ] **M2 (57,2–58,0 s, hình 4):** SourceTag "Sedgewick & Wayne, slide 18: ..." chưa viết xong khi lướt sang hình 5 (~58,0 s). Đề xuất: viết sớm hơn hoặc giữ hình 4 thêm ≥ 1,5 s.
- [ ] **M3 (72,9–73,4 s, dấu đóng đỏ "CHƯA GỒM XẾP HẠNG"):** hiện trọn chỉ ~0,3–0,4 s rồi bị lướt ra. Đề xuất: giữ ≥ 1,0 s trước khi lướt. Đây là hedge về xếp hạng; phải đọc được trước khi đăng.
- [ ] **m1 (11,5–19,5 s):** cây vẽ dần nên bbox lệch tâm (−40 px đến +7 px); xong thì đối xứng.
- [ ] **m2 (26,5–34 s):** vùng gạch chéo quanh cây con `car` cắt qua nhãn cạnh `d`, `e`, `t` (chồng hình không có chủ ý).
- [ ] **m3 (60,0–66,5 s, hình 5):** thân hình lệch −3,5 px.
- [ ] **m4 (cỡ chữ):** code 24 px, nhãn mono nhỏ nhất 26 px, nhiều nhãn ~28–30 px, dưới tối thiểu 30/34 px của series. Chủ kênh quyết, không coi là blocker.
- [ ] **m5:** hở 11 px giữa các nhãn `g|ndog` (< 12); qa.md không thấy chạm/đè.
- [ ] **m6:** các lần lướt ngang (6,3–7,0 s; 45,7–46,5 s; 58,1–58,6 s; 67,4–68 s; 73,4–74 s) đi qua giấy trống; ở 6,3 s và 67,6 s khung gần như trống ~0,5 s mỗi lần; chấp nhận theo qa.md.
- [ ] **24 fps** (ngoại lệ series Lemo, chưa thử trên từng nền tảng) và **loudnorm chưa xác nhận** (xem trên).

## Thông tin chung

- **Nội bộ (không đưa lên caption):** mã tập ALG-12, tập 12/30 của series ALG (chặng 2). Pillar Thuật toán & Lập trình (hình thức giải thích). Khái niệm: autocomplete theo tiền tố có thể dùng trie (mỗi cạnh một ký tự, từ chung phần đầu dùng chung đường đi); tìm node tiền tố tốn số bước bằng độ dài tiền tố; liệt kê gợi ý tăng theo số node cây con phải duyệt (suy luận từ thuật toán, không phải kết luận của sách); `ca` không phải từ trong danh sách nhưng vẫn có gợi ý, cần cờ kết thúc từ; đổi lại bằng số node (bộ nhớ); danh sách sắp xếp kèm bisect cho cùng kết quả trên 9 tiền tố thử; demo chưa gồm xếp hạng. **Mọi từ, số (8 từ, 27 ký tự, 13 node gồm gốc, 26 từ `pre`+a..z: 104 ký tự, 30 node; 1000 từ ngẫu nhiên 10 chữ cái: 10000 ký tự, 8509 node; 973 từ giả định, 9 tiền tố) là DỮ LIỆU GIẢ ĐỊNH do code đếm** (`research/code/trie_demo.py`, `output.txt`; Python 3.9.6, `python3 -I`), **không phải benchmark, không đo thời gian chạy, không đo byte bộ nhớ**.
- **File:** `exports/alg12-autocomplete-tim-tu-bang-trie.vi.mp4` (tên theo qa.md; chưa tính md5). Số đo **tạm** (chưa loudnorm xác nhận): h264 yuv420p 1080×1920, 24 fps, AAC 48 kHz stereo (theo qa.md lần 1); dài 77,71 s (≤ 100 s), −14,2 LUFS, LRA 2,0, true peak −1,6 dBFS (do người điều phối đo; qa.md lần 1 ghi số khác, xem "Điều kiện đầu vào"). Bitrate chưa đo.
- **SRT:** `exports/subtitles_vi.srt` (35 cụm kể cả câu outro, đã đọc trực tiếp file; qa.md ghi ≤ 2 dòng × 30 ký tự; không tự đếm lại từng ký tự). Phụ đề đã burn vào hình dưới dạng thẻ NOTE. Số viết bằng chữ số. Cụm cuối 73,72–77,12 s theo srt. Cụm 7 kết bằng "các từ chung phần đầu" và cụm 8 mở bằng "dùng chung đường đi." (ngắt giữa câu, chỉ là cách chia dòng).
- **Giọng:** VieNeu-TTS, giọng Hải Đăng, chạy local. Giấy phép chỉ dựa trên xác nhận của người dùng ngày 2026-11-27 (mục mở của dự án). Font Patrick Hand, JetBrains Mono (OFL), sample VCSL/VSCO CC0, foley tổng hợp: `assets/LICENSES.md`, qa.md lần 1 kết luận đạt.
- **Style:** Lemo-Opuscar `blueprint` (theo qa.md; khác tập kề 078 và 080).
- **Nhãn AI** (theo `series/tech-shorts/publish-notes.md` và docs/04): Facebook Reels **bật** khai báo AI (giọng TTS). TikTok **bật** nhãn AI-generated cho tới khi xác minh được quy định. YouTube Shorts không bắt buộc với hoạt hình đồ hoạ, vẫn giữ dòng TTS trong mô tả và trả lời trung thực nếu Studio hỏi. Trên video có nhãn "Giọng đọc tạo bằng TTS (AI)" ở outro. Người đăng kiểm giao diện lúc đăng.
- **Giới hạn ký tự từng nền tảng:** `docs/04` ghi **chưa xác minh**. Số ký tự trong file này **chưa đếm** bằng công cụ (chỉ ước): TikTok ≈ 900, Facebook ≈ 1.000, mô tả YouTube ≈ 2.100. Nếu nền tảng báo vượt, áp quy tắc cắt bên dưới.
- **Lịch đăng:** con người chọn, giờ Việt Nam. Publisher-prep chưa mở lại §9 backlog nên không chỉ ngày. Agent không lên lịch, không đăng.
- **Chân mô tả bắt buộc**, nguyên văn trên cả ba nền tảng. Đây không phải tập EXP nên **không** thêm dòng "tình huống giả định" của EXP (nhãn "dữ liệu giả định" đã có trên hình và trong caption). Không dùng dòng "làng hư cấu".

```text
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- **Khi phải cắt vì giới hạn ký tự:** cắt đoạn diễn giải (bisect, 26 từ `pre`, `is_word`) và nguồn phụ (S1 nếu đã có S4) trước; **không** cắt cụm "dữ liệu giả định", "tính cả gốc", "không phải benchmark", "chưa gồm xếp hạng", "không phải cách duy nhất", "trong demo". Luôn giữ ít nhất **một link hạng A (S4)** và dòng chân mô tả.
- **Hashtag:** 5–6 thẻ, không dấu, chữ thường; riêng `#Shorts` viết hoa. Chưa có hashtag kênh (tên kênh chưa chốt), không tự đặt. Bộ thẻ dùng: `#trie #autocomplete #thuattoan #laptrinh #python` (5 thẻ), YouTube thêm `#Shorts` (6 thẻ). Không dùng thẻ mã tập.
- **Số và tên:** số bằng chữ số, khớp phụ đề (8, 27, 13, 3, 1, 26, 104, 30, 1000, 10, 8509, 9). Tên ngoài video không đưa thêm: chỉ trie, Python, `bisect`, `dict` (đều có trong VO/hình). **Không** nêu sản phẩm, công ty hay ứng dụng nào dùng trie hay autocomplete; **không** nêu năm hay tên người phát minh trie.
- **Không dùng mã tập ALG-12 trong tiêu đề hay caption.**
- **Ảnh bìa:** `exports/poster.jpg`. qa.md lần 1 ghi frame đầu/poster đủ tiêu đề, ô gõ, 4 kết quả, lưới 8 từ, nhãn giả định, NOTE 1. Chưa mở lại ảnh ở bước này; xem lại sau khi dựng lại.

### Nguồn

ID và URL lấy từ `research/sources.md` của tập này. Publisher-prep không có công cụ web nên **chưa kiểm link**. Theo `sources.md`, researcher đã mở nguồn ngày 2026-12-06; theo `fact-check.md`, fact-checker tự mở lại S1 và S4 cùng ngày (S2, S3 không dùng làm căn cứ).

| ID | Hạng | Nguồn / URL | Hỗ trợ |
|---|---|---|---|
| S1 | B | Sedgewick, Wayne, *Algorithms* 4th ed., slide "5.2 Tries" (Princeton) — https://algs4.cs.princeton.edu/lectures/keynote/52Tries.pdf | Slide 7: "from retrieval, but pronounced 'try'"; slide 8–11 tìm theo ký tự, miss/hit; slide 18 "sublinear space possible if many short strings share common prefixes"; slide 43–44 prefix match, `keysWithPrefix` = tìm subtrie rồi collect. Hạng B, **không** tính vào "nguồn hạng A". Slide **không** nói sản phẩm nào dùng trie |
| S4 | A | Python docs, `bisect` — https://docs.python.org/3/library/bisect.html | `bisect_left` tìm điểm chèn giữ danh sách có thứ tự; dùng mô tả phương án danh sách sắp xếp + bisect. Chỉ hỗ trợ cách mô tả `bisect_left`; **không** nói bisect nhanh/chậm hơn trie |
| E1 | A (tự chạy) | `research/code/trie_demo.py` + `output.txt` (Python 3.9.6, `python3 -I`) | 8 từ, 27 ký tự, 13 node; `autocomplete('car')`; số bước = độ dài tiền tố; `cx` dừng sau 1 bước; `ca` không phải từ nhưng có gợi ý; 26 từ `pre`: 104 ký tự, 30 node; 1000 từ ngẫu nhiên: 8509 node; trie, quét, bisect khớp trên 9 tiền tố (973 từ, seed 12). Không có URL |

S2 và S3 (trang web mục 5.2, `TrieST.java`) có trong `sources.md` nhưng không dùng làm căn cứ; không đưa vào caption. Caption dùng S4 (link hạng A) ở TikTok; S1 (hạng B, ghi rõ) và S4 ở Facebook và mô tả YouTube. Không có nguồn cho việc sản phẩm thật dùng trie hay cách xếp hạng gợi ý (`sources.md` mục "Không tìm được nguồn"), nên caption không nói.

### Bám fact-check

- **Dữ liệu và số là giả định:** 8 từ, 27 ký tự, 13 node, 26 từ `pre`, 1000 từ, 8509 node, 973 từ chỉ đúng với demo code. Luôn kèm "dữ liệu giả định" hoặc "trong demo". **KHÔNG viết** "benchmark", "nhanh gấp N lần", "tốn X byte", "trie nhanh hơn hash", "trie nhanh hơn bisect/danh sách", "chỉ trie làm được".
- **Không so thẳng 30 với 8509:** hai tập khác cỡ (fact-check m6). Nếu nhắc cả hai, nói tỉ lệ node trên ký tự (30/104 so với 8509/10000) hoặc "chung tiền tố thì ít node, ngẫu nhiên thì gần bằng số ký tự".
- **"Không phụ thuộc số từ" (nhịp 4):** chỉ nói về **số bước** (số cạnh đi qua) bằng độ dài tiền tố; **KHÔNG viết** "O(L)", "thời gian không đổi", "luôn nhanh" (fact-check m2).
- **"Bước liệt kê tăng theo số node phải duyệt":** là suy luận từ thuật toán, không phải câu của sách; **KHÔNG gắn** cho S1 như câu nguyên văn, không dùng Big-O (fact-check m3). "Tiền tố ngắn thường kéo cây con lớn" là xu hướng, giữ "thường" hoặc "trong ví dụ này" (m4).
- **"Mỗi node là một dict":** chỉ trong demo; sách dùng mảng R link (m5). **KHÔNG viết** "trie luôn tốn bộ nhớ".
- **Bisect:** chỉ "cùng kết quả trên 9 tiền tố thử" (m7); **KHÔNG viết** "tương đương" như một đẳng thức tổng quát hay "bisect nhanh hơn".
- **Xếp hạng:** chỉ "demo này chưa gồm xếp hạng" (hạn định vào demo). **KHÔNG viết** "trie không xếp hạng được" hay "sản phẩm thật còn xếp hạng/sửa lỗi gõ" như sự thật có nguồn (m8).
- **Sản phẩm/lịch sử:** **KHÔNG viết** sản phẩm hay công ty nào dùng trie; không nêu năm hay người phát minh trie (không có nguồn hạng A đọc được). "Autocomplete là ví dụ ứng dụng của prefix match" chỉ theo S1 slide 43, không phải bằng chứng cài đặt.
- **ASCII:** demo chỉ ASCII; **KHÔNG viết** gì về tiếng Việt có dấu hay Unicode.
- Script không có OPINION/EXPERIENCE. Caption không thêm ý kiến; nếu buộc phải thêm, câu đó mở bằng "Theo mình".

## TikTok

Caption vi:

```text
Gõ car, ra car, card, care, cart: làm sao tìm nhanh mà không xét từng từ? Một cách là trie (từ retrieval, đọc là "try"): mỗi cạnh một ký tự, đi theo tiền tố tới đúng nhánh rồi liệt kê các từ bên dưới; đổi lại bằng số node. Mọi từ và số trong video là dữ liệu giả định, trong demo. Trie không phải cách duy nhất, và demo này chưa gồm xếp hạng.

Nguồn hạng A: https://docs.python.org/3/library/bisect.html (Python docs, bisect)

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#trie #autocomplete #thuattoan #laptrinh #python
```

Độ dài ước ≈ 650 ký tự (chưa đếm bằng công cụ). Bật nhãn AI-generated. Bản en tạm dừng.

## YouTube Shorts

Tiêu đề: **Autocomplete tìm từ nhanh bằng cách nào?** (44 ký tự, đếm tay)

Biến thể (< 100 ký tự):
- **Autocomplete tìm từ nhanh bằng cách nào? (dữ liệu giả định)** (≈ 59 ký tự)
- **Trie và tìm theo tiền tố: ví dụ giả định bằng Python** (≈ 52 ký tự)

Mô tả vi:

```text
Gõ car, ra car, card, care, cart: làm sao tìm nhanh mà không xét từng từ? Video giải thích trie bằng 8 từ giả định; mọi từ và số trong video là dữ liệu giả định, đếm bằng code Python 3.9.6.

Trie (từ retrieval, đọc là "try"): mỗi cạnh là một ký tự, các từ chung phần đầu dùng chung đường đi. Với 8 từ, 27 ký tự, trie chỉ có 13 node (tính cả gốc). Tìm tiền tố "car" đi đúng 3 bước (số cạnh đi qua, không phải thời gian); gõ "cx" thì dừng sau 1 bước vì không có đường. Từ node tiền tố, duyệt cây con bên dưới để liệt kê gợi ý theo thứ tự chữ cái. Bước tìm node tăng theo độ dài tiền tố, bước liệt kê tăng theo số node cây con phải duyệt (suy luận từ thuật toán, không phải kết luận của sách), nên tiền tố ngắn như "c" thường kéo cả cây con lớn. "ca" không phải từ trong danh sách nhưng vẫn có gợi ý, còn "car" vừa là từ vừa là tiền tố của card, care, cart, nên cần cờ kết thúc từ.

Cái giá là bộ nhớ. Trong demo, mỗi node là một dict. 26 từ chung tiền tố "pre" (104 ký tự) chỉ có 30 node; 1000 từ ngẫu nhiên 10 chữ cái (10000 ký tự) ra 8509 node vì ít chia sẻ. Đây là đếm node, không phải byte, và hai tập khác cỡ nên không so thẳng 30 với 8509.

Trie không phải cách duy nhất: danh sách sắp xếp kèm bisect cho cùng kết quả trên 9 tiền tố thử. Demo này chưa gồm xếp hạng; thứ tự ở đây chỉ là chữ cái. Demo dùng ASCII, không nêu sản phẩm cụ thể, không phải benchmark.

Nguồn:
- Python docs, bisect (hạng A): https://docs.python.org/3/library/bisect.html
- Sedgewick và Wayne, Algorithms, slide 5.2 Tries (hạng B): https://algs4.cs.princeton.edu/lectures/keynote/52Tries.pdf
Các số 8, 27, 13, 26, 104, 30, 1000, 8509 đến từ code Python 3.9.6 chạy thật trên dữ liệu giả định.

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#trie #autocomplete #thuattoan #laptrinh #python #Shorts
```

Độ dài ước ≈ 2.100 ký tự (chưa đếm bằng công cụ). Phụ đề đã burn vào hình dưới dạng thẻ NOTE. Chỉ upload `subtitles_vi.srt` làm phụ đề rời nếu cần, và xem preview để tránh hai lớp phụ đề chồng nhau. Khai báo giọng tổng hợp trung thực nếu Studio hỏi. Bản en tạm dừng.

## Facebook Reels

Caption vi:

```text
Gõ car, ra car, card, care, cart: làm sao tìm nhanh mà không xét từng từ? Một cách là trie (từ retrieval, đọc là "try"): mỗi cạnh một ký tự, các từ chung phần đầu dùng chung đường đi. Với 8 từ giả định (27 ký tự) trie có 13 node; tìm "car" đi đúng 3 bước, rồi duyệt cây con bên dưới để liệt kê gợi ý.

Cái giá là bộ nhớ: trong demo, 26 từ chung tiền tố "pre" chỉ có 30 node, còn 1000 từ ngẫu nhiên ra 8509 node vì ít chia sẻ (hai tập khác cỡ). Trie không phải cách duy nhất (danh sách sắp xếp kèm bisect cho cùng kết quả trên 9 tiền tố thử), và demo này chưa gồm xếp hạng. Mọi từ và số là dữ liệu giả định, không phải benchmark.

Nguồn:
- https://docs.python.org/3/library/bisect.html (hạng A, Python docs)
- https://algs4.cs.princeton.edu/lectures/keynote/52Tries.pdf (hạng B, Sedgewick và Wayne)

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#trie #autocomplete #thuattoan #laptrinh #python
```

Độ dài ước ≈ 1.000 ký tự (chưa đếm bằng công cụ). Bật công cụ khai báo AI khi đăng. Bản en tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Khi cần tìm theo tiền tố (gợi ý, lọc danh sách), bạn thường chọn trie, danh sách sắp xếp kèm tìm nhị phân, hay cách khác, và vì sao?** (Cố ý không hỏi "app nào dùng trie" hay về tốc độ, tránh kéo bình luận sang tên sản phẩm hoặc benchmark.)

Nội dung ghim:

> Tóm tắt: trie đi theo từng ký tự của tiền tố tới đúng nhánh rồi liệt kê các từ bên dưới; đổi lại bằng số node (bộ nhớ). Các từ và số trong video (8 từ, 13 node; 26 từ `pre` 30 node; 1000 từ ngẫu nhiên 8509 node) là dữ liệu giả định do code đếm, không phải benchmark, không phải byte. Trie không phải cách duy nhất và demo chưa gồm xếp hạng. Nguồn A: https://docs.python.org/3/library/bisect.html

Khi trả lời comment:
- Giữ đúng "dữ liệu giả định": mọi số chỉ đúng với demo (ASCII, dict mỗi node), không phải benchmark, không phải đo thời gian.
- Nếu có người hỏi "trie có nhanh hơn hash/bisect không?": video không khẳng định; chỉ nói trie không phải cách duy nhất và bisect cho cùng kết quả trên 9 tiền tố thử. Không trả lời "nhanh hơn" hay "chậm hơn", không đưa số ngoài video.
- Nếu có người hỏi "Google/ứng dụng X có dùng trie không?": `sources.md` không có nguồn; không khẳng định, dẫn họ tới tài liệu chính thức của sản phẩm đó.
- Nếu có người hỏi về xếp hạng, sửa lỗi gõ, top-k: video chỉ nói demo chưa gồm xếp hạng; `sources.md` không có nguồn đủ để trả lời; không trả lời bằng số hay cách làm của sản phẩm thật.
- Nếu có người hỏi về tiếng Việt có dấu/Unicode: demo chỉ dùng ASCII; không có nguồn trong tập này; không khẳng định.
- Nếu có người hỏi về độ phức tạp Big-O hoặc bộ nhớ theo byte: video chỉ nói số bước theo độ dài tiền tố và số node; không đưa O(...), không đưa byte.
- Nếu có người hỏi lịch sử (ai phát minh trie, năm nào): video không nêu, `sources.md` không có nguồn hạng A đọc được; không trả lời.
- Nếu có người kể sự cố hay tên công ty: không trích tên công ty hay dữ liệu nội bộ.

## Gợi ý tập tiếp theo

- **Tập kế tiếp cùng series ALG:** nội bộ ALG-13; thư mục `episodes/2026-080-alg13-tim-phan-tu-trung-trong-1-trieu-ban-ghi/` có trong git status (tên thư mục: "Tìm phần tử trùng trong 1 triệu bản ghi"). **Chưa đối chiếu tên với `backlog/ke_hoach_210_video_cong_nghe.md` (publisher-prep chưa mở lại backlog)**; người điều phối kiểm tên và mạch nối trước khi dùng.
- **Lịch xoay vòng (§9 backlog):** publisher-prep chưa mở lại §9 nên không chỉ ngày hay tập SYS cụ thể; thứ tự đăng do con người chọn.
- Không hứa ngày phát hành trong caption.

## Việc con người làm trước khi đăng

1. **Không đăng cho tới khi `gates.qa: passed`.** Đóng M1, M2, M3 (qa.md lần 1) bằng dựng lại, chạy lại **loudnorm** (xác nhận mp4 cuối đã qua `loudnorm.py`; −14,2 LUFS và true peak −1,6 dBFS là số đo của người điều phối, chưa đối chiếu với đích −14 LUFS và ≤ −1,5 dBTP), rồi **QA lần 2** (độc lập). Chỉ sau đó cập nhật số đo trong file này.
2. Nghe hết checklist ở trên, **ưu tiên**: nhịp 1 (hook, bốn từ car/card/care/cart; 0,00–6,08 s), nhịp 3 ("tính cả gốc", "ri-tri-vồ"; 10,84–19,64 s), nhịp 5 ("tăng theo độ dài tiền tố", "tăng theo số nốt phải duyệt", "thường"; 27,44–38,64 s), nhịp 7 (số, "trong demo", "vì ít chia sẻ"; 46,28–58,04 s), nhịp 8 ("bai-sếch", "chưa gồm xếp hạng"; 58,34–67,14 s), nhịp 9 (67,44–73,12 s, kể cả khoảng lặng 71,4 s qa.md ghi), outro, các khoảng lặng, ngắt nhịp và nhạc có lấn lời không. Đánh dấu từng mục `ear?` trong `pronunciation.tsv` thành `ok` hoặc sửa. Nếu có lỗi: tạo lại nhịp đó, render và QA lại.
3. Chủ kênh quyết các mục "chấp nhận hay sửa" (m4 cỡ chữ 24–30 px dưới tối thiểu series; m1, m2, m3, m5, m6).
4. Xem bằng mắt sau khi dựng lại: poster; nhãn "Mọi từ trong video là dữ liệu giả định" hiện suốt phim; dấu đóng "CHƯA GỒM XẾP HẠNG" hiện đủ ≥ 1,0 s; SourceTag S1 slide 18 đọc trọn trước khi lướt; tên thật không xuất hiện trên hình (không sản phẩm, không công ty).
5. Nếu sửa bất kỳ chữ trên hình hay lời đọc: chạy lại build, QA lại các frame bị ảnh hưởng; đổi chữ có nghĩa thì cần fact-check delta (hiện **chưa có** delta chữ trên hình của video đã dựng, theo những gì đã đọc ở `fact-check.md`).
6. Cho fact-checker đọc nhanh caption/mô tả/ghim trên cả ba nền tảng (chưa được đọc làm văn bản đăng bài). Đối chiếu mục "Bám fact-check": không có "trie nhanh hơn", "benchmark", sản phẩm thật, "trie không xếp hạng được", "O(...)".
7. Người điều phối: `status.yaml` đang `stage: production`, `gates.qa: pending`; `languages: [vi, en]` trong khi bản en tạm dừng. Script v1 ước ≈ 80–86 s so với đo thật VO 76,52 s (phim 77,71 s); `pronunciation.tsv` ghi "Chưa nghe thử". Nhắc: `qa.md` đang là lần 1 (FAILED); khi có lần 2, kiểm lại mọi số đo trong file này. **Không chuyển `publish-ready` cho tới khi bước 1 và 2 xong.** Không tự điền `published`.
8. Đăng bản nháp/riêng tư trên ba app để xem preview: 24 fps sau khi nền tảng mã hoá lại (chữ code 24 px và nhãn nhỏ nhất 26–30 px còn đọc rõ không); nút UI bên phải so với nhãn và thẻ NOTE (y 1292–1438, trên vùng tránh đáy theo qa.md).
9. Bật nhãn AI: Facebook Reels bật khai báo AI, TikTok bật AI-generated, YouTube trả lời trung thực nếu Studio hỏi. Giữ nguyên dòng chân mô tả (TTS) và link hạng A trên mỗi caption. Kiểm giới hạn ký tự từng nền tảng (docs/04 chưa xác minh; số trong file này là ước, chưa có bộ đếm tự động).
10. Mở lại các link S4, S1 trước khi dán; publisher-prep chưa kiểm link.
11. Chọn bìa: `poster.jpg` hoặc khung khác ở 0–7 s; xem crop từng nền tảng. Kiểm tên file mp4 thật trong `exports/` và tính md5 nếu cần lưu.
12. Xác nhận giấy phép VieNeu-TTS (mục mở của dự án; hiện chỉ dựa trên xác nhận ngày 2026-11-27).
13. Chọn lịch đăng. Con người tự đăng. Đăng xong mới ghi URL vào `status.yaml` và chuyển stage. Agent không publish.
