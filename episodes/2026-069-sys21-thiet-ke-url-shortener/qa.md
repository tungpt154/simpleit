# QA — 2026-069-sys21-thiet-ke-url-shortener (QA độc lập, 2026-12-06)

**Kết quả: PASSED sau QA lần 2** (lần 1: FAILED, 1 major + 4 minor; lần 2: 0 blocker, 0 major, 2 minor còn lại). Không sửa video; chỉ báo lỗi.
Bản kiểm: `exports/sys21-thiet-ke-url-shortener.vi.mp4`, `subtitles_vi.srt`, `poster.jpg`; đối chiếu `script.vi.md` (fact-check passed), `storyboard.md`, `assets/audio/vo.vi/vo.json`, `video/TREATMENT.md`.

## Lỗi
| # | Mức | Timestamp | Mô tả | Đề xuất |
|---|---|---|---|---|
| 1 | **major** | ≈38,8–39,4 s (B5) | Chữ số lớn của hiệu ứng "nhiễu glyph" (hiện `21`, `97`, `0*`, `X/`) trồi lên chạm/đè dòng `10.000.000 URL →` phía trên (thấy rõ ở 38,8 và 39,0). Trong lúc đó số hiện sai (`21`, `97`) trước khi chốt `15`; lệch trái, không căn giữa như trạng thái cuối. Trạng thái cuối `15 trùng mã` (≥ 39,5 s) sạch. | Dịch hàng số xuống dưới dòng `10.000.000 URL →` ngay từ đầu (đủ hở ≥ 12 px) hoặc dựng số trong ô có chiều cao riêng; xem lại cả cửa sổ scramble của `62^7` (B3 ≈12,5 s). Hiệu ứng nên chỉ dùng ký tự chữ số trong khoảng hợp lý hoặc ngắn hơn. Render lại, QA lại. |
| 2 | minor | 12–13,5 s; 16–16,5 s; 50–57 s | Hộp mực lệch tâm 6–10 px (hàng `aB3dE9x → https://…` của bảng; lưới 62 ô khi đang sáng nhóm; dòng `✗ 301 → lượt bấm có thể thiếu` có biểu tượng ✗ lệch trái). Cụm hai thẻ vẫn đối xứng. | Căn lại theo nét mực gồm cả ký hiệu, hoặc ghi lệch có chủ ý vào storyboard. |
| 3 | minor | 65–74 s (B9) | VO nói "kiểm tra đích" nhưng không có chữ "Kiểm tra đích / cảnh báo" trên hình; dòng nguồn "Georgiev & Shmatikov, arXiv 2016" trong script không hiện; dòng nghiên cứu hiện `token 5–6` (không kèm "ký tự", "brute-force") trên hình. Không sai sự thật nhưng thiếu so với script. | Bổ sung hoặc ghi lý do bỏ vào storyboard (delta fact-check). |
| 4 | minor | toàn phim | True peak −2,2 dBTP (mục tiêu treatment −2,5); loudness −14,1 LUFS, LRA 1,7: đạt. | Có thể bỏ qua hoặc chuẩn hoá lại. |
| 5 | minor | `publish.md` | Chưa có `publish.md`/mô tả cuối; mô tả nháp trong storyboard đã có dòng "Giọng đọc tạo bằng TTS (AI)". | publisher-prep hoàn thiện; kiểm nghe danh sách trong storyboard "Kiểm nghe". |

## Bảng kiểm
| Mục | Kết quả |
|---|---|
| Chữ/số trên hình khớp script (`62^7 = 3.521.614.606.208`, `601946852247`, `15`, `10.000.000`, 301/302, nhãn) | Đạt (trừ #3 thiếu). Chữ mới khai trong storyboard "delta". |
| Phụ đề khớp VO/vo.json | Đạt: mốc cue khớp `vo.json` (9,02; 14,12; 22,58; 32,72; 40,78; 46,52; 61,36; 65,10; 74,52), số bằng chữ số, cụm ≥ 1,8 s. Outro không burn, có trong `.srt`. |
| Nghe TTS (phát âm, nhịp) | **Không nghe được trực tiếp** (QA này chỉ phân tích hình/số). Danh sách nghe trong storyboard (ex-am-pồ, u a eo, ri-đai-rếch, cát, bờ-rút phót) còn mở cho người. |
| Nhãn Ý MÌNH / giả định / mô phỏng / TTS (AI) | Đạt: `Ý MÌNH` B4, B6, B7; `Giả định thiết kế`, `Ví dụ minh hoạ`, `Mô phỏng (seed 2026, URL giả)` + "không phải số liệu thật"; `Giọng đọc tạo bằng TTS (AI)` ở outro. |
| PII/nhạy cảm | Đạt: chỉ `example.com`, chuỗi giả, không tên dịch vụ. |
| Kỹ thuật | h264 + aac, 1080×1920, yuv420p, 24 fps (đúng ngoại lệ Lemo trong docs/04), 82,6 s ≤ 100 s. |
| Âm lượng | −14,1 LUFS, TP −2,2 dBFS, không clip. Im lặng B9a ≈66–71 s đúng treatment. |
| Hook t=0 | Đạt: link dài + mũi tên + link ngắn + hai nhãn, trọn khung, không cận cảnh cắt; không chip mã tập. |
| Căn giữa x=540 (đo nét mực trên bản mp4 mỗi 0,5 s) | Đạt: cụm chính −0,5…0 px ở hầu hết khung; lệch chỉ ở con dấu `Ý MÌNH` (có chủ ý, mép phải ≤ 888) và #2. Toast phụ đề căn giữa (xem khung), mép dưới ≈ 1440. Outro đối xứng. |
| Vùng an toàn, cỡ chữ | Đạt: nội dung x 184–895, y ≈ 330–1230; nhãn nhỏ ≈ 30 px (sát ngưỡng). |
| Chồng hình | Rớt: #1. Các khung còn lại sạch. |
| Nhấp nháy | Không có nhấp mạnh; có chớp ngắn do scramble (#1) và CRT-off cuối (nhẹ). |
| TREATMENT §10 trung thực (≥ 4/6 khác demo) | Đạt: tự nhận 4 chắc + 2 một phần, đã nêu rõ phần trùng (whip pull-out, CRT-off). Khớp phim thực tế (không có nhân vật con trỏ gõ, mở đầu khác, nhiều cảnh chữ ký khác). |

## Sửa sau QA lần 1 (2026-12-06) — CHƯA qua QA độc lập; `gates.qa` giữ nguyên
Dựng lại bằng `video/build.sh` (check-layout: SẠCH, lệch tâm tối đa 0,00 px); xuất lại `exports/` (mp4, srt, poster). Không sửa script/VO; không có chữ mới.
- **#1 (major) + delta fact-check minor:** bỏ hoàn toàn nhiễu glyph ở số quan trọng: `62^7 = 3.521.614.606.208` (hiện thẳng, fade 0,2 s từ 20,25 s), `15` ở B5 (hiện cùng `trùng mã` từ 39,2 s, hạ baseline 10 px để hở ≥ 12 px với dòng `10.000.000 URL →`, căn tâm nhóm), ID `601946852247` ở B4. Còn nhiễu chỉ ở ô mã `aB3dE9x`/`q7Zk0Pe` (chữ+số, không phải số liệu). Đo B5 39,5 s: tâm −0,0 px; hàng 15 + `trùng mã` căn giữa.
- **#2:** bảng B2 (khung 13,0 s): −0,5 px (trước +7,5…+8; còn sửa nền tô sáng cột mã tràn 12 px ra ngoài thẻ và vạch ngang lệch); dòng `✗ 301 → lượt bấm…` (58,2 s): 0,0 px (trước +3; đo theo bề rộng nét mực của ký hiệu ✗/✓). Lưới 62 ô (16–16,6 s): hình học đã đối xứng (mép 184–896 → 0,0 px); độ lệch ≈10 px chỉ do nhóm ô đang sáng (A–Z rồi 0–9 lệch về một phía) — hiệu ứng nhấn có chủ ý, không đổi.
- **#3:** B9 đã có `Kiểm tra đích / cảnh báo` (từ 73,55 s, khớp VO; QA lần 1 lấy mẫu trước thời điểm đó); dòng nguồn `Georgiev & Shmatikov, arXiv 2016` nay hiện từ 67,95 s và giữ suốt B9 (trước chỉ ≈0,5 s). Không thêm chữ mới.
- **#4:** `LOUDNORM_TP=-3.0` → true peak −2,8 dBTP, −14,1 LUFS, LRA 1,8 (đo ffmpeg ebur128).
- **#5:** thuộc publisher-prep, không đụng.


## QA lần 2 (độc lập, 2026-12-06) — PASSED
Bản kiểm: `exports/sys21-thiet-ke-url-shortener.vi.mp4` đã dựng lại; tự trích khung (12–14, 16–17, 19–22, 38–40, 50–58, 66–76, outro 79–82,5 s) và xem ở độ phân giải đầy đủ.
- **Major cũ (#1) đã sửa:** 38,8–39,3 s không còn nhiễu glyph; dòng `10.000.000 URL →` sạch, `15` + `trùng mã` hiện từ ≈39,2 s (khớp lời "15"), tâm ≈ 541–542 px, hở rõ với dòng trên. Không còn số sai (21/97).
- **62^7:** `62^7 =` hiện từ ≈20,15 s, số `3.521.614.606.208` fade đủ ≈20,5 s, hiện thẳng, không nhiễu; khớp lời "mũ" (20,25 s). Phụ đề "62 mũ 7" bắt đầu 19,04 s nên có độ trễ ≈1 s với hình (xem minor M1).
- **Căn giữa:** thẻ B2, lưới 62 ô, 7 ô, số lớn, thẻ 301/302, B9, B10, outro và phụ đề đều đối xứng quanh 540 (đo trên khung ≤ ±2 px); hộp B2 và dòng `✗ 301 →…` đã hết lệch. Không đo tự động bằng numpy (môi trường thiếu), dựa trên khung phóng to.
- **B9:** có `Kiểm tra đích / cảnh báo` (từ ≈73,5 s, khớp lời "kiểm tra đích") và dòng nguồn `Georgiev & Shmatikov, arXiv 2016`. Dòng nghiên cứu dựng dần theo từng dòng.
- **Chữ mới:** không phát hiện chữ ngoài bảng storyboard.
- **Chồng hình:** không có chồng chữ/khung ở khung mẫu; chỉ có chuyển động lưới 62 ô lúc 19,2 s (ô `h` chạm ô `g` trong lúc rơi, thoáng 1 khung, ngoài ý đồ nhưng rất nhẹ; M2).
- **Phụ đề:** khớp `vo.json`/`words.json`, số bằng chữ số; chữ nhỏ nhất ≈ 30 px; nội dung trong safe zone, phụ đề ≤ 1440.
- **Kỹ thuật:** h264/aac, 1080×1920, 24 fps (ngoại lệ Lemo), 82,6 s ≤ 100 s; −14,1 LUFS, LRA 1,8, true peak −2,8 dBTP (≤ −2,5): đạt.
- **Nghe TTS:** không nghe trực tiếp; danh sách nghe (ex-am-pồ, u a eo, ri-đai-rếch, cát, bờ-rút phót) giữ cho người duyệt trước publish.

Lỗi còn lại (đều minor, không chặn):
| # | Mức | Timestamp | Mô tả |
|---|---|---|---|
| M1 | minor | 19,0–20,1 s | Phụ đề "62 mũ 7" hiện trước nhãn `62^7 =` ≈1 s (khung 19,2 và 20,0 chỉ có 7 ô); số đã đúng khi lời "mũ" vang lên. |
| M2 | minor | 19,2 s; 67–68,8 s | Ô `h` chạm ô `g` thoáng qua khi lưới rơi; `Nghiên cứu 2016: token 5–6` đứng một mình ≈1,5 s trước khi hiện `ký tự quét được` (lời đã nói). Bộ đếm giả B7 (58 s) lệch tâm ≈14 px (biểu tượng trang trí). |
