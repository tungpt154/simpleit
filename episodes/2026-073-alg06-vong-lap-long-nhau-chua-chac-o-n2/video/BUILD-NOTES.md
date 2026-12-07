# BUILD-NOTES — ALG-06 (pen-plotter, 1080×1920, 24 fps, 67,54 s)
Dựng lại: `sh video/build.sh` (≈ 2 phút; không render lại lời đọc; Whisper chỉ khi `ALIGN=1`). Ra `exports/alg06-vong-lap-long-nhau-chua-chac-o-n2.vi.mp4`, `subtitles_vi.srt` (27 cụm + outro), `poster.jpg` (t = 6,9 s). Cuối build chạy `scripts/loudnorm.py` với `LOUDNORM_TP=-2.5`: −14,1 LUFS, true peak −2,2 dBTP.
## Kiểm đã chạy
- `make_onscreen.py` (chạy lại hai chương trình nghiên cứu, assert đầu ra, ô (i, j) mô phỏng khớp hàm exec: 100/10/55/45/30), `prepare.py` (assert phụ đề = lời đọc, ≤ 2 dòng × 30 ký tự, mỗi cụm ≥ 1,5 s, ngắn nhất 1,52 s).
- `check_center.mjs` (số đo engine, mọi khung): chữ và phụ đề 0,00 px; `check_layout.mjs`: chồng 0, ngoài vùng an toàn 0, sát (<12 px) 16 cặp dòng liền kề (khoảng ≥ 7 px).
- `check_pixels.py` (đo nét mực trên khung lấy từ mp4): tiêu đề, phụ đề, hero, outro, nhãn TTS, bảng, code lệch ≤ 1,0 px.
## Còn mở / rủi ro
- Chưa nghe mix. Whisper nghe sai "j" (→ "sỉ", "square", bỏ mất ở nhịp 5), "i" (→ "Allen"), "ops" (→ "op"): cần tai người kiểm cách đọc "gi", "ai", "óp" trước khi đăng.
- Chữ không phải nét đơn (Inter/Plex Mono quét lộ), không 3D/macro; dầm và xe lướt qua chữ in sẵn khi bút làm việc (đã ghi trong storyboard).
- Khung cuối: đen dần (tắt đèn) từ 66,7 s.
