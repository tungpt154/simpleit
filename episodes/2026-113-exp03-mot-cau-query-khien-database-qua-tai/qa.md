# QA — 2026-113-exp03 "Một câu query khiến database quá tải"

Ngày: 2026-12-09 · Bản kiểm: `exports/exp03-mot-cau-query-khien-database-qua-tai.vi.mp4` · Kết luận: **PASSED** (0 blocker, 0 major, 5 minor; còn nợ: người nghe VO)

## Kỹ thuật (ffprobe/ffmpeg)
- 1080×1920, 30/1 fps, H.264 High yuv420p (tv), AAC-LC 48 kHz stereo, 79,333 s (2380 khung); video/audio cùng start 0, cùng duration (không lệch A/V). ~5,3 Mbps, 54 MB.
- Độ ồn: −14,1 LUFS tích hợp, LRA 2,4 LU, true peak −2,0 dBTP (đạt ≤ −1,5). Không clip.
- Nhấp nháy: YAVG đổi lớn nhất 7/255 giữa 2 khung liền kề (t=64,4–64,6), không có strobe.

## Nội dung
- Chữ/số/code trên hình khớp script v1.1 và storyboard: 3.032 / 30.041 / 300.050 / 3.000.044, 77 bước, 3.324 → 4.472 KiB, plan SCAN/SEARCH, `idx_email`, `idx_email_lower`. Không số ms, không °C, không mã tập. Số bằng chữ số.
- Hook (khung 0): cờ "Tình huống giả định / mô phỏng", thẻ "Đơn hàng của khách", "Bảng orders: 1.000 → 1.000.000 dòng", "Đồng hồ tải: hình minh hoạ" có từ khung đầu. Cờ giả định hiện suốt 0–79,3 s (đã kiểm từng khung 1 s + 2 fps).
- Phụ đề: 33 cụm, ≤ 2 dòng, mỗi cụm ≥ 1,5 s, khớp cột VO; `captions/` = `exports/subtitles_vi.srt` (giống byte). Câu outro nằm trên thẻ trên, không phải phụ đề đáy (đúng thiết kế).
- Nhãn: "Gợi ý của mình" (OPINION) còn trên hình và trong VO; "Ví dụ SQLite; engine khác có thể khác"; "(một lần chạy, mô phỏng)"; "Giọng đọc tạo bằng TTS (AI)" hiện từ nhịp 11 đến hết, cùng outro cố định "Follow kênh và ấn thích / để không bỏ lỡ video mới!".
- PII/nhạy cảm: không có (dữ liệu giả, không tên công ty).
- Mô tả có dòng TTS: chưa có (`publish.md` chưa tạo, thuộc bước publisher-prep).
- License: `assets/LICENSES.md` đủ font OFL, sample CC0, giọng Hải Đăng (xác nhận 2026-11-27), foley tổng hợp. Đạt.
- Style: thermal-camera, không trùng 097–112 và 116 (dataviz); 114, 115 chưa có TREATMENT nên chưa đối chiếu được (cần kiểm lại khi hai tập xong).

## Căn giữa / safe zone (đo trên mp4, mực sáng, 2 khung/s, 160 khung)
- Cờ y 262–314: tâm 539,5 mọi khung. Cửa sổ đo (viền) x 178–901: tâm 539,5. Phụ đề đáy: tâm 539,5 mọi khung. Thẻ outro/thẻ trên: tâm 539,5.
- Không có mực ở mép <40/>1040 px, không có mực dưới y 1445. Phụ đề đáy ≤ 1440.
- Ngoại lệ đo được (xem minor 2, 3).

## Chồng hình
Xem từng khung chính (hook, 11 nhịp, outro, khung chuyển 43–46 s và 64–66 s ở 540×960 và frame 0 ở 1080×1920). Không có chữ/khung đè nhau ngoài ý đồ.

## Lỗi
| # | Mức | Thời điểm | Mô tả | Đề xuất |
|---|---|---|---|---|
| 1 | minor | 13–15 s | Hộp trắng khoanh `customer_id` ăn vào ký tự cuối "WHERE" ("E") và "id" sát mép hộp. | Nới hộp 4–6 px mỗi phía hoặc khoanh có khe. |
| 2 | minor | 16–18,5 s, 45,5–49 s | Bảng số: hàng sáng chỉ là hàng đầu nên tâm mực bright lệch +19…+39 px; cả khối bảng vẫn tâm ~539 (hàng mờ). Hai cột nhãn "không index/có index" (50–54,5 s) tâm ink 524,5 do độ rộng nhãn khác nhau, cột tâm ~538. | Chấp nhận (nội dung bất đối xứng, đã căn theo cột); ghi chú trong storyboard nếu muốn chặt 1 px. |
| 3 | minor | 43,5 s | Dòng "3.000.044 →" đang gõ dở, bbox lệch tâm tạm thời (−103 px) trước khi "77 bước" hiện. | Khoá bề rộng dòng từ đầu hoặc fade cả dòng. |
| 4 | minor | 64,4–64,6 s, 64,5–65,5 s | Cửa sổ đo nháy tối ~0,15 s rồi mới hiện nửa SEARCH; nửa SEARCH chỉ xuất hiện ~0,7 s sau khi VO nói "SEARCH" (cụm bắt đầu 63,66 s) và được thay ngay bằng cảnh gợi ý ở 65,5 s. Khung "SEARCH" ngắn, khó đọc. | Dời nửa SEARCH lên khớp từ "SEARCH" hoặc kéo dài beat 9 thêm ~0,5 s. |
| 5 | minor | toàn phim | Cỡ chữ phụ đề 40 px, code 34 px, nhãn thang/ghi chú nhỏ (~28–30 px) dưới mức docs/04 (nội dung ≥ 44, code ≥ 36). Đã ghi là mục mở của series (khung 720 px đối xứng). Hook khung 0 chưa có nhãn "SQLite 3.54" (thang màu mờ dần hiện sau ~1 s; câu "mô phỏng bằng SQLite 3.54" nói ở 5–8,6 s). | Chủ kênh quyết mục mở; hook đủ thông tin chính, không cần sửa nếu chấp nhận. |

## Chưa kiểm được (cần người)
- **Nghe VO toàn bộ**: mọi dòng `pronunciation.tsv` đều `ear?`. Ưu tiên nghe: "explain query plan", "search" (SEARCH), "lower email", "SQLite ba chấm năm mươi bốn", "file" ở nhịp 8 (Whisper nghe thành "phai tố"), "customer id". Nhạc không lấn lời chỉ xác nhận qua số đo (LRA 2,4 LU), chưa nghe.
- Chạy `en_check.py` và mô tả `publish.md` (nhãn TTS) ở bước publisher-prep.
- Kiểm lại style 114, 115 khi có TREATMENT.

Điều kiện: không publish trước khi người nghe xong VO.

## Sửa theo phản hồi người nghe 2026-12-09

Chỉ đổi cách phát âm, chữ của script/VO/phụ đề/hình KHÔNG đổi (srt giữ nguyên chữ, chỉ mốc thời gian dịch theo lời đọc mới).
- SCAN: chữ HOA bị đọc/ASR nghe "scrn". Đổi cột tts thành `scan` (chữ thường): ASR tiếng Việt nghe đúng "scan" ở nhịp 5 và 9 (3/3 hạt giống), en_check PASS. Áp ở nhịp 5 và 9 (VO chỉ có hai chỗ). SEARCH đã là `search` từ trước, ASR nghe đúng "search" (nhịp 9; nhịp 6 đã ổn).
- "file to hơn" (nhịp 8): "to" bị đọc như tiếng Anh (ASR nghe thù/tù/too old/tool, 0/6 với cách ghi "file"/"file,"/"tờ o"/"tooo"). Đổi cột tts của "file" thành `phai lơ`: "to" ra thanh ngang đúng, ASR-vi nghe "... phải lơ to hơn" ở 5/6 hạt giống; "phai" đứng một mình bị nghe thành "phải" nên không dùng. Chọn hạt giống 3 (nghe "to hơn", ít lệch ở các từ khác).
- Render lại chỉ nhịp 5 (seed 1), 8 (seed 3), 9 (seed 3); các nhịp khác giữ nguyên file wav. Độ dài VO 77,84 s -> 78,32 s; video 79,83 s (<= 88 s). True peak -2,3 dBTP (<= -1,5). Tâm x=540 (đo -0,5 px ở mọi khung nghỉ); check layout SẠCH. Đã xem khung 33 s (nhịp 5), 53 s (nhịp 8), 62 s (nhịp 9).
- Còn nợ: người nghe phải nghe lại "scan" (nhịp 5, 9) và "phai lơ to hơn" (nhịp 8); ASR không thay tai người. Gates không đổi.

## Sửa giọng đọc nhịp 5, 8, 9 (2026-12-09, theo phản hồi người nghe: nhịp 5 có hai giọng khác nhau)
- **Nguyên nhân:** lần sửa SCAN / "file to hơn" trước đó dùng script vá riêng tổng hợp lại nhịp 5, 8, 9 mà không truyền giọng, nên `lib.synth` dùng mặc định "Thanh Bình". Đo MFCC so với bản tổng hợp chuẩn của cả hai giọng: nhịp 5, 8, 9 gần Thanh Bình, 9 nhịp còn lại gần Hải Đăng. Lỗi nằm ở tác nhân sửa và ở việc không kiểm giọng sau khi vá. Không phải lỗi của script gốc.
- **Đã làm:** tổng hợp lại nhịp 5 (hạt giống 5), nhịp 8 (hạt giống 4), nhịp 9 (hạt giống 4) bằng Hải Đăng, giữ nguyên chữ và cách ghi phát âm (`scan`, `phai lơ`). Ghép lại `vo.vi.wav`, `vo.json`, dựng lại bằng `ALIGN=1 build.sh`. Bản giọng cũ giữ ở `/tmp/exp03_vo_backup_thanhbinh` (ngoài repo).
- **Kiểm sau sửa:** cả 12 nhịp phân loại gần Hải Đăng. Lời đọc 78,0 s, phim 79,5 s, −14,1 LUFS, true peak −2,4 dBTP, `layout.mjs` sạch, chữ trên hình không đổi.
- **Còn nợ (người nghe):** MFCC chỉ là thước đo sơ bộ, người nghe là phán quyết cuối về giọng. ASR trên mp4 nghe nhịp 8 là "filer to hơn" (không phải "phải lơ to hơn" như lúc thử riêng); chữ "to" vẫn nghe ra "to hơn", cần tai xác nhận "to" thanh ngang. Mốc nhịp 8, 9 và outro trong `publish.md` lệch tối đa khoảng 0,3 s so với timeline mới.
