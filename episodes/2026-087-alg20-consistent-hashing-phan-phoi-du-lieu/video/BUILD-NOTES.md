# BUILD-NOTES — ALG-20 (risograph, 1080×1920, 24 fps, 78,13 s)

Dựng lại: `sh video/build.sh` (render PNG 3 worker ~4 phút; lời đọc không render lại; Whisper chỉ khi `ALIGN=1`). Ra `exports/alg20-consistent-hashing-phan-phoi-du-lieu.vi.mp4`, `subtitles_vi.srt` (31 cụm, có outro), `poster.jpg` (t = 3 s, khung hook: tiêu đề + hai thanh; đặt `POSTER_T`). Sau build: `LOUDNORM_TP=-2.5 python3 scripts/loudnorm.py <mp4>`, rồi đo lại true peak.

## Đã làm / kiểm
- Thư viện: `git sparse-checkout add /styles/risograph/demo/` (chỉ thêm tệp vào cây làm việc); chỉ `riso.js` được chép nguyên; `film.js` viết mới cho khổ dọc, vẽ 3 bản (R xanh, G vàng, B san hô).
- Font: Be Vietnam Pro + JetBrains Mono (OFL), kiểm bằng fontTools: Be Vietnam Pro không có `→` nên mũi tên trong chữ Việt vẽ bằng nét.
- `make_onscreen.py`: chạy lại `snippet.py` và `consistent_hash_demo.py` (python3 -I), assert khớp `snippet_output.txt` / `output.txt`; hình học vòng (vị trí điểm, chủ sở hữu 720 ô, ô đổi chủ) tính bằng đúng `h/build_ring/lookup`, assert 2049 khoá đổi, 400 điểm, 1,81/0,30, 1,10/0,88, mọi ô đổi chủ đều sang E.
- `prepare.py`: assert phụ đề ghép lại = lời đọc, ≤ 2 dòng × 30 ký tự, cụm ngắn nhất 1,38 s (mục tiêu 1,5 s, do lời đọc nhanh ở nhịp 4).
- Ba lặng thật (nhạc + foley = 0): 34,37–34,89 · 44,29–44,84 · 54,36–54,82 (lấy từ silencedetect của `vo.vi.wav`).
- `check_center.mjs` (1549 khung): lệch 0,00 px (số đo của mã vẽ); đo lại bằng điểm ảnh trên mp4 xem báo cáo.
- `check_layout.mjs`: chồng 0, ngoài vùng 0, sát 5 (khoảng cách dòng trong cùng khối chữ, 10–12 px). 80 khung đang quét chuyển cảnh bỏ qua.
- Lời hơn nhạc 10,0 dB, hơn foley 19,6 dB.

## Rủi ro / mở
- Code 32 px (dưới 34 px của docs/04); chữ nhỏ nhất 30 px; phụ đề 40 px.
- Nhịp 4 là hình khái niệm (4 điểm thật, vòng 1 điểm/nút); nhịp 5 mới là 100 điểm/nút.
- Chưa nghe toàn phim với âm thanh; `pronunciation.tsv` vẫn `ear?`. 24 fps chưa thử trên nền tảng thật.
- Hạt/chấm bán sắc có thể nhoè ở bitrate thấp của nền tảng; xem frame mp4 ở 100%.

## Kết quả cuối
- mp4 H.264/AAC 1080×1920, 24 fps, 78,125 s; −14,0 LUFS, LRA 2,1, true peak −0,5 dBFS (đỉnh ở ~0,3–0,6 s đầu, sau 0,6 s ≤ −2,8; VƯỢT −1,5, cần xử lý) (đo lại sau `scripts/loudnorm.py` với `LOUDNORM_TP=-2.5`).
- Đo tâm nét mực trên khung mp4 (check_ink.py): tiêu đề 539,5 · phụ đề 539,0–539,5 · outro 539,5 · khối chữ chốt 540,0.
- Đã xem khung mp4 ở t = 0,5 · 5 · 13 · 16 · 20 · 23 · 27 · 31 · 34,5 · 36,5 · 38,8 · 40 · 41 · 43 · 47 · 52 · 56 · 60 · 63 · 67 · 70 · 72 · 75 · 77 và khung chuyển cảnh 9,7 · 18,15 · 25,75 · 34,4 · 44,35 · 54,3 · 65,9 · 73,45.

## Sửa theo QA 2026-12-06 (M1–M3, m1–m4)
- Nhịp 3: bỏ parallax ngang (tâm ink 539,5–540,5 mọi 0,25 s). Nhịp 5: chú giải `nút cũ`/`nút E` tâm 539. Nhịp 4 và 7: nhãn nút A–D đặt trong lòng vòng, `h(key)` trong vòng: bbox cụm 539,5 (nhịp 4), 539–540 (nhịp 7 đầu). Outro: bản xanh -2 px, bản san hô +6 px: bbox hai bản 540. Phụ đề giữ cụm thêm 0,12 s: 0 khung rỗng (quét 24 fps, 0–73,4 s). Bỏ dấu "·" nhịp 8. Poster = t 3 s.
- Còn: lúc vòng 100 điểm hiện (60,2–60,7 s) chấm hiện dần theo cung nên bbox tạm lệch tới +5 px; sau 61 s 539,5.
