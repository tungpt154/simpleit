# Script (vi) — Làng Chè chờ ba ngày

- **ID:** 2026-035-ds35-lang-che-cho-ba-ngay
- **Series:** Chuyện làng Đình Sinh — mùa 2, tập 35/60 (xem `series/dinh-sinh/bible.md`, `series/dinh-sinh/season-2.md`, `series/dinh-sinh/outline-s2.md` hàng 35)
- **Phiên bản:** v2
- **Số âm tiết (VO):** lệnh bible §6 (nguyên văn, locale mặc định): v1 = 345; **v2 = 326** (đo 2026-11-01; trần mùa 2 ≤ 330). Chưa gồm outro. Bấm giờ bằng Thanh Bình ở QA.
- **Ước lượng:** ~90s kể cả outro, quy theo số đo thật của ds25 (đếm sạch 307 ≈ 92s kể cả outro). Bản v1 ghi "~85–90s" là lạc quan (v1 ước ~95–96s theo ds25). Cần đọc thử bấm giờ trước khi render TTS.
- **Ý chính:** Đưa bản sao của thứ ít đổi tới gần người cần (CDN/edge) thì mỗi lượt đi về ngắn hơn; thứ đổi từng lúc hoặc cần đúng tuyệt đối vẫn phải hỏi nơi gốc (origin).

## Phương án hook
1. (Hình) Bà Chè đứng trên đỉnh đồi chè, trước mặt là con đường dài ngoằn ngoèo xuống tận thị trấn Đình Sinh ở chân trời; bên đường ba vầng mặt trời lặn mọc nối nhau. VO: "Xem một cuốn danh mục… mất ba ngày đường."
2. "Làng Chè hỏi một câu. Ba ngày sau mới có câu trả lời."
3. "Hàng ở Đình Sinh không xa. Đường về Đình Sinh mới xa."
**Chọn:** #1 — hình con đường dài tự kể chuyện khi tắt tiếng; "ba ngày" được chứng minh ngay ở nhịp 2–5 (làng xa nhất, ba ngày là đi đường chứ không phải xem hàng), và được giải ở nhịp 6 (quầy nhánh). Cả ba phương án đều được nội dung chứng minh: #2 ở nhịp 4, #3 ở nhịp 5.

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–3s | Xem một cuốn danh mục… mất ba ngày đường. | **Xem danh mục — mất ba ngày đường** | Bà Chè (nón lá, gùi chè lục) trên đỉnh đồi; con đường dài ngoằn ngoèo xuống thị trấn ở chân trời; ba vầng mặt trời mọc lặn nối nhau trên đường. | ASSUMPTION |
| 2 | 3–9s | Vùng Đình Sinh, năm ấy có năm làng. Làng Chè trên đồi, xa nhất. Xem danh mục, phải về tận Đình Sinh. | Cartouche: **Vùng Đình Sinh · 5 làng** · `Làng Chè → (đi về ~3 ngày) → Đình Sinh` | Bản đồ vùng: thị trấn ở giữa, làng Gốm bên sông, làng Chài ven đầm, làng Lụa bên cánh đồng, làng Chè trên đồi xa nhất; đường từ làng Chè dài nhất. | ASSUMPTION |
| 3 | 9–12s | Lúc ít buôn bán: một chuyến, mua cả mùa. | **Ít buôn — một chuyến là đủ** | Bà Chè gánh hàng về một chuyến, xếp đầy gian nhà. | ASSUMPTION |
| 4 | 12–18s | Lúc buôn bán nhiều: hỏi mẫu bát, ba ngày. Gộp cả danh sách vào một lá thư rồi — vẫn ba ngày. | **Buôn nhiều — câu nào cũng ba ngày** | Chị Lái (khăn mỏ quạ xanh, đòn gánh) đi lên đi xuống con dốc; lá thư dài gộp cả danh sách (hình đã quen từ tập 34) vẫn phải đi hết con đường. | ASSUMPTION |
| 5 | 18–22s | Ba ngày ấy không phải để xem hàng. Là để đi đường. | **Không phải xem hàng — mà là đi đường** | Đồng hồ cát chia hai phần: phần nhỏ xíu "xem hàng", phần lớn "đi đường". | ASSUMPTION |
| 6 | 22–32s | Thị trấn mở một quầy nhánh ở làng Chè, giữ sẵn bản sao mẫu hàng, danh mục — thứ ít đổi. Còn giá lúc chốt đơn và trừ kho vẫn hỏi kho chính: cần đúng từng lúc. | **Quầy nhánh ở làng Chè:** mẫu hàng, danh mục (ít đổi) · **Giá lúc chốt đơn, trừ kho:** hỏi kho chính | Quầy nhỏ mái lá dưới đồi chè, bày mẫu bát, tấm lụa, cuốn danh mục; dân làng Chè đứng xem ngay. Góc khung: hình nhỏ bảng giá cũ và bà Hai cau mày (nhắc tập 17), không lời. Mũi tên "chốt đơn" vẫn chạy về kho lương của chú Tào. | ASSUMPTION |
| 7 | 32–38s | Danh mục đổi thì báo nhánh bỏ bản cũ. Cái giá: thêm một quầy phải giữ, báo có khi chậm. | *Cái giá:* thêm quầy phải giữ · báo bỏ bản cũ có khi chậm · hỏi giá vẫn phải chờ | Cam (trưởng trạm thư, khăn đỏ) sai người mang tin "bỏ danh mục cũ" lên đồi; ở quầy nhánh cuốn danh mục cũ vẫn còn trên bàn một lúc; một khách làng Chè cầm phiếu hỏi giá, ngồi chờ. | ASSUMPTION (ánh xạ FACT [S4][S11]) |
| 8 | 38–42s | *(tiếng mõ)* Trong hệ thống, đây là **CDN** — mạng phân phối nội dung. | **CDN** · content delivery network · mạng phân phối nội dung | Tờ giấy lật sang mặt sau, sơ đồ mực chàm: một ô "Origin" ở giữa, nhiều ô "Edge" rải quanh, mỗi ô cạnh một nhóm người dùng. | FACT [S1 §2.4/§3][S2][S5] |
| 9 | 42–48s | Kho chính là **origin**, nơi giữ bản gốc. Quầy nhánh là **edge** — máy đặt gần người dùng, giữ bản sao. | `origin` = bản gốc · `edge` = bản sao, gần người dùng | Biểu tượng kho lương cạnh ô `origin`; biểu tượng quầy nhánh mái lá cạnh ô `edge`. | FACT [S1][S5] |
| 10 | 48–55s | Tín hiệu đi càng xa càng lâu. Gần lại thì mỗi lượt đi về ngắn hơn — **latency** giảm. Số lượt thì vẫn vậy. | `latency (độ trễ) ↓` · mỗi lượt ngắn hơn, **số lượt không đổi** · *gần = đi về nhanh, không hẳn gần nhất trên bản đồ* | Hai mũi tên đi về: một dài (người dùng ↔ origin), một ngắn (người dùng ↔ edge); đếm số lượt hai bên bằng nhau. Không ghi con số thời gian. | FACT [S9][S5][S7] |
| 11 | 55–62s | Hợp với thứ ít đổi, ai xem cũng như nhau: **static content**. Thứ đổi từng lúc, hay riêng từng người, thường vẫn về tận origin. | `static content` → edge · `dynamic content` / riêng từng người → thường về `origin` | Hai luồng: biểu tượng danh mục dừng ở edge; biểu tượng phiếu chốt đơn đi xuyên qua edge về origin. | FACT [S5][S7][S3] |
| 12 | 62–70s | Bản ở edge có thể cũ: trong hạn dùng — **TTL** — gốc có đổi, edge vẫn đưa bản cũ. Muốn bỏ sớm thì **purge**, nhưng không xong ngay. | `TTL` = hạn dùng của bản sao · `purge` = xoá bản sao — không tức thì | Cuốn danh mục ở edge có thẻ hạn dùng; ở origin trang danh mục đã đổi, edge vẫn đưa bản cũ tới hết hạn; lệnh `purge` đi kèm đồng hồ cát nhỏ. Hình bảng giá cũ (tập 17) thu nhỏ ở góc — chỉ nhắc, không giảng lại. Không ghi con số thời gian purge. | FACT [S3][S5][S4][S11][S8] |
| 13 | 70–78s | Khác với làng ở chỗ: quầy nhánh thật thường không chép sẵn mọi thứ. Người đầu tiên hỏi thì nhánh mới về kho lấy, rồi giữ lại cho người sau. | **Khác với làng:** edge thường không chép sẵn mọi thứ · người đầu tiên hỏi → edge về origin lấy → giữ lại cho người sau | Người dùng thứ nhất hỏi edge → mũi tên dài về origin → edge cất bản sao; người thứ hai hỏi → nhận ngay ở edge. | FACT [S1][S2][S3][S7] |
| 14 | 78–83s | Thứ ít đổi thì nên đến gần người cần. Thứ cần đúng từng lúc thì vẫn phải hỏi tận kho. | Cartouche đỏ son: *"Thứ ít đổi thì nên đến gần người cần. Thứ cần đúng từng lúc thì vẫn phải hỏi tận kho."* | Quay về mặt trước tờ tranh: quầy nhánh dưới đồi chè đông người xem hàng; con đường về kho lương vẫn còn đó; con dấu đỏ góc tranh. | OPINION (câu kết của series, đúng về kỹ thuật) |
| 15 | 83–87s | Nhưng rồi… khách các làng đổ về thị trấn, mỗi phường tự kiểm thẻ bài một kiểu. | **Tập sau:** Mỗi phường một cái cổng | Khách năm làng chen vào thị trấn; bốn phường, mỗi cửa một người kiểm thẻ bài một kiểu; một người lạ đi lạc giữa các phường. | ASSUMPTION |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` (hư cấu / minh hoạ)

**Outro (không nằm trong bảng):** sau nhịp 15 (~87–90s), khi hiện `disclaimer_fiction` + `disclaimer_tts`, giọng kể đọc nguyên văn `series/dinh-sinh/outro.vi.txt`: "Follow kênh và ấn thích để không bỏ lỡ video mới!" — `scripts/tts/render.py` tự thêm nhịp này (`kind: "outro"`) cho ds≥05, không ghi vào bảng để khỏi đọc hai lần. Lời kêu gọi của kênh, không có nhãn FACT/OPINION (bible §5).

## Code trên màn hình
Không có code. Thuật ngữ trên màn hình: `CDN`, `content delivery network`, `origin`, `edge`, `latency`, `static content`, `dynamic content`, `TTL`, `purge`. Không tên nhà cung cấp, không con số tăng tốc / mili-giây.

## Takeaway (1 câu)
Thứ ít đổi, ai xem cũng như nhau thì đặt bản sao gần người dùng (edge) để mỗi lượt đi về ngắn hơn; thứ đổi từng lúc hay cần đúng tuyệt đối vẫn hỏi nơi gốc — và nhớ bản sao có thể cũ tới hết hạn.

## Ghi chú cho fact-checker
- **Đếm âm tiết (v2):** đếm sạch từng nhịp (1: 9 · 2: 22 · 3: 9 · 4: 21 · 5: 12 · 6: 36 · 7: 20 · 8: 11 · 9: 20 · 10: 23 · 11: 25 · 12: 27 · 13: 30 · 14: 20 · 15: 17 = **302**; outro 11 do render.py thêm). Lệnh bible §6 nguyên văn: v1 = 345 (fact-checker đo) → v2 = 345 − 17 = **328** (cắt: nhịp 7 "và hỏi giá vẫn phải chờ" −6; nhịp 4 "Hỏi tấm lụa, lại ba ngày." −6; nhịp 2 "Muốn xem mẫu hàng, danh mục," → "Xem danh mục," −3; nhịp 6 "và việc trừ kho, vẫn phải hỏi" → "và trừ kho vẫn hỏi" −2). Con số 328 là tính toán, chưa chạy lệnh lại — cần chạy để xác nhận ≤ 330. Các cụm giữ độ chính xác **không** cắt: "thường", "không xong ngay", "số lượt thì vẫn vậy", "người đầu tiên hỏi", "cần đúng từng lúc".
- "Năm làng", "đi về ~3 ngày", "ba ngày" ở mọi nhịp là **minh hoạ** (ASSUMPTION), không phải số liệu.
- **⚠ tập 35 (outline-s2):** "CDN không làm dữ liệu động 'gần' hơn nếu vẫn phải về origin — nhưng cũng không 'vô dụng'; gần lại rút ngắn mỗi lượt, không giảm số lượt; purge không tức thì."
  - Nhịp 10: chỉ nói **mỗi lượt** ngắn hơn, "số lượt thì vẫn vậy" (notes §4.2; S9 thời gian truyền tăng theo quãng đường; S5 "close to end users to minimize latency"). Không lẫn với batching tập 34 (nhịp 4 nhắc bằng hình: gộp thư rồi vẫn ba ngày). On-screen thêm "gần = đi về nhanh, không hẳn gần nhất trên bản đồ" theo S7 ("nearest… in terms of latency") và S1 §2.4 (vị trí tĩnh "usually not sufficient"). Độ trễ còn do tắc nghẽn (S1 §2.4) — không nói khoảng cách là nguyên nhân duy nhất.
  - Nhịp 11: giữ chữ "thường" (S5 "typically"; S7 dynamic requests và PUT/POST/DELETE "go directly to the origin"; S3 §5.2.2.7 `private` không lưu ở shared cache). Không nói "CDN chỉ dùng cho nội dung tĩnh" hay "vô dụng với dữ liệu động"; không giải thích phần tăng tốc kết nối tới origin (ngoài phạm vi).
  - Nhịp 12: TTL — trong hạn, bản cũ vẫn được dùng (S3 §4.2, §5.2.2.1; S5 "items aren't removed from the CDN until the time to live expires"). Purge dẫn **S4** (RFC 8007: lệnh có trạng thái pending/active/complete, thời điểm do bên nhận quyết) và **S11** (tài liệu chính thức một CDN: purge cần thời gian để lan tới mọi edge — nguồn trực tiếp cho "không xong ngay", vì RFC 8007 là đặc tả liên thông giữa hai CDN), S5, S8 — **không** dẫn RFC 9111 cho purge. Không đưa con số thời gian của S11 lên video. "Báo nhánh bỏ bản cũ" (nhịp 7) = purge, không dùng chữ invalidate (S4 tách hai khái niệm).
- **Nhịp 6 — giá ở kho chính là lựa chọn, không phải luật của CDN** (brief "Ghi chú sau research", notes §4.1): viết "giá lúc chốt đơn, và việc trừ kho … cần đúng từng lúc", không viết "giá không bao giờ để ở nhánh". S6 lấy "product and pricing information" làm ví dụ dữ liệu nên cache, và chính S6 khuyên cache phần tĩnh, lấy phần động khi cần. Câu kết (nhịp 14) cũng dùng "cần đúng từng lúc" thay cho "đổi từng lúc" của nháp outline để khỏi ngụ ý mọi dữ liệu hay đổi đều cấm cache.
- Nhịp 7 — cái giá: thêm quầy phải giữ (S5 Challenges: Deployment, Versioning & TTL, Testing); báo bỏ bản cũ có khi chậm (S4, S11, S8); "hỏi giá vẫn phải chờ" (yêu cầu động vẫn về origin, S7) v2 chỉ còn trên on-screen — trong VO ý này đã có ở nhịp 6 và 11. Không nêu "điểm hỏng duy nhất" (S5) để giữ độ dài; có thể thêm nếu fact-checker thấy cần.
- Nhịp 8: "CDN" — cả RFC 3466 (S1 §2.4, §3) lẫn RFC 6707 (S2 §1.1) đều ghi hai cách mở rộng "Content Distribution Network" / "Content Delivery Network" là đồng nghĩa (sửa v1 theo fact-check M3); on-screen giữ "content delivery network", "mạng phân phối nội dung" dịch được cho cả hai.
- Nhịp 13 ("Khác với làng"): dùng phương án (a) của notes §5, giữ chữ "thường" — S1 §3 (pre-positioning **hoặc** fetching on demand), S2 §1.1 (dynamic acquisition), S3 §4.1 (không có bản lưu → chuyển về origin), S7 (thêm vào cache "for the next time someone requests it"). Truyện "quầy nhánh giữ sẵn" ứng với pre-positioning — vẫn đúng, nhịp này nói nó không phải cách duy nhất.
- Không dạy lại cache/invalidation (tập 16–18): bảng giá cũ và bà Hai chỉ xuất hiện bằng hình ở nhịp 6 và 12, không có lời. Notes §4.10: CDN là **nhiều** bản sao ở **nhiều nơi xa**, khác bảng giá ở cổng chợ.
- Không dùng ví dụ Steam (S10) trong video. Nếu publisher-prep muốn dùng trong mô tả, fact-checker phải mở lại S10 (số "about 34k").
- Quy ước ẩn dụ: không dùng "dấu", "mã tóm tắt", "số hiệu" ở tập này; con dấu đỏ góc tranh ở nhịp 14 chỉ là mô-típ trang trí cố định của series. Tiếng mõ chỉ ở nhịp 8.
- Nhân vật: bà Chè (gùi lục), chị Lái (khăn xanh), Cam (khăn đỏ) — không xuất hiện cùng đội đưa tin trong cùng khung nên không trùng màu khăn.
- Caption (season-2 §2): giữ ít nhất một link hạng A trung lập — đề xuất RFC 9111 (S3) hoặc RFC 3466 (S1).

## Lịch sử sửa
- **v2 (2026-11-01)** — theo `fact-check.md` (v1, passed, 5 minor):
  - M1: cắt 17 token VO để lệnh bible §6 ≤ 330 (345 → 328, tính toán; cần chạy lại xác nhận): nhịp 7 bỏ "và hỏi giá vẫn phải chờ" khỏi VO (giữ on-screen); nhịp 4 bỏ "Hỏi tấm lụa, lại ba ngày."; nhịp 2 "Muốn xem mẫu hàng, danh mục," → "Xem danh mục,"; nhịp 6 "và việc trừ kho, vẫn phải hỏi" → "và trừ kho vẫn hỏi". Giữ nguyên các cụm giữ độ chính xác. Sửa ước lượng ở header (~90s kể cả outro, theo nhịp đo ds25), ghi số đếm; dời timeline.
  - M2: on-screen nhịp 10 `latency` → `latency (độ trễ) ↓`.
  - M3: nhãn nhịp 8 → `[S1 §2.4/§3]`; sửa ghi chú về cách mở rộng CDN ở script và `research/sources.md` (S1, S2 đều ghi cả hai cách).
  - M4: thêm S11 (Azure Front Door — Cache purging) vào `research/sources.md`; nhãn nhịp 12 thêm `[S11]`, nhịp 7 ghi "ánh xạ FACT [S4][S11]". Không đưa con số lên video.
  - M5: outline-s2 hàng 35 đã được lead cập nhật; script không đổi câu kết.
  - Đưa nhịp outro ra khỏi bảng thành ghi chú dưới bảng (render.py tự thêm), như các script mùa 2 khác.
- **v1 (2026-11-01)** — bản đầu, theo brief (đã sửa sau research), research notes §4–§5 và outline-s2 hàng 35.
