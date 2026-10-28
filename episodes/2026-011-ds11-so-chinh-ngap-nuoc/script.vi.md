# Script (vi) — Sổ chính ngập nước

- **ID:** 2026-011-ds11-so-chinh-ngap-nuoc
- **Series:** Chuyện làng Đình Sinh — tập 11/30 (xem `series/dinh-sinh/bible.md`)
- **Phiên bản:** v2.1
- **Số âm tiết (VO):** ~329 → **Ước lượng:** ~88–90s
- **Ý chính:** Chuyển sang bản dự phòng khi bản chính hỏng là chuyện phải định trước; nếu báo "đã ghi" trước khi chép, lúc chuyển có thể mất những dòng vừa ghi.

## Phương án hook
1. (Hình) Bác Thiết giơ hai bàn tay trắng trước sổ đình: "Tôi trả rồi mà!" VO: "Có sẵn sổ dự phòng. Vậy mà bác Thiết vẫn bị đòi nợ lần nữa."
2. "Nước ngập nhà ông Lành. Và một món nợ đã trả… biến mất."
3. "Sổ dự phòng cứu cả làng — trừ đúng một dòng."
**Chọn:** #1 — nghịch lý cụ thể (có dự phòng vẫn sai), được giải thích ở nhịp 5 và nhịp 9.

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–3s | Có sẵn sổ dự phòng. Vậy mà bác Thiết vẫn bị đòi nợ lần nữa. | **Có sổ dự phòng — vẫn bị đòi nợ lần nữa** | Bác Thiết đứng trước sổ ở đình, giơ hai tay; dòng "Bác Thiết — còn nợ" khoanh đỏ. | ASSUMPTION |
| 2 | 3–10s | Làng Đình Sinh, năm ấy có hai nghìn người. Sổ chính ở nhà ông Lành; bản đình chép theo. | Cartouche: **Làng Đình Sinh · 2.000 người** · `Sổ chính → Bản đình` | Biển "Ghi sổ tại đây" trước nhà ông Lành, biển "Chỉ tra" ở đình (như tập 10). | ASSUMPTION |
| 3 | 10–14s | Lụt về, ngập ngõ nhà ông Lành. | **Lụt — không vào được sổ chính** | Nước bạc trắng ngập ngõ; nhà ông Lành chỉ còn mái; đò không qua được. | ASSUMPTION |
| 4 | 14–23s | Ngày đầu: chợ chờ. Ngày thứ hai: không ai ghi được. Ngày thứ ba: cụ Bá cho lấy bản đình làm sổ chính. | **Ngày 1: chờ · Ngày 2: không ghi được · Ngày 3: đổi sang bản đình** | Ba khung nhỏ nối nhau; cụ Bá vuốt râu, chỉ tay vào cuốn sổ ở đình. | ASSUMPTION |
| 5 | 23–31s | Nhưng bản đình thiếu vài dòng chưa kịp chép — có dòng bác Thiết trả nợ hôm trước lũ. | **Bản đình thiếu những dòng chưa kịp chép** | Trang sổ đình có mấy dòng trống; mảnh giấy "Bác Thiết — đã trả" vẫn nằm trong túi Cam, ướt nước. | ASSUMPTION |
| 6 | 31–46s | Luật mới: ba buổi không có tin sổ chính thì coi như hỏng; chỉ cụ Bá được quyết đổi. Từ nay, ghi dòng nào vào sổ chính, Cam chép ngay sang một bản khác, có biên nhận mới báo "đã ghi". Cái giá: ghi chậm hơn. | **Luật mới:** quá 3 buổi → coi như hỏng · cụ Bá quyết · *chép xong, có biên nhận → mới báo "đã ghi"* · **Giá:** ghi chậm hơn | Biển luật dán ở đình; Cam chạy giữa đình (sổ chính hiện tại) và nhà cụ Bá với biên nhận đóng dấu (như tập 6); dân đứng đợi lâu hơn **trước đình**. | ASSUMPTION |
| 7 | 46–51s | *(tiếng mõ)* Trong hệ thống, chuyển sang bản dự phòng khi bản chính hỏng gọi là **failover** — chuyển đổi dự phòng. | **FAILOVER** · chuyển đổi dự phòng | Tờ giấy lật sang mặt sau. Ô `Primary` gạch chéo, mũi tên chuyển sang ô `Standby` → `Primary mới`; biểu tượng sổ đình cạnh nhãn. | FACT [S1][S7] |
| 8 | 51–56s | Để biết máy chính còn sống, các máy gửi tín hiệu đều đặn — **heartbeat**. Quá hạn không thấy, coi như hỏng. | `heartbeat` · `timeout` | Nhịp tim nhỏ chạy giữa hai ô; nhịp tắt, đồng hồ đếm tới vạch "quá hạn". | FACT [S5][S1] |
| 9 | 56–65s | Nếu máy chính báo "đã ghi" trước, chép sau — **asynchronous replication** — thì lúc failover, những dòng chưa kịp chép có thể mất. Chép càng trễ, mất càng nhiều. | `async`: báo "xong" → chép sau · ⚠ failover có thể mất dữ liệu | Dòng mực đi trên mũi tên chép bị cắt ngang khi ô `Primary` gạch chéo; dòng ấy rơi xuống nước. | FACT [S2][S3][S4] |
| 10 | 65–72s | Nếu chờ ít nhất một máy chép xác nhận rồi mới báo — **synchronous replication** — thì khi chuyển sang đúng máy ấy, dòng đã báo không mất chỉ vì máy chính hỏng. | `sync`: chép xong + xác nhận → mới báo "xong" · *failover sang đúng bản đã xác nhận* | Biểu tượng biên nhận đóng dấu đi ngược từ `Standby` về `Primary`, rồi mới tới người dùng. | FACT [S2][S4][S6] |
| 11 | 72–76s | Cái giá: mỗi lần ghi chờ thêm ít nhất một vòng đi về — và bản chép hỏng thì việc ghi có thể treo. | **Giá:** chờ thêm ≥ 1 vòng đi–về · bản chép hỏng → ghi có thể treo | Đồng hồ cạnh người dùng chạy thêm một nấc; ô `Standby` gạch chéo, mũi tên ghi đứng khựng. | FACT [S2] |
| 12 | 76–81s | Khác với làng ở chỗ: máy không thấy nước lụt, chỉ thấy heartbeat im lặng — mà im lặng có khi chỉ là chậm. | **Khác với làng:** máy chỉ thấy im lặng — không thấy vì sao | Nhịp tim tắt; bên cạnh là hai khả năng: ô gạch chéo, hoặc sợi dây mạng bị kéo dài. | FACT [S1][S5] |
| 13 | 81–86s | Có bản dự phòng chưa đủ. Phải biết khi nào, và ai, được chuyển sang nó. | Cartouche đỏ son: *"Có bản dự phòng chưa đủ. Phải biết khi nào, và ai, được chuyển sang nó."* | Quay về mặt trước tờ tranh: nước rút dần; sổ đình mở trên chiếu; con dấu đỏ đóng góc tranh. | OPINION (câu kết của series, đúng về kỹ thuật) |
| 14 | 86–90s | Nhưng rồi… nước rút, ông Lành về, lại ghi tiếp vào sổ cũ. | **Tập sau:** Hai cuốn sổ cùng làm chủ | Ông Lành lội về, giũ khô cuốn sổ cũ, cầm bút lên — trong khi ở đình cũng có người đang ghi. | ASSUMPTION |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` (hư cấu / minh hoạ)

## Code trên màn hình
Không có code. Thuật ngữ trên màn hình: `failover`, `primary`, `standby`, `heartbeat`, `timeout`, `async` / `asynchronous replication`, `sync` / `synchronous replication`.

## Takeaway (1 câu)
Failover phải được định trước (bao lâu thì coi là hỏng, ai được chuyển); và nếu không muốn mất những gì đã báo "xong", phải chờ ít nhất một bản chép xác nhận — đổi lại mỗi lần ghi chậm hơn.

## Ghi chú cho fact-checker
- "Ba buổi", "ba ngày", 2.000 người là **minh hoạ**; trong máy, timeout thường tính bằng giây và phải lớn hơn thời gian đi-về của mạng (S5).
- ⚠ Nhịp 9: đúng theo S2 — "some transactions that were committed may not have been replicated to the standby server, causing data loss. The amount of data loss is proportional to the replication delay at the time of failover." Từ "có thể" giữ nguyên: không phải lần failover nào cũng mất.
- ⚠ Nhịp 10: "dòng đã báo không mất **chỉ vì máy chính hỏng**" — giới hạn có chủ ý. S2: dữ liệu chỉ có thể mất "if both the primary and the standby suffer crashes at the same time". Điều kiện ngầm: khi failover phải chọn **đúng máy đã xác nhận** (synchronous standby) để lên làm chính. Ở làng: bản đình chính là bản có biên nhận. Nếu có nhiều standby mà chỉ một số là đồng bộ, chọn sai standby vẫn có thể mất dữ liệu — không đi vào chi tiết này trong 90s.
- "Ít nhất một máy chép": PostgreSQL cho chọn số standby đồng bộ qua `synchronous_standby_names` (FIRST/ANY, S2); MySQL semisynchronous chờ "at least one replica" (S6). Không nêu tên tham số trên video.
- Nhịp 11: S2 — "The minimum wait time is the round-trip time between primary and standby." (v2) Cái giá thứ hai nay **có** trong video: nếu standby đồng bộ hỏng, lệnh commit có thể bị treo (S2: "Such transaction commits may never be completed if any one of the synchronous standbys should crash").
- Nhịp 12: dựa trên S1 (heartbeat để "verify the connectivity … and the viability of the primary"; witness server để tránh "inappropriate failover") và S5 (interval phải lớn hơn round trip). Đây cũng là mầm tập 12: S1 — "you must have a mechanism for informing the old primary that it is no longer the primary."
- Hình ảnh tiến hoá: biên nhận đóng dấu (tập 6) = acknowledgement từ standby; biển "Chỉ tra" (tập 10); Cam chép sổ (tập 9).
- (v2) Nhịp 6: luật đồng bộ nói chung cho "sổ chính" hiện tại (lúc này là bản đình), Cam chép sang một bản khác (nhà cụ Bá) — để dòng thời gian khớp nhịp 4 và để tập 12 xảy ra đúng như kể (ông Lành không biết sổ của mình đã thôi là sổ chính).
- (v2) Nhịp 10: S6 (MySQL) là *semi*synchronous và có thể tự lùi về async khi replica không trả lời kịp; S2 (PostgreSQL synchronous replication) là nguồn chính cho câu này.
- Thuật ngữ theo `docs/glossary.md`: "chuyển đổi dự phòng (failover)", "đồng bộ / bất đồng bộ".

## Lịch sử sửa
- **v2 (2026-10-26)** — theo `fact-check.md` v1 (passed, 3 minor): sửa lệch dòng thời gian nhịp 6 (luật áp dụng cho sổ chính hiện tại; dân đợi trước đình; Cam chạy giữa đình và nhà cụ Bá); nhịp 10 thêm điều kiện "chuyển sang đúng máy ấy" (bản đã xác nhận); nhịp 11 thêm cái giá thứ hai: bản chép đồng bộ hỏng thì việc ghi có thể treo; nhịp 7 dùng "chuyển đổi dự phòng" theo glossary; rút gọn nhịp 2, 3, 5, 12; dồn mốc thời gian để kết thúc ≤ 90s.
- **v2.1 (2026-10-28)** — nhịp 7: "Trong phần mềm" → "Trong hệ thống" theo bible §5 (câu dẫn cố định). Chỉ đổi cách dẫn, không đổi khẳng định kỹ thuật. Tạo lại VO (thêm nhịp outro).
