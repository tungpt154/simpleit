# Asset licenses — 2026-093-sec07-jwt-co-thuc-su-an-toan

| Asset | Loại | Nguồn / tác giả | License | Link | Ghi chú |
|---|---|---|---|---|---|
| Inter Tight (variable) | font | Tim Brown, Rasmus Andersson (Google Fonts) | SIL OFL 1.1 | https://github.com/google/fonts/tree/main/ofl/intertight | nhãn vận hành, phụ đề; tải bằng video/tools/fonts.sh, không commit; có glyph tiếng Việt và ✓ ✗ → |
| IBM Plex Mono (Regular, Medium, SemiBold) | font | IBM | SIL OFL 1.1 | https://github.com/google/fonts/tree/main/ofl/ibmplexmono | chrome máy, token, code; tắt ligature (letterSpacing ≠ 0) |
| Nhạc, tone console, foley (hum, tick, relay, servo, thump, power-down) | music / sfx | tổng hợp 100% bằng numpy (video/mix.py: sine + hài bậc 2, Karplus–Strong, ồn lọc) | tự tạo, không dùng sample ngoài | — | không tải từ ngoài, không cần ghi công |
| Hình (token, thẻ, đường quét, nền màn soi) | visual | vẽ bằng code (Canvas 2D, video/film.js); style security-xray của thư viện Lemo-Opuscar chỉ dùng STYLE.md làm hướng dẫn, không chép mã demo | tự tạo | — | token và khoá là giả; không logo, không ảnh bên thứ ba |
| Giọng đọc Hải Đăng | voice | VieNeu-TTS v3 Turbo chạy local (scripts/tts) | Người dùng xác nhận được phép dùng (2026-10-26, `series/dinh-sinh/publish-notes.md`; 2026-11-27, ghi ở `episodes/2026-063-*/assets/LICENSES.md` và SEC-03). Tên/phiên bản giấy phép gốc của mô hình: chưa có trong repo, chủ kênh bổ sung | — | nhãn "Giọng đọc tạo bằng TTS (AI)" ở cảnh cuối |
