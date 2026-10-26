# Script (vi) — Chờ đến bao giờ?

- **ID:** 2026-005-ds05-cho-den-bao-gio
- **Series:** Chuyện làng Đình Sinh — tập 5/30 (xem `series/dinh-sinh/bible.md`)
- **Phiên bản:** v2
- **Số âm tiết (VO):** ~302 → **Ước lượng:** ~78–85s
- **Ý chính:** Chờ thì phải có giờ hẹn — không dài quá, không ngắn quá.

## Phương án hook
1. (Hình) Bà Hai ngồi quầy gạo nhìn ra ngõ; sau lưng bà, khách xếp hàng. VO: "Bà Hai chờ một lá thư. Khách của bà chờ bà."
2. "Một lá thư chưa về — và cả quầy gạo đứng im."
3. "Chờ đến bao giờ thì thôi?"
**Chọn:** #1 — một hình hai tầng chờ, tự kể chuyện; chứng minh ở nhịp 4–5.

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–3s | Bà Hai chờ một lá thư. Khách của bà chờ bà. | **Bà Hai chờ thư — khách chờ bà** | Bà Hai ở quầy gạo nhìn ra ngõ; khách xếp hàng phía sau. | ASSUMPTION |
| 2 | 3–12s | Làng Đình Sinh, năm ấy có một nghìn người. Khách hỏi mua dao, bà Hai gửi thư sang lò rèn bên xóm Bến hỏi giá. Phải có trả lời, bà mới báo được cho khách. | Cartouche: **Làng Đình Sinh · 1.000 người** · `Bà Hai → Cam → lò rèn xóm Bến` | Bà Hai đưa thư cho Cam; Cam chạy về phía bến đò. | ASSUMPTION |
| 3 | 12–17s | Chờ một khắc: bình thường. Cam đi rồi về. | **Một khắc — bình thường** | Đồng hồ nước nhỏ ở quầy; Cam chạy về, thư trong tay. | ASSUMPTION |
| 4 | 17–26s | Chờ nửa buổi: khách bỏ đi. Bà vẫn ngồi, vì biết đâu Cam sắp về. Gạo không bán, quầy không dọn. | **Nửa buổi — khách bỏ đi** | Hàng khách thưa dần; bao gạo vẫn buộc nguyên. | ASSUMPTION |
| 5 | 26–33s | Trời tối: Cam kẹt ở bến đò, đò hỏng. Không ai báo về. Bà Hai không biết nên chờ tiếp hay thôi. | **Trời tối — không tin tức** | Cam ngồi ở bến, con đò nghiêng; ở chợ, đèn dầu cạnh bà Hai. | ASSUMPTION |
| 6 | 33–47s | Từ đó bà đặt lệ: quá giờ Ngọ chưa có tin thì thôi, bán việc khác, mai tính. Nhưng có hôm bà đặt giờ sớm quá. Bà vừa dẹp đơn, Cam về tới nơi — bỏ cuộc oan. | **Lệ: quá giờ Ngọ thì thôi** · đặt sớm quá → bỏ cuộc oan | Mặt trời đứng bóng; bà Hai gạch tờ đơn. Cảnh sau: giờ hẹn sớm, Cam thở dốc chìa thư, bà Hai đã quay đi. | ASSUMPTION |
| 7 | 47–53s | *(tiếng mõ)* Trong phần mềm, giờ Ngọ ấy là **timeout**: thời gian tối đa bên gọi chịu chờ một request. | **TIMEOUT** · giờ hẹn | Tờ giấy lật sang mặt sau: sơ đồ mực chàm. Mặt trời giờ Ngọ thu nhỏ thành biểu tượng đồng hồ trên mũi tên request. | FACT [S1] |
| 8 | 53–61s | Không có timeout, request có thể treo mãi, giữ chặt tài nguyên. Nhiều request treo cùng lúc, máy có thể cạn tài nguyên. | `no timeout` → tài nguyên bị giữ | Nhiều mũi tên treo lơ lửng; thanh "tài nguyên" cạn dần. | FACT [S1][S2] |
| 9 | 61–69s | Chọn giá trị là chuyện khó. Dài quá thì timeout mất tác dụng. Ngắn quá thì báo lỗi oan, rồi bị gửi lại, càng thêm tải. | **quá dài** = ít tác dụng · **quá ngắn** = báo lỗi oan | Thanh trượt giữa hai đầu "dài quá" và "ngắn quá". | FACT [S1][S2] |
| 10 | 69–77s | Một cách hay dùng: đo thời gian phản hồi thường ngày, rồi chọn mức mà chỉ rất ít request bị cắt oan — ví dụ 0,1%. | ví dụ: chấp nhận 0,1% cắt oan → timeout ≈ `p99.9` · chú thích nhỏ: `p99.9` = mốc mà 99,9% request xong trước đó | Biểu đồ phân bố thời gian phản hồi; vạch đỏ ở đuôi phải. Chú thích nhỏ: "Nguồn: AWS Builders' Library". | FACT [S1] |
| 11 | 77–83s | Khác với làng ở chỗ: bà Hai dẹp đơn là xong chuyện. Máy hết giờ chỉ là thôi chờ — request không tự bị huỷ. Bên kia có thể vẫn đang làm, hoặc đã làm xong. | **Khác với làng:** hết giờ ≠ huỷ việc — chỉ là thôi chờ | Biểu tượng đồng hồ hết giờ; ở đầu bên kia, việc vẫn đang chạy. | FACT [S1] |
| 12 | 83–87s | Không có giờ hẹn, chờ đợi có thể không có hồi kết. | Cartouche đỏ son: *"Không có giờ hẹn, chờ đợi có thể không có hồi kết."* | Quay về mặt trước: bà Hai bán hàng, mặt trời giờ Ngọ trên mái chợ, con dấu đỏ ở góc tranh. | OPINION (câu kết của series, đúng về kỹ thuật) |
| 13 | 87–91s | Nhưng rồi… quá giờ rồi — thư đã tới lò rèn hay chưa? | **Tập sau:** Thư lạc hay chỉ đến chậm? | Bà Hai nhìn tờ đơn đã gạch; xa xa, lò rèn xóm Bến vẫn đỏ lửa. | ASSUMPTION |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` (hư cấu / minh hoạ)

## Code trên màn hình
Không có code. Thuật ngữ / ký hiệu trên màn hình: `timeout`, `p99.9` (kèm chú thích nguồn).

## Takeaway (1 câu)
Mọi lần chờ một request cần timeout; chọn giá trị dựa trên thời gian phản hồi thực tế, không quá dài cũng không quá ngắn.

## Ghi chú cho fact-checker
- Mốc 1.000 người, "một khắc", "nửa buổi" là **minh hoạ**.
- Câu chuyện: hòm thư (tập 3) vẫn tồn tại, nhưng ở tập này bà Hai **cần câu trả lời** mới làm tiếp việc của mình (báo giá cho khách) — chờ là có lý do. Tập không mâu thuẫn với tập 3: bất đồng bộ không xoá được nhu cầu chờ kết quả, nó chỉ đổi chỗ chờ.
- Nhịp 8: "giữ tài nguyên" theo S1 ("holds on to the resources… the server can run out of those resources"). Trong S1, ý này nói về request chờ lâu ở phía server/client; video nói chung "máy".
- Nhịp 9: "ngắn quá → báo lỗi oan, bị gửi lại, thêm tải" theo S1 ("Increased traffic on the backend and increased latency because too many requests are retried"); S2 bổ sung: deadline ngắn làm các request nặng luôn thất bại. "Dài quá thì timeout mất tác dụng" (v1 viết "gần như vô dụng" — quá tay) — S1: "Setting a timeout too high reduces its usefulness"; S2: deadline cao gây tiêu tốn tài nguyên ở tầng trên.
- Nhịp 10: con số 0,1% và p99.9 là **ví dụ trong S1** ("such as 0.1%", "p99.9 in this example"), không phải chuẩn chung. On-screen ghi "ví dụ" và có chú thích nguồn. S1 cũng có các lưu ý thêm (ví dụ độ trễ mạng giữa client và server) — không đưa vào video.
- Nhịp 11 là mầm ⚠ của tập 6. Chỗ khác với làng: bà Hai "dẹp đơn" là huỷ hẳn, còn máy hết giờ chỉ thôi chờ, việc ở phía bên kia không tự dừng. S1 — "A timeout or failure doesn't necessarily mean that side effects haven't happened."
- Đã bỏ: ý "nhiều thư viện mặc định chờ vô hạn" (chưa có nguồn A/B cho trường hợp chung).

## Lịch sử sửa
- **v2 (2026-10-26)** — sửa theo `fact-check.md`:
  - Nhịp 8: "request cứ treo" → "request có thể treo mãi" (chỉ treo khi bên kia chậm/kẹt).
  - Nhịp 9: "dài quá thì gần như vô dụng" → "dài quá thì timeout mất tác dụng"; on-screen "vô dụng" → "ít tác dụng" (S1: "reduces its usefulness").
  - Nhịp 10: thêm chú thích on-screen giải thích `p99.9` cho người ngoài ngành.
  - Nhịp 11: viết lại beat "Khác với làng" — bà Hai dẹp đơn là xong chuyện; máy hết giờ chỉ thôi chờ, request không tự bị huỷ, bên kia có thể vẫn đang làm hoặc đã xong.
  - Nhịp 12 (câu kết): "sẽ không có hồi kết" → "có thể không có hồi kết" (tránh tuyệt đối hoá, bible §7.4).
  - Cập nhật ghi chú cho fact-checker tương ứng.
