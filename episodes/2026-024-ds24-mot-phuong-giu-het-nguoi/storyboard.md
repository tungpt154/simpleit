# Storyboard — 2026-024-ds24-mot-phuong-giu-het-nguoi

- **Tập:** ds24 "Một phường giữ hết người khuân vác" (tập 24/30) · `script.vi.md` **v2.1** (nhịp 7 "Trong hệ thống") · fact-check `passed` (v2 + changelog v2.1). Chỉ bản **vi** (EN tạm dừng); mọi chữ là biến trong `video/story.js` (`TXT`).
- **Công cụ chính:** `lemo-opuscar`, style `dong-ho`, 1080×1920, **24 fps**. Cấu trúc như ds16/ds20: mặt trước (chuyện làng) → **lật 2D sang mặt sau** (Engineering, mực chàm, một điểm đỏ) → lật về → câu kết → teaser → đuôi (disclaimer + outro).
- **Thời lượng — dựng từ `vo.json` MỚI** (Thanh Bình, gap 0.3s, `total` 81.2s): 13 nhịp + nhịp `outro` (nhịp 14, `kind: outro`, 78.92–81.24s, gap trước 0.6s). Nhịp 13 hết 78.32s; hình hết **83.75s = frame 2010** (đuôi 2.51s). `text` nhịp 1–13 khớp **từng ký tự** cột VO script v2.1 (đã so bằng mã); `tts_text` = `text`; nhịp 14 khớp `series/dinh-sinh/outro.vi.txt`. Cột thời điểm của script (kết ở 91s) bỏ vì lệch VO thật.
- **Mốc con:** đo trên audio thật (`silencedetect` + `tools/align.py`, chỉ lấy thời gian từ, không dùng chữ Whisper nghe ra).
- **Nhạc / SFX:** đàn tranh (CC0), sáo (flute thay thế), woodblock, gong nhỏ, foley tổng hợp. **Mõ đúng MỘT lần: 37.86s (frame 909), lúc lật sang mặt sau, trong gap nhịp 6→7 (37.74–38.04).** Mix: nhạc thấp hơn VO ~8 dB, −14 LUFS, TP ≤ −1 dBTP. License: `assets/LICENSES.md`.
- **Nhân vật:** chú Tào (`chuTao`), bà Hai (`baHai`), người dân (`danNonLa`, `danQuaiThao`) và **người khuân vác** (hình mới `porter24`: nón lá, đòn gánh; áo giấy khi dùng chung, áo đỏ/xanh/đen khi chia đội: than/kho gạo/rèn). Cầu dao "TẠM HẾT" của bác Thiết (tập 23) vẽ lại bằng mã (`cauDao24`, thẻ đỏ không chữ), bác Thiết không xuất hiện. Không Cam, không cụ Bá.
- **Quy tắc áp dụng:** không vàng phủ rộng (vàng chỉ ở dải đất hẹp, màu cố định nhân vật, lõi ngọn lửa); chữ mặt trước không xuyên mặt sau; phụ đề ≤ 2 dòng; chữ mặt sau ≥ 44px, nội dung trong x ≤ 900; không số liệu ngoài 7.500 / 20 / 6·8·6 (đều ASSUMPTION trong script); không tên sản phẩm; không khẳng định ngoài script. Bao gạo vẽ có bông lúa trên mặt bao (không đọc nhầm thành bao tiền).
- **Bài học QA ds17–ds20 đã áp dụng:** mặt sau có hình/tiêu đề ngay đầu mỗi nhịp (B7 vỏ thuyền 38.30, B8 khung 41.36, B9 pool 51.05, B10 plaque 56.66, B11 plaque 63.00), không khung trống > 1s; bbox reveal kiểm bằng ảnh; mũi tên/vách đỏ nhìn thấy thật (đã sửa vách đỏ bị nhân màu với vách xanh thành đen); teaser: 10 cờ phướn đúng "mười làng", cổng chợ to; plaque disclaimer + outro hiện cùng lúc 78.92s.

## Lưới thời gian (frame = round(giây × 24))

| Nhịp | VO | Nội dung | Tờ |
|---|---|---|---|
| B1 | 0.00–2.40 | Hook: nửa trái lò than + 20 người ngồi, nửa phải kho gạo chất bao, chú Tào gãi đầu | H |
| B2 | 2.70–8.62 | Cartouche "Làng Đình Sinh · 7.500 người" + "Đội khuân vác chung: 20 người"; mái làng, gốc đa, 20 người ngồi (4 hàng × 5), ba người giơ phiếu | S |
| B3 | 8.92–12.84 | Ngày thường: ba người đi tới lò than / kho / lò rèn rồi gánh về gốc đa | V |
| B4 | 13.14–19.22 | Lò than chậm (đồng hồ cát), ba nhóm × 5 người lần lượt tới, đặt gánh, ngồi chờ; đống than "chưa ra" nét đứt; ba chấm | N |
| B5 | 19.52–25.76 | Hai ô: trên 20/20 người ở lò than; dưới kho + chú Tào + bà Hai ở chợ, bong bóng người nét đứt gạch chéo, dấu ✓ ở kho, 3 bóng người nét đứt, cầu dao treo | C |
| B6 | 26.06–37.74 | Ba hàng đội 6·8·6 (áo đỏ/xanh/đen) → thuyền có vách, một khoang ngập, 3 dấu ✓ → cái giá: nhóm than ngồi quạt, nhóm kho tất bật, mũi tên nét đứt + X đỏ | G, B, Z |
| (lật) | 37.62–38.18 | Co 37.62–37.86, **mõ 37.86**, mở 37.88–38.18 | — |
| B7 | 38.04–41.00 | BULKHEAD · vách ngăn: thân thuyền mực chàm, ba vách, một khoang tô nước, vách chuyển đỏ lúc nói "bulkhead" (39.62) | Mặt sau |
| B8 | 41.30–50.50 | "connection pool cạn": bên gọi, pool 8 ô, dịch vụ chậm (hourglass); ô lần lượt bị kéo sang hàng đợi; dịch vụ khác + X đỏ | Mặt sau |
| B9 | 50.80–56.32 | Pool A · Pool B · Pool C — tách rời; mỗi pool một dịch vụ; dịch vụ A chậm, chỉ pool A cạn (khung đỏ); B, C ✓; biểu tượng lò than / kho / lò rèn dưới mỗi pool | Mặt sau |
| B10 | 56.62–62.62 | trade-off: mũi tên nét đứt B→A + X đỏ; chip "kém hiệu quả hơn", "thêm chi phí quản lý"; thuyền vách + cầu dao (circuit breaker) | Mặt sau |
| B11 | 62.92–72.12 | KHÁC VỚI LÀNG: bốn vách dày dần (thread pool · process · container · VM) và chồng đồng xu cao dần; vòng đỏ quanh chồng cao nhất (71.55) | Mặt sau |
| (lật về) | 71.96–72.46 | Co 71.96–72.14, mở 72.16–72.46 | — |
| B12 | 72.42–75.30 | Cartouche đỏ son 3 dòng; lò than vẫn chậm, nhóm kho gạo khiêng gạo ra chợ; ấn đỏ góc tranh | K |
| B13 | 75.60–78.32 | Teaser: plaque "Tập sau: Chợ phiên mười làng"; cổng chợ to, đám đông, mười cờ phướn mọc lần lượt (77.26–77.89) | T |
| wash | 78.20–78.86 | Rửa về giấy trắng | — |
| B14 outro | 78.92–81.24 | Ấn + `disclaimer_fiction` + `disclaimer_tts` hiện **cùng lúc** câu outro (78.92s); hình hết 83.75s | giấy trắng |

## Cần nghe tai (không sửa file dùng chung)
- "bulkhead" (đã `ear-ok` trong pronunciation.tsv), "connection pool", "pool", "circuit breaker", "container" (đã `ok`). Cần nghe: "Chú Tào" (nhận dạng nghe ra "chú tàu"), "thread pool"/"process"/"VM" chỉ hiện trên hình, không đọc.
- "phường" (nhận dạng nghe lẫn "phương"), "khuân vác" (nghe lẫn "khuân phác").

## Ghi chú cho fact-checker (phần kỹ thuật trên hình)
- Thuyền + vách = ẩn dụ; pool/cell/dịch vụ chậm bám S1 (connection pool cho từng dịch vụ); trade-off và "dùng cùng circuit breaker" bám S1; bốn cỡ vách + chồng xu bám S1 (nhịp 11, "thường" giữ như script).
- Chip trên pool: "gọi dịch vụ khác cũng hỏng" thay cho "→ gọi dịch vụ khác cũng hỏng" của script (mũi tên bỏ vì không vừa plaque; nghĩa như cũ).
- Số đếm trên hình (20 người, 6·8·6, 10 cờ) là minh hoạ ASSUMPTION; cầu dao = tham chiếu tập 23.

## Metadata đăng bài (nháp)
- **Tiêu đề:** Một phường giữ hết người khuân vác — bulkhead là gì?
- **Mô tả:** Cả đội 20 người khuân vác dùng chung, chỉ một lò than chậm là kho gạo hết người. Trong hệ thống, chia tài nguyên thành từng ngăn riêng như vách khoang thuyền gọi là bulkhead: mỗi dịch vụ một pool, dịch vụ chậm chỉ làm cạn pool của nó. Cái giá: dùng tài nguyên kém hiệu quả hơn, thêm việc quản lý; nên dùng cùng circuit breaker.
  + chân mô tả bắt buộc theo `series/dinh-sinh/publish-notes.md` (làng hư cấu + TTS), bật khai báo AI.
- **Hashtag:** #ChuyenLangDinhSinh #SystemDesign #Bulkhead #ConnectionPool #KienTrucPhanMem #LapTrinh #Backend #HocIT
