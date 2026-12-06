# BUILD-NOTES — ALG-15 (marker-paper, 1080×1920, 24 fps, 73,81 s)

Dựng lại: `sh video/build.sh` (~2 phút). Ra `exports/alg15-sliding-window-toi-uu-o-n2.vi.mp4`, `subtitles_vi.srt` (30 cụm, có outro), `poster.jpg` (t = 9,0 s: hook, vòng đỏ quanh chấm). Sau build: `LOUDNORM_TP=-2.5 python3 scripts/loudnorm.py <mp4>` (đã chạy: −14,0 LUFS, LRA 1,8, true peak −2,1 dBTP).

## Đã làm / kiểm
- Style: `marker-paper` thay `telestrator` (xem TREATMENT.md). Không có `demo/` trong checkout → engine tự viết (Canvas 2D): nét marker (tay run + boil 3 bản trên 2 khung), chữ tay Patrick Hand hiện bằng mặt nạ quét (không dùng bộ xương nét), peel bằng đường gập chéo.
- `make_onscreen.py` chạy lại `window_demo.py` (python3 -I), assert khớp `output.txt` (đã khớp, kể cả dòng 7b cặp phản chứng), assert công thức đếm phép và cặp [5,1,1,1]/[5,4,1,1].
- `prepare.py`: assert chỉ số từ Whisper, phụ đề ghép lại = lời đọc, ≤ 2 dòng × 30 ký tự, cụm ngắn nhất 1,40 s (cụm "tên moving_average."). Hai lặng thật (nhạc + foley = 0): 56,60–57,05 (peel 7a→7b) và 63,76–64,20 (trước tờ chốt).
- check_center (mọi khung, 0,05 s): lệch 0,00 px của mã vẽ. check_layout (bước 0,05 s, hở ≥ 12 px, chồng 0, ngoài vùng 0, tight 0; khung peel bỏ qua). Đo lại bằng điểm ảnh trên mp4: nội dung ổn định các tờ 539,0–540,0; phụ đề 540,0.
- Lời hơn nhạc 10,0 dB, hơn foley 15,6 dB.

## Còn mở / rủi ro
- Hàm `naive` KHÔNG hiện trên hình (dòng dài 41 ký tự không vừa x 180–900 ở cỡ mono ≥ 34 px); chỉ hiện `sliding` + dòng đỏ. Lời đọc vẫn nhắc "trong code chỉ là một dòng".
- Chữ trên tờ nhỏ nhất 34 px (nhãn/ghi chú), chip 36 px; phụ đề 40 px. Chữ đang được viết lệch tâm tạm thời (mặt nạ quét).
- Số 5 ở đầu hai mảng nhỏ nhịp 7b bị gạch bằng nét đen đè lên số (chủ ý).
- Dấu "·" đầu dòng nhãn "· không phải thời gian chạy" (nhịp 5) giữ nguyên văn script.
- Chưa nghe toàn phim; `pronunciation.tsv` vẫn `ear?`. 24 fps chưa thử trên nền tảng thật.

## Dựng lại sau khi đổi giọng đọc (2026-12-07)
Lý do: `vo.vi/` render lại để "moving_average" đọc "moving average" và "max" đọc "max" (trước là phiên âm "mu-vinh ép-vơ-rịch" / "mách"). Tổng lời 72,79 → 72,61 s (nhịp 1–4 không đổi mốc đầu; nhịp 4 −0,08 s, nhịp 5/6 dời −0,08 s, nhịp 7 −0,08 s đầu và ngắn hơn 0,1 s, nhịp 8/outro −0,18 s). Chữ trên hình, script, bố cục không đổi.
- `ALIGN=1` (Whisper) chạy lại → `words.json`. Sửa `prepare.py`: assert tổng 72,61 và `DUR == 73,81`; bảng A/CUES: nhịp 4 từ 6 viết hoa 'Tài' (Whisper nay nghe "moving average" đúng, chỉ số 15–17 giữ nguyên); nhịp 7 `b7_mach` từ 38 nghe 'Max' (chỉ số các từ khác không đổi). `SIL` = [56,60–57,05] và [63,76–64,20] (silencedetect −38 dB trên vo.vi.wav: 56,568–57,075 và 63,734–64,224; lặng đầu dời −0,55 s vì nhịp 7 đọc nhanh hơn ở đoạn giữa), `peel7b` 57,38 → 56,83. Các mốc khác trong film.js/mix.py đều tương đối theo K nên tự dời.
- Kết quả: dài 73,81 s (1771 khung, 24 fps, 1080×1920), 30 cụm phụ đề (cụm ngắn nhất 1,48 s), srt 31 mục gồm outro. check_center 0,00 px; check_layout overlap 0, tight 0, outside 0.
- Âm thanh sau `LOUDNORM_TP=-2.5 scripts/loudnorm.py` (chạy một lần): −14,0 LUFS, LRA 1,8, true peak −2,1 dBFS. silencedetect −60 dB trên mp4: 56,72–57,05 và 63,83–64,20 (khớp lời nghỉ trong vo.json).
- Đo ink trên mp4 (Python venv của Lemo): khối chữ tờ 7a 539,5; tờ 7b cặp mảng 539,5 (dòng ✗ + chữ đầu tiên 542,5: nhóm dấu ✗ + chữ căn theo nhóm, giữ nguyên thiết kế cũ); tờ 8 ghi chú 539,5; mảnh code 539,5.
- Khung mp4 đã xem nguyên khổ: 9 · 28,5 · 31 · 56,3 · 56,85 (peel 7a→7b) · 58,3 · 61,9 · 63,5 (max mới là 1 và 4 đủ) · 63,9 (peel sang tờ 8) · 66 · 68,5 · 69,2 (hai dòng ghi chú tờ 8 đã viết đủ trước peel outro 69,7).
- Còn mở: chưa nghe tai bản mới ("moving average", "max"); `pronunciation.tsv` còn `ear?`.
