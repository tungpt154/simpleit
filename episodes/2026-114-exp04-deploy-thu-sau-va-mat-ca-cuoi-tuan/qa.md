# QA — EXP-04 "Deploy thứ Sáu và mất cả cuối tuần" (2026-12-09)
Bản kiểm: exports/exp04-deploy-thu-sau-va-mat-ca-cuoi-tuan.vi.mp4. Kết quả: **PASSED** (0 blocker, 0 major, 5 minor; còn nghe người duyệt).

## Kỹ thuật (ffprobe/ffmpeg thật)
- 1080x1920, H.264 High yuv420p, 24 fps (đúng docs/04 cho Lemo), AAC LC 48 kHz stereo. Video và audio cùng 87,292 s, start 0 (A/V đồng bộ container). Tổng 87,3 s ≤ 88 s; VO 82,4 s vượt mốc mềm 82 s 0,4 s: chấp nhận (mốc tổng là ràng buộc cứng, còn dư 0,7 s, tối đa tuyệt đối 100 s).
- ebur128: I = -14,1 LUFS, LRA 1,6, true peak -2,4 dBTP (≤ -1,5, đạt). Không clip.
## Bố cục
- Tâm đo trên pixel mp4 (cờ, phụ đề, tiêu đề, outro, nhãn TTS) ở 6 khung: 539,5 px (lệch 0,5 px, đạt x=540).
- Không chip mã tập; số dạng chữ số; cờ "Tình huống giả định · mô phỏng" hiện ở mọi khung kể cả outro; nhãn "MÔ PHỎNG · 20.000 người dùng" trên các nhịp số; nhãn TTS + dòng Follow cố định ở khung cuối.
- Phụ đề 2 dòng, 3 cụm 1,2–1,4 s, khớp VO; srt khớp video (đối chiếu từng cụm trên frame).
- Hook: frame 0 đã có tiêu đề + cờ + trục Thứ Sáu/Thứ Bảy/Chủ nhật; cột + nhãn "Thứ Sáu 17:00 · Phát hành 100%" hiện ~1–3 s (trong 3 s đầu). Đạt, tắt tiếng vẫn hiểu.
## Đối chiếu DEMO
Contact sheet cạnh poster demo (/tmp/q114/cmp.png, đã xem): cùng họ tờ giấy/bút chì (bắt buộc theo style), nhưng cấu trúc (trục thời gian rồi thanh đổi thang rồi danh sách), mở đầu, cảnh dấu ấn, máy, kết khác. Xác nhận 5/6 khác (nhạc còn gần, producer đã khai). Đạt ≥ 4/6. Khác 097–116 theo treatment (113/115/116 chưa render nên chưa kiểm chéo).
## Lỗi
- [minor] 41,6–42,4 s: bút đỏ đè nét trên "98,3%" khi khoanh, rồi 42,0–42,4 s đè chữ số "1,3%" lúc vừa hiện; ~0,4 s, số rõ nét ổn định từ ~42,6 s tới hết nhịp, và lời đọc nói "số cụ thể ở trên hình". Gợi ý: đưa bút ra ngoài chữ số ≥ 0,3 s trước khi người xem đọc, hoặc vòng khoanh xuất hiện trước khi bút đi qua.
- [minor] 44,4–44,8 s: bút xanh quét ngang "1,3%" khi rời đi (cũng ~0,3 s).
- [minor] 41,9 s: vòng khoanh 98,3% vươn tới x≈912, ngoài mốc phải 900 (12 px); chữ số bên trong nằm trong 900. Chỉ là nét trang trí, UI nút phải thường không che ở y này. Gợi ý: thu vòng ≤ 900.
- [minor] 1,0–3 s: bút đè nhãn "Thứ Bảy" khi viết ghi chú; ý đồ của style. 68 s: đuôi bút chạm vạch trên phụ đề (y≈1340–1346) do bút bị cắt ở y=1340.
- [minor] Chưa có publish.md nên chưa kiểm dòng mô tả "ghi chú TTS". Cần publisher-prep thêm dòng TTS + cờ giả định/mô phỏng.
## Chưa kiểm được
- Chưa nghe VO (không có tai): các dòng pronunciation.tsv (deploy, rollback, schema, expand, contract, feature flag, Azure) mới ở trạng thái `ear?`; con người phải nghe toàn bộ trước publish, đặc biệt nhịp ngắt "Số cụ / thể ở trên hình" (cụm phụ đề tách giữa chữ, không phải lỗi âm thanh) và độ lấn của nhạc.
- Không thấy nhấp nháy mạnh trong frame cắt 1 fps; chuyển cảnh lớn là dựng giấy/bút (không quét scene > 0,5).
- Nội dung trên hình so với script: các số (98,3 / 1,3 / 45,3 → 94,3 / 2,8 / 2,6 / 0,3 / 20.000 / 30%) và câu chữ khớp script đã pass trên các khung đã xem (không so từng ký tự toàn bộ 87 khung).

## Sửa sau QA (2026-12-09)
Chỉ áp 2 chuỗi chữ trên hình theo fact-check "Delta lần 2"; không đổi VO, phụ đề, số liệu, nhịp, gate.
1. Nhịp 5: "Thay đổi dữ liệu khó đảo ngược" thành "Thay đổi dữ liệu khó rollback" (video/film.js, storyboard.md bảng chữ trên màn hình dòng 5b). Phụ đề/VO giữ nguyên "khó đảo ngược" (lời đọc đã tạo, không thuộc phạm vi sửa).
2. Nhịp 13: dòng nguồn tách thành "Nguồn cho các ý về rollback và triển khai dần:" / "AWS Well-Architected (S3), Azure Well-Architected (S4)" (film.js, storyboard.md dòng 13c). Cỡ chữ vẫn 30 px, màu SOFT, cùng trục.
Đã đo lại sau dựng lại (video/build.sh, WORKERS=3):
- Tâm x=540: check_center lệch tối đa 0,00 px ở mọi nhóm (ttl, sub, flag, ctr, ro, tts).
- check_layout: 1747 khung, overlap 0, tight 0, outside 0. Dòng nguồn thứ hai trải x≈235–846, trong mốc phải 900.
- ebur128 trên mp4 mới: I = -14,1 LUFS, LRA 1,6, true peak -2,4 dBTP (≤ -1,5, đạt). Thời lượng 87,292 s như cũ; srt (38 cụm) không đổi, captions/ trùng exports/.
- Đã xem khung từ mp4 mới: nhịp 5 ở 29,5 s (ba mục, dòng 3 "Thay đổi dữ liệu khó rollback", không chồng thẻ trích); nhịp 13 ở 82,6 s, 82,9 s và 83,3 s (dòng nguồn 1 đủ, dòng 2 được viết tay xong ở ~83,3 s và giữ đến hết, cách dòng "Follow" ~120 px, không chồng).
- Xuất lại: exports/exp04-deploy-thu-sau-va-mat-ca-cuoi-tuan.vi.mp4, subtitles_vi.srt, poster.jpg (khung 41,9 s, không đổi nội dung).
Chưa kiểm: không nghe lại âm thanh (không đổi VO/mix); gate qa giữ nguyên, do người/qa-reviewer quyết.
