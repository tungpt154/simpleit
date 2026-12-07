# Publish — 2026-095-sec09-cors-co-phai-co-che-bao-mat-api

> Agent chỉ chuẩn bị. Con người nghe, kiểm tra và tự đăng; `published` trong `status.yaml` để trống. Chỉ có bản vi, bản en đang tạm dừng.

## Điều kiện đầu vào

- Fact-check: **passed** theo `status.yaml`. Vòng gốc kiểm script v1: passed (0 blocker, 0 major, 6 minor m1–m6). Script lên **v1.1** (áp m1, m2, m3, m4, m6; m5 giữ nguyên theo quyết định). **Delta chữ trên hình** (2026-12-07): passed, 0 blocker, 0 major, 3 minor: md1 (ngắt câu phụ đề nhịp 6), md2 (dấu hỏi thành dấu chấm ở nhịp 8) và D18 (`other.example` hai vai). md1, md2 đã sửa trong phụ đề (BUILD-NOTES "Sửa sau delta fact-check"; `qa.md` xác nhận chấm câu đúng). **D18 còn mở**, xem "Việc chủ kênh quyết".
- QA: `status.yaml` ghi **passed**, dựa trên **QA delta (2026-12-07)** rồi **QA delta (sửa phát âm API/curl, 2026-12-07)** ở cuối `qa.md`: 0 blocker, 0 major; M1 (moov), M2 (`Không chặn việc gửi`), M3 (`dữ liệu giả`), M4 (tâm cụm B3c) và m1, m2, m3, m6, m8, m9 đã đóng. Lưu ý: phần đầu `qa.md` vẫn ghi kết luận vòng 1 là **KHÔNG ĐẠT** (0 blocker, 4 major, 9 minor), dòng đó **đã bị thay thế**. Số đo vòng 1 (moov cuối file, `cap_send` ≈ 0,5 s, `dữ liệu giả` ≈ 0,4 s, tâm cụm B3c 562,5 px, poster lệch màu, 9 keyframe) và số đo của bản mp4 77,50 s trước khi sửa phát âm **không dùng** trong tài liệu này. Minor mới của delta phát âm: cụm phụ đề `Vậy CORS làm gì?` hiện **1,42 s** (4 từ; không vi phạm docs/04 tối thiểu 1,2 s, chỉ thấp hơn mục tiêu nội bộ 1,5 s; QA: nhận biết, không cần sửa).
- **Phát âm tiếng Anh vẫn mở, ngoài gate, và BẮT BUỘC có người nghe trước khi đăng.** `pronunciation.tsv` của tập có 15 dòng thuật ngữ/số, **toàn bộ còn `ear?`** (không dòng nào là `ok`). Ngày 2026-12-07 đã đổi cách đọc theo yêu cầu của người dùng: **API đọc "ây-pi-ai" (cột `tts` = `ay pee eye`) và curl đọc thành một từ, không đánh vần (`cur l`)**; chỉ tổng hợp lại nhịp 1, 6, 8, các nhịp khác giữ nguyên wav. QA agent không nghe được âm thanh; ASR (Whisper) rất nhiễu với CORS, curl, GET, API (xem bảng bên dưới), nên **không thay cho nghe bằng tai**. `BUILD-NOTES.md` cũng ghi: chưa nghe toàn phim, chưa xem full-speed.
- `stage` giữ nguyên **`production`**. **Không chuyển `publish-ready`** cho đến khi người nghe xong danh sách bên dưới và ghi kết quả vào cột `status` của `pronunciation.tsv`. Tài liệu này chỉ chuẩn bị nội dung, không phải xác nhận được phép đăng.
- **Số đo của bản hiện hành (theo `qa.md`, mục "QA delta (sửa phát âm API/curl, 2026-12-07)"; render lại sau khi sửa phát âm):** 1080×1920, H.264 yuv420p (range tv), AAC 48 kHz stereo, **24 fps** CFR (1868 khung = 77,83 s × 24), video **77,83 s** / audio 77,80 s; **VO kết thúc 73,14 s**, outro 74,04–76,84 s, **tổng VO + outro 76,84 s**; ebur128: **−14,1 LUFS**, LRA 1,9 LU, peak **−2,1 dBFS** (BUILD-NOTES: true peak −2,1 dBFS); atom `ftyp(0) moov(32) free mdat`: **moov trước mdat**; BUILD-NOTES: build có `-g 48 -movflags +faststart`; số keyframe của bản 77,83 s chưa đo lại trong delta phát âm (bản trước: 39 keyframe, mỗi 2,0 s). **SRT 31 cụm** (gồm outro), chữ không đổi, chỉ mốc đổi. Cụm `Vậy CORS làm gì?` 5,01–6,43 s = **1,42 s** (minor).
- Mốc nhịp lấy theo `assets/audio/vo.vi/vo.json` **đã dựng lại 2026-12-07** (giọng Hải Đăng, gap 0,3 s; tổng 76,84 s; phim 77,83 s gồm đuôi nhạc). **Bỏ nhịp giả "401" dài 0 s** trong `vo.json` (đọc nhầm dòng bảng phát âm của script, vô hại). `vo.json` chỉ có mốc theo **nhịp**; mốc từng thuật ngữ lấy từ `video/words.json` (Whisper-vi căn từ; bản mới, sai số khoảng ±0,3–0,4 s; nhiều từ có `t0` đầu nhịp lệch về trước, nên người nghe canh dư ±0,5 s). Cột "planned" trong `vo.json` (0–7s, 7–15s ...) là kế hoạch cũ, không dùng. Độ dài đổi so với bản đầu: nhịp 1 6,24 → 6,16; nhịp 6 9,60 → 9,76; nhịp 8 11,44 → 11,68; các nhịp 2–5 và 7 giữ nguyên wav, chỉ dịch mốc.

| Nhịp | Bắt đầu (s) | Kết thúc (s) | Dài (s) | Nội dung chính |
|---|---|---|---|---|
| 1 | 0,00 | 6,16 | 6,16 | hook: bật CORS cho API nhưng một dòng curl vẫn gọi được, nếu API không đòi token; "Vậy CORS làm gì?" |
| 2 | 6,46 | 14,62 | 8,16 | thông thường trình duyệt không cho JS ở origin này đọc dữ liệu origin khác; CORS là cách máy chủ cho phép một origin được đọc |
| 3 | 14,92 | 24,52 | 9,60 | demo: máy chủ chỉ cho `app.example`; chương trình Python gửi origin `other.example` vẫn đọc được; không phải trình duyệt nên không có bước kiểm CORS |
| 4 | 24,82 | 32,34 | 7,52 | yêu cầu đơn giản (như GET thường) vẫn tới máy chủ; trình duyệt chỉ chặn JS đọc phản hồi nếu máy chủ không cho origin đó (phần chặn là mô phỏng) |
| 5 | 32,64 | 41,92 | 9,28 | yêu cầu kèm Authorization: trình duyệt gửi preflight hỏi trước; yêu cầu thật chỉ gửi nếu preflight qua |
| 6 | 42,22 | 51,98 | 9,76 | `/private` không token trả 401 dù origin được phép; có token thì được dữ liệu; token và kiểm quyền ở từng đường dẫn là phần bảo vệ API |
| 7 | 52,28 | 61,16 | 8,88 | CORS không vô dụng, nhưng cấu hình quá rộng (phản chiếu mọi origin kèm đăng nhập) là mở cổng cho JS lạ đọc dữ liệu người dùng; chỉ cho origin cần thiết |
| 8 | 61,46 | 73,14 | 11,68 | tóm lại; bảo vệ API vẫn cần token và kiểm quyền; "Theo mình" (OPINION) |
| 9 (outro) | 74,04 | 76,84 | 2,80 | "Follow kênh và ấn thích để không bỏ lỡ video mới!" |

Khoảng cách giữa các nhịp 0,3 s; riêng nhịp 8 → outro là 0,9 s (73,14 → 74,04). Chuyển cảnh là **quét ô (hàng trượt) 0,3 s** nằm trong khoảng lặng giữa nhịp: 6,16–6,46 · 14,62–14,92 · 24,52–24,82 · 32,34–32,64 · 41,92–42,22 · 51,98–52,28 · 61,16–61,46 (theo storyboard, dịch theo `vo.json` mới; qa.md đã kiểm 8 mối nhịp ở bản mới: không click, không rơi về im lặng số; điểm cắt hình xem ở bản trước, không chồng chữ-chữ, hồi quy delta phát âm đạt). Không dùng "cắt qua đen".

## DANH SÁCH NGHE BẮT BUỘC (ưu tiên cao nhất, theo yêu cầu của người dùng: thuật ngữ tiếng Anh phải phát âm chuẩn)

Nghe **liền toàn bộ 0–77,8 s có tiếng** (tai nghe và loa ngoài), rồi xem lại một lượt tắt tiếng. Với từng thuật ngữ, câu hỏi là: có nghe ra **âm tiếng Anh đúng** không, không phải phiên âm kiểu Việt, không thừa/thiếu âm, không bị nuốt hay lẫn từ.

**Bối cảnh bản mới (2026-12-07):** người dùng đã yêu cầu **API đọc "ây-pi-ai"** (cột `tts` `ay pee eye`) và **curl đọc thành một từ, không đánh vần** (cột `tts` `cur l`, âm /kɜːrl/, vần "girl"). Thứ tự ưu tiên dưới đây theo delta phát âm của `qa.md`: **1 = curl, 2 = API (nhịp 1, 6, 8)**, rồi CORS, GET, preflight. **Mốc là mốc của bản MỚI** lấy từ `video/words.json` (Whisper-vi căn từ trên VO đã dựng lại; một từ chiếm khoảng 0,2–0,5 s, sai số ≈ ±0,3–0,4 s; người nghe canh dư ±0,5 s). Mọi cột "ASR nghe ra" lấy từ `qa.md`, `video/BUILD-NOTES.md`, `pronunciation.tsv`, `research/tts-notes.md`, `vo.json` (`asr_diffs`), `words.json`, không bịa thêm. **ASR không thay cho nghe.**

| Ưu tiên | Thuật ngữ (cột `tts`) | Mốc (s) | Âm đúng cần nghe | ASR nghe ra | Ghi nhận khi nghe |
|---|---|---|---|---|---|
| 1 | **curl** (`cur l`, vần "girl"; chỉ 1 lần, ở hook) | ≈ 2,2–2,6 (nhịp 1; `words.json`: "câu" 2,24–2,42, "lở" 2,42–2,56) | **MỘT từ** /kɜːrl/ ("cơl"/"kơl" liền hơi, một âm tiết như *curl*, vần *girl*), **không đánh vần** thành "xi-diu-ar-eo", không tách "cờ... lờ" hai âm tiết kiểu Việt, không "curve"/"kiu"/"cờ-uôn". Nghe cả câu "một dòng curl vẫn gọi được nó" | **Whisper-vi (qa.md, BUILD-NOTES, `words.json`): "cơ lở"/"câu lở" = 2 âm tiết rời** (có thể đúng ý "cur l" nhưng chưa chứng minh); `vo.json` (Whisper-en): "color" (PASS: nghe một từ); tsv: "cur l" PASS, "curr l" PASS (+0,32 s nên bỏ), "curl" trơn bị TTS đánh vần (Whisper-vi nghe "cơ"), "ker l" FAIL ("cơ lờ"), "cur-l", "cur el", "kurl command", "kerl", "kurl" FAIL. **Cần người nghe xác nhận đó là một từ**, không phải "cờ-lờ" kiểu Việt | [ ] |
| 2 | **API** (`ay pee eye`; **5 lần**) | nhịp 1: ≈ 0,9–1,4 và ≈ 3,8–4,1 · nhịp 6: ≈ 51,2–51,8 (cuối câu "bảo vệ API") · nhịp 8: ≈ 66,5–66,9 ("Bảo vệ API") và ≈ 72,5–72,9 ("khoá cửa API", chót nhịp) | **"ây-pi-ai"** (ba chữ cái tiếng Anh A-P-I đọc kiểu Anh: /eɪ piː aɪ/), theo yêu cầu của người dùng; ba âm tiết rõ, không thành "ap", "ép-i" hay "ipi", không bị nuốt hay dính chữ liền sau (nhịp 6 và nhịp 8 đứng sát cuối câu nên dễ bị nuốt) | **Whisper-vi nghe API ở cả ba nhịp 1, 6, 8**: qa.md (delta phát âm): nhịp 1 "API" (0,9; 3,72), nhịp 6 "API." (51,22; trước đây "AFI/IPI"), nhịp 8 "API" (66,56; 72,5). **Lệch giữa tài liệu:** `words.json`/`vo.json`/BUILD-NOTES ghi nhịp 6 nghe "IPI" (`vo.json` `asr_diffs`: "ay pee eye" → "ipi"), còn QA chạy lại nghe "API." (hai lần chạy Whisper khác nhau) nên **nghe nhịp 6 đầu tiên**. Whisper-en (tsv): "ay pee eye" PASS, "a p i" PASS (nhưng TTS đọc chưa đúng ý người nghe); "A P I", "A, P, I", "ay pee ai" FAIL | [ ] |
| 3 | **CORS** (`cors`, vần "doors"; 7 lần) | 0,5 và 5,5 (nhịp 1) · 12,2 (nhịp 2) · 24,0 ("bước kiểm CORS", nhịp 3) · ≈ 52,3–52,5 (nhịp 7, đầu câu) · 62,3 và 70,0 (nhịp 8) | "cors" như vần *doors*, một âm tiết, không thành "cos", "cost", "cause", "cờ-ốt-xờ" | **Whisper (qa.md, delta phát âm): nghe "COS" ở mọi lần** (0,44; 5,48; 52,42; 62,34; 70,0), không ra CORS ở lần nào; `words.json`/`vo.json`: "cost" (nhịp 1, hai lần), "COS"/"cause" (nhịp 2, 3), "Cores" (nhịp 7), "course" (nhịp 8, hai lần); tsv: "CORS" nguyên chữ ra C-U-R-S/Cores, "cors" ra "Cores" (đúng âm vần doors, chỉ sai chính tả), "C O R S" ra COGS, "course" ra COS. Chưa đổi gì ở lượt này, vẫn cần nghe | [ ] |
| 4 | **GET** (`get`; "như GET thường") | ≈ 26,3–26,4 (nhịp 4, rất ngắn khoảng 0,16 s) | "get" (/ɡɛt/), không thành "git", "gat", "ghét" | qa.md: nghe ra "get"; `vo.json`: "ghét"; tsv: "GET" ra GIT/GAT, "get" ra GAT, mọi biến thể FAIL (chỉ "get request" PASS) | [ ] |
| 5 | **preflight** (nhịp 5, hai lần) | ≈ 36,7–37,1 và ≈ 40,9–41,4 | "PREE-flyt" (pre + flight), không thành "pre-flit" | qa.md và `vo.json`: "pre fly" (cả hai lần); tsv: PASS ở carrier | [ ] |
| 6 | **401** (`bốn trăm linh một`, đọc bằng chữ tiếng Việt; trên hình/phụ đề là số `401`) | ≈ 44,3–44,8 (nhịp 6, sau khoảng lặng ngắn) | "bốn trăm linh một", không đọc "bốn không một" | qa.md: ASR nhận "401"; đồng bộ hình `b6_401` 44,26 khớp lời 44,22; tsv: theo tập SEC-04. Khoảng lặng "slam" ≈ 0,16 s trước 401 là số đo của bản đầu (BUILD-NOTES), **chưa đo lại ở bản mới** | [ ] |
| 7 | **origin** (`origin`; 11 lần) | 9,1; 10,7; 13,8 (nhịp 2) · 16,4; 19,6 (nhịp 3) · 31,6 (nhịp 4) · 45,6 (nhịp 6) · 55,3; 60,2 (nhịp 7) · 63,9 (nhịp 8) | "OR-ih-jin" (/ˈɒrɪdʒɪn/), không đọc "ô-ri-gin" | qa.md và `words.json`: "Origin" đều đúng; tsv: PASS, "or i gin" FAIL. Nghe 2–3 lần là đủ | [ ] |
| 8 | **token** (5 lần) | 4,5; 43,4; 47,0; 48,7; 67,3 | "TOH-kun" (/ˈtoʊkən/), không thành "tô-ken" kiểu Việt | qa.md và tsv: PASS | [ ] |
| 9 | **app example / other example** (`app example`, `other example`; chấm đọc thành khoảng trắng) | ≈ 16,9–18,2 và ≈ 20,0–20,9 (nhịp 3) | "app example", "other example" liền hơi, không ngắt kỳ lạ giữa hai từ, không đọc "dot" | `words.json`: ASR có ngắt "App, Example." giữa 17,28 và 17,54; tsv: "example" đơn FAIL (Xsample), "app example" PASS | [ ] |
| 10 | **Ngắt nhịp và hơi** | khe giữa nhịp: 6,16–6,46; 14,62–14,92; 24,52–24,82; 32,34–32,64; 41,92–42,22; 51,98–52,28; 61,16–61,46; 73,14–74,04 (trước outro). Câu "Theo mình," ≈ 68,9–69,4 (nhịp 8) | khe 0,3 s giữa nhịp, 0,9 s trước outro; **nhịp 8 dài 11,7 s và nhịp 3 dài 9,6 s liền hơi**: nghe có hụt hơi hay vội không; ngắt tự nhiên sau "Theo mình,", câu OPINION nghe rõ là ý kiến. **Mối nhịp mới** (nhịp 1→2, 5→6, 7→8, 8→outro, nơi đã ghép lại): nghe có giật/đứt tiếng không (qa.md đo: không click, không rơi im lặng số) | (không phải thuật ngữ; qa.md yêu cầu nghe) | [ ] |
| 11 | **Nhạc "nở"** trong khe lặng giữa nhịp (có "pumping" khó chịu không) | khe 6,16–6,46; 14,62–14,92; 61,16–61,46; (mốc 2,9–3,0 s là của bản đầu, chưa đo lại) | trong khe lặng nhạc "nở" lên −19…−20 dB RMS, ngang mức lời trung bình trong mix (≈ −18 dB); khi lời nói, nhạc cộng foley trung vị −24,6 dB (≈ 7 dB dưới lời, ước lượng); không được át lời; nghe cả trên loa điện thoại. **Đường âm lượng nhạc đã đổi** (`mix.py` 73,7/75,5 → 74,0/75,8 ở outro) | số đo của qa.md vòng đầu, **chưa nghe** và chưa đo lại riêng cho bản mới; lời có mặt đến 0,15–0,3 s cuối mỗi nhịp, không bị cắt | [ ] |
| 12 | Còn lại (tsv `ear?`, ASR đạt): **JavaScript, Authorization, header, Python, demo**; từ ngoài tsv: **Follow** (outro) | nhiều; outro 74,04–76,84 ("Follow" ≈ 74,2–74,4) | âm tiếng Anh bình thường: "JAH-vuh-skript", "aw-thur-ih-ZAY-shun", "HED-er", "PY-thon", "DEM-oh" | tsv và tts-notes: PASS ở carrier ngắn (Authorization PASS theo `series/tech-shorts/style.md`) | [ ] |

Ghi chú bắt buộc về danh sách trên:

- **ASR không thay cho nghe.** ASR báo FAIL có thể là nhiễu của cửa sổ ngắn; ASR báo PASS cũng chưa chứng minh tai nghe đúng. `pronunciation.tsv` hiện toàn `ear?`, chưa có người nghe. **curl** (Whisper-vi nghe 2 âm tiết rời dù Whisper-en PASS) và **API nhịp 6** là hai mục mới sửa, nghe đầu tiên; **CORS và GET chưa có biến thể nào PASS theo chuỗi** nên cũng phải nghe kỹ. Nếu curl nghe thành "cờ-lờ" hai tiếng rời hay API nghe sai: xem "Nếu nghe sai" bên dưới (biến thể curl đã thử và loại trong `pronunciation.tsv`).
- **Không thuật ngữ nào được cắt khỏi lời** để "né" lỗi phát âm; nếu một thuật ngữ nghe sai thì sửa cách đọc, không xoá khỏi lời hay phụ đề, và không sửa phụ đề cho khớp một lời đọc sai.
- **Điểm "slam 401"**: nhạc và foley về 0 khoảng 0,16 s trước "bốn trăm linh một" (số đo của bản đầu, ≈ 44,3–44,5 s, theo BUILD-NOTES; bản mới nhịp 6 bắt đầu sớm hơn 0,08 s, 401 nghe ở ≈ 44,3 s, chưa đo lại khoảng lặng); nghe có tự nhiên không, có giống mất tiếng không.
- **Lời đọc đúng nguyên văn v1.1.** Nhịp 3: "Nó không phải trình duyệt, nên không có bước kiểm CORS." Nhịp 4: "Với yêu cầu đơn giản, như GET thường, yêu cầu vẫn tới máy chủ. Trình duyệt chỉ chặn JavaScript đọc phản hồi, nếu máy chủ không cho origin đó." Nhịp 6: "Đường dẫn riêng, không có token, trả 401, dù origin được phép. Có token thì được dữ liệu." **Không** nghe thấy "tập CSRF", "Quay lại demo", "Origin là giao thức, tên miền và cổng", "CORS cũng không phải cách chống CSRF" (đã cắt khỏi VO).
- **Outro từ 74,04 s (đến 76,84 s):** đúng nguyên văn "Follow kênh và ấn thích để không bỏ lỡ video mới!", không có tiếng thừa. Nhãn trên hình "Giọng đọc tạo bằng TTS (AI)" hiện ở cảnh cuối từ outro (≈ 74,0 s) đến gần hết phim (77,83 s; bản trước đo 3,4 s, chưa đo lại độ dài nhãn ở bản mới).
- **Xem tắt tiếng:** frame đầu (0–3 s) phải thấy đủ `ngoài trình duyệt`, `API` + `CORS bật cho app.example`, `curl 8.7.1, chạy thật trên máy local`, lệnh curl 3 dòng, `✓ đọc được`, `{"data": "du lieu gia"}`, `khi API không đòi token`, `dữ liệu giả`. Nhãn `Mô phỏng` phải có ở **29,04–32,46 s** (chốt chặn, B4) và **33,21–42,04 s** (B5), gián đoạn 0,75 s chỉ do quét chuyển cảnh B4→B5 (theo qa.md, delta phát âm); `dữ liệu giả` ở hook 0,00–6,33 s và ở B3b 21,33–24,62 s (3,29 s, không chồng `b'{}' ✓`); `Theo mình: …` trong khung viền đứt nét ở nhịp 8 (≈ 68,9–73 s). **Không có chuỗi nguyên văn "Ví dụ giả định" trên hình** (xem "Việc chủ kênh quyết" mục 7).

**Nếu nghe sai (một thuật ngữ nghe ra âm khác, thừa/thiếu âm, nuốt chữ, hoặc phiên âm kiểu Việt):**

1. Ghi thuật ngữ, mốc giây và nghe ra gì vào cột `note` của `pronunciation.tsv`; đổi `status` từ `ear?` sang `fail` cho dòng đó.
2. Đổi biến thể ở cột `tts` của dòng đó. Ví dụ CORS nghe ra "cos/cost": qa.md gợi ý thử `kors` (hoặc `C O R S`/`course`, nhưng hai cái này đã FAIL theo ASR, ghi trong tsv); API, GET, curl, preflight: đổi cách tách chữ hay chính tả (curl đã thử `curl` trơn bị TTS đánh vần, `curr l` +0,32 s, `ker l` "cơ lờ", hiện dùng `cur l`; API hiện `ay pee eye`, ghi trong `pronunciation.tsv`); xem `series/tech-shorts/style.md` mục "Phát âm tiếng Anh của thuật ngữ"; chỉ dùng phiên âm Việt khi mọi biến thể tiếng Anh đều FAIL. Thử bằng `scripts/tts/tts.sh scripts/tts/en_check.py "<TỪ>=<biến thể 1>|<biến thể 2>"` (cú pháp theo mẫu publish SEC-05, kiểm lại trước khi chạy) rồi **nghe lại** ứng viên đó.
3. Render lại **chỉ nhịp liên quan** (CORS: nhịp 1, 2, 3, 7, 8; curl: nhịp 1; GET: nhịp 4; preflight: nhịp 5; API: nhịp 1, 6, 8; 401: nhịp 6; origin/token: nhiều nhịp), tạo lại `vo.json`, chạy lại `align.py` để có `words.json`, **dựng lại** (`sh video/build.sh`; đổi một nhịp là đổi mốc các nhịp sau, kể cả mốc nhịp con và `cap_send`/`lbl_fake`/`row_good` vốn sát ngưỡng thời gian), đo lại tâm x=540 và loudness, rồi **QA lại (delta)**. Nhạc "nở": chỉnh duck trong `mix.py` rồi nghe lại, không cần tạo lại TTS.
4. Sau khi nghe đạt: ghi `ok` vào cột `status` của từng dòng `pronunciation.tsv`, rồi mới chuyển `stage` sang `publish-ready`.

## Thông tin chung

- **Nội bộ (không đưa lên caption):** mã tập SEC-09, tập 9/30 của series SEC, thư mục episode 095 (chuỗi 210 tập công nghệ). Pillar An ninh mạng & bảo mật, công cụ Lemo-Opuscar, style `pictogram-motion` (mỗi thẻ một pictogram; màu theo chương: đất nung = ngoài trình duyệt, chàm = trình duyệt, lục rêu = token/kiểm quyền, nền tối + vàng nghệ = tóm lại). Khái niệm: CORS là cơ chế của trình duyệt cho phép JavaScript ở origin khác **đọc** phản hồi khi máy chủ cho origin đó; client ngoài trình duyệt (curl, Python) không có bước kiểm CORS (suy từ định nghĩa, ASSUMPTION; demo chạy thật cho thấy 200 và đọc được khi API không đòi token); yêu cầu đơn giản (vd. GET thường) vẫn tới máy chủ, trình duyệt chỉ chặn JS đọc phản hồi nếu máy chủ không cho origin đó (phần chặn là **MÔ PHỎNG**, hàm tự viết theo Fetch Standard, không phải trình duyệt thật); yêu cầu kèm `Authorization` bị preflight (OPTIONS hỏi trước), yêu cầu thật chỉ gửi nếu preflight qua; `/private` không token trả 401 dù origin được phép, có token thì 200; cấu hình quá rộng (phản chiếu mọi origin kèm đăng nhập) là rủi ro; CORS không phải cách chống CSRF (theo PortSwigger hạng B, và OWASP gián tiếp). Demo chạy thật: curl 8.7.1, Python 3.9.6 (stdlib), domain `*.example`, `127.0.0.1`, cổng ngẫu nhiên, token giả (không hiện chuỗi), dữ liệu giả. Không số liệu, vụ việc, CVE hay benchmark.
- **File:** `exports/sec09-cors-co-phai-co-che-bao-mat-api.vi.mp4`. Thông số: xem mục "Điều kiện đầu vào" (theo qa.md, delta phát âm 2026-12-07; mp4 77,83 s). Kích thước file và md5 của bản mới: qa.md **không ghi**; publisher-prep không có shell nên **chưa đo**. Tên file không theo quy ước `<id>.<lang>.<platform|all>.mp4` của docs/04 (không ảnh hưởng việc đăng).
- **SRT:** `exports/subtitles_vi.srt`, 31 cụm gồm outro (theo qa.md delta phát âm: chữ không đổi, chỉ mốc đổi; không chồng, ≤ 2 dòng, dòng dài nhất 30 ký tự, y chữ ≤ 1440), số viết bằng chữ số (`401`), thuật ngữ giữ chữ Latin. Phụ đề đã burn vào hình. Cụm ngắn nhất: **`Vậy CORS làm gì?` 1,42 s (5,01–6,43 s)**, minor theo QA (không vi phạm docs/04 ≥ 1,2 s); các cụm còn lại ≥ 1,51 s (`Chỉ cho origin cần thiết.` 1,51 s).
- **Giọng:** VieNeu v3 Turbo, Hải Đăng, chạy local. Giấy phép: xem "Việc chủ kênh quyết". Font Inter Tight và JetBrains Mono (SIL OFL 1.1); nhạc tổng hợp bằng code (`video/mix.py`, numpy, không sample); foley tổng hợp bằng code (`core/audio/sfx.py` của thư viện Lemo-Opuscar, ghi MIT trong LICENSES.md); faster-whisper (MIT) chỉ căn mốc từ, không có trong phim; hình vẽ bằng code, không logo hay ảnh bên thứ ba: `assets/LICENSES.md` của tập.
- **Ảnh bìa:** `exports/poster.jpg`, lấy ở t = 51,0 s (nhịp con B6c: hai hàng `/private` 401 ✗ và có token ✓, câu `Kiểm quyền ở từng endpoint (OWASP)`; t = 51,0 vẫn nằm trong nhịp 6 mới 42,22–51,98 s; BUILD-NOTES vẫn ghi poster t = 51,0, delta phát âm của qa.md không nhắc lại poster, nên xem lại `poster.jpg` có đúng B6c không); bản QA trước xác nhận nền poster (76,152,90) khớp mp4 (75,152,90). Storyboard dặn poster lấy B1 hoặc B6c, không chọn khung giữa chuyển động hay cú quét ô. Xem lại crop từng nền tảng vì phụ đề nằm ở y ≈ 1315–1440.
- **Nhãn AI (giọng TTS)** theo `series/tech-shorts/publish-notes.md` và docs/04:
  - Facebook Reels: **bật** công cụ khai báo AI (giọng TTS thuộc diện "realistic-sounding audio that was digitally created or altered").
  - TikTok: **bật** nhãn AI-generated (chưa xác minh điều kiện bắt buộc; lựa chọn an toàn).
  - YouTube Shorts: không bắt buộc với hoạt hình đồ hoạ theo tiêu chí hiện tại; vẫn giữ dòng TTS trong mô tả và trả lời trung thực nếu Studio hỏi về giọng tổng hợp.
  - Trên hình đã có nhãn "Giọng đọc tạo bằng TTS (AI)" ở cảnh cuối. Chính sách nền tảng đổi thường xuyên; kiểm lại giao diện lúc đăng, publisher-prep không xác minh lại chính sách.
- **Lịch đăng:** con người chọn, giờ Việt Nam. Theo lịch xoay vòng (§9 của backlog), SEC đăng vào **thứ 4**. Agent không lên lịch, không đăng.
- **Thứ tự phát hành:** VO và hình **không nhắc tập nào khác** (đã bỏ "xem tập CSRF" khỏi hình, m6). Vì vậy tập này **không phụ thuộc cứng** vào tập nào. Ràng buộc chỉ áp dụng nếu muốn nhắc tập CSRF trong comment ghim: SEC-03 (`episodes/2026-089-sec03-csrf-bi-loi-dung-khi-dang-nhap/`) **phải đăng trước** SEC-09; nếu chưa đăng thì không nhắc. Các caption bên dưới **không** có câu "xem tập CSRF".
- **Chân mô tả bắt buộc**, nguyên văn trên cả ba nền tảng (không biến thể). Đây không phải tập EXP nên không thêm dòng "tình huống giả định"; không dùng dòng "làng hư cấu".

```text
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- **Khi phải cắt vì giới hạn ký tự** (giới hạn từng nền tảng chưa xác minh, theo docs/04): cắt đoạn diễn giải và nguồn phụ trước. Luôn giữ **ít nhất một link hạng A (S1, MDN CORS)** và dòng chân mô tả. Nguồn đầy đủ để ở mô tả YouTube và comment ghim.
- **Hashtag:** 5 thẻ (TikTok, Facebook), 6 thẻ với YouTube; không dấu, chữ thường; riêng `#Shorts` viết hoa (chỉ YouTube). Chưa có hashtag kênh, không tự đặt, không có thẻ mã tập. Bộ thẻ (lấy từ nháp storyboard): `#baomat #cors #api #laptrinh #webdev`.
- **Quy tắc nội dung (bắt buộc cho caption):** khung giáo dục và phòng thủ; không số liệu mức độ phổ biến của lỗi cấu hình CORS, không vụ rò rỉ có thật, tên công ty, CVE; không hướng dẫn "vượt CORS" hay khai thác cấu hình sai; chỉ domain `*.example`, `127.0.0.1`, token giả (không đưa chuỗi token nào); không mã tập SEC-09 trong caption; số viết bằng chữ số.
- **Tên dùng được:** CORS, origin, curl 8.7.1, Python, GET, OPTIONS, preflight, `Authorization`, token, `/private`, `401`, OWASP, MDN, PortSwigger, Fetch Standard, CSRF. Tên sản phẩm/công ty thương mại: không dùng.

### Nguồn

ID và URL lấy từ `research/sources.md` của tập này (truy cập 2026-12-07). Publisher-prep không có công cụ web nên **chưa kiểm link** ở lượt này; người đăng mở lại trước khi dán. Lưu ý của sources.md: các trích đoạn S1–S10 qua bản tóm tắt fetch, nhưng fact-checker đã tự tải lại S1, S2, S9, S10 và Fetch Standard (S4) để so từng chữ ở lượt kiểm 2026-12-07; S3, S5, S6, S7 không dùng trực tiếp trong VO (S8 dùng gián tiếp cho "CORS ≠ chống CSRF"; fact-check ghi researcher mở lại 2026-12-07).

| ID | Hạng | Nguồn / URL | Hỗ trợ |
|---|---|---|---|
| S1 | A | MDN, Cross-Origin Resource Sharing (CORS) — https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS | định nghĩa CORS (cơ chế dựa trên HTTP header cho phép máy chủ chỉ ra origin khác mà trình duyệt được phép tải tài nguyên); simple request; preflight OPTIONS "to determine if the actual request is safe to send"; `Authorization` bị preflight. Trang **không** nói gì về curl/client ngoài trình duyệt và không có câu "request tới server rồi mới bị chặn đọc" |
| S2 | A | MDN, Same-origin policy — https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Same-origin_policy | origin = protocol + port + host; "Cross-origin reads are typically disallowed"; "Cross-origin writes are typically allowed"; "Use CORS to allow cross-origin access" |
| S3 | A | MDN, Access-Control-Allow-Origin — https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Access-Control-Allow-Origin | nhiều origin: phải kiểm `Origin` với danh sách cho phép rồi mới đặt giá trị; wildcard `*` kèm credentials là lỗi |
| S4 | A | WHATWG Fetch Standard — https://fetch.spec.whatwg.org/ | §4.4: preflight chạy trước, request thật chỉ gửi nếu preflight không lỗi; với request không cần preflight, CORS check áp lên response **sau** khi nhận; §4.10 CORS check. Hai điểm cuối là suy ra từ luồng thuật toán, không phải một câu nguyên văn |
| S5 | A | MDN, CORS errors — https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS/Errors | chi tiết lỗi CORS không có sẵn cho JavaScript; chế độ `no-cors` (video không nói) |
| S6 | A | MDN, Origin header — https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Origin | `Origin` cho biết origin gây ra request. Video không dựa trực tiếp |
| S7 | A | MDN, Access-Control-Allow-Credentials — https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Access-Control-Allow-Credentials | credentials gồm cookie, chứng chỉ TLS client, header xác thực. Video không dựa trực tiếp |
| S8 | A | OWASP, CSRF Prevention Cheat Sheet — https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html | form là simple request, trình duyệt không preflight; "CORS preflight does not keep a manually attached token secret ...". **Không** nói "CORS chặn CSRF" |
| S9 | A | OWASP, REST Security Cheat Sheet — https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html | "Non-public REST services must perform access control at each API endpoint."; giữ danh sách origin CORS hẹp |
| S10 | **B** | PortSwigger Web Security Academy, CORS — https://portswigger.net/web-security/cors | "CORS is not a protection against cross-origin attacks such as ... (CSRF)"; cấu hình phản chiếu `Origin` kèm credentials cho bất kỳ domain nào đọc response. Hạng B, không có tác giả/ngày hiển thị; chỉ dùng cho hai ý này |
| S11 | A (tự chạy) | `research/code/demo.py`, `onscreen_sec09.py`, `curl_check.py`, `output.txt`, `curl_output.txt` (Python 3.9.6, curl 8.7.1) | server chỉ cho `app.example` mà client gửi origin `other.example` vẫn nhận 200 đọc được body; `/private` không token 401 dù origin được phép, có token 200; hàm "trình duyệt" là mô phỏng. Không có URL |

Caption dùng S1 (bắt buộc) và thêm S9 nếu còn chỗ; mô tả YouTube thêm S2, S4, S9 và S10 (ghi rõ hạng B). Không dùng nguồn nào ngoài bảng này.

### Bám fact-check

- **CORS là cơ chế của trình duyệt cho phép JavaScript ở origin khác ĐỌC phản hồi** (khi máy chủ cho origin đó). **Không viết** "server chặn request", "CORS chặn request", "CORS bảo vệ API", "không có CORS thì ai cũng gọi được", hay "CORS vô dụng". Video nói "CORS không vô dụng" và quan điểm "cài đặt cho trình duyệt, không phải khoá cửa API".
- **"curl vẫn gọi được" chỉ đúng khi API không đòi token** (hook có điều kiện ngay trong câu). Demo: `/private` không token trả 401 dù origin được phép. Không viết "curl bỏ qua mọi bảo vệ" hay "client ngoài trình duyệt luôn đọc được".
- **Không viết "theo MDN, curl không bị CORS"** (hay bất kỳ câu gán cho nguồn hạng A): sources.md ghi không có câu nào như vậy ở MDN. "Không phải trình duyệt nên không có bước kiểm CORS" là **suy ra từ định nghĩa** (S1, S4, và S10 hạng B), cộng bằng chứng chạy thật (S11). Nếu nhắc trong mô tả, ghi "suy từ định nghĩa".
- **"Trình duyệt chặn" trong demo là MÔ PHỎNG.** Mọi nơi nhắc phần chặn phải có "mô phỏng" (hàm `browser_exposes`/`needs_preflight` của demo, không phải trình duyệt thật). Không viết "trình duyệt luôn chặn", "mọi request đều tới server".
- **Simple request và preflight nói đúng.** Chỉ viết: yêu cầu đơn giản (vd. GET thường) vẫn tới máy chủ, trình duyệt chỉ chặn JS đọc phản hồi **nếu máy chủ không cho origin đó**; yêu cầu kèm header `Authorization` thì trình duyệt gửi preflight (OPTIONS) hỏi trước, **yêu cầu thật chỉ gửi nếu preflight qua**. Không viết "GET luôn là yêu cầu đơn giản" (GET kèm header lạ cần preflight, m3), không dùng §3.3.7 làm bằng chứng, không nêu `application/json`/`PUT`.
- **CORS ≠ chống CSRF** chỉ nói theo nguồn hạng B (PortSwigger, S10) và OWASP gián tiếp (S8: form là simple request, không preflight). Không viết "OWASP nói CORS không chống CSRF" (cheat sheet không nói thẳng) và không viết "CORS vô dụng với CSRF" tuyệt đối. Không nhắc "xem tập CSRF" trong caption.
- **Cấu hình quá rộng:** chỉ viết "phản chiếu mọi origin kèm đăng nhập là rủi ro"; không viết "`*` kèm đăng nhập là lỗ hổng" (thực tế trình duyệt từ chối, S1/S3/S4; video không nói).
- **Token và kiểm quyền:** S9 "access control at each API endpoint". Dùng câu của VO nhịp 8 "bảo vệ API vẫn cần token và kiểm quyền"; "mới là phần bảo vệ" (nhịp 6) là cách nhấn của VO, trong caption dùng câu nhẹ hơn.
- **Không vụ việc, CVE, số liệu**, không "bao nhiêu % API cấu hình sai CORS". Domain `*.example`, `127.0.0.1`, cổng ngẫu nhiên, token giả, dữ liệu giả; không chuỗi token trong caption.
- **Opinion:** duy nhất câu "Theo mình, hãy coi CORS là cài đặt cho trình duyệt, không phải khoá cửa API." (VO nhịp 8 và khung viền đứt nét trên hình). Mọi câu ý kiến thêm vào caption phải mở bằng "Theo mình". Không có EXPERIENCE.
- **ASSUMPTION còn lại:** "không có bước kiểm CORS" khi client không phải trình duyệt (suy từ định nghĩa).

## TikTok

Caption vi:

```text
Bạn bật CORS cho API, nhưng một dòng curl vẫn gọi được nó, nếu API không đòi token. Vậy CORS làm gì? (demo local, dữ liệu giả)

CORS là cơ chế của trình duyệt: máy chủ cho biết origin nào được để JavaScript đọc phản hồi. Bảo vệ API vẫn cần token và kiểm quyền. Phần trình duyệt chặn trong video là mô phỏng.

Theo mình, hãy coi CORS là cài đặt cho trình duyệt, không phải khoá cửa API.

Nguồn hạng A: MDN https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#baomat #cors #api #laptrinh #webdev
```

Bật nhãn AI-generated. Bản en tạm dừng.

## YouTube Shorts

Tiêu đề: **CORS có phải cơ chế bảo mật API?**

Biến thể: **CORS có phải cơ chế bảo mật API? Demo curl và Python**

Mô tả vi:

```text
Bạn bật CORS cho API, nhưng một dòng curl vẫn gọi được nó, nếu API không đòi token. Vậy CORS làm gì? Demo local bằng curl 8.7.1 và Python 3, domain *.example, dữ liệu giả.

CORS là cơ chế của trình duyệt: máy chủ cho biết origin nào được để JavaScript đọc phản hồi. Thông thường, JavaScript ở origin khác không được đọc dữ liệu của origin này (same-origin policy).

Trong demo, máy chủ chỉ cho origin app.example. Chương trình Python gửi origin other.example vẫn đọc được dữ liệu, vì nó không phải trình duyệt nên không có bước kiểm CORS (suy từ định nghĩa của CORS, không phải một câu nguyên văn của nguồn).

Yêu cầu đơn giản (ví dụ GET thường) vẫn tới máy chủ; trình duyệt chỉ chặn JavaScript đọc phản hồi, nếu máy chủ không cho origin đó. Yêu cầu kèm header Authorization thì trình duyệt gửi preflight (OPTIONS) hỏi trước, và yêu cầu thật chỉ gửi nếu preflight qua. Phần trình duyệt chặn trong video là mô phỏng bằng code, không phải trình duyệt thật.

Đường dẫn riêng /private không có token trả 401, dù origin được phép; có token thì được dữ liệu giả. OWASP: dịch vụ REST không công khai cần kiểm quyền ở từng endpoint. Bảo vệ API vẫn cần token và kiểm quyền.

CORS cấu hình quá rộng, như phản chiếu mọi origin kèm đăng nhập, là rủi ro: nên chỉ cho origin cần thiết. Theo PortSwigger (nguồn hạng B), CORS không phải cách chống CSRF.

Theo mình, hãy coi CORS là cài đặt cho trình duyệt, không phải khoá cửa API.

Nguồn:
S1 — MDN, CORS: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS
S2 — MDN, Same-origin policy: https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Same-origin_policy
S4 — WHATWG Fetch Standard: https://fetch.spec.whatwg.org/
S9 — OWASP, REST Security Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html
S10 (hạng B) — PortSwigger, CORS: https://portswigger.net/web-security/cors

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#baomat #cors #api #laptrinh #webdev #Shorts
```

Ghi chú: mô tả có 5 nguồn (S1, S2, S4, S9, S10); nếu YouTube cắt, bỏ S10 rồi S4, S2 trước, rồi bớt đoạn thứ ba và đoạn cấu hình quá rộng, giữ S1 (và S9 nếu còn chỗ) cùng dòng TTS. Nếu bỏ S10 thì bỏ luôn câu "Theo PortSwigger ...". Tiêu đề chính 32 ký tự, biến thể 52 ký tự (cả hai dưới 100; theo đếm tay, đếm lại khi dán). Phụ đề đã burn vào hình; chỉ upload SRT làm phụ đề rời nếu cần, và xem preview để tránh hai lớp phụ đề chồng nhau. Khai báo giọng tổng hợp trung thực nếu Studio hỏi. Bản en tạm dừng.

## Facebook Reels

Caption vi:

```text
Bạn bật CORS cho API, nhưng một dòng curl vẫn gọi được nó, nếu API không đòi token. Vậy CORS làm gì? (demo local, dữ liệu giả)

CORS là cơ chế của trình duyệt: máy chủ cho biết origin nào được để JavaScript đọc phản hồi. Trong demo, chương trình Python gửi origin lạ vẫn đọc được vì nó không phải trình duyệt (suy từ định nghĩa của CORS). Còn đường dẫn riêng không có token thì trả 401, dù origin được phép. Bảo vệ API vẫn cần token và kiểm quyền; phần trình duyệt chặn trong video là mô phỏng.

Theo mình, hãy coi CORS là cài đặt cho trình duyệt, không phải khoá cửa API.

Nguồn hạng A: MDN https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS
OWASP: https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#baomat #cors #api #laptrinh #webdev
```

Bật công cụ khai báo AI khi đăng. Bản en tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **API của bạn đang được bảo vệ bằng gì: token, kiểm quyền ở từng đường dẫn, hay bạn từng nghĩ bật CORS là đủ? Bạn đã gặp lỗi CORS ở trình duyệt trong khi gọi bằng curl thì chạy chưa?**

Nội dung ghim:

> Tóm tắt (demo local, curl 8.7.1 và Python 3, `*.example`, dữ liệu giả): CORS là cơ chế của trình duyệt cho biết JavaScript ở origin khác có được **đọc** phản hồi hay không (S1, S2). Client không phải trình duyệt không có bước kiểm CORS (suy từ định nghĩa), nên curl hay Python đọc được API khi API không đòi token; `/private` không token vẫn trả 401 dù origin được phép. Yêu cầu đơn giản (vd. GET thường) vẫn tới máy chủ, trình duyệt chỉ chặn JS đọc phản hồi nếu máy chủ không cho origin đó (phần chặn trong video là mô phỏng); yêu cầu kèm Authorization thì trình duyệt preflight trước, yêu cầu thật chỉ gửi nếu preflight qua (S1, S4). Bảo vệ API vẫn cần token và kiểm quyền ở từng endpoint (S9). Cấu hình quá rộng (phản chiếu mọi origin kèm đăng nhập) là rủi ro; theo PortSwigger (hạng B) CORS không phải cách chống CSRF (S10). Nguồn A: S1 https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS ; S2 https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Same-origin_policy ; S4 https://fetch.spec.whatwg.org/ ; S9 https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html ; hạng B: S10 https://portswigger.net/web-security/cors

(Tuỳ chọn, **chỉ khi SEC-03 CSRF đã đăng**: thêm một dòng dẫn tới tập đó trong comment. Không đưa vào caption.)

Khi trả lời comment:
- Giữ khung giáo dục và phòng thủ. Không hướng dẫn "vượt CORS", không đưa cấu hình sai để thử trên hệ thống thật, không đưa payload hay trang tấn công.
- Ai hỏi "vậy server có nhận request không": chỉ nói đúng như video: yêu cầu đơn giản (vd. GET thường) vẫn tới máy chủ, trình duyệt chặn phần JS đọc phản hồi; với yêu cầu cần preflight thì chỉ yêu cầu OPTIONS hỏi trước tới máy chủ, yêu cầu thật chỉ gửi nếu preflight qua. **Không** nói "mọi request đều tới server" hay "server luôn chặn".
- Ai hỏi "curl bỏ qua CORS à": chỉ nói "CORS là hành vi của trình duyệt, nên client như curl không có bước kiểm này (suy từ định nghĩa, demo đã chạy thật); API không đòi token thì đọc được, `/private` không token vẫn 401". Không gắn câu này cho MDN.
- Ai hỏi "bật `*` được không / sửa lỗi CORS thế nào": video không nói chi tiết. Có thể dẫn S3 (wildcard `*` không dùng được kèm credentials) và S9 (giữ danh sách origin hẹp, tắt header CORS nếu không cần gọi cross-domain). Không đưa đoạn cấu hình cụ thể cho hệ thống thật, không nhắc sản phẩm hay framework cụ thể.
- Ai hỏi "CORS có chống CSRF không": video chỉ nói "CORS ≠ chống CSRF" theo PortSwigger (B); OWASP (S8) mô tả form là simple request, trình duyệt không preflight. Không nói tuyệt đối, không đi sâu cách phòng CSRF ở đây (có tập riêng, chỉ nhắc nếu SEC-03 đã đăng).
- Ai hỏi `no-cors`, CORS proxy, Private Network Access, `Vary: Origin`, `null` origin, cookie mặc định của fetch cross-origin: ngoài phạm vi video; không trả lời bằng khẳng định nếu chưa mở lại nguồn (S5 có nói về `no-cors`).
- Ai hỏi "trình duyệt thật báo lỗi gì": MDN (S5) nói chi tiết lỗi không có sẵn cho JavaScript, chỉ biết có lỗi. Video không quay trình duyệt thật.
- Không đưa thống kê, CVE, vụ rò rỉ có thật hay tên công ty. Nếu người xem kể sự cố thật: không trích tên khách hàng, tên công ty hay dữ liệu nội bộ.

## Gợi ý tập tiếp theo

- **Cùng series SEC (backlog, SEC-10):** **"Vì sao không nên để API Key trong frontend?"** (`episodes/2026-096-sec10-khong-de-api-key-trong-frontend/`; ý chính backlog: mã và request phía client có thể bị quan sát). **Trạng thái thật theo `status.yaml`:** `fact_check: passed`, `qa: passed`, `stage: production`; qa.md: 63,50 s, 30 fps, style `instruction-manual`, danh sách nghe phát âm còn mở (toàn bộ `ear?`). Tức SEC-10 **sẵn sàng sau khi nghe xong**, nhưng chưa `publish-ready`. Publisher-prep chưa kiểm VO của SEC-10 có nhắc tập này hay không (không đọc script SEC-10); tiêu đề theo `publish.md` của tập đó khi có.
- **Thứ tự đăng:** theo số backlog là SEC-07 (JWT, 093), SEC-08 (HTTPS, 094), **SEC-09 (tập này)**, SEC-10. **Trạng thái thật (2026-12-07):** SEC-07, SEC-08, SEC-09 và SEC-10 đều `qa: passed`, `stage: production`, **chưa tập nào `publish-ready`** (còn chờ nghe phát âm; SEC-09 còn chờ nghe curl/API sau sửa). SEC-08 nói "như trong tập về XSS" nên **SEC-02 (XSS, 088) phải đăng trước SEC-08**. VO của SEC-09 không nhắc SEC-07/08 nên đăng trước cũng không treo; chủ kênh quyết giữ đúng thứ tự số hay đăng theo mức sẵn sàng. Mỗi tuần một tập SEC (thứ 4), nên SEC-09 và SEC-10 cách nhau một tuần.
- **Tập đứng trước có liên hệ nội dung:** SEC-03 "CSRF: bị lợi dụng khi đăng nhập" (`episodes/2026-089-sec03-csrf-bi-loi-dung-khi-dang-nhap/`): `fact_check` và `qa` passed, `stage` còn `production`, danh sách nghe còn mở. Chỉ nhắc nó ở comment nếu đã đăng.
- **Sau SEC-10 (chặng 2, backlog):** SEC-11 "IDOR: đổi ID là xem được dữ liệu người khác?". Publisher-prep chưa thấy thư mục episode cho SEC-11.
- **Lịch xoay vòng (§9):** SEC đăng thứ 4, video kế tiếp trong tuần là SWE ngày thứ 5; **tập SWE kế tiếp chưa đăng theo thứ tự backlog**. Người điều phối xác nhận tập SWE nào đã đăng; publisher-prep không có danh sách đã đăng nên không tự chọn.

## Việc chủ kênh quyết

1. **Cỡ chữ dưới docs/04 (m7):** docs/04 yêu cầu nội dung ≥ 44 px, code ≥ 36 px. Theo qa.md: code 34 px; nhãn, chip, `trình duyệt`, `máy chủ`, `Nguồn: …` ≈ 28–32 px. Đây là mục mở đã biết của chuỗi (khung nội dung 720 px, đã ghi ở storyboard), QA chỉ ghi nhận, không tính vào failed. Chủ kênh quyết: chấp nhận cho tập này, hay yêu cầu motion-producer tăng cỡ chữ rồi QA lại. Xem trên điện thoại thật.
2. **24 fps chưa thử nền tảng thật:** tập này dựng **24 fps** (theo series; docs/04 nêu 24 fps là chuẩn Lemo, chưa xác nhận từng nền tảng) trong khi SEC-07, SEC-08, SEC-10 theo style là **30 fps**. Đăng nháp/riêng tư trên từng nền tảng và xem sau khi nền tảng mã hoá lại (giật hình ở các cú quét ô và pictogram chuyển động). Chủ kênh quyết có chấp nhận lệch fps giữa các tập SEC hay không.
3. **Giấy phép VieNeu-TTS:** chỉ ghi lại đúng hai xác nhận có sẵn, **không có tên giấy phép gốc của mô hình** trong repo: (a) người làm xác nhận licence TTS VieNeu v3 Turbo được phép dùng (2026-10-26, `series/dinh-sinh/publish-notes.md`); (b) người dùng xác nhận (2026-11-27, ghi ở `assets/LICENSES.md` của tập 063 và tập SEC-03). `assets/LICENSES.md` của tập này ghi lại cả hai xác nhận và nói rõ "tên/phiên bản giấy phép gốc: chưa có trong repo, chủ kênh bổ sung". Chủ kênh nên bổ sung tên và phiên bản giấy phép gốc nếu có.
4. **Kiểm `assets/LICENSES.md` về nhạc/foley:** nhạc tự tổng hợp bằng code (`video/mix.py`, numpy, "tự tạo", không sample ngoài); foley dùng `core/audio/sfx.py` của thư viện Lemo-Opuscar (LICENSES.md ghi "tự tạo / MIT (thư viện)"). Publisher-prep không mở lại file license của thư viện Lemo; chủ kênh xác nhận dòng MIT đúng.
5. **Minor còn mở của QA delta (không chặn gate; chưa ai quyết sửa hay chấp nhận):**
   - **m4 / D18 `other.example` hai vai:** ở B2 (≈ 6,5–14,6 s, mốc bản trước ≈ 7,0–14,7 s) là thẻ máy chủ chủ dữ liệu, ở B1 và B3 (≈ 18,5–24,5 s) là origin client tự khai. Rủi ro hiểu nhầm có thật nhưng không sai sự thật; giảm nhẹ nhờ pictogram khác nhau và caption `(b) client Python gửi origin B`. Đề xuất (chưa quyết): đổi tên thẻ B2 thành `api.example` (hay tên khác), nhưng việc đó đổi chữ trên hình nên phải qua **delta fact-check**, rồi dựng lại và QA lại. Nếu giữ, ghi quyết định vào storyboard.
   - **m5 (phần còn lại) đĩa nhỏ ở B7b** ≈ 60,3 s vẫn nằm sát/chạm cột trái (nửa vòng cạnh cột), nhẹ hơn trước; thẻ ID đã lùi ≈ 26 px.
   - **Cụm phụ đề `Vậy CORS làm gì?` 1,42 s** (5,01–6,43 s, minor mới của delta phát âm, QA: nhận biết, không cần sửa; cụm hiện sớm ≈ 0,3 s so với chữ "Vậy"); cụm ngắn thứ hai 1,51 s (`Chỉ cho origin cần thiết.`); `row_good` rõ chữ ≈ 1,7 s (59,38–61,21 s, đo bản trước; nhịp 7 giờ lệch +0,08 s), đạt nhưng sát.
   - m9 (keyframe) đã đóng ở bản trước (39 keyframe, mỗi 2,0 s); build vẫn có `-g 48`, chưa đo lại cho mp4 77,83 s.
6. **Kiểm tính độc nhất của style `pictogram-motion`:** storyboard ghi phiên chọn style **không chạy được `grep`** nên chưa xác nhận không tập nào khác trong chuỗi dùng `pictogram-motion` (chỉ đọc brief 088, 093, 094, 096 và ghi chú pilot 061–067). BUILD-NOTES không ghi đã chạy lại. Chủ kênh hoặc người điều phối chạy `grep -rilE "pictogram-motion" episodes/*/video/TREATMENT.md episodes/*/brief.md episodes/*/storyboard.md`; kết quả mong đợi chỉ tập 095.
7. **Nhãn "Ví dụ giả định" không có nguyên chuỗi trên hình:** theo qa.md (delta phát âm) chuỗi `Ví dụ giả định` **không tồn tại** trên hình, cũng không có trong `strings.json`, storyboard, script. Nhãn tương đương hiện có: **`Mô phỏng`** (29,04–32,46 s và 33,21–42,04 s; gắn ngay chốt chặn/khối trình duyệt, gián đoạn 0,75 s chỉ do quét chuyển cảnh) và **`dữ liệu giả`** (hook 0,00–6,33 s; B3b 21,33–24,62 s), cùng `Demo · Python 3` ở nhịp 3. Caption trong file này đã dùng đúng các cụm "mô phỏng", "demo local, dữ liệu giả" và **không** viết "ví dụ giả định" như thể nó có trên hình. Chủ kênh quyết: (a) chấp nhận nhãn tương đương (QA đề nghị xác nhận không cần chuỗi mới), hoặc (b) muốn đúng chuỗi "Ví dụ giả định" thì phải **thêm chữ trên hình và qua delta fact-check**, dựng lại, QA lại; không sửa caption để mô tả một nhãn không có.

## Việc con người làm trước khi đăng

1. **Nghe hết "DANH SÁCH NGHE BẮT BUỘC"** ở trên (toàn bộ 0–77,8 s, kèm nhạc; mốc bản mới), theo thứ tự: **curl** (≈ 2,2–2,6 s; có phải MỘT từ /kɜːrl/, không đánh vần, không "cờ-lờ" hai tiếng rời), **API** "ây-pi-ai" (≈ 0,9; 3,8; **51,2**; 66,5; 72,5 s, nghe nhịp 6 trước), **CORS** (0,5; 5,5; 12,2; 24,0; ≈ 52,4; 62,3; 70,0 s), **GET** (≈ 26,3 s), **preflight** (≈ 36,7 và 40,9 s), **401** (≈ 44,3 s), **origin** (2–3 lần), **token**, **app/other example** (≈ 16,9–18,2 và 20,0–20,9 s), **ngắt nhịp và mối nhịp mới** (nhịp 8 dài 11,7 s, nhịp 3 dài 9,6 s liền hơi; "Theo mình," ≈ 68,9–69,4 s), **nhạc "nở"** (6,16–6,46; 14,62–14,92; 61,16–61,46 s), rồi các từ còn lại ở dòng 12. Ghi rõ vào `pronunciation.tsv`: người dùng đã yêu cầu API đọc ây-pi-ai và curl đọc một từ, không đánh vần; ASR không thay nghe. Nếu có lỗi: làm theo "Nếu nghe sai" (đổi `tts`, render lại nhịp, dựng lại, QA delta, ghi `ok`).
2. Cập nhật cột `status` của `pronunciation.tsv` (hiện toàn bộ `ear?`). **Chưa đổi `stage` sang `publish-ready` khi bước 1 chưa xong.**
3. Xem phim **full-speed có tiếng** một lượt (BUILD-NOTES ghi chưa xem), đặc biệt: nhãn `Mô phỏng` có mặt ở B4 và B5; `dữ liệu giả` đủ lâu ở B3b–B3c (21,33–24,62 s); `Không chặn việc gửi` 27,17–28,88 s đọc kịp (1,71 s); `Yêu cầu thật: chỉ gửi nếu preflight qua` ≈ 40,0–42,2 s và `Chỉ cho origin cần thiết` ≈ 59,4–61,2 s (hai mốc này đo ở bản trước, bản mới dịch ≈ −0,08 và +0,08 s, chưa đo lại); cụm `Vậy CORS làm gì?` 5,01–6,43 s (1,42 s) đọc kịp không.
4. Quyết các mục ở "Việc chủ kênh quyết": cỡ chữ, 24 fps, giấy phép TTS, LICENSES nhạc/foley, D18 và m5, grep style, nhãn "Ví dụ giả định" (mục 7: chấp nhận `Mô phỏng`/`dữ liệu giả` hay thêm chữ và qua delta fact-check).
5. Xem preview trên ba app: safe zone (nút UI bên phải; phụ đề y ≈ 1315–1440 so với vùng caption/tên kênh ở dưới); nhãn TTS ở outro không dính phụ đề; 24 fps sau khi mã hoá lại; chữ nhỏ (28–34 px) còn đọc được trên điện thoại.
6. Bật nhãn AI: Facebook Reels bật, TikTok bật AI-generated, YouTube trả lời trung thực nếu Studio hỏi. Giữ nguyên dòng chân mô tả và ít nhất link S1 trên mỗi caption.
7. Mở lại S1, S2, S4, S9, S10 (và S3, S5, S8 nếu dùng) trước khi dán (publisher-prep chưa kiểm link). Đối chiếu caption với mục "Bám fact-check": **không** "server chặn request", **không** "theo MDN, curl…", "curl gọi được" luôn kèm "nếu API không đòi token", "trình duyệt chặn" luôn kèm "mô phỏng", CORS ≠ CSRF chỉ theo nguồn hạng B, không số liệu/vụ việc/CVE, không token, "Theo mình" chỉ cho câu ý kiến, không "xem tập CSRF" trong caption.
8. Đo và ghi lại những gì qa.md chưa có cho `exports/`: kích thước file, md5 của bản render hiện hành 77,83 s (qa.md đã đo moov, loudness, khung; không có size/md5; số keyframe của bản này chưa đo lại).
9. Chọn bìa: `exports/poster.jpg` (t = 51,0 s, B6c) hoặc frame khác thoả điều kiện. Xem crop từng nền tảng.
10. Chọn lịch đăng (SEC vào thứ 4); quyết thứ tự với SEC-07/08/10 (xem "Gợi ý tập tiếp theo"; cả bốn tập đều `qa: passed`, `stage: production`, chưa `publish-ready`; SEC-02 phải đăng trước SEC-08). Con người tự đăng. Đăng xong mới ghi URL vào `status.yaml` (`published`) và chuyển stage. Agent không publish.
