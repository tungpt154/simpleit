# Storyboard — SEC-09 CORS có phải cơ chế bảo mật API? (pictogram-motion, 1080×1920, 24 fps)

- **Công cụ chính:** lemo-opuscar, style `pictogram-motion` (Pictogram Motion). Lý do và kết quả kiểm: mục "Chọn style".
- **Block/component:** không dùng Remotion/Hyperframes. Engine chép từ `~/lemo-opuscar/styles/pictogram-motion/demo/` (`engine.js`, `film.js`, `mix.py`), khổ 1080×1920. Cấu trúc tập theo `series/tech-shorts/production-lemo.md` (`align.py` → `prepare.py` → `TREATMENT.md` → `film.js` → `mix.py` → `build.sh`).
- **Nhạc / SFX:** bộ gõ điện tử + pluck/mallet, do `video/mix.py` tự tổng hợp (không sample ngoài); ghi `assets/LICENSES.md`.
- **Giọng đọc:** VieNeu v3 Turbo, Hải Đăng. Mốc thật theo `assets/audio/vo.vi/vo.json` (bỏ qua nhịp giả "401" dài 0 s): VO hết 72,82 s; outro 73,72–76,52; tổng 76,52 s; DUR dự kiến ≈ 78 s gồm đuôi nhạc. Nhãn "Giọng đọc tạo bằng TTS (AI)" ở cảnh cuối. Còn ~10 s dư so với trần 88 s: KHÔNG thêm lời; dùng để giữ chữ đủ lâu và để nhạc thở.
- **Tái sử dụng đa ngôn ngữ:** mọi chữ là biến (`strings.vi.json`, key ở bảng dưới); pictogram vẽ bằng hình học, không bake chữ. Hiện chỉ làm bản vi.

## Chọn style (ghi lý do và kết quả kiểm)

**Telestrator (ứng viên của brief): LOẠI.** Đã đọc `~/lemo-opuscar/styles/telestrator/STYLE.md`: style dựng trên footage thật của trận bóng (§1: "Real match footage is the ground", §10 phải tìm/xin footage, đóng băng và vẽ lên hình thật, đồng hồ theo khung nguồn). Tập này không có footage; khớp ALG-15 đã loại.

**Chọn `pictogram-motion`.** Đã đọc STYLE.md của 5 ứng viên gợi ý:
- `map-explainer`: nền là địa hình/ảnh vệ tinh thật, dữ liệu phát sáng theo địa lý. Không có "bản đồ" cho CORS: loại.
- `flat-space-explainer`: đi xuyên các bậc kích thước, nhân vật dẫn đường: không hợp "ai được đọc"; loại.
- `printed-long-take`: một cú máy 3D xuyên cảnh khắc, chữ nằm trong thế giới (bảng, tấm), khó chứa code và sơ đồ có điều kiện: loại.
- `one-line`: một nét liền, chữ viết tay, không thể hiện code 7 dòng và bảng chữ chính xác: loại.
- `pictogram-motion`: mỗi thẻ = một pictogram làm một việc + tiêu đề lớn; "chapter = màu" hợp với phân biệt ai đang gọi API (trình duyệt / client ngoài trình duyệt / có token); "một động từ cho mỗi vật" hợp việc gửi, hỏi trước, chặn đọc; ký hiệu ✓/✗ vẽ bằng hình học nên không dựa vào màu. Hợp nhất.

**Khác các style đã dùng ở SEC:** SEC-02 `halftone-dossier`, SEC-03 `spy-titles`, SEC-04 `briefing-board`, SEC-05 `visual-investigation`, SEC-06 `glass-product`; SEC-01 `ascii-crt`; theo brief các tập đang dựng: SEC-07 `security-xray`, SEC-08 `blueprint` (brief 094 ghi `blueprint`, không phải `circuit-board`; cần xác nhận), SEC-10 `instruction-manual`. Cũng khác pilot: ALG-01 `dark-keynote`, SYS-01 `game-show`, SWE-01 `living-screencast`, IT-01 `transit-map`, AI-01 `whiteboard`, EXP-01 `oscilloscope-math`.

**KẾT QUẢ GREP, nói thật:** phiên này KHÔNG có công cụ shell, nên KHÔNG chạy được `grep`. Tôi chỉ xác nhận bằng cách đọc: brief 088, 093, 094, 096 (style ứng viên ở trên) và ghi chú pilot 061–067 trong memory. KHÔNG kiểm được tập 068–087 và 089–091 (ALG-02..20 và các tập khác). Trước khi viết TREATMENT, producer PHẢI chạy:
`grep -rilE "pictogram-motion" episodes/*/video/TREATMENT.md episodes/*/brief.md episodes/*/storyboard.md`
Kết quả mong đợi: chỉ các dòng của tập 095. Nếu có tập khác dùng: dừng, báo lại để đổi (phương án dự phòng yếu hơn: `one-line`, `printed-long-take`).

**Chỗ không hợp hoàn toàn (ghi cho producer):**
1. STYLE.md là cảnh "một pictogram + tiêu đề rất lớn" bố cục ngang; tập cần code (7 dòng) và nhãn dài. Giải pháp: pictogram trên sun disc phía trên; code/nhãn nằm trên tấm đặc màu mực (opaque), hoa văn lưới chạy mờ ở nền. Tiêu đề lớn 900-weight chỉ dùng cho kết quả chính (✓ đọc được, 401, câu chốt), không bắt buộc ở mọi thẻ.
2. Phụ đề của style nằm trái dưới; tập này căn giữa x=540 (luật 10), ghi ở "Chỗ lệch có chủ ý".
3. HUD mono "07 / N" của style: KHÔNG dùng số thứ tự (tránh giống chip mã tập); chỉ dùng thanh tick tiến độ 8 vạch, không chữ số.
4. §10 DIRECTOR: treatment phải khác DEMO của style ≥ 4/6 mục. Đề xuất khác: vật (client/máy chủ/khoá/chốt, không phải thời tiết), bộ màu riêng, cấu trúc "câu chuyện bằng pictogram" theo chương, mở đầu "giữa hành động" (đủ thông tin từ frame 0), kết "một thẻ giữ lâu", nhạc bộ gõ điện tử. Đọc DEMO.md SAU khi viết TREATMENT.

**Bảng màu đề xuất (tên tự đặt, producer chốt 5 tông mỗi màu):** nền trung tính tối `#14181F`, kem `#F3EBDD`; chương A "chàm" `#3F5BD8` (trình duyệt: nhịp 2, 4, 5, 7); chương B "đất nung" `#D9663A` (ngoài trình duyệt: nhịp 1, 3); chương C "lục rêu" `#4F9A5F` (token/kiểm quyền: nhịp 6); nhịp 8 + outro nền trung tính tối với điểm nhấn vàng nghệ `#E8B23A`. Đúng/sai luôn có ✓/✗ + chữ, không chỉ dựa vào màu. Tương phản chữ/nền ≥ 7:1 trên frame render.

## Chữ trên màn hình (liệt kê MỌI chữ/số; fact-checker kiểm bảng này)

Nguồn: `research/code/onscreen_sec09.py`, `demo.py`, `output.txt`, `curl_output.txt` (curl 8.7.1, Python 3.9.6). Cột **Δ** = "script" (đã nằm trong cột On-screen/Code của `script.vi.md` v1.1, đã qua fact-check) hoặc **MỚI** (do storyboard thêm; cần delta fact-check). Domain `*.example`, `127.0.0.1`, cổng ngẫu nhiên (hiện `PORT`), token giả (KHÔNG hiện chuỗi token), dữ liệu giả.

| Cảnh (giây theo vo.json) | Key | Chữ / số hiện trên hình | Loại | Nguồn | Δ |
|---|---|---|---|---|---|
| Mọi cảnh 0–76,52 | `sub` | phụ đề = đúng văn bản VO từng nhịp (cột `text` của vo.json, giữ chữ Latin CORS/API/curl/GET…; "401" viết số) + câu outro | FACT (theo VO đã duyệt) | vo.json, script v1.1 | script |
| Mọi cảnh | `ticks` | thanh 8 vạch tiến độ (không chữ) | — | — | MỚI (hình, không chữ) |
| B1 (0–6,24) | `tag_1` | `ngoài trình duyệt` | FACT (curl không phải trình duyệt) | S11 | MỚI |
| B1 | `lbl_api` | `API` (nhãn dưới pictogram máy chủ) | FACT (tên) | — | MỚI |
| B1 | `badge_cors` | `CORS bật cho app.example` | FACT | S11, S9 | script |
| B1 | `lbl_curl` | `curl 8.7.1, chạy thật trên máy local` | FACT | `curl_output.txt` | script (m1) |
| B1 | `cmd_curl` | `curl -H \` / ` "Origin: http://other.example" \` / ` http://127.0.0.1:PORT/public` (3 dòng; shell hợp lệ nhờ `\`; dòng dài nhất 33 ký tự, 34 px mono ≈ 673 px ≤ 720; nếu đo vượt thì 30 px) | FACT | `curl_output.txt` [1] | script (dạng dòng lệnh đã duyệt ở fact-check m1; chia dòng MỚI, chạy lại đúng văn bản đã chia) |
| B1 | `res_read` | `đọc được` + ✓ | FACT | S11 | script |
| B1 | `res_body` | `{"data": "du lieu gia"}` | FACT (output thật) | `curl_output.txt` [1] | MỚI |
| B1 | `cond_token` | `khi API không đòi token` | FACT (điều kiện) | S11, S9 | script |
| B1 | `lbl_fake` | `dữ liệu giả` | nhãn | — | script |
| B2 (6,54–14,70) | `tag_2` | `trình duyệt` | FACT | S1, S2 | MỚI |
| B2a | `def_origin` | `origin = giao thức + tên miền + cổng` | FACT | S2, S1 | script (đã cắt khỏi VO, còn ở hình) |
| B2a | `org_a` · `org_b` · `neq` | `http://app.example` · `http://other.example` · `≠` | FACT (ví dụ) | S2 | script |
| B2b | `cap_default` | `Thông thường: JS origin khác không được đọc` | FACT (giữ hedge) | S2 | script (m2) |
| B2c | `hdr_acao` | `Access-Control-Allow-Origin:` / `http://app.example` (khung header, 2 dòng) | FACT | S1, S2 | script |
| B2c | `cap_cors` | `CORS: máy chủ cho origin nào đọc` | FACT | S1, S2 | script |
| B2c | `src_mdn` | `Nguồn: MDN` | nguồn | S1, S2 | script |
| B3 (15,00–24,60) | `tag_3` | `ngoài trình duyệt` | FACT | S11 | MỚI |
| B3a | `lbl_demo` | `Demo · Python 3` (chỉ nhịp này) | FACT | S11 | script (m1) |
| B3a | `cap_a` | `(a) server cho origin A` | nhãn | S11 | script (comment code) |
| B3a | `code_a` | `A = "http://app.example"` · `x.send_header(` · `  "Access-Control-"` · `  "Allow-Origin", A)` | FACT (chạy được, từ `onscreen_sec09.py`; dòng `A = ...` là dòng 4 của file) | S11 | script (đoạn a) + dòng `A =` MỚI |
| B3b | `cap_b` | `(b) client Python gửi origin B` | nhãn (script ghi "gui" không dấu) | S11 | MỚI (chỉ sửa dấu) |
| B3b | `code_b` | `B = "http://other.example"` · `q = u.Request(` · `  "http://127.0.0.1:%d"` · `  % S.server_port,` · `  headers={"Origin": B})` · `d = u.urlopen(q).read()` · `print(d)   # b'{}'` (mọi dòng ≤ 27 ký tự) | FACT | S11 | script (đoạn b) + dòng `B =` MỚI |
| B3b | `out_body` | `b'{}'` + `origin lạ vẫn đọc được` | FACT | S11 | script |
| B3b | `lbl_fake` | `dữ liệu giả` | nhãn | — | script |
| B3c | `cap_py` | `Python, không phải trình duyệt` | FACT | S11 | script |
| B4 (24,90–32,42) | `tag_4` | `trình duyệt` | FACT | S4 | MỚI |
| B4 | `blk_names` | `trình duyệt` · `máy chủ` · `JS` (tên khối sơ đồ) | FACT (tên) | S4 | MỚI |
| B4a | `cap_simple` | `Yêu cầu đơn giản (vd. GET thường):` / `vẫn tới máy chủ` | FACT | S4 §4.4, S2 | script (m3) |
| B4a | `cap_send` | `Không chặn việc gửi` | FACT | S4 §4.4, S2 | script |
| B4b | `cap_block` | `Trình duyệt chặn JS đọc phản hồi` | FACT (mô phỏng chỗ chặn) | S4 §4.10, S1; S11 | script |
| B4b | `chip_sim` | `Mô phỏng` (gắn ngay chốt chặn) | nhãn bắt buộc | S11 | script |
| B5 (32,72–42,00) | `tag_5` | `trình duyệt` | FACT | S1 | MỚI |
| B5a | `cap_pre` | `Kèm Authorization → preflight` | FACT | S1, S4 | script |
| B5a | `arr1` | `OPTIONS: hỏi trước` | FACT | S1 | script |
| B5c | `arr2` | `Yêu cầu thật: chỉ gửi nếu preflight qua` | FACT | S1, S4 §4.4 | script |
| B5 | `chip_sim` | `Mô phỏng` | nhãn bắt buộc | S11 | script |
| B6 (42,30–51,90) | `tag_6` | `kiểm quyền` | FACT | S9 | MỚI |
| B6a | `row1` | `/private` · `không token` → `401` + ✗ | FACT | S11, `curl_output.txt` [2] | script |
| B6a | `chip_origin` | `Origin: http://app.example` | FACT (curl [2], "dù origin được phép") | `curl_output.txt` [2] | MỚI |
| B6b | `row2` | `/private` · `có token` → `dữ liệu giả` + ✓ ; nhãn dưới khoá `token giả` | FACT | S11, `curl_output.txt` [3] | script (`token giả` MỚI) |
| B6c | `cap_authz` | `Kiểm quyền ở từng endpoint` / `(OWASP)` | FACT | S9 | script |
| B6c | `src_owasp` | `Nguồn: OWASP REST Security` | nguồn | S9 | script |
| B7 (52,20–61,08) | `tag_7` | `cấu hình CORS` | nhãn | S3, S10 | MỚI |
| B7a | `row_bad` | `Quá rộng: phản chiếu mọi origin + đăng nhập` + ✗ | FACT | S10, S3 | script |
| B7a | `plate_csrf` | `CORS ≠ chống CSRF` | FACT (không tuyệt đối) | S10, S8 | script |
| B7a | `src_mdn_ps` | `Nguồn: MDN, PortSwigger` | nguồn | S3, S10 | script |
| B7b | `row_good` | `Chỉ cho origin cần thiết` + ✓ | FACT (khuyến nghị) | S9, S3 | script |
| B8 (61,38–72,82) | `tag_8` | `tóm lại` | nhãn | — | MỚI |
| B8a | `take_cors` | `CORS: JS origin khác có được đọc không` | FACT | S1, S2 | script |
| B8a | `take_api` | `Bảo vệ API: token + kiểm quyền` | FACT | S9 | script |
| B8b | `opinion` | `Theo mình: CORS là cài đặt cho trình duyệt, không phải khoá cửa API` | **OPINION** (khung viền đứt nét + từ "Theo mình"; không chỉ dựa vào màu) | — | script |
| Outro (73,72–76,52) | `tts_label` | `Giọng đọc tạo bằng TTS (AI)` | nhãn bắt buộc series | `style.md` | series |

**Chữ MỚI cần delta fact-check:** `tag_1..8` (`ngoài trình duyệt`, `trình duyệt`, `kiểm quyền`, `cấu hình CORS`, `tóm lại`); `lbl_api` `API`; `res_body` (`{"data": "du lieu gia"}`); `blk_names` (`trình duyệt`, `máy chủ`, `JS`); `chip_origin` (`Origin: http://app.example`); `token giả`; dòng code `A = "http://app.example"` và `B = "http://other.example"` (có trong file chạy được, không có trong đoạn script; phải chạy lại `python3 -I research/code/onscreen_sec09.py` đúng văn bản trên hình); chia dòng lệnh curl; caption `(b) client Python gửi origin B` (sửa dấu); `ticks`. Không có số liệu mới ngoài `8.7.1`, `3`, `401`, `127.0.0.1`. Không có chữ ngoài bảng. Không nhắc "xem tập CSRF" ở bất kỳ đâu trên hình (ràng buộc m6).

## Bố cục chung (1080×1920, trục x=540)

- Khung nội dung **x=180–900, y=250–1470**. Phụ đề: dải mực đặc màu chương, căn tâm x=540, rộng ≤ 720, ≤ 2 dòng × 30 ký tự, 40 px, **y=1330–1440**. HUD tick y 250–280, chip chương y 296–336 (30 px mono, tracking rộng), sân khấu (pictogram trên sun disc) y 360–~1000, tấm chữ/code y ~1000–1300. Hoa văn lưới tràn khung, chạy ở độ tương phản thấp; mọi chữ nằm trên tấm đặc. Mọi cụm chính, tấm, chip, phụ đề, outro cùng trục x=540; đo bằng tâm nét mực (`actualBoundingBox`) cùng `letterSpacing` lúc vẽ.
- Cỡ chữ: kết quả lớn 64–96 px (weight 900, Inter Tight); nội dung 36–40 px; code 34 px JetBrains Mono (tắt ligature, `letterSpacing` ≠ 0); nhãn ≥ 30 px; phụ đề 40 px. Code ≤ 8 dòng, highlight dòng đang nói.
- Mỗi nhịp con tối đa **một chuyển động chính** và ≤ 4 nhóm chữ mới cùng lúc; phần tử cũ ra trước khi phần tử mới vào.
- **Frame 0 hiện đủ thông tin:** B1 thấy trọn pictogram API + badge CORS, nhãn curl, lệnh curl 3 dòng, `đọc được`, `khi API không đòi token`, `dữ liệu giả`. Không cận cảnh cắt chữ. Cận cảnh/zoom chỉ sau khi đã hiện trọn một lần.
- Pictogram (round-cap, hình học, ≤ 2 tông mỗi cái, không logo, không biểu tượng Python thật): máy chủ = 3 viên capsule chồng + đĩa trạng thái; curl/terminal = khung bo + chevron và gạch thanh; trình duyệt = khung bo + 3 đĩa + thanh; client Python = tờ giấy có dòng + tam giác chạy (không dùng logo rắn); khoá/token = đĩa + thanh + răng; chốt chặn = cần chắn (thanh + 2 đĩa); đăng nhập = thẻ ID (khung, đĩa, hai thanh); ✓ ✗ = thanh round-cap.

## Beats (mốc theo `vo.json`; mốc nhịp con là ước lượng theo tỉ lệ ký tự, chốt lại bằng `align.py` → `words.json`)

Chuyển cảnh theo lưới (hàng trượt) chỉ nằm trong khoảng lặng 0,3 s giữa các nhịp, không che lời: 6,24–6,54 · 14,70–15,00 · 24,60–24,90 · 32,42–32,72 · 42,00–42,30 · 51,90–52,20 · 61,08–61,38; riêng 72,82 → 73,72 là khoảng lặng 0,9 s trước outro.

| Beat | Thời gian | Visual | Chuyển động | Text overlay (key) | Vị trí (y) | Âm thanh |
|---|---|---|---|---|---|---|
| **B1** hook | 0,00–6,24 | Chương B (đất nung). Từ frame 0: pictogram máy chủ `API` trên sun disc, badge dưới nó; hai mũi tên đối xứng (↑ yêu cầu x≈470, ↓ phản hồi x≈610); khối lệnh curl; khối kết quả. | Xung yêu cầu đi lên ≈1,8; phản hồi đi xuống ≈3,0; `✓ đọc được` bật ≈3,2; ≈5,0 ("Vậy CORS làm gì?") badge CORS nhấp nháy một lần, giữ nguyên chữ. | `ticks`, `tag_1`, `lbl_api`, `badge_cors`, `lbl_curl`, `cmd_curl`, `res_read`, `res_body`, `cond_token`, `lbl_fake`, `sub` | ticks 250–280; tag 296–336; pictogram + disc 360–590; badge 606–666; mũi tên 680–770; `lbl_curl` 780–812; `cmd_curl` 820–992; `res_read` 1010–1075; `res_body` 1090–1135; `cond_token` 1150–1195; `lbl_fake` 1210–1245; sub 1330–1440 | mở bằng hit trống đầu; tick mỗi mũi tên; "ding" mallet ở ✓ |
| **B2a** | 6,54–8,9 | Chương A (chàm). Hai thẻ origin xếp dọc: thẻ trên trình duyệt có `JS`, thẻ dưới. Dòng định nghĩa phía trên. | Hàng pattern trượt vào (chuyển cảnh); hai thẻ lắp ghép theo dải; `≠` hiện giữa hai thẻ. | `tag_2`, `def_origin`, `org_a`, `org_b`, `neq`, `sub` | def 380–420; thẻ trên 450–640; `≠` 665–725 (x=540); thẻ dưới 750–940 | hit trên nhịp; click khi `≠` |
| **B2b** | 8,9–11,6 | `≠` rút ra; mũi tên đọc dữ liệu đi từ thẻ trên tới thẻ dưới bị chắn: ✗ giữa đường. | Mũi tên chạy, dừng tại ✗ ≈9,8; thump khô. | `cap_default` (+ giữ `org_a`, `org_b`, `def_origin` nhỏ) | caption 960–1060 (2 dòng); mũi tên x=540, y 650–740 | thump ngắn không âm vang |
| **B2c** | 11,6–14,7 | ✗ chuyển thành ✓: khung header `Access-Control-Allow-Origin: http://app.example` hiện cạnh thẻ dưới; dòng định nghĩa ra trước. | Hộp header trượt vào ≈12,0; mũi tên đọc đi thông ≈13,0. Giữ ≥ 2,5 s. | `hdr_acao`, `cap_cors`, `src_mdn`, `org_a`, `org_b` | header 960–1090 (2 dòng 30 px mono); `cap_cors` 1110–1170; `src_mdn` 1195–1230 | ding mallet khi mở |
| **B3a** | 15,00–17,7 | Chương B. Pictogram máy chủ + tấm code (a). Nhãn Demo · Python 3. | Gõ từng dòng; highlight `"Allow-Origin", A)` ≈16,8. | `tag_3`, `lbl_demo`, `cap_a`, `code_a`, `sub` | chip tag 296–336; `lbl_demo` 360–395; pictogram 410–600; `cap_a` 620–655; code 665–870 (4 dòng) | tick gõ |
| **B3b** | 17,7–21,5 | Code (a) ra; pictogram client Python + tấm code (b) 7 dòng. | Highlight lần lượt `headers=...`, `.read()`, `print(d)`; `b'{}'` hiện ≈20,0 kèm ✓. | `cap_b`, `code_b`, `out_body`, `lbl_fake` | pictogram 380–540 (thu nhỏ); `cap_b` 560–595; code 605–960; `out_body` 990–1050; `lbl_fake` 1070–1105 | tick gõ, ding khi `b'{}'` |
| **B3c** | 21,5–24,6 | Pictogram Python; một trình duyệt viền mờ bên cạnh bị gạch (không có chữ). | Trình duyệt mờ trượt vào, ✗ hiện ≈22,5. Giữ ≥ 2,5 s. | `cap_py` (+ `out_body` còn lại) | pictogram 400–700; `cap_py` 740–800; `out_body` 830–890 | hit nhẹ |
| **B4a** | 24,90–29,2 | Chương A. Sơ đồ dọc ≤ 4 khối: `JS` (trên) trong `trình duyệt`, `máy chủ` (dưới); mũi tên yêu cầu ↓ có tick ✓. | Yêu cầu đi xuống ≈26,0, tick ≈27,0; `Không chặn việc gửi` hiện ≈27,8. | `tag_4`, `blk_names`, `cap_simple`, `cap_send` | `cap_simple` 380–470 (2 dòng); khối trình duyệt 500–700; mũi tên 710–820; máy chủ 830–990; `cap_send` 1030–1075 | tick |
| **B4b** | 29,2–32,42 | Cùng bố cục B4a; phản hồi quay lên; chốt chặn đặt ngay trước `JS`. | Phản hồi đi lên ≈29,8, dừng tại chốt ≈30,4 (cần hạ). Giữ ≥ 2,5 s. | `cap_block`, `chip_sim` | `cap_block` 1030–1110 (thay `cap_send`); chip `Mô phỏng` cạnh chốt (y≈ 640–680, x 640–860) | thump khô khi chốt hạ |
| **B5a** | 32,72–37,7 | Cùng bố cục B4 (so sánh). Tiêu đề; bước "hỏi trước" từ trình duyệt tới máy chủ. | Mũi tên 1 đi xuống ≈36,0 khi nói "preflight hỏi trước". | `tag_5`, `cap_pre`, `arr1`, `blk_names`, `chip_sim` | như B4a; `arr1` cạnh mũi tên 1 (x 560–900) | tick |
| **B5b** | 37,7–39,9 | Mũi tên 1 tới máy chủ, tick ✓; bước "yêu cầu thật" còn mờ. | Tick ≈38,6. | (giữ) | như B5a | click |
| **B5c** | 39,9–42,0 | Sau tick, bước thật sáng lên đi xuống. | Mũi tên 2 sáng ≈40,6. Giữ chữ đến 42,3. | `arr2` | `arr2` 1030–1110 (2 dòng) | ding mallet |
| **B6a** | 42,30–46,8 | Chương C (lục rêu). Hàng 1: `/private`, `không token` → `401` ✗; chip Origin được phép. | Mũi tên chạy tới ✗ ≈44,5; `401` slam lớn ≈45,0. | `tag_6`, `row1`, `chip_origin` | row1 380–560; chip 580–620 | hit + thump |
| **B6b** | 46,8–48,5 | Hàng 2: khoá `token giả` mở đường; `dữ liệu giả` ✓. | Khoá trượt vào, ✓ ≈47,6. | `row2` | row2 650–830 | ding |
| **B6c** | 48,5–51,9 | Hai hàng rút gọn; hiện câu kiểm quyền và nguồn. Giữ ≥ 2,5 s. | Chữ vào dạng mask slide-up ≈49,0. | `cap_authz`, `src_owasp` | hàng 380–750; `cap_authz` 790–880; `src_owasp` 905–940 | nốt trầm nhẹ |
| **B7a** | 52,20–58,9 | Chương A. Hàng sai: cổng mở toang, nhiều đĩa vô danh (không chữ) đi vào, thẻ ID "đăng nhập" ở cạnh; tấm CSRF. | Đĩa đi qua cổng ≈54,5; ✗ ≈55,5; `CORS ≠ chống CSRF` ≈56,5. | `tag_7`, `row_bad`, `plate_csrf`, `src_mdn_ps` | row_bad 380–620; plate 650–720; src 735–770 | thump nhẹ |
| **B7b** | 58,9–61,3 | Hàng đúng: cổng hẹp, một đĩa duy nhất đi qua + ✓. | Cổng thu hẹp ≈59,2; ✓ ≈60,0. | `row_good` | row_good 800–950 | ding |
| **B8a** | 61,38–67,8 | Nền trung tính tối + vàng nghệ. Hai dòng pictogram: trình duyệt + chữ; khoá + chữ. | Dòng 1 vào ≈62,0; dòng 2 ≈66,0. | `tag_8`, `take_cors`, `take_api` | dòng 1 380–600; dòng 2 640–860 | hit đầy |
| **B8b** | 67,8–72,82 | Khung ý kiến viền đứt nét, tách hẳn khỏi phần sự thật. | Khung trượt từ dưới 0,4 s ≈68,0. | `opinion` | opinion 900–1150 (3 dòng) | nhạc nhẹ dần |
| **B9** outro | 73,72–76,52 | Khung ý kiến giữ lâu; hoa văn dừng lần lượt từng hàng; tick hoàn tất. | hàng pattern dừng ≈74,0–75,5. | `tts_label`, `sub` (outro 2 dòng: `Follow kênh và ấn thích để` / `không bỏ lỡ video mới!`) | `tts_label` 1270–1300 (30 px); sub 1330–1440 | nhạc tắt dần; không thêm lời |

## Phụ đề

- Chữ = đúng `text` từng nhịp trong `vo.json` (số bằng chữ số: "401"; thuật ngữ Latin giữ nguyên), ≤ 2 dòng × 30 ký tự, mỗi cụm ≥ 1,5 s (mục tiêu 1,8 s). GLUE (không ngắt giữa): `app.example`, `other.example`, `curl`, `Theo mình`, `401`, `GET thường`. Chuẩn hoá NFC, `split(' ')`. Không đổi chữ khi lệch với bảng phát âm: phụ đề lấy cột `text`, không lấy `tts_text`. Phụ đề không che chữ nhỏ (đều nằm trên y 1300).

## Sơ đồ kỹ thuật cần dựng

```mermaid
flowchart TB
  subgraph NB["Client ngoài trình duyệt (curl, Python)"]
    C1["Origin giả B"] --> S1["máy chủ cho origin A"]
    S1 --> R1["đọc được 200 (khi không đòi token)"]
  end
  subgraph BR["Trình duyệt (CORS check, mô phỏng)"]
    B1["JS ở origin khác"] --> N1["yêu cầu đơn giản: vẫn tới máy chủ"]
    N1 --> G1{"máy chủ cho origin?"}
    G1 -- "không" --> X1["JS không đọc được phản hồi"]
    G1 -- "có" --> O1["JS đọc được"]
    B1 --> P1["có Authorization: preflight OPTIONS trước"]
    P1 -- "qua" --> N2["gửi yêu cầu thật"]
  end
  subgraph AZ["Bảo vệ API"]
    T1["/private không token: 401"]
    T2["/private có token: dữ liệu"]
  end
```

Wireframe B1 (frame 0), trục x=540:

```text
y 250  ▮▮▮▮▮▮▮▮                (tick HUD)
y 296  [ ngoài trình duyệt ]
y 360       (  [API]  )        sun disc + pictogram máy chủ
y 606  [ CORS bật cho app.example ]
y 680      ↑            ↓
y 780  curl 8.7.1, chạy thật trên máy local
y 820  +-------------------------------+
       | curl -H \                     |
       |  "Origin: http://other.example" \
       |  http://127.0.0.1:PORT/public |
y 992  +-------------------------------+
y 1010 ✓ đọc được
y 1090 {"data": "du lieu gia"}
y 1150 khi API không đòi token
y 1210 dữ liệu giả
y 1330 [ phụ đề 2 dòng x 30 ký tự ]  (đáy 1440)
```

Wireframe B4/B5 (sơ đồ ≤ 4 khối):

```text
y 380  Yêu cầu đơn giản (vd. GET thường):
       vẫn tới máy chủ
y 500  +-- trình duyệt ---------------+
       |   [JS]   ‖ chốt chặn  [Mô phỏng]
y 700  +------------------------------+
y 710        ↓ (tick ✓)   ↑
y 830  +-- máy chủ --------------------+
y 1030 Không chặn việc gửi | Trình duyệt chặn JS đọc phản hồi
```

## Âm thanh (cue map; chốt theo `words.json`)

- Palette: bộ gõ điện tử (kick/rim/clap), pluck và mallet; nhạc ≈ 14 dB dưới lời, duck −10 dB, foley −6 dB; −14 LUFS, true peak ≤ −1 dBTP. Điểm nhấn đặt theo danh sách thời điểm của edit list (picture-locked), kiểm ±15 ms; không bắt buộc BPM cố định vì các nhịp VO không cách đều.
- Nửa nhịp lặng ngay trước `401` slam (≈44,9–45,0) và khoảng lặng trước outro (72,82–73,72): nhạc xuống còn pedal.
- Không thêm câu nói. Khoảng 10 s dư dùng để giữ hình, không kéo dài VO.

## Chỗ lệch có chủ ý (CLAUDE.md luật 10)

- Phụ đề căn giữa x=540 (STYLE gốc đặt trái dưới) để đúng luật căn giữa.
- Tấm code căn trái trong tấm đặc; tấm căn tâm 540 theo nét mực của dòng dài nhất.
- B2 và B6/B7/B8: các cụm hai hàng đối xứng quanh 540; nội dung hai hàng có thể khác nhau nhưng khung giống nhau.
- Hàng pattern trượt khi chuyển cảnh có thể đi ra ngoài khung an toàn trong ≤ 0,3 s; lúc đó không có chữ cần đọc.
- Không có cận cảnh nào cắt chữ.

## Việc cần fact-check lại (delta) và việc cần báo

1. Delta chữ MỚI (danh sách trên).
2. Chạy lại `python3 -I research/code/onscreen_sec09.py` và đối chiếu đúng văn bản code hiện trên hình (gồm dòng `A =`, `B =`); chạy lại lệnh curl đã chia 3 dòng (có `\`) với `Origin: http://other.example` vào `/public`.
3. Nhãn "Mô phỏng" ở B4b/B5 phải đi kèm phần chốt chặn/preflight (`browser_exposes`, `needs_preflight` là mô phỏng).
4. Vai trò `other.example`: ở B2 là origin của thẻ dưới (chủ dữ liệu), ở B3 là origin mà client Python tự khai. Dễ gây nhầm. Giảm nhẹ: B3 phân biệt bằng pictogram (client Python vs máy chủ) và nhãn `(b) client Python gửi origin B`. Fact-checker/producer cân nhắc đổi thẻ dưới B2 thành tên khác nếu thấy nhầm (cần sửa script, không làm ở bước này).
5. `Access-Control-Allow-Origin` hiện trên hình ở B2c dù không đọc thành tiếng (như script).
6. Phát âm cần nghe (theo `pronunciation.tsv`): CORS ("cors"), curl, GET, preflight, API ("a p i"), app/other example, "bốn trăm linh một".
7. Không có vấn đề kỹ thuật của script cần quay lại fact-check ở bước storyboard (script không bị sửa).

## Metadata đăng bài (nháp)

- **Tiêu đề:** CORS có phải cơ chế bảo mật API?
- **Mô tả:**
  CORS là cơ chế của trình duyệt: nó quyết định JavaScript từ origin khác có được đọc phản hồi hay không. Demo local (curl 8.7.1 và Python 3, dữ liệu giả): client không phải trình duyệt vẫn đọc được API nếu API không đòi token; đường dẫn riêng thì cần token và kiểm quyền.
  Yêu cầu đơn giản vẫn tới máy chủ; yêu cầu phức tạp hơn (ví dụ kèm Authorization) được trình duyệt hỏi trước bằng preflight. Cấu hình CORS quá rộng, như phản chiếu mọi origin kèm đăng nhập, là rủi ro; chỉ cho origin cần thiết. CORS không phải cách chống CSRF.
  Nguồn: MDN (CORS, Same-origin policy), Fetch Standard, OWASP REST Security Cheat Sheet, PortSwigger Web Security Academy. Phần trình duyệt chặn trong video là mô phỏng. Ý kiến cuối ("Theo mình") là quan điểm cá nhân.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
- **Hashtag:** #baomat #cors #api #laptrinh #webdev #Shorts
- Ghi chú: không đưa mã tập vào tiêu đề/caption; số viết bằng chữ số. Nếu muốn nhắc tập CSRF, chỉ ở `publish.md` và chỉ khi tập 089 phát hành trước 095 (không đưa vào VO/hình). Chân mô tả bắt buộc của series và link nguồn hạng A do `publisher-prep` hoàn thiện từ `research/sources.md`; gắn nhãn AI theo từng nền tảng.

## Ghi chú cho motion-producer

- Đọc `series/tech-shorts/style.md`, `production-lemo.md`, `~/lemo-opuscar/styles/pictogram-motion/STYLE.md` trước; đọc `DEMO.md` SAU khi viết `video/TREATMENT.md`. Treatment khác demo ≥ 4/6 mục (DIRECTOR §11); chạy grep ở mục "Chọn style" trước.
- Rủi ro chính: (1) tập có nhiều chữ/code hơn mẫu "một pictogram + tiêu đề"; giữ chữ trên tấm đặc, tách nhịp con khi quá đông. (2) Lệnh curl 33 ký tự/dòng vượt giới hạn 27 của code Python: đo trên frame, nếu vượt 720 px thì hạ 30 px (không cắt chữ). (3) B2 và B3 dùng `other.example` ở hai vai (mục 4 ở trên). (4) Mốc nhịp con là ước lượng; chốt bằng `align.py`. (5) B7b chỉ có ≈2,4 s giữ `row_good`; chữ ngắn nhưng kiểm khả năng đọc. (6) Hoa văn nền phải ở tương phản thấp, không nằm dưới chữ không có tấm đặc. (7) Không dùng logo Python thật, không logo trình duyệt/hãng. (8) Phát âm CORS/curl/GET chưa PASS ASR: ưu tiên đưa vào danh sách nghe của `publish.md`.
- Trước QA: xem frame render của hook, từng nhịp, outro; đo `(left+right)/2` = 540 ± 1 px cho tag, tấm, sun disc, phụ đề, outro và cụm chính; xem cả trạng thái chuyển cảnh. Poster: B1 hoặc B6c, không chọn khung giữa chuyển động.
