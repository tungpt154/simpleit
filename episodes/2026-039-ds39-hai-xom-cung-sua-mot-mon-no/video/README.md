# Dựng lại tập 39

Từ thư mục gốc repo:

```sh
scripts/tts/tts.sh scripts/tts/render.py episodes/2026-039-ds39-hai-xom-cung-sua-mot-mon-no --verify 3
scripts/tts/tts.sh episodes/2026-039-ds39-hai-xom-cung-sua-mot-mon-no/video/tools/align.py
sh episodes/2026-039-ds39-hai-xom-cung-sua-mot-mon-no/video/build.sh
```

Build dùng VO/word alignment sẵn có, tạo caption từ nguyên văn script, render 1080×1920 24fps và mux H.264/AAC −14 LUFS. `LIB` mặc định `/Users/tungpt/lemo-opuscar`.

Kiểm tra bố cục: `node episodes/2026-039-ds39-hai-xom-cung-sua-mot-mon-no/video/tools/check-layout.mjs`. Cần cho phép máy chủ local/Chromium. Art vẽ trên toàn khung, không cắt riêng bbox nên nét dày không bị xén. Các dòng chữ là trích phần on-screen của script; chi tiết giải thích giữ trong VO/phụ đề. ASR chỉ căn thời gian, không thay chữ phụ đề.
