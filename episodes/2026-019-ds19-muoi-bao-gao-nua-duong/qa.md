# QA — 2026-019-ds19-muoi-bao-gao-nua-duong

## Vòng 1 (2026-10-29) — Kết quả: FAILED (trả về motion-producer sửa 1 lỗi major; còn 6 minor, các mục cần người nghe)
**0 blocker, 1 major, 6 minor, 5 mục cần người nghe, 3 info.**
Nội dung (lời đọc, phụ đề, chữ trên hình, độ chính xác kỹ thuật, nhãn, đuôi) đạt. Lỗi major là lỗi dựng hình ở B8 (mũi tên nối Database A và B không được vẽ ra), sửa nhỏ, không đụng tới VO/âm thanh. Sau khi sửa, chỉ cần QA lại B8 (khung 41-44s) và đuôi/thời lượng nếu dựng lại.

File kiểm: exports/2026-019-ds19-muoi-bao-gao-nua-duong.vi.all.mp4, captions/ds19.vi.srt (41 cue), script.vi.md v2.1, storyboard.md, fact-check.md (passed; changelog v2.1), research/sources.md (S1-S5), assets/audio/vo.vi/vo.json (15 nhịp), assets/LICENSES.md, exports/_build/events.json, video/mix.py, series/dinh-sinh/{publish-notes,pronunciation.tsv,outro.vi.txt}. Đã trích 81 khung (ffmpeg, đọc từng ảnh) phủ B1-B14 (mỗi nhịp 2-8 khung), hook 0.3-2.5s, teaser, đuôi 85.5-89.4s, cộng các cụm khung dày ở B7 (34.3-37.4), B8 (41.5-43.5), đầu mặt sau (52.5-54.1, 62.0-62.9, 69.9-71.2), đuôi (85.9-86.7). QA không nghe được audio; dùng Whisper medium (faster-whisper, bản mix) làm proxy, không thay cho tai.

## Kỹ thuật (ffprobe + ebur128)
- 1080x1920, H.264 yuv420p, AAC 48 kHz stereo, **24 fps** (ngoại lệ Lemo, docs/04), 2148 frame, **89.500s**. Spec docs/04: 30-90s, nên **đạt, dư 0.5s**; không còn chỗ dư để thêm gì nữa (nếu dựng lại, không được kéo dài). Âm thanh hết ở 88.18s (silencedetect), đuôi im 1.32s.
- Loudness **-14.0 LUFS**, LRA 2.1, true peak **-1.4 dBFS** (đạt -14 / <= -1 dBTP, không clip).
- events.json: đúng **một** `mo` ở **39.04s** (flip 38.86-39.36); `log_drum` chỉ được gọi một lần trong mix.py (dòng 164, qua `mo_times`); khớp LICENSES.md (39.04s) và storyboard (gap nhịp 7->8: 38.92-39.22). Đạt.
- Nhạc có lấn lời không: không đo được riêng, **cần tai**.

## Nội dung
- **VO khớp script v2.1**: so bằng mã, 14 nhịp trong vo.json = cột VO của script từng ký tự (đã bỏ "(tiếng mõ)" và markdown); `tts_text` = `text` ở mọi nhịp. Nhịp 8 đúng **"Trong hệ thống, đây là distributed transaction — một lần ghi trải qua nhiều database."** (v2.1). Nhịp 15 = outro.vi.txt nguyên văn "Follow kênh và ấn thích để không bỏ lỡ video mới!".
- **SRT**: ghép cue theo nhịp = text trong vo.json ở cả 15 nhịp, không lệch. Cue 38 (câu kết) gộp 2 câu 77.82-82.44, hình dùng cartouche đỏ 3 dòng cùng nguyên văn. Cue 40 outro và cue 41 disclaimer cùng bắt đầu 85.78 (chồng nhau, như ds13/ds16). Không có cue > 66 ký tự ngoài cue câu kết.
- **Chữ trên hình khớp cột On-screen của script** (so bằng mắt từng khung): "10 BAO GẠO / biến mất trên giấy" (hook, bỏ dấu gạch ngang, hai dòng), "LÀNG ĐÌNH SINH / 5.000 người", "MỘT CUỐN SỔ / ghi là xong", "HAI CUỐN SỔ / hai lần ghi", "KHÔNG MẤT GẠO / sổ ghi dở", "CÁCH 1 / từng bước · có cách gỡ", "CÁCH 2 / cùng giữ chỗ — chờ một tiếng hô" rồi "cái giá: chậm, người hô vắng thì treo", "DISTRIBUTED TRANSACTION", `atomicity` + "tất cả hoặc không gì", `saga`, `compensating action`, chip "⚠ trạng thái dở dang bị nhìn thấy", `two-phase commit (2PC)`, `prepare → commit`, `coordinator`, "coordinator hỏng giữa chừng = treo", "KHÁC VỚI LÀNG" + "không thấy xe gãy — chỉ thấy im lặng", cartouche đỏ câu kết đủ 3 dòng nguyên văn, "TẬP SAU / Lò rèn làm đủ thứ". Số duy nhất ngoài ledger: 5.000 và 10 (đều trong script, là minh hoạ). Không tên sản phẩm, không PII, không URL/credential ở bất kỳ khung nào.
- **Nhãn thêm trên hình không có trong cột On-screen** ("Xóm Đông/Đoài", "Database A/B", "database", "coordinator", "Ghi!", "−10", "+10", "+10 (hoàn)"): đối chiếu research/sources.md và fact-check, **không có khẳng định kỹ thuật mới**.
  - "Xóm Đông/Đoài", "−10", "+10", "+10 (hoàn)", "Ghi!" là nhãn của truyện (script nhịp 3, 6, 7 đã có dòng "Đông −10 · Đoài +10", "+10 (hoàn)", chú Tào hô "ghi").
  - "Database A / B" có trong cột Visual nhịp 8; "coordinator" có trong On-screen nhịp 11; "database" (một ô khoá kín hai thao tác) có trong Visual nhịp 9 và trong chính VO.
  - Hình không vẽ 2PC "an toàn tuyệt đối", không nêu giao thức/đối tượng cụ thể, không nói "phải dùng" cách nào, không có "distributed transaction luôn tệ". Không có số, không có tên sản phẩm. Mũi tên ngược đỏ của saga có gạch chéo ở ô giữa + con mắt = "dở dang bị nhìn thấy" (S1 dirty reads, S2 thiếu isolation). Sổ nhỏ "− ||| / + |||" với vòng đỏ ở dòng cũ = "gỡ là ghi thêm" (S3). Hai đồng hồ cát = chờ/treo (S3 timeout, S4 blocks). Không xuất hiện compensating action thất bại, không biến thể chống treo (đúng ghi chú fact-check: không nói trên video).
  - Không có từ "ACID" hay "isolation" trên hình. Đạt.
- **Kỹ thuật các nhịp trọng tâm**:
  - B8: Database A, Database B hai ô tách rời; mũi tên đỏ A->B **không hiện đúng** (xem lỗi #1).
  - B9: một ô `database` có khoá, hai thao tác ✓✓ (47.6/48.0), rồi thành nét đứt ("không gì") ở 49.1; qua hai ô Database A/B, khoá bên giữa vỡ đôi, vết nứt đỏ. Đúng S1.
  - B10: ba ô nối nhau, ba mũi tên ngược đỏ, chip `compensating action`, sổ nhỏ - và + (gỡ là ghi thêm), vòng đỏ dòng cũ (đổi các mũi tên sang đen đúng 1 điểm đỏ), ô giữa gạch chéo, mắt nhìn vào, chip cảnh báo. Đúng S1/S3.
  - B11: coordinator (biểu tượng chú Tào + đèn) gửi mũi tên đặc (prepare) và nét đứt (trả lời), hai ô có bàn tay giơ + khoá = "giữ chỗ"; đèn tắt + vòng đỏ ở coordinator = hỏng **sau** khi hai bên đã chuẩn bị, đồng hồ cát giữa hai ô; chip "coordinator hỏng giữa chừng = treo". Đúng điều kiện đã sửa theo fact-check #8 (khớp S4/S5). Không nói "không bao giờ dùng 2PC".
  - B12: xe gãy hiện rồi chìm trong sương, chấm "…", thẻ số hiệu + vòng lặp + hai mũi tên gửi tới sổ **một** dòng + ✓ đỏ = idempotent (S3). Đạt.
- **Nhãn opinion/experience**: câu kết nhịp 13 là OPINION theo thiết kế series (cartouche đỏ + ấn). Không có EXPERIENCE. Truyện là hư cấu, và nhịp 2 ghi "5.000 người" trên plaque như script.
- **Ẩn dụ không dẫn tới hiểu sai**: xe gãy trục (bánh bẹp phía sau, bao gạo còn nguyên trên xe, quay về) khớp "Gạo không mất" và "gạo quay về" (sửa theo fact-check #1). Bước gỡ "+10 (hoàn)" không gạch dòng cũ, có thấy ở 29.0-30.3. Đạt.
- **Mặt trước không xuyên mặt sau**: khung 39.4 chỉ có hình mờ (hai sổ, ghế trống, đồng hồ cát, hai người), không chữ; tắt hẳn trước 41.5. Đạt.
- **Đuôi**: 85.18-85.78 wash giấy trắng; ấn xuất hiện 85.78; subtitle outro nguyên văn hiện 85.78 (khung 85.9 đã có); plaque 2 dòng "Làng Đình Sinh là làng hư cấu. / Giọng đọc được tạo bằng TTS." hiện **ngay sau** (có ở 86.1, chưa có ở 85.9, nên trễ ~0.2-0.3s) và giữ tới hết 89.5. Plaque hiển thị ~3.4s cho 11 từ (~0.3s/từ = 3.3s): **đủ đọc nhưng sát** (xem lỗi #6). Phụ đề outro giữ tới hết, plaque và phụ đề không chồng nhau (plaque y ~950-1120, phụ đề y ~1310-1460).
- **Mô tả (publish)**: **chưa có publish.md** (đúng yêu cầu, không tạo). Nháp trong storyboard có "Chân bắt buộc theo publish-notes". QA kiểm dòng TTS, "làng hư cấu" và khai báo AI khi `publisher-prep` tạo file. Nháp có hashtag #saga #twophasecommit là thuật ngữ đúng; mô tả "saga (từng bước, có bước gỡ) và two-phase commit (cùng giữ chỗ, chờ người điều phối)" khớp script.
- **License**: LICENSES.md đủ (VCSL/VSCO CC0, mõ 39.04 một lần, SFX tổng hợp, font OFL gồm Noto Sans Mono, TTS Apache-2.0 + xác nhận người dùng). Khớp events.json. Không có asset thứ ba nào khác trong khung.

## Đối chiếu nhận dạng giọng (Whisper medium, bản mix; không thay cho tai)
| Thuật ngữ / điểm | Kết quả ASR | Nhận định |
|---|---|---|
| distributed transaction (nhịp 8, ~40-42) | "Distributed Transaction" đúng; "Trong hệ thống" nghe "Tông hệ thống" | thuật ngữ đúng; "Trong" nhiễu ASR, **cần tai** (cụm dẫn cố định của series) |
| atomicity (nhịp 9) | "Atomicity" đúng | ok |
| saga (nhịp 10) | "SAGA" đúng | ok |
| compensating action (nhịp 10) | "Compensating Action" đúng | ok |
| two-phase commit (nhịp 11, ~62) | "Two-Face Commit" | pronunciation.tsv ghi **ear-ok** (người dùng đã nghe 2026-10-26, cách 1). ASR nhiễu quen thuộc, **cần tai xác nhận "phase" không nghe thành "face"** |
| "ghi" trong "chú Tào hô 'ghi'" (nhịp 7, ~34.5) | "hobby" | nhiễu ASR rõ, **cần tai** (từ ngắn, nghe nhầm sẽ mất ý "hô ghi" trước khi bong bóng "Ghi!" hiện) |
| "chú Tào" (nhịp 7) | "chú tạo" | nhiễu ASR (dấu thanh tên riêng), **cần tai** |
| "xe gãy trục" (nhịp 4) | "xe gãi chục" | nhiễu ASR, cần tai nhẹ |
| "Khác với làng" (nhịp 12, ~70) | "Các vây làng" | nhiễu ASR, cần tai |
| "xoá sạch" (nhịp 10) | "xóa sạch" | cùng nghĩa, ok |
| "Follow" outro | đúng | ok |
| Nhiễu khác ("bối xóm", "đoải", "chứ" thay "trừ", "lo dèn bác khiết", "bút chỉ") | nhiễu ASR giống các tập trước | không tính lỗi, cần tai nghe lướt "Xóm Đoài", "bút chì", "lò rèn bác Thiết" |

## Safe zone / hook / nhấp nháy
- Tiêu đề y >= ~260 (plaque y ~260-445), phụ đề 1-2 dòng ở y ~1307-1458 (<= 1470), cartouche câu kết 3 dòng y ~1080-1311, plaque đuôi y ~950-1120. Không có phụ đề 3 dòng ở bất kỳ khung nào (cartouche câu kết là trường hợp riêng đã dùng ở ds16).
- Biên phải x <= 900: chữ và nhãn đều <= ~890 (nhãn "Xóm Đoài" kết thúc ~875-890 ở B1-B5). Hình bò (mũi) ~895 ở hook. **Ngoại lệ nhỏ**: ở B13 (≈81.0-82.0s) khung sổ xóm Đoài bên phải tới x ~915 (chỉ khung sổ, chữ "+10" ở x <= ~790). Nằm trong biên 180px (x 900) bị vượt ~15px, không che chữ (lỗi #4).
- Chữ mặt sau: mono (Database A/B, `database`, `compensating action`, `coordinator`, `prepare → commit`) ước ~44px (độ rộng ký tự 0.6em, chip `compensating action` ~232px/19 ký tự ở thang 0.46); chip serif B11 ~44px; đạt chuẩn tối thiểu, sát ngưỡng. Chữ mặt trước 44px trở lên.
- Mặt sau y > 1100 trống: **cố ý** (phụ đề ở y ~1307-1458, giữa chỉ có phụ đề). Hình không rơi dưới y ~1100. Không khung nào hoàn toàn trống > 1s; **nhưng** ba đầu mặt sau chỉ có phụ đề + tiêu đề muộn ~1.0-1.2s (lỗi #3).
- Hook 0-3s: tắt tiếng vẫn hiểu (plaque "10 BAO GẠO / biến mất trên giấy", hai sổ "Xóm Đông −10" / "Xóm Đoài", xe bò gãy trục với 10 bao nguyên trên xe, phụ đề "Mười bao gạo… biến mất trên giấy."). Khung 0.3s mới có khung viền/tiêu đề đang vẽ, phụ đề chưa hiện (theo thiết kế vẽ lên). Đạt. Lưu ý: tiêu đề hook chỉ đọc là "10 bao gạo biến mất trên giấy"; hai sổ + xe gãy kể phần còn lại, không nhấp nháy.
- Teaser (82.46-85.18): khung 83.2 và 84.5 cho thấy lò rèn, bác Thiết, búa, plaque "TẬP SAU / Lò rèn làm đủ thứ". Ở 84.5 hiện thêm 4 đạo cụ bên trái, rõ nhất: nồi, dao (ngắn, giống kiếm nhỏ), cuốc (giống xẻng nhỏ), bản lề (khối đen hai chấm, giống khóa thắt lưng). Nhận ra "đồ làm từ sắt" nhưng bản lề không rõ (lỗi #5). Các đạo cụ ở x ~65-240, nằm ngoài lề trái 60px.
- Màu: vàng chỉ dải đất + áo Tào/nón dân; mặt sau không có vàng. Đỏ mặt sau: một nhóm mỗi thời điểm (mũi tên ghi A->B [lỗi], vết nứt khoá B9, mũi tên ngược B10 -> vòng đỏ dòng cũ, vòng đỏ coordinator B11, ✓ đỏ B12). Mặt trước: "−10" đỏ ở B5 (script ghi "đỏ son") không vi phạm vì nguyên tắc 1 điểm đỏ áp cho mặt sau; trong B5 "−10" đỏ là điểm nhấn duy nhất ngoài ấn/seal thương hiệu. "−10" ở B1/B4/B6/B7/B13 màu mực đen. Đạt.
- Nhấp nháy: hai lần lật (38.86-39.36, 77.4-77.9, ~0.5s mỗi lần, có khoảng nền olive/xám ngắn khi lá tờ quay ngang) và các wash/trượt 0.26-0.6s. Không > 3 lần/giây, không tương phản mạnh. Đạt.

## Lỗi
| # | Timestamp | Mô tả | Mức độ |
|---|---|---|---|
| 1 | 42.35-44.02 (B8) | **Mũi tên đỏ A->B không được vẽ ra.** Storyboard/script: "mũi tên nối giữa", đỏ ghi A->B ở 42.35. Trên video (các khung 41.5, 42.4, 42.8, 43.0, 43.5, 44.0) chỉ có một **mẩu đầu mũi tên đỏ nhỏ (~8px)** ở giữa hai ô, không có thân mũi tên, nên B8 chỉ còn hai ô rời "Database A", "Database B" và một vết đỏ như lỗi. Không sai kiến thức nhưng phần hình chủ đạo của "một lần ghi trải qua nhiều database" mất, và điểm đỏ duy nhất của nhịp hóa thành vết lạ. Đề xuất: sửa render mũi tên (có thể thân tween từ 0 nhưng độ dài không tăng, hoặc clipping), kiểm khung 42.4-44.0. | **major** |
| 2 | 34.9-36.4 (B7) | "tô mực" gần như không nhìn thấy: dòng "−10"/"+10" ở hai sổ chuyển từ xám bút chì nét đứt sang xám đậm hơn một chút (khung 35.4, 35.6) rồi giữ gần như cũ; storyboard ghi "tô mực 34.95". Người xem tắt tiếng không thấy bước commit đối lập với bút chì "giữ chỗ", dù VO nói "thì cùng tô mực". Đề xuất: làm dòng đen đậm rõ + bỏ nét đứt ngay sau tiếng hô, giữ ~0.5s trước khi chú Tào đi (37.0). | minor |
| 3 | 52.78-53.95 (B10), 62.04-62.95 (B11), 69.94-71.1 (B12) | Đầu ba nhịp mặt sau chỉ có phụ đề (B10 tới ~53.0 chưa có cả phụ đề; tiêu đề `saga` ~54.0, B11 tiêu đề ~63.0, B12 hình xe ~71.1): **~1.0-1.2s gần như giấy trống** với VO đang nói. Storyboard đặt "không khung mặt sau trống > 1s". Đề xuất: cho tiêu đề/ô đầu vào sớm hơn ~0.3-0.5s. | minor |
| 4 | 81.0-82.0 (B13) | Khung sổ xóm Đoài bên phải tới x ~915 (> biên 900, bên trong lề 180px). Chữ "+10" nằm trong (~x 790) nên không bị che; chỉ khung bị che bởi nút UI nếu có. Đề xuất: dịch hai sổ vào trong ~20-30px hoặc bỏ qua, ghi chú. | minor |
| 5 | 84.5-85.18 (B14 teaser) | Bốn đạo cụ nhỏ ở mép trái: nồi nhận ra, "dao" giống kiếm ngắn, "cuốc" giống xẻng, "bản lề" là khối đen hai chấm, dễ đọc thành khóa thắt lưng; xuất hiện chỉ ~0.7s trước wash. Không sai nội dung, nhưng "làm đủ mọi thứ" chỉ gợi chung chung. Đề xuất: vẽ bản lề có hai cánh và trục rõ hoặc thay bằng đạo cụ dễ nhận hơn (móng ngựa, liềm), cho hiện sớm hơn ~0.5s. | minor |
| 6 | 85.78-89.5 (đuôi) | Disclaimer và outro cùng đuôi, plaque hiện ~86.0 (trễ ~0.2-0.3s so với outro), chỉ còn **3.4s** hiển thị cho 11 từ (đúng ~0.3s/từ); đuôi sau câu outro (hết 88.10) chỉ còn 1.40s. Đủ đọc nhưng sát. Đề xuất: nếu dựng lại, cho plaque hiện đúng 85.78 (cùng lúc outro như storyboard ghi) để dư thêm ~0.2s; **không** kéo dài video (đã 89.5/90). | minor |
| 7 | 33.4-35.2 (B7) | Bong bóng của chú Tào hô "Ghi!": khung bong bóng hiện ~34.4 chưa có chữ (~0.15s), chữ "Ghi!" hiện ~34.55-35.0 (khung 34.6, 34.9 đã có), biến mất trước 35.1. Hiện **~0.5s** cho 1 từ, khớp thời điểm VO "hô ghi" (SRT 33.62-35.60). Chữ có hiện, không lỗi; khoảng ngắn nhưng 1 từ. Không cần sửa nếu cần tai xác nhận VO "ghi" khớp. | info |
| 8 | 24.5-30.9 (B6), 33-38.9 (B7) | **Độ rối hình (đã soi theo yêu cầu)**: B6 ba chặng đá + mũi tên quay lại + xe ở khung 28.5 chồng nhau; xe biến mất giữa 27.3 (chỉ còn đá và mũi tên) và 28.5; vẫn đọc ra được "đi tới Đoài không nhận, quay về Đông" nhờ phụ đề; sổ Đông hiện "+10 (hoàn)" ở 29.55 rõ. B7 hai tình huống nối (đã tô mực/bút chì giữ chỗ rồi "chú Tào vắng" quay lại bút chì, ghế trống + đồng hồ cát) đúng như ghi chú storyboard, đọc được từ phụ đề + plaque "cái giá"; không gây hiểu sai. Ghi nhận, không phải lỗi. | info |
| 9 | SRT cue 40-41 | Cue outro (85.78-88.20) và cue disclaimer (85.78-89.44) cùng bắt đầu, chồng nhau; chỉ ảnh hưởng nếu dùng SRT làm phụ đề rời. Một vài cue đọc nhanh ~20-24 ký tự/giây (14.2, 24.56, 27.15, 29.04, 75.52 = 23.7): khớp nhịp VO, chấp nhận. | minor |
| 10 | `prepare→ commit` (chip B11) | Khoảng trắng trước mũi tên: "prepare→ commit" (khoảng trắng chỉ sau mũi tên). Script ghi "prepare → commit". Chỉ lệch khoảng trắng, không sai nghĩa. | info (gộp vào #9 nếu muốn) |

(Đếm: 1 major, minor #2, #3, #4, #5, #6, #9 = 6 minor, info #7, #8, #10 = 3.)

## Cần người nghe tai trước khi đăng (QA không kiểm chắc được)
1. **"chú Tào hô 'ghi'"** nhịp 7 (~34.3-35.2): ASR nghe "hobby", "chú tạo". Nghe "ghi" rõ chưa, và chữ "Ghi!" trong bong bóng hiện đúng lúc (34.55-35.0).
2. **"two-phase commit"** nhịp 11 (~62-64): ASR "Two-Face Commit"; pronunciation.tsv đã ear-ok (cách 1). Xác nhận "phase" không nghe thành "face".
3. **"Trong hệ thống, đây là distributed transaction"** nhịp 8 (~39.2-42): ASR "Tông hệ thống"; câu dẫn cố định; "distributed transaction" ASR đúng.
4. "Khác với làng" nhịp 12 (~70, ASR "Các vây làng"), "xe gãy trục" nhịp 4 (~16, ASR "xe gãi chục"), "Xóm Đoài", "bút chì", "lò rèn bác Thiết"; hai em dash nhịp 7/8/12 ngắt nhịp tự nhiên; nhạc có lấn lời; tiếng mõ đúng một lần (log 39.04s).
5. Mốc con của hình/phụ đề đã căn bằng silencedetect, chưa kiểm bằng tai: B4 (xe gãy trục 16.7), B6 (chặng đá 25.2-26.45), B7 (hô "ghi" 34.3, tô mực 34.95, chú Tào đi 37.15), B9 (✓✓ 47.6/48.0, khoá vỡ 50.85/51.5), B10 (ba ô, mũi tên ngược). Xem thử trong khung UI TikTok/Reels/Shorts (B13 lỗi #4 và hook sát biên phải).

## Việc cần làm để chuyển sang passed
- Sửa lỗi #1 (major): render lại mũi tên đỏ A->B ở B8. Sau khi dựng lại: QA lại khung 41-44s, thời lượng (<= 90s), loudness, đuôi.
- Nên sửa cùng lần dựng lại nếu tiện: #2 (mực rõ), #3 (đầu mặt sau), #6 (plaque hiện đúng 85.78). #4, #5, #9 tùy chọn.
- Không cần sửa VO/SRT/script.

---

## Vòng 2 (2026-10-29) — Kết quả: PASSED CÓ ĐIỀU KIỆN NGHE TAI (0 blocker, 0 major, 2 minor còn lại, các mục tai vòng 1 giữ nguyên)
Kiểm độc lập trên file render mới (exports/2026-019-ds19-muoi-bao-gao-nua-duong.vi.all.mp4, mtime 02:23), trích khung ffmpeg và xem từng ảnh; không dựa vào báo cáo người dựng. Không nghe được audio.

**Xác nhận sửa lỗi vòng 1**
- #1 (major, B8): ĐÃ SỬA. Khung 42.8 và 43.2 có mũi tên đỏ có thân nối Database A xuống Database B, đầu mũi rõ; 43.6 còn nguyên, 44.0 mờ dần cùng tiêu đề (chuyển cảnh). Khung 41.0-42.4 hai ô rời trước khi mũi tên vẽ. Mỗi lúc chỉ một điểm đỏ.
- #2 (tô mực B7): ĐÃ SỬA. 34.5 nét đứt xám bút chì; 35.0 đậm dần; 35.4 và 35.8 vệt mực đen rõ ở cả hai sổ; 36.3-37.4 giữ mực rồi chú Tào vắng + đồng hồ cát + sổ về bút chì (37.4). Bước commit nhìn thấy được khi tắt tiếng.
- #3 (đầu mặt sau): ĐÃ SỬA phần lớn. B10: tiêu đề `saga` đã hiện ở 53.0 (mờ vào), đủ ở 53.5; B11: tiêu đề `two-phase commit` mờ vào ở 62.2, đủ 62.6, coordinator 63.0. B12: còn **khoảng giấy trống ~69.7-70.1 (~0.4-0.5s)** không có tiêu đề, không hình, chưa thấy phụ đề (xem 69.5 còn B11, 69.8 và 70.0 trống, 70.2 tiêu đề mờ vào). Giảm từ ~1.2s xuống dưới 0.5s, nằm trong ngưỡng "không > 1s". Gộp vào minor M1.
- #4 (B13): ĐÃ SỬA. Khung sổ phải ở 81.0-82.0 tới x ~895-900 (đo trên ảnh thu nhỏ), không còn 915. Chữ "+10" trong khung. Không vượt biên 900 đáng kể.
- #5 (teaser): ĐÃ SỬA. Crop gốc 84.9s: bản lề có hai cánh với đinh và trục xanh rõ, thanh sắt xanh (dao/cuốc) và khối đen có lỗ; cùng nồi bên trái. Nhận ra là đồ sắt/rèn; dao/cuốc vẫn mang tính biểu tượng, chấp nhận (M2).
- #6 (plaque đuôi): ĐÃ SỬA. Khung 85.9 đã có đồng thời ấn, plaque "Làng Đình Sinh là làng hư cấu. / Giọng đọc được tạo bằng TTS." và phụ đề outro "Follow kênh và ấn thích để không bỏ lỡ video mới!". Wash giấy trắng 85.5, giữ plaque tới 89.0 (khung 86.3, 87, 89 đều có), ~3.7s. Không chồng nhau.

**Kỹ thuật (ffprobe, ebur128)**
- 1080x1920, H.264, AAC, 24 fps (ngoại lệ Lemo), 2148 frame, **89.500s** (<= 90s, như vòng 1, không dài thêm). Integrated **-14.0 LUFS**, LRA 2.1, true peak **-1.4 dBFS**. Đạt.
- events.json: dur 89.5, đúng **một** `mo` ở **39.04s** (v=1). Khớp LICENSES.md.

**VO/SRT/script v2.1**
- vo.json (15 nhịp, mtime 01:33, không đổi sau vòng 1): nhịp 8 "Trong hệ thống, đây là distributed transaction — một lần ghi trải qua nhiều database." đúng script v2.1.
- SRT (41 cue): ghép 40 cue đầu (chuẩn hoá chữ, bỏ dấu câu) = ghép text 15 nhịp trong vo.json, **khớp hoàn toàn**; cue 41 là disclaimer đúng nguyên văn plaque. Chữ trên hình khớp (đã xem lại các khung: DISTRIBUTED TRANSACTION, saga, compensating action, two-phase commit (2PC), coordinator, KHÁC VỚI LÀNG, cartouche đỏ câu kết, TẬP SAU).

**Quét hồi quy** (30 khung cách 3s + khung các cụm trên): không hồi quy. Hook "10 BAO GẠO / biến mất trên giấy" ổn, mặt trước/sau chuyển cảnh đúng, B9 khoá + vết nứt, B10 mũi tên ngược + vòng đỏ + chip cảnh báo, B11 coordinator hỏng + vòng đỏ, B12, câu kết cartouche 3 dòng, đuôi. Chữ nằm trong safe zone, không PII, không URL. Không nhấp nháy mạnh (chỉ lật 0.5s và wash). Màu đỏ vẫn một điểm nhấn mỗi lúc ở mặt sau.

**Lỗi còn lại**
| # | Timestamp | Mô tả | Mức độ |
|---|---|---|---|
| M1 | 69.7-70.1 (đầu B12) | Giấy trống ~0.4-0.5s trước tiêu đề "KHÁC VỚI LÀNG"; VO đang nói. Chấp nhận. | minor |
| M2 | 84.5-85.2 (teaser) | Đạo cụ dao/cuốc ở mép trái vẫn dạng khối, chỉ gợi chung "đồ sắt". Không sai nội dung. | minor |
| (giữ) | SRT cue 40-41 | Cue outro và disclaimer cùng bắt đầu 85.78 (chồng nhau), một vài cue 20-24 ký tự/giây. | minor/info |

**Vẫn cần người nghe tai trước khi đăng (không đổi so với vòng 1)**: (1) chú Tào hô "ghi" ~34.3-35.2 (bong bóng "Ghi!" hiện 34.55-35.0, khớp hình); (2) "two-phase commit" ~62-64 không bị nghe thành "face"; (3) "Trong hệ thống, đây là distributed transaction" ~39.2-42; (4) "Khác với làng", "xe gãy trục", "Xóm Đoài", "bút chì", "lò rèn bác Thiết"; nhạc có lấn lời; tiếng mõ đúng một lần (39.04s); xem thử trong khung UI nền tảng.

**Kết luận vòng 2**: gates.qa = passed có điều kiện nghe tai (điều kiện: người nghe xác nhận các mục tai ở trên). stage = qa. Chưa publish-ready; publish.md chưa tạo (publisher-prep sẽ kiểm dòng TTS + "làng hư cấu" khi tạo).
