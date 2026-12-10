# Asset licenses — 2026-111-it23-reverse-proxy-la-gi

| Asset | Loại | Nguồn / tác giả | License | Link | Ghi chú |
|---|---|---|---|---|---|
| Inter Tight (biến thiên) | font | Rasmus Andersson / The Inter Project Authors | SIL OFL 1.1 | https://fonts.google.com/specimen/Inter+Tight | tải bằng `video/tools/fonts.sh`, không commit |
| JetBrains Mono (biến thiên) | font | JetBrains s.r.o. | SIL OFL 1.1 | https://fonts.google.com/specimen/JetBrains+Mono | mono, tắt ligature bằng letterSpacing ≠ 0 |
| Sample: frame drum, cajon, claves, shaker, log drum, marimba, glockenspiel, hang, kalimba | music/sfx | Versilian Studios (VCSL, VSCO 2 CE), FreePats; qua thư viện Lemo-Opuscar `core/audio/sampler.py` | CC0 (xác nhận bởi `sampler.credits()`: FreePats, VS Chamber Orchestra CE, VCSL) | https://github.com/sgossner/VCSL , https://github.com/sgossner/VSCO-2-CE , https://freepats.zenvoid.org | giữ LICENSE gốc trong `~/lemo-opuscar/core/audio/instruments/*` |
| Foley, tiếng phòng, nhạc nối | sfx | tổng hợp bằng numpy (`video/mix.py`) | tự tạo | — | không dùng file ngoài |
| Hình (pictogram, họa tiết lưới, bảng màu) | image | vẽ bằng code Canvas2D (`video/engine/engine.js`, `film.js`) | tự tạo | — | không sao chép pictogram/họa tiết/biểu trưng có sẵn |
| Giọng đọc Hải Đăng | voice | VieNeu-TTS v3 Turbo, chạy local (`scripts/tts/`) | theo cấu hình đã duyệt của kênh | — | nhãn "Giọng đọc tạo bằng TTS (AI)" ở cảnh cuối; chưa ai nghe, xem `pronunciation.tsv` |
