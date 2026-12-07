# Publish — 2026-092-sec06-hashing-va-encryption-co-giong-nhau

> Agent chỉ chuẩn bị. Con người nghe, kiểm tra và tự đăng; `published` trong `status.yaml` để trống. Chỉ có bản vi, bản en đang tạm dừng.

## Điều kiện đầu vào

- Fact-check: **passed** theo `status.yaml`. Vòng gốc kiểm script v1: failed (0 blocker, 1 major M1 "kẻ tấn công chỉ có thể đoán thử", 4 minor m1–m4). Cả M1 lẫn m1–m4 đã áp dụng, script lên **v1.1**; **Delta v1.1** passed (0 blocker, 0 major, 0 minor mở). Sau đó có **Delta chữ trên hình** (storyboard, 2026-12-07): passed, 0 blocker, 0 major, 4 minor (m5 hedge của `✗` ở hook, m6 ký hiệu `✗` đa nghĩa, m7 hai token `gAAAA...` giống nhau, m8 thiếu `onscreen_sec06.py`); motion-producer đã đổi chữ theo m5, m6, m7 (mục "Δ khi dựng" của storyboard); `qa.md` xác nhận chạy lại `onscreen_sec06.py` đạt assert, nên m8 đã đóng. Các điểm đã sửa trong VO: bỏ "chỉ có thể đoán thử", nay là "Cách thường gặp là đoán thử"; "Hash thuần phát hiện được..."; "như trong tập về lưu mật khẩu"; "nên cất key tách khỏi dữ liệu"; bỏ câu "Giờ đến encryption.".
- QA: `status.yaml` ghi **passed**, dựa trên **QA delta** (2026-12-07) ở cuối `qa.md`, sau khi motion-producer sửa M1 (mũi tên/ống 3D đè chữ B3a–b), M2 (chìa key đè tấm code B5c–d), M3 (`pip install cryptography` hiện quá ngắn), M4a/M4b (`forge_note` và cặp token hiện quá ngắn) cùng các minor m1, m2, m3, m4, m7, m8. Lưu ý: phần đầu `qa.md` vẫn ghi kết luận vòng 1 là **FAILED** (0 blocker, 4 major, 9 minor); kết luận và số đo hiện hành chỉ lấy từ mục "QA delta" và "Sửa sau QA". Số đo vòng 1 (tâm token 536,0 px, khoảng 18,7–23,7 s và 49,3–53,0 s còn chồng hình, `pip install` 0,6 s) **không dùng** trong tài liệu này.
- **Phát âm tiếng Anh vẫn mở, ngoài gate, và BẮT BUỘC có người nghe trước khi đăng.** `pronunciation.tsv` của tập có 29 dòng thuật ngữ/số, **toàn bộ còn `ear?`** (không dòng nào là `ok`). QA agent không nghe được âm thanh; ASR (Whisper tiếng Anh) nghe không ổn định ở đoạn ngắn và từ viết tắt (OWASP, salt, NIST, hash cuối câu, SHA-256 đều có dấu hiệu sai), nên **không thay cho nghe bằng tai**. Lưu ý lệch nhỏ giữa hai tài liệu: cột `note` của `pronunciation.tsv` ghi "ASR-en PASS" cho NIST, hash, key, encryption (kiểm trên cả câu mang từ), còn `qa.md` (cắt đoạn ngắn ±0,25 s quanh từ) lại ra "Tell no EST", "he has", "can key"; cả hai đều chỉ là ASR, người nghe quyết.
- `stage` giữ nguyên **`production`**. **Không chuyển `publish-ready`** cho đến khi người nghe xong danh sách bên dưới và ghi kết quả vào cột `status` của `pronunciation.tsv`. Tài liệu này chỉ chuẩn bị nội dung, không phải xác nhận được phép đăng.
- Mốc nhịp lấy theo `assets/audio/vo.vi/vo.json` hiện hành (giọng Hải Đăng, gap 0,3 s, tổng 84,65 s gồm outro; phim 85,83 s theo qa.md). `vo.json` chỉ có mốc theo **nhịp**; mốc từng thuật ngữ bên dưới lấy từ bảng "Phát âm tiếng Anh" và mục "BẮT BUỘC NGƯỜI NGHE" của `qa.md` (cắt cửa sổ ASR theo `words.json`, lệch vài trăm ms), người nghe canh dư ±0,5 s. Cột "planned" trong `vo.json` (0–7s, 7–19s ...) là kế hoạch cũ, không dùng.

| Nhịp | Bắt đầu (s) | Dài (s) | Nội dung chính |
|---|---|---|---|
| 1 | 0,00 | 5,76 | cùng chữ hello: hash và encryption đều ra chuỗi khó đọc, chỉ một trong hai lấy lại được hello |
| 2 | 6,06 | 12,32 | SHA-256: 5 byte hay 1 triệu byte đều ra 64 ký tự hex; cùng input cùng output; hello thành hellp, ở ví dụ này 63 trên 64 ký tự khác |
| 3 | 18,68 | 14,25 | hash không có phép giải ngược; theo NIST, tìm ngược là không khả thi về mặt tính toán; cách thường gặp là đoán thử; hash thuần phát hiện thay đổi nhưng không chống giả mạo |
| 4 | 33,23 | 9,36 | SHA-256 ở đây chỉ minh hoạ; Python docs: không phù hợp hash mật khẩu; mật khẩu cần hàm chậm có salt, như trong tập về lưu mật khẩu |
| 5 | 42,89 | 13,36 | Fernet trong cryptography (bên thứ ba, cài bằng pip); đúng key decrypt ra hello, sai key InvalidToken; encrypt hai lần ra hai token khác nhau |
| 6 | 56,55 | 10,56 | Base64: RFC 4648 nói không cho bí mật về mặt tính toán; giải lại không cần key; là encoding, không phải encryption |
| 7 | 67,41 | 13,84 | cần lấy lại dữ liệu thì encryption, nên cất key tách khỏi dữ liệu; chỉ cần kiểm tra khớp thì hash; mật khẩu: OWASP nói không lưu bằng encryption đảo ngược; "Theo mình" (OPINION) |
| (lặng 1) | 19,99–20,29 | 0,30 | theo qa.md (silencedetect −45 dB), nhạc/foley về 0 chủ ý trong nhịp 3 |
| (lặng 2) | 48,6–49,1 | 0,5 | theo qa.md (đo −51…−59 dB, ngang nền TTS) trong nhịp 5 |
| 8 (outro) | 81,85 | 2,80 | "Follow kênh…" (kết thúc 84,65) |

Khoảng cách giữa các nhịp 0,3 s; riêng nhịp 7 → outro là 0,6 s (81,25 → 81,85). Hình cắt qua đen ở 6,06; 18,68; 33,23; 42,89; 56,55; 67,41; 81,85 s (theo storyboard, nằm trong khoảng lặng giữa nhịp; qa.md đã xem các điểm cắt).

## DANH SÁCH NGHE BẮT BUỘC (ưu tiên cao nhất, theo yêu cầu của người dùng: thuật ngữ tiếng Anh phải phát âm chuẩn)

Nghe **liền toàn bộ 0–85 s có tiếng** (tai nghe và loa ngoài), rồi xem lại một lượt tắt tiếng. Với từng thuật ngữ, câu hỏi là: có nghe ra **âm tiếng Anh đúng** không, không phải phiên âm kiểu Việt, không thừa/thiếu âm, không bị nuốt hay lẫn từ. Thứ tự dưới đây là thứ tự ưu tiên của `qa.md` (mục "BẮT BUỘC NGƯỜI NGHE"), kèm dòng 15 bổ sung từ `pronunciation.tsv`.

| Ưu tiên | Thuật ngữ (cột `tts` trong lời đọc) | Mốc (s) | Âm đúng cần nghe | ASR nghe ra theo qa.md / `pronunciation.tsv` / `vo.json` | Ghi nhận khi nghe |
|---|---|---|---|---|---|
| 1 | **OWASP** (`oh wasp`; nhịp 7, "Còn mật khẩu thì OWASP nói...") | ≈ 75,2–76,3 | "ô-wasp" (oh + wasp), đọc như một từ tiếng Anh, không đánh vần từng chữ, không tách "owe" + "wasp" lạc nhịp | qa.md: không nhận ra; tsv: mọi biến thể FAIL, "oh wasp" nghe ra "OWASD" (gần nhất); `vo.json` asr_diffs: "oh wasp" thành "owasp" | [ ] |
| 2 | **salt** (`sault`; nhịp 4, "hàm chậm có salt") | ≈ 40,2–41,0 | "sawlt" (âm "o" tròn môi như *salt* tiếng Anh, kết thúc "t"), không thành "soft", "sort", "salty" | qa.md: "go south", "was shocked"; `vo.json`: "sault" thành "soft"; tsv: `salt` nguyên chữ bị đọc kiểu "solve"/"that later" (FAIL), "sault" PASS | [ ] |
| 3 | **NIST** (`NIST`; nhịp 3, "Theo NIST, tìm ngược...", cả phụ đề) | ≈ 20,46 | "nist" (một âm tiết, vần "ist" như *mist*), không có âm thừa phía trước, không đánh vần | qa.md: "Tell no EST", "No, no, no, no" (không nhận ra); tsv ghi PASS khi đặt trong câu | [ ] |
| 4 | **hash** (`hash`; cuối câu nhịp 7 "thì hash." và đầu nhịp 1, 3) | ≈ 74,2 (cuối câu); 1,44; 18,6; 25,7 | "hash" (ä-sh), đuôi "sh" rõ kể cả ở cuối câu, không thành "has/hat", không dính "tag" (hashtag) | qa.md: "he has" (74,23), "Hashtag" (1,44; 25,66), "Has come" (18,60); tsv ghi PASS | [ ] |
| 5 | **SHA-256** (`S H A hai trăm năm mươi sáu`; nhịp 2 và nhịp 4, cả phụ đề) | ≈ 7,4–8,6; 33,8–34,15 | "S H A" đánh vần từng chữ cái, rồi **"hai trăm năm mươi sáu"** tiếng Việt (dự án chủ ý chuyển số; đây là kiểu đọc `tsv`, không phải lỗi) | qa.md: "SH-A256" (7,5), "S5R" / "SH-A256 here" (33,8): không nghe ra từng chữ S–H–A; tsv: "S H A 256" và "shaw 256" PASS | [ ] |
| 6 | **plaintext** (`plain text`; nhịp 5, "Cùng plaintext, encrypt hai lần...") | ≈ 53,35 | "plein tekst", hai từ liền nhịp, rõ âm "n" của "plain" khi nối "text" | qa.md: "complain text and", "gameplay in text" (có thể "Cùng" dính "plain"); `vo.json`: "plain text" thành "plaintext" | [ ] |
| 7 | **key** (`key`; nhịp 5, 6, 7) | ≈ 46,8; 49,3; 51,2; 64,2 (nhịp 7 còn một lần "cất key" ≈ 70) | "ki" (/kiː/ như *key* tiếng Anh), không thành "ký" kiểu Việt | qa.md: "can key" (64,2), "Don't give it" (49,3), "Saiki tiba" (51,2); `vo.json` nhịp 7: "key" thành "ký"; tsv ghi PASS | [ ] |
| 8 | **pip** (`pip`; nhịp 5, "cài bằng pip") | ≈ 45,95 | "pip" (/pɪp/, một âm tiết ngắn), không thành "pít" kéo dài | qa.md: "I'm Pete"; tsv ghi PASS (nghe ra PIP) | [ ] |
| 9 | **RFC** (`RFC bốn sáu bốn tám`; nhịp 6, "RFC 4648", cả phụ đề) | ≈ 59,45 (cụm 59–60) | "R F C" đánh vần rõ ba chữ cái (đặc biệt chữ R đầu), rồi số 4648 đọc từng chữ số "bốn sáu bốn tám" | qa.md: "FC4648" (ASR cả câu): nghe "FC", có thể mất chữ R; tsv: RFC ghi PASS | [ ] |
| 10 | **byte** (`năm byte`, `một triệu byte`; nhịp 2) | ≈ 9,2 và ≈ 11,7 | "bai-t" (/baɪt/) rõ âm cuối "t", không thành "bai"/"bái" hay "bít" | qa.md: "wanna buy"; tsv: "byte" số ít FAIL ("flight"), "bytes" PASS | [ ] |
| 11 | **hellp** (`H E L L P`; nhịp 2, "Đổi hello thành hellp") | ≈ 14,4–15,6 | đánh vần "H, E, L, L, P"; **nghe kỹ chữ P cuối** (không thành "help" hay "hell-fe") | qa.md: cửa sổ rộng "H-E-L-L-P" đạt; đoạn ngắn ở 14,74 nghe "H-E-L-F-E"; tsv: "hellp" đọc "help" FAIL, "hell p" FAIL, "H E L L P" PASS | [ ] |
| 12 | **Fernet** (`fur net`; đầu nhịp 5) | ≈ 42,85–43,9 (qa.md ghi ≈ 42,9–43,9) | "fơ-nét" (fur + net), hai âm tiết rõ; không thành "Furnace", không "phờ-nê-tờ" | qa.md: "FUR NET", "Fernet is in" (đạt ở cả hai); `vo.json`: "fur net" thành "furnet"; tsv: "Fernet" nguyên chữ bị đọc "Furnace" | [ ] |
| 13 | **Nhịp ngắt** "Theo mình, hãy hỏi trước" (nhịp 7; phụ đề cắt giữa "Theo mình," và "hãy hỏi trước") | ≈ 78,0–78,94 (cụm phụ đề cắt ở 78,94) | ngắt hơi tự nhiên sau "Theo mình,"; câu OPINION nghe rõ là câu ý kiến, tách khỏi câu OWASP trước đó | (không phải thuật ngữ; qa.md yêu cầu nghe) | [ ] |
| 14 | **Nhạc "nở"** trong khe lặng giữa câu (có "pumping" khó chịu không) | ≈ 5,7–6,0; 13,6; 56,1–56,5; 68,5 | khi duck nhả, nhạc/foley hiện đo −17…−24 dB RMS (≈ mức lời trung bình −18,6 dB); không được át hay làm lời khó nghe; nghe cả trên loa điện thoại | số đo của qa.md, **chưa nghe**; lời có mặt ở mọi chỗ nhạc nở = 0 | [ ] |
| 15 | Còn lại (từ `pronunciation.tsv`, ASR đạt nhưng vẫn `ear?`): **hello, encryption, encrypt, decrypt, token, InvalidToken** (`InvalidToken` nguyên chữ), **cipher text**, **cryptography, Base64, encoding, input/output, hex, Python docs, file, Follow, video** | nhiều; outro 81,85–84,65 | âm tiếng Anh bình thường; `InvalidToken` nghe "In-valid Token" (chữ "In" đầu không rơi); `Base64` đọc "Base sáu mươi bốn" hay "Base 64" tiếng Anh đều chấp nhận được nhưng phải nhất quán với phụ đề `Base64` | qa.md: "hello" đạt (0,54; 5,24; 14,02; 50,27); "encryption/encrypt/decrypt" đạt; "cipher text" 48,05 "as ciphertext." đạt; "cryptography" đạt; "valid token"/"token" (InvalidToken: nghe chữ "In"); "B64"/"ConBase64" (Base64 60,9: "Con" dính); `vo.json` (nhịp 3): "thuần" thành "phần", "file" thành "phai" | [ ] |

Ghi chú bắt buộc về danh sách trên:

- **ASR không thay cho nghe.** Mọi cột "ASR nghe ra" chỉ để xếp thứ tự ưu tiên. ASR báo FAIL có thể là nhiễu của cửa sổ ngắn (Whisper hay bịa chữ ở đoạn ngắn), ASR báo PASS cũng chưa chứng minh tai nghe đúng. **qa.md kết luận: chưa đủ bằng chứng để nói "đọc đúng"**; `pronunciation.tsv` hiện toàn `ear?`, chưa có người nghe.
- **Không thuật ngữ nào được cắt khỏi lời** để "né" lỗi phát âm; nếu một thuật ngữ nghe sai thì sửa cách đọc, không xoá khỏi lời hay phụ đề.
- **Khoảng lặng thật:** 19,99–20,29 s (sau "Hash không có phép giải ngược.", nhạc và foley chủ ý về 0) và 48,6–49,1 s (trước "Đúng key thì decrypt"). Nghe có tự nhiên không, có giống lỗi mất tiếng không. Lời đọc không bị cắt (qa.md).
- **Nhịp 3 đúng nguyên văn v1.1:** "Hash không có phép giải ngược. Theo NIST, tìm ngược ra đầu vào là không khả thi về mặt tính toán. Cách thường gặp là đoán thử: hash từng ứng viên rồi so khớp. Hash thuần phát hiện được dữ liệu bị đổi, nhưng không chống giả mạo: ai sửa được cả file lẫn hash thì qua mặt được." **Không** nghe thấy "chỉ có thể đoán thử". Nhịp 4 có "như trong tập về lưu mật khẩu" (không còn "như tập trước"). Nhịp 5 mở bằng "Fernet nằm trong cryptography..." (đã cắt "Giờ đến encryption."). Nhịp 7: "...thì encryption, và nên cất key tách khỏi dữ liệu."
- **Outro từ 81,85 s:** đúng nguyên văn "Follow kênh và ấn thích để không bỏ lỡ video mới!", không có tiếng thừa. Nhãn trên hình "Giọng đọc tạo bằng TTS (AI)" hiện ở cảnh cuối.
- **Xem tắt tiếng:** frame đầu (0–3 s) thấy đủ kicker `Demo · Python 3`, tiêu đề 2 dòng, hai thẻ `hash`/`encryption`, `"hello"`, `2cf24dba5fb0...`, `gAAAA...`, `đã rút gọn`; `✗ không có phép giải ngược` và `✓ giải mã bằng key` hiện ≈ 4,3 s. Hai token ở B5e (≈ 53,7–56,3 s) phải nhìn thấy khác nhau (gạch chân ở ký tự thứ 13). Không có key hay token đầy đủ trên hình.

**Nếu nghe sai (một thuật ngữ nghe ra âm khác, thừa/thiếu âm, nuốt chữ, hoặc phiên âm kiểu Việt):**

1. Ghi lại thuật ngữ, mốc giây và nghe ra gì vào cột `note` của `pronunciation.tsv`; đổi `status` từ `ear?` sang `fail` cho dòng đó.
2. Đổi biến thể ở cột `tts` của dòng đó (ví dụ salt: thử `sawlt` hoặc `sorlt` thay cho `sault`, đây là ứng viên chưa thử cho tập này; OWASP: thử cách tách khác của `oh wasp`; RFC, hellp, SHA-256: đổi cách tách chữ cái; xem `series/tech-shorts/style.md`, mục "Phát âm tiếng Anh của thuật ngữ"; chỉ dùng phiên âm Việt khi mọi biến thể tiếng Anh đều FAIL). Thử bằng `scripts/tts/tts.sh scripts/tts/en_check.py "<TỪ>=<biến thể 1>|<biến thể 2>"` (cú pháp theo mẫu publish SEC-05, kiểm lại trước khi chạy) rồi **nghe lại** ứng viên đó.
3. Tạo lại **chỉ nhịp liên quan** (OWASP, key ở nhịp 7, hash cuối câu, nhịp ngắt: nhịp 7; salt: nhịp 4; NIST: nhịp 3; SHA-256: nhịp 2 và 4; plaintext, key, pip, Fernet: nhịp 5; RFC, key: nhịp 6; byte, hellp: nhịp 2), tạo lại `vo.json`, chạy lại `align.py` để có `words.json`, **dựng lại mọi mốc con** (đổi một nhịp là đổi mốc các nhịp sau, kể cả cắt qua đen và `forge_note`/cặp token vốn sát ngưỡng thời gian), render lại, đo lại tâm x=540 và loudness, rồi **QA lại (delta)**. Nhạc "nở": chỉnh duck trong `mix.py` rồi nghe lại, không cần tạo lại TTS. Không sửa phụ đề cho khớp một lời đọc sai.
4. Sau khi nghe đạt: ghi `ok` vào cột `status` của từng dòng, rồi mới chuyển `stage` sang `publish-ready`.

## Thông tin chung

- **Nội bộ (không đưa lên caption):** mã tập SEC-06, tập 6/30 của series SEC, đồng thời là tập 92 trong thư mục episode (chuỗi 210 tập công nghệ). Pillar An ninh mạng & bảo mật, công cụ Lemo-Opuscar, style `glass-product` (vật thuỷ tinh 3D: khối đặc kín cho hash, hộp mờ có khe key cho encryption, tấm kính trong cho Base64). Khái niệm: cùng chữ `hello` qua hash và qua encryption, chỉ một trong hai cho lấy lại bản gốc; hash không có phép giải ngược, theo NIST tìm ngược ra đầu vào là không khả thi về mặt tính toán, cách thường gặp là đoán thử rồi hash so khớp; hash thuần phát hiện dữ liệu bị đổi nhưng không chống giả mạo (vế giả mạo là suy luận từ định nghĩa hash không có khoá); SHA-256 ở đây chỉ để minh hoạ, Python docs nói không phù hợp hash mật khẩu, mật khẩu cần hàm chậm có salt; Fernet trong thư viện bên thứ ba `cryptography`: đúng key thì decrypt ra `hello`, sai key `InvalidToken`, encrypt hai lần ra hai token khác nhau; Base64 là encoding, RFC 4648 §12 không cho bí mật về mặt tính toán, giải lại không cần key; cần lấy lại dữ liệu thì encryption (nên cất key tách khỏi dữ liệu), chỉ cần kiểm tra khớp thì hash, mật khẩu: OWASP nói không lưu bằng encryption đảo ngược. Demo chạy thật trên Python 3.9.6 với `cryptography` 50.0.1; không số liệu tốc độ hay benchmark.
- **File:** `exports/sec06-hashing-va-encryption-co-giong-nhau.vi.mp4`. Số đo **theo `qa.md` (QA delta, bản render mới 2026-12-07)**: 1080×1920, H.264 High yuv420p, AAC-LC 48 kHz stereo, **24 fps** CFR, video 85,833 s / audio 85,80 s (≤ 100 s); ebur128 trên AAC: −14,0 LUFS, LRA 2,0 LU, true peak −2,3 dBTP (đạt docs/04 ≤ −1 dBTP). Kích thước file, md5 và vị trí `moov` (faststart) của bản mới: qa.md delta **không ghi**; publisher-prep không có shell nên **chưa đo**. Tên file không theo quy ước `<id>.<lang>.<platform|all>.mp4` của docs/04 (không ảnh hưởng việc đăng).
- **SRT:** 36 cụm (theo qa.md delta: không đổi so với bản đã QA, khớp `vo.json` từng từ), mỗi cụm ≤ 2 dòng, dòng dài nhất 30 ký tự. Tên file SRT chưa xác nhận (không có công cụ liệt kê thư mục `exports/`); người đăng kiểm trong `exports/`. Phụ đề đã burn vào hình. Số viết bằng chữ số (`SHA-256`, `5 byte`, `1 triệu byte`, `64`, `63 trên 64`, `RFC 4648`) như trên hình. Có 4 cụm ngắn hơn mục tiêu 1,5 s (1,49 / 1,47 / 1,47 / 1,33 s tại 29,80; 39,47; 55,05; 63,63 s), xem "Việc chủ kênh quyết".
- **Giọng:** VieNeu v3 Turbo, Hải Đăng, chạy local. Giấy phép: xem "Việc chủ kênh quyết". Font Inter Tight và JetBrains Mono (SIL OFL 1.1), three.js r170 (MIT), nhạc/foley tự tổng hợp bằng numpy (không sample): `assets/LICENSES.md` của tập.
- **Ảnh bìa:** `exports/poster.jpg` (qa.md m13: lấy ở t ≈ 14,7 s, nhịp con B2c với tấm code và hai lưới `hello`/`hellp`; nền (0,0,0) trong khi mp4 cùng khung là (11,13,13), chưa quyết đổi, xem "Việc chủ kênh quyết"). Storyboard dặn poster lấy khung có thông tin chính (B1 hoặc B2c), không chọn khung giữa chuyển động hay cú quét qua đen (5,95–6,25; 18,55; 33,1–33,3 s...). Xem lại crop từng nền tảng vì phụ đề nằm ở y ≈ 1330–1440.
- **Nhãn AI (giọng TTS)** theo `series/tech-shorts/publish-notes.md` và docs/04:
  - Facebook Reels: **bật** công cụ khai báo AI (giọng TTS thuộc diện "realistic-sounding audio that was digitally created or altered").
  - TikTok: **bật** nhãn AI-generated (chưa xác minh điều kiện bắt buộc; lựa chọn an toàn).
  - YouTube Shorts: không bắt buộc với hoạt hình đồ hoạ theo tiêu chí hiện tại; vẫn giữ dòng TTS trong mô tả và trả lời trung thực nếu Studio hỏi về giọng tổng hợp.
  - Trên hình đã có nhãn "Giọng đọc tạo bằng TTS (AI)" ở cảnh cuối. Chính sách nền tảng đổi thường xuyên; kiểm lại giao diện lúc đăng, publisher-prep không xác minh lại chính sách.
- **Lịch đăng:** con người chọn, giờ Việt Nam. Theo lịch xoay vòng (§9 của backlog), SEC đăng vào **thứ 4**. Agent không lên lịch, không đăng.
- **Thứ tự phát hành (có phụ thuộc mềm):** VO nhịp 4 nói "như trong tập về lưu mật khẩu", tức SEC-05 (`episodes/2026-091-sec05-khong-luu-password-plain-text/`). Nên đăng SEC-05 **trước** SEC-06; nếu SEC-05 chưa ra mà đăng SEC-06 thì cụm này treo (fact-check delta v1.1 đã lưu ý: chỉ đúng khi SEC-05 được phát hành). Video không nhắc "tập trước" hay "tập sau" và không hứa ngày.
- **Chân mô tả bắt buộc**, nguyên văn trên cả ba nền tảng (không biến thể). Đây không phải tập EXP nên không thêm dòng "tình huống giả định" của EXP; không dùng dòng "làng hư cấu".

```text
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- **Khi phải cắt vì giới hạn ký tự** (giới hạn từng nền tảng chưa xác minh, theo docs/04): cắt đoạn diễn giải và nguồn phụ trước. Luôn giữ **ít nhất một link hạng A (S1, NIST CSRC glossary "hash function")** và dòng chân mô tả. Nguồn đầy đủ để ở mô tả YouTube và comment ghim.
- **Hashtag:** 5 thẻ (TikTok, Facebook), 6 thẻ với YouTube; không dấu, chữ thường; riêng `#Shorts` viết hoa (chỉ YouTube). Chưa có hashtag kênh, không tự đặt, không có thẻ mã tập. Bộ thẻ dùng (lấy từ nháp storyboard): `#baomat #hashing #encryption #python #laptrinh`.
- **Quy tắc nội dung (bắt buộc cho caption):** khung giáo dục và phòng thủ; **không** đưa token Fernet hay key (kể cả 20 ký tự đầu của hai token trên hình, dù là token demo); không số liệu tốc độ/benchmark/thời gian bẻ hash, không "bao nhiêu % ...", không vụ rò rỉ có thật, tên công ty hay CVE; không hướng dẫn bẻ hash hay đoán mật khẩu. Không viết mã tập SEC-06 vào caption.
- **Số và tên:** tập không có số liệu thật, tên công ty/sản phẩm thương mại, CVE hay thống kê nào. `hello`, `hellp` là chuỗi giả; `5 byte`, `1 triệu byte`, `64`, `63/64` là kết quả của demo (nói rõ "ở ví dụ này"). Tên dùng được: hash, encryption, SHA-256, Fernet, `cryptography`, Base64, RFC 4648, NIST, FIPS 180-4, OWASP, Python, `hashlib`, `pip`.

### Nguồn

ID và URL lấy từ `research/sources.md` của tập này (sources.md ghi các trang đã mở ngày 2026-12-07). Publisher-prep không có công cụ web nên **chưa kiểm link** ở lượt này; người đăng mở lại trước khi dán. Lưu ý của sources.md: S1–S4 và S7–S9 là trích dẫn từ bản tóm tắt fetch, nhưng fact-checker đã mở lại và so từng chữ ở lượt kiểm 2026-12-07 (S5 đối chiếu văn bản RFC gốc, S6 tin bản researcher đọc PDF gốc).

| ID | Hạng | Nguồn / URL | Hỗ trợ |
|---|---|---|---|
| S1 | A | NIST CSRC Glossary, "hash function" — https://csrc.nist.gov/glossary/term/hash_function | định nghĩa hash; tính chất "One-way": "computationally infeasible to find any input that maps to any pre-specified output" (NIST nói "infeasible", **không** nói "impossible"); collision-resistant |
| S2 | A | NIST CSRC Glossary, "encryption" — https://csrc.nist.gov/glossary/term/encryption | encryption: biến plaintext thành ciphertext bằng thuật toán mật mã và key; nếu đảo ngược được thì quá trình ngược là "decryption" |
| S3 | A | Python docs, hashlib — https://docs.python.org/3/library/hashlib.html | `hexdigest()` gấp đôi độ dài `digest()`; "A good password hashing function must be tunable, slow, and include a salt."; SHA-256 "is not suitable for hashing passwords" |
| S4 | A | OWASP Cheat Sheet Series, Cryptographic Storage — https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html | "Passwords should not be stored using reversible encryption - secure password hashing algorithms should be used instead."; "Where possible, encryption keys should be stored in a separate location from encrypted data." |
| S5 | A | RFC 4648 — https://datatracker.ietf.org/doc/html/rfc4648 | §12: "does not provide any computational confidentiality"; Base64 là "encoding schemes" |
| S6 | A | NIST FIPS 180-4, Secure Hash Standard — https://csrc.nist.gov/pubs/fips/180-4/upd1/final | "one-way hash functions"; "any change to the message will, with a very high probability, result in a different message digest"; "computationally infeasible" tìm thông điệp ứng với một digest cho trước; SHA-256 digest 256 bit. CSRC ghi chú (2023-03-07) NIST quyết định sửa đổi FIPS 180-4; bản hiện hành vẫn là 2015 |
| S8 | A | OWASP Cheat Sheet Series, Password Storage — https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html | "hashing is a one-way function"; "encryption is a two-way function" (hợp với dữ liệu cần hiển thị lại, ví dụ địa chỉ, không hợp với mật khẩu); kẻ tấn công thử danh sách ứng viên (wordlist, brute force); SHA-256 nhanh không hợp với mật khẩu |
| S9 | A | cryptography (pyca) docs, Fernet — https://cryptography.io/en/latest/fernet/ | Fernet là mã hoá đối xứng có xác thực; `generate_key()`, `encrypt`, `decrypt`, `InvalidToken`; "cannot be manipulated or read without the key"; khoá phải được giữ bí mật. URL `latest`, docs không ghi số phiên bản |
| S10 | A (tự chạy) | `research/code/demo.py`, `output.txt` (Python 3.9.6, `cryptography` 50.0.1) | sha256 tất định; "hello" vs "hellp" khác 63/64 ký tự hex; 5 byte và 1.000.000 byte đều ra 64 hex; Fernet đúng key lấy lại bản gốc, sai key `InvalidToken`, encrypt hai lần ra hai token khác nhau; Base64 giải được không cần khoá. Không có URL |

Caption dùng S1 (bắt buộc) và thêm S4 nếu còn chỗ; mô tả YouTube thêm S5, S6, S9, S3. Không dùng S7 (FIPS 202, video không dựa vào) và không dùng nguồn nào ngoài bảng này (S7 có trong `sources.md`).

### Bám fact-check

- **Giữ hedge của script, không nói tuyệt đối.** Không viết "luôn", "chắc chắn", "mọi", "tuyệt đối", "không bao giờ", "không thể giải ngược", "an toàn tuyệt đối", "an toàn hơn/kém hơn". Chỉ viết đúng ý video: hash không có phép giải ngược; **theo NIST, tìm ngược ra đầu vào là không khả thi về mặt tính toán**.
- **KHÔNG viết "kẻ tấn công chỉ có thể đoán thử"** (đây là M1 đã sửa, vì không nguồn nào nói vậy và nghe như mâu thuẫn với "không khả thi"). Chỉ viết: **"Cách thường gặp là đoán thử: hash từng ứng viên rồi so khớp"** (S8 mô tả thử danh sách ứng viên). Không nói "cách duy nhất", không nhắc bảng tra dựng sẵn hay cách tấn công khác (video không nói).
- **Không gán cho NIST điều NIST không nói.** NIST (S1, S6) chỉ có phần "không khả thi về mặt tính toán" và "phát hiện thay đổi" (S6, "very high probability"). Vế "không chống giả mạo: ai sửa được cả file lẫn hash thì qua mặt được" là **ASSUMPTION, suy ra từ định nghĩa hash thuần không có khoá**; nếu nhắc trong caption phải ghi "hash thuần" và "suy ra từ định nghĩa", không gắn NIST hay FIPS 180-4. Không viết "hash không chống giả mạo" tuyệt đối (HMAC/chữ ký cũng dùng hash nhưng có khoá; video không nói).
- **"Không giải ngược" của hash là mô tả chức năng**, không phải lời hứa về an toàn: không viết "hash là an toàn", "SHA-256 chưa bị phá/không có va chạm" (sources.md: không có nguồn xác nhận, đã bỏ).
- **SHA-256 chỉ để minh hoạ.** Python docs (S3) nói SHA-256 không phù hợp để hash mật khẩu; mật khẩu cần hàm chậm có salt. Không viết "dùng SHA-256 để lưu mật khẩu", "SHA-256 + salt là đủ", không nêu tham số, số lần lặp hay tên thuật toán mật khẩu cụ thể (video không nêu).
- **"Cùng input thì cùng output" chỉ cho SHA-256 thuần**; "63/64 ký tự khác" chỉ là kết quả của ví dụ hello/hellp, kèm "ở ví dụ này, không phải quy luật". Không viết "đổi một ký tự thì 98% hash khác".
- **Fernet:** "thư viện bên thứ ba, cài bằng pip". **Không** viết "Python không có mã hoá" hay "stdlib không có AES" (VO không nói). Không nêu thuật toán AES/HMAC trong caption (VO không nói; chỉ ở S9 nếu có người hỏi). Hai token khác nhau mỗi lần encrypt là điều đã chạy (S10).
- **Base64:** nói đúng "RFC 4648 nói Base64 không cho bí mật về mặt tính toán", "giải lại không cần key", "là encoding, không phải encryption". Không viết "Base64 là mã hoá".
- **Key:** "nên cất key tách khỏi dữ liệu" (S4: "Where possible..."); giữ "nên", không thành mệnh lệnh tuyệt đối. Không hiện key hay token đầy đủ.
- **Mật khẩu:** chỉ viết "OWASP nói không lưu mật khẩu bằng encryption đảo ngược được" (S4) và "dùng hash chậm + salt" (S3, S8). Không nêu vụ việc thật (sources.md: không mở được nguồn hạng A/B cho vụ nào, nên không tên công ty, không năm, không số người dùng).
- **Opinion:** duy nhất câu "Theo mình, hãy hỏi trước: có cần lấy lại bản gốc không?" (VO nhịp 7 và hình, khung viền đứt nét). Mọi câu ý kiến thêm vào caption phải mở bằng "Theo mình". Không có EXPERIENCE. Phần giả định/suy luận: vế "qua mặt được" và `OK` ở B3d.
- **Không dùng** "như tập trước"; nếu nhắc SEC-05 thì "tập về lưu mật khẩu", và chỉ khi đã đăng.

## TikTok

Caption vi:

```text
Cùng một chữ hello (demo Python): hash và encryption đều ra chuỗi khó đọc, nhưng chỉ một trong hai cho bạn lấy lại bản gốc.

Hash không có phép giải ngược; theo NIST, tìm ngược ra đầu vào là không khả thi về mặt tính toán, và cách thường gặp là đoán thử. Encryption cần key: đúng key thì giải mã lại được. Base64 chỉ là encoding, không cần key.

Theo mình, hãy hỏi trước: có cần lấy lại bản gốc không?

Nguồn hạng A: NIST https://csrc.nist.gov/glossary/term/hash_function

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#baomat #hashing #encryption #python #laptrinh
```

Bật nhãn AI-generated. Bản en tạm dừng.

## YouTube Shorts

Tiêu đề: **Hashing và Encryption có giống nhau?**

Biến thể: **Hashing và Encryption có giống nhau? Hash, Fernet, Base64 (Python)**

Mô tả vi:

```text
Cùng một chữ hello (demo Python): hash và encryption đều biến nó thành chuỗi khó đọc, nhưng chỉ một trong hai cho bạn lấy lại bản gốc.

Hash: SHA-256 nhận đầu vào 5 byte hay 1 triệu byte đều ra 64 ký tự hex; cùng input thì cùng output; đổi hello thành hellp thì ở ví dụ này 63 trên 64 ký tự khác đi (kết quả của ví dụ này, không phải quy luật). Hash không có phép giải ngược. Theo NIST, tìm ngược ra đầu vào là không khả thi về mặt tính toán; cách thường gặp là đoán thử, hash từng ứng viên rồi so khớp. Hash thuần phát hiện được dữ liệu bị đổi, nhưng không chống giả mạo: ai sửa được cả file lẫn hash thì qua mặt được (phần giả mạo là suy ra từ định nghĩa hash không có khoá, không phải lời của NIST).

Lưu ý: SHA-256 trong video chỉ để minh hoạ. Python docs nói nó không phù hợp để hash mật khẩu. Mật khẩu cần hàm chậm có salt.

Encryption: Fernet nằm trong thư viện bên thứ ba cryptography, cài bằng pip. Đúng key thì decrypt lấy lại hello; sai key thì báo InvalidToken. Cùng plaintext, encrypt hai lần ra hai token khác nhau. Demo chạy thật trên Python 3.9.6 với cryptography 50.0.1.

Base64: RFC 4648 nói Base64 không cho bí mật về mặt tính toán. Giải lại không cần key. Nó là encoding, không phải encryption.

Chọn thế nào: cần lấy lại dữ liệu (ví dụ địa chỉ cần hiển thị) thì encryption, và nên cất key tách khỏi dữ liệu. Chỉ cần kiểm tra khớp thì hash. Với mật khẩu, OWASP nói không lưu bằng encryption đảo ngược được.

Theo mình, hãy hỏi trước: có cần lấy lại bản gốc không?

Nguồn:
S1 — NIST CSRC Glossary, hash function: https://csrc.nist.gov/glossary/term/hash_function
S4 — OWASP, Cryptographic Storage Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html
S5 — RFC 4648: https://datatracker.ietf.org/doc/html/rfc4648
S6 — NIST FIPS 180-4, Secure Hash Standard: https://csrc.nist.gov/pubs/fips/180-4/upd1/final
S9 — cryptography docs, Fernet: https://cryptography.io/en/latest/fernet/
S3 — Python docs, hashlib: https://docs.python.org/3/library/hashlib.html

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#baomat #hashing #encryption #python #laptrinh #Shorts
```

Ghi chú: mô tả có 6 nguồn (S1, S4, S5, S6, S9, S3); nếu YouTube cắt, bỏ S3 rồi S9, S6 trước, rồi bớt đoạn "Lưu ý" và đoạn "Hash: SHA-256 nhận...", giữ S1 (và S4 nếu còn chỗ) cùng dòng TTS. Tiêu đề chính 36 ký tự, biến thể 66 ký tự (cả hai dưới 100; theo đếm tay, đếm lại khi dán). Phụ đề đã burn vào hình; chỉ upload SRT làm phụ đề rời nếu cần, và xem preview để tránh hai lớp phụ đề chồng nhau. Khai báo giọng tổng hợp trung thực nếu Studio hỏi. Bản en tạm dừng.

## Facebook Reels

Caption vi:

```text
Cùng một chữ hello (demo Python): hash và encryption đều ra chuỗi khó đọc, nhưng chỉ một trong hai cho bạn lấy lại bản gốc.

Hash không có phép giải ngược; theo NIST, tìm ngược ra đầu vào là không khả thi về mặt tính toán, và cách thường gặp là đoán thử. Encryption (ví dụ Fernet) cần key: đúng key thì decrypt lấy lại hello, sai key thì báo InvalidToken. Base64 chỉ là encoding: RFC 4648 nói nó không cho bí mật về mặt tính toán. Với mật khẩu, OWASP nói không lưu bằng encryption đảo ngược được; SHA-256 trong video chỉ để minh hoạ.

Theo mình, hãy hỏi trước: có cần lấy lại bản gốc không?

Nguồn hạng A: NIST https://csrc.nist.gov/glossary/term/hash_function
OWASP: https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#baomat #hashing #encryption #python #laptrinh
```

Bật công cụ khai báo AI khi đăng. Bản en tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Trong dự án của bạn, dữ liệu nào thật sự cần lấy lại bản gốc (nên dùng encryption) và dữ liệu nào chỉ cần kiểm tra khớp (hash)? Có chỗ nào bạn từng dùng nhầm một trong hai không?**

Nội dung ghim:

> Tóm tắt (demo Python; `hello`/`hellp` là chuỗi giả): hash không có phép giải ngược; theo NIST, tìm ngược ra đầu vào là không khả thi về mặt tính toán, và cách thường gặp là đoán thử. Hash thuần phát hiện được dữ liệu bị đổi nhưng không chống giả mạo (phần giả mạo là suy ra từ định nghĩa hash không có khoá). Encryption cần key: Fernet (thư viện bên thứ ba `cryptography`) đúng key thì decrypt ra bản gốc, sai key thì InvalidToken; nên cất key tách khỏi dữ liệu. Base64 là encoding, RFC 4648 nói nó không cho bí mật về mặt tính toán. Với mật khẩu: OWASP nói không lưu bằng encryption đảo ngược được; SHA-256 trong video chỉ để minh hoạ, Python docs nói không phù hợp hash mật khẩu, cần hàm chậm có salt. Nguồn A: S1 https://csrc.nist.gov/glossary/term/hash_function ; S4 https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html ; S5 https://datatracker.ietf.org/doc/html/rfc4648 ; S6 https://csrc.nist.gov/pubs/fips/180-4/upd1/final ; S9 https://cryptography.io/en/latest/fernet/ ; S3 https://docs.python.org/3/library/hashlib.html

Khi trả lời comment:
- Giữ khung giáo dục và phòng thủ. Không hướng dẫn bẻ hash, không đưa công cụ, từ điển hay bảng tra, không đoán mật khẩu của hệ thống thật. Nếu ai xin "cách crack hash này", nhắc video chỉ nói về việc chọn hash hay encryption.
- Ai hỏi "hash có giải ngược được không / rainbow table thì sao": chỉ nói đúng như video, theo NIST (S1, S6) tìm ngược ra đầu vào là không khả thi về mặt tính toán, và cách thường gặp là đoán thử rồi hash so khớp (S8). **Không** nói "chỉ có thể đoán thử", không nói "không thể", không đưa tốc độ, thời gian hay benchmark; video không nói về bảng tra dựng sẵn.
- Ai hỏi "SHA-256 đã bị phá chưa / có va chạm không": không có nguồn đã mở xác nhận; chỉ nói theo FIPS 180-4 (S6) tìm thông điệp ứng với một digest cho trước là "computationally infeasible". Không khẳng định "an toàn tuyệt đối".
- Ai hỏi "vậy lưu mật khẩu bằng SHA-256 được không": không; Python docs (S3) nói không phù hợp, mật khẩu cần hàm chậm có salt (video có nói). Chi tiết thuật toán và tham số: dẫn tập về lưu mật khẩu (SEC-05, nếu đã đăng) hoặc OWASP Password Storage (S8); không tự suy diễn con số.
- Ai hỏi "hash có chống giả mạo không / còn HMAC, chữ ký": video chỉ nói hash **thuần** không có khoá nên ai sửa được cả file lẫn hash thì qua mặt được (suy ra từ định nghĩa); HMAC và chữ ký số nằm ngoài tập, "để dành cho tập sau", không trả lời sâu.
- Ai hỏi Fernet dùng thuật toán gì: video không nói; có thể dẫn S9 (mã hoá đối xứng có xác thực, theo docs). Không nêu độ dài key hay chế độ nếu chưa mở lại S9.
- Ai hỏi "key nên lưu ở đâu": video chỉ nói "nên cất key tách khỏi dữ liệu"; S4 còn nói không hard-code key trong mã nguồn và không commit key lên hệ thống quản lý phiên bản. Không đưa sản phẩm hay dịch vụ cụ thể.
- Ai hỏi "Base64 có dùng để giấu mật khẩu được không": không; RFC 4648 §12 (S5), giải lại không cần key.
- Ai hỏi "hash với MD5/SHA-1/bcrypt/Argon2 ...": video không nói; không trả lời bằng so sánh tốc độ hay độ an toàn nếu chưa có nguồn đã mở.
- Không đưa thống kê, CVE, vụ rò rỉ có thật hay tên công ty.
- Nếu người xem kể sự cố thật: không trích tên khách hàng, tên công ty hay dữ liệu nội bộ.

## Gợi ý tập tiếp theo

- **Cùng series SEC (backlog, SEC-07):** **"JWT có thực sự an toàn?"** (token cần được xác minh signature, claim và thời hạn), dự kiến thứ 4 tuần sau theo lịch xoay vòng §9. **Trạng thái thật:** `git status` đầu phiên chỉ liệt kê thư mục tập 088–092 chưa theo dõi; chưa thấy thư mục tập cho SEC-07 (mã episode 093 dự kiến). Tập này chưa sẵn sàng đăng; tiêu đề theo `publish.md` của tập đó khi có.
- **Tập đứng ngay trước trong series:** SEC-05 "Vì sao không được lưu password dạng plain text?" (`episodes/2026-091-sec05-khong-luu-password-plain-text/`); **nên đăng trước SEC-06** vì VO nhịp 4 nhắc "tập về lưu mật khẩu". Theo `publish.md` của SEC-05: `fact_check` và `qa` passed, `stage` còn `production`, danh sách nghe phát âm còn mở (đối chiếu lại `status.yaml` của SEC-05 khi đăng).
- **Lịch xoay vòng (§9):** SEC đăng thứ 4, video kế tiếp trong tuần là SWE ngày thứ 5; **tập SWE kế tiếp chưa đăng theo thứ tự backlog**. Người điều phối xác nhận tập SWE nào đã đăng; publisher-prep không có danh sách đã đăng nên không tự chọn.

## Việc chủ kênh quyết

1. **Cỡ chữ nhãn phụ dưới docs/04 (m5):** docs/04 yêu cầu nội dung ≥ 44 px, code ≥ 36 px. Theo qa.md: chữ nhỏ nhất ≈ 28–30 px (`Nguồn: …`, `đã rút gọn`, `token rút gọn`, `Kết quả của ví dụ này…`), và `✓`/`✗` ≈ 25 px (`✗` hiển thị như dấu `×` nhỏ). Đây là mục mở đã biết của chuỗi (khung đối xứng 720 px); QA chỉ ghi nhận, chờ chủ kênh duyệt. Chủ kênh quyết: chấp nhận cho tập này, hay yêu cầu motion-producer tăng cỡ chữ (qa.md đề xuất `✓/✗` ≥ 34 px) rồi QA lại. Xem trên điện thoại thật.
2. **24 fps chưa thử nền tảng thật:** docs/04 ghi 24 fps là chuẩn của Lemo, chưa xác nhận với từng nền tảng. Đăng nháp/riêng tư trên từng nền tảng và xem phim sau khi nền tảng mã hoá lại (giật hình ở các cú quét qua đen và các vật 3D chuyển động).
3. **Giấy phép VieNeu-TTS:** `assets/LICENSES.md` của tập này ghi "xem `series/tech-shorts/voice.md`", nhưng **file đó không tồn tại** trong repo (Read báo không có file), nên tham chiếu này đang hở. Thông tin có sẵn, chỉ ghi lại đúng như sau (theo `publish.md` của SEC-05; publisher-prep không mở lại hai file gốc ở lượt này), **không có tên giấy phép gốc của mô hình**: (a) `series/dinh-sinh/publish-notes.md` (mục "Cập nhật 2026-10-26"): người làm xác nhận licence TTS VieNeu v3 Turbo **được phép** dùng; (b) `assets/LICENSES.md` của tập 063: "đã được người dùng xác nhận (2026-11-27)". Chủ kênh nên bổ sung tên và phiên bản giấy phép gốc nếu có (và tạo/sửa tham chiếu `voice.md`), vì hiện chỉ dựa vào xác nhận của người dùng.
4. **Minor còn mở của QA delta (không chặn gate; chưa ai quyết sửa hay chấp nhận):**
   - **m3'** viên sáng 3D ≈ 16 px **chạm** nét đầu chữ `đ` của `đoán thử` (25,7; 26,1; 26,5 s, mỗi lần ≈ 0,2 s; B3c), và ở hook ≈ 1,8 s viên che dấu `"` mở của `"hello"` ở thẻ encryption. Chữ vẫn đọc được.
   - **m10** nét đáy mờ của khối hash 3D chạm đỉnh chữ `Chỉ cần kiểm tra khớp → hash` ≈ 73,4–81 s (B7a; cách ≈ 0–6 px, chạm dấu hỏi của `kiểm`; công cụ kiểm bố cục không bắt được). qa.md đề xuất hạ nhãn ≥ 16 px (hoặc thu khối), nên sửa trước publish nếu còn dựng lại; chủ kênh quyết.
   - **m11** `forge_note` (`Phần giả mạo: suy ra từ định nghĩa`) ≈ 1,66 s (31,44–33,1 s) < 1,8 s mục tiêu, trên mức 1,2 s của docs/04.
   - **m12** nhãn `Giọng đọc tạo bằng TTS (AI)` cách mép trên pill phụ đề 2 dòng ≈ 14 px ở outro (không chồng).
   - **m13** `exports/poster.jpg` nền (0,0,0) khác mp4 cùng khung (11,13,13); nên xuất poster từ khung mp4 nếu muốn đồng nhất (motion-producer xác nhận có chủ ý không). **Chưa quyết, không tự đổi.**
   - **4 cụm phụ đề ngắn** 1,33–1,49 s (29,80; 39,47; 55,05; 63,63 s; m6), trong đó "nhưng không chống giả mạo: ai sửa được" 38 ký tự/1,49 s ≈ 25,5 cps khó đọc hết; qa.md đề xuất gộp cụm nếu muốn ≥ 1,5 s.

## Việc con người làm trước khi đăng

1. **Nghe hết "DANH SÁCH NGHE BẮT BUỘC"** ở trên (toàn bộ 0–85 s, kèm nhạc), theo thứ tự: **OWASP** (≈ 75,2–76,3 s), **salt** (≈ 40,2–41,0 s; nghi "soft"/"sort"/"salty"), **NIST** (≈ 20,46 s), **hash** (cuối câu ≈ 74,2 s; thêm 1,44; 18,6; 25,7 s), **SHA-256** (≈ 7,4–8,6 và 33,8 s; đánh vần "S H A"), **plaintext** (≈ 53,35 s), **key** (46,8; 49,3; 51,2; 64,2 s), **pip** (≈ 45,95 s), **RFC** (≈ 59,45 s), **byte** (≈ 9,2 và 11,7 s), **hellp** (≈ 14,4–15,6 s; chữ P cuối), **Fernet** (≈ 42,9–43,9 s), **nhịp ngắt "Theo mình, hãy hỏi trước"** (≈ 78,94 s), **nhạc "nở"** (5,7–6,0; 13,6; 56,1–56,5; 68,5 s), rồi các từ còn lại ở dòng 15. Nếu có lỗi: làm theo "Nếu nghe sai" (đổi `tts`, tạo lại nhịp, dựng lại mốc, QA delta lại).
2. Cập nhật cột `status` của `pronunciation.tsv` (hiện toàn bộ `ear?`). **Chưa đổi `stage` sang `publish-ready` khi bước 1 chưa xong.**
3. Quyết các mục ở "Việc chủ kênh quyết": cỡ chữ và `✓/✗`, 24 fps, giấy phép TTS, và các minor m3', m10, m11, m12, m13 cùng 4 cụm phụ đề ngắn (sửa hoặc chấp nhận).
4. Xem preview trên ba app: safe zone (nút UI bên phải, phụ đề y ≈ 1330–1440 so với vùng caption/tên kênh ở dưới); hai token B5e (≈ 53,7–56,3 s) đủ lâu để so; nhãn TTS ở outro không dính phụ đề; 24 fps sau khi mã hoá lại.
5. Bật nhãn AI: Facebook Reels bật, TikTok bật AI-generated, YouTube trả lời trung thực nếu Studio hỏi. Giữ nguyên dòng chân mô tả và ít nhất link S1 trên mỗi caption.
6. Mở lại S1, S4, S5, S6, S9, S3 (và S2, S8 nếu dùng) trước khi dán (publisher-prep chưa kiểm link). Đối chiếu caption với mục "Bám fact-check": **không** "kẻ tấn công chỉ có thể đoán thử", **không** "không thể giải ngược", NIST chỉ nói phần "không khả thi" và phát hiện thay đổi, vế giả mạo ghi "suy ra từ định nghĩa", không số liệu/benchmark/vụ việc/CVE, không token hay key, "Theo mình" chỉ cho câu ý kiến.
7. Đo và ghi lại những gì qa.md delta chưa có cho `exports/`: kích thước file, md5, vị trí `moov` (faststart) của bản render mới; xác nhận tên file SRT.
8. Chọn bìa: `exports/poster.jpg` (xem mục "Ảnh bìa"; lưu ý m13) hoặc frame khác thoả điều kiện. Xem crop từng nền tảng.
9. Đăng SEC-05 trước nếu chưa đăng (nhịp 4 nhắc "tập về lưu mật khẩu"). Chọn lịch đăng (SEC vào thứ 4). Con người tự đăng. Đăng xong mới ghi URL vào `status.yaml` (`published`) và chuyển stage. Agent không publish.
