# Script (vi) — Một log debug làm đầy ổ cứng

- **ID:** 2026-116-exp06-log-debug-lam-day-o-cung
- **Phiên bản:** v1.1 (đã áp 5 đề xuất minor của fact-check, xem fact-check.md mục "Cập nhật sau gate")
- **Số từ (VO, chưa gồm outro):** ~271 từ viết → **Ước lượng:** ~82s theo 3,3 từ/s, nhưng tập nhiều số (10000, 1000000, 200000, 25, 10...) có thể ra 85–95s. PHẢI đo bằng `render.py --voice "Hải Đăng" --outro --verify 3` sau fact-check; nếu vượt 82s (tổng ≤ 88s) thì chỉ được rút, ưu tiên bỏ hàng 12 (số 200000/3 file vẫn giữ trên hình).
- **Ý chính:** Log DEBUG ghi mỗi request vào file không xoay vòng sẽ làm đầy ổ; cần level hợp lý, xoay vòng có giới hạn, cảnh báo dung lượng.
- **Tình huống giả định/mô phỏng**, không phải sự kiện thật. Mọi con số trên hình là của mô phỏng [S6] hoặc phép tính giả định.

## Phương án hook
1. "Tình huống giả định: một dịch vụ bật log DEBUG ghi mọi request vào một file. Vài tuần sau, ổ đĩa đầy." (tình huống cụ thể, có nhãn giả định)
2. "10000 request, 4 MB log. Cùng lượng đó ở mức INFO chỉ 0,76 MB." (bằng số mô phỏng)
3. "Dịch vụ không sập vì lỗi code. Nó sập vì một file log." (bị loại: "không sập vì lỗi code" khẳng định hơn nội dung chứng minh)
**Chọn:** #1 — lý do: ví dụ cụ thể trong 3 giây đầu, ghi rõ giả định ngay từ đầu, toàn bộ nội dung sau chứng minh được (qua [S1][S2][S6]). #2 giữ làm phương án dự phòng; #3 bị loại.

## Kịch bản

Thời điểm là ước lượng theo số từ; storyboard sẽ chỉnh theo `vo.json`.

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–7s | Tình huống giả định, mô phỏng. Một dịch vụ bật log DEBUG, ghi mọi request vào một file. Vài tuần sau, ổ đĩa đầy. | "Tình huống giả định / mô phỏng"; `app.log` ghi mỗi request; thanh dung lượng ổ đầy dần | Thanh ổ đĩa đầy dần bên cạnh một file log dài ra; nhãn giả định hiện ngay frame đầu, đủ thông tin | ASSUMPTION |
| 2 | 7–12s | Log có các mức. DEBUG là mức chi tiết dành cho lập trình viên chẩn đoán lỗi. | `DEBUG 10 · INFO 20 · WARNING 30 · ERROR 40` | Bậc thang 4 mức, DEBUG sáng | FACT [S1] |
| 3 | 12–16s | Mặc định logger gốc chỉ phát từ WARNING, nên DEBUG phải có người bật. | "Mặc định: WARNING" ; `setLevel(DEBUG)` | Mức WARNING là ngưỡng; DEBUG bị chặn rồi được bật | FACT [S1] |
| 4 | 16–21s | Trong mô phỏng, 10000 request tạo khoảng 4 MB log DEBUG, so với 0,76 MB ở INFO. | "Mô phỏng: 10000 request"; DEBUG 4.005.046 B; INFO 758.890 B | Hai thanh cột so sánh (số từ output) | FACT [S6] |
| 5 | 21–29s | Giả định 1000000 request mỗi ngày, ổ 10 GB: log đầy ổ sau khoảng 25 ngày. Đó là phép tính giả định, không phải số đo. | "Giả định: 1.000.000 request/ngày, ổ 10 GB → ~25 ngày"; "Chỉ tính log ứng dụng" | Đồng hồ đếm ngày trên thanh ổ đĩa; nhãn "giả định" nổi bật | ASSUMPTION [S6] |
| 6 | 29–33s | Khi ổ hết chỗ, thao tác ghi trả lỗi ENOSPC: thiết bị không còn chỗ. | `ENOSPC` — "No space left on device" | Ổ đầy, dòng lỗi hiện | FACT [S4][S5] |
| 7 | 33–40s | Nhưng mặc định, Python logging không làm chương trình sập: lỗi ghi log chỉ được in ra stderr. Trong mô phỏng, 10000 request vẫn chạy xong. | "Mô phỏng: 10000/10000 request chạy hết"; "Logging error → stderr" | Terminal mô phỏng: lỗi logging in ra, bộ đếm request vẫn chạy | FACT [S1][S6] |
| 8 | 40–47s | Dịch vụ hỏng vì các lần ghi khác trên cùng ổ đó, như file hay dữ liệu, cũng gặp ENOSPC. Dịch vụ dừng ra sao là giả định. | "Ghi file / ghi dữ liệu khác trên cùng ổ → ENOSPC"; nhãn "giả định" | Nhiều mũi tên ghi cùng đổ vào một ổ đầy | FACT [S5] + ASSUMPTION (cách dịch vụ cụ thể dừng) |
| 9 | 47–54s | Gốc vấn đề: DEBUG bật ở production, file không xoay vòng. Theo docs Python, mặc định file lớn vô hạn. | "DEBUG ở production + không xoay vòng"; "By default, the file grows indefinitely" (docs RotatingFileHandler) | Hai nguyên nhân gộp vào một file phình to; trích câu docs | FACT [S2] |
| 10 | 54–63s | Bài học một: chọn level hợp lý. Hai: dùng RotatingFileHandler, đặt cả maxBytes lẫn backupCount, vì một trong hai bằng 0 là không xoay vòng. | Code `RotatingFileHandler(path, maxBytes=200_000, backupCount=3)`; "maxBytes hoặc backupCount = 0 → không xoay vòng" | Code card, highlight hai tham số | FACT [S2]; "level hợp lý" là OPINION |
| 11 | 63–69s | Trong mô phỏng, giữ log ở khoảng 0,6 MB thay vì 4 MB. | `app.log, .1, .2, .3` = 605.728 B ≤ 800.000 B; so với 4.005.046 B | Chuỗi 4 file dịch tên; thanh dung lượng bị chặn | FACT [S6]; trần lý thuyết là suy ra từ [S2] |
| 12 | 69–75s | Ba: nên cảnh báo khi dung lượng sắp hết. | "Cảnh báo khi dung lượng sắp hết"; "WARNING: disk space low (ví dụ trong docs Python)" | Cảnh báo hiện trên thanh ổ trước khi đầy (không số %) | OPINION (nên đặt cảnh báo) + FACT [S1] |
| 13 | 75–83s | Bốn: thường không nên ghi thẳng mật khẩu, token hay dữ liệu cá nhân vào log. OWASP ưu tiên đặt log ở partition tách khỏi hệ điều hành. | "Không ghi thẳng: mật khẩu · token · dữ liệu cá nhân"; "Log ở partition tách khỏi hệ điều hành (OWASP)" | Danh sách ✗ ba mục; ổ log tách riêng | FACT [S3] |
| 14 | 83–88s | Log là công cụ chẩn đoán, không phải thùng rác vô hạn. Hãy cho nó giới hạn. | "Log cần giới hạn"; "Tình huống giả định, số liệu từ mô phỏng" | Thẻ chốt, nguồn S1–S3 | OPINION |
| outro | outro | (Outro cố định, `render.py --outro` tự thêm) | Nhãn "Giọng đọc tạo bằng TTS (AI)" | Cảnh cuối | — |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` · `[UNVERIFIED]` (không còn mục nào).

## Code trên màn hình
```python
RotatingFileHandler(path, maxBytes=200_000, backupCount=3)
```
Bản chạy được nằm ở `research/code/log_growth_sim.py` (Python 3.9.6, đã chạy, xem `output.txt`). Chữ ký đúng theo [S2]. Trên màn hình chỉ ghi tên `ENOSPC`, không ghi số 28.

## Takeaway (1 câu)
Log là công cụ chẩn đoán, không phải thùng rác vô hạn: chọn level hợp lý, giới hạn dung lượng bằng xoay vòng, và cảnh báo trước khi ổ đầy.

## Ghi chú cho fact-checker
- Chỗ đã đơn giản hoá: "mặc định logger gốc chỉ phát từ WARNING" (root logger mặc định WARNING [S1]); "10000 request tạo khoảng 4 MB" làm tròn từ 4.005.046 B, "0,6 MB" từ 605.728 B, "0,76 MB" từ 758.890 B; "DEBUG ... so với INFO" chỉ là trong mô phỏng (4 dòng DEBUG + 1 dòng INFO mỗi request), không khái quát.
- Chỗ chưa chắc/giả định, đã gắn cờ trên VO và hình: "vài tuần" ở hàng 1; "25 ngày" là số học từ 1.000.000 request/ngày và ổ 10 GB, chỉ tính log ứng dụng; dịch vụ cụ thể dừng thế nào khi các lần ghi khác gặp ENOSPC (hàng 8) là giả định, chỉ phần "thao tác ghi gặp ENOSPC trên device hết chỗ" có nguồn [S4][S5].
- Hàng 7: kết quả "app không nhận exception, 10000/10000 chạy xong" chỉ kiểm bằng StreamHandler trên Python 3.9.6 [S6]; docs [S1] chỉ nói lỗi logging được xử lý bởi handleError. Script không khẳng định hơn thế.
- Hàng 10: "đặt cả maxBytes lẫn backupCount vì một trong hai bằng 0 là không xoay vòng" theo [S2]. "Level hợp lý" là quan điểm.
- Hàng 12: "nên đặt cảnh báo dung lượng" là thực hành vận hành chung (OPINION), không có nguồn; không nêu ngưỡng %. Chỉ ví dụ "disk space low" cho WARNING là từ [S1].
- Hàng 13: [S3] không bàn rotation; script không gán rotation cho OWASP. Từ "thường không nên ghi thẳng" bám câu "should usually not be recorded directly".
- Không nhắc logrotate, DB cụ thể, CPU/IO, tên công ty hay sự cố thật.
- Thuật ngữ tiếng Anh cần vào `pronunciation.tsv` và danh sách nghe: log, DEBUG, INFO, WARNING, ERROR, level, logger, request, ENOSPC, stderr, production, file, docs, Python, logging, RotatingFileHandler, maxBytes, backupCount, token, OWASP (không ổn định), partition, disk space low. Số (10000, 1000000, 200000, 0,76, 0,6, 25, 10 GB, 0, 3, 4) chuyển thành chữ qua `pronunciation.tsv`.
