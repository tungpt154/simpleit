# Storyboard — 2026-020-ds20-lo-ren-lam-du-thu

- **Tập:** ds20 "Lò rèn làm đủ thứ" (tập 20/30, mở Chương III) · `script.vi.md` **v2.1** (nhịp 7 "Trong hệ thống") · fact-check `passed` (v2 + changelog v2.1). Chỉ bản **vi** (EN tạm dừng), mọi chữ là biến trong `video/story.js` (`TXT`).
- **Công cụ chính:** `lemo-opuscar`, style `dong-ho`, 1080×1920, **24 fps**. Lý do: một style cho cả mùa (`docs/06-tooling.md`). Cấu trúc như ds16: mặt trước (chuyện làng) → **lật 2D sang mặt sau** (Engineering, mực chàm, một điểm đỏ) → lật về → câu kết → teaser → đuôi (disclaimer + outro).
- **Thời lượng — dựng từ `vo.json` MỚI** (voice Thanh Bình, gap 0.3s, `total` 81.76s): 15 nhịp + nhịp `outro` (nhịp 16 trong file, `kind: outro`, 79.44–81.76s, gap trước 0.6s). Nhịp 15 hết 78.84s; hình hết **84.333s = frame 2024** (đuôi 2.57s). Phần kể 78.84s (bible §6: 70–90s). `text` của nhịp 1–15 trong `vo.json` khớp **từng ký tự** cột VO của script v2.1 (đã so bằng mã); `tts_text` = `text` ở mọi nhịp; nhịp 16 khớp `series/dinh-sinh/outro.vi.txt`. Cột thời điểm của script (kết ở 90s) bỏ vì lệch VO thật.
- **Mốc con:** đo trên audio thật (silencedetect + `tools/align.py`, chỉ dùng thời gian của từ, không dùng chữ Whisper nghe ra).
- **Nhạc / SFX:** đàn tranh (CC0), sáo (flute thay thế), woodblock, gong nhỏ, foley tổng hợp (giấy, búa-đe, lửa, tre, bước chân…). **Mõ đúng MỘT lần: 32.26s (frame 774), lúc lật sang mặt sau, trong gap nhịp 6→7 (32.14–32.44).** Mix: nhạc thấp hơn VO ~8 dB, −14 LUFS, TP ≤ −1 dBTP. License: `assets/LICENSES.md`.
- **Nhân vật:** bác Thiết (`bacThiet`, `bacThietSit` khi lò nguội), bà Hai (`baHai`, callback "con dao đặt từ tập 7"), người dân (`danNonLa`, `danQuaiThao`, đóng vai thợ / người khiêng). Không Cam, không cụ Bá (script không có).
- **Quy tắc áp dụng:** không vàng phủ rộng (vàng chỉ ở dải đất hẹp, màu cố định nhân vật, lõi ngọn lửa); chữ mặt trước không xuyên mặt sau (chỉ hình mờ ở đầu nhịp 7); phụ đề ≤ 2 dòng, ≤ 66 ký tự/mẩu; chữ mặt sau ≥ 44px, nội dung trong x ≤ 900; hàng lặp là hình (vạch/biểu tượng), không phải số liệu; không số liệu ngoài `6.000` (minh hoạ) và "1" trong "vẫn 1 lần triển khai" (có trong script); không tên sản phẩm; không khẳng định ngoài script.
- **Bài học QA ds16 đã áp dụng:** nội dung trong safe zone phải x ≤ 900; không để khung trống > 1s ở mặt sau (mỗi nhịp mặt sau có phần mới in ra liên tục); hàng lặp không cần đếm; biểu tượng đồ vật vẽ rõ (nồi đen có quai, bản lề hai lá + trục).

## Lưới thời gian (frame = round(giây × 24))

| Nhịp | VO | Nội dung | Tờ |
|---|---|---|---|
| B1 | 0.00–2.24 | Hook: lò nguội bốc hơi, bác Thiết ngồi khoanh tay, nồi nứt, dao/cuốc/bản lề dở dang | H |
| B2 | 2.54–7.74 | Cartouche "Làng Đình Sinh · 6.000 người"; lò cháy, bốn đống hàng lần lượt dao–cuốc–nồi–bản lề | S |
| B3 | 8.04–9.88 | Ba người sát nhau, thanh sắt chuyền tay | V |
| B4 | 10.18–15.54 | Mái nhà thêm dần (làng lớn); mũi tên lên trên nồi, cả lò bùng to, sưởi nóng cả dao/cuốc; khuôn bản lề, dao nứt (đường đứt nối khuôn → dao) | N |
| B5 | 15.84–20.00 | Nửa trái: lò nguội, nồi nứt, bà Hai chờ (bong bóng con dao, đồng hồ cát); nửa phải: tường khuôn, thợ mới nhìn lên, dấu hỏi | C |
| B6 | 20.30–32.14 | Mặt cắt xưởng: mái, vách tre, biển ba gian, cửa, thợ đi qua cửa; hầm lò chung bốc lửa, slip "chung một xưởng, chung một lò"; sửa → lửa tắt (hơi nước); gian nồi có lò riêng + ống khói; "cái giá: phải giữ vách" + dây buộc vách | G |
| (lật) | 32.08–32.58 | Co `scaleX` 32.08–32.26, **mõ 32.26**, mở 32.28–32.58 | — |
| B7 | 32.44–36.92 | MONOLITH: khối (khung đỏ khi nói "monolith"), bốn biểu tượng bên trong, một mũi tên xuống = triển khai cùng nhau | Mặt sau |
| B8 | 37.22–45.38 | `monolith ≠ xấu`; ba chip ✓ (một repo / một pipeline / gọi trực tiếp) + mũi tên gọi trực tiếp giữa các phần; chip "Martin Fowler — MicroservicePremium (2015)" | Mặt sau |
| B9 | 45.68–50.80 | `coupling · sửa A → vỡ B`; sáu dây chằng chịt; vòng đỏ ở A, dây đỏ, vòng đỏ + vết nứt ở B | Mặt sau |
| B10 | 51.10–56.86 | Búa nhỏ trên "nồi" → cả khung đỏ + mũi tên xuống chip "đổi nhỏ → deploy cả khối"; mũi tên lên trên nồi, nhân cả khối thành hai (bản sao khung đỏ) + chip "scale cả khối" | Mặt sau |
| B11 | 57.16–63.48 | `modular monolith`; chip "vẫn 1 lần triển khai", bốn vùng viền đỏ (ranh giới) + chip "ranh giới rõ"; cửa cho mỗi vùng, mũi tên chỉ "public API" | Mặt sau |
| B12 | 63.78–66.66 | "tách khi có lý do"; chip `independent deploy` / `independent scale`; vùng nồi tách thành hộp riêng có ống khói, ô cũ nét đứt | Mặt sau |
| B13 | 66.96–72.32 | "KHÁC VỚI LÀNG" + chip "ranh giới trong code / không tự đứng vững"; vách đặc → nét chấm (vô hình), vòng đỏ ở lỗ, mũi tên đi xuyên | Mặt sau |
| (lật về) | 72.26–72.76 | Co 72.26–72.44, mở 72.46–72.76 | — |
| B14 | 72.62–76.46 | Cartouche đỏ son 3 dòng ("Làm chung một lò không có lỗi." / "Lỗi là khi một mẻ hỏng" / "làm tắt cả lò."); xưởng đủ ba gian, lửa đều, gian nồi lò riêng; dấu ấn đỏ góc tranh | K |
| B15 | 76.76–78.84 | Teaser: plaque "Tập sau: Bảy phường cho một cái đinh"; bảy biển phường mọc lên (dao, cuốc, nồi, bản lề, đinh, búa, kìm); hai người khiêng đe trên đòn đi ngang | T |
| wash | 78.84–79.44 | Rửa về giấy trắng | — |
| B16 outro | 79.44–81.76 | Ấn + `disclaimer_fiction` + `disclaimer_tts` hiện **cùng lúc** câu outro bắt đầu (79.44s); hình hết 84.333s | giấy trắng |

## Biến chữ (nguồn: cột On-screen của script)
`hook_text`, `village_head`, `first_head`, `grow_head`, `stop_head`, `split_head`, `split_shared`, `split_cost`, `mono_head`, `notbad_head`, `chip_repo/pipe/direct`, `fowler_a/b`, `coupling_head`, `lbl_a/b`, `deploy_row`, `scale_row`, `modular_head`, `chip_bound`, `chip_once`, `lbl_api`, `split_when`, `ind_deploy`, `ind_scale`, `differs_head/a/b`, `closing_line` (= `closing_1..3`), `next_ep`, `outro_line`, `disclaimer_fiction`, `disclaimer_tts` — giá trị chính xác trong `video/story.js`.

## Ghi chú cho fact-checker (phần kỹ thuật trên hình)
- Chỉ có các khẳng định trong script v2.1. Hình ánh xạ: khối = triển khai cùng nhau (S1/S5); chip repo/pipeline/gọi trực tiếp = S2; coupling = S2; deploy/scale cả khối = S1; modular = S2 (vẫn một lần triển khai, ranh giới giữ nghiêm, cửa riêng); tách có lý do = S3/S5; vách vô hình = S2.
- "public API" lên hình là thuật ngữ có trong script (mục "Thuật ngữ trên màn hình"); mũi tên chỉ vào cửa của vùng thứ hai chỉ là minh hoạ vị trí cửa.
- Bảy biển phường ở teaser là minh hoạ cho "Bảy phường" (tập 21), không phải số liệu kỹ thuật.

## Metadata đăng bài (nháp)
- **Tiêu đề:** Lò rèn làm đủ thứ — monolith có xấu không?
- **Mô tả:** Lò bác Thiết làm dao, cuốc, nồi, bản lề cùng một chỗ: lúc đầu nhanh, lớn lên thì một mẻ hỏng làm tắt cả lò. Trong hệ thống, đó là monolith: không xấu, nhưng khi các phần dính chặt (coupling) thì sửa một chỗ phải build và deploy lại cả khối. Giữ ranh giới rõ bên trong (modular monolith), chỉ tách phần nào có lý do triển khai hay scale riêng. (Quan điểm của Martin Fowler, 2015: phần lớn hệ thống nên bắt đầu là một monolith.)
  + chân mô tả bắt buộc theo `series/dinh-sinh/publish-notes.md` (làng hư cấu + TTS), bật khai báo AI.
- **Hashtag:** #ChuyenLangDinhSinh #SystemDesign #Monolith #ModularMonolith #KienTrucPhanMem #LapTrinh #Backend #HocIT
