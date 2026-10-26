# Script (vi) — Tin nhắn phải đi qua trưởng làng

- **ID:** 2026-001-ds01-tin-nhan-qua-truong-lang
- **Series:** Chuyện làng Đình Sinh — tập 1/30 (xem `series/dinh-sinh/bible.md`)
- **Phiên bản:** v2
- **Số âm tiết (VO):** 333 (đếm bằng lệnh trong bible §6) → **Ước lượng:** ~90s; timeline hiện tới 94s — cần đọc thử bấm giờ
- **Ý chính:** Khi mọi việc phải đi qua một chỗ, cả hệ thống chỉ nhanh bằng chỗ đó.

## Phương án hook
1. (Hình) Hàng người dài dằng dặc trước cổng nhà trưởng làng. VO: "Cả làng xếp hàng… chỉ để nhắn một câu."
2. "Ở làng Đình Sinh, muốn nói với hàng xóm một câu, phải chờ đến trưa."
3. "Một ông cụ làm cả làng đứng chờ — mà cụ chẳng làm gì sai."
**Chọn:** #1 — hình ảnh tự kể chuyện kể cả khi tắt tiếng, và câu hook được chứng minh ngay ở nhịp 5.

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–3s | Cả làng xếp hàng… chỉ để nhắn một câu. | **Cả làng xếp hàng — để nhắn một câu** | Toàn cảnh tranh Đông Hồ: hàng người uốn quanh luỹ tre, dẫn tới cổng nhà cụ Bá. | ASSUMPTION |
| 2 | 3–11s | Làng Đình Sinh, năm ấy có năm mươi người. Luật làng có một điều: muốn nhắn ai câu gì, phải nhờ cụ Bá — trưởng làng — chuyển giúp. | Cartouche: **Làng Đình Sinh · 50 người** · sơ đồ nhỏ: `Người A → Trưởng làng → Người B` | Cụ Bá ngồi chiếu, chén trà; một người thì thầm vào tai cụ, cụ quay sang chuyển cho người khác. | ASSUMPTION |
| 3 | 11–17s | Lúc năm mươi người: không vấn đề gì. Cụ vừa chuyển tin, vừa uống trà. | **50 người — không vấn đề** | Hai, ba người đến rồi đi; cụ thong thả. | ASSUMPTION |
| 4 | 17–26s | Lúc hai trăm người: cụ không làm gì khác ngoài chuyển tin. Việc làng đành để đấy. | **200 người — cụ chỉ còn chuyển tin** | Chén trà nguội; cuộn giấy "Việc đê", "Việc mùa" phủ bụi bên cạnh; hàng người dài ra. | ASSUMPTION |
| 5 | 26–38s | Lúc một nghìn người: cả làng chờ cụ. Bà Hai muốn hỏi bác Thiết một câu, đứng đợi từ sáng tới trưa. Bác Thiết rảnh tay — chỉ là tin chưa tới. | **1.000 người — cả làng chờ** | Chia đôi khung: bà Hai đứng chờ, mặt trời lên đỉnh; bác Thiết ngồi khoanh tay ở lò rèn nguội. Ở giữa là cụ Bá bị vây kín. | ASSUMPTION |
| 6 | 38–50s | Cụ Bá vuốt râu: "Việc chuyển tin, giao cho người khác." Làng lập một đội đưa tin — năm người, chạy cùng lúc. Cụ chỉ giữ lại việc quyết định. | **Đội đưa tin: 5 người** | Cam cùng Quýt, Dừa, Mít, Na — mỗi người một khăn màu — toả ra năm ngõ; cụ Bá lại cầm cuộn "Việc đê". | ASSUMPTION |
| 7 | 50–55s | *(tiếng mõ)* Trong phần mềm, cụ Bá có tên: **bottleneck** — nút thắt cổ chai. | **BOTTLENECK** · nút thắt cổ chai | Tờ giấy lật sang mặt sau: sơ đồ mực chàm. Hình cụ Bá thu nhỏ thành biểu tượng cạnh một ô "Server trung tâm". | FACT [S1] |
| 8 | 55–63s | Khi mọi yêu cầu phải đi qua một chỗ — điều phối tập trung — cả hệ thống chỉ chạy nhanh bằng chỗ đó. | `centralized coordination` · nhiều mũi tên dồn vào một ô | Các mũi tên từ nhiều "Người" dồn vào một ô duy nhất. | FACT [S1] |
| 9 | 63–72s | Số việc xong mỗi giờ — **throughput** — bị chặn lại. Việc đến nhiều hơn sức xử lý thì phải xếp hàng, nên thời gian chờ — **latency** — tăng lên. | `throughput` = việc xong / giờ · `latency` = thời gian chờ | Ô trung tâm có hàng đợi dài dần; đồng hồ cạnh bà Hai quay nhanh. | FACT [S1][S2][S3] |
| 10 | 72–77s | Ai cũng phải đứng đợi tin đi rồi về mới làm tiếp — gọi là **giao tiếp đồng bộ**. | `synchronous communication` | Biểu tượng bà Hai đứng chờ, mũi tên đi rồi về. | FACT [S5] |
| 11 | 77–82s | Cách làng làm gọi là **scale out**: thêm người làm song song, thay vì bắt một người làm nhanh hơn. | `scale out` = thêm người, không phải ép một người | Một ô tách thành năm ô song song. | FACT [S1] |
| 12 | 82–86s | Khác với làng ở chỗ: máy không biết mệt như cụ Bá. Nhưng mỗi máy vẫn chỉ xử lý được chừng ấy việc mỗi giây — quá mức đó, việc phải xếp hàng, hoặc bị bỏ. | **Khác với làng:** máy không mệt — nhưng vẫn có giới hạn | Biểu tượng máy chủ cạnh cụ Bá; một vạch "giới hạn". | FACT [S2][S3] |
| 13 | 86–91s | Hệ thống không chậm vì người trong làng làm việc chậm. Nó chậm vì tất cả đều phải đi qua cùng một người. | Cartouche đỏ son: *"Hệ thống không chậm vì người trong làng làm việc chậm. Nó chậm vì tất cả đều phải đi qua cùng một người."* | Quay về mặt trước tờ tranh: làng thông thoáng, con dấu đỏ đóng góc tranh. | OPINION (câu kết của series, đúng về kỹ thuật) |
| 14 | 91–94s | Nhưng rồi… năm người đưa tin — ai nhận thư nào? | **Tập sau:** Năm người đưa tin, một hàng dài | Cam bị vây kín thư; bốn người kia ngồi gốc đa. | ASSUMPTION |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` (hư cấu / minh hoạ)

## Code trên màn hình
Không có code. Thuật ngữ trên màn hình: `bottleneck`, `centralized coordination`, `throughput`, `latency`, `synchronous communication`, `scale out`.

## Takeaway (1 câu)
Khi mọi việc phải đi qua một chỗ, cả hệ thống chỉ nhanh bằng chỗ đó — và thêm người song song thường giúp hơn ép một người làm nhanh.

## Ghi chú cho fact-checker
- Các mốc 50 / 200 / 1.000 người là **minh hoạ**, không phải ngưỡng có thật.
- Chỗ đã đơn giản hoá: "latency" ở đây dùng theo nghĩa rộng "thời gian chờ đến khi có phản hồi" (S3 định nghĩa theo nghĩa mạng); "throughput" theo nghĩa "số việc hoàn thành trong một đơn vị thời gian".
- Sắc thái cần giữ: scale out chỉ giúp khi chỗ nghẽn đúng là phần được nhân lên — S1: *"if your backend database is the bottleneck, it won't help to add more web servers"*. Tập này phù hợp vì việc nghẽn chính là việc chuyển tin, và đó là việc được giao cho đội đưa tin. Cái giá (phải chia việc cho năm người) được để làm mầm cho tập 2.
- Nhịp 10: chỉ nói "đồng bộ = đợi xong mới làm tiếp" (S5), **không** đánh đồng đồng bộ với "không làm được gì khác" (blocking) — tập 3 sẽ tách hai ý này.

## Lịch sử sửa
- **v2 (2026-10-26)** — theo fact-check: nhịp 10 bỏ vế "người chờ không làm được việc gì khác" (major: đánh đồng đồng bộ với blocking), đổi nguồn sang S5; nhịp 12 thêm "hoặc bị bỏ"; nhịp 4 rút gọn "Việc làng đành để đấy."
- v2.1 (2026-10-26, lead) — theo re-check: cập nhật số âm tiết/thời lượng ở header.
