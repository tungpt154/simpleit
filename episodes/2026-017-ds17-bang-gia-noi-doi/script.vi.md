# Script (vi) — Bảng giá nói dối

- **ID:** 2026-017-ds17-bang-gia-noi-doi
- **Series:** Chuyện làng Đình Sinh — tập 17/30 (xem `series/dinh-sinh/bible.md`)
- **Phiên bản:** v2.1
- **Số âm tiết (VO):** ~322 → **Ước lượng:** ~85–90s
- **Ý chính:** Cache có thể cũ; làm nó tươi hơn thì tốn hơn — và kho mới là nơi nói thật.

## Phương án hook
1. (Hình) Bà Hai đếm tiền cuối ngày, mặt nhăn lại; sau lưng là tấm bảng giá phấn trắng. VO: "Bà Hai bán đúng giá trên bảng… mà vẫn lỗ."
2. "Tấm bảng không hề nói dối. Nó chỉ nói chuyện của hôm qua."
3. "Cả chợ tin cái bảng. Sáng nay, cái bảng sai."
**Chọn:** #1 — tình huống cụ thể, gây tò mò thật, được giải ở nhịp 4–5.

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–3s | Bà Hai bán đúng giá trên bảng… mà vẫn lỗ. | **Bán đúng giá bảng — vẫn lỗ** | Bà Hai đếm xu trên mẹt, cau mày; sau lưng là bảng giá ở cổng chợ. | ASSUMPTION |
| 2 | 3–10s | Làng Đình Sinh, năm ấy có năm nghìn người. Từ hôm có tấm bảng ở cổng chợ, chẳng ai phải vào kho hỏi giá nữa. | Cartouche: **Làng Đình Sinh · 5.000 người** | Bảng giá đông người xem; cửa kho vắng, chú Tào thong thả xuất gạo. | ASSUMPTION |
| 3 | 10–17s | Lúc giá cả tháng mới đổi một lần: bảng sai cũng chẳng mấy khi. | **Giá ít đổi — bảng gần như luôn đúng** | Lịch tre lật từng tháng; con số trên bảng đứng yên. | ASSUMPTION |
| 4 | 17–27s | Rồi giá đổi trong một buổi sáng. Kho tăng giá gạo, sổ kho đã sửa. Ngoài cổng chợ, bảng vẫn con số hôm qua. | **Kho: giá mới · Bảng: giá cũ** | Chia đôi khung: chú Tào sửa sổ kho bằng bút lông; ngoài cổng, bảng vẫn y nguyên. | ASSUMPTION |
| 5 | 27–34s | Bà Hai lấy gạo ở kho, ghi nợ, cuối tháng mới tính. Bà bán theo giá bảng cũ. Cuối tháng cộng sổ: lỗ. | **Kho tính giá mới — bà bán giá cũ** | Sổ nợ ở kho ghi giá mới; bà Hai bán theo bảng; cuối tháng bấm đốt ngón tay, mũi tên tiền đi xuống. | ASSUMPTION |
| 6 | 34–48s | Làng bàn ra hai cách. Mỗi sáng xoá bảng, chép lại từ kho. Kho đổi giá thì cử người chạy ra xoá dòng ấy ngay. Góc bảng ghi thêm giờ chép cho người xem biết. Bảng càng tươi, người càng phải chạy nhiều. | **1. Xoá theo giờ · 2. Kho đổi → xoá ngay** · góc bảng: giờ chép · *cái giá: chạy nhiều hơn* | Hai ô tranh nhỏ và một chi tiết: gà gáy và tay xoá bảng; một người chạy từ kho ra cổng chợ; góc bảng có dòng "chép giờ Thìn". | ASSUMPTION |
| 7 | 48–54s | *(tiếng mõ)* Trong hệ thống, đây là **cache invalidation** — làm cho bản sao trong cache khỏi nói chuyện cũ. | **CACHE INVALIDATION** | Mặt sau tờ giấy: ô "Cache" (biểu tượng bảng giá) và ô "Database" (biểu tượng kho), một dấu ✗ trên dòng cũ. | FACT [S1][S2] |
| 8 | 54–58s | Câu đùa nổi tiếng, thường được cho là của Phil Karlton, xếp nó vào hai việc khó nhất của ngành. | *"There are only two hard things in Computer Science: cache invalidation and naming things."* — thường được cho là của Phil Karlton | Câu trích in nhỏ, có chú thích nguồn "Martin Fowler, TwoHardThings". | FACT [S4] |
| 9 | 58–63s | Dữ liệu đã cũ mà vẫn được trả ra gọi là **stale data**. | `stale data` = dữ liệu cũ | Con số trên bảng ngả vàng. | FACT [S1][S3] |
| 10 | 63–70s | Cách thứ nhất là **TTL**: hết hạn sau một khoảng thời gian. Ngắn quá thì cứ phải vào kho; dài quá thì bảng cũ lâu. | `TTL` · ngắn ↔ dài | Thanh trượt "TTL": bên trái nhiều mũi tên vào kho, bên phải con số ngả vàng. | FACT [S1][S2] |
| 11 | 70–78s | Cách thứ hai: ghi vào kho trước, rồi xoá mục trong cache — **invalidate on write**. Nếu muốn ghi kho và sửa bảng trong cùng một lần, đó là **write-through**: tươi ngay, nhưng ghi chậm hơn. | `invalidate on write` · `write-through` | Hai sơ đồ nhỏ: (a) kho → xoá dòng trên bảng; (b) một mũi tên ghi tách đôi vào kho và bảng cùng lúc, đồng hồ cạnh mũi tên chậm hơn. | FACT [S1][S2] |
| 12 | 78–84s | Khác với làng ở chỗ: máy làm rất nhiều việc cùng lúc, nên thứ tự cũng quan trọng. Xoá bảng trước khi sửa kho, giá cũ có thể bị chép lại ngay. | **Khác với làng:** sửa kho trước, xoá cache sau | Hai mũi tên chen nhau; dòng giá cũ bị chép ngược lên bảng, gạch đỏ. | FACT [S1] |
| 13 | 84–89s | Bảng giá nhanh hơn kho. Nhưng kho mới là nơi nói thật. | Cartouche đỏ son: *"Bảng giá nhanh hơn kho. Nhưng kho mới là nơi nói thật."* | Mặt trước tờ tranh: bảng có góc "chép giờ Thìn", người chạy từ kho ra; dấu đỏ góc tranh. | OPINION (câu kết của series, đúng về kỹ thuật [S2]) |
| 14 | 89–92s | Nhưng rồi… bảng bị xoá đúng lúc chợ đông nhất. | **Tập sau:** Bảng vừa xoá, cả chợ ùa vào kho | Tay xoá bảng; phía sau là cả chợ đang quay đầu về phía kho. | ASSUMPTION |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` (hư cấu / minh hoạ)

## Code trên màn hình
Không có code. Thuật ngữ trên màn hình: `cache invalidation`, `stale data`, `TTL`, `invalidate on write`, `write-through`. Câu trích tiếng Anh giữ nguyên văn theo S4.

## Takeaway (1 câu)
Cache luôn có thể cũ; chọn TTL, xoá khi ghi, hay write-through là chọn giữa độ tươi và công sức — còn nơi lưu gốc mới là nguồn sự thật.

## Ghi chú cho fact-checker
- Mốc 5.000 người, "cả tháng mới đổi giá" là **minh hoạ**.
- Nhịp 5 (v2): bà Hai lấy gạo ở kho theo kiểu ghi nợ, cuối tháng mới tính tiền theo giá kho đã ghi — nên lúc lấy gạo bà chưa thấy giá mới, và chỉ biết lỗ khi cộng sổ. Đây là chi tiết hư cấu để câu chuyện khớp logic.
- Ánh xạ cách làng làm → kỹ thuật: (1) "mỗi sáng xoá bảng chép lại" = hết hạn theo thời gian (TTL); (2) "kho đổi giá thì cử người ra xoá dòng ấy" = invalidate on write (S1, S2). Outline ghi "cử người ra **sửa** bảng"; mình đổi thành **xoá** dòng để khớp đúng invalidate-on-write của cache-aside (xoá rồi lần đọc sau mới nạp lại); "sửa kho và bảng trong cùng một lần" được nói riêng là write-through ở nhịp 11. "Góc bảng ghi thêm giờ chép" (v2: không còn được đếm là một "cách") chỉ là chi tiết kể chuyện cho người đọc biết bảng cũ đến đâu, **không** gắn với thuật ngữ kỹ thuật nào.
- Sắc thái ⚠ TTL vs invalidate-on-write: TTL giới hạn thời gian dữ liệu có thể cũ nhưng **không** đảm bảo tươi ngay khi nguồn đổi; invalidate-on-write phản ứng theo lần ghi nhưng ngay sau lần ghi người đọc vẫn có thể miss hoặc "briefly see stale data" (S1, S2). Write-through cho người đọc thấy giá trị mới ngay sau khi ghi thành công, đổi lại "higher write latency and more coordination logic" (S2). Trong thực tế thường kết hợp: S5 khuyên luôn đặt TTL trừ khoá đã được cập nhật bằng write-through.
- Nhịp 8: chỉ nói "thường được cho là của Phil Karlton" — S4 (Fowler) ghi là của Karlton nhưng nói không tìm được URL gốc thoả đáng. Không gọi đây là "định luật" hay "nghiên cứu".
- Nhịp 12: S1 note "Update the data store *before* removing the item from the cache…" — nếu xoá cache trước, một client khác có thể miss, đọc dữ liệu cũ từ kho (chưa kịp sửa) và đưa lại vào cache. "Hàng nghìn việc cùng lúc" là cách nói gọn cho truy cập đồng thời (concurrency), không phải số liệu.
- Câu kết: S2 "don't use the cache as the authoritative store of critical information" / "always maintain the authoritative copy in your source data store".

## Lịch sử sửa
- **v2 (2026-10-26)** — theo `fact-check.md`:
  - minor #2: nhịp 5 sửa lỗ hổng logic — bà Hai lấy gạo ghi nợ, cuối tháng mới tính, nên không biết giá mới khi bán; on-screen đổi thành "Kho tính giá mới — bà bán giá cũ".
  - minor #3: nhịp 6 "ba cách" → "hai cách" (xoá theo giờ = TTL; kho đổi → xoá ngay = invalidate on write); "ghi giờ chép" giữ làm chi tiết, không còn được đếm là một cách.
  - minor #10: nhịp 12 "hàng nghìn việc" → "rất nhiều việc" (tránh giống số liệu).
- **v2.1 (2026-10-29)** — quy tắc series (bible §5): nhịp 7 "Trong phần mềm" → "Trong hệ thống". Chỉ đổi cụm cố định, không đổi nội dung kỹ thuật.
