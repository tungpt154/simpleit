# TREATMENT — ALG-02 "Big O thực sự đo cái gì?" · style Data Storytelling (`dataviz`)

> Viết sau khi đã đọc `STYLE.md` của `dataviz`, **trước khi** viết cảnh/film.js. **Ghi trung thực:** để kiểm font Việt và engine, người viết đã đọc `DEMO.md` của style *trước* khi viết treatment này (lệch thứ tự DIRECTOR §4/§11). Cấu trúc dưới đây vẫn xuất phát từ nội dung tập (đồ thị hai đường cắt nhau), nhưng QA nên coi mục "So với demo" (§10) là phần cần kiểm kỹ.
> Khung 1080×1920 dọc, 24 fps (STYLE.md không đặt tốc độ khác; docs/04: Lemo 24 fps, chưa xác nhận với từng nền tảng), −14 LUFS, yuv420p tv bt709. Căn trục x=540; chữ trong x 180–900, y 250–1470; phụ đề đáy ≤ y 1440.
> Nội dung cố định: `script.vi.md` v1.1 (fact_check passed), `assets/audio/vo.vi/vo.json` (Hải Đăng, tổng 74,36 s gồm outro 2,8 s), mốc từng từ `video/words.json` (Whisper, đã chạy `tools/align.py`). Phim **không thêm khẳng định kỹ thuật nào**; mọi chữ mới nằm ở bảng đầu `storyboard.md` để delta fact-check (đáng chú ý: "thang log" ở nhịp 7, các tick trục, "n = 10/100/1000").
> Bỏ chip mã tập; số viết bằng chữ số; code Python 3 (`research/code/onscreen.py`); outro cố định `series/dinh-sinh/outro.vi.txt`; nhãn "Giọng đọc tạo bằng TTS (AI)" ở cảnh cuối.

## 0. Chọn style và lý do

Chọn **`dataviz` (Data Storytelling)**: "biểu đồ **là** phim", mọi chuyển động là một thao tác biểu đồ có nghĩa (một điểm hạ xuống, trục lớn lên, đổi thang đo, ghi chú ghim vào số). Tập này *chính là* một biểu đồ: hai đường `a(n) = 100·n` và `b(n) = n·n` cắt nhau ở n = 100. Điều script cần chứng minh ("n nhỏ: b ít bước hơn; n lớn: b nhiều bước hơn nhiều") là một **thao tác đổi thang** (rescale) của đúng biểu đồ đó: cùng một giao điểm, nhìn ở thang n ≤ 120 là cú đảo chiều, nhìn ở thang n ≤ 1000 là một chấm bị nén sát gốc. Không style nào khác làm được điều này bằng chính ngữ pháp của nó.

Khác các tập đã làm: ALG-01 dark-keynote, SYS-01 game-show, SEC-01 ascii-crt, SWE-01 living-screencast, IT-01 transit-map, AI-01 whiteboard, EXP-01 oscilloscope-math. `dataviz` là giấy kem + bút chì, không trùng tập nào (EXP-01 cũng có đồ thị nhưng là màn hình tối, chùm tia, núm vặn).

**Kiểm tiếng Việt và font (đã render thử ảnh thật, kiểm bảng cmap bằng fontTools, 2026-12-06):**

| Vai trò (STYLE.md) | Font của style | Có dấu tiếng Việt? | Quyết định |
|---|---|---|---|
| Chữ viết tay (ghi chú, nhãn ghim) | Caveat | **Không đủ**: thiếu `ơ ư ả ạ ằ ắ ẳ ặ ầ ấ ẩ ậ ẻ ề ế ể ệ ỉ ỏ ồ ố ổ ộ ờ ớ ở ợ ủ ừ ứ ử ữ ự ỷ ỵ`… | **Thay bằng Patrick Hand** (SIL OFL 1.1, © Patrick Wagesreiter). Đủ toàn bộ nguyên âm có dấu Việt (cmap đủ, ảnh thử đọc rõ `ệ ữ ỡ ẳ`), thiếu `→ ₂ ₙ`. DIRECTOR §1 cho phép đổi font cho đúng ngôn ngữ nếu "cùng loại" (chữ viết tay, sans). |
| Tiêu đề, phụ đề (figure caption) | Newsreader | Đủ (thiếu `→ ₂ ₙ ∞ ⁶`) | Giữ Newsreader (SIL OFL 1.1, © The Newsreader Project Authors) |
| Số trục, code | IBM Plex Mono | Đủ, có `≈ ≠ · ² ⁶` (thiếu `ₙ`) | Giữ IBM Plex Mono (SIL OFL 1.1, © IBM Corp., Reserved Font Name "Plex"). **Tắt ligature**: canvas đặt `letterSpacing` ≠ 0 |

Ký hiệu thiếu glyph (`→`, chỉ số dưới `ₙ`, `∞`) **không dùng như chữ**: mũi tên vẽ bằng nét chì (leader/mũi tên của engine); không có `∞`, không có `ₙ`. Số mũ `²` và `⁶` có ở Patrick Hand/Plex Mono (đã thấy trong ảnh thử). Font tải bằng `video/tools/fonts.sh` (google/fonts pin một commit, như EXP-01), không commit; ghi license ở `assets/LICENSES.md` và `video/CREDITS`.

**Lưu ý hạ tầng (cho bước film.js):** thư viện máy này là sparse clone, **không có `styles/dataviz/demo/`** (engine.js, score.py, tools). Cần `sh ~/lemo-opuscar/plugin/skills/lemo-opuscar/scripts/setup.sh demo dataviz` (có mạng) để lấy engine tham khảo, hoặc dựng engine theo bảng hàm trong `DEMO.md` (`drawPaper, applyCam, pencilStroke, handText, setType, dataDot, dashedCell, drawPencil, caption`). Chưa làm ở bước này.

**Chỗ cố ý lệch khỏi STYLE.md (ghi để QA/người dùng thấy):**
1. Chì xanh/đỏ: STYLE.md gán xanh = ký ức/ghi chú người, đỏ = kỷ lục/cảnh báo. Ở đây hai đường cong cần hai nhận dạng, nên **chì xanh = hàm a (O(n)), chì đỏ = hàm b (O(n²))**; ghi chú chung bằng mực nâu (graphite). Cú đổi chì (flip) = chuyển sang vẽ hàm kia. Không có ngữ nghĩa "lỗi" cho màu đỏ ở tập này (hàm b không "sai").
2. Phụ đề: STYLE.md căn trái theo biểu đồ; ở đây **căn giữa x=540** (CLAUDE.md luật 10), Newsreader 40 px, ≤ 2 dòng × 30 ký tự, dải màu giấy mờ + vạch mảnh phía trên (như EXP-01). Không bỏ phụ đề ở lúc đổi thang (STYLE.md khuyên bỏ) vì phần lớn người xem tắt tiếng; phụ đề nằm dưới plot nên không đè hình.
3. Không dùng thang màu ramp RdBu (không có dữ liệu "lệch quanh trung tâm"); màu mã hoá **một thứ: hàm nào** (xanh = a, đỏ = b).
4. Dữ liệu là **hàm giả định tự tính** (`research/code/onscreen.py`, `step_count.py`), không phải dữ liệu thực đo; cờ "Ví dụ giả định · đếm bước, không đo giây" nằm trên giấy từ frame 0 tới hết (ghi chú kiểu "Tình huống giả định" của EXP-01).

## 1. Ba cấu trúc ứng viên

1. **Dựng điểm theo thời gian (đường thẳng).** Mở bằng trục trống, mỗi giá trị n một điểm hạ xuống, đường vẽ dần, rồi giải thích. Dễ làm nhưng thành "bảng số kể lại", mở đầu không có đủ thông tin (code ở đâu?), và là cliché của style (điểm đầu tiên cận cảnh).
2. **Hai biểu đồ đặt cạnh nhau (thang n ≤ 120 và thang n ≤ 1000).** So sánh trực tiếp, nhưng khung dọc 720 px chia đôi thành hai biểu đồ nhỏ, đọc kém, và lộ đáp án (giao điểm) quá sớm: mất cú đảo chiều.
3. **Một tờ giấy dài + một cú đổi thang (chọn).** Một tờ giấy cuộn dọc (hợp 9:16): **đầu tờ** là tiêu đề, một biểu đồ trống có câu hỏi treo, và thẻ code; cùng lúc lời đọc đọc code, bút chì điền điểm n = 10, rồi n = 100, rồi **đổi thang** lên n = 1000: giao điểm bị nén vào góc, hàm b vọt khỏi khung (cú chữ ký). Máy trượt xuống dọc tờ giấy theo bút (ghi chú định nghĩa, bỏ hằng số, bảng thứ tự, đo giây), rồi **vụt ngược** lên đầu tờ (hồi tưởng) và bút **trả lời tiêu đề ở đầu tờ** (khoanh chữ "đo", viết câu trả lời ngay dưới), đổi thang lần nữa quanh n = 100 để chốt. Kết = khung đầu tờ trở lại, tiêu đề đã được trả lời.

**Chọn #3.** (a) Frame 0 hiện đủ thông tin (tiêu đề, cờ giả định, 6 dòng code trọn khung, trục trống) đúng luật 1 của người dùng và hook của script. (b) Đúng nghĩa đen của nội dung: Big O là chuyện **thang đo/giới hạn** (n đủ lớn), và thao tác biểu đồ thể hiện nó là "đổi thang" chứ không phải "một con số". (c) Tờ giấy dọc cho phép các nhịp lý thuyết (4–8) là ghi chú *trên chính tờ giấy*, không có chuyển cảnh "mềm". (d) Có bước ngoặt: câu hỏi ở tiêu đề được trả lời bằng chính tay bút, bằng cách sửa tiêu đề (ending kiểu "headline answered").

## 2. Logline và mạch

**Logline.** Một biểu đồ hai đường cong tưởng như cho biết "hàm nào nhanh hơn", cho tới khi đổi thang: Big O không nói giây, nó nói đường nào tăng nhanh hơn khi n lớn dần.

- **Mở (0–8,2 s):** tiêu đề, cờ giả định, thẻ code 6 dòng trọn khung ngay frame 0. Plot **trống** dưới tiêu đề (cô đơn: chỉ khung đứt nét), bút hover (do dự) trên plot. Lời đọc đọc hai hàm; bút khoanh `100 * n` (xanh) và `n * n` (đỏ), ghi `O(n)`, `O(n²)`; ở "Với n bằng 10" bút kẻ trục, câu hỏi treo.
- **Dựng bằng chứng (8,5–19,7 s):** n = 10: b ít bước hơn (chấm đỏ thấp, chấm xanh cao). n = 100: hai chấm trùng nhau (gợn sóng, vòng khoanh "bằng nhau"). Hai đường vẽ xuyên qua. **Cú chữ ký 17,2 s:** "Đến n bằng 1000" → trục x và y đổi thang theo từng nấc ratchet; giao điểm co về góc, đường b vọt lên khỏi mép plot; ghi "b gấp 10 lần a".
- **Định nghĩa trên giấy (20–46,6 s):** máy trượt xuống tờ giấy theo bút: "Big O ≠ số giây" (gạch "giây"), cận trên của tốc độ tăng; `3n² + 5n + 7 → O(n²)` bị gạch mờ còn `n²`; số `100` mờ đi mà vẫn "ảnh hưởng đến giây thật".
- **Bảng và đo thật (47–59,7 s):** năm thanh ngang ở n = 1000 (thang log, có nhãn); pseudo-code `timeit`.
- **Bước ngoặt và kết (60–71 s):** vụt ngược lên đầu tờ; bút khoanh chữ "đo" trong tiêu đề (tiêu đề giữ nguyên) và viết câu trả lời bên dưới; đổi thang về n nhỏ (b chưa ít bước hơn), im lặng 0,5 s, rồi đổi thang lên n lớn: b vọt lên. Khung cuối = khung 0 với tiêu đề đã được trả lời; outro viết tay ở y 1180–1330 dưới hai ghi chú.

## 3. Benchmark (cái học / cái không lấy)

- **Hans Rosling, *200 Countries, 200 Years, 4 Minutes*** — học: **một thao tác biểu đồ = một ý** (đổi thang, đổi trục, tô sáng một điểm); người dẫn chuyện nói vào đúng chỗ đồ thị đang thay đổi; tốc độ phim = tốc độ dữ liệu. Không lấy: bong bóng, bảng màu châu lục, giọng, nhịp trình diễn trên sân khấu.
- **Đồ thị "tốc độ tăng" trong các bài giảng giải tích/thuật toán trên bảng (kiểu hai đường cắt nhau rồi một đường tách ra)** — học: giao điểm là một **sự kiện**, không phải kết luận; người giảng đổi thang trục để cho thấy "n đủ lớn" nghĩa là gì. Không lấy: hình vẽ, ký hiệu, bố cục của bất kỳ bài giảng cụ thể nào (MIT/ICS chỉ là nguồn khẳng định, không phải nguồn hình).
- (tuỳ chọn) **Phim tài liệu "một tờ giấy dài" (rolled-scroll), ngữ pháp máy quay trượt dọc theo người vẽ** — học: máy đi theo bút, tờ giấy là dòng thời gian. Không lấy: bất kỳ cảnh/tranh cụ thể.

## 4. Bố cục tờ giấy (cố định cả phim)

Hệ toạ độ **thế giới = màn hình ở frame 0** (camY = 0). Mọi số bên dưới là giá trị tham khảo để film.js căn; đo lại tâm bằng `actualBoundingBox` (production-lemo).

| Vùng (frame 0) | y (thế giới) | Nội dung | Ghi chú |
|---|---|---|---|
| Tiêu đề | 250–335 | `Big O thực sự đo cái gì?` Newsreader 60 px, căn giữa 540 | từ khoá "đo" nghiêng; cuối phim bị bút khoanh (không gạch, không đổi chữ) |
| Cờ giả định | 350–395 | `Ví dụ giả định · đếm bước, không đo giây` Patrick Hand 32 px, mực nâu | **có từ frame 0 tới hết** |
| Dải dành cho dòng trả lời tiêu đề | 405–505 | trống ở frame 0 | dòng trả lời viết vào đây ở nhịp 9 (2 dòng ≈ 48 px) |
| **Plot** | 520–880, x 180–900 | biểu đồ 720 × 360: khung đứt, lưới chấm, trục, hai đường a(n), b(n) | tiêu điểm; tâm 540; nhãn trục nằm trong khung |
| **Thẻ code** (giấy ghi chú ghim) | 900–1335, x 220–860 | 6 dòng code + 3 dòng output (dòng cách 44 px, 9 dòng = 396 px, đệm 18 px mỗi đầu; 34 px mono, ≤ 27 ký tự ≈ 551 px; thẻ tâm 540); output ghi vào ở nhịp 2–3 (dòng output còn trống ở frame 0) | hiện **trọn thẻ ngay frame 0** |
| Phụ đề | 1340–1440 | Newsreader 40 px, ≤ 2 dòng × 30 ký tự, căn giữa 540 | không burn trong outro |
| Ghi chú nhịp 9 (sau khi thẻ code trượt đi) | 910–1130 | note A "n nhỏ: …" (910–1010), note B "n đủ lớn: …" (1030–1110), nhãn "Ví dụ 100·n và n² là giả định" (1130) | không che nhau; còn nguyên tới hết phim |
| Outro | 1180–1330 | câu outro cố định viết tay 2 dòng 44 px + nhãn "Giọng đọc tạo bằng TTS (AI)" (30 px, y ≈ 1370) | 71,56 → hết; không có phụ đề trong nhịp này |
| Vùng cấm | < 250 và > 1470 | không đặt chữ | |

**Tờ giấy kéo dài xuống** dưới y = 1400 (thế giới) thành nhiều "trang" cao ≈ 1100 px; mỗi trang một ý. camY mục tiêu: trang 1 (nhịp 4) 1150; trang 2 (nhịp 5) 2250; trang 3 (nhịp 6) 3350; trang 4 (nhịp 7) 4450; trang 5 (nhịp 8) 5550. Chữ ghi chú đều nằm x 180–900 trên màn hình.

Dữ liệu: `video/tools/check_data.py` chạy lại công thức (`100*n`, `n*n`) và đối chiếu từng điểm với `research/code/output.txt`; mọi số trên trục/nhãn tính trong code rồi `assert` với `research/code/onscreen_alg02.py` (sẽ viết ở bước film). Không gõ tay.

## 5. Danh sách cảnh — mốc thật (Whisper `words.json`; làm tròn về lưới 1/4 phách ở bước prepare)

| # | Mốc (s) | Khung | Máy | Vì sao |
|---|---|---|---|---|
| S1 | 0–8,24 | **Toàn cảnh đầu tờ** (zoom 1,0): tiêu đề, cờ, plot trống, thẻ code | **khoá**; bút hover trên plot rồi khoanh code | luật 1: mọi chữ/code trọn khung từ frame 0; câu hỏi treo ("Với n bằng 10, hàm nào ít bước hơn?") |
| S2 | 8,54–14,22 | Plot (thang n ≤ 12, số bước ≤ 1400) + thẻ code (output hiện dòng 1) | **khoá** (zoom 1,0; không đẩy vào để nhãn trục không ra ngoài x 180–900) | chấm n = 10: xanh 1000, đỏ 100; "b ít bước hơn" |
| S3 | 14,52–19,72 | đổi thang n ≤ 12 → n ≤ 120 (≈15,0): giao điểm (100, 10000); rồi toàn plot | **đẩy vào** ×1,25 quanh tâm plot (máy x=540, y≈700; cận cảnh được phép tràn, ghi ở storyboard: khung plot và nhãn trục ra ngoài x 180–900 trong ≈ 1 s; thông tin đã hiện trọn ở S1–S2), rồi **kéo ra** 1,0 + **đổi thang ratchet thứ hai n ≤ 120 → n ≤ 1000 (17,2–18,4)** | cú chữ ký: hai chấm trùng nhau → thang 1000: giao điểm bị nén; b vọt |
| S4 | 20,02–29,22 | trang 1: "Big O ≠ số giây", cận trên | **pedestal xuống** (camY 0 → 1150, 20,0–21,2); khoá | định nghĩa nằm trên tờ giấy, không có thẻ keynote |
| S5 | 29,52–38,72 | trang 2: `3n² + 5n + 7 → O(n²)`, gạch mờ | pedestal xuống 1100 px, rồi khoá; **im lặng 31,6–32,3** | bỏ hằng số và số hạng nhỏ |
| S6 | 39,02–46,62 | trang 3: `100 * n` → `O(n)`, số `100` mờ | pedestal xuống, đẩy nhẹ 1,0 → 1,15 vào chữ `100` | hằng số biến mất nhưng vẫn ảnh hưởng đến giây |
| S7 | 46,92–53,48 | trang 4: 5 thanh ngang (n = 1000) trên **thang log** (chiều dài ∝ log10(giá trị) + 1: 1, 2, 4, 5, 7 đơn vị; để cả 1 và 1000000 cùng đọc được; nhãn mới "thang log") | pedestal xuống, khoá | thứ tự tăng: 1 → 1000000 |
| S8 | 53,78–59,7 | trang 5: pseudo-code `timeit` | pedestal xuống, khoá | muốn biết giây thì đo |
| S9a | 59,9–61,2 | **vụt ngược lên đầu tờ** (camY 5550 → 0, ease-in-out, mờ chuyển động dọc) | **whip lên** | "Tóm lại": hồi tưởng cả tờ giấy, rồi về nơi câu hỏi đã được hỏi |
| S9b | 61,2–67,1 | đầu tờ: bút khoanh chữ "đo" của tiêu đề (61,0–61,4, đúng lúc đọc "đo giây"; tiêu đề giữ nguyên, không gạch), viết câu trả lời = dòng lớn của nhịp 9 vào dải 405–505 (61,5–64,0); thẻ code trượt ra khỏi khung (62,4–63,1) nhường chỗ cho hai ghi chú; đổi thang ratchet ngược về n ≤ 12 (62,9–63,6) | khoá | "Big O không đo giây…", "Với n nhỏ… chưa chắc" |
| S9c | 67,1–71,0 | plot: **im lặng 0,54 s** (67,11–67,65) rồi đổi thang lên n ≤ 1000 | khoá; đổi thang ratchet | "Nhưng khi n đủ lớn… ít bước hơn": b vọt khỏi khung |
| S10 | 71,56–74,36 (+ giữ tới ≈ 75,4) | khung đầu tờ (tiêu đề đã được trả lời, plot đầy); outro viết tay ở y 1180–1330 (dưới hai ghi chú, không che chúng); nhãn TTS ở y ≈ 1370 | khoá | kết echo frame 0; nhãn TTS; nhạc tan còn một nốt |

**Thang trục (tuyến tính, nhãn tick = số thật):** n ≤ 12 / số bước ≤ 1400 (S1–S2) → n ≤ 120 / ≤ 14400 (S3, ≈15,0 s) → n ≤ 1000 / ≤ 1000000 (S3, 17,2–18,4 s); nhịp 9 quay về n ≤ 12 rồi n ≤ 1000. Trục y chỉ lớn theo lúc lời đọc nêu số (axes grow with the story).

**Cảnh chữ ký:** S3 (17,2–18,4 s), đổi thang ratchet: giao điểm n = 100 từ "sự kiện" thành "vết" ở góc. **Máy ≥ 4 kiểu:** khoá (S1, S5–S10), đẩy vào/theo bút (S2, S3, S6), kéo ra (S3), pedestal xuống (S4–S8), vụt ngược (S9a), đổi thang ratchet (thao tác biểu đồ, không phải máy).

## 6. Mạch nhịp (beat sheet, ghi theo `storyboard.md`)

Bảng nhịp chi tiết từng mốc theo `vo.json` nằm ở `storyboard.md` (cột "Mốc"). Quy tắc nhịp: mỗi nhịp tối đa một chuyển động chính; từ nhịp 3 mới thêm đổi thang; nhịp 4–8 thưa (lời đọc là định nghĩa); nhịp 9 thu về khung đầu tờ.

## 7. Cue map

- **Tempo 72 BPM** (phách 0,8333 s = 20 khung; móc kép 1/16 = 0,2083 s = 5 khung nguyên; 288 móc kép/phút chia hết 1440 khung/phút → mọi sự kiện rơi đúng khung 24 fps). Mọi mốc hình bám từ trong `words.json`, làm tròn về lưới 1/16 (`prepare.py`). Điệu thức: **Sol Mixolydian** (thân thiện, "hỏi mở"), kết ở Sol trưởng add9 (hợp âm mở = trả lời). Khác demo (90 BPM, Rê trưởng).
- **Sonification (đổi cao độ theo giá trị):** mỗi chấm hạ xuống = một nốt; **cao độ ∝ log10(số bước)** (chỉ là chọn âm thanh, không hiện trên hình), a = marimba (VCSL), b = vibraphone (VCSL). Tại n = 100 hai nốt **cùng cao độ**: nghe thấy giao điểm là một unison sạch (đây là "nốt quan trọng" của phim, dùng lại ở nhịp 9). Nhịp dày lên (n = 10 → 100 → 1000) bằng cách **chia phách**: tứ → móc đơn → móc kép (không đổi tempo).
- **Hai khoảng im lặng thật** (mọi lớp trừ lời đọc về 0, digital zero; lời đọc có khoảng nghỉ tự nhiên ở đó, đo bằng `silencedetect`):
  1. **31,6–32,3 s** (nghỉ 0,74 s trong lời đọc, sau "số hạng nhỏ."). Âm đầu tiên sau đó: nét chì viết `3` + một nốt marimba trầm (mở nhịp công thức).
  2. **67,1–67,65 s** (nghỉ 0,54 s, trước "Nhưng khi n đủ lớn"). Âm đầu tiên sau đó: hợp âm Sol trưởng add9 mở ra + nấc ratchet đầu tiên của lần đổi thang cuối.
  - (phụ) 41,4–41,9 s: chỉ cắt nhạc, foley còn tiếng chì rất nhỏ (cận im lặng, trước "Nhưng hằng số vẫn ảnh hưởng").
- **Chuyển cảnh bằng âm thanh (≥ 2):** (a) **L-cut**: răng ratchet của lần đổi thang (18,4 s) chạy tiếp qua cắt S3→S4, tắt dần ở 20,6; (b) **J-cut**: tiếng giấy kéo (paper sweep) và glissando các nốt cũ bắt đầu ở 59,3 s, trước cú vụt lên của S9a (60,0 s).
- Thêm: nhạc nền thưa; nhịp 4–8 chỉ còn pad + một nốt/ô nhịp; thanh ở S7 mỗi thanh một nốt cao dần theo thứ tự đọc.

## 8. Bảng âm thanh

| Đoạn | Nền (ambience) | Foley chính | Nhạc |
|---|---|---|---|
| S1 (0–8,2) | phòng yên (room tone) + giấy rất nhỏ | chì lướt trên giấy (khoanh, kẻ trục), tick khi vòng khoanh khép hở | pad Sol (mixolydian) rất mỏng, một nốt chuông giữ khi trục trống hiện |
| S2 (8,5–14,2) | room tone | tap chì mỗi chấm, gợn sóng nhỏ khi chấm hạ | marimba (a) + vibraphone (b) từng nốt; nốt b thấp hơn hẳn |
| S3 (14,5–19,7) | room tone; răng ratchet vào ở 17,2 | **ratchet teeth** từng nấc đổi thang, rít chì dài khi b vọt | unison ở n = 100; nhịp chia nhỏ; b vút lên cao |
| S4 (20–29,2) | giấy trượt (pedestal), room tone | chì viết, gạch "giây" (một nét xẹt dứt khoát) | thưa: pad + 1 nốt/ô nhịp |
| S5 (29,5–38,7) | room tone | chì gạch mờ (nét nhẹ), ruler hiss khi kẻ mũi tên | **im lặng 31,6–32,3**, rồi marimba trầm |
| S6 (39–46,6) | room tone | chì tẩy nhẹ cho số `100` (mờ dần: tiếng cọ), tick | một nốt giữ, tan; cận im lặng 41,4–41,9 |
| S7 (46,9–53,5) | room tone | tap chì + trượt thanh (ruler) cho từng thanh; 5 tick | 5 nốt tăng dần, mỗi thanh một nốt (đúng thứ tự đọc); nốt cuối dài |
| S8 (53,8–59,7) | room tone | gõ chữ (typesetting) `import timeit`, tick vòng khoanh `stmt` | pad, thưa |
| S9a (59,9–61,2) | whoosh giấy, glissando dưới | **giấy kéo** (paper sweep, cuộn), ngắn | glissando từ các nốt cũ, thu về một nốt |
| S9b (61,2–67,1) | room tone | khoanh chữ "đo" (một vòng chì), chì viết, gạt thẻ code (paper sweep ngắn) | pad Sol, nhịp chia đôi |
| **lặng 2 (67,1–67,65)** | **không có gì** (digital zero) | — | — |
| S9c (67,65–71) | room tone trở lại | ratchet đổi thang (nấc đầu = âm đầu sau lặng), rít b vọt | **Sol maj add9 mở**; unison ở n = 100 nhắc lại |
| S10 outro | room tone nhỏ | gõ chữ outro, tick nhãn TTS | tan còn một nốt (Sol), tắt dần hết ở ≈ 75 s |

Nhạc: sample VCSL CC0 (marimba, vibraphone, glockenspiel) qua `core/audio/sampler.py`; pad/bass tổng hợp bằng numpy; foley tổng hợp (không dùng file ngoài). Nhạc ≈ 14 dB dưới lời, duck −10/−6 dB; mục tiêu −14 LUFS, true peak ≤ −1,5 dBTP. Kiểm digital zero ở hai khoảng lặng trên mẫu đã giải mã.

## 9. Phụ đề, tiêu đề, chữ

- **Phụ đề (figure caption):** Newsreader 40 px, căn giữa 540, ≤ 2 dòng × 30 ký tự, dải giấy mờ + vạch mảnh ngang phía trên. Số bằng chữ số (`O(n²)`, `3n² + 5n + 7`, `1000`). Mỗi cụm ≥ 1,5 s (mục tiêu 1,8 s), GLUE: "ít bước hơn", "số bước", "n đủ lớn", "3n² + 5n + 7", "O(n log n)". Không burn trong outro (chữ đã ở trên tờ). Bản nháp các cụm nằm trong `storyboard.md`.
- **Tiêu đề** có sẵn, in trọn từ frame 0 (Newsreader 60 px; luật 1 của người dùng: không để tiêu đề đang "viết dở" ở frame đầu). Chỉ **câu trả lời** (cuối phim) do bút viết tay, Patrick Hand ≈ 46 px, từng nét theo mốc từ.
- **Chữ viết tay (Patrick Hand):** ghi chú ghim vào số (data-space pin), cờ giả định, nhãn trục (`n`, `số bước`), `O(n)`, `O(n²)`, chip "b ít bước hơn"/"bằng nhau"/"b gấp 10 lần a", nhãn "pseudo-code". Kích cỡ ≥ 32 px (nhãn nhỏ ≥ 30 px).
- **Số trục, code, bảng (IBM Plex Mono):** 34 px cho code; số trục ≥ 30 px. Số tick trên trục = giá trị thật ở `output.txt` (10, 100, 1000, 10000, 100000, 1000000).
- **Màu (STYLE §2–3):** giấy kem `#F6F3EC`, lưới chấm `#E4DDCF`, mực nâu `#2B2723`, chì xanh `#2F5D8A` = hàm a, chì đỏ `#A8283A` = hàm b. Không có accent thứ ba; không dùng hai màu nhấn cho cùng một phần tử.
- **Nhãn "Giọng đọc tạo bằng TTS (AI)"** hiện ở cảnh cuối (Patrick Hand 30 px, căn giữa 540, bên dưới câu outro).

## 10. So với demo (`~/lemo-opuscar/styles/dataviz/DEMO.md`, *A Hundred Summers*)

| # | Hạng mục | Demo | ALG-02 | Kết luận |
|---|---|---|---|---|
| 1 | Cấu trúc | một chuỗi thời gian 101 điểm = cuộc đời một người; dày dần → phá khung → rush → lặng → morph thành sọc → thang dài hơn → ô trống kế tiếp | **hai hàm giả định trên một tờ giấy dài**: mở bằng câu hỏi + code, đổi thang một lần (cú chữ ký), 5 trang ghi chú, vụt ngược về đầu tờ, đổi thang lại | **khác** |
| 2 | Mở đầu | cận cảnh cực đại một chấm đầu tiên ("1926 — she is born.") | toàn cảnh đầu tờ, thông tin trọn khung từ frame 0 (code 6 dòng + plot trống + bút hover) | **khác** (một phần do luật 1 của người dùng) |
| 3 | Cảnh chữ ký | phá khung (punch-in, rung, nấc đổi thang), bút co giật, cắt cứng vào im lặng | đổi thang ratchet làm giao điểm bị nén vào góc, đường b vọt khỏi plot; không có punch-in/rung | **khác** (cùng dùng ratchet nhưng nghĩa khác: demo = phá khung vì dữ liệu vượt biên, ALG-02 = đổi thang để lộ tăng trưởng) |
| 4 | Đường đi máy | cận cảnh → kéo ra → theo bút ở 60 % → pedestal + Dutch → punch-in → rush → cắt → kéo & lia → khoá → đẩy vào | khoá → đẩy vào giao điểm → kéo ra → **pedestal xuống 5 trang** → **vụt ngược lên** → khoá | **gần giống** (cùng dùng khoá, đẩy vào, kéo ra, pedestal); khác ở trục dọc cuộn và cú vụt ngược |
| 5 | Nhạc | 90 BPM, Rê trưởng; sonification giá trị (D major pentatonic); mọi chấm là nốt; im lặng 1,0 s trước điểm cuối | 72 BPM, Sol Mixolydian → Sol maj add9; **hai giọng (a marimba, b vibraphone) hội tụ unison ở giao điểm**, cao độ theo log; hai khoảng lặng ngắn (0,74 s, 0,54 s) | **khác** (chung kỹ thuật chia phách để tăng tốc) |
| 6 | Kết | đẩy vào ô trống, ô nở thành thẻ cuối; bút "ngỏ" cho giá trị chưa biết | **khung 0 trở lại, tiêu đề được trả lời** (khoanh "đo" + viết đáp án ngay dưới), outro viết tay dưới hai ghi chú | **khác** |

Kết quả: **5/6 khác** (cấu trúc, mở đầu, chữ ký, nhạc, kết); gần giống: đường đi máy (đẩy vào/kéo ra/pedestal là từ vựng của style). Đạt ≥ 4/6. Rủi ro đã nhận diện: chữ ký và demo cùng có "đổi thang ratchet", nên phải làm rõ khác nghĩa (giao điểm bị *nén*, không phải *vỡ khung*) và không có pha rung/flinch.
