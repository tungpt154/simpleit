# QA — 2026-016-ds16-ai-cung-hoi-gia-gao

## Vòng 1 (2026-10-28) — Kết quả: PASSED (có điều kiện nghe tai)
**0 blocker, 0 major, 5 minor, 4 mục cần người nghe, 3 info.**
File kiểm: exports/2026-016-ds16-ai-cung-hoi-gia-gao.vi.all.mp4, captions/ds16.vi.srt (37 cue), script.vi.md v2.1, storyboard.md v1.2, fact-check.md (passed), assets/audio/vo.vi/vo.json (15 nhịp), assets/LICENSES.md, exports/_build/events.json, series/dinh-sinh/{publish-notes,pronunciation.tsv,outro.vi.txt}. Đã trích 51 khung (ffmpeg, đọc từng ảnh) phủ B1–B14 + đuôi, thêm khung đầy đủ 1080x1920 ở B1 và B10, khung 360px ở teaser. QA không nghe được audio; dùng Whisper medium (faster-whisper) trên bản mix làm proxy, không thay cho tai.

## Kỹ thuật (ffprobe + ebur128)
- 1080x1920, H.264, AAC 48 kHz stereo, **24 fps** (ngoại lệ Lemo, docs/04), **81.000s** (30-90s đạt), 1944 frame.
- Loudness **-14.0 LUFS**, LRA 2.0, true peak **-1.7 dBFS** (đạt -14 / <= -1 dBTP, không clip).
- events.json: đúng **một** `mo` ở **35.70s** (khớp LICENSES.md, storyboard; trong gap lật 35.58-35.88). Không dùng mõ chỗ khác.
- Nhạc lấn lời: không đo được riêng, cần tai.

## Nội dung
- **VO khớp script v2.1**: so bằng mã, 14 nhịp trong vo.json khớp cột VO từng ký tự (đã bỏ "(tiếng mõ)" và markdown); tts_text = text ở mọi nhịp; nhịp 15 = outro.vi.txt nguyên văn. Nhịp 7 đúng "Trong hệ thống".
- **SRT**: ghép cue theo nhịp = text trong vo.json, không lệch. Cue 36 outro nguyên văn, cue 37 disclaimer. Phụ đề cháy <= 2 dòng ở mọi khung đã xem (y ~1310-1460); nhịp 13 thay bằng cartouche đỏ cùng nguyên văn.
- **Chữ trên hình** khớp bảng biến chữ storyboard và script: "MỘT CÂU HỎI / trả lời cả ngày", "Giá gạo?", "LÀNG ĐÌNH SINH / 5.000 người", "CHỢ VẮNG / không sao", "CHỢ ĐÔNG / một câu, trăm lần", "AI CŨNG CHỜ / kho đứng việc", "BẢNG GIÁ / Ở CỔNG CHỢ" + "cái giá: bảng có thể sai", "Gạo tẻ:", "Gạo nếp:", "CACHE / bộ nhớ đệm", App/Cache/Database, `latency ↓`, "tải lên database ↓", `cache hit` ✓, `cache miss`, "→ database", "→ ghi vào cache", "read-heavy / đọc ≫ ghi", đọc/ghi, "BẢN SAO / có thể cũ", "KHÁC VỚI LÀNG" + chip 3 dòng, cartouche câu kết, "TẬP SAU / Bảng giá nói dối". Số duy nhất: 5.000. Không số/tên sản phẩm/tên pattern (không LRU, eviction, TTL, cache-aside) ở khung nào. Không PII.
- **Kỹ thuật các nhịp trọng tâm**:
  - B9: hit = App hỏi Cache, dòng gạo tẻ có sẵn, mũi tên đỏ Cache->App + ✓. Miss = dòng gạo nếp chưa có (nét đứt + ?), vạch gạo tẻ giữ nguyên, App đi vòng hỏi Database (3 vạch nếp về App) rồi App ghi vào Cache (mũi tên đỏ App->Cache), dòng nếp hiện. Không có mũi tên Cache tự gọi Database. Đúng với S2/fact-check.
  - B10: cân nghiêng về "đọc", bút ở đĩa "ghi" (không đặt khối đỏ lên đĩa đọc); hàng vòng miss tràn mép trái, kết "…", một ✓ lẫn trong. Là minh hoạ định tính, không có số/ngưỡng (xem lỗi #4 về việc hàng còn đếm được).
  - B11: cùng một dòng giá, Database đổi 4 -> 7 vạch, Cache giữ 4 vạch mảnh, dấu ≠ đỏ. Không vẽ cách làm mới (để tập 17). Đạt.
  - B12: Cache nhỏ 5 dòng (dòng 5 nhạt, bị xoá), Database to hơn vừa phải (~8 dòng). Chip có chữ "thường"; không LRU/eviction. VO "thường nhỏ hơn", "thường là thứ lâu rồi không ai hỏi". Đạt, không nói tuyệt đối.
  - B8: latency/tải database chỉ là chip + mũi tên, không số.
- **Nhãn opinion/experience**: câu kết (nhịp 13) là OPINION theo thiết kế series (cartouche đỏ + ấn). Không có EXPERIENCE; chuyện làng là hư cấu.
- **Mặt trước không xuyên mặt sau**: khung 35.2 và 36.5 chỉ có hình mờ (cổng, bảng, người, kho), không chữ bảng/plaque/bong bóng. Đạt (bài học ds11).
- **Đuôi**: 76.1-81.0 giấy trắng + ấn + plaque 2 dòng "Làng Đình Sinh là làng hư cấu. / Giọng đọc được tạo bằng TTS." hiện cùng lúc phụ đề outro nguyên văn "Follow kênh và ấn thích để không bỏ lỡ video mới!", plaque giữ tới hết (không chồng phụ đề). Đạt.
- **Mô tả (publish)**: **chưa có publish.md** cho ds16 (chỉ có bản nháp trong storyboard, có đủ dòng "làng hư cấu" + TTS đúng publish-notes). QA kiểm lại khi publisher-prep tạo file.
- **License**: LICENSES.md đủ (VCSL/VSCO CC0, mõ 35.70 một lần, SFX tổng hợp, font OFL, TTS Apache-2.0 + xác nhận người dùng). Khớp events.json.

## Đối chiếu nhận dạng giọng (Whisper medium, bản mix; không thay cho tai)
| Thuật ngữ / điểm | Kết quả ASR | Nhận định |
|---|---|---|
| cache (nhịp 7, 8, 9, 10, 11, 12) | "cache" đúng ở mọi chỗ | ok |
| cache miss / read-heavy / database | đúng | ok |
| cache hit (nhịp 9, ~47.5) | "cache it" | pronunciation.tsv ghi ear-ok (người dùng đã nghe 2026-10-26). Cần tai xác nhận "hit" nghe rõ. |
| latency (nhịp 8, ~44) | "lệ thân xị" | ASR nhiễu rõ; thuật ngữ then chốt của nhịp 8 (cũng có trên chip). **Cần tai.** |
| "bản sao" nhịp 11 (~60) | "bảng sao" | có thể nhiễu ASR; cần tai (nghe nhầm "bảng" sẽ sai nghĩa). |
| "thấy ngay" nhịp 9 | "kính ngay" | nhiễu ASR; cần tai. |
| "Làng Đình Sinh" nhịp 2 | đúng | ok |
| "Follow" outro | đúng | ok |
| Nhiễu khác ("Lúc câu hỏi", "chú tao", "khó lường biết", "chăm lần", "suất") | nhiễu ASR giống các tập trước | không tính lỗi |

## Safe zone / hook / nhấp nháy
- Tiêu đề y >= ~260, phụ đề y 1310-1460 (<= 1470), cartouche câu kết y 1140-1310, plaque đuôi y ~950-1120. Chữ mặt sau mono/serif đo ~44px (nhãn Cache/App 66px rộng ở thang 0.5 = 44px), chip 3 dòng B12 ~44px. Không có chữ tràn/đè ở khung nào đã xem.
- Hook 0-3s: tắt tiếng vẫn hiểu (plaque "MỘT CÂU HỎI trả lời cả ngày", chú Tào ở cửa kho, hàng người, 4 bong bóng "Giá gạo?" hiện lần lượt). Khung 0.05s chỉ có nét đen (theo thiết kế).
- Teaser (khung 360px, 75.3s): nhận ra được bảng con 7 vạch trong kho, bảng giá ngoài cổng 4 vạch có vòng đỏ, plaque "TẬP SAU / Bảng giá nói dối". Đạt.
- Màu: vàng chỉ dải đất hẹp + áo chú Tào/nón dân, không phủ khắp (mặt sau không vàng); đỏ một điểm nhấn mỗi thời điểm ở mặt sau (khung Cache, làn giữa, mũi tên trả lời/ghi, bút ghi, ≠, vòng dòng 5).
- Nhấp nháy: chỉ hai lần lật (35.52, 69.4) và các wash/trượt 0.26-0.6s; không > 3 lần/giây.

## Lỗi
| # | Timestamp | Mô tả | Mức độ |
|---|---|---|---|
| 1 | 1.0-2.8 (B1 hook) | Bong bóng "Giá gạo?" trên cùng và đầu người thứ 4 của hàng nằm tới x ~1000 (biên phải an toàn 180px = x > 900). Chữ "Giá gạo?" trên cùng kết thúc ~x 975; UI nền tảng (nút like/share bên phải) có thể che phần này, đúng ở khung hook/thumbnail. Đề xuất: dịch cả hàng người + bong bóng sang trái ~100px (kho đang ở x 120-570, còn chỗ). | minor |
| 2 | 52.7-54.3 (B10) | ~1.6s đầu mặt sau B10 gần như giấy trống: 52.8s chỉ có phụ đề, 53.5s có cân nhưng chưa có nhãn/plaque, plaque `read-heavy` chỉ rơi ở ~54.95. Người xem tắt tiếng mất ngữ cảnh trong lúc VO đang nói "Cache hợp với dữ liệu đọc nhiều, ít đổi". Đề xuất: cho cân + plaque vào sớm hơn (~52.9). | minor |
| 3 | 57.0-59.2 (B10) | Hàng vòng miss: biểu tượng nhỏ (~50px), đếm được khoảng 6 miss + 1 hit trước dấu "…" nên có thể đọc thành tỷ lệ; bảng giá mini 4 vạch cạnh trụ cân đứng lạc, không có nhãn. Không sai kỹ thuật (đúng "hầu như lần nào cũng miss"), nhưng storyboard M3 muốn "không đếm được". Đề xuất: thêm biểu tượng nữa cho tràn mép trái/phải rõ hơn, hoặc bỏ bảng mini. | minor |
| 4 | 60.5-62.6 (B11) | Biểu tượng "bao gạo" cạnh vạch giá vẽ thành hình tròn có một gạch ngang, đọc như mặt người/số 0 hơn là bao gạo. Giá 4 -> 7 vạch vẫn rõ nhờ ≠ đỏ. | minor |
| 5 | SRT cue 36-37 | Cue outro (76.10-78.52) và cue disclaimer (76.10-80.94) cùng bắt đầu, chồng nhau; chỉ ảnh hưởng nếu dùng SRT làm phụ đề rời. Ngoài ra vài cue đọc nhanh (~22 ký tự/giây): 29.46, 66.72, 67.98 (khớp nhịp VO, mẩu ngắn, chấp nhận). Đề xuất: giữ như ds13, ghi chú. | minor |
| A | publish.md | Chưa có; cần dòng TTS + "làng hư cấu" + nhãn AI, QA kiểm lại sau. | info |
| B | B6 / bảng giá | Storyboard đã ghi: bảng "phấn trắng" của script thành mực đen trên giấy; giá bằng vạch. Không phải lỗi. | info |
| C | B12 chip | "thường là thứ lâu không ai hỏi" (bỏ "rồi" so với VO) khớp on-screen script nhịp 12. Không phải lỗi. | info |

## Cần người nghe tai trước khi đăng (QA không kiểm chắc được)
1. **"latency"** nhịp 8 (~44-45s): ASR nghe "lệ thân xị". Có đọc ra "lây-tần-xi" / "la-ten-xi" nhận ra được không; nếu nghe lạc thì tạo lại nhịp 8 (major).
2. **"cache hit"** nhịp 9 (~47.5s, ASR "cache it") và "cache" / "cache miss" cùng nhịp: đúng cách đọc đã chọn trong pronunciation.tsv; "bản sao" nhịp 11 (ASR "bảng sao").
3. "Follow" (76.1), tên "Làng Đình Sinh" nhịp 2, hai chỗ em dash ("nằm đó —", "latency giảm —") ngắt nhịp tự nhiên, nhịp 12 (ba dấu "—"/":" liền nhau), nhạc có lấn lời, tiếng mõ đúng một lần (log 35.70s).
4. Mốc con của hình/phụ đề đã căn bằng silencedetect, chưa kiểm bằng tai: B6 (năm đoạn), B8 ("latency giảm"), B9 (hit/miss), B12 (ba chip + xoá dòng).
5. Xem thử trong khung UI TikTok/Reels/Shorts (lỗi #1: bong bóng hook sát biên phải).
