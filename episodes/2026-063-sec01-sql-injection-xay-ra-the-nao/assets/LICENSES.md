# Asset licenses — 2026-063-sec01-sql-injection-xay-ra-the-nao

| Asset | Loại | Nguồn / tác giả | License | Link | Ghi chú |
|---|---|---|---|---|---|
| JetBrains Mono (variable) | font | JetBrains, Philipp Nurullin, Konstantin Bulenkov | SIL OFL 1.1 | https://github.com/JetBrains/JetBrainsMono | tải bằng `video/tools/fonts.sh`, không commit; đủ glyph tiếng Việt, ✓ │ ─ ┌ ┐ ═. LƯU Ý (QA lần 1): font KHÔNG có U+2717 (✗); dấu ✗ trên hình thực tế hiển thị như × (glyph thay thế), nghĩa vẫn rõ nhờ dấu và chữ "chỉ escape" |
| Nhạc nền | music | bản gốc, tổng hợp trong `video/mix.py` (numpy/numba) | tác phẩm gốc của dự án, không sample | – | không dùng sample bên ngoài |
| Foley, nền phòng | sfx | tổng hợp bằng code trong `video/mix.py` | tác phẩm gốc, không file ngoài | – | |
| Giọng đọc Hải Đăng | voice | VieNeu-TTS v3 Turbo, chạy local | đã được người dùng xác nhận (2026-11-27) | – | nhãn "Giọng đọc tạo bằng TTS (AI)" ở cảnh cuối |
| CRT post (`video/crt.js`) | code | chép/chỉnh từ thư viện Lemo-Opuscar (style ascii-crt) | theo LICENSE của thư viện | ~/lemo-opuscar | |
