# QA — 2026-010-ds10-hai-cuon-so-hai-con-so

- **File kiểm:** exports/2026-010-ds10-hai-cuon-so-hai-con-so.vi.all.mp4 · captions/ds10.vi.srt (33 cue) · script.vi.md v2.2 · fact-check.md (passed, re-check v2.2) · assets/audio/vo.vi/vo.json (15 nhịp) · assets/LICENSES.md · exports/_build/events.json · storyboard.md · publish.md
- **Ngày:** 2026-10-28 · **Vòng 2 (sau dựng lại: ông Lành áo đỏ, 1.000 người, bổ sung nét vẽ)**
- **Kết quả: passed (có điều kiện: phần nghe VO/mix do con người)** — 0 blocker, 0 major, 6 minor, 2 info.
- **QA KHÔNG nghe được audio.** Phát âm/mix/mõ nghe thật nằm ở mục "KHÔNG kiểm được".

## Spec (ffprobe + ebur128)
- 1080x1920, H.264, AAC 48 kHz stereo, **24 fps** (ngoại lệ Lemo, docs/04), duration **80.917s** (frame 1942, khớp storyboard). Trong 30-90s.
- Loudness **-14.0 LUFS**, LRA 2.1 LU, true peak **-1.7 dBFS** (đạt -14 / <= -1 dBTP).
- events.json: đúng **một** sự kiện `mo` tại **33.62s** (gap 33.50-33.80, lúc lật mặt sau), khớp storyboard (frame 807). Chỉ đọc log.

## Khớp chữ / phụ đề / VO
- SRT 33 cue tuần tự, không chồng, mỗi cue <= 2 dòng. Cue 1-31 ghép lại khớp `text` 14 nhịp đầu của vo.json (đọc đối chiếu: "một nghìn người" ở cue 2 và cue 6, đúng v2.2); cue 32 = "Follow kênh và ấn thích để không bỏ lỡ video mới!" nguyên văn (start 76.34 = beat 15 start); cue 33 = 2 disclaimer ("Làng Đình Sinh là làng hư cấu." / "Giọng đọc được tạo bằng TTS."). Cue 16 đúng câu dẫn "Trong hệ thống".
- **Không còn "1.500" / "nghìn rưỡi"** trên hình hay SRT: khung 6s "1.000 người", khung 14s "1.000 NGƯỜI / bản đình chậm nửa ngày", khung 3.5s VO "một nghìn người". (Còn "1.500" chỉ trong lịch sử fact-check.md, không phải script hiện hành.)
- Chữ trên các khung đã xem khớp script v2.2: "SÁNG: ĐÃ TRẢ / Chiều: "còn nợ"", "LÀNG ĐÌNH SINH", "GHI Ở NHIỀU NƠI → ba sổ lệch nhau", "CHỈ SỔ CHÍNH ĐƯỢC GHI", "2 bản kia: chỉ để tra", "REPLICATION LAG", "LEADER–FOLLOWER", "leader (= primary): nhận ghi", "READ-YOUR-WRITES", "KHÁC VỚI LÀNG / thường rất nhanh — nhưng không bằng 0,", "TẬP SAU / Sổ chính ngập nước". Đúng dấu, đúng thuật ngữ.
- Nhãn opinion: câu kết nhịp 13 còn nguyên trong VO/SRT. Không có đoạn EXPERIENCE.
- Mô tả (publish.md) có dòng "làng hư cấu" + ghi chú TTS, cả ba nền tảng. Outro + disclaimer trên hình khung 79s (plaque 2 dòng, ấn) đúng.
- Không PII/bí mật trên mọi frame đã xem.

## Khung đã xem ở độ phân giải đầy đủ (13 mốc)
| Giây | Nhận xét |
|---|---|
| 0.5 | Hook rõ khi tắt tiếng (plaque + bà Hai giơ biên nhận + sổ). Mái đình đang tô dở (loang teal, mép sần), nét viền khép kín, chấp nhận như chuyển động vào. |
| 3.5 | Nhịp 2 gần trống: chỉ plaque + dải đất + đường chấm (xem lỗi #1). |
| 6 | Hàng 8 mái nhỏ đã hiện, nhưng vẫn chưa có ba sổ (VO "ba bản" đã đọc từ ~5.1). Cartouche "1.000 người" đúng. |
| 14 | Cam + chồng trang rõ, nét khép, mặt trời nét đen. Nửa dưới phải trống nhưng chấp nhận. |
| 22 | Ba nhân vật (ông Lành áo đỏ, bà Hai, người đội nón) tách rõ khỏi nền giấy; ba nhà viền kín; mũi tên chấm + tờ giấy; bút cầm tay đọc được. |
| 28 | Ông Lành áo đỏ tách nền tốt; ba biển (bút/mắt/mắt) rõ. Đường nền dưới ba nhà có đoạn hở nhỏ (xem #2). |
| 31 | Có dấu tick, bậc cân nối biển; 3 người đội nón + bà Hai + ông Lành; phụ đề đang cross-fade (chữ mờ, đúng chuyển cảnh). |
| 36 | Mặt sau: ảnh mặt trước còn mờ xuyên giấy rõ (xem #3); Cam trên mũi tên nhỏ, đồng hồ cát nét đen, không chữ xuyên. |
| 44 | Leader/Follower: hộp Follower trái sát lề trái (~70px), chữ "Follower" dính mép khung trái. Bút lông vẽ rõ hơn bản cũ. Chip leader (= primary) đủ chữ. |
| 56 | Read-your-writes: Leader + bà Hai + hai ô nét đứt rỗng; mũi tên đọc chưa hiện (đang dựng), nửa dưới trống. |
| 66 | Khác với làng: hai đồng hồ cát (trái nhỏ ~60px, phải lớn), chồng trang trên mũi tên phải; chip đang gõ dòng 1-2 (dòng 3 chưa hiện, đúng thiết kế). Đồng hồ cát trái nhỏ như cũ. |
| 75 | Teaser: nhà sàn, sổ trên chạn, "nước" là dải teal có gợn sóng (đã có màu, tốt hơn vòng 1), hai mái xa. Nét khép. |
| 79 | Ấn + plaque disclaimer 2 dòng, đúng chữ, trong safe zone. |

Viền hở / nét cắt / tô không nét: không thấy lỗi nặng ở 13 khung. Màu tách: ông Lành áo đỏ đứng ngoài vùng teal, không dính sổ; vàng chỉ ở dải đất/nón/túi.

## Safe zone / hook / nhấp nháy
- Plaque y ~255-440, phụ đề y ~1305-1460, chữ >= 44px, không chữ ở sát lề phải. Hộp `Follower` trái sát lề (~70px) nhưng chưa ra ngoài.
- Hook trong 3s đầu hiểu được khi tắt tiếng. Nhấp nháy: lật mặt trước/sau theo thiết kế (không đo lại vòng này; không thấy dấu hiệu lặp nhanh qua các khung).

## Lỗi
| # | Timestamp | Mô tả | Mức độ |
|---|---|---|---|
| 1 | ~2.8-6.2 (B2) | Hơn 3s đầu nhịp 2 chỉ có plaque + dải đất; ba mái/sổ hiện trễ so với VO "ba bản: nhà ông Lành, ở đình, nhà cụ Bá". Tắt tiếng dễ lướt qua. Đề xuất: đưa mái/sổ vào sớm hơn. | minor |
| 2 | ~28-31 (B6) | Đường nền dưới ba nhà có đoạn hở/cụt nhỏ (khoảng x 320 và x 900, y ~735-760); bàn đạp tick/mũi tên nhỏ khó nhận ở ~30s. | minor |
| 3 | 36-38.5 (B7) | Hình mặt trước mờ xuyên giấy còn rõ, chồng lên Primary/Replica và đồng hồ cát (hàng người, ông Lành, bà Hai). Không có chữ xuyên. | minor |
| 4 | 43-52 (B8-B9) | Hộp `Follower` trái sát lề trái, chữ "Follower" chạm mép khung. | minor |
| 5 | 62-69 (B12) | Đồng hồ cát nhỏ bên Follower trái ~60px; khác biệt nhanh/chậm chủ yếu dựa chip chữ. | minor |
| 6 | 56-59 (B10) | Khung 56s nửa dưới trống, mũi tên đọc chưa hiện khi VO đã nói "đọc lại ở máy chính" (hiện sau). | minor |
| info A | assets/LICENSES.md | Ghi mõ ở 33.94s và nhạc ~81.2s; thực tế events.json/storyboard là 33.62s và 80.92s. Cần đồng bộ tài liệu (không ảnh hưởng video). | info |
| info B | exports/ | Có file thừa `...vi.all copy.mp4` (bản 22:15 cũ). Nên xoá/di chuyển để tránh nhầm khi đăng. SRT cue 30 dài 65 ký tự một dòng (video dùng cartouche nên không ảnh hưởng). | info |

Storyboard.md: mốc đã cập nhật v2.2 (frame 1942, mõ 33.62); không phát hiện mốc cũ lệch đáng kể trong phần đã grep. Một số thông số vị trí (y, x) trong bảng có thể khác bản dựng lại có nét bổ sung: minor, không chặn.

## KHÔNG kiểm được
- Nghe VO: phát âm thuật ngữ (replication lag, leader–follower, eventual consistency, read-your-writes), nhịp ngắt, đồng âm.
- Nghe mix: nhạc có lấn lời không, tiếng mõ (chỉ biết có 1 sự kiện trong log, 33.62s).
- Chuyển động thật (chỉ xem 13 khung tĩnh): viền hở/nét cắt giữa các khung, độ nhấp nháy khi lật, thời gian đọc từng chip.
- Hiển thị thật trên điện thoại / UI từng nền tảng (safe zone UI).
