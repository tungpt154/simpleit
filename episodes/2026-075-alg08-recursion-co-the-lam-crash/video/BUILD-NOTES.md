# BUILD-NOTES — ALG-08 (hologram-hud, 1080×1920, 24 fps, ≈ 77,1 s; bản sau QA)

Dựng lại: `sh video/build.sh` (≈ 1 phút; 1860 khung; không render lại lời đọc; Whisper chỉ khi `ALIGN=1`). Ra `exports/alg08-recursion-co-the-lam-crash.vi.mp4`, `subtitles_vi.srt` (34 cụm + outro), `poster.jpg` (t = 5,6 s: hook đủ thông tin, không phụ đề). Cuối build chạy `scripts/loudnorm.py` với `LOUDNORM_TP=-2.5`.

## Kiểm đã chạy
- `ffprobe`: h264 yuv420p, 1080×1920, 24 fps, 77,5 s; AAC. Loudness −14,0 LUFS, true peak −2,3 dBTP (đo lại bằng ffmpeg loudnorm). `silencedetect −60 dB`: 17,92–18,22 và 57,56–57,84 (hai lặng thật; mix.py in nhạc/foley/nền/lời = 0).
- `make_onscreen.py`: chạy lại `research/code/onscreen_alg08.py`, so với `output.txt`, assert 4 đoạn code (≤ 27 ký tự), 1000, 55/5050, thông điệp C, 5000050000, vết 0·1·3·6, câu outro = `series/dinh-sinh/outro.vi.txt`.
- `prepare.py`: assert chỉ số từ Whisper (bảng A/CUES), ghép phụ đề từng nhịp = lời đọc (số bằng chữ số), ≤ 2 dòng × 30 ký tự, mỗi cụm ≥ 1,5 s (ngắn nhất 1,50 s).
- `check_center.mjs` (số đo engine, 1550 khung): lệch 0,00 px. **`check_pixels.mjs` (đo điểm ảnh đã vẽ, 29 khung, 181 khối chữ): lệch tối đa 0,5 px.**
- `check_layout.mjs` (chữ + bảng, 1550 khung, bỏ 100 khung đang quét): chồng 0, sát (<8 px giữa bảng) 0, ngoài vùng an toàn 0.

## Khung đã xem
Nguyên khổ từ mp4: 0,5 · 19,2 · 26,45 · 31,3 · 47,3 (và poster). Tấm ghép 540 px/khung từ `still.mjs` (cùng mã vẽ): 0 · 2,2 · 3,2 · 5,3 · 7,0 · 8,6 · 9,5 · 11,9 · 13,3 · 14,9 · 15,9 · 17,4 · 19,0 · 19,6 · 21,0 · 22,3 · 24,6 · 26,8 · 28,5 · 31,3 · 33,0 · 34,5 · 38,0 · 39,2 · 41,0 · 41,9 · 44,5 · 46,2 · 47,2 · 49,0 · 51,0 · 53,5 · 56,5 · 58,5 · 60,9 · 62,5 · 65,6 · 67,9 · 69,6 · 71,6 · 73,0 · 73,9 · 75,5 · 77,4.
Lỗi đã sửa sau khi xem: chuỗi `5050` bị thay nhầm; dấu ✓ chồng chữ; hộp khoá `except` đè chữ; tháp chạm bảng chữ (giảm cao, zoom theo cảnh); cột nhịp 6 quá mảnh; hai bảng cuối outro sát nhau.

## Còn mở / rủi ro
- Chưa xem nguyên khổ mọi khung chuyển (sweep) và nhịp 6, 8, 9, 10 trên mp4 cuối (đã xem dạng tấm ghép).
- Chưa nghe mix: kiểm drop 19,125, hai lặng, cân bằng nhạc/lời, cách đọc "CPython"/"RecursionError".
- Cú ignite (hologram đặc) ở nhịp 7 khá nhẹ; nhịp 2 "lời gọi mới" lock-box ngắn.

## Sửa sau QA (2026-12-06)
- Giọng đọc tạo lại (`render.py --verify 3 --verify-beat 8=12 --verify-beat 10=8`): 75,94 s (outro ở 73,14). `beat_10.wav` ghép từ lần tạo trước (cùng độ dài; Whisper nghe "xin Python" thay vì "xì pattern"). Lặng thật mới: 17,92–18,22 và 57,40–57,68. Mốc sau nhịp 8 tính theo vo.json (prepare.py).
- Nhịp 6: bộ đếm tăng đơn điệu tới 100000, chữ "cỡ". Nhịp 8: tháp thấp hơn (cách khung trích ≥ 60 px). Loudnorm TP −3,0; đo true peak −2,6 dBTP.
