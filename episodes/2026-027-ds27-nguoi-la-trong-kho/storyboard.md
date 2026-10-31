# Storyboard — 2026-027-ds27-nguoi-la-trong-kho

- **Tập:** ds27 "Người lạ trong kho lương" (tập 27/30, Chương III) · `script.vi.md` **v2.1** (nhịp 7 "Trong hệ thống") · fact-check `passed` (+ changelog v2.1). Chỉ bản **vi** (EN tạm dừng); mọi chữ là biến trong `video/story.js` (`TXT`).
- **Công cụ chính:** `lemo-opuscar`, style `dong-ho`, 1080×1920, **24 fps**. Cấu trúc như ds16/ds20/ds25: mặt trước (chuyện làng) → **lật 2D sang mặt sau** (Engineering, mực chàm, một điểm đỏ) → lật về → câu kết → teaser → đuôi (disclaimer + outro).
- **Thời lượng — dựng từ `vo.json` MỚI** (Thanh Bình, gap 0.3s, `total` 77.80s): 13 nhịp + nhịp `outro` (nhịp 14 trong file, `kind: outro`, 75.48–77.80s, gap trước 0.6s). Phần kể hết 74.88s; hình hết **80.333s = 1928 frame** (đuôi 2.53s). `text` nhịp 1–13 khớp **từng ký tự** cột VO script v2.1 (đã so bằng mã); nhịp 14 khớp `series/dinh-sinh/outro.vi.txt`; `tts_text` = `text` (không nhịp nào bị đổi cách đọc). **Header script ghi "~85–90s" là ước lượng cũ; VO thật 77.8s, hình 80.3s.** Cột thời điểm của script (kết 91s) bỏ vì lệch VO thật.
- **Mốc con:** đo trên audio thật bằng `silencedetect` (−38 dB, 0.1s); từ đặt theo tỉ lệ âm tiết trong từng cụm giữa hai quãng lặng (không dùng Whisper). Sai số ~±0.2s, đặc biệt nhịp 6 ("Hai:" ~27.3s, ranh giới "mặt." / "nhà cụ.") và các từ tiếng Anh dài (authentication).
- **Nhạc / SFX:** đàn tranh (CC0), sáo (flute thay thế), woodblock, gong nhỏ, foley tổng hợp. **Mõ đúng MỘT lần: 35.06s (frame 841), lúc lật sang mặt sau, trong gap nhịp 6→7 (34.94–35.24).** −14.0 LUFS, true peak −1.7 dBTP. License: `assets/LICENSES.md`.
- **Nhân vật:** cụ Bá (`cuBa`, đứng vuốt râu; thu nhỏ trong bong bóng nhịp 4), ông Cổng (`ongCong`), chú Tào (`chuTao`), ông Lành (`ongLanh`, **dùng làm "người giữ sổ thứ hai" ở cửa kho** — không phải nhân vật mới), bác Thiết (`bacThiet`), người lạ (`nguoiLa`: đen, nón mê, mặt trống), dân (`danNonLa`, `danQuaiThao`, `beHaiBui`). **Không có nhân vật ngoài cast.md.**
- **Quy tắc áp dụng:** không vàng phủ rộng (vàng chỉ ở dải đất hẹp, màu nhân vật, vài thân tre hai bên kho); mái cổng làng teal, mái kho đỏ; chữ mặt trước không xuyên mặt sau; phụ đề ≤ 2 dòng (đã kiểm bằng `SUBLINES`); chữ mặt sau ≥ 44px, nội dung ≤ x 900 (đã quét pixel x 906–1020 trên mọi khung 4 fps của mặt sau: 0 điểm); nội dung mặt sau ≤ y 1270 (trên phụ đề); không số liệu ngoài "9.000 người" (script); lưới 3×3 ở nhịp 10 là minh hoạ, không phải số liệu; không tên sản phẩm; không khẳng định ngoài script. Nội dung bảo mật chỉ ở mức giáo dục & phòng thủ: người lạ chỉ "xưng tên" (lỗi của làng), nhịp 11 chỉ nói lý do phải giữ kỹ mật khẩu/khoá/mã; không mô tả cách lấy hay vượt kiểm soát.
- **Bài học QA ds17–ds25 áp dụng:** mặt sau có hình/nhãn vào ngay đầu mỗi nhịp (hộp AuthN 35.95, ba cánh cửa 41.25, kho 47.70, lưới 52.70, máy 59.95); khoảng trống nửa dưới lâu nhất ~0.5s (đầu nhịp 8, 11 và lúc đổi tranh 66.2–66.3); mũi tên/vòng đỏ có bbox đúng và đã nhìn khung (vòng đỏ ở tick 39.0, mũi tên đỏ 45.6, X đỏ 49.85, vòng đỏ ở ô khoá 58.35, chìa khoá đỏ 62.3); chip giữ ≥1.2s; plaque disclaimer + outro hiện **cùng lúc** 75.48 và giữ tới hết hình; chìa khoá/ổ khoá/cửa/thẻ bài vẽ rõ, có phụ kiện phân biệt (thẻ bài xanh có dây đỏ; tick = vòng + dấu; X đậm).

## Lưới thời gian (frame = round(giây × 24))

| Nhịp | VO | Nội dung | Tờ |
|---|---|---|---|
| B1 | 0.00–2.32 | Hook: kho lương (mái đỏ, tường teal), cửa hé mở dần (0.25–1.05), người lạ (đen, mặt trống) đứng giữa các bao gạo (0.75), bong bóng ba chấm "câu nói" (1.55); plaque "Vào tận kho lương / bằng một câu nói" | H |
| B2 | 2.62–6.38 | Cartouche "Làng Đình Sinh · 9.000 người" (4.00); cổng làng gạch rêu (2.72), ông Cổng ngồi ghế tre (2.95), dây cờ hội còn treo (3.35–4.35), bốn đợt người ra vào (4.95–6.10; đợt cuối có một người lạ) | S |
| B3 | 6.68–11.16 | Plaque "Một câu hỏi / "Anh là ai?"" (sub in 8.30); một dân làng tới, bong bóng "?" của ông Cổng (8.30–9.50), hai người nữa xếp hàng, mỗi người một dấu tick ("ai ông cũng biết mặt", 9.85/10.20/10.55) | V |
| B4 | 11.46–16.90 | Người lạ tới (11.8–12.8); plaque `"Cháu là cháu cụ Bá."` (13.00); bong bóng có hình cụ Bá nhỏ (13.05–14.40); "?" trên đầu ông Cổng (14.55–16.20); thanh chắn tre nâng lên (16.25–16.70) | N |
| B5 | 17.20–21.36 | Plaque "Qua cổng = vào được mọi nơi?"; cổng, lò rèn (bác Thiết), kho (chú Tào); người lạ đi ngang làng tới kho (17.95–19.35); hai bong bóng "…" trên Thiết và Tào (19.55 / 19.80) | C |
| B6 | 21.66–34.94 | Plaque "Hai câu hỏi"; cụ Bá vuốt râu trên chiếu (21.72); chip "1. Có đúng là anh? → thẻ bài" (23.90); thẻ bài treo trên giá (25.05), dân làng nhận mặt + tick (26.00/26.55); chip "2. Anh được vào đâu? → sổ quyền" (27.95); sổ quyền + kho hiện từ 22.3/22.5, ghi lần lượt "Tào — kho lương" (30.15), "Thiết — lò rèn" (31.00), "Cháu cụ Bá — nhà cụ" (32.50); chú Tào + ông Lành giữ sổ ở cửa kho (30.30/30.60); đồng hồ cát "chậm hơn" (33.40), tick "sổ đúng" (34.10) | G |
| (lật) | 34.88–35.38 | Co `scaleX` 34.88–35.06, **mõ 35.06**, mở 35.08–35.38 | — |
| B7 | 35.24–40.76 | AUTHENTICATION (sub "xác thực — "bạn là ai?"" 37.45): hai người dùng, một cầm thẻ bài, một thẻ rỗng nét đứt; hộp kiểm tra cao "AuthN" + kính lúp; tick + vòng đỏ (38.55/39.00); người không thẻ → mũi tên chặn + X đen (39.85) | Mặt sau |
| B8 | 41.06–47.30 | AUTHORIZATION (sub 42.60): ba cánh cửa (kho / lò rèn / nhà) hiện từ 41.25; AuthN ✓ → mũi tên (đen 43.00, đỏ 45.60) → AuthZ + sổ quyền; chia nhánh tới ba cửa (43.90), ✓ cửa kho, ✗ hai cửa kia (44.40–44.90) | Mặt sau |
| B9 | 47.60–52.24 | Chuỗi `AuthN` ✓ → `AuthZ` ✗ (đỏ 49.85) → `từ chối`; bên phải: kho (47.70), cháu cụ Bá thật cầm thẻ bài (48.30), mũi tên bị chặn ở cửa, ổ khoá (51.60) | Mặt sau |
| B10 | 52.54–59.26 | `least privilege` (sub 56.45): lưới 3 người × 3 nơi (52.70), mỗi người một tick (53.95–54.45); các ô còn lại khoá (57.45–58.10), chip `deny by default` (58.00), vòng đỏ ở một ô khoá (58.35) | Mặt sau |
| B11 | 59.56–67.96 | "KHÁC VỚI LÀNG": chip "máy không nhìn mặt" + mắt gạch chéo + máy (59.95–60.90); người + chìa khoá đỏ → máy → người (62.30–64.40), chip "ai cầm đúng khoá, máy coi là người ấy" (64.30), ổ khoá cạnh chìa (65.30). Đổi tranh 66.20: chip "kiểm quyền ở mọi yêu cầu" + 4 hàng [yêu cầu → sổ quyền → cửa ✓] (66.30–66.96) | Mặt sau |
| (lật về) | 67.90–68.40 | Co 67.90–68.08, mở 68.10–68.40 | — |
| B12 | 68.26–71.22 | Cartouche đỏ son 2 dòng ("Biết bạn là ai chưa có nghĩa là" / "bạn được vào mọi nơi."); cổng làng + ông Cổng với sổ trên bàn, kho + ông Lành giữ sổ, dân đi từng người, cờ hội; ấn đỏ góc tranh (70.95) | K |
| B13 | 71.52–74.88 | Teaser: plaque "Tập sau: Thư giả của trưởng làng"; bàn, chú Tào gãi đầu (71.85), lá thư to treo trước mặt, nét chữ lượn sóng không chữ cái (72.60), bút lông + nghiên (73.30), con dấu đỏ (73.95) | T |
| wash | 74.92–75.40 | Rửa về giấy trắng | — |
| B14 outro | 75.48–77.80 | Ấn + `disclaimer_fiction` + `disclaimer_tts` hiện **cùng lúc** câu outro bắt đầu (75.48); giữ tới hết hình 80.33s | giấy trắng |

## Biến chữ (nguồn: cột On-screen của script)
`hook_text`, `village_head`, `ask_head`, `name_head`, `pass_a/b`, `two_head`, `chip_q1/q1b/q2/q2b`, `row_tao/thiet/chau`, `authn_head/sub`, `lbl_authn`, `authz_head/sub`, `lbl_authz`, `denied`, `least_head/sub`, `deny_chip`, `differs_head/a/b1/b2/c`, `closing_line` (= `closing_1..2`), `next_ep`, `outro_line`, `disclaimer_fiction`, `disclaimer_tts` — giá trị chính xác trong `video/story.js`. Sai khác nhỏ so với cột On-screen: "①②" viết thành "1." "2." (font không có ký tự tròn); sơ đồ ✓/✗ vẽ bằng hình.

## Cần nghe tai (chưa có trong `series/dinh-sinh/pronunciation.tsv` hoặc còn `ear?`; không sửa file dùng chung)
- "Trong hệ thống" (nhịp 7), **"authentication"** và **"authorization"** (tsv: `ok` — nhận dạng nghe ra đúng, chưa nghe tai; hai từ dài, dễ đọc lủng củng), **"least privilege"** (`ok`), "đặc quyền tối thiểu".
- `AuthN`, `AuthZ`, `deny by default` chỉ hiện trên hình, **không đọc**; chưa có trong tsv (không cần).
- "Follow" (outro cố định, đã dùng từ ds05).
- "timeout" không dùng ở tập này.

## Ghi chú cho fact-checker / QA (phần kỹ thuật trên hình)
- Chỉ có khẳng định trong script v2.1. Ánh xạ: nhịp 7 = kiểm tra người dùng có đúng là người họ nói (S1/S5); nhịp 8 = quyết định được làm gì/vào đâu, bước khác, thường sau xác thực (S2/S4/S6); nhịp 9 = qua bước 1 vẫn có thể bị từ chối ở bước 2 (S2/S4); nhịp 10 = mỗi người đúng quyền cần dùng, mặc định từ chối (S3/S4); nhịp 11 = máy không nhìn mặt, ai đưa đúng mật khẩu/khoá/mã thì được coi là người ấy, giữ kỹ chúng, kiểm quyền mọi yêu cầu (S4/S5).
- Lưới 3×3 (nhịp 10) và bốn hàng (nhịp 11) là hình minh hoạ, không phải số liệu. Ba "nơi" trong lưới = kho / lò rèn / nhà (cụ Bá), khớp nhịp 6.
- **Trong script, cụm "trong phần mềm" không còn chỗ nào khác ngoài nhịp 7 (đã đổi).**
- Nhịp 11: script có visual "ông Cổng mờ đi" — **không dựng** (thay bằng mắt gạch chéo + máy, rồi bốn cánh cửa nhỏ có sổ quyền); không ảnh hưởng nội dung.

## Metadata đăng bài (nháp)
- **Tiêu đề:** Người lạ trong kho lương — authentication và authorization khác nhau thế nào?
- **Mô tả:** Người lạ nói "cháu là cháu cụ Bá", ông Cổng cho qua, và người ấy đi thẳng vào kho lương. Cụ Bá tách thành hai câu hỏi: "có đúng là anh không?" và "anh được vào đâu?". Trong hệ thống, đó là authentication (xác thực) và authorization (phân quyền): hai bước khác nhau, bước hai thường đến sau bước một; mỗi người chỉ nên có đúng quyền cần dùng (least privilege), chưa được cấp thì mặc định từ chối.
  + chân mô tả bắt buộc theo `series/dinh-sinh/publish-notes.md` (làng hư cấu + TTS), bật khai báo AI.
- **Hashtag:** #ChuyenLangDinhSinh #SystemDesign #Authentication #Authorization #LeastPrivilege #BaoMat #Backend #HocIT
