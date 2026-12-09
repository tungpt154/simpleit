# TREATMENT — EXP-06 "Một log debug làm đầy ổ cứng" (Lemo-Opuscar, style `ascii-crt` = CRT ASCII Terminal, 1080×1920, 24 fps) — bản v2

Viết TRƯỚC khi mở `DEMO.md` của style (chỉ đã đọc `STYLE.md`). Lời: `assets/audio/vo.vi/vo.json` (Hải Đăng). Tình huống giả định/mô phỏng: cờ hiện **suốt phim, kể cả outro**.
Bản v1 (`dataviz`, giấy + bút chì) ở `../video-dataviz-v1/` và `../exports-dataviz-v1/` (giữ nguyên, không xoá).

## 0. Vì sao đổi và vì sao `ascii-crt`
- QA v1: hình giống mức cao với EXP-04 (cùng `dataviz`: giấy chấm, bút chì, cờ, serif). Cần style khác hẳn.
- `ascii-crt` đã đọc STYLE.md: một màn hình terminal đơn sắc hổ phách; mọi thứ là ký tự trên lưới; camera = cỡ chữ; phụ đề = dải LOG gõ từng từ; "native move: the log file" (dấu thời gian, mã lỗi, thanh tiến trình kể chuyện). Khớp chủ đề **log**: nội dung tập là chính một file log đang phình lên và một mã lỗi (`ENOSPC`).
- Đã kiểm `grep` TREATMENT/storyboard/CREDITS của 097–116: không tập nào dùng `ascii-crt` làm style chính (chỉ có dòng liệt kê trong TREATMENT của IT-22/IT-23 nói IT-11…IT-24 có dùng; không tìm thấy tập tương ứng trong 097–116; hai style kia khác hẳn: `dataviz` v1, `visual-investigation`, `thermal-camera`).
- Không phải `dataviz`, `visual-investigation`, `thermal-camera`.

## 1. Ba cấu trúc ứng viên
1. **Một màn hình, một buffer cuộn** (chat/tail liên tục): đúng "log file" nhưng 14 nhịp kỹ thuật cần sơ đồ (cột, thanh, mũi tên) mà một buffer cuộn không đủ chỗ.
2. **Sổ tay hướng dẫn hệ thống (system manual)**: chương → mục → hình ASCII; đẹp nhưng nặng "tài liệu", lệch cảm giác sự cố.
3. **Một phiên trực đêm của một máy**: lệnh gõ ra, kết quả in, màn hình xoá và vẽ lại ở mỗi nhịp (hard redraw = đổi chương); sự cố là **một lần mất điện/sốc CRT** ở ENOSPC; nửa sau (bài học) máy "khoẻ lại" khi đổi màu. Giữ ngữ pháp "terminal làm việc, từng màn một".

**Chọn #3**, mượn #1 cho nhịp 7 (dải `Logging error → stderr` cuộn dồn như buffer chứa 48.560 lần lỗi) và nhịp 1 (log tự dài ra từng dòng).

## 2. Logline và cung
Một cửa sổ terminal gõ từng dòng log DEBUG; đĩa 10 GB đầy dần; màn hình **chết một nhịp** ở ENOSPC (mất điện về "số không", rồi sáng lại với chữ đảo màu). Ở nhịp 9 gốc vấn đề hiện ra, ở nhịp 10 phosphor **đổi sang trắng-xanh lạnh (màu thứ hai, duy nhất)** và giữ đến hết: màu lạnh nghĩa là "log đã bị giới hạn". Kết: tiêu đề bị xoá bằng phím lùi, gõ lại "Log cần giới hạn"; con trỏ dừng nháy.

Cờ giả định là **một dải đảo màu cố định trên cùng** (hai hàng của lưới, ngoài lưới zoom), không nằm trong vùng bị chồng bởi bất kỳ cảnh nào.

## 3. Lưới và khung
- Khung 1080×1920, trục x=540. Vùng an toàn x 180–900, y 250–1470.
- **Lưới chữ chính**: ô 18×36 px (chữ cao tương đương 45 px, ≥ 30 px), 40 cột × 33 hàng, gốc (180, 250). Hàng 0–1: cờ giả định; hàng 2–6: tiêu đề/vùng tiêu đề; hàng 7–26: nội dung nhịp; hàng 27–32: **dải LOG** (phụ đề): vạch ngăn, nhãn đảo màu, 2 dòng ≤ 38 ký tự. Dải LOG nằm ngoài lưới zoom như dòng trạng thái (STYLE). Nội dung dùng trọn 250–1470 (không dồn nửa trên).
- Chữ hoa/thường: phụ đề **giữ chữ như trong script** (không in hoa toàn bộ): vì `maxBytes`, `backupCount`, `RotatingFileHandler` phải đúng hoa/thường, và dấu tiếng Việt in hoa ở 45 px dễ nhập nhằng. Lệch có chủ ý so với STYLE ("uppercase"), ghi ở storyboard.
- Camera = cỡ chữ: đẩy vào (cell 18 → 24) ở nhịp 6 (ENOSPC), thu ra ở nhịp 14; còn lại tĩnh.

## 4. Danh sách cảnh (mốc thật lấy từ `timeline.json`)
| # | Khoảng (≈) | Cảnh | Phép toán/lưới | Vì sao |
|---|---|---|---|---|
| 1 | 0–6,5 | Màn hình đã bật; tiêu đề gõ phím; `app.log` ghi mỗi request, các dòng log tự dài ra; thanh ổ 10 GB đầy dần | lưới chuẩn | Quy tắc hook: đủ thông tin từ khung 0 |
| 2 | 6,5–10,9 | Xoá màn hình; bảng 4 mức (`DEBUG 10 … ERROR 40`), DEBUG đảo màu | hard redraw | "Có các mức" |
| 3 | 10,9–14,9 | Vạch ngưỡng `WARNING` (mặc định) chặn hai hàng trên; gõ `setLevel(DEBUG)`, vạch rơi xuống DEBUG | nhảy ô | "Phải có người bật" |
| 4 | 14,9–22 | Hai thanh ký tự: DEBUG 4.005.046 B đầy hàng, INFO 758.890 B ngắn; "Mô phỏng: 10000 request" | thanh `#` | số đo của mô phỏng |
| 5 | 22–29,4 | Thanh ổ 10 GB nạp theo bộ đếm ngày lật chữ số; ghi chú "Giả định…" gõ tay, "Chỉ tính log ứng dụng" | bộ đếm lật | phép tính giả định |
| 6 | 29,4–34,1 | Đầy → **mất điện về số không** (đĩa im lặng, màn đen một khoảnh) → bật lại, **đẩy vào**, `ENOSPC` chữ lớn đảo màu, "No space left on device" | power cut, push-in | khoảnh khắc sốc |
| 7 | 34,1–42,1 | Lưới 10×10 chấm lấp từng hàng = 10000/10000; dưới là buffer `Logging error → stderr` cuộn | cuộn buffer | "Vẫn chạy xong" |
| 8 | 42,1–49,6 | Hai dòng ghi (file, dữ liệu khác) đi bằng `--->` vào hộp ổ đã đầy; mỗi dòng nhận `ENOSPC`; nhãn "giả định" | mũi tên ASCII (không cắt qua chữ) | lan sang các lần ghi khác |
| 9 | 49.6–56,1 | Hai dòng nguyên nhân gộp vào `app.log` phình; trích docs gõ ra | gộp | "Gốc vấn đề" |
| 10 | 56,1–64,2 | **Đổi màu phosphor** (hổ phách → trắng-xanh lạnh); thẻ code gõ; `maxBytes`, `backupCount` đảo màu; quy tắc `= 0` | đổi màu 1 lần | bài học 1–2 |
| 11 | 64,2–68,5 | Bốn ô `app.log`…`.3`; thanh bị chặn 605.728 B ≤ 800.000 B so với thanh 4.005.046 B | thanh `#` | "0,6 MB thay vì 4 MB" |
| 12 | 68,5–71 | Thanh ổ lên gần đầy thì **dòng WARNING** gõ ra trước khi chạm trần | gõ | bài học 3 |
| 13 | 71–78,1 | Ba dòng `[x]` bị gạch (mật khẩu/token/dữ liệu cá nhân); hai khối ổ tách đôi | hai khối | bài học 4 |
| 14 | 78,1–82,5 | Tiêu đề bị xoá bằng phím lùi, gõ lại "Log cần giới hạn"; dòng nguồn; thu ra | typing, pull-out | kết |
| 15 | 83–86 + giữ 1,2 | Xoá màn hình; câu outro gõ; nhãn TTS; **cờ giả định vẫn còn**; con trỏ dừng nháy | clear | cố định series |

## 5. Màu
Một phosphor hổ phách (P3) mang mọi thứ; độ sáng (mờ/thường/đậm/đảo màu) là công cụ duy nhất. **Màu thứ hai: trắng-xanh lạnh, đúng một lần** (nhịp 10) và không bị rút lại, nghĩa "đã giới hạn". Không đỏ, không xanh lá.

## 6. Cue map (nhạc/âm)
Ít nhạc: drone dưới, pulse chậm nhịp 1–5; **mất điện = im lặng tuyệt đối ~0,6 s** ở nhịp 6; sau đó lặng nhạc tới hết nhịp 9; nhịp 10 một hợp âm sáng khi đổi màu rồi pad nhẹ. Foley tổng hợp: phím gõ (spring), tiếng relay, BEL ngắn ở ENOSPC, tiếng nhiễu degauss khi bật lại. Nhạc ≥ −8 dB dưới giọng; −14 LUFS, true peak ≤ −1,5 dBTP.

(Mục "Đối chiếu demo" ở cuối viết sau khi đọc DEMO.md.)

## 7. Đối chiếu demo (viết sau khi đọc DEMO.md) — khác 6/6
| Điểm | Demo `TRANQUILITY.LOG` | EXP-06 | Khác? |
|---|---|---|---|
| Câu chuyện/dữ liệu | máy trên Mặt Trăng, thông điệp, trái đất mọc | log DEBUG làm đầy ổ, số đo mô phỏng, bài học xoay vòng | khác |
| Cấu trúc | một cung cảm xúc; chữ thành ảnh (letter fall), fractal push vào chữ M | 14 màn hình terminal nối nhau bằng xoá/vẽ lại; thanh `#`, bảng, hộp ASCII; không có chữ-thành-ảnh, không fractal | khác |
| Mở đầu | máy tắt, chấm, vạch, khung; con trỏ nháy 3 lần | màn hình đã sáng, buffer đang chạy, đủ thông tin ở khung 0 (không bật nguồn) | khác |
| Kết | kéo ra khỏi màn hình vào căn phòng, tắt về chấm | tiêu đề gõ lại, outro, con trỏ nháy tới hết (không tắt nguồn, không cảnh phòng) | khác |
| Khung và lưới | 1920×1080, 80 cột | 1080×1920, 40 cột ô 18 px, mỗi cảnh một cỡ ô; cờ giả định cố định trên cùng | khác |
| Màu thứ hai và âm | xanh-trắng cho Trái Đất; giọng máy xử lý ring-mod; Rê thứ cắt về 0 ở modem | xanh-trắng = "đã giới hạn" từ nhịp 10; giọng Hải Đăng không xử lý; nhạc tắt tuyệt đối từ lúc cắt điện (nhịp 6) tới nhịp 10 rồi Dmaj7 | khác |
Dùng lại có chủ ý: mã `term.js`/`crt.js` (engine của style), foley phím/relay/degauss, 100 BPM Rê (ngữ pháp style). Lệch có chủ ý so với STYLE: phụ đề giữ chữ thường/hoa như script (không in hoa toàn bộ) và căn giữa trục.
