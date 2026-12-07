# Asset licenses — 2026-069-sys21-thiet-ke-url-shortener

| Asset | Loại | Nguồn / tác giả | License | Link | Ghi chú |
|---|---|---|---|---|---|
| Inter | font | Rasmus Andersson et al. | SIL OFL 1.1 | https://github.com/google/fonts/tree/main/ofl/inter | tự host trong `video/fonts/` (tải bằng `video/tools/fonts.sh`, không commit); chữ, phụ đề |
| Inter Tight | font | Rasmus Andersson et al. | SIL OFL 1.1 | https://fonts.google.com/specimen/Inter+Tight | con số lớn (`62^7`, `15`) |
| JetBrains Mono | font | JetBrains, Philipp Nurullin, Konstantin Bulenkov | SIL OFL 1.1 | https://github.com/JetBrains/JetBrainsMono | mã, nhãn nhỏ; tắt ligature bằng `letterSpacing` |
| Sample nhạc VCSL: marimba, vibraphone, vibraphone_bowed, glockenspiel | music (sample) | Versilian Community Sample Library, Versilian Studios | CC0 1.0 | https://github.com/sgossner/VCSL | nhạc nền do `video/mix.py` soạn từ các sample này (thư viện Lemo-Opuscar `core/audio/sampler.py`) |
| Foley, nền phòng | sfx | tổng hợp bằng code (numpy), `video/mix.py` | không dùng file bên ngoài | — | tick, thunk, buzz, click, whoosh, CRT-off |
| Lời đọc | voice (TTS) | VieNeu-TTS v3 Turbo, giọng Hải Đăng, chạy local | Người dùng xác nhận được phép dùng (2026-11-27) | https://huggingface.co/pnnbao-ump/VieNeu-TTS-v3-Turbo | mô tả bài đăng phải có dòng "Giọng đọc tạo bằng TTS (AI)" |
| Engine vẽ | code | chép và chỉnh từ thư viện Lemo-Opuscar, style dark-keynote (`video/engine.js`) | theo thư viện Lemo-Opuscar | ~/lemo-opuscar | không có tài sản hình ảnh bên ngoài; mọi hình vẽ bằng code |
