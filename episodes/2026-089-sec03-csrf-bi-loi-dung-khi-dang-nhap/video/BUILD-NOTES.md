# BUILD-NOTES — SEC-03 (spy-titles, 1080×1920, 24 fps, 83,0 s)
Dựng lại: `sh video/build.sh` (render ~35 s, 3 worker; lời đọc không tổng hợp lại; Whisper chỉ khi ALIGN=1). Sau build: `LOUDNORM_TP=-2.5 python3 scripts/loudnorm.py exports/*.vi.mp4`.
- Kiểm: `onscreen_csrf.py` (assert, token=None -> 403); `check_center.mjs` 1661 khung: 0 px; `check_layout.mjs` (q nocam=1): chồng 0, sát 0, ngoài vùng 0.
- Đo tâm trên mp4 (điểm ảnh): CSRF S1 540,5 · CSRF outro 539,0 · nhãn TTS 539,5 · dải phụ đề 538,5–541,5 · thẻ ✓ S6 540,0 · khối Trình duyệt 539,5.
- Âm: −14,1 LUFS, LRA 1,6, true peak ≈ −2,2 dB sau loudnorm TP −2,5; hai lặng thật 19,96–20,27 và 71,95–72,25 s (nhạc + foley = 0).
- Mở/chờ: chưa nghe toàn phim; `pronunciation.tsv` còn `ear?`; 24 fps chưa thử trên nền tảng thật; tệp 43 MB (grain 6, crf 22).
- Máy tràn vùng an toàn chỉ ở: đẩy ×1,10 (S3, "40"), lia dọc S4 −40 px, kéo ra outro, rung S7.
