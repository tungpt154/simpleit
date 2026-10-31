# QA — 2026-018-ds18-ca-cho-ua-vao-kho

## Vòng 1 (2026-10-29) — Kết quả: PASSED (có điều kiện nghe tai)
**0 blocker, 0 major, 6 minor, 5 mục cần người nghe, 6 info.**
File kiểm: exports/2026-018-ds18-ca-cho-ua-vao-kho.vi.all.mp4, captions/ds18.vi.srt (51 cue), script.vi.md v2.1, storyboard.md, fact-check.md (passed, re-check + changelog 2026-10-29), research/sources.md (S1-S4), assets/audio/vo.vi/vo.json (15 nhịp; giống hệt video/vo.json), assets/LICENSES.md, exports/_build/events.json, series/dinh-sinh/{publish-notes.md,pronunciation.tsv,outro.vi.txt,cast.md,bible.md,outline.md}. Đã trích khung ffmpeg 1 khung/giây phủ 0-83s (11 tờ contact sheet, đọc từng ảnh), thêm khung riêng ở hook (0.3, 1.5, 1.9, 2.15), B5 (24.4), B6 (33.5), lật (38.5), teaser (76.0), đuôi 78-83, và cắt dải biên phải. QA không nghe được audio; dùng Whisper medium (faster-whisper) trên bản mix làm proxy, không thay cho tai.

## Kỹ thuật (ffprobe + ebur128)
- 1080x1920, H.264 yuv420p, AAC 48 kHz stereo, **24 fps** (ngoại lệ Lemo, như ds16), **83.000s** (30-90s đạt), 1992 frame (khớp storyboard). Đuôi im lặng thật sự từ 80.35s (VO outro hết 80.50s).
- Loudness **-14.1 LUFS**, LRA 2.1, true peak **-1.7 dBFS** (đạt -14 / <= -1 dBTP, không clip).
- events.json: đúng **một** sự kiện `mo` ở **36.66s** (nằm giữa `flip` 36.48 và các `slip/seal` 37.0-37.3; trong gap VO 36.54-36.84). Khớp LICENSES.md ("dùng đúng 1 lần ở 36.66s") và storyboard. `mix.py` có ghi chú dùng mõ một lần. Mõ vẽ nhỏ cạnh bảng xóm ở nhịp 2 chỉ là hình, âm là `block`/`tach` (tick gỗ), không phải `mo`. Đạt.
- Nhạc lấn lời: không đo riêng được, cần tai.
- Nhấp nháy: scene-detect (ngưỡng 0.25) không thấy cắt cứng nào; không có bước nhảy độ sáng > 25 giữa hai khung liền nhau. Chuyển cảnh là trượt/lật/wash 0.26-0.75s (lật 36.48 và 70.68). Không quá 3 lần/giây.

## Nội dung
- **VO khớp script v2.1**: so bằng mã, 14 nhịp trong vo.json khớp cột VO của script từng ký tự (bỏ "(tiếng mõ)" và markdown); `tts_text` = `text` ở mọi nhịp; nhịp 7 đúng "Trong hệ thống"; nhịp 15 = `outro.vi.txt` nguyên văn ("Follow kênh và ấn thích để không bỏ lỡ video mới!").
- **SRT**: 51 cue, ghép theo nhịp khớp vo.json. Cue 47 là câu kết hai dòng (khớp cartouche). Cue 50 (outro, từ 78.18) và cue 51 (disclaimer, 78.18-82.94) cùng bắt đầu, chồng nhau (xem lỗi 6). Phụ đề cháy <= 2 dòng ở mọi khung đã xem, y ~1310-1460.
- **Chữ trên hình so với script (cột on-screen + Visual)**, đã đọc ở mọi nhịp:
  - B1 "BẢNG VỪA XOÁ / cả chợ ùa vào kho"; B2 "LÀNG ĐÌNH SINH / 5.000 người / Giờ Thìn: xoá bảng"; B3 "CHỢ VẮNG / không sao"; B4 "200 NGƯỜI / 1 câu hỏi" + 5 bong bóng "Giá gạo?" (chữ này là bong bóng thoại của Visual nhịp 4, có trong script); B5 "5 XÓM / cùng một giờ"; B6 "1. Một người đi hỏi", "2. Chép trước, xoá sau", "3. Mỗi bảng lệch giờ", "cái giá: có người canh, có lúc phải đợi" (nguyên văn script nhịp 6); B7 "CACHE STAMPEDE / thundering herd"; B8 `expire`, "-> nhiều miss cùng lúc", "-> database quá tải"; B9 `request coalescing` + "nhiều yêu cầu -> 1 lần đi lấy"; B10 `refresh-ahead` + "làm mới trước hạn"; B11 "TTL + ngẫu nhiên / -> hết hạn rải rác"; B12 "KHÁC VỚI LÀNG" + "yêu cầu không tự xếp hàng — phải có cơ chế gom"; B13 cartouche đỏ nguyên văn câu kết; B14 "TẬP SAU / Mười bao gạo đi nửa đường"; đuôi plaque "Làng Đình Sinh là làng hư cấu. / Giọng đọc được tạo bằng TTS."
  - Nhãn lấy từ phần Visual, không phải cột on-screen: "Giá gạo?" (Visual nhịp 4), "làm mới" / "hết hạn" (Visual nhịp 10: "vạch 'làm mới' nằm trước vạch 'hết hạn'"), "Cache"/"Database" (Visual nhịp 7: ô "Cache", ô "Database"). Đều là nhãn hình của đúng khẳng định đã verified (fact-check #3-#7); **không có khẳng định hay ý kỹ thuật mới**. Không số liệu nào ngoài 5.000, 200, 5 xóm, 1 (cả bốn đều ASSUMPTION trong script) và không tên sản phẩm/pattern ngoài danh sách thuật ngữ của script. Không có `single-flight`, `LRU`, `probabilistic early expiration`, `soft TTL`, không code `3600 + rand()` (đúng yêu cầu fact-check). Đạt, đối chiếu S1-S4 trong sources.md.
  - Thuật ngữ trên hình: "TTL + ngẫu nhiên" là mô tả ý (script ghi rõ không phải cú pháp); "TTL jitter" chỉ xuất hiện trong lời đọc và phụ đề (khớp script, không có plaque tên này; fact-check ghi chú cho phép).
- **Kỹ thuật các nhịp trọng tâm**:
  - B7: Cache (ô bảng giá) rỗng "-----" có khung đỏ, 5 mũi tên đi qua tới Database. Đúng ý "bảng trống, mọi yêu cầu đổ về nguồn". Một chi tiết nhỏ: ô Cache còn vẽ icon bảng 4 vạch cạnh chữ "-----" (xem info G).
  - B8: mục trong Cache mờ rồi mất (`expire`), nhiều mũi tên miss, Database đỏ, thêm hàng yêu cầu ("Nguồn chậm đi, yêu cầu lại dồn thêm"). Đúng S1. Không số.
  - B9: phễu gom 5 yêu cầu thành MỘT mũi tên đỏ tới Database; ba chấm "chờ" trên các bong bóng; mũi tên nét đứt kết quả quay lại. Đúng S2 (một yêu cầu đang chờ, các yêu cầu khác chờ kết quả).
  - B10: vạch "làm mới" nằm TRƯỚC "hết hạn", mũi tên đỏ làm mới Cache; Cache vẫn giữ 4 vạch trong lúc làm mới (khớp S4: người đọc vẫn nhận giá trị hiện có). Đạt.
  - B11: năm khoá cùng hết hạn một chỗ rồi mỗi khoá được CỘNG thêm đoạn đỏ ngẫu nhiên (chỉ cộng, không trừ; khớp S3 và ghi chú fact-check). Phạm vi "các mục" (nhiều khoá), không hứa chữa khoá đơn. Đạt.
  - B12: năm mũi tên giống nhau song song, phễu được lắp vào, một mũi tên đỏ tới Database. Vế làng "được dặn là biết đứng đợi" khớp bản v2 (không còn mâu thuẫn nhịp 4-5). Đạt.
  - Ánh xạ ba lệ (B6): ô 1 một người vào kho + bốn người ngồi đợi + đồng hồ cát; ô 2 viết dòng giá mới (5 vạch) rồi gạch dòng cũ; ô 3 năm bảng xoá lệch nhau. Khớp ghi chú fact-check (⚠ ánh xạ). Ghi chú N1 (fact-check re-check): hình "bốc thăm" không có, ô 3 chỉ là năm bảng xoá lệch. Script v2.1 đã sửa ghi chú tương ứng; không còn lỗi.
- **Cụ Bá ở nhịp 6 (câu hỏi 2)**: hợp lệ. Script nhịp 6 ghi "Cụ Bá ra ba lệ" (VO) và outline #18 tập này; cast.md: cụ Bá = trưởng làng, khăn xếp đen, râu bạc dài, áo dài chàm viền vàng, code `cuBa`; trên hình có khăn xếp đen, râu bạc, áo teal có sọc vàng đúng mô tả. Chỉ một nhân vật cụ Bá, không nhầm với `giuSoBa`. Nhỏ: bảng nhân vật trong bible §4 liệt kê cụ Bá xuất hiện ở tập 1, 12, 27-28, 30 (không liệt kê 18); đây là chỗ bảng bible chưa cập nhật chứ không phải lỗi của video (info F). Cụ Bá chỉ nói qua lời người kể; không thoại riêng. Không có Cam (đúng storyboard).
- **Nhãn opinion/experience**: câu kết nhịp 13 là OPINION theo thiết kế series (cartouche đỏ + ấn đóng 73.9s). Không có EXPERIENCE. Chuyện làng là hư cấu; số 5.000/200 là minh hoạ.
- **Mặt trước không xuyên mặt sau**: ở 37.0-38.4 chỉ có hình mờ ~8% (cụ Bá, bảng) trên nền mặt sau, không còn chữ đọc được; chữ mặt trước tắt trước 37s. Đạt.
- **Đuôi**: 78.2-83.0 giấy trắng + ấn + plaque "Làng Đình Sinh là làng hư cấu. / Giọng đọc được tạo bằng TTS." hiện **cùng lúc** với phụ đề outro nguyên văn "Follow kênh và ấn thích để không bỏ lỡ video mới!" (khung 78.2 và 79.2 đã thấy cả hai); sau ~80.5 chỉ còn plaque tới hết (81-83). Không chồng chữ. Đạt.
- **Mô tả (publish)**: **chưa có publish.md** (đúng theo yêu cầu không tạo). Bản nháp trong storyboard.md ghi "chân mô tả bắt buộc theo publish-notes.md" nhưng không ghi sẵn nguyên văn hai dòng; QA kiểm lại khi publisher-prep tạo file (cần dòng "làng hư cấu", dòng TTS, bật khai báo AI trên Facebook, TikTok bật nhãn AI-generated).
- **License**: LICENSES.md đủ (VCSL/VSCO CC0, mõ 36.66 một lần, SFX tổng hợp, font OFL, TTS Apache-2.0 + xác nhận người dùng). Khớp events.json. Tiêu đề file sai tên tập (xem lỗi 5).

## Đối chiếu nhận dạng giọng (Whisper medium, bản mix; không thay cho tai)
Mốc ASR khớp mốc vo.json (±0.3s). Nhiều chỗ ASR nhiễu giống các tập trước.
| Thuật ngữ / điểm | Kết quả ASR | Nhận định |
|---|---|---|
| "cache stampede" nhịp 7 (~38-39s) | "castanpite" | ASR nhiễu rõ. pronunciation.tsv ghi `ok` (nhận dạng đúng ở lần thử trước) nhưng bản mix này nghe lệch. **Cần tai.** |
| "thundering herd" nhịp 7 | "thundering herd" đúng | ok |
| "request coalescing" nhịp 9 (~47-49s) | "request coalescing" đúng | ok; vẫn cần tai vì đây là thuật ngữ khó |
| "refresh-ahead" nhịp 10 (~56s) | "refresh ahead" đúng | ok |
| "TTL jitter" nhịp 11 (~60s) | "tê tê lời trí tở" | ASR nhiễu rõ (pronunciation.tsv ghi `ok`, nhận dạng đúng). **Cần tai**: nghe có ra "ti-ti-eo / ji-tờ" hay không. |
| "miss" nhịp 8 | "miss" đúng | ok |
| "expire/cache" | không có trong VO (chỉ trên hình) | n/a |
| "Làng Đình Sinh" nhịp 2 | "tặng đình sinh" | ASR nhiễu; các tập trước đúng. Cần tai (nhanh). |
| "giờ Thìn" nhịp 2, 4 | "giờ thỉn" | ASR nhiễu; cần tai (dấu sắc/huyền: "Thìn"). |
| "Cụ Bá ra ba lệ" nhịp 6 (24.94-25.8s) | ASR bỏ câu | Quãng 24.9-25.9 có VO (vo.json nhịp 6 bắt đầu 24.94); ASR bỏ qua, không phải lỗi âm thanh chắc chắn. Cần tai. |
| "Chép giá mới lên trước" nhịp 6 | "Chép giam mới" | nhiễu ASR; cần tai |
| "làm mới trước khi hết hạn" nhịp 10 | ASR bỏ "làm" ("mới trước khi hết hạn") | nhiễu ASR; cần tai |
| "ngẫu nhiên" nhịp 11 | "ngấu nhiên" | nhiễu ASR |
| "mười bao gạo" nhịp 14 | "với bao gạo" | nhiễu ASR (số quan trọng cho tập 19); cần tai |
| "Nhưng rồi…" nhịp 14 | "Đứng rồi" | nhiễu ASR |
| "việc gom" nhịp 12 | "việc con" | nhiễu ASR; cần tai (nghĩa quan trọng) |
| "Follow" outro | "Follow kênh và ấn thích để không bỏ lỡ video mới" đúng | ok |

## Safe zone / hook / nhấp nháy
- Tiêu đề/plaque y ~260-400, phụ đề y ~1310-1460 (<= 1470), cartouche câu kết y ~1085-1310, plaque đuôi y ~955-1120. Chữ mặt sau (Cache/Database mono, chip) đo ~44px; không có chữ tràn/đè ở khung nào đã xem.
- Biên phải (x <= 900): chữ và hình mặt sau lớn nhất đo ~850-890 (chip B8 ~850, đường B11 ~850-890, khung tiêu đề mặt sau kết thúc ~x 900-905 ở B7-B9, là khung chứ không phải chữ). Mặt trước: vòng X bao gạo B5 ~850; "Giá gạo?" hook-B4 trong x < 800; **sừng con bò ở teaser 74.9-77.6 đo ~905** (vượt 900 vài px; chỉ là nét sừng, xem lỗi 3).
- Hook 0-3s: tắt tiếng vẫn hiểu. Plaque "BẢNG VỪA XOÁ / cả chợ ùa vào kho", chú Tào ở cửa kho, khăn xoá bảng (0.1-0.9), 5-6 người chạy về kho (1.25-2.1). Khung 0.0-0.3 đã có plaque + hình ngay. Đạt.
- Teaser (74.9-77.6): hai mái xóm xa nhau, xe bò chở 4 -> 10 bao, vòng đỏ quanh đống bao, plaque "TẬP SAU / Mười bao gạo đi nửa đường". Đọc được, xem lỗi 3 về hình con bò và vòng đỏ.
- Màu: vàng chỉ dải đất hẹp + áo chú Tào/nón dân; mặt sau chàm/teal + một điểm đỏ mỗi thời điểm (khung Cache, Database, mũi tên đỏ, đoạn đỏ jitter, cartouche câu kết). Không vàng phủ khắp.
- Khung trống: các khung gần trống chỉ là wash 0.26-0.6s (2.0-2.5, 9.1-9.4, 52.9-53.3, 62.5-62.9), nhịp 6 đầu (24.94-26.2) chỉ có cụ Bá + phụ đề ~1.2s (khớp VO "Cụ Bá ra ba lệ."). Mặt sau B7-B12 dùng nửa trái + chip phải, không có khung hoàn toàn trống > 1s (xem lỗi 4 về B12).

## Lỗi
| # | Timestamp | Mô tả | Mức độ |
|---|---|---|---|
| 1 | 24.2-24.6 (B5) | Biểu tượng "bao gạo gạch chéo" ở bên phải kho là hình tròn có dấu X (~x 800-850, y ~700); nhìn nhỏ như ký hiệu "cấm" hơn là bao gạo; người xem tắt tiếng khó hiểu "gạo không xuất được". VO "Kho ngập người, gạo không xuất được" vẫn nói rõ nên không sai nghĩa. Đề xuất: to hơn, có hình bao gạo rõ cạnh X, hoặc đặt cạnh chú Tào. | minor |
| 2 | 2.5-9.1 (B2) và 19.9-24.6 (B5) | Bảng xóm và mõ nhỏ ở nhịp 2 và năm bảng ở nhịp 5 rất nhỏ (~60-90px mỗi bảng), mõ nhỏ khó nhận ra là mõ; bảng nhịp 5 trống nên nhìn như năm ô vuông. Đọc được nhờ cartouche + VO. Đề xuất: phóng to bảng/gán nhãn hoặc dịch xuống thấp hơn. | minor |
| 3 | 74.9-77.6 (B14 teaser) | Con bò vẽ khối đen với hai "sừng" nhìn giống con bọ/dê hơn bò; vòng đỏ quanh đống bao hơi lệch lên trên và sang trái đống bao (vòng bao cả một phần xe); sừng chạm x ~905 (biên phải an toàn x <= 900, vượt vài px, vô hại vì không phải chữ). Đề xuất: sừng bò rõ hơn và/hoặc dịch xe sang trái ~30px, vòng đỏ căn giữa đống bao. | minor |
| 4 | 62.7-65.0 (B12) | 2.3s đầu của B12 (VO "Khác với làng ở chỗ: dân làng còn nhìn thấy đám đông, được dặn là biết đứng đợi") chỉ có tiêu đề "KHÁC VỚI LÀNG", năm bong bóng nhỏ ở góc trái và phụ đề; Database chỉ hiện ở ~65s, chip chữ chính ở ~66s. Nửa phải mặt sau (x > ~480) trống phần lớn B7-B12 (mặt sau chủ yếu dùng nửa trái, chip bên phải nhỏ). Không có khung hoàn toàn trống > 1s nhưng bố cục lệch trái, người xem tắt tiếng chờ lâu mới có nghĩa. Đề xuất: đưa Database và mũi tên vào sớm hơn ~1s hoặc đặt chip "yêu cầu không tự xếp hàng" lên sớm hơn. | minor |
| 5 | assets/LICENSES.md dòng 1 | Tiêu đề ghi nhầm tên tập: "2026-016-ds18-ai-cung-hoi-gia-gao" (trộn id ds16 với ds18); nội dung bảng đúng cho ds18. Đề xuất: sửa thành "2026-018-ds18-ca-cho-ua-vao-kho". | minor |
| 6 | SRT cue 50-51 | Cue outro (78.18-80.5) và cue disclaimer (78.18-82.94) cùng bắt đầu, chồng nhau; chỉ ảnh hưởng nếu dùng SRT làm phụ đề rời. Một số cue đọc nhanh: cue 1 (hook 2.3s cho 38 ký tự) và vài cue mẩu ngắn theo nhịp VO, chấp nhận. Giữ như ds13/ds16, ghi chú. | minor |
| A | script.vi.md dòng 53-54 | Hai dòng lịch sử đều ghi "v2.1": "v2.1 (2026-10-26, lead)" và "v2.1 (2026-10-29)". Hai thay đổi khác nhau cùng một số phiên bản; nên đánh số lại (v2.1/v2.2) hoặc gộp. Theo yêu cầu: chỉ báo, không sửa. | info |
| B | B6 / bảng giá | Storyboard ghi: giá = vạch + bát cơm, không dùng bao gạo nhỏ làm biểu tượng (bài học ds16). Không phải lỗi. | info |
| C | B7-B12 | `Cache` có hai biểu tượng cùng lúc (icon bảng + "-----"), đọc là "bảng trống". Nếu muốn nhất quán hơn: ở B7 chỉ giữ ô gạch. Cosmetic. | info |
| D | publish.md | Chưa có (không tạo theo yêu cầu); QA kiểm lại sau. | info |
| E | Số liệu | 5.000, 200, 5 xóm, giờ Thìn đều minh hoạ (ASSUMPTION) và không có số nào khác trên hình. | info |
| F | bible §4 | Bảng "xuất hiện" của cụ Bá chưa có tập 18; cân nhắc cập nhật bảng bible/cast (không phải lỗi video). | info |
| G | Hook | Khung 0.0-0.3 đã đủ plaque và hình; không có khung đen. | info |

## Cần người nghe tai trước khi đăng (QA không kiểm chắc được)
1. **"cache stampede"** (nhịp 7, ~38-39s): ASR "castanpite"; nghe có ra "cát-stam-pít" nhận ra được không. Nếu lạc, tạo lại nhịp 7 (major).
2. **"TTL jitter"** (nhịp 11, ~60s): ASR "tê tê lời trí tở"; nghe có ra "ti-ti-eo ji-tờ" không.
3. **"request coalescing"** (nhịp 9, ~47-49s), **"refresh-ahead"** (nhịp 10, ~56s), **"thundering herd"** (~39.5s): ASR đúng nhưng đây là thuật ngữ khó, cần tai xác nhận độ rõ.
4. "giờ Thìn" (nhịp 2, 4), "Làng Đình Sinh" (nhịp 2), "Cụ Bá ra ba lệ" (24.94-25.8s, ASR bỏ câu), "việc gom" (nhịp 12), "mười bao gạo" (nhịp 14, ASR "với bao gạo"), nhịp ngắt tự nhiên ở các chỗ "—", "..." và dấu hai chấm (nhịp 4, 6, 7, 9, 10, 11, 12), nhạc có lấn lời, tiếng mõ đúng một lần.
5. Mốc con hình/phụ đề căn bằng silencedetect, chưa kiểm bằng tai: B6 (ba lệ), B8 (expire -> miss), B9 (phễu), B11 (jitter). Xem thử trong khung UI TikTok/Reels/Shorts.
