# TREATMENT — ALG-13 "Tìm phần tử trùng trong 1 triệu bản ghi" (Lemo-Opuscar, style `spreadsheet`, 1080×1920, 24 fps)

Viết **trước** khi mở `styles/spreadsheet/DEMO.md` và mã demo (DIRECTOR §4). Lời đọc cố định: `assets/audio/vo.vi/vo.json` 76,04 s kể cả outro (Hải Đăng, không dùng TTS khác); phim = 76,04 s + giữ khung cuối 1,2 s = 77,24 s. Chữ/code/số trên hình theo `storyboard.md` (bảng "Chữ trên màn hình").

## 0. Chọn style: `archive-lighttable` → đổi sang `spreadsheet`
`archive-lighttable` (ứng viên theo brief) **không hợp** tập này. STYLE.md của nó đòi vật thể là **bản quét thật** của kho lưu trữ (kính âm bản, thư, điện tín...) mang số hiệu và ngày của chính kho; cấm "đặt ảnh sinh ra thay cho vật thể lưu trữ". Tập này chỉ có **dữ liệu giả định** (id khách, danh sách 6 số) và code Python; không có vật thể lưu trữ nào là thật, và vẽ giả "thẻ lưu trữ" sẽ vi phạm cả STYLE.md lẫn luật "mọi dữ liệu là ví dụ giả định" của tập. Kính lúp/ánh sáng bàn cũng không có việc gì để làm với `if x in seen`.
`spreadsheet` hợp nội dung vì: (1) bản ghi **là** một cột id nằm trong ô; (2) "tìm trùng" là đúng việc của định dạng có điều kiện (ô trùng đổi màu); (3) "so từng cặp" thành **ma trận cặp** n×n: tam giác trên là 15 ô, và một "ô đếm" cho 500 tỉ là chuyện của chính bảng tính (`####` khi cột quá hẹp để chứa con số); (4) code trên thanh công thức/ô gộp đọc được ở cỡ lớn. Tập ALG-03 cũng dùng style này; tập này **khác về cấu trúc, hình chủ đạo, bảng màu nghĩa và nhạc** (xem §1, §8).

## 1. Ba cấu trúc ứng viên
**A. "Ma trận cặp rồi một hàng" (chọn).** Mở bằng khung đủ thông tin (tiêu đề, dòng id, hai thẻ số). Sheet cuộn qua các "vùng làm việc": code cách 1 → **ma trận 6×6**, tam giác trên đổ màu dần (15 ô) trong khi đếm → bảng n = 6 / 1.000 / 1.000.000 với ô `####` mở rộng ra 499.999.500.000 → `O(n²)` → code cách 2 chạy **một hàng** (mỗi id một lần tra) → hai thanh byte → vòng lặp ẩn của `in` (dải ô quét) → ô lỗi `TypeError` → ba ô `1`, `1.0`, `True` gộp thành một ô `{1}` → câu chốt → ô gộp nở ra làm outro. Hình chủ đạo = **hình vuông (n×n) so với một hàng (1×n)**: nhìn là biết vì sao O(n²) với O(n).
**B. "Ctrl-Z".** Mở bằng đáp án (hai ô trùng sáng lên) rồi hoàn tác từng bước. Đảo thứ tự lời đọc (đọc xuôi), loại.
**C. "Kéo xa từ một ô đến 1 triệu hàng".** Một triệu hàng không vẽ được (nhiễu xám, pitfall §9) và gần như trùng native move "pull out" của demo. Loại.

**Chọn A**: (1) mọi thông tin đã hiện trọn ở khung 0 (luật 1 của người dùng); (2) ma trận 15 ô là hình **đếm bằng ô** (native move) đúng với lời "6 id đã phải so 15 cặp"; (3) `####` mở rộng là cú nhấn cho "500 tỉ"; (4) ba ô gộp một là hình duy nhất cho "`1`, `1.0`, `True` là cùng một phần tử".

## 2. Logline và cung
*Một triệu id: so từng cặp là cái bàn cờ vuông 500 tỉ ô, hỏi set là một hàng một triệu ô; cái giá là bộ nhớ và điều kiện hashable.*
Setup (0–6,9 s): khung hook hai con số. Cách 1 (6,9–15,3): code, ma trận 15 ô, bảng, `####`. `O(n²)` (15,3–20,9). Cách 2 (21,2–30,6): một hàng. Cái giá (30,9–35,8): hai thanh byte. **Bước ngoặt** sau lặng thật (36,14): "Cẩn thận": `if x in list` là vòng lặp ẩn. Hashable (43,2–56,4): ô lỗi đỏ, ô tuple xanh. Định nghĩa "trùng" (56,7–64,7): ba ô gộp một. Chốt sau lặng thật thứ hai (65,04): ô chốt, câu "xấu nhất", ô gộp nở thành outro.

## 3. Benchmark
- **Học:** (a) các bài "tính toán trên giấy" của Bret Victor/Explorable Explanations: một bảng số, một con số cuối, người xem tự thấy hình vuông lớn dần; (b) phim đếm của Saul Bass: một số, một nhịp. Nhịp: dừng nhạc đúng hai lần ở hai bước ngoặt.
- **Không học:** giao diện, tên, màu, logo của phần mềm bảng tính nào; vỏ vẽ tay, chung chung.

## 4. Danh sách cảnh
Khung 1080×1920; vỏ bảng tính cố định (không zoom); camera = sheet cuộn (hop 0,46 s có easing) ± đẩy nhẹ ở hai chỗ. Thời điểm từ `words.json`/`timeline.json`.

| Cảnh | Khoảng (s) | Cỡ cảnh | Máy | Vì sao |
|---|---|---|---|---|
| S0 hook | 0–6,5 | wide, khoá | khoá | đủ chữ/số từ khung 0; ô trùng (7,7 và 3,3) đổi màu khi nói "id bị nhập hai lần" |
| S1 code cách 1 | 6,9–9,8 | medium | hop cuộn xuống | hai vòng `for` lồng nhau; hero đi `for i` → `for j` → `pairs += 1` |
| S2 ma trận cặp | 10,2–11,8 | full | khoá | 15 ô tam giác đổ màu dần, bộ đếm đủ 15; hai ô trùng nổi màu hổ phách |
| S3 bảng + O(n²) | 12,2–20,9 | medium | hop; đẩy ×1,06 ở `O(n²)` | `####` mở thành 499.999.500.000; công thức; `O(n²)` lớn |
| S4 code cách 2 | 21,4–30,6 | medium | hop | một hàng: mỗi id một lần tra; dòng `1.000.000 id → 1.000.000 lần tra` |
| S5 bộ nhớ | 31,1–35,8 | medium | hop | hai thanh (đúng tỉ lệ số, không chữ tỉ lệ) + nhãn một-lần-đo |
| S6 vòng lặp ẩn | 36,14–42,9 | medium | hop sau lặng | `x in list` = dải ô quét sáng dần |
| S7 hashable | 43,4–56,4 | medium | hop | ô lỗi đỏ, ô tuple xanh, nhãn thứ tự |
| S8 "trùng là gì" | 56,9–64,7 | medium | hop | ba ô gộp thành một; cặp chuỗi khác nhau; nhãn quan điểm |
| S9 chốt | 65,04–72,6 | medium | hop sau lặng | ô chốt, "xấu nhất" |
| S10 outro | 72,66–77,24 | wide | ô gộp nở | câu outro + nhãn TTS |

Máy dùng: cuộn có easing + nhoè dọc (a); khoá để so sánh (b); đẩy ×1,06 (c); ô gộp nở (d); cột mở rộng (e). Chủ thể ≥ 1/3 chiều cao khung ở S2, S3, S4.

## 5. Beat sheet (giây) và cue map
Tempo **96 BPM** (phách 0,625 s; móc kép 0,156 s), 4/4, Rê trưởng → Si thứ → Sol → La (mỗi hợp âm một ô nhịp). Nhạc "office-pop" không piano/dây: marimba + xylophone (ostinato), glockenspiel (nốt nhấn), contrabass pizz (bass), vibraphone (kết). Tăng độ dày mà không đổi tempo: S0 thưa → S2 móc đơn (một nốt/ô đổ màu, tăng cao độ) → S3 `####` mở (xylophone lướt) → S4 ostinato → S5 thưa → **lặng 1** (35,84–36,14) → S6 thưa/nhạc nền trầm → S7–S8 vừa → **lặng 2** (64,74–65,04) → S9 xây lại → outro tan còn một nốt.
Hai lặng thật là khoảng nghỉ tự nhiên 0,30 s của lời đọc: nhạc + foley + nền = 0; âm đầu sau lặng là tiếng cuộn của hop vào "Cẩn thận" và vào "Tóm lại".

## 6. Bảng âm thanh
| Cảnh | Nền | Foley chính | Nhạc |
|---|---|---|---|
| S0 | phòng yên | tick khi hai thẻ chớp; blip khi ô trùng đổi màu | marimba 2 nốt/ô nhịp |
| S1 | — | phím gõ highlight, tick hero | + bass |
| S2 | — | 15 blip tăng cao độ, ding ở ô 15 | móc đơn |
| S3 | — | ratchet khi cột mở, "pop" ở mỗi hàng, ding ở 499.999.500.000 | xylophone lướt |
| S4 | — | tick theo dòng, phím gõ | ostinato |
| S5 | — | blip thanh mọc | thưa |
| S6 | — | blip từng ô quét, click ở `O(n²)` | nhạc nền trầm |
| S7 | — | click đỏ ở TypeError, ding xanh ở tuple | vừa |
| S8 | — | ratchet gộp 3 ô → 1 | vừa |
| S9 | — | ding ở ô chốt | xây lại |
| S10 | giảm dần | phím gõ từng từ của outro | nốt chốt, tắt dần |
Lời hơn nhạc ≈ 14 dB trong bản trộn trước duck; duck −10/−6 dB; chuẩn cuối −14 LUFS, true peak ≤ −1,5 dBTP (đo sau lần chuẩn hoá cuối).

## 7. Chữ, phụ đề, tiêu đề
Inter (chữ, có tiếng Việt) + IBM Plex Mono (code) + Noto Sans Math chỉ cho ký tự thiếu; SIL OFL. Cỡ chữ nhỏ nhất 30 px (nhãn); code 32 px (khung đối xứng 720 px); phụ đề 40 px. Phụ đề = ô ghi chú vàng nhạt, **căn giữa x=540** (luật chung của dự án thắng chỗ "góc dưới trái" của style; ghi trong storyboard), ≤ 2 dòng × 30 ký tự, mỗi cụm ≥ 1,5 s (mục tiêu 1,8 s). Không mã tập, số bằng chữ số. Màu có **một nghĩa**: chàm = cách 1 (so cặp); xanh lá = cách 2 (set); hổ phách = "ô trùng"; đỏ = lỗi (chỉ `TypeError`); viền hero = mực + kiến diễu hành trắng (không dùng hổ phách).

## 8. So với DEMO.md (đọc sau treatment)
Đã đọc DEMO.md sau treatment. Khác **5/6**: cấu trúc (demo: nghịch lý Simpson kể bằng zoom/pivot trên 700 ô; ở đây: sheet **cuộn** qua các vùng làm việc, hình chủ đạo là ma trận cặp vuông so với một hàng) · mở đầu (demo: cận cảnh ô công thức đang gõ; ở đây: khung rộng, đủ chữ/số từ khung 0) · cú signature (demo: kéo xa + hidden columns; ở đây: ô `####` mở rộng thành 499.999.500.000 và ba ô gộp một) · đường máy (demo: bám ô chọn, zoom 36–283 %; ở đây: cuộn từng vùng, zoom ~100 %) · nhạc (demo: 120 BPM, C trưởng, bộ trống; ở đây: 96 BPM, Rê trưởng, mallet không trống, hai lặng thật). **Giống:** ngữ pháp vỏ bảng tính + thanh công thức + ô ghi chú phụ đề; kết bằng ô gộp nở (mục gần nhất). Đối chiếu bằng mắt: `~/lemo-opuscar/styles/spreadsheet/poster.jpg` với `exports/poster.jpg`.
