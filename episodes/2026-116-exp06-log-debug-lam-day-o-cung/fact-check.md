# Fact-check — 2026-116-exp06-log-debug-lam-day-o-cung

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-12-09
- **Kết quả:** passed (0 blocker, 0 major, 5 minor)

Đã tự mở lại S1–S5 (docs Python logging, logging.handlers, OWASP Logging Cheat Sheet, errno(3), write(2)) và chạy lại code (Python 3.9.6, `python3 -I`; output khớp `output.txt`). Đọc thêm source `StreamHandler.emit`/`Handler.handleError` của Python 3.9.6 để xác định phạm vi hàng 7.

## Khẳng định

| # | Khẳng định | Vị trí | Loại | Nguồn | Verdict | Mức | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | Tình huống giả định: bật DEBUG, ghi mọi request vào 1 file, vài tuần sau đầy ổ | VO h1 | ASSUMPTION | S6 | verified (có nhãn ngay frame đầu) | — | "Vài tuần" khớp ~25 ngày ở h5. |
| 2 | DEBUG 10 · INFO 20 · WARNING 30 · ERROR 40; DEBUG là chi tiết cho dev chẩn đoán | VO/hình h2 | FACT | S1 | verified (bảng level khớp nguyên văn) | — | |
| 3 | Logger gốc mặc định WARNING nên DEBUG phải có người bật | VO h3 | FACT | S1 | verified ("the root logger is created with level WARNING") | — | |
| 4 | 10000 request ≈ 4 MB DEBUG, 0,76 MB INFO | VO/hình h4 | FACT (mô phỏng) | S6 | verified: 4.005.046 B → 4 MB; 758.890 B → 0,76 MB | — | Giữ cụm "trong mô phỏng". |
| 5 | 1.000.000 req/ngày, ổ 10 GB, đầy ~25 ngày | VO/hình h5 | ASSUMPTION | S6 | verified: 10e9/400,5e6 = 24,97. (Nếu 10 GiB thì 26,8; vẫn "khoảng 25") | — | Nhãn giả định + "chỉ log ứng dụng" đã có. Giữ. |
| 6 | Ghi khi ổ hết chỗ trả ENOSPC "No space left on device" | VO/hình h6 | FACT | S4, S5 | verified (errno(3) và write(2) khớp) | — | Chỉ ghi tên, không số 28: đúng (man page nói số khác nhau theo hệ). |
| 7 | Python logging không làm chương trình sập; chỉ in lỗi ra stderr; 10000 request chạy xong | VO h7 | FACT (mô phỏng) | S1, S6 | partially: đúng với mặc định và handler chuẩn. Chạy lại: 10000/10000, 48.560 lần "Logging error". Source: `emit` bắt `Exception` rồi gọi `handleError`, `raiseExceptions=True` in traceback ra stderr, không ném lại. Ngoại lệ: `RecursionError` được ném lại; handler tự viết không gọi handleError; `raiseExceptions=False` thì im lặng. Mô phỏng dùng `StreamHandler` + stream giả, không phải FileHandler thật, nhưng FileHandler kế thừa cùng `emit`. Docs S1 chỉ nói handleError xử lý lỗi vì người dùng quan tâm lỗi ứng dụng hơn; không có câu "không bao giờ ném". | minor | Câu "không làm chương trình sập" đứng trước "Trong mô phỏng" hơi tuyệt đối. Đề xuất: "Mặc định, Python logging không làm chương trình sập: lỗi ghi log chỉ được in ra stderr. Trong mô phỏng, 10000 request vẫn chạy xong." Phạm vi cần giữ: handler chuẩn của thư viện, Python 3.9.6, `raiseExceptions` mặc định. |
| 8 | Các lần ghi khác (file, dữ liệu) cũng gặp ENOSPC; cách dịch vụ dừng là giả định | VO h8 | FACT + ASSUMPTION | S5 | verified phần ENOSPC; phần suy ra đã gắn nhãn giả định | minor | Thêm "trên cùng ổ/filesystem đó" để đúng với S5 ("device containing the file"). Ghi file trên ổ khác không bị. |
| 9 | Gốc: DEBUG ở production + file không xoay vòng; "By default, the file grows indefinitely" | VO/hình h9 | FACT | S2 | verified, câu trích đúng nguyên văn | minor | Câu này nằm ở mục RotatingFileHandler (maxBytes/backupCount mặc định 0). Trên hình nên ghi "docs RotatingFileHandler" để khỏi hiểu là thuộc tính chung của mọi handler. "DEBUG ở production" là diễn giải trong tình huống giả định, không phải phát biểu của docs. |
| 10 | `RotatingFileHandler(path, maxBytes=200_000, backupCount=3)`; một trong hai bằng 0 thì không xoay vòng | VO/code h10 | FACT | S2 | verified (chữ ký và câu "if either ... is zero, rollover never occurs" khớp). Code chạy được. | — | "Level hợp lý" đã nhãn OPINION: đạt. |
| 11 | 200000 B + 3 file cũ giữ ~0,6 MB thay vì 4 MB; 605.728 B ≤ 800.000 B | VO/hình h11 | FACT (mô phỏng) | S2, S6 | verified (605.728 → 0,6 MB). Trần 800.000 = maxBytes×(backupCount+1) suy ra từ mô tả S2 (file đang ghi + tối đa backupCount file cũ) | — | Giữ cụm "trong mô phỏng"; không nói 0,6 MB là con số chung. |
| 12 | Docs Python lấy "disk space low" làm ví dụ WARNING; nên cảnh báo khi sắp hết dung lượng | VO h12 | FACT + OPINION | S1 | verified: ví dụ khớp S1; "nên cảnh báo" nhãn OPINION trong bảng | minor | VO phải nghe ra là lời khuyên ("nên"), đừng nói như điều docs yêu cầu. Câu hiện tại "Ba: cảnh báo khi dung lượng sắp hết. Docs Python lấy ... làm ví dụ" tách được hai ý: đạt. Không số ngưỡng: đạt. |
| 13 | Thường không nên ghi thẳng mật khẩu, token, dữ liệu cá nhân vào log (OWASP) | VO/hình h13 | FACT | S3 | verified ("should usually not be recorded directly in the logs"; danh sách gồm access token, mật khẩu, PII) | — | Đúng giọng "thường không nên". |
| 14 | OWASP khuyên dùng partition riêng cho log | VO/hình h13 | FACT | S3 | partially: OWASP viết "preferable to use a separate partition than those used by the operating system" (tách khỏi partition của hệ điều hành, mục nơi lưu log file-system) | minor | Sửa nhẹ: "OWASP ưu tiên đặt log ở partition tách khỏi hệ điều hành". Hình "Partition riêng cho log (OWASP)" tạm chấp nhận nhưng dễ hơn nếu ghi chính xác. Không gán rotation cho OWASP: đạt. |
| 15 | Log là công cụ chẩn đoán, không phải thùng rác vô hạn | VO h14 | OPINION | — | đã nhãn | — | |

## Code
- File: `research/code/log_growth_sim.py` · Môi trường: Python 3.9.6, macOS, chỉ thư viện chuẩn · Chạy lại: thành công, mọi số trùng `output.txt` (4005046 / 758890 / 605728 / 400,5 B/request / 5,28x / 24,97 ngày / 10000/10000 / 48560 / errno 28) · Khớp lời nói: có.
- Làm tròn: 4.005.046 → 4 MB; 758.890 → 0,76 MB; 605.728 → 0,6 MB: đúng. 25 ngày: đúng với 10 GB = 10^10 B.
- Hạn chế (đã nêu trong script): mô phỏng dùng định dạng log giả định; ENOSPC dùng ổ ảo, không phải ổ thật; chạy trên 3.9.6 trong khi docs hiện 3.15 (không dùng số phiên bản trên hình: đạt).

## Hook & tiêu đề
- Được nội dung chứng minh: có. Hook #1 là tình huống có nhãn giả định ngay frame đầu, các phần sau được S1, S2, S6 chống đỡ. Tiêu đề "Một log debug làm đầy ổ cứng" không khẳng định sự cố thật; phải kèm nhãn "giả định/mô phỏng" trong thumbnail/caption, không để tiêu đề đứng một mình như sự kiện thật.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII (không tên công ty, IP, domain; path trong code mô phỏng là generic).
- [x] Không phải EXPERIENCE thật: là tình huống giả định, không cần checklist ẩn danh; không có dữ liệu thật nào.
- [x] Nội dung bảo mật ở mức phòng thủ (không log dữ liệu nhạy cảm, partition riêng); không có exploit, không CVE. Không gán sai cho OWASP: rotation không được gán cho OWASP.
- Nhãn OPINION/ASSUMPTION: đủ ở h1, h5, h8, h10, h12, h14.

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 5 (h7 phạm vi "mặc định/handler chuẩn", h8 "cùng ổ", h9 ghi rõ nguồn là RotatingFileHandler, h12 giọng "nên", h13 "partition tách khỏi hệ điều hành").
- Ngoài phạm vi fact-check, cần làm ở bước sau: đo thời lượng VO bằng render.py (script đã cảnh báo vượt 82s), nghe kiểm phát âm thuật ngữ tiếng Anh.

## Cập nhật sau gate (2026-12-09, bước production; chỉ đổi từ/rút gọn, không thêm khẳng định mới)

Đã áp 5 đề xuất minor vào `script.vi.md` (v1 → v1.1):

| Hàng | Thay đổi |
|---|---|
| 7 | VO dùng đúng câu fact-checker đề xuất: "Nhưng mặc định, Python logging không làm chương trình sập: lỗi ghi log chỉ được in ra stderr. Trong mô phỏng, 10000 request vẫn chạy xong." (phạm vi: handler chuẩn, Python 3.9.6, `raiseExceptions` mặc định; nhãn "Mô phỏng" trên hình giữ nguyên) |
| 8 | Thêm "trên cùng ổ đó" ở VO; hình: "Ghi file / ghi dữ liệu khác trên cùng ổ → ENOSPC" |
| 9 | Hình ghi nguồn câu trích: "(docs RotatingFileHandler)" thay cho "(docs Python)" |
| 12 | VO: "Ba: nên cảnh báo khi dung lượng sắp hết." (giọng lời khuyên; câu docs vẫn tách riêng) |
| 13 | VO và hình: "OWASP ưu tiên đặt log ở partition tách khỏi hệ điều hành" thay cho "khuyên dùng partition riêng" |

**Rút lời đọc sau khi đo TTS (2026-12-09, chỉ xoá; lần đo đầu: lời đọc kết thúc 86,06 s, tổng ~89,5 s, vượt mục tiêu 82/88 s):**

| Hàng | Cụm bị xoá khỏi VO | Còn trên hình | Hedge/cờ có bị mất không |
|---|---|---|---|
| 11 | "200000 byte và 3 file cũ" (VO còn: "Trong mô phỏng, giữ log ở khoảng 0,6 MB thay vì 4 MB.") | Có: code `maxBytes=200_000, backupCount=3` (hàng 10) và dòng `app.log, .1, .2, .3 = 605.728 B ≤ 800.000 B` | Không: cờ "Trong mô phỏng" vẫn nói và hiện |
| 12 | "Docs Python lấy disk space low làm ví dụ cho WARNING." (VO còn: "Ba: nên cảnh báo khi dung lượng sắp hết.") | Có: nhãn "WARNING: disk space low (ví dụ trong docs Python)" | Không: giọng "nên" (lời khuyên, OPINION) giữ nguyên; nguồn S1 vẫn hiện trên hình |


## Delta chữ trên hình (2026-12-09, sau khi dựng; fact-checker độc lập)

Phương pháp: đọc bảng "Chữ trên màn hình" (storyboard.md), `video/film.js`, `research/code/output.txt`, `onscreen_log.py`, `exports/subtitles_vi.srt`; trích frame từ `exports/exp06-log-debug-lam-day-o-cung.vi.mp4` (87,79 s) và xem trực tiếp.

| Chữ | Đối chiếu | Verdict | Mức |
|---|---|---|---|
| Việc xoá hàng 11 ("200000 byte và 3 file cũ") | Script v1.1 và SRT còn "Trong mô phỏng, giữ log ở khoảng 0,6 MB thay vì 4 MB." Cờ giả định còn nguyên; code `maxBytes=200_000, backupCount=3` và dòng 605.728 B ≤ 800.000 B vẫn trên hình (frame 66,5 s) | OK | - |
| Việc xoá hàng 12 (câu docs "disk space low") | VO còn "Ba: nên cảnh báo khi dung lượng sắp hết." (lời khuyên, đúng OPINION). Nhãn "WARNING: disk space low (ví dụ trong docs Python)" chỉ còn trên hình, ghi rõ là ví dụ của docs, không ngụ ý hơn | OK | - |
| Nhãn trục "ngày" (frame 25 s) | Trục 0–30, đường tới trần 10 GB khoảng ngày 25; khớp phép tính giả định 24,97 ngày trong output.txt; chú thích "Giả định: 1.000.000 request/ngày, ổ 10 GB" nằm cạnh đồ thị | OK | - |
| "hệ điều hành" / "log" (frame 77,3 s) | Nhãn mô tả hai ổ, kèm "(OWASP)" ở dòng "Log ở partition tách khỏi hệ điều hành", đúng cách nói đã sửa ở hàng 13 | OK | - |
| "Số liệu: mô phỏng log_growth_sim.py" | Có thật tại research/code, S6. Hiện suốt phim dưới cờ giả định (đúng cả cho đoạn không có số, vô hại) | OK | - |
| Ba dòng nguồn cuối phim | "docs Python: logging", "docs Python: logging.handlers", "OWASP Logging Cheat Sheet" chỉ là danh sách nguồn, không có chữ nào ngụ ý OWASP khuyên rotation; OWASP chỉ gắn với partition (hàng 13) | OK | - |
| Tiêu đề "Một log debug làm đầy ổ cứng" bị gạch | Cờ "Tình huống giả định / mô phỏng" hiện liên tục ở đỉnh khung, kể cả khung đầu và khung cuối; ngay sau gạch là "Log cần giới hạn" và "Tình huống giả định, số liệu từ mô phỏng". Không ngụ ý sự cố thật | OK | - |
| Bộ đếm "N/10000" | Code: `${n*100}/10000`, kết thúc 10000/10000, khớp output.txt ("chạy hết 10000/10000") | OK | - |
| Thẻ code | `RotatingFileHandler(` / `path,` / `maxBytes=200_000,` / `backupCount=3)`; tên tham số và khớp output.txt (maxBytes=200000, backupCount=3). Xuống dòng theo tham số, cùng token. Tham số đúng docs [S2]. Ghi chú: `path` là tên giả của tham số `filename` (docs: `RotatingFileHandler(filename, mode='a', maxBytes=0, backupCount=0, ...)`); với dòng chữ ký trên hình thì đây là cách viết tắt chấp nhận được, vì thẻ không gọi tên tham số `filename` | OK (ghi chú) | minor |
| "0,6 MB", "4 MB", 4.005.046 B, 605.728 B, 800.000 B, 758.890 B/0,76 MB | `onscreen.json` sinh từ output.txt có assert: 605728 → 0,6; 4005046 → 4; 758890 → 0,76; 200000×4 = 800000 | OK | - |
| Phụ đề "10000" / "1000000" so với hình "1.000.000" | SRT viết "10000 request" (hình "10000 request", nhất quán) nhưng "1000000 request" (hình "1.000.000"). Cùng giá trị, khác định dạng; đúng quy ước "digits in subs" của series | Không phải lỗi sự thật | minor |

Phát hiện phụ (không phải fact, chuyển QA): khung chuyển cảnh ở khoảng 83,7 s cho thấy dòng "Tình huống giả định, số liệu từ mô phỏng" chồng lên cờ giả định và dòng "Số liệu…" trong thoáng chốc khi trang cuộn; ba dòng nguồn hiện mờ khá nhạt. Nên để qa-reviewer xem lại.

**Kết luận:** passed. Không có blocker/major; 2 minor (tên `path` thay cho `filename` trong thẻ code; "1000000" ở phụ đề so với "1.000.000" trên hình, tuỳ chọn thống nhất bằng dấu chấm hoặc giữ theo quy ước). `gates.fact_check` giữ nguyên `passed`.


## Delta bản ascii-crt (2026-12-09; fact-checker độc lập)

Phương pháp: đọc mục "Bản dựng lại ascii-crt" (storyboard.md), `video/TREATMENT.md`, `video/onscreen.json`, `research/code/output.txt`, `onscreen_log.py`, `log_growth_sim.py`, S5 trong `sources.md`; so `script.vi.md` với `assets/audio/vo.vi/vo.json`; trích frame từ `exports/exp06-log-debug-lam-day-o-cung.vi.mp4` (87,46 s) tại 5, 20, 26, 27, 29, 31, 33, 36, 45, 48, 55, 66, 69, 74, 80, 85 s và xem trực tiếp.

| Chữ / hạng mục | Đối chiếu | Verdict | Mức |
|---|---|---|---|
| VO không đổi chữ | 16 nhịp: `text` trong vo.json khớp từng chữ với cột VO của script.vi.md; `tts_text` chỉ đổi cách đọc (DEBUG -> dee bug, ENOSPC -> e no space, số/đơn vị thành chữ, stderr -> standard error, OWASP -> Oh wasp, "= 0" -> "bằng không"), không đổi nghĩa/hedge. "Giả định", "Trong mô phỏng", "Dịch vụ dừng ra sao là giả định" còn nguyên | OK | - |
| Dòng log trang trí (5 s) | Khuôn dòng khớp `log_growth_sim.py` (request start / cache lookup / db query / serialize / request done). Không có timestamp, host, IP, user, đường dẫn thật; id chỉ là số chạy. Cờ "Tình huống giả định / mô phỏng" hiện trong cùng khung, tiêu đề + VO nói "giả định, mô phỏng" nên không ngụ ý log/sự cố thật. Không PII | OK | - |
| Bộ đếm "ngày N" (26 s, 29 s) | Đếm 0 -> 25; output.txt: 24,97 ngày, assert `round==25`. Dòng "Giả định: 1.000.000 request/ngày, ổ 10 GB -> ~25 ngày" + "Chỉ tính log ứng dụng" + nhãn đảo màu "giả định" đều có | OK | - |
| Ký hiệu "~25" (27 s) | Font điểm ảnh vẽ "~" trông như "N" nhỏ ("N25 ngày"); người xem có thể không hiểu là "xấp xỉ". Không sai số, chỉ khó đọc | OK (ghi chú) | minor |
| "ổ 10 GB", "app.log", "ghi mỗi request" (5 s) | Khớp kịch bản giả định và S6 | OK | - |
| "ENOSPC" + "No space left on device" (31/33 s) | Có trong script h6; S4/S5. Không viết số 28 trên hình | OK | - |
| Nhịp 7: "Mô phỏng:" + lưới 20x5 + "Logging error -> stderr" | Lưới 100 ô x 100 request = 10000/10000 khớp output.txt ("chạy hết 10000/10000"); nhãn "Mô phỏng:" nằm trên. Cuộn lỗi chỉ là hình minh hoạ, không có số 48.560 | OK | - |
| Nhịp 8: "cùng ổ", hộp ASCII, "ghi file" / "ghi dữ liệu khác", ENOSPC (45, 48 s) | S5: ENOSPC khi "device containing the file ... has no room" = cùng thiết bị. Hộp ENOSPC không viết 28. Câu "Dịch vụ dừng ra sao là giả định" hiện trên hình, cờ giả định ở đỉnh. Không ngụ ý dịch vụ cụ thể sập | OK | - |
| Nhịp 9: `+`, `|`, `v`, "By default, the file grows indefinitely (docs RotatingFileHandler)" | Trích đúng S2; cấu trúc gộp hai nguyên nhân khớp VO | OK | - |
| Nhịp 11 (66 s): 605.728 B <= 800.000 B, 0,6 MB, "so với 4.005.046 B" | Khớp output.txt và onscreen.json. Thanh `####` (4/16 ô) cho 0,6 MB so với 16 ô cho 4 MB: tỷ lệ thật 0,15 (~2,4 ô), vẽ hơi lớn hơn | OK (ghi chú) | minor |
| Nhịp 12: "Cảnh báo khi" + thanh tới gần đầy | Cùng ý lời khuyên "nên" (OPINION), không có số % | OK | - |
| Nhịp 13 (74 s): ô `[x]` mật khẩu / token / dữ liệu cá nhân; "hệ điều hành" / "log" | `[x]` nằm dưới tiêu đề "Không ghi thẳng:" nên đọc đúng nghĩa (đã đánh dấu cấm); VO "thường không nên". Hai khung đúng hàng 13 (OWASP chỉ gắn với partition) | OK | - |
| Dòng nguồn cuối | Chỉ liệt kê docs Python / OWASP; không có chữ nào ngụ ý OWASP khuyên rotation | OK | - |
| Cờ giả định mọi khung (kể cả outro, 85 s) | Dải vàng "Tình huống giả định / mô phỏng" hiện ở tất cả 16 khung đã kiểm, gồm outro | OK | - |
| Các số khác: 4.005.046 / 758.890 / 605.728 / 800.000 B; 0,6 / 4 / 0,76 MB; 10000/10000 | Khớp output.txt, onscreen.json do `onscreen_log.py` sinh có assert | OK | - |
| `->` thay `→` | Mọi mũi tên chữ dùng `->`; không đổi nghĩa | OK | - |

Phát hiện phụ (chuyển QA, không phải fact): ENOSPC đọc "e no space" (31 s, 45 s), "Ba:", "Bốn:", OWASP (68-76 s) vẫn CẦN NGƯỜI NGHE theo pronunciation.tsv.

**Kết luận delta:** passed. Không blocker/major; 2 minor (ký hiệu "~" khó đọc ở dòng "~25 ngày"; thanh 0,6 MB vẽ 4/16 ô thay vì ~2/16). Chữ VO không đổi so với bản đã pass. `gates.fact_check` giữ nguyên `passed`.
