# Kế hoạch sản xuất ds35 — 2026-11-04

Cơ sở: brief/script v4 và phong cách mùa 2 đã chốt; không đổi nội dung. Treatment tại TREATMENT.md; dựng tại video/.

- [x] Fact-checker độc lập mở lại nguồn, kiểm 319 âm tiết, reset và pass gate v4.
- [x] Tạo VO Thanh Bình bằng scripts/tts/render.py, từ điển phát âm riêng của tập; đo từng nhịp.
- [x] Ghi storyboard.md theo vo.json, treatment ba phương án; giữ đường xa khác số lượt.
- [x] Vẽ cảnh riêng trong video/art.js; engine/font/cast dùng lại; main.js điều khiển timeline và chữ.
- [x] Căn từ bằng video/tools/align.py, dựng cues/SRT bằng prepare.py; ASR chỉ cung cấp mốc.
- [x] Phối nhạc đàn tranh gốc, mõ nhịp 8, foley giấy/gỗ; ghi credits/license.
- [x] Render H264/AAC 1080×1920 24fps bằng video/build.sh; soát layout và frame chính.
- [x] QA độc lập contact sheets mỗi2s; codec/loudness/blackdetect; sửa nhãn chồng hình và giữ caveat suốt nhịp10.
- [x] Soạn publish.md cho3nền tảng, tối thiểu1nguồn A/mô tả, chân mô tả nguyên văn.
- [ ] Nghe toàn bộ MP4 cuối và xác nhận thuật ngữ/câu ngắt. Gate QA giữ pending đến khi mục này hoàn tất.

Lệnh dựng lại và đường dẫn đúng tại video/README.md. Bản EN tạm dừng; đăng do con người thực hiện.
