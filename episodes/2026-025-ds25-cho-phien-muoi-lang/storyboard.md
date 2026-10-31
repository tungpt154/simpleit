# Storyboard — 2026-025-ds25-cho-phien-muoi-lang

- **Tập:** ds25 "Chợ phiên mười làng" (tập 25/30, Chương III) · `script.vi.md` **v2.1** (nhịp 7 "Trong hệ thống") · fact-check `passed` (+ changelog v2.1). Chỉ bản **vi** (EN tạm dừng); mọi chữ là biến trong `video/story.js` (`TXT`).
- **Công cụ chính:** `lemo-opuscar`, style `dong-ho`, 1080×1920, **24 fps**. Cấu trúc như ds16/ds20: mặt trước (chuyện làng) → **lật 2D sang mặt sau** (Engineering, mực chàm, một điểm đỏ) → lật về → câu kết → teaser → đuôi (disclaimer + outro).
- **Thời lượng — dựng từ `vo.json` MỚI** (Thanh Bình, gap 0.3s, `total` 81.46s): 14 nhịp + nhịp `outro` (nhịp 15 trong file, `kind: outro`, 79.14–81.46s, gap trước 0.6s). Phần kể hết 78.54s; hình hết **84.000s = 2016 frame** (đuôi 2.54s). `text` nhịp 1–14 khớp **từng ký tự** cột VO script v2.1 (đã so bằng mã); nhịp 15 khớp `series/dinh-sinh/outro.vi.txt`. Cột thời điểm của script (kết 92s) bỏ vì lệch VO thật.
- **Mốc con:** đo trên audio thật bằng `silencedetect` (−38 dB, 0.1s); trong một cụm giữa hai quãng lặng, từ được đặt theo tỉ lệ âm tiết. `tools/align.py` (Whisper) có chạy nhưng thời gian từ lệch tới ~0.5s trong nhịp nên **không dùng** (`video/words.json` chỉ để tham khảo).
- **Nhạc / SFX:** đàn tranh (CC0), sáo (flute thay thế), woodblock, gong nhỏ, foley tổng hợp. **Mõ đúng MỘT lần: 30.42s (frame 730), lúc lật sang mặt sau, trong gap nhịp 6→7 (30.30–30.60).** −14 LUFS, TP ≤ −1 dBTP. License: `assets/LICENSES.md`.
- **Nhân vật:** ông Cổng (`ongCong`, ngồi ghế tre, điếu cày), bà Hai (`baHai`), người dân (`danNonLa`, `danQuaiThao`, `beHaiBui`). Không Cam, không cụ Bá.
- **Quy tắc áp dụng:** không vàng phủ rộng (vàng chỉ ở dải đất hẹp, màu cố định nhân vật, lõi ngọn lửa); mái cổng đỏ, mái quầy/tre xanh; chữ mặt trước không xuyên mặt sau; phụ đề ≤ 2 dòng; chữ mặt sau ≥ 44px, nội dung ≤ x 900; không số liệu ngoài những số có trong script (8.000, 10 làng, +5, 30, ≤ 10 thẻ, đông gấp 10, 429); "10 cờ" = 10 làng, "10 ô" mỗi hàng bảng đếm = 10 thẻ; số lượng thẻ/hàng lặp trong ống và vạch đếm ở mặt sau là hình, không phải số liệu; không tên sản phẩm; không khẳng định ngoài script.
- **Bài học QA ds17–ds20 áp dụng:** mặt sau có hình/nhãn vào ngay đầu mỗi nhịp (hộp API ở 30.82, mũi tên yêu cầu từ 31.20; ống 37.10; ống đầy 43.95; người dùng 56.95; ống ghost 66.14); mũi tên/vòng đỏ đều có bbox đúng, đã kiểm khung; plaque disclaimer + outro hiện cùng lúc 79.14 và giữ tới hết hình; teaser to (sân đình + nồi cơm cạn); bao gạo vẽ rõ (cổ buộc dây đỏ, hai tai, hạt gạo rơi).

## Lưới thời gian (frame = round(giây × 24))

| Nhịp | VO | Nội dung | Tờ |
|---|---|---|---|
| B1 | 0.00–2.40 | Hook: cổng chợ chật, quang gánh chéo nhau, quầy bà Hai bị đẩy nghiêng (1.12), ba bao gạo rơi (1.30–1.80) | H |
| B2 | 2.70–6.94 | Cartouche "Làng Đình Sinh · 8.000 người" (→ "Chợ phiên · khách 10 làng" 5.04); cổng, ông Cổng ngồi bên cổng, đường làng đầy dần (4 đợt), **mười cờ phướn** lần lượt 5.94–6.57 | S |
| B3 | 7.24–9.56 | "Phiên thường — vào, mua, ra": ba bước (một người vào, một người mua ở quầy, một người ra với bao gạo) | V |
| B4 | 9.86–13.78 | "Phiên cuối năm — đông gấp 10": đám đông dày 3 đợt, mũi tên ép vào cổng, vòng đỏ ở cổ chai (13.34 "cổng tắc") | N |
| B5 | 14.08–17.84 | "Một nhóm chiếm kín quầy": năm người cùng áo vây quầy, bà Hai bên cạnh; ba người khác đứng ngoài, hai đồng hồ cát | C |
| B6 | 18.14–30.30 | Plaque "Ống thẻ" ba dòng in lần lượt (+5 / chứa tối đa 30 / hết thẻ thì chờ); ống tre (7 hàng thẻ, 5 thẻ rơi vào → đầy, vạch đỏ 22.25); một thẻ nộp ở cổng (24.12); ống rỗng (24.88), đồng hồ cát chờ; bảng đếm 3 làng × 10 ô (hàng 1 đầy dần) + slip "mỗi làng cả phiên ≤ 10 thẻ"; luỹ tre, người ngồi chờ, người lắc đầu quay về (29.36) | G |
| (lật) | 30.24–30.74 | Co `scaleX` 30.24–30.42, **mõ 30.42**, mở 30.44–30.74 | — |
| B7 | 30.60–36.60 | RATE LIMITING: hộp API (30.82), 6 mũi tên yêu cầu, tường có một khe (khung đỏ 32.60 "rate limiting"), 2 mũi tên lọt qua (34.30–34.80), đồng hồ cát; sub "giới hạn tần suất" in lúc nói (32.95) | Mặt sau |
| B8 | 36.90–43.54 | `token bucket`: ống tre = bucket (37.10), yêu cầu lấy 1 thẻ bay ra (39.45–40.25), 3 thẻ rơi vào đều + đồng hồ cát + chip "+ thẻ đều đặn" (41.10–41.90), ống rỗng → mũi tên chặn + X đỏ + chip "rỗng → từ chối" | Mặt sau |
| B9 | 43.84–48.72 | `burst`: ống đầy 5 hàng, 5 mũi tên thẳng hàng với 5 hàng thẻ lọt khe cùng lúc (44.55–45.15), mũi tên thứ sáu bị chặn + X đỏ (47.00); sub "≤ sức chứa của ống" (46.20) | Mặt sau |
| B10 | 49.02–56.30 | Máy gửi → tường kín, X đỏ (49.30), mũi tên trả về; thẻ `429`, dòng `Too Many Requests` (52.50), chip `Retry-After` + đồng hồ cát (54.55) | Mặt sau |
| B11 | 56.60–64.76 | `per-user bucket`: 3 người dùng, mỗi người một ống (58.80); đồng hồ đo `quota` (59.85) + mũi tên chu kỳ (60.55) + chip `quota = hạn mức cả kỳ` (61.55); người gửi dồn bị chặn ở ống riêng (X đỏ 63.20), hai người kia vẫn qua | Mặt sau |
| B12 | 65.06–72.90 | "KHÁC VỚI LÀNG": ống tre nét đứt gạch chéo → một máy có bộ đếm (vạch) + người dùng; ba máy, ba bộ đếm hơi lệch (4, 4, 3 vạch), liên kết đồng bộ nét đứt, vòng đỏ ở bộ đếm lệch | Mặt sau |
| (lật về) | 72.84–73.34 | Co 72.84–73.02, mở 73.04–73.34 | — |
| B13 | 73.20–75.60 | Cartouche đỏ son 2 dòng ("Mở cổng cho tất cả cùng lúc" / "thì không ai vào được."); cổng thông, dòng người đều dưới mười cờ, ông Cổng + ống tre; ấn đỏ góc tranh (75.10) | K |
| B14 | 75.90–78.54 | Teaser: plaque "Tập sau: Hội làng không đủ cơm"; sân đình, 6 mâm cỗ, nồi cơm cạn bốc khói (muôi, vài hạt) | T |
| wash | 78.60–79.08 | Rửa về giấy trắng | — |
| B15 outro | 79.14–81.46 | Ấn + `disclaimer_fiction` + `disclaimer_tts` hiện **cùng lúc** câu outro bắt đầu (79.14); giữ tới hết hình 84.0s | giấy trắng |

## Biến chữ (nguồn: cột On-screen của script)
`hook_text`, `village_head`, `market_head`, `normal_head`, `fest_head`, `group_head`, `tube_head/r1/r2/r3`, `quota_slip`, `rate_head/sub`, `lbl_api`, `bucket_head`, `lbl_bucket`, `chip_refill`, `chip_empty`, `burst_head/sub`, `http_head`, `retry_head`, `peruser_head/sub`, `quota_head/sub`, `differs_head/a/b`, `closing_line` (= `closing_1..2`), `next_ep`, `outro_line`, `disclaimer_fiction`, `disclaimer_tts` — giá trị chính xác trong `video/story.js`.

## Cần nghe tai (chưa có trong `series/dinh-sinh/pronunciation.tsv` hoặc còn `ear?`; không sửa file dùng chung)
- "Trong hệ thống" (nhịp 7), "rate limiting", "token bucket", "burst", "HTTP 429" + "Too Many Requests" (nhịp 10: mô hình đọc số "429" và cụm tiếng Anh — Whisper nghe ra "ATTP… Through Many Request": **nghe kỹ**), "quota" (đã ear-ok `quô-ta`).
- `Retry-After` và `per-user bucket` chỉ hiện trên hình, không đọc; **chưa có trong pronunciation.tsv** (không cần nếu không đọc).
- "token" / "bucket" riêng lẻ (có trong tsv `ok`), "API" (`ây-pi-ai`, nhịp 7 không đọc "API" — chỉ hiện chữ).
- "timeout" không dùng ở tập này.

## Ghi chú cho fact-checker / QA (phần kỹ thuật trên hình)
- Chỉ có khẳng định trong script v2.1. Ánh xạ: tường có khe = giới hạn chỉ cho một số yêu cầu qua (S1/S2); ống = bucket, thẻ = token, lấy một thẻ/mỗi yêu cầu, thêm đều, rỗng thì từ chối (S1/S3); burst = sức chứa ống, **mũi tên thứ sáu bị chặn là minh hoạ** của "tối đa bằng số thẻ trong ống" (S3/S4); 429 + Retry-After "có thể kèm" (S2); mỗi người một ống + quota (S1/S4/S5); bộ đếm lệch giữa các máy (S4).
- "Máy" ở B10 (hộp màn hình) = bên gửi yêu cầu, theo "máy nhận mã" trong VO.
- Số hàng thẻ trong ống (7 → 12 hàng ở B6, 8 ở B8, 5 ở B9, 4 ở B11) và số vạch trên bộ đếm (4/4/3) là hình minh hoạ, không phải số liệu.

## Metadata đăng bài (nháp)
- **Tiêu đề:** Chợ phiên mười làng — rate limiting và token bucket là gì?
- **Mô tả:** Phiên chợ cuối năm khách đông gấp chục, cổng tắc, không ai mua được gì. Ông Cổng đặt một ống tre thẻ: mỗi khắc thêm thẻ, mỗi người vào nộp một thẻ, hết thẻ thì chờ. Trong hệ thống, đó là rate limiting với token bucket: cho một đợt dồn (burst) bằng số thẻ còn trong ống, bị từ chối thì nhận HTTP 429 (có thể kèm Retry-After); có thể thêm ống riêng cho từng người dùng và quota cho cả kỳ.
  + chân mô tả bắt buộc theo `series/dinh-sinh/publish-notes.md` (làng hư cấu + TTS), bật khai báo AI.
- **Hashtag:** #ChuyenLangDinhSinh #SystemDesign #RateLimiting #TokenBucket #HTTP429 #KienTrucPhanMem #Backend #HocIT
