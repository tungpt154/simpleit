# Asset licenses — 2026-056-ds56-cong-tac-o-quay-ba-hai

Trạng thái: **đã dựng và render (2026-11-11)**. Danh sách đúng với bản render `exports/2026-056-ds56-cong-tac-o-quay-ba-hai.vi.all.mp4`; không asset bên thứ ba nào ngoài danh sách.

| Asset | Loại | Nguồn / tác giả | License | Link | Ghi chú |
|---|---|---|---|---|---|
| VieNeu-TTS v3 Turbo, giọng Thanh Bình | Giọng đọc TTS | pnnbao-ump | Apache-2.0 theo trang model | https://huggingface.co/pnnbao-ump/VieNeu-TTS-v3-Turbo | Chủ series xác nhận được phép sử dụng ngày 2026-10-26 trong `series/dinh-sinh/publish-notes.md`. Lời đọc tạo bằng `scripts/tts/`, không dùng TTS khác. |
| Bộ nhân vật, engine tranh khắc, hình tập 56 | Mã / hình | Mã dự án; engine chuyển thể từ Lemo Opuscar (Lemomo) | MIT (engine) | https://github.com/lemomo-ai/lemo-opuscar | Mọi hình vẽ bằng mã (`video/scene.js`, `video/props56.js`, `video/cast.js` có thêm hai dáng cộng thêm `baHai.opt.lever`, `ongSanh.opt.finger`); không sao chép tranh Đông Hồ cụ thể nào. |
| Alfa Slab One, Noto Serif | Font | Google Fonts | SIL OFL 1.1 | https://fonts.google.com/ | Bản font và giấy phép nằm trong `video/fonts/`. |
| Noto Sans Mono | Font | Google Fonts | SIL OFL 1.1 | https://fonts.google.com/noto/specimen/Noto+Sans+Mono | Cho chữ kỹ thuật mặt sau (`feature flag`, `deploy`, `release`, `kill switch`, `technical debt`, `đường cũ`, `đường mới`) và ký tự →. |
| Đàn tranh, sáo (flute), trống khung | Mẫu âm thanh | Versilian Community Sample Library (VCSL) | CC0 1.0 | https://github.com/sgossner/VCSL | Nền nhạc trong bản mix dựng từ `video/mix.py`. |
| Log drum (thay tiếng mõ) | Mẫu âm thanh | VSCO Community Edition (Versilian Studios) | CC0 1.0 | https://versilian-studios.com/vsco-community/ | Âm thay thế tiếng mõ, không phải bản thu mõ Việt Nam. Chỉ nhịp 6. |
| Tiếng chợ, búa gỗ, bút lông, giấy lật, gió, cạch gỗ, sột soạt vải | SFX | Tổng hợp bằng mã (`mix.py`) | Dự án | — | Không dùng bản thu ngoài. |
