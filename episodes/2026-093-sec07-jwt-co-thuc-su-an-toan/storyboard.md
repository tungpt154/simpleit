# Storyboard — SEC-07 JWT có thực sự an toàn? (security-xray, 1080×1920, 30 fps)

- **Công cụ chính:** lemo-opuscar, style `security-xray` (Security X-ray) — lý do chọn và lý do khác các style trước: mục "Chọn style" bên dưới.
- **Block/component tái sử dụng:** không dùng Remotion/Hyperframes. Engine chép từ `~/lemo-opuscar/styles/security-xray/demo/` (`xr.js` bộ vẽ độ dày + bộ tô màu hai mức năng lượng, `film.js` làm khung tham khảo, `audio.py` làm khung âm thanh), khổ 1080×1920. Cấu trúc tập theo `series/tech-shorts/production-lemo.md` (`align.py` → `prepare.py` → `TREATMENT.md` → `film.js` → `mix.py` → `build.sh`). Không chép demo (hành lý, buồng soi, cua, sân bay): treatment riêng, xem mục "Ghi chú cho motion-producer".
- **Nhạc / SFX:** âm console (sine + hài bậc 2), foley máy soi, pizzicato rất nhẹ; tự tổng hợp bằng numpy trong `video/mix.py`, không dùng sample ngoài (ghi `assets/LICENSES.md`). Xem mục Âm thanh.
- **Giọng đọc:** VieNeu v3 Turbo, Hải Đăng. Mốc theo `assets/audio/vo.vi/vo.json`: lời đọc hết **66,24 s**, outro 66,84–69,64 s, tổng **69,64 s**; DUR dự kiến ≈ 70,5 s (có 0,8 s đuôi đứng yên cho "STANDBY"). Còn ~18 s dưới trần 88 s: không thêm lời đọc (xem "Giữ hình để đọc"). Nhãn "Giọng đọc tạo bằng TTS (AI)" ở cảnh cuối.
- **Tái sử dụng đa ngôn ngữ:** mọi chữ là biến (`strings.vi.json`, key ở bảng dưới); không bake chữ vào ảnh/shader. Hiện chỉ làm bản vi. Chuỗi token, JSON, payload sửa 1 ký tự, chỉ số ký tự bị sửa, các dòng code tính bằng code ở `research/code/onscreen_sec07.py` (có assert, import `snippet.py`/chạy lại `demo.py`, không gõ tay).

## Chọn style (ghi lý do)

**Chọn `security-xray`** (đúng ứng viên của brief). Style hợp vì:
- Câu hỏi của tập là "bên trong cái token có gì mà ai cũng thấy?". STYLE.md §1: "Things are understood by their insides". Hook = token đã nằm trên màn hình soi, ô nội dung được khoanh và đọc ra (move **Box, zoom, read**); không cần khoá để thấy, giống máy soi không cần mở túi.
- Ba phần của JWT = ba "vật liệu" của hình soi, phân biệt bằng **nhãn chữ** chứ không bằng màu: `header` (xanh lục nhạt), `payload` (cam), `signature` (xanh lam). Chú giải (legend) luôn hiện trên màn hình theo STYLE §1 "The colour code is the language", nhưng **được định nghĩa lại cho tập này** (ba phần token, không phải hữu cơ/kim loại), vì vậy không có ý nghĩa vật lý nào được gán cho màu.
- "Real rules" (STYLE §1): khi phán xét, luật hiện trên hình là quy chuẩn có nguồn thật: RFC 8725 (nhịp 6), RFC 7519 (nhịp 7), OWASP (nhịp 3, 8). Khớp move **Measure against a rule** và khung hình khoá "judging".
- Nhịp 4 là một **Rescan** thu nhỏ (cùng token, đổi 1 ký tự, kết quả đổi), có viền đứt nét ở chỗ bị sửa.
- Giọng người vận hành (operator) = lời đọc Hải Đăng; chữ trên hình là "operator voice" (nhãn, luật, phán quyết).

**Chỗ không hợp hoàn toàn (ghi để producer biết) và cách xử lý:**
1. STYLE.md đặt phụ đề ở góc trái dưới; luật 10 của dự án và `style.md` yêu cầu **căn tâm x=540**. Dùng tấm phụ đề đen có thanh trắng mảnh bên trái **căn tâm 540**, rộng ≤ 720, y 1330–1440 (chỗ lệch có chủ ý, mục dưới). Chỉ tiếng Việt, không có dòng tiếng Anh dưới (khác STYLE §4; bản en làm sau).
2. STYLE.md "không phải keynote, không có trang tiêu đề căn giữa": tập này căn giữa theo luật 10, nên các tấm (thẻ nhận định, thẻ code) là **panel của console** (viền xanh navy, grain, đường quét) và luôn đi kèm hình soi token đang chuyển động ở khung; không có slide tiêu đề.
3. STYLE.md đặt chữ vận hành bằng CJK sans + dòng tiếng Anh; ở đây dùng sans có đủ glyph tiếng Việt (Be Vietnam Pro hoặc Inter Tight, OFL) cho "operator voice" (≥ 38 px) và IBM Plex Mono (OFL, có subset vietnamese) cho "machine voice" (chrome tiếng Anh in hoa) và code. **Chrome ≥ 30 px**, không dùng 15–22 px của STYLE (production-lemo: nhãn nhỏ ≥ 30 px).
4. Không có buồng soi, cửa kính, sân bay, hành lý: màn hình soi chiếm toàn khung (khung "locked panel" + belt navy), vì token là vật trừu tượng. Không hiện hãng/thiết bị thật.
5. Màu phán xét trùng màu vật liệu (xanh lục): phán xét True dùng **trắng trung tính + ✓**, chỉ False dùng đỏ + ✗ (một màu phán xét mỗi màn, STYLE §3). Không bao giờ dựa vào màu để phân đúng/sai.
6. Không dùng verdict kiểu "CLEAR/REFUSED" lên token để khỏi hiểu là "token đã an toàn/bị cấm". Chrome chỉ dùng trạng thái máy: `SCANNING`, `REVIEW`, `VERIFY`, `STANDBY`.

**Khác các style trước:** SEC-01 `ascii-crt`, SEC-02 `halftone-dossier`, SEC-03 `spy-titles`, SEC-04 `briefing-board`, SEC-05 `visual-investigation`, SEC-06 `glass-product`, ALG-01 `dark-keynote` và ba style gốc. `security-xray` là giao diện soi hai mức năng lượng (màu theo độ dày, grain, đường quét), không trùng nhóm nào. **Cần xác nhận:** chưa đối chiếu được SEC-08..10 và các tập ALG/SYS/SWE/IT/AI/EXP khác (`episodes/2026-094..096` chưa có storyboard khi viết). Producer chạy `grep -ril security-xray episodes/*/video/TREATMENT.md episodes/*/brief.md episodes/*/storyboard.md` trước khi viết TREATMENT; nếu trùng thì đổi style (chọn style chưa dùng) và ghi lý do.

## Chữ trên màn hình (liệt kê MỌI chữ/số hiện trên hình; fact-checker kiểm bảng này)

Cột **Δ** = `script` (đã nằm trong cột On-screen của `script.vi.md` v1.1, đã qua fact-check), `script*` (chữ có sẵn nhưng đổi cách trình bày: ngắt dòng/tách khối, không đổi nghĩa), hoặc **MỚI** (storyboard thêm, cần delta fact-check). Nguồn code/kết quả: `research/code/output.txt` (Python 3.9.6) và `snippet.py`. Mọi dòng code ≤ 27 ký tự. Token/khoá/`password` đều là giả, không PII, không tên công ty/thư viện/CVE.

| Cảnh (giây theo vo.json) | Key | Chữ / số hiện trên hình | Nhãn | Nguồn | Δ |
|---|---|---|---|---|---|
| Mọi cảnh 0–69,64 | `sub` | phụ đề = đúng văn bản `text` của từng nhịp trong `vo.json`, giữ chữ Latin (JWT, OWASP, token, Python), **số bằng chữ số**: "ba phần" → `3 phần`, "Đổi một ký tự" → `Đổi 1 ký tự`; "một JWT" giữ nguyên (mạo từ, không phải số). Câu outro ở cuối. | FACT/OPINION theo VO đã duyệt | `vo.json`, script v1.1 | script (chỉ đổi "ba"→"3", "một ký tự"→"1 ký tự") |
| Mọi cảnh | `tag_fake` | `Ví dụ giả định: token và khoá giả` (B1, đầy đủ); từ B2 trở đi rút còn `Ví dụ giả định` (dòng chrome cố định, ≥ 30 px, y 305–340) | ASSUMPTION (nhãn bắt buộc) | S8 | script (B1) · MỚI (bản rút gọn lặp ở B2–B8) |
| B1–B2 | `st_scan` | `SCANNING` (chrome máy, y 262–296) | trạng thái máy, không phải khẳng định | — | MỚI |
| B3 | `st_review` | `REVIEW` | trạng thái máy | — | MỚI |
| B4–B5 | `st_verify` | `VERIFY` | trạng thái máy | — | MỚI |
| Outro | `st_standby` | `STANDBY` | trạng thái máy | — | MỚI |
| B1–B2 | `lg_header` · `lg_payload` · `lg_signature` | `header` · `payload` · `signature` (chú giải ba khối màu, chữ là nhãn; màu chỉ hỗ trợ) | FACT | S2 §7.1 | script (đã có trong cột On-screen) |
| B1 (0–6,16) | `token_rows` | token giả ngắt 7 dòng (header 2 · payload 3 · signature 2), mỗi dòng ≤ 22 ký tự, dấu `.` ở cuối dòng cuối của header và payload; lấy nguyên văn dòng [1] của `output.txt`, **không gõ tay** | FACT (token giả, nhãn `tag_fake`) | S8 | script* (script ghi "3 dòng"; ngắt thêm vì dòng đơn dài 64 ký tự không đọc được ở 720 px) |
| B1 | `json_card` | `{"sub": "42",` / ` "role": "user",` / ` "exp": 2000000000}` | FACT | S8 (output [2]) | script* (script ghi một dòng; xuống 3 dòng, dữ liệu y nguyên) |
| B1 | `note_decode` | `Chỉ đổi dạng (base64url), không cần khoá` | FACT | S2 §2/§7.1, S5, S8 | script |
| B2 (6,46–11,4) | `jws_blocks` | ba khối `header` · `.` · `payload` · `.` · `signature` | FACT | S2 §7.1 | script |
| B2 | `part_names` | `phần đầu` · `phần nội dung` · `chữ ký` (dưới ba khối) | FACT (tên theo lời đọc) | S2 | MỚI (chỉ lặp lại VO) |
| B2 (11,4–15,1) | `jws_caption` | `JWT đã ký (JWS): đọc được` | FACT | S1, S2, S5 | script |
| B2 (15,1–18,22) | `jwe_card` | `JWT mã hoá (JWE): ngoài phạm vi` | FACT | S1 §1 | script |
| B3 (18,52–21,8) | `payload_read` | `Ai cầm token cũng đọc được payload` | FACT | S5 | script |
| B3 (21,8–24,36) | `owasp_rule` | `Theo OWASP: đừng đưa thông tin nhạy cảm vào payload` | FACT | S5 | script |
| B3 | `src_owasp_jwt` | `Nguồn: OWASP JWT Cheat Sheet` (dòng riêng, chữ nhỏ, tách khỏi mọi dòng khác) | FACT | S5 | script |
| B3 | `ex_channel` · `ghost_pw` | `Ví dụ của kênh: mật khẩu` (dòng riêng, **không** nằm cùng khối với `src_owasp_jwt`, nền khác) · `✗ password` (ô viền đứt nét, không có giá trị, thêm cạnh `json_card`) | minh hoạ của kênh (không thuộc S5) | — | script (m2) |
| B4 (24,66–29,0) | `sig_role` | `Chữ ký: kiểm tra nội dung chưa bị sửa` | FACT | S2 §1, S5 | script |
| B4 | `lbl_orig` · `stamp_true` | `payload gốc` · `✓ verify: True` (trắng trung tính) | FACT (demo) | S8 (output [3]) | MỚI (nhãn) · script (`verify: True`, kết quả [3]) |
| B4 (29,0–31,54) | `lbl_mod` · `stamp_false` | `Đổi 1 ký tự payload` · `✗ verify: False` (đỏ + ký hiệu + chữ) | FACT (demo HS256, khoá giả) | S8 (output [4]) | script (`Đổi 1 ký tự payload → verify: False`, tách thành nhãn + kết quả) |
| B4 | `payload_rows_a/b` | payload (64 ký tự, 3 dòng ≤ 22) của thẻ A; thẻ B giống hệt trừ 1 ký tự (chỉ số 5: `W`→`A` theo `demo.py`), ký tự đó có khung đứt nét | FACT (demo) | S8 | script* (chuỗi từ `output.txt`/`demo.py`) |
| B4 | `real_demo` | `Kết quả thật từ demo` | FACT | S8 | script |
| B5 (31,84–37,36) | `code_tag` | `Python 3 · khoá giả · bản minh hoạ` | ASSUMPTION/nhãn | S8 | script |
| B5 | `code_verify` | 9 dòng code, xem mục Code | FACT (chạy được) | S6, S8 | script |
| B5 | `demo_note` | `demo: chỉ kiểm chữ ký và exp` | FACT (m3) | S8 | script |
| B6 (37,66–43,1) | `srv_list_title` · `srv_item` | `danh sách của server` · `HS256` (một mục ví dụ trong danh sách, kèm nhãn `ví dụ` nhỏ) | FACT (danh sách do server quyết) · ví dụ | S3 §3.1–3.2 · S8 | script (tiêu đề) · MỚI (`HS256`, `ví dụ`) |
| B6 | `srv_rule` | `Server tự quy định thuật toán được phép` | FACT | S3 | script |
| B6 | `tok_hdr` · `tok_alg` | `header của token` · `"alg": "HS256"` (từ header giải ra, output [2]) | FACT (demo) | S8 | MỚI |
| B6 | `no_pick` | `Không để token tự chọn (alg)` | FACT | S3 | script |
| B6 | `src_rfc8725` | `Nguồn: RFC 8725` | FACT | S3 | script |
| B7 (43,4–47,35) | `claim_exp` · `claim_iss` · `claim_aud` | `exp` + `hết hạn` · `iss` + `bên cấp` · `aud` + `bên nhận` (ba thẻ viền đứt nét) | FACT | S1 §4.1.1/4.1.3/4.1.4 | script |
| B7 | `app_req` | `ứng dụng yêu cầu thì kiểm` (một nhãn ngoặc chung dưới ba thẻ) | FACT | S1, S3, S5 | script* (script ghi "mỗi thẻ có nhãn"; gộp thành 1 nhãn chung vì thẻ rộng 220 px) |
| B7 (47,35–51,16) | `opt_std` | `Theo RFC 7519: đều là tuỳ chọn (OPTIONAL)` | FACT | S1 §4.1 | script |
| B7 | `app_decides` | `Ứng dụng quyết định cái nào bắt buộc` | FACT | S1 §4.1 | script |
| B8 (51,46–55,76) | `tl_marks` | `token phát` · `đăng xuất` · `hết hạn` (ba mốc trên dòng thời gian) | FACT/suy luận | S5, S1 §4.1.4 | script (`hạn` → `hết hạn`: MỚI) |
| B8 | `still_valid` | `Chưa hết hạn → vẫn dùng được, nếu server không lưu thêm gì` | FACT (suy luận có nguồn, hedge giữ nguyên) | S5 + S1 §4.1.4 | script |
| B8 (55,76–61,14) | `deny_box` | `danh sách thu hồi` (ô trên server) | FACT | S5 | MỚI (nhãn ô; từ VO) |
| B8 | `deny_note` | `Thêm danh sách thu hồi = server phải nhớ thêm` | FACT | S5 | script |
| B8 | `src_owasp2` | `Nguồn: OWASP` | FACT | S5 | script |
| B9 (61,44–64,4) | `sum_sig` | `Chữ ký: nội dung chưa bị sửa, không phải nội dung bị giấu` | FACT | S2, S5 | script |
| B9 (64,4–66,84) | `opinion` | `Theo mình: kiểm xong rồi mới tin` (tấm viền đứt nét, có chữ "Theo mình") | **OPINION** | — | script |
| Outro (66,84–70,5) | `tts_label` | `Giọng đọc tạo bằng TTS (AI)` | nhãn bắt buộc của series | `style.md` | series |

**Chữ MỚI cần delta fact-check:** `st_scan`/`st_review`/`st_verify`/`st_standby` (chrome trạng thái máy, không khẳng định), bản rút gọn `Ví dụ giả định` ở B2–B8, `part_names`, `lbl_orig`, `srv_item`=`HS256` + `ví dụ`, `tok_hdr` + `tok_alg`, `hết hạn` (nhãn mốc B8), `deny_box`. Hai chỗ cần soi kỹ nhất: (1) **`HS256` trong "danh sách của server"** là ví dụ minh hoạ; không nói đây là thuật toán nên chọn (script không nói HS256 an toàn/RS256 tốt hơn); nếu fact-checker thấy dễ hiểu nhầm thì bỏ mục `HS256`, để ô danh sách trống kèm dòng `srv_rule`. (2) **Ngắt dòng token/JSON** là trình bày, chuỗi gốc không đổi (producer in đúng `output.txt`). Chữ số: `42`, `2000000000`, `1`, `3`, `64`, `3`, `7519`, `8725`, `256`, `3` (phụ đề) đều nằm trong script hoặc output demo. Không có chữ nào ngoài bảng này; không có khoá demo (`fake-lab-key-`) trên hình; ô `password` không có giá trị.

## Bố cục chung (1080×1920, trục x=540)

- Khung nội dung **x=180–900, y=250–1470**; vùng nội dung y **262–1290**; phụ đề là tấm đen căn tâm x=540, rộng ≤ 720, ≤ 2 dòng × 30 ký tự, 40 px, **y=1330–1440** (đáy ≤ 1440), thanh trắng mảnh bên trái tấm; tâm = nét mực của dòng dài nhất. Chrome, chú giải, màn hình soi, thẻ, phán xét, tấm phụ đề, outro cùng trục x=540. Đo bằng `actualBoundingBox` và `letterSpacing` y hệt lúc vẽ.
- Cỡ chữ: chrome máy (mono in hoa) 30 px; nhãn vận hành 38–44 px bold; nhãn phụ ≥ 30 px; code 34 px IBM Plex Mono (tắt ligature, `letterSpacing` ≠ 0, tối đa 27 ký tự/dòng); phụ đề 40 px.
- **Tương phản:** chữ trên dải màu của hình soi phải ≥ 7:1 đo trên frame render. Không tô chữ bằng màu vật liệu rồi để trên nền navy; dùng dải màu nhạt + chữ navy đậm (hoặc chữ gần trắng trên dải tối) và đo; riêng dải `signature` (xanh lam) cần tint sáng hơn xanh lam "kim loại" của demo.
- Mỗi nhịp tối đa **một chuyển động chính**; ≤ 4 cụm chữ cùng lúc (cụm = một khối đi cùng nhau); phần tử cũ ra trước khi phần tử mới vào. Hộp khoanh (box) và đường quét là chuyển động chính của B1; không cộng thêm.
- Chuyển cảnh = **quét đường soi** (scan sweep) 0,3–0,5 s đặt trong/quanh khoảng lặng 0,3 s của lời đọc (không che chữ cần đọc): 6,16–6,50 · 18,22–18,55 · 24,36–24,70 · 31,54–31,90 · 37,36–37,70 · 43,10–43,45 · 51,16–51,50 · 61,14–61,48 · 66,24–66,88. Không crossfade, không chớp trắng.
- **Mở đầu hiện đủ thông tin:** frame 0 thấy trọn token 7 dòng (cả hai mép tấm soi), hộp khoanh, mũi tên, thẻ JSON 3 dòng, `note_decode`, `tag_fake`, chú giải; ghép phụ đề của nhịp 1 đã hiện từ 0,3 s. Không cận cảnh cắt chữ. Camera chỉ đẩy ≤ 3% trong B1, sau khi thông tin đã hiện trọn.
- Không có ô nào có chữ chạm mép: tấm soi x 180–900.

## Beats (mốc theo `vo.json`; mốc nhịp con là ước lượng theo tỉ lệ ký tự trong từng nhịp, chốt lại bằng `align.py` → `words.json` và bảng `A` của `prepare.py`)

Phần tử và vùng y ghi ở cột Vị trí; mọi tâm x=540 trừ chỗ ghi khác.

| Beat | Thời gian | Visual | Chuyển động | Text overlay (key) | Vị trí | Âm thanh |
|---|---|---|---|---|---|---|
| **B1** hook | 0,00–6,16 (VO 0–6,16; giữ đến sweep 6,16) | Màn hình soi (belt navy). Token giả 7 dòng, ba khối màu có nhãn (header ×2, payload ×3, signature ×2) đã hiện đủ ở frame 0. Hộp khoanh viền hổ phách quanh 3 dòng payload; mũi tên dọc x=540 từ hộp xuống thẻ JSON (3 dòng); dưới thẻ có ghi chú "chỉ đổi dạng". | Frame 0 tĩnh đủ chữ. ≈1,2–2,0: đường quét chạy ngang token (re-scan, chữ không bị che). ≈3,6 ("phần giữa"): viền hộp nháy một nhịp. ≈4,3 ("đổi dạng là đọc ra"): xung sáng chạy dọc mũi tên vào thẻ JSON (thẻ JSON đã có chữ, chỉ sáng viền). Camera đẩy ≤ 3% từ 1,0. | `st_scan`, `tag_fake`, `lg_*`, `token_rows`, `json_card`, `note_decode`, `sub` | status y 262–296; tag y 305–340; chú giải y 350–390; tấm soi y 410–740 (7 dòng × 44 px); hộp quanh dòng 3–5; mũi tên y 745–815; thẻ JSON y 820–990; note 2 dòng y 1020–1110; phụ đề 1330–1440 | tự-kiểm "chirp" ngắn ở 0,0 (không dùng nốt dài); relay click khi hộp nháy; một tone đơn khi xung vào thẻ JSON |
| **B2a** | 6,46–11,4 (VO 6,46–11,4) | Quét sang. Token 7 dòng co lại thành ba khối nằm ngang nối bằng hai dấu chấm: `header` · `.` · `payload` · `.` · `signature`; tên tiếng Việt dưới từng khối. | ≈6,8–7,8 token co về ba khối; ≈8,6 ("dấu chấm") hai dấu chấm sáng lần lượt; ≈9,1 / 10,0 / 11,0 khối `header` / `payload` / `signature` sáng đúng lúc VO nói "phần đầu / phần nội dung / chữ ký". | `st_scan`, `tag_fake` (rút gọn), `jws_blocks`, `part_names`, `sub` | ba khối cao 100 px y 470–570, rộng 190 + 30 + 190 + 30 + 200 = 640, tâm 540; tên y 590–630 | tick rời rạc mỗi lần sáng; hum nền |
| **B2b** | 11,4–15,1 | Khối `payload` mở (viền sáng, "trong" như vùng soi cho thấy bên trong); thanh chú thích hiện dưới các khối. | Một chuyển động: viền khối `payload` đổi sang nét liền sáng, hai khối còn lại mờ 30%. | `jws_caption`, `sub` | caption y 680–770 (2 dòng 40 px) | tone đơn "đọc được" (trong), không quá vui |
| **B2c** | 15,1–18,22 | Phía dưới hiện thẻ `JWE` mờ, viền đứt nét, đặt sau một vạch ngăn; ba khối JWS vẫn đứng trên, sáng. Không vẽ cấu trúc của JWE. | Thẻ JWE trượt vào 0,3 s rồi đứng yên. | `jwe_card`, `sub` (khối + caption giữ) | thẻ JWE y 860–990, rộng 720 x 180–900 | hum thấp, click nhẹ |
| **B3a** | 18,52–21,8 | Quét sang. Tấm soi hiện lại với thẻ JSON của B1 (khối `payload` nở thành thẻ JSON qua zoom của vận hành). Dòng `payload_read` đặt dưới. | ≈18,8–19,6 zoom vào ô payload → thẻ JSON hiện; một chuyển động chính. | `st_review`, `tag_fake`, `json_card`, `payload_read`, `sub` | thẻ JSON y 440–610; `payload_read` y 650–740 (2 dòng) | servo whine ngắn khi zoom; tone đơn khi thẻ hiện |
| **B3b** | 21,8–24,36 | Thẻ JSON giữ; bên phải/dưới thêm ô viền đứt nét `✗ password` (không giá trị); dòng `owasp_rule` và `src_owasp_jwt` hiện; dòng `ex_channel` trên nền tối khác, tách hẳn và nằm dưới cùng. | ≈22,0 `owasp_rule` hiện sau đường lộ (reveal line); ≈23,0 ô `✗ password` rơi vào cạnh thẻ rồi bị gạch; ≈23,4 `ex_channel` hiện. | `owasp_rule`, `src_owasp_jwt`, `ex_channel`, `ghost_pw`, `sub` (giữ `json_card`, bỏ `payload_read`) | `owasp_rule` y 640–740 (2 dòng); `ghost_pw` y 760–830 (x 330–750); `src_owasp_jwt` y 870–905 (30 px); `ex_channel` y 1000–1040 trên tấm riêng (nền khác, viền khác, **không** cùng khối với nguồn OWASP) | beep tăng nhẹ cho từng dòng; ✗ bằng thump khô ngắn |
| **B4a** | 24,66–29,0 | Quét sang. Hiện thẻ A: `payload gốc` (payload 3 dòng đầy đủ, từ `output.txt`) với tem `✓ verify: True` (trắng trung tính). Trên cùng dòng nhận định `sig_role`. | ≈25,3 `sig_role` vào; ≈26,8 tem True hạ xuống (tone đơn, không báo động). | `st_verify`, `tag_fake`, `sig_role`, `lbl_orig`, `payload_rows_a`, `stamp_true`, `sub` | `sig_role` y 410–500 (2 dòng); thẻ A y 530–790 (nhãn + 3 dòng + tem) | tone sạch đơn |
| **B4b** | 29,0–31,54 | Thẻ B hiện bên dưới: cùng payload nhưng 1 ký tự bị đổi (khung đứt nét quanh ký tự, viền thẻ đứt nét kiểu "rescan"); tem `✗ verify: False` (đỏ + ký hiệu). | ≈29,3 ký tự được khoanh; ≈30,3 tem False hạ xuống (đặt **cuối** cụm "báo sai", tránh đè lên giọng). Phán xét **giữ ≥ 1,5 s** (đến 31,84). | `lbl_mod`, `payload_rows_b`, `stamp_false`, `real_demo`, `sub` | thẻ B y 830–1090; `real_demo` y 1115–1150 (30 px) | nhạc và foley hạ về hum (khoảng lặng thật) từ 30,2 đến 31,6; chỉ một thump khô thấp lúc tem False |
| **B5** | 31,84–37,36 | Quét sang. Panel code (9 dòng) và nhãn trên/dưới. Highlight lần lượt: dòng tính lại chữ ký → dòng `compare_digest` → dòng đọc claim. | ≈34,2 (tính lại chữ ký) highlight `want = ...`; ≈35,1 ("so sánh") highlight `ok = hmac.compare_digest(` + `want, s)`; ≈35,9 ("rồi mới đọc") highlight `c = json.loads(dec(p))`. Mỗi highlight là thanh sáng chạy ngang, không đổi màu. | `st_verify`, `code_tag`, `code_verify`, `demo_note`, `sub` | `code_tag` y 400–440; panel code y 460–900 (9 × 46 px), rộng ≤ 720, căn tâm theo dòng dài nhất; `demo_note` y 930–970 | tick từng dòng; click rơ-le mỗi highlight; panel code không có tiếng gõ |
| **B6** | 37,66–43,1 | Quét sang. Hai ô theo dòng dọc: ô trên "danh sách của server" (mục `HS256`, nhãn `ví dụ`), ô dưới "header của token" với `"alg": "HS256"`. Mũi tên từ ô dưới lên ô trên bị gạch ✗ (không cho token quyết định). Không nhắc `none`, thư viện, CVE. | ≈38,3 ô server hiện cùng dòng luật; ≈40,3 ("không để token tự chọn") mũi tên hiện rồi bị gạch ✗. | `st_verify`, `srv_list_title`, `srv_item`, `srv_rule`, `tok_hdr`, `tok_alg`, `no_pick`, `src_rfc8725`, `sub` | ô server y 420–600 (tiêu đề + mục + dòng `srv_rule` bên dưới ô y 620–710); ô token y 790–930; `no_pick` y 950–1040 (2 dòng); `src_rfc8725` y 1070–1105; mũi tên x=540 y 740–790 | tone đơn khi ô server hiện; thump khô khi ✗ |
| **B7a** | 43,4–47,35 | Quét sang. Ba thẻ viền đứt nét đối xứng quanh 540: `exp`/`hết hạn`, `iss`/`bên cấp`, `aud`/`bên nhận`; nhãn ngoặc chung bên dưới. | ≈45,0 / 46,1 / 46,8 từng thẻ vào đúng lúc VO nói "hết hạn", "bên cấp", "bên nhận" (thẻ trước ở lại). | `claim_*`, `app_req`, `sub` | thẻ rộng 220, cao 150: x 180–400, 430–650, 680–900; y 450–600; ngoặc + `app_req` y 625–690 | ba tone cùng họ, cao dần nhẹ |
| **B7b** | 47,35–51,16 | Hai dòng luật hiện dưới ba thẻ; viền đứt nét của ba thẻ giữ (nghĩa "tuỳ chọn"). | ≈47,8 `opt_std` hiện; ≈49,6 `app_decides` hiện. Không đổi thẻ. | `opt_std`, `app_decides`, `sub` (giữ ba thẻ) | `opt_std` y 740–840 (2 dòng); `app_decides` y 880–980 | beep tăng nhẹ |
| **B8a** | 51,46–55,76 | Quét sang. Dòng thời gian ngang: ba mốc `token phát` · `đăng xuất` · `hết hạn` đối xứng (x=270, 540, 810); thanh sáng chạy từ mốc 1 đến mốc 3 (đi qua `đăng xuất`). | ≈52,5 mốc xuất hiện; ≈53,0–55,0 thanh chạy hết dòng thời gian, đi xuyên mốc `đăng xuất` (không bị cắt). | `st_verify`, `tl_marks`, `still_valid`, `sub` | trục y 560–620; nhãn mốc y 640–680 (30–34 px, ±90 px quanh tâm mốc); `still_valid` y 740–860 (2 dòng) | hum đều; tone nhẹ khi thanh đi hết |
| **B8b** | 55,76–61,14 | Dưới trục thêm ô `danh sách thu hồi` (ô của server). Mốc `đăng xuất` thả một "thẻ ghi" vào ô; đoạn thanh sau `đăng xuất` chuyển sang nét đứt (nghĩa "đã chặn" bằng nét + ký hiệu, không dùng chữ mới). Giọng trung tính. | ≈56,2 ô hiện; ≈57,2 thẻ thả vào; ≈58,0 đoạn thanh đứt. Một chuyển động chính. | `deny_box`, `deny_note`, `src_owasp2`, `sub` (giữ trục + mốc; `still_valid` mờ) | `deny_box` y 780–900 (x 330–750); `deny_note` y 940–1040 (2 dòng); `src_owasp2` y 1070–1105 | click rơ-le khi thả thẻ; không báo động |
| **B9a** | 61,44–64,4 | Quét sang. Hình soi token (như B1, thu nhỏ) ở trên, tấm kết luận bên dưới. | ≈62,0 hình soi hiện; ≈62,6 `sum_sig` hiện. | `st_verify`, `sum_sig`, `sub` | token thu nhỏ y 440–700 (dùng đúng 7 dòng, chữ ≥ 30 px, nên tấm soi vẫn là khung 720 px); `sum_sig` y 760–900 (3 dòng) | hum |
| **B9b** | 64,4–66,84 | `sum_sig` giữ; tấm ý kiến viền đứt nét (có chữ "Theo mình") hiện bên dưới, tách khỏi phần sự thật. | ≈64,6 tấm ý kiến vào. Giữ ≥ 2,2 s đến hết VO + gap. | `opinion`, `sub` | `opinion` y 960–1090 (2 dòng) | tone đơn cuối; nhạc dịu |
| **B10** outro | 66,84–69,64 (+ đuôi đến 70,5) | Hình soi tối dần, đường quét ngừng, chrome sang `STANDBY` (ending "screen to standby" của style). Giữ tấm `opinion` mờ đi trước khi tối. | ≈66,9 mờ tấm; ≈67,3–68,5 grain/scanline giảm; belt dừng; sáng tắt. Không thêm câu nói. | `st_standby`, `tts_label`, `sub` (outro: `Follow kênh và ấn thích để` / `không bỏ lỡ video mới!`) | `st_standby` y 262–296; `tts_label` y 1270–1300 (30 px, tracking rộng); phụ đề y 1330–1440 | tiếng belt dừng (thump nhẹ), power-down hạ cao độ ngắn; đuôi im |

## Giữ hình để đọc (không thêm lời đọc)

Các mốc `vo.json` đã chốt; không tạo lại TTS, không dùng `--gap-before`. Hình giữ đủ lâu bằng cách: (1) phần tử mới vào đúng từ VO tương ứng; (2) mọi phần tử giữ **đến hết nhịp + 0,3 s lặng** (tức đến lúc quét chuyển cảnh bắt đầu); (3) phán xét (tem False, nhãn 'Theo mình') ≥ 1,5 s; (4) code B5 hiện từ 31,6 (trong quét B4→B5) đến 37,7, tức ≥ 6 s. Quy tắc nhãn "chữ ÷ 4,5 + 1,5 s" của STYLE §4 **không đạt** cho các dòng dài (vd. `owasp_rule` 52 ký tự, `still_valid` 56 ký tự; cần 12–14 s) vì nhịp VO chỉ 3–6 s; các dòng này lặp lại đúng điều đang được đọc và có cả phụ đề; nếu fact-checker/QA muốn đọc thoải mái hơn, phương án (quyết sau, **đổi mốc vo.json nên phải dựng lại TTS và làm lại prepare.py**): thêm khoảng lặng 1,0–1,5 s bằng `--gap-before` trước nhịp 5 (đọc code), nhịp 7 (ba claim), nhịp 8 (hai mệnh đề), vẫn dưới trần 88 s (cộng thêm ≈ 3–4,5 s). Mặc định **không** làm.

## Phụ đề

- Chữ = `text` của từng nhịp trong `vo.json`, thay "ba phần" → "3 phần" và "một ký tự" → "1 ký tự"; ≤ 2 dòng × 30 ký tự, mỗi cụm ≥ 1,5 s (mục tiêu 1,8 s). Giữ nguyên chữ Latin `JWT`, `OWASP`, `token`, `Python` (không dùng `tts_text`: `jay double-u tee`, `oh wasp` **không bao giờ** hiện lên hình).
- Không ngắt giữa cụm (GLUE): `JWT đã ký`, `Theo OWASP`, `Theo chuẩn`, `Theo mình`, `thời điểm hết hạn`, `danh sách thu hồi`, `Đổi 1 ký tự`, `3 phần`, `chữ ký`, `bên cấp`, `bên nhận`. Chuẩn hoá NFC, dùng `split(' ')`.
- Phụ đề **không che** `ex_channel`, `real_demo`, `src_*`, `tts_label` (mọi chữ nhỏ nằm trên y 1300). Nhịp 9 chia hai cụm: câu 1 (61,44–64,4), câu 2 "Theo mình, hãy kiểm xong rồi mới tin." (64,4–66,24) rất ngắn: gộp cụm hiện đến 66,8 để ≥ 1,5 s.

## Code trên màn hình (B5)

Trích `research/code/snippet.py`, hàm `verify`; mọi dòng ≤ 27 ký tự (dòng dài nhất `  ok = hmac.compare_digest(` = 27). Chạy lại bằng `python3 -I research/code/demo.py`. Nhãn `Python 3 · khoá giả · bản minh hoạ` phía trên, `demo: chỉ kiểm chữ ký và exp` phía dưới.

```text
def verify(tok, now):
  h, p, s = tok.split(".")
  want = sign(h + "." + p)
  ok = hmac.compare_digest(
    want, s)
  if not ok:
    return False
  c = json.loads(dec(p))
  return c["exp"] > now
```

Highlight theo nhịp VO: `want = sign(...)` (tính lại chữ ký) → `ok = hmac.compare_digest(` + `want, s)` (so sánh) → `c = json.loads(dec(p))` (đọc thông tin trong token). Không hiện `sign`, `dec`, `KEY` hay khoá demo.

## Sơ đồ kỹ thuật cần dựng

Quan hệ (để producer dựng đúng): token ba phần; `payload` đọc được không cần khoá; chữ ký chỉ kiểm "chưa bị sửa"; verify tuần tự.

```mermaid
flowchart LR
  T["token giả (JWS compact)<br/>header . payload . signature"] -->|"đổi dạng base64url<br/>không cần khoá"| P["payload đọc được<br/>sub / role / exp"]
  T -->|"tính lại chữ ký bằng khoá giả<br/>so sánh bằng compare_digest"| V{"khớp?"}
  V -- "không (đổi 1 ký tự)" --> F["verify: False"]
  V -- "có" --> C["đọc claim, kiểm exp<br/>(demo: chỉ exp; app kiểm thêm iss, aud nếu yêu cầu)"]
  C --> R["verify: True nếu exp còn hạn"]
  S["server: danh sách thuật toán được phép"] -. "quyết định" .-> V
  A["alg trong header token"] -. "không quyết định" .-x S
```

Wireframe B1 (frame 0; trục x=540; đơn vị px):

```text
y 262          SCANNING                      (chrome, tâm 540)
y 305   Ví dụ giả định: token và khoá giả
y 350     header   payload   signature       (chú giải 3 nhãn)
y 410  +------------------------------------+ x 180..900
       | eyJhbGciOiAiSFMyNTYi  (header, 2 d)|
       |[eyJzdWIiOiAiNDIiLCAicm  ...       ]|<- hộp khoanh payload (3 dòng)
       | ...signature (2 dòng)              |
y 740  +------------------------------------+
y 745                    |  (mũi tên x=540)
y 820  +------------------------------------+
       | {"sub": "42",                      |
       |  "role": "user",                   |
       |  "exp": 2000000000}                |
y 990  +------------------------------------+
y 1020     Chỉ đổi dạng (base64url),
           không cần khoá
y 1330 [ phụ đề 2 dòng x 30 ký tự ]          (đáy 1440)
```

Wireframe B4 (cuối nhịp):

```text
y 410   Chữ ký: kiểm tra nội dung chưa bị sửa
y 530  +----- payload gốc -------------------+
       | eyJzdWIiOiAiNDIiLCAic.. (3 dòng)   |
       |                   ✓ verify: True   |
y 790  +------------------------------------+
y 830  +----- Đổi 1 ký tự payload -----------+
       | eyJzd[A]IiOiAiNDIiLCAic.. (3 dòng) |  [..] = khung đứt nét
       |                  ✗ verify: False   |
y 1090 +------------------------------------+
y 1115   Kết quả thật từ demo
```

Wireframe B7:

```text
y 450  [ exp      ] [ iss      ] [ aud      ]   x 180..400 | 430..650 | 680..900
       [ hết hạn  ] [ bên cấp  ] [ bên nhận ]   (viền đứt nét = tuỳ chọn)
y 625  \_____ ứng dụng yêu cầu thì kiểm _____/
y 740    Theo RFC 7519: đều là tuỳ chọn
         (OPTIONAL)
y 880    Ứng dụng quyết định cái nào bắt buộc
```

Wireframe B8:

```text
y 560   o----------------o----------------o        x=270 | 540 | 810
        token phát       đăng xuất        hết hạn
        ==== thanh sáng chạy hết, qua đăng xuất ====
y 740   Chưa hết hạn → vẫn dùng được,
        nếu server không lưu thêm gì
y 780   [ danh sách thu hồi ]   (ô của server, B8b)
y 940   Thêm danh sách thu hồi = server phải nhớ thêm
y 1070  Nguồn: OWASP
```

## Âm thanh (cue map; mốc cuối cùng chốt theo `words.json`)

- Palette theo STYLE §7: một họ âm console (sine + hài bậc 2, mép mềm): chirp quét, tone đơn, tone cao dần; foley máy: hum belt/động cơ, buzz đường soi (120 Hz + nhiễu lọc) khi đường quét chạy, servo ngắn khi zoom, relay click cho highlight và hộp, thump khi dừng, power-down hạ cao độ cuối. Không báo động hai tone cho False (chỉ một thump khô). Score: pizzicato rất nhẹ, tremolo dây rất khẽ giữ ở B4b; không piano.
- Mix: nhạc ≈ 14 dB dưới lời, duck −10 dB; foley −6 dB dưới lời; không năng lượng dưới 50 Hz; −14 LUFS, true peak ≤ −1 dBTP. Tone phán xét không đặt chồng lên chữ đang đọc: tem True/False hạ vào chỗ nghỉ cụm.
- Khoảng lặng thật: nhạc/foley về hum ở B4b (30,2–31,6) quanh tem False; không thêm khoảng lặng bằng `--gap-before`.
- Danh sách hit chung cho `mix.py` và `film.js` (`window.EV`), nhịp chốt vào lưới BPM do producer chọn sao cho các điểm sweep (liệt kê ở mục Bố cục chung) rơi trên ô nhịp ± 1 khung.

## Chỗ lệch có chủ ý (CLAUDE.md luật 10 và STYLE.md)

- Phụ đề: căn tâm x=540, rộng ≤ 720 (STYLE.md đặt ở góc trái dưới; bỏ vì luật 10).
- Dòng code và các hàng token căn trái trong panel (đúng ngữ pháp code/chuỗi), panel căn tâm 540 theo nét mực của dòng dài nhất.
- B7: ba thẻ đối xứng quanh 540; B8: ba mốc đối xứng (x=270/540/810) (mốc "đăng xuất" ở giữa không theo tỉ lệ thời gian thật, chỉ minh hoạ thứ tự).
- B6: hai ô xếp dọc, cùng tâm x=540 (không đối xứng trái/phải vì có thứ bậc "ai quyết định").
- Quét chuyển cảnh và đường quét re-scan chạy hết bề ngang 0–1080 (có thể vượt ngoài khung an toàn trong ≤ 0,5 s); lúc đó không có chữ cần đọc.
- Không có cận cảnh làm chữ bị cắt. Camera chỉ đẩy ≤ 3% ở B1 và ≤ 3% ở B9a.

## Việc cần fact-check lại (delta) và việc cần báo

1. Delta chữ MỚI ở mục "Chữ trên màn hình" (ô "Chữ MỚI"); đặc biệt `HS256` trong danh sách server (có thể bỏ mục) và chữ trạng thái máy `SCANNING/REVIEW/VERIFY/STANDBY`.
2. Hình B3 có `✗ password`: chỉ là nhãn trong ô giả, **không** hiện giá trị hay chuỗi trông như mật khẩu; "Ví dụ của kênh: mật khẩu" tách khỏi "Nguồn: OWASP JWT Cheat Sheet" (m2).
3. B8: "đoạn thanh đứt sau `đăng xuất`" là minh hoạ cho "thêm danh sách thu hồi cũng được" (OWASP: deny list). Không có chữ mới nói "bị từ chối/chặn"; nếu fact-checker thấy hình ngụ ý nhiều hơn VO, bỏ hiệu ứng đứt nét và chỉ để ô và thẻ thả vào.
4. B4: `verify: True` ở thẻ A là kết quả của `verify(token gốc, now=1900000000)` (đã gồm kiểm `exp`); không nói "chữ ký đúng ⇒ True" tuyệt đối.
5. Ghi chú nhịp 1: ngắt dòng token và pretty-print JSON là trình bày, chuỗi gốc không đổi; producer assert `"".join(rows) == token` trong `onscreen_sec07.py`.
6. Phát âm cần người nghe (theo `tts-notes.md`): **OWASP** (`oh wasp`, ASR nghe `owasd`; nhịp 3 và 8) kỹ nhất; **JWT** (`jay double-u tee`, nhịp 1, 2 ×2); token, Python lướt. Phụ đề vẫn là `JWT`, `OWASP`.
7. Không có vấn đề kỹ thuật của script cần quay lại fact-check ở bước storyboard (script không bị sửa). Chữ ký/`exp` trong code vẫn như đã duyệt; không có `alg=none`, không giả token vượt xác thực.

## Metadata đăng bài (nháp)

- **Tiêu đề:** JWT có thực sự an toàn?
- **Mô tả:**
  JWT đã ký (JWS) có chữ ký, nhưng phần nội dung (payload) chỉ được đổi dạng base64url chứ không bị giấu: ai cầm token cũng đọc được, nên đừng để thông tin nhạy cảm trong đó. Chữ ký chỉ cho biết nội dung chưa bị sửa.
  Demo Python (khoá và token giả): đổi 1 ký tự payload thì bước verify báo False. Máy chủ nên tự quy định thuật toán được phép chứ không để token tự chọn, rồi kiểm các claim ứng dụng yêu cầu như exp, iss, aud (theo RFC 7519 các claim này là tuỳ chọn). Thu hồi sớm cần thêm danh sách thu hồi, khi đó phiên không còn hoàn toàn không lưu trạng thái (theo OWASP).
  Nguồn: RFC 7519, RFC 7515, RFC 8725, OWASP JWT Cheat Sheet, tài liệu Python hmac.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
- **Hashtag:** #baomat #jwt #authentication #python #laptrinh #Shorts
- Ghi chú: không đưa mã tập (SEC-07) vào tiêu đề/caption; số viết bằng chữ số, khớp phụ đề; tập này không phải EXP nên không thêm dòng "tình huống giả định"; token/khoá là giả (đã nêu trên hình). Câu "theo mình, hãy kiểm xong rồi mới tin" là ý kiến, nếu trích vào mô tả thì giữ "Theo mình". `publisher-prep` hoàn thiện link nguồn (hạng A trong `research/sources.md`) và gắn nhãn AI theo từng nền tảng.

## Ghi chú cho motion-producer

- Đọc `series/tech-shorts/style.md`, `production-lemo.md`, `~/lemo-opuscar/styles/security-xray/STYLE.md` và `~/lemo-opuscar/DIRECTOR.md` trước; đọc `DEMO.md` **sau** khi viết `video/TREATMENT.md`. Treatment phải khác demo ≥ 4/6 mục (DIRECTOR §11): vật (token ba khối, không hành lý/cua), nội thất (màn hình soi toàn khung, không buồng/cửa kính/sân bay), họ màu nhấn (đã định lại chú giải), cấu trúc (một vật, ba phán xét, một rescan; không "ca làm việc"), mở đầu (token đã được soi sẵn, khoanh và đọc, không tự-kiểm), kết ("STANDBY" nhưng không có bảng tổng kết), camera (khung khoá + đẩy nhẹ, không CT), nhạc.
- **Không dùng CT** và không có "thiết bị thật": mọi hình là hư cấu, không logo, không tên hãng.
- Hình soi của chữ (token, payload) là "ảnh độ dày của chữ": vẽ glyph mono trên dải màu của lớp vật liệu; **ưu tiên đọc được** hơn hiệu ứng: nếu edge-enhance/grain làm chữ mờ ở 720 px thì giảm cường độ cho vùng chữ, đo tương phản ≥ 7:1 trên frame render.
- Ngắt token 7 dòng và chuỗi payload bị sửa phải lấy bằng code (`onscreen_sec07.py`): `rows == [20,20,22,22,20,22,21]` ký tự (tôi đếm tay, **producer xác minh bằng `len()`, không tin số này**), assert `"".join(rows)` khớp `output.txt` dòng [1], assert `verify(one) is False` cho payload sửa chỉ số 5 và ký tự thay là `A` (khớp `demo.py`). Khoá `fake-lab-key-` không bao giờ đi vào `film.js` hay `strings.vi.json`.
- Mốc B5, B7, B8 nhịp con là ước lượng theo tỉ lệ ký tự (xem comment từng dòng); chốt bằng `align.py`. B9b rất ngắn (≈ 1,8 s VO): giữ tấm ý kiến đến 66,8.
- Số đo trước QA: xem frame render của hook (frame 0, 3 s), mỗi nhịp, mỗi chuyển cảnh (đặc biệt 31,5–31,9 tem False → code) và outro; đo `(left+right)/2 = 540 ± 1 px` cho chrome, tấm soi, thẻ, ô, tấm phụ đề, outro và cụm chính; kiểm không có chữ chồng (đặc biệt B3b: bốn khối chữ, B6: hai ô + hai dòng + nguồn); xem trên điện thoại thật nếu có.
- Font: Be Vietnam Pro hoặc Inter Tight (OFL, subset vietnamese) + IBM Plex Mono (OFL, tắt ligature); kiểm glyph `✓ ✗ → ·`; thiếu thì vẽ bằng hình học và ghi `assets/LICENSES.md` / BUILD-NOTES.
- Không dùng màu để phân đúng/sai: luôn có `✓`/`✗` và chữ. Không hiện `none`/`alg=none` ở bất kỳ đâu.
- Poster: khung có thông tin chính (B1 frame 0 hoặc B4b khi cả hai tem hiện), không chọn khung giữa chuyển động quét.
