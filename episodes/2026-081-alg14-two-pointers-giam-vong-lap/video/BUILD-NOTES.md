# BUILD-NOTES — ALG-14 (ascii-crt, 1080×1920, 24 fps, 79,42 s)

Dựng lại: `sh video/build.sh` (~2 phút; 1906 khung; không render lại lời đọc; Whisper chỉ khi `ALIGN=1`). Ra `exports/alg14-two-pointers-giam-vong-lap.vi.mp4`, `subtitles_vi.srt` (31 cụm, có outro), `poster.jpg` (t = 9,2 s, khung hook). Sau build: `LOUDNORM_TP=-2.5 python3 scripts/loudnorm.py <mp4>` (đã chạy: −14,0 LUFS, LRA 2,3, true peak −2,0 dBTP).

## Đã làm / kiểm
- Đổi style từ `neon-tubes` sang `ascii-crt` (lý do trong TREATMENT.md). `term.js`/`crt.js` chép từ demo: khổ 1080×1920, atlas thêm toàn bộ chữ Việt + ü + ≤ ≥ · (thêm 48 px đệm phía trên ô để dấu chồng không bị cắt), đo ink bbox từng glyph để căn tâm và kiểm bố cục; độ cong CRT 0,03.
- VT323 không có `→ ✓ ✗`: vẽ bằng nét trong `film.js` (`sym`).
- `make_onscreen.py`: chạy lại `two_pointers_demo.py` và `snippet.py` (assert khớp output), tính các bước nhịp 4 (16, 12, 9, 11, 9, 10), nhịp 6 (7, 9, 10, 14 → None; sau sorted 9, 11, 12), 499.500 = 500 × 999, 12 cặp.
- `prepare.py`: assert mọi token Whisper neo mốc; phụ đề ghép lại = lời đọc; ≤ 2 dòng × 30; cụm ngắn nhất 1,48 s.
- `check_layout.mjs` (mọi khung bước 0,05 s, 1565 khung, bỏ 39 khung vệt quét): chồng 0, ngoài vùng 0, lệch tâm 0; sát (gap < 12 px) 1: hai dòng phụ đề (11,5–12 px).
- Đo trên khung mp4 (ink, ngưỡng 110): tiêu đề, dòng phụ đề đầy, tường/mảng, outro đều tâm 539,0–539,5; mảng 7 ô x 187–892.
- Lời hơn nhạc 10,0 dB, hơn foley 23 dB; hai lặng thật nhạc+foley = 0 (đo trong mix.py).

## Rủi ro đã biết / còn mở
- Cỡ chữ: nhãn nhỏ nhất 14 px ô = chữ 35 px; phụ đề 60 px; code 50 px. Chữ thường có dấu thay vì IN HOA của style (ghi trong TREATMENT).
- Mảng vẽ bằng `+----+` khá mảnh ở cỡ 20 px/ô (bắt buộc để vừa 7 ô trong 720 px).
- Phụ đề gõ theo từ với giờ ước lượng theo tỉ lệ ký tự trong cụm (không theo từng từ Whisper), lệch tối đa ~0,3 s.
- Nhạc/foley chưa nghe thật bằng tai (chỉ đo); `pronunciation.tsv` vẫn `ear?`. 24 fps chưa thử trên nền tảng thật.
- Hook chưa có hình "so sánh" trực tiếp thanh/đường; tường 500 ô + 1 ô là minh hoạ tỉ lệ đúng, ô duy nhất rất nhỏ (13 px) — đúng ý đồ nhưng cần mắt người xác nhận trên điện thoại.

## Dựng lại sau khi đổi giọng đọc (2026-12-07)
Lý do: `pronunciation.tsv` để TTS đọc nguyên "target" (trước là phiên âm "tạ-gít"); `vo.vi/` render lại, tổng 77,02 → 78,22 s (nhịp 1 +0,56 s, nhịp 3 +0,4, nhịp 4 +0,56, nhịp 6 −0,32; nhịp 2, 5, 7, 8, 9 không đổi độ dài; mốc dời +0,56 / +0,96 / +1,52 / +1,2 s). Chữ trên hình, script, bố cục không đổi.
- `ALIGN=1` chạy lại → `words.json`. `prepare.py`: assert tổng 78,22, `DUR == 79,42`; chỉ số từ Whisper đổi ở nhịp 1 (−1 từ sau "target."), nhịp 3 (−1 từ sau "target"), nhịp 4 (target là một từ, −1 từ sau), nhịp 6 (như trên); token assert cập nhật (Mà, tầng, target, mảng…). Mọi mốc K tính theo từ nên tự dời.
- Hai lặng: 54,47–54,90 và 72,22–72,64 (silencedetect trên mp4: 54,52–54,92 và 72,22–72,63), nhạc/foley = 0.
- Kết quả: 79,42 s, 1906 khung, 24 fps, 1080×1920; 31 cụm burn-in (ngắn nhất 1,56 s, ≤ 2 dòng, ≤ 28 ký tự/dòng), srt 32 cụm; check_layout: overlap 0, outside 0, tight 1 (hai dòng phụ đề, 12 px, như cũ). Loudnorm một lần: −14,0 LUFS, LRA 2,3, true peak −2,0 dBTP. Tâm ink tiêu đề/khối trên mp4: 539,5–540,0.
- Khung mp4 đã xem nguyên khổ: 5,8 · 9 · 31,8 · 35,2 · 54,1 · 56,5 · 72,4 · 76 (8 khung nguyên khổ; thêm 1, 20,6, 24, 30,5, 44, 51,5, 60, 64, 68 chỉ đo tâm).
- Còn mở: chưa nghe tai cách đọc "target"; các mục `ear?` giữ nguyên.
