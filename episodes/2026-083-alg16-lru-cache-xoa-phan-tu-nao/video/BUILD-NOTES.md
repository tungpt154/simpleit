# BUILD-NOTES — ALG-16 (assembly-line-diagram, 1080×1920, 24 fps, 74,2 s)

Dựng lại: `sh video/build.sh` (~3 phút; không render lại lời đọc; Whisper chỉ khi `ALIGN=1`). Ra `exports/alg16-lru-cache-biet-xoa-phan-tu-nao.vi.mp4`, `subtitles_vi.srt` (30 cụm, có outro), `poster.jpg` (t = 4,2 s). Sau build chạy `LOUDNORM_TP=-2.5 python3 scripts/loudnorm.py <mp4>` rồi đo lại true peak.

## Đã làm / kiểm
- Thư viện: `git sparse-checkout add /styles/assembly-line-diagram/demo/` để đọc demo (không dùng mã demo; `engine.js` chỉ chép phần easing).
- Engine: canvas 2D thay SVG của demo (để đo hộp chữ bằng nét mực); `film.js` mới; `tools/make_onscreen.py` chạy lại `research/code/snippet.py` + `functools.lru_cache`, assert khớp `output.txt`; `tools/prepare.py` assert mọi chỉ số từ Whisper, phụ đề ghép lại = lời đọc, ≤ 2 dòng × 30 ký tự; cụm ngắn nhất 1,46 s (mục tiêu 1,5 s).
- Font: Big Shoulders Display (đủ tiếng Việt, kiểm bằng fontTools), Be Vietnam Pro, JetBrains Mono, đều OFL. `① → ⇄ ↩` không có trong font: số trạm, mũi tên, dấu xuống dòng vẽ bằng nét.
- Ba lặng thật (nhạc + foley = 0): 12,34–12,80 · 27,85–28,32 · 57,40–57,94.
- `check_center.mjs` (mọi khung, bước 0,05 s): lệch 0,00 px mọi nhóm (số đo của mã vẽ).
- `check_layout.mjs`: chồng 0, ngoài vùng 0; 91 khung đang tilt được bỏ qua. Còn "sát" xem bên dưới.

## Rủi ro đã biết / còn mở
- Phụ đề 40 px, chữ nhãn 30 px, code 32 px (theo series; dưới `docs/04` đã ghi mục mở).
- Chưa nghe toàn phim với âm thanh (chỉ kiểm số đo); `pronunciation.tsv` vẫn `ear?`. 24 fps chưa thử trên nền tảng thật.
- Không có đẩy vào/kéo lùi bằng máy (xem TREATMENT).
- Mốc từng chữ số của "gọi 1, 2, 1, 3, 2, 1" lấy từ Whisper; cần xem mắt/nghe các thẻ hit/miss đúng lúc.
- Hook: nửa dưới phòng (y 1180–1290) để trống.
- Hai chip `lâu chưa dùng` (son) và thùng bị bỏ cùng màu son (cùng nghĩa "đi ra khỏi cache"), không có phần tử khác dùng son.

## Sửa sau QA FAIL (2026-12-06)
M1 nhãn 3.9.6 hiện từ 44,9 s; M2 biển tiêu đề cao 222, bảng CACHE hạ 16 px và cao 80; M3 khung 6 ô nét đứt nhịp 6, hai chip nhịp 2 hiện cùng lúc; m1/m5/m3/m6/m7 xem storyboard.md. Phụ đề không còn gõ dần. Build: loudnorm LOUDNORM_TP=-2.5 chạy đúng một lần sau build.sh (chạy hai lần làm lệch độ dài).

## Dựng lại sau khi đổi giọng đọc (2026-12-07)
Lý do: `vo.vi/` render lại ("Cache" đọc nguyên chữ, "least recently used", "lru cache", "all keys lru"): tổng lời 73,48 → 73,0 s; start nhịp 2–10 lệch +0,24 · +0,48 · +0,80 · +0,80 · +0,80 · −0,08 · −0,48 · −0,48 · −0,48 s (nhịp 6 ngắn hơn 0,88 s, nhịp 7 −0,40 s). Chữ trên hình, script, bố cục không đổi.
- `ALIGN=1` (Whisper) chạy lại → `words.json`. Sửa `prepare.py`: assert tổng 73,0 và `DUR == 74,2`; assert chữ nghe được so sánh bỏ dấu câu, không phân biệt hoa thường (Whisper đổi dấu giữa các lần chạy). Chỉ số từ đổi: nhịp 2 (Whisper tách "Least Recently Used" thành 3 từ: bỏ 4, lâu 7, chưa 9, Nó 12); nhịp 6 (Whisper nghe "lru cache" là "Elocache", ít hơn 3 từ: cũng 5, với 14, gọi 18, chữ số 19–24, cho 25, hit 27, "5" 29); nhịp 7 `xấp`→`sắp` (chỉ số 9), cụm đầu nghe "Vedit". Nhịp 1, 3, 4, 5, 8, 9 giữ nguyên chỉ số.
- Cụm phụ đề nhịp 6 chia lại cho đủ ≥ 1,45 s: `Với maxsize 2, gọi / 1, 2, 1, 3, 2,` (44,08) và `1 cho 1 hit và 5 miss.` (46,96, 1,6 s). Cụm ngắn nhất 1,52 s. Văn bản phụ đề ghép lại vẫn = lời đọc.
- Ba lặng dời theo vo.json mới (silencedetect −38 dB trên `vo.vi.wav`): 12,82–13,28 (cuối nhịp 2 → nhịp 3) · 28,64–29,11 (giữa nhịp 4, A nhấc lên sau 29,11) · 56,92–57,46 (cuối nhịp 7). silencedetect trên mp4 cuối: 12,81–13,28 · 28,67–29,13 · 56,92–57,46. Mọi mốc hình/mix khác trong `film.js`, `mix.py` đều lấy từ `K`, không có số cứng cần dời.
- Kết quả: dài 74,2 s (1780 khung, 24 fps, 1080×1920; mp4 video 74,17 s, âm thanh 74,20 s). Sau `LOUDNORM_TP=-2.5 scripts/loudnorm.py` (chạy một lần): −14,0 LUFS, LRA 1,5 LU, true peak −2,1 dBTP (trước loudnorm −14,16 LUFS, −1,64 dBTP).
- check_center 0,00 px mọi nhóm; check_layout overlap 0, outside 0, tight 2 (đều đã biết: `src62`/`ver` gap 12 px; hoán thùng `cr1`/`cr2` tại 46,2 s, ngoại lệ có chủ ý).
- Đo ink trên khung mp4 (bước 0,25 s): hai chip nhịp 2 hiện cùng lúc (không có ở 9,0, đủ cả hai ở 9,25; tâm 539,5); nhịp 6 khung 6 ô, dòng `lru_cache(...)` 288–791 và hàng thẻ 179–900: tâm 539,5; nhãn `kết quả chạy trên Python 3.9.6` hiện 45,0–~48,2 s (~3,2 s, hết trước khi nghiêng ở ~48,6 s), ink 317–762 tâm 539,5. Hook: chân chữ p của "phần tử nào?" cách mép dưới biển ~19 px.
- Khung mp4 đã xem nguyên khổ (cắt dọc 1500 px): 4,2 · 9,0 · 9,25 · 9,4 · 13,0 · 21,0 · 29,6 · 31,5 · 44,0 · 45,5 · 46,3 · 47,6 · 52,5 · 57,2 · 62,0 · 73,5 (16 khung).
- Còn mở: chưa nghe tai bản mới (cách đọc "Cache", "least recently used", "lru cache", "all keys lru"); `pronunciation.tsv` còn ghi cách đọc cũ; chưa xem nguyên khổ đủ đầu–giữa–cuối mọi nhịp (nhịp 5, 8–9 chỉ vài khung).
