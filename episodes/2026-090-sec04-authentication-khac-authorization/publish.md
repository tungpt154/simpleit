# Publish — 2026-090-sec04-authentication-khac-authorization

> Agent chỉ chuẩn bị. Con người nghe, kiểm tra và tự đăng; `published` trong `status.yaml` để trống. Chỉ có bản vi, bản en đang tạm dừng.

## Điều kiện đầu vào

- Fact-check: **passed** theo `status.yaml`. Vòng gốc kiểm script v1 (0 blocker, 0 major, 4 minor); bốn minor (N7 "ẩn nút", N3 `None` chưa in ra, N1/N6 khoảng trắng và dòng 33 ký tự, thời lượng) đã áp dụng, script lên **v1.1**. Sau đó có **Delta chữ trên hình** (storyboard, 2026-12-07): passed, 0 blocker, 0 major, 2 minor (M1 ảnh "thẻ ra vào" dễ đọc thành quyền vào cửa: đã đổi sang thẻ nhân viên có ảnh và tên; M2 dấu ✓ chỉ sát dòng `login`/`deny by default`, sơ đồ B7 không vẽ Server trả dữ liệu hay ✓ cho request: đã làm theo, qa.md xác nhận).
- QA: `status.yaml` ghi **passed**, dựa trên **QA delta** (2026-12-07) ở cuối `qa.md`, sau khi motion-producer sửa MAJ-1 (tâm x=540, bỏ rung tay), MAJ-2 (nam châm/khung đè chữ), MAJ-3 (ghi chú B7 chưa kịp viết xong). Lưu ý: phần đầu `qa.md` vẫn ghi kết luận lần đầu là **FAILED** (0 blocker, 3 major, 9 minor); số đo và kết luận hiện hành chỉ lấy từ mục "QA delta" và "Sửa sau QA". Số đo lần đầu (tâm lệch tới −3,5 px, nam châm đè chữ) **không dùng** trong tài liệu này.
- **Phát âm tiếng Anh vẫn mở, ngoài gate, và BẮT BUỘC có người nghe trước khi đăng.** `pronunciation.tsv` của tập có 22 dòng thuật ngữ/số, **tất cả còn `ear?`**. ASR (Whisper tiếng Anh; align tiếng Việt làm lệch cửa từ) nghe không ổn định ở đoạn ngắn và từ viết tắt, kể cả OWASP, nên **không thay cho nghe bằng tai**.
- `stage` giữ nguyên **`production`**. Chỉ chuyển `publish-ready` khi người nghe đã xong danh sách bên dưới và ghi kết quả vào cột `status` của `pronunciation.tsv`. Tài liệu này chỉ chuẩn bị nội dung, không phải xác nhận được phép đăng.
- Mốc nhịp lấy theo `assets/audio/vo.vi/vo.json` hiện hành (giọng Hải Đăng, gap 0,3 s, tổng 76,34 s gồm outro; phim 77,29 s theo qa.md delta, tức giữ khung cuối ≈ 1 s). `vo.json` chỉ có mốc theo **nhịp**; mốc từng thuật ngữ bên dưới lấy từ `qa.md` (các mốc ghi "≈") hoặc suy theo vị trí trong nhịp (ghi rõ "ước lượng"). Người nghe canh dư ±0,5 s. Cột "planned" của script là kế hoạch cũ, không dùng.

| Nhịp | Bắt đầu (s) | Dài (s) | Nội dung chính |
|---|---|---|---|
| 1 | 0,00 | 7,36 | An đăng nhập đúng password, vẫn đọc được ghi chú của Bình (demo dữ liệu giả) |
| 2 | 7,66 | 12,32 | authentication = bạn là ai; authorization = bạn được phép làm gì; thông thường authentication đến trước |
| 3 | 20,28 | 4,08 | hàm `login`, đúng trả user, sai trả `None` |
| 4 | 24,66 | 5,20 | bản đầu chỉ cần có user là trả tài liệu bất kỳ |
| 5 | 30,16 | 6,16 | bản sửa: chỉ owner hoặc admin, còn lại bị từ chối, deny by default |
| 6 | 36,62 | 13,18 | HTTP 401, 403, 404 |
| 7 | 50,10 | 8,48 | kiểm quyền ở server, trên mỗi request; ẩn nút chỉ cải thiện UX |
| 8 | 58,88 | 4,96 | Broken Access Control hạng 1 OWASP Top 10 bản 2025 |
| 9 | 64,14 | 8,80 | tóm lại, "Theo mình" |
| 10 (outro) | 73,54 | 2,80 | "Follow kênh…" (kết thúc 76,34) |

Khoảng cách giữa các nhịp là 0,3 s (chuẩn `vo.json`), riêng nhịp 9 → outro là 0,6 s (72,94 → 73,54). Không có khoảng lặng thêm.

## DANH SÁCH NGHE BẮT BUỘC (ưu tiên cao nhất, theo yêu cầu của người dùng: phát âm tiếng Anh chuẩn)

Nghe **liền toàn bộ 0–77 s có tiếng** (tai nghe và loa ngoài), rồi xem lại một lượt tắt tiếng. Với từng thuật ngữ, câu hỏi là: có nghe ra **âm tiếng Anh đúng** không, không phải phiên âm kiểu Việt và không bị nuốt/lẫn từ. Thứ tự dưới đây là thứ tự ưu tiên của `qa.md` (QA delta).

| Ưu tiên | Thuật ngữ (chữ trong lời đọc; `tts` trong `pronunciation.tsv`) | Mốc (s) | Âm đúng cần nghe | ASR (Whisper en / vo.json) nghe ra | Ghi nhận khi nghe |
|---|---|---|---|---|---|
| 1 | **None** (nhịp 3, "sai thì trả None"; `tts` = "Nunn") | ≈ 24,0 (qa.md; nhịp 3 kết thúc 24,36) | /nʌn/ ("nân", như từ *none*, cũng như *nun*), **không** "nần", "nờn", "non", "nâng" | vo.json "nần"; Whisper-en "nâng"; `None` viết thường bị nghe "man"/"non" (FAIL); "Nunn" nghe ra NUN | [ ] |
| 2 | **OWASP Top 10** (nhịp 8; `tts` = "Owe wasp Top ten") | ≈ 58,9–62 (qa.md) | tên **OWASP** đọc như một từ ("ô-oát-sờ-p", O-WASP), rồi "Top ten"; **không** nghe thành hai từ rời "owe" + "wasp" hay lạ tai | vo.json "owasd"; mọi biến thể khác (OWASP, O W A S P, Oh wasp) FAIL ASR, "Owe wasp" PASS | [ ] |
| 3 | **HTTP** (nhịp 6, "Trên HTTP, 401…") | ≈ 37 (qa.md; nhịp 6 bắt đầu 36,62) | đọc từng chữ cái "H-T-T-P" (ếch-ti-ti-pi), rõ cả bốn chữ | ASR-en PASS khi viết liền; trong ô cửa B6 lại ra rỗng | [ ] |
| 4 | **Broken Access Control** (nhịp 8, đầu nhịp) | đầu nhịp 8, ≈ 58,9–60,5 (ước lượng) | "bró-kần ắc-sét cần-trôl" (broken access control), ba từ rõ | "broken access", "Control" nhiễu | [ ] |
| 5 | **owner** / **admin** / **deny by default** (nhịp 5; `tts` = "deny-by-default") | 31,9–36 (qa.md) | "ô-nờ" (owner); "ét-min" (admin); "đi-nai bai đi-fôlt" (deny by default), ba từ liền, không nuốt | owner ra "See you on the next one" (nhiễu); admin "or admin"; "deny by default" viết rời nghe "Deny Default" (FAIL), viết gạch nối PASS | [ ] |
| 6 | **login** / **user** (nhịp 3; "user" cả nhịp 4 và 9) | nhịp 3 20,3–24,4; nhịp 4 24,7–29,9; nhịp 9 64,1–72,9 (theo nhịp, không có mốc từng từ) | "lóg-in" (login); "diu-dờ" (user) | login "Hamlok in"; user "The user side", "and user is chat", "user name" | [ ] |
| 7 | **client** / **server** / **request** (nhịp 6, 7) | nhịp 6 server và request ≈ 40–47 (ước lượng); nhịp 7 50,1–58,6 | "clai-ần" (client); "sơ-vờ" (server); "ri-quét" (request) | client rỗng; request "the requests", rỗng ở B7; server "a server" | [ ] |
| 8 | **authentication** / **authorization** (nhịp 1, 2, 9) | nhịp 1 cuối ≈ 5,6–7,3; nhịp 2 nhiều lần (7,66–19,98); nhịp 9 đầu ≈ 64,1–68 (ước lượng) | hai từ khác nhau rõ: "o-then-ti-kây-shần" và "o-thờ-ri-zây-shần"; đừng lẫn nhau, nhất là ở nhịp 2 (câu "Authentication … bạn là ai" và "Authorization … bạn được phép làm gì") | ASR-en PASS cả hai ở B1, B2 cuối, B9; B2 đầu ra "authentication channel" (cửa sổ lệch) | [ ] |
| 9 | **Bình** (nhịp 1 "ghi chú của Bình"; nhịp 4 "tài liệu của Bình") | nhịp 1 ≈ 3–4 (storyboard: vòng đỏ vẽ ở +3,0); nhịp 4 cuối ≈ 28,5–29,9 (ước lượng) | "Bình" thanh huyền, rõ âm đầu b; không thành "mình"/"trú" | ASR nghe "mình" (B4), "chú→trú" (B1) | [ ] |
| 10 | **401 / 403 / 404**, **2025**, "số 1", "10" (nhịp 6, 8) | nhịp 6 36,6–49,8; nhịp 8 58,9–63,8 | "bốn trăm linh một / linh ba / linh bốn"; "số một"; "Top ten"; "hai nghìn không trăm hai mươi lăm"; không nhầm giữa ba mã | số đã chuyển thành chữ qua `pronunciation.tsv` | [ ] |
| 11 | **password** (nhịp 1, 2, 3) | nhịp 1 đầu (đầu câu, ước lượng); nhịp 2; nhịp 3 (theo nhịp, không có mốc từng từ) | "pát-uốt" (password) | ASR-en PASS ("Password.", "and password.") | [ ] |
| 12 | **Nhịp ngắt ở nhịp 6** (một nhịp dài 13,18 s: 36,62–49,80) | 36,6–49,8 | ba câu liền nhau (401; 403 + "thường gặp khi…"; 404) có chỗ nghỉ tự nhiên, không nuốt hơi, không đọc dồn; chữ trên hình chỉ có hai lần hạ giấy nên nhịp đọc phải rõ | — | [ ] |
| 13 | **Nhạc có lấn lời không** | cả phim; chú ý B8 (58,9–62) và B6 | nhạc dưới lời, không át thuật ngữ khó (OWASP, HTTP, Broken Access Control); đoạn nhạc đổi nhịp rộng khi lùi ra toàn tường (≈ 63,3–65,6 s) | QA chỉ đo mức (trong nhịp có lời mean ≈ −16,6/−18,7 dB), chưa kết luận được bằng tai | [ ] |

Ghi chú bắt buộc về danh sách trên:

- **ASR không thay cho nghe.** Mọi dòng "ASR nghe ra" chỉ để xếp thứ tự ưu tiên. `qa.md` ghi rõ: `words.json` do align tiếng Việt, mốc thô nên cửa sổ có thể lệch; ASR báo FAIL hoặc rỗng có thể là nhiễu, và ASR báo PASS cũng chưa chứng minh tai nghe đúng.
- **Chữ hiển thị khác `tts_text`** (vo.json): nhịp 3 hiển thị "None" nhưng TTS đọc "Nunn"; nhịp 5 "deny by default" TTS đọc "deny-by-default"; nhịp 6 và 8 số được viết thành chữ; nhịp 8 "OWASP Top 10" TTS đọc "Owe wasp Top ten". Phụ đề và hình dùng **chữ gốc** (`None`, `OWASP`, 401/403/404, 1, 10, 2025). Khi sửa phát âm chỉ sửa cột `tts`, không sửa chữ hiển thị.
- **Cặp authentication/authorization**: nghe thật kỹ nhịp 2 và nhịp 9, vì hai từ gần như cùng độ dài và là nội dung chính của tập. Nếu hai từ đọc na ná nhau đến mức không phân biệt được trong 1 lần nghe, ghi lại.
- **Nhịp 6, đọc đúng nguyên văn script v1.1** (hedge đã chốt): "403 nghĩa là server hiểu request nhưng từ chối, **thường gặp** khi đã đăng nhập mà không đủ quyền. **Một số** hệ thống trả 404 để giấu sự tồn tại của tài liệu." Nghe đủ "thường gặp" và "một số", không nuốt.
- **Nhịp 7, đúng nguyên văn**: "Ẩn nút trên giao diện chỉ giúp trải nghiệm tốt hơn. Nó không được là thứ quyết định ai được truy cập, vì phía client dễ bị vượt qua." Chữ "ẩn" ASR nghe thành "ấn": nghe chữ "Ẩn nút" (hỏi/ngã), không phải "Ấn nút".
- **Nhịp 8**: chỉ nói "xếp số 1", không nói "100%", không nói "phổ biến nhất".
- **Nhịp 9** có câu OPINION mở bằng "Theo mình" (nghe rõ hai chữ này) rồi mới tới "mỗi lần đọc dữ liệu, hãy tự hỏi: user này có quyền với tài liệu này không?".
- **Outro từ 73,54 s:** đúng nguyên văn "Follow kênh và ấn thích để không bỏ lỡ video mới!", không có tiếng thừa. Nhãn trên hình "Giọng đọc tạo bằng TTS (AI)" hiện ở cảnh cuối (≈ 74–77 s theo qa.md).
- **Xem tắt tiếng:** frame đầu thấy đủ tiêu đề `Authentication ≠ Authorization`, thẻ `Demo · dữ liệu giả` và slip ba dòng `login an -> ('an', 'user')` / `get_doc_sai(an,2)` / `-> ghi chu Binh` (cả hai mép thấy trọn).

**Nếu nghe sai (một thuật ngữ nghe ra âm khác, nuốt chữ, hoặc rõ ràng là phiên âm kiểu Việt):**

1. Ghi lại thuật ngữ, mốc giây và nghe ra gì vào cột `note` của `pronunciation.tsv`; đổi `status` từ `ear?` sang `fail` cho dòng đó.
2. Đổi biến thể ở cột `tts` của dòng đó (ví dụ `None`: thử biến thể chính tả khác của /nʌn/ như `Nun`; `OWASP`: thử biến thể khác của "Owe wasp"; `HTTP`: thử `H T T P`; xem `series/tech-shorts/style.md`, mục "Phát âm tiếng Anh của thuật ngữ"). Thử bằng `scripts/tts/tts.sh scripts/tts/en_check.py "<TỪ>=<biến thể 1>|<biến thể 2>"` để chọn ứng viên, rồi **nghe lại** ứng viên đó (ASR chỉ là gợi ý).
3. Tạo lại **chỉ nhịp liên quan** (None, login: nhịp 3; owner/admin/deny by default: nhịp 5; HTTP, 401/403/404, request, server: nhịp 6; client, server, request: nhịp 7; OWASP, Broken Access Control, 2025: nhịp 8; Bình: nhịp 1 và 4; authentication/authorization: nhịp 1, 2, 9), chạy lại timing/`align.py`, render lại, đo lại tâm x=540 và loudness, rồi **QA lại** (delta). Không sửa phụ đề cho khớp một lời đọc sai, và **không cắt thuật ngữ khỏi lời**. Lưu ý đổi độ dài nhịp sẽ dịch mốc chuyển ô và thời lượng ghi chú B7/B9: cần kiểm lại ghi chú B7 (tĩnh ≥ 1,0 s trước khi máy rời) và ghi chú "Theo mình" ở B9.
4. Sau khi nghe đạt: ghi `ok` vào cột `status`, rồi mới chuyển `stage` sang `publish-ready`.

**Ô ghi nhận chung khi nghe (người nghe điền):**

- Ngày nghe: ____ · Thiết bị (tai nghe / loa ngoài): ____ · Người nghe: ____
- Thuật ngữ nghe sai (nếu có), mốc giây, nghe ra gì: ____
- Nhạc lấn lời tại mốc: ____ · Nhịp 6 (13 s) có nghe dồn/nuốt hơi: ____
- Kết luận: [ ] đạt tất cả, chuyển `ok` · [ ] có lỗi, làm theo "Nếu nghe sai"

## Thông tin chung

- **Nội bộ (không đưa lên caption):** mã tập SEC-04, tập 4/30 của series SEC, đồng thời là tập 90 trong thư mục episode (chuỗi 210 tập công nghệ). Pillar An ninh mạng & bảo mật, công cụ Lemo-Opuscar, style `briefing-board` (bảng tường, giấy in, nam châm, con dấu). Khái niệm: authentication xác định bạn là ai; authorization xác định bạn được làm gì; thông thường authentication đến trước rồi mới tới authorization; đăng nhập đúng chưa có nghĩa là được đọc mọi tài liệu (demo: bản `get_doc_sai` thiếu kiểm quyền vẫn trả ghi chú của Bình, bản `get_doc` kiểm owner/admin và từ chối còn lại, deny by default); HTTP 401 = thiếu hoặc sai thông tin xác thực, 403 = server hiểu request nhưng từ chối (thường gặp khi đã đăng nhập mà không đủ quyền), một số hệ thống trả 404 để giấu sự tồn tại của tài liệu; kiểm quyền phải làm ở server trên mỗi request, ẩn nút chỉ cải thiện UX; Broken Access Control hạng 1 OWASP Top 10:2025.
- **File:** `exports/sec04-authentication-khac-authorization.vi.mp4`. Số đo **theo `qa.md` (QA delta, bản dựng lại 2026-12-07)**: 1080×1920, H.264 High yuv420p + AAC-LC 48 kHz stereo, **24 fps**, 77,29 s (1855 frame), −14,0 LUFS, LRA 1,8 LU, true peak −2,1 dBFS (đạt docs/04 ≤ −1 dBTP và mức riêng −1,5). Publisher-prep không có shell nên **chưa đo lại, chưa lấy md5**. Tên file không theo quy ước `<id>.<lang>.<platform|all>.mp4` của docs/04 (không ảnh hưởng việc đăng).
- **SRT:** `exports/subtitles_vi.srt`, 31 cue (theo qa.md, khớp `vo.json`, mỗi cue ≤ 2 dòng, dòng dài nhất ≤ 30 ký tự; cue ngắn nhất 1,48 s). Phụ đề đã burn vào hình (panel x 178–900, y ≈ 1324–1440). Số viết bằng chữ số (401, 403, 404, 1, 10, 2025). Câu outro nằm trên thẻ, không có cue phụ đề.
- **Giọng:** VieNeu v3 Turbo, Hải Đăng, chạy local. Giấy phép: xem mục "Việc chủ kênh quyết" bên dưới. Font Be Vietnam Pro, JetBrains Mono, Mali Bold (OFL 1.1), nhạc mẫu CC0, foley tự tạo, hình thẻ nhân viên và tủ hồ sơ vẽ bằng code, không có ảnh bên thứ ba hay ảnh AI: `assets/LICENSES.md`.
- **Ảnh bìa:** `exports/poster.jpg` (1080×1920, đã xem ở lượt này). Đó là **khung toàn tường** ở cảnh lùi ra (z=0,5): thấy cả tám ô, dải kết luận ở giữa với hai dòng `Authentication: bạn là ai` / `Authorization: bạn được làm gì`; **không có phụ đề, không có chip mã tập, không có ghi chú "Theo mình", không có thẻ outro**. Mọi ô demo trên bìa đều mang nhãn `dữ liệu giả` / `Demo · dữ liệu giả` / `quy tắc của demo`. Khung nằm quanh ≈ 69–70 s (sau khi viết hai dòng định nghĩa, trước ghi chú ý kiến ở ≈ 70,9 s); mốc giây chính xác không ghi trong qa.md. Lưu ý khi xem thumbnail nhỏ: chữ code trong ô chỉ ≈ 16–17 px, chỉ là kết cấu; chữ đọc được là dải kết luận. Nếu chọn frame khác, phải là khung nghỉ có đủ nhãn "dữ liệu giả"; tránh khung đang chuyển ô (mờ) và khung outro. Xem lại crop từng nền tảng vì phụ đề nằm ở y ≈ 1324–1440 và dải kết luận ở y ≈ 850–1070 (trong vùng an toàn).
- **Nhãn AI (giọng TTS)** theo `series/tech-shorts/publish-notes.md` và docs/04:
  - Facebook Reels: **bật** công cụ khai báo AI (giọng TTS thuộc diện "realistic-sounding audio that was digitally created or altered").
  - TikTok: **bật** nhãn AI-generated (chưa xác minh điều kiện bắt buộc; lựa chọn an toàn).
  - YouTube Shorts: không bắt buộc với hoạt hình đồ hoạ theo tiêu chí hiện tại; vẫn giữ dòng TTS trong mô tả và trả lời trung thực nếu Studio hỏi về giọng tổng hợp.
  - Trên hình đã có nhãn "Giọng đọc tạo bằng TTS (AI)" ở cảnh cuối. Chính sách nền tảng đổi thường xuyên; kiểm lại giao diện lúc đăng, publisher-prep không xác minh lại chính sách.
- **Lịch đăng:** con người chọn, giờ Việt Nam. Theo lịch xoay vòng (§9 của backlog, theo `publish.md` SEC-03; publisher-prep chưa mở lại backlog ở lượt này), SEC đăng vào **thứ 4**. Agent không lên lịch, không đăng.
- **Thứ tự phát hành:** không có phụ thuộc cứng. Video không nhắc "tập trước" hay "tập sau" và tự đứng được (tự giới thiệu cả hai khái niệm). Nên đăng sau SEC-02 (XSS) và SEC-03 (CSRF) nếu cả hai đã sẵn sàng để đúng thứ tự series, nhưng đăng độc lập hoặc theo thứ tự khác vẫn đúng nội dung. Không hứa ngày.
- **Chân mô tả bắt buộc**, nguyên văn trên cả ba nền tảng (không biến thể). Đây không phải tập EXP nên không thêm dòng "tình huống giả định" của EXP; không dùng dòng "làng hư cấu".

```text
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- **Khi phải cắt vì giới hạn ký tự** (giới hạn từng nền tảng chưa xác minh, theo docs/04): cắt đoạn diễn giải và nguồn phụ trước. Luôn giữ **ít nhất một link hạng A (S5, OWASP Authorization Cheat Sheet)** và dòng chân mô tả. Nguồn đầy đủ để ở mô tả YouTube và comment ghim.
- **Hashtag:** 5 thẻ, không dấu, chữ thường; riêng `#Shorts` viết hoa (chỉ YouTube). Chưa có hashtag kênh, không tự đặt, không có thẻ mã tập. Bộ thẻ dùng (lấy từ nháp storyboard): `#authentication #authorization #baomat #python #laptrinh`.
- **Quy tắc nội dung bảo mật (bắt buộc cho caption):** khung phòng thủ và giáo dục; nói rõ demo là **dữ liệu giả** (An, Bình, password dạng plain text chỉ vì là đồ chơi); không hướng dẫn tấn công, không nêu cách vượt kiểm quyền hay đoán ID của người khác; không nhắc IDOR, OAuth, JWT, MFA, RBAC (video không nói tới).
- **Số và tên:** tập không có số liệu ngoài 401, 403, 404, 1 (hạng 1), 10, 2025. Không tên công ty, vụ việc, CVE, thống kê tỉ lệ. Tên dùng được: authentication, authorization, password, login, user, owner, admin, deny by default, server, client, request, HTTP, OWASP, NIST, RFC 9110, Python. **Không** dùng số 100% của OWASP A01, **không** viết "phổ biến nhất" cho Broken Access Control.

### Nguồn

ID và URL lấy từ `research/sources.md` của tập này (sources.md ghi các trang đã mở ngày 2026-12-07). Publisher-prep không có công cụ web nên **chưa kiểm link** ở lượt này; người đăng mở lại trước khi dán.

| ID | Hạng | Nguồn / URL | Hỗ trợ |
|---|---|---|---|
| S1 | A | RFC 9110 HTTP Semantics (STD 97, 2022), §15.5.2 "401 Unauthorized" và §15.5.4 "403 Forbidden" — https://www.rfc-editor.org/rfc/rfc9110.txt | 401 = request chưa được áp dụng vì thiếu thông tin xác thực hợp lệ (nếu có gửi thì bị từ chối); 403 = server hiểu request nhưng từ chối, có thể vì lý do không liên quan credentials; server có thể trả 404 để giấu sự tồn tại |
| S2 | A | MDN, 401 Unauthorized — https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/401 | 401 = thiếu thông tin xác thực hợp lệ; 403 khi request có credentials hợp lệ nhưng client không có quyền |
| S3 | A | MDN, 403 Forbidden — https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/403 | 403 gắn với logic ứng dụng, ví dụ không đủ quyền; server có thể trả 404 để không xác nhận tài nguyên tồn tại |
| S4 | A | MDN, HTTP authentication (mục "Access forbidden") — https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Authentication | 401 khi credentials không hợp lệ; 403 khi credentials hợp lệ nhưng không đủ cho tài nguyên |
| S5 | A | OWASP Cheat Sheet Series, Authorization Cheat Sheet — https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html | authorization khác authentication; người đã xác thực thường không được phép mọi thứ; deny by default; kiểm quyền trên mỗi request; không dựa vào kiểm soát phía client, phải kiểm ở server |
| S6 | A | OWASP Cheat Sheet Series, Authentication Cheat Sheet — https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html | authentication = xác minh một cá nhân/thực thể đúng là người/thứ nó tự nhận, qua authenticator như password |
| S7 | A | NIST CSRC Glossary, authentication — https://csrc.nist.gov/glossary/term/authentication | xác minh danh tính của user/process/device, thường là điều kiện tiên quyết trước khi cho truy cập ("often as a prerequisite") |
| S8 | A | NIST CSRC Glossary, authorization — https://csrc.nist.gov/glossary/term/authorization | xác minh một hành động hoặc dịch vụ được phê duyệt cho một đối tượng cụ thể; quyết định cho phép hoặc từ chối truy cập |
| S9 | A | OWASP Top 10:2025, A01 Broken Access Control — https://owasp.org/Top10/2025/A01_2025-Broken_Access_Control/ | giữ hạng #1 trong Top Ten; "Except for public resources, deny by default." **Không dùng** câu "100% of the applications tested" |
| S10 | A (tự chạy) | `research/code/demo.py`, `research/code/output.txt` (Python 3.9.6) | kết quả demo: bản thiếu kiểm quyền trả tài liệu của người khác, bản `get_doc` từ chối bằng PermissionError. Không có URL |

Lưu ý: file code trên hình là `research/code/snippet.py` (output `snippet-output.txt`, 7 dòng, assert pass, theo fact-check.md); S10 trong sources.md ghi `demo.py`. Hai file khác nhau nhưng cùng thư mục; caption chỉ nói "mô phỏng bằng Python trên dữ liệu giả", không nêu tên file.

Caption dùng S5 (bắt buộc), thêm S1 và S9 nếu còn chỗ (tối đa 3 nguồn). S2–S4, S6–S8 để ở comment ghim. Không dùng nguồn nào ngoài bảng này.

### Bám fact-check

- **Giữ hedge của script, không nói tuyệt đối.** Không viết "luôn", "chắc chắn", "mọi", "tuyệt đối", "an toàn tuyệt đối". Authentication "thông thường" đến trước (S7 "often as a prerequisite"), không viết "luôn đến trước".
- **401 và 403 (nhịp 6, S1 §15.5.2, §15.5.4; S2–S4):** viết 401 = thiếu hoặc sai thông tin xác thực; 403 = server hiểu request nhưng từ chối, **thường gặp** khi đã đăng nhập mà không đủ quyền. **KHÔNG** viết "thiếu quyền thì chắc chắn trả 403", "403 luôn nghĩa là thiếu quyền" hay "401 là chưa đăng nhập" (RFC: 403 có thể vì lý do không liên quan credentials; 401 gồm cả trường hợp credentials gửi lên bị từ chối). **KHÔNG** viết "tên 401 Unauthorized gây hiểu nhầm / đặt sai tên" (không có nguồn nào nói vậy; sources.md đã đưa mục này vào "Không tìm được nguồn"). Không nhắc `WWW-Authenticate`, không nhắc tên header `Authorization`.
- **404 (nhịp 6, S1 §15.5.4, S3, S4):** chỉ viết "một số hệ thống trả 404 để giấu sự tồn tại của tài liệu". Không viết "nên trả 404", "luôn trả 404".
- **Demo là toy và quy tắc owner/admin là của demo (ASSUMPTION):** chỉ nói "demo Python, dữ liệu giả"; "chỉ owner hoặc admin" là **quy tắc của demo**, không phải khuyến nghị chung. Không nói RBAC, không nói mô hình quyền này là chuẩn.
- **Deny by default (S5, S9):** viết "deny by default: từ chối nếu không có quy tắc cho phép". Không thêm khẳng định về cách cấu hình cụ thể.
- **Kiểm quyền ở server (nhịp 7, S5):** viết "kiểm quyền phải làm ở server, trên mỗi request"; "ẩn nút trên giao diện chỉ cải thiện trải nghiệm, không được là thứ quyết định ai được truy cập, vì phía client dễ bị vượt qua". Không viết "ẩn nút là vô ích" hay "kiểm ở client là sai".
- **OWASP A01 (S9):** chỉ nói "Broken Access Control xếp số 1 trong OWASP Top 10 bản 2025" (hạng 1, A01). **Không** nêu 100%, không "phổ biến nhất", không "x% ứng dụng", không thống kê nào khác.
- **Không nhắc:** OAuth, JWT, MFA, RBAC, IDOR (script đã chủ động bỏ). Không vụ việc, công ty, CVE thật.
- **An, Bình, password là dữ liệu giả.** Mọi nhắc tới "ghi chú của Bình" trong caption phải kèm "demo dữ liệu giả" cùng đoạn. Không dựng thành sự cố thật.
- **Opinion:** duy nhất câu "Theo mình, mỗi lần đọc dữ liệu, hãy tự hỏi: user này có quyền với tài liệu này không?" (nhịp 9, cả VO lẫn hình). Mọi câu ý kiến thêm vào caption phải mở bằng "Theo mình". Không có EXPERIENCE. Phần giả định (ASSUMPTION): demo `login`/`get_doc_sai`/`get_doc`, quy tắc owner/admin.

## TikTok

Caption vi:

```text
Demo dữ liệu giả: An đăng nhập đúng password, rồi vẫn đọc được ghi chú của Bình. Vì sao? Vì authentication khác authorization.

Authentication xác định bạn là ai. Authorization xác định bạn được làm gì. Thông thường, authentication đến trước, rồi mới tới authorization.

Kiểm quyền phải làm ở server, trên mỗi request, và nên deny by default. Ẩn nút trên giao diện chỉ cải thiện trải nghiệm, không được là thứ quyết định ai được truy cập.

401: thiếu hoặc sai thông tin xác thực. 403: server hiểu request nhưng từ chối, thường gặp khi đã đăng nhập mà không đủ quyền.

Nguồn hạng A: OWASP https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#authentication #authorization #baomat #python #laptrinh
```

Bật nhãn AI-generated. Bản en tạm dừng.

## YouTube Shorts

Tiêu đề: **Authentication khác Authorization thế nào?**

Biến thể: **Authentication khác Authorization thế nào? (demo dữ liệu giả)**

Mô tả vi:

```text
Demo dữ liệu giả: An đăng nhập đúng password, rồi vẫn đọc được ghi chú của Bình. Đây là video giáo dục: An, Bình và dữ liệu trong demo Python đều là giả, password lưu plain text chỉ vì là đồ chơi.

Authentication xác định bạn là ai; authorization xác định bạn được làm gì. Thông thường, authentication đến trước, rồi mới tới authorization. Đăng nhập đúng chưa có nghĩa là được đọc mọi tài liệu.

Trong demo, bản đầu chỉ cần có user là trả về tài liệu bất kỳ. Bản sửa kiểm tra từng tài liệu: chỉ owner hoặc admin mới được đọc (đây là quy tắc của demo), còn lại bị từ chối. Đó là deny by default.

Trên HTTP, 401 nghĩa là thiếu hoặc sai thông tin xác thực. 403 nghĩa là server hiểu request nhưng từ chối, thường gặp khi đã đăng nhập mà không đủ quyền. Một số hệ thống trả 404 để giấu sự tồn tại của tài liệu.

Kiểm quyền phải làm ở server, trên mỗi request. Ẩn nút trên giao diện chỉ giúp trải nghiệm tốt hơn; nó không được là thứ quyết định ai được truy cập, vì phía client dễ bị vượt qua.

Broken Access Control xếp số 1 trong OWASP Top 10 bản 2025.

Theo mình, mỗi lần đọc dữ liệu, hãy tự hỏi: user này có quyền với tài liệu này không?

Nguồn:
S5 — OWASP, Authorization Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html
S1 — RFC 9110, HTTP Semantics (§15.5.2, §15.5.4): https://www.rfc-editor.org/rfc/rfc9110.txt
S9 — OWASP Top 10:2025, A01 Broken Access Control: https://owasp.org/Top10/2025/A01_2025-Broken_Access_Control/
Kết quả demo chạy thật trên Python 3.9.6.

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#authentication #authorization #baomat #python #laptrinh #Shorts
```

Ghi chú: mô tả có 3 nguồn (S5, S1, S9); nếu YouTube cắt, bỏ S9 rồi S1 trước, giữ S5 và dòng TTS. Tiêu đề chính 42 ký tự, biến thể khoảng 61 ký tự (cả hai dưới 100; tiêu đề chính khớp `status.yaml` và nháp storyboard; chưa đối chiếu lại backlog). Phụ đề đã burn vào hình; chỉ upload `subtitles_vi.srt` làm phụ đề rời nếu cần, và xem preview để tránh hai lớp phụ đề chồng nhau. Khai báo giọng tổng hợp trung thực nếu Studio hỏi. Bản en tạm dừng.

## Facebook Reels

Caption vi:

```text
Demo dữ liệu giả: An đăng nhập đúng password, rồi vẫn đọc được ghi chú của Bình. Vì sao? Vì authentication (bạn là ai) khác authorization (bạn được làm gì).

Kiểm quyền phải làm ở server, trên mỗi request, và nên deny by default. 401: thiếu hoặc sai thông tin xác thực. 403: server hiểu request nhưng từ chối, thường gặp khi đã đăng nhập mà không đủ quyền.

Theo mình, mỗi lần đọc dữ liệu, hãy tự hỏi: user này có quyền với tài liệu này không?

Nguồn hạng A: OWASP https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html
Đọc thêm (RFC 9110): https://www.rfc-editor.org/rfc/rfc9110.txt

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#authentication #authorization #baomat #python #laptrinh
```

Bật công cụ khai báo AI khi đăng. Bản en tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Ở app bạn đang làm, mỗi lần đọc một bản ghi (tài liệu, đơn hàng, hồ sơ), việc kiểm "user này có quyền với bản ghi này không" nằm ở đâu: ở server trên từng request, hay chủ yếu dựa vào việc ẩn nút trên giao diện?**

Nội dung ghim:

> Tóm tắt (demo Python, dữ liệu giả): authentication xác định bạn là ai, authorization xác định bạn được làm gì; thông thường authentication đến trước. Đăng nhập đúng chưa có nghĩa là được đọc mọi tài liệu, nên kiểm quyền phải làm ở server, trên mỗi request, và nên deny by default (quy tắc owner/admin trong video chỉ là quy tắc của demo). Ẩn nút trên giao diện chỉ cải thiện trải nghiệm, không được là thứ quyết định ai được truy cập. Trên HTTP, 401 = thiếu hoặc sai thông tin xác thực; 403 = server hiểu request nhưng từ chối, thường gặp khi đã đăng nhập mà không đủ quyền; một số hệ thống trả 404 để giấu sự tồn tại của tài liệu. Broken Access Control xếp số 1 trong OWASP Top 10 bản 2025. Nguồn A: S5 https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html ; S1 https://www.rfc-editor.org/rfc/rfc9110.txt ; S3 https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/403 ; S8 https://csrc.nist.gov/glossary/term/authorization ; S9 https://owasp.org/Top10/2025/A01_2025-Broken_Access_Control/

Khi trả lời comment:
- Giữ khung giáo dục và phòng thủ. Không chỉ cách vượt kiểm quyền, đoán ID tài liệu của người khác hay thử trên hệ thống thật. Nếu ai xin code để "thử xem trang X có lỗ hổng không", nhắc video chỉ là demo trên dữ liệu giả.
- Ai hỏi "401 hay 403 mới đúng": theo RFC 9110 (S1) 401 = thiếu hoặc không hợp lệ thông tin xác thực, 403 = server hiểu nhưng từ chối; MDN (S2, S3) mô tả 403 thường gắn với không đủ quyền. **Không nói** "đủ điều kiện thiếu quyền là chắc chắn 403" (RFC nói 403 có thể vì lý do không liên quan credentials) và **không nói** tên "Unauthorized" là đặt sai/gây hiểu nhầm (không có nguồn). Nếu ai hỏi vì sao 401 tên "Unauthorized": chỉ nói đúng sự thật có nguồn là tên chuẩn là "Unauthorized" nhưng RFC định nghĩa là thiếu/không hợp lệ authentication credentials.
- Ai hỏi "có nên trả 404 thay 403 không": theo S1, S3, S4 server có thể (MAY) trả 404 để không xác nhận tài nguyên tồn tại; đó là lựa chọn của hệ thống, không phải quy tắc chung.
- Ai hỏi về OAuth, JWT, MFA, RBAC, SSO, IDOR chi tiết: video không nói tới; trả lời "để dành cho tập sau" hoặc dẫn S5 (có mục về lookup ID). Không tự suy diễn, không đưa ví dụ khai thác.
- Ai hỏi "ẩn nút có vô ích không": không; chỉ cải thiện trải nghiệm, nhưng không được là thứ quyết định ai được truy cập (S5).
- Ai hỏi "100% ứng dụng bị Broken Access Control": không nói con số đó; video chỉ nói hạng 1 trong OWASP Top 10 bản 2025 (S9).
- Không đưa thống kê, CVE, vụ việc thật hay tên công ty.
- Nếu người xem kể sự cố thật: không trích tên khách hàng, tên công ty hay dữ liệu nội bộ.

## Gợi ý tập tiếp theo

- **Cùng series SEC (SEC-05):** **"Vì sao không được lưu password dạng plain text?"** (tên theo `status.yaml` của thư mục `episodes/2026-091-sec05-khong-luu-password-plain-text/`), dự kiến thứ 4 tuần sau. **Trạng thái (status.yaml, 2026-12-07): `fact_check: passed`, `qa: passed` (sau QA delta), stage vẫn `production`**; chưa `publish-ready` cho đến khi người nghe xong danh sách phát âm. Không hứa ngày đăng.
- **Lịch xoay vòng (§9):** SEC đăng thứ 4, nên video kế tiếp là SWE ngày thứ 5; **tập SWE kế tiếp chưa đăng theo thứ tự backlog**. Người điều phối xác nhận tập SWE nào đã đăng; publisher-prep không có danh sách đã đăng nên không tự chọn.
- Trong demo có `password plain text chỉ vì là đồ chơi`, nên có thể dẫn người hỏi về cách lưu password sang SEC-05; không hứa ngày.

## Việc chủ kênh quyết

1. **Cỡ chữ dưới docs/04 (MIN-6):** code 34 px (docs/04: code ≥ 36 px, chữ nội dung ≥ 44 px), chữ code trên poster ≈ 16–17 px (chỉ là kết cấu; chữ đọc được là dải kết luận ≈ 30 px ở z 0,48 và ≈ 41 px sau đẩy), phụ đề 40 px, chữ xám nhỏ `quy tắc của demo` (≈ 28 px) và `NIST · OWASP` (≈ 32 px, xám nhạt). Đây là mục mở đã biết của chuỗi, QA chỉ ghi minor. Chủ kênh quyết: chấp nhận cho tập này, hay yêu cầu motion-producer tăng cỡ chữ (có thể phải bớt chữ trên hình hoặc chia lại bố cục) rồi QA lại. Xem trên điện thoại thật.
2. **24 fps chưa thử nền tảng thật:** docs/04 ghi 24 fps là chuẩn của Lemo nhưng chưa xác nhận với từng nền tảng. Đăng nháp/riêng tư trên từng nền tảng và xem phim sau khi nền tảng mã hoá lại (giật hình ở chuyển ô, cú giật 6 px của con dấu ✗ ở ≈ 28,6 s, đẩy máy z=1,12 ở B4, cảnh lùi ra toàn tường ≈ 63,3–65,6 s).
3. **Giấy phép VieNeu-TTS:** ô license trong `assets/LICENSES.md` của tập này chỉ ghi "xem docs/04 / memory TTS licence settled 2026-11-27", **không có tên giấy phép gốc của mô hình**. Thông tin có sẵn, chỉ ghi lại đúng như `publish.md` của SEC-03 đã tổng hợp (publisher-prep chưa mở lại các file gốc ở lượt này): (a) `series/dinh-sinh/publish-notes.md` (mục "Cập nhật 2026-10-26"): người làm xác nhận licence TTS VieNeu v3 Turbo **được phép** dùng; (b) `assets/LICENSES.md` của tập 063: "đã được người dùng xác nhận (2026-11-27)". Chủ kênh nên bổ sung tên và phiên bản giấy phép gốc nếu có, vì hiện chỉ dựa vào xác nhận của người dùng. Không bịa tên giấy phép.
4. **Tuỳ chọn lùi máy ≈ 40 px ở B4 và B7 (MIN-3):** ô lân cận lộ mép chữ vào y ≥ 250 khi máy nghỉ: `NIST · OWASP` ở B4 (chữ y ≈ 235–265, cách `dữ liệu giả` ≈ 35 px) và `deny by default ✓ OWASP` ở B7 (y ≈ 225–290, cách hộp Client ≈ 125 px). QA delta đánh giá chấp nhận được và không mâu thuẫn M2 (✓ không nằm cạnh `request`/Server). Chủ kênh quyết: giữ như hiện tại, hoặc yêu cầu producer lùi máy ≈ 40 px xuống ở hai ô này để mép chữ ô lân cận ra khỏi y 250 (cần render lại và QA delta).
5. **Thêm một dòng vào "Chỗ lệch có chủ ý" của `storyboard.md` (NEW-1 của QA delta):** ở ≈ 53,2–53,4 s (B7), thẻ `Xem` bật ra khi bị gỡ và **che 3 chữ `gia`** của `Client (giao diện giả)` khoảng 0,2 s; thông tin hiện trọn ≥ 1 s trước và sau, và đó là cử chỉ "gỡ nút" đã ghi ở beat B7 (storyboard ghi pop ≈ 54,1 s, thực tế ≈ 53,3 s theo qa.md). Đề nghị chủ kênh/producer ghi thành mục 8 trong "Chỗ lệch có chủ ý" cho đủ quy trình. **Publisher-prep không sửa storyboard.**
6. (Ghi nhận, không cần quyết) Minor còn mở của QA delta: MIN-1 vòng đỏ B1 (3,0–7,4 s) chưa sạch hẳn (mép trái chạm đầu `>` của `->`, đuôi `g` sát mép vòng); NEW-2 chấm đen lẻ của mũi tên nối B3 ≈ 22 s khoảng 0,3 s; MIN-4 khay bút dưới bảng bị dải phụ đề phủ (B7, B8, 50–64 s); MIN-7 B3 (20,3–24,4 s) chỉ 4,1 s cho ≈ 200 ký tự, đọc kỹ từng dòng code không đủ (đọc theo câu nói thì kịp); MIN-9 phụ đề phủ lên kết cấu ô ở poster ≈ 65,6–68,9 s (không che chữ cần đọc).

## Việc con người làm trước khi đăng

1. **Nghe hết "DANH SÁCH NGHE BẮT BUỘC"** ở trên (toàn bộ 0–77 s, kèm nhạc), ưu tiên theo thứ tự: `None` (≈ 24,0 s, phải ra /nʌn/), "OWASP Top 10" (≈ 58,9–62 s), HTTP (≈ 37 s), Broken Access Control (đầu nhịp 8), owner/admin/deny by default (31,9–36 s), login/user (nhịp 3, 4, 9), client/server/request (nhịp 6, 7), authentication/authorization (nhịp 1, 2, 9), Bình (nhịp 1, 4), 401/403/404 và 2025 (nhịp 6, 8), nhịp ngắt nhịp 6 (36,62–49,80 s), nhạc có lấn lời không. Nếu có lỗi: làm theo "Nếu nghe sai" (đổi `tts`, render lại nhịp, QA lại).
2. Cập nhật cột `status` của `pronunciation.tsv` (22 dòng còn `ear?`). **Chưa đổi `stage` sang `publish-ready` khi bước 1 chưa xong.**
3. Quyết các mục ở "Việc chủ kênh quyết": cỡ chữ, 24 fps, giấy phép TTS, lùi máy ≈ 40 px (tuỳ chọn), dòng "Chỗ lệch có chủ ý" cho thẻ `Xem` (53,2–53,4 s).
4. Xem preview trên ba app: safe zone (nút UI bên phải, phụ đề y ≈ 1324–1440 so với vùng caption/tên kênh ở dưới); các nhãn `dữ liệu giả` không bị che; ghi chú B7 `Ẩn nút = chỉ cải thiện UX…` hiện trọn ≈ 1,2 s trước khi máy rời (≈ 57,4–58,6 s); 24 fps sau khi mã hoá lại.
5. Minor còn mở của QA delta (không chặn gate): xem mục 6 của "Việc chủ kênh quyết"; MIN-3 ô lân cận lộ mép chữ ở y ≥ 250 (B4 `NIST · OWASP`, B7 `deny by default ✓ OWASP`).
6. Bật nhãn AI: Facebook Reels bật, TikTok bật AI-generated, YouTube trả lời trung thực nếu Studio hỏi. Giữ nguyên dòng chân mô tả và ít nhất link S5 trên mỗi caption.
7. Mở lại S5, S1, S9 (và S3, S8 nếu dán vào comment ghim) trước khi dán (publisher-prep chưa kiểm link). Đối chiếu caption với mục "Bám fact-check": không "luôn/chắc chắn", không "thiếu quyền thì chắc chắn 403", không "tên Unauthorized gây hiểu nhầm", không 100% của OWASP, không OAuth/JWT/MFA/RBAC, quy tắc owner/admin ghi là "của demo", "ghi chú của Bình" luôn kèm "demo dữ liệu giả", không số liệu/CVE/vụ việc.
8. Chọn bìa: `exports/poster.jpg` (khung toàn tường, không phụ đề, có dải kết luận và các nhãn "dữ liệu giả") hoặc frame khác thoả cùng điều kiện. Xem crop từng nền tảng.
9. Chọn lịch đăng (SEC vào thứ 4; nên đăng sau SEC-02 và SEC-03 nếu sẵn sàng, hoặc độc lập). Con người tự đăng. Đăng xong mới ghi URL vào `status.yaml` (`published`) và chuyển stage. Agent không publish.
