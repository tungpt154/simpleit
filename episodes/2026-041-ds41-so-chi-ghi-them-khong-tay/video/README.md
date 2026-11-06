# Dựng lại tập 41

Từ thư mục gốc repo:

```sh
scripts/tts/tts.sh scripts/tts/render.py episodes/2026-041-ds41-so-chi-ghi-them-khong-tay --verify 3
scripts/tts/tts.sh episodes/2026-041-ds41-so-chi-ghi-them-khong-tay/video/tools/retake.py
scripts/tts/tts.sh episodes/2026-041-ds41-so-chi-ghi-them-khong-tay/video/tools/align.py
sh episodes/2026-041-ds41-so-chi-ghi-them-khong-tay/video/build.sh
```

`LIB` mặc định `/Users/tungpt/lemo-opuscar`. Render 1080×1920, 24fps, H.264/AAC, hai worker. Kiểm bố cục bằng `node episodes/2026-041-ds41-so-chi-ghi-them-khong-tay/video/tools/check-layout.mjs`. ASR chỉ căn thời gian; chữ caption luôn lấy nguyên văn script. Art cảnh event sourcing là riêng cho tập 41; paper, cast, primitive và tooling kế thừa engine Đông Hồ dự án. Không sửa script để khớp lỗi TTS.

VO cuối: beat4 seed5, beat7 seed4; script giữ nguyên. retake.py chỉ thử thêm ba seed mỗi câu và so số từ lệch, tránh coi cả cụm sai là một từ. ASR vẫn không thay nghe trực tiếp.
