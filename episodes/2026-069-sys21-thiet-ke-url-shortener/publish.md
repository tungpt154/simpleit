# Publish — 2026-069-sys21-thiet-ke-url-shortener

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` trong `status.yaml` để trống. Chỉ có bản vi, bản en đang tạm dừng.

## Điều kiện đầu vào

- Fact-check: **passed** theo `status.yaml`. Vòng gốc (script v1): passed, 0 blocker, 0 major, 4 minor (#1 "hai việc" đã đổi thành "hai việc chính"; #9 giữ nhãn OPINION cho "mã kế tiếp có thể đoán được"; #12 đã bỏ cụm "cũng phổ biến" ở cách 3; #17 giữ "arXiv 2016", không gắn venue). **Delta chữ trên hình** (2026-12-06): passed, 0 blocker, 0 major, 1 minor (số `62^7` còn nhiễu ký tự quanh 21 s; QA lần 2 xác nhận đã bỏ nhiễu glyph ở số quan trọng).
- QA: `status.yaml` ghi **passed**, dựa trên **QA lần 2** của `qa.md` (độc lập, 2026-12-06): 0 blocker, 0 major, 2 mục minor còn lại (M1, M2, gồm 4 chi tiết). Lần 1 **failed** (1 major: nhiễu glyph chạm dòng `10.000.000 URL →` ở ≈38,8–39,4 s) đã sửa; số đo lần 1 không dùng trong tài liệu này. **QA không nghe được giọng đọc**, nên mục nghe bên dưới vẫn mở.
- **Minor còn lại của QA lần 2 (không chặn):**
  - M1: phụ đề "62 mũ 7" bắt đầu ở 19,04 s, sớm ≈1 s so với nhãn `62^7 =` (hiện từ ≈20,15 s); số đã đúng khi lời "mũ" vang lên (≈20,25 s).
  - M2a: ô `h` chạm ô `g` thoáng 1 khung ở 19,2 s khi lưới 62 ô rơi.
  - M2b: dòng `Nghiên cứu 2016: token 5–6` đứng một mình ≈1,5 s (67–68,8 s) trước khi hiện `ký tự quét được` (lời đã nói).
  - M2c: bộ đếm giả (biểu tượng trang trí) ở B7, khung 58 s, lệch tâm ≈14 px.
- **Nguồn S5 chưa xác minh venue** (chỉ biết arXiv:1604.02734, "Submitted 10 Apr 2016"): mọi chỗ nhắc S5 chỉ ghi "arXiv 2016", không gắn tên hội nghị/tạp chí.
- `stage` trong `status.yaml` **không đặt `publish-ready`**; chỉ chuyển khi con người đã nghe hết danh sách bên dưới. Tài liệu này chỉ chuẩn bị nội dung, không phải xác nhận được phép đăng.
- Mốc thời gian theo `assets/audio/vo.vi/vo.json` hiện hành (giọng Hải Đăng, gap 0,3 s, tổng lời 81,12 s). `vo.json` chỉ có mốc theo **nhịp**, không có mốc từng từ; người nghe tự canh trong nhịp. Cột "planned" trong script là ước lượng cũ, không dùng.

| Nhịp | Bắt đầu (s) | Dài (s) | Nội dung chính |
|---|---|---|---|
| 1 | 0,00 | 8,72 | hook: link dài thành example.com/aB3dE9x; ví dụ minh hoạ; hai việc chính |
| 2 | 9,02 | 4,80 | giả định mở nhiều hơn tạo; lưu cặp mã và URL gốc, mã làm khoá |
| 3 | 14,12 | 8,16 | 62 ký tự; 62 mũ 7 ≈ 3,5 nghìn tỉ mã |
| 4 | 22,58 | 9,84 | cách 1: ID tăng dần → base62; đoán được mã kế; nhiều server |
| 5 | 32,72 | 7,76 | cách 2: băm URL, cắt 7 ký tự; mô phỏng 15 trùng / 10 triệu URL giả |
| 6 | 40,78 | 5,44 | cách 3 (theo mình): chuỗi ngẫu nhiên + kiểm tra trùng |
| 7 | 46,52 | 14,54 | redirect HTTP, 301 và 302, cache, đếm lượt bấm; cần đếm thì chọn 302 |
| 8 | 61,36 | 3,44 | cache; sửa/xoá link phải xoá cache |
| 9 | 65,10 | 9,12 | mặt trái: nghiên cứu 2016 về token 5–6 ký tự; kiểm soát truy cập; kiểm tra đích |
| 10 | 74,52 | 3,20 | tóm lại: sinh mã không trùng và tra nhanh |
| 11 (outro) | 78,32 | 2,80 | "Follow kênh và ấn thích để không bỏ lỡ video mới!" |

## Điều kiện còn mở và checklist nghe tai

QA không nghe được. Danh sách dưới đây lấy từ `pronunciation.tsv` của tập (10 mục thuật ngữ còn `ear?`; số 62, 3,5, 7, 10, 15, 301, 302, 2016, 5, 6 là `ok`) và `asr_diffs` trong `vo.json` (Whisper báo lệch ở example.com, URL, ID, server, link). Nghe liền toàn bộ 0–81 s có tiếng, rồi xem lại một lượt tắt tiếng.

- [ ] **0–8,7 s (nhịp 1): "example.com".** TTS đọc "ex-am-pồ chấm com gạch chéo a bi ba đi e chín ích"; ASR nghe "xsamplecom". Nghe có ra "example chấm com" không, phần mã `aB3dE9x` đọc từng ký tự có rõ không. Đây là câu hook, ưu tiên cao. Nếu lệch: đổi cách đọc trong `pronunciation.tsv`, tạo lại nhịp 1.
- [ ] **URL (nhịp 2 ≈9–13,8 s; nhịp 3 ≈14–22 s; nhịp 5 ≈32,7–40,5 s).** TTS đọc "u a eo"; ASR nghe "ual", "uil", "ual góc". Có ra "U-R-L" tự nhiên không, hay thành tiếng lạ. Xuất hiện 5 lần, lệch thì ảnh hưởng nhiều chỗ.
- [ ] **ID (nhịp 4 ≈22,6–32,4 s, 3 lần).** TTS đọc "ai đi"; ASR ghi "id" (chấp nhận được). Nghe có thành "ai-đi" rõ, không nuốt âm.
- [ ] **server (nhịp 4 ≈30–32 s; nhịp 7 ≈46,5–61 s, 2 lần).** TTS đọc "sơ-vơ"; ASR nghe "server". Cần nghe ra "xơ-vơ/sơ-vơ", không thành "sờ-vờ" lạ. Trong nhịp 7 có câu "server tra mã rồi trả redirect" và "không hỏi server".
- [ ] **HTTP và redirect (nhịp 7 ≈46,5–50 s).** "ri-đai-rếch hát tê tê pê": nghe tự nhiên chưa; phân biệt rõ "redirect" với "HTTP".
- [ ] **301 và 302 (nhịp 7 ≈50–61 s).** "ba trăm linh một", "ba trăm linh hai": hai số phải phân biệt rõ ở cả 3 lần nói (301 vĩnh viễn, 302 tạm thời, "cần đếm thì chọn 302"); câu chốt phải ra "ba trăm linh hai".
- [ ] **cache (nhịp 7 ≈55–58 s; nhịp 8 ≈61,4–64,8 s, 2 lần).** TTS đọc "cát" (theo cách đọc dự án); nghe có ra "cache" hay thành "cát" (cát/sand), nghĩa lạ. Nếu nghe thành "cát" thật thì tạo lại các nhịp này.
- [ ] **base62 (nhịp 4 ≈25–27 s).** "bây sáu mươi hai": nghe có ra "base sáu mươi hai" không.
- [ ] **token (nhịp 9 ≈66–70 s).** "tô-ken": nghe có ra "token" không.
- [ ] **brute-force (nhịp 9 ≈68–72 s).** "bờ-rút phót" (ASR nghe "vót"): nghe có ra "brute-force" không; cần rõ vì là từ then chốt của câu nghiên cứu.
- [ ] **link (nhịp 1, 2, 8, 9, 10).** ASR nghe "linh" ở nhịp 8, 9. Nghe có ra "link" (không phải "linh") không.
- [ ] **"nghìn tỉ" (nhịp 3 ≈20–22 s).** ASR nghe "nghìn tiền". Có ra "tỉ" không; nếu thành "tiền" thì đổi nghĩa.
- [ ] **62 mũ 7 và "ba phẩy năm" (nhịp 3 ≈19–22 s).** Nghe số đọc đúng; đối chiếu với nhãn hình `62^7 =` (xem minor M1: phụ đề sớm ≈1 s).
- [ ] **"mười lăm" ở nhịp 5 (≈38–40 s).** Phải khớp số `15` hiện từ ≈39,2 s; "mười triệu" khớp `10.000.000`.
- [ ] **Nhịp 6 "Cách ba, theo mình" (≈40,8 s).** ASR nghe "ba" thành "bà": nghe có ra "ba" không; "theo mình" phải rõ vì đánh dấu ý kiến.
- [ ] **Từ 78,3 s (outro).** Đúng nguyên văn câu "Follow kênh và ấn thích để không bỏ lỡ video mới!", không có tiếng thừa; nhãn "Giọng đọc tạo bằng TTS (AI)" nằm trên thẻ outro.
- [ ] **Xem tắt tiếng.** Frame 0 thấy ngay `Ví dụ minh hoạ`, link dài, link ngắn, `1. Tạo mã`, `2. Tra mã → chuyển hướng`; B5 thấy `Mô phỏng (seed 2026, URL giả)` và "không phải số liệu thật"; B4, B6, B7 có dấu `Ý MÌNH`.

Nếu nghe thiếu hoặc sai chữ: tạo lại nhịp đó, chạy lại timing, render, QA lại. Không sửa phụ đề cho khớp lời đọc sai.

## Thông tin chung

- **Nội bộ (không đưa lên caption):** mã tập SYS-21, tập 21/30 của series SYS (Thiết kế hệ thống, kiến trúc & trade-off), tập 069 trong thư mục episode của dự án (chuỗi 210 tập công nghệ). Pillar thiết kế hệ thống, format explainer, công cụ Lemo-Opuscar, style `dark-keynote`, giọng Hải Đăng. Khái niệm: rút gọn link gồm hai việc chính (tạo mã, tra mã rồi redirect); ba cách sinh mã (ID tăng dần → base62, băm URL cắt 7 ký tự, chuỗi ngẫu nhiên có kiểm tra trùng) với đánh đổi; 301 vs 302 và chuyện cache/đếm lượt bấm; cache; mặt trái bảo mật ở mức khái niệm phòng thủ.
- **File:** `exports/sys21-thiet-ke-url-shortener.vi.mp4`. Số đo **theo `qa.md` lần 2** (publisher-prep không có shell nên không tự đo, chưa lấy md5): 1080×1920, 24 fps (ngoại lệ Lemo theo docs/04), H.264 + AAC, yuv420p, 82,6 s (≤ 90 s); −14,1 LUFS, LRA 1,8 LU, true peak −2,8 dBTP (đạt mục tiêu treatment ≤ −2,5). Số đo lần 1 (true peak −2,2 dBTP) không còn hiệu lực.
- Tên file không theo quy ước `<id>.<lang>.<platform|all>.mp4` của docs/04; không ảnh hưởng việc đăng. Cần xem preview sau khi nền tảng mã hoá lại ở 24 fps.
- **SRT:** `exports/subtitles_vi.srt`. Theo qa.md: mốc cue khớp `vo.json`, số bằng chữ số, cụm ≥ 1,8 s, chữ nhỏ nhất ≈ 30 px; phụ đề đã burn vào hình, riêng outro không burn nhưng có trong `.srt`. Số cụm chưa đếm lại.
- **Giọng:** VieNeu v3 Turbo, giọng Hải Đăng. Giấy phép TTS hiện chỉ dựa trên xác nhận của người dùng ngày 2026-11-27 (mục mở của dự án). Nhạc nền và SFX theo `assets/LICENSES.md` của tập.
- **Ảnh bìa:** `exports/poster.jpg`, 1080×1920, lấy ở giây 39,9 (theo yêu cầu điều phối; chưa trích lại khung từ mp4 vì không có shell). **Đã đọc ảnh poster:** khung sạch, không số nhiễu, không chữ chồng, không có phụ đề đè; nội dung: tiêu đề `Cách 2: băm URL → cắt 7 ký tự`, chuỗi `URL → băm → 7 ký tự`, nhãn `Mô phỏng (seed 2026, URL giả)`, thẻ `10.000.000 URL → 15 trùng mã` (số `15` lớn, tâm ≈ 540), dòng nhỏ `SHA-256, lấy dư mod 62^7; không phải số liệu thật`. Đây là khung chứa thông tin chính của tập (con số từ mô phỏng) và tự mang nhãn "mô phỏng / không phải số liệu thật", nên **giữ nguyên, không cần đổi giây**. Nội dung nằm y ≈ 360–1200, trong vùng an toàn; xem lại crop từng nền tảng. Khi đặt tiêu đề/caption đi kèm bìa, đừng làm "15 trùng mã" giống số liệu của một dịch vụ thật.
- **Nhãn AI** (theo `series/tech-shorts/publish-notes.md` và docs/04): Facebook Reels **bật** khai báo AI (giọng TTS). TikTok **bật** nhãn AI-generated cho tới khi xác minh được quy định. YouTube Shorts không bắt buộc với hoạt hình đồ hoạ, nhưng giữ dòng TTS trong mô tả và trả lời trung thực nếu Studio hỏi. Kiểm lại giao diện và chính sách lúc đăng; publisher-prep không xác minh lại chính sách nền tảng.
- **Lịch đăng:** con người chọn, giờ Việt Nam. Theo lịch xoay vòng (§9 của backlog), SYS đăng vào **thứ 3**. Agent không lên lịch, không đăng.
- **Chân mô tả bắt buộc**, nguyên văn trên cả ba nền tảng. Đây không phải tập EXP nên không thêm dòng "tình huống giả định" của EXP; nhãn "Ví dụ minh hoạ" của hook được viết thẳng trong caption. Không dùng dòng "làng hư cấu".

```text
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- **Khi phải cắt vì giới hạn ký tự** (giới hạn từng nền tảng chưa xác minh, theo docs/04): cắt đoạn diễn giải và nguồn phụ trước (S8, S6, S3, S2, rồi S4 hạng B). Luôn giữ **ít nhất một link hạng A (S1, RFC 9110)**, dòng chân mô tả và cụm "Ví dụ minh hoạ". Nguồn đầy đủ để ở mô tả YouTube và comment ghim.
- **Hashtag:** 5 thẻ, không dấu, chữ thường; riêng `#Shorts` viết hoa (chỉ YouTube, thành 6 thẻ). Chưa có hashtag kênh, không tự đặt, không có thẻ mã tập. Bộ thẻ: `#urlshortener #thietkehethong #backend #http #laptrinh`. (Hashtag nháp trong `storyboard.md` có `#lap_trinh` và 8 thẻ, không đúng quy ước nên không dùng.)
- **Số trong caption** viết bằng chữ số, khớp phụ đề. Không đưa mã tập vào caption.
- **Số liệu cho phép:** chỉ các số có trên hình và trong `research/code/output.txt` (S11): `62^7 = 3.521.614.606.208` (≈ 3,5 nghìn tỉ), `10.000.000 URL → 15 trùng mã` (mô phỏng, seed 2026, URL giả), 301/302, "token 5–6 ký tự", "năm 2016". Không thêm số khác (không "kỳ vọng 14,2", không "10:1", không "96,5 năm").
- **Không tên sản phẩm/công ty:** không nêu tên dịch vụ rút gọn link nào, không nêu tên dịch vụ trong nghiên cứu S5, không tên trình duyệt. Chỉ dùng `example.com` (tên miền dành riêng, RFC 2606). Nguồn trích theo tiêu đề tài liệu.

### Nguồn

ID và URL lấy từ `research/sources.md` của tập này (ngày truy cập ghi trong file: 2026-12-06). Publisher-prep không có công cụ web nên **chưa kiểm link**; người đăng mở lại trước khi dán.

| ID | Hạng | Nguồn / URL | Hỗ trợ |
|---|---|---|---|
| S1 | A | RFC 9110 — HTTP Semantics, mục 15.4.2 (301), 15.4.3 (302), 15.1 — https://www.rfc-editor.org/rfc/rfc9110.html | 301 chuyển hướng vĩnh viễn, "heuristically cacheable"; 302 tạm thời, client tiếp tục dùng URL cũ; 302 không nằm trong danh sách heuristically cacheable |
| S2 | A | RFC 9111 — HTTP Caching, mục 4.2.2 — https://www.rfc-editor.org/rfc/rfc9111.txt | heuristic freshness chỉ áp dụng cho status code heuristically cacheable; Cache-Control tường minh chi phối |
| S3 | A | RFC 3986 — URI Generic Syntax, mục 2.3 Unreserved Characters — https://www.rfc-editor.org/rfc/rfc3986.txt | a–z, A–Z, 0–9 là ký tự không cần mã hoá phần trăm trong URI |
| S4 | B | Alex Xu — System Design Interview, chương "Design a URL Shortener" (bản trích ByteByteGo) — https://bytebytego.com/courses/system-design-interview/design-a-url-shortener | hai thao tác; 301 vs 302 và analytics; hash cắt 7 ký tự có thể trùng; base62 + ID duy nhất không trùng, phát ID phân tán khó; 62^7 ≈ 3,5 nghìn tỉ; "đọc nhiều hơn ghi" chỉ là giả định của bài mẫu |
| S5 | A (paper arXiv; chưa xác minh bình duyệt/venue) | Georgiev & Shmatikov — "Gone in Six Characters: Short URLs Considered Harmful for Cloud Services" (arXiv:1604.02734, 2016) — https://arxiv.org/abs/1604.02734 | token 5–6 ký tự quét được bằng brute-force; link tưởng riêng tư thành "effectively public". Chỉ ghi "arXiv 2016" |
| S6 | A | OWASP Cheat Sheet Series — IDOR Prevention — https://cheatsheetseries.owasp.org/cheatsheets/Insecure_Direct_Object_Reference_Prevention_Cheat_Sheet.html | cần kiểm soát truy cập cho từng đối tượng; ID ngẫu nhiên khó đoán chỉ là lớp phụ |
| S7 | A | OWASP Cheat Sheet Series — Unvalidated Redirects and Forwards — https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html | redirect không kiểm tra có thể dẫn tới phishing; allow-list đích, trang cảnh báo. Trang không nhắc URL shortener; áp dụng vào shortener là suy luận của người viết |
| S8 | A | Microsoft Azure Architecture Center — Cache-Aside pattern — https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside | cache miss → đọc kho → nạp cache; hợp dữ liệu đọc thường xuyên; không đảm bảo nhất quán, phải vô hiệu hoá khi dữ liệu đổi |
| S10 | A | RFC 2606 — Reserved Top Level DNS Names, mục 3 — https://www.rfc-editor.org/rfc/rfc2606.html | example.com là tên miền dành riêng cho ví dụ |
| S11 | A (tự đo) | `research/code/url_shortener_math.py` + `output.txt` (local, Python 3.9.6, seed 2026) | 62^7, base62, mô phỏng 15 trùng. Không đưa link vào caption |

S9 (Wikipedia, hạng C) chỉ để tìm hướng, **không** dùng trong caption.

Caption dùng S1 (bắt buộc, hạng A), thêm S5 (ghi "arXiv 2016") khi còn chỗ. Mô tả YouTube và comment ghim có đủ danh sách. S4 là hạng B, nguồn thiết kế dạng bài mẫu phỏng vấn: nhắc kèm "bài mẫu". Không dùng nguồn nào ngoài bảng này.

### Bám fact-check

- **Hook là ví dụ minh hoạ.** `example.com/aB3dE9x` và link dài chỉ là ví dụ; ghi "Ví dụ minh hoạ" trong **mọi** caption. Không trình bày như link thật của một dịch vụ.
- **"Đọc nhiều hơn ghi" là giả định thiết kế** (S4 giả định tỉ lệ cho bài phỏng vấn). Không viết thành số đo, không nêu 10:1.
- **7 ký tự là lựa chọn của bài mẫu**, không phải quy định hay chuẩn.
- **15 trùng mã là kết quả mô phỏng** (SHA-256 lấy dư mod 62^7, URL giả, seed 2026), không phải số liệu của dịch vụ thật. Luôn ghi "mô phỏng". Không ngoại suy ra "hash thì trùng bấy nhiêu ngoài đời".
- **301/302:** chỉ nói "cache **có thể** dùng lại" với 301 (RFC 9110: heuristically cacheable). Không nói "302 không bao giờ cache", không nêu hành vi của trình duyệt cụ thể, không đưa 307/308. "Cần đếm thì chọn 302" là **ý của mình** (OPINION).
- **Cách 3 (chuỗi ngẫu nhiên + kiểm tra trùng)** là ý của mình, không có trong đoạn S4 đã đọc; mở bằng "Theo mình". Không viết "phổ biến", "chuẩn".
- **"Mã kế tiếp có thể đoán được"** là suy luận (OPINION); base62 chỉ là cách biểu diễn, **không phải mã hoá hay bảo mật**.
- **Bảo mật chỉ ở mức khái niệm phòng thủ.** Không mô tả cách quét, không công cụ, không payload. "Nên kiểm tra đích" là suy luận áp S7 vào shortener (OPINION). Không nêu tên dịch vụ trong nghiên cứu S5. Không viết "mọi link rút gọn đều bị quét được".
- **S5:** chỉ "một nghiên cứu năm 2016 cho thấy token 5–6 ký tự quét được bằng brute-force". Không gắn tên hội nghị/tạp chí (venue chưa xác minh).
- **Không viết:** tên công ty/dịch vụ, "X dùng cách Y", sharding/consistent hashing/CDN/rate limiting như một phần của video, "cách này là tốt nhất", "đây là cách làm chuẩn", "bắt buộc dùng 302".
- **Opinion:** mọi câu ý kiến trong caption mở bằng "Theo mình". Không có EXPERIENCE. Phần giả định/minh hoạ: link ví dụ, "đọc nhiều hơn ghi", 7 ký tự, mô phỏng 15 trùng.

## TikTok

Tiêu đề (dòng đầu caption): **Thiết kế URL Shortener trong 90 giây**

Caption vi:

```text
Thiết kế URL Shortener trong 90 giây. Ví dụ minh hoạ: một link dài thành example.com/aB3dE9x. Bên trong có hai việc chính: tạo mã, và tra mã để chuyển hướng.

Ba cách sinh mã: ID tăng dần rồi đổi sang base62, băm URL cắt 7 ký tự, hoặc chuỗi ngẫu nhiên có kiểm tra trùng. Mô phỏng của mình với 10.000.000 URL giả ra 15 URL trùng mã (không phải số liệu thật). 301 là chuyển hướng vĩnh viễn, 302 là tạm thời.

Theo mình, cần đếm lượt bấm thì chọn 302. Bạn sẽ sinh mã theo cách nào?

Nguồn hạng A: RFC 9110, HTTP Semantics https://www.rfc-editor.org/rfc/rfc9110.html

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#urlshortener #thietkehethong #backend #http #laptrinh
```

Bật nhãn AI-generated. Bản en tạm dừng.

## YouTube Shorts

Tiêu đề: **Thiết kế URL Shortener trong 90 giây**

Biến thể: **Thiết kế URL Shortener: sinh mã, 301 hay 302, cache (ví dụ minh hoạ)**

Mô tả vi:

```text
Ví dụ minh hoạ: một link dài thành example.com/aB3dE9x. Bên trong rút gọn link có hai việc chính: tạo mã, và tra mã để chuyển hướng. Video đi qua cách sinh mã, redirect 301 và 302, cache, và mặt trái về bảo mật.

Điều có nguồn: ký tự a–z, A–Z, 0–9 (62 ký tự) dùng thẳng được trong URI; với 7 ký tự có 62^7 = 3.521.614.606.208 mã (khoảng 3,5 nghìn tỉ; 7 ký tự là lựa chọn của bài mẫu). Lấy ID duy nhất rồi đổi sang base62 thì không trùng, nhưng phát ID trong hệ nhiều server là bài toán khó. Băm URL rồi cắt 7 ký tự có thể trùng mã. 301 là chuyển hướng vĩnh viễn và có thể được cache dùng lại; 302 là tạm thời. Cache theo kiểu cache-aside: miss thì đọc kho rồi nạp cache, và phải vô hiệu hoá cache khi dữ liệu đổi. Một nghiên cứu arXiv 2016 cho thấy token 5–6 ký tự quét được bằng brute-force; link riêng tư vẫn cần kiểm soát truy cập.

Mô phỏng, không phải số liệu thật: 10.000.000 URL giả, băm SHA-256 lấy dư mod 62^7, seed 2026, ra 15 URL trùng mã (code tự chạy, Python 3.9.6). "Đọc nhiều hơn ghi" chỉ là giả định thiết kế của bài mẫu, không phải số đo.

Ý kiến của mình: cách ba (chuỗi ngẫu nhiên rồi kiểm tra trùng) khó đoán hơn nhưng mỗi lần tạo phải tra thêm một lần; cần đếm lượt bấm thì chọn 302; và nên kiểm tra đích của redirect. Theo mình, rút gọn link là chuyện sinh mã không trùng và tra nhanh. Bạn sẽ sinh mã theo cách nào?

Nguồn:
S1 (hạng A) — RFC 9110, HTTP Semantics: https://www.rfc-editor.org/rfc/rfc9110.html
S2 (hạng A) — RFC 9111, HTTP Caching: https://www.rfc-editor.org/rfc/rfc9111.txt
S3 (hạng A) — RFC 3986, URI Generic Syntax: https://www.rfc-editor.org/rfc/rfc3986.txt
S5 (hạng A, arXiv 2016) — Georgiev & Shmatikov, Gone in Six Characters: https://arxiv.org/abs/1604.02734
S6 (hạng A) — OWASP, Insecure Direct Object Reference Prevention: https://cheatsheetseries.owasp.org/cheatsheets/Insecure_Direct_Object_Reference_Prevention_Cheat_Sheet.html
S7 (hạng A) — OWASP, Unvalidated Redirects and Forwards: https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html
S8 (hạng A) — Azure Architecture Center, Cache-Aside pattern: https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside
S4 (hạng B, bài mẫu phỏng vấn) — Alex Xu, Design a URL Shortener: https://bytebytego.com/courses/system-design-interview/design-a-url-shortener

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#urlshortener #thietkehethong #backend #http #laptrinh #Shorts
```

Ghi chú: mô tả có 8 nguồn; nếu YouTube cắt, bỏ S4, S8, S6, S3, S2 trước, giữ S1 (và S5 nếu còn chỗ) cùng dòng TTS. Tiêu đề chính và biến thể đều dưới 100 ký tự; không có hậu tố "(Đình Sinh #NN)" vì không phải series đó. Phụ đề đã burn vào hình; chỉ upload `subtitles_vi.srt` làm phụ đề rời nếu cần, và xem preview để tránh hai lớp phụ đề chồng nhau. Khai báo giọng tổng hợp trung thực nếu Studio hỏi. Bản en tạm dừng.

## Facebook Reels

Caption vi:

```text
Thiết kế URL Shortener trong 90 giây. Ví dụ minh hoạ: một link dài thành example.com/aB3dE9x, bên trong có hai việc chính là tạo mã và tra mã để chuyển hướng.

Ba cách sinh mã: ID tăng dần → base62, băm URL cắt 7 ký tự, hoặc chuỗi ngẫu nhiên có kiểm tra trùng (cách này là ý của mình). Mô phỏng 10.000.000 URL giả ra 15 URL trùng mã, không phải số liệu thật. 301 là chuyển hướng vĩnh viễn và có thể được cache dùng lại, 302 là tạm thời.

Theo mình, cần đếm lượt bấm thì chọn 302. Bạn sẽ sinh mã theo cách nào?

Nguồn hạng A: RFC 9110, HTTP Semantics https://www.rfc-editor.org/rfc/rfc9110.html
Nghiên cứu arXiv 2016 về token 5–6 ký tự: https://arxiv.org/abs/1604.02734

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#urlshortener #thietkehethong #backend #http #laptrinh
```

Bật công cụ khai báo AI khi đăng. Bản en tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Bạn sẽ sinh mã rút gọn theo cách nào: ID tăng dần, băm, hay chuỗi ngẫu nhiên? Và vì sao?** (nhắc người xem không cần nêu tên công ty hay dữ liệu nội bộ).

Nội dung ghim:

> Tóm tắt (ví dụ minh hoạ với example.com): rút gọn link có hai việc chính, tạo mã và tra mã rồi redirect. Ba cách sinh mã: ID tăng dần → base62 (không trùng vì ID duy nhất, nhưng phát ID khi có nhiều server khó), băm URL cắt 7 ký tự (có thể trùng; mô phỏng 10.000.000 URL giả của mình ra 15 URL trùng mã, không phải số liệu thật), và chuỗi ngẫu nhiên có kiểm tra trùng (ý của mình). 301 là vĩnh viễn và có thể được cache dùng lại, 302 là tạm thời (S1, S2); theo mình, cần đếm lượt bấm thì chọn 302. Cache theo kiểu cache-aside (S8). Một nghiên cứu arXiv 2016 cho thấy token 5–6 ký tự quét được bằng brute-force (S5), nên link riêng tư vẫn cần kiểm soát truy cập (S6). Nguồn: S1 https://www.rfc-editor.org/rfc/rfc9110.html ; S2 https://www.rfc-editor.org/rfc/rfc9111.txt ; S3 https://www.rfc-editor.org/rfc/rfc3986.txt ; S5 https://arxiv.org/abs/1604.02734 ; S6 https://cheatsheetseries.owasp.org/cheatsheets/Insecure_Direct_Object_Reference_Prevention_Cheat_Sheet.html ; S7 https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html ; S8 https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside ; S4 (bài mẫu phỏng vấn, hạng B) https://bytebytego.com/courses/system-design-interview/design-a-url-shortener

Khi trả lời comment:
- Ai hỏi "dịch vụ X làm thế nào": không nêu tên, không bàn về dịch vụ thật. Video chỉ là ví dụ minh hoạ với `example.com`.
- Ai hỏi "7 ký tự có phải chuẩn không": không, 7 ký tự là lựa chọn của bài mẫu (S4); chỉ cần biết 62^7 ≈ 3,5 nghìn tỉ mã.
- Ai hỏi "15 trùng là số thật à": không, đó là mô phỏng với URL giả (SHA-256 lấy dư mod 62^7, seed 2026), không ngoại suy ra dịch vụ thật.
- Ai hỏi "trình duyệt nào cache 301": video không nêu hành vi của trình duyệt cụ thể; RFC 9110 chỉ nói 301 là heuristically cacheable. Không bịa.
- Ai hỏi 307/308, sharding, consistent hashing, CDN, rate limiting: ngoài phạm vi video, "để dành cho tập sau".
- Ai hỏi "link riêng tư dùng mã ngắn có an toàn không": chỉ ở mức khái niệm, S5 cho thấy token 5–6 ký tự quét được, nên cần kiểm soát truy cập (S6); không hướng dẫn cách quét, không đưa công cụ hay quy trình.
- Ai hỏi "base62 có phải mã hoá không": không, base62 chỉ là cách biểu diễn số bằng 62 ký tự, không phải bảo mật.
- Ai hỏi "cách ba có tốt nhất không": đó là ý của mình, không có trong đoạn nguồn đã đọc; mỗi cách đều có đánh đổi.
- Nếu người xem kể sự cố thật: không trích tên khách hàng, tên công ty hay dữ liệu nội bộ.

## Gợi ý tập tiếp theo

- **Lên lịch xoay vòng (§9 của backlog):** SYS đăng thứ 3, nên video kế tiếp theo lịch là tập **SEC** (thứ 4). Tập SEC cụ thể do người điều phối chọn theo thứ tự backlog (publisher-prep chưa kiểm tập SEC nào đã làm xong).
- **Tập kế tiếp cùng series SYS:** **"Thiết kế hệ thống chat realtime"** (nội bộ: SYS-22; WebSocket, presence và message delivery), dự kiến thứ 3 tuần sau; chưa kiểm đã làm chưa. Không hứa ngày phát hành.
- Có thể dẫn về sau (không hứa ngày): **"Vì sao hệ thống cần Cache?"** (SYS-05) và **"Cache có thể khiến dữ liệu sai?"** (SYS-06) cho người hỏi về cache và xoá cache; **"Hash Map tìm dữ liệu O(1) bằng cách nào?"** (ALG-05) và **"Vì sao Hash Table có thể chậm thành O(n)?"** (ALG-27) cho người hỏi về hash và trùng mã.

## Việc con người làm trước khi đăng

1. Nghe hết checklist ở trên. Ưu tiên: **0–8,7 s "example.com"** (hook), rồi "URL" (5 lần), "server", "cache" (nghe có thành "cát" không), "301/302" (phân biệt rõ), "brute-force", "token", "nghìn tỉ" (ASR nghe "tiền"), "link". Nếu có lỗi thì tạo lại nhịp đó, render lại và QA lại.
2. Chốt hoặc cập nhật `pronunciation.tsv` (10 mục còn `ear?`: example.com/aB3dE9x, URL, ID, HTTP, base62, server, redirect, cache, token, brute-force).
3. Xem preview trên ba app: 24 fps sau khi nền tảng mã hoá lại; nút UI bên phải; phụ đề (đáy tới y=1440) và safe zone; xem crop ảnh bìa.
4. Quyết các minor còn mở của QA lần 2 (không chặn): **M1** phụ đề "62 mũ 7" sớm ≈1 s ở 19,04 s so với nhãn `62^7 =` (≈20,15 s); **M2a** ô `h` chạm ô `g` 1 khung ở 19,2 s; **M2b** dòng `Nghiên cứu 2016: token 5–6` đứng một mình ≈1,5 s ở 67–68,8 s; **M2c** bộ đếm giả B7 lệch tâm ≈14 px ở 58 s (biểu tượng trang trí).
5. Chọn bìa: `poster.jpg` (giây 39,9) đã được đọc, khung sạch và mang nhãn "mô phỏng"; chọn giữ hoặc đổi sau khi xem crop từng nền tảng.
6. Bật nhãn AI: Facebook Reels bật, TikTok bật AI-generated, YouTube trả lời trung thực nếu Studio hỏi. Giữ nguyên dòng chân mô tả, cụm "Ví dụ minh hoạ" và ít nhất link S1 trên mỗi caption.
7. Mở lại S1, S2, S3, S5, S6, S7, S8, S4 trước khi dán (publisher-prep chưa kiểm link). Đối chiếu caption với mục "Bám fact-check": gắn "mô phỏng" cho 15 trùng mã, không đưa tên dịch vụ/công ty, không coi cách ba và "chọn 302" là chuẩn, S5 chỉ ghi "arXiv 2016".
8. Xác nhận giấy phép VieNeu-TTS (mục mở dự án; hiện chỉ dựa trên xác nhận ngày 2026-11-27).
9. Chọn lịch đăng (SYS vào thứ 3). Con người tự đăng. Đăng xong mới ghi URL vào `status.yaml` và chuyển stage (chỉ chuyển `publish-ready` sau khi nghe xong). Agent không publish.
