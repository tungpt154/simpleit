# Script (vi) — Cả làng gửi lại cùng một lúc

- **ID:** 2026-008-ds08-ca-lang-gui-lai
- **Series:** Chuyện làng Đình Sinh — tập 8/30 (xem `series/dinh-sinh/bible.md`)
- **Phiên bản:** v3
- **Số âm tiết (VO):** ~313 → **Ước lượng:** ~82–88s
- **Ý chính:** Ai cũng thử lại ngay thì hệ thống không hồi phục được; chờ tăng dần, lệch nhau một chút, và biết lúc dừng.

## Phương án hook
1. (Hình) Cây cầu tre vừa sửa xong, hàng trăm người cùng ùa lên, cầu oằn xuống. VO: "Cầu vừa sửa xong… thì cả làng cùng ùa lên."
2. "Cây cầu không gãy vì lũ. Nó gãy lần hai vì cả làng."
3. "Sửa xong cầu mới là lúc nguy hiểm nhất."
**Chọn:** #1 — hình mạnh, tắt tiếng vẫn hiểu; chứng minh ở nhịp 5. (#2 bị loại vì hơi giật tít: lần đầu cầu gãy không nhất thiết vì lũ.)

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–3s | Cầu vừa sửa xong… thì cả làng cùng ùa lên. | **Cầu vừa sửa xong — cả làng ùa lên** | Cây cầu tre sang xóm Chợ, hàng trăm người đưa tin chen lên cùng lúc, cầu oằn xuống. | ASSUMPTION |
| 2 | 3–11s | Làng Đình Sinh, năm ấy có một nghìn người. Thư sang xóm Chợ đều qua một cây cầu. Luật làng: chưa thấy biên nhận thì gửi lại. | Cartouche: **Làng Đình Sinh · 1.000 người · 1 cây cầu** · `không thấy biên nhận → gửi lại` | Cây cầu tre bắc qua sông; người đưa tin qua lại; biên nhận đóng dấu đỏ (tập 6) trong túi Cam. | ASSUMPTION |
| 3 | 11–16s | Sáng ấy, cầu gãy. Thư không qua, biên nhận không về. | **Cầu gãy — biên nhận không về** | Nhịp giữa cầu sụp; thư dồn ở đầu cầu bên này. | ASSUMPTION |
| 4 | 16–23s | Ai cũng gửi lại. Rồi gửi lại nữa. Đầu cầu, người đưa tin đứng chen kín. | **Ai cũng gửi lại — liên tục** | Đầu cầu đông dần theo từng khung; bà Hai, chú Tào cùng dúi thư mới. | ASSUMPTION |
| 5 | 23–31s | Trưa, cầu sửa xong. Cả đám đông cùng dồn lên một lúc. Cầu lại quá tải, lại phải đóng. | **Sửa xong — dồn lên — lại đóng** | Thợ vừa buộc nút lạt cuối; đám đông ùa lên; tấm biển "đóng cầu" treo lại. | ASSUMPTION |
| 6 | 31–46s | Cụ Bá đặt lệ mới: mỗi lần gửi lại, chờ lâu gấp đôi lần trước. Cộng thêm một khoảng bốc thăm, để không ai trùng giờ ai. Quá năm lần thì thôi, báo lại cho người gửi. Cái giá: thư đến chậm hơn. | **Chờ gấp đôi · bốc thăm thêm · tối đa 5 lần** | Bảng lệ ở sân đình; ống thăm giấy cuộn để bốc thăm; người đưa tin qua cầu thưa, đều. | ASSUMPTION |
| 7 | 46–53s | *(tiếng mõ)* Trong hệ thống, cảnh ấy là **retry storm**: retry dồn dập làm một dịch vụ đang hồi phục lại quá tải lần nữa. | **RETRY STORM** · bão thử lại | Tờ giấy lật sang mặt sau: sơ đồ mực chàm. Cây cầu thu nhỏ thành biểu tượng "Service"; vô số mũi tên dồn vào. | FACT [S1][S3] |
| 8 | 53–59s | Chờ lâu gấp bội sau mỗi lần — ví dụ gấp đôi — là **exponential backoff**. Thường có một mức trần, để không chờ quá lâu. | `exponential backoff` · 1 → 2 → 4 → 8 … (có trần) | Các khoảng chờ dài dần trên trục thời gian, chạm vạch "trần". | FACT [S1][S2][S5] |
| 9 | 59–67s | Nhưng nếu ai cũng chờ đúng bằng nhau, họ lại cùng tới một lúc. Thêm một khoảng ngẫu nhiên — **jitter** — để rải các lần thử ra. | `jitter` = thêm ngẫu nhiên | Hai trục thời gian: trên, các lần thử dồn thành cụm; dưới, rải đều. | FACT [S1][S2] |
| 10 | 67–75s | Và phải có giới hạn: mỗi request chỉ thử lại vài lần. Cả hệ thống cũng nên có **retry budget** — hết ngân sách thì báo lỗi, không thử nữa. | `retry limit` · `retry budget` | Bộ đếm "lần thử" dừng ở mức tối đa; một nắm hạt gạo "ngân sách" trên bảng luật vơi dần. | FACT [S1][S3][S4] |
| 11 | 75–83s | Khác với làng ở chỗ: trong hệ thống, một yêu cầu có thể được thử lại ở nhiều tầng. Mỗi tầng thử bốn lần, ba tầng chồng lên nhau có thể thành sáu mươi tư lần. | **Khác với làng:** nhiều tầng cùng thử → tới 4 × 4 × 4 = 64 | Ba tầng ô chàm xếp chồng; mỗi tầng nhân bốn mũi tên. Chú thích nhỏ: "Nguồn: Google SRE Book". | FACT [S4] |
| 12 | 83–88s | Ai cũng thử lại ngay thì không ai qua được. Chờ một chút là giúp cả làng. | Cartouche đỏ son: *"Ai cũng thử lại ngay thì không ai qua được. Chờ một chút là giúp cả làng."* | Quay về mặt trước: người đưa tin qua cầu thưa thớt, nhịp nhàng; con dấu đỏ ở góc tranh. | OPINION (câu kết của series, đúng về kỹ thuật) |
| 13 | 88–92s | Nhưng rồi… chuyện lớn nhất năm ấy lại nằm ở cuốn sổ duy nhất của làng. | **Tập sau:** Một cuốn sổ, một ngọn đèn dầu | Ông Lành đeo kính, bên ngọn đèn dầu, ôm cuốn sổ dày duy nhất. | ASSUMPTION |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` (hư cấu / minh hoạ)

## Code trên màn hình
Không có code. Thuật ngữ / ký hiệu trên màn hình: `retry storm`, `exponential backoff`, dãy `1 → 2 → 4 → 8` (minh hoạ, đơn vị tuỳ ý), `jitter`, `retry limit`, `retry budget`, `4 × 4 × 4 = 64` (có nguồn).

## Takeaway (1 câu)
Khi thử lại: chờ tăng dần, thêm một chút ngẫu nhiên, đặt giới hạn số lần — và đừng để nhiều tầng cùng thử lại một việc.

## Ghi chú cho fact-checker
- Mốc 1.000 người và "tối đa năm lần" là **minh hoạ** của làng; không phải con số khuyến nghị.
- ⚠ Sắc thái bắt buộc: tập nói đủ ba thứ — backoff (nhịp 8), jitter (nhịp 9), giới hạn số lần / retry budget (nhịp 10). S2 cho thấy chỉ backoff thì "there are still clusters of calls"; S1: "If all the failed calls back off to the same time, they cause contention or overload again".
- Nhịp 7: "retry storm" theo S3 (Azure gọi đây là antipattern; S3 và S5 nói tình huống này còn được gọi là thundering herd). S1: retries "can even delay recovery by keeping the load high long after the original issue is resolved" — khớp cảnh cầu vừa sửa xong lại quá tải.
- Nhịp 8: VO nói "gấp bội — ví dụ gấp đôi"; gấp đôi là trường hợp hệ số 2 của exponential backoff (S5: chờ tỉ lệ với `2^n`). S1/S2: thường có mức trần.
- Nhịp 9: ẩn dụ "bốc thăm" = ngẫu nhiên. Video không nêu công thức jitter cụ thể (S2 có nhiều biến thể như "Full Jitter"; công thức trong S2 chỉ ở dạng hình).
- Nhịp 10: "retry budget" theo S4 ("server-wide retry budget"; "if the retry budget is exceeded, don't retry; just fail the request"). S1 mô tả cách làm tương tự bằng token bucket — không nêu tên trên video để giữ ≤ 2 thuật ngữ mới nặng. Không dùng con số phần trăm (không có nguồn).
- Nhịp 11: S4 — "a single user action may create 64 attempts (4^3) on the database" và khuyên "avoid amplifying retries by issuing retries at multiple levels". "Bốn lần" mỗi tầng = 1 lần đầu + 3 lần thử lại (cách S4 tính 4^3). Ở làng chỉ có một lớp người gửi, nên đây là điểm ẩn dụ không khớp. VO nói "có thể thành" vì S4 viết "may create" — 64 là mức tối đa khi cả ba tầng đều thử hết lượt.
- Retry an toàn cần thao tác idempotent (tập 7) — không nhắc lại trên VO để giữ một ý chính; hình biên nhận đóng dấu vẫn xuất hiện ở nhịp 2.
- Teaser khớp "Mầm tập sau" của outline; mở chương II (dữ liệu).

## Lịch sử sửa
- **v2 (2026-10-26)** — sửa theo `fact-check.md`:
  - Visual nhịp 6 và 10: bỏ ống thẻ tre (bible §4 dành thẻ tre cho rate limit token, tập 25) → bốc thăm bằng thăm giấy cuộn; retry budget vẽ bằng nắm hạt thóc trên bảng lệ.
  - Nhịp 8: "chờ lâu gấp đôi" → "chờ lâu gấp bội — ví dụ gấp đôi" (gấp đôi chỉ là trường hợp phổ biến).
  - Nhịp 11: "là sáu mươi tư lần" → "có thể thành sáu mươi tư lần"; on-screen "→ tới 4 × 4 × 4 = 64" (S4: "may create").
  - Cập nhật ghi chú cho fact-checker.
- v2.1 (2026-10-26, lead) — theo re-check: visual retry budget đổi thành "hạt gạo trên bảng luật" cho khớp bible §4.
- **v3 (2026-10-27)** — theo bible §5: câu dẫn nhịp 7 và nhịp 11 "Trong phần mềm" → "Trong hệ thống" (không đổi nội dung kỹ thuật). VO cần TTS lại; fact-check cần re-check phần thay đổi.
