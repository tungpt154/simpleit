# Storyboard — SEC-08 HTTPS có bảo vệ mọi thứ? (circuit-board, 1080×1920, 30 fps)

- **Công cụ chính:** lemo-opuscar, style `circuit-board` (bo mạch nhìn từ trên xuống) — lý do chọn và lý do khác các style trước: mục "Chọn style" bên dưới.
- **Frame rate: 30 fps (bắt buộc theo STYLE.md).** STYLE.md ghi rõ "Frame rate: 30 fps, pass `--fps 30` to `video.mjs` and `30` to `mux.sh`", mọi thứ "on ones", không có phương án 24 fps; nên KHÔNG đề nghị 24. Lựa chọn: render 30 fps, mux với `30`. Âm thanh đã có (`vo.json`, tính theo giây) nên mux theo fps của hình; không cần tạo lại TTS. Tiền lệ: SEC-02 cũng ngoại lệ 30 fps. Ghi vào `TREATMENT.md` và `build.sh` (ghi đè ví dụ 24 fps của DIRECTOR/TECHNIQUE). `DUR ≈ 68 s` = 2040 khung.
- **Block/component tái sử dụng:** không dùng Remotion/Hyperframes. Engine chép từ `~/lemo-opuscar/styles/circuit-board/demo/src/` (`render.js`, `font.js`, `geo.js`, `parts.js`, `post.js`, `palette.js`; `levels.js` chỉ nếu dùng bo lồng), khổ 1080×1920; KHÔNG chép nội dung demo (world/city/house/charger/loss, timeline, camera, nhạc, `hanzi.js`). Cấu trúc tập theo `series/tech-shorts/production-lemo.md` (`align.py` → `prepare.py` → `TREATMENT.md` → `main.js` + world module riêng → `mix.py` → `build.sh`). Đọc `DEMO.md` SAU khi viết TREATMENT; treatment phải khác demo ≥ 4/6 mục (DIRECTOR §11).
- **Nhạc / SFX:** mục Âm thanh (tự tổng hợp, ghi `assets/LICENSES.md`).
- **Giọng đọc:** VieNeu Hải Đăng; mốc theo `assets/audio/vo.vi/vo.json`: lời đọc hết **63,06 s** (nhịp 8: 53,86 + 9,20), outro **63,66–66,46 s**, tổng **66,46 s**; DUR dự kiến ≈ 68 s (đuôi cuối 1,5 s). (63,66 là điểm BẮT ĐẦU outro, không phải hết VO.) Nhãn "Giọng đọc tạo bằng TTS (AI)" ở cảnh cuối.
- **Tái sử dụng đa ngôn ngữ:** mọi chữ là biến (`strings.vi.json`, key ở bảng dưới), không bake chữ vào hình/shader. Chuỗi code, dòng lỗi, `TLSv1.2` lấy từ `research/code/onscreen_sec08.py` và `output.txt` (có assert), không gõ tay. Hiện chỉ làm bản vi.

## Đổi style (blueprint → circuit-board)

- Lý do đổi: `blueprint` đã dùng ở ALG-05 (2026-072) và ALG-12 (2026-079), vi phạm quy tắc "khác mọi style đã dùng trong chuỗi".
- **Kết quả kiểm trùng `circuit-board` (CHƯA XÁC NHẬN bằng grep):** phiên làm việc này không có công cụ shell nên không chạy được `grep`. Đã đọc brief của SEC-02, SEC-07, SEC-09, SEC-10: ứng viên là halftone-dossier, security-xray, telestrator, instruction-manual (không ai là circuit-board); các brief SEC-03..06 theo ghi chú trong brief SEC-08 là spy-titles, briefing-board, visual-investigation, glass-product. Chưa đối chiếu ALG-01..ALG-30, SEC-01 và các `TREATMENT.md`. **Producer/người chạy phải chạy trước khi viết TREATMENT:** `grep -ril "circuit-board" episodes/*/video/TREATMENT.md episodes/*/brief.md episodes/*/storyboard.md` (kết quả mong đợi: chỉ thấy file của tập 094). Nếu có tập khác dùng, dừng và đổi style, ghi lý do.
- `brief.md` dòng 11 vẫn ghi ứng viên `blueprint` (chưa sửa theo yêu cầu: chỉ sửa storyboard). Brief ghi "được đổi, ghi lý do trong TREATMENT": đổi này hợp lệ, nhưng nên cập nhật dòng đó khi tiện. `status.yaml` không có trường style (chỉ `tool: lemo-opuscar`), không đổi.

## Chọn style (ghi lý do)

**Chọn `circuit-board`.** Lý do hợp nội dung:
- Chủ đề là **ranh giới phạm vi bảo vệ**: đường truyền được bọc, hai đầu thì không. Ngữ pháp bo mạch có sẵn: **đường truyền = trace**; **nơi chốn = pad** (trình duyệt, máy chủ, ứng dụng, chứng chỉ); **thứ chảy = ánh sáng trên đồng** (dữ liệu HTTP là ánh bạc-lam nhạt; lớp bảo vệ TLS là hai trace song song màu hổ phách ôm đoạn trace giữa, đúng kiểu "cặp trace song song giữ đồng ra khỏi khe"); **clearance/keep-out** cho vùng không-được-xác-nhận và cho "phạm vi HTTPS" (nhịp 6); **via fence** (hàng via quanh khối) cho phần "suy ra" (nhịp 6); **detail callout** (vòng tròn bản vẽ lắp ráp) cho chứng chỉ DV (nhịp 4); **khung title block của bo** cho nguồn và trang tóm tắt (nhịp 8).
- **Ánh sáng là màu bão hoà duy nhất** (STYLE §3): bạc-lam = dữ liệu HTTP, hổ phách = lớp TLS đang bảo vệ. **Đỏ chỉ dùng một lần, cho lỗi thật**: chỗ đứt đường tại lỗi chứng chỉ ở B3b (`err_box`). Thay cho mộc đỏ của blueprint. Mọi chỗ khác không dùng đỏ; đúng/sai bằng ✓ ✗ ? và chữ, không dựa vào màu.
- Tông "khô, chính xác" hợp giọng tập; chữ silkscreen trắng đơn nét rất đọc được trên nền xanh lục sẫm.

**Khác các style đã/đang dùng:** halftone-dossier (SEC-02), spy-titles (SEC-03), briefing-board (SEC-04; STYLE circuit-board tự ghi "Not the Engineering Briefing Board": không ảnh ghim, không viết tay), visual-investigation (SEC-05), glass-product (SEC-06), security-xray (SEC-07), telestrator (SEC-09), instruction-manual (SEC-10), ascii-crt (SEC-01), dark-keynote (ALG-01), blueprint (ALG-05, ALG-12). Circuit-board = đồng và mặt nạ hàn xanh lục nhìn thẳng từ trên xuống, chữ silkscreen trắng đơn nét, ánh sáng hổ phách/bạc; STYLE tự phân biệt với blueprint (không nét trắng trên giấy xanh), HUD (không kính, không bảng nổi), thành phố 3D (không phối cảnh). Vẫn là 2D chiếu trực giao, KHÔNG 3D, KHÔNG phối cảnh, không hình người.

**Chỗ không hợp hoàn toàn (ghi để producer biết):**
1. **Font silkscreen tự vẽ không có tiếng Việt.** STYLE §4: chữ là font monoline "routed like traces" vẽ bằng code; bộ Latin của demo chỉ có chữ HOA, số, vài ký hiệu và vài chữ thường (`a b d e k l m o p s u z`); ký tự thiếu in thành `?` không báo lỗi. Bảng chữ dưới đây GIỮ NGUYÊN chữ hoa/thường, dấu tiếng Việt (ă â ê ô ơ ư đ + 5 dấu thanh), code thường (`<>&;#'"_()[]=.:/-,`), `✓ ✗ ↔ · § –`. Producer phải **mở rộng bản sao `font.js`** (đường 0/45/90°, cùng bề nét, dấu thanh là nét ngắn 45°), chạy "Check the lettering" của STYLE §10 (danh sách ký tự thiếu phải rỗng) và dựng proof page ở cỡ dùng thật, kiểm dấu (ắ, ữ, ộ, ợ) không dính. Không được đổi sang chữ HOA vì sẽ đổi chữ của bảng (nếu bắt buộc phải gửi lại fact-check). **Phương án dự phòng nếu proof không đọc được:** chữ silkscreen bằng font OFL có glyph tiếng Việt (Be Vietnam Pro; code JetBrains Mono, tắt ligature) tô nét trắng ngà có lỗ kim và mờ 0,35 px, ghi `assets/LICENSES.md` và ghi lệch ở TREATMENT.
2. STYLE: chữ "plotted stroke by stroke", đứng trên bo. **Quy tắc series buộc frame 0 phải có đủ chữ.** Giải quyết: ở B1 mọi chữ đã in sẵn từ frame 0 (trạng thái "đã plot"), chỉ có ánh sáng quét 0–0,6 s phủ lên; từ B2 trở đi chữ được plot dần như STYLE. Ghi trong TREATMENT là chỗ lệch có chủ ý.
3. STYLE §4 phụ đề nằm ở vùng an toàn dưới, tấm tối mờ. Khớp series: **cố định y=1330–1440**, ≤ 2 dòng × 30 ký tự, 40 px, căn 540. Một ngôn ngữ nên không có dòng tiếng Anh nhỏ (STYLE cho Trung trên Anh; ở đây chỉ Việt). Phụ đề dùng font sans giấy phép mở có glyph tiếng Việt (Be Vietnam Pro, subset), không dùng font hệ thống.
4. STYLE: nhãn phải nằm ngoài dải mờ độ sâu trường ảnh (DoF) và vignette ở trên/dưới. Đặt DoF chỉ ở y < 200 và y > 1500, vignette nhẹ; **tắt DoF ở cảnh có chữ** (đa số cảnh). Chữ nằm y 250–1470.
5. STYLE: chuyển cảnh = chuyển động nối chuyển động, matched cut; **không fade, không wipe, không cắt cứng kiểu trang**. Thay các cú "cắt cứng trong khoảng lặng 0,3 s" của bản blueprint bằng **whip dọc trace** (0,3 s, motion-blur 180°, không blur xuyên cắt) tới trạm kế tiếp trên cùng một bo.
6. STYLE nói readcheck: nhãn rời khung trong lúc đọc sẽ lỗi. Mỗi nhịp là một **locked hold** (camera đứng yên, nhãn trọn khung suốt thời gian đọc); chỉ whip khi nhãn nhịp cũ đã hết thời gian đọc.

**Màu (ví dụ STYLE §3; chỉnh khi xem frame):** laminate `#05190F`, pour `#1C6A44`, rim `#4AA977`, vàng ENIG `#D9B25B`, silkscreen `#F2EEE1`, dòng/TLS hổ phách (255,190,84), dữ liệu HTTP bạc-lam (170,214,226). Đỏ: một lần ở B3b.

## Chữ trên màn hình (liệt kê MỌI chữ/số hiện trên hình; fact-checker kiểm bảng này)

Nguồn code/kết quả: `research/code/demo.py` + `output.txt` (Python 3.9.6, LibreSSL 2.8.3). Cột **Δ**: "script" = chữ nằm sẵn trong cột On-screen của `script.vi.md` v1.1 (đã qua fact-check); "rút" = chỉ hiện một phần chuỗi của script (không thêm); **MỚI** = do storyboard thêm (cần delta fact-check). Mọi dòng code ≤ 27 ký tự (dài nhất 24). Có 3 chuỗi script KHÔNG hiện trọn trên hình vì hết chỗ/thời gian (chỉ xoá, không thêm): xem cuối bảng. **Bảng chữ này giống hệt bản blueprint, chỉ bỏ hai hàng `fig` và `stamp`** (xem mục "Chữ đã gỡ").

| Cảnh (giây theo vo.json) | Key | Chữ / số hiện trên hình | Nhãn | Nguồn | Δ |
|---|---|---|---|---|---|
| Mọi cảnh 0–66,46 | `sub` | phụ đề = đúng `text` từng nhịp trong `vo.json` (cột VO, giữ chữ Latin: HTTPS, HTTP, TLS, HTML, XSS, RFC, Let's Encrypt; số bằng chữ số: `RFC 9846`, không viết "chín tám bốn sáu") và câu outro | FACT/OPINION theo VO đã duyệt | `vo.json`, script v1.1 | script |
| B1 (0–7,12) | `title` | `HTTPS có bảo vệ mọi thứ?` (2 dòng: `HTTPS có bảo vệ` / `mọi thứ?`) | tiêu đề tập (câu hỏi; nhịp 8 trả lời) | — | MỚI (tiêu đề) |
| B1 | `tag_example` | `Ví dụ minh hoạ · máy local · Python 3` | hedge của ví dụ | S18 | script |
| B1 | `conn_card` | `TLSv1.2 · kết nối OK` (kèm ổ khoá vẽ nét silkscreen đơn giản, không mô phỏng UI trình duyệt cụ thể) | FACT (demo) | S18, S3 | script |
| B1 | `lbl_response` | `response` (nhãn đầu thẻ) | tên thẻ | S18 | MỚI (tên) |
| B1 | `resp_card` | `<p>Hello <b>hi</b></p>` | FACT (output) | S18 | script |
| B1 | `code_A` | `tls.version()` / `# 'TLSv1.2'` | FACT (code) | S18, S9 | script |
| B2 (7,42–16,70) | `h2` | `HTTPS = HTTP + TLS` | FACT | S5 | script |
| B2 | `lbl_browser` · `lbl_server` | `Trình duyệt` · `Máy chủ` (nhãn hai đầu; dùng lại B3, B5) | tên | S4 | MỚI (tên) |
| B2 | `lbl_http` · `lbl_tls` | `HTTP` (trên trace dữ liệu) · `TLS` (trên cặp trace bảo vệ) | tên | S5, S1 | MỚI (tên) |
| B2 | `threats` | `Chống nghe lén · sửa đổi · giả mạo` | FACT (hedge ngay dưới) | S1, S3 | script |
| B2 | `hedge2` | `thiết kế để ngăn, không phải đảm bảo tuyệt đối` | hedge | S1 | script |
| B2 | `src2` | `Nguồn: RFC 9112 §9.7;` / `RFC 9846 (thay RFC 8446)` (khung nguồn, 2 dòng) | FACT | S5, S1, S2 | script |
| B3 (17,00–22,76) | `lbl_cert` | `chứng chỉ` (nhãn trên linh kiện chứng chỉ) | tên | S4 | MỚI (tên) |
| B3 | `cert_bind` | `chứng chỉ ràng buộc khoá công khai với tên` (2 dòng) | FACT | S11 | script |
| B3 | `code_B` | `peer = tls.getpeercert()` / `peer["subject"]` / `# commonName: localhost` + nhãn `rút gọn` | FACT (code, rút gọn) | S18, S9 | script (nhãn "rút gọn" theo m5) |
| B3 | `err_box` | `Hostname mismatch,` / `certificate is not valid` / `for 'example.invalid'.` | FACT (output) | S18 | script |
| B3 | `err_cap` | `Sai tên miền thì thường bị báo lỗi chứng chỉ` (2 dòng) | FACT (hedge "thường") | S4 | script |
| B3 | `src3` | `Nguồn: RFC 9110 §4.3.3–4.3.4; RFC 5280` | FACT | S4, S11 | script |
| B4 (23,06–31,22) | `h4` | `Chứng chỉ xác thực tên miền (DV)` (2 dòng) | FACT | S10 | script |
| B4 | `bind4` | `khoá công khai ↔ tên miền` | FACT | S10, S11 | script |
| B4 | `rows4` | `tên miền ✓` · `nội dung ?` · `người điều hành ?` (hai hàng sau là pad không sáng, viền silk nét đứt = không được xác nhận) | FACT | S10 | script |
| B4 | `not4` | `Không nói về: nội dung · người điều hành` (2 dòng) | FACT | S10 | script |
| B4 | `src4` | `Nguồn: Let's Encrypt (2015)` | FACT | S10 | script |
| B5 (31,52–37,60) | `lbl_pipe` | `đường truyền: được bảo vệ` | FACT | S8 | script |
| B5 | `end_str` | `<b>hi</b>` (hiện hai lần, dưới hai đầu: dạng rõ ở hai đầu) | FACT (output) | S18 | rút (chuỗi con của `code_C`) |
| B5 | `code_C` | `# server nhận được:` / `# GET /?name=<b>hi</b>` / `# (đã giải mã, dạng rõ)` | FACT (code/output) | S1, S18 | script |
| B5 | `src5` | `Nguồn: RFC 9846 §1; OWASP` | FACT | S1, S8 | script |
| B6 (37,90–45,82) | `h6` | `Lỗi ứng dụng` | tiêu đề nhịp | S13, S16 | rút (phần đầu của `Lỗi ứng dụng: XSS · thiếu kiểm quyền`; hai lỗi nằm trên hai linh kiện) |
| B6 | `infer_note` | `Suy ra từ định nghĩa + demo,` / `không phải câu trong RFC` | **ASSUMPTION** (nhãn bắt buộc; cùng khung với cả hai linh kiện) | S3, S18 | script |
| B6 | `tag_https` | `HTTPS` (nhãn trên đường bao keep-out nét đứt) | tên | S3 | MỚI (tên) |
| B6 | `card_xss` · `card_authz` | `XSS` · `thiếu kiểm quyền` | ASSUMPTION (suy ra) | S13, S16, S18 | script |
| B6 | `out_scope` | `✗ không thuộc phạm vi bảo vệ của HTTPS` | ASSUMPTION (suy ra) | S3 | script |
| B6 | `demo_toy` | `Demo: chỉ ứng dụng toy` (khung nguồn) | hedge | S18 | script |
| B7 (46,12–53,56) | `h7` | `sửa ở ứng dụng, không phải ở TLS` (2 dòng) | FACT | S18, S3 | script |
| B7 | `in7` | `<b>hi</b>` (chuỗi đi vào bộ lọc) | FACT (payload demo) | S18 | rút (chuỗi con của `code_C`) |
| B7 | `code_D` | `html.escape(payload)` / `# &lt;b&gt;hi&lt;/b&gt;` | FACT (code/output) | S18 | script |
| B7 | `ctx7` | `đúng ngữ cảnh: trong thân trang HTML` | FACT (đúng mức m3) | S18 | script |
| B8 (53,86–63,06) | `s1` · `s2` · `s3` | `HTTPS = bảo vệ đường truyền` · `Không sửa lỗi ứng dụng` · `Không tự cho biết trang đáng tin` | FACT | S3, S10 | script |
| B8 | `src8` | `Nguồn: RFC 9110 §4.2.2; Let's Encrypt (DV)` | FACT | S3, S10 | script |
| B8 | `op8` | `Theo mình: ổ khoá = kết nối được bảo vệ` (khung silk nét đứt, tách khỏi 3 dòng sự thật) | **OPINION** | — | script |
| Outro (63,66–66,46) | `tts_label` | `Giọng đọc tạo bằng TTS (AI)` | nhãn bắt buộc của series | `style.md` | series |

**Chữ MỚI cần delta fact-check (đã so với bản blueprint, không thêm chữ nào):** `title`, `lbl_response`, `lbl_browser`/`lbl_server`, `lbl_http`/`lbl_tls`, `lbl_cert`, `tag_https`; chuỗi con `end_str`, `in7`, `h6` (chỉ rút, không thêm). Mọi chữ MỚI còn lại là tên/nhãn tối thiểu như bản trước. **Chữ do style circuit-board thêm mới so với bản blueprint: KHÔNG có.** Producer phải đặt `noDesig: true` (không in designator R1/U1/J1…), không in dòng REV/sheet, không in tên linh kiện, không in điện áp/giá trị: mọi chữ như thế sẽ là chữ mới ngoài bảng. Số mới ngoài bảng: không có (`9846`, `8446`, `9112`, `9110`, `5280`, `4.3.3–4.3.4`, `4.2.2`, `9.7`, `2015`, `1.2`; số `1`–`8` của "HÌNH n" đã gỡ).

**Chữ đã gỡ so với bản blueprint (không còn trên hình; nếu fact-check bản trước đã duyệt thì không cần duyệt lại):**
1. `fig` — chip `HÌNH 1` … `HÌNH 8`.
2. `stamp` — mộc đỏ `BẢO VỆ ĐƯỜNG TRUYỀN` (nhịp 8). Ý của mộc được thay bằng hình, không bằng chữ: đoạn trace giữa B8 sáng hổ phách ngay dưới dòng `s1` (không có chữ mới).
3. (Đã bỏ từ bản blueprint, giữ nguyên bỏ) ô `NOTE / n` và cột `GENERAL NOTES` — circuit-board không có; không thay bằng gì.

**Chuỗi của script KHÔNG hiện trọn trên hình (chỉ rút, không thêm):** (1) `Lỗi ứng dụng: XSS · thiếu kiểm quyền` → tách thành `Lỗi ứng dụng` + hai linh kiện; (2) nhãn `Suy ra từ định nghĩa + demo` giữ NGUYÊN câu đầy đủ của script (kèm ", không phải câu trong RFC"), không rút; (3) nhịp 2 `RFC 9846 (thay RFC 8446)` giữ nguyên. Nếu producer thấy hết thời gian đọc ở B3, được bỏ `err_cap` (trùng nguyên văn phụ đề cùng lúc); không bỏ `code_B`, `err_box`.

Không có chữ ngoài bảng. Không có `CERT_NONE`/`verify=False`, không host thật (chỉ `example.invalid`, `localhost`), không PII/credentials. TLS 1.3 không xuất hiện (output là `TLSv1.2` do LibreSSL, hình đúng output).

## Ngữ pháp hình (từ vựng bo mạch, dùng nhất quán cả tập)

| Thứ trong nội dung | Vẽ thành |
|---|---|
| Trình duyệt, Máy chủ, ứng dụng | cụm pad vàng + khung silk (đầu trình duyệt trái, máy chủ phải, đối xứng quanh x=540) |
| Đường truyền HTTP | một trace đồng; dữ liệu HTTP = các vạch ánh sáng bạc-lam chạy dọc trace |
| Lớp TLS | **cặp trace hổ phách song song** ôm hai bên đoạn trace giữa (khe giữa được giữ không có đồng), ánh sáng hổ phách chảy đều; hết đoạn bọc là hết bảo vệ |
| Mối đe doạ (nghe lén/sửa/giả mạo) | ba trace mảnh mờ đi tới và dừng ở clearance trước lớp bọc (ánh sáng khựng, không vào được) |
| Chứng chỉ | linh kiện vuông có pad pin-1, nằm trên trace giữa hai đầu |
| Lỗi chứng chỉ (B3b) | trace đứt một đoạn (khe clearance) và pad chớp **đỏ một lần duy nhất** của cả tập |
| Điều không được xác nhận (B4) | pad còn đó nhưng **không sáng**, viền silk nét đứt, không lỗ khoan |
| "Phạm vi HTTPS" (B6) | đường bao keep-out nét đứt silk quanh đoạn trace được bọc, kèm nhãn `HTTPS` |
| Phần "suy ra" (B6) | hai linh kiện lỗi nằm ngoài đường bao, bao bởi **hàng via (via fence)**; pad không sáng |
| Bộ lọc `html.escape` (B7) | một linh kiện nối tiếp trên trace ("conducts": cạnh trong sáng khi dòng chảy qua); chuỗi vào/ra trên hai pad |
| Ý kiến (B8) | khung silk nét đứt riêng, không có ánh sáng |

Bo nền luôn có texture thật (via khâu, hàng via quanh clearance, mặt nạ lốm đốm, vài trace tắt không liên quan nhưng có thật trong ngữ cảnh), không trace trang trí (STYLE §9). Không có trace giao nhau trên cùng một lớp.

## Bố cục chung (1080×1920, trục x=540)

- Khung nội dung **x=180–900, y=250–1470**; vùng bo (hình) **y=290–1190**; **khung nguồn** (title block của bo: hộp silk viền đôi, 1–2 dòng 30 px) **y=1210–1290**, x 180–900; phụ đề = tấm tối mờ căn tâm x=540, rộng ≤ 720, ≤ 2 dòng × 30 ký tự, **y=1330–1440**; mọi cụm chính, tiêu đề, hộp, phụ đề, outro cùng trục **x=540**, đo bằng tâm nét mực (cùng bề nét lúc plot). Các cụm hai thành phần phải đối xứng quanh 540 ngay cả khi mới có một. Mép bo/vignette ở x < 90 và x > 990, ngoài vùng chữ; KHÔNG để mép bo vào khung (STYLE §9 "board edge by accident": giữ tầm nhìn xa mép, bo lớn hơn khung).
- Cỡ chữ: **tiêu đề ≥ 60 px** (STYLE §4); nội dung 36–40 px; code 34 px (~27 ký tự/dòng, font silk mono-kẻ); nhãn nhỏ và khung nguồn ≥ 30 px; phụ đề 40 px. Nét đủ dày để dấu tiếng Việt đọc được trên điện thoại.
- Camera: nhìn thẳng từ trên xuống, xoay rất nhỏ (≤ 3°) nếu cần. Mỗi nhịp là một **locked hold** (đẩy ≤ 3%), tâm nét mực cụm chính ở x=540; chuyển nhịp bằng **whip dọc trace** trong khoảng lặng 0,3 s của VO (nhịp 8→outro: 0,6 s); không dissolve, không fade, không wipe. Không cận cảnh cắt chữ; cận (macro) chỉ dùng sau khi thông tin đã hiện trọn. Chữ in trên bo (neo theo thế giới), không trôi theo camera.
- Mỗi nhịp tối đa **một chuyển động chính** và ≤ 4 nhóm chữ ngoài nhãn cùng lúc; nhãn nhịp cũ rời khung (whip) sau khi đủ thời gian đọc (≥ 1,5 s + ký tự/15 mỗi giây, STYLE §4), phần tử cũ mờ trước khi phần tử mới vào. Thứ tự vẽ: đồng/pad → trace → silk (plot từng nét) → ánh sáng.
- **Mở đầu hiện đủ thông tin:** frame 0 thấy trọn tiêu đề, `Ví dụ minh hoạ…`, linh kiện kết nối `TLSv1.2 · kết nối OK`, linh kiện `response` và code A, cả hai mép. Chữ đã plot sẵn từ frame 0; hiệu ứng mở chỉ là ánh sáng quét 0–0,6 s phủ lên.

## Beats (mốc theo `vo.json`; mốc nhịp con là ước lượng theo tỉ lệ ký tự, chốt bằng `align.py` → `words.json` và bảng `K` của `prepare.py`)

Đã có ~20 s so với kế hoạch của script nhưng **không thêm lời đọc**: không kéo giãn nhịp; hình giữ đến hết nhịp (qua cả khoảng lặng 0,3 s) rồi mới whip. Thời gian đọc: chữ vào sớm nhất có thể ngay khi từ tương ứng bắt đầu, và mỗi nhóm chữ hiện ≥ 1,8 s (trừ khi ghi khác). Whip nằm trong khoảng lặng: 7,27 · 16,85 · 22,91 · 31,37 · 37,75 · 45,97 · 53,71 (mốc kết thúc, ±0,15 s quanh khoảng lặng; không che lời).

| Beat | Thời gian | Visual | Chuyển động | Text overlay (key) | Vị trí (y px; x đối xứng 540) | Âm thanh |
|---|---|---|---|---|---|---|
| **B1** hook | 0,00–7,42 (VO 0–7,12) | Macro hold trên bo. Hai linh kiện vuông silk, cả hai mép x 180–900: linh kiện kết nối (ổ khoá silk, nhãn `TLSv1.2 · kết nối OK`) và linh kiện `response` (`<p>Hello <b>hi</b></p>`), nối nhau bằng một trace ngắn dọc trục 540 có pad hai đầu. Dưới là khối code A. Nhãn `Ví dụ minh hoạ…` ngay dưới tiêu đề. Tất cả (chữ, pad, trace) có từ frame 0. | 0–0,6 ánh sáng bạc-lam quét qua trace (không plot lại chữ). ≈0,8–2,3 ("TLS"): viền linh kiện kết nối sáng hổ phách, pad pin-1 chớp. ≈2,5–5,0 ("in nguyên đoạn HTML"): một vạch sáng bạc-lam chạy từ pad `<b>` ra mép linh kiện response. ≈5,2–7,1: nhãn `Ví dụ minh hoạ…` được gạch dưới một nét silk. Camera đẩy ≤ 3%. | `title`, `tag_example`, `conn_card`, `lbl_response`, `resp_card`, `code_A`, `sub` | title y 310–430 (2 dòng, ≥ 60 px); tag y 450–485; linh kiện kết nối y 520–700; response y 730–910; code A y 950–1070 (2 dòng, 34 px); phụ đề 1330–1440 | drone G1 rất nhẹ; một nốt glockenspiel lúc 0; relay click khi pad chớp |
| **B2a** | 7,42–10,9 | Whip dọc trace từ B1 tới trạm mới (whip 7,12–7,42, không lọt vào lời). Trace ngang chiếu trực giao: cụm pad trái (trình duyệt) và phải (máy chủ) nối bằng một trace; vạch bạc-lam chạy trên trace là `HTTP`. | Trace và pad hiện (đã có trên bo, camera đến); ≈9,3–10,3 cặp trace hổ phách song song "ôm" đoạn giữa chạy sáng dần từ trái sang phải, nhãn `TLS` plot. | `h2` (≈7,6), `lbl_browser`/`lbl_server`, `lbl_http`, `lbl_tls`, `sub` | h2 y 300–360; cụm pad trái x 180–360, phải x 720–900, y 480–640 (nhãn dưới y 660–695); trace giữa x 360–720 y≈560; cặp trace bọc y 530 và 590 | tick plot; ánh sáng hổ phách = tông liên tục (tone đều) |
| **B2b** | 10,9–16,7 | Giữ sơ đồ. Ba trace mảnh mờ từ trên xuống (nghe lén, sửa đổi, giả mạo) tới clearance ngay trước cặp trace bọc và dừng; không vào được. | ≈11,3 / 12,8 / 14,3: lần lượt từng vạch sáng mờ chạm clearance, khựng 0,2 s rồi tắt (một chuyển động lặp). `threats` hiện ≈11,3; `hedge2` ≈13,6; `src2` ≈15,2 trong khung nguồn; giữ đến 17,0. | `threats`, `hedge2`, `src2`, `sub` | ba trace x≈360/540/720 từ y 400 đến 490; `threats` y 760–805 (một dòng, ≈ 540 px); `hedge2` y 830–900 (2 dòng, 32 px); khung nguồn y 1210–1290 (2 dòng) | ba relay click thấp khi vạch dừng; không còi |
| **B3a** | 17,00–20,5 | Whip tới trạm chứng chỉ. Hai cụm pad như B2; giữa trace là **linh kiện chứng chỉ** (vuông, pad pin-1, vòng tròn silk "dấu triện" nhỏ). Vạch sáng đưa chứng chỉ từ máy chủ sang trình duyệt. | ≈17,2 linh kiện sáng viền; ≈18,0 `cert_bind`; ≈18,6 `code_B` hiện từng dòng (plot một lần). | `lbl_browser`/`lbl_server`, `lbl_cert`, `cert_bind`, `code_B`, `src3`, `sub` | cụm pad trái x 180–340, phải x 740–900, y 330–470; chứng chỉ x 400–680 y 310–490; `cert_bind` y 540–620 (2 dòng); code B y 700–860 (3 dòng) + `rút gọn` y 870–905; khung nguồn `src3` y 1210–1290 | tick plot; relay click đơn khi chứng chỉ sáng |
| **B3b** | 20,5–23,06 | Code B và `cert_bind` mờ ra. Trace giữa chứng chỉ và trình duyệt **đứt** (một khe clearance), pad cuối chớp **đỏ một lần** (lỗi thật; màu đỏ duy nhất của tập). Khung lỗi plot thay chỗ code. | ≈20,5 vạch sáng dừng ở khe đứt, pad đỏ chớp rồi tắt; ≈20,6 `err_box` 3 dòng plot dần; ≈21,0 `err_cap`; giữ hết 23,06 (qua khoảng lặng). | `err_box`, `err_cap`, `src3`, `sub` | `err_box` y 700–870 (3 dòng, ≤ 24 ký tự, 34 px); `err_cap` y 910–990 (2 dòng) | relay hai-click "hụt"; không âm bass |
| **B4a** | 23,06–27,3 | Whip, rồi **detail callout**: vòng tròn kiểu bản vẽ lắp ráp phóng chứng chỉ thành chi tiết: ba hàng pad. Hàng 1 pad vàng sáng; hàng 2 và 3 pad **không sáng**, viền silk nét đứt, không lỗ khoan. | ≈23,3 `h4`; ≈24,6 `bind4` (trace nối pad khoá ↔ pad tên miền, một xung sáng chạy qua); ≈25,4 hàng 1 `tên miền ✓` pad chớp; ≈26,5 hàng 2–3 hiện (không sáng). | `h4`, `bind4`, `rows4`, `sub` | h4 y 300–390 (2 dòng, 40 px); bind4 y 430–480; khối x 180–900 y 520–900, ba hàng cao 100 (y 540–640 / 680–780 / 790–890) | tick plot; hàng không sáng không có tiếng |
| **B4b** | 27,3–31,22 | Giữ khối. Chú thích "không nói về" plot bên dưới, có ngoặc silk ôm hai hàng không sáng. | ≈27,6 `not4`; ≈29,0 `src4` vào khung nguồn; giữ đến 31,52. | `not4`, `src4`, `sub` | `not4` y 940–1020 (2 dòng); `src4` y 1210–1290 | nốt glockenspiel thấp kéo dài |
| **B5a** | 31,52–33,7 | Whip tới trạm đường truyền. Lại sơ đồ trace (như B2) với cặp trace hổ phách bọc đoạn giữa và nhãn `đường truyền: được bảo vệ`. | ≈31,7 trace + cặp bọc sáng lại nhanh (0,5 s, đã quen từ B2); nhãn ≈32,2. | `lbl_browser`/`lbl_server`, `lbl_pipe`, `sub` | nhãn đầu y 400–450 (ngoài cụm pad), trace y 560, cặp bọc y 530/590 x 360–720; `lbl_pipe` y 660–710 | tông hổ phách đều |
| **B5b** | 33,7–37,6 | Ánh sáng bạc-lam chạy trong đoạn bọc (không có chữ nào lộ ra giữa đường); ra khỏi đoạn bọc ở hai đầu, **hai pad đầu cuối lộ chuỗi `<b>hi</b>` dạng rõ**; code C hiện bên dưới. | ≈33,8–34,6 cặp bọc dừng đúng chỗ, hai đầu trace không còn bọc; ≈34,2 `end_str` hai lần plot; ≈34,7 `code_C` ba dòng; `src5` ≈35,5; giữ đến 37,9. | `end_str`, `code_C`, `src5`, `sub` | `end_str` dưới hai cụm pad x≈270 và x≈810, y 720–760; code C y 820–980; `src5` y 1210–1290 | hai relay click khi ánh sáng ra khỏi đoạn bọc |
| **B6a** | 37,90–40,5 | Whip tới trạm mới. Tiêu đề nhịp; **đường bao keep-out nét đứt** (silk) chứa đoạn trace được bọc; khung ghi chú silk. | ≈38,1 `h6`; ≈38,8 đường bao vẽ; ≈40,5 `infer_note` (trước khi hai linh kiện lỗi hiện). | `h6`, `infer_note`, `sub` | h6 y 310–360; note y 385–470 (2 dòng, 30 px; khung viền đôi nét đứt); đường bao x 300–780 y 520–650 chứa trace nhỏ; nhãn trong đường bao y 540–575 | tick plot |
| **B6b** | 40,5–45,82 | Hai linh kiện lỗi nằm **ngoài** đường bao, pad không sáng, **hàng via (via fence)** ôm cả hai. `infer_note` vẫn trên màn hình cùng khung. | ≈40,7 `tag_https` trên đường bao; ≈43,0 linh kiện `XSS` (khớp "XSS"); ≈43,8 `thiếu kiểm quyền`; hàng via khép ≈44,2; ≈45,0 `out_scope`; giữ qua 46,12. | `tag_https`, `card_xss`, `card_authz`, `out_scope`, `demo_toy`, `infer_note`, `sub` | `XSS` x 180–500, `thiếu kiểm quyền` x 580–900 (khoảng giữa 500–580, đối xứng 540), y 730–880; via fence y 700–910; `out_scope` y 930–990; `demo_toy` y 1210–1290 | nốt thấp; tick khi hàng via khép |
| **B7a** | 46,12–48,2 | Whip dọc trace tới trạm ứng dụng. Linh kiện lớn viền đôi silk = "ứng dụng"; đường bao keep-out `HTTPS` nhỏ nằm ngoài, dẫn từ B6. | ≈46,3 `h7`; linh kiện lớn plot. | `h7`, `sub` | h7 y 300–390 (2 dòng, 40 px); khối ứng dụng x 180–900 y 430–1000 (chứa B7b) | tick plot |
| **B7b** | 48,2–53,56 | Trong khối: `<b>hi</b>` ở pad vào, đi xuống trace qua **linh kiện bộ lọc** (cạnh trong sáng khi dòng chảy qua), ra pad `# &lt;b&gt;hi&lt;/b&gt;`. | ≈48,3 `in7`; ≈48,9 bộ lọc sáng + `code_D` dòng 1; ≈50,3 dòng `# &lt;b&gt;hi&lt;/b&gt;` ở pad ra (pad chớp khi đến); ≈51,0 `ctx7`; giữ qua 53,86. | `in7`, `code_D`, `ctx7`, `sub` | `in7` y 470–520; bộ lọc y 560–720 chứa `html.escape(payload)` (34 px); output y 770–820; `ctx7` y 880–950 (2 dòng) | tông lọc nhẹ khi qua bộ lọc; relay click khi pad ra chớp |
| **B8a** | 53,86–57,0 | Whip, rồi locked macro hold: **khung nguồn của bo** in "trang kết luận": dòng 1; đoạn trace giữa sáng hổ phách nhỏ ở dưới (thay mộc). | ≈54,0 `s1` plot dần. | `s1`, `sub` | `s1` y 340–410 (40 px) | glockenspiel dịu |
| **B8b** | 57,0–59,7 | Dòng 2 và 3 plot lần lượt. Nguồn vào khung nguồn. | ≈56,2 `s2`; ≈57,9 `s3`; ≈58,7 `src8`. | `s2`, `s3`, `src8`, `sub` | `s2` y 440–510; `s3` y 540–610 (32 ký tự ở 40 px ≈ 640 px); `src8` y 1210–1290 | tick plot |
| **B8c** | 59,7–63,06 | Khung ý kiến silk nét đứt `op8` plot dần, **tách hẳn** các dòng sự thật, không có ánh sáng ở khung này; trace hổ phách giữ sáng ngay dưới `s1`..`s3`. | ≈59,7 trace sáng đều (một nhịp tông dài); ≈60,2 `op8`; giữ đến hết VO. | `op8`, `sub` | trace sáng y 680–800 (tâm 540, không đè chữ); `op8` y 880–1010 (2 dòng) | nhạc rơi còn một nốt dài; drone giữ |
| **B9** outro | 63,66–66,46 (+1,5 s đuôi) | Ánh sáng tắt dần, chữ nội dung nhạt dần; một pad LED nhỏ ở góc dưới bo vẫn sáng hổ phách yếu. Khung nguồn thay bằng nhãn TTS. | 63,3–65,0 chữ nội dung ra; ánh sáng giảm về 0 đến ≈67,5, chỉ LED còn. | `tts_label`, `sub` (outro: `Follow kênh và ấn thích để` / `không bỏ lỡ video mới!`) | `tts_label` y 1240–1280 (30 px); phụ đề 1330–1440; LED ở y≈1180, x=540 | nhạc tắt dần; drone tắt cuối; không thêm lời |

Ghi chú: tổng thời lượng chốt `DUR ≈ 68,0 s`.

## Phụ đề

- Chữ = đúng `text` từng nhịp trong `vo.json` (không phải `tts_text`), ≤ 2 dòng × 30 ký tự, tấm tối mờ căn tâm x=540 (≤ 720), mỗi cụm ≥ 1,5 s (mục tiêu 1,8 s). Chuẩn hoá NFC, dùng `split(' ')`.
- Không ngắt giữa cụm cố định (GLUE): `RFC 9846`, `Let's Encrypt`, `thân trang HTML`, `Theo mình`, `lỗi chứng chỉ`, `kết nối`, `HTTP gửi qua`. Cụm ngắn đầu nhịp (vd. "Tóm lại,") gộp với cụm sau.
- Phụ đề không che `code_*`, `err_*`, `src*` (các chữ này nằm trên y 1290).
- Outro: câu hai dòng nêu ở bảng; xuất `subtitles_vi.srt` có cả outro.

## Sơ đồ kỹ thuật cần dựng

```mermaid
flowchart LR
  subgraph TLS["TLS: cặp trace hổ phách bọc đoạn giữa"]
    B["Trình duyệt (pad)"] -- "HTTP: ánh sáng bạc-lam, được bảo vệ" --> S["Máy chủ (pad)"]
  end
  B -. "đầu: dạng rõ" .- X1["<b>hi</b>"]
  S -. "đầu: dạng rõ" .- X2["GET /?name=<b>hi</b>"]
  S --> APP["Ứng dụng: XSS, thiếu kiểm quyền (ngoài đường bao HTTPS, suy ra)"]
  APP --> FIX["html.escape(payload) → &lt;b&gt;hi&lt;/b&gt;"]
```

Wireframe B1 (frame 0; x=540 là trục):

```text
y 310     HTTPS có bảo vệ
y 370         mọi thứ?
y 450  Ví dụ minh hoạ · máy local · Python 3
y 520  +-----------------------------------+  x 180..900
       |  (ổ khoá)  TLSv1.2 · kết nối OK   |
y 700  +-----------[o]-----------+---------+
              (trace ngắn, x=540)
y 730  +-----------[o]-----------+---------+
       |  response                         |
       |  <p>Hello <b>hi</b></p>           |
y 910  +-----------------------------------+
y 950      tls.version()
           # 'TLSv1.2'
y 1330 [ phụ đề, 2 dòng × 30 ký tự ]  (đáy 1440)
```

Wireframe B2 (sơ đồ trace; B5 giống, bỏ mối đe doạ):

```text
y 300        HTTPS = HTTP + TLS
y 400     | (3 trace mảnh: x 360 / 540 / 720, dừng ở clearance y≈490)
y 530  [pad]  ========= cặp trace TLS (hổ phách) =========  [pad]
y 560  [pad]---------- trace HTTP (bạc-lam) --------------- [pad]
y 590  [pad]  ========= cặp trace TLS (hổ phách) =========  [pad]
        180..360               360..720                   720..900
y 660  Trình duyệt                                        Máy chủ
y 760     Chống nghe lén · sửa đổi · giả mạo
y 830     thiết kế để ngăn, không phải đảm bảo tuyệt đối
y 1210 [ Nguồn: RFC 9112 §9.7; / RFC 9846 (thay RFC 8446) ]
```

Wireframe B6b:

```text
y 310         Lỗi ứng dụng
y 385   [ Suy ra từ định nghĩa + demo, / không phải câu trong RFC ]
y 520      +- - - - HTTPS - - - -+  x 300..780 (keep-out nét đứt)
y 650      +- - - - - - - - - - -+
y 700   o o o o o o o o o o o o o o o o o o o   (via fence)
y 730     [ XSS ]   |  | [ thiếu kiểm quyền ]
          180..500 540 580..900   (pad không sáng)
y 930     ✗ không thuộc phạm vi bảo vệ của HTTPS
y 1210 [ Demo: chỉ ứng dụng toy ]
```

## Âm thanh (cue map; mốc cuối chốt theo `words.json`)

- Palette theo STYLE §7, tất cả tổng hợp: sine/saw, FM bell và glockenspiel, relay click (hai-click), tick nhịp 16, noise lọc. Drone đặt theo tần số điện (G1 ≈ 50 Hz; giữ nhẹ để không át lời). Quy tắc nghe: **tông đều = dòng một chiều/đang bảo vệ**; relay click = ánh sáng đến pad; plot silkscreen = tiếng cào hạt nhẹ; lỗi (B3b) = click "hụt". Giọng dẫn: nhạc nền ≈ 15–18 dB dưới lời, hiệu ứng vài dB; mix quanh −16 LUFS trước mastering, đỉnh thật < −3 dBTP, cắt trầm quanh 55 Hz; mastering cuối theo `production-lemo.md`. Không dùng sample có bản quyền; ghi `assets/LICENSES.md`.
- Không có khoảng lặng thật (digital zero); ở B8c nhạc chỉ còn một nốt dài + drone (kiểu "bỏ nhịp trước phán quyết", STYLE §7). Không thêm khoảng lặng bằng `--gap-before` (vo.json đã chốt).
- Whip ở 7,27 · 16,85 · 22,91 · 31,37 · 37,75 · 45,97 · 53,71 nằm trong khoảng lặng 0,3 s, không che lời. Danh sách hit dùng chung cho nhạc và `main.js`.

## Chỗ lệch có chủ ý (CLAUDE.md luật 10)

- Dòng code căn trái trong khối (đúng ngữ pháp code); khối căn tâm theo nét mực của dòng dài nhất.
- B2/B5: hai cụm pad đầu đối xứng quanh 540, trace ở giữa. B6b: hai linh kiện lỗi đối xứng quanh 540 (khoảng giữa 500–580). B8: ba dòng sự thật và khung ý kiến căn giữa (nội dung dài ngắn khác nhau nhưng tâm nét mực mỗi dòng ở 540).
- Phụ đề cố định đáy (không đặt theo cảnh): đã nêu ở mục chọn style.
- Frame 0 có chữ đã plot sẵn (STYLE nói plot từng nét): do quy tắc series; chỉ B1.
- Ánh sáng quét và whip có thể tràn ngoài khung an toàn trong ≤ 0,4 s; lúc đó không có chữ cần đọc.
- Không có cận cảnh cắt chữ.

## Việc cần fact-check lại (delta) và việc cần báo

1. Delta chữ MỚI ở mục "Chữ trên màn hình": `title`, `lbl_*`, `tag_https`; và 3 chuỗi rút (`end_str`, `in7`, `h6`). Đổi style không thêm chữ nào; đã gỡ `fig` và `stamp`.
2. `infer_note` + `out_scope` + `card_*` là ASSUMPTION: nhãn "Suy ra từ định nghĩa + demo, không phải câu trong RFC" nằm cùng khung với cả hai linh kiện; không gắn nguồn RFC lên hai linh kiện.
3. Ý hình mới cần hedge đúng: (a) "ánh sáng chạy trong đoạn bọc" là ẩn dụ, không vẽ ra nội dung mã hoá, không hiện chữ giữa đường; (b) "pad lỗi đỏ" B3b chỉ gắn với lỗi `Hostname mismatch` của demo, không khái quát thành "mọi lỗi chứng chỉ".
4. Chạy lại `onscreen_sec08.py` (`python3 -I`) nếu producer thêm bất kỳ dòng code nào; dòng hiện có đã trong `LINES`, tối đa 24 ký tự.
5. Phụ thuộc thứ tự phát hành: nhịp 7 "như trong tập về XSS" cần SEC-02 (088) ra trước.
6. Không có vấn đề kỹ thuật của script phải quay lại fact-check ở bước storyboard (script không bị sửa). Lưu ý: kế hoạch 0–81 s của script lệch xa thực tế (VO hết 63,06 s); storyboard dùng mốc `vo.json`.
7. Phát âm cần NGHE (status `ear?` trong `pronunciation.tsv`): `RFC chín tám bốn sáu` (nhịp 2); `H T T P` (nhịp 2); `H T T P S` (nhịp 6 và 8, ASR nghe lệch); `H T M L` + `XSS` (nhịp 7); "chuyển" (ASR nghe "truyền"); `Let's Encrypt` (nhịp 4).

## Metadata đăng bài (nháp)

- **Tiêu đề:** HTTPS có bảo vệ mọi thứ?
- **Mô tả:**
  HTTPS là HTTP gửi qua kết nối được TLS bảo vệ: TLS được thiết kế để ngăn nghe lén, sửa đổi và giả mạo thông điệp. Nhưng dữ liệu chỉ được bảo vệ trên đường đi; tới hai đầu kết nối, nó ở dạng rõ. Demo Python chạy trên máy local: kết nối TLS vẫn in nguyên đoạn HTML người dùng gửi lên, và cách sửa nằm ở ứng dụng (escape đúng ngữ cảnh).
  Chứng chỉ xác thực tên miền (DV) chỉ xác nhận khoá công khai thuộc về một tên miền, không nói về nội dung trang hay người điều hành. Phần "XSS, thiếu kiểm quyền nằm ngoài phạm vi HTTPS" là suy ra từ định nghĩa và demo, không phải câu trong RFC.
  Nguồn: RFC 9846, RFC 9112 §9.7, RFC 9110 §4.2.2 và §4.3.3–4.3.4, RFC 5280, Let's Encrypt (bài về DV, 2015), OWASP.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
- **Hashtag:** #baomat #https #tls #websecurity #laptrinh #Shorts
- Ghi chú: không đưa mã tập (SEC-08) vào tiêu đề/caption; số viết bằng chữ số, khớp phụ đề; không số liệu thống kê, không vụ việc; tập này không phải EXP nên không thêm dòng "tình huống giả định". `publisher-prep` hoàn thiện link nguồn (hạng A từ `research/sources.md`) và gắn nhãn AI theo từng nền tảng.

## Ghi chú cho motion-producer

- Đọc `series/tech-shorts/style.md`, `production-lemo.md`, `~/lemo-opuscar/styles/circuit-board/STYLE.md` trước (DIRECTOR/TECHNIQUE khi cần); chạy lệnh grep ở mục "Đổi style"; viết `video/TREATMENT.md` (3 cấu trúc ứng viên + chọn) rồi mới đọc `DEMO.md`. Treatment phải khác demo ≥ 4/6 mục: vật được vẽ (đường truyền HTTP/TLS, chứng chỉ, bộ lọc, không phải lưới điện/thành phố của demo), cấu trúc (một bo, nhiều trạm, whip), màu ánh sáng (hổ phách + bạc-lam, đỏ một lần), mở đầu (thông tin đủ ngay frame 0), kết (LED còn sáng), camera (locked hold + whip), nhạc.
- **fps:** `--fps 30` cho `video.mjs` và `30` cho `mux.sh` (ghi đè 24 trong ví dụ của DIRECTOR/TECHNIQUE).
- **Rủi ro 1: font tiếng Việt cho silkscreen** (xem "Chỗ không hợp" mục 1). Kiểm tra trước khi dựng: bảng ký tự đầy đủ của `strings.vi.json` so với `font.js` mở rộng; proof page cỡ dùng thật; dấu không dính nhau; chữ `?` do thiếu glyph là lỗi chặn.
- **Rủi ro 2: dày chữ ở B3 (5,76 s)**: `cert_bind` + `code_B` (3 dòng) + `err_box` (3 dòng) + `err_cap` + `src3`. Đã tách `B3a` (≈3,5 s) và `B3b` (≈2,5 s). Đo thời gian đọc bằng `readcheck.mjs`; nếu không đủ 1,8 s, bỏ `err_cap` (trùng phụ đề). Không rút code hay lỗi.
- **Rủi ro 3: B2b và B6**: nhiều nhóm chữ tích luỹ (threats, hedge, src; infer_note, linh kiện, out_scope). Làm phần tử cũ mờ đi (≤ 40% độ sáng) khi phần tử mới vào, nhưng giữ `infer_note` và `hedge2` rõ (là hedge; không mờ dưới 70%).
- **Rủi ro 4: ánh sáng quá chói** (STYLE §9): giới hạn độ rộng glow và bán kính flash bằng pixel; giữ thân hổ phách và lõi mỏng; không để cặp trace TLS thành thanh trắng. Chữ silk phải giữ tương phản ≥ 7:1 với mặt nạ hàn; kiểm trên điện thoại thật nếu có.
- **Rủi ro 5: HTTPS trên hình `TLSv1.2`**: đúng output, không để chuỗi "TLS 1.3" xuất hiện; không vẽ ổ khoá như giao diện của trình duyệt cụ thể.
- **Rủi ro 6: mép bo xuất hiện do tình cờ** và **DoF/vignette ăn chữ**: giữ tầm nhìn xa mép bo (theo công thức kiểm của STYLE §9), tắt DoF ở y 250–1470.
- **Rủi ro 7: chữ ngoài bảng**: `noDesig: true`; không in designator, REV/sheet, giá trị, tên linh kiện, điện áp. Mọi chuỗi in ra phải có key trong bảng.
- Cuối: xem frame render của hook, mỗi nhịp, outro; đo `(left+right)/2 = 540 ± 1 px` cho tiêu đề, linh kiện, khung, phụ đề, outro và cụm chính; kiểm cả trạng thái whip. Poster: khung B1 (frame có đủ tiêu đề, linh kiện, code).
