# Publish — 2026-077-alg10-khong-dung-so-thuc-de-tinh-tien

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` trong `status.yaml` để trống. Chỉ có bản vi, bản en đang tạm dừng. **Trạng thái: chờ chủ kênh nghe giọng đọc và duyệt các mục mở. Chưa `publish-ready`.**

## Điều kiện đầu vào

- Fact-check: **passed** theo `status.yaml`. Lượt đầu (script v1): 0 blocker, 0 major, minor m1–m6, 3 nit (đầu `fact-check.md` ghi "5 minor", phần tổng kết ghi 6: m1–m6; lấy 6). Lead đã áp m1, m3, m4, m5, m6 vào script; m2 ("khuyến nghị: do quy tắc của hệ thống/nghiệp vụ quyết định, không phải mặc định thư viện") đã vào storyboard nhịp 7 và hình (QA xác nhận trùng từng ký tự với đề xuất). Delta chữ trên màn hình: passed (0 blocker, 0 major, 1 minor n4, 1 nit n5); n4 (nhãn "KHÔNG TỰ LÀM TRÒN" dễ hiểu sai) đã đổi thành "CẦN TỰ LÀM TRÒN" đúng đề xuất của fact-checker, nên QA không đòi kiểm lại.
- QA: **passed CÓ ĐIỀU KIỆN NGHE** theo `status.yaml` (`gates.qa: passed`) và verdict hiện hành ở đầu `qa.md` (QA delta 2026-12-06, bản render 19:57): 0 blocker, 0 major, 5 minor (M1–M5). Hai major của vòng 1 (khung 0 trống; nhịp 3 quá tải) đã đóng. Phần "Vòng 1 (lưu lịch sử)" trong qa.md không còn hiệu lực. Điều kiện còn lại: chủ kênh nghe phát âm (M5) và duyệt các mục mở bên dưới.
- **`stage` trong `status.yaml` đang là `production`** (chưa cập nhật lên `qa`; `pillar` và `format` vẫn trống). Agent publisher-prep không sửa `status.yaml`. **Không chuyển sang `publish-ready`** cho tới khi chủ kênh đã nghe, quyết các mục mở, và nếu nghe sai thì đã sửa `pronunciation.tsv`, render lại nhịp liên quan, QA lại.
- Mốc thời gian lấy theo `video/words.json` (mốc từng từ từ Whisper trên VO hiện hành; khớp `assets/audio/vo.vi/vo.json`: 9 nhịp + outro, `gap` 0,3 s, tổng 82,68 s; lời đọc tới 79,28 s; phim 83,88 s theo qa.md). Lưu ý: `t0` của **từ đầu mỗi nhịp** trong words.json sớm hơn khoảng 0,5 s so với `start` của nhịp (vd. nhịp 2: `start` 8,46 s, từ "Nguyên" ghi 7,96 s); dùng `start` của nhịp, các từ còn lại khớp vùng im lặng của qa.md (37,10–37,38; 46,98–47,31; 55,70–56,08). Cột "planned" trong script và các mốc ước lượng không dùng.
- Caption/mô tả dưới đây chỉ dùng chữ và số của script, của hình đã qua fact-check và `research/code/output.txt` (E1). Chúng chưa được fact-checker đọc lại **với tư cách văn bản đăng bài**.
- Tập thuộc chuỗi 210 tập công nghệ: chân mô tả, hashtag, quy ước lấy từ `series/tech-shorts/publish-notes.md`. **Không** dùng dòng "làng hư cấu", hashtag Đình Sinh, hay dòng "tình huống giả định" của tập EXP.

## Điều kiện còn mở và checklist nghe tai

QA không nghe được âm thanh; các điểm dưới đây lấy từ ASR (Whisper) trong `asr_diffs` của `vo.json`, từ `heard` trong `words.json` và từ qa.md. Trong `pronunciation.tsv` **mọi dòng đều `ear?`** (chưa ai nghe). Nghe liền toàn bộ lời đọc 0,00–79,28 s, rồi outro, rồi xem lại một lượt tắt tiếng. Cột "Whisper nghe" cho biết từ nào ASR nhận sai; "tts" là chữ đã ghi trong `pronunciation.tsv`.

**Ưu tiên cao (qa.md M5: float, Decimal, EUR, JPY, KWD; thêm "phẩy" vì đổi nghĩa):**

- [ ] **"float" (tts "phờ-lốt").** 9,00–9,44 s (nhịp 2, Whisper "phần lốt"); 20,14–20,48 s (nhịp 3, "phần lốt"); 38,10–38,54 s và 41,56–41,86 s (nhịp 5, "furload"). Nghe có ra "float" hay thành "phần"/"phờ-lốt" lạ; chữ trên hình là `float`.
- [ ] **"phẩy" trong "không phẩy một / không phẩy ba".** Nhịp 2 14,06–14,58 s ("như không phẩy một", Whisper "không phải một"); nhịp 5 35,12–35,62 s ("Ba lần không phẩy một"), 36,50–36,80 s ("đúng không phẩy ba", Whisper "không phải một / không phải ba") và 38,54–39,14 s ("float không phẩy một vào"). Trong `vo.json` ASR ghi nhiều lần `phẩy → phải`. Nếu tai cũng nghe "phải" thì câu đổi nghĩa ("bằng đúng không phải ba"). Nhịp 1 (0,32–5,18 s) Whisper nghe đúng "0 .1", "0 .3". Cũng nghe "số thực dấu phẩy động" 9,82–10,60 s (Whisper "số thực dấu phải động").
- [ ] **"Decimal" (tts "đê-xi-mồ").** 33,34–33,68 s (nhịp 5, Whisper "Decimals"); 39,92–40,60 s ("decimals"); 42,56–43,00 s (nhịp 6, "decimals"); 76,24–76,72 s (nhịp 9, "decimals"). Nghe có ra "Decimal" nhận ra được; vo.json ghi `đê xi mồ → decimals/deximo`.
- [ ] **"EUR" (tts "e u a").** 64,66–65,06 s (nhịp 8, Whisper "EOA"/"eoa"). Có nghe ra "E-U-R" (hay "e-u-a") không. USD 63,88–64,38 s Whisper nghe đúng.
- [ ] **"JPY" (tts "giây pi quai").** 67,10–67,58 s (Whisper "GPQI"/"jpqi"). VND 66,60–66,94 s Whisper nghe "VND" (vo.json "vnd").
- [ ] **"KWD" (tts "ca đáp-liu đê").** 68,44–68,94 s ("KWD có 3"); Whisper nghe đúng "KWD" nhưng qa.md vẫn yêu cầu nghe. Cũng xem hàng KWD trên hình (xem M2 bên dưới).
- [ ] **"cent" (tts "xen").** 26,70–27,50 s (nhịp 4: "một nghìn chín trăm chín mươi chín xen"; Whisper "sen") và 58,70–58,90 s (nhịp 7: "lệch một xen"). Chữ trên hình và phụ đề là `cent`; nghe có hiểu là "cent" không.
- [ ] **"ISO 4217" (tts "ai ét ô bốn nghìn hai trăm mười bảy").** 62,20–63,84 s; Whisper nghe "ISO 4217". Nghe có tự nhiên, không bị kéo dài (từ "4217" dài 1,2 s trong words.json).
- [ ] **"HALF_UP" (tts "hốp úp") 52,70–53,06 s; "DOWN" (tts "đao") 54,54–54,64 s (rất ngắn, ≈ 0,1 s); "quantize" (tts "quan-tai") 47,50–47,90 s (Whisper "quan tai").** Nghe tách được từng từ; trên hình là `ROUND_HALF_UP`, `ROUND_DOWN`, `.quantize(...)`.

**Các chỗ phụ (có phụ đề và chữ trên hình, chỉ nghe nhịp):**

- [ ] **"False" (tts "phôn"), hook, 5,34–5,76 s** ("ra False"; Whisper "da phone"). Từ kết của hook: nghe có hiểu là "False".
- [ ] "thành" 25,26–25,54 s (nhịp 4, Whisper "x"; "mười chín phẩy chín mươi chín thành 1999 cent"); "trừ" 27,98–28,14 s ("Cộng trừ số nguyên", Whisper "chư"); "Chia và nhân" 29,54–29,84 s (Whisper "chia vào").
- [ ] "bug" (tts "bắc") 16,50–16,72 s (nhịp 2, "không phải bug"); phụ đề ghi `bug`. Nghe có hiểu là "bug".
- [ ] "thập phân" 13,18–13,80 s (Whisper "thấp phân"); "làm tròn" ở nhịp 7 (49,04–49,52 s và 56,20–56,52 s; vo.json ghi `tròn → chọn` hai lần).
- [ ] "nhân 100" 60,64–61,18 s; "7.325" 50,68–51,74 s; "7.33" 53,44–53,96 s; "7.32" 55,08–55,70 s.
- [ ] **Ba khoảng lặng thiết kế** 37,10–37,38 s (trước "nhưng truyền thẳng float"), 46,98–47,31 s (trước "cần quantize"), 55,70–56,08 s (trước "Làm tròn từng dòng") theo qa.md/BUILD-NOTES (mix.wav trong ba khoảng ≈ −65…−71 dBFS): nghe có tự nhiên không, có giống mất tiếng không.
- [ ] **Outro 79,88–82,50 s** (giữ khung cuối tới 83,88 s): đúng câu "Follow kênh và ấn thích để không bỏ lỡ video mới!", không tiếng thừa. Cảnh cuối có nhãn "Giọng đọc tạo bằng TTS (AI)" (qa.md đo ở ≈ 82,5 s).
- [ ] **Nhạc và mix:** lời hơn nhạc ≈ **10 dB RMS** theo `video/TREATMENT.md` và BUILD-NOTES (đo 10,0 dB; lời hơn bút 8,1 dB); QA delta không đo lại con số này. Nghe mix nhạc (kalimba/marimba/vibraphone/harp), foley bút, whoosh giấy, ba khoảng lặng.

**Nếu nghe sai** (đặc biệt float, "phẩy", Decimal, EUR, JPY, KWD, cent): sửa cách đọc trong `pronunciation.tsv` (đổi cột `tts`; có thể giữ nguyên chữ nếu TTS đọc tốt hơn, như các ghi chú "có thể giữ nguyên chữ" ở dòng float/Decimal/quantize/HALF_UP/DOWN), tạo lại nhịp liên quan, chạy lại timing, render, QA lại; sau đó đổi `ear?` thành `ok`. **Không sửa phụ đề cho khớp một lời đọc sai.** Agent publisher-prep không sửa `pronunciation.tsv`, video, script hay qa.md.

### Các mục mở chờ chủ kênh quyết

- [ ] **Cỡ chữ dưới docs/04** (tiêu đề ≥ 64 px, nội dung ≥ 44 px, code ≥ 36 px): theo `video/TREATMENT.md` chữ trên trang **≥ 30 px**, phụ đề **40 px** (Patrick Hand), code/dòng kết quả **44–52 px** (đạt ≥ 36), tiêu đề dải băng chưa có số đo riêng trong qa.md/BUILD-NOTES. Ghi chú, nhãn, hàng bảng ISO nhỏ hơn 44 px. QA ghi "mục mở đã biết" (qa.md M4). Chủ kênh duyệt ngoại lệ hoặc yêu cầu sửa; kiểm trên điện thoại thật, nhất là `0` và `O` trong `ROUND_*`, `USD` (BUILD-NOTES: font viết tay).
- [ ] **Style `sketchnote` (Lemo-Opuscar) với bản dựng riêng:** font demo (Kalam Bold) thiếu hơn 40 ký tự tiếng Việt nên dùng **Itim + Patrick Hand** (cả hai SIL OFL 1.1, đủ dấu); `✓ ✗ →` không có trong font nên vẽ bằng nét bút. Demo `sketchnote` không có sẵn trong bản sparse của `~/lemo-opuscar` nên người dựng chạy `git sparse-checkout add /styles/sketchnote/demo/` (chỉ thêm tệp vào cây làm việc, không sửa tệp thư viện); `engine.js` và `film.js` **viết lại** từ cấu trúc `demo/index.html` cho khổ dọc; xương glyph tạo bằng `tools/skeleton.py` (bản sửa của demo). TREATMENT ghi phim khác demo 6/6 mục. Chủ kênh quyết chấp nhận độ lệch khỏi demo (font, engine, khổ dọc, 24 fps). `video/fonts/` không commit, tải bằng `video/tools/fonts.sh`; chưa kiểm file OFL đi kèm.
- [ ] **24 fps chưa thử trên nền tảng thật** (docs/04: 24 fps là chuẩn Lemo, "chưa xác nhận với từng nền tảng, thử đăng nháp trước"). Bitrate video thấp (≈ 834 KiB cho 84 s, nền giấy chấm phẳng theo qa.md): xem **banding** nền giấy trên điện thoại ở cả ba app; UI nền tảng so với phụ đề (đáy y ≈ 1436–1440).
- [ ] **QA minor còn mở (sửa tuỳ chọn):**
  - **M1 (21,75–22,25 s):** trang nhịp 3 hoàn chỉnh chỉ đứng yên ≈ 0,4 s trước khi lật; hai dòng cuối (`100000.00`, "float in 25.64, đúng…") chủ yếu đọc lúc bút viết. QA đề xuất giữ thêm ≈ 0,5 s nếu muốn chặt hơn.
  - **M2 (66,6–69,7 s):** cue phụ đề "VND và JPY có 0, / KWD có 3." hiện cùng một khối từ 66,6 s, hàng KWD viết từ ≈ 68,5 s (lệch ≈ 2 s, đã giảm từ ≈ 3,5 s); lời "KWD" thực ở 68,44 s.
  - **M3 (80,2–82 s):** nhãn "Kiến thức lập trình, không phải tư vấn tài chính, pháp lý hay kế toán" bị xoá và viết lại khi vào outro, trống ≈ 1–1,5 s (80,0 s còn; 80,5 s không có; 81 s viết dở; đủ lại từ ≈ 82 s). Storyboard ghi "đến hết". Nhãn này cũng có ở caption bên dưới.
  - **Hook đứng yên ≈ 8 s (0–8,2 s):** toàn bộ chữ/code đã hiện từ khung 0 (QA đóng major khung 0), chỉ còn nét quệt vàng, khoanh `4` và phụ đề thay đổi; không có chuyển động lớn trong ≈ 8 s đầu. Chủ kênh quyết có chấp nhận nhịp mở đầu tĩnh (hook đủ thông tin khi tắt tiếng; theo quy tắc chuỗi mở đầu phải hiện trọn).
  - **M4:** cỡ chữ và bitrate/banding (xem trên). **M5:** nghe phát âm (xem trên).
- [ ] **Nit (qa.md):** khoanh oval 11 chữ số cắt dấu chấm sau `100000` (có chủ ý); nét khoanh "quyết định nghiệp vụ" chạm chữ q và vụ ở hai đầu (có chủ ý, kiểu bút); vạch cắt chạm cạnh chữ `3` sau `0.33` (có chủ ý); ảnh chụp giữa chừng có thể chứa số trung gian khi bút còn viết.
- [ ] **Sai khác nhỏ giữa tài liệu cần biết:** (a) đầu `fact-check.md` ghi 5 minor còn tổng kết ghi 6; (b) `fact-check.md` n3: researcher ghi phân bố ISO "139 mục có 2 / 17 có 0 / 7 có 3 / 2 có 4 / 13 N.A." còn fact-checker đếm theo `CcyNtry` được 224 / 31 / 7 / 2 / 13 N.A. / 3 rỗng (cách đếm khác nhau); **caption không dùng phân bố này**, chỉ dùng 5 giá trị USD 2, EUR 2, VND 0, JPY 0, KWD 3; (c) storyboard ghi nhãn miễn trừ "hiện từ 73,2 s đến hết" còn QA đo trống ≈ 1–1,5 s ở 80,2–82 s (M3); (d) BUILD-NOTES ghi true peak ≈ −2,4/−2,5 dBTP của lần build đầu, qa.md delta đo **−2,2** (dùng số này).

## Thông tin chung

- **Nội bộ (không đưa lên caption):** mã tập ALG-10 (chuỗi 210 tập; ID thư mục 077); tập 10/30 của series ALG, cuối "chặng 1: những điều tưởng đơn giản". Pillar ALG (Thuật toán & Lập trình), format explainer (có code Python), level beginner. Khái niệm: float (số thực dấu phẩy động, nhị phân) chỉ lưu gần đúng đa số số thập phân nên không đảm bảo chính xác cho tiền; hai cách: số nguyên theo đơn vị nhỏ nhất, hoặc `Decimal` tạo từ chuỗi (không từ float); Decimal không tự làm tròn về 2 chữ số, cần `quantize`; **làm tròn là quyết định nghiệp vụ** (khuyến nghị kỹ thuật, không phải quy định); đơn vị nhỏ nhất khác nhau theo tiền tệ (ISO 4217). **Mọi số tiền là ví dụ giả định.** Hook: `0.1 + 0.1 + 0.1` ra `0.30000000000000004` và `== 0.3` ra `False`.
- **File:** `exports/alg10-khong-dung-so-thuc-de-tinh-tien.vi.mp4`. Theo qa.md (QA delta, ffprobe/ffmpeg): H.264/AAC, 1080×1920, yuv420p, 24 fps (ngoại lệ Lemo), AAC 48 kHz stereo (BUILD-NOTES), **83,875 s video / 83,93 s audio** (mục tiêu 30–90 s, tổng ≤ 88 s); **−14,0 LUFS**, LRA 2,0 LU; true peak **−2,2 dBFS** (ebur128, ngưỡng ≤ −1,5 theo series; không clip). Chưa tính md5, chưa đo lại độc lập sau QA (publisher-prep không có shell).
- Tên file không theo quy ước `<id>.<lang>.<platform|all>.mp4` của docs/04; không ảnh hưởng việc đăng.
- **SRT:** `exports/subtitles_vi.srt`: 34 cụm (gồm cụm outro, không burned-in); theo qa.md vòng 1 không cụm nào < 1,5 s, ≤ 2 dòng, ≤ 30 ký tự/dòng, số bằng chữ số; cue KWD 66,6–69,72 s không đổi ở bản mới. Hai câu đã cắt khỏi VO (xem dưới) không có trong phụ đề.
- **Hai câu đã cắt khỏi VO** (mục "Cắt độ dài" trong `fact-check.md`, vì TTS đo 85,2 s > 82 s; chỉ xoá, không thêm khẳng định): (1) nhịp 3 "Cộng 1.000.000 dòng 0.10, float lệch khỏi 100000."; (2) nhịp 7 "Đừng để mặc định của thư viện quyết định hộ bạn." Hệ quả cho caption: số **`100000.00000133288` chỉ xuất hiện trên hình** (nhịp 3), kèm nhãn "kết quả đo trên một máy, một thứ tự cộng" và "một lần chạy · Python 3.9.6"; lời đọc không nhắc số này. Nếu dùng số này trong mô tả/ghim thì phải kèm đúng nhãn đó (1.000.000 lần `+= 0.10`, một thứ tự cộng, Python 3.9.6, macOS arm64, theo E1); không viết như "mọi máy đều ra số này". Mô tả không nhắc hai câu đã cắt như thể video có nói.
- **Giọng:** VieNeu-TTS v3 Turbo, giọng Hải Đăng, chạy local; giấy phép theo xác nhận 2026-11-27 (`assets/LICENSES.md`).
- **Ghi chú TTS / nhãn AI** (theo `series/tech-shorts/publish-notes.md`, docs/04): video có nhãn "Giọng đọc tạo bằng TTS (AI)" ở cảnh cuối và dòng chân mô tả bên dưới trên cả ba nền tảng.
  - **Facebook Reels: bật** công cụ khai báo AI (docs/04: giọng TTS thuộc diện "realistic-sounding audio that was digitally created").
  - **TikTok: bật** nhãn AI-generated cho tới khi xác minh được quy định (docs/04: chưa xác minh điều kiện bắt buộc).
  - **YouTube Shorts:** không bắt buộc với hoạt hình đồ hoạ hoàn toàn, nhưng giữ dòng TTS trong mô tả và trả lời trung thực nếu Studio hỏi về nội dung tổng hợp.
  - Kiểm lại giao diện và chính sách lúc đăng; publisher-prep không xác minh lại chính sách nền tảng.
- **License asset** (từ `assets/LICENSES.md`; QA delta đã mở file thật): mẫu nhạc cụ marimba, glockenspiel, vibraphone, vibraphone bowed, harp từ **VCSL** (`vcsl/LICENSE` = CC0 1.0 Universal; README: không cần ghi công); cello pizzicato từ **VSCO 2 CE** (`vsco2ce/LICENSE` = CC0 1.0 Universal); kalimba từ **FreePats** (`freepats/kalimba/readme.txt` = CC0 public domain dedication); tất cả qua thư viện Lemo-Opuscar cục bộ (QA không tải lại từ nguồn trực tuyến). `video/mix.py` chỉ dùng kalimba, marimba, glockenspiel, vibraphone, vibraphone_bowed, harp, cellos_pizz, không dùng mẫu CC-BY (piano, MuldjordKit). Foley/whoosh tổng hợp bằng code, không ràng buộc. Font **Itim** và **Patrick Hand** **SIL OFL 1.1**. Giọng Hải Đăng chạy local, đã chốt 2026-11-27. `video/CREDITS` và `assets/LICENSES.md` khớp (CC0). Không có asset bên thứ ba nào bắt buộc ghi công trong caption; QA cho phép tuỳ chọn dòng "Samples (CC0)…" trong mô tả (không đưa vào bản dưới để giữ gọn).
- **Ảnh bìa: đề xuất giữ `exports/poster.jpg`** (BUILD-NOTES: khung t = 7,6 s, không phụ đề). **Đã mở ảnh xác nhận:** có tiêu đề "Vì sao không nên dùng số thực để tính tiền?" (2 dòng, dải băng vàng), hộp code `print(0.1 + 0.1 + 0.1)` → `0.30000000000000004` (khoanh chữ `4`), `print(0.1 + 0.1 + 0.1 == 0.3)` → `False`, nhãn "Mọi số tiền trong video là ví dụ giả định" ở đầu khung và "chạy thử · Python 3.9.6"; tức đủ thông tin hook. Nửa dưới khung (y ≳ 1130) để trống. Lưu ý: nhãn đầu y ≈ 262–312 sát safe zone trên (≥ 250 theo docs/04), đuôi dải băng tiêu đề kéo tới x ≈ 168–910 (trang trí; chữ trong vùng); khi chọn bìa 3:4 hoặc lưới hồ sơ, xem crop (không có chữ ở nửa dưới). Khung 0 s cũng đủ thông tin theo qa.md. Agent không đổi file.
- **Lịch đăng:** con người chọn, giờ Việt Nam; theo lịch xoay vòng (§9 backlog), ALG vào **thứ 2**. Agent không lên lịch, không đăng.
- **Chân mô tả bắt buộc**, nguyên văn trên cả ba nền tảng (không biến thể). Đây không phải tập EXP nên không thêm dòng "tình huống giả định" của EXP; phần "ví dụ giả định" và "không phải tư vấn tài chính, pháp lý hay kế toán" nói ngay trong caption.

```text
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- **Khi phải cắt vì giới hạn ký tự** (giới hạn từng nền tảng chưa xác minh): cắt đoạn diễn giải và nguồn phụ trước (bỏ đoạn "Hai cách", rồi S5). Luôn giữ **ít nhất một link hạng A (S2)**, câu "mọi số tiền là ví dụ giả định", nhãn "không phải tư vấn tài chính, pháp lý hay kế toán" và dòng chân mô tả. Nguồn đầy đủ để ở mô tả YouTube và comment ghim.
- **Hashtag:** 5–7 thẻ, không dấu, chữ thường; riêng `#Shorts` viết hoa. Chưa có hashtag kênh (tên kênh chưa chốt), không tự đặt. Không dùng thẻ mã tập, không dùng `#chuyenlangdinhsinh`. Bộ thẻ: `#python #laptrinh #float #decimal #thuattoan`, YouTube thêm `#Shorts`.
- **Số và tên (quy tắc bắt buộc):**
  - Viết số bằng chữ số, khớp phụ đề/hình: 0.1, 0.3, `0.30000000000000004`, 19.99, 1999 cent, 7.325, 7.33, 7.32, USD 2, EUR 2, VND 0, JPY 0, KWD 3. (Dấu thập phân như trên hình, tức dấu chấm, vì là số trong code Python.)
  - **Mọi số tiền là "ví dụ giả định".** Không nêu tên ngân hàng, sản phẩm, công ty, sự cố tài chính thật, quy định pháp luật/kế toán (kể cả Việt Nam).
  - Viết `Decimal("0.1")` (từ chuỗi), không viết `Decimal(0.1)` như cách đúng; nếu nhắc `Decimal(0.1)` thì là ví dụ **sai**.
  - Không viết "banker's rounding"; chỉ dùng tên mode như trên hình (HALF_UP, DOWN).
  - Không nêu kiểu tiền của ngôn ngữ khác (Java/C#/SQL), benchmark Decimal, tiền mã hoá, chi tiết IEEE 754.
  - Không nêu "sự cố do sai số float" thật.
- **Không dùng mã tập ALG-10 trong tiêu đề hay caption.** Có thể nhắc tập trước **bằng tên**: "Vì sao 0.1 + 0.2 != 0.3?" (khớp chip "đã nói ở tập 0.1 + 0.2" trên hình; fact-check đã đối chiếu tập `2026-061-alg01-0-1-cong-0-2`). Chỉ nhắc nếu tập đó đã đăng; con người kiểm tên và link khi đăng.

### Nguồn

ID và URL lấy từ `research/sources.md` của tập này (tất cả "truy cập 2026-12-06"). Fact-checker tự mở lại S1, S2 và S5 cùng ngày (S5 tải XML bằng curl, phân tích bằng `python3 -I`, `Pblshd="2026-09-17"`); S3 và S4 không dùng trong video nên không mở lại. Publisher-prep không có công cụ web nên **chưa kiểm link lại**. Người đăng mở lại link trước khi dán.

**Phiên bản:** docs Python 3.15.2 (đường dẫn `/3/` luôn trỏ phiên bản hiện hành, có thể đổi); code của tập chạy **Python 3.9.6** (macOS arm64, `python3 -I`); ISO 4217 List One công bố **2026-09-17**. Không viết "theo Python 3.15" hay "mọi phiên bản Python". Toàn văn IEEE 754 không đọc được (paywall); iso.org trả 403, nên số ISO lấy từ bản List One do SIX (cơ quan duy trì ISO 4217) và chỉ nói "theo danh sách ISO 4217".

| ID | Hạng | Nguồn / URL | Dùng trong video | Dùng trong caption |
|---|---|---|---|---|
| S1 | A | Python Tutorial, Floating-Point Arithmetic: Issues and Limitations — https://docs.python.org/3/tutorial/floatingpoint.html | `0.1 + 0.1 + 0.1 == 0.3` ra False; "most decimal fractions cannot be represented exactly as binary fractions"; "not a bug in Python"; hầu hết nền tảng dùng IEEE 754 binary64 | **Có** (TikTok, Facebook, YouTube) |
| S2 | A | Python Library, `decimal` — https://docs.python.org/3/library/decimal.html | `Decimal(float)` chép đúng giá trị float; số Decimal biểu diễn chính xác; mặc định `prec` 28, `ROUND_HALF_EVEN`; `quantize()`; ví dụ `Decimal('7.325')` → 7.32 với `ROUND_DOWN`; FAQ: nhân/chia không nguyên cần `quantize` | **Có (hạng A chính)** |
| S3 | A | Python Library, Built-in Functions, `round()` — https://docs.python.org/3/library/functions.html#round | Không dùng trong video | Không đưa vào |
| S4 | A | SIX, trang "Data standards" (maintenance agency của ISO 4217) — https://www.six-group.com/en/products-services/financial-information/data-standards.html | Không dùng trong video | Không đưa vào |
| S5 | A | ISO 4217 List One (XML, SIX), `Pblshd="2026-09-17"` — https://www.six-group.com/dam/download/financial-information/data-center/iso-currrency/lists/list-one.xml | USD 2, EUR 2, VND 0, JPY 0, KWD 3 (`CcyMnrUnts`); "theo danh sách ISO 4217" | Mô tả YouTube; Facebook "đọc thêm" |
| E1 | A (tự chạy) | `research/code/money_demo.py` + `output.txt`, `snippet.py` + `snippet_output.txt` (Python 3.9.6, macOS arm64); không có URL | Mọi số trên hình: `0.30000000000000004`; `100000.00000133288`; `100000.00`; `25.64`; `[3334, 3333, 3333]`; 57 chữ số của `Decimal(0.1)`; 28 chữ số của 1/3; 7.325 bốn mode; 0.09 vs 0.08 | Chỉ nhắc "do code Python chạy ra" |

### Bám fact-check (điều KHÔNG được viết)

- **Không "float luôn sai".** Chỉ: "không phải lúc nào sai lệch cũng lộ ra, nhưng float không đảm bảo chính xác"; giỏ 5 mục giả định float in `25.64` **đúng** (E1). Không viết "float luôn ra số lẻ", "mọi ngôn ngữ đều lệch" (S1 chỉ nói "all languages that support your hardware's floating-point arithmetic" cho Python docs).
- **Không "Decimal là xong".** Phải đi kèm: tạo từ **chuỗi** (`Decimal("0.1")`), `Decimal(0.1)` chép nguyên phần lệch của float (S2), Decimal **không tự làm tròn về 2 chữ số** (cần `quantize`; mặc định 28 chữ số có nghĩa; `Decimal(1)/Decimal(3)` ra 28 chữ số 3), và làm tròn là quyết định nghiệp vụ. Không viết "Decimal không làm tròn" nói chung (Decimal có làm tròn về `prec` 28 chữ số có nghĩa; fact-check m1).
- **Không "banker's rounding".** Chế độ mặc định là `ROUND_HALF_EVEN` theo S2 (hoà thì về chữ số chẵn gần nhất); hình ghi `ROUND_HALF_EVEN (mặc định)`. Không nói quy định nào chọn mode nào.
- **"Làm tròn là quyết định nghiệp vụ" là khuyến nghị kỹ thuật**, không phải sự kiện hay quy định (fact-check m2/n5). Căn cứ sự kiện đi kèm: cùng `Decimal("7.325")` về 2 chữ số cho kết quả khác nhau theo mode (HALF_UP 7.33, DOWN 7.32, UP 7.33, HALF_EVEN 7.32) và thư viện cho chọn mode. Không viện dẫn luật, chuẩn kế toán hay thực tế một quốc gia.
- **7.325 chỉ với `Decimal("7.325")` (từ chuỗi).** Fact-checker tự chạy (không lưu): `Decimal(7.325)` từ float với HALF_EVEN ra **7.33**, không phải 7.32. Không viết "7.325 làm tròn ra 7.32" mà thiếu ngữ cảnh mode/chuỗi.
- **Ví dụ 3 × 0.35, phí 8% (0.09 từng dòng so với 0.08 trên tổng) là ví dụ giả định** (E1). Không nói "luôn lệch 1 cent".
- **"VND có 0 chữ số thập phân" luôn kèm "theo danh sách ISO 4217 List One (công bố 2026-09-17)".** Subline trên hình: "Theo ISO 4217: VND có 0 chữ số thập phân, lưu thẳng số đồng". Không nói về hào/xu, luật, kế toán Việt Nam; không viết "chỉ có 0, 2, 3 chữ số" (danh sách còn CLF = 4 và 13 mục "N.A."); không nêu phân bố 139/17/7/2 (n3 chưa thống nhất).
- **"Đừng mặc định nhân 100" là khuyến nghị** ("hãy tra đơn vị nhỏ nhất theo từng tiền tệ"), hệ quả của S5, không phải quy định.
- **100000.00000133288 là kết quả một lần chạy** (1.000.000 lần `+= 0.10`, một thứ tự cộng, Python 3.9.6, macOS arm64; E1). Không viết "float cộng 1.000.000 dòng 0.10 luôn ra…". Không nói đây là lời đọc trong video.
- **"Cộng trừ số nguyên thì chính xác"** chỉ nói cho Python (int không giới hạn kích thước, quan sát E1, VO không nói); không mở rộng sang ngôn ngữ khác (Java/C#/SQL không có nguồn).
- **Không tư vấn.** Caption có nhãn "không phải tư vấn tài chính, pháp lý hay kế toán". Không nói "hệ thống tài chính phải dùng…".
- Script **không có OPINION hay EXPERIENCE**. Caption không thêm ý kiến; nếu buộc thêm, câu đó phải mở bằng "Theo mình".

## TikTok

Caption vi:

```text
Cộng 0.1 ba lần trong Python ra 0.30000000000000004, và so với 0.3 ra False. Lý do: float (số thực dấu phẩy động) lưu số ở hệ nhị phân, nên đa số số thập phân chỉ được lưu gần đúng. Không phải lúc nào sai lệch cũng lộ ra, nhưng float không đảm bảo chính xác.

Hai cách trong video: lưu số nguyên theo đơn vị nhỏ nhất (19.99 thành 1999 cent), hoặc dùng Decimal tạo từ chuỗi: Decimal("0.1"), không phải Decimal(0.1). Khuyến nghị kỹ thuật: coi cách làm tròn là quyết định nghiệp vụ (7.325 về 2 chữ số: HALF_UP ra 7.33, DOWN ra 7.32).

Mọi số tiền là ví dụ giả định. Kiến thức lập trình, không phải tư vấn tài chính, pháp lý hay kế toán.

Nguồn hạng A: Python docs, decimal https://docs.python.org/3/library/decimal.html ; float https://docs.python.org/3/tutorial/floatingpoint.html

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#python #laptrinh #float #decimal #thuattoan
```

Bật nhãn AI-generated. Bản en tạm dừng.

## YouTube Shorts

Tiêu đề: **Vì sao không nên dùng số thực để tính tiền?**

Biến thể (< 100 ký tự):
- **Vì sao không nên dùng float để tính tiền? 0.1 + 0.1 + 0.1 ra False**
- **Tính tiền bằng float, số nguyên hay Decimal? Làm tròn là quyết định nghiệp vụ**

Mô tả vi:

```text
Cộng 0.1 ba lần trong Python ra 0.30000000000000004, và so với 0.3 ra False (chạy thử trên Python 3.9.6). Lý do: float, tức số thực dấu phẩy động, lưu số ở hệ nhị phân, nên đa số số thập phân, như 0.1, chỉ được lưu gần đúng. Đây không phải bug của Python. Chi tiết hơn ở tập "Vì sao 0.1 + 0.2 != 0.3?".

Không phải lúc nào sai lệch cũng lộ ra (giỏ 5 mục giả định cộng bằng float vẫn in 25.64, đúng), nhưng float không đảm bảo chính xác. Ví dụ một lần chạy: cộng 1.000.000 lần 0.10 bằng float ra 100000.00000133288 chứ không phải 100000 (một máy, một thứ tự cộng, Python 3.9.6); đếm bằng số nguyên cent thì 10000000 cent ra đúng 100000.00.

Cách 1, số nguyên theo đơn vị nhỏ nhất: 19.99 thành 1999 cent; cộng trừ số nguyên (trong Python) thì chính xác. Chia và nhân phần trăm vẫn cần quy tắc làm tròn, ví dụ chia 10000 cent cho 3 được 3334 + 3333 + 3333.

Cách 2, Decimal tạo từ chuỗi: Decimal("0.1") cộng ba lần bằng đúng Decimal("0.3"). Nhưng truyền thẳng float, Decimal(0.1), thì Decimal chép nguyên phần lệch của float (0.1000000000000000055511151231257827021181583404541015625). Decimal cũng không tự làm tròn về 2 chữ số: Decimal(1) / Decimal(3) ra 28 chữ số có nghĩa (mặc định), cần quantize về 2 chữ số.

Khuyến nghị kỹ thuật (không phải quy định): coi cách làm tròn là quyết định nghiệp vụ, đừng để mặc định quyết định hộ. Với Decimal("7.325") về 2 chữ số: ROUND_HALF_UP ra 7.33, ROUND_DOWN ra 7.32, ROUND_UP ra 7.33, ROUND_HALF_EVEN (mặc định của thư viện) ra 7.32. Ví dụ giả định 3 × 0.35 với phí 8%: làm tròn từng dòng ra 0.09, làm tròn trên tổng ra 0.08.

Đơn vị nhỏ nhất khác nhau theo tiền tệ, nên đừng mặc định nhân 100. Theo danh sách ISO 4217 List One (công bố 2026-09-17, truy cập 2026-12-06): USD 2, EUR 2, VND 0, JPY 0, KWD 3 chữ số thập phân. Hãy tra đơn vị nhỏ nhất theo từng tiền tệ.

Mọi số tiền trong video là ví dụ giả định. Đây là kiến thức lập trình, không phải tư vấn tài chính, pháp lý hay kế toán.

Nguồn (hạng A, truy cập 2026-12-06):
S2 — Python docs, decimal: https://docs.python.org/3/library/decimal.html
S1 — Python docs, Floating-Point Arithmetic: Issues and Limitations: https://docs.python.org/3/tutorial/floatingpoint.html
S5 — ISO 4217 List One (SIX): https://www.six-group.com/dam/download/financial-information/data-center/iso-currrency/lists/list-one.xml
Số trên hình do code Python 3.9.6 chạy ra (E1).

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#python #laptrinh #float #decimal #thuattoan #Shorts
```

Phụ đề đã burn vào hình. Chỉ upload `subtitles_vi.srt` làm phụ đề rời nếu cần, và xem preview để tránh hai lớp phụ đề chồng nhau (srt có cụm outro không burn-in). Khai báo giọng tổng hợp trung thực nếu Studio hỏi. Bản en tạm dừng.

## Facebook Reels

Caption vi:

```text
Cộng 0.1 ba lần trong Python ra 0.30000000000000004, và so với 0.3 ra False. float (số thực dấu phẩy động) lưu số ở hệ nhị phân nên chỉ lưu gần đúng đa số số thập phân; không phải lúc nào sai lệch cũng lộ ra, nhưng float không đảm bảo chính xác.

Hai cách: số nguyên theo đơn vị nhỏ nhất (19.99 thành 1999 cent), hoặc Decimal tạo từ chuỗi Decimal("0.1"), không phải Decimal(0.1). Khuyến nghị kỹ thuật: coi cách làm tròn là quyết định nghiệp vụ; đơn vị nhỏ nhất khác nhau theo tiền tệ (theo ISO 4217: USD 2, VND 0, KWD 3).

Mọi số tiền là ví dụ giả định. Kiến thức lập trình, không phải tư vấn tài chính, pháp lý hay kế toán.

Nguồn hạng A: https://docs.python.org/3/library/decimal.html
Đọc thêm: https://docs.python.org/3/tutorial/floatingpoint.html

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#python #laptrinh #float #decimal #thuattoan
```

Bật công cụ khai báo AI khi đăng. Bản en tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Hệ thống của bạn lưu tiền bằng số nguyên đơn vị nhỏ nhất, Decimal hay kiểu khác, và ai là người quyết định cách làm tròn? (Dùng ví dụ giả định, đừng nêu tên công ty hay dữ liệu thật.)**

Nội dung ghim:

> Tóm tắt (mọi số tiền là ví dụ giả định): `0.1 + 0.1 + 0.1` trong Python ra `0.30000000000000004` và `== 0.3` ra False, vì float lưu số ở hệ nhị phân nên chỉ lưu gần đúng đa số số thập phân (không phải bug của Python). Không phải lúc nào sai lệch cũng lộ ra, nhưng float không đảm bảo chính xác. Cách 1: số nguyên theo đơn vị nhỏ nhất (19.99 thành 1999 cent). Cách 2: Decimal tạo từ chuỗi, `Decimal("0.1")`; `Decimal(0.1)` chép nguyên phần lệch của float; Decimal không tự làm tròn về 2 chữ số (cần `quantize`). Khuyến nghị kỹ thuật: coi cách làm tròn là quyết định nghiệp vụ (`Decimal("7.325")` về 2 chữ số: ROUND_HALF_UP 7.33, ROUND_DOWN 7.32). Theo ISO 4217 List One (công bố 2026-09-17): USD 2, EUR 2, VND 0, JPY 0, KWD 3 chữ số thập phân. Số `100000.00000133288` trên hình là một lần chạy (1.000.000 lần += 0.10, Python 3.9.6, một thứ tự cộng). Kiến thức lập trình, không phải tư vấn tài chính, pháp lý hay kế toán. Nguồn A: S2 https://docs.python.org/3/library/decimal.html ; S1 https://docs.python.org/3/tutorial/floatingpoint.html ; S5 https://www.six-group.com/dam/download/financial-information/data-center/iso-currrency/lists/list-one.xml

Khi trả lời comment:
- Luôn giữ điều kiện đi kèm: "ví dụ giả định", "không phải tư vấn tài chính, pháp lý hay kế toán", "khuyến nghị kỹ thuật". Không viết "float luôn sai" hay "Decimal là xong".
- Nếu hỏi "vậy dùng Decimal hay số nguyên?": video đưa cả hai là cách phù hợp để tránh sai số nhị phân; Decimal phải tạo từ chuỗi và vẫn cần chọn cách làm tròn; số nguyên vẫn cần quy tắc khi chia/nhân phần trăm (S2, E1). Không xếp hạng cái nào "tốt hơn".
- Nếu hỏi "banker's rounding là gì / cách làm tròn nào đúng?": video không dùng cụm này; chỉ nói mặc định của thư viện Decimal là `ROUND_HALF_EVEN` (S2) và cách chọn là quyết định nghiệp vụ. Không trích luật hay chuẩn kế toán (không có nguồn trong `sources.md`).
- Nếu hỏi về Java `BigDecimal`, C#, SQL `NUMERIC`, tiền mã hoá, hiệu năng Decimal so với float, chi tiết IEEE 754: ngoài phạm vi tập này, không có nguồn trong `sources.md`; không trả lời chi tiết (IEEE 754 xem tập "Vì sao 0.1 + 0.2 != 0.3?").
- Nếu hỏi "7.325 sao ra 7.32 mà không phải 7.33?": nhắc là `Decimal("7.325")` từ chuỗi và mode `ROUND_HALF_EVEN` (hoà thì về chữ số chẵn gần nhất); HALF_UP ra 7.33. Nếu hỏi về `Decimal(7.325)` từ float: fact-checker tự chạy ra 7.33 với HALF_EVEN nhưng chưa lưu trong `research/code/`; chạy lại trước khi trả lời công khai.
- Nếu hỏi "VND có xu/hào không?" hoặc quy định kế toán/thuế Việt Nam: video chỉ nói "theo danh sách ISO 4217, VND có 0 chữ số thập phân"; không nói về luật hay kế toán.
- Nếu có người kể sự cố tiền thật: ghi nhận, không trích tên tổ chức, số tiền hay dữ liệu cá nhân; nhắc rằng video dùng ví dụ giả định.

## Gợi ý tập tiếp theo

- **Tập kế tiếp cùng chuỗi:** **"Ứng dụng bản đồ tìm đường ngắn nhất thế nào?"** (nội bộ: ALG-11, chặng 2 "Thuật toán trong đời thực"; tên lấy từ `backlog/ke_hoach_210_video_cong_nghe.md` mục 2, đã đối chiếu ở lượt này). Ý chính: giới thiệu Dijkstra và A* qua bài toán đường đi; backlog dặn **không** khẳng định sản phẩm thương mại nào dùng thuật toán gì. Dự kiến thứ 2 tuần sau theo lịch xoay vòng (§9). Chưa kiểm xem thư mục tập ALG-11 đã tồn tại chưa. Không hứa ngày phát hành trong caption; không nói trước nội dung chưa qua fact-check.
- Nếu muốn nối mạch với tập này: tập 10 kết "chặng 1: những điều tưởng đơn giản" nên đăng xong trước khi sang chặng 2. Thứ tự đăng giữa các chuỗi (SYS thứ 3, SEC thứ 4…) do con người chọn; agent không tự chọn.

## Việc con người làm trước khi đăng

1. **Nghe checklist ở trên, ưu tiên "float" (9,00 / 20,14 / 38,10 / 41,56 s), "phẩy" (14,06; 35,12; 36,50; 38,54 s), "Decimal" (33,34; 39,92; 42,56; 76,24 s), "EUR" (64,66 s), "JPY" (67,10 s), "KWD" (68,44 s), "cent" (26,70; 58,70 s).** Nếu sai: sửa `pronunciation.tsv`, tạo lại nhịp, render lại, QA lại; sau đó đổi `ear?` thành `ok`. Nghe thêm "ISO 4217" (62,20 s), "HALF_UP"/"DOWN"/"quantize" (52,70; 54,54; 47,50 s), "False" ở hook (5,34 s), ba khoảng lặng, outro và mix nhạc.
2. **Chủ kênh quyết mục mở:** (a) cỡ chữ dưới docs/04 (chữ trang ≥ 30 px, phụ đề 40 px, code 44–52 px); (b) style `sketchnote` với engine/film viết lại từ demo (sparse-checkout vào `~/lemo-opuscar`), font Itim + Patrick Hand (OFL) thay Kalam Bold; (c) 24 fps trên nền tảng thật và **banding** nền giấy (bitrate video thấp), xem preview ba app; (d) QA minor: M1 (21,75–22,25 s), M2 hàng KWD lệch phụ đề ≈ 2 s (66,6–69,7 s), M3 nhãn miễn trừ trống ≈ 1–1,5 s (80,2–82 s), hook đứng yên ≈ 8 s (0–8,2 s).
3. **Chọn bìa:** đề xuất giữ `exports/poster.jpg` (t = 7,6 s, đã xác nhận có tiêu đề và thông tin hook); xem crop từng nền tảng. Phương án khác: khung 0 s. Agent không đổi file.
4. **Nhãn miễn trừ và "ví dụ giả định" phải còn trong caption** khi cắt ký tự (cắt "Hai cách" và S5 trước). Nhớ bước (d) M3: video có khoảng trống nhãn ở cuối, caption là chỗ bù.
5. Cho fact-checker đọc nhanh caption/mô tả/ghim trên cả ba nền tảng, đối chiếu mục "Bám fact-check": không "float luôn sai", không "Decimal là xong", không "banker's rounding", không tên ngân hàng/sản phẩm/sự cố thật, mọi số tiền "ví dụ giả định", `Decimal("…")` từ chuỗi, VND 0 chữ số luôn kèm "theo ISO 4217 List One", `100000.00000133288` kèm "một lần chạy · Python 3.9.6", "làm tròn là quyết định nghiệp vụ" ghi là khuyến nghị.
6. Bật nhãn AI: Facebook Reels bật, TikTok bật AI-generated, YouTube trả lời trung thực nếu Studio hỏi. Giữ nguyên dòng chân mô tả và ít nhất link S2 trên mỗi caption.
7. Mở lại S1, S2, S5 trước khi dán (publisher-prep chưa kiểm link). Nếu nhắc tập "Vì sao 0.1 + 0.2 != 0.3?", kiểm tập đó đã đăng và tên khớp.
8. Xác nhận giấy phép VieNeu-TTS (mục mở dự án; hiện dựa trên xác nhận 2026-11-27). Cập nhật `status.yaml` (`stage` đang `production`, `pillar`/`format` trống) do người điều phối, không phải agent này.
9. Chọn lịch đăng (ALG vào thứ 2). Con người tự đăng. Đăng xong mới ghi URL vào `status.yaml` và chuyển stage. **Chỉ chuyển `stage: publish-ready` sau khi các bước 1–5 xong.** Agent không publish.
