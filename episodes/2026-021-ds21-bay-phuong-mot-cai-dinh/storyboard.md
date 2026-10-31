# Storyboard — 2026-021-ds21-bay-phuong-mot-cai-dinh

- **Tập:** ds21 "Bảy phường cho một cái đinh" (tập 21/30) · `script.vi.md` **v2.2** (nhịp 7 "Trong hệ thống"; v2.1 đã dùng cho "phường tôi thép") · fact-check `passed` (có changelog v2.2). Chỉ bản **vi** (EN tạm dừng). Mọi chữ là biến trong `video/story.js` (`TXT`).
- **Công cụ chính:** `lemo-opuscar`, style `dong-ho`, 1080×1920, **24 fps**. Cấu trúc như ds16/ds20: mặt trước (chuyện làng) → **lật 2D sang mặt sau** (Engineering, mực chàm, một điểm đỏ) → lật về → câu kết → teaser → đuôi (disclaimer + outro).
- **Thời lượng — dựng từ `vo.json` MỚI** (Thanh Bình, gap 0.3s, `total` 77.94s): 14 nhịp + nhịp `outro` (nhịp 15 trong file, `kind: outro`, 75.62–77.94s, gap trước 0.6s). Nhịp 14 hết 75.02s; hình hết **80.5s = frame 1932** (đuôi 2.56s). Phần kể 75.02s. `text` nhịp 1–14 khớp **từng ký tự** cột VO script v2.2 (so bằng mã); `tts_text` = `text`; outro khớp `outro.vi.txt`. Cột thời điểm của script bỏ vì lệch VO thật.
- **Mốc con:** silencedetect + `tools/align.py` (chỉ dùng thời gian của từ).
- **Nhạc / SFX:** đàn tranh (CC0), sáo (flute thay thế), woodblock, gong nhỏ, foley tổng hợp. **Mõ đúng MỘT lần: 31.96s (frame 767), lúc lật sang mặt sau, trong gap nhịp 6→7 (31.82–32.12).** Mix −14 LUFS, TP ≤ −1 dBTP. License: `assets/LICENSES.md`.
- **Nhân vật:** cụ Bá (`cuBa`, vuốt râu, ở đình), bà Hai (`baHai`, quầy), bác Thiết (`bacThiet`, teaser), Cam/Na/Dừa/Mít/Quýt (đội đưa tin trên đường làng, nhịp 13), người dân (`danNonLa`, `danQuaiThao`).
- **Quy tắc áp dụng:** không vàng phủ rộng (vàng chỉ dải đất hẹp + màu cố định nhân vật); chữ mặt trước không xuyên mặt sau (chỉ hình mờ đầu nhịp 7); phụ đề ≤ 2 dòng; chữ mặt sau ≥ 44px, nội dung x ≤ 900; hàng lặp là hình, không số liệu lạ — chỉ có `7.000`, "1 cái đinh · 7 phường", "2 phường", "× 7" (đều trong script); không tên sản phẩm; không khẳng định ngoài script. Số cổng/hàng vẽ khớp số nói (bảy cổng, bảy hàng thư–chờ–biên nhận, sáu đồng hồ cát chờ + một cổng đóng).
- **Bài học QA ds17–ds20 áp dụng:** tiêu đề/hình mặt sau vào ngay đầu mỗi nhịp (plaque 32.36, ô đầu 32.70; B12 người đưa tin 63.45); bbox reveal kiểm bằng khung; plaque disclaimer + outro hiện cùng lúc 75.62; teaser to (phiếu 160×208 ×1.5).

## Lưới thời gian (giây)

| Nhịp | VO | Nội dung | Tờ |
|---|---|---|---|
| B1 | 0.00–1.84 | Hook: cái đinh to, đường chấm đỏ son xuyên bảy cổng (7 cổng hiện 0.98–1.58), plaque "1 cái đinh · 7 phường" | H |
| B2 | 2.14–5.58 | Cartouche "Làng Đình Sinh · 7.000 người"; mái nhà, biển phường mọc dần, hai người khiêng đòn có đe và bễ | S |
| B3 | 5.88–8.60 | Plaque "Mỗi công đoạn — một phường"; bảy cổng, rồi biển Nung · Kéo · Chặt · Đập mũ · Mài · Tôi · Gói | V |
| B4 | 8.90–15.14 | "2 phường: ổn": hai cổng, người đưa tin mang thư, dấu ✓. Từ 11.5 "7 phường: thư, chờ, biên nhận × 7": bảy hàng [cổng · thư · đồng hồ cát · biên nhận đóng dấu] | N |
| B5 | 15.44–19.76 | "Một phường nghỉ — cả bảy đứng": 7 cổng, cổng Tôi đóng then (16.2), 6 đồng hồ cát; bà Hai ở quầy, bong bóng cái đinh, hai mặt trời (2 ngày) | C |
| B6 | 20.06–31.82 | Cụ Bá ở đình; bảy cổng thu lại thành phường Rèn (22.05–22.9), cái đinh; Than, Sửa xe, Nồi hiện theo lời; ô "cái giá: các phường vẫn đặt hàng nhau"; mũi tên Than→Rèn (có cục than, 30.38), Rèn→Sửa xe (có cái đinh, 31.24) | G |
| (lật) | 31.78–32.28 | Co 31.78–31.96, **mõ 31.96**, mở 31.98–32.28 | — |
| B7 | 32.12–38.28 | MICROSERVICES: 4 ô service (cổng nhỏ), khung đỏ một ô, mũi tên mạng, mũi tên triển khai vào một ô | Mặt sau |
| B8 | 38.58–44.34 | `network cost` · độ trễ cộng dồn: cặp ô nối cáp lượn sóng (đắt, đồng hồ cát) vs cặp trong khung nét đứt; chuỗi 7 ô A, B, C…, 6 đồng hồ cát nhỏ → 1 đồng hồ lớn | Mặt sau |
| B9 | 44.64–50.64 | `partial failure` · một ô hỏng, cả chuỗi kẹt: chuỗi 5 ô, ô thứ 3 đóng (vòng đỏ), mũi tên sau đứt, 2 ô sau chờ | Mặt sau |
| B10 | 50.94–55.58 | `operational overhead`: 4 ô, mỗi ô thêm mũi tên deploy, mắt (monitoring), sổ; chip deploy · monitoring · xử lý lỗi | Mặt sau |
| B11 | 55.88–62.76 | ✗ tách theo bước xử lý: 7 ô gọi nhau hai chiều → gộp thành ô Rèn (khung đỏ); ✓ tách theo business capability: Than · Nồi · Sửa xe | Mặt sau |
| B12 | 63.06–68.42 | KHÁC VỚI LÀNG: người đưa tin → tia chớp, chip "mạng nhanh"; chuỗi 7 ô nối bằng tia chớp, một ô đóng (vòng đỏ); chip hai dòng "nhưng lời gọi nhiều, / và lời gọi nào cũng có thể hỏng" | Mặt sau |
| (lật về) | 68.38–68.88 | Co 68.38–68.56, mở 68.58–68.88 | — |
| B13 | 68.72–72.56 | Cartouche đỏ son 4 dòng + ấn góc tranh; bốn phường, đường làng đầy người mang phiếu | K |
| B14 | 72.86–75.02 | Teaser: plaque "Tập sau: Phiếu mới, phường cũ"; phường Rèn, phiếu mới treo trên cọc, bác Thiết đóng đinh, mấy phiếu cũ dưới đất | T |
| wash | 75.08–75.56 | Rửa về giấy trắng | — |
| outro | 75.62–77.94 | Ấn + `disclaimer_fiction` + `disclaimer_tts` hiện **cùng lúc** câu outro (75.62); hình hết 80.5s | giấy trắng |

## Cần nghe tai (thuật ngữ / tên chưa chắc, không sửa file dùng chung)
- Whisper nghe nhầm: "phường rèn" → "phường Zen" (B6, B14 "phương gian"); "Cụ Bá" → "báo"; "nồi" → "nôi"; "Tách ra" → "Thanh ra"; "xử lý lỗi" → "lối"; "chuyển" → "chuẩn"; "partial failure" → "pass or failure"; "Mỗi lần chuyển". Cần tai.
- "tôi thép" (B5) **không có trong `pronunciation.tsv`** — nghe "tôi" có thành "tôi (nung thép)" chứ không phải đại từ; "business capability", "network cost" chỉ lên hình (không đọc).
- "microservice", "service", "operational overhead" có trong tsv (`ok`) nhưng cần tai.
- Biểu tượng cái đinh trong bong bóng bà Hai (B5) và cọc nhỏ cạnh phường Rèn đọc hơi giống chữ "T"; đã có lời nói "cái đinh" cùng lúc.

## Ghi chú cho fact-checker
- Hình chỉ minh hoạ khẳng định trong script v2.2 (gộp công đoạn đi cùng nhau, tách việc độc lập, cái giá đặt hàng nhau; microservice; network cost; partial failure; operational overhead; tách theo business capability). Không có "distributed monolith" trên hình.

## Metadata đăng bài (nháp)
- **Tiêu đề:** Bảy phường cho một cái đinh — microservices có giá gì?
- **Mô tả:** Mỗi công đoạn làm đinh thành một phường: mỗi lần chuyển là một lá thư, một lần chờ, một tờ biên nhận, và một phường nghỉ thì cả chuỗi đứng. Trong hệ thống, đó là microservices: gọi qua mạng đắt hơn gọi trong cùng một chỗ, độ trễ cộng dồn, lời gọi nào cũng có thể hỏng (partial failure), thêm việc vận hành (operational overhead). Nếu tách, hãy tách theo năng lực nghiệp vụ độc lập (business capability), không theo từng bước của một việc.
  + chân mô tả bắt buộc theo `series/dinh-sinh/publish-notes.md` (làng hư cấu + TTS), bật khai báo AI.
- **Hashtag:** #ChuyenLangDinhSinh #SystemDesign #Microservices #KienTrucPhanMem #LapTrinh #Backend #HocIT
