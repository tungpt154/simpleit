# Publish — 2026-080-alg13-tim-phan-tu-trung-trong-1-trieu-ban-ghi

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` trong `status.yaml` để trống. Chỉ có bản vi, bản en đang tạm dừng.

## Điều kiện đầu vào

- Fact-check: **passed** theo `status.yaml` và `fact-check.md`. Gate chính (script v1): 0 blocker, 0 major, 6 minor (m1 đến m6); cả sáu đã được áp ở mục "Delta sau gate". Delta chữ trên hình lần 1 (D1 đến D10): passed, 4 minor mới n1 đến n4. Delta lần 2 (D8, D11, nhãn bộ nhớ, rà toàn bộ chuỗi): passed, 0 minor mới; n2 đã đóng bằng D11. Còn lại chỉ là nit tuỳ chọn (n3: định nghĩa hashable thiếu vế `__eq__`).
- QA: **passed** theo `status.yaml` và `qa.md` (lần 3, delta VO render lại 2026-12-07, sau khi đổi cách đọc "Type Error" và "list"; lần 2 delta 2026-12-06 passed; lần 1 FAILED với 2 major, đã khắc phục): 0 blocker, 0 major; minor cũ giữ nguyên (m1, m8, m9, m10) và 2 minor mới của lần 3 (n1, n2, xem mục "Minor còn mở"). **Chưa ai nghe toàn bộ âm thanh**: qa.md chỉ kiểm âm thanh bằng số đo; mọi mục trong `pronunciation.tsv` vẫn `ear?`.
- `stage` trong `status.yaml` hiện là **qa** (đúng). `languages: [vi, en]` trong khi bản en tạm dừng; publisher-prep không sửa `status.yaml`. **Giữ `stage` ở `qa`, không chuyển `publish-ready`, cho tới khi con người (1) nghe xong danh sách `ear?` dưới đây và (2) xem bản nháp trên nền tảng thật** (24 fps; nền tảng sẽ nén lại).
- Caption/mô tả/ghim dưới đây **chưa được fact-checker đọc với tư cách văn bản đăng bài**. Chúng chỉ dùng lại câu chữ và số của script đã qua fact-check (kèm delta), `research/sources.md` và `research/code/output.txt`, không thêm khẳng định mới. Nên cho fact-checker đọc nhanh ba mục nền tảng trước khi đăng.
- Mốc thời gian lấy từ `assets/audio/vo.vi/vo.json` (9 nhịp và outro; tổng lời 75,4 s; phim dài 76,60 s theo qa.md lần 3, đuôi 1,2 s giữ khung cuối; bản VO render lại 2026-12-07). Cột "planned" của script và mốc 72–80 s trong script không dùng. Mốc từng từ nằm ở `video/timeline.json` (publisher-prep chưa mở file này).

## Điều kiện còn mở và checklist nghe tai

QA không nghe được. `pronunciation.tsv` có 19 mục, **tất cả đều `ear?`**. Cột ASR dưới đây lấy từ `asr_diffs` trong `vo.json` (Whisper chạy trên lời đọc riêng): chỉ là gợi ý nơi dễ sai, không thay cho nghe thật. Nghe liền 0,00 đến 75,40 s (phim 76,60 s), rồi xem lại một lượt tắt tiếng.

Mốc nhịp (`vo.json`): 1 = 0,00–6,64 · 2 = 6,94–15,10 · 3 = 15,40–20,92 · 4 = 21,22–30,58 · 5 = 30,88–35,84 · 6 = 36,14–42,62 · 7 = 42,92–55,72 · 8 = 56,02–64,10 · 9 = 64,40–72,00 · 10 (outro) = 72,60–75,40.

- [ ] **Nhịp 1, 0,00–6,64 s: hook. Ưu tiên.** "một triệu", "ai đi" (id, ASR nghe "ai đi" lệch thành "vai id"/"id"), câu "Dữ liệu trong video đều là ví dụ giả định." phải nghe rõ vì là nhãn giả định của cả tập. Nghe "id" có ra là "i-đi" không.
- [ ] **Nhịp 2, 6,94–15,10 s.** "sáu ai đi", "mười lăm cặp", "năm trăm tỉ cặp" (ASR "lặp" nghe "lạp"). Nghe "công thức cho khoảng" không bị nuốt (không được cắt).
- [ ] **Nhịp 3, 15,40–20,92 s: Big O. Ưu tiên.** "ô của n bình phương" (O(n²)); `pronunciation.tsv` ghi "có thể 'ô n bình'". "không phải số giây" (ASR nghe "dây"). Nghe có ra "n bình phương" không.
- [ ] **Nhịp 4, 21,22–30,58 s. Ưu tiên.** "xét" (set; ASR nghe "xét" cho "set", `pronunciation.tsv` ghi "có thể giữ nguyên chữ set"), "ô của một", "ô của n", chữ "trung bình" phải nghe rõ ở cả hai chỗ. Nghe "dùng xét" có bị hiểu là "xét" (động từ) thay vì set không; nếu có thì đổi cách đọc và tạo lại nhịp.
- [ ] **Nhịp 5, 30,88–35,84 s.** "xét phải giữ mọi ai đi đã thấy" (ASR nghe "mà adi" cho "mọi ai đi"), "một lần đo trên một máy" phải nghe rõ (hedge quan trọng).
- [ ] **Nhịp 6, 36,14–42,62 s.** "if x in list" (từ 2026-12-07 đọc "list" như tiếng Anh, thay cho "li-xt"; ASR nghe "cha" cho "tra", "lạp" cho "lặp"), "ô của n", "ô của n bình phương". Nghe cụm "if x in list" có nhận ra được không; `pronunciation.tsv` ghi "đọc 'if ích in list'? nghe thử".
- [ ] **Nhịp 7, 42,92–55,72 s: dài nhất (12,8 s), nhiều thuật ngữ. Ưu tiên.** "hát-sờ-bồ" (hashable; ASR nghe "hard servo"), "List không phải" (đọc "list"), "Type Error" (từ 2026-12-07 đọc tiếng Anh, thay cho "tai-pờ e-rờ"; khoảng ~48–50 s; ASR nghe "type" thành "thịp"), "tắp-pồ" (tuple; ASR nghe "tupple"), "trường ai đi", "xét không giữ thứ tự". Nghe vế điều kiện "nếu mọi phần tử trong tuple hashable" có rõ không; đây là điều kiện không được nuốt.
- [ ] **Nhịp 8, 56,02–64,10 s. Ưu tiên.** "một, một phẩy không và tru" (1, 1.0 và True; ASR nghe "chu" cho "tru", "chung" cho "trùng", "nhiệm" cho "nghiệp"), "a" và "A". Nghe có ra "True" không; câu "Theo mình" (OPINION) phải nghe rõ.
- [ ] **Nhịp 9, 64,40–72,00 s. Ưu tiên.** "trung bình ô của n", "ô của một chỉ là trung bình", "xấu nhất vẫn có thể thành ô của n" (ASR "bộ" nghe "mộ"). Nghe chữ "trung bình" và "xấu nhất" không bị nuốt.
- [ ] **Outro, 72,60–75,40 s** (cụm phụ đề outro 72,60–76,00 s). Đúng "Follow kênh và ấn thích để không bỏ lỡ video mới!", không có tiếng thừa. Nhãn "Giọng đọc tạo bằng TTS (AI)" hiện cùng outro theo qa.md.
- [ ] **Hai khoảng lặng thật** (theo qa.md): 35,83–36,16 s (0,33 s, giữa nhịp 5 và 6) và 64,10–64,41 s (0,31 s, giữa nhịp 8 và 9; trước đây 64,74–65,04 s, dời sớm 0,64 s). qa.md lần 3 chỉ ghi hai khoảng lặng; các khe 0,3 s khác được nhạc/foley lấp nên không dò ra. Nghe có tự nhiên hay thành chỗ "treo" không.
- [ ] **Ngắt nhịp giữa các câu và giữa các nhịp** (gap 0,3 s theo `vo.json`): nghe có bị dồn không, nhất là nhịp 7 (12,8 s, dài nhất).
- [ ] **Nhạc không lấn lời** (qa.md chưa đo hiệu số RMS lời–nhạc và chưa ai nghe): nghe ở các đoạn số lớn (nhịp 1, 2) và đoạn thuật ngữ (nhịp 7).
- [ ] Các mục `ear?` còn lại trong `pronunciation.tsv`: "một triệu", "năm trăm tỉ", "mười lăm cặp", "sáu ai đi", "ô của n bình phương", "ô của n", "ô của một", "một phẩy không", "một," (nhịp 8), "ai đi", "xét", "list" (đọc tiếng Anh từ 2026-12-07), "tắp-pồ", "hát-sờ-bồ", "Type Error" (đọc tiếng Anh từ 2026-12-07), "tru", "hát" (hash, chỉ hiện trên hình nhịp 9), "if x in list", "Python". Khi nghe, đánh dấu từng mục `ok` hoặc ghi cách đọc mới.

Nếu nghe thấy thiếu hoặc sai chữ hay thuật ngữ không rõ: tạo lại nhịp đó, chạy lại timing, render rồi QA lại. Không sửa phụ đề cho khớp một lời đọc sai.

### Minor còn mở (không chặn, từ qa.md lần 2 và lần 3)

- [ ] **m1, style `spreadsheet` trùng ALG-03 (tập 070): cần chủ kênh quyết.** Vỏ (thanh công cụ, thanh công thức, ghi chú vàng, bảng màu) gần như giống ALG-03; khác ở hình chủ đạo (ma trận 6×6, hai thanh byte, khung code highlight). Rủi ro "đơn điệu" khi hai tập đăng gần nhau. Chưa thấy thay đổi vỏ đáng kể sau QA lần 2. Không chặn đăng, nhưng nên quyết trước khi lên lịch (xem mục câu hỏi mở).
- [ ] **m9:** khối đầu mỗi cảnh (chip tiêu đề, thẻ `{1, 1.0, True}`, ô `{1}`) có mép trên sát vạch dưới hàng tiêu đề cột (y = 350, hở 0 px); viền nét đứt phía trên ô chọn bị che. Đồng nhất ở mọi cảnh nên là kiểu dựng; qa.md đề xuất chừa ~12 px. Xem trên điện thoại.
- [ ] **m10:** viền chọn nét đứt làm bbox cụm hai thẻ lệch +3 px (tâm 543) ở 60,3–60,6 s; hai thẻ thật đối xứng. Chấp nhận.
- [ ] **m8 còn:** hàng mẫu trống trong `assets/LICENSES.md` (link VS Chamber đã điền). Dọn trước khi coi là xong.
- [ ] **n1 (qa.md lần 3):** phụ đề đọc nhanh, ~27 ký tự/s, cụm "Theo mình, cắt khoảng trắng / hay đổi chữ thường" (61,44–63,14 s, 1,70 s, hai dòng). Người xem tắt tiếng có thể không kịp; hình cùng lúc có `chuẩn hoá (trim, lower) = quyết định nghiệp vụ` nên nghĩa vẫn truyền được. Không chặn.
- [ ] **n2 (qa.md lần 3):** lưới trống ~0,5 s khi cuộn ở đầu nhịp 5 (~30,9 s, nội dung hiện ~31,4 s) và đầu nhịp 9 (~64,5 s). Đã có từ trước, nhịp tự nhiên. Xem bằng mắt.
- [ ] **Ngoại lệ bố cục có ghi trong storyboard**, chấp nhận: nhịp 3 (17,5–20,9 s) đẩy máy ×1,06, khối rộng x 161–918; nhịp 8 thẻ `{1, 1.0, True}` trượt trái rồi cụm hai thẻ căn lại (lệch ~0,3 s; qa.md lần 3 giữ ngoại lệ này, mốc ~59,6–60,0 s là của bản VO cũ, nhịp 8 nay bắt đầu sớm 0,64 s nên mốc thật dời sớm theo, chưa được đo lại). Xem bằng mắt cả hai.
- [ ] **Phụ đề ngắn** (lần 1 m7, chấp nhận): `là quyết định nghiệp vụ.` 1,18 s (24 ký tự), `Set không giữ thứ tự.` 1,30 s, `đều là ví dụ giả định.` 1,34 s. Cụm cuối sát giới hạn đọc nhưng nghĩa đã có trên hình.
- [ ] **24 fps** (ngoại lệ Lemo, docs/04 ghi chưa xác nhận từng nền tảng): chưa thử trên nền tảng thật. Xem preview sau khi nền tảng mã hoá lại, nhất là code 32 px, nhãn nhỏ (~30 px) và ma trận 6×6.

## Thông tin chung

- **Nội bộ (không đưa lên caption):** mã tập ALG-13, tập 13/30 của series ALG. Pillar Thuật toán & Lập trình, hình thức explainer. Khái niệm: tìm phần tử trùng. So từng cặp bằng hai vòng lặp lồng nhau tốn n(n-1)/2 phép so sánh, tức O(n²); dùng `set` thì mỗi phần tử tra một lần, **trung bình** O(n) cả lượt; cái giá là bộ nhớ thêm và phần tử phải hashable. Số 15 so với 6 (ví dụ 6 id), 499.500 (n = 1.000) là **số đếm của code** (`research/code/`); 499.999.500.000 (n = 1.000.000) **tính bằng công thức, không chạy**; hai số byte là **một lần đo trên một máy**. Không số nào là benchmark thời gian.
- **File:** `exports/alg13-tim-phan-tu-trung-trong-1-trieu-ban-ghi.vi.mp4` (publisher-prep không có công cụ chạy lệnh nên **chưa tính md5**). Số đo **theo qa.md lần 3** (ffprobe/ebur128 trên bản dựng lại 2026-12-07): H.264, 1080×1920, **24 fps** (1838 khung), AAC 48 kHz, **76,60 s** (≤ 100 s; trước đây 77,25 s), loudness **−14,0 LUFS**, LRA **1,7 LU**, true peak **−2,3 dBTP** (≤ −1,5 đạt, không clip). Số của lần 2 (LRA 1,6 LU, peak −2,2 dB) đã bị thay. Chưa đo bitrate (qa.md không ghi).
- Tên file không theo quy ước `<id>.<lang>.<platform|all>.mp4` của docs/04. Không ảnh hưởng việc đăng.
- **SRT:** `exports/subtitles_vi.srt` (32 cụm kể cả câu outro 72,60–76,00 s, đọc trực tiếp file; mọi cụm ≤ 2 dòng, ≤ 29 ký tự/dòng theo qa.md lần 3; mốc cụm 6–10 đã dời theo nhịp mới). Phụ đề đã burn vào hình, chữ thường có dấu. Số viết bằng chữ số.
- **Giọng:** VieNeu-TTS, giọng Hải Đăng, chạy local. Giấy phép chỉ dựa trên xác nhận của người dùng ngày 2026-11-27 (mục mở của dự án). Font Inter, IBM Plex Mono, Noto Sans Math (OFL 1.1), nhạc VCSL và VS Chamber Orchestra (CC0 1.0), foley tự tạo: `assets/LICENSES.md` (còn m8).
- **Style:** `spreadsheet` (Lemo), thay cho `archive-lighttable` đề xuất ở brief; lý do ghi trong `video/TREATMENT.md` §0. Trùng ALG-03: xem m1.
- **Nhãn AI** (theo `series/tech-shorts/publish-notes.md` và docs/04): Facebook Reels **bật** khai báo AI (giọng TTS). TikTok **bật** nhãn AI-generated cho tới khi xác minh được quy định (docs/04: chưa xác minh). YouTube Shorts không bắt buộc với hoạt hình đồ hoạ, vẫn giữ dòng TTS trong mô tả và trả lời trung thực nếu Studio hỏi. Trên video đã có nhãn "Giọng đọc tạo bằng TTS (AI)" ở outro. Publisher-prep không xác minh lại chính sách nền tảng; người đăng kiểm giao diện lúc đăng.
- **Giới hạn ký tự từng nền tảng:** `docs/04` ghi **chưa xác minh**. Publisher-prep không có công cụ chạy lệnh nên chỉ đếm tay (xem "Số ký tự" ở cuối mục này); số caption là ước lượng. Nếu nền tảng báo vượt, áp quy tắc cắt bên dưới.
- **Lịch đăng:** con người chọn, giờ Việt Nam. Theo lịch xoay vòng (§9 backlog) ALG đăng **thứ 2**. Agent không lên lịch, không đăng.
- **Chân mô tả bắt buộc**, nguyên văn trên cả ba nền tảng. Đây không phải tập EXP nên **không** thêm dòng "tình huống giả định" của EXP (nhãn giả định của dữ liệu đã có trên hình và trong caption). Không dùng dòng "làng hư cấu".

```text
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- **Khi phải cắt vì giới hạn ký tự:** cắt đoạn diễn giải (hashable, "1 và 1.0 là một") và nguồn phụ trước; **không** cắt cụm "ví dụ giả định", "số đếm, không phải thời gian đo", "trung bình" (O(n) của set), "đổi bằng bộ nhớ" và cụm "một lần đo trên một máy" nếu còn nhắc số byte. Luôn giữ **ít nhất một link hạng A (S1)** và dòng chân mô tả. Nguồn đầy đủ để ở mô tả YouTube và comment ghim.
- **Hashtag:** 5–7 thẻ, không dấu, chữ thường; riêng `#Shorts` viết hoa. Chưa có hashtag kênh (tên kênh chưa chốt), không tự đặt. Bộ thẻ: `#python #thuattoan #laptrinh #hashset #bigo` (5 thẻ), YouTube thêm `#Shorts` (6 thẻ). Không dùng thẻ mã tập.
- **Số và tên:** số bằng chữ số, khớp phụ đề (1 triệu, 15 cặp, 6 lần tra, 499.500, 499.999.500.000, 500 tỉ, O(n), O(n²), O(1)). Tên duy nhất nêu là Python (ngôn ngữ, không phải sản phẩm của công ty cụ thể) và các kiểu dữ liệu `set`, `list`, `tuple`. Không thêm benchmark, số giây, hay số liệu ngoài `research/code/output.txt`. **Các số thời gian trong output.txt (0,104 s; 0,173 s; ~19.000 s) không dùng trên video nên không đưa vào caption.**
- **Không dùng mã tập ALG-13 trong tiêu đề hay caption.**
- **Số liệu bộ nhớ (`sys.getsizeof`):** nếu caption nhắc 8.000.056 và 33.554.648 byte, bắt buộc kèm "kết quả đo một lần trên một máy, Python 3.9.6, chỉ tính vùng chứa, không phải quy luật chung" (đúng nhãn trên hình). Không viết tỉ lệ ("gấp 4 lần"), không viết "set luôn tốn nhiều hơn list". Bản caption TikTok/Facebook dưới đây **không** nêu số byte (chỉ nói "đổi bằng bộ nhớ"); số byte chỉ nằm ở mô tả YouTube và ghim.
- **Ảnh bìa:** `exports/poster.jpg` (1080×1920; qa.md ghi "khung hook, đủ thông tin" và khớp frame 0: tiêu đề, dòng id, hai thẻ số, nhãn giả định). Publisher-prep **chưa tự xem lại ảnh** ở lượt này. Người đăng xem crop từng nền tảng (tránh vùng UI bên phải và đáy).

### Nguồn

ID và URL lấy từ `research/sources.md` của tập này. Publisher-prep không có công cụ web nên **chưa kiểm link**. Theo `sources.md`, S1, S2, S3 đã được mở lại và đọc ngày 2026-12-06, và fact-checker tự mở lại S1, S2, S3 cùng ngày. Người đăng mở lại link trước khi dán.

| ID | Hạng | Nguồn / URL | Hỗ trợ |
|---|---|---|---|
| S1 | A | Python 3.15.2, "Time complexity of operations on built-in types" — https://docs.python.org/3/library/time-complexity.html | List: `x in l` O(n). Set: `x in s` O(1), `s.add(x)` O(1) (amortized). "Trung bình": giả định hàm băm đủ tốt; xấu nhất, khi mọi khoá cùng hash, mỗi thao tác O(n). Bảng nói về CPython. Tổng O(n) cho cả lượt là **suy luận** từ S1 (n lần O(1)), không phải câu trong S1; tổng O(n²) của `if x in list` trong vòng lặp cũng là suy luận |
| S2 | A | Python 3.15.2, Built-in Types, Set Types — https://docs.python.org/3/library/stdtypes.html#set-types-set-frozenset | Phần tử của set phải hashable; set không ghi vị trí hay thứ tự chèn; dùng cho "xoá phần tử trùng trong dãy" |
| S3 | A | Python 3.15.2, Glossary: hashable — https://docs.python.org/3/glossary.html#term-hashable | Hashable = hash không đổi suốt đời đối tượng và có `__eq__`; bằng nhau thì cùng hash; list không hashable; tuple chỉ hashable nếu mọi phần tử hashable |
| E1 | A (tự chạy) | `research/code/dedup_demo.py` + `output.txt`, `snippet.py` + `snippet_output.txt`, `list_in_demo.py` (Python 3.9.6, `python3 -I`) | Ví dụ `[7,3,9,3,5,7]`: 15 cặp, 6 lần tra, cùng ra 3 và 7. n = 1.000: 499.500 cặp; n = 1.000.000: 499.999.500.000 **tính bằng công thức, không chạy**. `{[1,2]}` TypeError. `{1, 1.0, True}` = `{1}`. `sys.getsizeof`: list 1M int 8.000.056 byte, set 1M int 33.554.648 byte. Không có URL |

S4 (CPython `setobject.c`) và S5 (MIT 6.006, bài 4) có trong `sources.md` nhưng **không dùng** trong script, nên **không** đưa vào caption. Caption dùng S1 (bắt buộc); thêm S2 ở Facebook; YouTube dùng S1, S2, S3.

### Bám fact-check

- **Mọi số đếm là ví dụ giả định**, không phải benchmark. 499.999.500.000 (khoảng 500 tỉ) chỉ đúng khi **quét hết mọi cặp** (code cách 1 không `break`); luôn nói "công thức cho khoảng" và "không phải số giây". **Không viết** "mất X giờ", "nhanh hơn N lần", số giây (~19.000 s đã bị bỏ khỏi script), "tiết kiệm Y".
- **Set là O(n) trung bình**, không "luôn O(n)", không "luôn O(1)". Giữ "trung bình" ở mọi chỗ có O(1)/O(n) của set. Xấu nhất: khi mọi khoá cùng hash, mỗi thao tác có thể O(n) [S1]; caption không cần nhắc hết, nhưng không được viết như thể set luôn nhanh.
- **Đổi bằng bộ nhớ và phần tử phải hashable**: không viết tỉ lệ ("gấp 4 lần"), không nói set luôn tốn nhiều hơn list. Hai số byte là một lần đo trên một máy.
- **Không nói điều video không nói** (không có nguồn trong `sources.md`): `DISTINCT`/`GROUP BY`/UNIQUE của database, Bloom filter, dữ liệu không vừa RAM, sắp xếp rồi so kề nhau, ngưỡng n để set có lợi, so sánh hash map với cách khác, đo thời gian thật.
- **"Tổng trung bình O(n)" và "tổng vẫn là O(n²)" là suy luận từ S1**, không phải trích nguyên văn. Nếu nêu nguồn, không viết như thể S1 có đúng câu này.
- **hashable**: rút gọn "có giá trị băm không đổi" (video); đầy đủ là hash không đổi **và** có `__eq__` (bằng nhau thì cùng hash) [S3]. Đổi sang tuple chỉ đúng **nếu mọi phần tử trong tuple hashable**; giữ điều kiện này mỗi khi nhắc tuple.
- **OPINION:** chỉ một câu: chuẩn hoá (cắt khoảng trắng, đổi chữ thường) là quyết định nghiệp vụ, mở bằng "Theo mình", nhãn hình "Khuyến nghị kỹ thuật, tuỳ bài toán". Không có nguồn. Caption không thêm ý kiến nào khác; nếu thêm, câu đó mở bằng "Theo mình".
- Không EXPERIENCE, không tên công ty hay vụ việc thật; dữ liệu là id khách giả định.

### Số ký tự (đếm tay, không có công cụ chạy lệnh)

- Tiêu đề YouTube chính "Tìm phần tử trùng trong 1 triệu bản ghi": **39 ký tự**.
- Biến thể 1 "Tìm phần tử trùng trong 1 triệu bản ghi (ví dụ giả định)": **56 ký tự**.
- Biến thể 2 "500 tỉ cặp so với 1 triệu lần tra (số đếm, ví dụ giả định)": **58 ký tự**.
- Cả ba < 100 ký tự. Caption TikTok và Facebook: ước khoảng 650–800 ký tự mỗi bản (không đếm máy); mô tả YouTube khoảng 2.100–2.400 ký tự. Người đăng dán và xem bộ đếm của nền tảng.

## TikTok

Caption vi:

```text
Tìm id trùng trong 1 triệu bản ghi: so từng cặp hay dùng set?

Ví dụ giả định: so từng cặp bằng hai vòng lặp lồng nhau, công thức cho khoảng 500 tỉ cặp với 1 triệu id khác nhau. Dùng set thì mỗi id tra một lần: 1 triệu lần tra, trung bình O(n) cả lượt. Đây là số đếm, không phải thời gian đo.

Cái giá: bộ nhớ thêm, phần tử phải hashable. O(1) của set chỉ là trung bình.

Nguồn hạng A: https://docs.python.org/3/library/time-complexity.html

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#python #thuattoan #laptrinh #hashset #bigo
```

Bật nhãn AI-generated. Bản en tạm dừng.

## YouTube Shorts

Tiêu đề: **Tìm phần tử trùng trong 1 triệu bản ghi** (39 ký tự)

Biến thể (< 100 ký tự):
- **Tìm phần tử trùng trong 1 triệu bản ghi (ví dụ giả định)** (56 ký tự)
- **500 tỉ cặp so với 1 triệu lần tra (số đếm, ví dụ giả định)** (58 ký tự; hook của video, kèm "giả định")

Mô tả vi:

```text
Bảng có 1 triệu id khách, vài id bị nhập hai lần: tìm trùng bằng cách nào? Video so hai cách trên một ví dụ giả định, rồi nói cái giá của cách thứ hai. Mọi dữ liệu trong video là ví dụ giả định.

Cách 1, so từng cặp bằng hai vòng lặp lồng nhau: 6 id phải so 15 cặp; n = 1.000 là 499.500 cặp; với 1 triệu id khác nhau, công thức n(n-1)/2 cho khoảng 500 tỉ cặp (499.999.500.000, tính bằng công thức, không chạy). Số cặp tăng cỡ bình phương của n, gọi là O(n²). Đó là tốc độ tăng, không phải số giây.

Cách 2, dùng set: duyệt một lần, mỗi id hỏi set đã thấy chưa rồi thêm vào. 1 triệu id thì 1 triệu lần tra. Mỗi lần tra trung bình O(1), nên tổng trung bình O(n). Đây là suy ra từ bảng độ phức tạp của Python (S1), không phải câu có sẵn trong tài liệu.

Cái giá và lưu ý:
- Bộ nhớ: set phải giữ mọi id đã thấy. Một lần đo trên một máy (Python 3.9.6, sys.getsizeof, chỉ tính vùng chứa): list 1.000.000 int là 8.000.056 byte, set 1.000.000 int là 33.554.648 byte. Đây không phải quy luật chung.
- if x in list trong vòng lặp trông gọn nhưng mỗi lần tra là O(n), nên tổng vẫn là O(n²) (suy luận từ S1).
- Phần tử của set phải hashable (S2, S3). List không hashable nên bỏ vào set sẽ báo TypeError. Đổi sang tuple chỉ được nếu mọi phần tử trong tuple hashable. Set không ghi thứ tự chèn.
- 1, 1.0 và True là cùng một phần tử trong set; "a" và "A" thì khác. Theo mình, cắt khoảng trắng hay đổi chữ thường là quyết định nghiệp vụ (khuyến nghị, tuỳ bài toán).
- O(1) của set chỉ là trung bình; xấu nhất, khi mọi khoá cùng hash, mỗi thao tác có thể là O(n) (S1).

Nguồn:
S1 — Python docs, Time complexity of operations on built-in types: https://docs.python.org/3/library/time-complexity.html
S2 — Python docs, Set Types: https://docs.python.org/3/library/stdtypes.html#set-types-set-frozenset
S3 — Python docs, Glossary (hashable): https://docs.python.org/3/glossary.html#term-hashable
Số đếm và số byte được tạo bằng code Python chạy thật (Python 3.9.6), trừ 499.999.500.000 tính bằng công thức; dữ liệu là ví dụ giả định.

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#python #thuattoan #laptrinh #hashset #bigo #Shorts
```

Phụ đề đã burn vào hình. Chỉ upload `subtitles_vi.srt` làm phụ đề rời nếu cần, và xem preview để tránh hai lớp phụ đề chồng nhau. Khai báo giọng tổng hợp trung thực nếu Studio hỏi. Bản en tạm dừng.

## Facebook Reels

Caption vi:

```text
Tìm id trùng trong 1 triệu bản ghi: so từng cặp hay dùng set?

Ví dụ giả định: 6 id so từng cặp hết 15 cặp; với 1 triệu id khác nhau, công thức cho khoảng 500 tỉ cặp (O(n²), số đếm chứ không phải số giây). Dùng set thì mỗi id tra một lần, 1 triệu lần tra, trung bình O(n) cả lượt.

Cái giá là bộ nhớ thêm và phần tử phải hashable. O(1) của set chỉ là trung bình, xấu nhất vẫn có thể thành O(n).

Nguồn hạng A: https://docs.python.org/3/library/time-complexity.html
Đọc thêm: https://docs.python.org/3/library/stdtypes.html#set-types-set-frozenset

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#python #thuattoan #laptrinh #hashset #bigo
```

Bật công cụ khai báo AI khi đăng. Bản en tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Khi tìm trùng, bạn coi hai bản ghi là trùng khi khớp trường nào, chỉ id hay cả tên (có phân biệt hoa thường)?** (Cố ý không hỏi về tốc độ chạy thực tế, tránh kéo bình luận sang benchmark.)

Nội dung ghim:

> Tóm tắt (ví dụ giả định, số đếm của code chứ không phải benchmark): so từng cặp cho 6 id là 15 cặp; với 1 triệu id khác nhau, công thức n(n-1)/2 cho khoảng 500 tỉ cặp (499.999.500.000, tính bằng công thức, không chạy). Dùng set thì mỗi id tra một lần, 1 triệu lần tra, trung bình O(n) cả lượt (suy ra từ bảng độ phức tạp của Python). Cái giá: bộ nhớ thêm (một lần đo trên một máy, Python 3.9.6, sys.getsizeof, chỉ vùng chứa: list 1.000.000 int 8.000.056 byte, set 1.000.000 int 33.554.648 byte; không phải quy luật chung) và phần tử phải hashable. O(1) của set chỉ là trung bình. Nguồn A: S1 https://docs.python.org/3/library/time-complexity.html ; S2 https://docs.python.org/3/library/stdtypes.html#set-types-set-frozenset ; S3 https://docs.python.org/3/glossary.html#term-hashable

Khi trả lời comment:
- Giữ đúng "ví dụ giả định", "số đếm" và "trung bình": 499.999.500.000 là kết quả công thức (không chạy), không phải thời gian đo. Không nói "nhanh hơn X lần" hay đưa số giây/giờ.
- Nếu có người hỏi "set tốn bộ nhớ gấp mấy lần list?": video chỉ có một lần đo trên một máy (Python 3.9.6, chỉ vùng chứa); không có nguồn cho tỉ lệ chung, không khẳng định. Số byte có thể khác giữa phiên bản và cách tạo set.
- Nếu có người hỏi "dùng `DISTINCT`/`GROUP BY` trong database, Bloom filter, hay sắp xếp rồi so kề nhau thì sao?": video không nói tới và `sources.md` của tập không có nguồn cho các cách này. Không khẳng định bên nào tốt hơn; chỉ nói video so vòng lồng nhau với set trong Python.
- Nếu có người hỏi "set luôn nhanh hơn?": không. O(1) chỉ là trung bình; xấu nhất, khi mọi khoá cùng hash, mỗi thao tác có thể O(n) [S1]. Video không có số đo cho n nhỏ nên không khẳng định ngưỡng nào.
- Nếu có người hỏi "bản ghi là dict/list thì sao?": list và dict không hashable (S3), bỏ vào set sẽ báo TypeError; có thể đổi sang tuple nếu mọi phần tử trong tuple hashable, hoặc chỉ lấy trường id. Cách xử lý này đã chạy được trong ví dụ, không phải quy định.
- Nếu có người hỏi "1 và True gộp là bug?": không; trong Python 1, 1.0 và True bằng nhau và cùng hash nên cùng một phần tử trong set (S3, chạy thật). Chuẩn hoá chuỗi (trim, lower) là khuyến nghị tuỳ bài toán, không phải quy tắc.
- Nếu có người hỏi "Big O là số giây?": không, video nói rõ là tốc độ tăng của số phép toán (đã nói ở tập Big O).
- Nếu có người kể sự cố hay tên công ty: không trích tên công ty hay dữ liệu nội bộ.

## Gợi ý tập tiếp theo

- **Tập kế tiếp cùng series ALG:** **"Two Pointers giúp giảm vòng lặp ra sao?"** (nội bộ: ALG-14; repo có thư mục `2026-081-alg14-two-pointers-giam-vong-lap`, hiện `stage: qa`, `fact_check: passed`, `qa: passed` theo `status.yaml`, cũng chưa publish-ready). Mạch nối: từ "giảm số lần so sánh bằng cấu trúc băm" sang "giảm vòng lặp lồng nhau bằng thứ tự của mảng". Tên tập lấy từ `status.yaml` của thư mục đó; publisher-prep chưa đối chiếu với `backlog/ke_hoach_210_video_cong_nghe.md`.
- **Lịch xoay vòng (§9 backlog):** ALG đăng thứ 2, nên video kế tiếp theo vòng là SYS ngày thứ 3. Backlog không chỉ rõ tập SYS nào; thứ tự do con người chọn.
- Nếu m1 (style trùng ALG-03) khiến chủ kênh muốn giãn lịch, không đăng hai tập `spreadsheet` liền nhau (ALG-03 là tập 070).
- Không hứa ngày phát hành trong caption.

## Việc con người làm trước khi đăng

1. Nghe hết checklist ở trên, **ưu tiên**: nhịp 1 (hook, "một triệu", nhãn giả định, 0,00–6,64 s), nhịp 3 (O(n²), 15,40–20,92 s), nhịp 4 ("xét" và chữ "trung bình", 21,22–30,58 s), nhịp 6 và 7 ("list", "Type Error", hashable, tuple, điều kiện tuple; nhịp 7 = 42,92–55,72 s), nhịp 8 ("tru", "Theo mình", 56,02–64,10 s), nhịp 9 ("trung bình", "xấu nhất", 64,40–72,00 s), hai khoảng lặng (35,83–36,16 · 64,10–64,41 s), ngắt nhịp và nhạc có lấn lời không. Đánh dấu từng mục `ear?` trong `pronunciation.tsv` thành `ok` hoặc sửa (đặc biệt "set" đọc "xét", có thể đổi giữ nguyên chữ). Nếu có lỗi: tạo lại nhịp đó, render và QA lại.
2. Xem bằng mắt các minor còn mở: m9 (mép trên khối đầu cảnh sát vạch y=350), m10, hai ngoại lệ bố cục có ghi (nhịp 3 và nhịp 8), phụ đề ngắn (`là quyết định nghiệp vụ.` 1,18 s), n1 (phụ đề ~27 ký tự/s, 61,44–63,14 s), n2 (lưới trống ~0,5 s khi cuộn ở ~30,9 s và ~64,5 s).
3. **Chủ kênh quyết m1** (style `spreadsheet` trùng ALG-03): giữ nguyên, đổi vỏ/bảng màu, hay giãn lịch hai tập. Không chặn gate.
4. Nếu sửa bất kỳ chữ trên hình hay lời đọc: chạy lại build, QA lại các frame bị ảnh hưởng; đổi chữ thì cần fact-check delta.
5. Cho fact-checker đọc nhanh caption/mô tả/ghim trên cả ba nền tảng (chưa được đọc làm văn bản đăng bài). Đối chiếu mục "Bám fact-check": không có "nhanh hơn X lần", số giây, "set luôn O(1)", tỉ lệ bộ nhớ, database/Bloom filter, số liệu ngoài `output.txt`; số byte kèm nhãn "một lần đo, một máy, không phải quy luật chung".
6. Người điều phối: `status.yaml` đã đúng `stage: qa`; `languages` còn `en`. **Giữ `stage` ở `qa`, chưa chuyển `publish-ready`, cho tới khi bước 1 (nghe `ear?`) và bước 7 (xem bản nháp trên nền tảng) xong.** Không tự điền `published`.
7. Đăng bản nháp/riêng tư trên ba app để xem preview: 24 fps sau khi nền tảng mã hoá lại (code 32 px, ma trận 6×6, hai thanh byte còn đọc rõ không); nút UI bên phải so với phụ đề (đáy y ≤ 1437); các chuyển cảnh (đặc biệt nhịp 3 và nhịp 8).
8. Bật nhãn AI: Facebook Reels bật khai báo AI, TikTok bật AI-generated, YouTube trả lời trung thực nếu Studio hỏi. Giữ nguyên dòng chân mô tả (TTS) và ít nhất link S1 trên mỗi caption. Kiểm giới hạn ký tự từng nền tảng (docs/04 ghi chưa xác minh); nếu vượt thì cắt theo quy tắc ở "Thông tin chung".
9. Mở lại S1, S2, S3 trước khi dán (publisher-prep chưa kiểm link). Cả ba là https của docs.python.org; S2 và S3 có neo `#`, kiểm app không làm mất neo.
10. Chọn bìa: `poster.jpg` (đã được QA ghi nhận đủ thông tin) hoặc khung khác ở 0–2 s; xem crop từng nền tảng.
11. Xác nhận giấy phép VieNeu-TTS (mục mở của dự án; hiện chỉ dựa trên xác nhận ngày 2026-11-27) và dọn hàng mẫu trống trong `assets/LICENSES.md` (m8).
12. Chọn lịch đăng (ALG vào thứ 2). Con người tự đăng. Đăng xong mới ghi URL vào `status.yaml` và chuyển stage. Agent không publish.
