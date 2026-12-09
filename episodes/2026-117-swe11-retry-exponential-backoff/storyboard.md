# Storyboard · SWE-11 Retry đúng cách: exponential backoff (Lemo-Opuscar, `oscilloscope-math`)

1080×1920, **24 fps** (chuẩn của thư viện cho style này; ngoại lệ Lemo đã nêu trong playbook), tâm bố cục x=540. Chi tiết dựng và so với demo ở `video/TREATMENT.md`. Lời đọc: Hải Đăng (VieNeu), VO kết thúc 64,9 s (lời nói xong 67,6 s tính cả outro; ≤ 82 s, không phải cắt). Không chip mã tập, số bằng chữ số, nhãn nhỏ nhất 30 px.

Ý hình: **máy hiện sóng nhiều kênh**. Mỗi client một kênh, mỗi lần gọi một xung; một kênh "tải" cộng các xung trùng nhau. Chuyện kể bằng việc xung **trùng nhau** (nhịp 1, 5) rồi **tản ra** (nhịp 6). Mọi vị trí xung/cột lấy từ `research/code` (`onscreen_backoff.py`, `backoff.py`) qua `video/tools/make_data.py` → `data.json` (có assert với `output.txt`).

Bố cục: huy hiệu y 250–320 · tiêu đề y 380–480 · scope y 556–1150 (x 180–900) · mốc giây y 1182 · dải đọc y 1228–1316 · phụ đề y 1338–1440. Phụ đề STIX 40 px, căn giữa 540. Không có phần tử nào ngoài x 180–900 / y 250–1470.

## Bảng nhịp

| Cảnh | Giây | Hình và hành động |
|---|---:|---|
| 1 Hook | 0,00–7,98 | Frame 0 đã đủ: huy hiệu "Ví dụ giả định", "503 Service Unavailable", ba kênh client mỗi kênh 6 xung **trùng nhau**, kênh "tải" cột cao 3 ở mỗi xung, vạch hổ phách đánh dấu trùng; hàng chữ "Thử lại ngay → có thể quá tải thêm" có sẵn. Chùm quét chạy qua, mỗi xung chớp. |
| 2 Lỗi tạm thời / vĩnh viễn | 7,98–18,60 | Bố cục trượt về hai kênh lớn. "Tạm thời": xung ngắn, ngắn, rồi xung cao (thành công). "Vĩnh viễn": một xung, rồi dấu chéo hổ phách (dừng). Hai dòng tiêu đề gõ theo lời. Huy hiệu ẩn (khái niệm chung). |
| 3 Idempotent | 18,60–25,54 | Hai kênh lớn, trạng thái dạng bậc: "Idempotent" lên 1 bậc rồi phẳng dù có 3 xung; "Không idempotent" thêm một bậc mỗi xung. Dòng "Không chắc → nên tránh tự thử lại". Huy hiệu ẩn. |
| 4 Mức chờ | 25,54–33,84 | Đổi sang đồ thị cột (tỉ lệ tuyến tính 0–30): cột 1, 2, 4, 8, 16 mọc dồn dập khi nói "nhân đôi", cột 30 chạm đường đứt "trần". "Tham số giả định" (hổ phách) lúc nói "Giả định bắt đầu một giây". Huy hiệu hiện. |
| 5 Chưa đủ | 33,84–39,66 | Về ba kênh. Cả ba lỗi cùng lúc ở giây 0, rồi ba xung trùng ở giây 1, 3, 7, 15 (mốc số dưới băng tải); kênh tải cột cao 3; vạch hổ phách. "Vẫn đồng loạt"; 'AWS: "clusters of calls"'. |
| 6 Jitter | 39,66–45,32 | **Vặn núm**: TIME/DIV 2 s → 1 s, cửa sổ 16.5 s → 6.5 s, các xung thử lại trượt tới vị trí jitter; cột tải cao 4 ở giây ~0 (3 lần gọi đầu + lần thử lại 0,04 s của client 3), các cột còn lại cao 1; vạch hổ phách tắt. Ba dòng giá trị gõ cạnh nhãn client. "Tản ra". |
| 7 Retry-After | 45,32–53,08 | Một kênh lớn, kéo ra 6.5 → 130 s (20 s/ô). Xung ở giây 0, con trỏ hổ phách đo 0 → 120, xung (không phải xung 1 s mờ) rơi ở 120. "Retry-After: 120", "số giây hoặc ngày giờ", "Theo mình: …". |
| 8 Giới hạn | 53,38–58,50 | Kéo vào 16.5 s. Năm xung ở 0, 1, 3, 7, 15 rồi dấu chéo hổ phách; đèn chuyển hổ phách. "Hết lượt → báo lỗi". Nhạc + foley cắt (khoảng lặng thật 58,2–58,9 s, chỉ còn lời). |
| 9 Chỉnh theo dịch vụ | 58,80–64,24 | Ba đường trần (tham số khác nhau, **không số**, trục log) vẽ dần; con trỏ hổ phách trượt qua cả ba. "Theo mình: không có con số chuẩn", "Chỉnh theo dịch vụ". Huy hiệu ẩn (ý kiến). |
| Outro | 64,84–69,14 | Họ đường mờ, câu follow cố định viết bằng tia, nhãn "Giọng đọc tạo bằng TTS (AI)". |

Lệch có chủ ý: huy hiệu "Ví dụ giả định" ẩn ở nhịp 2, 3, 9 (khái niệm chung/ý kiến, không có số giả định) và outro; hiện ở nhịp 1 và 4–8 như yêu cầu. Kênh/cột nằm trong x 180–900; không có lệch tâm.

## Chữ trên màn hình

Cột N = chữ mới, không có nguyên văn ở script (cần delta fact-check). "—" = có trong cột On-screen/VO của script.

| Cảnh | Chữ | N |
|---|---|---|
| mọi cảnh có scope | `1 ô = 0.5 s` (nhịp 1–3), `1 ô = 2 s` (5, 8), `1 ô = 1 s` (6), `1 ô = 20 s` (7) — nhãn thang thời gian (v2 đổi từ `TIME/DIV x s` cho đỡ giống tham số); số là bước chia thực của lưới vẽ | N (nhãn thiết bị; giá trị = bước lưới thực tế của cửa sổ thời gian) |
| 1 | Ví dụ giả định | — |
| 1 | 503 Service Unavailable | — |
| 1 | Thử lại ngay → có thể quá tải thêm | — |
| 1, 5, 6 | `client 1`, `client 2`, `client 3` (nhãn kênh) | N (từ "client" có trong script; số thứ tự kênh là mới) |
| 1, 5, 6 | `tải` (nhãn kênh cộng các xung trùng nhau) | N |
| 2 | Tạm thời: 408, 429, 5xx (thường đáng thử) | — |
| 2 | Vĩnh viễn: sai quyền, yêu cầu sai | — |
| 2 | `Tạm thời`, `Vĩnh viễn` (nhãn hai kênh) | N nhẹ (lặp từ khoá của hai dòng trên) |
| 3 | Idempotent | — (là nhãn kênh 1) |
| 3 | `Không idempotent` (nhãn kênh 2) | N (có trong VO: "Không idempotent thì nên tránh…") |
| 3 | Không chắc → nên tránh tự thử lại | — |
| 4 | Mức chờ tối đa: / 1 → 2 → 4 → 8 → 16 → 30 s (trần) (hai dòng của một câu) | — (cắt dòng, nguyên văn) |
| 4 | `1`, `2`, `4`, `8`, `16`, `30` (trên đầu cột) và `trần` (cạnh đường đứt) | — (từ dãy trên) |
| 4 | Tham số giả định | — |
| 5 | 3 client: tại giây 1, 3, 7, 15 | — |
| 5 | `1`, `3`, `7`, `15` (mốc giây dưới băng tải) | — |
| 5 | Vẫn đồng loạt | — |
| 5 | AWS: "clusters of calls" | — |
| 6 | Jitter = ngẫu nhiên (minh hoạ, giả định) | — |
| 6 | Giây thử lại (cộng dồn), mỗi dòng một client: | — |
| 6 | `0.3 · 0.6 · 3.2 · 3.8` / `0.5 · 1.3 · 1.5 · 5.6` / `<0.1 · 0.9 · 1.2 · 1.9` (nằm cạnh `client 1/2/3`) | — (chuỗi từ `onscreen_backoff.py`) |
| 6 | Tản ra | — |
| 7 | Retry-After: 120 | — |
| 7 | số giây hoặc ngày giờ | — |
| 7 | Theo mình: nên cân nhắc dùng | — |
| 8 | Tối đa 5 lần gọi, gồm lần đầu (giả định) | — |
| 8 | Hết lượt → báo lỗi | — |
| 9 | Theo mình: không có con số chuẩn | — |
| 9 | Chỉnh theo dịch vụ | — |
| outro | Follow kênh và ấn thích để / không bỏ lỡ video mới! | — (câu outro cố định) |
| outro | Giọng đọc tạo bằng TTS (AI) | — (nhãn cố định) |

### Hình (không chữ) cần delta fact-check

- **Nhịp 1**: ba kênh gọi lại 6 lần, **cách đều ~0,7 s, cả ba trùng nhau**: minh hoạ "thử lại ngay"; khoảng cách không phải số liệu. Cột "tải" cao 3 = số client trùng thời điểm.
- **Nhịp 2**: hai xung ngắn rồi một xung cao ở kênh "Tạm thời" (lỗi, lỗi, thành công); kênh "Vĩnh viễn" một xung rồi dấu chéo. Không có số.
- **Nhịp 3**: trạng thái một bậc (idempotent) so với mỗi xung một bậc; không có số.
- **Nhịp 4**: cột 1, 2, 4, 8, 16, 30 theo tỉ lệ tuyến tính; đường đứt "trần" ở 30. Dãy là `backoff_ceiling(n)` (D1).
- **Nhịp 5**: có thêm xung ở **giây 0** (lần gọi đầu bị lỗi, "ba client lỗi cùng lúc" trong VO). Giây 1, 3, 7, 15 là cộng dồn như script. Giả định phản hồi tức thì.
- **Nhịp 6**: vị trí xung = `onscreen_backoff.py` (seed 7, 2 chữ số; 0.04 hiển thị `<0.1`); vạch lần gọi đầu vẫn ở giây 0.
- **Nhịp 7**: xung mờ ở giây 1 (chờ do backoff) bị thay bằng xung ở giây 120 (Retry-After: 120); khớp `call_with_retry` (`wait = max(wait, retry_after)`). Con trỏ hổ phách đo 0 → 120 s.
- **Nhịp 8**: năm xung ở 0, 1, 3, 7, 15 (= 5 lần gọi gồm lần đầu, chờ 1, 2, 4, 8); dấu chéo ở sau xung thứ năm = hết lượt báo lỗi.
- **Nhịp 9**: ba đường `min(cap, base·2^n)` với (base, cap) = (0.5, 8), (1, 30), (2, 120), trục log, **không hiện số**; đường đậm là bộ (1, 30) đã dùng. Chỉ để nói "không có con số chuẩn".

## Frame đã xem (độ phân giải đầy đủ 1080×1920)

Xem ở phần "Báo cáo QA nội bộ" của `status.yaml`/báo cáo cuối: 0 s, 4 s, 7,9 s; 10 s, 12,5 s, 16 s; 19 s, 21 s, 24 s; 27 s, 31 s, 33,5 s; 35,6 s, 38,3 s, 39,3 s; 40,4 s, 42 s, 44,9 s; 46,5 s, 49 s, 51,5 s; 54 s, 56,5 s, 58 s; 59 s, 61 s, 63,5 s; 65 s, 68,5 s.

## Sửa sau QA lần 1 (2026-12-10; chưa QA lại)
- Dòng `AWS: "clusters of calls"` gõ từ ~38,0 s và giữ tới ~40,6 s (đọc được trọn ≈1,8 s).
- Cụm đường trần nhịp 9 + outro dịch về tâm mực 539,5; dòng giá trị nhịp 6 co vào (mép phải ≤ 882); `Theo mình…` (nhịp 7) và `Tản ra` nâng lên y 1306.
- Phụ đề: thêm GLUE (yêu cầu, giới hạn, ngẫu nhiên…), cue 1 dòng căn giữa hộp 2 dòng.
- Tiêu đề nhịp 2 hiện từ 8,4 s; cột đồ thị nhịp 4 mọc từ 27,2 s. Nhãn thang đổi thành `1 ô = x s`. Không thêm chữ "ví dụ" vào nhịp 3 (tuỳ chọn, bỏ qua).
