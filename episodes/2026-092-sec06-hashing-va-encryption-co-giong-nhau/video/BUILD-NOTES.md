# BUILD-NOTES — SEC-06 (glass-product, 1080×1920, 24 fps, 85,83 s)
Dựng lại: `sh video/build.sh` (~2 phút trên Mac M; lời đọc không render lại; Whisper chỉ khi ALIGN=1). Ra `exports/sec06-hashing-va-encryption-co-giong-nhau.vi.mp4`, `subtitles_vi.srt` (36 cụm, có outro), `poster.jpg` (t = 14,7 s: code + hai lưới + 63/64 trọn). Sau build đã chạy `LOUDNORM_TP=-2.5 scripts/loudnorm.py`.
## Đã làm / kiểm
- `research/code/onscreen_sec06.py` (tên theo storyboard/fact-check; yêu cầu ghi `onscreen_hashenc.py`): digest rút gọn, 63/64, ô khớp = chỉ số 45 = hàng 6 cột 6 (khớp storyboard), chạy lại đoạn Fernet đã chia dòng (`from cryptography import (` / `    fernet)`) bằng `python3` (không -I) → `b'hello'` / `InvalidToken`; hai token thật, 20 ký tự đầu, khác nhau từ ký tự thứ 13 (m7).
- Font có glyph tiếng Việt đủ (fontTools); Inter Tight có ✓ ✗ ⚠ → ≠ ↔ ↓; JetBrains Mono thiếu ✓ ✗ nên các ký hiệu này dùng Inter Tight.
- check_layout (bước 0,1 s, 859 khung, bỏ 54 khung chuyển cảnh): chồng 0, sát (<12 px) 0, ngoài vùng 0. check_center: 0,00 px (số đo mã vẽ). Đo điểm ảnh trên mp4: tiêu đề 539,5 · phụ đề 539,0–539,5 · nhãn TTS 539,5 · kicker 539,5 · hai token 537,5 (phần mờ dưới ngưỡng đo).
- Âm thanh: −14,1 LUFS, LRA 1,9, đỉnh −2,3 dBFS; lời hơn nhạc 14 dB, hơn foley 12 dB. Hai lặng thật (nhạc+foley = 0): 19,45–20,30 và 48,55–49,07.
## Lệch / rủi ro
- Cụm phụ đề ngắn nhất 1,33 s ("Giải lại không cần key."); mục tiêu 1,5 s.
- B2c: vật 3D nhỏ (≈150 px) ở dưới, dưới ngưỡng 30% diện tích (nhịp thông tin dày, theo storyboard).
- Viên sáng thỉnh thoảng đi qua chữ (digest B3a, nhãn "đoán thử" B3c) trong ≤ 0,3 s; không đo bằng công cụ vì viên là vật 3D.
- B7: không thêm ✓ cạnh hai cột (tránh chữ mới); hai cột phân biệt bằng mũi tên → trong chữ.
- Chữ ✗/✓ nhỏ; ✗ trong "InvalidToken ✗" và `✗ không khớp` dùng Inter Tight.
- Chưa nghe toàn phim; `pronunciation.tsv` vẫn `ear?`; 24 fps chưa thử trên nền tảng.
- Sau QA: viên "đoán thử" B3c rơi lệch trái nhãn (x≈xs[0]-90), không còn cắt nhãn; token B5e bù +3,5 px, tâm mực đo trên mp4 = 539,5; `video/fonts/` đã gitignore; nhạc tự tổng hợp (không phải sample CC0).
