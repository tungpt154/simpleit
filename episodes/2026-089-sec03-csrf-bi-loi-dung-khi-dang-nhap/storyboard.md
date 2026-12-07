# Storyboard — SEC-03 CSRF: bị lợi dụng khi đang đăng nhập (spy-titles, 1080×1920, 24 fps)

- **Công cụ chính:** `lemo-opuscar`, style `spy-titles` (60s Spy Title Sequence: cut-paper, bốn mực phẳng). Treatment viết riêng ở `video/TREATMENT.md` (3 cấu trúc ứng viên, chọn một; đọc `DEMO.md` SAU treatment).
- **Lý do chọn công cụ và style:**
  - Chuỗi 210 tập dùng Lemo mỗi tập một style (`series/tech-shorts/style.md`); tập này là SEC-03, code-in-60s có mô phỏng Python.
  - `spy-titles` hợp nội dung: CSRF là chuyện "giả mạo người đã đăng nhập", hợp ngôn ngữ silhouette + giấy cắt; mô típ "chữ là bối cảnh" (credits là kiến trúc) hợp tập có nhiều nhãn, thẻ, bảng; mực phẳng 4 màu đọc rõ trên điện thoại; mô típ "đối tượng bị truy đuổi là tiêu đề" cho phép hiện chữ **CSRF** ráp lại ở cuối nhịp 1, đúng lúc VO nói "Lỗi này tên là CSRF".
  - Màu `hot` (đỏ) dùng cho "giả/nguy hiểm" và `secondary` (mù tạt) dành cho **cookie** (đối tượng bị truy đuổi, đặt trên nền đen). Dấu hiệu đúng/sai luôn có hình ✓/✗ (cắt giấy), không dựa vào màu.
  - **Trùng style:** các style đã biết trong chuỗi: dark-keynote (061), game-show (062), ascii-crt (063), living-screencast (064), transit-map (065), whiteboard (066), oscilloscope-math (067); brief giao SEC-02 `halftone-dossier`, SEC-04 `briefing-board`, SEC-05 `visual-investigation`, SEC-06 `glass-product`, SEC-03 `spy-titles` khác tất cả. **Chưa kiểm được** danh sách style của ALG-02..20 và SWE/IT/AI/EXP 02+ (storyboarder không có shell nên không `grep` được và không tìm thấy brief ALG-20 ở đường dẫn đoán). Việc đầu tiên của motion-producer: `grep -rl "spy-titles" episodes/*/{brief,storyboard,video/TREATMENT}.md`; nếu đã có tập dùng thì chọn style khác và ghi lý do vào TREATMENT (nội dung storyboard này vẫn giữ nguyên nhịp, chỉ đổi cách thể hiện).
- **Khác demo ≥ 4/6 (DIRECTOR §11), dự kiến, chốt ở TREATMENT sau khi đọc STYLE.md §11:** (1) cấu trúc: explainer 8 "địa điểm" xếp theo nhịp VO, không phải cuộc rượt đuổi; (2) mở đầu: khung đủ thông tin ngay frame 0 (sơ đồ hai khối), tiêu đề ráp ở cuối nhịp 1; (3) kết: outro card và một lần kéo ra (pull-out) cho thấy 8 địa điểm là các dòng của một trang credits; (4) bảng mực/palette: khác DEMO (kiểm khi đọc DEMO.md; nếu trùng thì dùng cặp cobalt `#2a46b8` / lemon `#f0d23a` giữ nguyên vai trò hot/secondary); (5) camera dọc: pan dọc theo cột chữ (vertical pan) thay cho tracking ngang; (6) chủ thể: silhouette "trình duyệt" cầm huy hiệu cookie, không có mũ/áo khoác gián điệp, không súng/ống ngắm.
- **Bảng mực dự kiến (vai trò quan trọng hơn mã màu):** đen `#14161c`, kem `#f1e8d0`, đỏ `#d23a22` (hot: chỉ cho "giả/403/cảnh báo"), mù tạt `#e2a52a` (secondary: chỉ cookie và huy hiệu token trên nền đen). Nền mỗi cảnh một màu chủ đạo: S1 kem, S2 đen, S3 đỏ, S4 kem, S5 mù tạt, S6 đen, S7 đỏ, S8 kem, outro đen.
- **Font (OFL; ghi LICENSES.md):** chữ credits League Gothic hoặc tương đương; phụ đề League Spartan 600; code JetBrains Mono (tắt ligature, `letterSpacing` ≠ 0). **Rủi ro cần kiểm đầu tiên:** League Gothic có thể thiếu glyph tiếng Việt (ạ, ế, ữ, ơ…); phải test mọi chuỗi trong bảng "Chữ trên màn hình"; nếu thiếu, thay bằng một font condensed OFL có subset `vietnamese` (ứng viên: Barlow Condensed, chưa kiểm). Các ký hiệu ✓ ✗ ⚠ ≠ → (+) **vẽ bằng hình cắt giấy**, không dựa vào font; riêng `→` trong chữ terminal kiểm bằng JetBrains Mono.
- **Nhạc / SFX:** big band thập niên 60 gốc (stab kèn đồng = điểm cắt, đặt sớm ~8 ms), bass đi bộ, bongo/shaker, một cây vibraphone cho nhịp 6 (nhạc nền thưa); sample CC0 của thư viện Lemo, license ghi `assets/LICENSES.md`. Nhạc ≈ 14 dB dưới lời, duck −10/−6 dB (production-lemo). Foley theo chất liệu: giấy (slap khi chữ/thẻ đáp, "shh" khi cắt), kim loại nhẹ (click khi `403`), băng từ (click ở ngắt). Không có khoảng lặng thêm (`--gap-before` không dùng): hiệu ứng stop-time của style **không dùng** ở tập này (không thêm giây ngoài `vo.json`).
- **Giọng đọc:** VieNeu v3 Turbo, Hải Đăng; mốc thời gian lấy từ `assets/audio/vo.vi/vo.json` (tổng 82,06 s; outro 79,26–82,06 s). `DUR` phim = **83,0 s** (đuôi 0,94 s sau outro, nhãn TTS giữ đến hết).
- **Block tái sử dụng:** không dùng Hyperframes. Engine chép từ demo spy-titles (`paper.js`, `glyph.js`, `story.js`, `film.js`), khổ 1080×1920. Chuỗi số/kết quả code do `research/code/onscreen_csrf.py` tính (có assert), không gõ tay.

## Nguồn dữ liệu và đối chiếu

- Thời gian từng nhịp: `vo.json`. Cột "Cue" bên dưới ghi **mốc nhịp (chính xác)** và **mốc trong nhịp (≈, ước theo số ký tự VO)**. Motion-producer chạy `video/tools/align.py` để có `words.json` và thay các mốc ≈ bằng mốc từ thật.
- Mô phỏng, số liệu, code: `research/code/demo.py` + `output.txt` (Python 3.9.6). Mọi số trên hình (`100`, `40`, `200`, `403`) lấy từ `output.txt`.
- Quy tắc người dùng đã áp dụng: frame 0 hiện đủ thông tin (hai khối + nhãn + mũi tên); không chip mã tập; số bằng chữ số (phụ đề lấy `text` của `vo.json`, giữ "100", "40"); mọi cụm chính căn x=540.

## Chữ trên màn hình (liệt kê MỌI chữ/số hiện trên hình; fact-checker kiểm bảng này, cột "Delta" = khác hay mới so với cột On-screen của `script.vi.md` v1.1)

Nhãn: FACT [S#] · ASSUMPTION · OPINION · DERIVED (diễn đạt lại từ VO đã gate) · NEW (chữ mới cần delta fact-check). `bank.example` luôn đi kèm thẻ "Ví dụ giả định" trong cùng khung hình. Không có URL tấn công, không form/HTML tấn công, không `other.example`.

| Cảnh (giây) | Chữ / số hiện trên hình | Nguồn / nhãn | Delta |
|---|---|---|---|
| S1 (0–9,28) | `bank.example` (khối ngân hàng, chữ lớn) | script nhịp 1 · ASSUMPTION (tên miền dành cho tài liệu) | không |
| S1 | `Ví dụ giả định` (thẻ dính khối ngân hàng, **hiện trong mọi khung có `bank.example`**) | script nhịp 1 · ASSUMPTION | không |
| S1 | `đã đăng nhập` (thẻ trên khối ngân hàng) | VO "bạn đang đăng nhập" · ASSUMPTION (ví dụ giả định) | NEW (chữ thẻ; ý đã có trong VO) |
| S1 | `trang khác` (khối phía trên, trơn, không form/URL) | VO "Mở một trang khác"; script visual · FACT [S3] về khái niệm | không (có trong cột Visual) |
| S1 | `request chuyển tiền` (thẻ trên mũi tên đứt nét) | script visual nhịp 1 · ASSUMPTION (ví dụ) | không (có trong cột Visual) |
| S1 (từ ≈8,3) | `CSRF` (tiêu đề ráp từ mảnh giấy) | script nhịp 1 · FACT [S1, S3] | không |
| S2 (9,58–19,98) | `Trình duyệt` · `Server` · `?` (dấu hỏi trên khối server) | script nhịp 2 (sơ đồ 3 khối, dấu "?") | không (cột Visual) |
| S2 (từ ≈10,2) | `Trình duyệt tự gửi cookie` | script nhịp 2 · FACT [S2, S3] | không |
| S2 (từ ≈14,2) | `từ trang khác` (chú thích dưới nhánh phải) | VO "do trang khác kích hoạt" · FACT [S3] | NEW (nhãn nhánh) |
| S2 (từ ≈15,4) | `Nếu server chỉ tin cookie → không phân biệt được` | script nhịp 2 ("Server chỉ tin cookie → không phân biệt") + chữ "Nếu" của hedge (script ghi: hedge "nếu" hiện thành chữ trên hình) · FACT [S1] | NEW nhẹ (thêm "Nếu", "được"; khớp VO) |
| S2 (từ ≈18,4) | `request thật` (nhánh trái) · `request giả` (nhánh phải) | VO "request thật với request giả" · FACT [S1] | NEW (nhãn nhánh; huy hiệu cookie không có chữ) |
| S3 (20,28–28,28) | `Mô phỏng · dữ liệu giả` | script nhịp 3 · ASSUMPTION | không |
| S3 | `# SAI: chi tin cookie` · `s = SESSIONS.get(cookie)` · `if s is None: return 401` · `balance -= amount` · `return 200` | code rút gọn từ `demo.py` (transfer_cookie_only) theo script "Code trên màn hình" · FACT [S6] | không (đúng script) |
| S3 | `real: 200` · `forged: 200` · `balance: 100 → 40` | `output.txt` (`cookie_only real : 200`, `forged: 200`, `balance … (100-10-50): 40`) · FACT [S6] | DERIVED: rút gọn nhãn; `→` do phim vẽ (script đã ghi `balance: 100 → 40`) |
| S3 | `Mô hình đơn giản: trình duyệt tự gửi cookie là giả định, không phải điều code chứng minh` (3 dòng, 30 px) | script nhịp 3 (ghi chú Visual) · ASSUMPTION | không |
| S4 (28,58–41,14) | `CSRF token: mỗi session một token` | script nhịp 4 · FACT [S1, S3] | không |
| S4 | `session = phiên đăng nhập` (chú thích nhỏ) | script nhịp 4 (chú thích "phiên đăng nhập") | không |
| S4 | code: `# DUNG: them CSRF token` · `s = SESSIONS.get(cookie)` · `if s is None: return 401` · `if not token:` · `    return 403` · `if not hmac.compare_digest(` · `    token, s["csrf"]):` · `    return 403` · `balance -= amount` · `return 200` (3 dòng đầu mờ, 5 dòng mới sáng) | `demo.py` transfer_with_token, **chia điều kiện** (xem "Code": tương đương logic dòng 38; dòng `hmac.compare_digest(` gốc dài 40 ký tự) · FACT [S6] | **NEW (m3 bản chia dòng)**: khác khối `# DUNG` trong script (gộp `or`); cần delta fact-check + chạy `onscreen_csrf.py` |
| S4 | `forged: 403` · `wrong: 403` · `real: 200` (theo thứ tự lời nói; từng dòng đúng nguyên văn nhãn của output) | `output.txt` (`token forged: 403`, `wrong: 403`, `real: 200`) · FACT [S6] | thứ tự hàng khác script (script: real, forged, wrong); nội dung dòng không đổi |
| S5 (41,44–54,0) | `Lớp bổ sung: kiểm Origin / Referer` kèm (+) | script nhịp 5 · FACT [S1] | không |
| S5 | `Nguồn: OWASP` (cùng thẻ tiêu đề; không ghi MDN) | script nhịp 5 · FACT [S1] | không |
| S5 | thang 3 hàng: `Origin` · `Thiếu Origin → kiểm Referer` · `Không xác nhận được nguồn → từ chối` | VO nhịp 5 (m2 đã áp dụng) · FACT [S1] | hàng 1, 2 NEW (diễn đạt lại VO); hàng 3 = chữ hình đã duyệt ở m2 |
| S5 | code: `# Lop bo sung: Origin` · `if req.get("origin") != OK:` · `    return 403` (27 ký tự, đúng giới hạn) | `demo.py` transfer_with_origin (đổi `TRUSTED_ORIGIN`→`OK`, như script) · FACT [S6] | không (đúng script) |
| S5 | `forged: 403` · `no hdr: 403` | `output.txt` · FACT [S6] | không |
| S6 (54,3–66,14) | `SameSite: lớp bổ sung` kèm (+) | script nhịp 6 · FACT [S1, S3] | không |
| S6 | `✓ Đặt SameSite rõ ràng` · dòng nhỏ `Đừng giả định trình duyệt nào cũng tự bật` | script nhịp 6 + VO · FACT [S1] | dòng nhỏ NEW (lấy nguyên VO; hedge không ngầm nêu mặc định) |
| S6 | `✗ Dùng GET để đổi trạng thái` | script nhịp 6 ("GET không đổi trạng thái"; ✗ "GET đổi trạng thái") · FACT [S1, S3] | diễn đạt thẻ ✗ khác chút, cùng nghĩa (DERIVED từ VO "Đừng dùng GET để đổi trạng thái") |
| S6 | `Lax: GET điều hướng vẫn gửi cookie` | script nhịp 6 ("Lax vẫn gửi cookie ở GET điều hướng") · FACT [S1, S4] | không (đổi trật tự từ nhẹ; không nêu mặc định/phiên bản/năm) |
| S7 (66,44–71,96) | `Có XSS → biện pháp chống CSRF có thể bị vượt qua` · `XSS ≠ CSRF` · biểu tượng ⚠ (hình) | script nhịp 7 · FACT [S1] | không |
| S8 (72,26–78,66) | `Đừng coi cookie là bằng chứng duy nhất` · `Theo mình: request đổi trạng thái → CSRF token` (thẻ tách riêng; **không** in chữ "OPINION") | script nhịp 8 · FACT [S1, S3] + OPINION (nhãn "Theo mình" trên hình) | không |
| Outro (79,26–83,0) | `Giọng đọc tạo bằng TTS (AI)` · `CSRF` (tiêu đề lặp lại cùng kiểu cắt giấy) | nhãn bắt buộc của series (`style.md`); tiêu đề như S1 | không |
| Dải phụ đề (0–82,06) | văn bản `text` của từng nhịp trong `vo.json` (số giữ "100", "40"); câu outro `Follow kênh và ấn thích để không bỏ lỡ video mới!` | `vo.json` | không |

**Delta khi dựng (motion-producer, 2026-12-07; chữ không đổi so với bảng trên):** (1) `Trình duyệt tự gửi cookie` và các nhãn S2 giữ nguyên chữ; mũi tên `→` vẽ bằng hình (S2 hedge dòng 2 bắt đầu bằng mũi tên đỏ: "Nếu server chỉ tin cookie" / "→ không phân biệt được"); (2) thẻ ✗ S6 giữ nguyên chữ `Dùng GET để đổi trạng thái`, chỉ có ký hiệu ✗ và viền đỏ, KHÔNG gạch ngang (theo m6); (3) S5/S6/S7/S8 các chuỗi có `→` hoặc `≠` vẽ bằng hình cắt giấy (không dùng glyph font); (4) S3 `balance: 100 → 40` dùng mũi tên vẽ và số `40` phóng to; (5) bảng mực đổi (đen `#14161c`, giấy hồng nhạt `#f3d6cc`, đỏ `#d23a22`, vàng chanh `#f0d23a`) vì bảng dự kiến trùng bảng của demo; (6) cú đẩy S3 ×1,10 ở `40`, lia dọc S4 ~40 px, kéo ra outro ×1,55 → 1: phần tràn vùng an toàn chỉ ở các chuyển động máy này; (7) dải credits outro gồm 8 dải ký hiệu hình học, không chữ; (8) chuỗi code do `research/code/onscreen_csrf.py` sinh (m5).

Không có số liệu thật, tên công ty/sản phẩm, CVE, vụ việc, phiên bản trình duyệt, mặc định SameSite hay mã tập trên hình. Chữ ngoài bảng trên không được xuất hiện.

**Điểm để fact-checker chú ý ở delta:** (a) khối code S4 chia hai `if` thay vì `if not token or not …` (tương đương logic; phải chạy `onscreen_csrf.py` kiểm cùng kết quả 403/403/200 và `token=None` không ném `TypeError`); (b) chữ "Nếu" thêm vào thẻ S2 (khớp hedge VO); (c) hàng 2 của thang S5 ("Thiếu Origin → kiểm Referer") không ngầm nói "luôn từ chối khi thiếu một header"; (d) thẻ ✗ S6 và thẻ Lax không ngầm nói "Lax luôn chặn POST" hay nêu mặc định trình duyệt.

## Beats (theo `vo.json`; số liệu giây là mốc nhịp chính xác, "≈" là mốc trong nhịp)

Phụ đề: dải giấy hẹp, **căn giữa x=540** (khác demo: bên trái; xem "Chỗ lệch/điều chỉnh có chủ ý"), ≤ 2 dòng × 30 ký tự, y ≤ 1440, trượt vào từ trái trong ~0,18 s, giữ ≥ 1,8 s. Vùng nội dung x 180–900, y 250–1330 (đáy 1330–1440 dành cho phụ đề). Mọi toạ độ dưới đây là cho tâm cụm = x 540 trừ khi ghi khác.

| Beat | Thời gian | Visual | Chuyển động | Text overlay (biến) | Vị trí (y, x trục 540) | Âm thanh |
|---|---|---|---|---|---|---|
| B1 hook | 0–9,28 (S1, nền kem) | Khung đủ thông tin từ frame 0: khối `trang khác` (giấy sẫm, trơn) phía trên, khối ngân hàng phía dưới, mũi tên đứt nét giữa hai khối, silhouette "trình duyệt" đứng trên mũi tên. Cụm bank đóng nhãn `đã đăng nhập`, chữ `bank.example`, huy hiệu cookie (mù tạt trên nền đen) và thẻ `Ví dụ giả định`. | 0–3,0: tĩnh đủ thông tin, silhouette đứng. ≈3,0–8,0 ("Mở một trang khác… gửi request"): silhouette đi xuống theo mũi tên (2 fps trên "twos"), mũi tên đứt chuyển liền, tờ giấy `request chuyển tiền` trượt tới khối ngân hàng (chỉ tới nơi, **không** hiện kết quả). ≈8,0 ("Lỗi này tên là…"): khối `trang khác` vỡ thành các dải giấy bay lên và ráp thành `CSRF`. Máy cố định. | `bank.example` · `Ví dụ giả định` · `đã đăng nhập` · `trang khác` · `request chuyển tiền` · `CSRF` | Khối `trang khác` y 300–520 (rộng 540, x 270–810); thẻ `request chuyển tiền` y 560–620 (rộng ≤ 520); silhouette y 650–880 (đứng trên trục 540); mũi tên đứt x=540, y 520–940; khối ngân hàng y 940–1230 (x 180–900): thẻ `đã đăng nhập` y 950–1000, `bank.example` y 1040–1130, huy hiệu cookie y 1150–1200 (tâm 540), thẻ `Ví dụ giả định` y 1240–1290 (nghiêng −2°, tâm 540). `CSRF` ráp ở y 330–490, rộng ≤ 560 (tâm 540). | Ngắt nhạc im ~0,3 s đầu rồi bass vào; giấy "shh" khi tờ request trượt; **stab + giấy đập** khi `CSRF` ráp xong (≈8,9); stab thứ hai cắt sang S2 tại 9,58. |
| B2a | 9,58–15,4 (S2, nền đen) | Sơ đồ dọc: khối `Trình duyệt` phía trên, khối `Server` phía dưới, **hai mũi tên song song** cân quanh x=540 (x=400 và x=680), mỗi mũi tên mang một huy hiệu cookie (mù tạt trên nền đen). | Cắt cứng theo stab. ≈10,2: thẻ `Trình duyệt tự gửi cookie` đáp. ≈12,5: hai mũi tên mọc xuống đồng thời, huy hiệu cookie "đi" theo (puppets on twos). ≈14,2: thẻ `từ trang khác` đáp dưới mũi tên phải. | `Trình duyệt` · `Trình duyệt tự gửi cookie` · `từ trang khác` · `Server` | Khối `Trình duyệt` y 290–470 (rộng 500); thẻ y 490–550 (rộng ≤ 700); mũi tên y 560–900; huy hiệu cookie y 740–800 tại x=400, 680; `từ trang khác` y 600–640 dưới tâm x=680 (rộng ≤ 240); khối `Server` y 920–1100 (rộng 500). | Stab cắt; giấy slap cho từng thẻ; click kim loại nhẹ khi cookie "gắn" vào request. |
| B2b | 15,4–19,98 (S2) | Giữ sơ đồ. Khối `Server` hiện `?`; thẻ hedge ngay dưới server. | ≈15,6: `?` bật lên (giấy lật). ≈16,0: thẻ `Nếu server chỉ tin cookie → không phân biệt được` đáp. ≈18,4: nhãn nhánh `request thật` (trái) / `request giả` (phải, viền đỏ + dấu ✗ hình, không chỉ màu) đáp trên hai mũi tên. | `?` · `Nếu server chỉ tin cookie → không phân biệt được` · `request thật` · `request giả` | `?` giữa khối Server (tâm 540, y ≈ 1010); thẻ hedge y 1150–1250 (rộng ≤ 720, 2 dòng 36 px); nhãn y 650–700 (tâm 400 và 680, rộng ≤ 240 mỗi nhãn; khoảng hở giữa ≥ 40). Thẻ `từ trang khác` giữ ở y 600–640. | Giấy "flip" cho `?`; stab ngắn khi nhãn `request giả` đáp. |
| B3 | 20,28–28,28 (S3, nền đỏ) | Thẻ code (giấy kem, chữ đen mono 34 px) + thẻ terminal (giấy đen, chữ kem). Cuối: thẻ ghi chú giả định. | Cắt theo stab ở 20,28 (đỏ toàn nền). Code 5 dòng gõ đáp từng dòng (≈20,6–22,4). ≈24,5 `real: 200`; ≈26,0 `forged: 200` + dấu ✗ (vì request giả vẫn qua) + giấy rung 2 khung; ≈27,0 `balance: 100 → 40` (số `40` to hơn). Thẻ ghi chú đáp ≈22,8 và ở lại. | `Mô phỏng · dữ liệu giả` · 5 dòng code (xem bảng chữ) · `real: 200` · `forged: 200` · `balance: 100 → 40` · ghi chú mô hình | Thẻ `Mô phỏng · dữ liệu giả` y 290–350 (rộng ≈ 560); thẻ code y 400–760 (x 180–900, 5 dòng × 54); thẻ terminal y 820–1090 (3 dòng); ghi chú giả định y 1160–1300 (3 dòng, 30 px, x 180–900). | Stab cắt; gõ phím (foley giấy/máy chữ); slap nhẹ mỗi dòng kết quả; một nốt thấp khi `40`. |
| B4 | 28,58–41,14 (S4, nền kem) | Thẻ tiêu đề `CSRF token: mỗi session một token`, chú thích `session = phiên đăng nhập`; thẻ code 10 dòng: 3 dòng đầu giữ từ S3 (mờ), 5 dòng so token mới (sáng, viền mù tạt), 2 dòng cuối; thẻ terminal 3 dòng. | Cắt theo stab. ≈28,7 tiêu đề đáp. ≈31,0 chú thích đáp. ≈33,6 ("Server so token…") highlight 5 dòng so token (một chuyển động chính). ≈38,0 `forged: 403` (dấu ✗ → giấy từ chối "tem" đáp), ≈38,9 `wrong: 403`, ≈40,2 `real: 200` (✓). | `CSRF token: mỗi session một token` · `session = phiên đăng nhập` · 10 dòng code · `forged: 403` · `wrong: 403` · `real: 200` | Tiêu đề y 290–360 (rộng ≈ 720); chú thích y 370–420 (30 px); thẻ code y 440–1000 (10 dòng × 54, x 180–900); thẻ terminal y 1040–1230 (3 dòng, 34 px). | Stab cắt; giấy tem (card slap) khi `403`; slap mềm hơn cho `200`. |
| B5a | 41,44–47,6 (S5, nền mù tạt) | Thẻ tiêu đề kép (`Lớp bổ sung: kiểm Origin / Referer` + `Nguồn: OWASP`). Thang 3 hàng hiện dần. Thẻ code 3 dòng. | Cắt theo stab. ≈41,6 thẻ tiêu đề + (+). ≈41,9 hàng 1 `Origin`. ≈44,0 hàng 2 `Thiếu Origin → kiểm Referer`. ≈45,4 thẻ code đáp, dòng `return 403` sáng. | `Lớp bổ sung: kiểm Origin / Referer` · `Nguồn: OWASP` · `Origin` · `Thiếu Origin → kiểm Referer` · 3 dòng code | Thẻ tiêu đề y 290–420 (rộng ≤ 720); hàng thang y 450–540, 560–650, 670–760 (mỗi hàng rộng 720, x 180–900); thẻ code y 800–1010. | Stab cắt; slap cho từng hàng; tiếng bút/máy chữ ngắn cho code. |
| B5b | 47,6–54,0 (S5) | Thẻ code trượt ra trái (cắt), thay bằng thẻ terminal 2 dòng; hàng 3 của thang đáp. | ≈47,8 thẻ code trượt khỏi khung, thẻ terminal vào: `forged: 403`. ≈49,0 hàng 3 `Không xác nhận được nguồn → từ chối` đáp (có dấu ✗ hình). ≈51,5 `no hdr: 403`. Hàng 1–2 mờ còn 60%. | `Không xác nhận được nguồn → từ chối` · `forged: 403` · `no hdr: 403` | Hàng 3 y 670–760; thẻ terminal y 800–960 (2 dòng, 34 px). | Slap + tem `403` hai lần; im nhạc nhẹ ở "thiếu header không chứng minh…" để lời rõ. |
| B6 | 54,3–66,14 (S6, nền đen) | Cột 3 thẻ xếp dọc, cân quanh x=540: ✓ đặt SameSite, ✗ dùng GET, thẻ chú thích Lax; thẻ tiêu đề phía trên. | Cắt theo stab. ≈54,5 `SameSite: lớp bổ sung` đáp. ≈57,5 thẻ ✓ đáp (kèm dòng nhỏ). ≈61,3 thẻ ✗ đáp, chữ bị gạch. ≈63,3 thẻ Lax đáp. Một chuyển động mỗi lần; không có mũi tên. | `SameSite: lớp bổ sung` · `✓ Đặt SameSite rõ ràng` · `Đừng giả định trình duyệt nào cũng tự bật` · `✗ Dùng GET để đổi trạng thái` · `Lax: GET điều hướng vẫn gửi cookie` | Tiêu đề y 290–360 (rộng ≤ 640); thẻ ✓ y 420–640 (x 180–900); thẻ ✗ y 700–880; thẻ Lax y 940–1130. Ký hiệu ✓/✗ ở cạnh trái trong thẻ (cụm cân vì thẻ rộng 720 đối xứng). | Stab cắt; vibraphone thưa; slap cho từng thẻ. |
| B7 | 66,44–71,96 (S7, nền đỏ) | Tam giác ⚠ cắt giấy, thẻ cảnh báo, hai nhãn `XSS` `≠` `CSRF`. | Cắt theo stab. ≈66,6 tam giác đáp, thẻ chữ đáp. ≈70,9 ("Đó là lỗi khác") thẻ `XSS ≠ CSRF` đáp. Không giải thích XSS. | `Có XSS → biện pháp chống CSRF có thể bị vượt qua` · `XSS ≠ CSRF` | Tam giác y 330–560 (tâm 540); thẻ cảnh báo y 620–860 (x 180–900, 3 dòng 44 px); thẻ `XSS ≠ CSRF` y 920–1010 (rộng ≤ 480). | Stab cắt; nốt cảnh báo ngắn ở tam giác. |
| B8 | 72,26–78,66 (S8, nền kem) | Hai huy hiệu cân đối (cookie mù tạt bên trái trục, huy hiệu token kem-viền-đen bên phải, đối xứng quanh 540), thẻ chốt, thẻ "Theo mình". | Cắt theo stab. ≈72,4 thẻ chốt đáp. ≈75,1 thẻ `Theo mình…` đáp, tách dưới. | `Đừng coi cookie là bằng chứng duy nhất` · `Theo mình: request đổi trạng thái → CSRF token` | Huy hiệu y 300–380 (tâm x 480 và 600, mỗi cái ≤ 80 px); thẻ chốt y 440–720 (x 180–900, 3 dòng 56 px); thẻ `Theo mình` y 800–960 (x 180–900, 2 dòng 44 px, viền khác để tách sự thật và ý kiến). | Stab cắt; kết bằng chord lớn + một nốt "button" ở ≈78,2. |
| B9 outro | 79,26–83,0 (nền đen) | Một lần kéo ra (pull-out) trong ≈0,9 s đầu cho thấy 8 địa điểm là các dòng của một trang credits (chỉ hình, không thêm chữ mới); dừng ở thẻ `CSRF` + nhãn TTS. | Pull-out camera trên 1 chuyển động; sau đó tĩnh đến 83,0. | `CSRF` · `Giọng đọc tạo bằng TTS (AI)` · phụ đề outro | Tiêu đề `CSRF` y 760–980 (tâm 540); nhãn TTS y 1180–1240 (≥ 30 px, tâm 540); phụ đề y ≤ 1440. | Stab cuối; nhạc về nền rồi fade; mix theo `mix.py`. |

## Sơ đồ kỹ thuật cần dựng

Thứ tự đúng: hai request **cùng mang cookie**; "request giả" khác request thật ở chỗ nó do trang khác kích hoạt; server chỉ tin cookie thì không phân biệt được.

```mermaid
flowchart TB
  B["Trình duyệt<br/>(tự gửi cookie)"]
  P["trang khác"] -. "kích hoạt" .-> B
  B -- "request thật + cookie" --> S["Server<br/>(?)"]
  B -- "request giả + cookie" --> S
```

Phòng thủ (S4–S5), thứ tự cuối cùng trong mô phỏng `demo.py`:

```mermaid
flowchart LR
  R["request"] --> C{"cookie hợp lệ?"}
  C -- không --> X401["401"]
  C -- có --> T{"token khớp?"}
  T -- không --> X403["403 (forged, wrong)"]
  T -- có --> OK["200 (real)"]
```

```text
S2 (1080x1920, tâm x=540)
y290  [   Trình duyệt   ] x 290-790
y490  [Trình duyệt tự gửi cookie]
y560      |(400)               |(680)
y600      |                [từ trang khác]
y650  [request thật]       [request giả]
y740     (cookie)            (cookie)
y920  [        Server  ?       ] x 290-790
y1150 [Nếu server chỉ tin cookie → không phân biệt được]
y1350+ phụ đề (≤ 2 dòng x 30 ký tự), y ≤ 1440
```

## Code

Cụm chính trong S3–S5 là code rút gọn từ `research/code/demo.py` (Python 3.9.6, ASCII, mỗi dòng ≤ 27 ký tự, đã kiểm đếm tay; `onscreen_csrf.py` phải assert lại). Chuỗi ASCII không dấu giữ nguyên như trong `demo.py` (`DUNG`, `SAI`, `Lop bo sung`).

S3 (đúng script):
```text
# SAI: chi tin cookie
s = SESSIONS.get(cookie)
if s is None: return 401
balance -= amount
return 200
```

S4 (đổi so với script m3: chia điều kiện cho ≤ 27 ký tự; hai `if` trả cùng 403 nên tương đương `if not token or not hmac.compare_digest(...)` ở `demo.py` dòng 38):
```text
# DUNG: them CSRF token
s = SESSIONS.get(cookie)
if s is None: return 401
if not token:
    return 403
if not hmac.compare_digest(
    token, s["csrf"]):
    return 403
balance -= amount
return 200
```
Dòng dài nhất: `if not hmac.compare_digest(` = 27 ký tự. Trên hình ghi chú nhỏ (30 px, cạnh thẻ code S4, kèm chữ "rút gọn") **không** thêm; thay vào đó fact-check delta xác nhận chia dòng giữ nguyên nghĩa (xem "Điểm để fact-checker chú ý"). Nếu delta không duyệt: dùng nhãn `rút gọn` trên thẻ và trích đúng dòng từ `demo.py` (ảnh chụp) với font nhỏ hơn 34 px (đã nằm ngoài quy tắc code 34 px; cần chủ kênh duyệt).

S5 (đúng script, 27 ký tự dòng giữa):
```text
# Lop bo sung: Origin
if req.get("origin") != OK:
    return 403
```

Kết quả (từ `output.txt`): `cookie_only real: 200`, `forged: 200`, `balance (100-10-50): 40`; `token forged: 403`, `wrong: 403`, `real: 200`, `balance (100-10): 90` (S4 **không** hiện `90`); `origin forged: 403`, `no hdr: 403`.

## Chỗ lệch/điều chỉnh có chủ ý (ghi theo CLAUDE.md luật 10)

- **Dải phụ đề căn giữa x=540**, không đặt bên trái như STYLE spy-titles §4; chữ của dải căn giữa trong dải, dải rộng ≤ 720 (x 180–900). Chỉ điều chỉnh vị trí/đối xứng, giữ nguyên chất liệu giấy cắt, vát đầu và hiệu ứng trượt vào.
- Mọi cụm chính (khối, thẻ, tiêu đề, huy hiệu) căn x=540 **theo nét mực** (đo `actualBoundingBox`); các cặp (hai mũi tên S2, hai huy hiệu S8) đối xứng quanh 540 ngay cả khi mới có một phần tử. Thẻ nghiêng ±2° quay quanh tâm của chính thẻ (tâm vẫn 540).
- Dòng code căn trái **trong thẻ**, thẻ căn tâm 540 (ngữ pháp terminal; như SEC-01).
- Silhouette nhìn nghiêng nhưng đứng trên trục 540 (S1), không dịch sang phải. Ngoài thang cận cảnh: pull-out outro và các chuyển cảnh được phép tràn vùng an toàn, không có chữ cần đọc bị che.
- Không có cận cảnh trước khi thông tin hiện trọn ít nhất một lần (quy tắc 1 của người dùng). Không chip mã tập.
- Nhãn ≥ 30 px; code 34 px; phụ đề ~44 px (League Spartan 600) hoặc 40 px nếu khung 720 buộc; các cỡ dưới `docs/04` là mục đã mở chờ chủ kênh (ghi ở `production-lemo.md`).

## Metadata đăng bài (nháp)

> Nháp cho `publisher-prep`. Chỉ hứa điều video có; không số liệu/vụ việc/CVE; bám script v1.1 đã fact-check; không chép payload (video không có). Không đưa mã tập vào caption. Không tự đặt hashtag kênh.

- **Tiêu đề:** CSRF là gì? Bị lợi dụng khi đang đăng nhập
- **Mô tả (2–4 dòng):**
  - Ví dụ giả định: đang đăng nhập `bank.example`, trình duyệt có thể bị lừa gửi request tới ngân hàng. Lỗi này tên là CSRF.
  - Mô phỏng bằng Python trên dữ liệu giả: nếu server chỉ tin cookie thì không phân biệt được request thật và request giả.
  - Cách phòng phổ biến nhất là CSRF token; kiểm Origin/Referer và SameSite là lớp bổ sung; không dùng GET để đổi trạng thái. Theo mình, request nào đổi trạng thái cũng nên có CSRF token.
  - Nguồn: OWASP CSRF Prevention Cheat Sheet (S1), MDN CSRF (S3).
  - **Chân mô tả bắt buộc (nguyên văn như SEC-01):** `Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).`
- **Hashtag (5–8, không dấu, chữ thường; `#Shorts` chỉ YouTube):** `#csrf #baomat #websecurity #python #laptrinh` (+ `#Shorts` trên YouTube)
- **Bám fact-check khi viết caption:** không viết "luôn", "duy nhất", "chống mọi CSRF"; SameSite và Origin/Referer chỉ là lớp bổ sung; không nêu mặc định/phiên bản trình duyệt; có nhắc XSS có thể vượt qua biện pháp chống CSRF (S1); `bank.example` luôn kèm "ví dụ giả định".
- **Ảnh bìa gợi ý:** khung B1 ở ≈ 8,9 s (đủ `bank.example`, `Ví dụ giả định`, `CSRF`) hoặc 0–3 s; không dùng khung outro.
- **Danh sách nghe (để publisher-prep ghi, `vo.json` + `pronunciation.tsv` còn `ear?`):** `bank.example` (nhịp 1, ASR đọc ra "example bank"), `OWASP` (nhịp 5, ASR nghe "ov cap isv"), `Referer` (nhịp 5), `SameSite` (nhịp 6, ba lần, ASR nghe "samesize"), `lax` (nhịp 6, ASR nghe "lux"), `GET` (nhịp 6, hai lần), `CSRF` (nhịp 8, ASR nghe "csg app" dù nhịp 1 PASS), và cặp `chuyển`/`truyền` (nhịp 1, ASR).

## Ghi chú cho motion-producer

1. **Trước hết:** (a) kiểm `grep` style `spy-titles` đã dùng ở tập nào chưa (xem phần công cụ); (b) kiểm phủ glyph tiếng Việt của League Gothic; (c) đọc STYLE.md §11 và DEMO.md SAU treatment rồi chốt "khác demo ≥ 4/6".
2. `align.py` (từ ALG-01) để có `words.json`; thay mọi mốc "≈" bằng mốc từ thật. Mốc quan trọng cần canh từ: `CSRF` (nhịp 1, ≈8,0–9,0), "cookie" lần đầu (nhịp 2), "100 còn 40" (nhịp 3, TTS đọc `một trăm còn bốn mươi`), "Origin"/"Referer" (nhịp 5), "SameSite"/"GET"/"Lax" (nhịp 6).
3. `prepare.py`: phụ đề ≤ 2 dòng × 30 ký tự, mỗi cụm ≥ 1,5 s (mục tiêu 1,8 s), `GLUE` các cụm cố định: "bank.example", "CSRF token", "SameSite", "GET", "Origin / Referer"; chuẩn hoá NFC, tách bằng `split(' ')` (không `split()`).
4. **`research/code/onscreen_csrf.py` (tập này chưa có):** chạy hai khối code trên hình (S3, S4 chia điều kiện, S5) thành hàm, assert `real=200`, `forged=200` ở bản cookie-only, `forged/wrong=403`, `real=200` ở bản token (kể cả `token=None` không ném `TypeError`), `forged=403` và thiếu Origin `=403` ở bản Origin; assert độ dài mọi dòng ≤ 27; sinh chuỗi kết quả trên hình. Sau đó mới `delta fact-check` (xem bảng "Chữ trên màn hình").
5. Không dựng trang tấn công, không form/URL tấn công, không hiện `other.example`. Khối `trang khác` là hình khối trơn có chữ, không giả trình duyệt thật. Tờ giấy `request chuyển tiền` chỉ tới ngân hàng ở S1, không hiện kết quả thành công (S1 chỉ nói "gửi request").
6. Dấu ✗ ở `forged: 200` (S3) thể hiện "sai: vẫn chấp nhận", ✓/✗ ở S4/S6 vẽ bằng cắt giấy; không dựa vào màu (SEC dùng đỏ làm hot).
7. Đo tâm trên mp4 xuất ra (không chỉ trên canvas): tiêu đề, thẻ, hai mũi tên S2, hai huy hiệu S8, dải phụ đề, outro; sai số ≤ 1 px. Xem frame render: hook (0 s), mỗi nhịp (B1–B8, B5a/b, B2a/b), outro.
8. Mix: nhạc ≈ 14 dB dưới lời; stab đặt sớm ~8 ms; không có khoảng lặng thêm; −14 LUFS, true peak ≤ −1,5 dBTP sau AAC (dùng `LOUDNORM_TP`).
9. `build.sh` một lệnh; xuất `exports/sec03-csrf-bi-loi-dung-khi-dang-nhap.vi.mp4`, `subtitles_vi.srt` (có outro), `poster.jpg`. `assets/LICENSES.md`: League Gothic/League Spartan/JetBrains Mono (OFL), nhạc/foley CC0 (kèm nguồn). Không commit file render nặng.
10. Phát hiện vấn đề nội dung kỹ thuật khi dựng thì ghi chú và báo quay về fact-check; không tự sửa script.
