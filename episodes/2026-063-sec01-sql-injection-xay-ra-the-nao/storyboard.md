# Storyboard — SEC-01 SQL Injection xảy ra như thế nào? (ascii-crt, 1080×1920, 24 fps)

> **Sửa sau QA lần 1 (2026-11-30, chưa được kiểm độc lập lại):** (1) S7 bảng "cấu trúc │ giá trị": tách lưới riêng `S7T` (x0 = 540 − 13,5·26 = 189) nên vạch dọc đúng x=540, bảng 189–891 (trước: tâm 568, vạch dọc 580, tới 907; dời trái ≈ 28–40 px, không đổi chữ/cỡ chữ). (2) S9 khung `db.execute(q, (n, p))`: lưới riêng `S9B` căn theo nét mực → tâm 540 (trước 515,5; dời phải ≈ 24,5 px); nhãn TTS và ba dòng chữ S9 giữ nguyên. (3) Con trỏ khối bị kẹp ≤ x=900 (thu hẹp thành thanh ở mép phải khi cần). (4) Phụ đề cụm 12/17/28 gõ nhanh hơn (mốc cụm không đổi) để chữ đủ hiện ≥ 1,0 s. (5) Degauss đầu S6 sớm 0,25 s, nhỏ hơn (0,75 → 0,4). (6) LICENSES.md: font không phủ ✗ (hiển thị ×). Không có chỗ lệch tâm có chủ ý nào mới; giữ nguyên các lệch đã khai bên dưới (cận cảnh S4).

Công cụ: Lemo-Opuscar, style `ascii-crt` (CRT ASCII Terminal). Treatment: `video/TREATMENT.md`. Mọi chữ là glyph đơn cách (JetBrains Mono) trên lưới ô; không sprite, không vector tự do. Thời gian theo `assets/audio/vo.vi/vo.json` (tổng 84,6 s, DUR 86,1 s), có hai khoảng lặng thêm bằng `--gap-before 4=1.3 --gap-before 6=1.3`.

## Chữ trên màn hình (liệt kê MỌI chữ/số hiện trên hình; fact-checker kiểm bảng này)

Nguồn code/kết quả: `research/code/demo.py` + `output.txt` (Python 3.9.6, SQLite 3.54.0). "Cột On-screen" = cột On-screen của `script.vi.md`. Mọi dòng code ≤ 27 ký tự. Chuỗi demo `' OR '1'='1` chỉ trên bảng giả SQLite in-memory.

| Cảnh (giây) | Chữ / số hiện trên hình | Nguồn |
|---|---|---|
| Mọi cảnh 0–83 (thanh trên cùng, cố định) | `Demo · dữ liệu mô phỏng` | On-screen nhịp 1 + nhãn "dữ liệu mô phỏng" (M3 của fact-check): có mặt trên MỌI frame có bảng/mật khẩu plaintext |
| S1 hook (0–8,86) | `$ python3 demo.py` · `login_vulnerable` · `- password="' OR '1'='1"` · `  -> True` · `$ ` | output thật của `demo.py` (tên hàm, dòng `- password=…`, dòng `-> True`); `python3 demo.py` nêu ở cột Visual nhịp 1 |
| S1 (từ 7,16) | `SQL Injection` (tiêu đề lớn, gõ) | On-screen nhịp 1; gạch `═` dưới tiêu đề là trang trí, không phải chữ |
| S1 (0–8,86) | ổ khoá mở vẽ bằng glyph `# + : .` (không chữ) | hình, không mang chữ/số |
| S2 (8,86–18,68) | `users · dữ liệu mô phỏng` · `name  \| password` · `alice \| s3cret` | bảng của `demo.py` (CREATE TABLE users (name, password); INSERT alice, s3cret); nhãn "dữ liệu mô phỏng" theo M3 |
| S2 | `# SAI: noi chuoi f-string` · `q = (f"SELECT * FROM users"` · ` f" WHERE name = '{n}'"` · ` f" AND password = '{p}'")` · `db.execute(q)` | code f-string, đúng `script.vi.md` mục "Code trên màn hình" |
| S2 | `- password='s3cret'` · `  -> True` · `- password='wrong'` · `  -> False` | output thật `demo.py` (login_vulnerable, 2 ca đầu) |
| S3 (18,68–24,84) | `SQLite trong bộ nhớ` · `login_vulnerable` · `- password="' OR '1'='1"` (gõ tay) · `  -> True` | On-screen nhịp 3 + ghi chú Visual "SQLite trong bộ nhớ"; output thật. Hình: ổ khoá đóng rồi mở lúc `True` |
| S4 (26,14–35,48) | `... AND password = ''` · `    OR '1'='1'` | On-screen nhịp 4 (bản chia dòng ≤ 27 ký tự của `research/notes.md`) |
| S4 | `dữ liệu` (xanh băng) · `lệnh` (đảo sáng hổ phách) | chú giải hai màu theo Visual nhịp 4 ("màu lệnh" / "màu dữ liệu"); chữ lấy từ VO "dữ liệu", "câu lệnh" |
| S4 (27,3–29,6) | dấu nháy `'` phóng cực lớn, cấu tạo từ các dấu `'` và `.` nhỏ | hình, không chữ cần đọc (cho phép tràn vùng an toàn, xem dưới) |
| S5 (35,48–44,14) | `login_vulnerable` · `- password="it's"` · `... AND password = 'it's'` (dấu nháy giữa đảo sáng; `s'` hạ xuống một dòng) · `  -> OperationalError:` · `     near "s": syntax error` | On-screen nhịp 5 (`it's` → `OperationalError`, chia 2 dòng theo M3); SQL lấy đuôi dòng `SQL:` của `output.txt` |
| S6 (44,14–52,44) | `# DUNG: tham so hoa` · `q = ("SELECT * FROM users"` · ` " WHERE name = ?"` · ` " AND password = ?")` · `db.execute(q, (n, p))` | code tham số hoá, đúng `script.vi.md` |
| S7 (52,44–61,94) | `$ python3 demo.py` · `login_safe` · `- password="' OR '1'='1"` · `  -> False` · `$ ` | output thật `demo.py` (login_safe, ca 3) |
| S7 | `cấu trúc` · `giá trị` · `name = ?` · `password = ?` · `alice` · `' OR '1'='1` · vạch `─ ┼ │` | On-screen nhịp 7 ("cấu trúc", "giá trị"); các mảnh là đúng chuỗi trong câu SQL và tham số của `demo.py` |
| S7 | ổ khoá đóng (glyph, không chữ) | hình |
| S8 (61,94–71,6) | `Escape thủ công:` · `có thể giúp, chưa đủ` · `✗ chỉ escape` · `✓ tham số hoá` · `Nguồn: MITRE CWE-89` | On-screen nhịp 8 (`✗`/`✓` theo Visual); nguồn S5 |
| S9 (71,6–81,8) | khung `┌─…─┐` / `│ db.execute(q, (n, p)) │` / `└─…─┘` | Visual nhịp 9 (đúng 1 dòng, đóng khung) |
| S9 | `Luôn dùng placeholder` · `Theo mình: tập thói quen` / `từ truy vấn đầu tiên` · `Nguồn: Python sqlite3 docs` | On-screen nhịp 9; "Theo mình" = OPINION |
| S10 outro (81,8–86,1) | `Giọng đọc tạo bằng TTS (AI)` | nhãn bắt buộc của series (`style.md`) |
| Dải LOG đáy (0–85,2) | phụ đề: chính xác văn bản VO của từng nhịp (IN HOA, gõ từng từ), và câu outro `Follow kênh và ấn thích để không bỏ lỡ video mới!` | `vo.json`; số/ký hiệu y nguyên (True, False, SQL, f-string, it's…) |

Không có số liệu, tên khách hàng, CVE nào. Không có chữ ngoài bảng trên (kể cả `LOG`, `>` là thẻ/dấu nhắc của dải phụ đề).

## Nhịp hình (tóm tắt; chi tiết ở TREATMENT §3–4)

| Cảnh | Giây | Máy quay (cỡ lưới) | Ghi chú |
|---|---|---|---|
| S1 | 0–8,86 | tĩnh | frame 0 đủ thông tin; tiêu đề gõ ở "SQL Injection" |
| S2 | 8,86–18,68 | tĩnh | xoá màn hình; bảng giả → code → hai lần chạy |
| S3 | 18,68–24,84 | đẩy vào ×1,06 | gõ tay; ổ khoá mở lúc `True` |
| lặng 1 | 24,84–26,14 | tĩnh | nhạc = 0 |
| S4 | 26,14–35,48 | **đẩy vào một glyph ×30 rồi kéo ra**; đổi màu một lần (27,3–29,6; 32,2) | đổi màu tại "Chuỗi mình gõ"; đảo sáng tại "hiểu thành câu lệnh" |
| S5 | 35,48–44,14 | tĩnh + rung tia khi lỗi | |
| lặng 2 | 42,84–44,14 | tĩnh | mọi lớp = 0 |
| S6 | 44,14–52,44 | degauss ở đầu | |
| S7 | 52,44–61,94 | tĩnh | False vang vọng frame 0; hạt chữ bay vào cột giá trị |
| S8 | 61,94–71,6 | tĩnh, rồi cuộn lên | |
| S9–S10 | 71,6–86,1 | cuộn bộ đệm đi, còn một dòng đóng khung | con trỏ ngừng nhấp nháy |

## Chỗ lệch có chủ ý (ghi theo CLAUDE.md luật 10 và style.md)

- Cụm chính căn x=540 theo nét mực; riêng **dòng code/kết quả căn trái trong khối** (đúng ngữ pháp terminal), khối đã được căn tâm theo bounding box nét mực của dòng dài nhất.
- Cận cảnh dấu nháy (S4, ~27,3–29,6 s) và hạt chữ bay (S7, 59,5–60 s) được phép tràn vùng an toàn / đi qua nhãn trong chớp mắt: đây là khoảnh khắc biến đổi được khai báo, không có chữ cần đọc đang bị che.
- Phụ đề viết HOA (ngữ pháp STYLE §4), nên `True`/`False` ở dải LOG hiện `TRUE`/`FALSE`; chữ code trên màn hình giữ đúng hoa-thường.
