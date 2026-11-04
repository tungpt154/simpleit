# Dựng lại tập33

Từ thư mục repo:

```sh
scripts/tts/tts.sh scripts/tts/render.py episodes/2026-033-ds33-thu-di-qua-nhieu-tay --verify 2
scripts/tts/tts.sh episodes/2026-033-ds33-thu-di-qua-nhieu-tay/video/tools/align.py
sh episodes/2026-033-ds33-thu-di-qua-nhieu-tay/video/build.sh
```

Phụ thuộc local: VieNeu Thanh Bình trong môi trường scripts/tts; Lemo Opuscar `/Users/tungpt/lemo-opuscar` (đổi bằng LIB); mẫu VCSL/VSCO2CE. Engine khép nét dùng ds31; kit/cast/font bộ Đông Hồ của brand. Source không sửa các tập trước.

Art/timeline riêng tập33, basic props dùng lại từ ds31/32. Chìa phiên không di chuyển trong thư; certificate và tập thư handshake là hai tờ khác nhau. Padlock có cung khép vào thân; sửa dữ liệu chuyển đỏ và cắt kết nối ở bên nhận. Teaser chỉ một đò đi về tuần tự.

content.json/cues.json/SRT dẫn xuất từ script/vo.json/words.json. ASR chỉ dùng làm mốc và đánh dấu nghi vấn, không thay chữ phụ đề. Chạy tools/prepare.py sau khi tạo lại VO/alignment. tools/check-outline.mjs kiểm bốn cạnh đường bao; tools/check-layout.mjs kiểm số dòng phụ đề, thời lượng cue, overlap và từng beat qua Chromium localhost.

Xem qa.md trước khi coi bản render là publish-ready. Khâu nghe trực tiếp cần được ghi nhận riêng; không thay bằng ASR.

Bố cục: mọi phần tử hình là mục k.tag(...) trong art.js (kit.js ghi bounding box); tools/check-layout.mjs kiểm chồng/chạm/tràn vùng an toàn giữa các phần tử, nhãn, khung tiêu đề và phụ đề ở mọi nhịp và mọi phase (211 khung). Phần tử cố ý chạm nhau phải nằm chung một tag composite.
