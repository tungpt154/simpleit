# TREATMENT — ALG-20 "Consistent Hashing giúp phân phối dữ liệu ra sao?" (Lemo-Opuscar · risograph · 1080×1920 · 24 fps)

Viết TRƯỚC khi mở `DEMO.md` / mã cảnh của demo style. Lời đọc: Hải Đăng (VieNeu, `vo.json` 76,22 s kể cả outro). Phim = 76,22 s + 1,2 s giữ khung cuối = 77,42 s.

## Chọn style
Giữ `risograph` (style ứng viên). Lý do: bài toán là "hai bản in của cùng một tờ khoá" — cách chia cũ và cách chia mới — và đúng điều cần thấy là **cái gì đổi chỗ**. Ngữ pháp riso trả lời trực tiếp: mỗi mực là một bản in, nên "mực san hô = khoá đổi nút", "mực vàng = khoá đứng yên", "mực xanh = nút cũ + chữ". Bản in thêm vào đúng lúc thêm nút E (plates as narrative); phần ring "khoá đổi chủ" là một **knockout reveal** (cung chỉ là giấy trống cho tới khi bản san hô tới). Nhiễu hạt, lệch bản và chấm bán sắc cũng hợp với chủ đề "mô phỏng, dữ liệu giả định" (không phải ảnh chụp hệ thống thật). Hai chỉnh cho hợp bài, không đụng STYLE.md: (1) khổ dọc 1080×1920; (2) font: Jost/Bricolage của style không đảm bảo tiếng Việt → Be Vietnam Pro (chữ) + JetBrains Mono (code), cả hai OFL; chữ in **đặc** (mật độ 1,0) để chấm bán sắc không ăn mất chữ nhỏ (≥ 30 px); `→` không có trong Be Vietnam Pro nên vẽ bằng nét (mono thì dùng được).

## Ba cấu trúc ứng viên
1. **Hai mực đối thoại**: hai cách chia (chia dư / vòng băm) luân phiên, chỉ chồng lên nhau ở cuối thành mực thứ ba. Hợp "so sánh", nhưng cuối phim không có chỗ cho "virtual node cân tải". Loại.
2. **Trừ dần (subtraction)**: bắt đầu bằng cả ba mực chồng, mất dần một mực mỗi lần mất, kết bằng một mực. Hay về hình, lệch nghĩa (ở đây không có "mất mát" nào để kể). Loại.
3. **Một tờ in, hai lần in** (chọn). Mở bằng chính kết quả của mô phỏng: hai thanh in cạnh nhau (79,5% san hô vs 20,5%). Rồi "mở bản in" từng cách: (a) chia dư — dãy khoá hai lần in, phần lớn khoá đổi mực; (b) vòng băm — vòng giấy, nút là chấm xanh, khoá đi theo chiều kim đồng hồ; thêm E = bản san hô chạy qua, **chỉ những cung ngay trước điểm của E** đổi mực; (c) tải lệch rồi cân tải bằng virtual node (cung lệch → cung đều). Kết quay lại đúng hai thanh ở khung mở, chữ chốt.

**Chọn #3.** Mở bằng thông tin đầy đủ (quy tắc 1 của người dùng): tiêu đề, hai dòng kết quả nguyên văn `snippet_output.txt`, nhãn "mô phỏng" và hai thanh đều nằm trọn khung từ frame 0; thanh chỉ "được in" (lăn mực) trong 1 giây đầu nhưng số đã đọc được từ khung 0.

## Logline và cung
Thêm một nút thứ 5 vào cụm cache: cách chia quen thuộc làm gần như mọi khoá đổi chỗ, còn vòng băm chỉ chuyển một phần nhỏ — và chỉ sang nút mới.
- Setup (0–9,4 s): hai thanh 79,5% / 20,5%, nhãn mô phỏng.
- Giải thích 1 (9,7–25,4 s): chia dư `% 4` → `% 5`, trích Azure, 5980 khoá xáo giữa nút cũ.
- Bước ngoặt (25,7–43,8 s): vòng băm, thêm E: bản san hô được in, chỉ vài cung đổi chủ, 0 khoá giữa nút cũ.
- Lưu ý + mở rộng (44,1–65,6 s): 1/(N+1) là kỳ vọng; N = 99 → 100; tải lệch 1,81 → virtual node 1,10; đổi lại 400 điểm.
- Kết (65,9–76,2 s): tóm tắt hai dòng; outro; giữ khung.

## Benchmark
- **Tom Haugomat** (poster in bằng mực đốm: vùng màu phẳng, một nhân vật nhỏ trong thế giới lớn, màu thứ ba sinh từ chồng mực). Học: dùng chồng mực để nói "cái gì đã đổi" thay vì mũi tên rườm rà; nhiều giấy trống, ít vật. Không lấy: nhân vật, bố cục, bảng màu.
- **Bản đồ tuyến giao thông in riso/zine hai màu** (một lớp nền, một lớp thay đổi). Học: lớp thứ hai chỉ in phần *đổi*. Không lấy: hình thành phố.
- *Kurzgesagt*, về nhịp: một câu hỏi, một hình cho mỗi bước. Không lấy: nhân vật, màu.

## Bảng mực (mỗi mực một nghĩa)
Giấy `#F4EEE2`. Ba mực, không thêm mực thứ tư:
- **Xanh (Federal Blue `#3D5588`)** = chữ, nút cũ, vòng, mọi khung. Bản đầu tiên: khung một-mực của mọi cảnh vẫn đọc được trọn vẹn.
- **Vàng (Sunflower `#FFB511`)** = khoá **đứng yên** (không đổi nút). Chỉ dùng một nghĩa này.
- **San hô (`#FF665E`)** = **thay đổi**: khoá đổi nút, và nút mới E (cùng một nghĩa: "cái mới/đã đổi"). Nhãn "mô phỏng, dữ liệu giả định" in **xanh** (không dùng san hô), để san hô không mang nghĩa "cảnh báo".
Chồng xanh + vàng, xanh + san hô: chỉ ở chỗ có chủ ý (khoá nằm trên vòng). Mỗi vùng ≤ 2 bản, ≤ 1 bản là tint.

## Danh sách cảnh (mốc từ `vo.json`; mốc từng từ trong `timeline.json`)
| # | Khoảng (s) | Cảnh | Khung / góc / máy | Vì sao |
|---|---|---|---|---|
| 1 | 0–9,66 | Hook: tiêu đề 2 dòng; hai dòng mono; hai thanh dài 720 px (san hô = khoá đổi, vàng = khoá giữ); nhãn mô phỏng | Toàn cảnh đứng yên; thanh được lăn mực 0,2–1,4 s (chữ đã có từ khung 0); máy đẩy rất nhẹ ×1,02 (chỉ phần hình) | Mọi chữ/số hiện trọn từ frame 0 |
| 2 | 9,66–18,12 | Chia dư: hai hàng 20 ô khoá (`h % 4` / `h % 5`), ô đổi nút thành san hô, nối nhau bằng nét; thẻ trích Azure; dòng N/(N+1) | Top-down, đứng yên; bản san hô tới sau bản vàng (lăn mực) | Cho thấy "gần hết đổi" bằng đếm ô: 16/20 san hô, 4/20 vàng |
| 3 | 18,12–25,7 | Bốn nút xanh A–D hình thoi + nút E; mũi tên đậm giữa nút cũ (5980), vài mũi tên mảnh vào E | Cận vừa, máy trượt ngang nhẹ (parallax) | "Còn phí hơn": đa số mũi tên không đi tới nút mới |
| 4 | 25,7–34,08 | Vòng băm: vòng giấy, 4 nút A–D xanh, một khoá vàng chạy cung tới nút kế theo chiều kim đồng hồ | Top-down, **máy xoay chậm** không xoay vòng (vòng đứng yên), mà zoom vào khoá rồi lùi ra | Rõ "nút đầu tiên theo chiều kim đồng hồ" |
| 5 | 34,08–44,06 | Cùng vòng, mỗi nút 100 điểm (dải 720 ô); bản san hô quét qua: các cung ngay trước điểm E thành san hô (knockout reveal); bên cạnh `5980` gạch mờ vs `0` | **Đẩy sâu vào dải bán sắc** tới khi chấm thành hình (halftone scale), rồi lùi ra | Khoảnh khắc đáng nhớ: bản san hô tới, số 0 |
| 6 | 44,06–54,04 | `1/(N+1)` lớn; `N = 99 → 100`; hai thanh 99,0% vs 0,9% (sợi san hô gần như biến mất); dòng 19,1%–20,7% | Locked, một khung đứng; lăn mực thanh | "Một lặng" của phim: khung tĩnh, hai thanh |
| 7 | 54,04–65,86 | Vòng 1 điểm/nút, cung lệch (nặng 1,81, nhẹ 0,30) → mỗi nút rải 100 điểm, cung đều (1,10 / 0,88); 400 điểm thay vì 4 | Top-down; lệch bản (drift ~20 px) ở phần "lệch", **snap** về khớp khi thành đều | Lệch bản = tải lệch; khớp bản = cân tải (registration as feeling) |
| 8 | 65,86–73,42 | Tóm tắt: hai dòng lớn trên giấy; vàng tắt, chỉ còn mực xanh và một gạch chân san hô dưới "chỉ sang nút mới" | Khoá cảnh (one ink left: các bản rời đi, dòng chốt đứng một màu) | Kết đáp lại hook: từ ba mực về một mực |
| 9 | 73,42–77,42 | Outro "Follow kênh…" + nhãn "Giọng đọc tạo bằng TTS (AI)" | Tĩnh | Cố định theo series |

Máy dùng ≥ 4 kiểu: đẩy rất nhẹ (1), parallax ngang (3), zoom-vào-rồi-lùi (4), đẩy sâu vào bán sắc (5), lệch bản đá + snap (7), lăn mực làm chuyển cảnh. (Bản dựng cuối: không có kéo lùi ở cảnh 8; thay bằng kết một mực.) Chữ KHÔNG chịu máy (giữ cỡ và vị trí cố định, chỉ phần hình scale), nên cỡ chữ không đổi khi chuyển động.

## Nhịp theo từng giây (mốc Whisper, `tools/prepare.py`)
Hook: thanh lăn mực 0,2–1,4 s; số `79,5%` vào cùng thanh. Cảnh 2: hàng ô `% 4` vào ở "băm khoá", hàng `% 5` ở "Đổi N từ 4 sang 5", ô đổi thành san hô ở "phần dư đổi gần hết", thẻ Azure ở "Azure". Cảnh 3: mũi tên giữa nút cũ vào theo "5980", E ở "không sang nút mới". Cảnh 4: vòng ở "vòng tròn", nút ở "mỗi nút", khoá + mũi tên ở "Khoá băm". Cảnh 5: E in ở "Thêm nút E", cung san hô quét ở "đổi chủ", `2049` / `0` theo lời. Cảnh 6: `1/(N+1)` ở "khoảng", hai thanh ở "Từ 99 lên 100". Cảnh 7: cung lệch ở "tải bị lệch", điểm rải ở "virtual node", cung đều ở "Với 100 điểm". Cảnh 8: hai dòng ở "Tóm lại" và "Vòng băm kèm".

## Cue map (nhạc)
Tempo 104 BPM (nhịp 0,577 s), Re thứ → Fa → Sol thứ → La (đổi hợp âm theo cảnh). Khí cụ (sample CC0 của thư viện, không CC-BY): bass điện ngón (jazz_bass), vibraphone (giai điệu thưa), guitar nylon (arpeggio cảnh 4–5), shaker + claves + woodblock (nhịp nhẹ, như máy in), kalimba/glockenspiel (mốc). Nhạc vào theo bản in: cảnh 1 chỉ bass + shaker; cảnh 2 thêm vibraphone; cảnh 4 thêm guitar; cảnh 5 san hô tới = một nốt glockenspiel + "ka-chunk"; cảnh 7 bớt bass khi lệch, trở lại khi khớp; cảnh 8 rút dần từng khí cụ ("each plate leaves"). **Ba lặng thật** (nhạc + foley = 0) ở chỗ lời đọc nghỉ: trước thẻ cảnh 2 đầu, trước "Thêm nút E" (cảnh 5; nốt đầu sau lặng = ka-chunk của bản san hô), và trước "Nhưng nếu mỗi nút chỉ một điểm" — mốc lấy từ `silencedetect` của `vo.vi.wav`.

## Bảng âm thanh
| Cảnh | Nền | Foley chính | Nhạc |
|---|---|---|---|
| 1 | tiếng máy chạy rất nhỏ (motor hum, −44 dB) | "shhk" nạp giấy ở 0,1 s; "ka-chunk" khi thanh lăn mực | bass + shaker |
| 2 | như 1 | tick mỗi ô vào (từng nhịp 1/8); ka-chunk khi ô san hô vào | + vibraphone |
| 3 | như 1 | sột soạt giấy cho mỗi mũi tên | như 2 |
| 4 | như 1 | tick khi khoá chạy cung; "pop" khi tới nút | + guitar nylon |
| 5 | như 1 | **ka-chunk lớn** ở bản san hô (sau lặng); tick mỗi cung hiện | + glockenspiel mốc |
| 6 | như 1 | tick hai thanh | rút bớt |
| 7 | như 1 | "rè" nhẹ khi lệch bản; **ka-chunk** khi snap về khớp | bass dừng lúc lệch, trở lại khi khớp |
| 8 | như 1 | tờ giấy rời xuống chồng | rút dần |
| 9 | giảm dần | — | nốt chốt, tắt dần |
Lời hơn nhạc ≈ 10 dB (RMS); chuẩn cuối −14 LUFS (`scripts/loudnorm.py`, `LOUDNORM_TP=-2.5`), đo lại true peak sau lần chuẩn hoá cuối (mục tiêu ≤ −1,5 dBTP).

## Chữ, phụ đề, tiêu đề
Be Vietnam Pro Bold cho tiêu đề; Regular/SemiBold cho nhãn; JetBrains Mono cho code. In **một bản (xanh)**, mật độ đặc, nên lệch bản theo mực xanh (±1–3 px, cố định mỗi cảnh) và hạt nhẹ. Phụ đề = dải giấy trắng "knockout" (mật độ 0), bo nhỏ, chữ 40 px xanh, ≤ 2 dòng × 30 ký tự, đáy ≤ y 1440, mỗi cụm ≥ 1,5 s (≥ 1,8 s nếu được). Không hiện mã tập. Số bằng chữ số.

## So với DEMO.md
Đọc `DEMO.md` (Sunday Ride) sau treatment: khác **5/6**.
- Cấu trúc: so sánh hai cách chia + vòng + cân tải (infographic), demo là một hành trình đạp xe theo tuyến: **khác**.
- Mở đầu: khung đầy đủ chữ/số/thanh từ frame 0, demo mở bằng cận cảnh chuông xe với bản xanh lăn lên: **khác**.
- Cú signature: bản san hô quét qua vòng 720 ô, ô đổi chủ chuyển từ xanh bán sắc sang san hô, kèm đẩy sâu vào bán sắc; demo là chuyển cảnh chồng mực hồng thành mặt trời: **khác**.
- Đường máy: khoá cảnh + parallax + đẩy sâu; demo là tracking ngang theo xe và kéo lùi lên tờ giấy: **khác**.
- Nhạc: bass ngón + vibraphone + guitar nylon, 104 BPM Rê thứ; demo là bossa nova 120 BPM Rê trưởng với guitar, shaker, bass, huýt sáo: **khác** phần lớn (cùng ý "mỗi bản in thêm một khí cụ").
- Kết: một mực còn lại + outro double-hit; demo kết bằng kéo lùi tờ giấy ra khỏi máy in: **khác**.
Giống: bảng mực ba bản, lệch bản và hạt, lăn mực như chuyển cảnh, foley máy in.
