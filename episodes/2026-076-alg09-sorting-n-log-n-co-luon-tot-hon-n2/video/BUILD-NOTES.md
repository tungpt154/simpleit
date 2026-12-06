# BUILD-NOTES — ALG-09 (swiss-motion, 1080×1920, 24 fps, 80,33 s)

Dựng lại: `sh video/build.sh` (align → make_onscreen → prepare → render → mix → mux → poster → loudnorm `LOUDNORM_TP=-2.5`). Ra `exports/alg09-sorting-n-log-n-co-luon-tot-hon-n2.vi.mp4`, `subtitles_vi.srt` (31 cụm burned-in + outro), `poster.jpg` (t = 5,6 s). Không render lại lời đọc.

## Kiểm đã chạy
- `make_onscreen.py`: chạy lại `research/code/onscreen_alg09.py`, so với `output.txt`; assert code insertion 11 dòng, dài nhất 39 ký tự (code KHÔNG đổi), 1000/4933, 999/4932, 250099/8705, 18,98/15,72, 71,65/45,72, 4983, câu outro = `series/dinh-sinh/outro.vi.txt`.
- `prepare.py`: assert chỉ số từ Whisper, phụ đề ghép từng nhịp = lời đọc, ≤ 2 dòng × 30 ký tự, mỗi cụm ≥ 1,5 s.
- `check_center.mjs` (engine) và `check_pixels.mjs` (đo điểm ảnh trên khung đã vẽ, 25 mốc): tâm khối chữ/khung/phụ đề tại x = 540.
- `check_layout.mjs`: không chồng, khoảng hở ≥ 12 px, trong vùng an toàn; bỏ qua cặp cùng khối và nhóm `bar`; các khung đang lau giấy (wipe) bị loại.
- Loudness sau loudnorm: khoảng −14 LUFS, true peak ≈ −2,6 dBTP. Hai lặng thật: 31,70–32,00 và 52,52–52,82.

## Khung đã xem
Nguyên khổ (2160 rộng, từ mp4 cuối), cặp cạnh nhau, khoảng 40 mốc: hook (0, 2–11 s), mọi nhịp đầu–giữa–cuối, cả mười lần lau giấy, trang 9 và outro. Sau lần dựng cuối xem lại P9 và P10.

## Lệch chủ ý / còn mở
- Phông: Archivo (OFL, đủ tiếng Việt) cho mọi chữ; IBM Plex Mono chỉ cho khối code (lệch khỏi "một họ chữ").
- Code 30 px mono, 39 cột = 702 px (vừa lưới 720); không đổi code.
- Chữ mới trên màn hình ngoài script (nhãn "ví dụ dựng sẵn", "lg = log cơ số 2", chip MAX_MINRUN, "mảng số nguyên thủy", "không phải quy luật chung", "từ n = 4") cần fact-check delta — bảng ở đầu `storyboard.md`.
- Chưa nghe mix (nhạc, hai lặng, foley, cách đọc "Timsort"/"MAX_MINRUN").
- Từng từ trong outro có thể lệch vài px so với lưới 180–900 do kerning khi đặt từng từ (đã co cỡ chữ ~14 px để chừa biên).
- Không có cận cảnh; phụ đề ≤ y 1440, nội dung ≤ y 1290.
