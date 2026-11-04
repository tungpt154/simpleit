# Dựng lại ds36

Lemo Opuscar / Đông Hồ, Thanh Bình, 1080×1920, 24 fps.

```sh
scripts/tts/tts.sh scripts/tts/render.py episodes/2026-036-ds36-moi-phuong-mot-cai-cong
scripts/tts/tts.sh episodes/2026-036-ds36-moi-phuong-mot-cai-cong/video/tools/align.py
sh episodes/2026-036-ds36-moi-phuong-mot-cai-cong/video/build.sh
node episodes/2026-036-ds36-moi-phuong-mot-cai-cong/video/tools/check-layout.mjs
```

Một lệnh build dựng lại từ VO và words.json có sẵn. prepare.py lấy chữ từ script, ASR chỉ cung cấp thời gian. main.js giữ nhãn và hình cùng phase. art.js là cảnh riêng ds36; các primitive/cast/engine/font dùng lại từ brand và bản đóng nét mùa 2. Mọi lớp màu ở toàn trang để nét không bị xén tại bbox của hình. CREDITS.md và assets/LICENSES.md ghi nguồn tài sản.

Bố cục: mọi phần tử hình là mục k.tag(...) trong art.js (kit.js ghi bounding box); tools/check-layout.mjs kiểm chồng/chạm/tràn vùng an toàn giữa các phần tử, nhãn, khung tiêu đề và phụ đề ở mọi nhịp và mọi phase (224 khung, gồm camera worst-case). Phần tử cố ý chạm nhau phải nằm chung một tag composite. Chạy: `cd /Users/tungpt/lemo-opuscar && node <tập>/video/tools/check-layout.mjs`.
