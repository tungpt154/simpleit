# Dựng tập 49

Từ root repo chạy `sh episodes/2026-049-ds49-lo-sat-bi-danh-trao/video/build.sh`. Yêu cầu Lemo Opuscar tại `/Users/tungpt/lemo-opuscar`, Python, Node, Chrome và ffmpeg. Lời đọc và thời điểm lấy từ `assets/audio/vo.vi/vo.json`. `tools/prepare.py` tạo mốc và phụ đề từ script; các mốc căn từng từ bằng `tools/align.py`. Sau khi thay VO cần render và QA lại. `tools/check-layout.mjs` kiểm vùng, plaque và phụ đề. Đầu ra ở `exports/`, phụ đề ở `captions/`. Không tự đăng.
