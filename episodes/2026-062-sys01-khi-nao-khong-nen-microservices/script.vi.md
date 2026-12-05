# Script (vi) — Khi nào KHÔNG nên dùng Microservices?

- **ID:** 2026-062-sys01-khi-nao-khong-nen-microservices
- **Phiên bản:** v2 (sửa theo `fact-check.md` v1: M1 + m1–m7; chưa fact-check lại phần đã sửa, `status.yaml` không đổi)
- **Số âm tiết (VO):** ≈ 337 âm tiết thực đọc (đếm tay từng beat: 28 + 35 + 52 + 40 + 34 + 32 + 33 + 38 + 45; "12" = "mười hai" = 2; "API" = 3; "DevOps" = 2; "microservices" = 5; "monolith" = 3; "service" = 2; "Fowler" = 2) → **Ước lượng:** ≈ 75–76s (270 âm tiết/phút), chưa gồm outro cố định ~3s. Số đếm tay có sai số vài âm tiết ở thuật ngữ tiếng Anh; cần đo lại bằng TTS.
- **Ý chính:** Microservices đổi độ phức tạp trong một chương trình lấy độ phức tạp của hệ phân tán. Đúng chỗ thì tốt, sai chỗ thì đắt.
- **Style Lemo:** `game-show` (mỗi tình huống là một vòng, cuối vòng có thẻ phán quyết). Hai thí sinh đồ chơi chung chung: "Monolith" và "Microservices", không tên thật.

## Phương án hook
1. **Tình huống cụ thể (giả định):** "Giả sử một app nhỏ bị tách thành 12 service. Gọi hàm giờ thành gọi qua mạng, và lỗi nằm ở đâu, rất khó lần ra." Nội dung chứng minh: chi phí gọi từ xa, lỗi một phần, log rải nhiều service (S1, S6).
2. **Câu hỏi:** "Microservices nghe rất hiện đại. Vậy khi nào thì đừng dùng?" Nội dung chứng minh: 4 vòng trả lời trực tiếp.
3. **Nghịch lý:** "Mỗi service đơn giản hơn, nhưng cả hệ thống lại phức tạp hơn." Nội dung chứng minh: S1 nguyên ý; được lặp ở beat chốt.

**Chọn:** #1. Lý do: theo `docs/05-style-guide.md` và brief, mở bằng tình huống cụ thể trong 3 giây đầu, hình hiện trọn thẻ "Ví dụ giả định" + 12 service; ý #3 dùng làm câu chốt.

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–6s | Giả sử một app nhỏ bị tách thành 12 service. Gọi hàm giờ thành gọi qua mạng, và lỗi nằm ở đâu, rất khó lần ra. | "Ví dụ giả định" / "12 service" / "Lỗi ở đâu?" | Mở trọn khung ngay frame đầu: 1 khối app nhỏ ở giữa vỡ thành 12 ô service nối nhau bằng mũi tên; nhãn "Ví dụ giả định" ở trên, dấu "?" nhấp nháy ở giữa. Không cận cảnh cắt thông tin. | ASSUMPTION (ví dụ giả định; cơ chế: FACT [S1], [S6]) |
| 2 | 6–14s | Microservices là chia ứng dụng thành các service nhỏ, mỗi service chạy tiến trình riêng, gọi nhau qua API. Lợi ích có thật: triển khai độc lập. | "Microservices" / "Mỗi service: tiến trình riêng" / "Gọi nhau qua API" | Màn dẫn chương trình game-show: thẻ tên 2 thí sinh "Monolith" (1 khối) và "Microservices" (nhiều khối nhỏ). Dấu tích nhỏ cạnh "triển khai độc lập". | FACT [S1] [S6] |
| 3 | 14–26s | Cái giá: gọi qua mạng tốn hơn gọi hàm và có thể lỗi, dữ liệu khó nhất quán, phải vận hành nhiều thành phần. Log một yêu cầu rải ở nhiều service, phải ghép lại. Mình chơi bốn vòng nhé, phán quyết là cách mình rút ra từ các tài liệu. | "Cái giá phải trả" / "Gọi qua mạng: có thể lỗi" / "Dữ liệu khó nhất quán" / "Vận hành nhiều thành phần" / "Log rải khắp nơi" / nhãn nhỏ cuối beat: "Phán quyết: ý mình" | Bảng điểm 4 dòng hiện lần lượt cùng lời đọc; cuối beat chuông vào game, 4 ô "Vòng 1–4" sáng lên, nhãn nhỏ "Phán quyết: ý mình" hiện cạnh bảng điểm. | FACT [S6] [S1] [S3]; OPINION (câu "phán quyết là cách mình rút ra") |
| 4 | 26–35s | Vòng 1: đội chưa quen hệ phân tán. Tài liệu kiến trúc của hãng cloud nói: cần văn hoá DevOps trưởng thành, gồm cả triển khai và giám sát hệ thống tốt. Nếu chưa có, theo mình: chưa nên! | Thẻ vòng: "Vòng 1: Vận hành" / "Chưa quen hệ phân tán" / Phán quyết: "Chưa nên!" (kèm dấu "Ý MÌNH") | Thẻ vòng lật vào giữa; phán quyết đóng dấu cuối beat bằng dấu "Ý MÌNH" (kiểu dấu khác FACT). Dòng nguồn nhỏ dưới thẻ: "Nguồn: Azure Architecture Center" (chỉ là trích dẫn tài liệu). | FACT [S1 (mục "Operate in production")] [S2] (cần văn hoá DevOps trưởng thành; gồm cả triển khai và giám sát) + OPINION (phán quyết "Chưa nên!") |
| 5 | 35–43s | Vòng 2: chưa hiểu rõ nghiệp vụ. Ranh giới service dễ lệch, và theo Fowler, chuyển chức năng giữa service khó hơn nhiều so với monolith. Theo mình: chưa nên! | "Vòng 2: Ranh giới" / "Chưa hiểu rõ nghiệp vụ" / "Ranh giới dễ lệch" / "Theo mình: chưa nên!" | Thẻ vòng; 2 khối service có đường ranh lệch, mũi tên chuyển chức năng bị kẹt; monolith cùng việc đó chỉ là kéo qua 1 mũi tên ngắn. Phán quyết đóng dấu "Ý MÌNH". | FACT [S1] (antipattern); OPINION [S5] [S6] (phần "khó hơn nhiều", ghi "theo Fowler") + OPINION (phán quyết) |
| 6 | 43–50s | Vòng 3: sản phẩm mới, chưa chắc có người dùng. Đây là ý kiến, không phải định luật: Fowler khuyên bắt đầu bằng monolith, dù giới kiến trúc chưa thống nhất. | "Vòng 3: Sản phẩm mới" / "Ý kiến, chưa đồng thuận" / Phán quyết: "Theo Fowler: monolith trước" | Thẻ vòng; phán quyết dùng dấu "Ý KIẾN" (khác kiểu dấu FACT) để thấy rõ đây là quan điểm, không phải đáp án chung. | OPINION [S5] [S4]; FACT [S5] (chưa thống nhất: "by no means unanimous") |
| 7 | 50–58s | Vòng 4: domain nghiệp vụ phức tạp, thay đổi thường xuyên, đội đủ năng lực vận hành. Theo bảng chọn kiến trúc của hãng cloud, microservices hợp. Theo mình: nên cân nhắc! | "Vòng 4: Domain phức tạp" / "Thay đổi thường xuyên" / "Đủ năng lực vận hành" / "Nên cân nhắc!" | Thẻ vòng; lần này dấu xanh "Nên cân nhắc!" (13 ký tự) để cân bằng, thí sinh Microservices nhận điểm. Phán quyết đóng dấu "Ý MÌNH". | FACT [S2] [S1] (miền phức tạp, thay đổi thường xuyên, cần năng lực vận hành) + OPINION (phán quyết) |
| 8 | 58–66s | Chưa chắc? Fowler gợi ý: vẫn một monolith, nhưng chia module rõ ràng. Theo mình, cách này không đảm bảo tách sau sẽ dễ, nhưng giữ hệ thống đơn giản chừng nào còn được. | "Chưa chắc thì sao?" / "Monolith chia module rõ" / "Không hứa tách sau dễ" | Thẻ "vòng thưởng": 1 khối lớn chia ngăn gọn gàng bên trong, có ô gạch "tách sau = dễ?" bị gạch chéo. Không dùng từ "modular monolith" làm thuật ngữ. | OPINION [S4] [S5] (Fowler gợi ý); OPINION (câu "Theo mình" là hedge của người viết) |
| 9 | 66–76s | Tài liệu kiến trúc của hãng cloud viết: mỗi service đơn giản hơn, nhưng cả hệ thống phức tạp hơn so với monolith tương đương. Theo mình, microservices không tệ: đúng chỗ thì tốt, sai chỗ thì đắt. | "Mỗi service đơn giản hơn," / "cả hệ thống phức tạp hơn" / "(so với monolith tương đương)" / "Đúng chỗ thì tốt, sai chỗ thì đắt" (kèm dấu "Ý MÌNH") / chữ trên hình, không đọc: "Hệ của bạn ở vòng mấy?" | Bảng tổng kết 4 vòng (không điểm số), câu chốt to ở giữa, nguồn nhỏ "Nguồn: Azure Architecture Center; M. Fowler". Câu hỏi cuối chỉ hiện chữ để mời bình luận. | FACT [S1] (câu về service/hệ thống, có mốc so với monolith tương đương); OPINION (kết luận "đúng chỗ thì tốt, sai chỗ thì đắt", tổng hợp S1, S2, S4) |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` · `[UNVERIFIED]` (không còn mục `[UNVERIFIED]` nào trong bản này, xem ghi chú).

Tất cả telop ≤ 27 ký tự/dòng (dòng dài nhất: "Theo Fowler: monolith trước" = 27). Không có số liệu thật trên hình; "12" chỉ là số giả định và có nhãn "Ví dụ giả định".

## Code trên màn hình
Không có code. Demo đo gọi hàm vs HTTP loopback ở `research/code/` KHÔNG dùng (theo khuyến nghị của researcher: không đại diện mạng thật).

## Takeaway (1 câu)
Theo mình, microservices không tệ: đúng chỗ thì tốt, sai chỗ thì đắt, vì mỗi service đơn giản hơn nhưng cả hệ thống phức tạp hơn so với monolith tương đương.

## Ghi chú cho fact-checker (v2)
- **Đã sửa theo fact-check v1:**
  - M1: B3 thêm câu "phán quyết là cách mình rút ra từ các tài liệu" (+ nhãn hình "Phán quyết: ý mình"); B4 "Nếu chưa có, theo mình: chưa nên!"; B5 và B7 thêm "Theo mình:" trong VO trước phán quyết; B9 "Theo mình, microservices không tệ…". Nhãn B4/B5/B7 tách: FACT cho phần có nguồn + OPINION cho phán quyết.
  - m1 (hook, bỏ "không ai biết"); m2 ("tức là" thành "gồm cả", thêm S1 mục "Operate in production" vào nguồn B4); m3 (B7 "Nên cân nhắc!"); m4 (B8 "Theo mình, cách này…" tách khỏi lời Fowler); m5 (B9 nguồn bằng lời + "so với monolith tương đương"); m6 (hình B2 "Mỗi service: tiến trình riêng").
  - m7 (quyết định chủ dự án): VO không nói "Microsoft"/"Azure", dùng "tài liệu kiến trúc của hãng cloud" / "bảng chọn kiến trúc của hãng cloud". Chỉ dòng nguồn nhỏ trên hình ghi "Nguồn: Azure Architecture Center" (trích dẫn tài liệu, không phải tên công ty trong câu chuyện).
- **Rút gọn để giữ VO ≤ 340 âm tiết (các câu đổi/bỏ để fact-checker biết; không thêm khẳng định mới):**
  - B2: bỏ "Nhưng mọi thứ đều có giá."; "nhiều service nhỏ" thành "các service nhỏ"; "mỗi service triển khai độc lập" thành "triển khai độc lập" (chủ ngữ "service" đã có ở câu trước).
  - B3: "cuộc gọi qua mạng" thành "gọi qua mạng"; "phải vận hành, giám sát nhiều thành phần" thành "phải vận hành nhiều thành phần" (hình vẫn "Vận hành nhiều thành phần"; "giám sát" vẫn có ở B4); "Log của một yêu cầu bị rải ở nhiều service, muốn lần theo phải ghép lại" thành "Log một yêu cầu rải ở nhiều service, phải ghép lại".
  - B4: "đội chưa quen vận hành hệ phân tán" thành "đội chưa quen hệ phân tán" (hình đã khớp).
  - B5: "Martin Fowler" thành "Fowler" (Martin Fowler vẫn có tên đầy đủ ở dòng nguồn B9); bỏ "các" và "trong".
  - B6: giữ nguyên.
  - B7: bỏ "và", "Đây là chỗ" thành câu "Theo bảng chọn kiến trúc của hãng cloud, microservices hợp."
  - B8: "Chưa chắc thì sao?" thành "Chưa chắc?" (hình vẫn "Chưa chắc thì sao?").
  - B9: câu hỏi "Hệ của bạn đang ở vòng mấy?" không đọc trong VO nữa, chỉ còn chữ trên hình.
- **Chỗ đã đơn giản hoá (giữ từ v1):**
  - B2: "gọi nhau qua API" (S1 "well-defined APIs"; S6 "lightweight mechanisms, often an HTTP resource API"); "tiến trình riêng" theo S6.
  - B3: "dữ liệu khó nhất quán" gói ý S1/S3, không nói "không bao giờ có giao dịch". "Log … phải ghép lại" diễn giải "Correlated logging across services can be challenging" (S1).
  - B4: DevOps gloss "gồm cả triển khai và giám sát hệ thống tốt" lấy từ S1 "Operate in production" ("you must have robust operations for deployment and monitoring"). Không nói "đội nhỏ", không ngưỡng số người.
  - B5: "ranh giới dễ lệch" = S1 antipattern; "chuyển chức năng khó hơn nhiều so với monolith" là quan sát của Fowler (S5; S6 cùng ý), gắn "theo Fowler".
  - B7: bảng chọn kiến trúc = S2 ("Complicated domain. Frequent updates."); "đội đủ năng lực vận hành" = S2 ("Success requires mature development and DevOps practices"). Không nói "nhiều đội".
  - B8: "chia module rõ ràng" từ S5, S4. Không dùng "modular monolith" như thuật ngữ, không hứa "dễ tách sau".
  - B9: câu đầu diễn đạt lại S1 "Each service is simpler, but the entire system as a whole is more complex" kèm mốc "so với monolith tương đương" (S1 "more moving parts than the equivalent monolithic application").
- **Chỗ là OPINION:** B6 và B8 quan điểm Fowler (S4, S5, hạng B, bài 2015) có attribution; mọi phán quyết "Chưa nên!/Nên cân nhắc!" và câu chốt B9 là ý người viết, có "theo mình" trong VO và dấu "Ý MÌNH" trên hình. B1 ví dụ 12 service là giả định, giữ nhãn "Ví dụ giả định" trên hình.
- **Cố ý không nói:** ngưỡng số người, tỉ lệ thất bại, "chậm hơn X lần", ms, "distributed monolith", tên công ty/sự cố, Kubernetes/service mesh, cách tách monolith. Không dùng số đo từ `research/code/`.
- **Hình:** dòng nguồn nhỏ ở B4 và B9 chỉ ghi tên tài liệu, không chữ số liệu. Hai nhân vật Monolith/Microservices là thí sinh đồ chơi, không đại diện công ty nào.
