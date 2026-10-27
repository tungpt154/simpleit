# Script (vi) — Hai con dao cho một đơn hàng

- **ID:** 2026-007-ds07-hai-con-dao-mot-don
- **Series:** Chuyện làng Đình Sinh — tập 7/30 (xem `series/dinh-sinh/bible.md`)
- **Phiên bản:** v3
- **Số âm tiết (VO):** ~330 → **Ước lượng:** ~85–90s
- **Ý chính:** Gửi lại thì được; làm lại mới nguy hiểm — nên mỗi đơn cần một số hiệu để không làm hai lần.

## Phương án hook
1. (Hình) Hai con dao giống hệt nhau trên đe, một tờ đơn ở giữa. VO: "Một đơn hàng. Hai con dao."
2. "Bà Hai đặt một con dao. Bác Thiết rèn hai."
3. "Kho lương xuất mười bao gạo — hai lần."
**Chọn:** #1 — hình đơn giản, tắt tiếng vẫn hiểu; nối thẳng cảnh cuối tập 6; chứng minh ở nhịp 3.

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–3s | Một đơn hàng. Hai con dao. | **1 đơn hàng — 2 con dao** | Hai con dao giống hệt nhau trên đe; một tờ đơn ở giữa. | ASSUMPTION |
| 2 | 3–10s | Làng Đình Sinh, năm ấy có một nghìn người. Luật làng: quá giờ không thấy biên nhận thì gửi lại. | Cartouche: **Làng Đình Sinh · 1.000 người** · `không thấy biên nhận → gửi lại` | Biên nhận đóng dấu đỏ (từ tập 6); Cam mang lá thư thứ hai đi. | ASSUMPTION |
| 3 | 10–16s | Lần đầu: bà Hai đặt một con dao. Thư gửi lại, bác Thiết rèn hai. | **Gửi lại một lần — rèn hai lần** | Bác Thiết đưa hai con dao; bà Hai giơ một ngón tay. | ASSUMPTION |
| 4 | 16–22s | Rồi kho lương nhận hai thư "xuất mười bao gạo". Chú Tào xuất cả hai. | **Kho xuất gạo hai lần** | Chú Tào khuân bao gạo ra hai xe; sổ kho bị trừ hai dòng. | ASSUMPTION |
| 5 | 22–28s | Mùa mưa, thư gửi lại càng nhiều, đồ làm trùng chất đầy góc lò. | **Mùa mưa — đồ làm trùng chất đống** | Góc lò rèn chất đầy dao, cuốc trùng nhau; mưa ngoài hiên. | ASSUMPTION |
| 6 | 28–44s | Cụ Bá đặt lệ: mỗi đơn một số hiệu, kèm tên người gửi, không trùng đơn nào. Bác Thiết ghi sổ những số đã làm. Thư tới, bác lật sổ: số mới thì làm, số cũ thì chỉ gửi lại biên nhận. Cái giá: thêm một cuốn sổ, lần nào cũng phải lật. | **Mỗi đơn một số hiệu — không trùng** · số đã có → chỉ gửi lại biên nhận | Tờ đơn có số hiệu "Hai-73" viết to (tên bà Hai + số đơn); bác Thiết dò ngón tay trên sổ, đánh dấu. | ASSUMPTION |
| 7 | 44–51s | *(tiếng mõ)* Trong hệ thống, việc này gọi là **idempotency**: làm một lần hay nhiều lần, tác dụng như nhau. | **IDEMPOTENCY** · làm 1 lần = làm nhiều lần | Tờ giấy lật sang mặt sau: sơ đồ mực chàm. Con dao thu nhỏ thành biểu tượng: `×1 = ×2 = ×3`. | FACT [S1][S2] |
| 8 | 51–60s | Số hiệu đơn là **idempotency key**: bên gửi tạo một mã duy nhất, gửi lại dùng đúng mã cũ. Bên nhận thấy mã đã gặp thì trả lại kết quả lần trước. | `Idempotency-Key: 7f3a9c…` → lần 2: trả kết quả cũ · nhãn nhỏ: *minh hoạ — thực tế dùng mã ngẫu nhiên, không trùng (vd. UUID)* | Biểu tượng tờ đơn có số đi qua hai lần; lần hai bị chặn ở cuốn sổ, quay về kèm biên nhận cũ. | FACT [S2][S3] |
| 9 | 60–67s | Lật sổ để bỏ bản trùng là **deduplication** — khử trùng lặp. Nên ghi số hiệu cùng lúc với làm việc, kẻo làm xong chưa kịp ghi. | `deduplication` · ghi số + làm việc = một bước | Biểu tượng cuốn sổ cạnh ô "Bên nhận"; hai thao tác gộp trong một khung. | FACT [S4] |
| 10 | 67–73s | Có việc tự nó đã idempotent: "ghi nợ là mười đồng" gửi mấy lần cũng thế. "Cộng thêm mười đồng" thì không. | `= 10` ✓ · `+ 10` ✗ | Hai dòng sổ nợ: dòng "= 10" giữ nguyên qua ba lần; dòng "+10" thành 30. | FACT [S4] |
| 11 | 73–80s | Không có "đúng một lần" miễn phí. Message vẫn có thể tới nhiều lần; bên nhận bỏ qua bản trùng thì kết quả như một lần. | ⚠ `at-least-once` + bỏ qua bản trùng = **effectively-once** | Hai message vào, cuốn sổ lọc, một kết quả ra. | FACT [S4] |
| 12 | 80–85s | Khác với làng ở chỗ: bác Thiết giữ sổ được mãi. Máy thường chỉ nhớ số hiệu một thời gian; xoá sớm quá, bản trùng đến muộn lại bị làm lần nữa. | **Khác với làng:** số hiệu chỉ được nhớ một thời gian | Cuốn sổ có trang cũ mờ dần; một message đến muộn lọt qua. | FACT [S2][S4] |
| 13 | 85–89s | Gửi lại là chuyện thường. Làm lại mới là chuyện nguy hiểm. | Cartouche đỏ son: *"Gửi lại là chuyện thường. Làm lại mới là chuyện nguy hiểm."* | Quay về mặt trước: một con dao, cuốn sổ số hiệu trên bàn lò rèn, con dấu đỏ ở góc tranh. | OPINION (câu kết của series, đúng về kỹ thuật) |
| 14 | 89–93s | Nhưng rồi… cầu sang xóm Chợ gãy nửa buổi. Sửa xong, cả làng gửi lại cùng một lúc. | **Tập sau:** Cả làng gửi lại cùng một lúc | Cây cầu tre gãy giữa; hai đầu cầu người đưa tin đứng chen chúc. | ASSUMPTION |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` (hư cấu / minh hoạ)

## Code trên màn hình
Không có code chạy được. `Idempotency-Key: 7f3a9c…` ở nhịp 8 là **minh hoạ** và có nhãn "minh hoạ" ngay trên màn hình (header `Idempotency-Key` có thật trong S2; giá trị là chuỗi ngẫu nhiên rút gọn, vì S2 khuyến nghị "V4 UUIDs, or another random string with enough entropy to avoid collisions"). Không dùng số thứ tự nhỏ làm khoá trên màn hình: nhiều người gửi tự đánh số sẽ trùng nhau. Ký hiệu `= 10` / `+ 10` là pseudo-code.

## Takeaway (1 câu)
Retry là chuyện thường, nên mọi thao tác có tác dụng phụ cần idempotent: gắn một idempotency key, ghi lại khoá đã xử lý, và gặp lại thì trả kết quả cũ thay vì làm lần nữa.

## Ghi chú cho fact-checker
- Mốc 1.000 người, "mười bao gạo", số hiệu "Hai-73" là **minh hoạ**. Số hiệu trong truyện ghi kèm tên người gửi để thể hiện ý **duy nhất trên toàn làng** (bà Hai và chú Tào không thể cùng có đơn "73"); trong hệ thống, cách khuyến nghị là mã ngẫu nhiên đủ dài (S2), không phải tên + số thứ tự. Nhịp tăng dần dựa trên số lần trùng (một con dao → kho gạo → mùa mưa).
- ⚠ Sắc thái bắt buộc (outline): nhịp 11 không hứa "exactly-once". S4: "It's impractical to guarantee exactly-once delivery across a distributed system… When you combine at-least-once delivery with a consumer that ignores duplicates, you achieve effectively-once processing."
- Nhịp 7: định nghĩa gọn theo S1 (RFC 9110 định nghĩa cho HTTP method: "intended effect on the server of multiple identical requests" giống như một request). VO dùng "tác dụng" (không dùng "kết quả") vì RFC 9110 nói về "intended effect" lên server; phản hồi trả về cho từng lần có thể khác.
- Nhịp 8: theo S2/S3 — client tạo khoá duy nhất, retry dùng cùng khoá, server trả lại kết quả đã lưu ("Retries with the same key return the saved response" — mô tả của Stripe API v1). Không khẳng định mọi API đều hành xử như Stripe.
- Nhịp 9: "ghi số hiệu cùng lúc với việc làm" — S4: "process the message and record the key in a single atomic operation"; nếu tách hai bước, sập ở giữa sẽ làm lại.
- Nhịp 10: S4 — "a write that sets an absolute value rather than an increment" là idempotent tự nhiên.
- Nhịp 12: S2 — Stripe (API v1) có thể xoá khoá sau ít nhất 24 giờ, dùng lại khoá sau đó thì thành request mới; S4 — xoá bản ghi dedup quá sớm "reopens the window for duplicates". Không nêu con số 24 giờ trên video (chỉ là ví dụ của một nhà cung cấp).
- Biên nhận đóng dấu (tập 6) xuất hiện lại ở nhịp 2 và nhịp 8 như hình ảnh quen (bible §7.7).

## Lịch sử sửa
- **v2 (2026-10-26)** — sửa theo `fact-check.md`:
  - Nhịp 6 (major): số hiệu đơn giờ ghi kèm tên người gửi ("Hai-73") và VO nói rõ "kèm tên người gửi, không trùng đơn nào" — nhấn tính duy nhất của khoá.
  - Nhịp 6: cái giá sửa thành "thêm một cuốn sổ, lần nào cũng phải lật" — hết mâu thuẫn với nhịp 12 (làng giữ sổ được mãi).
  - Nhịp 8 (major): on-screen `Idempotency-Key: 73` → `Idempotency-Key: 7f3a9c…` kèm nhãn "minh hoạ — thực tế dùng mã ngẫu nhiên, không trùng (vd. UUID)". Cập nhật mục "Code trên màn hình".
  - Nhịp 9: "Cuốn sổ là deduplication" → "Lật sổ để bỏ bản trùng là deduplication" (dedup là việc lọc, cuốn sổ là nơi lưu khoá).
  - Cập nhật ghi chú cho fact-checker.
  - Rút gọn vài câu VO (không đổi nội dung) để giữ ≤ ~330 âm tiết sau khi sửa.
- **v3 (2026-10-27)** — theo bible §5: câu dẫn nhịp 7 "Trong phần mềm" → "Trong hệ thống" (không đổi nội dung kỹ thuật). VO cần TTS lại.
