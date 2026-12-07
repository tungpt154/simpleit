# Publish — 2026-089-sec03-csrf-bi-loi-dung-khi-dang-nhap

> Agent chỉ chuẩn bị. Con người nghe, kiểm tra và tự đăng; `published` trong `status.yaml` để trống. Chỉ có bản vi, bản en đang tạm dừng.

## Điều kiện đầu vào

- Fact-check: **passed** theo `status.yaml`. Vòng gốc kiểm script v1 (0 blocker, 0 major, 3 minor); ba minor (m1 "phổ biến nhất", m2 "không có header nào xác nhận được nguồn", m3 khối code `if not token or ...`) đã áp dụng, script lên v1.1. Sau đó có **Delta chữ trên hình** (storyboard, 2026-12-07): passed, thêm 2 minor (m5 thiếu file `onscreen_csrf.py` cho bản code chia đôi, đã xử lý ở bước dựng theo `research/code/README.md`; m6 thẻ ✗ không gạch ngang, đã làm theo).
- QA: `status.yaml` ghi **passed**, dựa trên **QA delta** (2026-12-07) ở cuối `qa.md`, sau khi motion-producer sửa M1 (thẻ "Ví dụ giả định" chạm dải phụ đề), m3, m4, m5. Lưu ý: phần đầu `qa.md` vẫn ghi kết luận lần đầu là **FAILED**; số đo và kết luận hiện hành chỉ lấy từ mục "QA delta". Số đo lần đầu (thẻ hở 0–3 px, true peak cũ) **không dùng** trong tài liệu này.
- **M2 (phát âm tiếng Anh) vẫn mở, ngoài gate, và BẮT BUỘC có người nghe trước khi đăng.** `pronunciation.tsv` của tập có 21 dòng thuật ngữ/số, **tất cả còn `ear?`**. ASR (Whisper tiếng Anh) nghe không ổn định ở đoạn ngắn và từ viết tắt, kể cả OWASP, nên **không thay cho nghe bằng tai**.
- `stage` giữ nguyên **`production`**. Chỉ chuyển `publish-ready` khi người nghe đã xong danh sách bên dưới và ghi kết quả vào cột `status` của `pronunciation.tsv`. Tài liệu này chỉ chuẩn bị nội dung, không phải xác nhận được phép đăng.
- Mốc thời gian nhịp lấy theo `assets/audio/vo.vi/vo.json` hiện hành (giọng Hải Đăng, gap 0,3 s, tổng 82,06 s; phim 83,00 s). `vo.json` chỉ có mốc theo **nhịp**; mốc từng thuật ngữ bên dưới lấy từ bảng M2 của `qa.md` (đo bằng cắt ASR theo `video/words.json`), người nghe vẫn nên canh dư ±0,5 s. Cột "planned" của script là ước lượng cũ, không dùng.

| Nhịp | Bắt đầu (s) | Dài (s) | Nội dung chính |
|---|---|---|---|
| 1 | 0,00 | 9,28 | ví dụ giả định, `bank.example`, tên lỗi CSRF |
| 2 | 9,58 | 10,40 | cookie tự gửi, server chỉ tin cookie thì không phân biệt được |
| (lặng 1) | 19,95–20,27 | 0,32 | nhạc + foley = 0 (theo qa.md) |
| 3 | 20,28 | 8,00 | mô phỏng Python, số dư 100 còn 40 |
| 4 | 28,58 | 12,56 | CSRF token, session |
| 5 | 41,44 | 12,56 | "Theo OWASP": Origin / Referer |
| 6 | 54,30 | 11,84 | SameSite, GET, Lax |
| 7 | 66,44 | 5,52 | XSS là lỗi khác |
| (lặng 2) | 71,91–72,25 | 0,34 | theo qa.md |
| 8 | 72,26 | 6,40 | chốt, "Theo mình" |
| 9 (outro) | 79,26 | 2,80 | "Follow kênh…" |

## DANH SÁCH NGHE BẮT BUỘC (ưu tiên cao nhất, theo yêu cầu của người dùng: phát âm tiếng Anh chuẩn)

Nghe **liền toàn bộ 0–83 s có tiếng** (tai nghe và loa ngoài), rồi xem lại một lượt tắt tiếng. Với từng thuật ngữ, câu hỏi là: có nghe ra **âm tiếng Anh đúng** không, không phải phiên âm kiểu Việt và không bị nuốt/lẫn từ.

| Ưu tiên | Thuật ngữ (chữ trong lời đọc) | Mốc (s) | Âm đúng cần nghe | ASR (Whisper en / Việt) nghe ra | Ghi nhận khi nghe |
|---|---|---|---|---|---|
| 1 | **OWASP** (nhịp 5, "Theo OWASP") | 41,7–43,1 | "ô-oát-sp" (O-WASP, đọc như một từ tiếng Anh, không đánh vần từng chữ) | "OVCAB ISV" (vo.json: "ov cap isv"); mọi biến thể thử đều FAIL | [ ] |
| 2 | **SameSite** (nhịp 6, lần 1 và lần 2) | 54,3–54,9; 59,7–60,2 | "seim-sait" (same + site) | "same cycle", "same size", "samesize" | [ ] |
| 3 | **GET** (nhịp 6, hai lần) | 61,5–61,9; 65,5–66,0 | "get" (chữ /ɡɛt/), không phải "gát/gết" hay đánh vần G-E-T | không nhận ra; ASR Việt "GST"; pronunciation.tsv ghi "GAT/Gate" | [ ] |
| 4 | **Referer** (nhịp 5) | 45,2–45,8 | "ri-fơ-rơ" (như referrer) | "refer a new" | [ ] |
| 5 | **CSRF** (nhịp 1, 4, 7) | 8,5–9,2; 29,7–30,4; 68,8–69,7 | đọc từng chữ cái "xi-ét-ar-ép" (C-S-R-F), rõ cả bốn chữ, không lẫn | "csc-f", "CSER token", "CSV app" | [ ] |
| 5b | **CSRF token** cuối (nhịp 8) | ≈ 76–78 (mốc ước lượng theo vị trí cuối nhịp; QA không đo) | như trên | vo.json: "csg app" | [ ] |
| 6 | **lax** (nhịp 6; viết thường để TTS ổn hơn) | 63,0–63,2 | "lăks" (Lax) | "Laughs"; vo.json "lux" | [ ] |
| 6 | **XSS** (nhịp 7) | 67,1–67,9 | "ếch-ét-ét" (X-S-S) | "Go EKSS" | [ ] |
| 6 | **bank example** (nhịp 1; TTS đọc tách "bank example") | 1,6–2,4 | "bank example" hai từ rõ, đi liền "ví dụ giả định" | "bank example." (khớp) | [ ] |
| 6 | **cookie** | 11,3; 16,6; 23,6; 63,6 | "cú-ki" kiểu tiếng Anh (cookie) | "copy", "a cookie", "one cookie" | [ ] |
| 6 | **token** | 30,4; 31,8; 34,0; 35,0 | "tô-kần" (token) | "token", "show token" (Việt: "so" nghe "show") | [ ] |
| 6 | **session** | 31,2–31,5 | "sé-shần" (session) | "session" (khớp) | [ ] |
| 6 | **Origin / origin** | 44,2; 46,2; 53,1 | "o-ri-jin" (Origin) | "Origin." (khớp) | [ ] |
| 6 | **site** (nhịp 2 "site đích", nhịp 5 "site của mình") | 11,8–12,1 (nhịp 2) | "sait" | ASR Việt "-dick"/"sai"; vo.json nhịp 2 "dick", nhịp 5 "sai" | [ ] |

Ghi chú bắt buộc về danh sách trên:

- **ASR không thay cho nghe.** Mọi dòng "ASR nghe ra" chỉ để xếp thứ tự ưu tiên. ASR báo FAIL cũng có thể là nhiễu ASR (ví dụ GET), và ASR báo PASS cũng chưa chứng minh tai nghe đúng.
- **Mốc SameSite:** `qa.md` (QA delta) và `pronunciation.tsv` nói "3 lần", nhưng lời đọc nhịp 6 trong `vo.json` chỉ có **2 lần** "SameSite" (đầu nhịp và "hãy đặt SameSite rõ ràng"); `asr_diffs` cũng ghi 2 lần. Nghe cả nhịp 6 (54,3–66,1 s) và ghi số lần thực tế nghe thấy.
- **Mốc CSRF nhịp 8** là mốc suy ra, không phải số đo; nghe lại 76–79 s.
- Thêm vào lượt nghe: **cặp "chuyển/truyền"** ở nhịp 1 (vo.json `asr_diffs`: chuyển ↔ truyền; lời đúng là "gửi request **chuyển** tiền"), "100 → một trăm", "40 → bốn mươi" (nhịp 3, ≈ 25–28 s), "trình duyệt" ở nhịp 2 (ASR nghe "chình").
- **Nhạc có át lời không** (ưu tiên ngang mục 1): chú ý đoạn stab kèn đồng ở các điểm cắt (9,58; 20,28; 28,58; 41,44; 54,30; 66,44; 72,26) và nhạc nền ở 41–54 s, nơi có thuật ngữ khó (OWASP, Referer). QA không kết luận được bằng số; cần tai người.
- **Hai khoảng lặng thật** 19,95–20,27 s và 71,91–72,25 s có tự nhiên không, có giống lỗi mất tiếng không. Khoảng im 82,69–83,0 s ở cuối là bình thường.
- **Nhịp 4–5 (đọc đúng nguyên văn bản v1.1):** "Cách phòng phổ biến nhất là CSRF token" và "Không có header nào xác nhận được nguồn thì cũng từ chối, vì thiếu header không chứng minh là cùng origin". Nghe đủ chữ, không nuốt.
- **Outro từ 79,26 s:** đúng nguyên văn "Follow kênh và ấn thích để không bỏ lỡ video mới!", không có tiếng thừa. Nhãn trên hình "Giọng đọc tạo bằng TTS (AI)" hiện ở cảnh cuối.
- **Xem tắt tiếng:** frame đầu thấy đủ `trang khác`, `request chuyển tiền`, `bank.example`, `đã đăng nhập` và thẻ `Ví dụ giả định` (không chồng lên phụ đề, hở 30 px theo QA delta).

**Nếu nghe sai (một thuật ngữ nghe ra âm khác, nuốt chữ, hoặc rõ ràng là phiên âm kiểu Việt):**

1. Ghi lại thuật ngữ, mốc giây và nghe ra gì vào cột `note` của `pronunciation.tsv`; đổi `status` từ `ear?` sang `fail` cho dòng đó.
2. Đổi biến thể ở cột `tts` của dòng đó (tách chữ cái như `C S R F`, tách từ ghép như `same site`, `ri fơ rơ` chỉ khi mọi biến thể tiếng Anh đều FAIL; xem `series/tech-shorts/style.md`, mục "Phát âm tiếng Anh của thuật ngữ"). Thử bằng `scripts/tts/tts.sh scripts/tts/en_check.py "<TỪ>=<biến thể 1>|<biến thể 2>"` để chọn ứng viên, rồi **nghe lại** ứng viên đó.
3. Tạo lại **chỉ nhịp liên quan** (OWASP, Referer: nhịp 5; SameSite, GET, lax: nhịp 6; CSRF: nhịp 1/4/7/8; bank example: nhịp 1), chạy lại timing/`align.py`, render lại, đo lại tâm x=540 và loudness, rồi **QA lại** (delta). Không sửa phụ đề cho khớp một lời đọc sai, và **không cắt thuật ngữ khỏi lời**.
4. Sau khi nghe đạt: ghi `ok` vào cột `status`, rồi mới chuyển `stage` sang `publish-ready`.

## Thông tin chung

- **Nội bộ (không đưa lên caption):** mã tập SEC-03, tập 3/30 của series SEC, đồng thời là tập 89 trong thư mục episode (chuỗi 210 tập công nghệ). Pillar An ninh mạng & bảo mật, công cụ Lemo-Opuscar, style `spy-titles` (giấy cắt). Khái niệm: trình duyệt tự gửi cookie của site đích kèm request, kể cả khi request do trang khác kích hoạt; nếu server chỉ dựa vào cookie thì không phân biệt được request thật và request giả (CSRF); CSRF token là cách phòng phổ biến; kiểm Origin/Referer (theo OWASP) và SameSite chỉ là lớp bổ sung; không dùng GET để đổi trạng thái; XSS là lỗi khác và có thể vượt qua biện pháp chống CSRF. Demo là mô phỏng Python thuần trên dữ liệu giả.
- **File:** `exports/sec03-csrf-bi-loi-dung-khi-dang-nhap.vi.mp4`. Số đo **theo `qa.md` (QA delta, bản dựng lại 2026-12-07)**: 1080×1920, H.264 + AAC 48 kHz stereo, **24 fps**, 83,00 s; −14,1 LUFS, LRA 1,6 LU, true peak −2,2 dBTP (đạt docs/04 ≤ −1 dBTP và mức riêng −1,5). Publisher-prep không có shell nên **chưa đo lại, chưa lấy md5**. Tên file không theo quy ước `<id>.<lang>.<platform|all>.mp4` của docs/04 (không ảnh hưởng việc đăng).
- **SRT:** `exports/subtitles_vi.srt`, 33 cue (theo qa.md, khớp `vo.json`, có câu outro), mỗi cue ≤ 2 dòng, dòng dài nhất 30 ký tự. Phụ đề đã burn vào hình. Số viết bằng chữ số ("100", "40") như trên hình.
- **Giọng:** VieNeu v3 Turbo, Hải Đăng, chạy local. Giấy phép: xem mục "Việc chủ kênh quyết" bên dưới. Font League Gothic, League Spartan, JetBrains Mono (OFL), opentype.js (MIT), nhạc mẫu CC0, foley tự tạo: `assets/LICENSES.md`.
- **Ảnh bìa:** `exports/poster.jpg`, 1080×1920 (đã xem). Khung ở cuối nhịp 1 (≈ 9 s, câu phụ đề "Lỗi này tên là CSRF."): chữ `CSRF` đã ráp, silhouette, thẻ `request chuyển tiền`, khối `bank.example` với thẻ `đã đăng nhập`, huy hiệu cookie, thẻ **`Ví dụ giả định`**. Không có form, URL hay mã tấn công, không có chip mã tập. Mốc giây chính xác của frame chưa được ghi trong qa.md. Nếu chọn frame khác, phải còn cả `bank.example` lẫn `Ví dụ giả định`; không dùng khung outro. Xem lại crop từng nền tảng vì phụ đề nằm ở y 1296–1438.
- **Nhãn AI (giọng TTS)** theo `series/tech-shorts/publish-notes.md` và docs/04:
  - Facebook Reels: **bật** công cụ khai báo AI (giọng TTS thuộc diện "realistic-sounding audio that was digitally created or altered").
  - TikTok: **bật** nhãn AI-generated (chưa xác minh điều kiện bắt buộc; lựa chọn an toàn).
  - YouTube Shorts: không bắt buộc với hoạt hình đồ hoạ theo tiêu chí hiện tại; vẫn giữ dòng TTS trong mô tả và trả lời trung thực nếu Studio hỏi về giọng tổng hợp.
  - Trên hình đã có nhãn "Giọng đọc tạo bằng TTS (AI)" ở cảnh cuối. Chính sách nền tảng đổi thường xuyên; kiểm lại giao diện lúc đăng, publisher-prep không xác minh lại chính sách.
- **Lịch đăng:** con người chọn, giờ Việt Nam. Theo lịch xoay vòng (§9 của backlog), SEC đăng vào **thứ 4**. Agent không lên lịch, không đăng.
- **Thứ tự phát hành:** không có phụ thuộc cứng. Video không nhắc "tập trước" hay "tập sau". Chỉ có một liên hệ mềm: nhịp 7 nói "Nếu app có XSS ... Đó là lỗi khác", và SEC-02 (XSS) là tập ngay trước theo series. Nên đăng SEC-02 trước SEC-03 nếu cả hai đã sẵn sàng, nhưng đăng theo thứ tự khác vẫn đúng nội dung. Không hứa ngày.
- **Chân mô tả bắt buộc**, nguyên văn trên cả ba nền tảng (không biến thể). Đây không phải tập EXP nên không thêm dòng "tình huống giả định" của EXP; không dùng dòng "làng hư cấu".

```text
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- **Khi phải cắt vì giới hạn ký tự** (giới hạn từng nền tảng chưa xác minh, theo docs/04): cắt đoạn diễn giải và nguồn phụ trước. Luôn giữ **ít nhất một link hạng A (S1, OWASP CSRF Prevention Cheat Sheet)** và dòng chân mô tả. Nguồn đầy đủ để ở mô tả YouTube và comment ghim.
- **Hashtag:** 5 thẻ, không dấu, chữ thường; riêng `#Shorts` viết hoa (chỉ YouTube). Chưa có hashtag kênh, không tự đặt, không có thẻ mã tập. Bộ thẻ dùng (lấy từ nháp storyboard): `#csrf #baomat #websecurity #python #laptrinh`.
- **Quy tắc nội dung bảo mật (bắt buộc cho caption):** khung phòng thủ và giáo dục; nói rõ `bank.example` là **ví dụ giả định** và demo là mô phỏng trên dữ liệu giả; **không** có form/HTML/URL tấn công, auto-submit, cách vượt SameSite hay token, login CSRF, JSON CSRF, CORS; không hướng dẫn thử trên hệ thống thật.
- **Số và tên:** tập không có số liệu thật, tên công ty/sản phẩm, CVE, thống kê, thứ hạng OWASP Top 10, phiên bản hay năm trình duyệt. Hai số `100` và `40` chỉ là số trong demo giả. Tên dùng được: CSRF, XSS, cookie, token, session, Origin, Referer, SameSite, Lax, GET, OWASP, MDN, Python.

### Nguồn

ID và URL lấy từ `research/sources.md` của tập này (sources.md ghi các trang đã mở ngày 2026-12-07). Publisher-prep không có công cụ web nên **chưa kiểm link** ở lượt này; người đăng mở lại trước khi dán.

| ID | Hạng | Nguồn / URL | Hỗ trợ |
|---|---|---|---|
| S1 | A | OWASP Cheat Sheet Series, Cross-Site Request Forgery Prevention — https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html | định nghĩa CSRF; server không phân biệt request hợp lệ và request giả có xác thực; synchronizer token "one of the most popular and recommended"; Origin rồi Referer; thiếu header/`Origin: null` không phải bằng chứng cùng origin; không dùng GET để đổi trạng thái; SameSite là defense-in-depth, không thay thế; "Always set SameSite explicitly"; XSS vượt được biện pháp chống CSRF |
| S2 | A (B theo mục đích) | OWASP Community, Cross Site Request Forgery (CSRF) — https://community.owasp.org/attacks/csrf | CSRF buộc người dùng đã đăng nhập thực hiện hành động ngoài ý muốn; trình duyệt tự gửi credential. Trang xếp "referrer validation" ở nhóm không hiệu quả, **trái với S1** nên không dùng cho ý Origin/Referer |
| S3 | A | MDN, Cross-site request forgery (CSRF) — https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/CSRF | định nghĩa; request mang credential thật của người dùng; CSRF token là phòng thủ chính đầu tiên; SameSite là defense in depth; tránh GET đổi trạng thái. **Không** nói về Origin/Referer và **không** nêu mặc định SameSite |
| S4 | A | MDN, Set-Cookie header (mục SameSite) — https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie | Lax gửi cookie khi điều hướng top-level từ site khác bằng safe method; "Some browsers use Lax as the default" (**không** dùng để nêu mặc định) |
| S6 | A (tự chạy) | `research/code/demo.py`, `output.txt` (Python 3.9.6) | cookie-only: real 200, forged 200, số dư 100 → 40; token: forged 403, wrong 403, real 200; Origin: forged 403, thiếu Origin 403. Không có URL |

Không dùng S5 (IETF draft rfc6265bis, vẫn là draft) trong caption. Caption dùng S1 (bắt buộc), thêm S3 nếu còn chỗ. Không dùng nguồn nào ngoài bảng này.

### Bám fact-check

- **Giữ hedge của script, không nói tuyệt đối.** Không viết "luôn", "chắc chắn", "mọi", "tuyệt đối", "chống được mọi CSRF", "an toàn tuyệt đối". Không viết CSRF token là cách "duy nhất"; viết "một cách phổ biến và được khuyến nghị" (S1) hoặc đúng lời video "phổ biến nhất" kèm "Theo OWASP"/"theo S1" khi cần.
- **Điều kiện "server chỉ dựa vào cookie".** Chỉ viết "nếu server chỉ tin cookie thì không phân biệt được request thật và giả" (S1). Không viết "trình duyệt nào cũng bị CSRF" hay "bị lừa là mất tiền".
- **Origin/Referer là lớp bổ sung và gán cho OWASP (S1).** Không gán cho MDN (S3 không nhắc). Không viết "chỉ cần kiểm Referer là đủ" hay "Referer luôn đáng tin". Có thể viết: theo OWASP, kiểm Origin, hoặc Referer nếu thiếu Origin; không có header nào xác nhận được nguồn thì từ chối. Không viết "thiếu một header là từ chối" (khi còn Referer thì vẫn kiểm Referer).
- **SameSite:** chỉ là lớp bổ sung, không thay được token (S1, S3). Viết "hãy đặt SameSite rõ ràng, đừng giả định trình duyệt nào cũng tự bật". **Không nêu mặc định** của trình duyệt, phiên bản hay năm; không viết "Lax chặn POST" hay "SameSite đã giải quyết CSRF". Lax vẫn gửi cookie khi điều hướng từ trang khác bằng GET (S1, S4).
- **GET:** viết "không dùng GET để đổi trạng thái" (S1, S3). Không viết "dùng POST là an toàn".
- **XSS:** viết "nếu app có XSS, các biện pháp chống CSRF có thể bị vượt qua; đó là lỗi khác" (S1). Không đi sâu XSS, không viết "XSS luôn vượt được".
- **Demo là mô hình đơn giản:** việc trình duyệt tự gửi cookie là **giả định lấy từ S2/S3**, không do code chứng minh. Chỉ nói "mô phỏng bằng Python, dữ liệu giả". Không khẳng định hệ thống thật hành xử y hệt.
- **Chỉ ví dụ giả định:** `bank.example` luôn đi kèm "ví dụ giả định" trong cùng đoạn caption. Không dựng vụ việc ngân hàng thật, không nêu số tiền thật.
- **Không** nhắc "CSRF nằm ở hạng mấy của OWASP Top 10", "bao nhiêu % site", "đã hết thời" (không có nguồn).
- **Opinion:** duy nhất câu "Theo mình, request nào đổi trạng thái cũng nên có CSRF token" (nhịp 8, cả VO lẫn hình). Mọi câu ý kiến thêm vào caption phải mở bằng "Theo mình". Không có EXPERIENCE. Phần giả định: `bank.example` và việc chuyển tiền (ASSUMPTION), mô hình cookie tự gửi (ASSUMPTION).

## TikTok

Caption vi:

```text
Ví dụ giả định: bạn đang đăng nhập bank.example, rồi mở một trang khác. Trình duyệt có thể bị lừa gửi request chuyển tiền tới ngân hàng. Lỗi này tên là CSRF.

Trình duyệt tự gửi cookie của site đích kèm request. Nếu server chỉ tin cookie thì không phân biệt được request thật và request giả. Video mô phỏng bằng Python trên dữ liệu giả.

Cách phòng phổ biến là CSRF token. Theo OWASP, kiểm Origin hoặc Referer và đặt SameSite rõ ràng là lớp bổ sung. Đừng dùng GET để đổi trạng thái.

Nguồn hạng A: OWASP https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#csrf #baomat #websecurity #python #laptrinh
```

Bật nhãn AI-generated. Bản en tạm dừng.

## YouTube Shorts

Tiêu đề: **CSRF: bị lợi dụng khi đang đăng nhập**

Biến thể: **CSRF là gì? Bị lợi dụng khi đang đăng nhập (ví dụ giả định)**

Mô tả vi:

```text
Ví dụ giả định: bạn đang đăng nhập bank.example, rồi mở một trang khác. Trình duyệt có thể bị lừa gửi request chuyển tiền tới ngân hàng. Lỗi này tên là CSRF. Đây là video giáo dục: bank.example là ví dụ giả định, demo là mô phỏng Python trên dữ liệu giả.

Vì sao? Trình duyệt tự gửi cookie của site đích kèm request, kể cả khi request do trang khác kích hoạt. Nếu server chỉ dựa vào cookie, nó không phân biệt được request thật với request giả. Mô hình đơn giản trong video cho thấy server chỉ kiểm cookie chấp nhận cả hai: số dư từ 100 còn 40. Việc trình duyệt tự gửi cookie là giả định của mô hình, không phải điều code chứng minh.

Cách phòng phổ biến là CSRF token: mỗi session một token bí mật, khó đoán; server so token trong request với token đã lưu. Trang khác không có token nên request giả bị từ chối, còn request thật vẫn qua.

Lớp bổ sung: theo OWASP, kiểm Origin, hoặc Referer nếu thiếu Origin; không có header nào xác nhận được nguồn thì từ chối. SameSite cũng chỉ là lớp bổ sung, không thay được token: hãy đặt SameSite rõ ràng, đừng giả định trình duyệt nào cũng tự bật. Đừng dùng GET để đổi trạng thái, vì Lax vẫn gửi cookie khi điều hướng từ trang khác bằng GET.

Nếu app có XSS, các biện pháp chống CSRF có thể bị vượt qua. Đó là lỗi khác.

Theo mình, request nào đổi trạng thái cũng nên có CSRF token.

Nguồn:
S1 — OWASP, CSRF Prevention Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html
S3 — MDN, Cross-site request forgery (CSRF): https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/CSRF
S4 — MDN, Set-Cookie (SameSite): https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie
Kết quả mô phỏng chạy thật trên Python 3.9.6.

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#csrf #baomat #websecurity #python #laptrinh #Shorts
```

Ghi chú: mô tả có 3 nguồn (S1, S3, S4); nếu YouTube cắt, bỏ S4 rồi S3 trước, giữ S1 và dòng TTS. Tiêu đề chính 36 ký tự, biến thể khoảng 62 ký tự (cả hai dưới 100). Phụ đề đã burn vào hình; chỉ upload `subtitles_vi.srt` làm phụ đề rời nếu cần, và xem preview để tránh hai lớp phụ đề chồng nhau. Khai báo giọng tổng hợp trung thực nếu Studio hỏi. Bản en tạm dừng.

## Facebook Reels

Caption vi:

```text
Ví dụ giả định: đang đăng nhập bank.example, mở một trang khác, trình duyệt có thể bị lừa gửi request chuyển tiền tới ngân hàng. Lỗi này tên là CSRF. Video mô phỏng bằng Python trên dữ liệu giả.

Trình duyệt tự gửi cookie kèm request. Nếu server chỉ tin cookie thì không phân biệt được request thật và request giả. Cách phòng phổ biến là CSRF token; Origin/Referer (theo OWASP) và SameSite chỉ là lớp bổ sung. Đừng dùng GET để đổi trạng thái.

Theo mình, request nào đổi trạng thái cũng nên có CSRF token.

Nguồn hạng A: OWASP https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html
Đọc thêm (MDN): https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/CSRF

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#csrf #baomat #websecurity #python #laptrinh
```

Bật công cụ khai báo AI khi đăng. Bản en tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Ứng dụng của bạn có request nào đổi trạng thái (chuyển tiền, đổi email, xoá dữ liệu) mà server chỉ kiểm cookie không? Bạn đang chặn bằng CSRF token hay bằng cách khác?**

Nội dung ghim:

> Tóm tắt (ví dụ giả định, mô phỏng Python trên dữ liệu giả): trình duyệt tự gửi cookie của site đích kèm request, kể cả khi request do trang khác kích hoạt; nếu server chỉ tin cookie thì không phân biệt được request thật và giả. Cách phòng phổ biến là CSRF token (mỗi session một token bí mật, khó đoán). Theo OWASP, kiểm Origin hoặc Referer và đặt SameSite rõ ràng là lớp bổ sung, không thay token; đừng dùng GET để đổi trạng thái; nếu app có XSS thì biện pháp chống CSRF có thể bị vượt qua. Nguồn A: S1 https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html ; S3 https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/CSRF ; S4 https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie

Khi trả lời comment:
- Giữ khung giáo dục và phòng thủ. Không đưa form/HTML/URL tấn công, không hướng dẫn thử trên hệ thống thật, không chỉ cách vượt token hay SameSite. Nếu ai xin "đoạn code để thử trên trang X", nhắc video chỉ là mô phỏng trên dữ liệu giả.
- Ai hỏi "SameSite có đủ không": theo OWASP (S1) và MDN (S3) nó là lớp bổ sung, không thay token; hãy đặt rõ ràng. **Không trả lời về mặc định của từng trình duyệt hay phiên bản** (video và nguồn đã duyệt không nêu).
- Ai hỏi "kiểm Referer có đủ không": theo S1 là lớp bổ sung (kiểm Origin, thiếu thì Referer, không xác nhận được nguồn thì từ chối); lưu ý trang S2 (OWASP Community) xếp referrer validation ở nhóm không hiệu quả, nên không nói "đủ". Gán cho OWASP, không gán MDN.
- Ai hỏi về JSON/API, CORS, login CSRF, Fetch metadata: video không nói tới; trả lời "để dành cho tập sau" hoặc dẫn S3 (MDN liệt kê Fetch metadata). Không tự suy diễn.
- Ai hỏi XSS: là lỗi khác, có thể vượt biện pháp chống CSRF (S1); xem tập về XSS trong cùng chuỗi nếu đã đăng. Không đi vào cách khai thác.
- Không đưa thống kê, CVE, vụ việc thật hay xếp hạng OWASP Top 10.
- Nếu người xem kể sự cố thật: không trích tên khách hàng, tên công ty hay dữ liệu nội bộ.

## Gợi ý tập tiếp theo

- **Cùng series SEC (backlog, SEC-04):** **"Authentication khác Authorization thế nào?"** (biết người dùng là ai không đồng nghĩa họ được phép truy cập), dự kiến thứ 4 tuần sau. Thư mục tập: `episodes/2026-090-sec04-authentication-khac-authorization/`.
- **Lịch xoay vòng (§9):** SEC đăng thứ 4, nên video kế tiếp là SWE ngày thứ 5, **tập SWE kế tiếp chưa đăng theo thứ tự backlog**. Người điều phối xác nhận tập SWE nào đã đăng; publisher-prep không có danh sách đã đăng nên không tự chọn.
- Có thể dẫn về sau (không hứa ngày): **"Cookie HttpOnly và Secure để làm gì?"** (SEC-18) và **"Cookie, Session và Local Storage"** (IT-08) cho người hỏi về cookie.

## Việc chủ kênh quyết

1. **Cỡ chữ dưới docs/04 (m1):** phụ đề 40–44 px (docs/04: nội dung ≥ 44 px), code 34 px (docs/04: code ≥ 36 px), nhãn nhỏ 30 px. Mục mở đã biết của chuỗi; QA chỉ ghi minor. Chủ kênh quyết: chấp nhận cho tập này, hay yêu cầu motion-producer tăng cỡ chữ (có thể phải bớt chữ trên hình hoặc chia lại bố cục) rồi QA lại. Xem trên điện thoại thật.
2. **24 fps chưa thử nền tảng thật (m2):** docs/04 ghi 24 fps là chuẩn của Lemo nhưng chưa xác nhận với từng nền tảng. Đăng nháp/riêng tư trên từng nền tảng và xem phim sau khi nền tảng mã hoá lại (giật hình, ở chuyển cảnh nhanh, lia dọc S4, đẩy máy S3 ở 40, pull-out outro).
3. **Giấy phép VieNeu-TTS** trong `assets/LICENSES.md` đang ghi chung "xem `scripts/tts/`". Thông tin có sẵn trong repo, chỉ ghi lại đúng như sau, **không có tên giấy phép gốc của mô hình** trong các file đã đọc (`scripts/tts/README.md` không tồn tại): (a) `series/dinh-sinh/publish-notes.md` (mục "Cập nhật 2026-10-26"): người làm xác nhận licence TTS VieNeu v3 Turbo **được phép** dùng; (b) `assets/LICENSES.md` của tập 063: "đã được người dùng xác nhận (2026-11-27)". Ô license của tập này đã được điền theo hai ghi nhận đó (xem `assets/LICENSES.md`). Chủ kênh nên bổ sung tên và phiên bản giấy phép gốc nếu có, vì hiện chỉ dựa vào xác nhận của người dùng.

## Việc con người làm trước khi đăng

1. **Nghe hết "DANH SÁCH NGHE BẮT BUỘC"** ở trên (toàn bộ 0–83 s, kèm nhạc), ưu tiên theo thứ tự: OWASP (41,7–43,1 s), SameSite (54,3–54,9 và 59,7–60,2 s), GET (61,5–61,9 và 65,5–66,0 s), Referer (45,2–45,8 s), CSRF (8,5–9,2; 29,7–30,4; 68,8–69,7 s và nhịp 8), rồi lax ≈ 63 s, XSS ≈ 67,1 s, bank example 1,6–2,4 s, cookie/token/session/Origin/site. Nghe thêm nhạc có át lời không và hai khoảng lặng. Nếu có lỗi: làm theo "Nếu nghe sai" (đổi `tts`, render lại nhịp, QA lại).
2. Cập nhật cột `status` của `pronunciation.tsv` (21 dòng còn `ear?`). **Chưa đổi `stage` sang `publish-ready` khi bước 1 chưa xong.**
3. Quyết 3 mục ở "Việc chủ kênh quyết" (cỡ chữ, 24 fps, giấy phép TTS).
4. Xem preview trên ba app: safe zone (nút UI bên phải, phụ đề y 1296–1438 so với vùng caption/tên kênh ở dưới); thẻ `Ví dụ giả định` không bị che; 24 fps sau khi mã hoá lại.
5. Minor còn mở của QA delta (không chặn gate): m1 cỡ chữ, m2 24 fps (xem trên); cụm chính chạm y = 250 ở S4 (lia dọc) và tràn khi đẩy máy S3 (27,5–28 s), đúng như producer ghi; nên giữ khoảng cách cụm chính tới phụ đề ≥ 20 px (17 px ở S2/S3/S6, đã chấp nhận). Hai mảnh giấy liền kề chạm mép ở 8,0–8,2 s là chủ ý.
6. Bật nhãn AI: Facebook Reels bật, TikTok bật AI-generated, YouTube trả lời trung thực nếu Studio hỏi. Giữ nguyên dòng chân mô tả và ít nhất link S1 trên mỗi caption.
7. Mở lại S1, S3, S4 trước khi dán (publisher-prep chưa kiểm link). Đối chiếu caption với mục "Bám fact-check": không "luôn/chắc chắn/duy nhất", không nêu mặc định SameSite, Origin/Referer gán OWASP, `bank.example` luôn kèm "ví dụ giả định", không số liệu/CVE.
8. Chọn bìa: `exports/poster.jpg` (khung cuối nhịp 1, có đủ `bank.example` và `Ví dụ giả định`) hoặc frame khác thoả cùng điều kiện. Xem crop từng nền tảng.
9. Chọn lịch đăng (SEC vào thứ 4; nên đăng SEC-02 trước nếu sẵn sàng). Con người tự đăng. Đăng xong mới ghi URL vào `status.yaml` (`published`) và chuyển stage. Agent không publish.
