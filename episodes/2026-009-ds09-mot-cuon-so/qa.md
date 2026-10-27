# QA — 2026-009-ds09-mot-cuon-so

- **File kiểm:** exports/2026-009-ds09-mot-cuon-so.vi.all.mp4 · captions/ds09.vi.srt (33 cue) · script.vi.md v3 · storyboard.md · fact-check.md (passed, re-check v3) · assets/audio/vo.vi/vo.json · assets/LICENSES.md · exports/_build/events.json
- **Ngày:** 2026-10-27 · **Vòng 1**
- **Kết quả: passed (có điều kiện: phần nghe VO/mix do người làm)** — 0 blocker, 0 major, 6 minor, 3 info.

## Spec (ffprobe + ebur128)
- 1080x1920, H.264 High yuv420p, AAC 48 kHz stereo, **24 fps** (ngoại lệ Lemo, docs/04). **1997 frame = 83.208s** (audio 83.206s), đúng storyboard, trong 30-90s.
- Loudness **-14.0 LUFS**, LRA 2.1, true peak **-1.7 dBTP**. Không clip.
- Độ sáng trung bình: chỉ có bước nhảy >12 ở 33.54/33.79 (lật sang mặt sau) và 71.88/71.92 (lật về), đúng thiết kế, không nhấp nháy lặp.
- Vàng (mẫu mỗi giây, ngưỡng màu thô): tối đa **3.6%** (<12%, <8%).
- Không file nặng bị track: exports/ và vo.vi/* bị .gitignore; video/ (untracked) chỉ 1.9 MB (js, font, tools).

## Khớp chữ / phụ đề / VO
- SRT cue 1-31 ghép lại == `text` 15 nhịp vo.json **từng ký tự (True, kiểm bằng script)**; cue 32 == outro nguyên văn "Follow kênh và ấn thích để không bỏ lỡ video mới!"; cue 33 = 2 disclaimer. Cue tuần tự, không chồng.
- "Trong hệ thống" (v3) đúng ở vo.json nhịp 7, SRT cue 16, hình (khung 34.0, 35.8).
- Chữ trên hình (đã xem khung các nhịp 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, outro): "MỘT NGỌN ĐÈN ĐỔ / cả chợ ngừng bán chịu"; "Không bán chịu"; LÀNG ĐÌNH SINH / 1.000 người; "1 cuốn sổ"; 50 NGƯỜI / nhớ trong đầu; 500 NGƯỜI / mọi câu hỏi về một cuốn sổ; 1.000 NGƯỜI / sổ hỏng, chợ dừng; 3 BẢN SỔ / ở 3 nơi; "tốn công · phải giữ cho khớp"; SINGLE POINT OF FAILURE; "điểm lỗi duy nhất (SPOF)"; Database; 1 DATABASE / 1 máy; "cả hệ thống dừng"; REDUNDANCY / nhiều bản giống nhau; REPLICATION / sao chép; Primary / Replica; "bản sao = replica"; AVAILABILITY / độ sẵn sàng; GIÁ + "thêm máy · thêm tiền · giữ cho khớp"; KHÁC VỚI LÀNG / chép tự động — nhưng vẫn có độ trễ; cartouche đỏ câu kết; TẬP SAU / Hai cuốn sổ, hai con số. Đều khớp bảng biến storyboard/script; chính tả, dấu đúng. Không số liệu nào ngoài 1.000 / 50 / 500 / 3 / 1 (minh hoạ, đã nhãn ASSUMPTION trong script).
- Chú ý: chip "hệ thống còn phục vụ được" (`avail_note`) và nhãn "1 cuốn sổ" không bắt được ở các khung đã lấy ở nhịp 11 (có thể hiện ngoài khung mẫu); không kết luận lỗi.
- Nhãn opinion: câu kết nhịp 14 nguyên văn trong VO, SRT cue 31 và cartouche đỏ. Không có đoạn EXPERIENCE trong script.

## Nội dung hình, không tạo khẳng định kỹ thuật mới
- B7: sổ nhỏ cạnh một ô Database, vòng đỏ. B8: 3 client dồn vào 1 ô, ✕ đỏ, "cả hệ thống dừng", rồi "1 DATABASE / 1 máy". B9: 3 ô Database giống hệt. B10: Primary mũi tên **một chiều** tới 2 Replica, Cam cầm trang giấy. B12: 3 hộp, dấu +, đồng xu (hình, không số tiền), dây đỏ. Không có chữ failover/promote/cluster/HA/đồng bộ/bất đồng bộ. Đạt.
- **B11 nét đứt (54.3-61.6):** Primary ✕ vĩnh viễn; mũi tên client -> Replica trái (đặc, Replica tô teal); client -> Primary nét đứt. Có một **nét đứt rất ngắn** từ Replica trái hướng góc Primary (từ ~58.0, khung 58, 60). Không nhãn, không hoàn tất, không có Replica lên vị trí Primary, không mũi tên ghi. Đọc ra "vẫn còn bản để tra, có thể thay thế" khớp VO; **không gợi failover tự động**, nhưng người xem tinh có thể đọc là "Replica sẽ thay chỗ Primary". Storyboard (vấn đề #5) đã dặn fact-checker xác nhận nhưng fact-check.md v3 chưa nhắc nét đứt này -> xem lỗi #1.
- B13: chấm chép + Primary nhiều dòng hơn Replica, khung đỏ nét đứt ở Replica phải; kết ở trạng thái chưa khớp (xem #5).

## Màu / mõ / hình
- Mõ: đúng **một** sự kiện `mo` trong events.json ở **33.62s** (trùng lật), LICENSES ghi đúng (không nghe được).
- Tách màu: ông Lành (teal) đứng sau án thư, sổ teal đặt lệch phải cách thân (B2, B3) không dính áo. Cam khăn đỏ ở B6 cách gáy đỏ các sổ, đứng trước giấy. Bà Hai (yếm đỏ) cách xa người đưa tin Dừa ở B4. Hai ô chợ/nhà B1, B5: quầy mái teal, không vàng lan tràn; vàng chỉ ở dải đất, halo đèn, bao Cam. B4 dải đất vàng hơi rộng nhưng <4% khung.
- Lửa ở mép sổ phải, cách gáy đỏ rõ (B1, B5). Khói nét chàm.
- B5 (24, 25.5): đủ bốn đoạn (chợ, cháy, ông Lành ốm, ba mặt trời + biển + ✕) trong cùng khung hai ô; dày nhưng đọc được ở khung kết (biển, hòm thư, dấu hỏi, ba mặt trời). B6 (28, 31, 33): tableau 3 mái + Cam + chip, đọc được. Chấp nhận.
- Mặt sau: một điểm đỏ tại mỗi thời điểm (vòng đỏ B7, ✕ B8, ngoặc B9, khung B10...). Chữ mono Database/Primary/Replica rõ.

## Safe zone / đọc kịp / hook
- Plaque y~260-440, tranh y~450-1320, phụ đề cartouche y~1340-1465 (không dưới 1470), không chữ ở x>900, chữ >=44px, plaque không chồng cartouche. Disclaimer y~950-1120, cách phụ đề outro.
- Hook: khung 1.0s đã có plaque "MỘT NGỌN ĐÈN ĐỔ / cả chợ ngừng bán chịu", ô dưới đèn đổ + lửa liếm sổ, ô trên quầy; khung 2.0s biển "Không bán chịu" đã hạ. Hiểu được khi tắt tiếng, đúng với nhịp 5. Khung 0.1s mới là nét đen (khối màu vào, theo thiết kế; xem info C). Hook 2.24s: đọc được, ba chuyển động liền nhau nhưng không rối.
- Phụ đề ngắn (producer tự nêu): cue 4 `sub_b2c` 1.22s (17 ký tự/s), cue 6 `sub_b3b` 1.36s (14), cue 12 `sub_b6a1` 1.34s (21 ký tự/s), cue 7 1.58s (19.6), cue 25 1.50s (19.3). Cụm ngắn, đi cùng VO đang đọc và nội dung đã có trên plaque/hình -> đọc kịp, mức tương đương ds08. Chấp nhận (minor).

## Đuôi / outro
- Khung 78.7: con ấn đã đóng, plaque chưa hiện (cách start outro 0.06s); khung 79.0: plaque 2 dòng ("Làng Đình Sinh là làng hư cấu. / Giọng đọc được tạo bằng TTS.") + phụ đề outro nguyên văn; khung 83.0 vẫn còn plaque tới hết (>4s). Outro VO xong 80.96, hình còn 2.24s. Đạt.
- SRT cue 32 (outro) 78.64-81.56; cue 33 (disclaimer) chỉ 81.60-83.15 trong SRT dù trên hình đã có từ 78.64 (info, như ds08).
- publish.md chưa có (kiểm dòng "làng hư cấu" + TTS ở publisher-prep). Nháp mô tả trong storyboard.md có đủ cả hai dòng, theo publish-notes.md.

## Tài sản / giấy phép
- assets/LICENSES.md có: VCSL (CC0), VSCO 2 CE (CC0), mõ (ghi xấp xỉ, 1 lần ở 33.62s), SFX tổng hợp bằng mã, nhạc nền, toàn bộ hình vẽ bằng mã, Alfa Slab One + Noto Serif + Noto Sans Mono (OFL, có file OFL trong video/fonts, fonts-mono), TTS VieNeu-TTS v3 Turbo (kèm xác nhận người dùng). Đủ.
- Không PII, credentials, tab/terminal trong bất kỳ khung nào (hình vẽ bằng mã). Không clickbait: hook được nhịp 5 chứng minh.

## Lỗi
| # | Timestamp | Mô tả | Hạng mục | Mức độ |
|---|---|---|---|---|
| 1 | 57.4-61.6 (khung 58, 60) | Nét đứt ngắn Replica -> Primary ("có thể thay thế") chưa được fact-check xác nhận; dễ đọc là failover/thăng cấp. Đề xuất: fact-checker xác nhận; nếu muốn an toàn tuyệt đối, bỏ nét đứt, chỉ giữ mũi tên "tra" sang Replica | Nội dung | minor |
| 2 | 33.9-72 (mặt sau, khung 41-70) | Chữ "tốn công · phải giữ cho khớp" bị **ngược** xuyên giấy mờ vẫn hiện suốt B8-B13, không mờ hẳn như storyboard (chỉ đầu B7); chồng nhẹ lên nhãn Replica (khung 56) và chip "thêm máy" (63). Có thể bị đọc nhầm là lỗi chữ. Đề xuất giảm opacity hoặc tắt sau ~B8 | Khả năng xem | minor |
| 3 | 67-71.8 (cue 29) | Phụ đề nhịp 13b "Nhưng thường vẫn trễ một chút, nên có lúc các bản chưa khớp." xuống **3 dòng** (>2 dòng quy ước), đáy cartouche sát y~1465. Vẫn trong safe zone nhưng cao hơn chuẩn | Khả năng xem | minor |
| 4 | 76.5-78.0 (B15) | Teaser: hai mái (hai hình thang xanh) lơ lửng ~130px trên sổ, không nhận ra là "đình" và "nhà ông Lành"; biểu tượng bà Hai rất nhỏ (~40px); hai nhóm vạch cách biệt (3 vs 7) chỉ rõ từ ~77.9. Ý "hai sổ ghi khác nhau" vẫn rõ nhờ phụ đề và khung đỏ | Khả năng xem | minor |
| 5 | 70-71.8 (B13) | Chỗ lệch Primary vs Replica chỉ là số dòng ledger hơi khác và khung đỏ ở đáy Replica phải; ở khung 71.6 khó thấy "Replica chưa có dòng mới" | Khả năng xem | minor |
| 6 | 26.06-27.4, 7.38-8.6, 11.38-12.74 | Ba phụ đề ngắn (1.2-1.4s); xem mục "đọc kịp" ở trên | Khả năng xem | minor |
| info A | B5, B6 | Hai nhịp dày hình; không rối ở khung kết, không đề nghị cắt | Khả năng xem | info |
| info B | Cặp độ sáng | Lật 2D để lộ nền olive ~2-3 khung ở 33.5-33.9 và 71.8-72.0 (đúng thiết kế) | Khả năng xem | info |
| info C | 0.0-0.3 | Khung đầu là nét đen, không phải thumbnail đẹp; đặt thumbnail từ ~1.5s khi đăng | Kỹ thuật | info |

## Checklist
**Nội dung**
- [x] Chữ/số trên hình khớp script đã pass.
- [x] Phụ đề == VO từng ký tự; thuật ngữ đúng chính tả.
- [ ] Giọng TTS: **chưa kiểm, không nghe được** (xem dưới).
- [ ] Mô tả bài đăng: publish.md chưa có (nháp storyboard có đủ dòng "làng hư cấu" + TTS).
- [x] Nhãn opinion giữ; hư cấu ẩn danh.
- [x] PII: không.
- [x] LICENSES đủ.

**Kỹ thuật**
- [x] 1080x1920, H.264/AAC, 83.2s; 24 fps (ngoại lệ Lemo).
- [x] -14.0 LUFS, TP -1.7 dBTP. Nhạc không lấn lời: **chưa kiểm** (không nghe được).

**Khả năng xem**
- [x] Safe zone, chữ lớn, đủ thời gian đọc (trừ các minor trên).
- [x] Hook rõ trong 3s kể cả tắt tiếng.
- [x] Không nhấp nháy mạnh.

## Cần người
1. **Nghe toàn bộ VO (QA không nghe được audio, chưa kiểm phát âm):** "Trong hệ thống" (33.8), "single point of failure", "database" (chưa có dòng trong pronunciation.tsv), "redundancy", "replication", "replica" (đọc đủ ba âm tiết, không nhầm "replication"), "availability", "Follow" (78.6), nhịp ngắt ở "—" và ":", tốc độ đều.
2. Nghe mix: mõ đúng một lần (~33.62), nhạc không lấn lời.
3. Xem chạy liền trên điện thoại: lật 33.5-33.9 và 71.8-72.0, UI nền tảng che safe zone, hook 2.24s.
4. Fact-checker xem lỗi #1 (nét đứt B11). Khai báo AI và mô tả khi đăng (publisher-prep, con người).

## Cập nhật 2026-10-27 (sau QA)
- Lỗi minor #1 (nhịp 11): đã bỏ nét đứt "ma" Replica → Primary và sfx đi kèm; chỉ còn mũi tên tra sang Replica đang sáng. Xem lại khung 58s và 60s của bản render mới: không còn nét nào đi từ Replica lên Primary.
- Theo yêu cầu của người dùng: áo ông Lành đổi sang đỏ cả tay áo (`robe: 'R'`, `sleeve: 'R'`; trước đó thử kem, rồi tay áo đen) để khác cụ Bá (trước đó thử màu giấy kem). Bản render lại: 83,208s, -14,0 LUFS, true peak -1,7 dBFS, SRT 32 cue. Chưa chạy lại toàn bộ QA; người đăng xem lại khung có ông Lành (nhịp 2–5, 14).
