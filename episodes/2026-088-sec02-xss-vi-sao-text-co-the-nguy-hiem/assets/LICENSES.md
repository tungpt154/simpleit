# Asset licenses — 2026-088-sec02-xss-vi-sao-text-co-the-nguy-hiem

| Asset | Loại | Nguồn / tác giả | License | Link | Ghi chú |
|---|---|---|---|---|---|
| Be Vietnam Pro (Bold, ExtraBold, Black) | font | Lê Văn Nhân / Bê Vê Tê (Vietnamese Typography Initiative) qua google/fonts | SIL OFL 1.1 | https://github.com/google/fonts/tree/main/ofl/bevietnampro | nhãn, chip, phụ đề; đã kiểm đủ glyph tiếng Việt bằng fontTools; `video/fonts/bevietnampro_OFL.txt`; tải bằng `video/tools/fonts.sh`, không commit |
| Noto Serif (variable, wght 100–900) | font | Google / Noto project qua google/fonts | SIL OFL 1.1 | https://github.com/google/fonts/tree/main/ofl/notoserif | tiêu đề serif đen (900); thay Noto Serif SC của demo vì SC không có glyph Việt; đã kiểm đủ glyph tiếng Việt; `video/fonts/OFL-notoserif.txt` |
| JetBrains Mono (variable) | font | JetBrains qua google/fonts | SIL OFL 1.1 | https://github.com/google/fonts/tree/main/ofl/jetbrainsmono | code và terminal; tắt ligature; `video/fonts/OFL-jetbrainsmono.txt` |
| jazz_bass, marimba, vibraphone, kalimba, glockenspiel, tubular_bells (sample) | music | thư viện Lemo-Opuscar: Karoryfer / VCSL / FreePats (xem `video/out/instruments.txt` sau build) | CC0 1.0 | `~/lemo-opuscar/core/audio/INSTRUMENTS.md` | không dùng nguồn CC-BY |
| foley phím, giấy, con dấu, ngăn kéo, shaker | sfx | tổng hợp bằng code (`core/audio/sfx.py` + `video/mix.py`) | tự tạo | — | |
| Giọng đọc Hải Đăng | voice | VieNeu-TTS chạy local (`scripts/tts/`) | theo `series/tech-shorts/voice.md` | — | nhãn "Giọng đọc tạo bằng TTS (AI)" ở cảnh cuối |
| Engine halftone-dossier (halftone, stamp, wipe, paper/grain) | code | thư viện Lemo-Opuscar, `styles/halftone-dossier/demo/index.html` (viết lại cho khổ dọc trong `video/engine.js`) | theo LICENSE của thư viện | `~/lemo-opuscar` | không chép hình/chữ/nhân vật của demo |
