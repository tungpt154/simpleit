# Dựng lại tập32

Từ thư mục repo:

```sh
scripts/tts/tts.sh scripts/tts/render.py episodes/2026-032-ds32-quay-mo-roi-lai-dong --verify 2
scripts/tts/tts.sh episodes/2026-032-ds32-quay-mo-roi-lai-dong/video/tools/align.py
sh episodes/2026-032-ds32-quay-mo-roi-lai-dong/video/build.sh
```

Phụ thuộc local: VieNeu Thanh Bình trong môi trường `scripts/tts/`, Lemo Opuscar tại `/Users/tungpt/lemo-opuscar` (đổi bằng `LIB`), mẫu VCSL/VSCO2CE. Không tải asset bên ngoài lúc render.

Engine dùng bản `print.js` đã sửa khép đường của tập31; kit/cast/font dùng bộ Đông Hồ trong brand. `props.js` dùng lại các hình quầy/sổ/bình; art.js và timeline là riêng tập32. Không đổi nguồn của tập31 hay bộ cast chung.

`content.json`/`cues.json`/SRT dẫn xuất từ script đã pass, vo.json và word alignment. ASR chỉ cung cấp mốc; không thay chữ phụ đề. Chạy `tools/prepare.py` sau khi tạo lại VO/alignment. `tools/check-outline.mjs` kiểm đủ bốn cạnh của hình đóng; `tools/check-layout.mjs` kiểm hai dòng phụ đề, thời lượng cue và overlap qua Chromium localhost.

Nhịp9 tách đăng ký bên thứ ba khỏi heartbeat; nhịp10 tách đường hỏi registry khỏi request tới máy. Không có TTL trong hình tập32. Đọc qa.md trước khi coi bản render là publish-ready.
