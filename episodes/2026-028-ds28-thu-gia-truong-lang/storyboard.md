# Storyboard — 2026-028-ds28-thu-gia-truong-lang

- **Tập:** ds28 "Thư giả của trưởng làng" (tập 28/30, Chương III) · `script.vi.md` **v2.1** (nhịp 7 "Trong hệ thống") · fact-check `passed` (+ changelog v2.1). Chỉ bản **vi** (EN tạm dừng); mọi chữ là biến trong `video/story.js` (`TXT`).
- **Công cụ chính:** `lemo-opuscar`, style `dong-ho`, 1080×1920, **24 fps**. Cấu trúc như ds25/ds20: mặt trước (chuyện làng) → **lật 2D sang mặt sau** (Engineering, mực chàm, một điểm đỏ) → lật về → câu kết → teaser → đuôi (disclaimer + outro).
- **Thời lượng — dựng từ `vo.json` MỚI** (Thanh Bình, gap 0.3s, `total` 81.54s): 14 nhịp + nhịp `outro` (nhịp 15, `kind: outro`, 79.22–81.54s, gap trước 0.6s). Phần kể hết 78.62s; hình hết **84.000s = 2016 frame** (đuôi 2.46s). `text` nhịp 1–14 khớp **từng ký tự** cột VO script v2.1 (đã so bằng mã, bỏ "(tiếng mõ)" và markdown); nhịp 15 khớp `series/dinh-sinh/outro.vi.txt`. **Header script ghi "~85–90s / cột thời điểm tới 94s" là ước lượng cũ; VO thật 81.54s (kể xong 78.62s)** — cột thời điểm của script bỏ.
- **Mốc con:** `silencedetect` (−38 dB, 0.1s) trên từng `beat_XX.wav`; từ trong cụm đặt theo tỉ lệ âm tiết. Chưa nghe tai.
- **Nhạc / SFX:** đàn tranh (CC0), sáo (flute thay thế), woodblock, gong nhỏ, foley tổng hợp. **Mõ đúng MỘT lần: 28.02s (frame 672), lúc lật sang mặt sau, trong gap nhịp 6→7 (27.90–28.20).** −14 LUFS, TP ≤ −1 dBTP. License: `assets/LICENSES.md`.
- **Nhân vật:** cụ Bá (`cuBa`), chú Tào (`chuTao`), người lạ (`nguoiLa`, không mặt), bà Hai (`baHai`, teaser), người dân (`danNonLa`, `danQuaiThao`, `beHaiBui`). Không có nhân vật mới ngoài `cast.md`.
- **Quy tắc áp dụng:** không vàng phủ rộng (vàng chỉ ở dải đất hẹp và màu cố định nhân vật); chữ mặt trước không xuyên mặt sau; phụ đề ≤ 2 dòng; chữ mặt sau ≥ 44px, nội dung mặt sau ≤ x 900 (đã quét điểm ảnh trên bản render cuối: không điểm nào x > 905 từ 28.5s đến 70.4s); không số liệu ngoài script (9.000 người, 50 bao gạo); các "dải ký hiệu", "thanh băm" (hash), số hàng chữ là hình minh hoạ, không phải số liệu; không tên sản phẩm; không khẳng định ngoài script. **Bảo mật (luật 9):** chỉ mức giáo dục & phòng thủ — không vẽ cách giả nét chữ, khắc dấu hay giả chữ ký; người lạ không mặt, không gắn vùng miền; "khắc giả" chỉ là hai dấu y hệt cạnh nhau.
- **Bài học QA ds17–ds25 áp dụng:** mặt sau có hình/nhãn ngay đầu mỗi nhịp (plaque 28.30, chữ 28.40; khoá 32.12; chữ 42.72; chip 51.50; plaque 57.68; plaque 62.98); mũi tên/vòng đỏ đều có bbox đúng và đã kiểm khung; X đỏ (25.25, 41.90), tích đỏ (47.05), cảnh báo đỏ (55.45), dải chữ ký chuyển đỏ (69.40) giữ ≥ 0.7s; plaque disclaimer + outro hiện cùng lúc 79.22 và giữ tới hết hình; teaser to (quầy chợ + đồng hồ cát + 3 người ngơ ngác, số người khớp: không đếm số cụ thể).

## Lưới thời gian (frame = round(giây × 24))

| Nhịp | VO | Nội dung | Tờ |
|---|---|---|---|
| B1 | 0.00–2.80 | Hook: hai lá thư mở trên bàn, nét bút y hệt; dấu hỏi giữa hai lá (1.81 "một lá là giả"); plaque "Cùng nét chữ / một lá là giả" | H |
| B2 | 3.10–5.26 | Cartouche "Làng Đình Sinh · 9.000 người" (sub 4.03); kho lương, chú Tào gãi đầu, thẻ bài treo ở cửa (3.85), dân làng hiện dần | S |
| B3 | 5.56–11.08 | Cửa kho chắn chéo hai tấm ván (5.90); người lạ không mặt đến hòm thư, bỏ thư vào (7.40); chú Tào cầm thư đọc (8.05); plaque "Cụ Bá lệnh xuất 50 bao gạo." (9.58); chồng bao gạo (10.20) | M |
| B4 | 11.38–15.22 | Cổng làng, chú Tào cầm thư rồi ghi sổ (12.91); plaque "50 bao gạo / ra khỏi làng" (14.03); xe chở bao gạo đi ra, khuất sau luỹ tre (14.01–15.10) | X |
| B5 | 15.52–18.88 | Cụ Bá cầm thư, vuốt râu; hai lá thư trên bàn thấp, ba dấu hỏi (17.25); plaque "Nhìn chữ / không phân biệt được" | C |
| B6a | 19.18–21.76 | Plaque "Con dấu / chỉ cụ giữ"; cụ Bá, bàn có con dấu và hộp gỗ mở; 21.08 hộp đóng + khoá | D1 |
| B6b | 22.30–27.90 | Plaque "Mẫu dấu / treo ở đình"; đình + bảng mẫu dấu; chú Tào đối chiếu (tích đỏ 23.65); dấu không khớp mẫu (24.57) → X đỏ trên thư (25.25); người lạ (26.00); dấu thứ hai y hệt (26.90) | D2 |
| (lật) | 27.84–28.34 | Co `scaleX` 27.84–28.02, **mõ 28.02**, mở 28.04–28.34 | — |
| B7 | 28.20–31.80 | Plaque "DIGITAL SIGNATURE" (28.30; sub "chữ ký số" 30.95); lá thư mực chàm (28.40); con dấu thu nhỏ + mũi tên chỉ vào dải ký hiệu (28.99); dải (29.30); khung đỏ quanh dải (29.85) | Mặt sau |
| B8 | 32.10–42.26 | Hai khoá (32.12/32.35); chip `private key → ký` (33.55) + hộp con dấu + ổ khoá (34.60); chip `public key → kiểm` (36.98); ba người dùng (38.20); bảng có mái (40.75) + chip "phải lấy từ nơi tin cậy" (41.00); khoá lạ do người khác mang tới + X đỏ (41.55/41.90) | Mặt sau |
| B9 | 42.56–51.12 | Thư → hộp nén (hash) → dải; khoá ký (44.00); thanh băm (44.45); chip `hash(thư) → ký` (44.85); kiểm: thư+dải → khoá công khai → tích đỏ (47.05), chip `integrity` (47.38); người giữ khoá + khoá bí mật → tích, chip `authenticity` (50.36) | Mặt sau |
| B10 | 51.42–57.26 | Chip "được thiết kế để / không giả được" (51.50); người dùng không khoá: mũi tên bị chặn + X, dải nét đứt (52.0–53.85); khoá rơi + cảnh báo đỏ (55.40), chip "không phải tuyệt đối"; kẻ gian ký ra dải thật (56.30), chip "khoá lộ = mất hết" | Mặt sau |
| B11 | 57.56–62.60 | Plaque "KÝ ≠ MÃ HOÁ" (57.68; sub "ký không giấu nội dung" 58.89); thư có chữ ký + con mắt + tích (58.95–59.55); thư bị phủ mực + ổ khoá + mắt gạch chéo (61.12–62.00), chip "mã hoá" | Mặt sau |
| B12 | 62.90–70.18 | Plaque "KHÁC VỚI LÀNG"; chip "dấu không gắn với chữ" (64.04); ba tờ khác nhau, cùng một dấu (64.10/64.60/65.10); chip "chữ ký số thì có" (67.09); thư + dải khớp → thư sửa một chữ, dải chuyển đỏ (69.40) + chip "không khớp" | Mặt sau |
| (lật về) | 70.12–70.62 | Co 70.12–70.30, mở 70.32–70.62 | — |
| B13 | 70.48–74.96 | Cartouche đỏ son 3 dòng (dòng 1: 70.56; dòng 2–3: 72.23); đình, bảng mẫu dấu, chú Tào đối chiếu có tích; ấn đỏ góc tranh (74.40) | K |
| B14 | 75.26–78.62 | Teaser: plaque "Tập sau: Làng ốm mà không ai biết"; chợ sáng: quầy chậm, đồng hồ cát, ba người ngơ ngác với dấu hỏi | T |
| wash | 78.66–79.16 | Rửa về giấy trắng | — |
| B15 outro | 79.22–81.54 | Ấn + `disclaimer_fiction` + `disclaimer_tts` hiện **cùng lúc** câu outro bắt đầu (79.22); giữ tới hết hình 84.0s | giấy trắng |

## Biến chữ (nguồn: cột On-screen của script)
`hook_text`, `village_head`, `quote_1/2`, `out_head`, `look_head`, `seal_head`, `sample_head`, `sig_head/sub`, `lbl_priv/pub`, `chip_trust`, `chip_hash`, `chip_integrity`, `chip_auth`, `design_a/b`, `not_abs`, `leak`, `neq_a/b/sub`, `chip_enc`, `chip_sig`, `differs_head/a/b`, `chip_bad`, `closing_line` (= `closing_1..3`), `next_ep`, `outro_line`, `disclaimer_fiction`, `disclaimer_tts` — giá trị chính xác trong `video/story.js`. Ghi chú: `quote_1/2` hiện "50" (script on-screen) trong khi VO đọc "năm mươi" (như script); `chip_sig` ("ký") và `chip_enc` ("mã hoá") là nhãn ngắn thêm cho hai thư ở nhịp 11, lấy từ chính lời đọc.

## Cần nghe tai (không sửa file dùng chung)
- "Trong hệ thống" (nhịp 7), "digital signature", "integrity", "authenticity" (đều `ok` trong tsv, chưa nghe tai); "khoá" / "mã hoá" lặp nhiều lần (dấu thanh).
- `private key`, `public key`, `hash(thư)` chỉ hiện trên hình, **không đọc** (không cần có trong pronunciation.tsv).
- Nhịp 8 là câu dài (10.2s), nhịp 9 dài (8.6s) — kiểm nhịp ngắt bằng tai; "Follow" cuối.

## Ghi chú cho fact-checker / QA (phần kỹ thuật trên hình)
- Chỉ có khẳng định trong script v2.1. Ánh xạ: dải chữ ký = chữ ký số của thư (S1); khoá bí mật = ký, khoá công khai = kiểm (S1); khoá công khai phải lấy từ nơi tin cậy — bảng mẫu có mái = đình làng, khoá "lạ" bị X (S1 §3); thư → bản tóm tắt (hộp nén, thanh băm) → ký, "thường" (S1/S3); tích đỏ = kiểm khớp (integrity + authenticity); mũi tên bị chặn / dải nét đứt = không có khoá bí mật thì không tạo được chữ ký hợp lệ, "được thiết kế" (S1/S4) và khoá lộ → ký như thật; thư có chữ ký đọc được, thư bị phủ mực + khoá = mã hoá (S2/S3); dấu y hệt trên mọi tờ vs chữ ký gắn nội dung, sửa một chữ → không khớp (S1/S4).
- Mũi tên "kiểm" ở B9: thư + dải đi vào khoá công khai rồi ra tích — **minh hoạ** của "kiểm khớp", không mô tả thuật toán kiểm.
- Số dòng chữ trong thư, số vạch/thanh băm, số người dùng (3), số tờ (3) là hình minh hoạ, không phải số liệu.

## Metadata đăng bài (nháp)
- **Tiêu đề:** Thư giả của trưởng làng — chữ ký số (digital signature) là gì?
- **Mô tả:** Nét chữ thì bắt chước được, nên lá thư giả vẫn qua mặt chú thủ kho. Cụ Bá giữ một con dấu riêng, mẫu dấu treo ở đình. Trong hệ thống, đó là chữ ký số: ký bằng khoá bí mật, kiểm bằng khoá công khai lấy từ nơi tin cậy; kiểm khớp cho biết thư không bị sửa (integrity) và đúng người giữ khoá đã ký (authenticity). Được thiết kế để không giả được nhưng không tuyệt đối — khoá lộ thì mất hết. Ký không phải mã hoá: muốn giấu nội dung, phải mã hoá.
  + chân mô tả bắt buộc theo `series/dinh-sinh/publish-notes.md` (làng hư cấu + TTS), bật khai báo AI.
- **Hashtag:** #ChuyenLangDinhSinh #SystemDesign #ChuKySo #DigitalSignature #Security #AnNinhMang #HocIT
