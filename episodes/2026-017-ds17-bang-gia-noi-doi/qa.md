# QA — 2026-017-ds17-bang-gia-noi-doi

## Vòng 1 (2026-10-29) — Kết quả: PASSED (có điều kiện nghe tai)
**0 blocker, 0 major, 4 minor, 5 mục cần người nghe, 4 info.**
File kiểm: exports/2026-017-ds17-bang-gia-noi-doi.vi.all.mp4, captions/ds17.vi.srt (42 cue), script.vi.md v2.1, storyboard.md, fact-check.md (passed, re-check v2 + changelog v2.1), research/sources.md, assets/audio/vo.vi/vo.json (15 nhịp), assets/LICENSES.md, exports/_build/events.json, series/dinh-sinh/{bible,cast,publish-notes,pronunciation.tsv,outro.vi.txt}. Đã trích 65 khung (ffmpeg, đọc từng ảnh 540px) phủ B1-B14 + lật hai chiều + wash + đuôi (kể cả 77.4 và 77.7). QA không nghe được audio; dùng Whisper medium (faster-whisper) trên bản mix làm proxy, không thay cho tai.

## Kỹ thuật (ffprobe + ebur128)
- 1080x1920, H.264 yuv420p, AAC 48 kHz stereo, **24 fps** (ngoại lệ Lemo, docs/04), **82.208s** (30-90s đạt), 1973 frame (khớp storyboard).
- Loudness **-14.0 LUFS**, LRA 2.0, true peak **-1.6 dBFS** (đạt -14 / <= -1 dBTP, không clip).
- events.json: đúng **một** `mo` ở **33.62s** (khớp LICENSES.md, storyboard; trong gap lật 33.50-33.80). Không dùng mõ chỗ khác (lật về 70.76 chỉ có `flip`).
- Nhạc lấn lời: không đo được riêng, cần tai.

## Nội dung
- **VO khớp script v2.1 từng ký tự**: so bằng mã, 14/14 nhịp trong vo.json = cột VO của script (bỏ "(tiếng mõ)" và markdown); `tts_text` = `text` ở mọi nhịp; nhịp 7 đúng "Trong hệ thống"; nhịp 15 = outro.vi.txt nguyên văn "Follow kênh và ấn thích để không bỏ lỡ video mới!".
- **SRT**: ghép cue theo nhịp = text vo.json, 15/15 nhịp khớp. Cue 39 (nhịp 13) hai dòng đúng nguyên văn; cue 41 outro nguyên văn; cue 42 disclaimer. Phụ đề cháy <= 2 dòng, y ~1306-1468 ở mọi khung; nhịp 13 thay bằng cartouche đỏ cùng nguyên văn.
- **Chữ trên hình khớp script/storyboard, không thêm khẳng định**: "BÁN ĐÚNG GIÁ BẢNG / vẫn lỗ", "LÀNG ĐÌNH SINH / 5.000 người", "GIÁ ÍT ĐỔI / bảng gần như luôn đúng", "Kho: giá mới", "Bảng: giá cũ", "KHO TÍNH GIÁ MỚI / bà bán giá cũ", "1. Xoá theo giờ", "2. Kho đổi → xoá ngay", "chép giờ Thìn", "cái giá: chạy nhiều hơn", "CACHE INVALIDATION", Cache/Database, "stale data / = dữ liệu cũ", "TTL", ngắn/dài, `invalidate on write`, `write-through`, "KHÁC VỚI LÀNG" + chip "sửa kho trước, xoá cache sau", cartouche câu kết, "TẬP SAU / Bảng vừa xoá, cả chợ ùa vào kho". Số duy nhất: 5.000 (minh hoạ, đã gắn ASSUMPTION). Không PII, không tên sản phẩm.
- **(1) Thẻ trích dẫn B8 (đối chiếu S4 + fact-check #5)**: câu tiếng Anh "There are only two hard things in Computer Science: cache invalidation and naming things." khớp S4 từng ký tự; dòng gán tên là "— thường được cho là của Phil Karlton" (có "thường được cho là", đúng khuyến nghị fact-check); nguồn "Nguồn: Martin Fowler, TwoHardThings" khớp S4. VO cũng nói "thường được cho là của Phil Karlton". Không gọi là định luật/nghiên cứu. Đạt.
- **Kỹ thuật các nhịp trọng tâm** (đối chiếu S1/S2 + fact-check #4-#11):
  - B7: Cache (bảng 4 vạch cũ) và Database (kho, 7 vạch), mũi tên nét đứt Database -> Cache, ✗ đỏ trên dòng cũ. Đúng.
  - B9: "stale data = dữ liệu cũ", dòng ngả vàng trong Cache, mũi tên "trả ra" sang phải, vòng đỏ. Đúng ("cũ mà vẫn được trả ra").
  - B10 TTL: đồng hồ cát cạn, dòng Cache thành nét đứt (hết hạn), thanh trượt ngắn (nhiều mũi tên vào kho) / dài (bảng vàng cũ). Không có con số TTL. Đúng S1/S2.
  - B11: (a) ghi Database (4 -> 7 vạch) rồi xoá ✗ ở Cache = invalidate on write (lần đọc sau mới nạp lại, không vẽ cache tự cập nhật); (b) mũi tên ghi đỏ tách đôi vào Cache và Database cùng 7 vạch + đồng hồ cát = write-through, "tươi ngay, ghi chậm hơn". Đúng S2; phân biệt rõ hai cách.
  - B12: chip đúng thứ tự "sửa kho trước, xoá cache sau"; thứ tự sai: xoá Cache -> Database còn cũ -> dòng cũ chép ngược lên Cache -> Database 7 vạch, dòng Cache cũ bị gạch đỏ. Đúng ghi chú S1.
  - B13: câu kết trong cartouche đỏ + ấn, đúng S2 (nơi lưu gốc là nguồn sự thật).
- **Nhãn opinion/experience**: câu kết nhịp 13 là OPINION theo thiết kế series (cartouche đỏ + ấn). Không có EXPERIENCE; chuyện làng là hư cấu (đuôi ghi rõ).
- **(2) Cam ở B6 và B13**: bible §3 cột "Xuất hiện chính" ghi Cam "1-8" là các tập xuất hiện chính, không phải rào chặn; cast.md không giới hạn tập, chỉ cố định dấu hiệu nhận biết (khăn đỏ, dáng chạy, túi vải). Hình B6/B13: bé trai khăn đỏ, túi vải, dáng chạy = đúng cast. Storyboard ds09-ds16 đều có dùng Cam (ds15, ds16 vẫn nhắc), nên đã có tiền lệ. Vai "chạy ra cổng chợ" hợp với "người đưa tin". **Hợp lệ**, không là lỗi; ghi info #A để người quyết định có muốn cập nhật cột "Xuất hiện chính" trong bible hay không (QA không sửa).
- **(3) Màu**: vàng ở mặt trước chỉ là dải đất hẹp + áo chú Tào + nón dân; mặt sau không vàng trừ mảng nhỏ (~80x60px ở khung 540, tức ~160x120px ở 1080) dưới số "ngả vàng" B9 (43.5-47) và bảng "dài" B10 (52-53). Không phủ rộng. Đỏ ở mặt sau: mỗi thời điểm một điểm (✗ B7, vòng B9, mũi tên ghi B11 write-through, gạch đỏ B12); riêng B11 lúc 55-58 ✗ đỏ rồi đổi ✗ mực khi đã sang sơ đồ (b). Tay áo đỏ (B14, 75.4-76.2) và mũi tên đỏ (76.5) cùng mặt trước, không cùng lúc; là điểm nhấn của teaser, chấp nhận.
- **Mặt trước không xuyên mặt sau**: khung 34.2 (ghost B6 mờ) chỉ là hình mờ (bảng 4 vạch, gà, kho, người), không chữ nào của B6; plaque "CACHE INVALIDATION" đã là mặt sau. Khung 71.0 (lật về) và 70.7 (B12 đang tan, ô Database méo/mờ do wash) không có chữ rơi sót. Đạt (bài học ds11).
- **(6) Đuôi**: 77.4: ấn + subtitle outro đang vẽ (plaque disclaimer chưa hiện); **77.7 trở đi**: plaque 2 dòng "Làng Đình Sinh là làng hư cấu. / Giọng đọc được tạo bằng TTS." hiện cùng lúc phụ đề "Follow kênh và ấn thích để không bỏ lỡ video mới!" (nguyên văn); sau ~79.6 plaque giữ tới hết (82.21). Đạt; lệch 0.3-0.4s giữa lúc phụ đề outro và plaque (xem lỗi #4 ở info).
- **Mô tả (publish)**: **chưa có publish.md**. Bản nháp trong storyboard có đủ dòng "làng hư cấu" + TTS đúng publish-notes. QA kiểm lại khi publisher-prep tạo file.
- **License**: LICENSES.md đủ (VCSL/VSCO CC0, mõ 33.62 một lần, SFX tổng hợp, font OFL gồm Noto Sans Mono, TTS Apache-2.0 + xác nhận người dùng). Khớp events.json.
- **(7) N1 (fact-check re-check)**: script.vi.md dòng 48 vẫn còn "'Hàng nghìn việc cùng lúc' là cách nói gọn…" trong "Ghi chú cho fact-checker" trong khi VO đã là "rất nhiều việc". **Vẫn chưa sửa** (xác nhận bằng grep). Chỉ nằm trong ghi chú, **không lên video, không ảnh hưởng gate QA**; đề xuất scriptwriter đổi thành "'Rất nhiều việc cùng lúc'…" (QA không sửa).

## Đối chiếu nhận dạng giọng (Whisper medium, bản mix; không thay cho tai)
| Thuật ngữ / điểm | Kết quả ASR | Nhận định |
|---|---|---|
| "Trong hệ thống" nhịp 7 (~33.8) | "Không vệ thống" | Cụm cố định của series, vừa đổi ở v2.1 (trước là "Trong phần mềm"). Có thể nhiễu ASR (mõ ngay trước), nhưng **cần tai**: nghe nhầm sẽ mất ý. |
| "Phil Karlton" nhịp 8 (~40.5) | "Phil Cardon" | pronunciation.tsv "Karlton" mới ghi ok, chưa ear-ok. **Cần tai** (tên người thật). |
| "Khác với làng" nhịp 12 (~63.5) | "Cao với làng" | Storyboard đã nêu. **Cần tai.** |
| "Ngắn quá" nhịp 10 (~50.3) | "Nắn quá" | Có thể nhiễu; nếu nghe thành "nắn" sai nghĩa. **Cần tai.** |
| cache / cache invalidation / stale data / TTL / invalidate on write / write-through | đúng ở mọi chỗ | ok (ear-ok chưa có, nhưng ASR bắt đúng) |
| "bản sao" nhịp 7 | "bảng sao" | Giống ds16, có thể nhiễu; cần tai (nhẹ). |
| "Follow" outro, "Làng Đình Sinh" nhịp 2 | "Follow" đúng; "Làng Đình Sinh" bị dính nhịp 1 nên "tăng đỉnh sinh" (ASR gộp nhịp 1-2) | Nhịp 2 đọc tách riêng; xác nhận bằng tai. |
| Nhiễu khác ("thang", "gạo sổ", "cổng sổ", "Bảng bàn ra", "sau bảng", "chợ đồng nhất", "xóa") | nhiễu ASR giống các tập trước | không tính lỗi |

## Safe zone / hook / nhấp nháy
- Tiêu đề plaque y >= ~260; phụ đề y ~1306-1468 (<= 1470); cartouche câu kết y ~1138-1310; plaque đuôi y ~950-1120. Chữ mặt sau mono/serif ~44px (nhãn Cache/Database, chip). Không chữ tràn/đè ở khung nào đã xem. Mép phải: hộp Database B11 chạm x ~900 (đúng biên, xem lỗi #3).
- Hook 0-3s: tắt tiếng vẫn hiểu (plaque "BÁN ĐÚNG GIÁ BẢNG / vẫn lỗ", bà Hai với chồng xu, mũi tên đỏ xuống ở 1.9, bảng giá sau lưng). Khung 0.05s chỉ có nét (theo thiết kế). Hook được nội dung chứng minh ở B4-B5.
- Teaser (74.4-76.7): kho to, bảng ngoài cổng, tay + giẻ xoá bảng (tay áo đỏ), 7 người quay về kho, mũi tên đỏ, plaque "TẬP SAU / Bảng vừa xoá, cả chợ ùa vào kho" đúng script. Đạt.
- Nhấp nháy: chỉ hai lần lật (33.44-33.94, 70.76-71.26) và các wash/trượt 0.26-0.6s; không > 3 lần/giây.

## Lỗi
| # | Timestamp | Mô tả | Mức độ |
|---|---|---|---|
| 1 | 12.0-13.4 (B4 đầu), 23.5-24.6 (B6 đầu) | Khung gần trống: B4 chỉ có mặt trời + hai khung trống + kho nhỏ (VO "Rồi giá đổi trong một buổi sáng"); B6 (24.0) chỉ có khung "1. Xoá theo giờ" rỗng + phụ đề trong ~1s trong lúc VO nói "Làng bàn ra hai cách". Tắt tiếng mất ngữ cảnh ngắn. Đề xuất: cho gà/kho vào sớm hơn ~0.4s. | minor |
| 2 | 63.5-65.0 (B12 đầu) | ~1.5s đầu mặt sau B12 chỉ có plaque "KHÁC VỚI LÀNG" + phụ đề (64.0), sơ đồ Cache/Database vào ~65. Storyboard hứa "không khung trống > 1s ở mặt sau". Đề xuất: sơ đồ vào sớm hơn (~63.8). | minor |
| 3 | 55.0-62.5 (B11) | Hộp Database sơ đồ (a)/(b) và nhãn "Database" nằm tới x ~900 (biên an toàn phải 180px = x > 900 là vùng UI); chạm biên, mũi tên "ghi" trên Database ở x ~880. Chưa bị che chắc chắn nhưng có thể sát nút UI. Đề xuất: dịch cụm sơ đồ sang trái ~40px. Xem thử trong khung UI. | minor |
| 4 | 77.30-77.7 (đuôi) | Phụ đề outro bắt đầu vẽ ở 77.3 (khung 77.4 chỉ có ấn + phụ đề đang hiện) còn plaque disclaimer hiện sau ~0.3-0.4s. Storyboard ghi "hiện cùng lúc"; chênh nhỏ, không ảnh hưởng người xem. | minor |
| A | B6/B13 | Cam (bible cột "Xuất hiện chính" ghi 1-8) dùng làm người chạy; hợp lệ theo cast.md (xem trên). Người quyết định cập nhật bible nếu muốn. | info |
| B | SRT cue 41-42 | Cue outro (77.30-79.72) và cue disclaimer (77.30-82.15) cùng bắt đầu, chồng nhau; chỉ ảnh hưởng nếu dùng SRT làm phụ đề rời. Giữ như ds13/ds16. | info |
| C | script.vi.md dòng 48 | N1: "Hàng nghìn việc cùng lúc" trong ghi chú cũ chưa sửa (không lên video). | info |
| D | publish.md | Chưa có; cần dòng TTS + "làng hư cấu" + nhãn AI, QA kiểm lại sau. | info |

## Cần người nghe tai trước khi đăng (QA không kiểm chắc được)
1. **"Trong hệ thống"** nhịp 7 (~33.8s; ASR "Không vệ thống"): ngay sau tiếng mõ 33.62, có nghe rõ "Trong hệ thống" không. Nếu lạc thì tạo lại nhịp 7 (major).
2. **"Phil Karlton"** nhịp 8 (~40.5s; ASR "Phil Cardon"): phát âm tên đủ nhận ra "Kar-l-ton"? Nếu không, cập nhật pronunciation.tsv và tạo lại nhịp 8.
3. **"Khác với làng"** nhịp 12 (~63.5s; ASR "Cao với làng") và **"ngắn quá"** nhịp 10 (~50.3s; ASR "nắn quá"), "bản sao" nhịp 7 (ASR "bảng sao").
4. Ngắt nhịp ở các dấu "—" ("cache invalidation —", "trong cache —"), nhịp 6 (năm đoạn nối), nhịp 11 (dài, bốn ý), "Follow" ở 77.3, nhạc có lấn lời, mõ đúng một lần ở 33.62.
5. Mốc con của hình/phụ đề căn bằng silencedetect/align (chưa kiểm bằng tai): B6 (hai ô + chép giờ Thìn), B10 (đồng hồ cát cạn + thanh trượt), B11 (hai sơ đồ), B12 (thứ tự sai). Cộng xem thử trong khung UI TikTok/Reels/Shorts (lỗi #3).
