# QA — Xóm Chè chờ ba giờ

2026-11-05 · QA độc lập lần 2, trên MP4 mới `exports/2026-035-ds35-xom-che-cho-ba-gio.vi.all.mp4` (md5 cfa7e83e…, ghi 00:57 ngày 05-11). Script v4 đã qua fact-check. Không dùng ảnh/json cũ trong exports/; frame trích mới vào thư mục tạm.

**Verdict: HÌNH ĐẠT, không còn blocker/major. gates.qa = `pending` (chờ con người nghe VO/nhạc, mục Q1). Chưa ai nghe giọng đọc; QA này KHÔNG nghe VO.**

## Xác minh các thay đổi người sửa tự báo

| Mục | Kết quả |
|---|---|
| M1 nhịp 2 (2.6–8.7s) | **Đã sửa.** Đo trên frame 5.5s (1080×1920), khoảng cách tâm nhà từ xóm Chợ (490,985): Chè (490,570) = ~415px; Gốm ~240; Lụa ~240; Chài ~205. Chè xa nhất ~1.7× các xóm còn lại, mũi tên Chè dài nhất, nhà Chè đặt trên đồi (mái xanh chân đồi). Từ ~6.2s tiêu đề đổi thành `Xóm Chè → (đi về ~3 giờ) → Đình Sinh`, khớp từng ký tự `content.json` (không phải chữ trong script, nhưng không thêm số liệu; "~3 giờ" là minh hoạ đã ghi ở mô tả). Bỏ mây/đường nền không làm mất nghĩa: ý "xa nhất" đọc được từ độ dài mũi tên + nhãn. Không chồng hình mới (nhãn xóm Chợ cách mũi tên ~50px, bà Thơm cách mũi tên ~100px). Nhẹ: tiêu đề nhịp 2 "Làng Đình Sinh · 5 / xóm" rớt chữ "xóm" xuống dòng 2 (m1 bên dưới). |
| m1 nhịp 11 (48.7–55.7s) | **Đã sửa.** Đường dynamic đi từ ô "người dùng" vòng xuống rồi lên mũi tên vào đáy ô edge; thư chạy tiếp edge → origin (frame 51–52s). Nhãn "người dùng" và "static content" cách nhau ~40px ở crop gốc, đọc tách được. |
| m2 nhịp 6 & 12 | **Đã sửa.** Bảng giá cũ gạch chéo đỏ hiện ở nhịp 6 (cạnh bà Thơm và quầy, khe ~20–25px, không chạm) và ở nhịp 12 (cùng khách nhỏ); bà Hai/hình nhắc có mặt (gốc dưới, mờ). Quầy edge nhịp 6 (~38s) có chéo đỏ trên cuốn danh mục. |
| m3 nhịp 10 | **Đã sửa.** Quầy edge có cuốn danh mục, người dùng (nón vàng) ở hàng origin, bà Thơm ở hàng edge; hai hàng mũi tên cùng số lượt. |
| m4 nhịp 14 | **Đã sửa.** Cartouche đỏ son, chữ kem, 4 dòng, hết chữ "kho." mồ côi; con dấu nằm trên ô kem nhỏ (cố ý, đọc được). Khách nhỏ cách váy bà Thơm. |

## Lỗi còn lại (minor, không chặn)

| # | Mức | Mốc | Lỗi |
|---|---|---|---|
| m1 | minor | 0.6–6.2s | Tiêu đề nhịp 2 "Làng Đình Sinh · 5 xóm" ngắt dòng làm "xóm" đứng một mình dòng 2. |
| m2 | minor | cue 11.22–14.04s, 22.44s, 31.14s, 40.12s | Phụ đề ngắt giữa cụm ("Gộp / cả danh sách", "bản / sao", "Cái / giá", "Quầy nhánh / là edge"). Tồn tại từ QA 11-04, chưa sửa. |
| m3 | minor | nhịp 13 | Title nhiều chữ ngắn hơn 0.3s/từ; chữ trùng phụ đề. Cần người xem tốc độ thật. |
| m4 | minor | nhịp 6, ~22–34s | Bảng giá/khách/quầy sát nhau (khe ~20–25px); đạt check-layout (tight 0) nhưng khá chật. |

## Kiểm chồng hình

Phương pháp: (a) 83 frame mỗi 1s toàn video, crop vùng art 1080×1700, ghép 4×2 (11 tấm, ~500px/khung, đọc từng khung); (b) 5 crop độ phân giải gốc (hộp nghi ngờ) tại 5.5s (full), 27s, 52s, 58s, 72s; (c) 18 frame chuyển cảnh tại +0.1/+0.2/+0.4s sau mốc đầu nhịp 2, 6, 10, 11, 12, 14 (không thấy frame lẫn hai cảnh, chữ đè nhau); (d) tự chạy `video/tools/check-layout.mjs`: "captions 31; >2 lines 0; <1.2s 0; cue overlaps 0; layout frames 240; layout errors 0; tight 0". Công cụ bỏ qua nền/đồi nên chỉ tham khảo; kết luận dựa vào mắt.

Kết quả: không có chồng hình/chạm mép ngoài ý đồ ở nhịp 1–15. Bóng mờ nhân vật/nền xuyên giấy ở nhịp 9–13 là phong cách. Nhãn TTL cách đáy sách ~20px (không chạm). Hộp tiêu đề/phụ đề trong safe zone; không nhãn ngoài vùng art; không thấy nhấp nháy mạnh. Hook 0–3s rõ khi tắt tiếng (tiêu đề "Bà Thơm xem danh mục — mất ba giờ đường" + bà Thơm leo đồi).

## Kỹ thuật

| Hạng mục | Kết quả |
|---|---|
| Video | H.264 1080×1920, 24 fps (ngoại lệ Lemo, đã ghi), 82.958s; AAC 48kHz stereo. Trong mục tiêu 70–90s. |
| Âm lượng | ebur128: −14.0 LUFS integrated (xem log), LRA 2.5 LU, true peak −1.7 dBFS. Không clip. |
| Audio không đổi | Giải mã s16le 48k stereo: md5 `c1fbf684d7e2d14d436ed8fe0530467e` = giá trị người sửa báo (khớp). `-c copy` ADTS: `5aee41dfbcb8f5babc3285462a2aa4f3`, KHÁC "3a8fb908…" người sửa báo; có thể do cách trích/đóng gói ADTS khác, nhưng không tái lập được số đó. Bằng chứng giải mã (c1fbf684) khớp và độ dài giữ nguyên, nên coi audio không đổi; người dùng có thể xác nhận bằng cách nghe. |

## Nội dung

- Phụ đề `captions/ds35.vi.srt` (31 cue, không đổi từ 00:32 ngày 05-11): khớp script v4 từng nhịp, thuật ngữ CDN/origin/edge/latency/static/dynamic content/TTL/purge đúng; ≤ 2 dòng; không chồng cue. Cue cuối 77.54–79.48 rồi outro 79.84–82.40.
- Chữ trên hình khớp script đã pass; không thêm số liệu/benchmark/tên nhà cung cấp.
- Nhãn OPINION: câu kết nhịp 14 nằm trong cartouche đỏ và lời đọc. Không có EXPERIENCE.
- Outro: "Làng hư cấu / Giọng đọc TTS" + "Follow kênh và ấn thích để không bỏ lỡ video mới!" đủ.
- publish.md: dòng "Làng Đình Sinh là làng hư cấu…" và dòng TTS có mặt cho các nền tảng.
- PII: toàn hình vẽ và chữ kịch bản, không có PII/credentials/màn hình thật.

## Frame đã xem (đối chứng)

Mỗi giây 0–82s (83 frame, 11 tấm 4×2); full-res 2.0s, 5.5s; crop gốc 27s, 46s (trích nhưng không dùng riêng), 52s, 58s, 72s; hàng 3.5–8.5s (n3–n8, 540px); 18 frame chuyển cảnh nêu trên.

## Việc còn mở

- **Q1 (con người, bắt buộc trước publish): nghe toàn bộ MP4 0–82.96s**: giọng TTS, thuật ngữ (danh mục, cụ Bá, xóm Chè, CDN, origin, edge, latency, static content, TTL, purge, "Khác với làng"), nhịp ngắt, nhạc không lấn lời; pronunciation.tsv còn `ear?`. Chưa nghe, không ghi nhận là đã nghe.
- Tuỳ chọn: sửa m1/m2 (ngắt dòng tiêu đề, ngắt cue phụ đề); không chặn.
- Preview safe zone/24fps trên app nền tảng trước khi đăng. Không tự đăng.
