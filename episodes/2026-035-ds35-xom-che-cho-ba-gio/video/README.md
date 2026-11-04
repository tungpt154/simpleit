# Dựng lại ds35

Lemo Opuscar / Đông Hồ, tiếng Việt, Thanh Bình, 1080×1920, 24 fps.

1. Tạo VO: `scripts/tts/tts.sh scripts/tts/render.py episodes/2026-035-ds35-xom-che-cho-ba-gio`
2. Căn từ: `scripts/tts/tts.sh episodes/2026-035-ds35-xom-che-cho-ba-gio/video/tools/align.py`
3. Dựng: `sh episodes/2026-035-ds35-xom-che-cho-ba-gio/video/build.sh`
4. Kiểm phụ đề: `node episodes/2026-035-ds35-xom-che-cho-ba-gio/video/tools/check-layout.mjs`

prepare.py lấy chữ từ script và VO; ASR chỉ cung cấp mốc thời gian, không dùng bản nhận dạng làm phụ đề. Mỗi nhịp dùng cùng phase cho hình và nhãn; nhân vật và lá thư bước theo tiến độ câu, camera 24fps. Font/cast/kit dùng lại từ brand, print/common từ ds31. Cảnh riêng trong art.js/props.js. Mọi mép vẽ dùng block cả trang, tránh bbox cắt viền.

`pronunciation.tsv` chỉ đổi văn bản TTS, không đổi phụ đề. Các thuật ngữ cần nghe duyệt trong QA; không coi ASR là bằng chứng đã nghe. Không tự đăng.

Bố cục: mọi phần tử hình trong art.js là mục k.tag(...) (kit.js ghi bounding box); tools/check-layout.mjs kiểm chồng/chạm (hở >= 12px)/tràn vùng art x 66-900 giữa phần tử, nhãn, khung tiêu đề và phụ đề ở mọi nhịp và phase (240 khung). Phần tử cố ý chạm nhau phải nằm chung một tag. Chạy: `cd video && node tools/check-layout.mjs`.
