# Asset licenses — 2026-121-swe15-memory-leak-trong-ung-dung

| Asset | Loại | Nguồn / tác giả | License | Link | Ghi chú |
|---|---|---|---|---|---|
| Nunito | font | The Nunito Project Authors (Vernon Adams, Jacques Le Bailly, Manvel Shmavonyan, Alexei Vanyashin; google/fonts, ghim commit 86aced91…) | SIL OFL 1.1 | https://github.com/google/fonts/tree/main/ofl/nunito | tiêu đề, thẻ, phụ đề; thay Fredoka vì Fredoka vẽ sai dấu chồng (ẫ ầ ấ…) trong chữ Việt (QA 2026-12-10); `video/fonts/` không commit, tải bằng `video/tools/fonts.sh` |
| Inconsolata | font | Raph Levien / The Inconsolata Project Authors (google/fonts, ghim commit 86aced91…) | SIL OFL 1.1 | https://github.com/google/fonts/tree/main/ofl/inconsolata | code (0,5 em, vừa dòng 47 ký tự); tắt ligature |
| Noto Sans Math, Inter | font | Google / Rasmus Andersson | SIL OFL 1.1 | https://github.com/google/fonts/tree/main/ofl | font dự phòng cho `≠ →` và ký tự thiếu |
| ukulele, kalimba | music (sample) | FreePats (ukulele: Mateusz Dąbrowski, 2026-08-11) | CC0 1.0 | https://freepats.zenvoid.org | nhạc nền |
| upright bass | music (sample) | VS Chamber Orchestra: Community Edition (Versilian Studios) | CC0 1.0 | https://vis.versilstudios.com/vsco-community.html | bass |
| glockenspiel, woodblock | music (sample) | VCSL — Versilian Community Sample Library | CC0 1.0 | https://github.com/sgossner/VCSL | chuông, nhịp gỗ |
| Foley gạch (click, bước nhảy, trượt, ding, whoosh, nền phòng) | sfx | tổng hợp bằng code (numpy, `core/audio/sfx.py` + `video/mix.py`) | không cần (tự tạo) | | không dùng file bên ngoài |
| Giọng đọc Hải Đăng | voice | VieNeu-TTS v3 Turbo, chạy local | đã xác nhận được dùng (2026-11-27) | | nhãn "Giọng đọc tạo bằng TTS (AI)" ở khung cuối |
| Gạch, tấm nền, bàn gỗ, bút chì, cốc | hình | vẽ bằng code (`video/film.js`) | tự tạo | | không dùng tên/logo/hình người nhỏ của hãng đồ chơi |
| Engine hình 2D brick-toy (hàm brick/plate/stud/tray, bàn gỗ, tấm nền, phụ đề viên thuốc) | code | tự viết cho ALG-04 (`episodes/2026-071-…/video/film.js`), chép và sửa cho tập này | tự tạo (dự án) | | không phải asset bên thứ ba; thư viện Lemo-Opuscar không có `styles/brick-toy/demo/` nên bản 2D này thay engine 3D của style |
