# QA — 2026-033-ds33-thu-di-qua-nhieu-tay (ds33 "Thư đi qua nhiều tay")

- **Ngày QA:** 2026-11-05 (qa-reviewer, chạy lại từ đầu trên bản render mới)
- **File kiểm:** `exports/2026-033-ds33-thu-di-qua-nhieu-tay.vi.all.mp4` (mtime 2026-11-05 00:03). Không dùng stills/contact-sheet/layout-check.json cũ.
- **KẾT LUẬN: PASSED.** 0 blocker, 0 major. Lỗi chồng hình L1/L2/L3 đã sửa (xác minh trên frame full-res). Còn minor, không chặn đăng. VO do người dùng nghe và xác nhận ổn (2026-11-05).

## Phương pháp / bằng chứng
- ffprobe + ebur128 tự chạy.
- Trích frame mới (ffmpeg) vào `/tmp/ds33qa2.*`: 84 frame tại mỗi giây 0–83 (xem đủ, ghép 3 frame/ảnh, ~640×1138 mỗi frame) + 167 frame 2fps (dùng làm dự phòng) + crop full-res 1080×1050 (vùng art+tiêu đề, y 250–1300) tại 2.0, 10.0, 11.0, 16.5, 19.5, 22.5, 25.0, 27.5, 46.0, 47.5, 52.5, 55.0, 66.5, 67.5, 77.0, 78.5s + 6 frame liên tiếp quanh 28.9–29.1s (n=693–698) và 28.5–28.75s (n=685–690).
- Tự chạy `video/tools/check-layout.mjs`: 211 frame, 0 lỗi, 0 tight, 30 cue, 0 cue >2 dòng, 0 <1.2s, 0 chồng cue. Nhận xét độc lập: kết quả này khớp với mắt nhìn ở các nhịp đã soi (không thấy chồng/đè), nhưng tool chỉ đo bounding box nên không bắt được các điểm "sát nhau" mục minor m2–m4 dưới đây.

## Trọng tâm 1 — chồng hình (đã xem từng frame ở độ phân giải lớn)
| Mốc | Kết quả |
|---|---|
| 16.5s, 19.5s (nhịp 4) | Mũi tên/hộp thư không xuyên hộp phong thư nữa (không còn phong thư trong cảnh); Cam, 2 hộp thư, bà Hai, ông Sành, chìa, tráp tách nhau rõ, không chạm. PASS (L3 đã hết) |
| 22.5s, 25s, 27.5s (nhịp 5) | Khung "người bảo chứng tôi tin" nằm giữa bà Hai và ông Sành, không đè chân/nhân vật; nhãn "giấy chứng nhận"/"lần trao đổi này" cách hộp ~25–30px; người lạ bị gạch chéo nằm giữa dấu ✓ và hộp phải, không chạm. PASS (L1 đã sửa) |
| 52.5s, 55s (nhịp 10) | Khung "danh sách CA máy bạn tin" không đè hộp CA/handshake (khe ~25px); nhãn "certificate" không chạm hộp CA; chìa+mũi tên cách hộp handshake ~20px. PASS (L2 đã sửa), xem minor m2 vì còn chật |
| Nhịp 1, 2, 3, 8, 9, 12, 13, 14 | Không chồng/đè/tràn safe zone ở mọi frame 1s đã xem; frame cross-fade chỉ là mờ dần, không có hai nội dung rõ nét chồng nhau |
| Safe zone | Chữ trong x≈66–900 (đo trên crop), tiêu đề y≈160–330, phụ đề y≈1300–1450 (<1470); art kết thúc ≈y1240. PASS |

## Trọng tâm 2 — khung 28.94–29.0s
Frame n=694 (28.917s) còn đủ nhịp 5; n=695 (28.958s): viền khung ngoài còn, thân trống chỉ có hai cartouche chữ và nhãn phụ đề (đã hết tình trạng mất viền); n=696 (29.0s): dải hoa văn đang hiện dần. Vẫn có 1 frame (~42 ms) gần trống nhưng có viền. Xem minor m1.

## Trọng tâm 3 — bỏ nét gậy/bàn tay ở nhịp 1, 3, 9
Nhịp 1: "10 quan" đổi thành "15 quan" khi người lạ đứng cạnh; nhịp 3: biểu tượng mắt (đọc trộm) rồi giá đổi, rồi người lạ đứng ở quầy; nhịp 9: tráp chuyển đỏ + dấu X + nhãn "phát hiện / cắt kết nối". Không còn nét/tay minh hoạ hành động sửa, nhưng nghĩa vẫn trọn vẹn nhờ lời đọc, tiêu đề và đổi số/màu; người lạ vẫn là bên duy nhất làm điều xấu (không gán cho lái đò/xóm Chài). So với storyboard là giảm minh hoạ, không mất nghĩa. Xem minor m3.

## Trọng tâm 4 — kỹ thuật & nội dung
| Mục | Kết quả |
|---|---|
| Kích thước/codec | 1080×1920 yuv420p; H.264 High; AAC-LC 48 kHz stereo — PASS |
| FPS | 24 (chuẩn Lemo, docs/04 cho phép, chưa xác nhận từng nền tảng; thử đăng nháp) — PASS có ghi chú |
| Độ dài | video 83.458s / audio 83.453s, trong 30–90s, khớp storyboard 83.46 — PASS |
| Loudness | −14.0 LUFS integrated, LRA 2.0, true peak −1.7 dBTP — PASS |
| Nhấp nháy | Không flash; chuyển cảnh là fade — PASS |
| SRT vs script | Ghép toàn bộ cue SRT == cột VO 14 nhịp + outro (bỏ chỉ dẫn tiếng mõ), diff rỗng, tự chạy lại — PASS. Phụ đề cháy trên video trùng chữ SRT ở mọi frame đã xem |
| On-screen vs script | Tiêu đề/cartouche/nhãn các nhịp 1–14 khớp chữ script — PASS (lệch nhỏ ở minor) |
| Outro | "Follow kênh và ấn thích để không bỏ lỡ video mới!" == `series/dinh-sinh/outro.vi.txt`; màn cuối có "Làng hư cấu / Giọng đọc TTS" — PASS |
| Disclaimer mô tả | `publish.md` có dòng làng hư cấu và dòng TTS — PASS |
| License | `assets/LICENSES.md`: VCSL CC0, VSCO CE CC0, Alfa Slab One/Noto Serif OFL, VieNeu-TTS Apache-2.0 + xác nhận chủ series; `CREDITS.md` — PASS (không kiểm nguồn gốc từng file ngoài ghi chép) |
| PII/nhạy cảm | Toàn hình vẽ, không terminal/tab/PII; bảo mật ở mức giáo dục — PASS |
| Nhãn opinion | Nhịp 13 là OPINION trong script, trên video là câu kết không kèm "theo mình" — chấp nhận theo quy ước series (m5) |
| Quy ước visual series | Hành vi xấu chỉ của người lạ; chỉ một đò; không chìa trong thư — PASS |
| VO (M1) | **Do người dùng nghe toàn bộ và xác nhận ổn (2026-11-05)**; agent QA không nghe được. `pronunciation.tsv` đã cập nhật |

## Lỗi
### Blocker / Major
Không có.

### Minor
- **m1 (28.96s):** 1 frame gần trống (chỉ viền + hai cartouche) giữa nhịp 5→6; không flash đáng kể.
- **m2 (51–57s, nhịp 10):** bố cục chật: khe giữa hộp CA/handshake và khung danh sách ~25px, khung danh sách cách phụ đề ~25px; chữ nhãn "certificate" nằm lệch, xa hộp CA; chỉ một dấu ✓ cạnh dòng "chữ ký khớp" (không có ✓ cho hai dòng kia); hình mờ nền của cảnh trước lộ phía sau chữ khung danh sách (opacity thấp). Đọc được, không chồng.
- **m3 (storyboard so với video):** nhịp 1/3/9 không vẽ bàn tay/nét sửa (xem trên); nhịp 4 không có lái đò cầm hai lá/dấu hỏi; nhịp 5 không đánh số ①②③ trên từng hộp (có ở dòng nhãn trên); nhịp 13 cartouche không màu đỏ son, không thấy con ấn đỏ góc tranh. Nghĩa không đổi.
- **m4 (75–80s, nhịp 14):** phong thư treo sát tay Cam và đè lên mép trên ô nước (~34px); chồng bát ở góc trái lơ lửng. Không đè chữ.
- **m5 (nhịp 13):** OPINION không có cụm đánh dấu trên chữ — con người cân nhắc.
- **m6 (SRT):** ngắt dòng giữa cụm ("xóm / Gốm", "bà / Hai") và nhiều dòng >42 ký tự nếu dùng SRT tải lên (phụ đề cháy đã ổn).
- **m7 (publish.md):** còn dòng "Chờ QA và nghe toàn bộ TTS" — cập nhật khi chuẩn bị đăng.

## Việc con người còn lại
1. Xem thử trên app thật (safe zone, 24fps); khai báo AI/TTS khi đăng.
2. Dọn dòng chờ QA trong `publish.md`. Publish do con người.
