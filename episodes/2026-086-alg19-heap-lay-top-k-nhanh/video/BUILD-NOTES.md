# BUILD-NOTES — ALG-19 (microgame, 1080×1920, 24 fps, 76,54 s)

Dựng lại: `sh video/build.sh` (~3 phút; 1837 khung; không render lại lời đọc; Whisper chỉ khi `ALIGN=1`). Ra `exports/alg19-heap-lay-top-k-nhanh.vi.mp4`, `subtitles_vi.srt` (31 cụm, có outro), `poster.jpg` (t = 4,2 s). Sau build: `LOUDNORM_TP=-2.5 python3 scripts/loudnorm.py <mp4>` (đo cuối: −14,0 LUFS, LRA 2,0, true peak −2,3 dBTP).

## Đã làm / kiểm
- Engine tự viết (Canvas 2D, `film.js`); thư viện chỉ cung cấp render/mux/sample. Không dùng WebGL (chất liệu là bản vẽ lại đơn giản bằng nét, vân, bước 4 px, halftone).
- Font: Titan One/Lilita One không có tiếng Việt → Be Vietnam Pro Black cho từ lệnh; JetBrains Mono tắt ligature (letterSpacing 0,2 px).
- `make_onscreen.py` chạy lại `snippet.py` và `topk_demo.py`, assert khớp `snippet_output.txt`/`output.txt`: dải heap[0] `52 52 17 52 64 88 88 88`, nhóm cuối `[95, 91, 88]`, `131`, `100000`, cây nhịp 3 `[17, 91, 52]`.
- `prepare.py`: assert mọi chỉ số từ Whisper; phụ đề ghép lại = lời đọc, ≤ 2 dòng × 30 ký tự; cụm ngắn nhất 1,44 s (nhịp 7, "sorted() thường đủ dùng."); mỗi cụm kéo đến cụm sau −0,04 s nên không có thẻ rỗng.
- Hai khung chống chồng: hàng 8 ô không đổi chỗ khi "sắp xếp" (rung theo chiều dọc, không hoán đổi, vì hoán đổi làm ô đè lên nhau); trong nhóm 3 ô, ba pha tuần tự (ô cũ nhỏ lại → ô còn lại trượt → ô mới hiện).
- `check_layout.mjs`: chồng 0, ngoài vùng 0, sát 8 (đều là khoảng cách dòng trong một khối chữ hoặc nhân vật đứng trên ô, hở 0 có chủ ý). 93 khung chuyển trò bị bỏ qua.
- Đo điểm ảnh trên mp4: tiêu đề tâm 539,5 · nhãn giả định 539,5 · thẻ phụ đề 539,5 · hai thẻ cuối nhịp 7 (x 223–856) 539,5 · thanh nhịp 5 (x 258–821) 539,5 · hàng 8 ô hook (x 234–844) 539,0.
- Lặng thật (nhạc + foley = 0, đo trong mix.py): 35,99–36,46 · 47,20–47,57 · 67,62–68,24. Lời hơn nhạc 11,0 dB (RMS), hơn foley 24,9 dB.

## Mục mở / rủi ro
- Code trong thẻ code 27 px (dòng dài nhất 38 ký tự trong 672 px); dòng 12 và dòng 14 xuống dòng, không đổi lời code. Nhãn nhỏ nhất 30 px. Dưới cỡ code 34 px của docs/04: chờ chủ kênh.
- Thẻ code (nhịp 4) hiện ~2,8 s cuối nhịp (vào 33,6 s, sau sửa QA m3); trong lúc chạy chỉ hiện từng dòng đang chạy (nguyên văn code). Người xem tắt tiếng khó đọc hết 14 dòng.
- Thanh "ngẫu nhiên: 131" vẽ 8 px (tỉ lệ thật 0,131% < 1 px) kèm nhãn `thanh nhỏ vẽ to hơn thật`.
- Dấu `>`/`<` xanh/đỏ ở nhịp 4 là chú thích so sánh (đỏ không phải "lỗi"); đỏ/xanh lá cũng dùng cho dấu ✓.
- Chuyển trò làm tối màn hình 0,24–0,27 s (đẩy vào/thu ra TV); TV tắt ở 76,0–76,4 s co chữ outro theo chiều dọc.
- Chưa nghe toàn phim; `pronunciation.tsv` vẫn `ear?`; 24 fps chưa thử trên nền tảng thật.
- Frame 0 hiện đủ chữ; từ lệnh "LẤY TOP 3!" không có hiệu ứng nảy ở khung 0.
- [Chủ kênh quyết] Cỡ chữ code 27 px / nhãn nhỏ nhất 30 px dưới 34 px của docs/04 (QA m6): giữ nguyên, chờ duyệt. Nhãn `heap[0]` ô vàng nhịp 4 dùng giãn chữ −2,6 px để hở ≥ 12 px mà không dưới 30 px.
- [Ngoại lệ] TV tắt (76,0–76,4 s) kẻ vạch qua chữ outro ~0,1 s sau khi đã đọc xong (QA m5): giữ.
