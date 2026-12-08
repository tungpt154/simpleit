# Storyboard — IT-24 Firewall bảo vệ hệ thống thế nào?

- **Tool:** Lemo-Opuscar, style `security-xray` (Canvas 2D), 1080×1920, 24 fps. Treatment: `video/TREATMENT.md`. Mốc: `video/timeline.json` (từ `assets/audio/vo.vi/vo.json` + Whisper). Dữ liệu trên hình: `research/code/onscreen_xray.py` → `video/onscreen.json` (từ `first_match_demo.py`, có assert).
- **Lời đọc:** TTS Hải Đăng, 64,16 s + outro tới 67,56 s; phim 69,06 s.

## Chữ trên màn hình (để fact-check delta)

`=` = đã có đúng chuỗi trong cột "On-screen" của script. `⊂` = lấy một phần chuỗi của script. `MỚI` = chuỗi không có trong script, **cần delta fact-check**.

| Giờ | Chữ trên hình | Nguồn |
|---|---|---|
| 0–69 | Ví dụ giả định, mô hình đơn giản | = (nhãn suốt phim, nhịp 1) |
| 0–37 | Gói 1 / Gói 2 / Gói 3 | = (nhịp 4–5) |
| 0–37 | 198.51.100.7 · 198.51.100.7 · 203.0.113.5 (IP nguồn) và `→ port 443` · `→ port 22` · `→ port 3306` | = (nhịp 1, 4, 5); IP dải RFC 5737 |
| 0–37 | máy chủ · 192.0.2.10 | = (nhịp 1) |
| 0–7,6 | ? CHO QUA hay CHẶN | ⊂ "? CHO QUA hay CHẶN" |
| 0–7,6 | bộ rule (tiêu đề bảng) | ⊂ "bộ rule → cho phép / chặn" |
| 0–37 | Bảng rule: `1 CHẶN 198.51.100.0/24 :22` · `2 CHO PHÉP bất kỳ :443` · `3 CHO PHÉP 203.0.113.0/24 :22` | **MỚI (hình thức)**: nội dung lấy đúng từ `RULES` trong `first_match_demo.py` (src/port/hành động). "bất kỳ" = `src=None`. Hướng vào/TCP/đích 192.0.2.10 đứng ngầm (hàng không ghi). Cần delta fact-check: không có cú pháp ufw/iptables |
| 7,6–18,7 | FIREWALL = bộ lọc lưu lượng | = (nhịp 2) |
| 10,5–11,7 | CHO PHÉP · CHẶN (hai chip) | ⊂ "cho phép / chặn" |
| 11,7–18,7 | RULE xét: IP nguồn · IP đích · giao thức · port · chiều (vào / ra) | = (nhịp 3; dấu "·" thay bằng các ô, "vào / ra" kèm mũi tên vẽ) |
| 18,9–37 | rule xét theo thứ tự (tiêu đề bảng) | ⊂ "mô hình đơn giản, rule xét theo thứ tự"; "mô hình đơn giản" đã nằm trong cờ suốt phim |
| 21,3–22,9 | ⇒ CHO PHÉP (rule 2) | = (nhịp 4; "⇒" vẽ bằng mũi tên) |
| 22,9–24,9 | ⇒ CHẶN (rule 1) | = (nhịp 4) |
| 25,0–27,6 | rule thêm vào để minh hoạ | = (nhịp 4) |
| 24,95–27,6 | Hàng chèn: `+ CHO PHÉP 198.51.100.0/24 :22` | **MỚI (hình thức)**: lấy từ `allow_first` trong code ("cho phép port 22 từ 198.51.100.0/24"); dấu "+" = rule thêm vào, không đánh số để không xung đột "rule 1" |
| 26,1–27,6 | ⇒ CHO PHÉP (kết quả sau khi thêm rule) | **MỚI**: bản rút gọn của "(rule 2)"; kết quả từ code (assert `allow_first`) |
| 28,6–35,9 | ⇒ không rule nào khớp · ⇒ CHẶN (mặc định) | = (nhịp 5) |
| 28,9–37 | mặc định: chặn · DEFAULT DENY (hàng 4 của bảng) | = (nhịp 5, "mặc định: chặn", "DEFAULT DENY") |
| 32,2–37,6 | NIST SP 800-41 Rev.1 (2009): / "nói chung", / chặn thứ chưa được cho phép rõ ràng | = (nhịp 5; ngắt dòng, dấu nháy giữ nguyên) |
| 39–47 | STATELESS · không theo dõi trạng thái luồng | = (nhịp 6; bỏ dấu ":" vì xuống dòng) |
| 41,5–47 | STATEFUL · theo dõi kết nối, / chặn gói lệch trạng thái | = (nhịp 6; ngắt hai dòng, bỏ ":") |
| 45,4–47 | Mô hình trong video: stateless | = (nhịp 6) |
| 50,0–53,1 | FIREWALL TRÊN MÁY (host-based) | = (nhịp 7) |
| 51,9–53,1 | thêm một lớp bảo vệ | = (nhịp 7) |
| 53,6–58,3 | GIỚI HẠN: / chỉ hiệu quả với lưu lượng / kiểm tra được | = (nhịp 8; ngắt dòng) |
| 55,7–58,3 | không đọc được dữ liệu / ứng dụng đã mã hoá | = (nhịp 8; ngắt dòng) |
| 59,9–64,8 | RULE → khớp thì theo rule · không khớp → mặc định · một lớp bảo vệ | = (nhịp 9; mũi tên vẽ) |
| 64,9–69 | Giọng đọc tạo bằng TTS (AI) | **MỚI**: nhãn công khai TTS (cùng mẫu IT-15/IT-19); không nội dung kỹ thuật |
| 0–69 | Phụ đề burned-in (toàn bộ lời đọc kể cả outro): `video/timeline.json` → `exports/subtitles_vi.srt` | từ `vo.json` (đã qua fact-check) |

Không có chữ nào: ufw/iptables, cách vượt/né firewall, "an toàn tuyệt đối", "chặn mọi tấn công". Hình stateful chỉ là sơ đồ khái niệm không chữ (bảng trạng thái + gói lệch gạch chéo), tách khỏi bảng rule; hình bảng rule chỉ có khớp thuộc tính, không dấu hiệu theo dõi kết nối.

## Những chỗ lệch tâm / ngoài vùng có chủ ý hoặc tạm thời (luật 10)

- Tâm bố cục = x 540 ở mọi cụm (cờ giả định, tiêu đề, bảng rule, khay gói, máy chủ, thẻ, phụ đề). Khay 3 gói đối xứng (tâm 290/540/790); bảng rule: tâm khung 540 (chữ trong hàng căn trái trong khung đối xứng, phần khung quyết định tâm).
- Chuyển cảnh (đường quét 0,4 s: 37,78–38,18 / 47,20–47,60 / 53,02–53,42 / 58,52–58,92) và lúc hàng chèn trượt (25,0–25,5, 27,6–28,0): khung chuyển tiếp, nội dung hai cảnh nằm hai bên đường quét nên tâm cụm tạm lệch.
- Nhịp 7: lúc đầu máy quay đẩy 1,5× vào máy chủ (47,3–48,6): hình tràn khung có chủ ý, không có chữ.
- Nhịp 8: máy quay đẩy 1,0→1,12 quanh (540,700): gói lớn ≤ 540 px ngang, không có chữ trong vùng phóng.
- Nhịp 9: thẻ phóng 1,1→1,0 ở đầu nhịp (58,6–59,8): chữ ra khỏi vùng an toàn trong ~0,5 s; chữ chưa hiện lúc đó (hiện từ 59,9).
- Phụ đề: ≤ 2 dòng × 30 ký tự, 40 px, đáy y 1440. Chữ ≥ 30 px ở mọi nơi; không dưới cỡ tối thiểu.

## Bảng mốc (hành động ↔ từ trong lời, ±0,1 s)

| Giờ | Từ khoá | Hành động trên hình |
|---|---|---|
| 0,0 | (frame đầu) | đủ bảng 3 rule + 3 gói + máy chủ + câu hỏi + cờ giả định |
| 1,44 | "3306" | "?" nhấp nháy trên gói 3, còi hai âm nhẹ |
| 6,5 | "ví dụ giả định" | cờ giả định sáng viền |
| 7,64 | "Firewall là bộ lọc" | tiêu đề bảng đổi thành "FIREWALL = bộ lọc lưu lượng" |
| 10,24 | "bộ rule" | ba hàng sáng lần lượt (bíp tăng dần) |
| 10,53 / 11,11 | "cho phép" / "chặn" | chip CHO PHÉP / CHẶN |
| 11,9 | "Mỗi rule" | thẻ "RULE xét:" thay khay gói |
| 12,69–18,03 | IP nguồn → ra | từng ô sáng theo lời |
| 18,9 | "mô hình này" | thẻ rút đi, khay gói trở lại, tiêu đề "rule xét theo thứ tự" |
| 20,77 → 21,2 | "gói đầu khớp" | con trỏ qua hàng 1 (✗), hàng 2 sáng xanh; kết quả "⇒ CHO PHÉP (rule 2)" |
| 22,5 → 22,64 → 23,08 | "gói hai khớp rule chặn" | hàng 1 sáng đỏ; "⇒ CHẶN (rule 1)" |
| 24,95 | "thêm rule" | chèn hàng "+ CHO PHÉP 198.51.100.0/24 :22" lên đầu + nhãn "rule thêm vào để minh hoạ" |
| 25,96 | "kết quả" | gói 2 quét lại, hàng "+" sáng, "⇒ CHO PHÉP" |
| 27,57 | (đầu nhịp 5) | rút hàng chèn; gói 2 về CHẶN |
| 27,9–29,1 | "không khớp rule nào" | con trỏ ✗ ✗ ✗ rồi hàng "mặc định: chặn" hiện (28,85) sáng đỏ |
| 29,25–29,7 | (khoảng lặng 1) | nhạc + foley tắt hẳn |
| 29,71 | "default deny" | DEFAULT DENY + còi + timpani |
| 30,74 | "tức là chặn" | "⇒ CHẶN (mặc định)" |
| 32,16 / 33,6 / 34,18 | "NIST" / "nói chung" / "chặn" | thẻ NIST hiện từng dòng |
| 38,1–47 | nhịp 6 | hai thẻ, xem bảng chữ |
| 47,45–53,1 | nhịp 7 | máy chủ → vòng xanh lục → kéo ra vòng đứt nét |
| 53,5–58,3 | nhịp 8 | đường quét → đầu gói ✓ → dữ liệu đen + ổ khoá (khoảng lặng 2 ở 56,70–57,15) |
| 59,9 / 61,15 / 63,3 | "theo rule" / "không khớp" / "một lớp" | ba thẻ hiện |
| 64,9 | outro | nhãn "Giọng đọc tạo bằng TTS (AI)" |
