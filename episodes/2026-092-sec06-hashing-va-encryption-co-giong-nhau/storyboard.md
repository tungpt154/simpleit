# Storyboard — SEC-06 Hashing và Encryption có giống nhau? (glass-product, 1080×1920, 24 fps)

- **Công cụ chính:** lemo-opuscar, style `glass-product` (Glass Product Render) — lý do chọn và lý do khác các style trước: mục "Chọn style" bên dưới.
- **Block/component tái sử dụng:** không dùng Remotion/Hyperframes. Engine chép từ `~/lemo-opuscar/styles/glass-product/demo/` (`studio.js`, `product.js`, `main.js`, `story.js`, `music/score.py`, `mix.py`), khổ 1080×1920. Cấu trúc tập theo `series/tech-shorts/production-lemo.md` (`align.py` → `prepare.py` → `TREATMENT.md` → `film.js` → `mix.py` → `build.sh`).
- **Nhạc / SFX:** điện tử tối giản (xem mục Âm thanh). Nhạc và foley do `video/mix.py` tự tổng hợp bằng numpy (không dùng sample ngoài, không tải về); xem `assets/LICENSES.md`.
- **Giọng đọc:** VieNeu v3 Turbo, Hải Đăng; mốc theo `assets/audio/vo.vi/vo.json` (lời đọc hết 81,25 s, outro 81,85–84,65 s, tổng 84,65 s; DUR dự kiến ≈ 86 s gồm đuôi nhạc). Có nhãn "Giọng đọc tạo bằng TTS (AI)" ở cảnh cuối.
- **Tái sử dụng đa ngôn ngữ:** mọi chữ là biến (`strings.vi.json`, key ghi ở bảng dưới); không bake chữ vào ảnh/shader. Chuỗi code, digest, token rút gọn, `aGVsbG8=` và chỉ số ô khớp 63/64 tính bằng code ở `research/code/onscreen_sec06.py` (có assert, chạy lại demo, không gõ tay). Hiện chỉ làm bản vi.

## Chọn style (ghi lý do)

**Chọn `glass-product`.** Lý do hợp nội dung: tập có hai "vật" so sánh, và điều quan trọng nhất là cái không nhìn thấy bên trong và có đường quay lại hay không. Glass-product có sẵn ngôn ngữ cho đúng điều đó:
- **Cấu trúc "line-up"** (STYLE §11): hai vật cạnh nhau, so sánh bằng cái gì phát sáng bên trong và ánh sáng đi đường nào. Hợp "X khác Y".
- **Hash = khối thuỷ tinh đặc, kín, không có cửa và không có lỗ khoá** (ánh sáng đi vào, đi ra thành 64 ô, không có đường lui). **Encryption = hộp thuỷ tinh mờ (frosted) có khe cắm key**; cắm đúng key thì hộp trong lại (move "Frost to clear"), cắm sai key thì vẫn mờ. **Base64 = tấm kính trong suốt hoàn toàn** (nhìn xuyên được = không giữ bí mật). Ba vật phân biệt bằng chất liệu, không bằng màu, nên không phụ thuộc màu để hiểu.
- Move "Light that travels inside": dữ liệu `hello` là một xung sáng (comet pulse) đi qua vật.

**Chỗ không hợp hoàn toàn (ghi để producer biết):** STYLE.md nói "không phải slide keynote, không phải HUD"; tập cần code và nhãn đọc được. Giải pháp: code và chữ nằm trên **tấm kính mờ nổi (frosted slab)**, cùng chất liệu với thanh phụ đề của style (nền là khung hình thật làm mờ, viền sáng mảnh), nhỏ và luôn đi kèm vật 3D đang chuyển động ở khung. Nếu khi viết TREATMENT thấy tấm code lấn át vật (vật chiếm < 30% diện tích khung ở các nhịp 2c, 5), thu gọn tấm code còn các dòng đang nói (giữ glass-product); chỉ đổi style nếu vẫn không đạt, và khi đó phải chọn style chưa dùng ở SEC-01..05 (`halftone-dossier` đã dùng ở SEC-02 nên không quay lại).

**Khác các style trước:** khác SEC-02 (`halftone-dossier`), SEC-03 (`spy-titles`), SEC-04 (`briefing-board`), SEC-05 (`visual-investigation`), SEC-01 (`ascii-crt`), ALG-01 (`dark-keynote`) và ba style gốc `living-screencast`/`dark-keynote`/`game-show`; glass-product là dựng 3D vật liệu thuỷ tinh/ánh sáng, không giống nhóm nào ở trên. **Cần xác nhận:** tôi không mở được danh sách đầy đủ các tập 061–091 (brief ALG-20 mà brief ghi là nơi liệt kê), nên chưa đối chiếu được với mọi tập ALG/SYS/SWE/IT/AI/EXP; người dựng kiểm `grep -ril glass-product episodes/*/video/TREATMENT.md episodes/*/brief.md` trước khi viết TREATMENT, nếu trùng thì đổi style và ghi lý do.

**Màu nhấn (theo STYLE §3):** thế giới trung tính (đen, xám, trắng của dải sáng, màu kim loại). Một họ màu dành cho ánh sáng: **xanh băng → tím nhạt** (xung `hello` trôi hue theo tuổi xung; chỉ xuất hiện ở xung, vòng caustic, đường tán sắc trên UI). Không dùng đỏ/xanh lá để chỉ đúng/sai: đúng/sai thể hiện bằng ký hiệu ✓/✗ và chữ. Mọi nhãn chữ dùng trắng gần như thuần.

## Chữ trên màn hình (liệt kê MỌI chữ/số hiện trên hình; fact-checker kiểm bảng này)

Nguồn code/kết quả: `research/code/demo.py` + `output.txt` (Python 3.9.6, cryptography 50.0.1). Cột **Δ** = "script" (chữ nằm sẵn trong cột On-screen của `script.vi.md` v1.1, đã qua fact-check) hoặc **MỚI** (do storyboard thêm; cần delta fact-check). Mọi dòng code ≤ 27 ký tự. `hello`/`hellp` là chuỗi giả; không PII, không tên công ty, không CVE.

| Cảnh (giây theo vo.json) | Key | Chữ / số hiện trên hình | Nhãn | Nguồn | Δ |
|---|---|---|---|---|---|
| Mọi cảnh 0–84,65 | `sub` | phụ đề = đúng văn bản VO từng nhịp (số bằng chữ số: SHA-256, 5 byte, 1 triệu byte, 64 ký tự hex, 63 trên 64, RFC 4648; "hellp" viết chữ) và câu outro | FACT (theo VO đã duyệt) | `vo.json`, script v1.1 | script |
| S1 hook (0–6,06) | `kicker` | `Demo · Python 3` | FACT | S10 | script (flag "MỚI" ở fact-check: nhãn do storyboard thêm; không ghi số phiên bản) |
| S1 | `title` | `Hashing và Encryption` / `có giống nhau?` | tiêu đề tập (câu hỏi, nội dung trả lời) | — | MỚI (chỉ là tiêu đề) |
| S1 | `card_hash` · `card_enc` | `hash` · `encryption` (đầu thẻ) | FACT | S1, S2 | MỚI (tên) |
| S1 | `hello` | `"hello"` (đầu vào của cả hai thẻ) | FACT | S10 | script |
| S1 | `digest_short` | `2cf24dba5fb0...` | FACT (rút gọn) | S10 (`output.txt`) | script |
| S1 | `token_short` | `gAAAA...` | FACT (rút gọn) | S10, S9 | script |
| S1 | `trunc_note` | `đã rút gọn` (nhãn nhỏ trên mỗi thẻ) | FACT | S10 | script |
| S1 (từ ≈4,3) | `hash_no_back` · `enc_back` | `✗ không giải ngược` (thẻ hash) · `✓ giải mã bằng key` (thẻ encryption) | FACT | S1, S6, S8 · S2, S9, S10 | MỚI |
| S2a (6,06–12,4) | `lbl_sha` | `SHA-256` | FACT | S6, S3 | MỚI |
| S2a | `size_rows` | `5 byte → 64 hex` · `1.000.000 byte → 64 hex` | FACT | S10, S3, S6 | script |
| S2b (12,4–14,9) | `hello` | `hello` (nhãn nhỏ dưới viên vào, hai lần) | FACT | S10 | MỚI |
| S2c (14,9–18,38) | `code_hash` | `import hashlib` · `h = hashlib.sha256` · `h(b"hello").hexdigest()` · `# 2cf24dba5fb0...` · `h(b"hellp").hexdigest()` · `# fdd7585e08c4...` | FACT (code chạy được, digest rút gọn) | S10, S3 | script |
| S2c | `lbl_pair` | `hello` · `hellp` (trên hai lưới ô) | FACT | S10 | MỚI |
| S2c | `diff_63` | `63/64 ký tự khác` | FACT (ví dụ) | S10 | script |
| S2c | `diff_note` | `Kết quả của ví dụ này, không phải quy luật` | hedge của ví dụ | S10 | script (nhãn đã nêu ở cột Visual) |
| S3a (18,68–23,7) | `no_reverse` | `Không có phép giải ngược` | FACT | S6, S8 | script |
| S3a | `hello` · `digest_short` | `"hello"` · `2cf24dba5fb0...` (đầu vào/đầu ra của sơ đồ) | FACT | S10 | script |
| S3b (20,3–23,7) | `infeasible` | `Không khả thi về mặt tính toán (NIST)` | FACT | S1, S6 | script |
| S3b | `src_nist` | `Nguồn: NIST, FIPS 180-4` | FACT | S6 (S1) | script (tách dòng nguồn theo m1) |
| S3c (23,7–26,9) | `common_way` | `Cách thường gặp` | FACT (hedge "thường gặp") | S8, S3 | MỚI |
| S3c | `guess_chain` | `đoán thử` → `hash` → `so khớp` (ba thẻ nối nhau) | FACT | S8, S3 | script (chia 3 thẻ của "Đoán thử → hash → so khớp") |
| S3c | `src_owasp_guess` | `Nguồn: OWASP (đoán thử)` | FACT | S8 | script |
| S3d (26,9–33,0) | `pure_hash` | `Hash thuần: phát hiện thay đổi, không chống giả mạo` | FACT (vế đầu, S6) + ASSUMPTION (vế sau, suy ra từ định nghĩa) | S6 | script |
| S3d | `lbl_file` · `lbl_hash` | `file` · `hash` (hai thẻ) | FACT (tên) | S6 | MỚI |
| S3d | `res_ok` · `res_bad` | `OK` · `✗` (kết quả so khớp) | `OK`: ASSUMPTION (minh hoạ suy luận từ định nghĩa hash không khoá); `✗`: FACT (đổi dữ liệu → hash khác, S6) | S6 | `OK` script; `✗` MỚI |
| S3d | `cap_detect` · `cap_bypass` | `phát hiện thay đổi` (lúc sửa file, hash cũ) · `qua mặt được` (lúc sửa cả file lẫn hash) | `phát hiện thay đổi`: FACT; `qua mặt được`: ASSUMPTION (suy ra từ định nghĩa) | S6 | MỚI |
| S3d | `forge_note` | `Phần giả mạo: suy ra từ định nghĩa` | ASSUMPTION (nhãn bắt buộc, không gắn nguồn NIST) | — | script |
| S4 (33,23–42,59) | `warn_sha` | `⚠` + `SHA-256 ở đây: chỉ minh hoạ hash` | FACT | S3, S8 | script |
| S4 | `pw_slow` | `Mật khẩu: hàm băm chậm + salt` | FACT | S3, S8 | script |
| S4 | `src_py` | `Nguồn: Python hashlib docs` | FACT | S3 | script |
| S5a (42,89–46,9) | `pip` · `third_party` | `pip install cryptography` · `thư viện bên thứ ba` | FACT | S9, S10 | script |
| S5b–e (46,9–56,25) | `code_fernet` | `from cryptography import (` / `    fernet)` · `k = (fernet.Fernet` / `     .generate_key())` · `f = fernet.Fernet(k)` · `t = f.encrypt(b"hello")` · `f.decrypt(t)  # b'hello'` | FACT (chạy được; `import (...)` ngoặc tròn là cách chia dòng của dòng 31 ký tự) | S10, S9 | script; **cần chạy lại đúng đoạn đã chia dòng** |
| S5b | `token_short` · `token_note` | `gAAAA...` · `token rút gọn: gAAAA...` | FACT (rút gọn) | S10, S9 | script |
| S5c | `lbl_right_key` · `out_plain` | `đúng key` · `b'hello'` | FACT | S9, S10 | MỚI (nhãn); `b'hello'` script |
| S5d | `lbl_wrong_key` · `out_invalid` | `sai key` · `InvalidToken` (kèm `✗`) | FACT | S9, S10 | MỚI (nhãn); `InvalidToken` script |
| S5e | `two_tokens` · `cap_two` | `gAAAA...` ×2 cạnh nhau với `≠` giữa · `encrypt 2 lần → 2 token khác nhau` | FACT (hai token khác nhau; phần hiển thị rút gọn nên hai chuỗi trông giống nhau, đã kèm `token rút gọn`) | S10 | `gAAAA...` script; `≠` và caption MỚI |
| S6 (56,55–67,11) | `b64_pair` | `hello` ↔ `aGVsbG8=` | FACT | S10 (`output.txt`) | script |
| S6c | `no_key` | `Không cần key` | FACT | S10 | script |
| S6d | `b64_enc` · `enc_neq` | `Base64 = encoding` · `encoding ≠ encryption` | FACT | S5 (abstract, §12) | script |
| S6b | `src_rfc` | `Nguồn: RFC 4648 §12` | FACT | S5 | script |
| S7a (67,41–72,7) | `col_enc` · `key_apart` | `Cần lấy lại → encryption` · `Nên cất key tách khỏi dữ liệu` | FACT ("nên" đúng mức S4) | S8 · S4 | script |
| S7b (72,7–74,4) | `col_hash` | `Chỉ cần kiểm tra khớp → hash` | FACT | S8, S6, S10 | script |
| S7c (74,4–78,2) | `pw_rule` · `src_owasp` | `Mật khẩu: không dùng encryption đảo ngược; dùng hash chậm + salt` · `Nguồn: OWASP` | FACT | S4, S3, S8 | script |
| S7d (78,2–81,25) | `opinion` | `Theo mình: có cần lấy lại bản gốc không?` | **OPINION** (tách riêng khỏi phần sự thật; slab có viền đứt nét + từ "Theo mình" nên không chỉ dựa vào màu) | — | script |
| Outro (81,85–86) | `tts_label` | `Giọng đọc tạo bằng TTS (AI)` | nhãn bắt buộc của series | `style.md` | series |

**Chữ MỚI cần delta fact-check:** `title`, `card_hash`/`card_enc`, `hash_no_back`/`enc_back`, `lbl_sha`, `hello` (nhãn S2b), `lbl_pair`, `common_way`, `lbl_file`/`lbl_hash`, `res_bad` (`✗`), `cap_detect`/`cap_bypass`, `lbl_right_key`/`lbl_wrong_key`, `≠` và caption của S5e. Mọi dòng MỚI có nguồn ở cột Nguồn; hai dòng **ASSUMPTION** (`OK`, `qua mặt được`, cùng `forge_note`) phải giữ nhãn "suy ra từ định nghĩa" trên hình. Đoạn code S5 chia dòng (`from cryptography import (` / `    fernet)`) là dạng tương đương của dòng 31 ký tự; fact-checker/producer chạy lại đúng văn bản trên hình. Không có số liệu mới ngoài `5`, `1.000.000`, `64`, `63/64`, `4648`, `2`.

Không có chữ ngoài bảng trên. Không có token/key/digest đầy đủ trên hình (digest và token đều rút gọn, key không hiện).

## Bố cục chung (1080×1920, trục x=540)

- Khung nội dung **x=180–900, y=250–1470**; tấm kính nội dung đặt trong **y=290–1290**; phụ đề là tấm kính mờ căn tâm x=540, rộng ≤ 720 (180–900), ≤ 2 dòng × 30 ký tự, **y=1330–1440** (đáy ≤ 1440). Cụm chính, tấm kính, tiêu đề, phụ đề, outro cùng trục x=540. Đo bằng tâm nét mực (`actualBoundingBox`) cùng `letterSpacing` lúc vẽ; hai cụm đối xứng phải đối xứng quanh 540 ngay cả khi mới có một thẻ.
- Cỡ chữ: tiêu đề 64 px (weight 200, tracking rộng; nếu "Hashing và Encryption" đo > 720 px thì xuống 3 dòng, không thu nhỏ chữ); nội dung 36–40 px Inter Tight weight 300–400; code 34 px JetBrains Mono (tắt ligature, `letterSpacing` ≠ 0, ~27 ký tự/dòng); nhãn nhỏ ≥ 30 px; phụ đề 40 px.
- Vật 3D (khối hash, hộp encryption, tấm Base64, key) **luôn nằm trọn khung**, không cắt mép. Camera luôn trôi (xoay/đẩy chậm) nhưng **ngắm vào tâm cụm** và bù tâm nét mực mỗi khung nên vật chính chiếu về x=540; chữ nằm ở lớp 2D phủ lên, không trôi theo camera.
- Mỗi nhịp tối đa **một chuyển động chính** và ≤ 4 phần tử chữ cùng lúc; nhịp đông được tách thành các nhịp con bên dưới, phần tử cũ ra trước khi phần tử mới vào.
- **Mở đầu hiện đủ thông tin:** frame 0 thấy trọn hai thẻ (cả hai mép), `"hello"`, hai kết quả, `đã rút gọn`. Không cận cảnh cắt chữ. Cận cảnh chỉ sau khi thông tin đã hiện trọn ít nhất một lần.

## Beats (mốc theo `vo.json`; mốc nhịp con là ước lượng theo tỉ lệ ký tự, chốt lại bằng `align.py` → `words.json` và bảng `A` của `prepare.py`)

Phần tử và vùng y (để không chồng nhau) ghi ở cột Vị trí; mọi tâm x=540 trừ chỗ ghi khác.

| Beat | Thời gian | Visual | Chuyển động | Text overlay (key) | Vị trí | Âm thanh |
|---|---|---|---|---|---|---|
| **B1** hook | 0,00–6,06 (VO 0–5,76) | Hai thẻ kính xếp dọc, mỗi thẻ có một vật 3D nhỏ bên trái và chữ bên phải: thẻ **hash** (khối đặc kín, không cửa) và thẻ **encryption** (hộp mờ có khe key). Cả hai nhận `"hello"`, ra kết quả rút gọn. Từ frame 0 mọi chữ đã hiện. | Dải sáng quét ngang qua cả hai thẻ (0,3–1,5). Xung sáng xanh băng đi vào khối hash, ra thành `2cf24dba5fb0...`; vào hộp, ra `gAAAA...` (≈1,8–3,6). ≈4,3 s ("chỉ một trong hai"): xung ở thẻ encryption đi ngược về thành `"hello"`, thẻ hash có mũi tên ngược bị gạch; hiện `✗`/`✓`. Camera đẩy vào rất chậm (≤ 3%). | `kicker`, `title`, `card_hash`, `card_enc`, `hello`, `digest_short`, `token_short`, `trunc_note`, `hash_no_back`, `enc_back`, `sub` | kicker y 262–292; title y 310–454 (2 dòng); thẻ A y 490–860; thẻ B y 890–1260; mỗi thẻ: nhãn đầu thẻ y+22, vật x≈250–450 (200 rộng), chữ `"hello"`/`↓`/kết quả x≈490–830 (nhóm vật + chữ căn tâm 540 theo bounding box); `✗`/`✓` dưới kết quả; phụ đề 1330–1440 | Mở bằng một nốt thuỷ tinh dài (đã có ở 0,0), tiếng quét kính theo dải sáng; tick nhẹ khi xung đi vào/ra; một "ding" kính cao lúc `✓`; thump khô, ngắn, không âm vang lúc `✗` |
| **B2a** | 6,06–12,4 | Cắt qua đen (dải sáng quét ngang, 5,9–6,3). Khối hash đặt giữa; trái: viên nhỏ (5 byte) rồi thanh dài (1.000.000 byte); phải: lưới 8×8 = 64 ô (mỗi ô một ký tự hex, ô trừu tượng, không phải chữ đọc được). | Viên nhỏ vào ≈9,0, thanh dài vào ≈10,7 (cùng tốc độ, thanh lâu hơn một chút); mỗi lần lưới 64 ô sáng đủ. Camera 3/4 trôi chậm. | `lbl_sha`, `size_rows`, `sub` | nhãn `SHA-256` y 300–335; nhóm trái (180–360) – khối (400–680) – lưới (720–900) y 360–800, đối xứng 540; tấm hai dòng `5 byte → 64 hex` / `1.000.000 byte → 64 hex` y 860–1010 | whoosh kính; ding nhỏ mỗi lần lưới đầy; thanh dài có tiếng "rải" ngắn |
| **B2b** | 12,4–14,9 | Cùng khối, cùng viên `hello` đi vào hai lần liên tiếp; hai lần ra đúng cùng hình lưới. | Hai xung lặp, lưới sáng giống hệt (cùng thứ tự ô). | `hello` (nhãn nhỏ dưới viên), `sub`; tấm `size_rows` rút ra | như B2a; nhãn `hello` y 820–850 dưới viên | hai tick giống hệt nhau (cùng mẫu) |
| **B2c** | 14,9–18,38 | Khối hash lùi ra nền (mờ); phía trên hiện tấm code 6 dòng; dưới code là hai lưới 8×8: `hello` và `hellp`. 63 ô lệch sáng, **ô thứ 46 (chỉ số 45, hàng 6 cột 6 tính từ 1) khớp** vẽ rỗng có vòng, chỉ số tính bằng code (`onscreen_sec06.py`, assert 63). | Dòng `h(b"hello")...` rồi `h(b"hellp")...` highlight lần lượt (≈15,2 và ≈16,3); lưới hellp bật hai lần chớp ≈17,0; hạ `63/64` ≈17,5. | `code_hash`, `lbl_pair`, `diff_63`, `diff_note`, `sub` | code y 290–640, rộng 720 (180–900) căn trái trong khối, khối căn tâm 540; nhãn `hello`/`hellp` y 665–695 (x≈362 và x≈718); hai lưới y 700–925, x 250–474 và 606–830; `63/64 ký tự khác` y 960–1010; `diff_note` (30 px) y 1030–1070 | tick từng dòng; hai nốt kính khác nhau khi lưới đổi; ding khi hiện `63/64` |
| **B3a** | 18,68–20,3 | Sơ đồ dọc: viên `hello` → khối hash → digest. Hai làn mũi tên đối xứng quanh 540: trái đi xuống (sáng), phải đi ngược lên bị gạch ✗ (không dựa vào màu). | Xung đi xuống; làn ngược chỉ là đường kính mờ, khi xung thử đi lên thì tắt giữa chừng. | `hello`, `digest_short`, `no_reverse`, `sub` | `"hello"` y 300–350; khối y 400–700 (tâm 540); digest y 740–790; làn mũi tên x≈440 và x≈640 y 400–700; `no_reverse` y 850–900 | nhạc và foley về 0 trong khoảnh khắc xung ngược tắt (≈19,6–20,3), chỉ còn lời đọc và một thump khô |
| **B3b** | 20,3–23,7 | Giữ sơ đồ. | Khối hash tối lại một chút; không thêm chuyển động chính (chỉ chữ vào). | `infeasible`, `src_nist` (cộng phần tử còn lại của B3a) | `infeasible` y 920–1000 (2 dòng); `src_nist` y 1030–1065 | nhạc quay lại rất nhỏ, tick lưới đều |
| **B3c** | 23,7–26,9 | Sơ đồ hết; chuỗi ba thẻ kính ngang nối bằng mũi tên: `đoán thử` → `hash` → `so khớp`; thẻ giữa là khối hash thu nhỏ. Nhiều viên ứng viên rơi vào chuỗi rồi chỉ một viên làm thẻ `so khớp` sáng. | Các viên ứng viên rơi vào theo nhịp; xung đi qua cả ba thẻ ≈25,3. | `common_way`, `guess_chain`, `src_owasp_guess`, `sub` | `common_way` y 450–485; ba thẻ 200×110 y 520–630 tại x 180–380, 440–640, 700–900 (khoảng giữa đối xứng 540); `src_owasp_guess` y 700–735 | chuỗi tick nhanh đều (đoán thử), một ding khi thẻ `so khớp` sáng |
| **B3d** | 26,9–33,0 | Hai thẻ kính `file` và `hash` có dấu `=` giữa, ô kết quả bên dưới. (1) nguyên gốc; (2) file bị đổi (nứt dạng ô lệch) → kết quả `✗`; (3) **cả file lẫn hash cùng đổi** → kết quả `OK`. Không có biểu tượng khoá/key trong cảnh (hash thuần không có khoá). | (2) ≈28,0; (3) ≈31,3, `OK` ≈32,0; caption giữ qua cả khoảng lặng 0,3 s sau nhịp. Camera đẩy vào thẻ nhẹ. | `pure_hash`, `lbl_file`, `lbl_hash`, `res_bad`/`res_ok`, `cap_detect`/`cap_bypass`, `forge_note`, `sub` | `pure_hash` y 300–400 (2 dòng); thẻ `file` x 190–420, thẻ `hash` x 660–890, y 480–720; `=` ở x=540; kết quả y 770–850; caption y 890–940; `forge_note` y 990–1025 | tick khớp lệch ở (2); ở (3) `OK` bằng tiếng "ting" bình thường (không vui tai quá), `forge_note` hiện cùng nốt thấp kéo dài |
| **B4** | 33,23–42,59 | Khối hash với dấu `⚠` trôi trên đỉnh. Từ ≈39,0 phần ruột khối lộ ra: ống dẫn sáng cuộn dài (hàm chậm) và các hạt thuỷ tinh nhỏ trôi (salt); xung đi chậm qua ống. | Một chuyển động chính: xung đi chậm hết ống (≈39,3–42,0). | `warn_sha`, `src_py` (≈36,5), `pw_slow` (≈39,0), `sub` | `warn_sha` y 300–400 (2 dòng, `⚠` cùng hàng), khối y 450–850; `src_py` y 900–935; `pw_slow` y 980–1030 | âm cảnh báo trầm ngắn (không còi); xung chậm có sweep kính kéo dài |
| **B5a** | 42,89–46,9 | Hộp thuỷ tinh mờ (encryption) ở giữa; tấm lệnh cài thư viện phía trên. | Hộp xoay chậm; tấm lệnh gõ nhanh. | `pip`, `third_party`, `sub` | `pip` y 330–400; `third_party` y 425–465; hộp y 540–980, tâm 540 | tick gõ, một nốt kính |
| **B5b** | 46,9–49,1 | Tấm code Fernet hiện (dòng `t = f.encrypt(b"hello")` highlight); bên dưới key kim loại–thuỷ tinh xuất hiện, xung `hello` vào hộp (mờ) rồi chip `gAAAA...` hiện. | Xung vào hộp ≈47,6; chip hiện ≈48,4. | `code_fernet`, `token_short`, `token_note`, `sub` | code y 290–680; hộp y 740–1120 (thu nhỏ, tâm 540); chip y 1160–1210; `token_note` y 1225–1260 | tick; nốt kính trầm khi hộp "khoá" |
| **B5c** | 49,1–51,2 | Key đúng cắm vào khe, hộp **trong lại** (frost to clear), xung `hello` ra. | Frost-to-clear ≈49,8; chip `b'hello'` ≈50,3; highlight dòng `f.decrypt(t)  # b'hello'`. | `lbl_right_key`, `out_plain`, `sub` (code giữ, các dòng khác mờ) | `lbl_right_key` y 1160–1195; `out_plain` y 1200–1250 (thay chip token) | ding kính khi hộp trong; click nam châm khi cắm key |
| **B5d** | 51,2–52,95 | Key khác (mẫu răng khác) cắm vào, hộp vẫn mờ, xung bật lại. Chip `InvalidToken` + `✗`. | Xung nảy lại ≈51,9; rung 2 khung rồi dừng. | `lbl_wrong_key`, `out_invalid`, `sub` | như B5c (cùng vùng y) | click rồi thump khô, không âm vang |
| **B5e** | 52,95–56,25 | Hai hộp nhỏ đối xứng cùng nhận `hello`; mỗi hộp ra một mẫu ô khác nhau; hai chip `gAAAA...` cạnh nhau, giữa có `≠`. | Hai xung song song; hai mẫu ô nhấp nháy khác nhau ≈54,5. | `two_tokens`, `cap_two`, `token_note`, `sub` | hai hộp x≈330 và x≈750 (đối xứng 540) y 700–1000; hai chip y 1040–1100; `cap_two` y 1130–1175; `token_note` y 1195–1230 | hai nốt kính hơi khác nhau |
| **B6a** | 56,55–58,6 | Cắt qua đen. Tấm **kính trong suốt hoàn toàn** ở giữa (không mờ, nhìn xuyên được). Phía trên viên `hello`, phía dưới `aGVsbG8=`; chữ nhìn thấy cả hai phía của tấm. | Tấm xoay nhẹ cho lộ tán sắc ở cạnh dày. | `b64_pair`, `sub` | `hello` y 330–400; tấm y 440–760; `aGVsbG8=` y 800–870 | nốt kính trong, sáng; không âm bass |
| **B6b** | 58,6–62,8 | Giữ cảnh; tia sáng quét qua tấm cho thấy "không có gì bị che". | Một lần quét sáng ≈60,0. | `src_rfc`, `sub` | `src_rfc` y 1130–1165 | sweep kính dài, nhẹ |
| **B6c** | 62,8–64,4 | Làn mũi tên đi lên (từ `aGVsbG8=` về `hello`) sáng bên phải; làn trái là mã hoá. **Không có biểu tượng khoá/key** ở làn ngược. | Xung đi lên một lần. | `no_key`, `sub` | làn x≈440 (xuống) và x≈640 (lên), đối xứng 540; `no_key` y 900–950 | ding đơn |
| **B6d** | 64,4–67,11 | Tấm vẫn trong; hiện hai dòng lần lượt. | Chỉ chữ vào (≈64,7 và ≈66,0). | `b64_enc`, `enc_neq`, `sub` | `b64_enc` y 980–1030; `enc_neq` y 1050–1100 | nốt ngắt; cuối nhịp nhạc giảm dần để chuẩn bị B7 |
| **B7a** | 67,41–72,7 | Line-up: hộp mờ (trái) và khối hash (phải), đối xứng 540; key đặt cạnh hộp, tách ra một khoảng (key tách khỏi dữ liệu). | Camera orbit cao 3/4; hộp hé trong lại một chút ≈68,5. | `col_enc`, `key_apart` (≈70,5), `sub` | hộp tâm x≈360, khối tâm x≈720, y 300–620; cột trái x 180–520: `col_enc` y 650–740, `key_apart` y 760–850 | nhạc quay lại đầy đủ nhất |
| **B7b** | 72,7–74,4 | Khối hash sáng nhẹ; `key_apart` ra. | Xung nhỏ qua khối. | `col_hash`, `sub` | cột phải x 560–900, `col_hash` y 650–740 | tick lưới |
| **B7c** | 74,4–78,2 | Hai vật lùi mờ; tấm mật khẩu hiện. | Tấm trượt vào từ dưới 0,4 s. | `pw_rule`, `src_owasp`, `sub` | `pw_rule` y 980–1170 (2–3 dòng); `src_owasp` y 1195–1230 | nốt thấp; không nhấn quá |
| **B7d** | 78,2–81,25 | Tấm mật khẩu và `src_owasp` ra bằng dải sáng quét; tấm ý kiến viền đứt nét hiện, tách hẳn khỏi phần sự thật. | Dải sáng quét ≈78,2; chữ vào ≈78,5. | `opinion`, `sub` | `opinion` y 980–1170 (2 dòng) | nhạc nhẹ dần, còn xung kính đơn |
| **B8** outro | 81,85–86 | Hai vật đứng yên; ánh sáng nguội dần (ending "cool down") thành các đường viền dải sáng. | Phát sáng giảm về 0 trong ≈2 s; caustic dưới sàn ngừng nhịp cuối. | `tts_label`, `sub` (câu outro, 2 dòng: `Follow kênh và ấn thích để` / `không bỏ lỡ video mới!`) | `tts_label` y 1270–1300 (30 px, tracking rộng); phụ đề 1330–1440 | nhạc tắt dần đuôi; không thêm câu nói |

## Phụ đề

- Chữ = đúng `text` của từng nhịp trong `vo.json` (số bằng chữ số), ≤ 2 dòng × 30 ký tự, tấm kính mờ căn tâm x=540, mỗi cụm ≥ 1,5 s (mục tiêu 1,8 s). Không ngắt giữa cụm cố định (GLUE): `SHA-256`, `5 byte`, `1 triệu byte`, `64 ký tự hex`, `63 trên 64`, `RFC 4648`, `InvalidToken`, `Hash thuần`, `hai lần`, `hai token`, `Theo NIST`, `Theo mình`. Nhịp B6 mở ngắn ("Còn Base64?" 0,8 s): gộp với cụm sau để đạt 1,5 s. Chuẩn hoá NFC, dùng `split(' ')`.
- Không có phụ đề ở khoảng lặng thật (nếu có), và phụ đề không che `forge_note`, `diff_note`, `token_note` (vùng chữ nhỏ nằm trên y 1300).

## Sơ đồ kỹ thuật cần dựng

Sơ đồ ý nghĩa (để producer dựng đúng quan hệ; mọi mũi tên ngược là chủ đề của tập):

```mermaid
flowchart LR
  subgraph HASH["hash: khối kín, không có cửa"]
    H1["hello"] -->|"SHA-256"| H2["64 ký tự hex"]
    H2 -. "không có phép giải ngược" .-x H1
    H3["đoán thử → hash → so khớp"] --> H2
  end
  subgraph ENC["encryption: hộp mờ, có khe key"]
    E1["hello"] -->|"encrypt + key"| E2["token (gAAAA...)"]
    E2 -->|"decrypt + đúng key"| E3["hello"]
    E2 -->|"decrypt + sai key"| E4["InvalidToken"]
  end
  subgraph B64["Base64: kính trong, không key"]
    B1["hello"] --> B2["aGVsbG8="]
    B2 --> B3["hello (không cần key)"]
  end
```

Wireframe B1 (frame 0), x=540 là trục, đơn vị px:

```text
y 262  [ Demo · Python 3 ]                       (kicker, tâm 540)
y 310  Hashing và Encryption
y 382  có giống nhau?
y 490  +--------------------------------------+  x 180..900
       | hash                                 |
       | [khối] "hello"                       |
       |  200px   ↓                           |
       |          2cf24dba5fb0...  đã rút gọn |
       |          ✗ không giải ngược          |
y 860  +--------------------------------------+
y 890  +--------------------------------------+
       | encryption                           |
       | [hộp]  "hello"                       |
       |          ↓                           |
       |          gAAAA...         đã rút gọn |
       |          ✓ giải mã bằng key          |
y 1260 +--------------------------------------+
y 1330 [ phụ đề, 2 dòng x 30 ký tự ]           (đáy 1440)
```

Wireframe B2c:

```text
y 290  +----------- code (6 dòng, 34px) ------+  x 180..900
       | import hashlib                       |
       | h = hashlib.sha256                   |
       | h(b"hello").hexdigest()              |
       | # 2cf24dba5fb0...                    |
       | h(b"hellp").hexdigest()              |
       | # fdd7585e08c4...                    |
y 640  +--------------------------------------+
y 665        hello                 hellp
y 700    [lưới 8x8]            [lưới 8x8]       (x 250..474 | 606..830)
y 925
y 960            63/64 ký tự khác
y 1030   Kết quả của ví dụ này, không phải quy luật
```

Wireframe B7 (a–c; d thay tấm mật khẩu bằng tấm ý kiến):

```text
y 300   [hộp mờ]  x≈360          [khối kín]  x≈720
y 650   Cần lấy lại              Chỉ cần kiểm tra
        → encryption             khớp → hash
y 760   Nên cất key tách
        khỏi dữ liệu
y 980   +-- Mật khẩu: không dùng encryption --+  x 180..900
        |   đảo ngược; dùng hash chậm + salt  |
y 1170  +-------------------------------------+
y 1195  Nguồn: OWASP
y 1330  [ phụ đề ]
```

Chia dòng code Fernet (7 dòng, mọi dòng ≤ 27 ký tự; dòng 31 ký tự đã được chia):

```text
from cryptography import (
    fernet)
k = (fernet.Fernet
     .generate_key())
f = fernet.Fernet(k)
t = f.encrypt(b"hello")
f.decrypt(t)  # b'hello'
```

## Âm thanh (cue map; mốc cuối cùng chốt theo `words.json`)

- Palette theo STYLE §7: điện tử tối giản, nốt thuỷ tinh/kính chuông, tick lưới, sub nhẹ; không piano/dây. Nhạc ≈ 14 dB dưới lời, duck −10 dB, foley −6 dB dưới lời; −14 LUFS, true peak ≤ −1 dBTP.
- Khoảng lặng thật: nhạc và foley về 0 ở **B3a (≈19,6–20,3)**, khi xung ngược tắt, để lời "Hash không có phép giải ngược" đứng một mình. Không thêm khoảng lặng bằng `--gap-before` (vo.json đã chốt, không tạo lại TTS).
- Cut/sweep-through-black ở: 6,06 · 18,68 · 33,23 · 42,89 · 56,55 · 67,41 · 81,85 (nằm trong khoảng lặng 0,3 s của lời đọc, không che lời).
- Mọi xung, ding, sweep chốt vào lưới nhịp (BPM do producer chọn sao cho mốc cắt rơi trên ô nhịp ± 1 khung); danh sách hit dùng chung cho `score.py` và `film.js` (`story.js`).

## Chỗ lệch có chủ ý (CLAUDE.md luật 10)

- Dòng code căn trái trong tấm kính (đúng ngữ pháp code), tấm được căn tâm theo nét mực của dòng dài nhất.
- B2a/B3a/B5e/B6c/B7: các cụm hai thành phần đối xứng quanh 540; riêng cột trái B7a có thêm dòng `key_apart` (nội dung bất đối xứng, bố cục vẫn đối xứng).
- Cú sweep-through-black và dải sáng quét có thể đi qua vùng ngoài khung an toàn trong ≤ 0,4 s; lúc đó không có chữ cần đọc.
- Không có cận cảnh nào làm chữ bị cắt.

## Việc cần fact-check lại (delta) và việc cần báo

1. Delta chữ MỚI ở mục "Chữ trên màn hình" (ghi rõ trong ô "Chữ MỚI").
2. Chạy lại đúng đoạn code Fernet đã chia dòng (`from cryptography import (`/`    fernet)`) bằng `python3 -I`.
3. `res_ok`/`cap_bypass`/`forge_note` là ASSUMPTION (suy ra từ định nghĩa); không gắn nguồn NIST lên các chữ này.
4. Hình `two_tokens` hiển thị hai chuỗi `gAAAA...` giống nhau do rút gọn; chỉ chấp nhận vì có `token rút gọn: gAAAA...` và `≠` ngay cạnh. Nếu fact-checker thấy dễ hiểu nhầm, thay hai chip bằng hai mẫu ô khác nhau và bỏ `≠`.
5. Không có vấn đề kỹ thuật của script cần quay lại fact-check ở bước storyboard (script không bị sửa).
6. Phát âm cần nghe (theo `pronunciation.tsv` và `asr_diffs`): `OWASP` ("oh wasp"), `salt` ("sault", ASR nghe "soft"), `Fernet` ("fur net"), `hellp` (đánh vần), `S H A hai trăm năm mươi sáu`, "key" (ASR nghe "ký" ở nhịp 7).

## Metadata đăng bài (nháp)

- **Tiêu đề:** Hashing và Encryption có giống nhau?
- **Mô tả:**
  Hash và encryption đều biến chữ thành chuỗi khó đọc, nhưng khác nhau ở chỗ có lấy lại được bản gốc hay không. Demo Python: SHA-256 (không có phép giải ngược) và Fernet (giải mã bằng key). Base64 chỉ là encoding, không cần key.
  Cần lấy lại dữ liệu thì dùng encryption và nên cất key tách khỏi dữ liệu; chỉ cần kiểm tra khớp thì dùng hash. Mật khẩu: không lưu bằng encryption đảo ngược, dùng hash chậm có salt.
  Nguồn: NIST FIPS 180-4, RFC 4648, OWASP Cryptographic Storage và Password Storage Cheat Sheet, tài liệu Python hashlib và cryptography (Fernet).
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
- **Hashtag:** #baomat #hashing #encryption #python #laptrinh #Shorts
- Ghi chú: không đưa mã tập (SEC-06) vào tiêu đề/caption; số viết bằng chữ số, khớp phụ đề; tập này không phải EXP nên không thêm dòng "tình huống giả định". `publisher-prep` hoàn thiện link nguồn (hạng A từ `research/sources.md` của tập) và gắn nhãn AI theo từng nền tảng.

## Ghi chú cho motion-producer

- Đọc `series/tech-shorts/style.md` (quy tắc người dùng), `production-lemo.md`, `~/lemo-opuscar/styles/glass-product/STYLE.md` trước; đọc `DEMO.md` **sau** khi viết `video/TREATMENT.md`. Treatment phải khác demo của style ≥ 4/6 mục (DIRECTOR §11): vật (khối kín/hộp mờ/tấm trong, khác sản phẩm demo), nội thất, họ màu nhấn, cấu trúc line-up, mở đầu (hai thẻ đủ thông tin từ frame 0), kết "cool down", camera, nhạc.
- Hai điểm của STYLE.md cần chịu: (1) mọi thứ chuyển động trên nhịp 1 (24 fps) với easing; camera không bao giờ đứng yên, nhưng **tâm nét mực của cụm chính phải ở x=540 ở mọi khung**; (2) mọi vật bên trong kính truyền sáng phải **opaque** (xung/ruột dùng vật đục), vật 3D là hư cấu, không giống sản phẩm thật nào, không logo, không tên hãng.
- Giữ glass nhưng bảo đảm chữ đọc được: nền tấm kính mờ ≈ `blur()` + `brightness(≈0,45)`, tương phản chữ/nền ≥ 7:1 trên frame render; kiểm trên điện thoại thật nếu có.
- Không dùng màu để phân biệt đúng/sai; `✓`/`✗` + chữ. Font: Inter Tight (OFL, subset vietnamese), JetBrains Mono (OFL, tắt ligature); ghi license vào `assets/LICENSES.md`; kiểm font có glyph `✓ ✗ ⚠ → ≠ ↔ ↓` (nếu thiếu thì vẽ bằng hình học và ghi vào LICENSES/BUILD-NOTES).
- Chuỗi digest/token/`aGVsbG8=`, chỉ số ô khớp (45) và đếm 63/64 tính bằng code `research/code/onscreen_sec06.py` có assert; không gõ tay. Key Fernet không bao giờ hiện trên hình (key là vật 3D, không có chữ).
- Trước khi QA: xem frame render của hook, mỗi nhịp, outro; đo `(left+right)/2` = 540 ± 1 px cho tiêu đề, thẻ, tấm kính, phụ đề, outro và vật chính; xem cả trạng thái chuyển cảnh.
- Poster: khung có thông tin chính (B1 hoặc B2c), không chọn khung giữa chuyển động.

## Δ khi dựng (motion-producer, 2026-12-07) — chữ đổi so với bảng "Chữ trên màn hình"; fact-checker kiểm
- `hash_no_back` = `✗ không có phép giải ngược` (m5); `res_bad` = `✗ không khớp` (m6); `two_tokens` = hai chuỗi 20 ký tự đầu của hai token thật (`gAAAAABrFdKo4Ya6hLSk...` và `gAAAAABrFdKoNdqbEFbj...`, khác nhau từ ký tự thứ 13, gạch chân phần khác) + `≠` + `token rút gọn` (m7); không còn `gAAAA...` ×2.
- Thêm/đổi nhỏ: `encrypt 2 lần → 2 token khác nhau` (giữ 2 chữ số như bảng); `đúng key`/`sai key` nằm dưới hộp; `InvalidToken ✗` (một chuỗi); B3a thêm `✗` trên làn ngược (ký hiệu). B3b: `Không khả thi về mặt` / `tính toán (NIST)` tách hai dòng, chữ giữ nguyên.
- Mốc nhịp con đã chốt bằng words.json (không còn ước lượng theo tỉ lệ ký tự): B2c bắt đầu 13,8 s (không phải 14,9); B5c 49,07 s (sau lặng thật); B7a 67,41 s.
- Tên file code: `research/code/onscreen_sec06.py` (không phải `onscreen_hashenc.py`).


### Δ sau QA (2026-12-07) — chỉ đổi thời điểm/vị trí, KHÔNG đổi chữ
- B3a: khối hash nhỏ hơn, mũi tên xuống dừng cách digest ≥16 px, ✗ nằm ngoài cạnh khối; B5: nhóm hộp+key hạ xuống, chip `b'hello'`/`InvalidToken ✗` đặt trên nền sạch; B5a `pip install cryptography` vào từ ~44,8 s, giữ ≥1,5 s; `forge_note` vào cùng lúc `OK`, giữ ≥1,8 s; cặp token B5e vào từ ~53,5 s, giữ ≥2,5 s; `encoding ≠ encryption` và `Nguồn: OWASP (đoán thử)` kéo dài hơn. Chuỗi chữ giữ nguyên.
