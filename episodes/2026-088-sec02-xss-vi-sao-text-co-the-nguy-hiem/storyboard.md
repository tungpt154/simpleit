# Storyboard — SEC-02 XSS: vì sao một đoạn text có thể nguy hiểm? (halftone-dossier, 1080×1920, 30 fps)

- **Công cụ chính:** Lemo-Opuscar, style `halftone-dossier` (đã đọc `~/lemo-opuscar/styles/halftone-dossier/STYLE.md`; chưa đọc DEMO.md ngoài phần câu chuyện/cấu trúc, treatment viết trước khi chép mã demo).
  - **Lý do chọn công cụ:** `docs/06` xếp "explainer có phong cách" vào Lemo; chuỗi 210 tập đã chuyển sang mỗi tập một style Lemo (`series/tech-shorts/style.md`). Không dùng Remotion/Hyperframes (đã bị đánh giá đơn điệu).
  - **Lý do chọn style:** (1) giữ ứng viên của brief; (2) "giấy + chấm bán sắc + con dấu" làm nổi bật đúng một ý của tập: một chuỗi chữ (`<b>hi</b>`) bị "in" thành thẻ. Phép ẩn dụ đã có trong chất liệu: con dấu `XSS` đóng xuống đúng lúc VO nói tên lỗi; mực tô vàng cho "thẻ" khác "chữ"; (3) cần thẻ code nền giấy trắng đặc (không chấm dưới chữ) nên đọc code 36 px vẫn rõ; (4) không cần nhân vật, nên không phải bịa mascot.
  - **Khác các style đã dùng (đã kiểm được):** dark-keynote (061), game-show (062), ascii-crt (063), living-screencast (064), transit-map (065), whiteboard (066), oscilloscope-math (067); và SEC-03 spy-titles, SEC-04 briefing-board, SEC-05 visual-investigation, SEC-06 glass-product. **Chưa kiểm được các tập 068–087** (không có công cụ tìm/liệt kê thư mục trong phiên này): motion-producer phải đối chiếu TREATMENT/BUILD-NOTES của 068–087 trước khi dựng. Nếu trùng `halftone-dossier`, đổi sang style khác và ghi lý do trong TREATMENT; storyboard này đủ độc lập style để chuyển (bố cục là thẻ giấy, không phụ thuộc chấm bán sắc).
  - **Tránh trùng ý tưởng với SEC-05 (visual-investigation):** không dùng cốt truyện "điều tra", bảng bằng chứng nối dây, nhân vật thám tử. Chỉ lấy chất liệu giấy/chấm/con dấu; hồ sơ chỉ là khung trang trí, không nêu số hồ sơ bịa.
- **Block/component tái sử dụng:** không áp dụng (không phải Hyperframes/Remotion). Engine dùng lại: `halftone()`, `caption()`, `stampEl/stampAnim`, `scene()`, `WIPES`, `buildPaper/drawFx` của style (đọc DEMO.md "Engine reference" khi dựng). Mọi chữ là biến lấy từ `video/text.vi.json` (chưa tạo; motion-producer tạo từ bảng "Chữ trên màn hình"), không bake vào hình, để tái dùng cho bản en sau này.
- **Nhạc / SFX:** tổng hợp bằng code (`music.py` kiểu style, bộ synth: marimba pluck, bass 8th, pad tam giác) hoặc sample CC0 của thư viện; ghi license ở `assets/LICENSES.md`. Nhạc ≈ −14 dB dưới giọng, duck −10/−6 dB; mục tiêu −14 LUFS, true peak ≤ −1,5 dBTP (xuất AAC). Tempo gợi ý 96 BPM, một nhịp = 2,5 s; nhịp VO không cần khớp phách, chỉ cú đóng dấu (7,3 s; ≈76,6 s) canh vào phách.
- **Giọng đọc:** VieNeu v3 Turbo, Hải Đăng, đã tạo: `assets/audio/vo.vi/vo.json` (lời đọc 0–81,98 s, outro 82,58–85,38 s, tổng 85,38 s; `gap` 0,3 s; không có khoảng lặng thêm). Nhãn "Giọng đọc tạo bằng TTS (AI)" ở cảnh outro.
- **Khung:** 1080×1920, 30 fps (STYLE gốc 30 fps; không dùng 24). Trục x=540. Khung nội dung x=180–900 (rộng 720); y 250–1470; phụ đề đáy ≤ y=1440.

## Chữ trên màn hình (liệt kê MỌI chữ/số hiện trên hình; fact-checker kiểm bảng này)

Quy ước nhãn: **FACT** = có nguồn trong `research/sources.md` (S1–S12); **ASSUMPTION** = ví dụ giả định; **OPINION** = ý kiến; **DECOR/UI** = nhãn phim, không phải khẳng định kỹ thuật (vẫn liệt kê để kiểm). "On-screen script" = cột On-screen của `script.vi.md` v1.1 (đã qua fact-check). **Mới** = chữ không có trong cột On-screen của script, cần delta fact-check.

Nguồn code/kết quả: `research/code/demo.py` + `output.txt` (Python 3.9.6) [S12]. Chuỗi code/output hiện đúng từng ký tự của `output.txt`/`script.vi.md` "Code trên màn hình"; **chỉ ngắt dòng** (xem cột Ghi chú ngắt dòng bên dưới). Nối các dòng ngắt (bỏ khoảng thụt đầu và dấu `↪`) phải ra đúng chuỗi gốc.

| # | Cảnh (giây) | Chữ / số hiện trên hình | Nhãn | Nguồn / ghi chú | Mới? |
|---|---|---|---|---|---|
| 1 | S1 0–8,79 (chip đỉnh) | `Demo · in ra terminal` | FACT | On-screen nhịp 1; S12 | không |
| 2 | S1 | tiêu đề `Chỉ là chữ?` (câu hỏi tu từ, nhịp 1 trả lời: "bị hiểu là thẻ HTML") | DECOR (không phải khẳng định) | VO nhịp 1 "Một bình luận chỉ là chữ"; không có số/tên | **mới** |
| 3 | S1 (thẻ terminal, nhãn tab) | `terminal` | DECOR | VO nhịp 1 "in ra terminal" | **mới** |
| 4 | S1 | `input: <b>hi</b>` | FACT | S12 `[1] input: <b>hi</b>` (dòng output thật) | không |
| 5 | S1 | `SAI  : <p><b>hi</b></p>` (hai dấu cách sau `SAI`) | FACT | S12 `SAI  : <p><b>hi</b></p>` | không |
| 6 | S1 (chú giải, từ ≈3,3 s) | `thẻ` (trỏ vào `<p>` `<b>` `</b>` `</p>`) · `chữ` (trỏ vào `hi`) | FACT | S1/S2 "treated as code"; S12 (html.parser thấy thẻ p, b; không nói "browser") | **mới** |
| 7 | S1 (con dấu, từ 7,3 s) | `XSS` | FACT | On-screen nhịp 1; S1, S2 | không |
| 8 | S2 8,79–15,09 | chip `Định nghĩa` | DECOR | tên chương | **mới** |
| 9 | S2 (tiêu đề) | `XSS` | FACT | On-screen nhịp 2 | không |
| 10 | S2 | thẻ A `Dữ liệu không tin cậy` | FACT | On-screen nhịp 2; S1 | không |
| 11 | S2 | nhãn trên mũi tên `browser coi là` | FACT | S1 "lets the browser treat it as code" | **mới** (diễn đạt lại on-screen "→ bị coi là code") |
| 12 | S2 | thẻ B `code` | FACT | On-screen nhịp 2 | không |
| 13 | S2 | `Nguồn: OWASP` | FACT | S1 | không |
| 14 | S3 15,09–28,81 (chip) | chip `Code sai` | DECOR | tên chương; khớp comment `# SAI:` của code | **mới** |
| 15 | S3 (tab thẻ code) | `Python 3` | FACT | S12 (`Python 3.9.6`); quy ước chuỗi (code Python 3) | **mới** |
| 16 | S3 (thẻ code) | `# SAI: ghep thang vao HTML` · `def render(c):` · `    return f"<p>{c}</p>"` | FACT | Script "Code trên màn hình" (SAI); S12 | không |
| 17 | S3 (thẻ terminal) | `input: <b>hi</b>` · `SAI  : <p><b>hi</b></p>` | FACT | S12 | không |
| 18 | S3 (nhãn, từ ≈21,0 s) | `Dữ liệu thành một phần của HTML` (**Delta D1**: bỏ "=" theo delta fact-check; đã áp khi dựng) | FACT | VO nhịp 3 "Dữ liệu đã thành một phần của HTML"; S1/S2 ("part of the website") | **mới** (diễn đạt lại VO) |
| 19 | S3 B4 (từ 23,38, thay chuỗi vào/ra) | `input: <script>` / `       alert(1)</script>` · `SAI  : <p><script>` / `       alert(1)</script></p>` | FACT + ASSUMPTION | S12 `[2]`; ví dụ giả định sách giáo khoa; ngắt dòng, nối lại ra `input: <script>alert(1)</script>` và `SAI  : <p><script>alert(1)</script></p>` | không (ngắt dòng) |
| 20 | S3 B4 (nhãn cố định, có mặt TRƯỚC và CÙNG khung với chuỗi script) | `Ví dụ giả định` / `chỉ in ra, không chạy` | ASSUMPTION | On-screen nhịp 4 `Ví dụ giả định · chỉ in ra, không chạy` (ngắt 2 dòng) | không |
| 21 | S4 28,81–37,83 (chip) | chip `Cách sửa` | DECOR | tên chương (VO "Cách sửa") | **mới** |
| 22 | S4 (thẻ code) | `# DUNG: escape truoc khi ghep` · `import html` · `def render(c):` · `    return f"<p>` / `↪     {html.escape(c)}</p>"` | FACT | Script "Code trên màn hình" (ĐÚNG); S3, S12. `↪` là dấu ngắt dòng do phim thêm, không thuộc code | `↪` **mới** (UI) |
| 23 | S4 (thẻ terminal) | `input: <b>hi</b>` · `DUNG : <p>&lt;b&gt;` / `       hi&lt;/b&gt;</p>` | FACT | S12 `DUNG : <p>&lt;b&gt;hi&lt;/b&gt;</p>` (ngắt sau `&gt;`) | không (ngắt dòng) |
| 24 | S4 (chú thích, từ ≈35,4 s) | `< được đổi thành &lt;` · `> được đổi thành &gt;` (**Delta D2**: theo delta fact-check; xếp hai pill chồng dọc thay vì cạnh nhau vì chiều rộng; chèn bằng textContent) | FACT | S3 (`<` `>` được đổi), S12 `[3]` (`&lt;` `&gt;`); S1 | **mới** (nhãn on-screen nhịp 5 "< và >" gốc mơ hồ, đề xuất chữ này) |
| 25 | S5 37,83–48,21 (chip) | chip `Đúng ngữ cảnh` | FACT | On-screen nhịp 6; S1, S4 | không |
| 26 | S5 (băng ✗) | `✗` + `Một kiểu escape cho mọi chỗ` (gạch ngang) | FACT | On-screen nhịp 6; S4, S1 | không |
| 27 | S5 (lưới 2×2) | `Thân HTML` · `Thuộc tính` · `JavaScript` · `URL` | FACT | On-screen nhịp 6 (script ghi "JS", hình ghi "JavaScript" cho khớp VO); S1, S4. Thứ tự và "Thuộc tính" đã được fact-check #7 | không (JS→JavaScript, cần đồng ý) |
| 28 | S5 | `Nguồn: MITRE CWE-79` | FACT | S4 | không |
| 29 | S6 48,21–56,99 (chip) | chip `Công cụ` | DECOR | tên chương | **mới** |
| 30 | S6 (thẻ A) | `Jinja2` · `autoescape` · nhãn `cần bật` | FACT | On-screen nhịp 7; S10, S9 | không |
| 31 | S6 (thẻ B) | `JavaScript` · `Nội dung là text thuần:` · `✓ textContent` · `✗ innerHTML` | FACT | On-screen nhịp 7; S6, S7, S1. `✗ innerHTML` chỉ trong điều kiện "text thuần" (không nói innerHTML luôn nguy hiểm/luôn chạy script) | `Nội dung là text thuần:` **mới** |
| 32 | S7 56,99–63,37 (chip) | chip `Lọc input` | DECOR | tên chương (VO "Lọc input") | **mới** |
| 33 | S7 (tiêu đề) | `Chỉ lọc input:` / `chưa đủ` | FACT | On-screen nhịp 8; S5 | không |
| 34 | S7 | `✗` + `Chỉ chặn chữ script` (gạch ngang) | FACT | On-screen nhịp 8; S4, S5 | không |
| 35 | S7 | `Nguồn: OWASP, MITRE` | FACT | Fact-check #13 (đã áp dụng v1.1); S5, S4 | không |
| 36 | S8 63,37–74,31 (chip) | chip `Lớp dự phòng` | FACT | VO nhịp 9; S1, S2 | **mới** |
| 37 | S8 (tấm trên) | `Lớp đầu: escape đúng ngữ cảnh` | FACT | VO nhịp 9 "lớp đầu"; on-screen nhịp 9 "escape đúng ngữ cảnh"; S2, S4 | **mới** (gộp "lớp đầu" + on-screen) |
| 38 | S8 (tấm dưới) | `Lớp dự phòng: CSP` | FACT | On-screen nhịp 9 "CSP = lớp dự phòng"; S1, S2 | không (đổi trật tự chữ) |
| 39 | S8 (chú thích nhỏ, từ ≈69,4 s) | `HttpOnly: JS không đọc được cookie` / `· không ngăn XSS` | FACT | Chuỗi đã fact-check #16 (v1.1); S8 | không |
| 40 | S9 74,31–82,28 (chip) | chip `Phán quyết` | DECOR | tên chương | **mới** |
| 41 | S9 | `Chuỗi từ người dùng =` + con dấu `TEXT` | FACT | On-screen nhịp 10 `Chuỗi từ người dùng = text`; S2, S4 | không (tách chữ ra con dấu) |
| 42 | S9 (khung) | `html.escape(c)` | FACT | Script nhịp 10; S3 | không |
| 43 | S9 (giấy ghi chú, từ ≈80,0 s) | `Theo mình:` / `để template/thư viện escape` | OPINION | On-screen nhịp 10 `Theo mình: để template/thư viện escape`; gợi ý từ S9, S2; đã đánh dấu OPINION trong script | không (ngắt 2 dòng) |
| 44 | S10 82,28–85,38 | `Giọng đọc tạo bằng TTS (AI)` | UI (nhãn bắt buộc series) | `series/tech-shorts/style.md` | không |
| 45 | Dải phụ đề (0–81,98 và 82,58–85,38) | văn bản VO từng cụm, đúng `vo.json` `text` (số/thuật ngữ giữ chữ Latin: `XSS`, `HTML`, `Jinja2`, `HttpOnly`, `html.escape`, `f-string`; không có số nào); cụm outro `Follow kênh và ấn thích để không bỏ lỡ video mới!` | FACT (như VO) | `vo.json` (`text`, không dùng `tts_text`) | không |

Không có số liệu, tên khách hàng, CVE, vụ việc, tên framework (không Flask), không hiển thị mục [4] của demo (thuộc tính không nháy), không vector bypass, không payload đánh cắp. Không chip mã tập, không mã hồ sơ giả. Chuỗi `<script>alert(1)</script>` chỉ xuất hiện trong S3 B4 (23,38–28,81) và luôn kèm nhãn #20 trên cùng khung; không có cảnh trình duyệt, popup hay hộp thoại "alert".

**Đề nghị cho delta fact-check:** các dòng đánh dấu **mới** (#2, 3, 6, 8, 11, 14, 15, 18, 21, 22 `↪`, 24, 29, 31, 32, 36, 37, 40) và #27 (đổi "JS" → "JavaScript"). Mức rủi ro: #6 (đừng để "thẻ" hàm ý đã thử trong browser: chỉ ghi nhãn chữ, không "html.parser"/"browser" trong chú giải), #24 (`&lt; thay cho <`), #31 (điều kiện "text thuần"), #37 (gộp "lớp đầu" với "escape đúng ngữ cảnh": S2 gọi lớp đầu là "output encoding + sanitization"; nếu fact-checker chê, bỏ "Lớp đầu:" và để `Escape đúng ngữ cảnh`).

## Hệ thống bố cục (áp dụng mọi cảnh)

- **Trục x=540.** Mọi khối chính (chip, tiêu đề, thẻ, con dấu, phụ đề, nhãn) căn tâm theo **bounding box nét mực** tại x=540 (sai số ≤ 1 px, đo trên frame render). Bóng lệch màu (misregistration +8/+8 px) và bóng pill phụ đề (+6/+6 px) **không tính** vào bounding box (chỉ đo thân mực).
- **Khung nội dung x=180–900.** Thẻ rộng tối đa 720 (180–900), phần tử trong thẻ lùi 40 px mỗi bên (rộng chữ ≤ 640).
- **Dải dọc cố định:** chip chương y 262–322 · tiêu đề/thẻ y 340–1230 · phụ đề y 1330–1440 (đáy pill ≤ 1440) · y 1440–1920 chỉ giấy, chấm, không chữ quan trọng. Chấm bán sắc dày dần ở mép khung (ngoài safe zone), không dưới chữ.
- **Phụ đề:** pill mực navy bo tròn, chữ giấy, **từ khoá tô vàng**; bóng cobalt. Mỗi cụm ≤ 2 dòng × 30 ký tự (đã đếm bảng cụm bên dưới, dòng dài nhất 29), cỡ 40 px sans đậm; hiện ≥ 1,5 s, giữ đến khi cụm sau vào. Số bằng chữ số (không có số trong VO). Chốt mốc bằng `align.py`→`words.json`.
- **Cỡ chữ tối thiểu:** code/terminal 36 px mono 800 (≈ 21,6 px/ô); nhãn nhỏ ≥ 30 px; tiêu đề 100–150 px. (Dưới mốc 44 px nội dung của docs/04 ở vài nhãn do khung 720 px: mục mở của dự án, đã ghi nhận ở chuỗi.)
- **Bảng màu (5 mực + giấy):** giấy kem `#F2E8D0`; mực tối navy `#1B2A4A` (viền, chữ, pill phụ đề); cobalt `#2F5BD0` (bóng in chồng); vàng mù tạt `#F2B705` (từ khoá, "thẻ", ghi chú); đỏ gạch `#D8452F` **chỉ cho con dấu `XSS` ở S1** (cảnh báo/lỗi); xanh ngọc `#1F8A7A` (✓ và con dấu `TEXT` ở S9 = đã giải quyết). Dấu ✗ vẽ bằng mực navy + gạch ngang, không dựa vào màu (quy ước SEC). Kiểm font có đủ dấu tiếng Việt trước khi chốt: gợi ý Be Vietnam Pro 900 (tiêu đề/nhãn/phụ đề) và JetBrains Mono 800 (code), cả hai OFL; font serif tiêu đề phải có glyph Việt (không dùng Noto Serif SC); ghi license vào `assets/LICENSES.md`. Mono: tắt ligature (`letterSpacing` ≠ 0).
- **Chuyển cảnh:** dot wipe 0,44 s đặt tâm tại điểm giữa khoảng lặng giữa hai nhịp (mỗi cảnh một màu wipe, chuyển trong lúc phủ kín); riêng B3→B4 là lật trang (không wipe, cùng một cảnh). Không dissolve.
- **Chuyển động chung:** mọi thứ vào có overshoot (back ease 0,3–0,45 s), không fade. Chữ tiêu đề rơi từng ký tự (stagger 0,05 s). Chuẩn: boil 10 fps chỉ cho đạo cụ vẽ tay (giấy ghi chú, con dấu), **không** cho chữ/chấm/HUD/phụ đề. Camera khoá chính diện + nhịp đập 0,6 %.

## Cấu trúc và vòng cung

Khung "hồ sơ" nhẹ: **một chuỗi chữ bị in thành thẻ → định nghĩa → bằng chứng sai → cách sửa → đúng theo ngữ cảnh → công cụ → lọc chưa đủ → hai lớp → phán quyết**, kết bằng hồ sơ được xếp vào ngăn kéo. Con dấu đỏ ở đầu (vấn đề có tên), con dấu xanh ở cuối (cách xử lý). Chấm bán sắc: dày ở mép trong S1/S3 (căng), thưa dần từ S4 (thoáng).

## Beats

Mốc thời gian = `vo.json` (`start`, `start + duration`). Beat con (a/b) chia trong một nhịp VO để mỗi beat 2–6 s; mốc con là **ước lượng theo tỉ lệ lời**, chốt bằng `words.json` (đề nghị neo: "thẻ HTML" ≈ 4,6 s; "XSS" ≈ 7,3 s; "html.escape" ≈ 31,5 s; "Jinja2" ≈ 48,9 s; "CSP" ≈ 65,5 s; "Theo mình" ≈ 79,3 s).

Ký hiệu vùng: `y` theo pixel của khung 1080×1920; "đối xứng" nghĩa tâm khối ở x=540.

| Beat | Thời gian (s) | Visual | Chuyển động | Text overlay (biến; số # = bảng trên) | Vị trí (safe zone, không chồng) | Âm thanh |
|---|---|---|---|---|---|---|
| **B1** hook | 0,00–8,64 (cảnh S1: 0–8,79) | Giấy kem, halo chấm bán sắc sau thẻ. Thẻ terminal giấy trắng có viền mực; **frame 0 thấy trọn cả hai mép** của khối vào/ra (rộng 720, 180–900): 2 dòng code. "thẻ" được tô vàng sau ≈3,3 s (chữ đã hiện từ frame 0). Con dấu đỏ `XSS` đóng ở 7,3 s. | Frame 0 tĩnh và đầy đủ (không cận cảnh). 3,3–5,6 s: tô vàng lần lượt `<p>` `<b>` `</b>` `</p>` (pop 0,3 s, stagger 0,15 s), chip `thẻ`/`chữ` nảy vào. 5,6–7,2 s: chip `Demo · in ra terminal` nháy 1 lần. 7,0 s: nhạc về 0 (0,25 s) → 7,3 s: con dấu đỏ rơi 2,6×→1× (0,09 s), rung 16 px, nháy trắng ≤ 0,5, tiếng boom + click. Sau đó giữ khung đủ thông tin đến wipe. | #1 `Demo · in ra terminal`; #2 `Chỉ là chữ?`; #3 `terminal`; #4–5 hai dòng; #6 `thẻ`/`chữ`; #7 `XSS` | Chip y 262–322 (rộng ≈ 500: x 290–790). Tiêu đề y 350–490, 100 px, ≈ 660 rộng. Thẻ terminal y 560–960, x 180–900: nhãn tab `terminal` y 560–600; dòng input y 650; dòng SAI y 730 (rộng mực 607 → 236,5–843,5); hai chip chú giải y 820–880 (đối xứng: `thẻ` trái, `chữ` phải, mũi tên thẳng xuống từ chip vào mực, không chạm thẻ khác). Ô con dấu y 1010–1160, 380×150, tâm 540 (trống tới 7,3 s, không chữ). Phụ đề y 1330–1440 | Nhạc vào nhẹ (marimba, bass 8th) từ 0,0 s; click gõ phím nhẹ khi chip vào; **khoảng trống trước con dấu** rồi boom + shutter; SFX ting nhỏ cho tô vàng |
| **B2** | 8,94–14,94 (S2: 8,79–15,09) | Cảnh mới (wipe cobalt). Hai thẻ dọc nối bằng mũi tên: `Dữ liệu không tin cậy` → `code`. Thẻ A nền giấy với chấm thưa ở mép; thẻ B mực navy đặc (chữ giấy) = "đã thành code". | 8,94 s: tiêu đề `XSS` rơi từng ký tự. ≈9,8 s thẻ A trượt lên từ dưới (back ease). ≈12,3 s ("coi nó là code"): mũi tên vẽ nét từ A xuống B, nhãn `browser coi là` hiện giữa mũi tên, thẻ B đập vào (squash 0,3 s, rung 5 px). Chip nguồn trượt vào ở 13,8 s. | #8 `Định nghĩa`; #9 `XSS`; #10; #11; #12; #13 | Chip y 262–322. Tiêu đề `XSS` 150 px y 340–490. Thẻ A y 560–740 (720 rộng, chữ 54 px ≈ 630). Mũi tên x=540 y 740–900; nhãn pill 340 rộng y 790–850 đè lên thân mũi tên (mũi tên bị nhãn che, không chữ nào chồng chữ). Thẻ B y 900–1080. Chip nguồn y 1160–1220 (≈ 360 rộng). Phụ đề y 1330–1440 | Whoosh vào wipe; pop từng ký tự; "thud" khi thẻ B đập; nhạc giữ |
| **B3a** | 15,24–18,00 (S3: 15,09–28,81) | Wipe vàng. Thẻ code SAI (tab `Python 3`) ở trên; nền giấy trắng đặc. `{c}` tô vàng. | 15,24 s: thẻ code trượt từ dưới lên; 3 dòng gõ máy (đều, nhanh, click). ≈16,6 s ("f-string"): `{c}` tô vàng + nảy. Chip `Code sai` vào cùng thẻ. | #14 `Code sai`; #15 `Python 3`; #16 3 dòng | Chip y 262–322. Thẻ code y 380–640 (tab y 380–420; 3 dòng pitch 56 y 450–620). Chừa trống y 640–700 cho mũi tên; thẻ terminal sẽ vào ở y 700. Dòng dài nhất `    return f"<p>{c}</p>"` 24 ô × 21,6 = 518 px (vừa 640); `# SAI: ghep thang vao HTML` 26 ô = 562 px | Click gõ phím (loạt 3); pop `{c}` |
| **B3b** | 18,00–23,08 | Thẻ terminal đi vào dưới thẻ code; 2 dòng input/output giống S1. Nhãn kết luận. | 18,0 s: mũi tên nhỏ x=540 y 640–700 từ code xuống terminal; thẻ terminal rơi vào. ≈18,8 s: dòng SAI in ra theo ký tự. ≈19,6 s ("giữ nguyên thẻ b"): `<b>` `</b>` tô vàng. ≈21,0 s: dấu ngoặc mực bao cả `<b>hi</b>` bên trong `<p>…</p>`; nhãn `Dữ liệu = một phần của HTML` trượt vào. | #17; #18 | Mũi tên y 640–700. Thẻ terminal y 700–950 (tab y 700–740; dòng input y 780, SAI y 850; chỗ cho thêm 2 dòng ở B4 → thẻ mở rộng đến y ≈ 1010 lúc lật trang). Nhãn #18 pill y 1050–1110 (rộng ≈ 600), tâm 540. Phụ đề y 1330–1440 | Click in; ting vàng; swoosh nhãn |
| **B4** | 23,38–28,66 (tới wipe 28,81) | **Lật trang** hai dòng terminal: thẻ cũ gập xuống, thẻ mới có chuỗi `<script>` ngắt dòng; **nhãn "Ví dụ giả định" xuất hiện cùng khung** (không có khung nào có `<script>` mà thiếu nhãn). Không cảnh trình duyệt/popup. | 23,38 s: lật trang 0,35 s (page slide + nhãn đóng dấu ghi chú vào, rung 6 px). 24,2–26,0 s: bốn dòng in từng ký tự; `<script>` `</script>` tô vàng (cùng quy ước "thẻ"). ≈27,0 s ("không chạy"): nhãn nháy một lần + gạch chân vàng dưới `chỉ in ra, không chạy`. | #19 4 dòng; #20 nhãn | Theo "Điều chỉnh B4" bên dưới: thẻ code SAI thu còn một dòng `    return f"<p>{c}</p>"` dim 50 % ở y 380–440; thẻ terminal y 480–800 (tab y 480–520; input y 550 và 606; SAI y 680 và 736; pitch 56). Dòng dài nhất `       alert(1)</script></p>` = 28 ô × 21,6 = 605 px (< 640). Nhãn `Ví dụ giả định` / `chỉ in ra, không chạy` (2 dòng, pill 600 rộng) y 860–980 dưới thẻ, vào cùng frame với chuỗi. Phụ đề y 1330–1440 | Âm "giấy lật" + tick; không có nhạc kịch tính; không SFX "alert" |
| **B5a** | 28,96–32,20 (S4: 28,81–37,83) | Wipe xanh ngọc. Thẻ code ĐÚNG, 5 dòng hiển thị (do ngắt `return`). `html.escape(c)` và `import html` tô vàng. | 28,96 s: thẻ code vào. ≈29,6 s: `# DUNG:` gõ; ≈31,3 s ("html.escape"): `{html.escape(c)}` bật vàng, nảy. | #21 `Cách sửa`; #22 code | Chip y 262–322. Thẻ code y 370–710 (tab y 370–410; 5 dòng pitch 56 y 440–720). Dòng 1: `# DUNG: escape truoc khi ghep` 29 ô × 21,6 = 626 px (≤ 640, sát). `    return f"<p>` / `↪      {html.escape(c)}</p>"` (dòng sau: 28 ô). Mũi tên x=540 y 710–760 | Click gõ; ting vàng |
| **B5b** | 32,20–37,68 | Terminal ĐÚNG: 3 dòng. `&lt;` `&gt;` tô vàng. Cận cảnh **sau khi** thông tin đã hiện trọn (snap zoom vào `&lt;b&gt;`) rồi lùi. Hai chú thích. | 32,2 s: thẻ terminal rơi vào. ≈33,0 s: dòng DUNG in theo ký tự, tô vàng các `&lt;` `&gt;`. ≈34,0 s: **snap zoom** ×1,6 vào `&lt;b&gt;` trong 0,25 s, giữ 0,8 s (chấm hiện to), kéo ra 0,3 s (cận cảnh do phim, được tràn safe zone, thông tin đã hiện trọn ≥ 1,5 s trước đó; phụ đề không zoom). ≈35,6 s: hai chú thích trượt vào. | #23; #24 | Thẻ terminal y 760–1010 (tab y 760–800; input y 830; DUNG y 890 và 946). Chú thích pill 2 ô cạnh nhau y 1070–1130: `&lt; thay cho <` (trái) và `&gt; thay cho >` (phải), mỗi ô ≈ 345 rộng, khe 30: bố cục đối xứng quanh x=540. Phụ đề y 1330–1440 | Click in; "pluck" khi vàng; whoosh nhẹ cho snap zoom |
| **B6a** | 37,98–40,20 (S5: 37,83–48,21) | Wipe cobalt. Băng ✗ trên cùng: một kiểu escape cho mọi chỗ (gạch ngang). | 37,98 s: băng ✗ trượt xuống, gạch ngang vẽ nét (0,3 s). | #25 `Đúng ngữ cảnh`; #26 | Chip y 262–322. Băng y 380–470 (rộng ≈ 640 → 220–860, tâm 540). | pop; gạch "xoẹt" nhẹ |
| **B6b** | 40,20–44,20 | Lưới 2×2 bốn ô, mỗi ô một góc chấm khác (hint "encoding khác nhau", chỉ là hoa văn, không chữ). | ≈40,5 s `Thân HTML`; ≈41,5 s `Thuộc tính`; ≈42,4 s `JavaScript`; ≈43,3 s `URL` — mỗi ô nảy vào đúng lúc VO đọc tên (stagger theo `words.json`). | #27 | Lưới y 540–940: hàng 1 y 540–730, hàng 2 y 750–940; cột trái x 180–530, cột phải x 550–900 (khe 20, đối xứng 540). Chữ 44 px đậm, tâm mỗi ô; `JavaScript` 10 ký tự ≈ 260 px (vừa 350) | 4 "pluck" nối bậc (4 nốt đi lên) |
| **B6c** | 44,20–48,06 | Chip nguồn MITRE; cả lưới được "ép mực" nhẹ (đồng loạt nháy một lần ở "hiệu quả nhất"). | ≈44,3 s chip nguồn trượt vào; ≈46,6 s lưới nháy vàng viền 0,3 s. | #28 | Chip nguồn y 1010–1070 (≈ 420 rộng, tâm 540) | ting; chấm nguồn |
| **B7a** | 48,36–51,00 (S6: 48,21–56,99) | Wipe vàng. Thẻ A Jinja2: tên lớn, `autoescape`, nhãn vàng `cần bật`. | 48,36 s: thẻ A trượt lên; ≈49,5 s `autoescape` gõ; ≈50,3 s nhãn `cần bật` đóng dấu nhỏ (rung 4 px). | #29 `Công cụ`; #30 | Chip y 262–322. Thẻ A y 380–700 (tên 64 px y 400–480; `autoescape` mono 48 px y 520; nhãn y 600–660). Đối xứng 540 | click gõ; stamp nhỏ |
| **B7b** | 51,00–56,84 | Thẻ B JavaScript. Hai dòng: `✓ textContent`, `✗ innerHTML` dưới nhãn điều kiện "text thuần". | ≈51,2 s thẻ B trượt lên từ dưới (thẻ A nằm sẵn ở trên, hai thẻ không chồng). ≈53,0 s `✓ textContent` pop (xanh ngọc ✓); ≈55,0 s `✗ innerHTML` + gạch ngang navy (không đỏ). | #31 | Thẻ B y 740–1120 (tên 64 px y 760–840; nhãn `Nội dung là text thuần:` 34 px y 870–920; hai dòng mono 44 px y 960 và 1040). Tâm 540. Phụ đề y 1330–1440 | pop ✓; "gạch" nhẹ |
| **B8** | 57,14–63,22 (S7: 56,99–63,37) | Wipe cobalt. Tiêu đề lớn serif 2 dòng; một băng ✗; chip nguồn. Không có vector/mẫu bypass. | 57,14 s: tiêu đề `Chỉ lọc input:`/`chưa đủ` rơi từng ký tự (shadow cobalt). ≈60,4 s ("Đừng chỉ tìm chữ script"): băng ✗ trượt vào, gạch vẽ nét. ≈61,5 s: chip nguồn vào. | #32 `Lọc input`; #33; #34; #35 | Chip y 262–322. Tiêu đề 100 px: dòng 1 y 380–490 (`Chỉ lọc input:` ≈ 14 ký tự ≈ 640 px), dòng 2 y 500–610. Băng ✗ y 700–790 (≈ 600 rộng). Chip nguồn y 860–920 (≈ 440). Khoảng y 920–1300 trống dành cho chấm bán sắc nền, không chữ | thud khi tiêu đề dừng; nhạc giảm nhẹ |
| **B9a** | 63,52–69,40 (S8: 63,37–74,31) | Wipe xanh ngọc. Hai tấm xếp chồng như hai lớp giấy: tấm trên `Lớp đầu: escape đúng ngữ cảnh` rạn nứt nhẹ (chỉ là vết nứt, không tả cách tấn công); tấm dưới `Lớp dự phòng: CSP` nằm dưới như tấm đỡ (nét đứt). | 63,52 s: tấm trên rơi vào. ≈65,5 s ("CSP"): tấm dưới trượt lên từ dưới, nhãn nảy. ≈67,6 s ("lớp đầu thất bại"): vết nứt vẽ nét trên tấm trên, tấm dưới sáng viền vàng. | #36 `Lớp dự phòng`; #37; #38 | Chip y 262–322. Tấm trên y 420–640 (chữ 40 px, 29 ký tự ≈ 640 px: ngắt 2 dòng `Lớp đầu:` / `escape đúng ngữ cảnh` nếu hơn 640). Tấm dưới y 700–900 (`Lớp dự phòng: CSP` ≈ 400 px). Tâm 540 mọi tấm; rộng 720 | pluck đi xuống rồi lên; "crack" nhẹ |
| **B9b** | 69,40–74,16 | Dòng chú thích HttpOnly (nhỏ, **không** thành tấm thứ ba): đặt dưới hai tấm. | ≈70,4 s ("Cookie HttpOnly"): chú thích trượt vào; ≈72,6 s ("không ngăn XSS xảy ra"): gạch chân vàng dưới `không ngăn XSS`. | #39 | Chú thích y 960–1080, hai dòng 36 px: `HttpOnly: JS không đọc được cookie` (34 ký tự ≈ 640; nếu rộng hơn → đổi 34 px) / `· không ngăn XSS`. Tâm 540. Phụ đề y 1330–1440 | pop nhẹ; nhạc giữ |
| **B10a** | 74,46–78,20 (S9: 74,31–82,28) | Wipe vàng. Câu kết + con dấu xanh ngọc `TEXT`. | 74,46 s: dòng `Chuỗi từ người dùng =` gõ từng ký tự. ≈75,6 s: nhạc về 0 (0,25 s) → ≈76,6 s ("là text"): con dấu xanh ngọc `TEXT` đóng (2,6×→1×, rung 14 px, nháy ≤ 0,5). | #40 `Phán quyết`; #41 | Chip y 262–322. Dòng mực y 400–470 (48 px, ≈ 500 rộng). Con dấu y 520–680 (340×150, nghiêng −6°, tâm x=540) | boom + click (tương ứng con dấu ở S1); nhạc quay lại sau 0,6 s |
| **B10b** | 78,20–81,98 | Khung đóng `html.escape(c)` rơi xuống dưới con dấu; giấy ghi chú vàng nghiêng nhẹ hiện câu OPINION. | ≈78,4 s: khung đôi mực rơi vào. ≈80,0 s ("Theo mình"): giấy ghi chú vàng (nghiêng +3°) trượt vào, `Theo mình:` đậm. Cuối 81,5 s: mọi thứ đứng yên. | #42; #43 | Khung `html.escape(c)` y 740–880 (mono 56 px: 14 ô ≈ 470 px, khung ≈ 560 rộng, tâm 540). Giấy ghi chú y 960–1130 (≈ 600 rộng, 2 dòng 38 px; nghiêng 3° nên bbox mực đo sau khi xoay vẫn tâm 540). Phụ đề y 1330–1440 | giấy trượt; ting; nhạc giữ |
| **Outro** | 82,58–85,38 (S10: 82,28–85,40) | Wipe cuối: hồ sơ (thẻ giấy gập, không chữ) trượt vào ngăn kéo đầy hồ sơ giống nhau (kết "hồ sơ đóng lại, vẫn còn nhiều hồ sơ khác"). | 82,28 s wipe; ≈82,8 s thẻ trượt vào ngăn; ≈84,6 s ngăn đóng nhẹ; nhạc kết bằng chuông (bell) ngắn. Nhãn TTS hiện cùng lúc cụm outro. | #44; #45 (cụm outro) | Hồ sơ/ngăn kéo y 620–1100, tâm 540. Nhãn `Giọng đọc tạo bằng TTS (AI)` (34 px) y 1220–1280. Phụ đề outro y 1330–1440 | foley ngăn kéo; chuông; giọng outro. Nhạc giảm dần đến 0 ở 85,4 s |

**Kiểm không chồng phần tử:** mỗi beat ở bảng trên có dải y riêng; các phần tử có phần giao (mũi tên đè nhãn, nhãn đè mũi tên) là nét vẽ + pill (không chữ chồng chữ). Beat đông nhất là B1 (chip, tiêu đề, thẻ 2 dòng, 2 chip chú giải, ô con dấu): 6 phần tử, trải từ y 262 đến 1160, không chạm nhau. B4 có 5 phần tử (chip, thẻ code dim, thẻ terminal 4 dòng, nhãn, phụ đề); thẻ code dim ở phía trên và dịch lên để chừa chỗ (xem chú ý bên dưới).

**Điều chỉnh B4 (tránh đông, đã áp vào bảng):** ở B4 thẻ code SAI thu còn đúng dòng `    return f"<p>{c}</p>"` mờ 50 % ở y 380–440, để thẻ terminal 4 dòng ở y 480–800 và nhãn ở y 860–980. Ràng buộc: nhãn #20 vào **cùng frame** với chuỗi script, và không phần tử nào chạm nhau. (Thẻ terminal ở B3b dùng y 700–950; ở lật trang nó dời lên y 480 cùng lúc thẻ code thu lại.)

## Cụm phụ đề (≤ 2 dòng × 30 ký tự; mốc ước lượng, chốt bằng `words.json`; từ khoá tô vàng gạch dưới)

| Cụm | Từ–đến (s) | Dòng 1 | Dòng 2 | Từ khoá |
|---|---|---|---|---|
| 1 | 0,00–3,00 | Một bình luận chỉ là chữ, (25) | nhưng ghép thẳng vào HTML (25) | chữ · HTML |
| 2 | 3,00–5,60 | thì bị hiểu là thẻ HTML. (24) | | thẻ HTML |
| 3 | 5,60–8,64 | Đây là demo in ra terminal, (27) | và lỗi này có tên: XSS. (23) | XSS |
| 4 | 8,94–11,90 | XSS xảy ra khi ứng dụng (23) | đưa dữ liệu không tin cậy (25) | không tin cậy |
| 5 | 11,90–14,94 | vào trang, theo cách khiến (26) | browser coi nó là code. (23) | code |
| 6 | 15,24–18,00 | Hàm render comment này (22) | ghép chuỗi bằng f-string. (25) | f-string |
| 7 | 18,00–21,00 | Gửi vào chữ hi trong thẻ b, (28) | kết quả giữ nguyên thẻ b. (25) | thẻ b |
| 8 | 21,00–23,08 | Dữ liệu đã thành một phần (25) | của HTML. (9) | HTML |
| 9 | 23,38–24,90 | Với thẻ script, kết quả (23) | cũng giữ nguyên. (16) | script |
| 10 | 24,90–26,90 | Đây là chuỗi sách giáo khoa (27) | vô hại, mình chỉ in ra, (23) | in ra |
| 11 | 26,90–28,66 | không chạy. (11) | | không chạy |
| 12 | 28,96–32,20 | Cách sửa: escape trước khi (26) | ghép, bằng html.escape. (23) | html.escape |
| 13 | 32,20–35,00 | Các ký tự của thẻ được đổi (26) | thành mã thay thế, (17) | mã thay thế |
| 14 | 35,00–37,68 | nên browser chỉ hiển thị (24) | chúng như văn bản. (18) | văn bản |
| 15 | 37,98–40,20 | Nhưng escape phải đúng (22) | ngữ cảnh. (9) | ngữ cảnh |
| 16 | 40,20–42,40 | Thân HTML, thuộc tính, (22) | JavaScript hay URL (18) | URL |
| 17 | 42,40–44,20 | cần cách encoding khác nhau. (27) | | encoding |
| 18 | 44,20–46,20 | Theo MITRE, output encoding (27) | đúng ngữ cảnh là giải pháp (27) | MITRE |
| 19 | 46,20–48,06 | hiệu quả nhất. (14) | | hiệu quả nhất |
| 20 | 48,36–51,00 | Trong template Jinja2 (21) | có autoescape, nhưng cần bật. (29) | autoescape |
| 21 | 51,00–54,00 | Còn trong JavaScript, (21) | nếu nội dung chỉ là text, (25) | text |
| 22 | 54,00–56,84 | dùng textContent (16) | thay vì innerHTML. (18) | textContent |
| 23 | 57,14–59,60 | Lọc input chưa đủ: OWASP (24) | nói input filtering là (22) | OWASP |
| 24 | 59,60–61,50 | phòng thủ không đầy đủ. (24) | | không đầy đủ |
| 25 | 61,50–63,22 | Đừng chỉ tìm chữ script (23) | rồi chặn. (9) | chặn |
| 26 | 63,52–66,60 | Content Security Policy, (24) | gọi tắt CSP, (12) | CSP |
| 27 | 66,60–69,40 | chỉ là lớp dự phòng (19) | khi lớp đầu thất bại. (21) | dự phòng |
| 28 | 69,40–71,60 | Cookie HttpOnly chỉ hạn chế (27) | việc JavaScript đọc cookie, (27) | HttpOnly |
| 29 | 71,60–74,16 | không ngăn XSS xảy ra. (22) | | không ngăn XSS |
| 30 | 74,46–77,20 | Tóm lại: coi chuỗi từ (21) | người dùng là text, (19) | text |
| 31 | 77,20–79,20 | và escape đúng chỗ trước khi (28) | đưa vào trang. (14) | escape |
| 32 | 79,20–81,98 | Theo mình, hãy để template (26) | hoặc thư viện làm việc đó. (26) | Theo mình |
| 33 (outro) | 82,58–85,38 | Follow kênh và ấn thích (24) | để không bỏ lỡ video mới! (25) | Follow |

(Tổng 33 cụm. Cụm 11 và 17 ngắn một dòng; cụm 11 (≈1,76 s) và 19 (≈1,86 s) đều ≥ 1,5 s. Cụm 3 giữ ≥ 3 s. Phụ đề theo `text` của `vo.json`, giữ chữ Latin `HTML`, `XSS`, `Jinja2`, `HttpOnly`, **không** theo `tts_text` ("H T M L", "Jinja two", "HTTP only"). Chuẩn hoá NFC; dùng `split(' ')`.)

## Nhịp cảnh (tóm tắt)

| Cảnh | Giây | Máy quay | Ghi chú |
|---|---|---|---|
| S1 hook | 0–8,79 | khoá + nhịp đập 0,6 % | frame 0 đủ thông tin; con dấu 7,3 s; poster = khung ≈ 8,4 s |
| S2 | 8,79–15,09 | khoá | |
| S3 | 15,09–28,81 | khoá; lật trang tại 23,38 | B3 + B4; nhãn giả định bắt buộc |
| S4 | 28,81–37,83 | khoá; snap zoom ≈ 34,0–35,1 (sau khi thông tin đã hiện trọn) | |
| S5 | 37,83–48,21 | khoá | |
| S6 | 48,21–56,99 | khoá | |
| S7 | 56,99–63,37 | khoá | |
| S8 | 63,37–74,31 | khoá | |
| S9 | 74,31–82,28 | khoá | con dấu xanh ≈ 76,6 s |
| S10 outro | 82,28–85,40 | khoá, ngăn kéo đóng | không phụ đề bị che |

## Sơ đồ kỹ thuật cần dựng (phác để motion-producer dựng chính xác)

### Hook (S1, frame 0 → 8,4 s). Thang: 1 ký tự mono = 21,6 px

```text
x=0                                  540                              1080
 ┌──────────────────────────────────┬──────────────────────────────────┐ y=250
 │                  ┌────────────────────────┐   chip #1 (y262–322)    │
 │                  │ Demo · in ra terminal  │                         │
 │                  └────────────────────────┘                         │
 │                       Chỉ là chữ?   (tiêu đề y350–490)              │
 │      180 ┌──────────────────────────────────────────┐ 900           │
 │          │ terminal                                 │ y560          │
 │          │  input: <b>hi</b>                        │ y650          │
 │          │  SAI  : <p><b>hi</b></p>                 │ y730          │
 │          │   ▲thẻ        ▲chữ   (chip chú giải)     │ y820–880      │
 │          └──────────────────────────────────────────┘ y960          │
 │                    ┌────────────────┐                               │
 │                    │   XSS (đỏ)     │  con dấu 7,3 s, y1010–1160    │
 │                    └────────────────┘                               │
 │                                                                     │
 │                ┌─────────────────────────────┐                      │
 │                │ phụ đề (2 dòng ≤30 ký tự)   │ y1330–1440           │
 │                └─────────────────────────────┘                      │
 └─────────────────────────────────────────────────────────────────────┘
```

### Luồng chính của tập (S2 → S9)

```mermaid
flowchart TD
  A["Hook: bình luận <b>hi</b> ghép thẳng → bị hiểu là thẻ (con dấu XSS)"] --> B["Định nghĩa: dữ liệu không tin cậy → browser coi là code"]
  B --> C["Code sai: f-string ghép thẳng; kết quả giữ nguyên thẻ"]
  C --> D["Ví dụ giả định: chuỗi script chỉ in ra, không chạy"]
  D --> E["Cách sửa: html.escape → &lt; &gt; chỉ là văn bản"]
  E --> F["Đúng ngữ cảnh: HTML · thuộc tính · JavaScript · URL"]
  F --> G["Công cụ: Jinja2 autoescape (cần bật) · textContent"]
  G --> H["Lọc input chưa đủ"]
  H --> I["Lớp đầu: escape; lớp dự phòng: CSP; HttpOnly không ngăn XSS"]
  I --> J["Phán quyết: coi là text, để template/thư viện escape (OPINION)"]
```

### Thẻ code và terminal có ngắt dòng (S3–S4; thang 21,6 px/ô, khung chữ rộng tối đa 640 px = 29 ô)

```text
THẺ CODE ĐÚNG (S4, 5 dòng hiển thị)
  # DUNG: escape truoc khi ghep           29 ô (626 px) sát giới hạn
  import html
  def render(c):
      return f"<p>                          dòng gốc thứ 4, ngắt sau <p>
  ↪      {html.escape(c)}</p>"             dòng gốc tiếp, thụt 6; ↪ = dấu ngắt do phim thêm
  (nối bỏ ↪ và thụt: `    return f"<p>{html.escape(c)}</p>"`)

TERMINAL ĐÚNG (S4)
  input: <b>hi</b>
  DUNG : <p>&lt;b&gt;
         hi&lt;/b&gt;</p>                  nối: DUNG : <p>&lt;b&gt;hi&lt;/b&gt;</p>

TERMINAL B4 (chuỗi giả định; luôn kèm nhãn)
  input: <script>
         alert(1)</script>                  nối: input: <script>alert(1)</script>
  SAI  : <p><script>
         alert(1)</script></p>              nối: SAI  : <p><script>alert(1)</script></p>
  ┌ Ví dụ giả định ┐ chỉ in ra, không chạy ┘   (nhãn cùng frame, pill 2 dòng)
```

Ghi chú dấu `↪`: nếu fact-checker coi là chữ mới có rủi ro, thay bằng khoảng thụt thuần (không ký tự) và ghi trong TREATMENT.

## Chỗ lệch có chủ ý (theo CLAUDE.md luật 10)

1. **Tiêu đề căn giữa, không căn trái.** STYLE.md đặt headline căn trái gần lề; ở đây mọi tiêu đề/chip/thẻ/phụ đề căn tâm x=540 theo luật 10. Con dấu và giấy ghi chú nghiêng ±3–8° (bbox sau xoay vẫn tâm 540).
2. **Dòng code/terminal căn trái trong thẻ** (ngữ pháp terminal); **khối thẻ** căn tâm theo bbox nét mực của dòng dài nhất (precedent SEC-01).
3. **Snap zoom S4 (≈34,0–35,1 s)** tràn safe zone (có chủ ý, sau khi thông tin đã hiện trọn); phụ đề không bị zoom; nhịp đập 0,6 % của camera làm tràn ≤ 2 px (chấp nhận, hoặc áp dụng nhịp đập chỉ cho lớp nền).
4. **Mép giấy và chấm mép** nằm ngoài safe zone (trang trí, không chữ).
5. **Nhãn nhỏ < 44 px** (chip 30–34 px, code 36 px, phụ đề 40 px): theo mục mở của dự án (khung đối xứng 720 px), ≥ mức 30 px của `production-lemo.md`.
6. Không có lệch tâm bố cục nào khác. QA đo `(left+right)/2` bằng 540 ± 1 px trên frame render: hook, mỗi beat (a/b), con dấu, giấy ghi chú, outro; **không** tính bóng in chồng.

## Metadata đăng bài (nháp)

> Nháp để `publisher-prep` hoàn thiện thành `publish.md`. Không clickbait; chỉ hứa điều video có (demo in chuỗi, không chạy trình duyệt, không popup). Không đưa chuỗi payload vào caption. Chân mô tả theo `publish.md` của SEC-01.

- **Tiêu đề:** XSS: vì sao một đoạn text có thể nguy hiểm?
  - Biến thể: "XSS: khi một bình luận bị hiểu là thẻ HTML (demo in ra terminal)".
- **Mô tả (vi):**
  Một bình luận chỉ là chữ, nhưng nếu ghép thẳng vào HTML thì có thể bị hiểu là thẻ. Video demo bằng Python: chỉ in chuỗi HTML ra terminal, không chạy trình duyệt, không nhắm vào hệ thống thật.
  XSS xảy ra khi ứng dụng đưa dữ liệu không tin cậy vào trang theo cách khiến browser coi nó là code (OWASP). Cách phòng chính: escape/output encoding đúng ngữ cảnh (MITRE), dùng textContent cho text thuần; lọc input chưa đủ; CSP chỉ là lớp dự phòng; HttpOnly chỉ hạn chế việc JavaScript đọc cookie, không ngăn XSS.
  Theo mình, hãy để template hoặc thư viện làm việc escape.
  Nguồn: OWASP XSS Prevention Cheat Sheet (S1), MITRE CWE-79 (S4), Python docs `html.escape` (S3). Mở lại link khi dán.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
- **Hashtag (5–6 thẻ):** #xss #baomat #python #laptrinh #html (YouTube thêm #Shorts)
- **Nhãn AI:** bật khai báo trên Facebook Reels và TikTok (giọng TTS), YouTube trả lời trung thực nếu hỏi (theo `publish.md` SEC-01).

## Ghi chú cho motion-producer

- **Trước khi dựng:** (1) đối chiếu TREATMENT/BUILD-NOTES của tập 068–087 để chắc `halftone-dossier` chưa dùng (storyboard này không kiểm được); (2) chạy `align.py` ra `words.json` và chốt mốc beat con; (3) viết TREATMENT trước khi đọc DEMO.md (ba cấu trúc ứng viên + chọn); (4) tạo `video/text.vi.json` từ bảng "Chữ trên màn hình"; (5) delta fact-check các dòng **mới** trước QA.
- **Code trên hình lấy từ `research/code/output.txt` và từ mục "Code trên màn hình" của script** (có thể sinh bằng `research/code/onscreen_*.py` có assert, ví dụ nối các dòng ngắt phải bằng chuỗi gốc). Không gõ tay.
- **Quy tắc người dùng:** frame 0 hiện trọn khối vào/ra (cả hai mép), không cận cảnh cắt thông tin, không chip mã tập, chữ số bằng chữ số (VO không có số nên hiện không áp dụng; vẫn kiểm `tts_text` không còn ký hiệu lạ).
- **Không** để popup/hộp thoại/cửa sổ trình duyệt xuất hiện. **Không** dùng chuỗi script ngoài S3 B4. **Không** nói/đưa "html.parser", "đã thử trên trình duyệt" lên hình.
- **Con dấu và nhạc:** chốt khoảng trống 0,25 s trước hai con dấu (7,3 s và ≈76,6 s) bằng digital zero cho nhạc; đừng cắt giọng đọc.
- **Giọng:** `pronunciation.tsv` còn 24 mục `ear?`; ưu tiên nghe: `Jinja two`, `Oh wasp` (OWASP), `thẻ bee`, `com ment`, `HTTP only`, `inner H T M L`, `Miter` (MITRE), `html dot escape`. ASR-vi ghi nhận lệch ở `vo.json` (`in ra`→"inza", `chặn`→"chạm", `dự`→"giữ"): người nghe kiểm trước QA; không sửa phụ đề cho khớp lời đọc sai.
- **Chưa kiểm được:** (a) mức trùng style với 068–087; (b) font Việt hoá của font serif tiêu đề; (c) sai số tâm thực tế sau khi xoay con dấu. Cả ba đều thuộc production/QA, không ảnh hưởng nội dung kỹ thuật.
- **Không phát hiện vấn đề kỹ thuật cần quay lại fact-check.** Các chữ mới trên hình đã liệt kê để delta fact-check (xem bảng "Chữ trên màn hình").


## Delta khi dựng (motion-producer, 2026-12-07)

Chữ trên hình khác bảng "Chữ trên màn hình" ở trên (đã được delta fact-check duyệt D1, D2, #31 hoặc chỉ là trình bày):

| Dòng | Storyboard | Bản dựng | Lý do / trạng thái |
|---|---|---|---|
| #18 | `Dữ liệu = một phần của HTML` | `Dữ liệu thành một phần của HTML` | D1 (delta fact-check); đã áp |
| #24 | `&lt; thay cho <` · `&gt; thay cho >` | `< được đổi thành &lt;` · `> được đổi thành &gt;` | D2 (delta fact-check); hai pill xếp dọc (cùng khung, đối xứng 540); chèn bằng textContent, đã xem frame render |
| #31 | `Nội dung là text thuần:` ở thẻ B | giữ nguyên; nhãn có mặt từ lúc thẻ vào, trước và cùng khung với `✗ innerHTML`; không thêm ý nào khác | yêu cầu #31 của delta fact-check |
| #37 | `Lớp đầu: escape đúng ngữ cảnh` | hai dòng: `Lớp đầu:` / `escape đúng ngữ cảnh` | chỉ ngắt dòng (D3 giữ nguyên) |
| #26, #34 | `✗` + gạch ngang | dấu ✗ vẽ bằng nét (font không có glyph ✗ ✓ ↪), gạch ngang vẽ nét navy | không đổi chữ; không dựa vào màu |
| #6 | chip `thẻ`/`chữ` có mũi tên trỏ vào mực | chip `thẻ` nền vàng (cùng màu tô vàng bốn thẻ) và chip `chữ` nền giấy, đặt đối xứng 540 trong thẻ terminal; không mũi tên | tránh mũi tên chạm chữ; không đổi chữ |
| #2 | tiêu đề `Chỉ là chữ?` rơi từng ký tự | có mặt đầy đủ từ frame 0 (không rơi) | quy tắc 1: frame 0 hiện đủ thông tin |
| #45 | 33 cụm phụ đề | 38 cụm (37 cụm lời đọc + 1 cụm outro); phụ đề theo `text` của `vo.json` | chia để mỗi cụm ≤ 2 dòng × 30 ký tự và ≥ 1,36 s (ngắn nhất: `Theo MITRE, output encoding` 1,36 s, `Đây là chuỗi sách giáo khoa vô hại,` 1,44 s) |
| #22 | `↪` đặt ở lề trái thẻ | `↪` vẽ bằng nét, nằm trong khoảng thụt dòng nối | chỉ vị trí |
| bố cục | stamp `TEXT` y ≈ 600, size 130; nhãn B4 cao 124 | stamp `TEXT` y 625, size 120; nhãn B4 cao 140; giấy ghi chú cao 215 | giữ khoảng hở ≥ 12 px theo công cụ kiểm bố cục |
| outro | nhãn TTS y 1220–1280 | nhãn TTS baseline 1262 (cùng dải) | không đổi |

Không có chữ mới nào ngoài bảng trên. Không có chữ `html.parser`, "đã thử trên browser", cảnh trình duyệt hay popup. Chuỗi `<script>alert(1)</script>` chỉ có ở S3 B4 (23,38–28,81 s), luôn cùng khung với nhãn `Ví dụ giả định` / `chỉ in ra, không chạy`.

### Δ khi dựng sau QA (2026-12-07)
- M1: snap zoom dời từ 34,0 sang **35,6–36,95 s** (vào 0,25 s, giữ 0,8 s, ra 0,3 s), sau khi terminal ĐÚNG đã in xong và đứng yên hơn 1 s; hệ số ×1,6 giảm còn ×1,3 và tâm zoom đặt ở trục x=540 để không cắt mép trái thẻ. Hai pill chú thích `<`/`>` (D2) vào sau zoom, ở **36,9 s** (trước đó 35,4 s) để không bị zoom đẩy xuống dải phụ đề.
- M2: hộp `html.escape(c)` vào bằng scale tại chỗ (không rơi từ trên xuống) nên không đi qua con dấu `TEXT`.
- m1: con dấu đóng từ ×1,5 (trước ×2,6) nên không còn chồng chip, mép thẻ hay dòng "Chuỗi từ người dùng =" (check_layout --strict: 0 chồng; còn 1 khung sát 1 px ở 76,25 s). Rung và nháy giữ nguyên, ghi là chỗ lệch có chủ ý #7: cú đóng con dấu.
- m3: bốn ô lưới 2×2 vào cùng lúc (scale tại chỗ, đối xứng 540); chữ từng ô nảy theo lời đọc.
- m4: thẻ trượt vào dừng không vượt quá vị trí cuối (không còn đè chip chương).
- m5: dòng chú thích HttpOnly ngắt thành `HttpOnly: JS không đọc được cookie ·` / `không ngăn XSS` (đúng từng ký tự của #39, chỉ đổi chỗ ngắt dòng; không đổi chữ).
- m6: bỏ gạch ngang chèn qua chữ ở `Một kiểu escape cho mọi chỗ`, `Chỉ chặn chữ script`, `innerHTML`; giữ dấu ✗ vẽ bằng nét và vị trí.
