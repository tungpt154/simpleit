# QA — 2026-024-ds24-mot-phuong-giu-het-nguoi

## Vòng 1 (2026-10-29) — Kết quả: PASSED (có điều kiện nghe tai)
**0 blocker, 0 major, 5 minor (#1-#5), 6 mục cần người nghe, 4 info (A-D).**
File kiểm: exports/2026-024-ds24-mot-phuong-giu-het-nguoi.vi.all.mp4, captions/ds24.vi.srt (45 cue), script.vi.md v2.1, storyboard.md, fact-check.md (passed; re-check v2 + changelog v2.1), research/sources.md (S1, S2), assets/audio/vo.vi/vo.json (13 nhịp + outro), exports/_build/events.json, assets/LICENSES.md, series/dinh-sinh/{bible.md,cast.md,pronunciation.tsv,outro.vi.txt}. Đã trích 84 khung (1/giây, đọc từng ảnh) + khung mịn (0.1-0.25s) ở: cuối B4/chuyển B5 (18.9-19.6), lật 1 (37.5-38.3), đầu B11 (62.7-64.3), lật 2 (71.8-72.5), cartouche kết/teaser (74.9-75.7), outro (80.8-81.6); crop full-res cầu dao/B5, X nét đứt B6, pool B10. QA không nghe được audio; dùng Whisper medium (venv TTS của dự án, mảng numpy vì lỗi PyAV) trên `_build/mix.wav` làm proxy, không thay cho tai.

## Kỹ thuật (ffprobe + ebur128)
- 1080x1920, H.264 yuv420p, AAC 48 kHz stereo, **24 fps** (ngoại lệ Lemo, docs/04), **83.750s** (VO kể hết 78.32s, outro 78.92-81.24s, đuôi im 2.6s), 2010 frame. Trong khung 30-90s.
- Loudness **-14.0 LUFS**, LRA 2.4, true peak **-1.7 dBFS** (đạt -14 / <= -1 dBTP, không clip).
- Mõ: events.json có đúng **một** `mo` ở **37.86s** (khớp storyboard, `Q.mo1`, LICENSES.md; nằm trong gap lật 37.74-38.04; `mix.py` chỉ dùng `log_drum` qua `mo_times`). Không chỗ nào khác.
- Im lặng (silencedetect -45 dB, 0.5s): chỉ 81.14-83.74, theo thiết kế.
- Nhạc lấn lời: không đo riêng được, cần tai.

## Nội dung
- **VO khớp script v2.1**: so bằng mã, 13 nhịp trong vo.json khớp cột VO của script **từng ký tự** (bỏ "(tiếng mõ)" và `**`); `tts_text` = `text` ở cả 14 nhịp; `video/vo.json` == `assets/audio/vo.vi/vo.json`; nhịp 14 (`outro`) = `outro.vi.txt` nguyên văn. Nhịp 7 đúng "Trong hệ thống".
- **SRT**: ghép cue theo nhịp (cửa sổ thời gian) = text vo.json cho cả 14 nhịp, không lệch. Cue 41 là cartouche kết (2 dòng), cue 44-45 outro + disclaimer cùng bắt đầu 1:18.92.
- **Chữ trên hình khớp script đã fact-check**: "20 NGƯỜI KHUÂN VÁC / kho gạo không còn ai" (dấu "—" bỏ vì xuống dòng), "LÀNG ĐÌNH SINH / 7.500 người / Đội khuân vác chung: 20 người", "NGÀY THƯỜNG / ai gọi cũng có người", "LÒ THAN CHẬM / người sang là đứng chờ", "TRƯA / 20/20 người kẹt ở lò than", "CHIA ĐỘI / 6·8·6", "NHƯ VÁCH NGĂN / khoang thuyền", "CÁI GIÁ", "BULKHEAD / vách ngăn", "connection pool cạn / gọi dịch vụ khác cũng hỏng", "Pool A · Pool B · Pool C / tách rời", "trade-off" + chip "kém hiệu quả hơn", "thêm chi phí quản lý", nhãn `bulkhead` + `circuit breaker`, "KHÁC VỚI LÀNG / nhiều cỡ vách" + `thread pool · process · container · VM`, cartouche kết, "TẬP SAU / Chợ phiên mười làng", disclaimer. Số duy nhất: 7.500, 20, 20/20, 6·8·6, 10 cờ (đều ASSUMPTION trong script/fact-check). Không số, tên sản phẩm, benchmark ngoài script.
- **Kỹ thuật chính xác (đối chiếu S1/S2, fact-check)**: 
  - Nhịp 7-9 (bulkhead = vách ngăn; bên gọi giữ kết nối khi chờ dịch vụ chậm, pool cạn thì không gọi được dịch vụ khác; mỗi dịch vụ một pool, hỏng thì chỉ cạn pool của nó) — hình bám đúng S1 (bên gọi → connection pool 8 ô → dịch vụ chậm; ô bị kéo dần sang hàng đợi; X đỏ ở mũi tên tới "dịch vụ khác"; Pool A cạn/khung đỏ, B, C dấu ✓). Không khẳng định mới.
  - Nhịp 10 (kém hiệu quả hơn, thêm chi phí quản lý, nên dùng cùng circuit breaker) = S1 "consider combining". Hình công tắc "circuit breaker" + dấu cộng chỉ là biểu tượng, không nói cơ chế.
  - Nhịp 11 (nhiều cỡ vách, "thường càng tốn kém") bám S1, đã hedge "thường". Chồng đồng xu cao dần + vòng đỏ quanh VM chỉ minh hoạ chi phí; không số. Vách dày dần tương ứng thread pool < process < container < VM là sắp xếp của người dựng, S1 không xếp hạng — nhưng khớp với "thường" và không nói thành lời. Chấp nhận.
  - Nhịp 5: script nói cầu dao "TẠM HẾT" treo ở lò rèn nhưng người đã kẹt — hình có một ô cầu dao nhỏ ở góc dưới phải khung "kho/chợ" (24.9+), không chữ. Không thêm khẳng định (xem info B).
- **Hook có được nội dung chứng minh?** Có (nhịp 5, hình B5 20/20 ở lò than, kho đầy, chú Tào bong bóng người gạch chéo). Hook 0-3s tắt tiếng vẫn hiểu: plaque "20 NGƯỜI KHUÂN VÁC / kho gạo không còn ai" từ khung đầu, nửa trái 20 người ngồi trước lò, nửa phải kho gạo + chú Tào gãi đầu. Không clickbait.
- **Nhãn opinion**: câu kết là OPINION theo thiết kế series (cartouche đỏ son 72.5-75.3 + ấn); không có EXPERIENCE; chuyện làng hư cấu, không PII.
- **Mâu thuẫn quy tắc series (điểm 2, chỉ báo)**: nhịp 11 VO còn "vách ngăn **trong phần mềm** có nhiều cỡ" (đúng script v2.1). Bible §5 dòng 101: "Câu dẫn cố định 'Trong hệ thống, …' — KHÔNG dùng 'Trong phần mềm'". Cụm ở nhịp 11 không phải câu dẫn mà là bổ ngữ giữa câu, nên đọc theo chữ thì không vi phạm; nhưng nó chứa đúng chuỗi bị cấm và nằm cùng video với "Trong hệ thống" nhịp 7. Mức: **minor/info (#4)**, cần người viết/chủ series quyết (đổi thành "trong hệ thống" hay chấp nhận); đổi VO phải tạo lại nhịp 11 và qua lại fact-check changelog. Không phải lỗi kỹ thuật.
- **Plaque nhịp 8 (điểm 3)**: tiêu đề "connection pool cạn" + phụ "gọi dịch vụ khác cũng hỏng" (hiện từ 46.66, VO "Dịch vụ không trả lời"). Nghĩa = script "`connection pool` cạn → gọi dịch vụ khác cũng hỏng"; thiếu mũi tên → nhưng quan hệ nhân quả được lặp lại bằng hình (X đỏ trên mũi tên tới "dịch vụ khác" 49.6-50.5). Đạt. Một lưu ý nhỏ: tiêu đề nói "cạn" ngay từ 41.4 trong khi ô còn đầy tới ~47; chấp nhận (tiêu đề tóm tắt).
- **Nhân vật mới `porter24` / cầu dao (điểm 4)**: người khuân vác nhất quán xuyên video (nón lá, đòn gánh; áo giấy khi chung, đỏ/xanh/đen khi chia: than đỏ, kho xanh, rèn đen); xuất hiện ở B1-B6, K. **Chưa có trong `series/dinh-sinh/cast.md`** (bảng cast chỉ chú Tào, ...). Không mâu thuẫn dấu hiệu nhân vật cố định; đề xuất thêm dòng vào cast.md sau (info C). Cầu dao vẽ lại không chữ "TẠM HẾT" (thẻ đỏ không chữ, 24.9+ và biểu tượng công tắc ở B10 ~61.8): không thêm khẳng định nhưng khó nhận ra là cầu dao tập 23 (info B). Chú Tào, bà Hai dùng lại đúng (gãi đầu, chùm chìa; áo đen khăn). Bác Thiết không xuất hiện (script nhịp 10 gợi cầu dao cạnh nhóm than; dựng thay bằng biểu tượng).
- **Vách đỏ/xanh mặt sau (điểm 5)**: vách vẫn xanh ngọc ở B7 38.3-39.5; chuyển **đỏ** lúc nói "bulkhead" (~39.6) và giữ đỏ tới hết (xem 40.0: ba vách đỏ, khoang ngập xanh). Không bị nhân màu thành đen. Pool A đỏ viền 55.5-56.0. Đạt.
- **Teaser**: plaque "TẬP SAU / Chợ phiên mười làng" đúng script/outline #25; cổng chợ to + đám đông; **10 cờ phướn** (đếm khung 78.0: đỏ, xanh, đen, đỏ, xanh, đen, đỏ, xanh, đen, đỏ = 10) khớp "mười làng". Nhận ra được. Đạt.
- **Biểu tượng**: bao gạo có bông lúa (không đọc thành bao tiền); đồng xu chồng; đồng hồ cát = chờ; dấu ✓/✗ vẽ hình. Ô "connection" là hình mặt người đội nón (người khuân vác thu nhỏ theo script nhịp 8) — nhỏ nhưng nhận ra ở 48 và 55 (đen = bị chiếm).
- **Đuôi**: ấn + plaque disclaimer 2 dòng ("Làng Đình Sinh là làng hư cấu. / Giọng đọc được tạo bằng TTS.") **hiện cùng lúc** phụ đề outro nguyên văn từ 78.92-79.27; phụ đề mờ dần ~81.3, plaque ở lại tới 83.75; không chồng nhau. Đạt.
- **Mặt trước không xuyên mặt sau**: khung 37.65-38.1 chỉ có hình mờ của mặt trước; phụ đề "Trong hệ thống…" hiện đúng trong gap. Lật 2 (71.98-72.3): mặt sau co, mặt trước mở, không chữ xuyên. Đạt.
- **Mô tả (publish)**: **chưa có publish.md** (theo yêu cầu không tạo). Nháp trong storyboard mới ghi "+ chân mô tả bắt buộc theo publish-notes (làng hư cấu + TTS), bật khai báo AI" — chưa có chữ cụ thể. QA kiểm lại khi publisher-prep tạo file.
- **PII / nhạy cảm**: không có ở bất kỳ khung nào.
- **License**: LICENSES.md đủ (VCSL + VSCO CC0, mõ 37.86 một lần "xấp xỉ", SFX tổng hợp, font OFL gồm Noto Sans Mono, TTS Apache-2.0 + xác nhận người dùng). Dòng 1 là tiêu đề ID đúng `2026-024-ds24-mot-phuong-giu-het-nguoi`. Khớp events (một mõ, 37.86).

## Đối chiếu nhận dạng giọng (Whisper medium, bản mix; không thay cho tai)
| Thuật ngữ / điểm | Kết quả ASR | Nhận định |
|---|---|---|
| bulkhead (nhịp 7, 9, 10) | "bulkhead" đúng cả 3 lần | ok (pronunciation.tsv `ear-ok`) |
| connection pool (nhịp 8), pool (nhịp 9) | đúng | ok |
| circuit breaker (nhịp 10) | "Circuit Breaker" đúng | ok |
| container (nhịp 11) | đúng | ok |
| "Trong hệ thống" nhịp 7 | đúng | ok |
| "Chú Tào" nhịp 5 (~21.6) | "Chú tàu" | giống nhiễu ASR các tập trước; **cần tai** |
| "phường" nhịp 2, 4, 6 | đúng ở 2 và 4 | ok ở các chỗ đó |
| "sáu người cho phường rèn" nhịp 6 (~29.6) | "phường **than**" (lần 2) | có thể ASR nhầm "rèn"/"than" hoặc TTS đọc sai; **cần tai** (nếu nghe "than" lần 2 thì sai nghĩa với hình áo đen/lò rèn: major) |
| "Làng Đình Sinh" nhịp 2, "Làng chia lại" nhịp 6 | "Lạng" | nhiễu ASR cũ; cần tai nghe "Làng" |
| "khuân vác" | đúng "khuân vác" cả 3 chỗ | ok (storyboard lo "khuân phác", ASR không tái hiện) |
| "Như vách ngăn" nhịp 6 | "Nhiều vách ngăn" | nhiễu ASR hay nghe "Như"; cần tai |
| "Ngày thường" nhịp 3 | "Ai thưởng" | nhiễu ASR; cần tai |
| "Khác với làng" nhịp 11 | "Gấp với lãng" | nhiễu ASR; cần tai |
| "Dùng chung" nhịp 12 | "Tùng chung" | nhiễu ASR; cần tai |
| "thì chỉ cạn" nhịp 9 | "khi chỉ cạn" | nhiễu ASR; cần tai |
| "Nhưng rồi…" nhịp 13 | "Xin rồi" | nhiễu ASR; cần tai |
| "quản lý" nhịp 10 | "quản lĩ" | nhiễu ASR |
| bảy nghìn rưỡi | "7.500" | đúng nghĩa |
| Follow outro | đúng nguyên văn | ok |

## Safe zone / hook / nhấp nháy
- Bảng chuẩn docs/04: trên ~250px, phải ~180px, trái ~60px, dưới ~450px (y > 1470). Plaque tiêu đề y ~259-440; phụ đề y ~1305-1460 (<= 1470); cartouche kết y ~1080-1310; plaque đuôi y ~950-1120. Mặt sau: mép phải nội dung/tiêu đề/thuyền <= ~902 (cạnh plaque B7/B8: ~900), chữ mono/serif mặt sau đo ~44-50px. Không chữ tràn/đè ở khung nào đã xem.
- Phụ đề <= 2 dòng mọi khung. Chip B10 ("kém hiệu quả hơn" / "thêm chi phí quản lý") không đè phụ đề.
- Màu: vàng chỉ dải đất và màu nhân vật; mặt sau giấy nâu, mực đen, đỏ là điểm nhấn (vách 39.6, X, khung Pool A, vòng VM).
- Nhấp nháy: chỉ hai lần lật (37.62-38.18, 71.96-72.46) và các wash/trượt 0.26-0.6s; không > 3 lần/giây. Khung trắng giấy ~0.3s giữa B4/B5 (19.35-19.5) và B12/B13 (75.4-75.7) là transition trượt, ngắn.

## Lỗi
| # | Timestamp | Mô tả | Mức độ |
|---|---|---|---|
| 1 | 62.92-64.1 (đầu B11) | Mặt sau chỉ có plaque "KHÁC VỚI LÀNG" (phụ đề "Khác với làng ở chỗ:" mờ vào), **không hình** ~1.1s; vách đầu tiên hiện ~64.1. Lặp lại bài học "không khung gần trống > 1s ở đầu nhịp mặt sau". Đề xuất: đặt vách thứ nhất hoặc khung trống ngay ~63.2. | minor |
| 2 | 64-70 (B11) | Bốn vách dày dần là cột hẹp (rộng 40-90px, ~150px mỗi vách) ở giữa; bên phải trống tới 70.1 (đồng xu), vùng y 1140-1306 trống ~170px và hai bên cột thưa. Hình đọc được nhưng nhỏ, tương phản "dày dần" nhẹ với người xem tắt tiếng. Đề xuất: phóng to ~1.5x hoặc xếp ngang. | minor |
| 3 | 56.6-62.6 (B10) | Hình "trade-off" quan trọng nhất — mũi tên nét đứt B→A + X đỏ (người than không mượn được) — rất nhỏ (~60px, sát đỉnh Pool A) và chip chồng sát nhau (khoảng hở <10px). Người xem khó hiểu X đó là "pool B không giúp được pool A". Đề xuất: phóng to mũi tên X, hoặc đặt giữa Pool A và B. | minor |
| 4 | VO nhịp 11 (~64.1) | "vách ngăn **trong phần mềm** có nhiều cỡ": chứa cụm bị cấm ở bible §5 (không phải vị trí câu dẫn); xem mục Nội dung. Chờ quyết định người viết/chủ series. | minor (quy tắc series, không phải kỹ thuật) |
| 5 | 72.4-75.3 (B12, sheet K) | Sheet câu kết nhỏ: cảnh chỉ chiếm y ~620-1000, cartouche 1080-1310; vùng trên (~250-560) và dưới nhiều khoảng trống; hai nhóm người rất nhỏ (~25px/người, màu áo đỏ/xanh khó phân biệt chú Tào và nhóm kho). Đề xuất: phóng to nhóm kho khiêng gạo (ý "kho vẫn chạy") hoặc thêm bao gạo ra chợ. Hình chưa thể hiện rõ "nhóm kho gạo khiêng gạo ra chợ" như mô tả script nhịp 12 (chỉ thấy nhóm đứng gần quầy). | minor |
| A | B1, B5 | Script hook mô tả "đám đông khuân vác ngồi chờ ở lò than" — dựng 20 người chồng hàng trước lò (đủ ý). B5 mô tả cầu dao "ở lò rèn" — dựng đặt ở góc phải khung chợ. Không thêm khẳng định. | info |
| B | 24.9-25.8, ~61.8 | Cầu dao tập 23 vẽ lại không chữ "TẠM HẾT" (thẻ đỏ), nhỏ ~45px; ở B10 thay bằng biểu tượng công tắc `circuit breaker`. Không khẳng định sai, nhưng liên kết tập 23 yếu. | info |
| C | cast | Nhân vật `porter24` (người khuân vác nón lá, đòn gánh, áo theo đội) chưa có trong `series/dinh-sinh/cast.md`; nên bổ sung để nhất quán các tập sau. | info |
| D | 50.8-56.3 (B9) | Biểu tượng dịch vụ C (cái nhà đen) khác lò rèn xanh dùng ở B6/B7 (đội rèn áo đen, lò rèn xanh): có thể gây đọc nhầm. Pool A/B/C ↔ than/kho/rèn đúng thứ tự nói. | info |

## Cần người nghe tai trước khi đăng (QA không kiểm chắc được)
1. **"sáu người cho phường rèn"** (nhịp 6, ~29.6): ASR nghe "phường than" lần 2 — phải nghe rõ "rèn" (nếu đọc nhầm "than": major, tạo lại nhịp 6).
2. **"Chú Tào"** (nhịp 5, ~21.6, ASR "chú tàu"), **"phường"** (lẫn "phương"), **"khuân vác"** (lẫn "khuân phác").
3. "Làng Đình Sinh" / "Làng chia lại" (ASR "Lạng"), "Như vách ngăn" (ASR "Nhiều"), "Ngày thường", "Khác với làng", "Dùng chung", "Nhưng rồi" — nghe nhiễu ASR hay lỗi TTS thật.
4. "bulkhead", "connection pool", "circuit breaker" đã nghe ra đúng; vẫn nên nghe tai nhịp tự nhiên của dấu "—" ở nhịp 6, 7, 9, 11.
5. Tiếng mõ đúng một lần (37.86) và nhạc không lấn lời.
6. Mốc con hình/phụ đề căn bằng align.py, chưa kiểm bằng tai: B8 (ô kéo dần 46.8-48.7), B9 (Pool A cạn 54.3-55.8), B10 (chip), B11 (bốn vách). Xem thử trong khung UI TikTok/Reels/Shorts.

## Gợi ý xử lý (không bắt buộc để qua gate)
Sửa #1, #2, #3, #5 trong một lần dựng lại nhỏ nếu người làm muốn; #4 cần quyết định về từ ngữ (đổi VO nhịp 11 thì tạo lại và ghi changelog fact-check). Chỉ tạo lại VO nếu tai phát hiện lỗi ở mục 1.
