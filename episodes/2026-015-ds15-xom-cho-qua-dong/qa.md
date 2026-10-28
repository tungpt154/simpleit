# QA — 2026-015-ds15-xom-cho-qua-dong

## Vòng 1 (2026-10-28) — Kết quả: PASSED (có điều kiện nghe tai)
**0 blocker, 0 major, 5 minor, 2 info, 4 mục cần người nghe.**
File kiểm: exports/2026-015-ds15-xom-cho-qua-dong.vi.all.mp4, captions/ds15.vi.srt (40 cue), script.vi.md v2.2, fact-check.md (passed), assets/audio/vo.vi/vo.json (14 nhịp + outro), storyboard.md, assets/LICENSES.md, exports/_build/events.json. QA không nghe được audio. Đã xem bảng 85 khung/1s và khung riêng ở 0.5, 3.0, 3.4, 46, 47.5, 55, 63, 65, 71, 82. Chưa chạy Whisper proxy (khác ds13) nên các mục phát âm đều để cho người nghe.

## Kỹ thuật (ffprobe + ebur128)
- 1080x1920, H.264 yuv420p, AAC 48 kHz stereo, **24 fps** (ngoại lệ Lemo, docs/04), **85.000s** (30-90s đạt).
- Loudness **-14.0 LUFS**, LRA 2.8, true peak **-1.6 dBFS** (đạt -14 / <= -1 dBTP).
- events.json: đúng **một** `mo` ở **26.98s**, trong gap nhịp 6 -> 7 (VO nhịp 6 hết 26.86, nhịp 7 bắt đầu 27.16); khớp LICENSES.md và storyboard.
- Nhạc có lấn lời không: không đo riêng được, cần tai.

## Nội dung
- **VO khớp script v2.2**: 14 nhịp trong vo.json trùng cột VO (chỉ bỏ ký hiệu markdown). Nhịp 7 là **"Trong hệ thống, một shard..."** (đúng bible §5; v2.2). Nhịp 15 `kind:outro` = "Follow kênh và ấn thích để không bỏ lỡ video mới!" nguyên văn outro.vi.txt (80.18-82.50). tts_text khác text duy nhất ở nhịp 8: "data skiu" cho "data skew" (cách đọc, không ảnh hưởng chữ hiện).
- **Phụ đề**: SRT cue 1-38 ghép lại = lời đọc 14 nhịp, đủ dấu "—", "…", ngoặc kép; cue 39 outro nguyên văn; cue 40 hai dòng disclaimer. Phụ đề cháy (khung đã xem) khớp SRT, <= 2 dòng, y ~1340-1460.
- **Chữ trên hình** khớp storyboard/script: "5 CUỐN SỔ / 1 người ngập việc", "LÀNG ĐÌNH SINH / 5.000+ người", "5 xóm → 5 sổ", nhãn xóm, "XÓM CHỢ: HÀNG TRĂM / đông gấp 10", "4 SỔ RẢNH / 1 sổ nghẹt", "ÔNG LÀNH ĐỔI CÁCH CHIA" + chuỗi tên chủ hộ -> quy tắc cố định -> số 1-5, "Giá: tra 'cả xóm Chợ' = lật cả 5 cuốn", HOT PARTITION / mảnh nóng, DATA SKEW / phân bố lệch, shard key (= partition key, tập 14) = tên xóm -> lệch, "theo danh sách giá trị (xóm → số)", "range partitioning = theo khoảng (A–E, F–K...)", "+ hỏi theo khoảng nhanh", "− cả hai đều dễ lệch", HASH PARTITIONING hash(key) → shard + "+ tải đều hơn" + "pseudo-code" + "− hỏi theo nhóm/khoảng phải hỏi mọi shard", MỘT KHOÁ QUÁ NÓNG / hộ bà Hai, KHÁC VỚI LÀNG, "hash(key) mod N → thêm shard, phần lớn khoá phải chuyển" (có nhãn pseudo-code), cartouche đỏ câu kết, "TẬP SAU / Ai cũng hỏi giá gạo". Không PII, không số liệu bịa; "5.000+", "gấp 10" là minh hoạ đã ghi trong script.
- **Khái niệm (sơ đồ)**: (a) List vs range vs hash tách thành ba nhãn riêng; danh sách giá trị vẽ nhãn xóm -> sổ, range vẽ dải khoá A–Z cắt khúc, một khúc đông; hash vẽ cối xay -> 5 ô; không gộp nhãn như lỗi v1. Không gây hiểu sai. (b) Nhịp 11: hộ bà Hai, chồng dòng đi qua một cối hash, cả chồng rơi vào đúng **một** ô, ô đó đỏ (khung 65); đúng nuance "cùng khoá -> cùng shard", không ngụ ý hash sai. Khung 63 nhiều ô trống còn lại giúp thấy rõ chênh lệch. (c) Nhịp 12: "hash(key) mod N" kèm "chỉ khi chia lấy dư", đúng fact-check (không nói sai về consistent hashing). (d) Nhịp 10 dùng "tải đều hơn" (không "luôn đều"). Đạt.
- **Mặt trước không xuyên mặt sau** quanh lật 26.8-27.3 và 73.0-73.5: không thấy chữ thừa (khung 27-28 chỉ mờ giấy).
- **Opinion**: câu kết nhịp 13 là cartouche đỏ + ấn, nhãn OPINION đúng thiết kế series; không có kinh nghiệm cá nhân.
- **Đuôi** (khung 82 và 81-85): giấy trắng + ấn + plaque "Làng Đình Sinh là làng hư cấu. / Giọng đọc được tạo bằng TTS." (disclaimer_fiction + disclaimer_tts) cùng phụ đề "Follow kênh và ấn thích để không bỏ lỡ video mới!" nguyên văn, giữ tới 85.0s. Đạt. Phụ đề và plaque không chồng.
- **Mô tả (publish)**: chưa có publish.md; storyboard có bản nháp mô tả. Cần QA lại khi publisher-prep tạo file (dòng làng hư cấu + TTS + nhãn AI FB/TikTok).
- **LICENSES.md**: đủ VCSL/VSCO CC0, mõ một lần ở 26.98s (khớp events.json), SFX tổng hợp, font OFL (Alfa Slab, Noto Serif, Noto Sans Mono), TTS Apache-2.0 + xác nhận 2026-10-26. Đạt.

## Safe zone / hook / nhấp nháy
- Plaque tiêu đề y >= ~255; phụ đề y 1340-1460 (< 1470); chữ trong biên 60/180px ở mọi khung đã xem. Chữ hiển thị >= ~44px; chữ mono mặt sau đọc được ở cỡ điện thoại.
- Hook 0-3s: tắt tiếng vẫn hiểu (plaque "5 CUỐN SỔ / 1 người ngập việc", ông Lành bị vây, bốn người ngồi quạt). Frame 0 đã đủ nội dung.
- Nhấp nháy: chỉ hai lần lật (26.8-27.3, 73.0-73.5) và các wash ~0.3-0.5s; không > 3 lần/giây.

## Lỗi
| # | Timestamp | Mô tả | Mức độ |
|---|---|---|---|
| 1 | ~3.2-3.5 (sau B1) | Khung gần trống (chỉ giấy, dải đất, phụ đề mờ) ~0.3s khi wash sang B2 ("Làng Đình..." chưa hiện). Hook vẫn rõ ở 0-3s; chỉ là quãng trống ngắn. | minor |
| 2 | ~74-75 (B12 -> B13) và ~70.5-71 (B12 mở) | Khung chuyển có phụ đề bị "ăn mòn"/nhiễu nét giữa chừng ("thêm shard là phần lớn khoá đổi chỗ" chữ vỡ trong ~0.3s) và có khung hầu như trống (~66-67s trên bảng 1fps, trước "KHÁC VỚI LÀNG"). Hiệu ứng wash chủ đích; nếu thấy khó chịu thì rút ngắn. | minor |
| 3 | SRT cue 39-40 | Hai cue cùng bắt đầu 01:20,180 (outro + disclaimer) chồng nhau; cue 36 hai dòng. Chỉ ảnh hưởng nếu dùng SRT làm phụ đề rời (như ds13 #4). | minor |
| 4 | storyboard.md | Tài liệu cũ chưa cập nhật: ghi script v2.1, nói vo.json "chưa có outro" (thực tế đã có nhịp 15), `sub_b7a` và mô tả nháp vẫn "Trong phần mềm" (VO/SRT/video đã "Trong hệ thống"), outro "tạm tính" 80.34-82.66 (thực 80.18-82.50). Video đúng; chỉ storyboard lỗi thời, và bản nháp mô tả publish cần sửa "Trong phần mềm" -> "Trong hệ thống" trước khi publisher-prep dùng. | minor |
| 5 | script.vi.md header | Ghi "Phiên bản: v2" trong khi lịch sử là v2.2. | minor |
| A | LICENSES.md | Ghi "nhạc nền ~86.0s", video 85.0s. Không ảnh hưởng. | info |
| B | publish.md | Chưa có (xem trên). | info |

## Cần người nghe tai trước khi đăng (QA không kiểm chắc được)
1. Phát âm thuật ngữ: "shard", "hot partition", "data skew" (tts_text "data skiu"), "shard key", "range/hash partitioning", "mod"; có đọc ổn định, không méo.
2. Câu dẫn nhịp 7 "Trong hệ thống" (27.16) sau tiếng mõ 26.98: đúng một tiếng mõ, không lấn lời; "Follow" (80.18) và tên "Làng Đình Sinh" nhịp 2.
3. Nhịp ngắt câu ở nhịp 4, 9 (dài 11.2s), 10, 11; lắp/lặp từ; nhạc có lấn lời.
4. Mốc con (quả nặng B11, mũi tên B12) so với tiếng thật chưa kiểm bằng tai; xem thử trong UI nền tảng.
