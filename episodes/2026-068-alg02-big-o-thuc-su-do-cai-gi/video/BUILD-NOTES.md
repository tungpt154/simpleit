# BUILD-NOTES — ALG-02 (dataviz, 1080×1920, 24 fps, 75,50 s)

Dựng lại: `sh video/build.sh` (exit 0, ≈ 1,5 phút; render 1812 khung, 2 worker). Ra `exports/alg02-big-o-thuc-su-do-cai-gi.vi.mp4`, `subtitles_vi.srt` (32 cụm, có outro), `poster.jpg` (t = 19,7 s: đồ thị thang n ≤ 1000 + "b gấp 10 lần a" + thẻ code đủ 9 dòng, không bút).

## Kiểm
- `ffprobe`: h264 yuv420p tv bt709, 1080×1920, 24 fps, 75,500 s (= vo 74,36 + giữ 1,14 s); AAC. Loudness −14,1 LUFS (LRA 1,6), peak −1,8 dBFS.
- `prepare.py` assert lời đọc 74,36 s và từng chỉ số từ Whisper trong bảng `A` (đã khớp chữ mong đợi); 32 cụm phụ đề ≤ 2×30 ký tự, NFC, ≥ 1,5 s, không đè hai khoảng lặng.
- `onscreen_alg02.py`: chuỗi số/chữ trên hình (code, output, thang trục, bảng 5 thanh, `3,000005`) tính + assert với `output.txt` → `video/onscreen.json`.
- `check_center.mjs` (mọi khung, bước 0,05 s, tâm nét mực `actualBoundingBox`): tiêu đề, cờ, phụ đề, câu trả lời, ghi chú, outro, nhãn TTS: lệch 0,00 px. `check_clusters.mjs`: khối code 9 dòng tâm 540,00; cụm 5 thanh (đủ nhãn + thanh + giá trị) tâm 540,00 (x 207–873).
- `check_layout.mjs` (khoảng hở ≥ 12 px): chồng 0, sát 0; còn 13 mục ngoài vùng an toàn, đều có chủ ý: nhãn `n`, `a(n)` lúc đẩy vào ×1,2 (15,65–16,85 s) và thẻ code trượt ra phải (62,7–62,95 s). 192 khung đang chuyển máy (pedestal, vụt ngược, đẩy/kéo) được bỏ qua khỏi kiểm.
- `silencedetect` trên mp4 cuối (−55 dB, 0,4 s): 31,69–32,13 và 67,20–67,64. Trong mix.wav các lớp nhạc/foley/nền = 0 tuyệt đối ở 31,59–32,33 và 67,11–67,65; chỉ còn tạp âm nền ~−48 dBFS của chính file lời đọc (khoảng nghỉ tự nhiên). Nhạc cận im lặng 41,4–41,9: chỉ cắt nhạc.

## Khung đã xem (extract độ phân giải đầy đủ 1080×1920 qua `still.mjs`, bảng 330–400 px/ô; poster xem nguyên khổ)
0,0 · 0,5 · 2,0 · 3,6 · 5,3 · 7,9 | 9,0 · 10,4 · 10,7 · 11,9 · 12,9 · 13,9 | 15,0 · 15,45 · 16,0 · 16,8 · 16,9 · 17,5 · 17,9 · 18,2 · 18,3 · 18,8 · 19,0 · 19,6 · 19,7 | 20,2 · 20,6 · 20,7 · 21,0 · 22,7 · 24,5 · 27,5 · 29,0 | 30,6 · 33,0 · 34,9 · 36,5 · 37,9 · 38,7 | 39,5 · 40,5 · 41,5 · 43,0 · 45,2 | 47,4 · 48,2 · 49,2 · 50,0 · 51,0 · 52,0 · 53,2 | 55,0 · 55,9 · 56,9 · 57,5 · 59,0 · 59,95 | 60,3 · 60,7 (giữa vụt ngược) · 61,3 · 61,4 · 62,0 · 62,8 · 63,3 · 64,5 · 66,0 · 67,4 · 67,9 · 68,4 · 68,5 · 69,0 · 69,5 · 70,0 · 71,0 · 72,5 · 72,8 · 74,0 · 74,5 · 75,4.
Lỗi đã sửa sau khi xem: bút che hook (đổi chỗ/cỡ); vòng khoanh lấn chữ; chữ trang cũ lộ dưới dải phụ đề (thêm dải giấy dưới y 1340 và dải che mép trên khi pedestal); tick trục chồng khi đổi thang (mờ theo khoảng cách); nhãn `a(n)/b(n)` ra ngoài x 900 và đè nhau (mờ lúc đổi thang, kẹp vào trong); phụ đề đầu thiếu ở frame 0; poster rơi vào khung đang chuyển.

## Lệch khỏi storyboard (ghi để QA)
1. Đẩy vào S3: ×1,2 (không phải ×1,25) quanh tâm plot; S6 đẩy ×1,15 quanh số `100`. Nhãn `n`, `a(n)` tràn x 900 ≈ 1 s (đã ghi ở mục "Chỗ lệch" của storyboard).
2. Phụ đề cụm "Vì thế Big O bỏ hằng số nhân / và số hạng nhỏ." kết thúc 31,58 s (storyboard 32,30) để không đè khoảng lặng 31,59–32,33; cụm "Ví dụ 3n² + 5n + 7" bắt đầu 32,42. Ghi "3" bắt đầu 32,44 (sớm hơn 32,68 của storyboard): "3" là âm đầu tiên sau lặng, các ký tự sau vẫn bám lời "ba … cộng … bảy".
3. Thẻ code ở S9b trượt ra bên phải (storyboard chỉ nói "trượt ra khỏi khung"); plot đổi thang về n ≤ 12 ngay dưới câu trả lời (y 405–505 dòng 46 px).
4. Dải giấy phủ y ≥ 1340 suốt phim (che các trang bên dưới); nhãn TTS (y 1376) và phụ đề nằm trong dải này, cố định theo màn hình. Phụ đề căn giữa x = 540, Newsreader 40 px, vạch mảnh phía trên (không kicker).
5. Bút chì là đạo cụ màn hình, vẽ nhỏ (0,42×) để không che chữ; ở S9a bút ẩn trong cú vụt ngược (mờ chuyển động dọc, 5 mẫu chồng).
6. Chip "b ít bước hơn" hiện lại ở nhịp 9 (64,96–66,2 s) theo bảng nhịp; không có "chip bằng nhau" ở nhịp 9.
7. Thang 3 dùng n ≤ 1100, y ≤ 1,1 triệu (b vượt mép ở n ≈ 1049; assert trong `onscreen_alg02.py`). Tick 100/5000/… của thang 2 và 1 mờ dần khi đổi thang; nhãn `n = 10` có mặt cả nhịp 2 và nhịp 9.
8. Nhịp 7: nhãn hàng canh trái x 207 và giá trị cuối thanh; cụm 5 thanh tâm 540,00 khi đủ 5 hàng (từng hàng mọc ra làm tâm cụm *chưa đủ* lệch trái cho tới khi hàng cuối hiện, đúng như nội dung chưa có).
9. Mốc `b7_o*` theo đường bao năng lượng (Whisper thiếu một chữ "O"), đã ghi ở storyboard.

## Chưa làm / còn mở
- Chưa nghe toàn bộ phim, chưa chạy ASR lại trên mp4 cuối; chưa nghe "timeit/profiler" (Whisper nghe thành "tay M.I.T/P.R.O. Filer") và "bích ô" cho QA.
- `readcheck.mjs` chưa chạy (nhiều chữ viết tay hiện < 3 s ở nhịp 4–8; storyboard đã ghi các cụm phụ đề ngắn).
- Cỡ chữ code 34 px / phụ đề 40 px thấp hơn docs/04 (đã ghi ở storyboard). Hai chữ "đo" khoanh vòng nằm trong tiêu đề có nghiêng ở frame 0 — đúng treatment.
- Chưa đối chiếu với poster demo bằng contact sheet cạnh nhau (DIRECTOR §11), chỉ làm theo bảng 6 mục của TREATMENT §10.

## Lưu ý về độ tươi của danh sách khung
Danh sách khung ở trên xem trước các sửa cuối (thêm dải che mép trên chỉ khi zoom = 1, giãn dòng nhịp 4/7, nhãn `100000` dời lên). Sau các sửa đó chỉ xem lại poster (19,7 s) và 21 khung của mp4 (0,5 · 4,5 · 10,7 · 12,9 · 15,45 · 16,9 · 17,5 · 17,9 · 18,3 · 19,0 · 20,7 · 59,95 · 60,3 · 60,7 · 61,3 · 63,3 · 67,9 · 68,5 · 69,5 · 72,8 · 74,5) từ bản dựng trước sửa cuối; check_layout/center chạy lại trên bản cuối (sạch). Nhãn `100000` cạnh chấm a(n) ở n = 1000 (ngay trên đường xanh, y ≈ 733–754) cần QA nhìn lại trên bản cuối.
