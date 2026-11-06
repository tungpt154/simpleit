# Dựng lại tập 40

Từ gốc repo:

```sh
scripts/tts/tts.sh scripts/tts/render.py episodes/2026-040-ds40-so-dem-khong-bao-gio-cai-nhau --verify 3 --gap-before 15=3.2
scripts/tts/tts.sh episodes/2026-040-ds40-so-dem-khong-bao-gio-cai-nhau/video/tools/retake.py 1 0
scripts/tts/tts.sh episodes/2026-040-ds40-so-dem-khong-bao-gio-cai-nhau/video/tools/retake.py 7 3
scripts/tts/tts.sh episodes/2026-040-ds40-so-dem-khong-bao-gio-cai-nhau/video/tools/retake.py 10 0
scripts/tts/tts.sh episodes/2026-040-ds40-so-dem-khong-bao-gio-cai-nhau/video/tools/hold.py
scripts/tts/tts.sh episodes/2026-040-ds40-so-dem-khong-bao-gio-cai-nhau/video/tools/align.py
sh episodes/2026-040-ds40-so-dem-khong-bao-gio-cai-nhau/video/build.sh
node episodes/2026-040-ds40-so-dem-khong-bao-gio-cai-nhau/video/tools/check-layout.mjs
```

Build lấy nhịp từ vo.json và chữ phụ đề nguyên văn từ script. ASR chỉ cung cấp thời gian từ. Render 1080×1920, 24fps, H.264/AAC, nhạc đàn tranh gốc và mõ ở nhịp8. LIB mặc định /Users/tungpt/lemo-opuscar. Cần trình duyệt dựng ảnh và máy chủ local.

Tất cả hình vẽ vào block toàn khung để nét viền không bị cắt do bbox riêng. Các pha hình, nhãn và khung có trong window.LAYOUT để kiểm khoảng cách. Chi tiết kiểm tra và giới hạn còn lại ở qa.md; không đánh dấu đã nghe nếu chỉ có ASR.
