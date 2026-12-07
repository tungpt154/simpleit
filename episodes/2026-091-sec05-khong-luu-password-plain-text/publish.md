# Publish — 2026-091-sec05-khong-luu-password-plain-text

> Agent chỉ chuẩn bị. Con người nghe, kiểm tra và tự đăng; `published` trong `status.yaml` để trống. Chỉ có bản vi, bản en đang tạm dừng.

## Điều kiện đầu vào

- Fact-check: **passed** theo `status.yaml`. Vòng gốc kiểm script v1.0 (0 blocker, 0 major, 5 minor M1–M5); cả năm đã áp dụng, script lên v1.1. Sau đó có **Delta chữ trên hình** (bảng T01–T38 của storyboard, 2026-12-07): passed, 0 blocker, 0 major, 4 minor (nhãn nguồn T25; lưới chấm 5b/5c, đã bỏ ở bước dựng; dòng T34 còn trong script cũ, nay đã đồng bộ; ghi chú nhãn nhịp 1 cho frame chớp). Các cụm đã **cắt khỏi VO** để vừa thời lượng: "và chặn bảng tra dựng sẵn" (nhịp 6), "vì kẻ tấn công vẫn có thể đoán" và cả câu "Hash tốt cũng không cứu được password quá yếu" (nhịp 8). Dòng "Hash tốt không cứu được password yếu" (T34) cũng **không có trên hình**.
- QA: `status.yaml` ghi **passed**, dựa trên **QA delta** (2026-12-07) ở cuối `qa.md`, sau khi motion-producer sửa MAJ-1 (mũi tên đè nhãn `site B`), MAJ-2 (nhãn lệch tâm), MIN-2, MIN-3, MIN-4, MIN-6, MIN-8, faststart, và thêm `Follow`, `video` vào `pronunciation.tsv`. Lưu ý: phần đầu `qa.md` vẫn ghi kết luận vòng 1 là **FAILED** (0 blocker, 2 major, 9 minor). Số đo và kết luận hiện hành chỉ lấy từ mục "QA delta". Số đo vòng 1 (nền (22,24,24), moov ở cuối file, tâm chữ lệch 572–578 px) **không dùng** trong tài liệu này.
- **Phát âm tiếng Anh vẫn mở, ngoài gate, và BẮT BUỘC có người nghe trước khi đăng.** `pronunciation.tsv` của tập có 25 dòng thuật ngữ, **tất cả còn `ear?`**. QA agent không nghe được âm thanh; ASR (Whisper) nghe không ổn định ở đoạn ngắn và từ viết tắt (NIST, salt, FIPS, PBKDF2, scrypt đều có dấu hiệu sai), nên **không thay cho nghe bằng tai**.
- `stage` giữ nguyên **`production`**. **Không chuyển `publish-ready`** cho đến khi người nghe xong danh sách bên dưới và ghi kết quả vào cột `status` của `pronunciation.tsv`. Tài liệu này chỉ chuẩn bị nội dung, không phải xác nhận được phép đăng.
- Mốc thời gian nhịp lấy theo `assets/audio/vo.vi/vo.json` hiện hành (giọng Hải Đăng, gap 0,3 s, tổng 84,63 s; phim 85,20 s theo qa.md). `vo.json` chỉ có mốc theo **nhịp**; mốc từng thuật ngữ bên dưới lấy từ bảng "Phát âm tiếng Anh" và mục "Bắt buộc người nghe" của `qa.md` (cắt cửa sổ ASR theo `words.json`, lệch vài trăm ms), người nghe canh dư ±0,5 s. Cột "planned" của script (0–9, 9–17 ...) là ước lượng cũ, không dùng.

| Nhịp | Bắt đầu (s) | Dài (s) | Nội dung chính |
|---|---|---|---|
| 1 | 0,00 | 8,88 | alice, bob cùng password giả định; DB plain text, ai đọc được thì thấy ngay |
| 2 | 9,18 | 6,16 | OWASP "không bao giờ nên lưu plain text"; NIST "salted và hashed" |
| 3 | 15,64 | 7,04 | NIST nhắc: password lộ ở site này bị thử ở site khác, dùng password khác nhau |
| 4 | 22,98 | 8,16 | lưu hash, một chiều; đăng nhập hash rồi so |
| 5 | 31,44 | 8,96 | SHA-256 thuần không hợp; cần hàm hash chậm |
| 6 | 40,70 | 13,68 | salt: ngẫu nhiên, riêng từng password, lưu cùng hash; bảng alice/bob |
| 7 | 54,68 | 18,19 | thứ tự theo OWASP (đọc 2026-12-07); demo dùng PBKDF2 vì có sẵn trong Python |
| (lặng 1) | 54,108–54,650 | 0,54 | theo qa.md (silencedetect −45 dB) |
| (lặng 2) | 72,782–73,200 | 0,42 | theo qa.md |
| 8 | 73,17 | 3,04 | "Theo mình, đừng tự chế" (OPINION) |
| 9 | 76,51 | 4,72 | chốt: không plain text; hash chậm, salt riêng |
| 10 (outro) | 81,83 | 2,80 | "Follow kênh…" |

Khoảng lặng cuối 84,968–85,2 s là bình thường. Hình cắt tại `mốc đầu nhịp − 0,15 s`, kèm chớp xám chuyển cảnh (11 lần, đo ở 9,04; 12,33; 15,50; 22,83; 31,29; 40,58; 54,54; 63,50; 73,04; 76,38; 81,54 s theo qa.md vòng 1; QA delta ghi chấp nhận, vẫn 11 lần).

## DANH SÁCH NGHE BẮT BUỘC (ưu tiên cao nhất, theo yêu cầu của người dùng: phát âm tiếng Anh chuẩn)

Nghe **liền toàn bộ 0–85 s có tiếng** (tai nghe và loa ngoài), rồi xem lại một lượt tắt tiếng. Với từng thuật ngữ, câu hỏi là: có nghe ra **âm tiếng Anh đúng** không, không phải phiên âm kiểu Việt, không thừa/thiếu âm, không bị nuốt hay lẫn từ. Thứ tự dưới đây theo qa.md (mục "Bắt buộc người nghe") rồi bổ sung từ `pronunciation.tsv`.

| Ưu tiên | Thuật ngữ (cột `tts` trong lời đọc) | Mốc (s) | Âm đúng cần nghe | ASR (Whisper en / Việt) nghe ra theo qa.md | Ghi nhận khi nghe |
|---|---|---|---|---|---|
| 1 | **NIST** (`NIST`; nhịp 2 và nhịp 3, cả phụ đề) | ≈ 13,0 và ≈ 16,0 | "nist" (một âm tiết, vần "ist"), **không** có âm thừa phía trước ("ni-ist", "nơi ist") | en: "No, he has to eat", "No IST", "S.E.S.T."; vo.json: "nơi ist" (nhịp 2), "nối ist" (nhịp 3). Dấu hiệu thêm âm trước "ist". Thử `nist` / `N I S T` nếu sai | [ ] |
| 2 | **salt** (`sawlt`; nhịp 6 và nhịp 9) | ≈ 41,4; 46,7; 48,8; 52,7 (nhịp 6, bốn lần); ≈ 79,6 (nhịp 9) | "sawlt" (âm "o" tròn môi như "salt" tiếng Anh, kết thúc bằng "t"), **không** thành "salty" (thừa âm "-ty"), không thành "sorted"/"sort" | en: "salty" ở **4/4** cửa sổ; vo.json: "salty" 4 lần ở nhịp 6, "so thi" ở nhịp 9. `tsv`: nếu sai thử `sorlt` | [ ] |
| 2b | **salted** (`salted`; nhịp 2) | ≈ 14,6 | "sawl-tid" (salted), không thành "sorted" | en: "salted for hash" (1 lần đúng); vo.json: "sorted"; nhịp 2 | [ ] |
| 3 | **FIPS** (`fipps`; nhịp 7, "PBKDF2 khi cần FIPS") | ≈ 62,6 | "fips" (rhyme với "lips"), một âm tiết, không đánh vần F-I-P-S | en: "Epyx", "HiKiKan Fx"; vo.json: "fx". Không nghe ra "fips" | [ ] |
| 4 | **PBKDF2** (`P, B, K, D, F, 2`; nhịp 7, ba lần) | ≈ 60,6; 64,0; 70,7 | đánh vần rời "P, B, K, D, F", rồi số 2 đọc **"two"** (tiếng Anh). Kiểm: chữ **P** đầu không nghe thành F/V; số 2 không thành "hai"; không dính liền | en: "FBK-DF2", "VBK-DF", "pbk df-2" (chữ P nghe như F/V). `tsv`: biến thể 'hai' nghe ra "high-end" (FAIL), 'two' ở carrier khác FAIL | [ ] |
| 5 | **scrypt** (`ess crypt`; nhịp 7) | ≈ 58,6; 59,4 | "ess crypt" (s + crypt), phân biệt được với **"script"** | en: "script" (2 lần), "be creeped". vo.json: "sgrip" | [ ] |
| 6 | **plain text** (nhịp 1, 2, 9; cũng có trên tiêu đề và phụ đề) | nhịp 1 ≈ 4,9 (cụm "lưu plain text"); nhịp 2 ≈ 12,2; nhịp 9 ≈ 78,0 | "plein tekst", hai từ liền nhịp, rõ âm "n" cuối "plain" khi nối với "text". Nghe kỹ chỗ "lưu plain" (nhịp 1, vo.json từng nghe "upland") | en: "plaintext" (nhịp 2), "looping text", "playing Dex", "loop line text"; vo.json nhịp 1 "upland" | [ ] |
| 7 | **OWASP** (`oh wasp`; nhịp 2 và nhịp 7, "Theo trang OWASP hiện hành") | ≈ 9,3; ≈ 55,2 | "ô-wasp" (oh + wasp), đọc như một từ tiếng Anh, không đánh vần từng chữ | en: "OWASP.com" (1/4), "Oh what's this all?", "or what's bizarre", "Hey, OWASP"; vo.json: "owasp" (khớp) | [ ] |
| 8 | **Argon2id** (`Argon two ID`; nhịp 7, hai lần) | ≈ 57,0; 68,8 | "Argon two I-D" (Argon + two + I D) | en: "Argon2id", "Argon 2 ID" (đúng); "Agam to ID", "add them to ID" | [ ] |
| 9 | **bcrypt** (`be crypt`; nhịp 7) | ≈ 59,9 | "bee crypt" / "be crypt" (b + crypt) | en: "bcrypt for the old system" (đúng ở cửa sổ ±0,3 s); cửa sổ ±0: "decrypt"; vo.json: "bgrip" | [ ] |
| 10 | **Python** (nhịp 7, "thư viện chuẩn của Python") | ≈ 67,7 | "Pai-thần" tiếng Anh | en: không bắt được (rỗng) | [ ] |
| 11 | **SHA-256** (`S H A hai trăm năm mươi sáu`; nhịp 5) | ≈ 32,6–34,1 | "S H A" rồi **"hai trăm năm mươi sáu"** tiếng Việt (dự án chủ ý chuyển số; đây là kiểu đọc `tsv`, không phải lỗi) | en: "SHA256", "as fast as the SHA-256" | [ ] |
| 12 | **hash / hashed** (nhịp 2, 4, 5, 6, 9) | ≈ 24,0; 79,0 ... | "hash" (ä-sh), không thành "hat/hast"/"hashtag" | en: "Do you hash?", "hashtag", "Liu has had" | [ ] |
| 13 | **alice, bob** (nhịp 1, 6) | ≈ 1,4 và ≈ 1,9 | "Alice" (ơ-lịs), "Bob" | en: "Alistair"/"Alice", "Ba-bop"/"Bob" | [ ] |
| 14 | Còn lại: **password, database, user, site, demo, framework, legacy (chỉ trên hình), Follow, video** | nhiều; outro 81,83–84,63 | âm tiếng Anh bình thường, không phiên âm Việt | en: "password", "new database", "Hi user", "a framework", "Demo using PBKDF2", "Follow", "new videos" | [ ] |

Ghi chú bắt buộc về danh sách trên:

- **ASR không thay cho nghe.** Mọi dòng "ASR nghe ra" chỉ để xếp thứ tự ưu tiên. ASR báo FAIL có thể là nhiễu của cửa sổ ngắn (Whisper hay bịa "Thank you for watching"), ASR báo PASS cũng chưa chứng minh tai nghe đúng. **qa.md kết luận: chưa đủ bằng chứng để nói "đọc đúng" ở bất kỳ thuật ngữ khó nào.** Năm điểm cần nghe kỹ nhất theo qa.md: **NIST, salt/salted, FIPS, PBKDF2 (chữ P), scrypt**.
- **Nhịp 7 dày thuật ngữ** (54,68–72,87 s, dài 18,19 s, lời đọc liền): có ngắt câu tự nhiên không ("Theo trang OWASP hiện hành, ưu tiên Argon2id. Không có thì scrypt. bcrypt cho hệ thống cũ, PBKDF2 khi cần FIPS."), có bị gấp/nuốt âm ở chuỗi Argon2id, scrypt, bcrypt, PBKDF2, FIPS không. Nghe cả nhịp, không chỉ từng từ. Số 18,2 s là độ dài nhịp, không phải mốc.
- **Nhạc có át lời không** (ưu tiên ngang mục 1): bed contrabass/cello trầm, ostinato pizzicato ở nhịp 7, nốt vibraphone khi ✓ vào (≈ 14,4; 30,5; 38,9; 78,7–81,5 s), click khi thanh dấu hiệu nhảy ở nhịp 7. Theo qa.md (đo, chưa nghe): trong dải 200–1000 Hz (băng giọng) bed thấp hơn lời ≈ 11 dB ở khoảng nghỉ 0,3 s giữa nhịp; dưới 200 Hz chỉ cách lời ≈ 4 dB (loa điện thoại cắt phần này). Đó là số đo, **không** thay cho tai người; đặc biệt nghe trên loa điện thoại.
- **Hai khoảng lặng thật** 54,108–54,650 s (mức −87 dB trong 54,15–54,60 s) và 72,782–73,200 s có tự nhiên không, có giống lỗi mất tiếng không.
- **Nhịp 8 rất ngắn (3,04 s lời):** chỉ còn "Theo mình, đừng tự chế: dùng thư viện hay framework có sẵn." Nghe đủ chữ, **không có** câu "Hash tốt cũng không cứu được password quá yếu" (đã cắt).
- **Nhịp 3 đúng nguyên văn v1.1:** "...nên dùng password khác nhau cho từng dịch vụ rất quan trọng." **Nhịp 7 đúng M3:** "Demo dùng PBKDF2 vì nó có sẵn trong thư viện chuẩn của Python, còn Argon2id thì không. Không phải vì PBKDF2 tốt nhất." Nhịp 6 **không** còn "và chặn bảng tra dựng sẵn".
- **Outro từ 81,83 s:** đúng nguyên văn "Follow kênh và ấn thích để không bỏ lỡ video mới!", không có tiếng thừa. Nhãn trên hình "Giọng đọc tạo bằng TTS (AI)" hiện ở cảnh cuối.
- **Xem tắt tiếng:** frame đầu thấy đủ tiêu đề `Vì sao không lưu / password plain text?`, thẻ `Ví dụ giả định`, khung `DB plain text` với alice/bob. `Summer2026!` chỉ xuất hiện ở nhịp 1 (0–9,0 s) và luôn đi kèm thẻ `Ví dụ giả định` (QA delta: 217/217 frame).

**Nếu nghe sai (một thuật ngữ nghe ra âm khác, thừa/thiếu âm, nuốt chữ, hoặc rõ ràng là phiên âm kiểu Việt):**

1. Ghi lại thuật ngữ, mốc giây và nghe ra gì vào cột `note` của `pronunciation.tsv`; đổi `status` từ `ear?` sang `fail` cho dòng đó.
2. Đổi biến thể ở cột `tts` của dòng đó (ví dụ NIST: `nist` hoặc `N I S T`; salt: `sorlt`; PBKDF2 hoặc FIPS: đổi cách tách chữ cái; xem `series/tech-shorts/style.md`, mục "Phát âm tiếng Anh của thuật ngữ"; chỉ dùng phiên âm Việt khi mọi biến thể tiếng Anh đều FAIL). Thử bằng `scripts/tts/tts.sh scripts/tts/en_check.py "<TỪ>=<biến thể 1>|<biến thể 2>"` để chọn ứng viên, rồi **nghe lại** ứng viên đó.
3. Tạo lại **chỉ nhịp liên quan** (NIST: nhịp 2 và 3; salt/salted: nhịp 2, 6, 9; FIPS, PBKDF2, scrypt, bcrypt, Argon2id, OWASP, Python: nhịp 7; plain text: nhịp 1, 2, 9; SHA-256: nhịp 5), tạo lại `vo.json`, chạy lại `align.py` để có `words.json`, **dựng lại mọi mốc con** (vì đổi một nhịp là đổi mốc các nhịp sau), render lại, đo lại tâm x=540 và loudness, rồi **QA lại (delta)**. Không sửa phụ đề cho khớp một lời đọc sai, và **không cắt thuật ngữ khỏi lời**.
4. Sau khi nghe đạt: ghi `ok` vào cột `status` của từng dòng, rồi mới chuyển `stage` sang `publish-ready`.

## Thông tin chung

- **Nội bộ (không đưa lên caption):** mã tập SEC-05, tập 5/30 của series SEC, đồng thời là tập 91 trong thư mục episode (chuỗi 210 tập công nghệ). Pillar An ninh mạng & bảo mật, công cụ Lemo-Opuscar, style `visual-investigation` (hồ sơ điều tra, tài liệu/dữ liệu/bản vẽ). Khái niệm: nếu database lưu plain text thì ai đọc được database hay bản sao của nó thấy password dùng được ngay; OWASP: không bao giờ nên lưu plain text; NIST SP 800-63B-4: password phải được salted và hashed; password lộ ở một site có thể bị thử ở site khác; hash một chiều, đăng nhập là hash lại rồi so; hash nhanh như SHA-256 thuần không hợp, cần hàm hash chậm; salt ngẫu nhiên, riêng từng password, không bí mật, lưu cùng hash; thứ tự theo trang OWASP (đọc 2026-12-07): Argon2id, scrypt, bcrypt (hệ thống cũ), PBKDF2 (khi cần FIPS); demo dùng PBKDF2 vì có sẵn trong thư viện chuẩn của Python còn Argon2id thì không, **không phải vì PBKDF2 tốt nhất**. Demo là DB giả trong bộ nhớ, không có thời gian đo hay benchmark.
- **File:** `exports/sec05-khong-luu-password-plain-text.vi.mp4`. Số đo **theo `qa.md` (QA delta, bản render mới 2026-12-07)**: 1080×1920, yuv420p, H.264 + AAC-LC 48 kHz stereo, **24 fps** (2044 frame), 85,20 s (video 85,167 s); −14,1 LUFS, LRA 2,1 LU, true peak −2,2 dBTP (đạt docs/04 ≤ −1 dBTP và mức riêng −1,5); `moov` ở byte 36 (faststart). Kích thước 3.474.971 byte là của bản vòng 1 (qa.md), **không** lấy cho bản mới; publisher-prep không có shell nên **chưa đo lại, chưa lấy md5**. Tên file không theo quy ước `<id>.<lang>.<platform|all>.mp4` của docs/04 (không ảnh hưởng việc đăng).
- **SRT:** `exports/subtitles_vi.srt`, 37 cue (theo qa.md, khớp `vo.json` từng ký tự, có câu outro), mỗi cue ≤ 2 dòng, dòng dài nhất 30 ký tự. Phụ đề đã burn vào hình. Số viết bằng chữ số (`SHA-256`, `PBKDF2`, `Argon2id`) như trên hình; ngày `2026-12-07` chỉ ở trên hình.
- **Giọng:** VieNeu v3 Turbo, Hải Đăng, chạy local. Giấy phép: xem "Việc chủ kênh quyết". Font Noto Sans, IBM Plex Mono, Source Serif 4 Italic (SIL OFL 1.1), nhạc mẫu CC0 (Lemo-Opuscar), foley tự tạo: `assets/LICENSES.md`.
- **Ảnh bìa:** `exports/poster.jpg`, 1080×1920, nền (11,12,14) theo qa.md. **Mốc giây của frame poster chưa được ghi** trong qa.md; storyboard đề xuất khung ≈ 8,4 s (nhịp 1b: tiêu đề + thẻ `Ví dụ giả định` + bảng + vòng khoanh). Nếu chọn frame khác: frame nào có `Summer2026!` (chỉ ở 0–9,0 s) **phải** có thẻ `Ví dụ giả định`; không chọn frame chớp chuyển cảnh (9,04–9,2 s), không dùng khung outro. Xem lại crop từng nền tảng vì phụ đề nằm ở y 1332–1429.
- **Nhãn AI (giọng TTS)** theo `series/tech-shorts/publish-notes.md` và docs/04:
  - Facebook Reels: **bật** công cụ khai báo AI (giọng TTS thuộc diện "realistic-sounding audio that was digitally created or altered").
  - TikTok: **bật** nhãn AI-generated (chưa xác minh điều kiện bắt buộc; lựa chọn an toàn).
  - YouTube Shorts: không bắt buộc với hoạt hình đồ hoạ theo tiêu chí hiện tại; vẫn giữ dòng TTS trong mô tả và trả lời trung thực nếu Studio hỏi về giọng tổng hợp.
  - Trên hình đã có nhãn "Giọng đọc tạo bằng TTS (AI)" ở cảnh cuối. Chính sách nền tảng đổi thường xuyên; kiểm lại giao diện lúc đăng, publisher-prep không xác minh lại chính sách.
- **Lịch đăng:** con người chọn, giờ Việt Nam. Theo lịch xoay vòng (§9 của backlog), SEC đăng vào **thứ 4**. Agent không lên lịch, không đăng.
- **Thứ tự phát hành:** không có phụ thuộc cứng. Video không nhắc "tập trước" hay "tập sau". Theo series, SEC-04 (Authentication khác Authorization) đứng trước và SEC-06 (Hashing và Encryption) đứng sau; nên giữ thứ tự nếu cả ba đã sẵn sàng, nhưng đăng thứ tự khác vẫn đúng nội dung. Không hứa ngày.
- **Chân mô tả bắt buộc**, nguyên văn trên cả ba nền tảng (không biến thể). Đây không phải tập EXP nên không thêm dòng "tình huống giả định" của EXP; không dùng dòng "làng hư cấu".

```text
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- **Khi phải cắt vì giới hạn ký tự** (giới hạn từng nền tảng chưa xác minh, theo docs/04): cắt đoạn diễn giải và nguồn phụ trước. Luôn giữ **ít nhất một link hạng A (S1, OWASP Password Storage Cheat Sheet)** và dòng chân mô tả. Nguồn đầy đủ để ở mô tả YouTube và comment ghim.
- **Hashtag:** 5 thẻ (TikTok, Facebook), 6 thẻ với YouTube; không dấu, chữ thường; riêng `#Shorts` viết hoa (chỉ YouTube). Chưa có hashtag kênh, không tự đặt, không có thẻ mã tập. Bộ thẻ dùng (lấy từ nháp storyboard): `#baomat #password #hash #python #laptrinh`.
- **Quy tắc nội dung bảo mật (bắt buộc cho caption):** khung phòng thủ và giáo dục; **không** viết `Summer2026!` hay chuỗi hex salt/hash vào caption/comment; không số liệu crack/benchmark/tốc độ, không % người dùng tái sử dụng password, không vụ rò rỉ có thật hay tên công ty; không hướng dẫn dò/crack password.
- **Số và tên:** tập không có số liệu thật, tên công ty/sản phẩm, CVE, thống kê hay thứ hạng nào. `alice`, `bob`, `Summer2026!` là **ví dụ giả định**; hex trên hình là một lần chạy thật của demo (Python 3.9.6) trên dữ liệu giả. Tên dùng được: password, plain text, hash, salt, OWASP, NIST SP 800-63B-4, MITRE CWE-256, Argon2id, scrypt, bcrypt, PBKDF2, SHA-256, FIPS, Python.

### Nguồn

ID và URL lấy từ `research/sources.md` của tập này (sources.md ghi các trang đã mở ngày 2026-12-07). Publisher-prep không có công cụ web nên **chưa kiểm link** ở lượt này; người đăng mở lại trước khi dán.

| ID | Hạng | Nguồn / URL | Hỗ trợ |
|---|---|---|---|
| S1 | A | OWASP Cheat Sheet Series, Password Storage Cheat Sheet — https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html | "Passwords should never be stored in plain text"; hash chậm; salt riêng từng password, hai user cùng password cho hash khác nhau; SHA-256 "not suitable" vì cho đoán nhanh nhiều lần; hash một chiều ("impossible to decrypt"); thứ tự Argon2id, scrypt, bcrypt (legacy), PBKDF2 khi cần FIPS-140 (đọc 2026-12-07); "built-in functionality" trong framework. Trang không ghi ngày/phiên bản |
| S2 | A | NIST SP 800-63B-4 — https://pages.nist.gov/800-63-4/sp800-63b.html | "Passwords SHALL be salted and hashed using a suitable password hashing scheme"; lưu cả salt và hash; mục Usability: dùng password khác nhau để tránh "password stuffing". **Không** nêu tên Argon2/bcrypt/scrypt; **không** viết thẳng "không lưu plain text" ở đoạn đã đọc |
| S3 | A | MITRE CWE-256: Plaintext Storage of a Password — https://cwe.mitre.org/data/definitions/256.html | định nghĩa lưu password dạng plaintext; "Consider storing cryptographic hashes of passwords as an alternative" |
| S5 | A | Python docs, hashlib — https://docs.python.org/3/library/hashlib.html | "must be tunable, slow, and include a salt"; chữ ký `pbkdf2_hmac`; có `pbkdf2_hmac` và `scrypt`, không nhắc Argon2 |
| S9 | A (tự chạy) | `research/code/demo.py`, `output.txt` mục 3.9.6 (Python 3.9.6, LibreSSL 2.8.3) | DB plain text hiện nguyên văn; DB salt + PBKDF2-HMAC-SHA256 hiện salt/hash; alice và bob cùng password, salt khác nên hash khác. Không có URL |

Caption dùng S1 (bắt buộc), thêm S2 nếu còn chỗ; mô tả YouTube thêm S3 và S5. Không dùng S4, S6, S7, S8 (có trong `sources.md` nhưng video không dựa vào) và không dùng nguồn nào ngoài bảng này.

### Bám fact-check

- **Giữ hedge của script, không nói tuyệt đối.** Không viết "luôn", "chắc chắn", "mọi", "tuyệt đối", "không thể bị đoán/bẻ", "an toàn tuyệt đối", "bị hack là hết". Chỉ viết đúng ý video: hash một chiều, không giải ngược ra password.
- **Tham số và thứ tự thuật toán chỉ "theo OWASP, đọc 2026-12-07".** Viết "theo trang OWASP hiện hành (đọc 2026-12-07)", vì khuyến nghị này đổi theo thời gian. Không đưa các con số tham số (số lần lặp, bộ nhớ, work factor) vào caption; số 600,000 chỉ ở chân khung code trên hình kèm ngày đọc. Không viết "bcrypt đã lỗi thời", chỉ "cho hệ thống cũ" (legacy).
- **NIST chỉ "salted and hashed".** Viết "NIST SP 800-63B-4 yêu cầu lưu dạng salted và hashed". **Không** gán Argon2/bcrypt/scrypt/PBKDF2 hay "không lưu plain text" cho NIST; câu "không bao giờ nên lưu plain text" gán cho OWASP (S1).
- **Lý do demo dùng PBKDF2:** "vì có sẵn trong thư viện chuẩn của Python, còn Argon2id thì không; **không phải vì PBKDF2 tốt nhất**". Không viết "PBKDF2 là lựa chọn tốt nhất/khuyến nghị nhất", không viết "Python không hỗ trợ Argon2id" tuyệt đối ngoài đúng ý "thư viện chuẩn" (S5). Không nói scrypt là lý do (stdlib có `hashlib.scrypt` trên nhiều bản build; bản 3.9.6/LibreSSL của máy làm demo không có, ghi ở S9).
- **Không số liệu crack/benchmark/%.** Không viết "SHA-256 thử được bao nhiêu tỉ lần/giây", "crack trong N giờ", "bao nhiêu % người dùng dùng lại password", thời gian hash mỗi lần (`sources.md` đã bỏ hết). Chỉ viết định tính theo S1: hash nhanh cho phép đoán thật nhiều lần trong thời gian ngắn.
- **Không vụ rò rỉ thật.** Không nêu tên công ty, số tài khoản bị lộ, năm, vụ cụ thể. Không viết "log" bị lộ password (không có nguồn); chỉ "ai đọc được database hay bản sao của nó".
- **KHÔNG viết "Hash tốt không cứu được password yếu"** (và các biến thể như "hash tốt cũng không cứu được password quá yếu", "kẻ tấn công vẫn có thể đoán"). Câu này đã bị **cắt khỏi VO và khỏi hình** (fact-check mục "Đã áp dụng", storyboard T34 BỎ); caption không được nói điều video không có.
- **Salt:** "ngẫu nhiên, riêng cho từng password, không phải bí mật, lưu cùng hash; lúc đăng nhập lấy salt đã lưu để hash lại". Vế "chặn bảng tra dựng sẵn" đã cắt khỏi VO nên **không** đưa vào caption như điều video nói. Không viết "salt đủ để an toàn" hay "SHA-256 + salt là đủ".
- **Luồng đăng nhập là đơn giản hoá** (nhãn `(đơn giản hoá, chi tiết salt ở bước sau)` trên hình); không viết "hệ thống hash lại là xong, không cần gì thêm". Không nhắc `compare_digest`.
- **Dữ liệu giả định:** `alice`, `bob`, `Summer2026!` là ví dụ giả định; caption luôn nói rõ "ví dụ giả định" trong cùng đoạn khi nhắc hai user. Không dựng vụ việc thật.
- **Opinion:** duy nhất câu "Theo mình, đừng tự chế: dùng thư viện hay framework có sẵn" (nhịp 8, cả VO lẫn hình; nhãn OPINION). Mọi câu ý kiến thêm vào caption phải mở bằng "Theo mình". Không có EXPERIENCE. Phần giả định: alice, bob, `Summer2026!` (ASSUMPTION).

## TikTok

Caption vi:

```text
Ví dụ giả định: hai user alice và bob dùng chung một password. Nếu database lưu plain text, ai đọc được database hay bản sao của nó là thấy password dùng được ngay.

OWASP: không bao giờ nên lưu plain text. NIST SP 800-63B-4 yêu cầu lưu dạng salted và hashed. Hash nhanh như SHA-256 thuần không hợp; cần hàm hash chậm, kèm salt riêng cho từng password. Theo OWASP (đọc 2026-12-07): ưu tiên Argon2id, rồi scrypt, bcrypt cho hệ thống cũ, PBKDF2 khi cần FIPS. Demo dùng PBKDF2 vì có sẵn trong thư viện chuẩn của Python, không phải vì nó tốt nhất.

Theo mình, đừng tự chế: dùng thư viện hay framework có sẵn.

Nguồn hạng A: OWASP https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#baomat #password #hash #python #laptrinh
```

Bật nhãn AI-generated. Bản en tạm dừng.

## YouTube Shorts

Tiêu đề: **Vì sao không được lưu password dạng plain text?**

Biến thể: **Vì sao không lưu password dạng plain text? Hash chậm + salt (ví dụ giả định)**

Mô tả vi:

```text
Ví dụ giả định: hai user alice và bob dùng chung một password. Nếu database lưu plain text, ai đọc được database hay bản sao của nó là thấy password dùng được ngay. Đây là video giáo dục: alice, bob và password trong video là dữ liệu giả, demo chạy trên database giả trong bộ nhớ.

Hai nguồn nói gì: OWASP viết rằng password không bao giờ nên lưu dạng plain text. NIST SP 800-63B-4 yêu cầu password được salted và hashed. NIST cũng nhắc rằng password lộ ở một site có thể bị thử ở site khác, nên dùng password khác nhau cho từng dịch vụ rất quan trọng.

Cách đúng là lưu hash. Hash đi một chiều, không giải ngược ra password. Lúc đăng nhập, hệ thống hash password vừa nhập rồi so với hash đã lưu (đơn giản hoá, chi tiết salt ở bước sau).

Hash nhanh như SHA-256 thuần không hợp, vì cho phép kẻ tấn công đoán thật nhiều lần trong thời gian ngắn. Cần hàm hash password chậm có chủ đích, và có salt: giá trị ngẫu nhiên, riêng cho từng password. Trong demo, alice và bob cùng password nhưng salt khác nên hash khác. Salt không phải bí mật, nó được lưu cùng hash, và lúc đăng nhập hệ thống lấy salt đã lưu để hash lại.

Theo trang OWASP hiện hành (đọc 2026-12-07): ưu tiên Argon2id; không có thì scrypt; bcrypt cho hệ thống cũ; PBKDF2 khi cần FIPS. Demo dùng PBKDF2 vì nó có sẵn trong thư viện chuẩn của Python, còn Argon2id thì không. Không phải vì PBKDF2 tốt nhất.

Theo mình, đừng tự chế: dùng thư viện hay framework có sẵn.

Tóm lại: không lưu plain text. Lưu hash chậm, có salt riêng cho từng password.

Nguồn:
S1 — OWASP, Password Storage Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html
S2 — NIST SP 800-63B-4: https://pages.nist.gov/800-63-4/sp800-63b.html
S3 — MITRE CWE-256, Plaintext Storage of a Password: https://cwe.mitre.org/data/definitions/256.html
S5 — Python docs, hashlib: https://docs.python.org/3/library/hashlib.html
Kết quả demo chạy thật trên Python 3.9.6.

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#baomat #password #hash #python #laptrinh #Shorts
```

Ghi chú: mô tả có 4 nguồn (S1, S2, S3, S5); nếu YouTube cắt, bỏ S5 rồi S3 trước, bớt đoạn "Hai nguồn nói gì" và đoạn đơn giản hoá, giữ S1 (và S2 nếu còn chỗ) cùng dòng TTS. Tiêu đề chính 47 ký tự, biến thể khoảng 76 ký tự (cả hai dưới 100; theo đếm tay, đếm lại khi dán). Phụ đề đã burn vào hình; chỉ upload `subtitles_vi.srt` làm phụ đề rời nếu cần, và xem preview để tránh hai lớp phụ đề chồng nhau. Khai báo giọng tổng hợp trung thực nếu Studio hỏi. Bản en tạm dừng.

## Facebook Reels

Caption vi:

```text
Ví dụ giả định: hai user alice và bob dùng chung một password. Nếu database lưu plain text, ai đọc được database hay bản sao của nó là thấy password dùng được ngay.

OWASP: không bao giờ nên lưu plain text; NIST SP 800-63B-4 yêu cầu salted và hashed. Hash nhanh như SHA-256 thuần không hợp; cần hash chậm, có salt riêng cho từng password. Thứ tự thuật toán theo OWASP (đọc 2026-12-07): Argon2id, scrypt, bcrypt (hệ thống cũ), PBKDF2 (khi cần FIPS). Demo dùng PBKDF2 vì có sẵn trong thư viện chuẩn của Python, không phải vì nó tốt nhất.

Theo mình, đừng tự chế: dùng thư viện hay framework có sẵn.

Nguồn hạng A: OWASP https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html
NIST SP 800-63B-4: https://pages.nist.gov/800-63-4/sp800-63b.html

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#baomat #password #hash #python #laptrinh
```

Bật công cụ khai báo AI khi đăng. Bản en tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Hệ thống bạn đang làm lưu password bằng cách nào: tự viết hàm hash, hay dùng hàm hash password có sẵn của thư viện/framework? Bạn có biết nó đang dùng thuật toán nào không?**

Nội dung ghim:

> Tóm tắt (ví dụ giả định: alice, bob và password trong video là dữ liệu giả): nếu database lưu plain text thì ai đọc được database hay bản sao của nó thấy password dùng được ngay. OWASP: không bao giờ nên lưu plain text; NIST SP 800-63B-4 yêu cầu lưu dạng salted và hashed. Hash nhanh như SHA-256 thuần không hợp vì cho phép đoán thật nhiều lần trong thời gian ngắn; cần hash chậm có chủ đích, kèm salt ngẫu nhiên riêng cho từng password (salt không bí mật, lưu cùng hash). Theo OWASP (đọc 2026-12-07): Argon2id, scrypt, bcrypt cho hệ thống cũ, PBKDF2 khi cần FIPS; demo dùng PBKDF2 chỉ vì có sẵn trong thư viện chuẩn của Python, không phải vì nó tốt nhất. Nguồn A: S1 https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html ; S2 https://pages.nist.gov/800-63-4/sp800-63b.html ; S3 https://cwe.mitre.org/data/definitions/256.html ; S5 https://docs.python.org/3/library/hashlib.html

Khi trả lời comment:
- Giữ khung giáo dục và phòng thủ. Không hướng dẫn dò/crack password, không đưa công cụ hay từ điển, không đoán password của hệ thống thật. Nếu ai xin "cách crack hash này", nhắc video chỉ nói về cách lưu an toàn.
- Ai hỏi "SHA-256 nhanh thế thì crack mất bao lâu": video và nguồn đã duyệt không có số; chỉ trả lời định tính theo OWASP (S1): hash nhanh cho phép đoán thật nhiều lần trong thời gian ngắn. **Không đưa tốc độ, thời gian, benchmark.**
- Ai hỏi "bao nhiêu % người dùng dùng lại password": không có nguồn đã mở; chỉ nói theo NIST (S2) rằng password lộ ở một site có thể bị thử ở site khác ("password stuffing"), nên dùng password khác nhau cho từng dịch vụ rất quan trọng.
- Ai hỏi "NIST khuyên dùng Argon2/bcrypt/scrypt à": **không**; S2 chỉ nói "salted and hashed using a suitable password hashing scheme" và không nêu tên các thuật toán đó. Thứ tự Argon2id, scrypt, bcrypt, PBKDF2 là của OWASP (S1, đọc 2026-12-07) và có thể đổi.
- Ai hỏi "sao demo không dùng Argon2id/scrypt": Argon2id không có trong thư viện chuẩn của Python (S5); PBKDF2 có sẵn nên dùng cho demo, không phải vì tốt nhất. Về scrypt: `hashlib.scrypt` phụ thuộc bản build (bản 3.9.6/LibreSSL của máy làm demo không có; S9), nên không nói "Python không có scrypt".
- Ai hỏi pepper, bcrypt giới hạn 72 byte, tham số cụ thể (số lần lặp, bộ nhớ), độ dài salt: video không nói tới; trả lời "để dành cho tập sau" hoặc dẫn S1/S2. Không tự suy diễn con số.
- Ai hỏi "hash với mã hoá khác gì": video không so sánh; có tập riêng cùng series (xem "Gợi ý tập tiếp theo"). Không trả lời sâu ở đây.
- Không đưa thống kê, CVE, vụ rò rỉ có thật hay tên công ty.
- Nếu người xem kể sự cố thật: không trích tên khách hàng, tên công ty hay dữ liệu nội bộ.

## Gợi ý tập tiếp theo

- **Cùng series SEC (backlog, SEC-06):** **"Hashing và Encryption có giống nhau?"** (hash một chiều, mã hoá hai chiều; nối tiếp ý "hash đi một chiều" của tập này), dự kiến thứ 4 tuần sau. Thư mục tập: `episodes/2026-092-sec06-hashing-va-encryption-co-giong-nhau/` (hiện `status.yaml`: `fact_check: passed`, `qa: failed`, nên chưa sẵn sàng đăng; tiêu đề theo `publish.md` của tập đó khi có).
- **Tập đứng ngay trước trong series:** SEC-04 "Authentication khác Authorization thế nào?" (`episodes/2026-090-sec04-authentication-khac-authorization/`); nên đăng trước nếu đã sẵn sàng.
- **Lịch xoay vòng (§9):** SEC đăng thứ 4, video kế tiếp trong tuần là SWE ngày thứ 5; **tập SWE kế tiếp chưa đăng theo thứ tự backlog**. Người điều phối xác nhận tập SWE nào đã đăng; publisher-prep không có danh sách đã đăng nên không tự chọn.

## Việc chủ kênh quyết

1. **Cỡ chữ dưới docs/04 (MIN-5):** docs/04 yêu cầu nội dung ≥ 44 px, code ≥ 36 px. Theo qa.md: tiêu đề nhịp 1 64 px (đạt), code 36–40 px (đạt), phụ đề 40 px, khối sơ đồ nhịp 4 và nhãn thẻ ≈ 36 px, thẻ nguồn / "Rút gọn…" / "(đơn giản hoá…)" / chân khung code / `demo dùng` 30 px (nhỏ nhất). Mục mở đã biết của chuỗi (khung đối xứng 720 px); QA chỉ ghi minor và chờ chủ kênh duyệt tại đây. Chủ kênh quyết: chấp nhận cho tập này, hay yêu cầu motion-producer tăng cỡ chữ (có thể phải bớt chữ trên hình) rồi QA lại. Xem trên điện thoại thật.
2. **24 fps chưa thử nền tảng thật:** docs/04 ghi 24 fps là chuẩn của Lemo, chưa xác nhận với từng nền tảng. Đăng nháp/riêng tư trên từng nền tảng và xem phim sau khi nền tảng mã hoá lại (giật hình ở 11 lần chớp chuyển cảnh, ở thanh dấu hiệu nhảy nhịp 7, ở nét vẽ ✗/✓).
3. **Giấy phép VieNeu-TTS:** `assets/LICENSES.md` của tập này ghi "xem `series/tech-shorts/voice.md`", nhưng **file đó không tồn tại** trong repo khi tôi mở (Read báo không có file), nên tham chiếu này đang hở. Thông tin có sẵn trong repo, chỉ ghi lại đúng như sau, **không có tên giấy phép gốc của mô hình**: (a) `series/dinh-sinh/publish-notes.md` (mục "Cập nhật 2026-10-26"): người làm xác nhận licence TTS VieNeu v3 Turbo **được phép** dùng; (b) `assets/LICENSES.md` của tập 063: "đã được người dùng xác nhận (2026-11-27)". Chủ kênh nên bổ sung tên và phiên bản giấy phép gốc nếu có (và tạo/sửa tham chiếu `voice.md`), vì hiện chỉ dựa vào xác nhận của người dùng.

## Việc con người làm trước khi đăng

1. **Nghe hết "DANH SÁCH NGHE BẮT BUỘC"** ở trên (toàn bộ 0–85 s, kèm nhạc), ưu tiên theo thứ tự: **NIST** (≈ 13,0 và 16,0 s; nghi thừa âm trước "ist"), **salt/salted** (≈ 41,4; 46,7; 48,8; 52,7 s; thêm 14,6 và 79,6 s; nghi "salty"/"sorted"), **FIPS** (≈ 62,6 s), **PBKDF2** (≈ 60,6; 64,0; 70,7 s; chữ P và "two"), **scrypt** (≈ 58,6 và 59,4 s; phân biệt với "script"), **plain text** (≈ 4,9; 12,2; 78,0 s), **OWASP** (≈ 9,3 và 55,2 s), Argon2id (≈ 57,0 và 68,8 s), bcrypt (≈ 59,9 s), Python (≈ 67,7 s), rồi nhịp ngắt nhịp 7 (54,68–72,87 s), nhạc có át lời không, hai khoảng lặng. Nếu có lỗi: làm theo "Nếu nghe sai" (đổi `tts`, tạo lại nhịp, dựng lại mốc, QA delta lại).
2. Cập nhật cột `status` của `pronunciation.tsv` (25 dòng còn `ear?`, gồm cả `Follow` và `video` của outro). **Chưa đổi `stage` sang `publish-ready` khi bước 1 chưa xong.**
3. Quyết 3 mục ở "Việc chủ kênh quyết" (cỡ chữ, 24 fps, giấy phép TTS).
4. Xem preview trên ba app: safe zone (nút UI bên phải, phụ đề y 1332–1429 so với vùng caption/tên kênh ở dưới); thẻ `Ví dụ giả định` hiện ở mọi frame có `Summer2026!` (0–9,0 s); 24 fps sau khi mã hoá lại.
5. Minor còn mở của QA delta (không chặn gate): **MIN-1** nhịp 4a–4b (22,83–≈28,5 s) cụm chính lệch trái, tâm ≈ 322, đã khai báo trong storyboard; **MIN-5** cỡ chữ (xem trên); **MIN-7** highlight `chậm` ở nhịp 5c sát dấu `+` (≈ 40,3 s, đệm ≈ 2 px; QA delta chưa xem lại ở mốc này); **MIN-9** `pronunciation.tsv` đã thêm `Follow`, `video`, vẫn `ear?`. Chớp chuyển cảnh 11 lần (cách nhau ≥ 2,4 s) đã được QA chấp nhận; nếu nhạy cảm, nhờ producer hạ biên độ chớp. Danh sách nhịp 7 và `PBKDF2 (cần FIPS)` ở dòng cuối không phải lỗi: thứ tự thể hiện bằng số hạng, không bằng màu.
6. Bật nhãn AI: Facebook Reels bật, TikTok bật AI-generated, YouTube trả lời trung thực nếu Studio hỏi. Giữ nguyên dòng chân mô tả và ít nhất link S1 trên mỗi caption.
7. Mở lại S1, S2, S3, S5 trước khi dán (publisher-prep chưa kiểm link; S1 là trang không ghi ngày/phiên bản, nên đối chiếu lại thứ tự thuật ngữ trước khi đăng nếu đăng muộn sau 2026-12-07). Đối chiếu caption với mục "Bám fact-check": không số liệu crack/benchmark/%, không vụ rò rỉ, NIST chỉ "salted and hashed", PBKDF2 không phải "tốt nhất", không câu "Hash tốt không cứu được password yếu", không `Summer2026!`/hex.
8. Chọn bìa: `exports/poster.jpg` (xem mục "Ảnh bìa"; mốc giây frame chưa ghi trong qa.md) hoặc frame khác thoả điều kiện. Xem crop từng nền tảng.
9. Chọn lịch đăng (SEC vào thứ 4; SEC-04 trước nếu sẵn sàng). Con người tự đăng. Đăng xong mới ghi URL vào `status.yaml` (`published`) và chuyển stage. Agent không publish.
