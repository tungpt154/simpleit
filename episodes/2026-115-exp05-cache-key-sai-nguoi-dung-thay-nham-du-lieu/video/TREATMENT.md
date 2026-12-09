# TREATMENT — EXP-05 "Một cache key sai khiến người dùng thấy nhầm dữ liệu"

Style: **visual-investigation** (Lemo-Opuscar). 1080×1920, 24 fps (ngoại lệ Lemo của chuỗi), giọng Hải Đăng (`assets/audio/vo.vi/vo.json`). Mốc thời gian: xem `timeline.json` (sinh bởi `tools/prepare.py`).
Viết **trước** khi đọc `DEMO.md` (không đọc DEMO.md cho tập này: cấu trúc và kỹ thuật chép từ tập 091 đã qua QA, mọi hình vẽ mới). Lưu ý trung thực: bản nháp `film.js` được viết trước tài liệu này nhưng chưa chạy lần nào cho tới khi treatment có mặt; không có hình nào được duyệt trước treatment.

## 0. Style có hợp không

Style dành cho một sự kiện thật có footage trên một đồng hồ chung. Tập này là **tình huống giả định**, không footage, không ảnh. Giữ phần **ngữ pháp bằng chứng**: log mô phỏng là "bằng chứng", thẻ chỉ thị Cache-Control là "tài liệu", sơ đồ key là "bản vẽ"; tô đỏ dòng quyết định, ✗/✓ vẽ nét, thẻ nguồn nhỏ, một màu nhấn chỉ để chỉ, cắt cứng + chớp trắng, ý kiến tách bằng thẻ giấy. **Bỏ** đồng hồ sự kiện, `T+`, tích tắc, footage, ảnh, grain trên ảnh. Thêm yêu cầu riêng của tập: chip cờ `Tình huống giả định / mô phỏng` **suốt cả phim** (y=300, giấy sáng, cùng trục 540). Nếu contact sheet cho thấy "hồ sơ" cản việc dạy, đổi sang style khác chưa dùng và ghi ở mục 9.

## 1. Ba cấu trúc ứng viên

**A. Hồ sơ sự cố theo thứ tự thời gian bằng chứng:** sự cố (hook) → log → cơ chế (một key) → cái làm key rộng ra (Vary) → hiểu nhầm Cache-Control → sửa → hai ý kiến. Mỗi nhịp thêm đúng một mẩu bằng chứng; camera đứng yên.
**B. Mở bằng bản kết luận rồi tua lại:** mở bằng key đúng `(path, user_id)` rồi tua về lỗi. Loại: hook của chuỗi phải hiện đúng sự cố, tua ngược che chữ 2–3 giây đầu, và tập không có "khoảnh khắc quyết định" thật để tua về.
**C. Đồng hồ T+ trên 4 lần gọi:** loại, log mô phỏng không có thời gian thật; sẽ bịa đồng hồ.

**Chọn A**, vì mọi khẳng định dẫn về một bằng chứng cụ thể (output mô phỏng S8, RFC 9111). "Xoay" của tập: từ "lỗi là một key thiếu" (3) sang "thêm Vary vẫn chưa đủ" (4) sang "và `private`/`no-cache`/`no-store` hay bị hiểu nhầm" (5), rồi mới sửa (6). Frame 6b **echo** hook: cũng hai dòng alice/bob nhưng bob nay nhận `Bob`.

## 2. Logline và vòng cung

*Alice và Bob mở cùng /profile; Bob thấy dữ liệu Alice. Xem log, tìm cái key chung, xem Vary và Cache-Control không cứu được, rồi sửa key.*
Setup (1) → bằng chứng log (2) → cơ chế (3) → Vary (4) → Cache-Control (5) → sửa + giá phải trả (6) → ý kiến 1 (7) → ý kiến 2 (8) → outro.

## 3. Benchmark

- **Học:** cách đơn vị xác minh đặt bằng chứng nguyên văn trên nền tối và tô đúng dòng quyết định; log như dữ liệu; thẻ nguồn nhỏ; tách "ý kiến" bằng thẻ giấy khác loại.
- **Không lấy:** tên/logo đơn vị nào; footage; bố cục ngang 16:9; đồng hồ.

## 4. Danh sách cảnh

| Cảnh | Khung | Lý do |
|---|---|---|
| 1 | Tiêu đề 3 dòng; hai thẻ request alice/bob xếp dọc; thẻ bob tô đỏ `Alice` + email | thông tin trọn từ frame 0, sự cố thấy ngay |
| 2 | Tiêu đề `4 lần gọi: 2 lần SAI`; 4 dòng log; ✗ ở hai dòng bob | bằng chứng định lượng |
| 3 | alice, bob → một ô key → một mục cache → một lần đọc DB | "hai người, một key, một mục" |
| 4 | Hai tầng: method + URL; thêm `Vary: Accept-Language`; mũi tên rơi vào mục của Alice, ✗ | Vary chỉ tách theo ngôn ngữ |
| 5 | Ba thẻ chỉ thị xếp dọc + thẻ nguồn RFC 9111 | tránh hiểu nhầm |
| 6a/6b | Thẻ code (dòng sai gạch chân đỏ, dòng đúng tô đỏ); rồi log 4 dòng OK + số + chip giá | sửa + đánh đổi |
| 7 | Thẻ giấy ý kiến + sơ đồ trang hai vùng (đặc / nét đứt) + thẻ MDN | ý kiến khác loại hình |
| 8 | Hai thẻ checklist, ô vuông trống; chip `khuyến nghị` | khuyến nghị thực hành |
| 9 | Thanh đỏ ngắn + nhãn TTS | outro |

Không có camera di chuyển, không cận cảnh; thông tin trọn từ frame đầu mỗi cảnh.

## 5. Beat sheet và cue map

Mọi mốc lấy từ `timeline.json` (bảng `A` trong `tools/prepare.py`, từ Whisper). Chuyển cảnh = cắt cứng tại `đầu nhịp − 0,15 s` + chớp trắng 4 frame; chỉ nét vẽ chạy dần. Cắt con 6a→6b tại câu "Sửa key, mô phỏng ra…". Danh sách khoá K: `b1_bob`, `b1_thay`; `b2_bon`, `b2_hai`, `b2_bob`; `b3_alice`, `b3_cung`, `b3_muc`, `b3_db`; `b4_vary`, `b4_lang`, `b4_hai`; `b5_private`, `b5_nocache`, `b5_nostore`; `b6_key`, `b6_sua`, `b6_gia`; `b7_chung`, `b7_rieng`, `b7_mdn`; `b8_nghi`.

## 6. Bảng âm thanh (xem `mix.py`)

Bed D thấp (contrabass + cello, sample CC0 của thư viện) rất nhỏ suốt phim; foley giấy (thẻ vào), bút chì (nét vẽ, tô), thump khi ✗ và khi khối DB sáng (một lần), gõ phím khi 4 dòng code hiện, vibraphone đơn khi dòng key đúng được tô (nhịp 6) và nốt kết ở outro. Không tích tắc, không ostinato (tập này không có đồng hồ). Nhạc ≈ 14 dB dưới lời, duck −10 dB khi có lời; lặng thật (digital zero) ở khoảng nghỉ lớn trước nhịp 6 và trước nhịp 7 (ý kiến) nếu có khoảng nghỉ TTS ≥ 0,25 s. Mục tiêu −14 LUFS, TP ≤ −1,5 dBTP.

## 7. Phụ đề và ràng buộc riêng

- Phụ đề = trường `text` của `vo.json` (giữ chữ Latin: cache, key, Vary, Accept-Language…), ≤ 2 dòng × 30 ký tự, mỗi cụm ≥ 1,5 s (hard-min 1,3 s), Noto Sans 700 40 px, đáy ≤ y 1440. Câu outro vào `subtitles_vi.srt` và burned-in.
- Font: Noto Sans 700, IBM Plex Mono 400/600 (OFL). Source Serif 4 không dùng trong phim này (không trích dẫn nguyên văn tiếng Anh); vẫn tải nhưng không vẽ.
- Chip cờ giả định ở **mọi** frame, kể cả outro. Không chip mã tập. Số bằng chữ số. Không hiện dữ liệu thật; tên alice, bob, `example.com` là dữ liệu giả.
- Mỗi nhịp tối đa một chuyển động chính; chữ sát nhau ≥ 12 px; kiểm bằng `check_layout.mjs` + `check_center.mjs` + xem frame.

## 8. So với demo của style

Không đọc DEMO.md; khác theo hướng đã đặt: không footage/ảnh/đồng hồ, không freeze-circle-loupe, không rewind, nhạc chỉ bed, kết là bản "đúng" (log toàn OK) thay cho bản đồ bằng chứng.

## 9. Kết quả kiểm

Contact sheet frame 0, ~19 s, ~45 s, ~64 s (khổ dọc): đọc được, "hồ sơ" không cản việc dạy; **giữ visual-investigation**. Lần xem đầu bắt được lỗi: thẻ Bob trống ở frame 0 (vi phạm quy tắc mở đầu hiện đủ thông tin; đã sửa cho hiện đủ từ frame 0) và cú cắt 6a→6b làm mất lúc tô dòng key đúng (đã dời cắt về `b6_sua + 1,55 s`). `grep visual-investigation` trên các TREATMENT: chỉ tập 091 dùng trước đó; không trùng 097–114, 116.
