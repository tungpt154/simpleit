# Asset licenses — 2026-029-ds29-lang-om-khong-ai-biet

| Asset | Loại | Nguồn / tác giả | License | Link | Ghi chú |
|---|---|---|---|---|---|
| Đàn tranh (`dan_tranh`, `dan_tranh_trem`), woodblock, gong nhỏ (`gong2`) | music (mẫu thu thật) | Versilian Community Sample Library (Versilian Studios) | CC0 1.0 | https://github.com/sgossner/VCSL | Dùng trong bản nhạc gốc `video/mix.py`; file LICENSE nằm trong `~/lemo-opuscar/core/audio/instruments/vcsl/` |
| Sáo (`flute`, thay thế — KHÔNG phải sáo trúc thật) | music (mẫu thu thật) | VS Chamber Orchestra: Community Edition / VSCO 2 CE (Versilian Studios) | CC0 1.0 | https://versilian-studios.com/vsco-community/ | |
| **Mõ** (`log_drum`, dùng đúng 1 lần ở 36.43s, lúc lật sang mặt sau) | sfx (mẫu thu thật) | VS Chamber Orchestra: Community Edition / VSCO 2 CE (Versilian Studios), cộng một tiếng woodblock VCSL chồng lên | CC0 1.0 | https://versilian-studios.com/vsco-community/ | **Xấp xỉ**: không phải mõ Việt Nam thu thật |
| Tiếng giấy, ấn đóng, tách gỗ, bút lông/phấn, bước chân, đám đông, gió tre, hạt gạo rơi, nước nhỏ giọt… | sfx | Tổng hợp bằng mã (`video/mix.py`, `core/audio/sfx.py`), không có bản thu | n/a (tạo bởi dự án; công thức phỏng theo demo MIT của Lemo-Opuscar) | — | Không dùng tiếng người/động vật thu sẵn |
| Nhạc nền ~83.0s | music | Sáng tác gốc trong `video/mix.py` (ngũ cung Rê thứ) từ các mẫu CC0 ở trên | CC0 mẫu + bản phối của dự án | — | |
| Toàn bộ hình (chợ, quầy gạo bà Hai, lò rèn, kho lương, bến đò và đò, trạm có sổ trực và bảng đếm, bản đồ làng thu nhỏ, trống, lá thư buộc dải vải chàm, đồng hồ cát, sơ đồ mặt sau (service, mũi tên, biểu đồ, dòng log, thẻ id, bốn ô tín hiệu); props mới trong `video/props29.js`, props cũ dùng lại từ ds02–ds25; nhân vật từ `cast.js`) | image | Vẽ bằng mã (`brand/styles/dong-ho/demo/`, `video/*.js`); không tái tạo tranh/nhân vật có thật | n/a (dự án) | — | engine `print.js` phỏng theo Lemo-Opuscar ukiyoe demo, MIT |
| Alfa Slab One (Eduardo Tunni), Noto Serif (Google) | font | Google Fonts | SIL OFL 1.1 | https://fonts.google.com | tự lưu trong `brand/styles/dong-ho/demo/fonts/` kèm văn bản OFL |
| Noto Sans Mono (Noto Project Authors) — chỉ cho thuật ngữ tiếng Anh trên mặt sau | font | github.com/google/fonts (ofl/notosansmono) | SIL OFL 1.1 | https://github.com/google/fonts/tree/main/ofl/notosansmono | tự lưu trong `video/fonts-mono/` kèm `OFL-NotoSansMono.txt` |
| Lời đọc (Thanh Bình) | voice (TTS) | VieNeu-TTS v3 Turbo (`pnnbao-ump/VieNeu-TTS-v3-Turbo`) | Apache-2.0 theo trang mô hình; người dùng đã xác nhận cho phép dùng (2026-10-26), xem `series/dinh-sinh/publish-notes.md` | https://huggingface.co/pnnbao-ump/VieNeu-TTS-v3-Turbo | Giữ dòng TTS ở đuôi video; bật khai báo AI khi đăng (do `publisher-prep`) |

_Ghi chú ds29_: mũi tên, dấu X, dấu tích, đồng hồ cát, vạch đếm vẽ bằng hình (không dùng glyph font), trừ "—", "…", "=", "≠", "+", "“ ”", "→" (vẽ tay) và "·" có trong font; không dùng font, ảnh hay âm thanh nào ngoài các dòng trên.
