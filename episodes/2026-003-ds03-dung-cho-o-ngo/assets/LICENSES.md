# Asset licenses — 2026-003-ds03-dung-cho-o-ngo

| Asset | Loại | Nguồn / tác giả | License | Link | Ghi chú |
|---|---|---|---|---|---|
| Đàn tranh (`dan_tranh`, `dan_tranh_trem`), woodblock, gong nhỏ (`gong2`), trống tay (`frame_drum`) | music (mẫu thu thật) | Versilian Community Sample Library (Versilian Studios) | CC0 1.0 | https://github.com/sgossner/VCSL | Dùng trong bản nhạc gốc `video/mix.py`; file LICENSE nằm trong `~/lemo-opuscar/core/audio/instruments/vcsl/` |
| Sáo (`flute`, thay thế — KHÔNG phải sáo trúc thật) | music (mẫu thu thật) | VS Chamber Orchestra: Community Edition / VSCO 2 CE (Versilian Studios) | CC0 1.0 | https://versilian-studios.com/vsco-community/ | |
| **Mõ** (`log_drum`, dùng đúng 1 lần ở 34.11s, lúc lật sang mặt sau) | sfx (mẫu thu thật) | VS Chamber Orchestra: Community Edition / VSCO 2 CE (Versilian Studios), cộng một tiếng woodblock VCSL chồng lên | CC0 1.0 | https://versilian-studios.com/vsco-community/ | **Xấp xỉ**: không phải mõ Việt Nam thu thật |
| Tiếng giấy, ấn đóng, tách gỗ, bước chân, nét bút, búa đe (anvil), lửa lò, gió ruộng, nước bến, ổ khoá "cạch", búa xa, "bịch" gỗ… | sfx | Tổng hợp bằng mã (`video/mix.py`, `core/audio/sfx.py`), không có bản thu | n/a (tạo bởi dự án; công thức phỏng theo demo MIT của Lemo-Opuscar) | — | Không dùng tiếng gà/tiếng người thu sẵn |
| Nhạc nền ~80s | music | Sáng tác gốc trong `video/mix.py` (ngũ cung Rê thứ) từ các mẫu CC0 ở trên | CC0 mẫu + bản phối của dự án | — | |
| Toàn bộ hình (giấy điệp, khối màu, nhân vật, hòm thư, cổng nhà, lò rèn, ruộng, bến, quầy chợ, kho thóc, bàn phân thư, sơ đồ, ấn) | image | Vẽ bằng mã (`brand/styles/dong-ho/demo/`, `video/*.js`); không tái tạo tranh/nhân vật có thật | n/a (dự án) | — | engine `print.js` phỏng theo Lemo-Opuscar ukiyoe demo, MIT |
| Alfa Slab One (Eduardo Tunni), Noto Serif (Google) | font | Google Fonts | SIL OFL 1.1 | https://fonts.google.com | tự lưu trong `brand/styles/dong-ho/demo/fonts/` kèm văn bản OFL |
| Noto Sans Mono (Noto Project Authors) — chỉ cho thuật ngữ tiếng Anh trên mặt sau | font | github.com/google/fonts (ofl/notosansmono) | SIL OFL 1.1 | https://github.com/google/fonts/tree/main/ofl/notosansmono | tự lưu trong `video/fonts-mono/` kèm `OFL-NotoSansMono.txt` |
| Lời đọc (Thanh Bình) | voice (TTS) | VieNeu-TTS v3 Turbo (`pnnbao-ump/VieNeu-TTS-v3-Turbo`) | Apache-2.0 theo trang mô hình; **còn mở**: dữ liệu huấn luyện/ý "personal use" chưa rõ, xem `series/dinh-sinh/voice.md` | https://huggingface.co/pnnbao-ump/VieNeu-TTS-v3-Turbo | Cần chốt trước khi đăng; nhãn AI do `publisher-prep` |
