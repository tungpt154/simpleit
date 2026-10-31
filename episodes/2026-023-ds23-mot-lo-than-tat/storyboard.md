# Storyboard — 2026-023-ds23-mot-lo-than-tat

- **Tập:** ds23 "Một lò than tắt, cả làng đứng chờ" (tập 23/30) · `script.vi.md` **v2.1** ("Trong hệ thống") · fact-check `passed` (v2 + changelog v2.1). Chỉ bản **vi** (EN tạm dừng), mọi chữ là biến trong `video/story.js` (`TXT`).
- **Công cụ chính:** `lemo-opuscar`, style `dong-ho`, 1080×1920, **24 fps**. Cấu trúc như ds16/ds19/ds20: mặt trước (chuyện làng) → **lật 2D sang mặt sau** (Engineering, mực chàm, đỏ son chỉ ở khung/vòng mỏng) → lật về → câu kết → teaser → đuôi (disclaimer + outro).
- **Thời lượng — dựng từ `vo.json` MỚI** (voice Thanh Bình, gap 0.3s, `total` 83.70s): 14 nhịp + nhịp `outro` (beat 15, `kind: outro`, 81.38–83.70s). Nhịp 14 hết 80.78s; hình hết **86.25s = frame 2070** (đuôi 2.55s). Phần kể 80.78s (bible §6: 70–90s). `text` nhịp 1–14 khớp **từng ký tự** cột VO của script v2.1 (đã so bằng mã, bỏ `**` đánh dấu); `tts_text` = `text`; nhịp 15 khớp `series/dinh-sinh/outro.vi.txt`. Cột thời điểm của script bỏ vì lệch VO thật.
- **Mốc con:** `silencedetect` trên từng `beat_XX.wav` + `tools/align.py` (chỉ lấy thời gian từ; từ đầu nhịp bị lệch nên mốc lấy theo quãng nghỉ).
- **Nhạc / SFX:** đàn tranh (CC0), sáo (flute thay thế), woodblock, gong nhỏ, foley tổng hợp. **Mõ đúng MỘT lần: 34.34s (lật sang mặt sau).** Mix: nhạc thấp hơn VO ~8 dB, −14 LUFS, TP ≤ −1 dBTP. License: `assets/LICENSES.md`.
- **Nhân vật:** bác Thiết (`bacThiet`, trên giàn lò than khi sửa), bà Hai (`baHai`, quầy chợ), người dân (`danNonLa`, `danQuaiThao`). Không Cam, không cụ Bá (script không có).
- **Quy tắc áp dụng:** không vàng phủ rộng (vàng chỉ ở dải đất hẹp, mặt trời nhỏ, màu cố định nhân vật, lõi lửa); chữ mặt trước không xuyên mặt sau (chỉ bóng hình ở đầu nhịp 7); phụ đề ≤ 2 dòng; chữ mặt sau ≥ 44px, nội dung trong x ≤ 900; khung đỏ đặt cách khung mực 12px để lệch in không che mất; không số liệu ngoài "7.000" và "3 lần" (minh hoạ, có trong script); không tên sản phẩm.
- **Bài học QA ds17–ds20 đã áp dụng:** mỗi nhịp mặt sau có hình in liên tục (B8 có đồng hồ cát lớn trước khi hiện ba hàng tài nguyên; B9 có dải "Rèn → cầu dao → Than" dưới hai thẻ; B12 một cảnh duy nhất đổi trạng thái); mũi tên/khung quan trọng kiểm bằng khung trích; so sánh số với số (bộ đếm dùng `cnt()`); plaque disclaimer + outro hiện cùng lúc 81.38s; teaser vẽ đúng 20 người khuân vác (4 hàng × 5) và kho gạo mở cửa, trống.

## Lưới thời gian (frame = round(giây × 24))

| Nhịp | VO | Nội dung | Tờ |
|---|---|---|---|
| B1 | 0.00–2.40 | Hook: lò than nguội bốc hơi, lò rèn, xe, quầy chợ; hàng người mọc dần dọc chuỗi khi nói "cả làng đứng chờ" | H |
| B2 | 2.70–9.02 | Cartouche "Làng Đình Sinh · 7.000 người"; lò rèn bác Thiết + mái làng lớn dần; lò tách thành bốn phường than–rèn–nồi–sửa xe (biển, hòm thư, phiếu bay); chip `Than → Rèn → Sửa xe → Chợ` | S |
| B3 | 9.32–13.24 | Sáng: mặt trời thấp, người phường than gánh ít than, thợ rèn đứng chờ ở cửa lò than, đồng hồ cát | V |
| B4 | 13.54–16.34 | Trưa: xe hỏng (bánh tháo), thợ sửa xe xếp hàng ở lò rèn nguội; bong bóng đinh + bản lề | N |
| B5 | 16.64–21.68 | Chiều: quầy bà Hai trống, khách chờ; camera lùi dọc chuỗi, vòng đỏ ở lò than nguội, người đứng khắp chuỗi | C |
| B6 | 21.98–34.22 | Cầu dao ở cửa lò rèn: ba dấu ✗ trễ → gạt cầu dao → thẻ "TẠM HẾT" → bàn dao rèn sẵn → thợ trẻ cầm đèn sang thử → than về, đóng lại → khách quay đi | G |
| (lật) | 34.16–34.66 | Co 34.16–34.34, **mõ 34.34**, mở 34.36–34.66 | — |
| B7 | 34.52–37.96 | CASCADING FAILURE: bốn ô dọc Than/Rèn/Sửa xe/Chợ, khung đỏ lan từ ô đầu xuống | Mặt sau |
| B8 | 38.26–44.98 | "bị giữ khi chờ": Rèn → Than (đồng hồ cát), ba hàng `threads` `connections` `memory` đầy dần, khung đỏ, ô quầy chợ nứt | Mặt sau |
| B9 | 45.28–51.92 | `circuit breaker`: cầu dao lớn; thẻ `CLOSED` (đếm lỗi) → "lỗi vượt ngưỡng" → thẻ `OPEN` ("tạm hết", khung đỏ); dải Rèn–cầu dao–Than | Mặt sau |
| B10 | 52.22–57.82 | "hết giờ" → `HALF-OPEN` (thợ cầm đèn, 3 yêu cầu thử); ✓ về `CLOSED`, ✗ về `OPEN` | Mặt sau |
| B11 | 58.12–65.00 | `fail fast = "tạm hết"` (thẻ, thanh ngắn vs thanh chờ dài + đồng hồ cát); `fallback = dao rèn sẵn` (thẻ lỗi gạch chéo → dao) | Mặt sau |
| B12 | 65.30–73.46 | KHÁC VỚI LÀNG: bác Thiết bị gạch chéo rồi mờ đi; bộ đếm + cờ ngưỡng + cầu dao tự bật; đặt sai (cờ sau ô 1, ngắt oan, vòng đỏ); mở lại quá vội (đồng hồ, vòng đỏ) | Mặt sau |
| (lật về) | 73.40–73.90 | Co 73.40–73.58, mở 73.60–73.90 | — |
| B13 | 73.76–77.36 | Cartouche đỏ son 3 dòng; tranh: lò than đang sửa (giàn), lò rèn, xe, chợ vẫn chạy; dấu ấn đỏ | K |
| B14 | 77.66–80.78 | Teaser: plaque "Tập sau: Một phường giữ hết người khuân vác"; lò than, kho gạo mở trống, 20 người khuân vác ngồi 4×5 | T |
| wash | 80.78–81.38 | Rửa về giấy trắng | — |
| B15 outro | 81.38–83.70 | Ấn + `disclaimer_fiction` + `disclaimer_tts` hiện **cùng lúc** câu outro bắt đầu; hình hết 86.25s | giấy trắng |

## Biến chữ
`hook_text`, `village_head`, `chain_row`, `morning_head`, `noon_head`, `eve_head`, `breaker_head/s1..s4`, `tag_text`, `casc_head/sub`, `hold_head`, `res_1..3`, `cb_head`, `st_closed/open/half`, `lbl_thresh/timeout/soldout`, `ff_name/val`, `fb_name/val`, `differs_head/a/b`, `closing_line` (= `closing_1..3`), `next_ep`, `outro_line`, `disclaimer_*` — giá trị chính xác trong `video/story.js`.

## Cần nghe tai (thuật ngữ/tên chưa xác nhận bằng tai; không sửa file dùng chung)
- Không có trong `pronunciation.tsv`: **"khuân vác"** (nhịp 14; nhận dạng nghe thành "quân Vắc"), **"dao rèn sẵn"** (nhịp 11, nghe thành "giao dền sắn"), "ngắt oan" (nhịp 12).
- Có trong từ điển (`ok` = nhận dạng, chưa phải tai): `cascading failure`, `circuit breaker`, `Closed`, `Open`, `Half-Open`, `fail fast`, `fallback`; trong lần chạy này nhận dạng nghe "Cầu dao" thành "Tâu giao"/"Cầu rào" ở nhịp 9, 12 → cần nghe "cầu dao". "Follow", "video" (outro).
- `threads` / `connections` / `memory` chỉ có trên hình, lời đọc là "luồng, kết nối, bộ nhớ".

## Ghi chú cho fact-checker (phần kỹ thuật trên hình)
- Chỉ có các khẳng định trong script v2.1. Hình ánh xạ: chuỗi ô + khung đỏ lan = cascading (S3); ba hàng bị giữ = S2/S3; CLOSED/OPEN/HALF-OPEN và mũi tên ✓/✗ = S1/S2; fail fast / fallback = S2/S3; cờ ngưỡng, ngắt oan, mở lại vội = S2 (Recoverability).
- "3 lần", "7.000 người", 5 ô bộ đếm, 3 yêu cầu thử là minh hoạ (ASSUMPTION), không phải ngưỡng khuyến nghị. 20 người khuân vác ở teaser theo outline tập 24.

## Metadata đăng bài (nháp)
- **Tiêu đề:** Một lò than tắt, cả làng đứng chờ — circuit breaker là gì?
- **Mô tả:** Phường than chậm, phường rèn chờ, phường sửa xe chờ, chợ không có hàng: một chỗ chậm kéo cả làng đứng. Trong hệ thống, đó là cascading failure. Circuit breaker (cầu dao) có ba trạng thái Closed / Open / Half-Open: đếm lỗi, quá ngưỡng thì từ chối ngay, hết giờ thì cho vài yêu cầu thử. Báo lỗi sớm là fail fast; trả câu trả lời thay thế là fallback. Cầu dao tự chạy theo ngưỡng đặt sẵn, đặt sai thì ngắt oan hoặc mở lại quá vội.
  + chân mô tả bắt buộc theo `series/dinh-sinh/publish-notes.md` (làng hư cấu + TTS), bật khai báo AI.
- **Hashtag:** #ChuyenLangDinhSinh #SystemDesign #CircuitBreaker #CascadingFailure #FailFast #Backend #KienTrucPhanMem #HocIT
