# Publish — 2026-115-exp05-cache-key-sai-nguoi-dung-thay-nham-du-lieu

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` trong `status.yaml` để trống. Chỉ có bản vi, bản en đang tạm dừng.

## Điều kiện đầu vào

- Fact-check: **passed** theo `status.yaml` (2026-12-09). Script v1: 0 blocker, 0 major, 2 minor; hai minor đã áp dụng (hàng 4 "cache dùng chung" → "cache HTTP", hàng 8 thêm "mình khuyên"). Delta chữ trên hình: passed, 0 blocker, 0 major, 2 minor (T02 phim ngắt tiêu đề 3 dòng, storyboard ghi 2 dòng; T10 ở nhịp 4 thẻ chỉ ghi tên "RFC 9111").
- QA: **passed** theo `status.yaml` và `qa.md` (2026-12-09): 0 blocker, 0 major, 6 minor, cộng một lỗi quy trình (xem dưới). `qa.md` ghi rõ **chưa nghe được giọng TTS** và **chưa kiểm được mô tả/nhãn TTS** (lúc QA `publish.md` chưa tồn tại); tài liệu này là chỗ chứa phần đó, nhưng việc kiểm vẫn do con người.
- `stage` đang là `qa` theo `status.yaml`. **Không** chuyển sang `publish-ready` cho tới khi con người nghe hết danh sách dưới đây và quyết các minor. Tài liệu này chỉ chuẩn bị nội dung, không phải xác nhận được phép đăng.
- Mốc thời gian lấy theo `assets/audio/vo.vi/vo.json` hiện hành (giọng Hải Đăng, gap 0,3 s, tổng 78,92 s) và đối chiếu bảng cảnh trong `storyboard.md`. `vo.json` chỉ có mốc theo nhịp, không có mốc từng từ; người nghe tự canh trong nhịp. Cột "planned" của script là ước lượng cũ, không dùng.

| Nhịp | Bắt đầu (s) | Hết (s) | Nội dung chính |
|---|---|---|---|
| 1 | 0,00 | 6,40 | hook: tình huống giả định, Alice mở hồ sơ, Bob thấy tên/email của Alice |
| 2 | 6,70 | 10,62 | mô phỏng: 4 lần gọi, 2 lần trả sai, cả hai là của Bob |
| 3 | 10,92 | 19,88 | nguyên nhân: key chỉ có /profile, 1 mục cache, 1 lần đọc database |
| 4 | 20,18 | 29,38 | key tối thiểu = method + URL; Vary / Accept-Language |
| 5 | 29,68 | 44,70 | Cache-Control: private, no-cache, no-store; RFC |
| 6 | 45,00 | 55,56 | bài học một: key đủ đầu vào; 2 mục, 2 lần đọc, 0 lần sai; cái giá |
| 7 | 55,86 | 66,26 | bài học hai (OPINION): cache phần dùng chung; MDN |
| 8 | 66,56 | 75,52 | bài học ba ("mình khuyên"): kiểm thử hai người dùng, xoá cache |
| 9 (outro) | 76,12 | 78,92 | "Follow kênh…" |

## Điều kiện còn mở và checklist nghe tai

QA không nghe được giọng. Mọi mục trong `pronunciation.tsv` của tập (trừ các số đã chuyển chữ) đều còn **`ear?`**; `asr_diffs` trong `vo.json` chỉ là ASR sơ bộ (Whisper tiếng Việt, hay nghe lệch từ tiếng Anh), không phải phán quyết. Nghe liền toàn bộ 0,00–78,92 s có tiếng, rồi xem lại một lượt tắt tiếng. Mỗi mục dưới đây cần ghi "nghe ổn / lạ".

- [ ] **0,00–6,40 s (nhịp 1) — ưu tiên.** "**Alice**" và "**Bob**" (tts `alice`, `bob`): en_check nghe "aliSync" và "Bobbin" ở carrier; ASR vi nghe "bob" thành "bóc". Nghe có ra tên người không, nhất quán ở nhịp 1, 2, 3. "với" ASR nghe "về" (đối chiếu phụ đề). Từ `email` và "hồ sơ" rõ không.
- [ ] **6,70–10,62 s (nhịp 2).** "bốn lần gọi thì hai lần trả sai" (số đọc chữ), "lần của **bob**". Nghe "bốn" và "hai" không lẫn.
- [ ] **10,92–19,88 s (nhịp 3).** "**cache key**", "đường dẫn **profile**" (bỏ dấu gạch chéo; chữ trên hình vẫn là `/profile`), "**database**", "một mục", "một lần đọc". ASR nghe "trúng" thành "chúng": nghe "trúng một mục cache" có rõ không.
- [ ] **20,18–29,38 s (nhịp 4) — ưu tiên.** "**method**", "**URL**" (ASR nghe "ugl"; có thể đọc "U-R-L" hoặc "iu-ar-eo"), "**HTTP**", "**header**", "**Vary**" (en_check PASS "Vary", FAIL "Very"; ASR vi nghe "very"; dễ lẫn với "very"), "**Accept-Language**" (nghe ra "accept language"). "key tối thiểu" ASR nghe "ký tối thiệu".
- [ ] **29,68–44,70 s (nhịp 5) — ưu tiên.** "**Cache-Control**", "**private**", "**response**", "**no-cache**" (ASR "nocache"), "**no-store**" (en_check: không có dấu phẩy sau thì FAIL "no-storing"; nghe có thành "no-storing" không), "**RFC**" (ASR nghe "giờ fc"; cần nghe ra "R-F-C"). Câu "nó chỉ buộc kiểm tra lại với máy chủ trước khi dùng" đủ lời. "bảo đảm" ASR nghe "bào đảm".
- [ ] **45,00–55,56 s (nhịp 6).** "**user id**", "ngôn ngữ" (ASR "nguồn ngữ"), "hai mục, hai lần đọc database, **không lần sai**" (ASR "xài"), "cái giá là cache trúng ít hơn" (ASR "các trung"; nghe "cache" và "trúng" có tách rõ không).
- [ ] **55,86–66,26 s (nhịp 7).** "Bài học hai, **theo quan điểm của mình**" (nhãn OPINION trong lời đọc); "**MDN**" (en_check "MDN"/"M D N"); "**private**".
- [ ] **66,56–75,52 s (nhịp 8).** "mình khuyên", "**URL**", "warm cache", "xoá cache rồi **rà** lại" (ASR nghe "giả"), "key và header". "lần lượt" ASR nghe "lân lượt".
- [ ] **76,12–78,92 s (outro).** Đúng nguyên văn "Follow kênh và ấn thích để không bỏ lỡ video mới!", không tiếng thừa. Chữ hiện hình hết ở 79,50 s (video dài hơn VO 0,58 s); xem có đuôi lặng không (QA ghi cụm phụ đề cuối 79,52 s > độ dài video, minor #4).
- [ ] **Nhịp ngắt câu.** Nhất là hai câu dài ở nhịp 3 và nhịp 5; không có chỗ dính chữ.
- [ ] **Xem tắt tiếng.** Hook (0,5–3 s) phải đọc được cờ "Tình huống giả định / mô phỏng", tiêu đề, hai thẻ `alice request /profile -> Alice` và `bob request /profile -> Alice`, email `alice@example.com`.

Nếu nghe thấy thiếu hoặc sai chữ, hay thuật ngữ không rõ: tạo lại nhịp đó (đổi cột `tts` trong `pronunciation.tsv` nếu cần), chạy lại timing, render rồi QA. Không sửa phụ đề cho khớp một lời đọc sai.

## Thông tin chung

- **Nội bộ (không đưa lên caption):** mã tập EXP-05, tập 5/30 của series EXP (kể sự cố), đồng thời là tập 115 trong thư mục `episodes/` (chuỗi 210 tập công nghệ). Pillar Kinh nghiệm làm việc thực tế, format incident-story, công cụ Lemo-Opuscar style `visual-investigation`. Khái niệm: trong một mô phỏng tối giản, cache key chỉ có đường dẫn làm hai người dùng khác nhau trúng cùng một mục cache nên người này thấy dữ liệu của người kia (4 lần gọi, 2 lần sai); key phải gồm mọi đầu vào làm đổi kết quả; `Vary`, `private`, `no-cache`, `no-store` có nghĩa khác nhau (RFC 9111); sửa key thì đổi lại bằng cache trúng ít hơn. Toàn bộ là **tình huống giả định**, dữ liệu giả (Alice, Bob, example.com), không sự cố có thật, không tên công ty.
- **File:** `exports/exp05-cache-key-sai-nguoi-dung-thay-nham-du-lieu.vi.mp4` (tên theo `fact-check.md`, viết gọn "exp05-…vi.mp4"; publisher-prep không có shell nên **chưa liệt kê thư mục `exports/`, chưa đo md5**, người đăng xác nhận tên file thật). Số đo theo `qa.md` (ffprobe/ffmpeg, bản render hiện hành, lần QA duy nhất): 1080×1920, 24 fps (ngoại lệ Lemo, docs/04 cho phép), H.264 High, yuv420p, AAC LC 48 kHz stereo, **79,50 s** (âm thanh 79,49 s), 1908 frame, **−14,1 LUFS** integrated, LRA 1,9 LU, **true peak −1,6 dBTP** (≤ −1,5 nhưng biên chỉ 0,1 dB). Dung lượng chưa ghi.
- **SRT:** `exports/subtitles_vi.srt` (tên theo quy ước các tập trước; chưa liệt kê thư mục để xác nhận). Theo `qa.md`: 35 cụm, mỗi cụm ≤ 2 dòng, ≤ 30 ký tự/dòng, khớp text VO. Phụ đề đã burn vào hình. Chữ viết số bằng chữ số (4, 2, 1, 0). Không có chip mã tập.
- **Giọng:** VieNeu, giọng Hải Đăng. Giấy phép TTS hiện chỉ dựa trên xác nhận của người dùng ngày 2026-11-27 (mục mở của dự án). Font OFL, nhạc CC0 (Versilian), foley tự sinh, không ảnh/footage (theo `qa.md`; chi tiết `assets/LICENSES.md`, `video/CREDITS`).
- **Ảnh bìa:** `exports/poster.jpg` (đã xem: 1080×1920). Khung có cờ "Tình huống giả định / mô phỏng" ngay trên tiêu đề, hai thẻ log, `Alice` và `alice@example.com` tô đỏ ở thẻ bob, và dòng phụ đề "và thấy tên với email của Alice." Không tiết lộ kết luận bài học. **Lưu ý:** dòng phụ đề trên bìa là nửa sau của câu hook nên đọc hơi cụt khi đứng một mình; chấp nhận được hoặc chọn khung khác. Bìa nào cũng phải giữ cờ giả định trong khung. Xem crop từng nền tảng.
- **Nhãn AI** (theo `series/tech-shorts/publish-notes.md` và docs/04): Facebook Reels **bật** khai báo AI (giọng TTS). TikTok **bật** nhãn AI-generated cho tới khi xác minh được quy định. YouTube Shorts không bắt buộc với hoạt hình đồ hoạ, nhưng vẫn giữ dòng TTS trong mô tả và trả lời trung thực nếu Studio hỏi. Kiểm lại giao diện và chính sách lúc đăng; publisher-prep không xác minh lại chính sách nền tảng.
- **Lịch đăng:** con người chọn, giờ Việt Nam. Theo quy ước chuỗi, EXP đăng vào **Chủ nhật** (§9 của backlog; chưa mở lại §9 khi viết, người đăng đối chiếu). Agent không lên lịch, không đăng.
- **Chân mô tả bắt buộc**, nguyên văn trên cả ba nền tảng, theo thứ tự này (dòng EXP rồi dòng TTS). Không dùng dòng "làng hư cấu". Ngoài chân mô tả, **mọi tiêu đề/caption còn mang nhãn giả định/mô phỏng** (dòng cờ đầu caption; hậu tố "(tình huống giả định, mô phỏng)" ở tiêu đề YouTube), vì phần xem trước của nền tảng thường chỉ hiện những dòng đầu.

```text
Tình huống trong video là giả định, tổng hợp từ các kiểu sự cố phổ biến, không phải sự kiện có thật của một tổ chức cụ thể.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- **Khi phải cắt vì giới hạn ký tự** (giới hạn từng nền tảng chưa xác minh, theo docs/04): cắt đoạn diễn giải và nguồn phụ trước. Luôn giữ **dòng cờ giả định ở đầu**, **ít nhất một link hạng A** (S1) và **cả hai dòng chân mô tả**. Nguồn đầy đủ để ở mô tả YouTube và comment ghim.
- **Hashtag:** 5 thẻ, không dấu, chữ thường; riêng `#Shorts` viết hoa (chỉ YouTube). Chưa có hashtag kênh (tên kênh chưa chốt), không tự đặt; không dùng `#chuyenlangdinhsinh`. Không có thẻ mã tập. Bộ thẻ dùng: `#cache #http #baomat #thietkehethong #laptrinh`, YouTube thêm `#Shorts`.
- **Số và tên:** số viết bằng chữ số, khớp phụ đề (4 lần gọi, 2 lần sai, 1 mục, 1 lần đọc, 2 mục, 2 lần đọc, 0 lần sai). Mọi số là của mô phỏng, chỉ viết kèm "trong mô phỏng". Không thêm số hay phiên bản mà video không có. Không tên sản phẩm/CDN. Không đưa mã tập (EXP-05) vào tiêu đề hay caption. Không dùng số "bao nhiêu % site mắc lỗi này", không CVE.
- **Tiêu đề:** lấy tiêu đề tập "Một cache key sai khiến người dùng thấy nhầm dữ liệu" và thêm nhãn giả định/mô phỏng. Tiêu đề nghe như sự cố có thật nếu để trần nên nhãn bắt buộc có trong tiêu đề YouTube; ở TikTok/Facebook không có ô tiêu đề riêng nên nhãn đứng ở dòng đầu caption và (nếu nền tảng cho nhập chữ trên bìa) trên bìa, vốn đã có chip cờ.

### Nguồn

ID và URL lấy từ `research/sources.md` của tập này. Publisher-prep không có công cụ web nên **chưa kiểm link**. Theo `sources.md`, S1–S7 truy cập 2026-12-09; fact-check ghi đã tự mở lại RFC 9111 (§2, §4.1, §5.2.2.4/.5/.7), RFC 9110 §12.5.5, MDN HTTP caching, và chạy lại code khớp `output.txt`. Người đăng mở lại link trước khi dán.

| ID | Hạng | Nguồn / URL | Hỗ trợ |
|---|---|---|---|
| S1 | A | RFC 9111, HTTP Caching, §2 (cache key) — https://www.rfc-editor.org/rfc/rfc9111.txt | key tối thiểu gồm method + target URI; có thể thêm vật liệu khác vào key |
| S2 | A | RFC 9111 §4.1 (Vary) — https://www.rfc-editor.org/rfc/rfc9111.txt | cache không dùng response đã lưu nếu request header trong Vary không khớp |
| S3 | A | RFC 9111 §5.2.2.4/.5/.7 (no-cache, no-store, private) — https://www.rfc-editor.org/rfc/rfc9111.txt | private: cache dùng chung không lưu; no-cache: phải kiểm tra lại, không cấm lưu; no-store: "không đủ để bảo đảm riêng tư" |
| S4 | A | RFC 9111 §3.5 (Authorization) — https://www.rfc-editor.org/rfc/rfc9111.txt | không đưa vào video |
| S5 | A | RFC 9110, HTTP Semantics, §12.5.5 Vary — https://www.rfc-editor.org/rfc/rfc9110.txt | Vary mở rộng key; ví dụ Accept-Language |
| S6 | A | MDN, HTTP caching — https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching | nội dung cá nhân hoá nên dùng `private` |
| S7 | A | MDN, Vary header — https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Vary | không đưa vào video |
| S8 | A (mô phỏng của tập) | `research/code/cache_key_demo.py` + `output.txt` (Python 3.9.6) | mọi số trên hình; không có URL |

Caption TikTok/Facebook dùng S1 (RFC 9111) bắt buộc, thêm S5 (RFC 9110) và S6 (MDN) nếu còn chỗ. Mô tả YouTube liệt kê S1, S5, S6. S1–S3 và S4 cùng một URL RFC 9111 (khác điều khoản), vì vậy chỉ ghi URL một lần kèm số điều khoản. MDN là tài liệu sống, trang không ghi số phiên bản; RFC là chuẩn cố định.

### Bám fact-check

- **Không viết** rằng sự cố này "đã xảy ra" ở đâu, "từng xảy ra với một công ty", hay gợi ý đây là vụ rò rỉ thật. Mọi chỗ nhắc Alice/Bob là "tình huống giả định / mô phỏng", dữ liệu giả.
- **Không viết** `no-cache` là "không cache" (RFC: được phép lưu, phải kiểm tra lại với máy chủ trước khi dùng). **Không viết** `no-store` là "an toàn tuyệt đối" (RFC: không đủ để bảo đảm riêng tư). **Không viết** `private` là "không ai lưu" (chỉ cache dùng chung không lưu; trình duyệt của người dùng vẫn có thể lưu).
- **Không viết** "Vary giải quyết được" hay "thêm Vary là hết lỗi". Vary Accept-Language chỉ tách theo ngôn ngữ; hai người cùng ngôn ngữ vẫn chung mục (ca B của mô phỏng). Không nói "Vary: Cookie sai"; chỉ nói MDN khuyên dùng `private` cho nội dung cá nhân hoá.
- **Cụm "cache dùng chung" vs "cache HTTP":** key tối thiểu = method + URL được viết "với cache HTTP" (đã sửa theo minor fact-check); không đổi lại thành "cache dùng chung".
- **Số chỉ thuộc mô phỏng:** 4 lần gọi/2 sai; 1 mục/1 lần đọc; sau sửa key 2 mục/2 lần đọc/0 sai. Không nói "luôn", "mọi cache đều", và không suy ra tần suất ngoài đời. "Cache trúng ít hơn" chỉ dựa trên mô phỏng và logic key, không phải số đo thật.
- **"Key phải gồm mọi đầu vào làm đổi kết quả"** là nguyên tắc suy ra từ định nghĩa key, không gắn RFC (không viết "RFC quy định").
- **Không** đưa `Authorization` (S4), `Vary: *` (S7), cookie đơn lẻ không làm response thành private, hay `no-cache, private` của MDN vào caption: không có trong video. Không nêu CVE, không nêu tên CDN.
- **Không** hướng dẫn dò cache của người khác; nội dung ở mức phòng thủ.
- **Phần hư cấu/OPINION:** toàn bộ tập là tình huống giả định (hư cấu có gắn cờ), không có EXPERIENCE. OPINION: nhịp 7 "theo quan điểm của mình" (nội dung riêng đừng đưa vào cache dùng chung; chỉ cache phần dùng chung) và nhịp 8 "mình khuyên" (kiểm thử hai người dùng, xoá cache, rà key và header). Câu OPINION trong caption mở bằng "Theo mình". Câu "MDN cũng khuyên dùng private" là FACT [S6], không phải OPINION.

## TikTok

Caption vi:

```text
TÌNH HUỐNG GIẢ ĐỊNH, MÔ PHỎNG: dữ liệu giả, không phải sự cố có thật của ai.

Alice mở trang hồ sơ, Bob mở cùng trang và thấy tên với email của Alice. Trong mô phỏng, 4 lần gọi thì 2 lần trả sai, cả hai là của Bob, vì cache key chỉ có đường dẫn /profile nên hai người cùng trúng 1 mục cache.

Key tối thiểu của cache HTTP gồm method và URL. Vary mở rộng key, nhưng Vary: Accept-Language chỉ tách theo ngôn ngữ. no-cache không có nghĩa là không cache; no-store không đủ để bảo đảm riêng tư. Sửa key thành (path, user_id): 2 mục, 2 lần đọc database, 0 lần sai, đổi lại cache trúng ít hơn.

Theo mình: nội dung riêng của từng người đừng đưa vào cache dùng chung.

Nguồn hạng A: RFC 9111 https://www.rfc-editor.org/rfc/rfc9111.txt

Tình huống trong video là giả định, tổng hợp từ các kiểu sự cố phổ biến, không phải sự kiện có thật của một tổ chức cụ thể.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#cache #http #baomat #thietkehethong #laptrinh
```

Bật nhãn AI-generated. Bản en tạm dừng.

## YouTube Shorts

Tiêu đề: **Một cache key sai khiến người dùng thấy nhầm dữ liệu (tình huống giả định, mô phỏng)** (khoảng 86 ký tự, dưới 100; người đăng đếm lại trong Studio)

Biến thể ngắn: **Một cache key sai khiến người dùng thấy nhầm dữ liệu (giả định)** (khoảng 64 ký tự)

Mô tả vi:

```text
TÌNH HUỐNG GIẢ ĐỊNH, MÔ PHỎNG: dữ liệu giả (Alice, Bob, example.com), không phải sự cố có thật của ai.

Alice mở trang hồ sơ, Bob mở cùng trang vài giây sau và thấy tên với email của Alice. Trong mô phỏng, 4 lần gọi thì 2 lần trả sai, cả hai là lần của Bob. Nguyên nhân: cache key chỉ có đường dẫn /profile, nên Alice và Bob cùng một key, cùng trúng 1 mục cache, chỉ có 1 lần đọc database.

Những gì video nói về HTTP caching:
- Key tối thiểu của cache HTTP gồm method và URL (RFC 9111).
- Header Vary mở rộng key, nhưng Vary: Accept-Language chỉ tách theo ngôn ngữ; hai người cùng ngôn ngữ vẫn chung một mục.
- Cache-Control: private cấm cache dùng chung lưu response, nhưng trình duyệt của chính người dùng vẫn có thể lưu. no-cache không có nghĩa là không cache, chỉ buộc kiểm tra lại với máy chủ trước khi dùng. no-store cấm lưu, nhưng RFC cũng nói nó không đủ để bảo đảm riêng tư.

Sửa key thành (path, user_id), trong mô phỏng ra 2 mục, 2 lần đọc database, 0 lần sai. Cái giá: cache trúng ít hơn. Mọi con số do mô phỏng tự chạy (Python, chỉ thư viện chuẩn), không phải số đo ngoài đời.

Theo mình: nội dung riêng của từng người thì đừng đưa vào cache dùng chung; chỉ cache phần dùng chung, lấy riêng phần cá nhân. MDN cũng khuyên dùng private cho nội dung cá nhân hoá. Mình khuyên kiểm thử bằng hai người dùng gọi cùng một URL, kể cả khi đã là warm cache; nếu nghi ngờ đã lộ dữ liệu thì xoá cache rồi rà lại key và header. Đây là quan điểm và khuyến nghị của mình.

Nguồn:
S1 (hạng A) — RFC 9111, HTTP Caching: https://www.rfc-editor.org/rfc/rfc9111.txt
S5 (hạng A) — RFC 9110, HTTP Semantics, mục Vary: https://www.rfc-editor.org/rfc/rfc9110.txt
S6 (hạng A) — MDN, HTTP caching: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching

Tình huống trong video là giả định, tổng hợp từ các kiểu sự cố phổ biến, không phải sự kiện có thật của một tổ chức cụ thể.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#cache #http #baomat #thietkehethong #laptrinh #Shorts
```

Phụ đề đã burn vào hình. Chỉ upload `subtitles_vi.srt` làm phụ đề rời nếu cần, và xem preview để tránh hai lớp phụ đề chồng nhau. Khai báo giọng tổng hợp trung thực nếu Studio hỏi. Bản en tạm dừng.

## Facebook Reels

Caption vi:

```text
TÌNH HUỐNG GIẢ ĐỊNH, MÔ PHỎNG: dữ liệu giả, không phải sự cố có thật của ai.

Alice mở trang hồ sơ, Bob mở cùng trang và thấy tên với email của Alice. Trong mô phỏng, 4 lần gọi thì 2 lần trả sai, cả hai là của Bob, vì cache key chỉ có đường dẫn /profile nên hai người cùng trúng 1 mục cache.

Key tối thiểu của cache HTTP gồm method và URL. Vary mở rộng key, nhưng Vary: Accept-Language chỉ tách theo ngôn ngữ. no-cache không có nghĩa là không cache; no-store không đủ để bảo đảm riêng tư. Sửa key thành (path, user_id): 2 mục, 2 lần đọc database, 0 lần sai, đổi lại cache trúng ít hơn.

Theo mình: nội dung riêng của từng người đừng đưa vào cache dùng chung.

Nguồn hạng A: RFC 9111 https://www.rfc-editor.org/rfc/rfc9111.txt
Đọc thêm: RFC 9110 (Vary) https://www.rfc-editor.org/rfc/rfc9110.txt
MDN, HTTP caching: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching

Tình huống trong video là giả định, tổng hợp từ các kiểu sự cố phổ biến, không phải sự kiện có thật của một tổ chức cụ thể.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#cache #http #baomat #thietkehethong #laptrinh
```

Bật công cụ khai báo AI khi đăng. Bản en tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Trong dự án của bạn, cache key gồm những gì ngoài đường dẫn, và bạn kiểm tra thế nào để chắc hai người dùng không thấy dữ liệu của nhau? (Không cần nêu tên công ty hay dịch vụ.)**

Nội dung ghim:

> Nhắc lại: đây là tình huống giả định, dữ liệu giả (Alice, Bob, example.com), số liệu từ một mô phỏng cache tối giản, không phải sự cố có thật và không phải CDN thật. Trong mô phỏng, key chỉ có đường dẫn thì 2 trong 4 lần gọi trả sai; sửa key thành (path, user_id) thì 0 lần sai, đổi lại cache trúng ít hơn. Về chuẩn: key tối thiểu của cache HTTP gồm method và URL; Vary mở rộng key; private, no-cache, no-store có nghĩa khác nhau và no-store không đủ để bảo đảm riêng tư (RFC 9111). Phần khuyến nghị (đừng để nội dung riêng ở cache dùng chung, kiểm thử bằng hai người dùng) là ý kiến của mình. Nguồn: S1 (A) https://www.rfc-editor.org/rfc/rfc9111.txt ; S5 (A) https://www.rfc-editor.org/rfc/rfc9110.txt ; S6 (A) https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching

Khi trả lời comment:
- Ai hỏi "chuyện này có thật không / của công ty nào": trả lời thẳng là tình huống giả định, tổng hợp từ các kiểu sự cố phổ biến, không phải sự kiện có thật của một tổ chức cụ thể. Không gợi ý, không đoán tên.
- Ai hỏi "CDN X / dịch vụ Y có bị lỗi này không": video không nói về sản phẩm cụ thể; hành vi phụ thuộc cấu hình từng dịch vụ, cần đọc tài liệu của chính dịch vụ đó. Không khẳng định hộ.
- Ai hỏi "dùng no-store là an toàn rồi đúng không": không. RFC 9111 nói no-store không phải cơ chế đáng tin cậy hay đủ để bảo đảm riêng tư. Nó cũng khác no-cache (no-cache không cấm lưu, chỉ buộc kiểm tra lại).
- Ai hỏi "thêm Vary là hết lỗi": không. Trong mô phỏng, Vary: Accept-Language chỉ tách theo ngôn ngữ; hai người cùng ngôn ngữ vẫn chung mục. MDN khuyên dùng `private` cho nội dung cá nhân hoá.
- Ai hỏi "key đúng có làm cache chậm đi không": trong mô phỏng cache trúng ít hơn (1 mục thành 2 mục). Đó là số của mô phỏng, không phải số đo thật; mức ảnh hưởng ngoài đời tuỳ hệ thống và phải tự đo.
- Ai hỏi cách khai thác/dò cache của người khác: không hướng dẫn; video chỉ ở mức phòng thủ.
- Nếu người xem kể sự cố thật: không trích tên khách hàng, tên công ty hay dữ liệu nội bộ.

## Gợi ý tập tiếp theo

- **Cùng series EXP:** EXP-06 (thư mục `2026-116-exp06-log-debug-lam-day-o-cung`, "log debug làm đầy ổ cứng"; chưa mở file tập nên chưa xác nhận tên hiện hành hay trạng thái gate). Không hứa ngày hay số tập trong caption.
- **Theo lịch xoay vòng (§9 của backlog):** EXP đăng Chủ nhật, nên video đăng kế tiếp là tập thuộc series đứng sau EXP trong vòng xoay. Chưa mở §9 nên chưa xác nhận; theo tiền lệ tập EXP-01 (kế tiếp là ALG-02), có thể là **ALG-06 "Vì sao vòng lặp lồng nhau chưa chắc là O(n²)?"** nếu tập đó đã làm xong. Người điều phối đối chiếu §9 và trạng thái thư mục tập.
- Liên quan nội dung (chưa cam kết): các tập EXP khác trong series, và tập có nhắc `Authorization`/`Vary` nếu về sau có.

## Việc con người làm trước khi đăng

1. **Nghe hết checklist ở trên**, ưu tiên: "Alice/Bob" (nhịp 1–3), "Vary" (không thành "very"), "no-store" (không thành "no-storing"), "no-cache", "RFC", "Cache-Control", "Accept-Language", "URL", "MDN", "database", "profile". Nếu có lỗi thì tạo lại nhịp đó, cập nhật `pronunciation.tsv`, render lại và QA lại. **Chỉ sau khi nghe xong và quyết các minor mới đổi `stage`;** hiện stage là `qa`, không phải `publish-ready`.
2. **Minor còn mở từ `qa.md` (cần quyết, không bắt buộc sửa):**
   - #1, 0–6 s: storyboard cảnh 1 ghi "vòng khoanh đỏ ở -> Alice + email" ở thẻ bob, nhưng khung hook 0,5 s và 3 s **không có tô đỏ**; điểm sai chỉ nhờ lời đọc. Poster có tô đỏ `Alice` và `alice@example.com` ở thẻ bob, nên bìa và hook đầu video không đồng nhất. Cân nhắc tô đỏ khi nói "thấy tên…" nếu render lại.
   - #6, audio: true peak −1,6 dBTP, sát ngưỡng −1,5 (biên 0,1 dB). QA đánh giá "ổn, không cần sửa"; nếu nền tảng mã hoá lại có thể vượt, xem lại khi preview.
   - #2, 8 s: dấu ✗ lệch trái làm khối lệch +4 px (tâm 543,5 so với 539,5); QA chấp nhận hoặc ghi ngoại lệ.
   - #3, 12,2 s: cụm phụ đề #8 dài 1,48 s (dưới 1,5 s, trên hard-min 1,3 s).
   - #4, 79,5 s: cụm phụ đề cuối kết thúc 79,52 s, dài hơn video; outro không có đuôi lặng. Thêm ~0,3 s đuôi nếu render lại.
   - #5, toàn phim: nửa dưới và phần trên khá thưa, nội dung dồn y 350–1290 (chủ ý, vùng UI nền tảng).
3. **Lệch tài liệu cần ghi nhận:** (a) storyboard ghi tiêu đề **2 dòng**, phim thực tế ngắt **3 dòng** (fact-check Delta T02; không đổi chữ), nên sửa storyboard thành 3 dòng cho khớp; (b) **bảng so sánh với DEMO chưa vào `video/TREATMENT.md` mục 8**: QA ghi lỗi quy trình (film.js viết trước TREATMENT, không đọc DEMO.md; QA tự đối chiếu sau, ước tính ≥ 5/6 mục khác) và đề nghị bổ sung bảng vào TREATMENT mục 8; (c) thẻ `RFC 9111` ở nhịp 4 đứng cạnh ví dụ `Accept-Language` vốn thuộc RFC 9110 (fact-check minor T10; chấp nhận được). Caption trong tài liệu này đã nêu S5 (RFC 9110) riêng.
4. **Kiểm mô tả/nhãn TTS** (phần `qa.md` chưa kiểm vì `publish.md` chưa tồn tại): mỗi caption/mô tả có dòng cờ giả định ở đầu, đủ **hai** dòng chân mô tả (EXP + TTS), và ít nhất link S1 (hạng A). Nhãn "Giọng đọc tạo bằng TTS (AI)" đã có ở cảnh cuối video.
5. Chọn bìa (`exports/poster.jpg`, xem mục Thông tin chung) và xem crop từng nền tảng. Xem preview trên ba app: **24 fps** sau khi nền tảng mã hoá lại; nút UI bên phải (chữ nằm trong x 179–900); phụ đề không bị che. Nếu nền tảng cho chữ trên bìa, giữ chip "Tình huống giả định / mô phỏng".
6. Bật nhãn AI: Facebook Reels bật, TikTok bật AI-generated, YouTube trả lời trung thực nếu Studio hỏi.
7. Mở lại link S1, S5, S6 trước khi dán (publisher-prep chưa kiểm link; MDN là tài liệu sống). Đối chiếu caption với mục "Bám fact-check": không có `no-cache` = "không cache", không `no-store` = "an toàn tuyệt đối", không "thêm Vary là hết lỗi", số chỉ thuộc mô phỏng, khuyến nghị gọi là ý kiến, không tên công ty hay sự cố thật.
8. Xác nhận giấy phép VieNeu-TTS (mục mở dự án; hiện chỉ dựa trên xác nhận ngày 2026-11-27).
9. Chọn lịch đăng (EXP vào Chủ nhật, đối chiếu §9). Con người tự đăng. Đăng xong mới ghi URL vào `status.yaml` và chuyển stage. Agent không publish.
