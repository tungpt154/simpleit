# Asset licenses — 2026-030-ds30-dem-kho-chay

| Asset | Loại | Nguồn / tác giả | License | Link | Ghi chú |
|---|---|---|---|---|---|
| Đàn tranh (`dan_tranh`, `dan_tranh_trem`), woodblock, gong nhỏ (`gong2`) | music (mẫu thu thật) | Versilian Community Sample Library (Versilian Studios) | CC0 1.0 | https://github.com/sgossner/VCSL | Dùng trong bản nhạc gốc `video/mix.py`; file LICENSE nằm trong `~/lemo-opuscar/core/audio/instruments/vcsl/` |
| Sáo (`flute`, thay thế — KHÔNG phải sáo trúc thật) | music (mẫu thu thật) | VS Chamber Orchestra: Community Edition / VSCO 2 CE (Versilian Studios) | CC0 1.0 | https://versilian-studios.com/vsco-community/ | |
| **Mõ** (`log_drum`, dùng đúng 1 lần ở 31.30s, lúc lật sang mặt sau) | sfx (mẫu thu thật) | VS Chamber Orchestra: Community Edition / VSCO 2 CE, cộng một tiếng woodblock VCSL chồng lên | CC0 1.0 | https://versilian-studios.com/vsco-community/ | **Xấp xỉ**: không phải mõ Việt Nam thu thật |
| Tiếng giấy, ấn đóng, tách gỗ, bút lông, bước chân, đám đông, lửa cháy, trống (gõ gỗ), nước nhỏ giọt… | sfx | Tổng hợp bằng mã (`video/mix.py`, `core/audio/sfx.py`), không có bản thu | n/a (tạo bởi dự án; công thức phỏng theo demo MIT của Lemo-Opuscar) | — | Không dùng tiếng người/động vật thu sẵn |
| Nhạc nền ~87.0s | music | Sáng tác gốc trong `video/mix.py` (ngũ cung Rê thứ) từ các mẫu CC0 ở trên | CC0 mẫu + bản phối của dự án | — | |
| Toàn bộ hình (kho lương, gian đình, sổ kho và bản chép, lửa, trống, xô, hòm sổ, cầu, lịch mười ngày, sơ đồ mặt sau (database, bản sao theo thời điểm, trục RPO/RTO, dải mốc), tám khung nhìn lại mùa, làng nhìn từ trên cao và xe hàng; props mới trong `video/props30.js`, props cũ dùng lại từ ds02–ds25; nhân vật từ `cast.js`) | image | Vẽ bằng mã (`brand/styles/dong-ho/demo/`, `video/*.js`); không tái tạo tranh/nhân vật có thật | n/a (dự án) | — | engine `print.js` phỏng theo Lemo-Opuscar ukiyoe demo, MIT |
| Alfa Slab One (Eduardo Tunni), Noto Serif (Google) | font | Google Fonts | SIL OFL 1.1 | https://fonts.google.com | tự lưu trong `brand/styles/dong-ho/demo/fonts/` kèm văn bản OFL |
| Noto Sans Mono (Noto Project Authors) — chỉ cho thuật ngữ tiếng Anh trên mặt sau | font | github.com/google/fonts (ofl/notosansmono) | SIL OFL 1.1 | https://github.com/google/fonts/tree/main/ofl/notosansmono | tự lưu trong `video/fonts-mono/` kèm `OFL-NotoSansMono.txt` |
| Lời đọc (Thanh Bình) | voice (TTS) | VieNeu-TTS v3 Turbo (`pnnbao-ump/VieNeu-TTS-v3-Turbo`) | Apache-2.0 theo trang mô hình; người dùng đã xác nhận cho phép dùng (2026-10-26), xem `series/dinh-sinh/publish-notes.md` | https://huggingface.co/pnnbao-ump/VieNeu-TTS-v3-Turbo | Giữ dòng TTS ở đuôi video; bật khai báo AI khi đăng (do `publisher-prep`) |

_Ghi chú ds30_: mũi tên, dấu ≠, dấu X, dấu tick, đồng hồ cát, vạch đếm vẽ bằng hình (không dùng glyph font), trừ "—", "…", "=", "+", "/", "&" và "·" có trong font.
