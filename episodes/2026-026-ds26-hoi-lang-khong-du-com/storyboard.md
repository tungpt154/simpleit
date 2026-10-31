# Storyboard — 2026-026-ds26-hoi-lang-khong-du-com

- **Tập:** ds26 "Hội làng không đủ cơm" (tập 26/30, Chương III) · `script.vi.md` **v2.1** (nhịp 7 "Trong hệ thống") · fact-check `passed` (+ changelog v2.1). Chỉ bản **vi** (EN tạm dừng); mọi chữ là biến trong `video/story.js` (`TXT`).
- **Công cụ chính:** `lemo-opuscar`, style `dong-ho`, 1080×1920, **24 fps**. Cấu trúc như ds25/ds20: mặt trước (chuyện làng) → **lật 2D sang mặt sau** (Engineering, mực chàm, một điểm đỏ) → lật về → câu kết → teaser → đuôi (disclaimer + outro).
- **Thời lượng — dựng từ `vo.json` MỚI** (Thanh Bình, gap 0.3s, `total` 77.48s): 13 nhịp + nhịp `outro` (nhịp 14, `kind: outro`, 75.16–77.48s, gap trước 0.6s). Phần kể hết 74.56s; hình hết **80.000s = 1920 frame** (đuôi 2.52s). `text` nhịp 1–13 khớp **từng ký tự** cột VO script v2.1 (đã so bằng mã); nhịp 14 khớp `series/dinh-sinh/outro.vi.txt`. **Header script ghi "~85–90s" và cột thời điểm kết 92s là ước lượng cũ; VO thật 77.48s** (hình 80.0s).
- **Mốc con:** `silencedetect` (−30 dB, 0.06s) trên từng `beat_XX.wav`; phrase đặt giữa hai quãng lặng, từ trong phrase đặt theo tỉ lệ âm tiết (`video/tools/align.py` Whisper không dùng). Ước lượng, cần nghe tai.
- **Nhạc / SFX:** đàn tranh (CC0), sáo (flute thay thế), woodblock, gong nhỏ, foley tổng hợp. **Mõ đúng MỘT lần: 32.58s (frame 782), lúc lật sang mặt sau, trong gap nhịp 6→7 (32.46–32.76).** −14.0 LUFS, TP −1.7 dBTP. License: `assets/LICENSES.md`.
- **Nhân vật:** ông Cổng (`ongCong`), người dân (`danNonLa`, `danQuaiThao`, `beHaiBui`), người lạ (`nguoiLa`, teaser). Không Cam/cụ Bá. **Không có nhân vật mới ngoài cast.md**: "cụ già chống gậy" = `danQuaiThao` + gậy tre vẽ thêm (`gay26`); "người nấu", "khách muộn" = dân làng không tên.
- **Quy tắc áp dụng:** không vàng phủ rộng (vàng chỉ ở dải đất, màu cố định nhân vật, lõi lửa, cuộn nem nhỏ); mái cổng/chiếu/trống đỏ, mái bếp/đình xanh; chữ mặt trước không xuyên mặt sau; phụ đề ≤ 2 dòng (đã kiểm bằng `SUBLINES`); chữ mặt sau ≥ 44px (tiêu đề `GRACEFUL DEGRADATION` tự co còn đúng 44px); nội dung ≤ x 900 (đã quét pixel trên bản render cuối: không có nét nào vượt, trừ viền khung); số duy nhất trên hình là "8.500" và "3" (có trong script); hình không có số/ngưỡng: thanh tải, đồ thị đợt đông, số dòng trong tài liệu là minh hoạ; không tên sản phẩm.
- **Bài học QA ds17–ds25 áp dụng:** mặt sau có hình vào ngay đầu mỗi nhịp (cửa sổ 32.95, ô 33.30; máy chủ 43.98, yêu cầu 44.40; máy 51.62; cửa sổ 61.20); mọi bbox đã kiểm bằng ảnh; mọi hình chữ nhật dùng `box26` (kit gốc làm mất cạnh đóng của hình chữ nhật nét "sharp" — cạnh trái — nên props mới tự vẽ đủ 4 cạnh); chip/plaque giữ ≥1.2s; plaque disclaimer + outro hiện cùng lúc 75.16; teaser to (kho lương + người lạ không mặt, bao gạo vẽ rõ); nồi "cạn" (miệng hở, vá, vài hạt, không nắp) khác nồi "đang nấu" (nắp, hơi, lửa); hình người/đồ dùng ở mặt trước đáy ≤ y 1280 để cách phụ đề ≥ 30px.

## Lưới thời gian (frame = round(giây × 24))

| Nhịp | VO | Nội dung | Tờ |
|---|---|---|---|
| B1 | 0.00–2.40 | Hook: sân đình kín chiếu đỏ, hai hàng mâm trống, dân đứng quanh; bên phải bếp, nồi cạn, khói bốc | H |
| B2 | 2.70–7.18 | Cartouche "Làng Đình Sinh · 8.500 người" (→ "Hội làng" 5.18); cổng, ông Cổng + ống thẻ tre, đình, người làng (3 đợt), cờ hội (8 cờ, 5.24–5.73), trống hội 5.80, khách từ phải kéo vào (4 đợt 6.12–6.84) | S |
| B3 | 7.48–11.08 | Plaque "Không thể từ chối mãi"; thẻ phát cho một khách (8.00); ống thẻ gần cạn; hàng khách dài dần (9.26–10.04); hai khách quay về (10.56–10.74) + mũi tên (10.92) | V |
| B4 | 11.38–16.58 | Plaque "Đông gấp 3 — bếp không kịp"; 3 mâm trống, đám đông ép lại (11.7–12.24), bếp một nồi (12.86), đồng hồ cát trên từng mâm + nét đứt mâm→mâm (14.14–14.94), bà cụ chống gậy + em nhỏ (15.30), mặt trời (15.85) | N |
| B5 | 16.88–22.00 | Plaque "Thêm bếp — nhưng cần thời gian"; bếp mới (16.95), người xóm khác tới (17.95–18.50), nhóm lửa (19.40), đồng hồ cát (19.50), vo gạo (20.46), nắp + hơi (21.12–21.30) | C |
| B6 | 22.30–32.46 | Plaque "Cắt món phụ" + 2 dòng in lần lượt (25.30, 27.26); bàn giò/nem, người nấu, X đỏ (23.95, 24.38), dọn đi (24.90); 3 mâm cơm–canh–rau (25.30–26.82); cụ già + em bé được dọn trước (27.28, bát 27.95); khách muộn, ấm chè (29.06–29.40), quay đi + mặt trời "hôm sau" (29.62); hình giò/nem nét đứt trên mâm = món thiếu (31.00–31.50) | G |
| (lật) | 32.40–32.90 | Co `scaleX` 32.40–32.58, **mõ 32.58**, mở 32.60–32.90 | — |
| B7 | 32.76–37.08 | GRACEFUL DEGRADATION: cửa sổ ứng dụng (32.95), 3 ô: gợi ý (giò), ảnh đẹp (nem), đặt hàng (bát cơm, ô lõi xanh) (33.30–33.55); sub "suy giảm có kiểm soát" in lúc nói (35.92) cùng lúc 2 ô phụ mờ thành nét đứt; khung đỏ quanh ô lõi (36.36) | Mặt sau |
| B8 | 37.38–43.62 | chip `nonessential → tắt` (38.10), X đỏ trên 2 ô phụ (38.95, 39.12), chip `core function → giữ` + tích (39.90–40.30), trả lời kém đầy đủ: tài liệu 2 dòng đậm 2 dòng đứt (41.52), tích "vẫn chạy" (43.06) | Mặt sau |
| B9 | 43.92–51.20 | `load shedding` · ưu tiên theo `criticality` (sub 46.63); thanh tải gần đầy, máy chủ, 6 yêu cầu (người già = mũi tên đậm đi qua; khách đội nón = mũi tên mảnh bị chặn, X đỏ 46.70–47.10), vạch tốc độ cho yêu cầu được nhận (49.70–50.20) | Mặt sau |
| B10 | 51.50–60.70 | `autoscaling` · không tức thì (sub 53.74); 2 máy + dấu cộng + máy thứ ba nét đứt (51.62–52.65), đồng hồ cát (53.90), trục + đợt đông "đợt đông" (55.30–56.90), máy thứ ba thành nét đặc sau đợt đông (57.20), đường sức chứa nét đứt (58.35), sổ (58.95), chip `capacity planning` (59.34) | Mặt sau |
| B11 | 61.00–67.40 | "KHÁC VỚI LÀNG": cửa sổ ứng dụng 2 ô (61.20), chip "phải chọn trước" (61.50), dấu hỏi (62.30), người + sổ chính/phụ (64.05–65.10), nét đứt tới ô giò (65.50), chip "phải thử trước" + mũi tên vòng + ô giò mờ + tích (66.30–66.80) | Mặt sau |
| (lật về) | 67.34–67.84 | Co 67.34–67.52, mở 67.54–67.84 | — |
| B12 | 67.70–70.58 | Cartouche đỏ son 2 dòng ("Khi không đủ cho tất cả," / "hãy giữ lại điều quan trọng nhất."); mâm nào cũng có bát cơm, canh, rau; ấn đỏ góc tranh (70.00) | K |
| B13 | 70.88–74.56 | Plaque "Tập sau: Người lạ trong kho lương"; kho lương lớn, dân đông hai bên, người lạ (đồ đen, nón mê, mặt trống) bước vào cửa, nửa khuất sau cánh cửa (72.30–73.35) | T |
| wash | 74.60–75.08 | Rửa về giấy trắng | — |
| B14 outro | 75.16–77.48 | Ấn + `disclaimer_fiction` + `disclaimer_tts` hiện **cùng lúc** câu outro bắt đầu (75.16); giữ tới hết hình 80.0s | giấy trắng |

## Biến chữ (nguồn: cột On-screen của script)
`hook_text`, `village_head`, `fest_head`, `refuse_head`, `crowd_head`, `more_head`, `cut_head/r1/r2`, `grace_head/sub`, `tile_hint/photo/order`, `chip_nonessential/off/core/keep`, `shed_head/sub`, `auto_head/sub`, `chip_capacity`, `hump_label`, `differs_head/a/b`, `ledger_core/side`, `closing_line` (= `closing_1..2`), `next_ep`, `outro_line`, `disclaimer_fiction`, `disclaimer_tts` — giá trị chính xác trong `video/story.js`. Ba nhãn ô ("gợi ý", "ảnh đẹp", "đặt hàng"), "chính/phụ", "đợt đông" lấy từ cột Visual của script / lời VO.

## Cần nghe tai (chưa có trong `series/dinh-sinh/pronunciation.tsv` hoặc còn `ear?`; không sửa file dùng chung)
- "Trong hệ thống" (nhịp 7), "graceful degradation", "load shedding" (tts `load shed-ding`), "autoscaling", "capacity planning" (cụm tiếng Anh trong giọng Việt), "cơm canh" trong ngoặc kép (nhịp 11), "thập phương" (nhịp 2), "canh giờ" (nhịp 5).
- `criticality`, `nonessential`, `core function` chỉ hiện trên hình, không đọc — chưa có trong tsv (không cần).
- Mốc con trong từng nhịp là ước lượng từ quãng lặng: nghe lại các nhịp 5, 6 (câu ngắn nối nhau), 8, 9.

## Ghi chú cho fact-checker / QA (phần kỹ thuật trên hình)
- Chỉ có khẳng định trong script v2.1. Ánh xạ: ô phụ mờ/tắt, ô lõi giữ (S1/S2); trả lời kém đầy đủ nhưng vẫn chạy (script); bỏ yêu cầu ưu tiên theo mức quan trọng, giữ yêu cầu nhận được nhanh (S4/S5/S6); máy mới cần thời gian, đợt đông có thể qua trước, vẫn phải tính sức chứa (S3/S4); người chọn trước và thử trước (S1).
- Hình minh hoạ, không phải số liệu: thanh tải (mức đầy + vạch đứt), số yêu cầu (3 đậm, 3 mảnh), số dòng trong tài liệu, hình đồ thị đợt đông, 8 cờ, 3 mâm.
- Phân biệt hai khái niệm: giò/nem tắt = graceful degradation (giảm việc cho mỗi yêu cầu); khách muộn / mũi tên mảnh bị gạt = load shedding.
- Biểu tượng "người già" (gậy) / "khách đội nón" ở B9 là biểu tượng cho mức quan trọng cao/thấp; chỉ minh hoạ.

## Metadata đăng bài (nháp)
- **Tiêu đề:** Hội làng không đủ cơm — graceful degradation và load shedding là gì?
- **Mô tả:** Hội làng đông gấp ba dự tính, bếp nấu không kịp. Mượn thêm bếp thì cần thời gian, nên làng cắt món phụ, giữ cơm canh cho mọi người, người già và trẻ nhỏ được dọn trước. Trong hệ thống, đó là graceful degradation (suy giảm có kiểm soát) và load shedding; autoscaling không tức thì nên vẫn cần capacity planning, và phải chọn trước, thử trước phần nào được cắt.
  + chân mô tả bắt buộc theo `series/dinh-sinh/publish-notes.md` (làng hư cấu + TTS), bật khai báo AI.
- **Hashtag:** #ChuyenLangDinhSinh #SystemDesign #GracefulDegradation #LoadShedding #Autoscaling #KienTrucPhanMem #Backend #HocIT
