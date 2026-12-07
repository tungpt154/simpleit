# BUILD-NOTES — SEC-09 (pictogram-motion, 1080×1920, 24 fps, 77,50 s)
Dựng lại: `sh video/build.sh` (chạy nền, log `video/out/build.log`; ~vài phút; lời đọc không render lại; Whisper chỉ khi ALIGN=1). Ra `exports/sec09-cors-co-phai-co-che-bao-mat-api.vi.mp4`, `subtitles_vi.srt` (31 cụm gồm outro), `poster.jpg` (t = 51,0 s, nhịp B6c). `LOUDNORM_TP=-2.5 scripts/loudnorm.py` đã chạy.
## Số đo thật
- mp4: H.264 yuv420p, range tv, 1080×1920, 24 fps, 77,50 s; AAC. Âm: **−14,1 LUFS**, LRA 1,9, true peak **−2,2 dBFS** (ebur128 trên AAC). Lời hơn nhạc 14 dB, hơn foley 12 dB.
- Màu nền đo trên mp4 sau sửa (video_png.mjs dùng `yuvj444p`; lần đầu dùng yuv444p làm màu tụt ≈7%: kem 242→224): đất nung thiết kế (217,102,58) → mp4 (214,100,53); lục (79,154,95) → (75,152,90); kem (242,236,222) → (238,235,214). Sai lệch ≤ 5 mức (làm tròn bt709 tv).
- Tương phản chữ/nền đo trên frame mp4: phụ đề B1 9,0 · B2 10,8 · B6 8,8 · B8 17,3; nhãn curl 13,4; tag 16,4; "API" trên đĩa 10,2; code 13,8; nhãn TTS 16,2 (đều ≥ 7).
- Tâm mực đo trên mp4 (cột sáng, ngưỡng 170): tag 539,5 · badge 539,5 · lbl_curl 539,5 · res_body 539,5 · cond 539,5 · phụ đề B1 539,5, outro 539,0 · cap_cors 539,5 · cap_block 539,0 · tag B8 539,5 · nhãn TTS 539,5 · "API" 539,5. Theo mã (check_center, 1551 khung): 0,00 px mọi nhóm (panel, tag, sub, nhóm hàng, chữ giữa). Nhóm hàng có dấu ✓/✗ bên trái chữ (res_read, row_bad, row_good) căn tâm theo CẢ nhóm (✓+chữ) nên riêng chữ lệch ≈ +34 px: có chủ ý.
- check_layout (bước 0,1 s, 776 khung, bỏ 21 khung chuyển cảnh): chồng 0, sát (<12 px) 0, ngoài vùng 0 (chữ + tấm + pictogram đã khai; không bắt nét mũi tên/xung/mũi tên chạy: xem bằng mắt).
- Đường lệnh curl: 34 px, khối dài nhất 33 ký tự = 676 px ≤ 720 (không phải hạ 30 px). Mọi dòng code ≤ 26 ký tự. Chuỗi code/lệnh/kết quả lấy từ `tools/onscreen.py` (assert + chạy lại: `python3 -I research/code/onscreen_sec09.py` in `b'{}'`; lệnh curl 3 dòng chạy thật: 200, ACAO app.example, body `{"data": "du lieu gia"}`, `/private` không token 401). Glyph: không thiếu ký tự (check_glyphs).
- Cụm phụ đề ngắn nhất 1,51 s ("Chỉ cho origin cần thiết."); ≤ 2 dòng × 30 ký tự, 40 px, đáy y=1440; số bằng chữ số (401); thanh tick 8 vạch không số; không chip mã tập.
- Ghi nhớ mốc: mọi mốc nhịp con lấy từ words.json (Whisper medium), không ước lượng theo tỉ lệ ký tự. "401" slam ở 44,50 s sau lặng thật (nhạc+foley = 0) trong `timeline.json` `sil` (≈0,16 s trước "401").
## Frame đã xem
Sheet nhỏ (360 px/khung) ở t = 0, 4, 7,5, 9,5, 13, 16,9, 20, 21,5, 23,5, 26, 29, 31, 38, 40,6, 44, 45,3, 47,5, 50,5, 55, 57,5, 60,3, 64, 70; full-res: t = 0 (bản dựng đầu), 70 (mp4). Khung trên mp4 trích tại 0 · 5,5 · 10,5 · 13 · 20 · 23,5 · 29,6 · 37 · 39,9 · 44,7 · 46 · 50,8 · 55 · 60,3 · 64 · 70 · 75 (đo số; xem 29,6/44,7/55/60,3/70 bằng mắt). KHÔNG xem bằng mắt: từng khung chuyển cảnh (hàng trượt 0,3 s), 75 s outro full-res, đầu/giữa/cuối của mọi nhịp con.
## Lệch / rủi ro / việc còn mở
- Chưa nghe toàn phim với âm thanh; chưa xem full-speed. Phát âm CORS/curl/GET/API/401 `ear?` (pronunciation.tsv).
- B7b `row_good`: giữ 59,53→61,08 (≈1,55 s + 0,3 s chuyển) < 2,4 s dự kiến: chữ 24 ký tự, đọc được nhưng sát; ✓ vẽ ở 60,48.
- Hook frame 0: `✓ đọc được` hiện sẵn (✓ pop ở 3,2 s) để frame 0 đủ thông tin (luật 1) thay vì "bật ≈3,2" của storyboard. Xung yêu cầu đã chạy giữa đường ở frame 0.
- B3 `other.example` hai vai: B2 thẻ dưới (máy chủ) vs B3 client Python tự khai; phân biệt bằng pictogram (ngăn xếp máy chủ vs tờ giấy + tam giác) và caption `(b) client Python gửi origin B`; vẫn dễ nhầm, QA cân nhắc.
- B5: nhãn `OPTIONS: hỏi trước` đặt phải mũi tên 1 ở x 340–~690 (storyboard x 560–900) vì hai mũi tên đặt đối xứng (x=300/780); B5/B4 chip `Mô phỏng` đặt góc phải khung trình duyệt (ở B5 không có chốt chặn).
- B3c: trình duyệt mờ + ✗ không chữ; "Mô phỏng" ở B4b/B5 theo storyboard.
- Phụ đề: ở B1 phụ đề hiện ngay từ khung 0 (không fade).
- Khung 24 fps chưa thử trên nền tảng thật.
- Engine tự viết (thư viện không có `demo/engine.js` cho style này); storyboard ghi "chép engine từ demo" không thực hiện được.
- Nhạc/foley tự tổng hợp; nhịp 108 BPM không khoá theo lưới (mốc cắt theo lời).
## Sửa sau delta fact-check (2026-12-07)
- md1: cụm phụ đề nhịp 6 ngắt lại "Đường dẫn riêng, / không có token, trả 401," và "dù origin được phép. / Có token thì được dữ liệu."; md2: "hay không." (dấu chấm). Dựng lại: LUFS −14,1, true peak −2,2 dBFS, LRA 1,9; tâm mực phụ đề 539,5 (t=46) và 539,0 (outro). Cụm ngắn nhất vẫn 1,51 s.
- Đã xem full-res (sheet 540 px/khung) khung chuyển cảnh tại 6,39 · 24,75 · 51,99 · 61,2 và outro 76,0: hàng trượt không che chữ đang cần đọc (chữ chỉ bị cắt giữa chuyển trượt 0,3 s); outro đủ nhãn TTS, phụ đề 2 dòng, 8 tick vàng.
## Sửa sau QA (2026-12-07)
- M1: build.sh có bước cuối mã hoá lại hình `-g 48 -movflags +faststart` (âm thanh copy). Kiểm bằng đọc atom: `ftyp(0) moov(32) free mdat` → moov TRƯỚC mdat. m9: 39 keyframe (≈2 s).
- M2: `Không chặn việc gửi` hiện 27,2 → 29,0 (≈1,8 s); `Trình duyệt chặn JS đọc phản hồi` từ 29,0 đến hết nhịp (≈3,4 s).
- M3: `dữ liệu giả` hiện cùng `b'{}'` từ ≈21,27 và giữ qua B3c đến 24,6 (≈3,3 s).
- M4: B3c giấy-Python tâm 381, trình duyệt mờ + ✗ tâm 674: bbox cụm 297–783, tâm 540 (đo trên mp4: giấy 297–464).
- m1: B6c hai hàng bù +1,5/+6,5 px: đo trên mp4 bbox mực cả hàng = 540,0 (hàng 1 246–834, hàng 2 217–863).
- m2: `row_good` vào 59,18 (≥1,7 s rõ chữ); m3: `arr2` vào 39,8 (≈2,0 s); m5: thẻ ID lùi vào x=240 (cách mép tấm 26 px), đĩa mờ dần trong khoảng giữa hai cột nên không bị cột cắt nửa vòng; m6: chip `Mô phỏng` nâng 12 px; m8: poster trích từ mp4 (nền (76,152,90) khớp mp4 (75,152,90)).
- Đo lại: −14,1 LUFS, LRA 1,9, true peak −2,2 dBFS; check_center 0,00 px; check_layout chồng 0/sát 0/ngoài 0. D18 giữ nguyên (không đổi chữ/pictogram). Không có chữ mới.
- m7 (cỡ chữ nhỏ) là mục mở đã biết; chưa nghe âm thanh.
## Sửa phát âm API/curl 2026-12-07
- Người nghe yêu cầu: API đọc kiểu Anh "ây-pi-ai", curl đọc một từ /kɜːrl/. `pronunciation.tsv`: API → `ay pee eye`, curl → `cur l`. Chỉ tổng hợp lại nhịp 1, 6, 8 (nhịp có API/curl; seed 0/0/2 như cũ, thử ≤3 seed); wav các nhịp khác giữ nguyên, gap 0,3 s/outro-gap 0,6 s như cũ (không có gap-before/trim-tail trong lần render gốc). Ghép lại vo.vi.wav/mp3 + vo.json bằng script tạm (cùng logic render.py).
- Độ dài VO: tổng 76,52 → 76,84 s; nhịp 1 6,24 → 6,16; nhịp 6 9,60 → 9,76; nhịp 8 11,44 → 11,68. Mốc mới: n1 0,00 · n2 6,46 · n3 14,92 · n4 24,82 · n5 32,64 · n6 42,22 · n7 52,28 · n8 61,46 (hết 73,14) · outro 74,04–76,84. mp4 77,83 s.
- Sửa `tools/prepare.py`: assert tổng/outro/DUR; chỉ số từ Whisper nhịp 1 (+1 vì "curl" nghe thành 2 từ "câu lở"); `b6_giu` chữ đầu 'd' (Whisper nghe "dữ"); xung B1 (req/resp/ok) +0,1 s (1,9/3,1/3,3); cụm "Vậy CORS làm gì?" vào 5,01 (sớm 0,35 s so với Whisper), t1 = đầu nhịp 2 − 0,03 → cụm này 1,42 s (≥ 1,3 s tối thiểu, < 1,5 s trước đây); `tick_done`/`rows_stop0` = outro + 0,28; mix.py đường âm lượng 73,7/75,5 → 74,0/75,8. Chữ phụ đề không đổi (so SRT: chữ giống hệt; chỉ mốc đổi).
- Đo lại (ALIGN=1): −14,1 LUFS, LRA 1,9, true peak −2,1 dBFS (ebur128 trên mp4); faststart `ftyp moov free mdat`; check_center 0,00 px; check_layout chồng 0/sát 0/ngoài 0 (779 khung). `Không chặn việc gửi` 27,22–28,86 (1,64 s); `dữ liệu giả` B3 giữ nguyên quan hệ với nhịp 3.
- Chưa nghe; Whisper-vi nghe API nhịp 6 là "IPI" (nhịp 1, 8 là "API") — NGHE nhịp 6 đầu tiên. ASR chỉ là gợi ý; người nghe là phán quyết cuối.
