# Storyboard — SEC-05 Vì sao không được lưu password dạng plain text? (visual-investigation, 1080×1920, 24 fps)

- **Công cụ chính:** `lemo-opuscar`. Lý do: ma trận `docs/06` xếp "explainer từ tư liệu / phong cách briefing" vào Lemo; chuỗi 210 tập dựng Lemo theo `series/tech-shorts/production-lemo.md`. Không dùng Hyperframes, nên không có block registry.
- **Style Lemo:** `visual-investigation` (ứng viên của brief), có điều chỉnh (xem "Vì sao chọn và điều chỉnh"). Treatment sẽ nằm ở `video/TREATMENT.md`; bản này chỉ là storyboard.
- **Block/component tái sử dụng:** các phần của engine style `plate()`, `ring()`, `badge()`, `schematic()` (nếu hợp khổ dọc); thẻ giấy gõ bằng code cho hai trích dẫn OWASP/NIST. Mọi thứ khác (bảng DB, sơ đồ, danh sách) vẽ bằng canvas theo biến.
- **Nhạc / SFX:** theo bảng "Âm thanh" bên dưới; nhạc và foley tổng hợp từ thư viện Lemo (CC0 / tự sinh), ghi `assets/LICENSES.md`.
- **Giọng đọc:** VieNeu v3 Turbo, Hải Đăng (`assets/audio/vo.vi/vo.json`, tổng 84,63 s, lời đọc kết thúc 81,23 s, outro 81,83–84,63 s). Phụ đề lấy từ trường `text` của `vo.json` (chữ `SHA-256`, `PBKDF2`, `Argon2id`, `OWASP`, không lấy `tts_text`).
- **Thời lượng phim:** DUR = 85,2 s (đuôi 0,6 s sau outro). Không thêm khoảng lặng `--gap-before`; nếu muốn lặng trước nhịp 6/7 thì phải tạo lại `vo.json` rồi sửa mọi mốc bên dưới.

## Vì sao chọn và điều chỉnh `visual-investigation`

- **Hợp ở đâu:** ngữ pháp "bằng chứng" của style khớp một tập mà mọi khẳng định đều dẫn về nguồn: thẻ giấy trích nguyên văn OWASP/NIST với dòng quyết định được tô đỏ; bảng output thật của `demo.py` là dữ liệu; sơ đồ vẽ nét mảnh; thẻ nguồn nhỏ; màu đỏ duy nhất chỉ để chỉ (khoanh, tô, gạch ✗, ✓). Giọng lạnh, tiết chế hợp chủ đề bảo mật. Đã có đủ ba loại nguồn style yêu cầu: tài liệu (hai thẻ giấy), dữ liệu (output demo), bản vẽ (sơ đồ).
- **Không hợp ở đâu, và cách xử lý (ghi để TREATMENT không giả vờ):** (1) không có sự kiện, không có footage, không có ảnh: bỏ hẳn "đồng hồ sự kiện", đường mốc thời gian, `T+`, ồn hạt trên ảnh (hạt chỉ còn trên thẻ giấy, α 0,10); thời gian duy nhất trên hình là ngày đọc nguồn "2026-12-07". (2) Style gốc 1920×1080, font CJK: dựng lại khổ 1080×1920, xếp chồng thẻ trong khung x=180–900; font phải có tiếng Việt: Noto Sans 700 (tiêu đề), IBM Plex Mono 400/600 (thẻ nguồn, code), Source Serif 4 Italic (trích nguyên văn tiếng Anh); cả ba có subset `vietnamese`, nhưng phải thử render đủ dấu (ữ ặ ề ộ ờ) ở frame đầu của build, ghi license OFL vào `assets/LICENSES.md`. (3) Style cấm chữ thừa: mỗi cảnh chỉ giữ thứ cảnh cần; phụ đề không lặp lại chữ trên hình một cách máy móc, trừ hai dòng chốt nhịp 9 vốn nằm trong script.
- **Khác style đã dùng:** SEC-02 halftone-dossier, SEC-03 spy-titles, SEC-04 briefing-board, SEC-06 glass-product (theo người giao việc). Tôi **không chạy được** `grep -rl visual-investigation episodes/*/video/TREATMENT.md` (agent này không có shell). Người giao việc hoặc motion-producer phải chạy lệnh đó trước khi viết TREATMENT; nếu trùng thì đổi style và chỉ cần dựng lại phần "Visual/Chuyển động" bên dưới, phần chữ, mốc và bố cục khung giữ nguyên. Lưu ý style này tự nhận là "không phải Halftone Dossier" nên không trùng về thẩm mỹ với SEC-02.
- **Rủi ro còn lại:** nếu thử contact sheet frame 0 và frame 66 (beat dày nhất) mà thấy "tài liệu điều tra" không hợp một bài dạy lập trình, phương án dự phòng là style khác chưa dùng trong chuỗi, chọn ở TREATMENT kèm lý do.

## Chữ trên màn hình (liệt kê MỌI chữ mới trên hình; fact-checker kiểm bảng này)

Cột **Δ**: `=` giống cột On-screen của `script.vi.md` v1.1 (đã qua fact-check vòng đầu); `Δ v1.1` chữ đã đổi ở v1.1 nên chưa có delta (nhịp 3, 6, 7); `MỚI` chữ do storyboard thêm; `BỎ` đề xuất không hiện. Cột **Khoá** là tên biến trong `video/texts.vi.json` (mọi chữ là biến, không bake vào hình; trích nguyên văn tiếng Anh của OWASP/NIST là hằng, không dịch). Chuỗi hex và code tính bằng `research/code/onscreen_sec05.py` đọc mục "3.9.6" của `output.txt` và `demo.py` (có assert), không gõ tay, không chạy lại demo.

| ID | Khoá | Cảnh (giây) | Chữ hiện trên hình | Nhãn | Nguồn | Δ |
|---|---|---|---|---|---|---|
| T01 | `b1.title` | 1a–1b (0–9,03) | `Vì sao không lưu` / `password plain text?` (tiêu đề tập dạng câu hỏi, bỏ "được", "dạng") | câu hỏi, không phải khẳng định | tiêu đề tập | MỚI |
| T02 | `tag.assumed` | 1a–1b; 6a–6c (mọi frame có `Summer2026!`, và cả bảng alice/bob) | `Ví dụ giả định` | ASSUMPTION | script nhịp 1; fact-check M5 | = |
| T03 | `b1.table.h` | 1a–1b | `DB plain text` | ASSUMPTION | S3, S9 | = |
| T04 | `b1.row1`, `b1.row2` | 1a–1b | `alice | Summer2026!` · `bob   | Summer2026!` | ASSUMPTION (dữ liệu giả); hiển thị plain text là do demo, không phải khuyến nghị | S3, S9 | = |
| T05 | `b2.tag.owasp` | 2a–2b | `OWASP · Password Storage` | FACT | S1 | MỚI (tách từ "Nguồn: OWASP, NIST SP 800-63B-4") |
| T06 | `b2.quote.owasp` (hằng) | 2a–2b | `Passwords should never be stored in plain text.` (nguyên văn, tô đỏ `never be stored in plain text`) | FACT | S1 | MỚI (cần đối chiếu từng chữ với S1) |
| T07 | `b2.label.owasp` | 2a–2b | `OWASP: không lưu plain text` (gạch đỏ ngang `plain text` + dấu ✗ vẽ nét) | FACT | S1 | = |
| T08 | `b2.tag.nist` | 2b; 3b | `NIST SP 800-63B-4` | FACT | S2 | = (tách) |
| T09 | `b2.quote.nist` (hằng) | 2b | `Passwords SHALL be salted and hashed using a suitable password hashing scheme.` (tô đỏ `SHALL be salted and hashed`) | FACT | S2 | MỚI (đối chiếu S2 mục Password Verifiers) |
| T10 | `b2.label.nist` | 2b | `NIST: salted + hashed` (dấu ✓ vẽ nét) | FACT | S2 | = |
| T11 | `b3.site` | 3a–3b | `site A` · `site B` | ASSUMPTION (minh hoạ) | S2 | MỚI |
| T12 | `b3.leaked` | 3a | `password lộ` (chip trong khung site A) | FACT (minh hoạ ý của S2) | S2 | MỚI |
| T13 | `b3.try` | 3a | `thử` (nhãn trên mũi tên từ A sang ô đăng nhập ở B) | FACT | S2 ("password stuffing") | MỚI |
| T14 | `b3.heading` | 3b | `Dùng password khác nhau` / `cho mỗi dịch vụ` | FACT | S2 | Δ v1.1 (M1) |
| T15 | `b4.blocks` | 4a–4c | `password nhập` · `hash` · `hash đã lưu` · `so khớp` | FACT (đơn giản hoá) | S1, S3, S9 | MỚI (khối thay cho `password → hash` và "so với hash đã lưu") |
| T16 | `b4.note` | 4c | `(đơn giản hoá, chi tiết salt ở bước sau)` | FACT (nhãn đơn giản hoá) | S9 `verify()` | Δ v1.1 (M2) |
| T17 | `b5.card1` | 5a–5c | `SHA-256 thuần: quá nhanh` (✗ vẽ nét) | FACT | S1 | = |
| T18 | `b5.card2` | 5c | `Cần: chậm + có salt` (✓ vẽ nét) | FACT | S1, S5 | = |
| T19 | `b5.tag1`, `b5.tag2` | 5a; 5c | `OWASP` · `OWASP · Python hashlib docs` | FACT | S1; S1, S5 | = (tách từ "Nguồn: OWASP, Python hashlib docs") |
| T20 | `b6.table.h` | 6a–6c | `DB salt + hash` | FACT (output demo) | S9 | = |
| T21 | `b6.names` | 6a–6c | `alice` · `bob` | ASSUMPTION | S9 | = |
| T22 | `b6.hex` | 6a–6c | `salt=98fa271c...` · `hash=0a41e789cb3fc389...` (alice); `salt=33fedfdf...` · `hash=7907787ca0561653...` (bob); ba chấm ASCII `...` như `output.txt` | FACT (output) | S9, `output.txt` mục 3.9.6 dòng 6–7 | = (Δ v1.1: chia mỗi user 3 dòng cho vừa 27 ký tự; hex giữ nguyên từng ký tự) |
| T23 | `b6.same` | 6b–6c | `cùng password` | FACT | S1, S9 | = |
| T24 | `b6.note` | 6a–6c | `Rút gọn từ một lần chạy thật` | FACT | S9 | = |
| T25 | `b6.login` | 6c | `đăng nhập: salt đã lưu → hash lại` | FACT | S9 `verify()` (không gán NIST; NIST chỉ hỗ trợ "lưu salt cùng hash") | Δ delta fact-check #1: bỏ S2 khỏi nguồn |
| T26 | `b7.list` | 7a–7d | `1 Argon2id` · `2 scrypt` · `3 bcrypt (legacy)` · `4 PBKDF2 (cần FIPS)` | FACT (có ngày đọc) | S1 | = (Δ v1.1: VO nhịp 7 đổi, chữ hình giữ) |
| T27 | `b7.date` | 7a–7d | `Theo OWASP, đọc 2026-12-07` | FACT | S1 | = |
| T28 | `b7.demochip` | 7c–7d | `demo dùng` (chip ở dòng 4) | FACT | S9 | = |
| T29 | `b7.demo` | 7c–7d | `Demo: PBKDF2 vì có sẵn trong Python` | FACT | S5, S9 | = (khớp VO v1.1 sau M3) |
| T30 | `b7.codetag` | 7c–7d | `demo.py · trích đoạn` | FACT | S9 | MỚI (fact-check mục 17 yêu cầu ghi "trích đoạn") |
| T31 | `b7.code` | 7c–7d | `dk = hashlib.pbkdf2_hmac(` · `    "sha256", pw_bytes,` · `    salt, 600_000)` (≤ 27 ký tự/dòng; `pw_bytes` thay `password.encode("utf-8")`, `600_000` thay `ITER`, `dk` giữ như demo) | FACT (trích đoạn đã đổi tên biến) | S5, S9 | = (đã nêu ở fact-check mục 17) |
| T32 | `b7.iter` | 7c–7d | `600,000 lần lặp · OWASP, đọc 2026-12-07` | FACT | S1 | = |
| T33 | `b8.chip`, `b8.text` | 8 | `Theo mình` (chip) · `đừng tự chế` | OPINION | S1 gián tiếp | = |
| T34 | `b8.dropped` | (không hiện) | ~~`Hash tốt không cứu được password yếu`~~ | BỎ (đề xuất) | S1 (fact-check mục 18, 20) | BỎ; xem "Quyết định về dòng chỉ-trên-hình" |
| T35 | `b9.line1`, `b9.line2` | 9a; 9b | `Không plain text` (✗ vẽ nét) · `Hash chậm + salt riêng` (✓ vẽ nét) | FACT | S1, S2 | = |
| T36 | `b9.tag` | 9b | `OWASP, NIST` | FACT | S1, S2 | = |
| T37 | `end.label` | 10 | `Giọng đọc tạo bằng TTS (AI)` | nhãn bắt buộc của series | `style.md` | = |
| T38 | `subs` | 0–85,2 | phụ đề = trường `text` của từng nhịp trong `vo.json` + câu outro `Follow kênh và ấn thích để không bỏ lỡ video mới!` | theo VO | `vo.json` | = |

Không có số liệu, tên công ty/khách hàng, CVE, % hay con số tốc độ nào. Không có chữ ngoài bảng trên. Dấu ✓/✗ và mọi mũi tên, ngoặc, vòng tròn là nét vẽ (không phụ thuộc font; QA của SEC-01 từng bắt ✗ bị thay bằng `×`).

### Quyết định về dòng chỉ-trên-hình "Hash tốt không cứu được password yếu" (T34)

**Đề xuất BỎ**, không đưa lên hình, vì: (1) câu VO tương ứng đã bị cắt khỏi nhịp 8 (còn "Theo mình, đừng tự chế…", 3,04 s), nên dòng này sẽ là một khẳng định chỉ có chữ, không có lời, không có hedge đi kèm; (2) nhịp 8 chỉ dài 3,34 s trên hình, dòng thứ hai (37 ký tự) cộng `Theo mình: đừng tự chế` vượt thời gian đọc (≥ 4 s theo `÷15 ký tự/s + 1,5 s`); (3) tập đã đủ "chỉ ý kiến một nhịp, còn lại là sự thật có nguồn", thêm dòng FACT mồ côi dễ bị đọc nhầm là ý kiến. Nếu người dùng vẫn muốn giữ: nhãn `FACT [S1]` (fact-check mục 18, bản sửa nguyên văn ở mục 20), chỉ đặt ở mô tả bài đăng chứ không ở nhịp 8; nếu bắt buộc trên hình thì phải kéo dài nhịp 8 bằng cách tạo lại VO, không dùng cách chèn chữ.

## Lưới bố cục và quy ước chung

- Khung hình 1080×1920, trục **x=540**. Vùng nội dung x=180–900 (rộng 720), y 250–1300 (chữ quan trọng không quá y 1300); vùng phụ đề y 1336–1440, tối đa 2 dòng × 30 ký tự, Noto Sans 700 40 px, căn giữa 540, bóng đen 10 px; y ≥ 1470 không có gì. Mọi khung/thẻ/bảng rộng 720 đặt tại x=180–900; mọi thẻ nguồn (chip mono 30 px) và nhãn "Ví dụ giả định" **căn giữa 540** phía trên khung của nó.
- Nền `#0B0C0E`, panel `#141619`, viền `#2E3238`, chữ `#ECEAE4`, chữ phụ `#8B9097`, thẻ giấy `#E4E0D4` mực `#1D1D1B`; **một** màu nhấn `#FF4A2E` chỉ để chỉ (khoanh, tô dòng, gạch, ✓/✗, liên kết, thanh dấu hiệu). ✓ và ✗ khác nhau bằng **hình** (✓ trong ô đỏ, ✗ nét gạch chéo), không bằng màu.
- Cỡ chữ: tiêu đề 64 px (nhịp 1), chữ khối/nhãn 36–52 px, code và bảng 36 px mono (≤ 27 ký tự/dòng ≈ 583 px), thẻ nguồn và ghi chú ≥ 30 px. Mono tắt ligature (`letterSpacing` ≠ 0).
- Chuyển cảnh: cắt cứng tại `mốc đầu nhịp − 0,15 s` (giữa khoảng nghỉ 0,3 s của TTS) kèm chớp trắng 3–4 frame; phần tử "cắt vào" ≤ 0,1 s; chỉ nét vẽ mới chạy dần (khoanh 0,5 s theo chiều kim đồng hồ, tô dòng quét trái sang phải 0,4 s, mũi tên 0,4–0,8 s). Không mờ dần, không bay, không nảy. Camera không di chuyển; chỉ cho phép đẩy chậm ≤ 1,06 × trong khung giấy **sau khi** thông tin đã hiện trọn (chưa dùng trong bản này; mặc định không đẩy).
- **Mốc thời gian:** nhịp lấy đúng `vo.json`; mốc con (a/b/c) là **ước lượng theo lời** (≈), motion-producer chạy `align.py` tạo `words.json` rồi chốt lại theo từ đầu mỗi vế.

## Beats (mốc cắt hình, theo `vo.json`)

| Nhịp | Dài (VO) | Nhịp VO bắt đầu → kết thúc | Cắt hình | Ghi chú |
|---|---|---|---|---|
| 1 | 8,88 | 0,00 → 8,88 | 0,00 | frame 0 đủ thông tin |
| 2 | 6,16 | 9,18 → 15,34 | 9,03 | |
| 3 | 7,04 | 15,64 → 22,68 | 15,49 | |
| 4 | 8,16 | 22,98 → 31,14 | 22,83 | |
| 5 | 8,96 | 31,44 → 40,40 | 31,29 | |
| 6 | 13,68 | 40,70 → 54,38 | 40,55 | |
| 7 | 18,19 | 54,68 → 72,87 | 54,53 | chia 4 beat con |
| 8 | 3,04 | 73,17 → 76,21 | 73,02 | |
| 9 | 4,72 | 76,51 → 81,23 | 76,36 | |
| outro | 2,80 | 81,83 → 84,63 | 81,53 | kết thúc phim 85,2 |

### Chi tiết từng beat con

Mỗi dòng: thời gian cắt · hình và phần tử (vị trí) · chuyển động · chữ (ID ở bảng trên) · âm thanh. Toạ độ y là tham khảo (đo lại bằng `actualBoundingBox`, tâm ngang luôn 540).

**Nhịp 1 — hook (0,00–9,03)**

| Beat | Giây | Hình và phần tử | Chuyển động | Chữ | Âm thanh |
|---|---|---|---|---|---|
| 1a | 0,00–4,10 | Frame 0 đã đủ: tiêu đề 2 dòng (y 330–490); thẻ `Ví dụ giả định` (thẻ giấy nhỏ, y 540–584); khung `DB plain text` x180–900, y 584–924, hai dòng mono 40 px (y 700, 800), khối chữ căn tâm theo nét mực x≈312–768, dấu `|` thẳng cột. 4 phần tử. | Cắt vào ngay frame 0, không gõ. Lúc VO nói "cùng một password" (≈3,0): hai `Summer2026!` được tô đỏ quét trái sang phải. | T01–T04 | bed D thấp vào từ 0; chớp tô: một tiếng bút chì |
| 1b | 4,10–9,03 | Giữ 1a. Thêm: bản sao nét đứt của khung lệch xuống 24 px (x vẫn 180–900); mắt/kính vẽ nét mảnh ở (540, 1050) kèm đường dẫn đỏ nét đứt lên tới vòng khoanh quanh cột password (x≈490–782, y≈665–835). 4 phần tử cũ + 3 mới = 7 (còn chỗ: không có chữ mới). | ≈4,6 "ai đọc được": mắt cắt vào; ≈5,9 "bản sao của nó": khung nét đứt hiện; ≈7,0 "thấy password": vòng khoanh vẽ 0,5 s; giữ ≥ 1,5 s tới cuối. Không con số, không vụ thật. | (không chữ mới) | giấy trượt nhẹ khi bản sao hiện; thump nhỏ khi vòng khép |

```text
y 250 ┌──────────────── 720 ────────────────┐ (x180–900)
      │   Vì sao không lưu                  │ 64 px, căn 540
      │   password plain text?              │
y 540 │        [ Ví dụ giả định ]           │ thẻ giấy
y 584 ├─────────────────────────────────────┤
      │ DB plain text                       │ 30 px phụ
      │      alice | Summer2026!    ◯────┐  │ vòng đỏ (1b)
      │      bob   | Summer2026!    ◯────┤  │
y 924 └─────────────────────────────────┼───┘
        (khung nét đứt lệch +24 px)     ┊     đường dẫn đỏ
y 1050                 (mắt vẽ nét)  ◉──┘
```

**Nhịp 2 — hai nguồn (9,03–15,49)**

| Beat | Giây | Hình và phần tử | Chuyển động | Chữ | Âm thanh |
|---|---|---|---|---|---|
| 2a | 9,03–12,30 | Một thẻ giấy x180–900, y 560–940, căn dọc giữa vùng. Thẻ nguồn `OWASP · Password Storage` trên khung (y 504–548). Trong thẻ: trích dẫn Source Serif 4 Italic 44 px, 2 dòng (y 640, 704), vạch phân cách y 760, nhãn tiếng Việt 38 px (y 830) có ✗ vẽ nét bên trái và gạch đỏ ngang `plain text`. 4 phần tử. | Cắt cứng; nửa giây sau, tô đỏ `never be stored in plain text` quét 0,4 s; đến ≈11,0 gạch và ✗ vẽ. | T05–T07 | giấy |
| 2b | 12,30–15,49 | Cắt sang hai thẻ chồng: thẻ OWASP thu gọn (tag y 284–328, thẻ y 340–680, đã tô/gạch sẵn), thẻ NIST (tag `NIST SP 800-63B-4` y 724–768, thẻ y 780–1140: trích dẫn 3 dòng, nhãn `NIST: salted + hashed` có ✓). Hai thẻ cùng x180–900; không dùng màu để phân biệt đúng/sai. 8 phần tử nhưng thẻ trên là tĩnh. | ≈12,6 thẻ NIST cắt vào, tô `SHALL be salted and hashed` quét, ✓ hạ xuống ≈14,4; cả hai thẻ giữ nguyên vẹn ≥ 2,5 s. | T05–T10 | giấy; ✓ có một nốt vibraphone ngắn |

**Nhịp 3 — dùng lại password (15,49–22,83)**

| Beat | Giây | Hình và phần tử | Chuyển động | Chữ | Âm thanh |
|---|---|---|---|---|---|
| 3a | 15,49–19,30 | Hai khung chồng: `site A` (x180–900, y 330–590) có chip `password lộ` (đỏ viền) ở (540, 490); `site B` (y 770–1030) có ô đăng nhập vẽ nét ở (540, 900). Đường mũi tên đỏ nét đứt từ chip xuống ô đăng nhập, nhãn `thử` ở giữa (540, 700). 7 phần tử, không số liệu. | chip hiện ≈15,9; mũi tên vẽ 0,8 s ≈17,2 ("bị thử ở site khác"); vòng đỏ khoanh ô đăng nhập khi mũi tên tới. | T11–T13 | pencil khi mũi tên vẽ |
| 3b | 19,30–22,83 | Hai ô không đổi vị trí. Hai password giờ khác nhau (chip A tô gạch chéo, ô B tô chấm; không chữ mới, không số); mũi tên bị gạch chéo ✗ vẽ nét. Thêm: tiêu đề `Dùng password khác nhau / cho mỗi dịch vụ` (44 px, y 1090–1190) và thẻ `NIST SP 800-63B-4` (y 1220–1264). | tiêu đề cắt vào sớm ở 19,30 để đủ thời gian đọc (ước 3,5 s, hơi ngắn so với `÷15 + 1,5` = 4,2 s; ghi vào readcheck, chấp nhận vì VO đọc cùng lúc). | T08, T14 | giấy khi tiêu đề vào |

**Nhịp 4 — hash một chiều (22,83–31,29)**

Một sơ đồ ≤ 4 khối, dựng dần, không đổi vị trí giữa các beat con. Trái x180–460 (rộng 280), phải x620–900 (rộng 280), đối xứng quanh 540 (hộp bao ngoài 180–900; ô phải ở hàng trên để trống là chủ ý, xem mục lệch).

```mermaid
flowchart TB
  A["password nhập<br/>(L1: x180–460, y 380–490)"] -->|"mũi tên một chiều"| B["hash<br/>(L2: y 590–700)"]
  B -.-x|"✗ vẽ nét, nét đứt"| A
  B --> C["so khớp<br/>(giữa: x400–680, y 860–970)"]
  D["hash đã lưu<br/>(R2: x620–900, y 590–700)"] --> C
```

| Beat | Giây | Hình và phần tử | Chuyển động | Chữ | Âm thanh |
|---|---|---|---|---|---|
| 4a | 22,83–24,70 | Khối `password nhập` (L1), mũi tên xuống (x=260), khối `hash` (L2). 3 phần tử. | L1 cắt vào; mũi tên vẽ 0,4 s; L2 cắt vào ≈23,9 ("lưu hash"). | T15 | pencil, một tiếng chạm |
| 4b | 24,70–28,00 | Thêm mũi tên ngược nét đứt xám (x=380) từ L2 lên L1, bị ✗ đỏ gạch chéo (thay cho "không có mũi tên ngược": không có mũi tên ngược nào *hoạt động*). 2 phần tử mới. | mũi tên ngược vẽ 0,4 s ≈25,6 ("không giải ngược ra password"), ✗ hạ xuống ≈26,3. | — | thump nhỏ khi ✗ rơi |
| 4c | 28,00–31,29 | Thêm khối `hash đã lưu` (R2), khối `so khớp` ở giữa dưới, hai mũi tên gấp khúc từ L2 và R2 vào `so khớp`, ghi chú `(đơn giản hoá, chi tiết salt ở bước sau)` (30 px, y 1040). 5 phần tử mới; sơ đồ vẫn chỉ 4 khối. | R2 cắt vào ≈29,3 ("hash đã lưu"); hai mũi tên vẽ cùng lúc 0,6 s; ✓ vào ô `so khớp` ≈30,5; ghi chú cắt vào ≥ 28,5 (30,0 trở đi vẫn còn ≥ 2,3 s). | T15, T16 | ✓ nốt vibraphone |

**Nhịp 5 — hash nhanh không hợp (31,29–40,55)**

| Beat | Giây | Hình và phần tử | Chuyển động | Chữ | Âm thanh |
|---|---|---|---|---|---|
| 5a | 31,29–35,40 | Thẻ 1 (tag `OWASP` y 304–348; khung x180–900, y 360–700): tiêu đề `SHA-256 thuần: quá nhanh` 44 px (y 420), ✗ vẽ nét ở góc phải, vùng lưới chấm trống (y 520–660). 4 phần tử. | cắt vào; ✗ vẽ ≈33,0 ("không hợp"). | T17, T19 | giấy |
| 5b | 35,40–37,90 | Lưới chấm trong thẻ 1 (3 hàng × 20 chấm, mỗi chấm 20 px, bước 30 px, x240–840) **đổ đầy nhanh** trong 1,0 s ("đoán thật nhiều lần"). Lưới chỉ là minh hoạ định tính, không đại diện con số, không có tên hành vi tấn công. | chấm cắt vào theo hàng, không dùng đồng hồ. | — | chuỗi tic nhỏ ngắn theo chấm; không có tiếng "thành công" |
| 5c | 37,90–40,55 | Thẻ 2 (tag `OWASP · Python hashlib docs` y 744–788; khung y 800–1140): `Cần: chậm + có salt` 44 px, ✓ vẽ nét, một hàng chấm xám với từng chấm sáng **chậm** (0,6 s/chấm, ≈ 3 chấm). 5 phần tử mới. Thẻ 1 giữ nguyên làm đối chiếu. | thẻ 2 cắt vào 37,90 (sớm 0,3 s để chữ 19 ký tự đủ thời gian đọc ≈ 2,6 s); ✓ vẽ ≈38,9. | T18, T19 | giấy; ✓ vibraphone |

**Nhịp 6 — salt (40,55–54,53)**

```text
y 330   [ Ví dụ giả định ]                  (thẻ giấy, căn 540)
y 374 ┌────────────────────────────────────┐ x180–900
      │ DB salt + hash                     │
y 470 │     alice                          │ khối chữ căn tâm theo nét mực
y 530 │     salt=98fa271c...               │ (x≈281–799), trái-trong-khối
y 590 │     hash=0a41e789cb3fc389...       │
y 670 ├──────── [ cùng password ] ─────────┤ chip đỏ viền, căn 540
y 740 │     bob                            │
y 800 │     salt=33fedfdf...               │
y 860 │     hash=7907787ca0561653...       │
y 920 └────────────────────────────────────┘
y 960   Rút gọn từ một lần chạy thật         (30 px phụ, căn 540)
y 1060  đăng nhập: salt đã lưu → hash lại    (6c, chip mono 30 px)
```

| Beat | Giây | Hình và phần tử | Chuyển động | Chữ | Âm thanh |
|---|---|---|---|---|---|
| 6a | 40,55–44,40 | Cắt vào bảng trọn: thẻ `Ví dụ giả định`, khung `DB salt + hash`, hai khối alice/bob (mỗi khối 3 dòng, 36 px mono), ghi chú `Rút gọn…`. Hai giá trị `salt=` tô đỏ quét ("giá trị ngẫu nhiên, riêng cho từng password"). 12 phần tử chữ nhưng đều là một bảng; chip chưa hiện. | tô salt ≈41,8 trái sang phải, mỗi dòng 0,4 s. | T02, T20–T22, T24 | giấy; tô: bút chì |
| 6b | 44,40–48,80 | Thêm chip `cùng password` giữa hai khối, hai đường nối đỏ nét đứt ngắn tới tên `alice` và `bob`; hai giá trị `hash=` tô đỏ quét ("nên hash khác"); tô salt cũ chuyển sang gạch chân đỏ mảnh. 3 phần tử mới. | chip cắt vào ≈45,0 ("alice và bob cùng password"); salt vẫn được nhấn (gạch chân) ≈46,3; tô hash ≈47,3 ("hash khác"). | T23 | pencil; không nốt ✓ (chưa kết luận) |
| 6c | 48,80–54,53 | Hai ngoặc đỏ vẽ ở lề trái mỗi khối nối dòng `salt=` và `hash=` ("lưu cùng nhau"); chip `đăng nhập: salt đã lưu → hash lại` (y 1060–1104). 3 phần tử mới. | ngoặc vẽ ≈50,0 ("được lưu cùng hash"); chip cắt vào ≈52,0 ("lúc đăng nhập…"), giữ ≥ 2,5 s. | T25 | pencil |

Kiểm: không frame nào ở nhịp 6 hiện `Summer2026!` (bảng plain không tái hiện), nhưng thẻ `Ví dụ giả định` vẫn đặt vì alice/bob và hex là dữ liệu giả; cắt chớp chuyển từ nhịp 1 sang nhịp 2 không còn thẻ vì cũng không còn chuỗi password.

**Nhịp 7 — hàm nào, thứ tự OWASP (54,53–73,02)**

Nhịp dài nhất (18,19 s): một danh sách xếp hạng nhìn thấy trọn từ frame đầu của nhịp, một thanh dấu hiệu đỏ chạy theo lời, rồi đến phần "demo dùng PBKDF2" với đoạn code. Hai bố cục (cắt cứng ở 66,20).

```text
7a–7b (54,53–66,20)                 7c–7d (66,20–73,02)
y 330 ┃ 1  Argon2id        (130px)   y 300 ┃ 1  Argon2id      (76 px)
y 474 ┃ 2  scrypt                    y 386 ┃ 2  scrypt
y 618 ┃ 3  bcrypt (legacy)           y 472 ┃ 3  bcrypt (legacy)
y 762 ┃ 4  PBKDF2 (cần FIPS)         y 558 ┃ 4  PBKDF2 (cần FIPS) [demo dùng]
y 940   Theo OWASP, đọc 2026-12-07   y 650   Theo OWASP, đọc 2026-12-07
                                     y 730   [ demo.py · trích đoạn ]
                                     y 780 ┌ Demo: PBKDF2 vì có sẵn trong Python ┐
                                           │ dk = hashlib.pbkdf2_hmac(           │
                                           │     "sha256", pw_bytes,             │
                                           │     salt, 600_000)                  │
                                           │ 600,000 lần lặp · OWASP, đọc 2026-12-07
                                     y 1100└─────────────────────────────────────┘
```

| Beat | Giây | Hình và phần tử | Chuyển động | Chữ | Âm thanh |
|---|---|---|---|---|---|
| 7a | 54,53–58,70 | Danh sách 4 dòng (hàng cao 130, x180–900; số hạng mono 64 px, tên Noto Sans 700 52 px) hiện trọn ngay frame đầu; thẻ `Theo OWASP, đọc 2026-12-07` (y 940–984). Thanh dấu hiệu đỏ 10 px ở lề trái dòng 1. 7 phần tử. Chú ý: thứ tự thể hiện bằng số hạng và vị trí, không bằng màu; dòng 4 không bị làm nổi hơn dòng 1. | cắt vào; thanh dấu hiệu ở dòng 1 suốt "ưu tiên Argon2id" (≈55,0–58,7). | T26, T27 | giấy; bed |
| 7b | 58,70–66,20 | Thanh dấu hiệu nhảy xuống dòng 2 (≈58,9 "Không có thì scrypt"), dòng 3 (≈60,9 "bcrypt cho hệ thống cũ"), dòng 4 (≈63,3 "PBKDF2 khi cần FIPS"); mỗi lần nhảy cắt cứng, không trượt. Không phần tử mới. | 3 lần nhảy cách ≥ 2,0 s. | T26 | mỗi lần nhảy một tiếng click, không nốt |
| 7c | 66,20–70,80 | Cắt sang bố cục nén (xem sơ đồ). Dòng 4 có chip `demo dùng` (x700–890). Thẻ `demo.py · trích đoạn` rồi khung code: tiêu đề `Demo: PBKDF2 vì có sẵn trong Python`, 3 dòng code ≤ 27 ký tự, chân `600,000 lần lặp · OWASP, đọc 2026-12-07`. Thanh dấu hiệu ở dòng 4. ≈ 11 phần tử, trong đó 4 dòng danh sách chỉ nén lại; khung code là phần chính. | chip cắt vào 66,3 ("Demo dùng PBKDF2"); khung code cắt vào 66,8; mỗi dòng code hiện ≥ 0,3 s sau nhau (không gõ), dòng `pbkdf2_hmac` tô nhẹ (xám sáng, không đỏ vì thanh đỏ đã ở dòng 4). | T26–T32 | keystroke 3 tiếng nhẹ khi dòng code vào |
| 7d | 70,80–73,02 | Thanh dấu hiệu quay lại dòng 1 (Argon2id) để nói PBKDF2 không phải lựa chọn tốt nhất; chip `demo dùng` ở dòng 4 và khung code giữ nguyên. Không phần tử mới. | thanh nhảy ≈71,2 ("Không phải vì PBKDF2 tốt nhất"). | — | click |

Không đọc thông số 600,000 trong VO (VO không có); trên hình chỉ ở chân khung code kèm ngày đọc. Không nêu NIST khuyến nghị tên Argon2/bcrypt/scrypt.

**Nhịp 8 — ý kiến (73,02–76,36)**

| Beat | Giây | Hình và phần tử | Chuyển động | Chữ | Âm thanh |
|---|---|---|---|---|---|
| 8 | 73,02–76,36 | Một thẻ giấy x180–900, y 560–860, giấy sạch (không trích dẫn). Chip `Theo mình` (mono 30 px viền mảnh, căn 540, y 600–644) rồi dòng `đừng tự chế` Noto Sans 700 84 px căn 540 (y 740). 3 phần tử. Dòng chỉ-trên-hình T34 **không có** (xem quyết định). | cắt cứng vào đủ cả hai dòng (không gõ) để đọc đủ ≥ 2,9 s. | T33 | giấy; bed hạ −3 dB một nhịp |

**Nhịp 9 — chốt (76,36–81,53)**

| Beat | Giây | Hình và phần tử | Chuyển động | Chữ | Âm thanh |
|---|---|---|---|---|---|
| 9a | 76,36–78,70 | Dòng 1: ✗ vẽ nét + `Không plain text` (Noto Sans 700 52 px), cả cụm căn tâm nét mực 540 (y 560–640). 2 phần tử. | cắt vào; ✗ vẽ 0,3 s. | T35 | thump nhỏ |
| 9b | 78,70–81,53 | Thêm dòng 2: ✓ + `Hash chậm + salt riêng` (cụm rộng ≈ 700, căn 540, y 700–780); thẻ nguồn `OWASP, NIST` (y 840–884). Cả hai dòng nằm trọn ≥ 2,8 s. 5 phần tử. | dòng 2 cắt vào 78,7 (≈ khi VO nói "Lưu hash chậm"); ✓ ≈80,0. | T35, T36 | kết D thứ add9 nhẹ với vibraphone |

**Outro (81,53–85,20)**

| Beat | Giây | Hình và phần tử | Chuyển động | Chữ | Âm thanh |
|---|---|---|---|---|---|
| 10 | 81,53–85,20 | Nền tối trơn; thanh đỏ ngắn 120×8 px căn 540 (y 900), `Giọng đọc tạo bằng TTS (AI)` (Noto Sans 36 px, y 960). Phụ đề outro ở vùng đáy. Không có thẻ nguồn; nguồn đầy đủ để ở `publish.md`. | cắt cứng, giữ tới hết; không đồng hồ. | T37, T38 | outro TTS cố định; nhạc về 0 ở ≈84,0 |

## Phụ đề

Trường `text` của `vo.json`, ≤ 2 dòng × 30 ký tự, mỗi cụm ≥ 1,5 s (mục tiêu 1,8 s), căn 540, không ngắt giữa `plain text`, `SHA-256`, `Argon2id`, `PBKDF2`, `hash chậm`, `alice và bob`; chuẩn hoá NFC; tách bằng `split(' ')` (không `split()`, vì ngắt cả NBSP). Số viết chữ số (`SHA-256`, `PBKDF2`, `Argon2id`, `2026-12-07` chỉ trên hình). Phụ đề burned-in khớp VO; không phụ đề cho khoảng lặng. Câu outro hiện ở phụ đề (không lặp trên thẻ). Nhịp 7 dày chữ tiếng Anh (OWASP, Argon2id, scrypt, bcrypt, PBKDF2, FIPS): cụm cắt theo vế (Theo trang OWASP hiện hành, / ưu tiên Argon2id. / Không có thì scrypt. / bcrypt cho hệ thống cũ, / PBKDF2 khi cần FIPS. / …) để tránh cụm < 1,5 s ở nhịp này, chấp nhận 1–2 cụm dài 1,3 s nếu `readcheck` báo.

## Âm thanh (theo style, điều chỉnh)

| Lớp | Dùng ở | Ghi chú |
|---|---|---|
| Bed: D thấp (contrabass + cello) và tiếng phòng ≈ −30 dB dưới lời | 0–84,0 | nhạc ≈ −14 dB dưới lời, duck −9/−10 dB khi có lời; không có đồng hồ tích tắc vì phim **không có đồng hồ sự kiện** (đã bỏ có chủ ý) |
| Foley: giấy (thẻ OWASP/NIST, thẻ nhịp 8), pencil (nét vẽ: vòng, mũi tên, ngoặc), một tiếng thump nhỏ khi ✗/✓ hạ, click khi thanh dấu hiệu nhảy (nhịp 7), keystroke ba tiếng (code nhịp 7c) | rải theo bảng trên | foley procedural, license theo thư viện Lemo (CC0/tự sinh) |
| Hoà âm: ostinato pizzicato rất nhẹ (Dm–B♭–Gm–A) dưới 7a–7b; ✓ là nốt vibraphone đơn; nhịp 9b kết D thứ add9 | 54–60; 14,4; 30,5; 38,9; 78,7–81,5 | không dùng nhạc "bảo bạn phải cảm thấy gì"; không âm thanh nặng ở 5b |
| Giọng | cả phim | −14 LUFS, true peak ≤ −1,5 dBTP (QA SEC-01 từng cao 0,2 dB; chừa biên) |
| Khoảng lặng | không thêm | `vo.json` không có `--gap-before` |

## Sơ đồ kỹ thuật cần dựng (cho motion-producer)

- Nhịp 4: xem mermaid ở trên (4 khối: `password nhập`, `hash`, `hash đã lưu`, `so khớp`; mũi tên ngược nét đứt bị ✗). Vị trí cột trái x180–460, cột phải x620–900, khối `so khớp` x400–680.
- Nhịp 3: hai khung chồng `site A` → `site B`, một mũi tên đỏ nét đứt và nhãn `thử`; ở 3b mũi tên bị ✗ và hai password khác kiểu tô (gạch chéo / chấm).
- Nhịp 5: hai thẻ chồng, lưới chấm trên thẻ 1 (đổ nhanh), một hàng chấm trên thẻ 2 (sáng chậm). Không đồng hồ, không thang đo.
- Nhịp 6 và 7: ASCII ở trên là tham chiếu chính xác cho vị trí, chữ và thứ tự dòng.

## Chỗ lệch có chủ ý so với trục x=540 (CLAUDE.md luật 10)

- Mọi khung/thẻ/bảng/danh sách ở x=180–900 (tâm 540); tiêu đề, thẻ nguồn, thẻ `Ví dụ giả định`, phụ đề, outro căn tâm 540.
- Trong khối: dòng code và dòng bảng căn trái theo khối (ngữ pháp mono), khối căn tâm nét mực 540.
- Nhịp 4: hàng trên của cột phải để trống (hộp bao vẫn 180–900, đối xứng quanh 540); đã báo.
- Nhịp 1: khung bản sao nét đứt chỉ lệch theo trục dọc (+24 px), không lệch ngang.
- Không có cận cảnh nào tràn khỏi vùng an toàn trong bản này.

## Việc cần động tới script hoặc fact-check (báo lại, tôi không sửa nội dung)

1. **Delta fact-check** (chữ MỚI hoặc Δ v1.1): T06 và T09 (hai trích nguyên văn, đối chiếu từng chữ với S1, S2); T11–T13 (nhịp 3 minh hoạ, đặc biệt `password lộ` và `thử` có khớp mục Usability của S2); T14 (Δ v1.1 M1); T15–T16 (khối nhịp 4 và chú thích M2); T25 (`đăng nhập: salt đã lưu → hash lại`, Δ v1.1 M2); T26–T32 (Δ v1.1 nhịp 7, thêm `demo.py · trích đoạn`); T01 (tiêu đề rút gọn). Mọi chữ khác `=` đã nằm trong cột On-screen đã qua fact-check.
2. **Minh hoạ cần xác nhận không vượt nguồn:** (a) nhịp 4b dùng mũi tên ngược bị ✗ thay cho "không có mũi tên ngược" (thể hiện "không giải ngược", S1 "impossible to decrypt"); (b) nhịp 5b: lưới chấm đổ nhanh và nhịp 5c hàng chấm sáng chậm chỉ biểu đạt định tính "nhanh/chậm" của S1/S5, không đại diện số lần đoán hay thời gian; fact-checker phán xem có bị hiểu thành "tốc độ crack" không. Nếu có, bỏ lưới chấm (hình vẫn còn thẻ chữ).
3. **Dòng T34 "Hash tốt không cứu được password yếu":** đề xuất BỎ (lý do ở trên); fact-checker không cần kiểm lại nếu bỏ.
4. **Không có vấn đề kỹ thuật nào của script cần quay về fact-check** ngoài các delta trên; hex, code, thứ tự thuật toán khớp `output.txt` mục 3.9.6, `demo.py`, `sources.md` (S1 đọc 2026-12-07).

## Ghi chú cho motion-producer

- `video/tools/align.py` → `words.json` rồi mới chốt mốc con; mốc ≈ trong bảng chỉ là ước lượng theo số âm tiết.
- `research/code/onscreen_sec05.py` (có assert): đọc mục "3.9.6" của `output.txt`, kiểm đúng `98fa271c`, `0a41e789cb3fc389`, `33fedfdf`, `7907787ca0561653`, và kiểm các dòng code khớp ngữ nghĩa `demo.py` (`token_bytes(16)` không hiện; chỉ `pbkdf2_hmac("sha256", …, salt, ITER)` đổi tên biến). **Không chạy lại demo để lấy hex mới.**
- Mọi frame có `Summer2026!`, kể cả poster và frame chớp chuyển cảnh, phải có thẻ `Ví dụ giả định` (T02). Frame đầu của nhịp 1 là frame duy nhất có chuỗi này trong bản dựng.
- Frame cần xem trước khi báo xong (kiểm tâm, chồng chữ, safe zone): 0,5; 3,0; 8,4; 11,0; 14,8; 18,0; 21,5; 24,2; 27,0; 30,5; 34,0; 39,0; 43,0; 47,0; 52,5; 57,0; 61,5; 65,0; 69,0; 72,0; 74,5; 78,0; 80,5; 83,0 giây. Đo `(trái+phải)/2 = 540 ± 1 px` cho mọi khung, kể cả khi thẻ NIST chưa hiện ở 2b.
- **Poster:** khung ≈ 8,4 s (nhịp 1b: tiêu đề + thẻ `Ví dụ giả định` + bảng + vòng khoanh), không phải khung giữa chuyển động.
- Dựng lại bằng một lệnh `video/build.sh`; xuất `exports/sec05-khong-luu-password-plain-text.vi.mp4`, `subtitles_vi.srt` (có outro), `poster.jpg`. LEMO_COLOR=bt709. 24 fps (chuẩn thư viện Lemo, theo `docs/04`).
- `assets/LICENSES.md`: Noto Sans, IBM Plex Mono, Source Serif 4 (OFL), nhạc/foley, nhãn TTS. Chưa có asset bên thứ ba khác (không dùng ảnh/footage).
- Không bắt buộc, không có phần "bẻ khoá", không có tốc độ, không có tên công ty hay vụ rò rỉ thật.
- Chưa chạy được ở đây: kiểm trùng style bằng `grep` (xem trên), và kiểm font hiển thị tiếng Việt.

## Metadata đăng bài (nháp)

> Nháp để `publisher-prep` hoàn thiện. Bám nội dung đã fact-check; không clickbait; không con số tốc độ/thống kê; không vụ thật; chỉ phòng thủ.

- **Tiêu đề:** Vì sao không được lưu password dạng plain text?
- **Mô tả:** Hai user giả định dùng chung một password. Nếu database lưu plain text, ai đọc được database hay bản sao của nó là thấy password dùng được ngay. Video trích nguyên văn OWASP ("không bao giờ lưu plain text") và NIST ("salted và hashed"), giải thích vì sao hash nhanh như SHA-256 thuần không hợp cho password, vai trò của salt riêng cho từng password, thứ tự ưu tiên theo trang OWASP (đọc 2026-12-07): Argon2id, scrypt, bcrypt (hệ thống cũ), PBKDF2 (khi cần FIPS), và vì sao phần demo dùng PBKDF2 (có sẵn trong thư viện chuẩn của Python). Dữ liệu alice, bob và password trong video là ví dụ giả định. Theo mình, đừng tự chế: dùng thư viện hay framework có sẵn. Nguồn: OWASP Password Storage Cheat Sheet (S1), NIST SP 800-63B-4 (S2), MITRE CWE-256 (S3), Python hashlib docs (S5); link lấy từ `research/sources.md`, publisher-prep mở lại trước khi dán.
  Chân mô tả bắt buộc: `Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).`
- **Hashtag:** `#baomat #password #hash #python #laptrinh` (5 thẻ, không dấu, chữ thường; thêm `#Shorts` chỉ ở YouTube; không thẻ mã tập, không thẻ kênh tự đặt).
- **Lưu ý khi viết caption:** không viết `Summer2026!` hay hex trong caption; mọi ý kiến mở bằng "Theo mình"; không nói "an toàn tuyệt đối", "không thể bị đoán", "PBKDF2 tốt nhất"; không gán tên Argon2/bcrypt/scrypt cho NIST; nhắc rõ dữ liệu là giả định.

## Δ khi dựng (production, 2026-12-07)

- Nhịp 5b/5c: **bỏ lưới chấm** (đổ nhanh/sáng chậm) theo delta fact-check #2; chỉ còn hai thẻ chữ, tô đỏ `quá nhanh`/`chậm`, ✗/✓ vẽ nét.
- T34 không hiện (đã chốt). `Summer2026!` chỉ ở nhịp 1, mọi frame đó có thẻ `Ví dụ giả định`.
- Mốc con theo `words.json`: 4c (`hash đã lưu` vào 29,5 s), nhịp 7 cắt sang bố cục nén ở 63,5 s (không phải 66,2 s), danh sách thanh dấu hiệu nhảy ở 58,0 / 59,4 / 60,6 s, quay về dòng 1 ở 68,5 s. Nhịp 1: mắt 5,4 s, vòng khoanh ≈6,2 s, bản sao nét đứt 6,7 s.
- Vị trí: nhãn `thử` căn 540 trên mũi tên bị ngắt quãng; ✗ nhịp 3b đặt trên đoạn mũi tên trên (y 604). Không có chữ mới ngoài bảng.
