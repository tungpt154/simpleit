# Dựng lại ds34

Lemo Opuscar / Đông Hồ, tiếng Việt, Thanh Bình, 1080×1920, 24 fps.

1. Tạo VO: `scripts/tts/tts.sh scripts/tts/render.py episodes/2026-034-ds34-mot-tram-la-thu-mot-tram-cai-bat`
2. Căn từ: `scripts/tts/tts.sh episodes/2026-034-ds34-mot-tram-la-thu-mot-tram-cai-bat/video/tools/align.py`
3. Dựng: `sh episodes/2026-034-ds34-mot-tram-la-thu-mot-tram-cai-bat/video/build.sh`
4. Kiểm phụ đề: `node episodes/2026-034-ds34-mot-tram-la-thu-mot-tram-cai-bat/video/tools/check-layout.mjs`

prepare.py lấy chữ từ script và VO; ASR chỉ cung cấp mốc thời gian, không dùng bản nhận dạng làm phụ đề. Mỗi nhịp dùng cùng phase cho hình và nhãn; nhân vật và đò bước theo tiến độ câu, camera 24fps. Font/cast/kit dùng lại từ brand, print/common từ ds31. Cảnh riêng trong art.js/props.js. Mọi mép vẽ dùng block cả trang, tránh bbox cắt viền.

`pronunciation.tsv` chỉ đổi văn bản TTS, không đổi phụ đề. Các thuật ngữ cần nghe duyệt trong QA; không coi ASR là bằng chứng đã nghe. Không tự đăng.

Bố cục: mọi phần tử hình là mục k.tag(...) trong art.js; tools/check-layout.mjs kiểm chồng/chạm/tràn vùng an toàn giữa phần tử, nhãn, khung tiêu đề và phụ đề ở mọi nhịp x 16 phase (240 khung). Phần tử cố ý chạm nhau nằm chung một tag composite.
