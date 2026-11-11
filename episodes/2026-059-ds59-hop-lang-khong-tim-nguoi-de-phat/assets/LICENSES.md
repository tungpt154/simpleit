# Asset licenses — 2026-059-ds59-hop-lang-khong-tim-nguoi-de-phat

Trạng thái: **đã dựng và render (2026-11-11)**; chưa qua QA. Danh sách đúng với bản render `exports/2026-059-ds59-hop-lang-khong-tim-nguoi-de-phat.vi.all.mp4`; không asset bên thứ ba nào ngoài danh sách.

| Asset | Loại | Nguồn / tác giả | License | Link | Ghi chú |
|---|---|---|---|---|---|
| VieNeu-TTS v3 Turbo, giọng Thanh Bình | Giọng đọc TTS | pnnbao-ump | Apache-2.0 theo trang model | https://huggingface.co/pnnbao-ump/VieNeu-TTS-v3-Turbo | Chủ series xác nhận được phép sử dụng ngày 2026-10-26 trong `series/dinh-sinh/publish-notes.md`. Lời đọc tạo bằng `scripts/tts/` (`render.py --verify 10`), không dùng TTS khác. |
| Bộ nhân vật, engine tranh khắc, hình tập 59 | Mã / hình | Mã dự án; engine chuyển thể từ Lemo Opuscar (Lemomo) | MIT (engine) | https://github.com/lemomo-ai/lemo-opuscar | Mọi hình vẽ bằng mã (`video/scene.js`, `video/props59.js`, `video/props60.js`, `video/props58.js`, `video/props56.js`, `video/cast.js` nguyên bản ds60: dùng lại `bacThiet.opt.bow`, `danNonLa`/`danQuaiThao` `opt.look`/`opt.noLetter` đã có, không thêm dáng mới); không sao chép tranh Đông Hồ cụ thể nào. |
| Alfa Slab One, Noto Serif | Font | Google Fonts | SIL OFL 1.1 | https://fonts.google.com/ | Bản font và giấy phép nằm trong `video/fonts/`. |
| Noto Sans Mono | Font | Google Fonts | SIL OFL 1.1 | https://fonts.google.com/noto/specimen/Noto+Sans+Mono | Cho thuật ngữ mặt sau (`impact`, `contributing factors`, `action items`). |
| Noto Sans Math, Noto Sans Symbols 2 | Font | Google Fonts | SIL OFL 1.1 | https://fonts.google.com/ | Ký tự →, ≠ (đặt trước Noto Sans Mono trong chuỗi font để ký tự này đủ cỡ). |
| Đàn tranh, sáo (flute) | Mẫu âm thanh | Versilian Community Sample Library (VCSL) | CC0 1.0 | https://github.com/sgossner/VCSL | Nền nhạc (đàn tranh, sáo; không trống) trong bản mix dựng từ `video/mix.py`. |
| Log drum (thay tiếng mõ) | Mẫu âm thanh | VSCO Community Edition (Versilian Studios) | CC0 1.0 | https://versilian-studios.com/vsco-community/ | Âm thay thế tiếng mõ, không phải bản thu mõ Việt Nam. Chỉ nhịp 6. |
| Xì xào sân đình, giấy lật/dán, bút lông, gió, cạch gỗ (gậy tre đặt xuống) | SFX | Tổng hợp bằng mã (`mix.py`) | Dự án | — | Không dùng bản thu ngoài. |
