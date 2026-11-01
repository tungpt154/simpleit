# QA — 2026-030-ds30-dem-kho-chay

## Vòng 1 (2026-10-29) — Kết quả: PASSED (có điều kiện nghe tai)
**0 blocker, 0 major, 6 minor (#1-#6), 7 mục cần người nghe, 6 info (#7-#12) + 3 điểm để chủ series quyết (Q1-Q3).**
File kiểm: exports/2026-030-ds30-dem-kho-chay.vi.all.mp4, captions/ds30.vi.srt (45 cue), script.vi.md v2.1, storyboard.md, fact-check.md (passed, re-check v2 + changelog v2.1), research/sources.md (S1-S4), assets/audio/vo.vi/vo.json (15 nhịp + outro), exports/_build/events.json, assets/LICENSES.md, series/dinh-sinh/{outline,bible,publish-notes,pronunciation.tsv}.
Đã trích và NHÌN ~230 khung ffmpeg: lưới 1 khung/giây suốt 0-86s (22 tờ x 4 khung), cộng khung dày: hook 0-3.5 (0.25s), B6 mở 19.8-22 (0.25s), lật 1 (30.6-32.0, 0.1s), B9 mở 46-48.3, B12 mở 62-65.3 (0.25s), lật 2 (71.4-72.8, 0.1s), nhịp 14 nhìn lại mùa 75.7-78.3 (0.13s) và 78.3-79.6, teaser và đuôi (80-86). QA không nghe được audio; dùng Whisper medium (faster-whisper, venv TTS của dự án; phải đưa mảng float32 vào vì lỗi `av` của venv) làm proxy, không thay cho tai.

## Kỹ thuật (ffprobe + ebur128=peak=true)
- 1080x1920, H.264 yuv420p, AAC 48 kHz stereo, **24 fps** (ngoại lệ Lemo, docs/04), **87.000s**, 2088 frame (<= 90s, trong khung 30-90s). VO 84.72s (outro 82.40-84.72), hình giữ tới 87.0s.
- Loudness **-14.0 LUFS** (đạt), LRA 2.4 LU, **true peak thật -1.6 dBFS** (đo trên mp4; đạt <= -1 dBTP, không clip). Khớp số người dựng báo (-14.0 / -1.6).
- Im lặng (-45 dB / 0.4s): chỉ 84.57-87.00 (đuôi sau outro, theo thiết kế). Không quãng lặng nào khác.
- **Mõ**: `events.json` có đúng **một** `mo` ở **31.30s** (v=1), không event `log_drum` nào khác; khớp storyboard và LICENSES.md ("đúng 1 lần ở 31.30s"); rơi vào cửa sổ lật (31.17-31.46 có hai bước nhảy sáng).
- LICENSES.md dòng 1: "# Asset licenses — 2026-030-ds30-dem-kho-chay" đúng ID. VCSL + VSCO (CC0), mõ ghi "xấp xỉ", SFX tổng hợp, font OFL (Alfa Slab One, Noto Serif, Noto Sans Mono), TTS Apache-2.0 + xác nhận người dùng. Đạt. Một chỗ lệch chữ: dòng "Toàn bộ hình" ghi "tám khung nhìn lại mùa" trong khi video có **11** ô (#10).
- Nhạc lấn lời: không đo riêng được, cần tai.

## Nội dung
- **VO khớp script v2.1**: so bằng mã, 15/15 nhịp vo.json (`text`) khớp cột VO của script **từng ký tự** (đã bỏ "(tiếng mõ)", markdown). Nhịp 7 đúng "Trong hệ thống". `tts_text` = `text` trừ nhịp 10 (RPO -> "ar-pi-ô", RTO -> "ar-ti-ô", đúng pronunciation.tsv: ear-ok, người dùng chọn cách 3 ngày 2026-10-26). Nhịp outro = "Follow kênh và ấn thích để không bỏ lỡ video mới!".
- **SRT**: ghép cue theo nhịp = text vo.json cả 15 nhịp + outro nguyên văn; cue 45 là disclaimer 2 dòng. Chính tả thuật ngữ đúng (backup, disaster recovery, replica, RPO, RTO). Cue 40 (câu kết) hai dòng, có `\n` hợp lệ.
- **Chữ trên hình khớp script đã fact-check** (đã NHÌN khung): hook "HAI CUỐN SỔ KHO / cháy trong một đêm"; "LÀNG ĐÌNH SINH / 10.000 người" + thẻ "Sổ kho → Bản chép (gian đình, cạnh kho)"; "NGÀY THƯỜNG / có bản chép là yên tâm"; "ĐÊM ẤY / cháy cả hai"; "KHÔNG CÒN SỔ NÀO"; "BẢN SAO 10 NGÀY/LẦN" -> "MẤT TỐI ĐA 10 NGÀY / Mở lại trong 3 ngày" -> "MỖI MÙA / thử dựng lại"; mặt sau "BACKUP & DISASTER RECOVERY / sao lưu · khôi phục sau thảm hoạ"; "REPLICA ≠ Backup" + `replica`; `point-in-time backup` + `offsite`; "RPO / RTO" + "RPO = mất tối đa bao nhiêu" + "RTO = ngừng tối đa bao lâu"; "Test restore / thử mở lại" + `restore`; "KHÁC VỚI LÀNG" + "sao lưu gần như liên tục" + "hỏng/xoá → lùi về mốc cũ" + "khôi phục luôn tốn thời gian"; cartouche đỏ son câu kết; "HẾT MÙA 1 / 50 → 10.000 người"; "MÙA 2 / Làng bắt đầu buôn bán với các làng khác…"; plaque đuôi. Không chữ/số nào ngoài cột on-screen của script. Hai chỗ lược nhỏ: plaque B6 chỉ "Bản sao 10 ngày/lần" (script còn "→ cất ở làng bên", ý này nằm ở hình cầu + phụ đề) (#6); không có dấu ngoặc kép quanh câu kết (không ảnh hưởng).
- **Số trên hình**: 10.000, 50, 10 ngày, 3 ngày — toàn bộ có trong script, fact-check ghi ASSUMPTION (minh hoạ). Mặt sau **không có con số nào**; không S/ngưỡng RPO/RTO. Không tên sản phẩm (không AWS/S3/Postgres...) trên hình.
- **(1) Đối chiếu kỹ thuật với nguồn** (S1-S4, fact-check re-check v2; script không đổi nội dung kỹ thuật từ v2): backup & DR = sao lưu + khôi phục sau thảm hoạ [S2][S3]; replica ≠ backup: xoá nhầm/ghi nhầm lan sang replica, "thường trước khi kịp phát hiện" [S1][S3] — hình chạy đúng thứ tự: dòng bị xoá ở sổ chính (39), mũi tên + đồng hồ cát (đúng ý "chậm/replication lag"), replica cũng bị X (41-43), rồi **vòng lửa đỏ quanh cả hai** = "để cùng chỗ thì hỏng cùng lúc" [S1][S4]. Không hình/chữ nào ngụ ý replica thay được backup; nhãn `≠` rõ. Backup point-in-time + offsite ở xa (cầu, hòm bên kia, lửa chỉ ở phía làng) [S3][S4]. RPO = khoảng từ bản sao cuối tới lúc hỏng (ngoặc trái), RTO = từ lúc hỏng tới khi mở lại (ngoặc phải) [S2]; "sao lưu càng thưa, càng khó giữ RPO nhỏ" hiện bằng việc bản sao dời trái, ngoặc RPO dài ra [S3]. Test restore: hòm -> database -> dấu tick [S1][S3]. Nhịp 12: dải mốc dày, một mốc đỏ X, mũi tên lùi về mốc có dấu tick, đồng hồ cát [S3] — đúng "lùi về mốc trước lúc hỏng, khôi phục luôn tốn thời gian", không ngụ ý "mất 0".
  - **Độ dài khoảng RPO/RTO trên trục chỉ là hình**: hình không có đơn vị, không số, không vạch chia; chữ viết "RPO = mất tối đa bao nhiêu" (không nêu giá trị). Hai ngoặc dài xấp xỉ nhau nhưng không kèm chữ "bằng nhau"; khó bị đọc thành ngưỡng chuẩn. Đạt (info #11 về khả năng đọc "RPO ≈ RTO").
  - **"Replica không phải backup" đúng nghĩa như script**: VO/phụ đề "Bản chép chạy theo sổ chính là replica — không phải backup. Ghi nhầm, xoá nhầm, sớm muộn replica cũng chép theo, thường trước khi kịp phát hiện." Đúng, không khẳng định thêm. Đạt.
- **Liên tục với tập 9**: hình nói "sổ kho" của chú Tào (xuất nhập gạo) và bản chép ở gian đình (nhịp 5 chữ "kho còn bao nhiêu, ai đã nhận gạo"); không nhắc sổ nợ ông Lành. Đạt.
- **(4) Hook**: tắt tiếng vẫn hiểu. 0.25-0.5 plaque "HAI CUỐN SỔ KHO / cháy trong một đêm"; ~0.75 kho lương hiện, kính tròn đầu tiên (sổ) nối nét đứt với kho ~1.0; lửa trên kho ~1.0-1.25; gian đình hiện ~1.25, **kính tròn thứ hai nối nét đứt xuống gian đình ~1.75** (khung 1.5 kính thứ hai còn bán nguyệt); cả hai sổ trong kính bắt lửa ~2.3-2.75 (khung 2.5: sổ trái cháy, phải sắp cháy; 3.0 cả hai cháy). Khớp VO "hai cuốn sổ kho… cả hai cháy trong một đêm" (0.14-3.10). Khung 0.0 là trời đêm + viền vẽ dở (theo thiết kế). Đạt. Nội dung chứng minh hook ở nhịp 4-8 (không clickbait).
- **Hai lần lật**: lật 1 (30.7-31.2): mặt trước co lại thành dải mảnh trên nền olive ~0.4s, mõ 31.30 ngay sau, mặt sau lên dần (ghost của cảnh trước còn mờ tới ~31.7) — không chữ mặt trước xuyên sang mặt sau ở khung rõ (chỉ ghost mờ cross-fade). Lật 2 (71.6-72.0): mặt sau co, nền olive, mặt trước kho dựng lại hiện ~72.3 — sạch, không xuyên chữ. Plaque "BACKUP & DISASTER RECOVERY" lên rõ từ ~32.0 (VO nhịp 7 bắt đầu 31.48; ~0.5s đầu chỉ có phụ đề, #5).
- **Câu kết B13** (72.0-74.68): cartouche đỏ son 2 dòng, "Bản sao chưa từng được thử mở lại" -> "chỉ là một niềm hy vọng.", ấn đỏ góc trên. Ghép đúng VO/script; nhãn OPINION theo thiết kế câu kết series (câu đúng kỹ thuật, fact-check #10). Đạt.
- **(2) Nhịp 14 "nhìn lại mùa" (75.82-78.74)**: nhìn từng 0.13s. 11 ô xuất hiện lần lượt mỗi ~0.26s nhưng **tích luỹ và giữ lại** (lưới 3x3 + hàng thứ tư), nên người xem thấy cả lưới đầy ~0.7s cuối (ô cuối 78.3; lưới đủ tới ~78.75 rồi tan). Từng ô riêng lẻ chỉ "đọc" được lướt qua; cả lưới nhận ra được là "một bộ biểu tượng". Đối chiếu code (`video/props30.js`, case 0-9 + ô 30) và outline: (1) cụ Bá chuyển tin + người đưa tin (tập 1), (2) bàn phân thư (2), (3) hòm thư (3), (4) sổ + bản chép (9), (5) ba cuốn sổ ba xóm (14), (6) bảng giá ở cổng chợ (16), (7) ba nhà/phường (21), (8) ống tre + thẻ (25), (9) hộp thư + con dấu (28), (10) thầy Phúc bắt mạch (29), (11) hòm sổ ở làng bên (30). Đúng tập 1, 2, 3, 9, 14, 16, 21, 25, 28, 29, 30 theo fact-check #11; **không cảnh/khái niệm lạ** (cast.md: cụ Bá, thầy Phúc, người dân). Ba ô nhỏ (bảng giá = cổng + biển; phường = ba mái; con dấu) hơi mơ hồ khi tách khỏi ngữ cảnh (#7). Plaque "HẾT MÙA 1 / 50 → 10.000 người" hiện từ ~75.9, đọc rõ. VO "Từ năm mươi đến mười nghìn người: mỗi lần làng lớn, một chuyện mới." khớp cue 41-42.
- **(3) Teaser nhịp 15 (79.35-81.67)**: plaque "MÙA 2 / Làng bắt đầu buôn bán với các làng khác…" hiện ~79.5-79.6; cảnh làng nhìn từ trên cao, đường vẽ dần ra **4 làng nhỏ** (trên, trái, phải, phải dưới) có hai xe hàng. VO/phụ đề "Nhưng rồi… làng bắt đầu buôn bán với các làng khác…" đúng nguyên văn outline tập 30 ("(Kết mùa 1) Làng bắt đầu buôn bán với các làng khác…"). **Chữ "Mùa 2" không có trong outline, bible, publish-notes** (tìm "Mùa 2/mùa sau/mùa tiếp/mùa thứ hai" trong series/ và docs/: 0 kết quả); outline chỉ có nhãn "mùa 1" và "(Kết mùa 1)" (ngầm có mùa tiếp). Teaser **không thêm khẳng định nội dung mùa 2** ngoài câu trên; hình "4 làng + xe hàng" là minh hoạ của câu "buôn bán với các làng khác". Việc có hứa hẹn mùa 2 hay không để chủ series quyết (Q1).
- **Đuôi (82.40-87.0)**: giấy trắng + ấn (hiện từ ~81.9), plaque disclaimer 2 dòng "Làng Đình Sinh là làng hư cấu. / Giọng đọc được tạo bằng TTS." **hiện cùng lúc** phụ đề outro (khung 83: cả hai; 84.57 hết VO; 85-87 chỉ còn plaque + ấn). Plaque y ~960-1120 (theo thang 1920), phụ đề ~1330-1460: không chồng. Đạt.
- **Mô tả (publish)**: chưa có publish.md (theo yêu cầu không tạo). Nháp trong storyboard có chân mô tả "làng hư cấu" + TTS, bật khai báo AI. QA kiểm lại khi publisher-prep tạo file.
- **PII / nhạy cảm**: không có ở bất kỳ khung nào. Nội dung bảo mật: không áp dụng.

## Kiểm các bài học QA trước
- Hình/mũi tên quan trọng có THỰC SỰ hiện: có — hai kính tròn nối nét đứt (hook), mũi tên bản chép (B2), vòng lửa quanh cả hai (B8, 45.0-46.2), mũi tên lùi về mốc cũ + đồng hồ cát (B12, 67.0-71.5), mũi tên hòm -> database + dấu tick (B11), cầu sang làng bên (B6, B9), ngoặc RPO/RTO. Không mất mũi tên kiểu ds19.
- Bước hoạt hoạ chạy thật: 10 ô lịch tô dần (B6 22.0-24.7), ô cuối cháy + khung đỏ (B6 ~24.5), X đỏ ở trang cuối khuyết (~30), database -> sét -> khôi phục (B7), xoá dòng -> replica xoá theo (B8), bản sao dời trái (B10), 4 vạch -> dải dày (B12), 11 ô tích luỹ (B14), đường mọc ra làng mới (B15).
- **Khung gần trống > 1s ở đầu nhịp mặt sau**: B7 (31.48): ~0.5s ghost + plaque, rồi có database (#5, dưới 1s). B8 (37.06): plaque + server ngay. B9 (46.56): khung trống 46.6-46.9, có plaque ~47.0 và tờ sao ~47.25 (<1s). B10 (50.54): plaque + trục + ngọn lửa ngay. B11 (58.68): plaque + hòm ngay. **B12 (62.66): khung giấy trắng ~62.6-62.9, sau đó plaque "KHÁC VỚI LÀNG" + 4 vạch thưa + phụ đề "Khác với làng ở chỗ:" chiếm 63.0-64.3 (~1.3s); chip "sao lưu gần như liên tục" chỉ xuất hiện ~64.9**; dải mốc dày bắt đầu ~64.3. Không phải khung trống hoàn toàn nhưng hình chính (trục thưa) rất nghèo trong ~1.3s đầu (#3).
- Nội dung vượt x > 900: **không** — quét pixel tối (luma < 110) 4 khung/giây suốt 32-71s: mép phải lớn nhất **896** (khớp quét 896 của người dựng), không khung nào > 896.
- Plaque disclaimer cùng lúc outro: có (82.4). Một mõ (31.30): có. LICENSES dòng 1 đúng ID: có. Thời lượng 87.0s <= 90: có.
- Biểu tượng đọc nhầm: dấu `≠` ở plaque "REPLICA ≠ Backup" vẽ nhỏ (~28px), đọc như "=/" (gạch chéo lệch phải dấu bằng); xem #2. Dấu X đỏ (mốc hỏng, dòng bị xoá) và tick (mốc tốt) rõ nghĩa.

## Đối chiếu nhận dạng giọng (Whisper medium, bản mix; không thay cho tai)
| Thuật ngữ / điểm | Kết quả ASR | Nhận định |
|---|---|---|
| backup, disaster recovery (nhịp 7, ~32) | "backup", "disaster recovery" đúng | ok |
| "Trong hệ thống" (31.2) | "Trong hệ thống" đúng | ok; vẫn cần tai (câu dẫn cố định) |
| **replica** (nhịp 8, ~38, ~42) | "replica" đúng 2 lần | ok; cần tai |
| **RPO / "ar-pi-ô"** (nhịp 10, ~51, ~58) | "Apo" ba lần (cả RPO và RTO) | ASR không phân biệt được; **cần tai** (nghe rõ "ar-pi-ô" khác "ar-ti-ô") |
| **RTO / "ar-ti-ô"** (nhịp 10, ~54.5) | "Apo" | **cần tai** — nếu nghe thành "ar-pi-ô" hai lần là major (hai thuật ngữ then chốt phải phân biệt) |
| "backup" nhịp 8-9 | "backup" đúng | ok |
| "Làng Đình Sinh" (nhịp 2) | "Lạng Bình Sinh" | nhiễu ASR (quen ở các tập trước); cần tai nghe "Làng Đình Sinh" |
| "Cụ Bá" (nhịp 6) | "Búc bã" | nhiễu ASR; cần tai |
| "Follow kênh" | "Follow kênh" đúng | ok |
| "cháy cả" (nhịp 4) | "cháy cả sang xà" | nhiễu ASR (thừa "sang xà" ở ranh giới nhịp); cần tai xem không có tiếng thừa |
| "ghi nhầm" (nhịp 8) | "Nghi nhầm" | nhiễu ASR; cần tai |
| "khôi phục" nhịp 7 | "sau lưu và khôi phục" (thiếu "sao") | nhiễu ASR; cần tai |
Nhiễu ASR giống các tập trước nên không tính lỗi; các dòng "cần tai" là điều kiện của gate.

## Safe zone / hook / nhấp nháy
- Bảng chuẩn docs/04: trên ~250px, phải ~180px, trái ~60px, dưới ~450px (y > 1470). Plaque tiêu đề y ~260-440 (>= 250); phụ đề y ~1305-1465 (<= 1470); cartouche kết y ~1180-1300 (đỏ son, trên phụ đề không có; chính là phụ đề đỏ); plaque đuôi y ~960-1120. Chữ mặt sau serif/mono ~44-50px; nhãn `replica`/`restore`/`offsite` mono ~34-40px (#8).
- Phụ đề <= 2 dòng ở mọi khung. Không chữ tràn/đè safe zone. Chip chồng phụ đề: không (B10 chip RTO cách phụ đề >= 50px; B12 chip "khôi phục luôn tốn thời gian" cách phụ đề ~55px).
- (5) **VO 84.72s, nhịp 6 dài ~10.9s (20.14-31.0)**: hình theo kịp — G1 cụ Bá + cầu + 10 ô (20.3-24), G2 "MẤT TỐI ĐA 10 NGÀY / Mở lại trong 3 ngày" (cue 14, 23.7-26.0), G3 diễn tập + X (26.3-30.9). Phụ đề 6 cue (12-17) mỗi cue 0.8-2.3s, không cue nào > 2 dòng, thời gian đọc ~0.6-0.8s/nửa câu ngắn (cue 13 "cất ở làng bên." 0.8s, cue 15 "Mỗi mùa, thử dựng lại sổ." 1.5s) — hơi nhanh nhưng bám sát tiếng đọc. G3 giữ một cảnh tĩnh ~4s (28-31) có phụ đề thay 2 lần: chấp nhận.
- Màu: vàng chỉ dải đất + màu nhân vật/lửa; trời đêm mảng đen phẳng (hook, B4); mặt sau nền giấy vàng nhạt, mực đen, điểm nhấn đỏ (sét, X, ấn, ngọn lửa). Không vàng phủ rộng. Đạt.
- Nhấp nháy: nhảy sáng lớn chỉ ở các điểm cắt: 3.4 (đêm -> ngày), 11.85 (ngày -> đêm), 16.5 (đêm -> sáng), 31.2/31.45 (lật), 71.7 (lật về); mỗi lần 1 sự kiện (2-3 frame), thưa hơn 3 lần/giây. Đạt.

## Lỗi
| # | Timestamp | Mô tả | Mức độ |
|---|---|---|---|
| 1 | 20.0-22.0 (B6) | Phụ đề nhịp 6 đặt ngay trên đáy cây cầu: từ ~21.0 vòm cầu + nước xanh chạy vào/ra sau hộp phụ đề (khung 21.3, 21.8, 22.0), cầu và sub đè nhau ~30-40px. Đọc được cả hai nhưng rối. Đề xuất: nâng cầu ~50px hoặc thu nhỏ. | minor |
| 2 | 38-46 (B8) | Dấu `≠` trong plaque "REPLICA ≠ Backup" nhỏ (~28px, hàng phụ "≠Backup") và gạch chéo lệch phải dấu bằng, thoạt nhìn giống "=/". Ý "không phải" vẫn được VO + phụ đề ("không phải backup") nêu rõ. Đề xuất: phóng to dấu ≠ hoặc in "REPLICA ≠ BACKUP" cùng dòng tiêu đề. | minor |
| 3 | 62.6-64.9 (B12) | Mở nhịp 12: ~0.3s giấy trắng (62.6-62.9), rồi plaque + 4 vạch thưa + chip phụ đề "Khác với làng ở chỗ:" trong ~1.3s; dải mốc dày và chip "sao lưu gần như liên tục" chỉ hiện ~64.3-64.9, VO "máy có thể sao lưu gần như liên tục" bắt đầu ~63.9-64.1. Hình hiện chậm hơn ~0.5-0.8s so với câu chính. Đề xuất: bắt đầu dải dày/chip sớm ~0.6s. | minor |
| 4 | 78.3-79.0 (B14) | 11 ô trong 3.1s (~0.26s/ô): từng ô không đọc kịp (đúng ý "nhanh" của script và storyboard), chỉ lưới đầy đủ thấy ~0.7s trước khi tan; ô thứ 11 (hòm sổ làng bên) thêm lúc 78.3. Nếu chủ series muốn người xem nhận ra các tập cũ thì nên kéo dài hoặc thu bớt ô. Chủ series quyết (Q2). | minor |
| 5 | 31.48-32.0 (B7) | ~0.5s đầu nhịp 7: VO "Trong hệ thống, đây là backup" đã đọc, trên hình còn ghost mờ của cảnh trước (mái đình, X) cross-fade, plaque "BACKUP & DISASTER RECOVERY" lên rõ ~32.0 và database ~32.3. Người xem tắt tiếng thấy nền giấy mờ. | minor |
| 6 | B6 (24-31), script nhịp 6 | Plaque B6 chỉ ghi "BẢN SAO 10 NGÀY/LẦN" (script: "Bản sao 10 ngày/lần → cất ở làng bên"). Phần "cất ở làng bên" có ở VO, phụ đề và hình (cầu + hai mái nhà bên kia); chỉ thiếu chữ. | minor |
| 7 | 77.0-78.5 (B14) | Ô thứ 6 (bảng giá cổng chợ), 7 (ba mái = các phường) và 9 (hòm + ấn) khá nhỏ (~250px) và trừu tượng khi tách khỏi ngữ cảnh. | info |
| 8 | 38-62 (mặt sau) | Nhãn mono `replica`, `offsite`, `restore` ~34-40px (nhỏ hơn quy ước 44px); `database` nhỏ hơn nữa (~30px, 32-37s). Vẫn đọc được trên khung 1080x1920 nhưng nhỏ trên điện thoại. | info |
| 9 | SRT cue 44-45 | Cue outro (1:22.4-1:24.8) và disclaimer (1:22.4-1:26.94) bắt đầu cùng lúc, chồng nhau; chỉ ảnh hưởng nếu dùng SRT làm phụ đề rời. Giống ds13/ds16/ds20/ds25. | info |
| 10 | assets/LICENSES.md | Dòng "Toàn bộ hình" ghi "tám khung nhìn lại mùa", video có 11 ô (storyboard đúng: 11). Chỉ lệch tài liệu. | info |
| 11 | 55-57 (B10) | Hai ngoặc RPO và RTO dài xấp xỉ nhau; người xem có thể hiểu "RPO ≈ RTO". Hình là minh hoạ, VO/chữ không nêu độ dài; storyboard đã ghi "độ dài khoảng chỉ là hình". Không vi phạm. | info |
| 12 | 3.4 | Chuyển hook -> B2 đột ngột từ trời đen sang ngày sáng (một bước nhảy sáng), không gây nhấp nháy (một lần). Giống các tập đêm trước. | info |

## Điểm để chủ series quyết (không tự kết luận)
- **Q1 — ĐÃ QUYẾT 2026-11-01:** chủ series xác nhận có mùa 2 (30 tập, ds31–ds60; xem `series/dinh-sinh/season-2.md`). Nhãn "Mùa 2:" giữ nguyên, không cần dựng lại.
  - *Ghi chú gốc:* **Q1 — Nhãn "Mùa 2:"** (nhịp 15, plaque 79.5-81.67): script ghi nhãn này, nhưng outline/bible/publish-notes không có chữ "Mùa 2" hay cam kết mùa 2 (outline chỉ ghi "(Kết mùa 1) Làng bắt đầu buôn bán với các làng khác…"). Plaque + sau "HẾT MÙA 1" tạo cam kết ngầm về mùa 2 cho người xem. Teaser không thêm khẳng định nội dung mùa 2 ngoài câu outline. Cần chủ series xác nhận có kế hoạch mùa 2 trước khi đăng; nếu chưa, đổi nhãn thành "Tiếp theo:" hoặc bỏ chữ "Mùa 2" (phải dựng lại, không cần tạo lại VO).
- **Q2 — Độ dài nhịp 14** (#4): giữ 3.1s/11 ô hay kéo dài.
- **Q3 — Giọng "ar-pi-ô"/"ar-ti-ô"**: cách đọc đã được người dùng chọn (tsv), nhưng ASR hai lần nghe "Apo" — nếu tai nghe hai thuật ngữ gần giống nhau, tạo lại nhịp 10 với cách đọc khác.

## Cần người nghe tai trước khi đăng (QA không kiểm chắc được)
1. **"ar-pi-ô" / "ar-ti-ô"** nhịp 10 (~51, ~54.5, ~58): ASR "Apo" cả ba lần. Nghe phân biệt rõ hai thuật ngữ; nếu lạc/giống nhau thì tạo lại nhịp 10 (major).
2. **"replica"** nhịp 8 (~38, ~42), **"backup"** (nhịp 7, 8, 9), **"disaster recovery"** nhịp 7 (~33): ASR nhận đúng, vẫn nên nghe tự nhiên.
3. **"Trong hệ thống"** nhịp 7 (~31.5, ngay sau tiếng mõ 31.30) — câu dẫn cố định bible §5.
4. **"Follow kênh và ấn thích…"** (82.40): ASR đúng; nghe "Follow" tự nhiên.
5. "Làng Đình Sinh" nhịp 2, "Cụ Bá" nhịp 6, "cháy cả" nhịp 4 (ASR "cháy cả sang xà": kiểm không có âm thừa), "ghi nhầm" nhịp 8; dấu "—" ở nhịp 4, 6, 8, 9, 11 ngắt nhịp tự nhiên; tiếng mõ đúng một lần (31.30); nhạc có lấn lời (nhịp 6 và nhịp 14).
6. Mốc con của hình/phụ đề căn bằng silencedetect, chưa kiểm bằng tai: B6 (ba chặng), B8 (xoá -> replica xoá theo), B10 (RPO/RTO), B12 (dải mốc).
7. Xem thử trong khung UI TikTok/Reels/Shorts (safe zone dưới 450px).

## Gợi ý xử lý (không bắt buộc để qua gate)
Một lần dựng lại nhỏ cho #3, #1, #2 (và #5, #6 nếu tiện); Q1 phải được chủ series quyết trước khi đăng (đổi/bỏ nhãn "Mùa 2"). Không cần tạo lại VO trừ khi tai phát hiện lỗi ở mục 1 (nhịp 10) hoặc 3.
