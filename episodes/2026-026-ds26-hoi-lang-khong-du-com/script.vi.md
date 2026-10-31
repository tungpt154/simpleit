# Script (vi) — Hội làng không đủ cơm

- **ID:** 2026-026-ds26-hoi-lang-khong-du-com
- **Series:** Chuyện làng Đình Sinh — tập 26/30 (xem `series/dinh-sinh/bible.md`)
- **Phiên bản:** v2.1
- **Số âm tiết (VO):** ~317 → **Ước lượng:** ~85–90s
- **Ý chính:** Khi không đủ cho tất cả, giữ phần cốt lõi cho mọi người và chủ động bớt phần phụ — trong lúc chờ thêm bếp.

## Phương án hook
1. (Hình) Sân đình kín chiếu, mâm nào cũng trống; trong bếp, nồi cơm cạn, khói nghi ngút. VO: "Hội làng đông gấp ba… mà bếp chỉ nấu đủ một."
2. "Ba nghìn khách, cỗ cho một nghìn."
3. "Thêm bếp thì kịp không? Không — nồi cơm cần thời gian."
**Chọn:** #1 — khoảng cách "gấp ba / đủ một" là vấn đề nhìn thấy ngay; được giải ở nhịp 6.

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–3s | Hội làng đông gấp ba… mà bếp chỉ nấu đủ một. | **Khách gấp ba — bếp đủ một** | Sân đình kín chiếu, mâm trống; bếp khói nghi ngút, nồi cạn. | ASSUMPTION |
| 2 | 3–10s | Làng Đình Sinh, năm ấy có tám nghìn rưỡi người. Hội làng năm nay, khách thập phương kéo về. | Cartouche: **Làng Đình Sinh · 8.500 người** · **Hội làng** | Cờ hội, trống hội trước đình; ống thẻ tre của ông Cổng (tập 25) vẫn đặt ở cổng. | ASSUMPTION |
| 3 | 10–16s | Làng đã phát thẻ ở cổng. Nhưng hội làng thì không thể đuổi khách về mãi. | **Không thể từ chối mãi** | Ông Cổng nhìn dòng khách dài, ngập ngừng với ống thẻ đã cạn. | ASSUMPTION |
| 4 | 16–26s | Khách đông gấp ba dự tính. Bếp nấu không kịp. Mâm này chờ mâm kia, người già ngồi đói từ sáng. | **Đông gấp 3 — bếp không kịp** | Hàng mâm trống; cụ già chống gậy, em nhỏ níu áo mẹ. | ASSUMPTION |
| 5 | 26–34s | Mượn thêm bếp, gọi người xóm khác sang nấu. Nhưng nhóm lửa, vo gạo, cơm chín — mất cả canh giờ. | **Thêm bếp — nhưng cần thời gian** | Bếp mới vừa nhóm lửa; nén hương cháy dần bên cạnh. | ASSUMPTION |
| 6 | 34–47s | Trong lúc chờ, làng cắt món phụ: không giò, không nem. Mâm nào cũng có cơm, có canh. Người già, trẻ nhỏ được dọn trước. Khách đến muộn, đành hẹn dịp sau. Cái giá: không ai được ăn đủ món. | **Cắt món phụ · giữ cơm canh · người già, trẻ nhỏ trước** | Mâm chỉ còn cơm, canh, rau; cụ già, em nhỏ cầm bát trước; một khách muộn được mời bát nước chè, hẹn hôm sau. | ASSUMPTION |
| 7 | 47–52s | *(tiếng mõ)* Trong hệ thống, việc này gọi là **graceful degradation** — suy giảm có kiểm soát. | **GRACEFUL DEGRADATION** · suy giảm có kiểm soát | Tờ giấy lật sang mặt sau: một ứng dụng mực chàm, các ô phụ mờ đi, ô lõi sáng. | FACT [S1][S2] |
| 8 | 52–59s | Thiếu sức, hệ thống tắt bớt chức năng không thiết yếu để giữ chức năng cốt lõi. Trả lời có thể kém đầy đủ, nhưng vẫn chạy. | `nonessential` tắt · `core function` giữ | Biểu tượng giò, nem cạnh các ô "gợi ý", "ảnh đẹp" bị tắt; bát cơm cạnh ô "đặt hàng". | FACT [S1][S2] |
| 9 | 59–67s | Khi gần quá tải, hệ thống còn chủ động bỏ bớt yêu cầu, ưu tiên theo mức quan trọng. Gọi là **load shedding**. Để những yêu cầu được nhận vẫn nhanh. | `load shedding` · ưu tiên theo `criticality` | Biểu tượng khách muộn được hẹn dịp sau cạnh các yêu cầu bị gạt ra; yêu cầu "quan trọng" đi qua. | FACT [S4][S5][S6] |
| 10 | 67–75s | Thêm máy tự động gọi là **autoscaling**. Nhưng máy mới cần thời gian để khởi động, và đợt đông có khi qua rồi máy mới sẵn sàng. Nên vẫn phải tính trước sức chứa — **capacity planning**. | `autoscaling` không tức thì · `capacity planning` | Bếp mới vừa đỏ lửa thì hội đã tàn; cạnh đó cuốn sổ "dự tính khách". | FACT [S3][S4] |
| 11 | 75–83s | Khác với làng ở chỗ: máy không tự biết đâu là "cơm canh". Người làm hệ thống phải chọn trước phần nào được cắt — và thử trước khi có chuyện. | **Khác với làng:** phải chọn trước và thử trước | Một cuốn sổ ghi "món chính / món phụ" do người viết sẵn; một buổi "tập dượt" cắt món. | FACT [S1] |
| 12 | 83–88s | Khi không đủ cho tất cả, hãy giữ lại điều quan trọng nhất. | Cartouche đỏ son: *"Khi không đủ cho tất cả, hãy giữ lại điều quan trọng nhất."* | Quay về mặt trước: mâm nào cũng có bát cơm; con dấu đỏ góc tranh. | OPINION (câu kết của series, đúng về kỹ thuật) |
| 13 | 88–92s | Nhưng rồi… hội đông, người lạ ra vào — có người lạ vào được kho lương. | **Tập sau:** Người lạ trong kho lương | Bóng một người lạ không rõ mặt khuất sau cánh cửa kho lương. | ASSUMPTION |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` (hư cấu / minh hoạ)

## Code trên màn hình
Không có code. Thuật ngữ trên màn hình: `graceful degradation`, `nonessential`, `core function`, `load shedding`, `criticality`, `autoscaling`, `capacity planning`.

## Takeaway (1 câu)
Thêm máy cần thời gian; trong lúc đó, giữ chức năng cốt lõi, tắt phần phụ và chủ động từ chối bớt việc ít quan trọng thì tốt hơn để cả hệ thống sập.

## Ghi chú cho fact-checker
- "Gấp ba", "một canh giờ", 8.500 người là **minh hoạ** (ASSUMPTION). Không đưa con số thời gian khởi động máy vì không có nguồn chung.
- ⚠ Phân biệt hai khái niệm: graceful degradation = giảm **lượng việc cho mỗi yêu cầu** / tắt chức năng phụ (S2, S4: "reducing the amount of work that needs to be performed"); load shedding = **bỏ một phần yêu cầu** (S4: "drops some proportion of load"). Ở làng: cắt giò nem = degradation; khách muộn hẹn dịp sau = shedding; người già trẻ nhỏ trước = ưu tiên theo criticality (S5).
- Nhịp 9: "để những yêu cầu được nhận vẫn nhanh" theo S6 ("keep latency low for the requests that the server decides to accept").
- Nhịp 10: "không tức thì" theo S3 ("Autoscaling isn't an instant solution"; "A demand spike might pass before new instances are ready"); "vẫn phải tính trước sức chứa" theo S4 ("proper capacity planning is still needed").
- Nhịp 11: "chọn trước" theo S1 ("as much a business discussion as a technical one"), "thử trước" theo S1 ("the pathways taken in case of component failure need to be tested").
- Nhịp 3 nối với tập 25: rate limiting từ chối người vượt hạn mức; tập này nói về lúc cả hệ thống thiếu sức. S2 cho thấy hai cơ chế dùng cùng nhau ("throttling maintains stability while the system scales out").
- Dịch "graceful degradation" là "suy giảm có kiểm soát", theo `docs/glossary.md`.

## Lịch sử sửa
- **v2 (2026-10-26)** — theo `fact-check.md` (v1):
  - #5 (minor): đổi "xuống cấp có kiểm soát" thành thuật ngữ glossary "suy giảm có kiểm soát" (VO, on-screen, ghi chú).
- **v2.1 (2026-10-29)** — nhịp 7: "Trong phần mềm" → "Trong hệ thống" theo bible §5 (câu dẫn cố định). Chỉ đổi cách dẫn, không đổi khẳng định kỹ thuật. Tạo lại VO (thêm nhịp outro).
