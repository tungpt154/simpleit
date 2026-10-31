# Storyboard — 2026-022-ds22-phieu-moi-phuong-cu

- **Tập:** ds22 "Phiếu mới, phường cũ" (tập 22/30, Chương III) · `script.vi.md` **v2.2** (nhịp 7 "Trong hệ thống"; nhãn v2.1 trong lịch sử script đã dùng cho đổi "giao ước") · fact-check `passed` (changelog v2.2 ghi trong `fact-check.md`, gate không đổi). Chỉ bản **vi** (EN tạm dừng), mọi chữ là biến trong `video/story.js` (`TXT`).
- **Công cụ chính:** `lemo-opuscar`, style `dong-ho`, 1080×1920, **24 fps**. Lý do: một style cho cả mùa (`docs/06-tooling.md`). Cấu trúc như ds16/ds20: mặt trước (chuyện làng) → **lật 2D sang mặt sau** (Engineering, mực chàm, một điểm đỏ) → lật về → câu kết → teaser → đuôi (disclaimer + outro).
- **Thời lượng — dựng từ `vo.json` MỚI** (voice Thanh Bình, gap 0.3s, `total` 80.82s): 14 nhịp + nhịp `outro` (nhịp 15 trong file, `kind: outro`, 78.50–80.82s, gap trước 0.6s). Nhịp 14 hết 77.90s; hình hết **83.333s = frame 2000** (đuôi 2.51s). Phần kể 77.90s (bible §6: 70–90s). `text` của nhịp 1–14 trong `vo.json` khớp **từng ký tự** cột VO của script v2.2 (đã so bằng mã); `tts_text` khác `text` chỉ ở nhịp 7 ("API" → "ây-pi-ai", theo `pronunciation.tsv`); nhịp 15 khớp `series/dinh-sinh/outro.vi.txt`. Cột thời điểm của script (kết ở 89s) bỏ vì lệch VO thật.
- **Mốc con:** đo trên audio thật (`silencedetect` trên từng `beat_XX.wav` + `video/tools/align.py`, chỉ dùng thời gian của từ; từ đầu mỗi nhịp Whisper hay lệch sớm ~0.5s nên lấy theo khoảng lặng). Comment trong `story.js` ghi mốc từng cụm.
- **Nhạc / SFX:** đàn tranh (CC0), sáo (flute thay thế), woodblock, gong nhỏ, foley tổng hợp (giấy, dấu ấn, búa-đe, lửa, khoá, bước chân…). **Mõ đúng MỘT lần: 35.70s (frame 857), lúc lật sang mặt sau, trong gap nhịp 6→7 (35.58–35.88).** Mix: nhạc thấp hơn VO ~8 dB, −14 LUFS, TP ≤ −1 dBTP. License: `assets/LICENSES.md`.
- **Nhân vật (đúng `cast.md`):** bà Hai (`baHai`: người gửi phiếu, nhận dao dài), bác Thiết (`bacThiet`, `bacThietSit` khi ngồi chờ ở teaser), cụ Bá (`cuBa`: ra lệ, nhịp 6), người dân (`danNonLa`, `danQuaiThao`). Mặt sau dùng biểu tượng mực chàm: `baHaiIcon`, `thietIcon`. Không Cam, không ông Lành.
- **Quy tắc áp dụng:** không vàng phủ rộng (vàng chỉ ở dải đất hẹp, màu cố định nhân vật, lõi ngọn lửa); chữ mặt trước không xuyên mặt sau (chỉ hình mờ ~8% ở đầu nhịp 7, không chữ); phụ đề ≤ 2 dòng (đã đo bằng `window.SUBLINES`: 0 mẩu > 2 dòng, ≤ 53 ký tự/mẩu); chữ mặt sau ≥ 44px; nội dung (chữ, khung, chip, nhân vật đứng yên) trong x ≤ 900; không số liệu ngoài `7.000` (minh hoạ, có trong script) và "v1/v2" (có trong script); không tên sản phẩm; không khẳng định ngoài script.
- **Bài học QA ds17–ds20 đã áp dụng:** (1) mặt sau: tiêu đề/hình vào ngay đầu mỗi nhịp, không khung gần trống > 1s (nhịp 12 có khung hai ô trống từ 63.55, nhịp 10 có đường nối client→service từ đầu, nhịp 9 có sơ đồ client→service từ 47.9); (2) kiểm bbox của mọi part mặt sau bằng cách trích khung dày và NHÌN (ring đỏ ở lịch và ở trường lạ, mũi tên gọi ở nhịp 7, vết nứt ở nhịp 10 đều đã thấy); (3) plaque disclaimer + outro hiện cùng lúc 78.50s, giữ tới hết hình; (4) teaser vẽ to: lò than đen có ống khói + đồng hồ cát, lò rèn nguội ngồi chờ, phía sau quán chợ và xe dừng — các chấm "…" chờ; không dùng bao gạo/bao tải; (5) số vẽ khớp số nói: "bảy nghìn" chỉ có chữ 7.000, "năm xóm" = 5 mái nhà (nhịp 4), "hai mẫu" = 2 tấm phiếu.

## Lưới thời gian (frame = round(giây × 24))

| Nhịp | VO | Nội dung | Tờ |
|---|---|---|---|
| B1 | 0.00–2.56 | Hook: tờ phiếu trượt tới cổng phường rèn, dấu đỏ "TRẢ LẠI" đóng xuống (1.62s), phiếu bay ngược về bà Hai. Plaque "Gửi đúng chỗ / vẫn bị trả về" | H |
| B2 | 2.86–7.74 | Cartouche "Làng Đình Sinh · 7.000 người"; lò rèn bật lửa; bảng phiếu treo ở cổng, ba ô hiện dần: `#` (số hiệu 6.36), dao (món 6.92), ba cột tăng (cỡ 7.31); nhãn "Số hiệu · Món · Cỡ" | S |
| B3 | 8.04–11.56 | Phiếu to; dấu "?" ở ô cỡ (8.82, "mơ hồ"); bác Thiết gạch chéo ô cỡ (9.84, "bỏ"), ô thành nét đứt; hai ô mới: mũi tên ngang "dài" (10.98), mũi tên dọc "rộng" (11.28). Plaque `Bỏ ô "Cỡ" → thêm "Dài", "Rộng"` | V |
| B4 | 11.86–16.74 | 11.86–14.16: bác Thiết cầm phiếu mới, người chạy sang đưa cho ba khách (dấu ✓ 13.55–13.95), plaque "Vài khách: dặn là xong". 14.16: plaque "Cả làng: không dặn xuể", đám đông cầm phiếu cũ hiện dần, năm mái nhà (năm xóm) 15.30–15.78 | N |
| B5 | 17.04–23.04 | Bà Hai đưa phiếu cũ → bác Thiết, dấu "TRẢ LẠI" (18.10), phiếu bay về; lò cháy, dấu "?" rồi búa đập đe (đoán bừa, 19.66); bong bóng dao cỡ vừa (20.26); dao dài như kiếm trong tay bà Hai, "?" (21.62–22.85) | C |
| B6 | 23.34–35.58 | Cụ Bá + phiếu "Mẫu 1" (3 ô); ô mới nét đứt "+" (24.50) + ✓ (25.55); ba ổ khoá lên ba ô cũ (26.62/27.00/27.40); "Mẫu 2" (28.60: số hiệu, món, dài, rộng); hai ✓ + đồng hồ cát (29.80–30.30); dấu đỏ "SẮP BỎ" lên Mẫu 1 (31.30); bảng "Thôi nhận mẫu 1 / từ rằm tháng Chạp" (32.60); bác Thiết đứng nhìn hai mẫu, ba chấm (34.15). Plaque đổi 3 lần: "Chỉ thêm · không xoá · không đổi nghĩa" → "Mẫu 1 + Mẫu 2 · dấu "sắp bỏ" · báo ngày thôi nhận" → "…cái giá: đọc cả hai mẫu" | G |
| (lật) | 35.52–36.02 | Co `scaleX` 35.52–35.70, **mõ 35.70**, mở 35.72–36.02 | — |
| B7 | 35.88–40.52 | API CONTRACT: ô Service (lò rèn), một tờ phiếu giữa (khung đỏ khi nói "API contract", 37.52), ba ô Client (bà Hai, lò than, nồi) nối bằng thanh ngang; mũi tên gọi từ client (39.62–39.98). Nhãn mono "Service", "Client" | Mặt sau |
| B8 | 40.82–46.26 | `backward compatibility`: client cũ (bà Hai + phiếu cũ) → service mới (lò rèn), hai đèn xanh sáng, mũi tên lên = bản mới; chip `client cũ ↔ service mới ✓` (42.80) | Mặt sau |
| B9 | 46.56–51.20 | `Thêm trường`: phiếu 3 ô + ô mới nét đứt đỏ có dấu "+" (47.10), ✓ (47.60), chip "không bắt buộc" (48.28), chip "mặc định = như cũ" (49.62); dưới: client cũ → service, đèn sáng (47.90–50.70) | Mặt sau |
| B10 | 51.50–56.22 | `breaking change`: phiếu, ✗ xoá (vạch chéo 51.62), ✗ đổi tên (nét lượn 52.15), ✗ đổi nghĩa (ô đổi hình 53.08), chip từng ý; dưới: client — service, vết nứt đỏ (55.40) = làm hỏng bên gọi cũ | Mặt sau |
| B11 | 56.52–63.16 | `v1 + v2 song song`: hai ô lò rèn, đèn sáng cả hai (57.0/58.0), "sắp bỏ" gắn v1 (59.86); chip `deprecation = sắp bỏ, vẫn chạy` (60.86), chip `HTTP: Deprecation, Sunset` (61.20); 62.05: hai ô nhường chỗ cho tờ lịch, vòng đỏ khoanh một ngày (62.55), chip `sunset = ngày tắt hẳn` (62.30) | Mặt sau |
| B12 | 63.46–70.82 | "KHÁC VỚI LÀNG": hai ô (từ 63.55). Trái: người thợ + phiếu có ô lạ, dấu "?" (65.56). Phải: máy (mặt phẳng) + phiếu, vòng đỏ khoanh ô lạ (67.60), ô lạ mờ thành nét đứt trống (68.80); chip "máy không hỏi lại" (66.72), chip "trường lạ có thể bị bỏ qua lặng lẽ" (67.45) | Mặt sau |
| (lật về) | 70.74–71.24 | Co 70.74–70.92, mở 70.94–71.24 | — |
| B13 | 71.12–74.16 | Mặt trước: hai phiếu treo ở cổng phường rèn (Mẫu 1 đóng "SẮP BỎ"), người làng xếp hàng đi dần tới Mẫu 2; cartouche đỏ son 3 dòng ("Đổi luật thì dễ." 71.30 / "Bắt cả làng đổi theo cùng" 72.40 / "một lúc thì không." 73.05); ấn đỏ góc tranh (73.60) | K |
| B14 | 74.46–77.90 | Teaser: plaque "Tập sau: Một lò than tắt, cả làng đứng chờ" (74.58); lò than đen to, khói mỏng (75.24); đồng hồ cát (75.55); lò rèn nguội, bác Thiết ngồi chờ (75.98–76.14); mũi tên nét đứt lò than → lò rèn (76.96); phía sau: quán chợ, xe dừng bánh, bà Hai, ba chấm chờ (77.0–77.3) | T |
| wash | 77.90–78.50 | Rửa về giấy trắng | — |
| B15 outro | 78.50–80.82 | Ấn + `disclaimer_fiction` + `disclaimer_tts` hiện **cùng lúc** câu outro bắt đầu (78.50s); phụ đề outro nguyên văn; hình hết 83.333s | giấy trắng |

## Biến chữ (nguồn: cột On-screen của script)
`hook_text`, `village_head`, `form_fields`, `edit_a/b`, `few_head`, `all_head`, `back_head`, `stamp_return`, `rule_a/b`, `two_a/b`, `cost`, `form1/2`, `stamp_old`, `board_a/b`, `contract_head/sub`, `lbl_service/client`, `bc_head/old/new`, `add_head/sub`, `opt_chip`, `def_chip_a/b`, `x_delete/rename/meaning`, `breaking`, `ver_head/sub`, `lbl_v1/v2`, `tag_old`, `dep_a/b`, `sun_a/b`, `http_a/b`, `differs_head/a/b`, `closing_line` (= `closing_1..3`), `next_ep`, `outro_line`, `disclaimer_fiction`, `disclaimer_tts` — giá trị chính xác trong `video/story.js`.

## Ghi chú cho fact-checker (phần kỹ thuật trên hình)
- Chỉ có các khẳng định trong script v2.2. Hình ánh xạ: service + nhiều client nối bằng một tờ phiếu = API contract (S1/S2); client cũ + service mới, đèn xanh = backward compatibility (S2); ô mới nét đứt, "không bắt buộc", "mặc định = như cũ" = thêm trường tương thích (S1/S2); ✗ xoá / đổi tên / đổi nghĩa + vết nứt = breaking change (S1/S2); v1 + v2 song song, "sắp bỏ" còn đèn sáng = deprecation không đổi hành vi (S5), lịch + vòng đỏ = ngày tắt hẳn (sunset, S6); máy "không hỏi lại", trường lạ mờ đi = bản cũ bỏ qua trường lạ (S3, chỉ nêu cho Protocol Buffers trong lời, không lên chữ).
- Plaque nhịp 9 có thêm "thường an toàn" (có trong VO nhịp 9, không có trong cột on-screen của script); plaque nhịp 10 dùng "breaking change" làm tiêu đề từ đầu nhịp (thuật ngữ nói ở 54.08) để mặt sau không trống phần đầu.
- Đèn xanh (hình tròn teal có tia ngắn) là minh hoạ "chạy bình thường"; trông hơi giống mặt trời — không mang nghĩa kỹ thuật khác.
- "7.000 người", "rằm tháng Chạp", "dao dài như kiếm" là minh hoạ (ASSUMPTION), như script.

## Cần nghe tai (thuật ngữ/tên riêng — không sửa file dùng chung)
- **deprecation** (nhịp 11, ~60.8s): `pronunciation.tsv` ghi `ok`, nhưng Whisper (align.py) nghe ra "Deplication" — cần tai.
- **API contract** (nhịp 7, ~37.5s): TTS đọc "ây-pi-ai contract"; Whisper nghe "API Contract" — nên nghe lại; "giao ước" Whisper nghe "xa ước" (nhiễu ASR hay gặp, cần tai).
- **backward compatibility** (nhịp 8, ~42s): có trong tsv (`ok`); có một khoảng lặng giữa "backward" và "compatibility" (~42.4–42.6s) — nghe xem có ngắt tự nhiên không.
- **breaking change**, **service**, **Protocol Buffers** (nhịp 10, 7, 12): Whisper nghe đúng; vẫn nghe lại.
- **Từ tiếng Việt dễ nghe nhầm** (nhiễu ASR trong align): "Làng Đình Sinh" (nhịp 2, nghe "Tặng đình sinh"), "Phường rèn" (nhịp 2–3, nghe "phương gian/ren"), "ô cỡ" (nhịp 3, nghe "ố cỡ"), "Khác với làng" (nhịp 12, nghe "lạng"), "Bắt cả làng" (nhịp 13, nghe "lang"), "lò than chậm" (nhịp 14, nghe "lão than").
- **Follow** (outro, tiếng Anh trong giọng Việt): không có trong tsv; các tập trước dùng nguyên.

## Sai lệch so với script (nói rõ)
1. Nhịp 4: script mô tả chồng phiếu cũ trong tay bà Hai, phường than, nồi, sửa xe, người các xóm; hình chỉ có đám đông người dân/bà Hai cầm phiếu cũ + **năm mái nhà** (năm xóm), không phân biệt từng phường.
2. Nhịp 1: phiếu không "bay qua cổng" mà trượt tới cổng (cạnh lò rèn) rồi bay ngược về người gửi (ý như script).
3. Nhịp 6: script cho một bảng treo ở đình; hình dùng bảng treo trên xà ngay phía trên hai phiếu (không vẽ đình).
4. Nhịp 7: Client thứ hai/ba vẽ là lò than và nồi (hai phường của tập 21), thay vì "các phường" chung chung.
5. Nhịp 11: ô v1/v2 nhường chỗ cho tờ lịch ở 62.05s để chữ không chồng nhau (thay vì đủ mọi thứ trên một khung).
6. Teaser dùng "lò than" (hình dạng mới chưa có ở tập nào trước, vẽ bằng `kiln22`): đây là khối đen hình vòm có cửa và ống khói.

## Metadata đăng bài (nháp)
- **Tiêu đề:** Phiếu mới, phường cũ — đổi API mà không làm hỏng ai
- **Mô tả:** Phường rèn bỏ ô "cỡ", thay bằng "dài" và "rộng" — các phường khác vẫn gửi phiếu cũ, bị trả lại hoặc rèn sai. Trong hệ thống, mẫu phiếu là API contract: thêm trường mới (không bắt buộc) thường giữ được backward compatibility; xoá, đổi tên hay đổi nghĩa một trường là breaking change. Buộc phải đổi thì ra phiên bản mới, chạy song song, đánh dấu deprecation và báo trước ngày tắt hẳn.
  + chân mô tả bắt buộc theo `series/dinh-sinh/publish-notes.md` (làng hư cấu + TTS), bật khai báo AI.
- **Hashtag:** #ChuyenLangDinhSinh #SystemDesign #API #APIVersioning #BackwardCompatibility #KienTrucPhanMem #LapTrinh #Backend #HocIT
