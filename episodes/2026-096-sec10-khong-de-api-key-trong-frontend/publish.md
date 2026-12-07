# Publish — 2026-096-sec10-khong-de-api-key-trong-frontend

> Agent chỉ chuẩn bị. Con người nghe, kiểm tra và tự đăng; `published` trong `status.yaml` để trống. Chỉ có bản vi, bản en đang tạm dừng.

## Điều kiện đầu vào

- Fact-check: **passed** theo `status.yaml`. Vòng gốc kiểm script v1: passed (0 blocker, 0 major, 6 minor m1–m6). Script lên **v1.1** (áp m1–m6: hook "người dùng của trang có thể đọc được", "Một cách làm là", S3 vào nhãn nhịp 6, tách nguồn nhịp 7, nhãn code "JavaScript minh hoạ (rút gọn)", cắt hai cụm nhịp 2). **Delta chữ trên hình** (2026-12-07): passed, 0 blocker, 0 major, 0 minor mới (ghi chú không chặn: cảnh nhịp 5 có hai dòng nguồn/nhãn khá sát nhau, QA đã đo, xem m5 đã đóng).
- QA: `status.yaml` ghi **passed**, dựa trên **QA delta (2026-12-07)** và **QA delta (sửa phát âm API, 2026-12-07)** ở cuối `qa.md` (lần sau là bản mp4 hiện hành: đã đổi lời đọc "API key" thành "ay pee eye key" ở nhịp 1 theo yêu cầu người nghe; 0 blocker, 0 major; phát âm mới chưa ai nghe, không chặn gate): 0 blocker, 0 major. Vòng đầu của QA cũng đã ĐẠT (0 blocker, 0 major, 8 minor); delta đóng m2, m3, m5, m6, m8 và m1 (phần vật). **Minor còn mở** (không chặn gate): m9 (hàng nhãn B4b lệch phải), cụm B7b tâm 538, chuông cuối gần như không nghe, poster 6,4 s, m4 và m7 (cỡ chữ): xem "Việc chủ kênh quyết". Số đo của vòng đầu (true peak −1,7 dBTP, loudness −14,1 LUFS, hàng B4b tâm 526) và của delta giữa (true peak −2,6 dBTP) là bản trước khi sửa phát âm API, **không dùng** trong tài liệu này.
- **Phát âm tiếng Anh vẫn mở, ngoài gate, và BẮT BUỘC có người nghe trước khi đăng.** `pronunciation.tsv` của tập có 8 dòng thuật ngữ, **toàn bộ còn `ear?`** (không dòng nào là `ok`). Ngày 2026-12-07 người dùng đã yêu cầu "API" đọc kiểu Anh "ây-pi-ai", nên dòng đầu giờ là `API key` → `ay pee eye key` (chỉ nhịp 1; các nhịp khác giữ nguyên wav). QA agent không nghe được âm thanh; ASR (Whisper tiếng Anh) FAIL với mọi biến thể của OWASP, và cụm "ay pee eye key" nghe ra "IPI key" (key đúng, cụm FAIL; chỉ là gợi ý), nên **ASR không thay cho nghe bằng tai**. `BUILD-NOTES.md` cũng ghi: chưa nghe toàn phim.
- `stage` giữ nguyên **`production`**. **Không chuyển `publish-ready`** cho đến khi người nghe xong danh sách bên dưới và ghi kết quả vào cột `status` của `pronunciation.tsv`. Tài liệu này chỉ chuẩn bị nội dung, không phải xác nhận được phép đăng.
- **Số đo của bản hiện hành (theo `qa.md`, mục "QA delta (sửa phát âm API, 2026-12-07)", đo lại trên mp4 mới):** 1080×1920, H.264, yuv420p (range tv), AAC-LC 48 kHz stereo, **30 fps** CFR (1905 khung), video **63,50 s** / audio 63,50 s; **VO kết thúc 58,66 s** (nhịp 8, theo `vo.json`: 50,74 + 7,92), outro 59,26–62,06 s (tổng `vo.json` 62,06 s), đuôi nhạc đến 63,50 s; ebur128 trên AAC: **−14,4 LUFS** (như trước), LRA 1,8 LU, true peak **−3,4 dBTP** (sample peak −3,4 dBFS; trước sửa là −2,6; ngưỡng ≤ −1,5, dư 1,9 dB; nguyên nhân hợp lý theo QA: `mix.py` chuẩn hoá theo đỉnh toàn mix rồi limiter, VO nhịp 1 mới đổi đỉnh, LUFS không đổi nên không ảnh hưởng nghe); atom `moov` ở byte 36, `mdat` ở byte 70786 (**moov trước mdat**); khoảng lặng 58,80–59,33 s (giữa VO và outro) và đuôi 62,74–63,50 s (số của QA delta trước; QA lần này không đo lại silencedetect, chỉ báo không đổi mốc sau nhịp 1). **Có limiter** (`alimiter` 0,63 sau `loudnorm`, thêm sau QA vòng đầu, giữ nguyên): QA delta trước không thấy dấu hiệu méo/pumping qua số đo (LRA 2,0 → 1,8; crest 4,8; 181 mẫu > 0,63; silencedetect không thêm chỗ lặng nào trong VO) nhưng **cần nghe để chắc**. `BUILD-NOTES.md` mục "Số đo thật" còn ghi −14,1 LUFS và true peak −2,6 dBTP (bản cũ); mục "Sửa phát âm API 2026-12-07" ghi −14,4 LUFS, true peak −3,4 dBFS, khớp qa.md mới.
- **Về 30 fps:** docs/04 ghi 30 fps là chuẩn chung, 24 fps là chuẩn thư viện Lemo; style `instruction-manual` yêu cầu 30 (ngoại lệ so với Lemo, đã ghi trong storyboard "Chỗ lệch có chủ ý" mục 4). **Chưa thử đăng thật trên nền tảng nào.**
- Mốc nhịp lấy theo `assets/audio/vo.vi/vo.json` hiện hành (giọng Hải Đăng, gap 0,3 s; riêng nhịp 1 → 2 là 0,2 s vì nhịp 1 mới dài 7,30 s, để các nhịp sau giữ nguyên mốc). `vo.json` chỉ có mốc theo **nhịp**; mốc từng thuật ngữ lấy từ mục 6 của `qa.md` (Whisper-vi căn từ, sai số ≈ ±0,2 s; người nghe canh dư ±0,5 s) và từ QA delta sửa phát âm API cho nhịp 1. Cột "planned" trong `vo.json` (0–7s, 7–19s ...) và mốc ước lượng trong script (VO ≈ 74–82 s) là kế hoạch cũ, **không dùng**.

| Nhịp | Bắt đầu (s) | Kết thúc (s) | Dài (s) | Nội dung chính |
|---|---|---|---|---|
| 1 | 0,00 | 7,30 | 7,30 | hook: trang gọi dịch vụ ngoài, API key (đọc "ay pee eye key") nằm trong file JavaScript; ví dụ giả định, key giả; người dùng của trang có thể đọc được. Wav nhịp 1 cắt đuôi còn 7,30 s (fade 8 ms; bản tổng hợp gốc 7,36 s) |
| 2 | 7,50 | 11,82 | 4,32 | mã JavaScript chạy trên máy người dùng nên trình duyệt phải tải về (chữ DevTools và regex chỉ còn trên hình, không còn lời) |
| 3 | 12,12 | 21,48 | 9,36 | theo OWASP ASVS, key bí mật không nằm trong mã nguồn hay file build; file JavaScript gửi đi thuộc nhóm đó là suy luận |
| 4 | 21,78 | 28,98 | 7,20 | một cách làm: key ở server (ví dụ biến môi trường, kho quản lý key); trình duyệt gọi server của mình, server gọi dịch vụ ngoài |
| 5 | 29,28 | 36,16 | 6,88 | server cũng phải kiểm tra quyền và giới hạn số lần gọi; nếu không, người lạ vẫn có thể gọi server và dùng hết hạn mức |
| 6 | 36,46 | 43,58 | 7,12 | một số dịch vụ có loại key thiết kế để công khai, quyền hẹp; đọc tài liệu; giới hạn phạm vi không phải bảo vệ tuyệt đối |
| 7 | 43,88 | 50,44 | 6,56 | lỡ lộ: xoá key khỏi mã chưa chắc đủ vì bản cũ có thể đã bị tải về; thu hồi key cũ, tạo key mới |
| 8 | 50,74 | 58,66 | 7,92 | tóm lại; "Theo mình, trước khi dán key vào mã, hãy hỏi: key này có được phép công khai không?" (OPINION) |
| 9 (outro) | 59,26 | 62,06 | 2,80 | "Follow kênh và ấn thích để không bỏ lỡ video mới!" |

Khoảng cách giữa các nhịp 0,3 s, **trừ nhịp 1 → 2 là 0,2 s** (7,30 → 7,50); mốc nhịp 2 → outro không đổi so với bản trước (7,50 / 12,12 / 21,78 / 29,28 / 36,46 / 43,88 / 50,74 / 59,26); nhịp 8 → outro 0,60 s (58,66 → 59,26). Mốc hình trong nhịp 1 đã đổi: nhấp vàng key "API key" (`key_say`) 2,22 → 2,48 s, gạch chấm "người dùng" (`user_read`) 5,76 → 6,10 s; ba cụm phụ đề nhịp 1 vào 0,00 / 3,30 / 5,94 s (chữ SRT không đổi). Chuyển hàng là **nghiêng máy (tilt) 0,3–0,35 s** nằm trong khoảng lặng giữa nhịp (storyboard: 7,2–7,5 · 13,35–13,7 · 21,6–21,78 · 29,0–29,28 · 36,2–36,46 · 43,6–43,88 · 50,5–50,85 · 58,8–59,26). Nhịp 2 mượn thêm hình sang nhịp 3 (hình nhịp 2 kéo đến 13,35 s) để chữ không còn lời đạt ≥ 1,5 s.

## DANH SÁCH NGHE BẮT BUỘC (ưu tiên cao nhất, theo yêu cầu của người dùng: thuật ngữ tiếng Anh phải phát âm chuẩn)

Nghe **liền toàn bộ 0–63,5 s có tiếng** (tai nghe và loa ngoài), rồi xem lại một lượt tắt tiếng. Với từng thuật ngữ, câu hỏi là: có nghe ra **âm tiếng Anh đúng** không, không phải phiên âm kiểu Việt, không thừa/thiếu âm, không bị nuốt hay lẫn từ. Thứ tự dưới đây là thứ tự ưu tiên của `qa.md` mục 6. Mọi cột "ASR nghe ra" lấy từ `qa.md`, `pronunciation.tsv`, `research/tts-notes.md`, `vo.json` (mục `asr_diffs`), không bịa thêm.

| Ưu tiên | Thuật ngữ (cột `tts`) | Mốc (s) | Âm đúng cần nghe | ASR nghe ra | Ghi nhận khi nghe |
|---|---|---|---|---|---|
| 1 | **OWASP** (`oh wasp`; 1 lần ở lời, nhịp 3 "Theo tiêu chuẩn OWASP ASVS") | **12,86–13,42** | "oh wasp" (OH-wosp), không thành "ô quát", "ô-oát", không đánh vần lệch | **Mọi biến thể FAIL** theo ASR-en: OWASP, O W A S P, owasp, oh-wasp, oh wosp, oh waasp; `oh wasp` (đã chọn) nghe ra **"OWASD"** (gần nhất, giống SEC-06); Whisper-vi: "owasprhts" (gộp cả "ASVS key") | [ ] |
| 2 | **API key** (`ay pee eye key`; người dùng đã yêu cầu API đọc "ây-pi-ai" ngày 2026-12-07) | **≈ 2,0–2,9** (nhịp 1, câu hook; Whisper-vi trên mp4 mới: "API" 2,02–2,46, "key" 2,46–2,86) | đọc kiểu Anh "ay-pee-eye" ("ây, pi, ai") rồi **"key" = /kiː/ ("kee")**, không thành "kê", "ki", "khi"; không thừa/thiếu âm | Whisper-en (carrier): "ay pee eye" **PASS**, "a p i" PASS; cụm "ay pee eye key" nghe ra **"IPI key"** (key đúng, cụm FAIL; **chỉ gợi ý**); "ay pee eye, key", "a p i key" FAIL; Whisper-vi trong video nghe **"API key"** (nguyên cụm); `vo.json` nhịp 1 `asr_diffs`: "ay pee eye" → "api", "nhưng" → "những". **ASR không thay nghe bằng tai** | [ ] |
| 2b | **Mối nối nhịp 1 → 2** (đuôi "được") | **7,2–7,5** (nghe từ ≈ 7,0) | đuôi "đọc được" dứt tự nhiên; wav nhịp 1 bị cắt đuôi còn 7,30 s với fade 8 ms; khe VO im 0,2 s rồi nhịp 2 "Vì sao?" vào 7,50 | qa.md: VO dứt ≈ 7,2 s (7,10 s −19 dB, 7,20 s −42 dB, 7,25 s −51 dB); 8 ms cuối ≈ −51 dB, mẫu cuối ≈ 0: không cụt giữa từ, không bước nhảy, không click theo số đo. **Cần nghe**: có cụt đuôi "được" không, khe 0,2 s có quá sát không | [ ] |
| 3 | **ASVS** | **13,42–14,62** (nhịp 3; dài 1,2 s) | đọc rõ các chữ cái "A S V S" hoặc cách đọc ổn định, không nuốt | "ASVS" **PASS**; "A S V S" FAIL; "ay ess vee ess" FAIL; Whisper-vi: "ASTS" | [ ] |
| 4 | **key** (đứng riêng, nhiều lần) | **nhịp 6: ≈ 38,0** ("loại key thiết kế") · **nhịp 7: ≈ 45,2** ("Xoá key khỏi mã"), **≈ 49,3** ("thu hồi key cũ"), **≈ 50,0** ("key mới") · nhịp 3: 14,84 · nhịp 4: 22,74; 25,5 · nhịp 8: 51,74; 56,02; 57,0 · nhịp 1 "key" của "API key" (≈ 2,46–2,86; xem dòng 2) và "key giả" (chưa có mốc giây trong qa.md; trong 0–7,3 s) | /kiː/ ở **mọi** chỗ, không thành "kê", "ký", "khi" | ASR-en nghe "keys" (coi PASS); **ASR-vi nghe "ký" cả 3 lần ở nhịp 7** (dù đã chọn seed 1), "khi" ở nhịp 6 (và "khi" ở nhịp 3 trong cụm "ASVS key"), "ki" ở nhịp 1. **Nghe kỹ nhịp 7 trước** (ba chỗ "key" gần nhau) | [ ] |
| 5 | **file · server · build · JavaScript** | file: 3,18 (nhịp 1; mốc của bản trước, nhịp 1 đã tổng hợp lại nên có thể dời ≈ +0,2–0,3 s, canh dư); 16,68; 17,86 (nhịp 3); 53,62 (nhịp 8) · server: 23,14 (nhịp 4) … 52,3 (nhịp 8), cụ thể 23,14; 26,8; 27,78; 29,58; 34,4; 52,3 · build: 16,84 ("file build") · JavaScript: 3,32–3,94 (nhịp 1, mốc bản trước, có thể dời); 8,56–9,2; 18,02–18,54 | file /faɪl/ ("phai-ờ"), không "phi-lờ"; server "SUR-ver", không "sơ-vơ" quá Việt; build /bɪld/; JavaScript "JAH-vuh-script", không đọc rời "Java / Script" cách xa | file: ASR-en nghe "files" (coi PASS), "a file" FAIL; server, build, JavaScript: PASS (Whisper-vi tách "Java Script" ở 8,56) | [ ] |
| 6 | **Ngắt nhịp và hơi** | 0,3 s giữa nhịp (riêng nhịp 1 → 2 chỉ **0,2 s**: 7,30–7,50); 11,82–12,12; 21,48–21,78; 28,98–29,28; 36,16–36,46; 43,58–43,88; 50,44–50,74; nhịp 8 → outro 58,66–59,26. Ngắt câu trong nhịp: sau "JavaScript." (3,94 → 4,34, ≈ 0,4 s theo bản trước; nhịp 1 đã tổng hợp lại, mốc có thể dời, nghe lại); sau "file build." (17,13–17,49, ≈ 0,36 s) | tự nhiên, không đứt giữa cụm "mã nguồn hay file build"; nhịp 3 (9,36 s) và nhịp 8 (7,92 s) liền hơi: có hụt hơi hay vội không; "Theo mình," có ngắt tự nhiên, câu OPINION nghe rõ là ý kiến | không phải thuật ngữ; qa.md yêu cầu nghe | [ ] |
| 7 | **Nhạc dừng cứng** | **16,5 s** (trước dấu ✗ ở hộp build; nhạc im 0,9 s rồi vào lại) và **34,2 s** (trước mã 429; im 0,75 s) | giờ có **fade-out 100 ms** (bản trước 20 ms), foley im 0,19 s quanh mốc; con dấu ✗ rơi sau 0,2 s; nghe có **giật** không khi nhạc biến mất lúc lời đang nói ("hay file build" / "người lạ vẫn có thể gọi server") | qa.md: đọc `mix.py` thấy fade 100 ms, **chưa nghe**; lời hơn nhạc 14 dB nên số đo không đoán được độ giật | [ ] |
| 8 | **Chuông cuối** | **61,0 s** (rơi trong lúc lời outro "ấn thích để", 59,26–62,06) | chuông đã hạ gain còn .22 (≈ −7 dB); **không được át** "ấn thích để"; nghe có còn thấy chuông không | qa.md: RMS cửa sổ 0,2 s ở 60,8–61,8 s là −13,7…−18,6 dB, không cao hơn các cửa sổ chỉ có lời; đuôi chuông sau 62,06 s chỉ −42…−48 dB (gần như không nghe), nên chuông mang tính "mốc" hơn là "kết" | [ ] |
| 9 | **Limiter mới** (`alimiter` 0,63 sau `loudnorm`) | cả phim; chú ý đoạn lời dày (nhịp 3, nhịp 8) và đoạn có nhạc/foley chen nhau | không méo, không "pumping" (nhạc không bị nén nhấp nhô theo lời), lời không bị cắt đuôi | qa.md: số đo không thấy dấu hiệu; true peak mới −3,4 dBTP (dư 1,9 dB so với ngưỡng −1,5; LUFS giữ −14,4 nên độ to không đổi); **cần nghe để chắc** | [ ] |
| 10 | Còn lại: outro **"Follow kênh và ấn thích để không bỏ lỡ video mới!"** | 59,26–62,06 | đúng nguyên văn, "Follow" /ˈfɒləʊ/ tự nhiên, không tiếng thừa; nhãn "Giọng đọc tạo bằng TTS (AI)" hiện từ 59,0 s đến hết | `vo.json` outro: không có chênh lệch ASR | [ ] |

Ghi chú bắt buộc về danh sách trên:

- **ASR không thay cho nghe.** ASR báo FAIL có thể là nhiễu của cửa sổ ngắn; ASR báo PASS cũng chưa chứng minh tai nghe đúng. `pronunciation.tsv` hiện toàn `ear?`, chưa có người nghe. **OWASP không có biến thể nào PASS theo ASR**, nên cùng "key" ở nhịp 7 và "ay pee eye key" (nhịp 1, mới đổi, chưa ai nghe) đây là các mục phải nghe kỹ nhất.
- **Không thuật ngữ nào được cắt khỏi lời** để "né" lỗi phát âm; nếu một thuật ngữ nghe sai thì sửa cách đọc, không xoá khỏi lời hay phụ đề, và không sửa phụ đề cho khớp một lời đọc sai.
- **Lời đọc đúng nguyên văn v1.1** (khớp `vo.json`). Không nghe thấy "Công cụ dev của trình duyệt cũng cho xem các yêu cầu mạng" và "Một dòng tìm theo mẫu là lọc ra key giả này" (hai cụm đã cắt ở v1.1; chỉ còn dạng chữ trên hình). Không có số trong lời. Ghi chú: `research/tts-notes.md` ghi "key ở nhịp 5, 7" nhưng `vo.json` và `qa.md` đặt chỗ "key" ASR-vi lệch ở **nhịp 6 và 7** (nhịp 5 không có "key"); lấy theo `vo.json`/`qa.md`.
- **Xem tắt tiếng:** frame đầu (0–3 s) phải thấy đủ `Ví dụ giả định · key giả`, `Người dùng của trang có thể đọc file này`, tệp `app.js` có key vàng, vòng kính lúp với 6 dòng code (có `"demo-key-7f3a9c21";` được tô), nhãn `JavaScript minh hoạ (rút gọn)` và phụ đề "Trang web này gọi dịch vụ ngoài, và API key nằm ngay". Nhãn `Ví dụ giả định · key giả` có ở mọi khung từ 7,2 s trở đi (trừ 8 khung đang nghiêng máy: 13,5; 21,5; 29,0; 36,0; 43,5; 50,5; 54,0; 58,5 s, chữ đang mờ chuyển động). `suy luận` hiện ở khung nét đứt nhịp 3 và nhịp 7; `Theo mình: …` trong khung nét đứt ở nhịp 8; `Giới hạn 3 lần/client (ví dụ giả định)` đi cùng `[200, 200, 200, 429]`.

**Nếu nghe sai (một thuật ngữ nghe ra âm khác, thừa/thiếu âm, nuốt chữ, hoặc phiên âm kiểu Việt):**

1. Ghi thuật ngữ, mốc giây và nghe ra gì vào cột `note` của `pronunciation.tsv`; đổi `status` từ `ear?` sang `fail` cho dòng đó.
2. Đổi biến thể ở cột `tts` của dòng đó (hiện: `ay pee eye key`, `oh wasp`, `ASVS`, các từ còn lại giữ nguyên chữ). Các biến thể đã thử và FAIL theo ASR nằm trong `research/tts-notes.md` (OWASP: bảy biến thể đều FAIL). Xem `series/tech-shorts/style.md` mục "Phát âm tiếng Anh của thuật ngữ"; chỉ dùng phiên âm Việt khi mọi biến thể tiếng Anh đều FAIL. Với "key": thử biến thể chính tả khác hoặc đổi seed của nhịp (nhịp 7 đã dùng seed 1). Thử ứng viên bằng công cụ trong `scripts/tts/` (xem `scripts/tts/en_check.py`; cú pháp kiểm lại trước khi chạy) rồi **nghe lại** ứng viên đó.
3. Render lại **chỉ nhịp liên quan** (API key: nhịp 1; OWASP, ASVS: nhịp 3; key: nhịp 1, 3, 4, 6, 7, 8; file: nhịp 1, 3, 8; server: nhịp 4, 5, 8; build: nhịp 3), tạo lại `vo.json`, chạy lại `align.py` để có `words.json`, **dựng lại** (`sh video/build.sh`, ≈ 3 phút; lệnh render TTS của tập ghi ở `research/tts-notes.md`: `scripts/tts/tts.sh scripts/tts/render.py <thư mục tập> --voice "Hải Đăng" --outro --verify 3`, publisher-prep chưa kiểm cờ chỉ render một nhịp). Đổi một nhịp là đổi mốc các nhịp sau và mốc chữ trên hình (đặc biệt `res_regex`/`chip_fake_prefix`, vốn giữ 1,55–1,65 s). Sau build: `LOUDNORM_TP=-2.5 scripts/loudnorm.py` + remux faststart (theo BUILD-NOTES), đo lại tâm x=540 và loudness, rồi **QA lại (delta)** và chạy lại delta fact-check nếu đổi chữ. Nhạc dừng cứng hoặc chuông: chỉnh `video/mix.py` (fade, gain chuông) rồi nghe lại, không cần tạo lại TTS. Limiter méo: chỉnh ngưỡng `alimiter` trong bước mix/loudnorm rồi đo lại.
4. Sau khi nghe đạt: ghi `ok` vào cột `status` của từng dòng `pronunciation.tsv`, rồi mới chuyển `stage` sang `publish-ready`.

## Thông tin chung

- **Nội bộ (không đưa lên caption):** mã tập SEC-10, tập 10/30 của series SEC, thư mục episode 096 (chuỗi 210 tập công nghệ). Pillar An ninh mạng & bảo mật, công cụ Lemo-Opuscar, style `instruction-manual` (hình đẳng cự nét mực trên giấy; một key vàng xuyên suốt). **Khái niệm:** mã JavaScript chạy trên máy người dùng nên trình duyệt phải tải về (S6), do đó người dùng của trang có thể đọc được những gì có trong file gửi tới họ (suy luận ghép từ S6 + S7, không có một câu nguồn nói thẳng); ASVS 5.0.0 mục 13.3.1 (S2): secret, gồm API key, không nằm trong mã nguồn hoặc build artifact; **"file JavaScript gửi cho người dùng là build artifact" là SUY LUẬN của kênh** (ASVS không nói chữ "bundle"; lời đọc và hình đều ghi "suy luận"); một cách làm là để key ở server (ví dụ biến môi trường hoặc kho quản lý key), trình duyệt chỉ gọi server của mình, server gọi dịch vụ ngoài (ASSUMPTION, suy ra từ S2, S3); server cũng phải kiểm tra quyền (S9) và giới hạn số lần gọi (S10, S11); ví dụ giả định 3 lần/client, lần 4 nhận 429 (demo S15); một số dịch vụ có loại key thiết kế để công khai, quyền hẹp (S12, S13; không tên nhà cung cấp); giới hạn phạm vi không phải bảo vệ tuyệt đối (S13 hạn chế app, S3 "none are complete"); xoá key khỏi mã chưa chắc đủ (S14); bản cũ có thể đã bị tải về (ASSUMPTION, suy luận); nên thu hồi key cũ và tạo key mới (S1 §9.2, S14). Demo: Python stdlib (3.9.6), key giả `demo-key-7f3a9c21`, tên miền `api.example.com` (rút gọn thành `url` trên hình), không key thật. Không số liệu, vụ việc, CVE hay benchmark.
- **File:** `exports/sec10-khong-de-api-key-trong-frontend.vi.mp4`. Thông số: xem mục "Điều kiện đầu vào" (theo qa.md delta). Kích thước file và md5 của bản mới: qa.md delta **không ghi** (số 4,81 MB trong qa.md là của bản trước limiter); publisher-prep không có shell nên **chưa đo**. Tên file không theo quy ước `<id>.<lang>.<platform|all>.mp4` của docs/04 (không ảnh hưởng việc đăng).
- **SRT:** `exports/subtitles_vi.srt`, **26 cụm** gồm cụm outro (theo qa.md sửa phát âm API: số cụm không đổi; chữ nhịp 1 đúng script; mốc tăng dần, khe 0,03 s giữa cụm; ghép lại đúng văn bản 9 nhịp của `vo.json`, kiểm NFC từng từ ở lần QA trước), ≤ 2 dòng, dòng dài nhất 30 ký tự, đáy chữ y 1433 ≤ 1440, **cụm ngắn nhất 1,53 s** (cụm 3; trước là 1,57 s); lời không có số nên SRT không có chữ số; thuật ngữ giữ chữ Latin. Phụ đề đã burn vào hình. Cue 8 và 9 tách "thuộc nhóm | đó" giữa hai cụm (minor, đọc nối được). Cue outro kéo đến 62,56 s (VO hết 62,06; chấp nhận). Sau bản sửa phát âm API, **chữ SRT không đổi nhưng mốc ba cụm nhịp 1 đổi** (cụm 2 vào 3,30 s, cụm 3 vào 5,94 s, cụm 1 kết 3,27 s); mốc cụm 4–26 khớp các mốc nhịp như trước. Cần dùng đúng file SRT của bản mp4 mới nếu upload phụ đề rời.
- **Giọng:** VieNeu v3 Turbo, Hải Đăng, chạy local. Giấy phép: xem "Việc chủ kênh quyết". Font Inter và JetBrains Mono (SIL OFL 1.1); nhạc: sample **CC0** (VCSL: marimba, glockenspiel, hand_chimes; VSCO 2 CE: cellos_pizz, upright; qa.md đã đối chiếu `mix.py` với registry của thư viện Lemo; không dùng piano Salamander); foley tổng hợp bằng code; hình vẽ bằng code, không logo hay ảnh bên thứ ba: `assets/LICENSES.md` của tập.
- **Ảnh bìa:** `exports/poster.jpg`, lấy từ khung mp4 ở **t = 6,4 s** (nhịp 1, hook; theo BUILD-NOTES "Bản sửa sau QA"). QA delta: có stamp, `Người dùng của trang có thể đọc file này`, key, code đủ; phụ đề đủ câu "nhưng người dùng của trang / có thể đọc được."; tâm 540. **Gạch chấm dưới caption mới vẽ nửa chừng (x 262–636)**; khung **6,5 s** đủ gạch hơn, chọn khung đó nếu muốn bìa gọn. Poster không có chữ tiêu đề. Xem lại crop từng nền tảng vì phụ đề nằm ở y ≈ 1333–1440.
- **Nhãn AI (giọng TTS)** theo `series/tech-shorts/publish-notes.md` và docs/04:
  - Facebook Reels: **bật** công cụ khai báo AI (giọng TTS thuộc diện "realistic-sounding audio that was digitally created or altered").
  - TikTok: **bật** nhãn AI-generated (chưa xác minh điều kiện bắt buộc; lựa chọn an toàn).
  - YouTube Shorts: không bắt buộc với hoạt hình đồ hoạ theo tiêu chí hiện tại; vẫn giữ dòng TTS trong mô tả và trả lời trung thực nếu Studio hỏi về giọng tổng hợp.
  - Trên hình đã có nhãn "Giọng đọc tạo bằng TTS (AI)" từ 59,0 s đến hết. Chính sách nền tảng đổi thường xuyên; kiểm lại giao diện lúc đăng, publisher-prep không xác minh lại chính sách.
- **Lịch đăng:** con người chọn, giờ Việt Nam. Theo lịch xoay vòng (§9 của backlog), SEC đăng vào **thứ 4**. Agent không lên lịch, không đăng.
- **Thứ tự phát hành:** VO và hình **không nhắc tập nào khác**, nên tập này không phụ thuộc cứng vào tập nào. Chỉ khi muốn nhắc tập khác trong comment ghim thì tập đó phải đăng trước; caption bên dưới không có câu "xem tập …".
- **Chân mô tả bắt buộc**, nguyên văn trên cả ba nền tảng (không biến thể). Đây không phải tập EXP nên không thêm dòng "tình huống giả định"; không dùng dòng "làng hư cấu".

```text
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- **Khi phải cắt vì giới hạn ký tự** (giới hạn từng nền tảng chưa xác minh, theo docs/04): cắt đoạn diễn giải và nguồn phụ trước. Luôn giữ **ít nhất một link hạng A (S2, OWASP ASVS)** và dòng chân mô tả. Nguồn đầy đủ để ở mô tả YouTube và comment ghim.
- **Hashtag:** 5 thẻ (TikTok, Facebook), 6 thẻ với YouTube; không dấu, chữ thường; riêng `#Shorts` viết hoa (chỉ YouTube). Chưa có hashtag kênh, không tự đặt, không có thẻ mã tập. Bộ thẻ (lấy từ nháp storyboard): `#baomat #apikey #frontend #javascript #laptrinh`.
- **Quy tắc nội dung (bắt buộc cho caption):** khung giáo dục và phòng thủ; luôn ghi "ví dụ giả định, key giả"; không số liệu về mức độ lộ key, không vụ lộ key có thật, tên công ty, tên nhà cung cấp dịch vụ, CVE; không hướng dẫn tìm key trên trang thật (không đưa regex, không đưa chuỗi key giả vào caption); không mã tập SEC-10 trong caption; số viết bằng chữ số.
- **Tên dùng được:** API key, JavaScript, frontend, server, build artifact, OWASP ASVS, MITRE CWE-798, MDN, DevTools (Network), GitHub Docs, mã 429. Tên sản phẩm/công ty thương mại: không dùng (S12 Stripe và S13 Google Cloud chỉ là nền cho khẳng định "một số dịch vụ", không nêu tên, không đặt link trong caption).

### Nguồn

ID và URL lấy từ `research/sources.md` của tập này (truy cập 2026-12-07). Publisher-prep không có công cụ web nên **chưa kiểm link** ở lượt này; người đăng mở lại trước khi dán. Theo sources.md: nhiều trích đoạn qua bản tóm tắt fetch; S1, S2, S3, S10 đối chiếu thêm bằng văn bản gốc; fact-checker tự tải lại S1, S2, S3, S6, S7, S8, S9, S10, S11, S12, S13, S14 để so từng chữ ở lượt kiểm 2026-12-07; S4 (CWE-540, có CVE) không dùng trong video.

| ID | Hạng | Nguồn / URL | Hỗ trợ | Dùng ở |
|---|---|---|---|---|
| S1 | **B** | OWASP, Secrets Management Cheat Sheet — https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html | §9.2 "Keys that were exposed should undergo immediate revocation"; xoay key. **Không nói gì về frontend** (chỉ trỏ MASTG cho mobile). §5.1 (ngữ cảnh Docker): biến môi trường "not recommended unless the other methods are not possible" | hình `Thu hồi: OWASP`; mô tả YouTube (ghi hạng B) |
| S2 | A | OWASP ASVS 5.0.0 (May 2025), V13.3.1 — https://github.com/OWASP/ASVS/blob/master/5.0/en/0x22-V13-Configuration.md | "Secrets must not be included in application source code or included in build artifacts"; liệt kê API keys; "such as a key vault". ASVS nói "backend secrets"; **không** nói "bundle" | **link chính ở cả ba nền tảng**; hình `OWASP ASVS 5.0.0, mục 13.3.1` |
| S3 | A | MITRE CWE-798 — https://cwe.mitre.org/data/definitions/798.html | front-end ↔ back-end; "none are complete". CWE nói "password/binary": áp cho key trong JS là suy luận | hình `Tham khảo: MITRE CWE-798`; mô tả YouTube |
| S4 | A | MITRE CWE-540 — https://cwe.mitre.org/data/definitions/540.html | chỉ biết có lớp lỗi; có CVE liệt kê nên **không dùng** | không dùng |
| S5 | A | MDN, Introduction to the server side — https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Introduction | client-side code chạy trong trình duyệt; không nói "xem được" | nền, không link |
| S6 | A | MDN, Client-Server overview — https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Client-Server_overview | trình duyệt gửi request tải các file JavaScript, CSS | lời nhịp 2; mô tả YouTube |
| S7 | A | MDN, What are browser developer tools? — https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Tools_and_setup/What_are_browser_developer_tools | Network inspector xem request/response, gồm JavaScript | hình `Network trong DevTools` + `Nguồn: MDN`; mô tả YouTube |
| S8 | A | Chrome for Developers, Inspect network activity — https://developer.chrome.com/docs/devtools/network | xem header, nội dung, kích thước của từng tài nguyên | nền, không link (hình chỉ ghi nguồn MDN) |
| S9 | A | OWASP, Authorization Cheat Sheet — https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html | kiểm quyền phải ở phía server, mỗi request | hình `Nguồn: OWASP` (nhịp 5); mô tả YouTube |
| S10 | A | OWASP ASVS 5.0.0, 2.4.1 Anti-automation — https://github.com/OWASP/ASVS/blob/master/5.0/en/0x11-V2-Validation-and-Business-Logic.md | chống gọi quá mức: "quota exhaustion", "overuse of costly resources" | hình `Nguồn: OWASP`; mô tả YouTube |
| S11 | **B** | OWASP API Security Top 10 2023, API4:2023 — https://api-security.owasp.org/editions/2023/en/0xa4-unrestricted-resource-consumption | giới hạn tần suất gọi (rate limiting) | hình `Nguồn: OWASP`; mô tả YouTube (ghi hạng B) |
| S12 | A (tài liệu nhà cung cấp, chỉ cho khái niệm) | Stripe Docs, API keys — https://docs.stripe.com/keys | một nhà cung cấp có loại key công khai quyền hẹp; **không khái quát, không nêu tên** | nền cho lời "một số dịch vụ"; **không link, không tên** |
| S13 | A (tài liệu nhà cung cấp, chỉ sắc thái) | Google Cloud, API keys — https://docs.cloud.google.com/docs/authentication/api-keys | cần giới hạn key; "Bypassing this restriction is straightforward" chỉ cho hạn chế app Android/iOS | nền cho "không phải bảo vệ tuyệt đối"; **không link, không tên, không viết "dễ vượt"** |
| S14 | A | GitHub Docs, Removing sensitive data from a repository — https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository | "first revoke or rotate the secret"; viết lại lịch sử chưa đủ, commit vẫn có thể truy cập ở nơi khác | hình `Commit còn truy cập được: GitHub Docs`; mô tả YouTube; caption Facebook |
| S15 | A (tự chạy) | `research/code/demo.py`, `output.txt`, `onscreen_sec10.py` (Python 3.9.6) | key giả tìm được bằng regex tiền tố giả; bundle mới không có key; `[200, 200, 200, 429]` với giới hạn 3 lần ví dụ giả định | hình; không có URL |

Caption dùng S2 (bắt buộc), thêm S14 (hạng A) ở Facebook; mô tả YouTube thêm S3, S6, S7, S9, S10, S14 và S1, S11 (ghi rõ hạng B). Không đưa link S12, S13. Không dùng nguồn nào ngoài bảng này.

### Bám fact-check

- **"Người dùng của trang có thể đọc được"**, không viết "ai mở trang cũng đọc được" hay "ai cũng đọc được" (m1). Cơ chế là suy luận ghép từ S6 + S7; đừng gán nó cho MDN như một câu nguyên văn.
- **Căn cứ "không để secret trong mã/build artifact" là OWASP ASVS 5.0.0 mục 13.3.1 (S2) + tham khảo CWE-798 (S3).** Không viết "OWASP khuyên không để API key trong frontend": Secrets Management Cheat Sheet (S1) không nói về frontend. **"File JavaScript gửi cho người dùng là build artifact" là suy luận của kênh**: luôn kèm "suy luận" hoặc "theo suy luận của kênh". Không viết CWE-798 nói key trong JavaScript dễ bị lấy (CWE nói "password"/"binary").
- **"Một cách làm là để key ở server"**, không viết "cách phổ biến", "cách chuẩn", "best practice". Biến môi trường và kho quản lý key chỉ là **ví dụ**; không nói biến môi trường là tốt nhất (S1 §5.1 có hạn chế trong ngữ cảnh container).
- **Key công khai / giới hạn phạm vi:** chỉ nói "một số dịch vụ có loại key thiết kế để công khai, quyền hẹp; hãy đọc tài liệu của dịch vụ" và "giới hạn phạm vi không phải bảo vệ tuyệt đối". **Không tên nhà cung cấp**, không "mọi dịch vụ", không "bảo vệ tuyệt đối", không "dễ vượt/dễ bị bypass" (S13 chỉ nói về hạn chế app Android/iOS), không "key bí mật = quyền rộng" (m3).
- **Xoá key khỏi mã chưa chắc đủ:** bản cũ **có thể** đã bị tải về là **suy luận** (S14 nói về commit còn truy cập ở clone/fork, không nói về bundle đã deploy); không đặt S14 cạnh câu "bản cũ bị tải" như thể nguồn nói câu đó. Nên **thu hồi key cũ và tạo key mới** (S1, S14). Không viết "xoá key là vô ích" hay "bản cũ chắc chắn đã bị tải".
- **Giới hạn số lần gọi:** "3 lần/client" và mã 429 là **ví dụ giả định** từ demo, không phải khuyến nghị con số, không nói "giới hạn theo client là đủ an toàn". Demo chỉ minh hoạ giới hạn, **không minh hoạ kiểm quyền** (fact-check ghi; đừng viết như demo làm cả hai). "Người lạ vẫn có thể gọi server của bạn" là suy luận có điều kiện "nếu không".
- **Key `demo-key-7f3a9c21` là GIẢ**; không nhắc `demo-key-5b8e0d44`; mọi mô tả luôn có "ví dụ giả định, key giả". Regex chỉ khớp tiền tố giả; **không hướng dẫn tìm key trên trang thật**, không phím tắt DevTools, không nói minify/obfuscation/source map "an toàn" hay "không an toàn" (ngoài phạm vi).
- **Không vụ lộ key có thật, thống kê, CVE, tên công ty hay nhà cung cấp.** Không "bao nhiêu % key bị lộ".
- **Opinion:** duy nhất câu "Theo mình, trước khi dán key vào mã, hãy hỏi: key này có được phép công khai không?" (lời nhịp 8 và khung nét đứt trên hình). Mọi câu ý kiến thêm vào caption phải mở bằng "Theo mình". Không có EXPERIENCE.
- **ASSUMPTION còn lại (phải giữ nhãn):** "file JavaScript gửi đi là build artifact"; kiến trúc "trình duyệt → server của mình → dịch vụ ngoài"; "bản cũ có thể đã bị tải"; "người lạ vẫn có thể gọi server" (khi không có kiểm quyền và giới hạn); ví dụ 3 lần/429.

## TikTok

Caption vi:

```text
Trang web gọi dịch vụ ngoài, và API key nằm ngay trong file JavaScript. Ví dụ giả định, key giả, nhưng người dùng của trang có thể đọc được. Vậy nên để key ở đâu?

Theo OWASP ASVS 5.0.0 (mục 13.3.1), secret, gồm API key, không nằm trong mã nguồn hoặc build artifact. File JavaScript gửi cho người dùng thuộc nhóm đó là suy luận của kênh. Một cách làm là để key ở server, kèm kiểm tra quyền và giới hạn số lần gọi. Lỡ lộ thì thu hồi key cũ và tạo key mới.

Theo mình, trước khi dán key vào mã, hãy hỏi: key này có được phép công khai không?

Nguồn hạng A: OWASP ASVS https://github.com/OWASP/ASVS/blob/master/5.0/en/0x22-V13-Configuration.md

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#baomat #apikey #frontend #javascript #laptrinh
```

Bật nhãn AI-generated. Bản en tạm dừng.

## YouTube Shorts

Tiêu đề: **Vì sao không nên để API Key trong frontend?**

Biến thể: **Vì sao không nên để API Key trong frontend? (demo key giả)**

Mô tả vi:

```text
Trang web gọi dịch vụ ngoài, và API key nằm ngay trong file JavaScript. Ví dụ giả định, key giả, nhưng người dùng của trang có thể đọc được. Vì sao, và nên làm gì?

Mã JavaScript chạy trên máy người dùng, nên trình duyệt phải tải nó về; công cụ dev của trình duyệt (phần Network trong DevTools) cho xem request và response. Theo OWASP ASVS 5.0.0 (mục 13.3.1), secret, gồm API key, không nằm trong mã nguồn hoặc build artifact. File JavaScript gửi cho người dùng thuộc nhóm đó là suy luận của kênh, không phải một câu nguyên văn của ASVS.

Một cách làm là để key ở server (ví dụ biến môi trường hoặc kho quản lý key): trình duyệt chỉ gọi server của mình, server mới gọi dịch vụ ngoài. Server đó cũng phải kiểm tra quyền và giới hạn số lần gọi; nếu không, người lạ vẫn có thể gọi server của bạn và dùng hết hạn mức. Con số 3 lần/client và mã 429 trong video là ví dụ giả định.

Một số dịch vụ có loại key thiết kế để công khai, quyền hẹp: hãy đọc tài liệu của dịch vụ. Giới hạn phạm vi cũng không phải bảo vệ tuyệt đối.

Lỡ lộ rồi thì xoá key khỏi mã chưa chắc đủ, vì bản cũ có thể đã bị tải về (đây là suy luận). Nên thu hồi key cũ và tạo key mới.

Theo mình, trước khi dán key vào mã, hãy hỏi: key này có được phép công khai không?

Nguồn:
S2 — OWASP ASVS 5.0.0, mục 13.3.1: https://github.com/OWASP/ASVS/blob/master/5.0/en/0x22-V13-Configuration.md
S3 — MITRE CWE-798 (tham khảo): https://cwe.mitre.org/data/definitions/798.html
S6 — MDN, Client-Server overview: https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Client-Server_overview
S7 — MDN, What are browser developer tools?: https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Tools_and_setup/What_are_browser_developer_tools
S9 — OWASP, Authorization Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html
S10 — OWASP ASVS 5.0.0, 2.4.1: https://github.com/OWASP/ASVS/blob/master/5.0/en/0x11-V2-Validation-and-Business-Logic.md
S14 — GitHub Docs, Removing sensitive data from a repository: https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository
Hạng B: S1 — OWASP, Secrets Management Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html
Hạng B: S11 — OWASP API Security Top 10 2023, API4: https://api-security.owasp.org/editions/2023/en/0xa4-unrestricted-resource-consumption

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#baomat #apikey #frontend #javascript #laptrinh #Shorts
```

Ghi chú: mô tả có 10 nguồn (8 hạng A, 2 hạng B); nếu YouTube cắt, bỏ S11, S1, S10, S9 trước, rồi S7, S6, S3, rồi bớt đoạn thứ hai (phần "công cụ dev ... Network trong DevTools"), giữ S2 và S14 cùng dòng TTS. Đoạn nhắc "Network trong DevTools" lấy từ chữ trên hình (`Network trong DevTools`, nguồn S7), không phải lời đọc (lời đã cắt ở v1.1); không kèm phím tắt hay hướng dẫn thao tác. Tiêu đề chính 43 ký tự, biến thể 58 ký tự (cả hai dưới 100; theo đếm tay, đếm lại khi dán). Phụ đề đã burn vào hình; chỉ upload SRT làm phụ đề rời nếu cần, và xem preview để tránh hai lớp phụ đề chồng nhau. Khai báo giọng tổng hợp trung thực nếu Studio hỏi. Bản en tạm dừng.

## Facebook Reels

Caption vi:

```text
Trang web gọi dịch vụ ngoài, và API key nằm ngay trong file JavaScript. Ví dụ giả định, key giả, nhưng người dùng của trang có thể đọc được. Vì sao không nên làm vậy?

Mã JavaScript chạy trên máy người dùng nên trình duyệt phải tải nó về. Theo OWASP ASVS 5.0.0 (mục 13.3.1), secret, gồm API key, không nằm trong mã nguồn hoặc build artifact; file JavaScript gửi đi thuộc nhóm đó là suy luận của kênh. Một cách làm là để key ở server, và server cũng cần kiểm tra quyền, giới hạn số lần gọi. Lỡ lộ thì xoá key khỏi mã chưa chắc đủ (bản cũ có thể đã bị tải về, đây là suy luận): nên thu hồi key cũ và tạo key mới.

Theo mình, trước khi dán key vào mã, hãy hỏi: key này có được phép công khai không?

Nguồn hạng A: OWASP ASVS https://github.com/OWASP/ASVS/blob/master/5.0/en/0x22-V13-Configuration.md
GitHub Docs: https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#baomat #apikey #frontend #javascript #laptrinh
```

Bật công cụ khai báo AI khi đăng. Bản en tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Key của dự án bạn hiện nằm ở đâu: trong file frontend, biến môi trường ở server, hay kho quản lý key? Và nếu từng lỡ đưa key vào mã, bạn đã làm gì sau đó (không cần nêu tên dịch vụ)?**

Nội dung ghim:

> Tóm tắt (ví dụ giả định, key giả): mã JavaScript chạy trên máy người dùng nên trình duyệt phải tải về (S6), vì vậy người dùng của trang có thể đọc được những gì có trong file gửi tới họ (suy luận ghép từ S6, S7). OWASP ASVS 5.0.0 mục 13.3.1 nói secret, gồm API key, không nằm trong mã nguồn hoặc build artifact (S2); việc xếp file JavaScript gửi đi vào nhóm đó là suy luận của kênh. Một cách làm là để key ở server (ví dụ biến môi trường hoặc kho quản lý key); server cũng cần kiểm tra quyền (S9) và giới hạn số lần gọi (S10; 3 lần/client và mã 429 trong video là ví dụ giả định). Một số dịch vụ có loại key thiết kế để công khai, quyền hẹp: đọc tài liệu của dịch vụ; giới hạn phạm vi không phải bảo vệ tuyệt đối. Lỡ lộ: xoá khỏi mã chưa chắc đủ (bản cũ có thể đã bị tải về, suy luận; S14), nên thu hồi key cũ và tạo key mới (S1, S14). Nguồn A: S2 https://github.com/OWASP/ASVS/blob/master/5.0/en/0x22-V13-Configuration.md ; S3 https://cwe.mitre.org/data/definitions/798.html ; S9 https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html ; S10 https://github.com/OWASP/ASVS/blob/master/5.0/en/0x11-V2-Validation-and-Business-Logic.md ; S14 https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository ; hạng B: S1 https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html

Khi trả lời comment:
- Giữ khung giáo dục và phòng thủ. Không hướng dẫn tìm key trên trang web thật, không đưa regex tổng quát để săn key, không hướng dẫn vượt giới hạn số lần gọi.
- Ai hỏi "ai cũng đọc được hả": chỉ nói "người dùng của trang có thể đọc được những gì trình duyệt tải về; đây là suy luận từ việc trình duyệt phải tải file JavaScript (S6) và công cụ dev xem được request (S7)". Không nói "ai cũng", không nói về minify, obfuscation hay source map (video không nói).
- Ai hỏi "OWASP có bảo không được để key ở frontend không": nói đúng là ASVS 13.3.1 nói secret không nằm trong mã nguồn hay build artifact; việc xếp file JavaScript gửi đi vào nhóm "build artifact" là suy luận của kênh. Cheat Sheet Secrets Management (S1) không nói về frontend.
- Ai hỏi "key của dịch vụ X có được để ở frontend không": video không nêu nhà cung cấp; trả lời "đọc tài liệu của chính dịch vụ đó, xem key thuộc loại nào và giới hạn phạm vi ra sao". Không khẳng định thay cho một dịch vụ cụ thể, không dẫn tên nhà cung cấp, không nói "giới hạn là đủ an toàn" hay "dễ vượt".
- Ai hỏi "biến môi trường có an toàn nhất không": video chỉ nói đó là một ví dụ. Có thể nói OWASP (S1 §5.1, ngữ cảnh container) cũng nêu hạn chế của biến môi trường; không nói "tốt nhất", không đi vào cấu hình hệ thống cụ thể.
- Ai hỏi "lỡ lộ rồi làm gì": nói đúng nội dung video: thu hồi key cũ, tạo key mới; xoá khỏi mã chưa chắc đủ. Không hướng dẫn rà soát hệ thống của người khác.
- Ai hỏi "3 lần là đủ chưa" hay "giới hạn theo client có an toàn không": 3 lần/client là ví dụ giả định của demo, không phải khuyến nghị; demo chỉ minh hoạ giới hạn, không minh hoạ kiểm quyền.
- Không đưa thống kê, CVE, vụ lộ key có thật hay tên công ty. Nếu người xem kể sự cố thật: không trích tên khách hàng, tên công ty, dữ liệu nội bộ hay key; nếu ai dán key (dù nghi là thật) vào comment, nhắc thu hồi và không sao chép lại.

## Gợi ý tập tiếp theo

- **Cùng series SEC (backlog, chặng 2):** SEC-11 "IDOR: đổi ID là xem được dữ liệu người khác?" (tên theo `publish.md` của SEC-09; publisher-prep không mở lại backlog ở lượt này). Publisher-prep **chưa thấy thư mục episode cho SEC-11**, nên chưa có gì để đăng sau SEC-10; không nhắc SEC-11 trong caption và trong comment ghim cho đến khi tập có `status.yaml` và đã đăng.
- **Thứ tự đăng theo số backlog:** SEC-07 JWT (093), SEC-08 HTTPS (094), SEC-09 CORS (095), **SEC-10 (tập này)**. Trạng thái (2026-12-07; SEC-10 theo `status.yaml`, ba tập còn lại theo thông tin người điều phối giao, publisher-prep không mở lại status của chúng): **SEC-07, SEC-08, SEC-09 và SEC-10 đều `qa: passed`, `stage: production`, chưa `publish-ready`** (danh sách nghe phát âm còn mở). **SEC-02 phải đăng trước SEC-08.** SEC-10 không phụ thuộc cứng vào tập nào (lời và hình không nhắc tập khác), nên không treo nếu SEC-08 chậm. Chủ kênh quyết giữ đúng thứ tự số hay đăng theo mức sẵn sàng. Mỗi tuần một tập SEC (thứ 4).
- **Lịch xoay vòng (§9):** SEC đăng thứ 4, video kế tiếp trong tuần là SWE ngày thứ 5; tập SWE kế tiếp chưa đăng theo thứ tự backlog. Người điều phối xác nhận tập SWE nào đã đăng; publisher-prep không có danh sách đã đăng nên không tự chọn.

## Việc chủ kênh quyết

1. **Cỡ chữ dưới docs/04 (m7):** docs/04 yêu cầu chữ nội dung ≥ 44 px, code ≥ 36 px (tiêu đề ≥ 64 px). Theo qa.md: nhãn, nguồn, stamp ≈ 30 px, code 34 px, chữ trích 36 px, phụ đề 40 px; hook dùng chữ 30 px. Đây là lệch đã biết do khung nội dung 720 px (đã ghi ở storyboard); QA ghi nhận, không tính vào failed. Chủ kênh quyết: chấp nhận cho tập này, hay yêu cầu motion-producer tăng stamp và nhãn phụ lên ≥ 34 px rồi QA lại. Xem trên điện thoại thật.
2. **30 fps chưa thử nền tảng thật:** style `instruction-manual` yêu cầu 30 fps (docs/04: 30 là chuẩn chung, 24 là chuẩn thư viện Lemo). Đăng nháp/riêng tư trên từng nền tảng và xem sau khi nền tảng mã hoá lại (giật ở các cú nghiêng máy 0,3 s và chuyển động của key). Chủ kênh quyết có chấp nhận lệch fps so với các tập Lemo 24 fps trong chuỗi hay không.
3. **Giấy phép VieNeu-TTS:** chỉ ghi lại đúng hai xác nhận có sẵn, **không có tên giấy phép gốc của mô hình** trong repo: (a) người làm xác nhận licence TTS VieNeu v3 Turbo được phép dùng (2026-10-26, `series/dinh-sinh/publish-notes.md`); (b) người dùng xác nhận (2026-11-27, ghi ở `assets/LICENSES.md` của tập SEC-03). `assets/LICENSES.md` của tập này ghi lại cả hai và nói rõ "tên/phiên bản giấy phép gốc: chưa có trong repo, chủ kênh bổ sung". Chủ kênh nên bổ sung tên và phiên bản giấy phép gốc nếu có.
4. **Nhạc:** `assets/LICENSES.md` ghi sample CC0 1.0 (VCSL: marimba, glockenspiel, hand_chimes; VSCO 2 CE: cellos_pizz, upright), không piano Salamander (CC BY). qa.md đã kiểm `mix.py` gọi đúng các nhạc cụ đó và registry của thư viện Lemo cho đúng nguồn/giấy phép (`sampler.py`); foley tổng hợp bằng code. Chủ kênh xác nhận nếu cần kiểm lại với thư viện Lemo (publisher-prep không mở lại file license của thư viện).
5. **Minor còn mở của QA delta (không chặn gate; chưa ai quyết sửa hay chấp nhận):**
   - **m9 (mới):** hàng nhãn B4b (≈ 26,5–28,9 s) lệch phải: nhãn x 235–887, tâm ≈ 561 (cụm gồm nhãn tâm 555); phần vật (laptop, máy chủ, khối ngoài) đã tâm 540,0. Nhãn ≤ 900 và đọc rõ. Gợi ý của QA: căn nhãn theo cột vật hoặc ghi lệch vào storyboard.
   - **B7b (≈ 49,0–50,0 s)** cụm tâm 538,0 (−2 px, trạng thái nghỉ), vượt ±1 px nhẹ.
   - **Chữ giữ lâu sát ngưỡng:** `res_regex` + `chip_fake_prefix` hiện đủ đậm 11,8–13,35 s ≈ **1,55–1,65 s** (đạt ≥ 1,5 s của series, hơi dưới mong muốn 1,6 s); mảnh chữ ngắn nhất toàn phim ≥ 1,5 s (ngoài reveal từng số 0,5 s có chủ ý); m4 của QA (các chữ 1,5–1,7 s như `old_copy`, `commit_note`, `sum_not_file`, `revoke`) vẫn giữ nguyên, trùng với lời nên đọc kịp.
   - **Poster 6,4 s:** gạch chấm dưới caption vẽ nửa chừng; khung 6,5 s tốt hơn (xem "Ảnh bìa").
   - **Chuông cuối** gần như không còn nghe sau khi hạ gain; nốt chuông có thể không còn đóng vai "kết". Quyết giữ hay tăng lại gain (nếu tăng thì nghe lại có át "ấn thích để" không).
   - **Khung đang nghiêng máy (tilt)** không có nhãn `Ví dụ giả định` ở 8 khung (13,5; 21,5; 29,0; 36,0; 43,5; 50,5; 54,0; 58,5 s): chữ đang mờ chuyển động, QA chấp nhận.
   - **File đang trượt ở B2a (≈ 8,5 s):** mép tệp sát nhãn `Server` ≈ 13 px, chuyển động nên QA chấp nhận.
6. **Tính độc nhất của style `instruction-manual`:** BUILD-NOTES ghi đã `grep`, chưa tập nào khác dùng `instruction-manual`. Storyboard (lúc viết) chưa grep được; kết quả của BUILD-NOTES là bằng chứng gần nhất. Người điều phối có thể chạy lại `grep -ril instruction-manual episodes/*/brief.md episodes/*/video/TREATMENT.md episodes/*/storyboard.md` nếu muốn chắc.

## Việc con người làm trước khi đăng

1. **Nghe hết "DANH SÁCH NGHE BẮT BUỘC"** ở trên (toàn bộ 0–63,5 s, kèm nhạc), theo thứ tự: **OWASP** (12,86–13,42 s), **"ay pee eye key"** (≈ 2,0–2,9 s; có ra "ây-pi-ai" không, key có thành "kê" không) và **mối nối nhịp 1 → 2** (7,2–7,5 s; đuôi "được" có cụt không), **ASVS** (13,42–14,62 s), **"key"** (nhịp 7 ≈ 45,2; 49,3; 50,0 s nghe đầu tiên, rồi nhịp 6 ≈ 38,0; 14,84; 22,74; 25,5; 51,74; 56,02; 57,0 s và "key giả" trong nhịp 1), **file / server / build / JavaScript** (3,18; 16,68; 17,86; 53,62 · 23,14–52,3 · 16,84 · 3,32; 8,56; 18,02 s), **ngắt nhịp 0,3 s**, **nhạc dừng cứng 16,5 s và 34,2 s** (fade 100 ms mới, có giật không), **chuông 61,0 s** (có át "ấn thích để" không), **limiter mới** (méo/pumping), rồi outro. Nếu có lỗi: làm theo "Nếu nghe sai" (đổi `tts`, render lại nhịp, dựng lại, QA delta, ghi `ok`).
2. Cập nhật cột `status` của `pronunciation.tsv` (hiện toàn bộ `ear?`). **Chưa đổi `stage` sang `publish-ready` khi bước 1 chưa xong.**
3. Xem phim **full-speed có tiếng** một lượt (BUILD-NOTES ghi chưa nghe toàn phim), đặc biệt: nhãn `Ví dụ giả định · key giả` có mặt ở mọi cảnh; `Network trong DevTools: xem request/response` + `Nguồn: MDN` (8,8–11,1 s) đọc kịp; `res_regex` + `chip_fake_prefix` (11,8–13,35 s) đọc kịp; hai ô B6 cùng cỡ và không có chữ "quyền rộng"/"dễ vượt"; `Bản cũ có thể đã bị tải (suy luận)` kèm khung nét đứt (≈ 45,7–48,5 s); `Theo mình: …` ở nhịp 8.
4. Quyết các mục ở "Việc chủ kênh quyết": cỡ chữ, 30 fps, giấy phép TTS, nhạc, minor còn mở (m9, B7b, poster, chuông), grep style.
5. Xem preview trên ba app: safe zone (nút UI bên phải; phụ đề y ≈ 1333–1440 so với vùng caption/tên kênh ở dưới); nhãn TTS ở outro không dính phụ đề; 30 fps sau khi mã hoá lại; chữ nhỏ (30–34 px) còn đọc được trên điện thoại.
6. Bật nhãn AI: Facebook Reels bật, TikTok bật AI-generated, YouTube trả lời trung thực nếu Studio hỏi. Giữ nguyên dòng chân mô tả và ít nhất link S2 trên mỗi caption.
7. Mở lại S2, S14 (caption) và S1, S3, S6, S7, S9, S10, S11 (mô tả YouTube, comment ghim) trước khi dán (publisher-prep chưa kiểm link). Đối chiếu caption với mục "Bám fact-check": **không** "ai cũng đọc được", **không** "OWASP khuyên không để key ở frontend", "bundle là build artifact" luôn kèm "suy luận", không "cách phổ biến/tốt nhất", không tên nhà cung cấp, không "dễ vượt", "bản cũ có thể đã bị tải" luôn là suy luận, 3 lần/429 là ví dụ giả định, mọi chỗ nhắc key đều là "ví dụ giả định, key giả", không số liệu/vụ việc/CVE, "Theo mình" chỉ cho câu ý kiến.
8. Đo và ghi lại những gì qa.md delta chưa có cho `exports/`: kích thước file, md5 của bản render hiện hành (qa.md đã đo moov, loudness, true peak; không có size/md5 của bản mới).
9. Chọn bìa: `exports/poster.jpg` (t = 6,4 s) hoặc khung 6,5 s (đủ gạch chấm dưới caption) hoặc khung khác thoả điều kiện (một key, đủ nhãn giả định). Xem crop từng nền tảng.
10. Chọn lịch đăng (SEC vào thứ 4); quyết thứ tự với SEC-07/08/09 (xem "Gợi ý tập tiếp theo"; SEC-07, 08, 09, 10 đều `qa: passed`, `stage: production`, chưa `publish-ready`; SEC-02 phải đăng trước SEC-08, SEC-10 không phụ thuộc). Con người tự đăng. Đăng xong mới ghi URL vào `status.yaml` (`published`) và chuyển stage. Agent không publish.
