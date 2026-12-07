# Asset licenses — 2026-096-sec10-khong-de-api-key-trong-frontend

| Asset | Loại | Nguồn / tác giả | License | Link | Ghi chú |
|---|---|---|---|---|---|
| Inter | font | Rasmus Andersson (Google Fonts) | SIL OFL 1.1 | https://github.com/google/fonts/tree/main/ofl/inter | số bước, nhãn, phụ đề; đủ glyph tiếng Việt và → ≠ · × (kiểm bằng fontTools); `video/fonts/` (không commit) |
| JetBrains Mono | font | JetBrains | SIL OFL 1.1 | https://github.com/google/fonts/tree/main/ofl/jetbrainsmono | code trên hình, tắt ligature (letterSpacing 0,4 px) |
| Nhạc: marimba, glockenspiel, hand_chimes (VCSL); cellos_pizz, upright (VSCO 2 CE) | sample | VCSL, VSCO 2 CE (qua thư viện Lemo-Opuscar `core/audio/sampler.py`) | CC0 1.0 | xem `video/CREDITS` | không dùng piano Salamander (CC BY) |
| Foley giấy / click / con dấu / tick | sfx | tổng hợp bằng code (`core/audio/sfx.py`, `video/mix.py`) | tự tạo | | không có sample ngoài |
| Giọng đọc Hải Đăng | voice | VieNeu-TTS v3 Turbo chạy local | Người dùng xác nhận được phép dùng (2026-10-26, `series/dinh-sinh/publish-notes.md`; 2026-11-27, ghi ở `assets/LICENSES.md` tập SEC-03). Tên/phiên bản giấy phép gốc của mô hình: chưa có trong repo, chủ kênh bổ sung | | nhãn "Giọng đọc tạo bằng TTS (AI)" ở cảnh cuối |
| Hình đẳng cự, chìa khoá, máy chủ, laptop, người không mặt | visual | vẽ bằng code (`video/film.js`, canvas 2D; ngữ pháp style Instruction Manual Art của Lemo-Opuscar) | tự tạo | | không có logo, ảnh, tên hãng; key luôn là key giả `demo-key-7f3a9c21` |
