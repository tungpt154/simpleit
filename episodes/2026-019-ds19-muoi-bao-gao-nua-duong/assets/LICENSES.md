# Asset licenses — 2026-019-ds19-muoi-bao-gao-nua-duong

| Asset | Loại | Nguồn / tác giả | License | Link | Ghi chú |
|---|---|---|---|---|---|
| Đàn tranh (`dan_tranh`, `dan_tranh_trem`), woodblock, gong nhỏ (`gong2`) | music (mẫu thu thật) | Versilian Community Sample Library (Versilian Studios) | CC0 1.0 | https://github.com/sgossner/VCSL | Dùng trong bản nhạc gốc `video/mix.py`; file LICENSE nằm trong `~/lemo-opuscar/core/audio/instruments/vcsl/` |
| Sáo (`flute`, thay thế — KHÔNG phải sáo trúc thật) | music (mẫu thu thật) | VS Chamber Orchestra: Community Edition / VSCO 2 CE (Versilian Studios) | CC0 1.0 | https://versilian-studios.com/vsco-community/ | |
| **Mõ** (`log_drum`, dùng đúng 1 lần ở 39.04s, lúc lật sang mặt sau) | sfx (mẫu thu thật) | VS Chamber Orchestra: Community Edition / VSCO 2 CE (Versilian Studios), cộng một tiếng woodblock VCSL chồng lên | CC0 1.0 | https://versilian-studios.com/vsco-community/ | **Xấp xỉ**: không phải mõ Việt Nam thu thật |
| Tiếng giấy, ấn đóng, tách gỗ, bút lông, bước chân, gió tre, hạt gạo, lửa lò, gãy trục (snap)… | sfx | Tổng hợp bằng mã (`video/mix.py`, `core/audio/sfx.py`), không có bản thu | n/a (tạo bởi dự án; công thức phỏng theo demo MIT của Lemo-Opuscar) | — | Không dùng tiếng người/động vật thu sẵn |
| Nhạc nền ~89.5s | music | Sáng tác gốc trong `video/mix.py` (ngũ cung Rê thứ) từ các mẫu CC0 ở trên | CC0 mẫu + bản phối của dự án | — | |
| Toàn bộ hình (hai cuốn sổ, xe bò gãy trục, làng + năm bàn sổ + hai kho, ông Lành viết một dòng, bà Hai cộng hai sổ, đường chặng có lối quay về, bút chì → mực + ghế trống, sơ đồ mặt sau Database A/B, khoá, saga, 2PC, sương, thẻ số hiệu, lò rèn; props mới trong `video/props19.js`, props cũ dùng lại từ ds02–ds13; nhân vật từ `cast.js`) | image | Vẽ bằng mã (`brand/styles/dong-ho/demo/`, `video/*.js`); không tái tạo tranh/nhân vật có thật | n/a (dự án) | — | engine `print.js` phỏng theo Lemo-Opuscar ukiyoe demo, MIT |
| Alfa Slab One (Eduardo Tunni), Noto Serif (Google) | font | Google Fonts | SIL OFL 1.1 | https://fonts.google.com | tự lưu trong `brand/styles/dong-ho/demo/fonts/` kèm văn bản OFL |
| Noto Sans Mono (Noto Project Authors) — chỉ cho thuật ngữ tiếng Anh trên mặt sau | font | github.com/google/fonts (ofl/notosansmono) | SIL OFL 1.1 | https://github.com/google/fonts/tree/main/ofl/notosansmono | tự lưu trong `video/fonts-mono/` kèm `OFL-NotoSansMono.txt` |
| Lời đọc (Thanh Bình) | voice (TTS) | VieNeu-TTS v3 Turbo (`pnnbao-ump/VieNeu-TTS-v3-Turbo`) | Apache-2.0 theo trang mô hình; người dùng đã xác nhận cho phép dùng (2026-10-26), xem `series/dinh-sinh/publish-notes.md` | https://huggingface.co/pnnbao-ump/VieNeu-TTS-v3-Turbo | Giữ dòng TTS ở đuôi video; bật khai báo AI khi đăng (do `publisher-prep`) |

_Ghi chú ds19_: mũi tên, dấu ✓, ?, vạch, dấu − / + trong sổ (chữ Noto Serif "−10", "+10" in trên sổ), "—" và "…" lấy từ font; không dùng font, ảnh hay âm thanh nào ngoài các dòng trên.
