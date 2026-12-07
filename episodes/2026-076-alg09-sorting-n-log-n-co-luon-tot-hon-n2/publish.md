# Publish — 2026-076-alg09-sorting-n-log-n-co-luon-tot-hon-n2

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` trong `status.yaml` để trống. Chỉ có bản vi, bản en đang tạm dừng. **Trạng thái: chờ chủ kênh nghe giọng đọc và duyệt các mục mở. Chưa `publish-ready`.**

## Điều kiện đầu vào

- Fact-check: **passed** theo `status.yaml`. Vòng đầu (script v1) **failed** với 2 major (M1: chữ nhịp 4 "giữa 1/2 n lg n và n lg n" mâu thuẫn với 4.932 ở n = 1.000; M2: nhịp 9 thiếu điều kiện "dữ liệu ngẫu nhiên") và 7 minor. Script v2 đã sửa M1, M2, m1–m7; delta v2 passed (0 blocker, 0 major, 0 minor mở, 3 nit: n1 đo VO, n2 `pronunciation.tsv`, n3 `research/notes.md` dòng 23 còn "từ n = 3"; chưa thấy ghi đã sửa, ghi chú nội bộ, không lên video). Delta chữ trên màn hình (film.js, onscreen.json) passed (0 blocker, 0 major, 0 minor, 1 nit n4: dòng `1.000 số gần sắp xếp` ở trang tóm tắt là cách nói gọn của "gần như đã sắp xếp").
- QA: **passed CÓ ĐIỀU KIỆN NGHE** theo `status.yaml` (`stage: qa`). Verdict hiện hành ở đầu `qa.md`: 0 blocker, 0 major, 4 minor, 5 nit; điều kiện là chủ kênh nghe các từ ở danh sách dưới đây và duyệt (hoặc từ chối) ngoại lệ cỡ chữ.
- `stage` **không đổi sang `publish-ready`**. Chỉ chuyển khi chủ kênh đã nghe, quyết các mục mở, và nếu nghe sai thì đã sửa `pronunciation.tsv`, render lại nhịp liên quan, QA lại.
- **Hướng nội dung đã đổi so với brief** (ghi trong script v2): brief cũ giả định "n nhỏ thì O(n²) thắng"; research bác giả thuyết đó theo số đếm (merge sort ít phép so sánh hơn từ n = 4 trở lên trên dữ liệu ngẫu nhiên; n = 3 hoà). Video và mọi caption dưới đây **không** nói "n nhỏ thì O(n²) thắng" và **không** nêu ngưỡng "n nhỏ" chung. Hook là mảng gần như đã sắp xếp (insertion 1.000 so với merge 4.933), rồi ngẫu nhiên n lớn merge thắng (8.705 so với 250.099).
- Mốc thời gian lấy theo `video/words.json` (mốc từng từ, khớp `assets/audio/vo.vi/vo.json` bản hiện hành: 9 nhịp + outro, `gap` 0,3 s, lời đọc 79,33 s; phim 80,33 s theo qa.md). Cột "planned" trong script và các mốc ước lượng trong qa.md không dùng. **Chỗ lệch cần chủ kênh biết:** qa.md ghi "Timsort ~52,8–57 s" và "hằng ~76 s"; theo `words.json` thì Timsort ở ≈ 56,2–57,4 s (52,8 s là đầu nhịp 8) và "hằng số" cuối ở 73,93–74,11 s (nhịp 9 kết thúc 75,87 s).
- Caption/mô tả dưới đây chỉ dùng chữ và số của script v2, của hình đã qua fact-check và `research/code/output.txt` (E1). Dù vậy chúng chưa được fact-checker đọc lại **với tư cách văn bản đăng bài**.
- Tập thuộc chuỗi 210 tập công nghệ: chân mô tả, hashtag, quy ước lấy từ `series/tech-shorts/publish-notes.md`. **Không** dùng dòng "làng hư cấu" hay hashtag Đình Sinh. (Dòng "làng hư cấu / không áp dụng" trong mục checklist của qa.md là mẫu chung, không áp dụng cho chuỗi này.)

## Điều kiện còn mở và checklist nghe tai

QA không nghe được âm thanh; các điểm dưới đây lấy từ ASR (Whisper) trong `asr_diffs` của `vo.json`, từ `heard` trong `words.json` và từ qa.md. Trong `pronunciation.tsv` mọi thuật ngữ (O(n²), O(n log n), n², n, a, b, Big O, insertion sort, merge sort, binary insertion sort, Timsort, Python, Java) đang là `ear?`; chỉ các số (1.000, 4.933, 250.099, 8.705, "n trừ 1", "chia 4") ghi `ok` nhưng cũng chưa ai nghe. Nghe liền toàn bộ lời đọc 0,00–79,15 s rồi xem lại một lượt tắt tiếng.

**Ưu tiên cao (qa.md): Merge, Timsort, hằng, kề, thuần túy.**

- [ ] **"Merge" (sort) — ≈ 7,60 s, hook.** Whisper nghe "mở sort". Từ khoá của hook, ngay trước "bốn nghìn chín trăm ba mươi ba" (9,18–10,32 s). Nghe có ra "mơ-ợc/merge" rõ, không thành "mở". Nghe thêm lần "Merge sort" đầu nhịp 4 (26,68 s; Whisper nghe "soft").
- [ ] **"Timsort" — ≈ 56,2–57,4 s, nhịp 8.** Câu "…nên thư viện thật dùng lai. Timsort của Python…": Whisper nghe "like. Team sort" (ASR trong `vo.json`: "line team sort"). "lai" và "Timsort" dính nhau; tên riêng chính của nhịp. Nghe có tách được "lai" / "Tim-sort" và không thành "team sort / line".
- [ ] **"hằng" (số) — 45,26–45,44 s (nhịp 6, "bỏ qua hằng số") và 73,93–74,11 s (nhịp 9, "nhưng hằng số và hình dạng dữ liệu").** Whisper nghe "hàng" cả hai lần. Nghe thành "hàng" thì đổi nghĩa; đây là từ then chốt của câu kết.
- [ ] **"kề" (nhau) — ≈ 2,50–2,64 s, hook.** Whisper nghe "kể" (`vo.json`) / "kè" (`words.json`). "Cặp kề nhau" là điều kiện chính của hook; trên hình có chữ "kề nhau".
- [ ] **"thuần túy" — 27,20–27,62 s, nhịp 4.** Whisper nghe "thuần tùy". Từ giữ lại cho "bản thuần túy" (không kiểm tra "đã sắp xếp" trước); cũng có chữ trên hình.
- [ ] **Các chỗ phụ (có phụ đề và chữ trên hình, chỉ nghe nhịp):**
  - "hỏi": 12,42 s (nhịp 2) và 24,02 s (nhịp 3, Whisper nghe "còn").
  - "en trừ một" ≈ 25,02–25,36 s (nhịp 3): `words.json` nghe "N chịu một" (nhịp 8 nghe đúng "n -1"). Số 999 quan trọng, nghe "trừ" có rõ không.
  - "ô của en bình phương" 4,80–6,02 s (Whisper "O của N bình phương", đúng nghĩa) và "ô của en lốc en" 7,90–8,92 s: Whisper nghe "lốc" thành "lớp" ("O của N lớp N"); nhịp 4 "en log en" nghe "nLog" (28,68 s). Nghe có ra "log".
  - "Big ô" (nhịp 6, ≈ 42,5 s) và "binary insertion sort", "Java", "Python" (nhịp 8).
- [ ] **Hai khoảng lặng thiết kế 31,70–32,00 s và 52,52–52,82 s** (silencedetect, theo qa.md): nghe có ngắt tự nhiên không.
- [ ] **Outro 76,53–79,15 s** (giữ khung cuối tới 80,33 s): đúng câu "Follow kênh và ấn thích để không bỏ lỡ video mới!", không tiếng thừa. Cảnh cuối có nhãn "Giọng đọc tạo bằng TTS (AI)".
- [ ] **Nhạc và mix:** nhạc thấp hơn lời **≈ 11 dB** theo qa.md (stem 12–30 s: lời −16,3 LUFS, nhạc −27,4 LUFS), trong khi `video/TREATMENT.md` ghi **≈ 14 dB**; duck có thể lệch. Không lấn lời trên số đo nhưng chưa ai nghe trực tiếp. Nghe mix nhạc, foley (sine trượt ở nhịp 5), hai khoảng lặng.

**Nếu nghe sai** (đặc biệt "Merge", "Timsort", "hằng", "kề"): sửa cách đọc trong `pronunciation.tsv` (hiện chưa có dòng riêng cho các từ này; thêm dòng, ví dụ thử dấu thanh/phiên âm khác cho "hằng"), tạo lại nhịp liên quan, chạy lại timing, render, QA lại; sau đó đổi `ear?` thành `ok`. **Không sửa phụ đề cho khớp một lời đọc sai.** Agent publisher-prep không sửa `pronunciation.tsv`, video, script hay qa.md.

### Các mục mở chờ chủ kênh quyết

- [ ] **Cỡ chữ dưới docs/04:** nhãn và phụ đề **30–40 px** (phụ đề 40 px), code insertion **30 px** vì dòng dài nhất 39 ký tự (đủ 702 px trong lưới 720; qa.md ghi code 30 px so với ≥ 36 px của docs/04 và 34 px của các tập trước). Tiêu đề ~70 px đạt ở hook nhưng nhỏ hơn ở trang 2, 6, 9. Đã ghi "Điểm tràn / ngoại lệ" trong storyboard. Chủ kênh duyệt ngoại lệ bằng văn bản hoặc yêu cầu sửa (nếu sửa code phải chạy lại E1 và fact-check đoạn đã đổi).
- [ ] **Style `swiss-motion` với engine tự viết và hai họ chữ:** (a) thư viện Lemo trên máy chỉ có `STYLE.md`, `DEMO.md`, `style.json`, không có `styles/swiss-motion/demo/`, nên `engine.js` được **viết riêng** theo STYLE.md §10 (theo `video/TREATMENT.md`); (b) font **Archivo** cho mọi chữ và **IBM Plex Mono** cho khối code: **lệch khỏi "một họ chữ"** của STYLE (có chủ ý, ghi trong storyboard/treatment); (c) 24 fps thay vì nhịp của style. TREATMENT ghi phim khác DEMO.md ở 6/6 mục (đã so sau khi viết treatment). Chủ kênh quyết chấp nhận độ lệch.
- [ ] **24 fps chưa thử trên nền tảng thật** (sau khi TikTok, YouTube, Facebook mã hoá lại; UI nền tảng so với phụ đề y ≈ 1300–1440). Video chỉ ~160 kb/s (798 KiB/80 s, nền phẳng): xem **banding** trên điện thoại ở cả ba app.
- [ ] **QA minor còn mở (sửa tuỳ chọn; nếu sửa chỉ cần kiểm lại P2, P3, P8, P5):**
  - **P2 (≈ 14–17 s):** tiêu đề 3 dòng `1 phép so sánh = 1 lần so thứ tự hai phần tử`, chân chữ "p" cách vạch ngang dưới ≈ **3 px** (không chạm). Đề xuất nâng vạch 10–12 px.
  - **P3 (≈ 20–21 s) và P4 (≈ 29–32 s):** highlight cam dòng `if a[j-1] <= a[j]:` / `break` rộng x 168–912, **nhô ra ngoài lưới 180–900 mỗi bên ≈ 12 px**; hộp cam `4.932` thò trái ≈ 8 px (x ≈ 172). Vẫn trong safe zone x 90–990, tâm 540. QA: chấp nhận hoặc thu padding.
  - **P8a/P8b (≈ 56–69 s):** chú thích `chi tiết cài đặt, đổi theo phiên bản, không phải quy luật chung` vẽ **30 px, độ mờ 0,7** (các dòng khác 0,8) và chip `MAX_MINRUN … không phải ngưỡng chuyển sang insertion` 30 px, độ mờ 0,8. Đây chính là phần giảm khẳng định nên nhạt và nhỏ nhất phim là điều đáng sửa: nên **đậm hơn (độ mờ 1,0) hoặc 34 px** (đủ chỗ: nội dung dừng y ≈ 1252, phụ đề từ 1300), **đồng bộ** hai chú thích. Khó đọc trên điện thoại nhỏ.
  - **P5 (≈ 38–41 s):** bộ đếm lên giá trị trung gian (`15.438` ≈ 35 s, `5.308` ≈ 38,5 s) trước khi chốt `250.099` / `8.705`; một ảnh chụp màn hình giữa chừng có thể chứa số khác bảng chữ. QA chấp nhận (ý đồ số "chạy").
- [ ] **Nit:** khung 0 chưa có phụ đề (hiện từ ≈ 0,5 s; hook vẫn đủ thông tin); outro chữ "lỡ"/"video" cách hẹp (kerning); P9 dòng `1.000 số gần sắp xếp` là cách nói gọn.
- [ ] **`assets/LICENSES.md` còn dòng mẫu trống ở đầu bảng** (dòng 5, `| | music / sfx / image / font / icon / footage | | | | |`; qa.md nit #9). Agent publisher-prep **không sửa** vì ngoài phạm vi; con người hoặc producer xoá dòng mẫu. Đồng thời dòng nhạc ghi "ghi rõ trong `video/CREDITS`": chưa kiểm file đó có tồn tại.

## Thông tin chung

- **Nội bộ (không đưa lên caption):** mã tập ALG-09 (chuỗi 210 tập; ID thư mục 076). Pillar ALG (Thuật toán & Lập trình), format explainer, level beginner. Khái niệm: Big O là tốc độ tăng khi n lớn (bỏ hằng số); số phép so sánh còn phụ thuộc **hình dạng dữ liệu**. **Phép so sánh = một lần hỏi thứ tự giữa hai phần tử.** Dữ liệu trong video là **ví dụ dựng sẵn**, mọi số là **số đếm phép so sánh, không phải giây**.
- **File:** `exports/alg09-sorting-n-log-n-co-luon-tot-hon-n2.vi.mp4`. Theo qa.md (ffprobe/ffmpeg): H.264, 1080×1920, 24 fps, yuv420p, AAC 48 kHz stereo, **80,33 s** (mục tiêu 30–90 s); −14,0 LUFS, LRA 1,9; true peak **−2,1 dBTP** (ngưỡng ≤ −1,5), không clip. (`BUILD-NOTES.md` ghi ≈ −2,6 dBTP: số của bước build, không dùng.) Chưa tính md5, chưa đo lại độc lập sau QA (publisher-prep không có shell).
- Tên file không theo quy ước `<id>.<lang>.<platform|all>.mp4` của docs/04; không ảnh hưởng việc đăng.
- **SRT:** `exports/subtitles_vi.srt`: 31 cụm burned-in + 1 cụm outro (32 cụm trong srt theo qa.md; không cụm nào < 1,5 s, ≤ 2 dòng, ≤ 30 ký tự/dòng; số bằng chữ số). Cụm outro có trong srt nhưng không burned-in (outro dùng thẻ chữ).
- **Giọng:** VieNeu-TTS v3 Turbo, giọng Hải Đăng, chạy local; giấy phép theo xác nhận 2026-11-27 (`assets/LICENSES.md` → `series/tech-shorts/voice.md`).
- **Ghi chú TTS / nhãn AI** (theo `series/tech-shorts/publish-notes.md`, docs/04): video có nhãn "Giọng đọc tạo bằng TTS (AI)" ở cảnh cuối và dòng chân mô tả bên dưới trên cả ba nền tảng.
  - **Facebook Reels: bật** công cụ khai báo AI.
  - **TikTok: bật** nhãn AI-generated cho tới khi xác minh được quy định.
  - **YouTube Shorts:** không bắt buộc với hoạt hình đồ hoạ, nhưng giữ dòng TTS trong mô tả và trả lời trung thực nếu Studio hỏi về nội dung tổng hợp.
  - Kiểm lại giao diện và chính sách lúc đăng; publisher-prep không xác minh lại chính sách nền tảng.
- **License asset** (từ `assets/LICENSES.md`; QA đã mở LICENSE thật): mẫu nhạc cụ (vibraphone, marimba, glockenspiel từ **VCSL**; upright piano, contrabass pizzicato từ **VSCO 2 CE**, qua thư viện Lemo-Opuscar) **CC0 1.0** (qa.md: mở `vcsl/LICENSE` và `vsco2ce/LICENSE`, không dùng mẫu FreePats); foley/kick/hat/sine trượt tổng hợp bằng numpy, không ràng buộc; font **Archivo** và **IBM Plex Mono** **SIL OFL 1.1** (có `video/fonts/OFL-archivo.txt`, `video/fonts/OFL-ibmplexmono.txt`); giọng Hải Đăng chạy local, đã chốt 2026-11-27. Không có asset bên thứ ba nào cần ghi công trong caption.
- **Ảnh bìa: đề xuất giữ `exports/poster.jpg` (khung t = 5,6 s).** Đã mở ảnh xác nhận: có tiêu đề "Sorting O(n log n) có luôn tốt hơn O(n²)?" (2 dòng), `Insertion sort · O(n²)` `1.000 phép so sánh`, `Merge sort · O(n log n)` `4.933 phép so sánh`, hai thanh, băng 1.000 ô với cặp cam, và dòng "n = 1.000, đã sắp xếp, chỉ 1 cặp kề nhau bị đổi chỗ · ví dụ dựng sẵn · số phép so sánh do code đếm"; tức đủ thông tin hook và có nhãn "ví dụ dựng sẵn". Khung này **không có phụ đề burn**. Lưu ý: tiêu đề bắt đầu y ≈ 260, sát safe zone trên TikTok (≥ 250 theo qa.md); phần dưới y ≈ 1300 để trống; khi chọn bìa 3:4 hay lưới hồ sơ, xem crop. Nếu cần khung khác: **khung 0 s** (qa.md xác nhận đủ tiêu đề, `1.000`, `4.933`). Agent không đổi file.
- **Lịch đăng:** con người chọn, giờ Việt Nam; theo lịch xoay vòng (§9 backlog), ALG đăng vào **thứ 2**. Agent không lên lịch, không đăng.
- **Chân mô tả bắt buộc**, nguyên văn trên cả ba nền tảng (không biến thể). Đây không phải tập EXP nên không thêm dòng "tình huống giả định" của EXP; phần "ví dụ dựng sẵn" được nói ngay trong caption.

```text
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- **Khi phải cắt vì giới hạn ký tự** (giới hạn từng nền tảng chưa xác minh): cắt đoạn diễn giải và nguồn phụ trước (bỏ câu về thư viện thật, rồi S5/S6). Luôn giữ **ít nhất một link hạng A (S4)**, dòng "số phép so sánh, không phải giây / ví dụ dựng sẵn" và dòng chân mô tả. Nguồn đầy đủ để ở mô tả YouTube và comment ghim.
- **Hashtag:** 5–7 thẻ, không dấu, chữ thường; riêng `#Shorts` viết hoa. Chưa có hashtag kênh (tên kênh chưa chốt), không tự đặt. Không dùng thẻ mã tập, không dùng `#chuyenlangdinhsinh`. Bộ thẻ: `#sorting #thuattoan #bigo #laptrinh #python`, YouTube thêm `#Shorts`.
- **Số và tên (quy tắc bắt buộc):**
  - Viết số bằng chữ số, khớp phụ đề: 1.000, 4.933, 250.099, 8.705, 999, 4.932, n = 8 / 16 và 18,98 / 15,72 / 71,65 / 45,72 (dấu phẩy thập phân).
  - **Mọi con số là "phép so sánh" (số đếm), không phải giây.** Không viết "nhanh hơn N lần", không đổi sang thời gian.
  - **Mọi dữ liệu là "ví dụ dựng sẵn"**; số ngẫu nhiên n = 1.000 là một lần chạy (seed 1); bảng n = 8 / 16 là trung bình 200 seed.
  - "Ít phép so sánh hơn" thay cho "tốt hơn / nhanh hơn" khi nói về hai thuật toán.
  - Kết luận O(n log n) thắng luôn kèm **"dữ liệu ngẫu nhiên và n lớn"**.
  - Ngưỡng 64 / 44 / 65 chỉ xuất hiện ở mô tả YouTube, kèm "chi tiết cài đặt, không phải quy luật chung", nhánh (`main`/`master`) và ngày truy cập 2026-12-06. Không đưa vào TikTok/Facebook.
  - Không nêu sản phẩm, công ty hay ứng dụng cụ thể. Tên chỉ dùng như trong video: insertion sort, merge sort, Timsort, binary insertion sort, `sorted()`, Python, Java, `DualPivotQuicksort`, `MAX_MINRUN`.
- **Không dùng mã tập ALG-09 trong tiêu đề hay caption.**

### Nguồn

ID và URL lấy từ `research/sources.md` của tập này (tất cả "truy cập 2026-12-06", theo sources.md đã mở bằng WebFetch/curl; fact-checker tự mở lại S1, S2, S4, S5, S6 và S7 cùng ngày). Publisher-prep không có công cụ web nên **chưa kiểm link lại**. Người đăng mở lại link trước khi dán; các link `raw.githubusercontent.com/.../main` và `/master` là nhánh đang chạy, nội dung có thể đổi (đã có thay đổi cách chọn minrun của CPython năm 2025).

**Phiên bản / nhánh (phải giữ nguyên khi nhắc ngưỡng):** CPython **`main`** (`listsort.txt`, `listobject.c`); OpenJDK **`master`** (`DualPivotQuicksort.java`); docs Python "stable" (S3, không dùng trong video); code ví dụ của tập chạy **Python 3.9.6** (macOS arm64). Ngày truy cập **2026-12-06**. Không viết "theo Python 3.9" hay "theo Java N" (chưa gắn số phiên bản phát hành).

| ID | Hạng | Nguồn / URL | Dùng trong video | Dùng trong caption |
|---|---|---|---|---|
| S1 | A | CPython `Objects/listsort.txt` (Tim Peters), nhánh main — https://raw.githubusercontent.com/python/cpython/main/Objects/listsort.txt | Timsort là "adaptive, stable, natural mergesort"; mảng đã sắp xếp "as few as N-1" so sánh; binary insertion sort cho đoạn ngắn; BINSORT, minrun 8 làm tăng số lần gọi hàm | Mô tả YouTube |
| S2 | A | CPython `Objects/listobject.c`, nhánh main — https://raw.githubusercontent.com/python/cpython/main/Objects/listobject.c | `#define MAX_MINRUN 64` ("largest value of minrun"); `binarysort` | Mô tả YouTube (chi tiết cài đặt) |
| S3 | A | Python docs, Sorting Techniques — https://docs.python.org/3/howto/sorting.html | Không dùng cho khẳng định nào trong video (chỉ về stability, không nêu độ phức tạp) | Không đưa vào |
| S4 | A | Sedgewick & Wayne, *Algorithms* 4th ed., 2.1 Elementary Sorts — https://algs4.cs.princeton.edu/21elementary/ | Insertion sort: ~N²/4 so sánh trung bình, tốt nhất N−1; số so sánh nằm giữa số inversion và inversion + N−1 | **Có (hạng A chính)** |
| S5 | A | Sedgewick & Wayne, 2.2 Mergesort — https://algs4.cs.princeton.edu/22mergesort/ | Top-down mergesort dùng giữa ½ N lg N và N lg N so sánh; thêm mảng phụ; insertion cho mảng con nhỏ | Mô tả YouTube; Facebook "đọc thêm" |
| S6 | A | OpenJDK `DualPivotQuicksort.java`, nhánh master — https://raw.githubusercontent.com/openjdk/jdk/master/src/java.base/share/classes/java/util/DualPivotQuicksort.java | `MAX_INSERTION_SORT_SIZE = 44`, `MAX_MIXED_INSERTION_SORT_SIZE = 65` (mảng số nguyên thủy) | Mô tả YouTube (chi tiết cài đặt) |
| S7 | A | ICS 311 (Univ. of Hawaii), Topic-03 "Asymptotic notation"; kèm gate 068 (`episodes/2026-068-alg02-big-o-thuc-su-do-cai-gi/fact-check.md` #8, #11) — https://courses.ics.hawaii.edu/ics311_f26/Notes/Topic-03.html | Big O là cận trên tiệm cận, bỏ hằng số nhân và số hạng nhỏ (chỉ cho câu ở nhịp 6) | Mô tả YouTube |
| E1 | A (tự chạy) | `research/code/onscreen_alg09.py` + `output.txt` (Python 3.9.6, macOS arm64); không có URL | Mọi số trên hình: 1.000 / 4.933; 999; 4.932; 250.099 / 8.705; 18,98 / 15,72; 71,65 / 45,72; `sorted()` 999 | Chỉ nhắc "do code Python đếm" |

### Bám fact-check (điều KHÔNG được viết)

- **Số là số phép so sánh, không phải giây.** Không viết "nhanh hơn", "chậm hơn", "tốn bao nhiêu giây", "nhanh gấp 29 lần" (250.099 / 8.705). Số 4.932 và 4.933 là số đếm trên mảng cụ thể.
- **"Gần như đã sắp xếp" = 1 cặp kề nhau đứng sai chỗ** (đúng 1 inversion, n = 1.000). Không dùng cho mảng "đã sắp xếp trừ phần tử cuối" hay "gần đúng" nói chung; không viết "dữ liệu thật thường gần như đã sắp xếp" (S4 chỉ nói "certain types of nonrandom arrays"; video không khẳng định tần suất).
- **Không viết "n nhỏ thì insertion sort/O(n²) thắng"** và **không nêu ngưỡng "n nhỏ" chung** ("n < 10/16/20"). Trên dữ liệu ngẫu nhiên merge sort ít phép so sánh hơn ngay từ n nhỏ (n = 4 trở lên; n = 3 hoà); lý do thư viện vẫn dùng insertion cho đoạn nhỏ nằm ở chi phí phụ (gọi hàm, mảng tạm, dịch chuyển), không ở số so sánh. Không viết "từ n = 3".
- **"O(n log n) thắng" luôn kèm "dữ liệu ngẫu nhiên và n lớn"** (fact-check M2). Không viết "O(n log n) luôn thắng khi n lớn", "O(n²) luôn tệ", "O(n log n) luôn tốt hơn".
- **Merge sort 4.932 / 4.933 là "bản thuần túy", không kiểm tra "đã sắp xếp" trước.** ≈ ½ n lg n với lg = log cơ số 2 (½ · 1.000 · lg 1.000 ≈ 4.983). Không viết "giữa ½ n lg n và n lg n" kèm con số 4.932 (fact-check M1); không viết "merge sort luôn n log n".
- **Không viết "Timsort O(n)"** hay "Timsort luôn n−1". Chỉ: mảng **đã sắp xếp** thì `sorted()` cần 999 = n−1 so sánh với n = 1.000 (S1, E1). Với dữ liệu gần sắp xếp (1 cặp đổi chỗ) video không đưa số `sorted()` (E1 ra 1.033, không dùng).
- **Ngưỡng 64 / 44 / 65 là chi tiết cài đặt, không phải quy luật chung.** `MAX_MINRUN = 64` là **trần** của minrun, không phải ngưỡng chuyển sang insertion; Java 44 / 65 áp dụng cho `DualPivotQuicksort` (**mảng số nguyên thủy**), điều kiện thực `size < 65 + bits` (và điều kiện bits lẻ đã lược); cách chọn minrun của CPython đã đổi năm 2025. Không viết "Python dùng insertion khi n < 64", "Java luôn dùng insertion cho n < 44", "mọi `sort` của Java".
- **"Thư viện thật dùng thuật toán lai"** chỉ nói cho Timsort (Python) và `DualPivotQuicksort` (Java, số nguyên thủy). Không nói về quicksort, heap sort, stability, cận dưới lg(N!) hay "10–15 percent" của S5 (đo thời gian).
- **Big O:** chỉ "tốc độ tăng khi n lớn, bỏ hằng số" (S7, gate 068). Không viết "Big O là trường hợp xấu nhất" hay "Big O = thời gian chạy".
- **Insertion `n²/4`:** 250.099 là một lần chạy seed 1, gần n²/4 = 250.000 (S4 "~N²/4 trung bình"); không viết "luôn 250.099". Chú thích trên hình: "chi phí phụ (gọi hàm, mảng tạm) không nằm trong số này".
- Script **không có OPINION hay EXPERIENCE**. Caption không thêm ý kiến; nếu buộc thêm, câu đó phải mở bằng "Theo mình".

## TikTok

Caption vi:

```text
1.000 số gần như đã sắp xếp (chỉ 1 cặp kề nhau đứng sai chỗ): insertion sort, O(n²), cần 1.000 phép so sánh; merge sort, O(n log n), cần 4.933. Xáo trộn ngẫu nhiên 1.000 số thì ngược lại: insertion 250.099, merge 8.705.

Đây là số phép so sánh (không phải giây) do code Python đếm, trên dữ liệu ví dụ dựng sẵn. Dữ liệu ngẫu nhiên và n lớn thì O(n log n) thắng, nhưng hằng số và hình dạng dữ liệu vẫn quan trọng, nên thư viện thật dùng thuật toán lai.

Nguồn hạng A: Sedgewick & Wayne, Elementary Sorts https://algs4.cs.princeton.edu/21elementary/

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#sorting #thuattoan #bigo #laptrinh #python
```

Bật nhãn AI-generated. Bản en tạm dừng.

## YouTube Shorts

Tiêu đề: **Sorting O(n log n) có luôn tốt hơn O(n²)?**

Biến thể (< 100 ký tự):
- **O(n log n) có luôn ít phép so sánh hơn O(n²)? Đếm thử trên 1.000 số**
- **Insertion sort O(n²) cần 1.000 phép so sánh, merge sort O(n log n) cần 4.933: vì sao?**

Mô tả vi:

```text
1.000 số gần như đã sắp xếp (chỉ 1 cặp kề nhau đứng sai chỗ): insertion sort, O(n²), cần 1.000 phép so sánh; merge sort, O(n log n), cần 4.933. Xáo trộn ngẫu nhiên 1.000 số (seed 1): insertion sort cần 250.099 phép so sánh, gần n²/4 = 250.000; merge sort cần 8.705.

Một phép so sánh là một lần hỏi thứ tự giữa hai phần tử. Video đếm số phép so sánh, không đo giây, trên dữ liệu ví dụ dựng sẵn do code Python đếm; chi phí phụ (gọi hàm, mảng tạm) không nằm trong số này.

Insertion sort dừng ngay khi gặp phần tử không lớn hơn nó, nên mảng đã đúng thứ tự chỉ cần n − 1 phép so sánh (n = 1.000: 999). Merge sort thuần túy, không kiểm tra "đã sắp xếp" trước, vẫn tốn khoảng một nửa n log n: 4.932 ≈ 1/2 n lg n (≈ 4.983) với n = 1.000 đã sắp xếp (lg = log cơ số 2).

Big O chỉ nói về tốc độ tăng khi n lớn và bỏ hằng số. Với dữ liệu ngẫu nhiên và n lớn, O(n log n) thắng; với dữ liệu ngẫu nhiên, merge sort trung bình ít phép so sánh hơn ngay từ n nhỏ (trung bình 200 seed: n = 8 là 15,72 so với 18,98; n = 16 là 45,72 so với 71,65). Nhưng hằng số và hình dạng dữ liệu vẫn quan trọng.

Thư viện thật dùng thuật toán lai. Timsort của Python nhận các đoạn đã đúng thứ tự có sẵn (sorted() trên mảng đã sắp xếp 1.000 phần tử: 999 phép so sánh) và dùng binary insertion sort cho đoạn ngắn; Java (sắp xếp mảng số nguyên thủy) cũng dùng insertion sort cho phần nhỏ, với ngưỡng riêng. Các hằng số sau là chi tiết cài đặt, đổi theo phiên bản, không phải quy luật chung (truy cập 2026-12-06): CPython nhánh main có MAX_MINRUN = 64 (trần độ dài đoạn, không phải ngưỡng chuyển sang insertion); OpenJDK nhánh master, DualPivotQuicksort, có 44 / 65 (điều kiện thực: size < 65 + bits).

Nguồn:
S4 — Sedgewick & Wayne, 2.1 Elementary Sorts: https://algs4.cs.princeton.edu/21elementary/
S5 — Sedgewick & Wayne, 2.2 Mergesort: https://algs4.cs.princeton.edu/22mergesort/
S1 — CPython listsort.txt (Tim Peters): https://raw.githubusercontent.com/python/cpython/main/Objects/listsort.txt
S2 — CPython listobject.c: https://raw.githubusercontent.com/python/cpython/main/Objects/listobject.c
S6 — OpenJDK DualPivotQuicksort.java: https://raw.githubusercontent.com/openjdk/jdk/master/src/java.base/share/classes/java/util/DualPivotQuicksort.java
S7 — ICS 311 (Univ. of Hawaii), Asymptotic notation: https://courses.ics.hawaii.edu/ics311_f26/Notes/Topic-03.html

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#sorting #thuattoan #bigo #laptrinh #python #Shorts
```

Phụ đề đã burn vào hình. Chỉ upload `subtitles_vi.srt` làm phụ đề rời nếu cần, và xem preview để tránh hai lớp phụ đề chồng nhau (srt có cụm outro không burn-in). Khai báo giọng tổng hợp trung thực nếu Studio hỏi. Bản en tạm dừng.

## Facebook Reels

Caption vi:

```text
1.000 số gần như đã sắp xếp (chỉ 1 cặp kề nhau đứng sai chỗ): insertion sort, O(n²), cần 1.000 phép so sánh; merge sort, O(n log n), cần 4.933. Xáo trộn ngẫu nhiên 1.000 số: insertion 250.099, merge 8.705.

Số phép so sánh (không phải giây) do code Python đếm trên dữ liệu ví dụ dựng sẵn. Dữ liệu ngẫu nhiên và n lớn thì O(n log n) thắng; hằng số và hình dạng dữ liệu vẫn quan trọng, nên thư viện thật dùng thuật toán lai.

Nguồn hạng A: https://algs4.cs.princeton.edu/21elementary/
Đọc thêm: https://algs4.cs.princeton.edu/22mergesort/

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#sorting #thuattoan #bigo #laptrinh #python
```

Bật công cụ khai báo AI khi đăng. Bản en tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Dữ liệu bạn hay phải sắp xếp thường ở dạng nào: xáo trộn hoàn toàn, hay đã gần đúng thứ tự (đã sắp xếp rồi thêm vài phần tử)? Bạn đã từng đếm số phép so sánh thay vì đo giây chưa?**

Nội dung ghim:

> Tóm tắt: 1.000 số gần như đã sắp xếp (1 cặp kề nhau đứng sai chỗ): insertion sort O(n²) cần 1.000 phép so sánh, merge sort O(n log n) cần 4.933. Xáo trộn ngẫu nhiên 1.000 số (seed 1): insertion 250.099 (gần n²/4 = 250.000), merge 8.705. Đây là số phép so sánh (một lần hỏi thứ tự giữa hai phần tử), không phải giây, trên dữ liệu ví dụ dựng sẵn do code Python đếm; chi phí phụ (gọi hàm, mảng tạm) không nằm trong số này. Với dữ liệu ngẫu nhiên và n lớn, O(n log n) thắng; hằng số và hình dạng dữ liệu vẫn quan trọng. Thư viện thật dùng thuật toán lai (Timsort của Python; Java dùng insertion sort cho phần nhỏ, ngưỡng riêng, là chi tiết cài đặt, không phải quy luật chung). Nguồn A: S4 https://algs4.cs.princeton.edu/21elementary/ ; S5 https://algs4.cs.princeton.edu/22mergesort/ ; S1 https://raw.githubusercontent.com/python/cpython/main/Objects/listsort.txt

Khi trả lời comment:
- Luôn giữ điều kiện đi kèm: "số phép so sánh, không phải giây", "ví dụ dựng sẵn", "dữ liệu ngẫu nhiên và n lớn". Không đưa số giây hay "nhanh hơn N lần".
- Nếu hỏi "vậy insertion sort nhanh hơn merge sort?": video chỉ đếm phép so sánh; trên mảng gần như đã sắp xếp insertion cần ít phép so sánh hơn (1.000 so với 4.933), trên dữ liệu ngẫu nhiên thì ngược lại (S4, S5, E1). Không kết luận về thời gian chạy.
- Nếu hỏi "n nhỏ thì dùng insertion sort đúng không?": đếm phép so sánh trên dữ liệu ngẫu nhiên thì merge sort đã ít hơn từ n = 4 (E1); thư viện dùng insertion cho đoạn nhỏ vì chi phí phụ và dịch chuyển (S1, S5), không phải vì ít so sánh hơn. Không đưa ngưỡng chung.
- Nếu hỏi "Timsort có phải O(n) không?": video chỉ nói mảng đã sắp xếp cần n − 1 phép so sánh (999 với n = 1.000, S1, E1). Không nói thêm cho dữ liệu khác khi chưa có nguồn.
- Nếu hỏi về 64 / 44 / 65: là hằng số cài đặt ở CPython `main` (`MAX_MINRUN`, trần độ dài đoạn) và OpenJDK `master` (`DualPivotQuicksort`, mảng số nguyên thủy), ngày 2026-12-06, đổi theo phiên bản; không phải quy luật chung (S1, S2, S6).
- Nếu hỏi quicksort, heap sort, stability, cận dưới lg(N!), Big O vs Θ: ngoài phạm vi tập này; không trả lời chi tiết khi chưa có nguồn trong `sources.md`.
- Nếu có người kể kết quả đo giây riêng: ghi nhận, nhắc rằng video đếm phép so sánh; không suy ra kết luận chung. Không trích tên khách hàng, công ty hay dữ liệu nội bộ.

## Gợi ý tập tiếp theo

- **Tập kế tiếp cùng chuỗi:** **"Vì sao không nên dùng số thực để tính tiền?"** (nội bộ: ALG-10; tên lấy từ `episodes/2026-077-alg10-khong-dung-so-thuc-de-tinh-tien/brief.md`, **chưa đối chiếu lại** với `backlog/ke_hoach_210_video_cong_nghe.md` ở lượt này; tên thư mục là "khong-dung-so-thuc-de-tinh-tien", tiêu đề brief là "Vì sao không nên…", cần chốt tên cuối khi tập đó có `publish.md`), dự kiến thứ 2 tuần sau theo lịch xoay vòng (§9). Nối mạch "số đếm chính xác" sang "số nhị phân không biểu diễn chính xác phân số thập phân". Không hứa ngày phát hành trong caption; không nói trước nội dung chưa qua fact-check.
- Thứ tự đăng giữa các chuỗi do con người chọn; agent không tự chọn.

## Việc con người làm trước khi đăng

1. **Nghe checklist ở trên, ưu tiên "Merge" (≈ 7,60 s), "Timsort" (≈ 56,2–57,4 s), "hằng" (45,26 s và 73,93 s), "kề" (≈ 2,50 s), "thuần túy" (27,20 s).** Nếu sai: sửa `pronunciation.tsv`, tạo lại nhịp, render lại, QA lại; sau đó đổi `ear?` thành `ok`. Nghe thêm mix nhạc (≈ 11 dB dưới lời, treatment ghi ≈ 14 dB).
2. **Chủ kênh quyết mục mở:** (a) cỡ chữ dưới docs/04 (nhãn/phụ đề 30–40 px, code 30 px vì dòng 39 ký tự); (b) style `swiss-motion` với engine tự viết và hai họ chữ Archivo + IBM Plex Mono (lệch "một họ chữ"); (c) 24 fps trên nền tảng thật, xem preview ba app, chú ý banding (~160 kb/s); (d) QA minor: P2 chữ "p" cách vạch ≈ 3 px (≈ 14–17 s), P3/P4 highlight nhô ra ngoài lưới 180–900 ≈ 8–12 px (≈ 20–21 s, 29–32 s), P8 chú thích "không phải quy luật chung" và chip MAX_MINRUN 30 px mờ 0,7–0,8 (nên đậm hơn, đồng bộ, ≈ 56–69 s), P5 bộ đếm số trung gian (≈ 38–41 s).
3. **Xoá dòng mẫu trống trong `assets/LICENSES.md`** (qa.md nit #9) và kiểm `video/CREDITS` có tồn tại; agent publisher-prep không sửa.
4. **Chọn bìa:** đề xuất giữ `exports/poster.jpg` (t = 5,6 s), đã xác nhận có tiêu đề và thông tin hook; xem crop từng nền tảng (tiêu đề y ≈ 260 sát safe zone TikTok). Phương án khác: khung 0 s. Agent không đổi file.
5. Cho fact-checker đọc nhanh caption/mô tả/ghim trên cả ba nền tảng, đối chiếu mục "Bám fact-check": không có số thiếu "phép so sánh, không phải giây", không có "ví dụ dựng sẵn" bị bỏ, không có "O(n log n) thắng" thiếu "dữ liệu ngẫu nhiên và n lớn", không có ngưỡng "n nhỏ" chung, không có "Timsort O(n)", ngưỡng 64 / 44 / 65 chỉ ở mô tả YouTube kèm "không phải quy luật chung".
6. Bật nhãn AI: Facebook Reels bật, TikTok bật AI-generated, YouTube trả lời trung thực nếu Studio hỏi. Giữ nguyên dòng chân mô tả và ít nhất link S4 trên mỗi caption.
7. Mở lại S4, S5, S1, S2, S6, S7 trước khi dán (publisher-prep chưa kiểm link); lưu ý link `main`/`master` có thể đổi nội dung.
8. Xác nhận giấy phép VieNeu-TTS (mục mở dự án; hiện dựa trên xác nhận 2026-11-27).
9. Chọn lịch đăng (ALG vào thứ 2). Con người tự đăng. Đăng xong mới ghi URL vào `status.yaml` và chuyển stage. **Chỉ chuyển `stage: publish-ready` sau khi các bước 1–5 xong.** Agent không publish.
