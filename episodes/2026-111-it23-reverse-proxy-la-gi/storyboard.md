# Storyboard — IT-23 Reverse Proxy là gì?

Chi tiết cảnh, cue map, âm thanh: `video/TREATMENT.md`. Style Lemo-Opuscar **`pictogram-motion`** (đổi từ `map-explainer`, lý do ở TREATMENT §0), 1080×1920, 24 fps, tâm x=540. Công cụ chính: Lemo Opuscar. Phim chỉ có tiếng Việt; lời đọc Hải Đăng (TTS), mốc từng từ từ Whisper (`video/words.json`).

## Chữ trên màn hình (cần delta fact-check; so với bảng on-screen của `script.vi.md`)

Mọi chữ lấy từ cột "On-screen" của script; chữ gốc `cache`, `forward proxy`, `X-Forwarded-For` (không dùng chữ đọc của TTS). Phụ đề dùng chữ số (502). Chỗ **mới / khác** so với script được đánh dấu **MỚI**.

| Nhịp | Chữ trên hình | Ghi chú |
|---|---|---|
| mọi nhịp có demo (1, 2, 3, 4, 6, 7, 8) | "Ví dụ giả định · minh hoạ," / "không phải production · Python 3.9.6" | script nhịp 1, tách hai dòng; ẩn ở nhịp 5, 9 và thẻ outro (nội dung khái niệm chung); **bật thêm ở nhịp 3** sau QA lần 1 vì hộp A/B giống demo (chữ cờ không đổi) |
| 1 | `GET /app/home?x=1` · "→ backend A thấy" · `/home?x=1` / `GET /api/users` · "→ backend B thấy" · `/users`; chữ cái A, B trên hộp; dấu `?` ở ô giữa | script. **MỚI:** `?` (ô chưa tên, từ câu hỏi "Ai chia request…") và chữ A/B trên hộp (từ lời "backend A/B") |
| 2 | "REVERSE PROXY" · "nhận request" / "→ chuyển tới backend" / "→ trả response" | script (tách ba dòng, giữ mũi tên) |
| 3 | "FORWARD PROXY" · "phía client, client chọn" / "REVERSE PROXY" · "phía server, client có thể" / "không thấy backend" | script (bỏ dấu `:`; "có thể" giữ nguyên, không "luôn"); chữ cái A/B trên hộp là **MỚI** (như nhịp 1) |
| 4 | `/app/home?x=1` · "→ A thấy" · `/home?x=1` / `/api/users` · "→ B thấy" · `/users` · "Cắt tiền tố: lựa chọn của demo," / "không phải mọi proxy" | script |
| 5 | "CÔNG DỤNG THƯỜNG GẶP" · "theo đường dẫn" "theo tên host" · "load balancing" · "cache" · "giữ chứng chỉ TLS" "cho HTTPS" | script (không hiện "ví dụ nginx: `location` + `proxy_pass`" của cột Visual, để khỏi thêm chữ) |
| 6 | "backend thấy:" · `127.0.0.1` "(proxy)" · "địa chỉ trong demo: localhost" · `Forwarded` "(RFC 7239)" · `X-Forwarded-For` · "(de-facto, không thuộc spec hiện hành)" | script (thứ tự dòng "localhost" đặt ngay dưới `127.0.0.1` cho dễ hiểu) |
| 7 | `X-Forwarded-For:` / `203.0.113.9` , `127.0.0.1` (một dòng giá trị; viền cảnh báo = phần client gửi, viền xanh = phần proxy nối) · `203.0.113.9`: "địa chỉ dùng cho tài liệu" · **MỚI (sau QA lần 1, theo đề xuất fact-checker):** `127.0.0.1`: "bên vừa kết nối tới proxy" / "(demo: localhost)" (ghép: "127.0.0.1: bên vừa kết nối tới proxy (demo: localhost)", ngắt hai dòng vì khung 720 px; hiện sau chip 127) · "chỉ tin IP do proxy tin cậy thêm" | script (trừ dòng MỚI). Chuỗi gốc `X-Forwarded-For: 203.0.113.9, 127.0.0.1` ngắt dòng sau dấu `:` vì khung 720 px; `127.0.0.1` là địa chỉ **bên vừa kết nối tới proxy** (ở demo là localhost), không phải "địa chỉ của chính proxy" |
| 8 | "backend B tắt → demo trả" · `502` · "502: lựa chọn của demo" · thẻ viền đứt, chip "Theo mình" + "một proxy duy nhất" / "= điểm đơn lẻ có thể hỏng" | script; thẻ "Theo mình" (OPINION) tách hẳn khỏi phần FACT (màu vàng + viền đứt, hiện sau câu "Theo mình") |
| 9 | "REVERSE PROXY" · "đứng trước backend," / "nhận request thay chúng" | script nhịp 9 |
| outro | "Follow kênh và ấn thích" / "để không bỏ lỡ video mới!" · "Giọng đọc tạo bằng TTS (AI)" | `series/dinh-sinh/outro.vi.txt`; nhãn TTS bắt buộc |

Không có code Python hiện nguyên khối (chỉ các chuỗi ngắn lấy nguyên văn từ `research/code/output.txt`: `/app/home?x=1`, `/home?x=1`, `/api/users`, `/users`, `203.0.113.9, 127.0.0.1`, `502`). Không "nhanh hơn", không so sản phẩm, không tên HAProxy/nginx trên hình.

## Nhịp (thời điểm theo `assets/audio/vo.vi/vo.json`)

| # | Giờ | Hue | Việc chính |
|---|---|---|---|
| 1 | 0–8,8 | teal | **hiện sẵn từ frame 0**: người → ô "?" → hộp A, B; ba dòng dưới mỗi hộp; cờ giả định |
| 2 | 9,1–16,5 | teal | ô "?" thành cổng (REVERSE PROXY); ba bước sáng lần lượt; viên request đi và phản hồi quay về |
| 3 | 16,8–24 | violet | hai thẻ xếp dọc FORWARD / REVERSE; cổng sát client vs sát server; backend mờ ở thẻ REVERSE |
| 4 | 24,3–32,1 | green | hai viên request, tiền tố bị gỡ ở cổng (viên nhỏ rơi ra); dòng đường dẫn hiện theo từng backend |
| 5 | 32,4–40,3 | gold | lưới 2×2 bốn công dụng, sáng lần lượt |
| 6 | 40,5–47,9 | violet | viên request đi tới thẻ backend; dán thẻ header; các dòng hiện theo lời |
| 7 | 48,2–55,9 | night | chip viền cảnh báo (client gửi) rồi chip viền xanh (proxy nối) |
| 8 | 56,2–63,7 | night | B xám, đường tới B bị chặn, `502` khổng lồ, thẻ "Theo mình" |
| 9 | 64–68,5 | teal | tiêu đề + sơ đồ gọn, cổng sáng |
| outro | 69,1–73,4 | night | thẻ follow + nhãn TTS |

## Căn giữa và chỗ lệch có chủ ý

- Mọi cảnh: tấm nền x 180–900 (đối xứng tuyệt đối quanh 540), tiêu đề/phụ đề/cờ giả định/sơ đồ cùng trục x=540; chữ căn theo tâm **nét mực** (`actualBoundingBox`).
- Hai backend A/B ở x=352 và x=728 (đối xứng quanh 540) ở mọi cảnh có hai hộp. Các cột chữ dưới A/B (nhịp 1, 4) có độ rộng chữ khác nhau nên được dịch chung ≤ ~13 px sang phải để mép mực ngoài cùng đối xứng quanh 540 (cột chữ không còn đúng tâm hộp ± vài px; đã ghi).
- Nhịp 7: hai chip địa chỉ không cùng rộng nên hai cột người/cổng nằm dưới tâm từng chip, toàn cụm đối xứng quanh 540 theo mép chip.
- Chuyển cảnh lưới (0,7 s quanh khoảng lặng giữa hai nhịp): hàng trượt ngang nên chữ/pictogram tạm thời **ra ngoài vùng an toàn và chồng** (hai cảnh cạnh nhau); được phép (STYLE §5–6), không có chữ gõ dở.
- Cờ giả định hiện ở nhịp 1, 2, 3, 4, 6, 7, 8; ẩn ở nhịp 5, 9 và thẻ outro: nội dung khái niệm, không phải demo. (Nhịp 3 bật sau QA lần 1.)
- **Sửa sau QA lần 1 (2026-12-08):** nhịp 3 dời cụm sơ đồ −12,75 px (tâm mực 540) và gọn thẻ để chừa chỗ cho cờ; nhịp 4/9 dàn lại, mũi tên và thanh nối dừng ngoài vòng sáng của cổng ≥ 12 px; nhịp 8 kéo dài tấm xuống y 1284 để thẻ "Theo mình" cách mép tấm ≥ 12 px; nhịp 7 thêm chú thích 127.0.0.1 (chữ MỚI ở bảng trên). Không đổi lời đọc.
