# Storyboard — Một log debug làm đầy ổ cứng (EXP-06)

- **Công cụ:** Lemo-Opuscar, style `ascii-crt` (CRT ASCII Terminal, phosphor hổ phách; màu thứ hai trắng-xanh từ nhịp 10), 1080×1920, **24 fps** (ngoại lệ Lemo; chưa xác nhận trên nền tảng thật). Mã ở `video/` (Canvas 2D + WebGL2). Lời: Hải Đăng (VieNeu) `assets/audio/vo.vi/vo.json`. **Bản dựng lại 2026-12-09** (QA v1 failed: chồng mũi tên/nhãn ENOSPC, giống EXP-04); bản cũ `dataviz` ở `video-dataviz-v1/`, `exports-dataviz-v1/`.
- **Lý do chọn style:** `video/TREATMENT.md` §0 (terminal/log hợp chủ đề; khác `dataviz` của EXP-04). Đối chiếu demo ở §7.
- **Cờ giả định** "Tình huống giả định / mô phỏng" hiện **suốt phim, kể cả outro**, dải đảo màu cố định ở đỉnh khung (y ~254–298); không cảnh nào che. Tiêu đề không đứng một mình như sự kiện thật.
- **Căn giữa:** mọi cụm hình, cờ, tiêu đề, phụ đề, outro trên trục x=540. Phụ đề là dải LOG gõ từng từ theo lời, căn giữa; giữ chữ thường/hoa như script (STYLE.md in hoa: lệch có chủ ý vì maxBytes/backupCount và dấu tiếng Việt).
- **Cỡ chữ:** nhãn ≥ 30 px; phụ đề 40 px (đối xứng 720 px, mở chờ chủ kênh như các tập trước).

## Chữ trên màn hình (bảng gốc cho delta fact-check)

| # | Chữ | Nguồn (script / hình mới) | Nhịp |
|---|---|---|---|
| 1 | "Tình huống giả định / mô phỏng" (suốt phim) | script h1 | 1–14 |
| 2 | Tiêu đề: "Một log debug làm đầy ổ cứng" | tiêu đề tập (status.yaml); fact-check đã lưu ý phải kèm cờ giả định | 1, 14 |
| 3 | `app.log`; "ghi mỗi request" | script h1 | 1 |
| 4 | "ổ 10 GB" (thanh ổ); bộ đếm "ngày 0…25" (nhãn "ngày" **mới**, mô tả) | 10 GB: script h5 | 1, 5 |
| 5 | `DEBUG 10 · INFO 20 · WARNING 30 · ERROR 40` | script h2 | 2 |
| 6 | "Mặc định: WARNING"; `setLevel(DEBUG)` | script h3 | 3 |
| 7 | "Mô phỏng: 10000 request"; DEBUG 4.005.046 B (4 MB); INFO 758.890 B (0,76 MB) | script h4; MB đã có trong VO | 4 |
| 8 | "Giả định: 1.000.000 request/ngày, ổ 10 GB → ~25 ngày"; "Chỉ tính log ứng dụng" | script h5 | 5 |
| 9 | `ENOSPC` — "No space left on device" | script h6 | 6 |
| 10 | "Mô phỏng: 10000/10000 request chạy hết"; "Logging error -> stderr" (VT323 không có ký tự →; dùng `->` cho mọi mũi tên chữ, kể cả "~25 ngày" ghi "-> ~25 ngày") | script h7 | 7 |
| 11 | "Ghi file / ghi dữ liệu khác trên cùng ổ → ENOSPC"; "giả định" | script h8 (đã sửa theo fact-check) | 8 |
| 12 | "DEBUG ở production + không xoay vòng"; "By default, the file grows indefinitely" (docs RotatingFileHandler) | script h9 (đã sửa nguồn) | 9 |
| 13 | `RotatingFileHandler(path, maxBytes=200_000, backupCount=3)` (xuống dòng theo tham số, cùng token); "maxBytes hoặc backupCount = 0 → không xoay vòng" | script h10 | 10 |
| 14 | `app.log, .1, .2, .3` = 605.728 B ≤ 800.000 B; so với 4.005.046 B; "0,6 MB" | script h11 | 11 |
| 15 | "Cảnh báo khi dung lượng sắp hết"; "WARNING: disk space low (ví dụ trong docs Python)" | script h12 (câu docs đã rút khỏi VO, giữ trên hình) | 12 |
| 16 | "Không ghi thẳng: mật khẩu · token · dữ liệu cá nhân"; "Log ở partition tách khỏi hệ điều hành (OWASP)" | script h13 (đã sửa) | 13 |
| 17 | Nhãn hai ổ: "hệ điều hành", "log" | **mới** (nhãn mô tả cho hình partition) | 13 |
| 18 | "Log cần giới hạn"; "Tình huống giả định, số liệu từ mô phỏng" | script h14 | 14 |
| 19 | Dòng nguồn: "Số liệu: mô phỏng research/code/log_growth_sim.py · docs Python: logging, logging.handlers · OWASP Logging Cheat Sheet" | **mới** (ghi nguồn theo STYLE.md; tương ứng S1–S3, S6) | 1 (ngắn), 14 |
| 20 | Outro: "Follow kênh và ấn thích để không bỏ lỡ video mới!"; "Giọng đọc tạo bằng TTS (AI)" | cố định series | outro |

**Cần delta fact-check:** dòng 4 (nhãn trục), 17 (nhãn hai ổ), 19 (dòng nguồn). Các dòng còn lại là chữ của script đã pass.

## Nhịp (khoảng; mốc thật nằm ở `video/timeline.json`)
| Nhịp | Thời điểm | Hình (phép toán biểu đồ) |
|---|---|---|
| 1 | 0–6,2 | Tiêu đề + trục ngày × dung lượng + thanh ổ 10 GB + `app.log` dài ra; cờ giả định |
| 2 | 6,5–10,6 | Bốn cột mức log; DEBUG nhấn |
| 3 | 10,9–14,6 | Đường ngưỡng WARNING; `setLevel(DEBUG)` hạ ngưỡng |
| 4 | 14,9–21,7 | Morph hai cột DEBUG/INFO theo byte |
| 5 | 22–29,1 | Trục ngày: đường lên tới 10 GB ở ~25 ngày, ghi chú giả định |
| 6 | 29,4–33,8 | Chạm trần, giấy rách, ENOSPC (đỏ) |
| 7 | 34,1–41,8 | Chấm lấp đầy 10000/10000; dải stderr |
| 8 | 42,1–49,3 | Ba mũi tên ghi vào ổ đầy → ENOSPC; "giả định" |
| 9 | 49,6–55,8 | Hai nguyên nhân gộp thành file phình; câu trích docs; bút lật sang xanh |
| 10 | 56,1–63,9 | Thẻ code; highlight maxBytes, backupCount; quy tắc = 0 |
| 11 | 64,2–68,2 | Bốn ô file, trần 800.000 B, so cột 4.005.046 B |
| 12 | 68,5–70,7 | Đường cảnh báo trước trần |
| 13 | 71–77,8 | Ba mục bị gạch; hai ổ tách |
| 14 | 78,1–82,5 | Tiêu đề bị gạch, viết lại "Log cần giới hạn"; thẻ nguồn |
| outro | 83,06–85,86 | Câu outro + nhãn TTS; giữ 1,2 s |

## Kiểm bố cục
Công cụ `video/tools/layout.mjs`: chữ trong vùng an toàn, không chồng/chạm (< 12 px), nhãn ≥ 30 px. Không thay mắt người: xem frame (xem báo cáo).

## Bản dựng lại ascii-crt (2026-12-09): chữ MỚI để delta fact-check
- Dòng log trang trí ở nhịp 1, lấy từ định dạng của `research/code/log_growth_sim.py` (rút gọn, giá trị theo công thức của sim): `DEBUG request start id=N method=GET`, `DEBUG cache lookup key=items:N`, `DEBUG db query rows=N took_ms=N`, `DEBUG serialize response bytes=N`, `INFO request done id=N status=200`. Số id chạy minh hoạ, không phải số đo.
- Nhịp 1: `ổ 10 GB`, `ghi mỗi request`, `app.log`; nhịp 5: "ngày N" (bộ đếm 0→25), "giả định" (nhãn đảo màu); nhịp 6: "No space left on device" (đã có trong script h6); nhịp 7: lưới 20×5 ô `#` (mỗi ô 100 request, không có chữ), "Mô phỏng:" / "request chạy hết" (tách dòng từ "Mô phỏng: 10000/10000 request chạy hết"); nhịp 8: nhãn "cùng ổ" (từ "trên cùng ổ"), hộp `ENOSPC`; nhịp 9: dấu `+`, `|`, `v`; nhịp 13: ô `[x]`/`[ ]`, khung "hệ điều hành" / "log"; mọi mũi tên chữ dùng `->`.
- Đã bỏ so với v1: nhãn trục "dung lượng", câu ghi chú bút xanh. Mọi số vẫn từ `onscreen.json` (do `onscreen_log.py` tính).
- Cách đọc đổi (không đổi chữ): ENOSPC đọc "e no space" (trước: đánh vần E-N-O-S-P-C); nhịp 6, 8, 12, 13 đổi hạt giống: xem `pronunciation.tsv`. CẦN NGƯỜI NGHE: ENOSPC (31 s, 45 s), "Ba: nên cảnh báo" (68 s), "Bốn:" và "OWASP" (70–76 s).
