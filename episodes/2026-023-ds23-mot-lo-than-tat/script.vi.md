# Script (vi) — Một lò than tắt, cả làng đứng chờ

- **ID:** 2026-023-ds23-mot-lo-than-tat
- **Series:** Chuyện làng Đình Sinh — tập 23/30 (xem `series/dinh-sinh/bible.md`)
- **Phiên bản:** v2.1
- **Số âm tiết (VO):** ~327 → **Ước lượng:** ~85–90s
- **Ý chính:** Một chỗ chậm có thể kéo cả làng hỏng theo; biết tạm ngừng gọi nó và báo "tạm hết" ngay là cách chặn dây chuyền.

## Phương án hook
1. (Hình) Một lò than nguội; từ cửa lò, hàng người nối dài qua lò rèn, qua phường sửa xe, tới tận chợ. VO: "Một lò than tắt… và cả làng đứng chờ."
2. "Ở làng Đình Sinh, một mẻ than chậm làm cả chợ không có hàng."
3. "Không ai làm sai — mà cả làng đứng im."
**Chọn:** #1 — hình ảnh hàng người nối nhau tự kể chuyện "dây chuyền" kể cả khi tắt tiếng; được chứng minh ở nhịp 5.

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–3s | Một lò than tắt… và cả làng đứng chờ. | **Một lò than tắt — cả làng đứng chờ** | Toàn cảnh: lò than nguội ở đầu tranh; hàng người nối dài qua lò rèn, phường sửa xe, tới cổng chợ. | ASSUMPTION |
| 2 | 3–11s | Làng Đình Sinh, năm ấy có bảy nghìn người. Lò rèn bác Thiết giờ thành bốn phường: than, rèn, nồi, sửa xe. | Cartouche: **Làng Đình Sinh · 7.000 người** · sơ đồ nhỏ: `Than → Rèn → Sửa xe → Chợ` | Bốn phường than, rèn, nồi, sửa xe ở các xóm (tập 21); phường than nấu than cho cả làng; phiếu đặt hàng mẫu mới (tập 22) bay qua lại giữa các hòm thư (tập 3). | ASSUMPTION |
| 3 | 11–17s | Sáng: phường than giao chậm. Thợ phường rèn đứng ở cửa lò than, chờ. | **Sáng — phường rèn chờ than** | Thợ rèn khoanh tay trước lò than đang le lói. | ASSUMPTION |
| 4 | 17–24s | Trưa: phường sửa xe chờ đinh, bản lề của phường rèn. | **Trưa — phường sửa xe chờ rèn** | Hàng chờ thứ hai mọc ra trước lò rèn; xe bò hỏng đứng không. | ASSUMPTION |
| 5 | 24–33s | Chiều: chợ không có hàng. Bà Hai chờ xe, khách chờ bà. Chỉ một lò than nguội — mà cả làng đứng. | **Chiều — chợ không có hàng** | Quầy bà Hai trống; khách đứng chờ; camera kéo lùi thấy cả chuỗi người đứng im nối về lò than. | ASSUMPTION |
| 6 | 33–48s | Bác Thiết đặt một "cầu dao" ở cửa phường: than trễ ba lần liền thì thôi không đặt, khách hỏi thì báo ngay "tạm hết", hoặc bán tạm dao rèn sẵn. Qua một buổi, cho một người sang thử. Than về thì đặt lại. Cái giá: có khách bị từ chối sớm. | **Cầu dao: trễ 3 lần → ngừng đặt → báo "tạm hết" / bán dao rèn sẵn → thỉnh thoảng thử** | Bác Thiết treo tấm thẻ "TẠM HẾT" ở cửa, cạnh giá dao rèn sẵn; một thợ trẻ cầm đèn sang lò than thử; khách quay về, mặt tiếc. | ASSUMPTION |
| 7 | 48–53s | *(tiếng mõ)* Trong hệ thống, chuyện này gọi là **cascading failure** — lỗi dây chuyền. | **CASCADING FAILURE** · lỗi dây chuyền | Tờ giấy lật sang mặt sau: chuỗi ô `Than → Rèn → Sửa xe → Chợ` mực chàm, ô đầu đỏ lan dần sang các ô sau. | FACT [S3] |
| 8 | 53–60s | Bên gọi phải chờ bên chậm, trong lúc chờ vẫn giữ tài nguyên: luồng, kết nối, bộ nhớ. Cạn tài nguyên, cả phần không liên quan cũng hỏng theo. | `threads` · `connections` · `memory` bị giữ khi chờ | Biểu tượng thợ rèn đứng chờ cạnh ô "thread"; các ô cạn dần. | FACT [S2][S3] |
| 9 | 60–67s | Cầu dao ấy là **circuit breaker**. **Closed**: gọi bình thường, đếm lỗi. Lỗi quá ngưỡng thì **Open**: từ chối ngay, không gọi nữa. | `CLOSED` → (lỗi vượt ngưỡng) → `OPEN` | Sơ đồ trạng thái: ô Closed có bộ đếm; mũi tên sang ô Open có biểu tượng thẻ "TẠM HẾT". | FACT [S1][S2] |
| 10 | 67–73s | Hết thời gian chờ thì sang **Half-Open**: cho vài yêu cầu đi thử. Thành công thì đóng lại; còn lỗi thì mở tiếp. | `OPEN` → (hết giờ) → `HALF-OPEN` → `CLOSED` / `OPEN` | Biểu tượng người thợ cầm đèn đi thử cạnh ô Half-Open. | FACT [S1][S2] |
| 11 | 73–79s | Báo "tạm hết" ngay gọi là **fail fast** — lỗi sớm, rẻ, thay vì chờ hết giờ. Còn bán tạm dao rèn sẵn thay cho lỗi gọi là **fallback**. | `fail fast` = "tạm hết" · `fallback` = dao rèn sẵn | Thẻ "TẠM HẾT" thu nhỏ thành ô `fail fast`; con dao rèn sẵn thu nhỏ thành ô `fallback`. | FACT [S2][S3] |
| 12 | 79–85s | Khác với làng ở chỗ: không có bác Thiết nào đứng canh. Cầu dao tự đếm lỗi, tự đổi trạng thái theo ngưỡng đặt sẵn — đặt sai thì ngắt oan, hoặc mở lại quá vội. | **Khác với làng:** tự động theo ngưỡng — đặt sai thì ngắt oan | Bác Thiết mờ đi, chỉ còn bộ đếm và cái cầu dao tự bật. | FACT [S2] |
| 13 | 85–90s | Biết dừng sớm là cách để một chỗ hỏng không kéo cả làng hỏng theo. | Cartouche đỏ son: *"Biết dừng sớm là cách để một chỗ hỏng không kéo cả làng hỏng theo."* | Quay về mặt trước: lò than vẫn đang sửa, nhưng lò rèn, phường sửa xe, chợ vẫn chạy; con dấu đỏ góc tranh. | OPINION (câu kết của series, đúng về kỹ thuật) |
| 14 | 90–93s | Nhưng rồi… hôm ấy, đội khuân vác chung bị phường than giữ hết. | **Tập sau:** Một phường giữ hết người khuân vác | Hai mươi người khuân vác ngồi chờ trước lò than; kho gạo cửa mở, không ai khiêng. | ASSUMPTION |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` (hư cấu / minh hoạ)

## Code trên màn hình
Không có code. Thuật ngữ trên màn hình: `cascading failure`, `circuit breaker`, `Closed`, `Open`, `Half-Open`, `fail fast`, `fallback`, `threads`, `connections`, `memory`.

## Takeaway (1 câu)
Khi một chỗ đang hỏng, ngừng gọi nó một lúc và báo lỗi ngay sẽ giữ cho phần còn lại chạy được — rồi thỉnh thoảng thử lại để biết nó đã lành chưa.

## Ghi chú cho fact-checker
- "Ba lần trễ", "qua một buổi", 7.000 người là **minh hoạ** (ASSUMPTION), không phải ngưỡng khuyến nghị. Trong S2, bộ đếm lỗi ở Closed "is time based" (đếm số lỗi trong một khoảng thời gian), không nhất thiết là "liền nhau"; chữ "liền" chỉ ở phần chuyện làng.
- Half-Open: S1 (Fowler) mô tả một "trial call"; S2 (Azure) mô tả "a limited number of requests". Script nói "vài yêu cầu", làng cho "một người" đi thử — cả hai đều nằm trong phạm vi nguồn.
- Nhịp 10: "Thành công thì đóng lại" — S2 nói thêm có thể cần một số lần thành công liên tiếp ("a specified number of successful, consecutive operation invocations"). Đây là chỗ đơn giản hoá, không sai.
- Nhịp 8: "luồng, kết nối, bộ nhớ" lấy nguyên từ S2 ("memory, threads, and database connections").
- Nhịp 11: "Fail fast" = báo lỗi ngay ("tạm hết") theo S3 ("fail early and cheaply"; "immediately return an error"). Fallback = câu trả lời thay thế cho lỗi (dao rèn sẵn), theo S2 ("the Open state can return a default value that's meaningful to the application"). v2 tách rõ hai thứ này theo fact-check #9.
- Nhịp 12 (Khác với làng): sự phụ thuộc vào ngưỡng/thời gian cấu hình có trong S2 mục "Recoverability".
- Cái giá (khách bị từ chối sớm) là mầm chính; mầm tập sau (đội khuân vác) dẫn sang bulkhead — S2 mục "Inappropriate time-outs" cho thấy breaker không bảo vệ hết khi tài nguyên đã bị giữ trước lúc ngắt.

## Lịch sử sửa
- **v2 (2026-10-26)** — theo `fact-check.md` (v1):
  - #9 (minor): tách `fail fast` (báo "tạm hết" ngay) và `fallback` (bán tạm dao rèn sẵn thay cho lỗi) ở nhịp 11; thêm "bán tạm dao rèn sẵn" vào cách làng xoay xở (nhịp 6) để fallback có hình ảnh làng.
  - Nhất quán với tập 21 (bản sửa): làng có bốn phường độc lập "than (cho cả làng), rèn, nồi, sửa xe"; chuỗi chờ đổi thành `Than → Rèn → Sửa xe → Chợ`.
  - Cắt vài câu ở nhịp 2, 4 để giữ VO ≤ ~330 âm tiết.
- **v2.1 (2026-10-29)** — nhịp 7: "Trong phần mềm" → "Trong hệ thống" theo bible §5 (câu dẫn cố định). Chỉ đổi cách dẫn, không đổi khẳng định kỹ thuật. Tạo lại VO (thêm nhịp outro).
