# Publish — 2026-072-alg05-hash-map-tim-o-1-bang-cach-nao

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` trong `status.yaml` để trống. Chỉ có bản vi, bản en đang tạm dừng. **Trạng thái: chờ chủ kênh nghe giọng đọc và duyệt các mục mở. Chưa `publish-ready`.**

## Điều kiện đầu vào

- Fact-check: **passed** theo `status.yaml`. Script v1 (2026-12-06): 0 blocker, 0 major, 4 minor (m1–m4), 3 nit. Lead đã áp m1, m3, n1 vào script và ghi m2 (pin S3) vào `sources.md`; **m4 (thêm "bảng băm", "đụng độ (collision)", "ô (bucket)" vào `docs/glossary.md`) vẫn mở**, là việc của lead, không phải của script hay publish. Delta chữ trên màn hình: passed, 0 blocker, 0 major, 2 minor (m5: FIG.8 thiếu chú "vị trí ô chỉ minh hoạ", QA delta xác nhận đã thêm; m3 còn lại: FIG.9 dòng phụ, đã rút còn `hàm băm tệ: xấu nhất O(n)` theo BUILD-NOTES và QA delta). Delta chỉ kiểm bằng mã dựng và `onscreen.json`, không soi frame (phần đó do QA làm).
- QA: **passed** theo `status.yaml`, nhưng là **passed CÓ ĐIỀU KIỆN**. `qa.md` có ba lớp, chỉ lớp cuối là hiện hành: lần đầu FAILED (1 major FIG.7 chip chồng nhau); delta 1 vẫn FAILED (còn 0,15–0,2 s chồng); **delta 2 (2026-12-06) = PASSED về hình và kỹ thuật** (0 blocker, 0 major). Điều kiện còn lại, không phải blocker kỹ thuật: chủ kênh **nghe `owl`/`dog`/`get`** (nhịp 3, 4, 5, 7, 8), duyệt cỡ chữ và độ lệch STYLE `blueprint`, rồi ghi vào tài liệu này. Dòng "Verdict hiện hành" ở đầu `qa.md` đã được cập nhật nhưng nhiều bảng bên dưới là lịch sử "FAILED", dễ đọc nhầm.
- `stage` trong `status.yaml` là `production`, **không đổi sang `publish-ready`**. Chỉ chuyển khi chủ kênh nghe checklist dưới đây, quyết các mục mở và (nếu nghe sai) render lại + QA lại. Tài liệu này chỉ chuẩn bị nội dung, không phải xác nhận được phép đăng.
- Mốc thời gian lấy theo `assets/audio/vo.vi/vo.json` của bản hiện hành (9 nhịp + outro, lời đọc tới 72,52 s; phim 73,62 s theo BUILD-NOTES, 73,6 s theo qa.md). Cột "planned" trong `vo.json` và script là ước lượng cũ, không dùng. Không dùng mốc của bản thử TTS 73,0 s (đã hoàn lại).
- Caption/mô tả dưới đây chỉ dùng câu chữ và số của script v1 (đã áp m1, m3, n1), của hình đã qua fact-check và của `output.txt` (E1). Dù vậy chúng chưa được fact-checker đọc lại **với tư cách văn bản đăng bài**.
- Lệch giữa các tài liệu (nêu để lead biết, không tự chọn im lặng):
  - `qa.md` #6 ghi `duyệt` → "diệt" ở "nhịp 3–5, 8"; theo `vo.json`, `duyệt` nằm ở **nhịp 5** ("get tính lại ô rồi duyệt chuỗi"). Checklist dưới đây theo `vo.json`.
  - `qa.md` #6 ghi "`ô của một`/`ô của en` ("em" ở nhịp 7)": theo `vo.json`, "ô của một" nằm ở nhịp 6 và 9, "ô của en" ở nhịp 7; Whisper chỉ lệch ở nhịp 7 ("en"→"em").
  - Thời lượng: `qa.md` 73,6 s, BUILD-NOTES 73,62 s (làm tròn khác nhau, không mâu thuẫn). Peak: delta 2 và BUILD-NOTES (sửa lần 2) ghi −2,5 dBFS; mục "Kiểm đã chạy" cũ của BUILD-NOTES còn ghi −2,6 (bản trước sửa).
  - `outline`: `status.yaml` để trống `pillar` và `format` (không ảnh hưởng đăng bài).

## Điều kiện còn mở và checklist nghe tai

QA không nghe được; các điểm dưới lấy từ ASR (Whisper) trong `asr_diffs` của `vo.json`, `qa.md` #6 và `pronunciation.tsv` (tệp ở gốc tập). Mọi mục trong `pronunciation.tsv` ghi `ear?` (O(1), O(n), collision, dog, owl, put, get, Python, dict, CPython, open addressing, list); các số và cụm "một nghìn", "năm trăm phẩy năm", "khoảng một lần", "sáu khoá", "tám ô", "ô hai", "hai lần so sánh" ghi `ok` nhưng cũng chưa ai nghe. Nghe liền toàn bộ lời đọc 0,00–72,52 s, rồi xem lại một lượt tắt tiếng. Mốc nhịp theo `vo.json` (bắt đầu–kết thúc = `start` đến `start + duration`).

**Ưu tiên cao: nhịp 3, 4, 5, 7, 8** (Whisper nghe sai các từ then chốt; có thể chỉ là hạn chế của Whisper, chỉ tai người mới xác nhận).

- [ ] **Nhịp 3 (14,92–18,84 s) — "Tra dog".** Whisper nghe "cha bóc". Câu "Tra dog: tính lại chỉ số, nhảy thẳng tới ô đó": `dog` có ra "đóc/dốc" hay thành âm lạ, "tra" có tách rõ không.
- [ ] **Nhịp 4 (19,14–28,26 s) — "dog", "owl", "ô".** Whisper nghe `dog`→"doc", `owl`→"ao", "ô"→"ao", "tra owl"→"chao ao". Đây là nhịp **dày khoá minh hoạ nhất**: `dog`, `owl`, `collision` (Whisper không báo lỗi), "ô hai", "hai lần so sánh". Nếu `owl` nghe thành "ao" (cũng trùng phương án dự phòng trong `pronunciation.tsv`) thì câu "dog và owl cùng rơi vào ô hai" mất ý "hai khoá khác nhau".
- [ ] **Nhịp 5 (28,56–32,80 s) — "get", "duyệt", "code".** Whisper nghe "ô get"→"o kết", `duyệt`→"diệt", `code`→"có". Câu "put cất cặp vào ô, get tính lại ô rồi duyệt chuỗi trong đó": nghe `put`, `get` (Whisper: "két") và `duyệt` (không thành "diệt") có phân biệt được không.
- [ ] **Nhịp 7 (43,48–50,44 s) — "ô của en".** Whisper nghe "en"→"em". Câu "…tra cứu thành ô của en. Tập sau sẽ nói kỹ": "ô của en" (O(n)) phải nghe ra n, không thành "em"; nghe luôn "dồn mọi khoá vào một ô" và "chuỗi dài bằng cả danh sách".
- [ ] **Nhịp 8 (50,74–63,38 s) — "Python dict", "đụng độ", "open addressing", "CPython".** Whisper nghe "python dict"→"pythondick", "đụng"→"đúc". Nghe `dict` (dự phòng "đích"), `CPython` (dự phòng "xi pai-thơn"), `open addressing`, "mã băm không đổi, nên list không làm khoá được". Đây là nhịp dài nhất (12,64 s).
- [ ] **Nhịp 1, 6, 9, outro (ưu tiên thấp hơn).** Nhịp 1 (0,00–6,88 s): "rộng"→"rậu", nghe "đủ rộng", "năm trăm phẩy năm", "khoảng một lần". Nhịp 6 (33,10–43,18 s): "hàm"→"ham", "chật"→"chặt", "Vì sao ô của một?", "ô của một trung bình" (từ "trung bình" **không được nuốt**). Nhịp 9 (63,68–69,12 s): "tra cứu"→"chắc yếu", nghe "ô của một trung bình". Outro 69,72–72,52 s: đúng câu "Follow kênh và ấn thích để không bỏ lỡ video mới!", không tiếng thừa; đuôi hình có nhãn "Giọng đọc tạo bằng TTS (AI)".
- [ ] **Hai khoảng lặng thiết kế 43,18–43,48 s và 63,38–63,68 s** (trước nhịp 7 và nhịp 9; silencedetect −60 dB, theo qa.md): nghe có ngắt tự nhiên không.
- [ ] **Nhạc không lấn lời** (qa.md chỉ đo loudness, chưa nghe trực tiếp).

**Producer đã thử và hoàn lại (đừng lặp lại nếu chưa cần):** ngày 2026-12-06 đổi `dog`→"đóc", `owl`→"áu-lơ", `get`→"gét" trong `pronunciation.tsv`, render lại 10 nhịp (tổng 73,0 s). Whisper vẫn nghe lệch ("tra đóc"→"cha đốc", "đóc và áu"→"đắp vào ấu", "ô gét"→"o đừng s"), không tốt hơn; producer hoàn lại giọng cũ (72,52 s) và từ điển cũ (ghi ở cuối `pronunciation.tsv` và BUILD-NOTES). Nghĩa là Whisper kém không chứng minh được TTS đọc sai; **tai chủ kênh là phép thử duy nhất**.

**Chủ kênh nghe rồi chọn một trong ba:**
1. **Chấp nhận** nếu `dog`, `owl`, `get` nghe ra rõ: đổi các mục `ear?` thành `ok` trong `pronunciation.tsv`.
2. **Đổi khoá minh hoạ** nếu `owl` (hoặc `dog`) không rõ, ví dụ không dùng "owl" (đổi sang một khoá dễ đọc, vẫn phải cho `h = 2` cùng ô với khoá thứ hai theo E1, nên **phải tính lại tổng mã ký tự và chạy lại `onscreen_alg05.py`**; fact-check lại nhịp 2–4, FIG.2–4, FIG.8). Đây là thay đổi nội dung, không chỉ phát âm.
3. **Sửa `pronunciation.tsv` rồi tạo lại nhịp liên quan**, chạy lại timing, render và QA lại (các cách đọc đã thử: xem trên; dự phòng ghi trong tsv: `owl`→"ao", `dict`→"đích", `collision`→"cô-li-giần", `CPython`→"xi pai-thơn").

**Không sửa phụ đề cho khớp một lời đọc sai.** Agent publisher-prep không sửa `pronunciation.tsv`, video, script hay `qa.md`.

### Các mục mở cần chủ kênh quyết (không phải blocker kỹ thuật)

- [ ] **Cỡ chữ dưới `docs/04`:** phụ đề **40 px**, code **34 px** (khung đối xứng 720 px), tiêu đề FIG. ≈ **40 px** (spec ≥ 64), nhãn nhỏ ≥ 30 px; nhãn phụ ở FIG.6/FIG.7 (`list 1.000 phần tử…`, `MIT 6.006 · …`, `CPython dictobject.c · Python docs`) nhỏ trên điện thoại. Mục mở đã biết ở các tập ALG trước; chủ kênh duyệt ngoại lệ hoặc yêu cầu sửa.
- [ ] **Đổi style từ `precise-mechanism` (đã gán) sang `blueprint`** (TREATMENT §0: precise-mechanism là cơ cấu 3D thật, thư viện cục bộ không có mã demo). Chủ kênh duyệt việc đổi style của tập. Kèm các lệch khỏi `STYLE.md` `blueprint` (BUILD-NOTES, qa.md): **Canvas 2D** thay WebGL2; **Patrick Hand (SIL OFL)** thay Architects Daughter (không có tiếng Việt); **không có "NOTE n"/GENERAL NOTES**, không bàn vẽ, bóng đổ giấy, cuộn giấy; phụ đề cố định ở đáy thay vì đặt từng cảnh; một màu xanh lục dùng một lần (FIG.9). Hình thức nghèo hơn style gốc, có thể bị đánh giá "chưa đúng blueprint".
- [ ] **Bảng "khác demo ≥ 4/6" (TREATMENT §8) chưa đối chiếu poster thật:** `DEMO.md`/poster của `blueprint` không có trên máy (sparse clone); bảng dựa theo mô tả. Cần người mở demo thật xác nhận.
- [ ] **24 fps chưa thử trên nền tảng thật** (sau khi TikTok, YouTube, Facebook mã hoá lại; xem cả UI nền tảng so với phụ đề đáy y ≈ 1435). Bitrate video thấp (≈ 780 kbps theo qa.md), nên xem banding nền xanh trên điện thoại.
- [ ] **Cận cảnh/đẩy bảng ra ngoài safe zone, đã khai báo trong storyboard:** cắt cứng ×1,5 vào ô 2 ở FIG.4 (**19,14–20,7 s**, thùng tràn x 125–1022 theo khung 20 s; thùng 7 bị cắt mép phải ở khung 19,3 s; tiêu đề `FIG. 4 ·` và `owl` đang gõ lệch tâm) và đẩy ×1,05 FIG.6 (**36,4–41,8 s**, mép bảng x 162–918, ngoài vùng an toàn 18 px mỗi bên nhưng cách mép khung > 160 px). Chủ kênh chấp nhận hay yêu cầu sửa.
- [ ] **Nit (xem bằng mắt, không chặn):** chip cuối FIG.7 chạm đáy ở ≈ **46,64 s**, trễ ≈ 1 s sau VO "dồn mọi khoá vào một ô" (xong ≈ 45,6 s); phụ đề và chữ `h(k) = 0 → mọi khoá vào ô 0` giữ nghĩa nên không gây hiểu nhầm. Dòng gõ dở căn trái tạm thời ở 61–62,5 s và 71 s; dấu xanh lục `O(1) TRUNG BÌNH` nghiêng ~−3° (chủ ý). Cũng nên rà owl ở **ô 5** (FIG.8): đã có chú `vị trí ô chỉ minh hoạ`.
- [ ] **Việc tài liệu của lead:** `docs/glossary.md` chưa có "bảng băm (hash table)", "đụng độ (collision)", "ô (bucket)" (fact-check m4); glossary hiện chỉ có "hashing → băm" theo nghĩa hash mật mã.

## Thông tin chung

- **Nội bộ (không đưa lên caption):** mã tập ALG-05, tập 5/30 của series ALG (chuỗi 210 tập). Pillar ALG (Thuật toán & Lập trình), level beginner. Khái niệm: hàm băm biến khoá thành số, chia lấy dư cho số ô ra chỉ số ô; nhảy thẳng tới ô thay vì duyệt cả danh sách; hai khoá cùng ô là collision (bình thường, mỗi ô giữ một chuỗi trong **mô hình chaining**); tra cứu là **O(1) trung bình** khi hàm băm chia khá đều và bảng đủ rộng, hàm băm tệ thì xấu nhất O(n). Python `dict` **theo mã nguồn CPython** dùng open addressing (không phải chaining). Mọi số là **số lần so sánh do code Python đếm** (E1), không phải giây.
- **File:** `exports/alg05-hash-map-tim-o-1-bang-cach-nao.vi.mp4`. Theo qa.md (delta 2, 2026-12-06): H.264, 1080×1920, 24 fps, yuv420p, AAC 48 kHz stereo, **73,6 s**; −14,2 LUFS, LRA 2,1 LU, true peak −2,5 dBFS. Chưa tính md5, chưa đo lại độc lập sau QA (publisher-prep không có shell).
- Tên file không theo quy ước `<id>.<lang>.<platform|all>.mp4` của `docs/04`; không ảnh hưởng việc đăng. 24 fps là cố định của style Lemo.
- **SRT:** `exports/subtitles_vi.srt` gồm 29 cụm kể cả câu outro (theo qa.md: không cụm nào < 1,5 s, ≤ 2 dòng, ≤ 30 ký tự/dòng, số bằng chữ số; outro hiển thị bằng ô riêng, không phải phụ đề cháy). Phụ đề đã burn vào hình.
- **Giọng:** VieNeu-TTS v3 Turbo, giọng Hải Đăng, chạy local. Giấy phép dựa trên xác nhận của người dùng ngày 2026-11-27 (mục mở của dự án).
- **Ghi chú TTS / nhãn AI:** video có nhãn "Giọng đọc tạo bằng TTS (AI)" ở khung outro (đo ở 73 s) và dòng chân mô tả bên dưới trên cả ba nền tảng. Khai báo nội dung tổng hợp theo nền tảng (theo `series/tech-shorts/publish-notes.md`, `docs/04`):
  - **Facebook Reels: bật** công cụ khai báo AI (giọng TTS thuộc diện "realistic-sounding audio").
  - **TikTok: bật** nhãn AI-generated cho tới khi xác minh được quy định.
  - **YouTube Shorts:** không bắt buộc với hoạt hình đồ hoạ, nhưng giữ dòng TTS trong mô tả và trả lời trung thực nếu Studio hỏi về nội dung tổng hợp.
  - Kiểm lại giao diện và chính sách lúc đăng; publisher-prep không xác minh lại chính sách nền tảng.
- **License asset** (từ `assets/LICENSES.md`): font Inter, Patrick Hand, IBM Plex Mono, Noto Sans Math đều SIL OFL 1.1 (có `video/fonts/OFL-patrickhand.txt`; font tải bằng `video/tools/fonts.sh`, không commit); nhạc (harpsichord, kalimba, glockenspiel, harp, cellos pizz, bassoon) ghi **CC0 1.0** từ VCSL / VS Chamber Orchestra: Community Edition; foley tổng hợp bằng code (tự tạo); giọng Hải Đăng VieNeu-TTS v3 Turbo chạy local, đã xác nhận được dùng (2026-11-27). Không có asset bên thứ ba nào cần ghi công trong caption. **Lưu ý nhạc:** `LICENSES.md` gộp cả sáu nhạc cụ trong **một dòng CC0 1.0** và trỏ tới `core/audio/instruments/index.json` của thư viện Lemo-Opuscar (ngoài repo, publisher-prep không mở được). Không thấy cảnh báo CC-BY trong tài liệu của tập, nhưng cũng chưa thấy liệt kê nguồn từng nhạc cụ; nếu một nhạc cụ thực ra là CC-BY thì phải ghi công. **Người đăng nên xác nhận lại `index.json` trước khi đăng.**
- **Ảnh bìa — đề xuất, chưa đổi file.** Đã đọc `exports/poster.jpg` (khung ở t = 42,0 s theo BUILD-NOTES): đó là FIG.6 với tiêu đề `FIG. 6 · VÌ SAO O(1)?`, bảng 5 hàng (8 · 63,00 · 127 … 4.096 · 1,07 · 2, hàng 4.096 được tô), `O(1) trung bình`, `list 1.000 phần tử: trung bình 500,5 · nhiều nhất 1.000`, `MIT 6.006 · Sedgewick–Wayne`, khối `HASH TABLE · HÌNH 6/9`; **không có tiêu đề của video ("Hash Map tìm dữ liệu O(1) bằng cách nào?") và không có hai thẻ hook 500,5 / 1,07**, nửa dưới trống. Đề xuất **khung 0 s** làm bìa: theo qa.md (delta 2) khung 0 hiện đủ tiêu đề, hai thẻ `500,5` (list) và `1,07` (bảng băm) kèm "(trung bình)", nhãn `n = 1.000 khoá mẫu user0…user999 · bảng 4.096 ô · hàm băm nhân 31 · số lần so sánh do code đếm`, không chip mã tập, căn tâm 539,5–540. **Lưu ý:** publisher-prep không có shell nên không tự trích và xem khung 0; việc "khung 0 đủ các mục này" lấy từ qa.md, chưa tự xác nhận bằng mắt. Khung 0 có phụ đề burn, nên xem crop từng nền tảng trước khi dùng. Không tự cắt/xuất poster mới; chủ kênh chọn rồi xuất khung (hoặc dùng công cụ chọn bìa).
- **Lịch đăng:** con người chọn, giờ Việt Nam; theo lịch xoay vòng (§9 backlog), ALG đăng vào **thứ 2** (như tập ALG-04; chưa mở lại §9 ở lượt này). Agent không lên lịch, không đăng.
- **Chân mô tả bắt buộc**, nguyên văn trên cả ba nền tảng (không biến thể). Đây không phải tập EXP nên không thêm dòng "tình huống giả định". Không dùng dòng "làng hư cấu".

```text
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- **Khi phải cắt vì giới hạn ký tự** (giới hạn từng nền tảng chưa xác minh): cắt đoạn diễn giải và nguồn phụ trước. Luôn giữ **ít nhất một link hạng A (S1)**, cùng dòng chân mô tả; **không cắt chữ "trung bình"** và nhãn "n = 1.000 khoá mẫu · bảng 4.096 ô · hàm băm nhân 31" đi kèm số 500,5/1,07. Nguồn đầy đủ để ở mô tả YouTube và comment ghim.
- **Hashtag:** 5–7 thẻ, không dấu, chữ thường; riêng `#Shorts` viết hoa. Chưa có hashtag kênh (tên kênh chưa chốt), không tự đặt. Không dùng thẻ mã tập. Bộ thẻ: `#hashmap #hashtable #cautrucdulieu #laptrinh #python`, YouTube thêm `#Shorts`.
- **Số và tên (quy tắc bắt buộc):**
  - Viết số bằng chữ số, khớp phụ đề: 1.000, 500,5, 1,07, 4.096, 6 khoá, 8 ô, ô 2, 2 lần so sánh, 1,17.
  - **Mọi chỗ nhắc 500,5 và 1,07 phải đi kèm cả "trung bình" và "n = 1.000 khoá mẫu · bảng 4.096 ô · hàm băm nhân 31"** (hoặc rút gọn "1.000 khoá mẫu, bảng 4.096 ô, hàm băm nhân 31"), và "số lần so sánh do code đếm". 1,07 là hàng tốt nhất của bảng (ở bảng 8 ô cùng hàm băm là 63,00; 1.024 ô là 2,18), không phải con số chung.
  - **Luôn viết "O(1) trung bình"**, không bao giờ "O(1) luôn luôn" hay "O(1)" trần. Mặt xấu: "hàm băm tệ: xấu nhất O(n)".
  - **Hai hàm băm khác nhau, không gộp:** ví dụ 6 khoá/8 ô dùng **hàm minh hoạ tổng mã ký tự** (ví dụ giả định, không phải hàm dùng thực tế); số 500,5/1,07 và bảng 8→4.096 ô dùng **hàm băm nhân 31**.
  - **Hình chaining là mô hình đơn giản.** Python `dict` **theo mã nguồn CPython** dùng open addressing, không dùng chuỗi. Không viết "docs Python ghi dict dùng open addressing".
  - Tên chỉ dùng như trong video: "Hash Map", "bảng băm (hash table)", `dict`, `list`, `tuple`, collision. Tiêu đề giữ "Hash Map" theo backlog; có thể thêm "Hash Map = bảng băm" ở dòng đầu caption.
- **Không dùng mã tập ALG-05 trong tiêu đề hay caption.**

### Nguồn

ID và URL lấy từ `research/sources.md` của tập này (tất cả ghi "truy cập 2026-12-06"). Publisher-prep không có công cụ web nên **chưa kiểm link**. Theo fact-check.md: S1, S2, S3, S4 đã được fact-checker mở lại; S5, S6, S7 không mở lại (S5 chỉ dùng cho điều bị loại khỏi hình, S6 trùng ý S4, S7 chỉ là ngữ cảnh). Người đăng mở lại link trước khi dán. S3 và S7 là nhánh `main`; docs Python ở bản 3.15.2.

**Pin S3:** comment "Open addressing is preferred over chaining…" của CPython `Objects/dictobject.c`; commit cuối cùng đụng file trên `main` khi kiểm: **`7e7ff8be` (2026-12-02)**; comment cũng có ở tag v3.9.6, v3.12.0, v3.13.0 (fact-checker 2026-12-06, ghi ở `sources.md`). Khi dẫn trong comment, nêu "theo mã nguồn CPython".

| ID | Hạng | Nguồn / URL | Dùng trong video | Dùng trong caption |
|---|---|---|---|---|
| S1 | A | MIT 6.006 (Spring 2020) Lecture 4, Hashing — https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/ce9e94705b914598ce78a00a70a1f734_MIT6_006S20_lec4.pdf | Hàm băm ánh xạ khoá sang chỉ số ô; collision luôn tồn tại khi m << u; chaining ("chain size is n/m = O(1)" khi phân bố khá đều; h(k) = hằng số thì Θ(n)); "O(1) in expectation"; rebuild khi bảng chật. Lưu ý lecture dùng hàm chọn ngẫu nhiên từ họ universal. | **Có (hạng A chính cho "O(1) trung bình")** |
| S2 | A | Sedgewick, Wayne, *Algorithms* 4th ed., mục 3.4 Hash Tables — https://algs4.cs.princeton.edu/34hash/ | Hàm băm = chỉ số mảng + xử lý collision; Assumption J (đều), Property L: số so sánh tỉ lệ N/M | **Có (hạng A phụ)** |
| S3 | A | CPython `Objects/dictobject.c` (main) — https://raw.githubusercontent.com/python/cpython/main/Objects/dictobject.c | Comment "Open addressing is preferred over chaining…"; resize khi đầy 2/3 (không nêu trong video) | Chỉ mô tả YouTube/comment ghim, kèm "theo mã nguồn CPython" |
| S4 | A | Python 3.15.2 docs, Glossary: hashable — https://docs.python.org/3/glossary.html | "Khoá phải có mã băm không đổi"; list/dict không hashable | Chỉ mô tả YouTube/comment ghim |
| S5 | A | Python 3.15.2 docs, Data model `object.__hash__` — https://docs.python.org/3/reference/datamodel.html#object.__hash__ | **Không dùng trong video** (hash str ngẫu nhiên hoá bị loại khỏi hình) | **Không đưa vào caption**; chỉ khi trả lời comment về `hash()` |
| S6 | A | Python 3.15.2 docs, Built-in Types, Mapping Types (dict) — https://docs.python.org/3/library/stdtypes.html#mapping-types-dict-frozendict | Khoá phải hashable; không dùng list/dict làm khoá | Chỉ mô tả YouTube/comment ghim |
| S7 | A | CPython `Objects/dictnotes.txt` (main) — https://raw.githubusercontent.com/python/cpython/main/Objects/dictnotes.txt | Chỉ bối cảnh, không có khẳng định về độ phức tạp | Không đưa vào caption |
| E1 | A (tự chạy) | `research/code/onscreen_alg05.py` + `output.txt` (Python 3.9.6, macOS arm64); không có URL | Mọi số: 500,5; 1,07; bảng 8/64/512/1.024/4.096 ô; ví dụ 6 khoá/8 ô; tổng 7 lần, trung bình 1,17; `TypeError`/tuple | Chỉ nhắc "do code Python đếm" |

Không có trong sources.md (nên **không** trích): trang `wiki.python.org/.../TimeComplexity` (nạp động, wiki cộng đồng), bảng time-complexity của docs Python, CLRS, Knuth.

### Bám fact-check (điều KHÔNG được viết)

- **"O(1) trung bình" luôn đi cùng "trung bình"; không viết "O(1) luôn luôn", "hash map luôn tra trong 1 bước", "luôn chỉ 1 lần so sánh".** 1,07 là trung bình với hàm băm nhân 31, 1.000 khoá mẫu, 4.096 ô (tối đa 2); hàng 8 ô cho 63,00. Không viết "bảng băm nhanh hơn list gấp 465 lần" hay bất kỳ tỉ lệ; không có số giây, benchmark.
- **Không nối hàm tổng mã ký tự với số 500,5/1,07.** Hai hàm băm khác nhau; ví dụ 6 khoá/8 ô là ví dụ giả định. Không viết "hash của Python tính bằng tổng mã ký tự".
- **"500,5" là trung bình khi tra mọi khoá có mặt trong list 1.000 phần tử** (nhiều nhất 1.000), không phải "tối đa". Không viết "tìm lần lượt luôn tốn 500,5".
- **Collision "bình thường, không làm mất dữ liệu"** chỉ trong mô hình chaining của video; không viết "collision không ảnh hưởng hiệu năng" (hàm tệ → O(n)).
- **Python `dict` dùng open addressing là theo comment mã nguồn CPython (S3), không phải theo docs Python;** không viết "docs ghi", không nêu công thức dò `5*j+1`, không nêu "2/3" như điều video đã nói. Hình chaining chỉ là "mô hình đơn giản", không phải cách `dict` hoạt động. Vị trí owl ở ô 5 trong FIG.8 chỉ minh hoạ.
- **Không viết "hàm băm phân bố đều" như điều chắc chắn;** chỉ "chia khá đều", "bảng đủ rộng" (điều kiện). Không nói "đã đo khi n tăng thì vẫn ~1" (E1 giữ n = 1.000, đổi số ô).
- **Không viết `hash()` cụ thể của str, "listen/silent", hash flooding, resize chi tiết, tên SipHash, mã hoá/mật khẩu.** "Hash" ở đây không phải hash mật mã; không nối với bảo mật.
- **list/dict/set không làm khoá được; tuple `(1, 2)` làm khoá được.** Không khái quát "mọi tuple".
- **Trường hợp xấu "sẽ có tập riêng":** chỉ nhắc khi backlog khớp (xem mục gợi ý tiếp theo: ALG-27 "Vì sao Hash Table có thể chậm thành O(n)?"). Không hứa ngày, không viết "tập sau" mơ hồ trong caption.
- Script không có OPINION hay EXPERIENCE. Caption không thêm ý kiến; nếu buộc phải thêm, câu đó phải mở bằng "Theo mình".

## TikTok

Caption vi:

```text
Hash Map (bảng băm): tìm 1 tên trong 1.000 tên, tìm lần lượt trung bình 500,5 lần so sánh, bảng băm trung bình chỉ khoảng 1,07 lần (1.000 khoá mẫu, bảng 4.096 ô, hàm băm nhân 31; số lần so sánh do code Python đếm).

Cách làm: hàm băm biến khoá thành số, chia lấy dư cho số ô ra chỉ số ô rồi nhảy thẳng tới ô đó. Hai khoá cùng ô (collision) là chuyện bình thường. Tra cứu là O(1) trung bình khi hàm băm chia khá đều và bảng đủ rộng; hàm băm tệ thì xấu nhất O(n).

Nguồn hạng A: MIT 6.006 Lecture 4 https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/ce9e94705b914598ce78a00a70a1f734_MIT6_006S20_lec4.pdf

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#hashmap #hashtable #cautrucdulieu #laptrinh #python
```

Bật nhãn AI-generated. Bản en tạm dừng.

## YouTube Shorts

Tiêu đề: **Hash Map tìm dữ liệu O(1) bằng cách nào?**

Biến thể (< 100 ký tự):
- **Hash Map tra cứu O(1) trung bình: hàm băm, ô và collision**
- **Vì sao tra cứu bảng băm là O(1) trung bình, không phải luôn luôn?**
- **Tìm trong 1.000 tên: 500,5 lần so sánh hay 1,07 lần (trung bình)?**

Mô tả vi:

```text
Hash Map (bảng băm): tìm một tên trong 1.000 tên, tìm lần lượt trung bình 500,5 lần so sánh, bảng băm trung bình chỉ khoảng 1,07 lần. Hai số này là trung bình, do code Python đếm trên 1.000 khoá mẫu (user0…user999), bảng 4.096 ô, hàm băm nhân 31; không phải số giây. Cùng hàm băm đó, bảng chỉ 8 ô cho trung bình 63,00, nên "đủ rộng" quan trọng.

Cách làm: hàm băm biến khoá thành số, chia lấy dư cho số ô ra chỉ số ô, rồi nhảy thẳng tới ô đó thay vì duyệt cả danh sách. Ví dụ 6 khoá, 8 ô dùng hàm minh hoạ (tổng mã ký tự, không phải hàm dùng thực tế): dog và owl cùng rơi vào ô 2, gọi là collision, chuyện bình thường; mỗi ô giữ một chuỗi (mô hình chaining) nên tra owl so thêm 1 khoá, tổng 2 lần so sánh.

Tra cứu là O(1) trung bình khi hàm băm chia khá đều và bảng đủ rộng; bảng chật thì chuỗi dài ra nên bảng thật được nới rộng khi đầy. Hàm băm tệ dồn mọi khoá vào một ô thì chuỗi dài bằng cả danh sách: xấu nhất O(n).

Python dict cũng là bảng băm, nhưng theo mã nguồn CPython nó dùng open addressing (khoá đụng độ được cất vào ô khác trong mảng, không dùng chuỗi); hình chaining trong video chỉ là mô hình đơn giản. Khoá phải có mã băm không đổi, nên list không làm khoá được; tuple (1, 2) làm khoá được.

Nguồn:
S1 — MIT 6.006 (Spring 2020), Lecture 4, Hashing: https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/ce9e94705b914598ce78a00a70a1f734_MIT6_006S20_lec4.pdf
S2 — Sedgewick, Wayne, Algorithms 4th ed., mục 3.4 Hash Tables: https://algs4.cs.princeton.edu/34hash/
S3 — CPython Objects/dictobject.c (commit 7e7ff8be): https://raw.githubusercontent.com/python/cpython/main/Objects/dictobject.c

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#hashmap #hashtable #cautrucdulieu #laptrinh #python #Shorts
```

Phụ đề đã burn vào hình. Chỉ upload `subtitles_vi.srt` làm phụ đề rời nếu cần, và xem preview để tránh hai lớp phụ đề chồng nhau. Khai báo giọng tổng hợp trung thực nếu Studio hỏi. Bản en tạm dừng.

## Facebook Reels

Caption vi:

```text
Hash Map (bảng băm): tìm 1 tên trong 1.000 tên, tìm lần lượt trung bình 500,5 lần so sánh, bảng băm trung bình chỉ khoảng 1,07 lần (1.000 khoá mẫu, bảng 4.096 ô, hàm băm nhân 31; số lần so sánh do code Python đếm, không phải giây).

Hàm băm chọn ô, ta nhảy thẳng tới đó: O(1) trung bình khi hàm băm chia khá đều và bảng đủ rộng. Hàm băm tệ thì xấu nhất O(n). Python dict theo mã nguồn CPython dùng open addressing; hình chaining trong video chỉ là mô hình đơn giản.

Nguồn hạng A: https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/ce9e94705b914598ce78a00a70a1f734_MIT6_006S20_lec4.pdf
Đọc thêm: https://algs4.cs.princeton.edu/34hash/

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#hashmap #hashtable #cautrucdulieu #laptrinh #python
```

Bật công cụ khai báo AI khi đăng. Bản en tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Trong dự án của bạn, bạn dùng Hash Map (dict, map) để tra cứu theo khoá nào? Bạn đã gặp trường hợp tra cứu chậm bất thường chưa?**

Nội dung ghim:

> Tóm tắt: với 1.000 khoá mẫu (user0…user999), bảng 4.096 ô, hàm băm nhân 31, tìm lần lượt trung bình 500,5 lần so sánh còn bảng băm trung bình 1,07 (nhiều nhất 2); cùng hàm băm, bảng 8 ô cho trung bình 63,00. Số lần so sánh do code Python đếm, không phải giây. Tra cứu là O(1) trung bình khi hàm băm chia khá đều và bảng đủ rộng; hàm băm tệ dồn mọi khoá vào một ô thì xấu nhất O(n). Ví dụ 6 khoá/8 ô trong video dùng hàm minh hoạ (tổng mã ký tự), không phải hàm dùng thực tế. Python dict theo mã nguồn CPython dùng open addressing; hình chaining chỉ là mô hình đơn giản. Nguồn A: S1 https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/ce9e94705b914598ce78a00a70a1f734_MIT6_006S20_lec4.pdf ; S2 https://algs4.cs.princeton.edu/34hash/ ; S3 https://raw.githubusercontent.com/python/cpython/main/Objects/dictobject.c (commit 7e7ff8be)

Khi trả lời comment:
- Luôn giữ điều kiện đi kèm: "trung bình", "1.000 khoá mẫu · bảng 4.096 ô · hàm băm nhân 31", "số lần so sánh do code đếm, không phải giây". Không đưa số giây hay "nhanh hơn N lần".
- Nếu hỏi "vậy hash map luôn O(1) à?": không. O(1) là trung bình, dưới điều kiện hàm băm chia khá đều và bảng đủ rộng (S1, S2); hàm băm tệ xấu nhất O(n). Video không đi sâu trường hợp xấu và cách xử lý collision; chủ đề này có trong kế hoạch (ALG-27 "Vì sao Hash Table có thể chậm thành O(n)?"), không hứa ngày.
- Nếu hỏi về Python `dict`: chỉ nói "theo mã nguồn CPython dùng open addressing" (S3, commit `7e7ff8be`), kèm "hình chaining chỉ là mô hình". Không nói docs Python ghi như vậy; không bịa công thức dò; vị trí ô 2/ô 5 trong FIG.8 chỉ minh hoạ.
- Nếu hỏi `hash()` của Python hoặc "vì sao hash str thay đổi giữa các lần chạy": video không nói tới; chỉ có thể dẫn S5 (str/bytes được "salted" ngẫu nhiên, bảo vệ trước DoS qua dict). Không nêu giá trị `hash()` cụ thể.
- Nếu hỏi vì sao list không làm khoá: "mã băm phải không đổi trong đời đối tượng, list/dict là mutable" (S4, S6); tuple `(1, 2)` làm khoá được, không khái quát "mọi tuple".
- Nếu hỏi "hash ở đây có phải hash mật khẩu/SHA không": không; video dùng "hàm băm" để chọn ô, không đề cập hash mật mã và bảo mật.
- Nếu hỏi "vì sao ví dụ dùng cat/dog/owl": đó là ví dụ giả định với hàm minh hoạ; không giải thích bằng quy tắc của dict thật.
- Nếu có người kể sự cố thật: không trích tên khách hàng, tên công ty hay dữ liệu nội bộ.

## Gợi ý tập tiếp theo

- **Tập kế tiếp cùng series ALG:** **"Vì sao vòng lặp lồng nhau chưa chắc là O(n²)?"** (nội bộ: ALG-06, tên theo `backlog/ke_hoach_210_video_cong_nghe.md` dòng 32; thư mục `episodes/2026-073-alg06-vong-lap-long-nhau-chua-chac-o-n2/` đã có), dự kiến thứ 2 tuần sau theo lịch xoay vòng (chưa đối chiếu lại §9 ở lượt này). Không hứa ngày phát hành trong caption.
- **Nhắc tập về trường hợp xấu (chỉ khi backlog còn khớp):** backlog dòng 31 ghi ALG-05 "trường hợp xấu để dành cho tập 27", dòng 63 ghi tập 27 = "Vì sao Hash Table có thể chậm thành O(n)?". Khớp ở thời điểm viết (2026-12-06). VO nhịp 7 nói "Tập sau sẽ nói kỹ" (mơ hồ vì ALG-27 cách 22 tập, fact-check n3); nếu lịch hoặc tên đổi thì sửa mục này và câu hứa trong comment.
- Thứ tự đăng giữa các series do con người chọn; agent không tự chọn.

## Việc con người làm trước khi đăng

1. **Nghe checklist ở trên, ưu tiên nhịp 3, 4, 5, 7, 8** (`dog`, `owl`, `get`, `duyệt`, "ô của en", `dict`/`CPython`/`đụng độ`). Chọn: chấp nhận / đổi khoá minh hoạ (ví dụ không dùng "owl", phải tính lại số và fact-check nhịp 2–4, FIG.2–4, FIG.8) / sửa `pronunciation.tsv`, tạo lại nhịp, render lại, QA lại. Sau khi nghe ổn đổi `ear?` thành `ok`.
2. **Chủ kênh quyết mục mở:** (a) cỡ chữ dưới `docs/04` (phụ đề 40, code 34, tiêu đề FIG. ≈ 40); (b) đổi style `precise-mechanism` → `blueprint` kèm các lệch (Canvas 2D, Patrick Hand thay Architects Daughter, thiếu NOTE n/GENERAL NOTES) và đối chiếu bảng "khác demo ≥ 4/6" với poster/DEMO thật; (c) 24 fps trên nền tảng thật (xem preview trên ba app, chú ý banding nền xanh); (d) cận cảnh 19,14–20,7 s và đẩy bảng 36,4–41,8 s ra ngoài safe zone đã khai báo; (e) nit: chip cuối FIG.7 chạm đáy ≈ 46,64 s, trễ ≈ 1 s so với VO.
3. **Chọn bìa:** đề xuất khung 0 s thay cho `poster.jpg` hiện tại (khung 42,0 s không có tiêu đề và hai thẻ 500,5/1,07); xem crop từng nền tảng. Agent không đổi file.
4. Cho fact-checker đọc nhanh caption/mô tả/ghim trên cả ba nền tảng, đối chiếu mục "Bám fact-check": không có "O(1)" thiếu "trung bình", không có 500,5/1,07 thiếu điều kiện "1.000 khoá mẫu · 4.096 ô · hàm băm nhân 31", không gộp hàm tổng mã ký tự với hàm nhân 31, "dict dùng open addressing" luôn kèm "theo mã nguồn CPython" và "hình chaining là mô hình", không có số giây hay "nhanh hơn N lần".
5. Bật nhãn AI: Facebook Reels bật, TikTok bật AI-generated, YouTube trả lời trung thực nếu Studio hỏi. Giữ nguyên dòng chân mô tả và ít nhất link S1 trên mỗi caption.
6. Mở lại S1, S2, S3 (và S4 nếu dùng) trước khi dán; publisher-prep chưa kiểm link. Kiểm `core/audio/instruments/index.json` của thư viện Lemo-Opuscar để chắc giấy phép từng nhạc cụ (CC0 vs CC-BY).
7. Xác nhận giấy phép VieNeu-TTS (mục mở dự án; hiện dựa trên xác nhận 2026-11-27).
8. **Lead:** thêm vào `docs/glossary.md` các mục "bảng băm (hash table)", "đụng độ (collision)", "ô (bucket)" (fact-check m4).
9. Chọn lịch đăng (ALG vào thứ 2). Con người tự đăng. Đăng xong mới ghi URL vào `status.yaml` và chuyển stage. **Chỉ chuyển `stage: publish-ready` sau khi các bước 1–4 và 8 xong.** Agent không publish.
