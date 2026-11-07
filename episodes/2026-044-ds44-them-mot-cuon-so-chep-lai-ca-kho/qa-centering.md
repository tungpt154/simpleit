# QA bổ sung — căn giữa tập 44

- Ngày: 2026-11-08.
- Reviewer: Codex `qa_centering`, độc lập với người sửa video; không sửa mã dựng.
- Phạm vi: hồi quy phần hình sau yêu cầu căn giữa. Báo cáo này bổ sung `qa.md`, không thay lịch sử nghe/duyệt bản trước.
- Bản MP4: `exports/2026-044-ds44-them-mot-cuon-so-chep-lai-ca-kho.vi.all.mp4`.
- MD5 đo độc lập: **3135bae115153bc424955faedb6fef70**, khớp render-log.json.
- **Kết luận phần sửa hình: passed — 0 blocker, 0 major, không còn lỗi lệch trái được báo.**

## Kiểm tra

- Đọc CLAUDE.md, hướng dẫn producer/QA, docs/04–05, bible/mùa 2 và hàng 44 của outline; kiểm main.js, scene.js, tools/check-layout.mjs.
- Cụm hình và nhãn dịch đồng bộ +60px, đưa trục tọa độ cũ x=480 về x=540. Khung tiêu đề/phụ đề rộng 800px có mép 140–940; outro cùng trục 540. Chữ bên trong plaque chừa chỗ con dấu bên trái là bất đối xứng có chủ ý, không phải lệch khung.
- Tâm zoom đã sửa đúng x=540; registry LAYOUT dùng phép biến đổi tương ứng. Transform block reset trước inkify để texture/hoa văn giữ hệ tọa độ toàn khung.
- Báo cáo layout hiện hành: **608 phase**, 32 cue, 0 centering error, 0 layout error, 0 tight, 0 cue overlap, 0 cue dưới 1.2s, 0 cue quá 2 dòng. Kiểm tâm bằng máy hiện áp dụng khung title/sub của 16 beat; outro được kiểm thêm trên MP4.
- Đo độc lập mép dọc panel trên ảnh trích MP4 của 17 beat bằng PIL: tâm raster **539.5px**, sai số0.5px so với540, đạt ngưỡng≤1px. Chi tiết `exports/qa-centering-frames/panel-centres.json`.
- ffprobe độc lập: **1080×1920, H.264/AAC, 24/1 fps, 1870 frame, 77.916667s**.

## Bằng chứng xem hình

Trích trực tiếp từ MP4 bằng ffmpeg, xem riêng từng ảnh ở 1080×1920; không dùng contact sheet thay lượt xem. Thư mục: `exports/qa-centering-frames/`, danh sách máy đọc `frames.json`.

Mốc giữa mọi beat 1–17: **1.75, 4.85, 8.51, 12.41, 15.47, 20.93, 27.23, 33.61, 39.99, 44.93, 49.59, 54.13, 59.27, 65.01, 69.67, 73.16, 76.51s**.

Mốc chuyển cảnh/animation bổ sung: **37.45, 37.58, 37.70, 37.85, 75.08, 75.25s**.

Qua 23 ảnh: title/sub/outro cân theo khung, sơ đồ/nhãn đi cùng hình, không thấy chồng chữ/vật mới, mất nét vì dịch khung hoặc tràn viền. Nhãn số nằm trong marker và các mũi tên cùng sơ đồ là chồng có chủ ý. Frame rửa giấy mờ và outro chưa hiện chữ ở 75.25s là trạng thái animation có chủ ý, giữ đúng trục. Không khẳng định đã xem riêng toàn bộ 1870 frame hoặc xem video liên tục.

## Giới hạn và lịch sử duyệt

Chỉ sửa hình, không thay script hay take VO trong lượt này. Giữ bằng chứng người dùng nghe/duyệt bản cũ MD5 `0e27c32fd8c67b78395bd44a99cef5b2` trong qa.md; **không tuyên bố người dùng đã duyệt MP4 hash mới**. Báo cáo này không mở lại nội dung/VO đã duyệt. Các ghi chú Q3–Q5 cũ vẫn giữ nguyên. Preview UI nền tảng trước khi đăng vẫn là bước của con người; không publish tự động.
