# Asset licenses — 2026-090-sec04-authentication-khac-authorization

| Asset | Loại | Nguồn / tác giả | License | Link | Ghi chú |
|---|---|---|---|---|---|
| Be Vietnam Pro (Regular, SemiBold, Bold) | font | Bug Chiến & cộng sự, Google Fonts | SIL OFL 1.1 | https://github.com/google/fonts/tree/main/ofl/bevietnampro | chữ nhãn, phụ đề; tải bằng `video/tools/fonts.sh`, không commit |
| JetBrains Mono (variable) | font | JetBrains, Google Fonts | SIL OFL 1.1 | https://github.com/google/fonts/tree/main/ofl/jetbrainsmono | code, slip, dòng nguồn |
| Mali Bold | font | Cadson Demak, Google Fonts | SIL OFL 1.1 | https://github.com/google/fonts/tree/main/ofl/mali | chữ bút dạ (có đủ dấu tiếng Việt, đã kiểm bằng render) |
| Mẫu nhạc: jazz_bass, marimba, woodblock, tuba_stac, trombone_stac, guitar_nylon | music (sample) | thư viện Lemo-Opuscar (freepats, vsco2ce, vcsl, karoryfer) | CC0 1.0 (xem `video/out/instruments.txt` và LICENSE của từng pack) | ~/lemo-opuscar/core/audio/INSTRUMENTS.md | không dùng mẫu CC BY |
| Foley, tiếng phòng, hi-hat | sfx | tổng hợp bằng code (`core/audio/sfx.py` + `video/mix.py`) | tự tạo | — | |
| Thẻ nhân viên, tủ hồ sơ | image | vẽ bằng code (`video/film.js`, `drawerFor`) | tự tạo | — | **không có ảnh bên thứ ba, không ảnh AI sinh** |
| Giọng đọc "Hải Đăng" | voice | VieNeu-TTS chạy local (`scripts/tts/`), tạo trước | xem `docs/04` / memory "TTS licence settled 2026-11-27" | — | nhãn "Giọng đọc tạo bằng TTS (AI)" ở cảnh cuối |
| Engine `video/engine.js` | code | rút từ `styles/briefing-board/demo/kit/board.js` (Lemo-Opuscar) | theo LICENSE của thư viện | ~/lemo-opuscar | đổi: khổ 1080×1920, font, phụ đề 2 dòng, thẻ vẽ tay, con dấu ✗ bằng nét, TEXTS/checker |
