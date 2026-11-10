# Asset licenses — 2026-054-ds54-khong-quay-lai-duoc

Trạng thái: **đã dựng 2026-11-10** (`video/`, mix bằng `video/mix.py`). Danh sách dưới đây khớp asset thực tế dùng trong bản render; không có asset ngoài danh sách. Âm nền chỉ dùng mẫu VCSL/VSCO (CC0) và SFX tổng hợp bằng mã.

| Asset | Loại | Nguồn / tác giả | License | Link | Ghi chú |
|---|---|---|---|---|---|
| VieNeu-TTS v3 Turbo, giọng Thanh Bình | Giọng đọc TTS | pnnbao-ump | Apache-2.0 theo trang model | https://huggingface.co/pnnbao-ump/VieNeu-TTS-v3-Turbo | Chủ series xác nhận được phép sử dụng ngày 2026-10-26 trong `series/dinh-sinh/publish-notes.md`. Lời đọc tạo bằng `scripts/tts/`, không dùng TTS khác. |
| Bộ nhân vật, engine tranh khắc, hình tập 54 | Mã / hình | Mã dự án; engine chuyển thể từ Lemo Opuscar (Lemomo) | MIT (engine) | https://github.com/lemomo-ai/lemo-opuscar | Mọi hình vẽ bằng mã từ bộ nhân vật của series; không sao chép tranh Đông Hồ cụ thể nào. |
| Alfa Slab One, Noto Serif | Font | Google Fonts | SIL OFL 1.1 | https://fonts.google.com/ | Bản font và giấy phép nằm trong `video/fonts/`. |
| Noto Sans Mono | Font | Google Fonts | SIL OFL 1.1 | https://fonts.google.com/noto/specimen/Noto+Sans+Mono | Cho chữ kỹ thuật mặt sau (`blue`, `green`, `database`, `DNS`, `TTL`) và ký tự → thiếu trong Noto Serif. |
| Noto Sans Symbols 2 | Font | Google Noto Project | SIL OFL 1.1 | https://github.com/notofonts/symbols | Chỉ cho ký hiệu ⚠ (nhịp 8). |
| Đàn tranh, sáo (flute), trống khung | Mẫu âm thanh | Versilian Community Sample Library (VCSL) | CC0 1.0 | https://github.com/sgossner/VCSL | Nền nhạc trong bản mix dựng từ `video/mix.py`. |
| Log drum (thay tiếng mõ) | Mẫu âm thanh | VSCO Community Edition (Versilian Studios) | CC0 1.0 | https://versilian-studios.com/vsco-community/ | Âm thay thế tiếng mõ, không phải bản thu mõ Việt Nam. Chỉ nhịp 7. |
| Tiếng chợ, búa gỗ, bút lông, giấy lật, gió | SFX | Tổng hợp bằng mã (`mix.py`) | Dự án | — | Không dùng bản thu ngoài. |
