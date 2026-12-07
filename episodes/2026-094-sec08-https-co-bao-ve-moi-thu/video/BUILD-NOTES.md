# BUILD-NOTES — SEC-08 HTTPS có bảo vệ mọi thứ? (circuit-board, 1080×1920, 30 fps, 68,00 s)
Dựng lại: `sh video/build.sh` (render PNG 3 worker ~5 phút; lời đọc không render lại; Whisper chỉ khi ALIGN=1). Ra `exports/sec08-https-co-bao-ve-moi-thu.vi.mp4` (crf 22, 17 MB), `subtitles_vi.srt` (30 cụm, có outro), `poster.jpg` (t = 4,0 s, khung có tiêu đề, thẻ kết nối, response, code).
Engine: Canvas 2D viết mới (`film.js`); `font.js` = bộ nét Latin của demo + phần mở rộng tiếng Việt viết cho tập. Không chép world/city/house/charger/loss, timeline, camera, nhạc của demo. Âm thanh tự tổng hợp (mix.py). Không dùng events.mjs, levels.js.

## Số đo thật (trên mp4 xuất ra)
- Container: H.264 High, yuv420p, tv range, bt709, 1080×1920, 30/1 fps, 68,00 s (2040 khung); AAC LC. `faststart` do mux.sh.
- Loudness (ebur128 trên AAC): −14,0 LUFS, LRA 2,0 LU, true peak −2,4 dBTP (≤ −1,5; scripts/loudnorm.py, LOUDNORM_TP=−2,5). Lời hơn nền 16,6 dB (RMS khi đọc).
- Nền/range: sau khi sửa `video_png.mjs` (PNG -> yuvj444p full range, bài học SEC-05; bản đầu bị nén dải hai lần: tối +10, sáng −10), đo lại khi giải mã đúng: pour (33,105,67) so với thiết kế #1C6A44 (28,106,68) + ánh sáng khoá; laminate (7,27,18) so với #05190F (5,25,15); silk tối đa 255. Min/max khung 0/255.
- Tương phản chữ/nền (đo trên khung mp4): chữ silk trong tấm laminate 16,1–16,7:1; phụ đề 15,8:1 (≥ 7:1). Chữ rời trên pour (4,4:1) đã bị phát hiện ở bản đầu và sửa bằng tấm keep-out tối sau mọi khối chữ.
- Tâm mực (pixel mp4, mục tiêu 540 ± 1): tiêu đề B1 539,5; tag 539,5; khung kết nối 539,5; nhóm ổ khoá+chữ 539,0; resp_card 539,5; khối code A 539,5 (căn trái, tâm khối); h2 539,5; threats 539,5; hedge2 539,5; h4 539,0; bind4 539,5; not4 539,5; lbl_pipe 539,5; code C 539,0; h6 539,5; infer_note từng dòng 539,5; out_scope 539,5; h7 539,5; code D 539,5; ctx7 dòng 1 539,5 / dòng 2 538; s1 539,5; s2 539,5; s3 539,5; op8 539,5; src8 539,5; nhãn TTS 539,5; viền hai cụm pad (hai hộp) 253 và 826 → 539,5; phụ đề 538,5–541,0 (các khung mẫu 0,2–66 s; ±1,5 do bearing của glyph, outro 541). Ngoặc silk bên phải hàng DV (x 930–950) là chi tiết lệch có chủ ý, không phải cụm chính.
- check_layout (hộp chữ, 638 khung đứng yên): 0 chồng, 0 sát < 12 px, 0 ngoài x 180–900, 0 lệch tâm. Công cụ không bắt nét vẽ/pad/trace/via: đã xem bằng mắt các khung full-res (liệt kê dưới).
- Phụ đề: ≤ 2 dòng × 30 ký tự, 40 px Be Vietnam Pro SemiBold (khung đo vừa 720 px, không phải thu nhỏ), y 1328–1442, cụm ngắn nhất 1,52 s.
- Lettering: `tools/check_font.mjs` → danh sách ký tự thiếu glyph RỖNG (47 chuỗi). Proof đọc được ở cỡ dùng thật (dấu ắ ữ ộ ợ ề không dính); KHÔNG cần dự phòng Be Vietnam Pro cho chữ trên bo. Chuỗi code lấy từ `onscreen_sec08.py` (python3 -I, assert pass, dòng dài nhất 24 ký tự). Không có "TLS 1.3" trong hình (assert).

## Lệch storyboard / STYLE (có chủ ý, đã ghi ở TREATMENT)
1. `err_cap` ("Sai tên miền thì thường bị báo lỗi chứng chỉ") BỎ khỏi hình B3b (storyboard cho phép, vì trùng nguyên văn phụ đề cùng lúc, và không đủ thời gian đọc cùng `err_box`). Chữ vẫn có trong phụ đề. Bảng chữ vẫn liệt kê `err_cap`; fact-check không bị ảnh hưởng (chỉ bớt chữ).
2. Chữ trên bo nằm trong **tấm laminate tối** (keep-out) thay vì in thẳng lên pour, để đạt ≥ 7:1.
3. `cert_bind` giữ đến hết B3 (storyboard: mờ ra ở B3b) để đủ thời gian đọc; `code_B` mờ lúc lỗi.
4. **Detail callout (vòng tròn bản vẽ lắp ráp) ở B4 KHÔNG làm**; ba hàng pad là ba tấm silk viền (liền / nét đứt). Cặp trace TLS có clearance (khe giữa không đồng) đúng ngữ pháp. B7a: đường bao HTTPS nhỏ ngoài khối ứng dụng không vẽ (sẽ thêm chữ "HTTPS" ngoài bảng).
5. Nhãn `HTTP`/`TLS` ở B2 không có đường dẫn (leader) tới trace vì hết chỗ; hai nhãn nằm phía trên đầu trace tương ứng. Có thể gây mơ hồ nhẹ.
6. Các câu dài tách dòng cố định (threats: "Chống nghe lén ·" / "sửa đổi · giả mạo"; tag ví dụ: "Ví dụ minh hoạ ·" / "máy local · Python 3"; …). Nội dung chữ không đổi.
7. Camera: locked hold + đẩy ≤ 2,5%, whip dọc trace 0,30 s (motion blur 180°, 18 sub-frame), 7 lần ở 7,12 / 16,70 / 22,76 / 31,22 / 37,60 / 45,82 / 53,56. Không DoF; vignette chỉ mép. Không matched cut, không crash zoom (không cần).
8. Subtitle plate dùng font Be Vietnam Pro (OFL), không phải silkscreen.
9. B8 kết: LED ở y 1560 (dưới phụ đề), không phải y 1180 như storyboard, vì y 1180 nằm trong khung ý kiến/nguồn lúc hiển thị. LED sáng hổ phách yếu sau khi ánh sáng tắt (65,0–67,5 s).
10. Không có khoảng lặng digital zero (đúng storyboard); B8c chỉ còn drone + nốt dài.

## Thời gian đọc chữ trên bo (tools/check_read.mjs → out/read.txt; quy tắc ký tự ÷ 15 + 1,5 s; tối thiểu 1,5 s)
Mọi mảnh ≥ 1,5 s (sau khi rút thời gian plot xuống 0,6 s và đẩy mốc xuất hiện sớm). **19 mảnh còn dưới quy tắc ký tự ÷ 15 + 1,5 s** (đều ≥ 1,5 s), do lời đọc ngắn (nhịp 3 chỉ 5,76 s chứa 2 khối code + khung nguồn): `code_B` 1,9 s (cần 5,4), `err_box` 1,6 s (cần 5,4), `code_C` 3,1 s (cần 5,0), `not4` 3,0 (3,6), `out_scope` 1,6 (3,5), `ctx7` 3,0 (3,5), `op8` 2,8 (3,5), `src2` 3,3 (4,0), `src3` 2,3/2,5 (3,7), `hedge2` 3,7 (4,0), `card_authz`, `bind4`, `src5`, nhãn TTS 2,9 (3,0)… Phần mở đầu (B1) ≥ 7 s. Phương án nếu cần thêm: tăng nhịp VO (vo.json đã chốt, không làm) hoặc bỏ `rutgon`/`src3`.

## Khung đã xem (mp4 xuất ra, trích tv→pc đúng; sheet + khung full-res) 
Hook 0,2 / 1,5 / 3,0 / 5,5; B2 8,5 / 10,5 / 12 / 14 / 15; whip 7,27 / 16,85 / 22,91 / 31,37 / 37,75 / 45,97 / 53,71 (blur, không khung đen); B3 17,5 / 19,5 / 21,5 / 22,5; B4 25 / 27 / 29 / 30,5; B5 33 / 35 / 36,5; B6 40 / 43 / 44,5 / 45,6; B7 49 / 51 / 52,5; B8 56 / 58 / 60 / 62,9; outro 64,5 / 66. Pad đỏ chỉ ở lỗi Hostname mismatch (≈20,5 s, một lần). Ánh sáng trong đoạn TLS là ẩn dụ (không chữ giữa đường, không "mã hoá" lộ ra).

## Việc còn mở
- Chưa thử 30 fps trên nền tảng thật (đăng bản nháp trước).
- `pronunciation.tsv` còn `ear?` (RFC chín tám bốn sáu, H T T P, H T M L, XSS, Let's Encrypt): người nghe quyết.
- Giấy phép gốc của mô hình VieNeu: chủ kênh bổ sung (như SEC-03).
- Bản đầu của `video_png.mjs` nén dải hai lần: nếu sửa build, giữ `yuvj444p` + `LEMO_COLOR=bt709`.
- QA độc lập chưa chạy: `status.yaml` gates.qa = pending.

## Sửa sau delta fact-check (2026-12-07)
- L1: glyph `§` trong font.js vẽ lại: hai móc S chồng lệch (giữa kép), cao hơn chữ hoa (y −2,5..12,5), không còn giống chữ S; xem full-res ở dòng nguồn src2/src3/src5/src8 (khung 16 s, 21,8 s): đọc rõ "§9.7", "§4.3.3–4.3.4". Không đổi chữ.
- L2: `research/code/onscreen_output.txt` chạy lại `python3 -I onscreen_sec08.py` → "max line length = 24 - OK".
- B3 (nhịp 3, 5,76 s): `code_B` và `err_box` nay nằm hai tấm riêng, cùng hiện song song (không thay nhau); `code_B` giữ đến hết nhịp, lỗi sớm hơn 0,2 s (break 20,3 s). Chữ không đổi. Kết quả check_read: code_B 4,17 s (cần 5,37, trước 1,9 s), rutgon 4,07 s, err_box 1,80 s (cần 5,43, trước 1,6 s) → `err_box` VẪN dưới quy tắc ký tự ÷ 15 + 1,5 s (nhưng ≥ 1,5 s); do lời đọc nhịp 3 chỉ 5,76 s. Còn 18 mảnh toàn phim dưới quy tắc (đều ≥ 1,5 s).
- Đo lại sau dựng lại: −14,0 LUFS, LRA 1,9, true peak −2,4 dBTP; yuv420p tv bt709 30 fps 68,00 s; check_layout 0 chồng / 0 sát / 0 ngoài / 0 lệch tâm; tâm mực các khối chính 539–539,5 (các dòng "lệch" trong check_ink là vùng đo dính viền/ngoặc/ánh sáng, đã kiểm bằng mắt). Dòng nguồn full-res: không chồng, đủ hở.

## Sửa sau QA (M1-M4, m1-m6)
- M1: build.sh thêm bước cuối `-c copy -movflags +faststart` + kiểm atom: ['ftyp','moov','free','mdat'] (moov trước mdat).
- M2: khung đứt infer_note 388-544 (cách chữ dòng 2 >= 12px). M3: nhãn B3 dời lên y=510, plate cert_bind 590-730 (khoảng hở >= 20px).
- M4: err_box giữ từ 20.35 đến ~27.1 s (qua whip, sang beat 4, mờ dần từ 26.6 s) = ~6.7 s; không đổi chữ. out_scope 43.0, fence 43.2 (kéo sớm hơn). code_B vẫn ~4.2 s; các mảnh ngắn khác (xem out/read.txt) chưa đủ quy tắc đọc, không giữ qua whip vì thiếu chỗ.
- m1: nhãn Máy chủ x=803 (đối xứng 540 với Trình duyệt x=320... lệch tâm cụm đã đo); tiêu đề/plate 180-900; phụ đề outro -1.5px; khung đôi lề trong 6px, srcPanel thêm đệm.
- Đo lại: LUFS -14.0, LRA 2.0, TP -2.4 dBFS; check_layout 638 khung sạch.

## Bản sửa sau QA delta
- M5: plate h6 dời đáy 374 -> 396; plate h7 đáy 456 -> 486 (đuôi chữ cách viền >= 12 px, tâm 540); khung infer_note dời xuống 410-566 để không chạm h6.
- m1: nhãn "Máy chủ" trả về tâm 760 (đối xứng 320/760 quanh 540). Đo trên mp4 22,5 s: chữ "Trình duyệt" 189-439 (tâm 314), "Máy chủ" 678-852 (tâm 765), trung điểm 539,5; cả hai trong 180-900 (chữ).
- m2: pad ra của ống D dời lên (ống 826-864, pad 874), chuỗi `<b>hi</b>` dời xuống y 938: hở rõ giữa đỉnh ống và chữ.
- code_D không kéo dài (không có khoảng trống trong nhịp); ghi nhận.
- Đo trên mp4 xuất: ink 18,5 s 185-894 (tâm 539,5); 22,5 s 176-903 (539,5); 44 s 177-902 (539,5, h6 181-898); 52,5 s 176-902 (539,0). check_layout 638 khung sạch; LUFS -14,0, LRA 2,0, TP -2,4 dBFS; atom ['ftyp','moov','free','mdat']; VO và SRT không đổi.

## Bản sửa sau QA delta lần 2 (m2)
- Lần trước dời nhầm ống dưới. Nay: pad vào dời lên y=538 (ống 538-550), `in7` (`<b>hi</b>`) ở y=580, ống dưới của bộ lọc bắt đầu y=664 (đầu 650 -> 664). h7/code_D không đổi.
- Hở đo trên mp4 (pixel, 52 / 52,5 / 53 s): đáy vòng pad -> đỉnh mực chữ 15 / 15 / 15 px (mực 568-618); đáy mực chữ -> đỉnh viền ống dưới 18 / 18 / 18 px (viền 636).
- check_layout sạch; -14,0 LUFS, TP -2,4 dBFS; atom ['ftyp','moov','free','mdat']; VO/SRT không đổi.
