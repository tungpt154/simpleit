# BUILD-NOTES — ALG-10 (sketchnote, 1080×1920, 24 fps, 83,88 s)

Dựng lại: `sh video/build.sh` (≈ 3 phút; 2013 khung, 3 worker; không render lại lời đọc; Whisper chỉ khi `ALIGN=1`). Ra `exports/alg10-khong-dung-so-thuc-de-tinh-tien.vi.mp4`, `subtitles_vi.srt` (34 cụm, có outro), `poster.jpg` (t = 7,6 s, không phụ đề: tiêu đề + hộp code hai dòng + hai kết quả + nhãn). Sau build chạy `LOUDNORM_TP=-2.5 python3 scripts/loudnorm.py <mp4>` (đã chạy).

## Việc đã làm / kiểm
- Thư viện: demo sketchnote không có sẵn trong bản sparse của `~/lemo-opuscar` → đã `git sparse-checkout add /styles/sketchnote/demo/` (chỉ thêm tệp vào cây làm việc, không sửa tệp thư viện). `engine.js` + `film.js` viết lại từ cấu trúc `demo/index.html` cho khổ dọc.
- **Font:** Kalam Bold (font của demo) thiếu 40+ ký tự tiếng Việt (kiểm bằng fontTools) → Itim (KB) + Patrick Hand (PH), đủ dấu; `tools/skeleton.py` (bản sửa của demo) tạo 238 glyph mỗi font. Itim và Patrick Hand thiếu `✓ ✗ →` → vẽ bằng nét bút (tick/cross/mũi tên), không dùng ký tự.
- `make_onscreen.py`: chạy lại `money_demo.py` + `snippet.py` bằng `python3 -I`, assert khớp `output.txt`/`snippet_output.txt`; code trên hình lấy nguyên dòng của `snippet.py` (không đổi một ký tự; dòng 34 ký tự hiện ở cỡ 44 px, rộng ≈ 560 px, không phải giảm cỡ dưới 30 px); chuỗi 57 chữ số xuống 3 dòng × 19 (ghép lại = chuỗi gốc, assert); 7.325 mode, 0.09/0.08, `[3334, 3333, 3333]`, minor unit 2/2/0/0/3 do code tính.
- `prepare.py`: assert vo.json 82,68 s, mọi chỉ số từ Whisper (bảng A, cues), ghép phụ đề mỗi nhịp = lời đọc (số bằng chữ số), ≤ 2 dòng × 30 ký tự, mỗi cụm ≥ 1,5 s (ngắn nhất 1,58 s). **Ba lặng thật** 37,10–37,38 · 46,98–47,31 · 55,70–56,08 (đúng chỗ lời đọc nghỉ; nhạc + foley = 0 theo mix.py; phần còn lại là đuôi/nền của chính file lời đọc — mix.wav trong ba khoảng: RMS −65, −68, −71 dBFS).
- `check_center.mjs` (mọi khung, 0,05 s): chữ canh giữa đã viết xong, phụ đề, nhãn đầu khung: lệch 0,00 px (số đo của mã vẽ). **Đo lại bằng điểm ảnh trên khung render của mp4** (`tools/check_ink.py`): tiêu đề 539,5; dòng code 1 và 2 539,5; `False` 539,5; outro 2 dòng 539,5; nhãn TTS 539,5; phụ đề 539,5. Ngoại lệ: dòng kết quả `0.30000000000000004` đo 547 vì vòng khoanh chữ số `4` (cố ý) kéo lệch phép đo; chữ tự nó canh theo nét mực = 540.
- `check_layout.mjs` (khoảng hở ≥ 12 px, vùng chữ x 180–900, y 250–1470; phụ đề đáy ≤ 1440): chồng 0, ngoài vùng 0, sát 1 (`dig0 | dig1`, ba dòng chữ số, hở 12 px, cố ý dày). ~170 khung đang chuyển máy được bỏ qua.
- Loudnorm: −14,0 LUFS, LRA 1,9; true peak ≤ −2,4 dBFS (`LOUDNORM_TP=-2.5`).

## Cận cảnh / tràn vùng an toàn
Không có cận cảnh > 1,08×. Đuôi dải băng tiêu đề tràn x ≈ 168–910 (trang trí; chữ trong vùng). Đáy hộp code nhịp 5 (ride 1,06×) và dòng chữ số thứ ba nằm y ≈ 1170–1200 khi máy chạy theo bút, vẫn trên phụ đề (≥ 12 px).

## Rủi ro đã biết
- Nhịp 3 (3,6 s lời đọc) mang nhiều chữ nhất phim (thẻ float, thẻ cent, hai nhãn, giỏ 5 mục); chữ ở cuối khối đọc trong ≈ 1 s khi máy đã trượt. Muốn rộng thời gian phải sửa VO (ngoài phạm vi).
- Phụ đề "Nhưng truyền thẳng float / 0.1 vào thì Decimal" ngắt cụm giữa câu (cụm ≥ 1,5 s nên phải chia).
- Chữ viết tay (Itim/Patrick Hand) ở cỡ code 44–52 px: `0` và `O` ở `ROUND_*`, `USD`… đọc được nhưng nên QA nhìn trên điện thoại thật.
- Chưa nghe toàn phim với âm thanh (chỉ kiểm số đo: RMS lời hơn nhạc 10,0 dB, hơn bút 8,1 dB; ba khoảng lặng chỉ kiểm bằng số đo). `pronunciation.tsv` vẫn `ear?`.
- Mức 24 fps chưa thử trên nền tảng thật (ngoại lệ Lemo).

## Vòng sửa sau QA (2026-12-06)
- Hook vẽ sẵn từ khung 0 (phần tử t0<0); chỉ còn nét nhấn (swash, vòng tròn "4", gạch đứt) chạy sau.
- Nhịp 3: viết nhanh hơn, giữ trang đến ~22 s trước khi whip; nhịp 4 dời sau.
- Tab "ví dụ giả định" mờ dần khi camera chạy nhanh (hết chạm dải băng cũ).
- Hàng KWD hiện trước phụ đề "KWD có 3"; nhãn miễn trừ hiện từ ~74 s đến hết (~10 s, trừ ~0,3 s lúc chuyển sang khối 10).
- Nhãn "CẦN TỰ LÀM TRÒN"; thêm "khuyến nghị: ..." dưới "QUYẾT ĐỊNH NGHIỆP VỤ".
- Nhạc: mọi sample CC0 đã kiểm (xem CREDITS, LICENSES.md).
- loudnorm: true peak -2.2 dBFS, LRA 2.0.
- Khung đã xem (full-size/montage): 0, 0.2, 0.5, 1, 3, 5, 8, 19, 20.5, 21.5, 22, 48.6, 48.9, 69.5, 70.5, 74, 77, 79.5, 80.2, 83.6. Tâm nét mực khung 0: tiêu đề/dòng code ≈539-539.5.
