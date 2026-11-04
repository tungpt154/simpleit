# Kế hoạch sản xuất ds36 — 2026-11-04

Cơ sở: brief/script v3, style và giọng mùa 2 đã duyệt. Không sửa kịch bản. Treatment tại TREATMENT.md.

- [x] Fact-check độc lập tự mở nguồn, xác nhận 326 âm tiết, pass v3.
- [x] Tạo lại VO Thanh Bình và từ điển phát âm riêng; tổng VO 80.34s (2026-11-05: 82.18s).
- [x] Storyboard dùng vo.json, timeline phim 81.14s gồm đuôi 0.8s (2026-11-05: 83.00s).
- [x] Vẽ riêng cổng/phường/trạm/gateway/sổ quyền/luỹ tre; giữ đường Rèn → Than.
- [x] Căn từ từng beat bằng faster-whisper medium; phụ đề lấy nguyên văn script, không lấy bản nhận dạng.
- [x] Nhạc đàn tranh gốc, mõ ở nhịp 7, foley; credits/license đầy đủ.
- [x] Kiểm khung từng beat, phụ đề ≤2 dòng, không overlap, thời gian ≥1.2s; render H264/AAC 1080×1920 24fps.
- [x] Sửa theo QA độc lập: bỏ label chồng mũi tên nhịp11; nối nhiều gateway tới service nhịp10; dời nhãn nhịp13 khỏi mặt nhân vật.
- [x] Metadata nháp cho 3 nền tảng, link nguồn A và chân mô tả.
- [ ] Nghe duyệt toàn bộ lời đọc MP4 cuối; ASR không thay việc nghe.
- [ ] Chuyển QA sang passed và publish-ready khi hoàn thành nghe duyệt và không còn blocker/major.

Lệnh dựng tại video/README.md. Bản EN tạm dừng. Đăng do con người thực hiện.
