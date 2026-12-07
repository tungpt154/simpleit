# TREATMENT — Authentication khác Authorization thế nào? (briefing-board, 1080×1920, 24 fps, 77,3 s)

Style: **Engineering Briefing Board** (`~/lemo-opuscar/styles/briefing-board`). Kiểm: `grep -rl briefing-board episodes/*/video/TREATMENT.md` trước khi dựng không thấy tập nào khác dùng.

## 1. Benchmark
Bảng trắng có khung, bản đồ trên tường của phim tài liệu giải thích (máy quay đi theo đường dẫn từ ô này sang ô kế, cuối cùng lùi ra thấy cả bức tường); quy ước bản vẽ kỹ thuật (đường dẫn nét đứt, nhãn đính nam châm). Chỉ lấy ngữ pháp, không sao chép.

## 2. Ba cấu trúc ứng viên
| | Cấu trúc | Hợp / không hợp |
|---|---|---|
| A | **Checklist đóng dấu từng mục dọc một bức tường 2 cột × 4 hàng**, đường dẫn Z; bản sai bị đóng dấu đỏ, bản sửa hiện sau; lùi ra toàn tường làm poster ở nhịp kết luận | Hợp: nội dung là hai câu hỏi → bản sai → bản sửa → mã 401/403 → quy tắc ở server → OWASP → tổng kết; mỗi ô một ý |
| B | **Trước/sau**: bản sai bị tẩy thành bóng mờ và bản sửa viết đè lên đúng chỗ đó | Hợp một nửa: B4/B5 là cặp trước-sau nhưng cả phim chỉ có một cặp; hai ô riêng cho phép đặt cạnh nhau trong bức tường kết |
| C | **Một số đo tăng dần tới khi vượt giới hạn** | Không hợp: tập không có đại lượng đo được (không có số liệu benchmark) |

**Chọn A** (có mượn "tẩy thành bóng mờ" của B: nét đứt Z đi qua dải kết luận được tẩy trước khi viết kết luận, ý kiến "Theo mình" được tẩy rồi thẻ outro hạ vào đúng chỗ).

## 3. Khác demo (DEMO.md đọc sau khi viết mục 1–2): ≥ 4/6
| Mục | Demo "Con tàu quyết định" | Tập này | Khác? |
|---|---|---|---|
| Chuyện & chủ đề | cầu bắc qua sông 1.000 m, tàu đâm trụ | phần mềm: hai câu hỏi authn/authz, bản code sai và bản sửa | khác |
| Đối tượng "ảnh" | ảnh thật cầu, tàu cắt nền | **không dùng ảnh**: hai hình vẽ bút dạ (thẻ nhân viên, tủ hồ sơ) + thẻ giấy code | khác |
| Cấu trúc hình | bình đồ trên, mặt đứng dưới, đường chiếu | lưới 2×4 ô + dải kết luận giữa tường, đường dẫn Z | khác |
| Phép đo | đường kích thước theo mét, thước thép | không có số đo/đơn vị; số duy nhất là hạng 1 (mực xanh) | khác |
| Kết | lùi ra từ con tàu, câu phán quyết chữ Hán | lùi ra một lần ở nhịp 9, hai dòng định nghĩa + ý kiến, rồi thẻ outro hạ vào chỗ ý kiến | khác |
| Nhạc/foley | còi tàu, ban nhạc nhỏ | bass đi bộ + gỗ + marimba, kèn trầm ở con dấu, bảng trắng, không còi | khác |
Khác: 6/6 (khung 9:16 và engine chung là phần giống).

## 4. Tường (2160×3840 board px; z=1 là 1:1, khung nhìn 1080×1920)
Cột trái tâm 540, cột phải 1620, hàng 0–3 tâm y = 500 / 1330 / 2540 / 3400, dải kết luận tâm (1080, 1920). Máy quay đặt tại (cx, cy+170) để nội dung ô nằm y 370–1150 trên màn hình, phía trên dải phụ đề (y ≥ 1324).

| Ô | Nhịp | Nội dung |
|---|---|---|
| L0 | B1 | tiêu đề 2 dòng với `≠` bằng nét mực, thẻ `Demo · dữ liệu giả`, slip 3 dòng, ✓ cạnh dòng login, vòng đỏ quanh `ghi chu Binh` |
| R0 | B2 | thẻ nhân viên (hình vẽ) + nhãn Authentication 1; mũi tên `thông thường`; nhãn Authorization 2 + tủ hồ sơ (hình vẽ); `NIST · OWASP` |
| L1 | B3 | thẻ code `login` + hai slip + nhãn dữ liệu giả |
| R1 | B4 | thẻ `get_doc_sai`, slip, con dấu đỏ, rung 6 px một lần |
| L2 | B5 | thẻ `get_doc` + tiêu đề `quy tắc của demo`, slip, `deny by default` + ✓, `OWASP` |
| R2 | B6 | hai slip 401 / 403 + nhãn (404 chỉ nói, không lên hình) |
| L3 | B7 | sơ đồ Client → Server vẽ bút dạ, thẻ `Xem` bị gỡ, ghi chú 3 dòng. Server **không** trả dữ liệu, **không** ✓ cho request (fact-check M2) |
| R3 | B8 | `OWASP Top 10:2025`, `A01 Broken Access Control`, `hạng 1` mực xanh |
| dải | B9, B10 | hai dòng định nghĩa + ghi chú "Theo mình"; outro hạ vào chỗ ghi chú |

Ảnh ẩn dụ (fact-check M1): thẻ **nhân viên có ảnh và tên** (không phải thẻ quẹt mở cửa) cho "bạn là ai"; tủ hồ sơ nhiều ngăn cho "bạn được làm gì". Cả hai vẽ bằng nét bút dạ trong code (`drawerFor('badge'|'cabinet')`), không chữ, không ảnh AI, **không có asset bên thứ ba**.

## 5. Bản đồ mốc (lấy từ `timeline.json`, Whisper)
Máy quay rời ô cũ ở (hết nhịp − 0,5 s), tới ô mới ở (đầu nhịp mới + 0,2 s); thẻ của ô mới hạ xuống ngay trước khi tới. Hạ giấy theo từ khoá: B2 "Authentication" / "Authorization"; B3 "đúng"/"sai"; B4 "An đăng nhập" → con dấu ở "nên"; B5 "kiểm tra", "admin", "còn lại", "deny"; B6 "401"/"403"; B7 "server", "trên mỗi request", "Ẩn nút" (thẻ Xem bật ra), ba dòng ghi chú theo ba mệnh đề; B8 "hạng 1"; B9 lùi ra ở 63,34–65,64 (poster giữ tới 68,9), đẩy vào z 0,68 lúc "Theo mình".

## 6. Âm thanh
| Hàng | Nội dung | Có trong mix |
|---|---|---|
| Phòng | điều hoà + xe ngoài cửa sổ, ≈ −20 dB dưới lời | có (`mix.py`) |
| Foley | bút dạ theo độ dài nét, thịch+vỗ giấy khi hạ, nam châm clack (cao độ khác nhau), thud con dấu, pop gỡ nam châm, tẩy nỉ | có (90 sự kiện từ `events.json`) |
| Nhạc | 112 BPM, Mi thứ→Đô→Rê→Si thứ→La thứ→Sol→Rê→Mi thứ; bass đi bộ + gỗ từ 0,35 s, +marimba nhịp 2, +hi-hat nhịp 3; kèn trầm trên con dấu và "hạng 1"; rộng ra ở nhịp 9; xuống dần ở outro; sample CC0 của thư viện | có |
| Mức | lời hơn nhạc 12 dB (khi đọc), nhạc duck 45 % lúc có lời; −14 LUFS bằng `scripts/loudnorm.py` (TP −2,5) | có |

## 7. Chỗ lệch có chủ ý
Xem `storyboard.md` mục "Chỗ lệch có chủ ý" và bổ sung ở `BUILD-NOTES.md`.
