# Publish — 2026-094-sec08-https-co-bao-ve-moi-thu

> Agent chỉ chuẩn bị. Con người nghe, kiểm tra và tự đăng; `published` trong `status.yaml` để trống. Chỉ có bản vi, bản en đang tạm dừng.

## Điều kiện đầu vào

- Fact-check: **passed** theo `status.yaml`. Vòng 1 (script v1) **failed**: 0 blocker, 1 major (M1: dòng code `<p>Hello &lt;b&gt;hi&lt;/b&gt;</p>` dài 34 ký tự > 27), 5 minor (m1–m5). Script lên **v1.1** (sửa M1, m1–m5). **Delta v1.1** (2026-12-07): passed, 0 blocker, 0 major, 0 minor còn lại, 1 nit tài liệu (L2, đã sửa). **Delta chữ trên hình** (phim dựng circuit-board, 2026-12-07): passed, 0 blocker, 0 major, 1 minor (L1: glyph "§" trông như chữ "S"), 1 nit (L2). BUILD-NOTES ghi đã vẽ lại glyph "§" và chạy lại `onscreen_sec08.py`; qa.md vòng đầu xác nhận "§ rõ là § (hai móc S), không nhầm S". Fact-checker chưa mở lại L1 sau khi sửa.
- QA: `status.yaml` ghi **passed**, dựa trên **QA delta lần 3 (2026-12-07)** ở cuối `qa.md`: 0 blocker, 0 major. Lịch sử: vòng đầu failed (4 major M1–M4, 6 minor), delta lần 1 failed (M5 mới), delta lần 2 failed (m2: viền ống chạm chân chữ `<b>hi</b>`, hở −2 px), delta lần 3 passed (hở trên ≥ 14 px, hở dưới ≈ 18 px). **Số đo dùng ở đây là của delta lần 2/3**; số của vòng đầu (moov sau mdat, M1–M4) **không dùng**.
- **Phát âm tiếng Anh vẫn mở, ngoài gate, và BẮT BUỘC có người nghe trước khi đăng.** `pronunciation.tsv` của tập có **9 dòng** (RFC 9846, Let's Encrypt, HTTPS, HTTP, HTML, TLS, XSS, RFC, web), **toàn bộ còn `ear?`** (không dòng nào là `ok`). QA agent và producer không nghe được âm thanh; ASR (Whisper tiếng Anh theo thuật ngữ, Whisper tiếng Việt theo nhịp) **không thay cho nghe bằng tai**. Ở nhịp 6 và 7, `tts-notes.md` nói thẳng ASR-en "bị mồi nên không có giá trị, cần NGHE". BUILD-NOTES chưa ghi có ai nghe toàn phim.
- `stage` giữ nguyên **`production`**. **Không chuyển `publish-ready`** cho đến khi người nghe xong danh sách bên dưới và ghi kết quả vào cột `status` của `pronunciation.tsv`. Tài liệu này chỉ chuẩn bị nội dung, không phải xác nhận được phép đăng.
- **Số đo của bản hiện hành (theo `qa.md` delta lần 2/3, render 2026-12-07):** `exports/sec08-https-co-bao-ve-moi-thu.vi.mp4`, 1080×1920, H.264 yuv420p (range tv), AAC, **30 fps** CFR (ngoại lệ do style circuit-board), 2040 khung, **68,00 s**; ebur128: **−14,0 LUFS**, LRA 2,0 LU, true peak **−2,4 dBTP** (ngưỡng ≤ −1,5; qa.md delta ghi "−2,4 dBFS", BUILD-NOTES ghi dBTP; lấy −2,4, ngưỡng đạt); atom theo thứ tự `ftyp`, `moov`, `free`, `mdat` (**moov trước mdat**, đã đọc lại ở delta lần 3); khoảng lặng chỉ ở đuôi (vòng đầu: 67,08–68,00; không đo lại số này ở delta). **VO kết thúc 63,06 s**, outro 63,66–66,46 s, đuôi hình đến 68,00 s.
- **Về 30 fps:** docs/04 ghi 30 là chuẩn chung, 24 là chuẩn thư viện Lemo; style `circuit-board` bắt buộc 30 fps theo `STYLE.md` (storyboard "Frame rate", tiền lệ SEC-02 cũng 30 fps). **Chưa thử đăng thật trên nền tảng nào.**
- Mốc nhịp lấy theo `assets/audio/vo.vi/vo.json` hiện hành (giọng Hải Đăng, gap 0,3 s, tổng 66,46 s). Mốc ước lượng trong script (0–81 s) và cột `planned` trong `vo.json` là kế hoạch cũ, **không dùng**. `vo.json` chỉ có mốc theo **nhịp**; mốc từng thuật ngữ lấy từ `video/words.json` (Whisper-vi căn từ, sai số ≈ ±0,3 s, từ đầu nhịp có thể lệch tới ≈ 0,5 s: ví dụ "Trên" nhịp 3 ghi 16,50 trong khi nhịp bắt đầu 17,00); người nghe canh dư ±0,5 s.

| Nhịp | Bắt đầu (s) | Kết thúc (s) | Dài (s) | Nội dung chính |
|---|---|---|---|---|
| 1 | 0,00 | 7,12 | 7,12 | hook: kết nối được bảo vệ bằng TLS, vậy mà ứng dụng vẫn in nguyên đoạn HTML người dùng gửi lên; ví dụ minh hoạ, chạy trên máy mình |
| 2 | 7,42 | 16,70 | 9,28 | HTTPS là HTTP gửi qua kết nối được TLS bảo vệ; theo RFC 9846, TLS được thiết kế để ngăn nghe lén, sửa đổi, giả mạo |
| 3 | 17,00 | 22,76 | 5,76 | trên web, máy chủ chứng minh danh tính bằng chứng chỉ mà trình duyệt tin; sai tên miền thì thường bị báo lỗi chứng chỉ |
| 4 | 23,06 | 31,22 | 8,16 | chứng chỉ xác thực tên miền (DV) chỉ xác nhận khoá công khai thuộc về một tên miền; Let's Encrypt: không nói gì về nội dung trang hay người điều hành |
| 5 | 31,52 | 37,60 | 6,08 | dữ liệu chỉ được bảo vệ trên đường đi; tới hai đầu kết nối ở dạng rõ, máy chủ nhận đúng chuỗi người dùng gửi |
| 6 | 37,90 | 45,82 | 7,92 | lỗi ứng dụng vẫn còn; "có thể suy ra: XSS, thiếu kiểm quyền nằm ngoài phạm vi HTTPS" (SUY LUẬN, đã gắn nhãn) |
| 7 | 46,12 | 53,56 | 7,44 | cách sửa nằm trong ứng dụng: chuyển ký tự đặc biệt thành văn bản thường trước khi in ra thân trang HTML, như trong tập về XSS |
| 8 | 53,86 | 63,06 | 9,20 | tóm lại; "Theo mình, thấy ổ khoá thì chỉ nên hiểu là kết nối được bảo vệ" (OPINION) |
| 9 (outro) | 63,66 | 66,46 | 2,80 | "Follow kênh và ấn thích để không bỏ lỡ video mới!" |

Khoảng cách giữa các nhịp 0,3 s; nhịp 8 → outro 0,60 s (63,06 → 63,66). Chuyển cảnh là **whip dọc trace 0,30 s** trong khoảng lặng giữa nhịp (storyboard: 7,27 · 16,85 · 22,91 · 31,37 · 37,75 · 45,97 · 53,71; BUILD-NOTES ghi dựng ở 7,12 · 16,70 · 22,76 · 31,22 · 37,60 · 45,82 · 53,56, tức là mốc kết thúc nhịp; hai bản lệch 0,15 s, người nghe/xem lấy bản dựng thật).

## DANH SÁCH NGHE BẮT BUỘC (ưu tiên cao nhất, theo yêu cầu của người dùng: thuật ngữ tiếng Anh phải phát âm chuẩn)

Nghe **liền toàn bộ 0–68 s có tiếng** (tai nghe và loa ngoài), rồi xem lại một lượt tắt tiếng. Với từng thuật ngữ, câu hỏi là: có nghe ra **âm tiếng Anh đúng** không, không phải phiên âm kiểu Việt, không thừa/thiếu âm, không bị nuốt hay lẫn từ. Thứ tự là thứ tự ưu tiên của `qa.md` (mục "Danh sách NGHE"). Cột "ASR nghe ra" lấy từ `pronunciation.tsv`, `research/tts-notes.md`, `vo.json` (mục `asr_diffs`) và `video/words.json` (trường `heard`); **không bịa kết quả ASR**. Chỗ không có dữ liệu thì ghi "không có dữ liệu".

| Ưu tiên | Thuật ngữ (cột `tts`) | Mốc (s, Whisper-vi, ±0,5) | Âm đúng cần nghe | ASR nghe ra | Ghi nhận khi nghe |
|---|---|---|---|---|---|
| 1a | **HTTP** (`H T T P`; nhịp 2, "HTTPS là HTTP gửi qua") | **8,46–9,14** (từ "gửi" ≈ 9,0–9,2) | "aitch tee tee pee", bốn chữ cái rõ, không thành "hát tê tê pê" kiểu Việt, không nuốt thành "httf"; **từ "gửi" liền sau vẫn nghe rõ** | `pronunciation.tsv`: ASR-en cả `HTTP` và `H T T P` PASS (câu mồi), chọn tách chữ. Nhịp thật: ASR-vi nghe "httf" (cũng với "h t t p gửi"); words.json heard: "HTTV qua kết nối" (**không thấy chữ "gửi"**: có thể bị gộp vào "httf" hoặc bị nuốt); `tts-notes.md`: ASR-en nghe HTTP thành "HTTPS" | [ ] |
| 1b | **RFC 9846** (`RFC chín tám bốn sáu`; nhịp 2) | **11,52–12,92** | "ar eff see" rồi "chín tám bốn sáu" đọc từng chữ số; nghe rõ **R-F-C**, không thành "giờ ép xê" | ASR-en: `RFC 9846` FAIL ("ZF-C9846"), đọc nghìn FAIL, `RFC chín tám bốn sáu` PASS ("RFC-9-846"); ASR-vi nhịp thật: "giờ FC 9846" (nghe thêm "giờ" trước FC: có thể là chữ R) | [ ] |
| 2a | **HTTPS** (`H T T P S`; nhịp 2 mở đầu) | **7,86–8,30** | "aitch tee tee pee ess" | ASR-en PASS (nguyên chữ và tách chữ); vo.json nhịp 2: "h t t p" → "httf"; words.json heard "HTTVS" | [ ] |
| 2b | **HTTPS** (nhịp 6, cuối câu "nằm ngoài phạm vi HTTPS") | **44,68–45,70** | 5 chữ cái rõ, chữ S cuối không bị nuốt | vo.json: "h t t p s" → **"htt fs"**; words.json heard "HTT .S." (tách đôi, chữ giữa bị mất). `tts-notes.md`: ASR-en ở nhịp 6 bị mồi, không có giá trị. **Phải nghe tai** | [ ] |
| 2c | **HTTPS** (nhịp 8, seed 2; "Tóm lại, HTTPS bảo vệ đường truyền") | **54,98–55,68** | như trên, tự nhiên sau "Tóm lại," | vo.json: "h t t p s" → **"htt fiat"** (ASR-en kiểm nhịp 8 thấy "HTTPS" đúng theo `tts-notes.md`); words.json heard "HTTPS" | [ ] |
| 3a | **HTML** (`H T M L`; nhịp 1) | **3,56–4,10** ("đoạn HTML người dùng gửi lên") | "aitch tee em ell", không thành "hờ tê mờ lờ" | ASR-en: `HTML` nguyên FAIL ("Xtml"), `H T M L` PASS (chọn); vo.json nhịp 1: "h t m l" → "html" | [ ] |
| 3b | **HTML** (nhịp 7; "thân trang HTML") | **51,00–51,54** | như trên | vo.json: "h t m l" → "html"; ASR-en nhịp 7 bị mồi, không có giá trị | [ ] |
| 3c | **XSS** (nhịp 6; "suy ra: XSS, thiếu kiểm quyền") | **42,38–43,22** | "ex ess ess" (viết nguyên `XSS`) | ASR-en: `XSS` PASS, `X S S` PASS, `ex ess ess` FAIL; nhịp 6 ASR-en bị mồi | [ ] |
| 3d | **XSS** (nhịp 7; "như trong tập về XSS") | **52,52–53,36** | "ex ess ess", **không thừa âm "v" ở đầu** (từ "về" đứng trước) | vo.json: "về xss" → **"vxss"** (gộp "về" vào XSS); words.json heard "VXSS." | [ ] |
| 4 | **Let's Encrypt** (nhịp 4) | **27,58–28,20** | "lets en-KRIPT" (Let's /lɛts/, Encrypt /ɪnˈkrɪpt/) | ASR-en: cả 3 biến thể PASS, giữ nguyên; nhịp thật vo.json: không chênh lệch; words.json heard "Let's Encrypt" | [ ] |
| 5a | **TLS** (`T L S`; 4 lần) | nhịp 1 **1,30–2,00**; nhịp 2 **9,86–10,36** và **13,24–13,66** | "tee ell ess" | ASR-en: `TLS`, `T L S`, `tee ell ess` đều PASS; nhịp thật: vo.json "t l s" → "tls" (chênh chữ hoa/cách viết, coi là nghe đúng) | [ ] |
| 5b | **web** (nhịp 3 "Trên web,"; nhịp 8 "trang web đáng tin") | nhịp 3 **17,28–17,60**; nhịp 8 **59,18–59,24** (rất ngắn trong words.json, nghe có bị nuốt không) | "web" /wɛb/, không thành "quép" | ASR-en PASS | [ ] |
| 5c | **RFC** (đứng riêng; nằm trong 1b) | 11,52–12,0 | "ar eff see" | ASR-en: `RFC` PASS, `R F C` PASS | [ ] |
| 6a | **Click "hụt" lỗi chứng chỉ** (relay hai-click; pad đỏ chớp một lần) | **≈ 20,3** (rơi vào đuôi "trình duyệt tin." 20,16–20,44, trước "Sai tên miền" 20,88) | tiếng "hụt" nghe là lỗi, **không át/cắt** từ "tin", không giật | qa.md: chưa nghe được; không có số đo | [ ] |
| 6b | **Khoảng bỏ nhịp B8c** (nhạc chỉ còn một nốt dài + drone, trước câu ý kiến) | **≈ 59,7–60,1** (VO nghỉ từ "đáng tin." 59,76 đến "Theo mình" 60,10) | cảm giác "chờ" trước câu OPINION, không thành khoảng chết; "Theo mình," nghe rõ là ý kiến | storyboard: không dùng digital zero; không có số đo | [ ] |
| 6c | **Ngắt nhịp trong nhịp 8** | **≈ 54–57**: "Tóm lại," ngắt (54,50 → HTTPS 54,98, ≈ 0,5 s), "truyền." 56,84 → "Nó" 57,00 | tự nhiên, không đứt vụn; nhịp 8 dài 9,20 s liền hơi có hụt hơi hay vội không | qa.md: cụm tách "Tóm lại … Nó không | sửa lỗi…" (đã ghi nhận, chưa nghe) | [ ] |
| 6d | **Nhạc lấn lời** | cả phim, nhất là 59,7–63,06 (nốt dài + drone) và các whip | lời luôn rõ hơn nền; nhạc không át thuật ngữ tiếng Anh | BUILD-NOTES (producer): lời hơn nền 16,6 dB theo RMS khi đọc; **qa.md chỉ xác nhận LUFS/TP**, không đo độ lấn | [ ] |
| 7 | **Tiếng Việt Whisper-vi nghe lệch** (không có trong `pronunciation.tsv`, nghe nhanh để chắc) | "chuyển" 47,62–47,84 · "trình duyệt" 19,74–20,16 · "Sai tên miền" 20,88 · "suy ra" 41,88–42,38 · "Tới hai đầu" 33,78 · "văn bản" 49,02 · "ổ khoá" 60,96–61,44 · "in nguyên" 2,94–3,12 | đúng từ của script (không thành "truyền", "chỉnh", "xay", "xuy", "tơi", "bảng", "hổ khoá", "im") | words.json heard: "truyền" (vo.json `asr_diffs`), "chỉnh duyệt", "Xay tên miền", "xuy ra", "tơi hai đầu", "văn bảng", "hổ khóa", "im nguyên"; **đa số có thể là sai số ASR**, chỉ tai mới phán quyết; "ổ khoá" nằm trong câu OPINION nên quan trọng hơn | [ ] |
| 8 | Outro **"Follow kênh và ấn thích để không bỏ lỡ video mới!"** | **63,66–66,46** | đúng nguyên văn, "Follow" /ˈfɒləʊ/ tự nhiên, không tiếng thừa; nhãn "Giọng đọc tạo bằng TTS (AI)" hiện ở cảnh cuối | vo.json outro: không có chênh lệch ASR; words.json heard khớp | [ ] |

Ghi chú bắt buộc về danh sách trên:

- **ASR không thay cho nghe.** ASR báo lệch có thể là nhiễu của cửa sổ ngắn (đặc biệt với chữ cái đánh vần); ASR báo PASS cũng chưa chứng minh tai nghe đúng. `pronunciation.tsv` toàn `ear?`. Các mục phải nghe kỹ nhất: **HTTP/RFC chín tám bốn sáu (nhịp 2), HTTPS nhịp 6 và nhịp 8, HTML, XSS "về XSS"**.
- **Không thuật ngữ nào được cắt khỏi lời** để "né" lỗi phát âm; nếu một thuật ngữ nghe sai thì sửa cách đọc, không xoá khỏi lời hay phụ đề, và không sửa phụ đề cho khớp một lời đọc sai. Phụ đề viết "RFC 9846" bằng chữ số (theo SRT), còn lời đọc từng chữ số.
- **Lời đọc đúng nguyên văn v1.1** (khớp `vo.json`; script v1.1 không cắt cụm nào). Không có "TLS 1.3" trong lời lẫn hình (demo in `TLSv1.2`).
- **Xem tắt tiếng:** khung đầu (0–3 s) phải thấy tiêu đề `HTTPS có bảo vệ mọi thứ?`, `Ví dụ minh hoạ · máy local · Python 3`, thẻ `TLSv1.2 · kết nối OK`, thẻ `response` với `<p>Hello <b>hi</b></p>`, khối code `tls.version()` / `# 'TLSv1.2'` và phụ đề. Nhãn `Suy ra từ định nghĩa + demo, không phải câu trong RFC` phải bao cả hai thẻ XSS và thiếu kiểm quyền (≈ 44–46 s); `Theo mình: ổ khoá = kết nối được bảo vệ` nằm trong khung nét đứt (nhịp 8); màu đỏ chỉ ở lỗi `Hostname mismatch` (≈ 20,3–22 s).

**Nếu nghe sai (một thuật ngữ nghe ra âm khác, thừa/thiếu âm, nuốt chữ, hoặc phiên âm kiểu Việt):**

1. Ghi thuật ngữ, mốc giây và nghe ra gì vào cột `note` của `pronunciation.tsv`; đổi `status` từ `ear?` sang `fail` cho dòng đó.
2. Đổi biến thể ở cột `tts` của dòng đó (hiện: `H T T P`, `H T T P S`, `H T M L`, `T L S`, `RFC chín tám bốn sáu`; `XSS`, `Let's Encrypt`, `RFC`, `web` giữ nguyên chữ). Các biến thể đã thử ghi trong `research/tts-notes.md` (HTML nguyên FAIL; "RFC 9846" và đọc nghìn FAIL; `ex ess ess` FAIL cho XSS). Với HTTPS nhịp 6/8 có thể thử đổi seed của nhịp (nhịp 8 đã dùng seed 2, nhịp 6 seed 0). Xem `series/tech-shorts/style.md` mục "Phát âm tiếng Anh của thuật ngữ"; chỉ dùng phiên âm Việt khi mọi biến thể tiếng Anh đều FAIL. Thử ứng viên bằng công cụ trong `scripts/tts/` (xem `scripts/tts/en_check.py`; kiểm cú pháp trước khi chạy) rồi **nghe lại** ứng viên đó, vì ASR-en bị mồi ở nhịp 6 và 7.
3. Render lại **chỉ nhịp liên quan** (HTTP, RFC 9846, TLS: nhịp 1, 2; HTTPS: nhịp 2, 6, 8; HTML: nhịp 1, 7; XSS: nhịp 6, 7; Let's Encrypt: nhịp 4; web: nhịp 3, 8) bằng lệnh của `research/tts-notes.md`: `scripts/tts/tts.sh scripts/tts/render.py episodes/2026-094-sec08-https-co-bao-ve-moi-thu --voice "Hải Đăng" --outro --verify 3` (publisher-prep chưa kiểm cờ chỉ render một nhịp), rồi chạy lại `align.py` để có `words.json` (BUILD-NOTES: Whisper chỉ chạy khi `ALIGN=1`), **dựng lại** bằng `sh video/build.sh` (≈ 5 phút theo BUILD-NOTES). Đổi độ dài một nhịp là đổi mốc các nhịp sau, mốc chữ trên hình, mốc whip và nhạc (mốc `K` của `prepare.py`); riêng nhịp 3 (5,76 s) đã rất chặt (`code_B`, `err_box`), nên đừng để nhịp 3 dài hơn nữa mà thiếu chỗ cho chữ. Sau build: nhớ bước `loudnorm.py` + remux faststart (build.sh đã có bước cuối `-c copy -movflags +faststart`; kiểm lại atom), đo lại tâm x=540 và loudness, rồi **QA lại (delta)**; chạy lại delta fact-check nếu đổi chữ (lời đọc hoặc phụ đề).
4. Sau khi nghe đạt: ghi `ok` vào cột `status` của từng dòng `pronunciation.tsv`, rồi mới chuyển `stage` sang `publish-ready`.

## Thông tin chung

- **Nội bộ (không đưa lên caption):** mã tập SEC-08, tập 8/30 của series SEC, thư mục episode 094 (chuỗi 210 tập công nghệ). Pillar An ninh mạng & bảo mật, công cụ Lemo-Opuscar, style `circuit-board` (bo mạch nhìn từ trên xuống; ánh sáng hổ phách = lớp TLS, bạc-lam = dữ liệu HTTP; đỏ chỉ một lần cho lỗi chứng chỉ). **Khái niệm:** HTTPS là HTTP gửi qua kết nối được TLS bảo vệ (S5, RFC 9112 §9.7); TLS được thiết kế để ngăn nghe lén, sửa đổi, giả mạo thông điệp (S1, "designed to prevent", không phải đảm bảo tuyệt đối); "secured" trong https URI chỉ gồm xác thực máy chủ + bảo mật + toàn vẹn (S3); trên web, máy chủ chứng minh danh tính bằng chứng chỉ mà trình duyệt tin (S4 §4.3.3); sai tên miền thì **thường** bị báo lỗi chứng chỉ (S4 §4.3.4: user agent phải hỏi người dùng hoặc ngắt kết nối với lỗi chứng chỉ); chứng chỉ ràng buộc khoá công khai với chủ thể (S11); chứng chỉ xác thực tên miền (DV) chỉ xác nhận khoá công khai thuộc về một tên miền, không nói gì thêm về nội dung trang hay người điều hành (S10, Let's Encrypt 2015); dữ liệu chỉ được bảo vệ trên đường đi, tại hai đầu ở dạng rõ (S1 §1 "only visible to the endpoints", S8); **"XSS, thiếu kiểm quyền nằm ngoài phạm vi HTTPS" là SUY LUẬN** từ định nghĩa "secured" (S3) và demo (S18), không phải câu trong RFC, và **demo chỉ minh hoạ phản chiếu HTML trên ứng dụng toy**; cách sửa `html.escape` đúng cho ngữ cảnh thân trang HTML; "không tự cho biết trang web đáng tin" dựa vào S10 (DV) + S3. Demo: Python 3.9.6, LibreSSL 2.8.3 (không có TLS 1.3 nên in `TLSv1.2`), toàn bộ chạy local 127.0.0.1, tên miền dành riêng `example.invalid` (giả định), không MITM, không tắt kiểm chứng chứng chỉ, payload vô hại `<b>hi</b>`. Không số liệu, vụ việc, CVE hay benchmark.
- **File:** `exports/sec08-https-co-bao-ve-moi-thu.vi.mp4`. Thông số: xem "Điều kiện đầu vào" (theo qa.md delta lần 2/3). **Kích thước file và md5 của bản mới: chưa đo** (publisher-prep không có shell; qa.md không ghi; số "17 MB" trong BUILD-NOTES là của một lần dựng trước, không phải số đo bản cuối). Tên file không theo quy ước `<id>.<lang>.<platform|all>.mp4` của docs/04 (không ảnh hưởng việc đăng).
- **SRT:** `exports/subtitles_vi.srt`, **30 cụm** gồm cụm outro, md5 **6f52c2e4a653e7dfae231d1a6606b391** (theo qa.md delta lần 3; trùng lần 2, nội dung không đổi từ vòng đầu), ≤ 2 dòng × 30 ký tự, khớp VO v1.1 (qa.md, fact-check delta), "RFC 9846" viết bằng chữ số, cụm ngắn nhất 1,52 s (theo BUILD-NOTES/qa.md vòng đầu, SRT không đổi). Phụ đề đã burn vào hình.
- **Giọng:** VieNeu v3 Turbo, Hải Đăng, chạy local. Giấy phép: xem "Việc chủ kênh quyết". Font: bộ chữ silkscreen vẽ bằng code (phần mở rộng tiếng Việt viết cho tập) và Be Vietnam Pro SemiBold/Bold cho phụ đề (SIL OFL 1.1). **Nhạc, drone, chuông, click, tick, whoosh: tổng hợp bằng code, không có sample bên thứ ba.** Hình vẽ bằng code, không logo hay ảnh bên thứ ba. Chi tiết: `assets/LICENSES.md` của tập.
- **Ảnh bìa:** `exports/poster.jpg`, lấy từ khung mp4 ở **t = 4,0 s** (nhịp 1, hook; theo BUILD-NOTES). qa.md vòng đầu: khung 4 s đủ tiêu đề + thẻ kết nối + code. qa.md delta lần 2/3 không xem lại poster riêng; xem lại bìa sau dựng cuối. Poster không có chữ tiêu đề riêng ngoài tiêu đề trong hình. Xem lại crop từng nền tảng vì phụ đề ở y ≈ 1330–1440.
- **Nhãn AI (giọng TTS)** theo `series/tech-shorts/publish-notes.md` và docs/04:
  - Facebook Reels: **bật** công cụ khai báo AI (giọng TTS thuộc diện "realistic-sounding audio that was digitally created or altered").
  - TikTok: **bật** nhãn AI-generated (docs/04: chưa xác minh điều kiện bắt buộc; lựa chọn an toàn).
  - YouTube Shorts: không bắt buộc với hoạt hình đồ hoạ theo tiêu chí hiện tại (docs/04 không nói trực tiếp về giọng TTS); vẫn giữ dòng TTS trong mô tả và trả lời trung thực nếu Studio hỏi về giọng tổng hợp.
  - Trên hình đã có nhãn "Giọng đọc tạo bằng TTS (AI)" ở cảnh cuối. Chính sách nền tảng đổi thường xuyên; kiểm lại giao diện lúc đăng, publisher-prep không xác minh lại chính sách.
- **Lịch đăng:** con người chọn, giờ Việt Nam. Theo lịch xoay vòng (§9 của backlog), SEC đăng vào **thứ 4**. Agent không lên lịch, không đăng.
- **Thứ tự phát hành (phụ thuộc cứng):** lời nhịp 7 nói "**như trong tập về XSS**", tức SEC-02 (thư mục 088, "XSS: vì sao một đoạn text có thể nguy hiểm?"). Vì vậy **tập XSS phải đăng trước tập này** (hoặc chủ kênh chấp nhận câu đó treo). Fact-check và storyboard cũng ghi phụ thuộc này. Ngoài ra lời và hình không nhắc tập nào khác; caption bên dưới không có câu "xem tập …".
- **Chân mô tả bắt buộc**, nguyên văn trên cả ba nền tảng (không biến thể). Đây không phải tập EXP nên không thêm dòng "tình huống giả định"; không dùng dòng "làng hư cấu".

```text
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- **Khi phải cắt vì giới hạn ký tự** (giới hạn từng nền tảng chưa xác minh, theo docs/04): cắt đoạn diễn giải và nguồn phụ trước. Luôn giữ **ít nhất một link hạng A (S1, RFC 9846 hoặc S10, Let's Encrypt)**, câu "ví dụ minh hoạ", nhãn suy luận ("suy ra… không phải câu trong RFC") và dòng chân mô tả. Nguồn đầy đủ để ở mô tả YouTube và comment ghim.
- **Hashtag:** 5 thẻ (TikTok, Facebook), 6 thẻ với YouTube; không dấu, chữ thường; riêng `#Shorts` viết hoa (chỉ YouTube). Chưa có hashtag kênh, không tự đặt, không có thẻ mã tập. Bộ thẻ (lấy từ nháp storyboard): `#baomat #https #tls #websecurity #laptrinh`.
- **Quy tắc nội dung (bắt buộc cho caption):** khung giáo dục và phòng thủ; luôn ghi "ví dụ minh hoạ" cho demo; không số liệu (kể cả "bao nhiêu % trang phishing dùng HTTPS"), không vụ việc thật, không CVE, không nêu hành vi/phiên bản/giao diện ổ khoá của trình duyệt cụ thể; không hướng dẫn tấn công, không nói về MITM hay vượt kiểm chứng chứng chỉ; không mã tập SEC-08 trong caption; số viết bằng chữ số, khớp phụ đề.
- **Tên dùng được:** HTTPS, HTTP, TLS, HTML, XSS, RFC 9846 (thay RFC 8446), RFC 9112 §9.7, RFC 9110 §4.2.2 / §4.3.3–4.3.4, RFC 5280, Let's Encrypt (bài 2015 về DV), OWASP, Python, `example.invalid`, `localhost`. Không dùng tên sản phẩm/công ty/trình duyệt nào khác; không nêu "TLS 1.3" như kết quả demo.

### Nguồn

ID và URL lấy từ `research/sources.md` của tập này (truy cập 2026-12-07). Publisher-prep không có công cụ web nên **chưa kiểm link** ở lượt này; người đăng mở lại trước khi dán. Theo sources.md: S1–S5, S8–S13, S16–S18 tải văn bản gốc; S6, S7, S14, S15 đọc qua fetch tóm tắt lúc nghiên cứu, rồi fact-checker đã mở lại HTML gốc ở vòng 1. RFC 9846 thay RFC 8446 (S1 trước S2). Nguồn trong bảng nhưng **không dùng trong caption/mô tả**: S2 (bổ trợ), S6, S7, S12, S13 (OWASP SQL injection; SQL injection đã gỡ khỏi hình ở v1.1), S15 (CSRF; không còn trong hình), S17 (DigiNotar, hạng B, không đưa vào video).

| ID | Hạng | Nguồn / URL | Hỗ trợ | Dùng ở |
|---|---|---|---|---|
| S1 | A | RFC 9846, TLS 1.3 (July 2026), Abstract, §1 — https://www.rfc-editor.org/rfc/rfc9846.txt | "designed to prevent eavesdropping, tampering, and message forgery"; "only visible to the endpoints"; thay RFC 8446 | **link chính TikTok, Facebook, YouTube**; lời nhịp 2, 5; hình src2, src5 |
| S2 | A | RFC 8446 (August 2018, đã bị S1 thay) — https://www.rfc-editor.org/rfc/rfc8446.txt · https://www.rfc-editor.org/info/rfc8446 | bổ trợ; chỉ dùng để ghi "thay RFC 8446" | hình src2; không link |
| S3 | A | RFC 9110, HTTP Semantics (June 2022), §4.2.2 — https://www.rfc-editor.org/rfc/rfc9110.txt | định nghĩa "secured": xác thực máy chủ + bảo mật + toàn vẹn; nền cho suy luận nhịp 6 và "không tự cho biết trang đáng tin" | hình src8; Facebook, YouTube |
| S4 | A | RFC 9110, §4.3.3, §4.3.4 — https://www.rfc-editor.org/rfc/rfc9110.txt | máy chủ chứng minh danh tính bằng chứng chỉ mà client coi là đáng tin; sai nguồn gốc thì user agent hỏi người dùng hoặc ngắt kết nối với lỗi chứng chỉ | hình src3; mô tả YouTube |
| S5 | A | RFC 9112, HTTP/1.1 (June 2022), §9.7 — https://www.rfc-editor.org/rfc/rfc9112.txt | "HTTP/TLS is simply sending HTTP messages over a connection secured via TLS" | hình src2; mô tả YouTube |
| S8 | A | OWASP, Transport Layer Security Cheat Sheet — https://cheatsheetseries.owasp.org/cheatsheets/Transport_Layer_Security_Cheat_Sheet.html | "protection of data while it is in transit, it does not provide any protection for data once it has reached the requesting system" | hình src5 `OWASP`; mô tả YouTube |
| S9 | A | Python docs, `ssl` — https://docs.python.org/3/library/ssl.html | `SSLSocket.version()`, `getpeercert()` | hình code A/B; mô tả YouTube |
| S10 | A | Let's Encrypt, "Let's Encrypt, Phishing and Malware" (2015-10-29) — https://letsencrypt.org/2015/10/29/phishing-and-malware/ | "a DV certificate asserts that a public key belongs to a domain – it says nothing else about a site's content or who runs it"; chỉ dùng cho định nghĩa DV (bài 2015) | **link thứ hai TikTok, Facebook, YouTube**; hình src4 |
| S11 | A | RFC 5280, §3.1 — https://www.rfc-editor.org/rfc/rfc5280.txt | chứng chỉ ràng buộc khoá công khai với chủ thể | hình `cert_bind`, src3; mô tả YouTube |
| S14 | A | MDN, Cross-site scripting (XSS) — https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/XSS | định nghĩa XSS: site đưa input của attacker vào trang mà không làm sạch; trang không nhắc HTTPS | mô tả YouTube (định nghĩa, không phải căn cứ cho suy luận) |
| S16 | A | OWASP Top 10:2025, A01 Broken Access Control — https://owasp.org/Top10/2025/A01_2025-Broken_Access_Control/ | thiếu kiểm quyền là lỗi chính sách ở ứng dụng; không dùng con số thống kê của trang | mô tả YouTube |
| S18 | A (tự chạy) | `research/code/demo.py`, `output.txt`, `onscreen_sec08.py` (Python 3.9.6, LibreSSL 2.8.3) | `TLSv1.2`; `Hostname mismatch, certificate is not valid for 'example.invalid'.`; response `<p>Hello <b>hi</b></p>`; server thấy `GET /?name=<b>hi</b> HTTP/1.1`; `html.escape` → `&lt;b&gt;hi&lt;/b&gt;` | hình; không có URL |

Caption dùng S1 + S10 (hạng A) ở TikTok; thêm S3 ở Facebook; mô tả YouTube thêm S5, S4, S11, S8, S9, S14, S16. Không dùng nguồn nào ngoài bảng này. Không có nguồn hạng B nào được dẫn.

### Bám fact-check

- **TLSv1.2 trong demo, không nói "TLS 1.3".** Hình ghi `TLSv1.2 · kết nối OK` vì demo chạy trên LibreSSL 2.8.3; không viết "HTTPS luôn dùng TLS 1.2", không viết "TLS 1.3" như kết quả demo. RFC 9846 là văn bản TLS 1.3 thay RFC 8446: chỉ ghi "RFC 9846 (thay RFC 8446)".
- **"Được thiết kế để ngăn", không "đảm bảo".** Không viết "TLS chặn mọi nghe lén", "an toàn 100%", "HTTPS vô ích". Không viết "HTTPS là HTTP được mã hoá" (cách nói giản lược của MDN, không phải câu của S3/S5); dùng "HTTP gửi qua kết nối được TLS bảo vệ".
- **"Thường bị báo lỗi chứng chỉ".** Giữ "thường": RFC 9110 §4.3.4 cho phép trình duyệt hỏi người dùng thay vì ngắt kết nối. Không viết "luôn bị chặn". Lỗi `Hostname mismatch` là kết quả của demo (client Python tự động, tên miền dành riêng `example.invalid`), không khái quát thành "mọi lỗi chứng chỉ" (pad đỏ chỉ gắn với lỗi này).
- **Chỉ nói về chứng chỉ xác thực tên miền (DV).** Không viết "mọi chứng chỉ chỉ chứng minh domain", không nhắc OV/EV (không có nguồn trong bộ). S10 là bài 2015 của chính CA, chỉ dùng cho định nghĩa DV. "Không tự cho biết trang đáng tin" giữ chữ "tự"; căn cứ S3 + S10, không viết "ổ khoá là vô nghĩa", không số liệu phishing, không mô tả giao diện hay phiên bản trình duyệt.
- **XSS, thiếu kiểm quyền: SUY LUẬN.** Luôn kèm "suy ra từ định nghĩa và demo, không phải câu trong RFC". Không viết "RFC nói HTTPS không chống XSS", không viết "demo chứng minh HTTPS không chống XSS/SQLi/CSRF" (không nguồn nào nói thẳng; hình chỉ còn XSS và thiếu kiểm quyền, bỏ SQL injection và CSRF). Không viết "mọi website": demo chỉ trên ứng dụng toy.
- **`html.escape` đúng ngữ cảnh.** Cách sửa đúng cho thân trang HTML; không viết "escape là đủ cho mọi chỗ" hay "chặn được mọi XSS". Không nói HTTPS "sửa" lỗi này.
- **"Dạng rõ ở hai đầu"** chỉ nghĩa là tại điểm cuối của kết nối (máy chủ nhận đúng chuỗi người dùng gửi), không nói về CDN/proxy, không nói TLS "giấu mọi thứ". Ánh sáng chạy trong đoạn bọc là ẩn dụ, không phải nội dung mã hoá.
- **Không viết trong caption:** thống kê "bao nhiêu % trang dùng HTTPS/phishing", lịch sử ổ khoá, DigiNotar, SNI/DNS/HSTS, "SSL", tên trình duyệt, hướng dẫn MITM hay bypass kiểm chứng, payload ngoài `<b>hi</b>`.
- **Opinion:** duy nhất câu "Theo mình, thấy ổ khoá thì chỉ nên hiểu là kết nối được bảo vệ." (lời nhịp 8 và khung nét đứt `Theo mình: ổ khoá = kết nối được bảo vệ`). Mọi câu ý kiến thêm vào caption phải mở bằng "Theo mình". Không có EXPERIENCE.
- **ASSUMPTION còn lại (phải giữ nhãn):** "XSS, thiếu kiểm quyền nằm ngoài phạm vi HTTPS"; ví dụ minh hoạ (`example.invalid`, ứng dụng toy) là giả định/minh hoạ.

## TikTok

Caption vi:

```text
Kết nối được bảo vệ bằng TLS, vậy mà ứng dụng vẫn in nguyên đoạn HTML người dùng gửi lên. Ví dụ minh hoạ, chạy trên máy mình. HTTPS có bảo vệ mọi thứ?

HTTPS là HTTP gửi qua kết nối được TLS bảo vệ. Theo RFC 9846, TLS được thiết kế để ngăn nghe lén, sửa đổi và giả mạo thông điệp, nhưng dữ liệu chỉ được bảo vệ trên đường đi. Chứng chỉ xác thực tên miền (DV) chỉ xác nhận khoá công khai thuộc về một tên miền. XSS, thiếu kiểm quyền nằm ngoài phạm vi HTTPS là suy ra từ định nghĩa và demo, không phải câu trong RFC.

Theo mình, thấy ổ khoá thì chỉ nên hiểu là kết nối được bảo vệ.

Nguồn hạng A:
RFC 9846 https://www.rfc-editor.org/rfc/rfc9846.txt
Let's Encrypt (DV, 2015) https://letsencrypt.org/2015/10/29/phishing-and-malware/

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#baomat #https #tls #websecurity #laptrinh
```

Bật nhãn AI-generated. Bản en tạm dừng. Nếu TikTok cắt: bỏ dòng "Chứng chỉ xác thực tên miền (DV)…" và link Let's Encrypt trước; giữ link RFC 9846, câu "suy ra…", dòng chân mô tả.

## YouTube Shorts

Tiêu đề: **HTTPS có bảo vệ mọi thứ?**

Biến thể: **HTTPS có bảo vệ mọi thứ? (demo chạy local)**

(Tiêu đề chính 24 ký tự, biến thể 42 ký tự, cả hai dưới 100; theo đếm tay, đếm lại khi dán.)

Mô tả vi:

```text
Kết nối được bảo vệ bằng TLS, vậy mà ứng dụng vẫn in nguyên đoạn HTML người dùng gửi lên. Ví dụ minh hoạ, chạy trên máy mình (demo Python chạy local, tên miền dành riêng example.invalid, không dùng trang hay dịch vụ thật). HTTPS bảo vệ được gì, và không bảo vệ được gì?

HTTPS là HTTP gửi qua kết nối được TLS bảo vệ (RFC 9112 §9.7). Theo RFC 9846 (thay RFC 8446), TLS được thiết kế để ngăn nghe lén, sửa đổi và giả mạo thông điệp; "thiết kế để ngăn" không phải đảm bảo tuyệt đối. Trên web, máy chủ chứng minh danh tính bằng chứng chỉ mà trình duyệt tin (RFC 9110 §4.3.3); sai tên miền thì thường bị báo lỗi chứng chỉ (RFC 9110 §4.3.4 cho phép hỏi người dùng thay vì ngắt kết nối). Chứng chỉ ràng buộc khoá công khai với tên (RFC 5280 §3.1).

Chứng chỉ xác thực tên miền (DV) chỉ xác nhận khoá công khai thuộc về một tên miền; theo Let's Encrypt (bài 2015), nó không nói gì thêm về nội dung trang hay người điều hành. Dữ liệu chỉ được bảo vệ trên đường đi; tới hai đầu của kết nối, nó ở dạng rõ, và máy chủ nhận đúng chuỗi người dùng gửi.

Phần "XSS, thiếu kiểm quyền nằm ngoài phạm vi HTTPS" là suy ra từ định nghĩa và demo (ứng dụng toy), không phải câu trong RFC. Cách sửa trong demo nằm ở ứng dụng: chuyển ký tự đặc biệt thành văn bản thường trước khi in ra thân trang HTML (đúng cho ngữ cảnh thân trang HTML).

Theo mình, thấy ổ khoá thì chỉ nên hiểu là kết nối được bảo vệ.

Nguồn (hạng A):
S1 — RFC 9846 (thay RFC 8446): https://www.rfc-editor.org/rfc/rfc9846.txt
S5 — RFC 9112, §9.7: https://www.rfc-editor.org/rfc/rfc9112.txt
S3 — RFC 9110, §4.2.2: https://www.rfc-editor.org/rfc/rfc9110.txt
S4 — RFC 9110, §4.3.3–4.3.4: https://www.rfc-editor.org/rfc/rfc9110.txt
S11 — RFC 5280, §3.1: https://www.rfc-editor.org/rfc/rfc5280.txt
S10 — Let's Encrypt (2015), DV: https://letsencrypt.org/2015/10/29/phishing-and-malware/
S8 — OWASP, Transport Layer Security Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Transport_Layer_Security_Cheat_Sheet.html
S9 — Python docs, ssl: https://docs.python.org/3/library/ssl.html
S14 — MDN, XSS: https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/XSS
S16 — OWASP Top 10:2025, A01 Broken Access Control: https://owasp.org/Top10/2025/A01_2025-Broken_Access_Control/

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#baomat #https #tls #websecurity #laptrinh #Shorts
```

Ghi chú: mô tả có 10 nguồn (cả 10 hạng A). Nếu YouTube cắt, bỏ S16, S14, S9, S11, S8, S4, S5 theo thứ tự, rồi đoạn thứ hai (phần RFC 9110/5280), giữ S1, S3, S10, câu "suy ra… không phải câu trong RFC" và dòng TTS. Khai báo giọng tổng hợp trung thực nếu Studio hỏi. Phụ đề đã burn vào hình; chỉ upload SRT làm phụ đề rời nếu cần, và xem preview để tránh hai lớp phụ đề chồng nhau. Bản en tạm dừng.

## Facebook Reels

Caption vi:

```text
Kết nối được bảo vệ bằng TLS, vậy mà ứng dụng vẫn in nguyên đoạn HTML người dùng gửi lên. Ví dụ minh hoạ, chạy trên máy mình. HTTPS có bảo vệ mọi thứ?

HTTPS là HTTP gửi qua kết nối được TLS bảo vệ. Theo RFC 9846, TLS được thiết kế để ngăn nghe lén, sửa đổi và giả mạo thông điệp, nhưng dữ liệu chỉ được bảo vệ trên đường đi; tới hai đầu kết nối, nó ở dạng rõ. Chứng chỉ xác thực tên miền (DV) chỉ xác nhận khoá công khai thuộc về một tên miền, không nói gì thêm về nội dung trang hay người điều hành (theo Let's Encrypt, 2015). XSS, thiếu kiểm quyền nằm ngoài phạm vi HTTPS là suy ra từ định nghĩa và demo, không phải câu trong RFC; cách sửa trong demo nằm ở ứng dụng.

Theo mình, thấy ổ khoá thì chỉ nên hiểu là kết nối được bảo vệ.

Nguồn hạng A:
RFC 9846: https://www.rfc-editor.org/rfc/rfc9846.txt
RFC 9110 §4.2.2: https://www.rfc-editor.org/rfc/rfc9110.txt
Let's Encrypt (DV, 2015): https://letsencrypt.org/2015/10/29/phishing-and-malware/

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#baomat #https #tls #websecurity #laptrinh
```

Bật công cụ khai báo AI khi đăng. Bản en tạm dừng. Nếu Facebook cắt: bỏ link RFC 9110 trước, rồi câu về DV; giữ link RFC 9846, câu "suy ra…", dòng chân mô tả.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Theo bạn, ổ khoá trên thanh địa chỉ nên được hiểu là gì? Và trong dự án của bạn, dữ liệu người dùng được xử lý (escape) ở bước nào trước khi in ra trang? (Không cần nêu tên trang hay công ty.)**

Nội dung ghim:

> Tóm lại (ví dụ minh hoạ, demo Python chạy local): HTTPS là HTTP gửi qua kết nối được TLS bảo vệ (S5). Theo RFC 9846, TLS được thiết kế để ngăn nghe lén, sửa đổi và giả mạo thông điệp (S1); dữ liệu chỉ được bảo vệ trên đường đi, tới hai đầu kết nối ở dạng rõ (S1, S8). Chứng chỉ xác thực tên miền (DV) chỉ xác nhận khoá công khai thuộc về một tên miền, không nói gì thêm về nội dung trang hay người điều hành (S10, bài 2015). "XSS, thiếu kiểm quyền nằm ngoài phạm vi HTTPS" là suy ra từ định nghĩa "secured" (S3) và demo, không phải câu trong RFC. Cách sửa trong demo là `html.escape` ở ứng dụng, đúng cho thân trang HTML. Nguồn A: S1 https://www.rfc-editor.org/rfc/rfc9846.txt ; S3 https://www.rfc-editor.org/rfc/rfc9110.txt ; S5 https://www.rfc-editor.org/rfc/rfc9112.txt ; S8 https://cheatsheetseries.owasp.org/cheatsheets/Transport_Layer_Security_Cheat_Sheet.html ; S10 https://letsencrypt.org/2015/10/29/phishing-and-malware/

Khi trả lời comment:
- Giữ khung giáo dục và phòng thủ. Không hướng dẫn chặn/nghe lén kết nối, không hướng dẫn MITM, không đưa cách tắt kiểm chứng chứng chỉ, không đưa payload XSS ngoài `<b>hi</b>`.
- Ai hỏi "HTTPS có chống XSS/SQL injection/CSRF không": video chỉ nói XSS và thiếu kiểm quyền, và nói rõ đó là **suy ra từ định nghĩa và demo**, không phải câu trong RFC. SQL injection, CSRF không có trong video và không có câu nguồn nào trong bộ nói thẳng; đừng khẳng định thay. Có thể dẫn S8: TLS không bảo vệ dữ liệu khi nó đã tới hệ thống nhận.
- Ai hỏi "HTTPS là mã hoá phải không": video dùng chữ "bảo vệ"; theo RFC 9846, TLS được thiết kế để ngăn nghe lén, sửa đổi, giả mạo; không nói "mã hoá tuyệt đối" hay "an toàn 100%".
- Ai hỏi "trang lừa đảo có ổ khoá không / bao nhiêu phần trăm": video không có số liệu. Chỉ dẫn S10: chứng chỉ DV không chứa thông tin về danh tiếng, danh tính ngoài đời hay độ an toàn của trang (bài 2015). Không nêu thống kê, không mô tả giao diện hay chính sách của trình duyệt hiện hành.
- Ai hỏi về chứng chỉ OV/EV hoặc loại chứng chỉ khác: video và bộ nguồn không nói; không trả lời thay, không suy đoán.
- Ai hỏi "sao demo ra TLSv1.2 mà không phải TLS 1.3": demo chạy trên máy dùng LibreSSL 2.8.3 không có TLS 1.3 (sources.md), không phải khẳng định về HTTPS nói chung; video không nói "TLS 1.3".
- Ai hỏi "escape như vậy là đủ chưa": `html.escape` đúng cho ngữ cảnh thân trang HTML như trong demo; ngữ cảnh khác (thuộc tính, URL, JavaScript) cần cách khác, nhắc tới tập XSS **chỉ khi tập đó đã đăng**.
- Ai hỏi "sao báo lỗi chứng chỉ mà vẫn vào được": RFC 9110 §4.3.4 cho phép user agent hỏi người dùng trước khi tiếp tục thay vì ngắt kết nối; vì vậy video nói "thường bị báo lỗi". Đừng hướng dẫn cách bỏ qua cảnh báo.
- Ai kể sự cố thật: không trích tên khách hàng, tên công ty, dữ liệu nội bộ hay key; nếu ai dán thông tin nhạy cảm vào comment, nhắc xoá và không sao chép lại.

## Gợi ý tập tiếp theo

- **Thứ tự đăng (phụ thuộc cứng): SEC-02 (088) phải đăng trước tập này**, vì lời nhịp 7 nói "như trong tập về XSS". Trạng thái thật theo `status.yaml` (2026-12-07): SEC-02 (088) `fact_check: passed`, `qa: passed`, `stage: production`; SEC-07 JWT (093) `passed`/`passed`, `production`; **SEC-08 (tập này) `passed`/`passed`, `production`**; SEC-09 CORS (095) `passed`/`passed`, `production`; SEC-10 API key (096) `passed`/`passed`, `production`. **Chưa tập nào `publish-ready`** (mọi tập còn danh sách nghe phát âm mở) và chưa tập nào có URL `published`. Theo thứ tự backlog: SEC-02 trước, rồi SEC-07, **SEC-08**, SEC-09, SEC-10; mỗi tuần một tập SEC (thứ 4). Chủ kênh quyết giữ đúng thứ tự số hay đăng theo mức sẵn sàng; chỉ ràng buộc cứng là SEC-02 trước SEC-08.
- **Kế tiếp trong series SEC (backlog, chặng 1):** SEC-09 "CORS có phải cơ chế bảo mật API?" (thư mục 095); sau đó SEC-10 "Vì sao không nên để API Key trong frontend?" (096). Chặng 2 mở đầu bằng SEC-11 "IDOR: đổi ID là xem được dữ liệu người khác?"; `git status` đầu phiên **không thấy thư mục episode cho SEC-11**, nên chưa có gì để đăng sau SEC-10. Không nhắc tập nào trong caption và trong comment ghim cho đến khi tập đó đã đăng.
- **Liên quan chủ đề (backlog, series IT):** IT-05 "HTTP và HTTPS khác gì nhau?" (HTTPS dùng TLS để bảo vệ trao đổi HTTP) trùng một phần nền với tập này; chưa có thư mục episode, chỉ lưu ý để tránh lặp khi lên kế hoạch, không phải gợi ý đăng.
- **Lịch xoay vòng (§9):** SEC đăng thứ 4, video kế tiếp trong tuần là SWE ngày thứ 5; tập SWE kế tiếp chưa đăng theo thứ tự backlog. Người điều phối xác nhận tập SWE nào đã đăng; publisher-prep không có danh sách đã đăng nên không tự chọn.

## Việc chủ kênh quyết

1. **Cỡ chữ dưới docs/04:** docs/04 yêu cầu chữ tiêu đề ≥ 64 px, nội dung ≥ 44 px, code ≥ 36 px. Theo storyboard của tập (qa.md không ghi lại số đo cỡ chữ): tiêu đề ≥ 60 px, nội dung 36–40 px, code 34 px, nhãn và khung nguồn ≥ 30 px, phụ đề 40 px (Be Vietnam Pro). Đây là lệch đã biết do style `circuit-board` (chữ silkscreen nét đơn) và khung nội dung 720 px. Chủ kênh quyết: chấp nhận cho tập này, hay yêu cầu motion-producer tăng cỡ rồi QA lại. Xem trên điện thoại thật.
2. **30 fps chưa thử nền tảng thật:** style `circuit-board` bắt buộc 30 fps (docs/04: 30 là chuẩn chung, 24 là chuẩn thư viện Lemo). Đăng nháp/riêng tư trên từng nền tảng và xem sau khi nền tảng mã hoá lại (giật ở các cú whip 0,3 s và chuyển động ánh sáng). Chủ kênh quyết có chấp nhận lệch fps so với các tập Lemo 24 fps trong chuỗi hay không.
3. **Giấy phép VieNeu-TTS:** chỉ ghi lại đúng hai xác nhận có sẵn, **không có tên giấy phép gốc của mô hình** trong repo: (a) người dùng xác nhận được phép dùng giọng (2026-10-26, `series/dinh-sinh/publish-notes.md`); (b) người dùng xác nhận (2026-11-27, ghi ở `assets/LICENSES.md` của tập 063). `assets/LICENSES.md` của tập này ghi lại cả hai và nói rõ "tên/phiên bản giấy phép gốc của mô hình: chưa có trong repo, chủ kênh bổ sung". Chủ kênh nên bổ sung tên và phiên bản giấy phép gốc nếu có.
4. **Nhạc/asset:** theo `assets/LICENSES.md`: nhạc, drone, chuông FM, relay click, tick, whoosh **tổng hợp bằng code** (core/audio/sfx.py của thư viện Lemo-Opuscar + `video/mix.py`), không dùng sample bên thứ ba; font silkscreen: bộ nét Latin gốc từ demo circuit-board của thư viện Lemo-Opuscar (chỉ mã glyph) cộng phần mở rộng tiếng Việt viết cho tập, giấy phép ghi "thư viện Lemo-Opuscar (xem LICENSE của thư viện) + phần tự tạo"; Be Vietnam Pro SIL OFL 1.1 cho phụ đề; hình vẽ bằng code. Chủ kênh xác nhận giấy phép của thư viện Lemo-Opuscar nếu cần (publisher-prep không mở lại file license của thư viện).
5. **Minor còn mở của QA (không chặn gate; QA đã chấp nhận hoặc ghi nhận, chưa ai quyết sửa):**
   - **Mảnh chữ dưới quy tắc đọc** (ký tự ÷ 15 + 1,5 s; QA m3 chấp nhận: chữ bổ trợ trùng nguyên văn VO/phụ đề, không có chỗ giữ qua whip mà không đè nhịp kế): `code_B` ≈ 4,2 s (cần 5,4; ≈ 18,6–22,76 s), `code_C` ≈ 3,1 s (cần 5,0; ≈ 34,7–37,9 s), `out_scope` ≈ 2,8 s (cần 3,5; 43,0 → whip 45,8 s), `ctx7` ≈ 3,0 s (≈ 51,0–53,9 s), `op8` ≈ 2,8 s (≈ 60,2–63,06 s), **`code_D` 1,93 s** (dòng `html.escape(payload)`, ≈ 48,9–50,8 s; **nên kéo dài thêm ≥ 0,8 s nếu dựng lại**), `src3` 1,9 s đầu. Mọi mảnh ≥ 1,5 s; mốc giây của từng mảnh là ước theo storyboard/check_read, không phải số đo lại trên mp4. Khung `err_box` (lỗi `Hostname mismatch`) đã sửa: hiện từ ≈ 20,4 s, đủ 3 dòng từ ≈ 22,5 s, giữ qua whip đến ≈ 26,6 s (≈ 6,7 s).
   - **Chuỗi lỗi lơ lửng:** `err_box` còn nằm trên khung "Chứng chỉ xác thực tên miền (DV)" ≈ 4 s (≈ 23,06–26,6 s), hơi lạc ngữ cảnh, không sai nội dung (qa.md).
   - **Dòng "rút gọn"** dưới khối code B (khung 22,5 s) cách viền đáy ≈ 11 px (cần ≥ 12 px; hơi chật).
   - **Plate nhãn trái** "Trình duyệt" (B3, 18,5–22,7 s) mép x = 172, ngoài khung nội dung 180–900 (chữ nằm trong 189–852; trung điểm hai nhãn 539,5–539,75).
   - **Ghi nhận từ vòng đầu, không đo lại:** phụ đề outro tâm lệch ≤ 1,5 px do glyph "!" (delta đo 539,5 / 538,0, đạt); ngoặc silk bên phải hàng DV ≈ 30,5 s là chi tiết lệch đã ghi storyboard.
6. **Độc nhất của style `circuit-board`:** storyboard ghi **chưa xác nhận bằng grep** (phiên đó không có shell); BUILD-NOTES không nhắc đã chạy. Người điều phối có thể chạy `grep -ril "circuit-board" episodes/*/video/TREATMENT.md episodes/*/brief.md episodes/*/storyboard.md` (kết quả mong đợi: chỉ tập 094).

## Việc con người làm trước khi đăng

1. **Nghe hết "DANH SÁCH NGHE BẮT BUỘC"** ở trên (toàn bộ 0–68 s, kèm nhạc), theo thứ tự: **HTTP** (≈ 8,46–9,14 s; còn từ "gửi" không) và **RFC chín tám bốn sáu** (≈ 11,5–12,9 s), **HTTPS** nhịp 6 (≈ 44,7–45,7 s) và nhịp 8 (≈ 55,0–55,7 s) rồi nhịp 2 (≈ 7,9–8,3 s), **HTML** (≈ 3,6–4,1 s và ≈ 51,0–51,5 s), **XSS** (≈ 42,4–43,2 s và "về XSS" ≈ 52,5–53,4 s), **Let's Encrypt** (≈ 27,6–28,2 s), **TLS** và **web**, click hụt ≈ 20,3 s, khoảng bỏ nhịp ≈ 59,7–60,1 s, ngắt nhịp ≈ 54–57 s, nhạc lấn lời, các từ tiếng Việt Whisper nghe lệch (đặc biệt "ổ khoá" ≈ 61,0 s), rồi outro. Nếu có lỗi: làm theo "Nếu nghe sai" (đổi `tts`/seed, render lại nhịp, dựng lại, QA delta, ghi `ok`).
2. Cập nhật cột `status` của `pronunciation.tsv` (hiện **9/9 dòng `ear?`**). **Không đổi `stage` sang `publish-ready` khi bước 1 chưa xong.**
3. Xem phim **full-speed có tiếng** một lượt (BUILD-NOTES không ghi đã nghe toàn phim), đặc biệt: hook 0–3 s đủ thông tin khi tắt tiếng; `err_box` đọc kịp (≈ 20,4–26,6 s); `Suy ra từ định nghĩa + demo, không phải câu trong RFC` bao hai thẻ (≈ 44–46 s); chữ `<b>hi</b>` không bị viền ống đè (52–53 s); `Theo mình: …` ở nhịp 8; dòng nguồn có ký hiệu "§" đọc ra "§" chứ không phải "S" ở cỡ thật (src2, src3, src5, src8).
4. Quyết các mục ở "Việc chủ kênh quyết": cỡ chữ, 30 fps, giấy phép TTS, nhạc/asset, minor còn mở (code_B, code_C, out_scope, ctx7, op8, code_D, chuỗi lỗi lơ lửng, dòng "rút gọn", plate nhãn trái), grep style.
5. Xem preview trên ba app: safe zone (nút UI bên phải; phụ đề y ≈ 1330–1440 so với vùng caption/tên kênh ở dưới); nhãn TTS ở outro không dính phụ đề; 30 fps sau khi mã hoá lại; chữ nhỏ (30–34 px) còn đọc được trên điện thoại.
6. Bật nhãn AI: Facebook Reels bật, TikTok bật AI-generated, YouTube trả lời trung thực nếu Studio hỏi. Giữ nguyên dòng chân mô tả và ít nhất một link hạng A (S1 hoặc S10) trên mỗi caption.
7. Mở lại S1, S10 (caption TikTok), S3 (Facebook) và S4, S5, S8, S9, S11, S14, S16 (mô tả YouTube) trước khi dán (publisher-prep chưa kiểm link). Đối chiếu caption với mục "Bám fact-check": **không** "TLS 1.3", **không** "mã hoá tuyệt đối/an toàn 100%", "thường bị báo lỗi chứng chỉ", chỉ nói DV, "suy ra, không phải câu trong RFC" luôn đi kèm XSS/thiếu kiểm quyền, không số liệu/vụ việc/CVE/tên trình duyệt, "Theo mình" chỉ cho câu ý kiến.
8. Đo và ghi lại những gì qa.md chưa có cho `exports/`: kích thước file và md5 của `exports/sec08-https-co-bao-ve-moi-thu.vi.mp4` bản hiện hành (qa.md có md5 SRT, không có md5/size mp4).
9. Chọn bìa: `exports/poster.jpg` (t = 4,0 s) hoặc khung khác thoả điều kiện (đủ tiêu đề, thẻ kết nối, response). Xem lại poster sau lần dựng cuối và crop từng nền tảng.
10. Chọn lịch đăng (SEC vào thứ 4); **đăng SEC-02 (XSS) trước tập này**; quyết thứ tự với SEC-07/09/10 (xem "Gợi ý tập tiếp theo"). Con người tự đăng. Đăng xong mới ghi URL vào `status.yaml` (`published`) và chuyển stage. Agent không publish.
