# BUILD-NOTES — ALG-11 (risograph, 1080×1920, 24 fps, 74,75 s)

Dựng lại: `sh video/build.sh` (~6 phút; 1794 khung; không render lại lời đọc; Whisper chỉ khi `ALIGN=1`). Ra `exports/alg11-ung-dung-ban-do-tim-duong-ngan-nhat.vi.mp4`, `subtitles_vi.srt` (31 cụm, có outro), `poster.jpg` (t = 4,5 s, khung hook: tiêu đề + đồ thị đủ trọng số + hai dòng so sánh + nhãn "ví dụ giả định" + phụ đề trọn câu "Vậy máy tìm đường ngắn nhất thế nào?"; dựng bằng `POSTER_T=4.5 sh video/build.sh`, mặc định trong build.sh vẫn 48,4 nên LUÔN đặt POSTER_T). Sau build: `LOUDNORM_TP=-2.5 python3 scripts/loudnorm.py <mp4>` (đã chạy: −14,0 LUFS, LRA 1,7, true peak −2,0 dBTP).

## Style
Không dùng `map-explainer` (cần dữ liệu địa hình/ảnh vệ tinh thật; tập chỉ có đồ thị/lưới giả định). Dùng `risograph` (lý do ở TREATMENT.md). Engine: `riso.js` chép nguyên; `draw.js` đổi khổ 1080×1920; `film.js` viết mới; render bằng `tools/video_png.mjs` (PNG, có `w:1080,h:1920`).

## Đã kiểm
- `make_onscreen.py`: chạy lại `shortest_path_demo.py` và `snippet.py` (python3 -I), assert khớp `output.txt`/`snippet_output.txt`; thứ tự mở ô lấy bằng cùng phá hoà `(f, g, (x, y))`: 55/10 (không tường), 92/82 (tường), chi phí 9/25.
- `prepare.py`: phụ đề ghép lại = lời đọc (bỏ `*` hai phía), ≤ 2 dòng × 30 ký tự; 31 cụm, ngắn nhất 1,44 s ("tốn 10 thay vì 2."). Chữ Whisper nghe sai nhiều chỗ (Dijkstra, heapq, Valhalla): chỉ lấy THỜI GIAN, kiểm bằng thời gian tăng dần.
- `check_center.mjs` (mọi khung, 0,05 s): lệch 0,00 px. Đo lại trên khung mp4 (ink bbox): tiêu đề 539,5 · phụ đề 539,0–539,5 · nhãn giả định 539,5 · đồ thị nhịp 1 539,5 · lưới nhịp 5 540,0 · thẻ code/engine 539,5 · outro 539,5 · nhãn TTS 539,5 · ba dòng tóm tắt 539,0–539,5 · cụm nhãn Dijkstra/A* nhịp 7 x 190–887 (neo mép 190 và 890).
- `check_layout.mjs`: chồng 0, ngoài vùng 0, sát (< 12 px) 0; 48 khung đang chuyển máy được bỏ qua (cuộn đồ thị ở 7,42 và 14,2, thẻ rơi ở nhịp 8, 0,12 s đầu mỗi cảnh); tiêu đề nhịp 3 trễ 0,45 s để không chạm đồ thị đang trượt (đã xem khung 14,25/14,5/14,7).
- Lời hơn nhạc 10,0 dB (RMS), hơn foley 21,5 dB. Ba lặng thật (nhạc + foley = 0): 13,78–14,28 · 44,52–45,03 · 48,92–49,36.

## Rủi ro đã biết / còn mở
- Code nhịp 4: cỡ 28 px (dưới 34 px của docs/04; đã ghi mục mở của series), dòng `heapq.heappush(pq, (d + w, v))` xuống dòng; **khai báo đồ thị, gọi hàm và assert (dòng 15–22 của snippet.py) không hiện** — nội dung code hiện ra nguyên văn, chỉ bớt dòng; hiện đủ phải bỏ highlight hoặc tách hai nhịp.
- Nhãn nhỏ nhất 30 px (nhãn phụ). Cỡ ô lưới 56 px (nhịp 5–6), 38 px (nhịp 7).
- Chưa nghe toàn phim; `pronunciation.tsv` vẫn `ear?` (A* đọc "a", h đọc "hát", Dijkstra đọc "Đây-xờ-tra", OSRM). 24 fps chưa thử trên nền tảng thật.
- Nền giấy sau mux limited-range hơi xám hơn bản xem trước (bt709 tv range).
- `[S3]` trong nhãn "Đường chim bay là ví dụ h cho đường bộ [S3]" không hiện trên hình (mã nguồn nội bộ).

## Sửa sau QA (2026-12-06, lần 1)
- M1 poster: đổi sang khung hook t = 4,5 s (xem trên). Build lại cần `POSTER_T=4.5`.
- M2 thẻ code: chữ 28 px, giãn chữ 0 (trước 0,25) nên dòng dài nhất `if d + w < dist.get(v, 1e9):` kết thúc ≈ x 874, cách mép trong thẻ ≈ 20 px; dòng sáng x 198–882 (hở 12 px mép trong, 18 px mép ngoài); thẻ vẫn x 180–900, tâm 540.
- M3 nhịp 7: hai nhãn tên "Dijkstra" và "A*" hiện CÙNG lúc (t = 51,08 s, không gõ), neo mép 190 và 890; số "92 nút"/"82 nút" vẫn tới theo lời. Đo ink mỗi 0,25 s: tâm 538,0–540,0 từ 51,25 s; riêng khung 51,0 s (1 khung, chữ "Di" đang hiện) 521.
- Chữ đang gõ canh giữa nay quét từ giữa ra hai phía (TX/RUNS trong film.js) → tâm luôn 540 (m1, m4: đo 539,0–539,5). Dòng thứ tự mở A,C,B,D,E canh lại theo phần đã hiện: tâm 539,5–540,0 (m2). Lưới nhịp 5–6 thêm khung mảnh 4 px (x 252–828) nên tâm 539,5 ngay cả khi mới có chấm (m3); nhãn "Lưới 10x10…" và "số nút phụ thuộc cách phá hoà" hiện nguyên cụm.
- Còn lại (đo trên mp4): khung chuyển ở 39,0 s (tấm hồng quét qua, `f = g + h` đang vào) đo ink 333 vì tấm hồng/xanh quét, đã ghi như hiệu ứng riso; khung 70,5 s tâm 537 (outro đang tới, 1 khung).
- Mục CHỦ KÊNH QUYẾT: code nhịp 4 cỡ 28 px (< 34 px của docs/04), chỉ dòng 1–14 của snippet; giữ nội dung. Giật tấm hồng ~10 px ở 48,6–49,3 s là hiệu ứng riso chủ ý: giữ.
- Kiểm: check_center 0,00 px mọi nhóm; check_layout overlap 0 / tight 0 / outside 0; ffprobe 1080×1920, h264/aac, 24 fps, 74,75 s; ebur128 −14,0 LUFS, LRA 1,7, TP −2,0 dBTP (loudnorm.py LOUDNORM_TP=-2.5 chạy đúng một lần trên bản mux mới).
