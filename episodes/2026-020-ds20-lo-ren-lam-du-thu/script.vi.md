# Script (vi) — Lò rèn làm đủ thứ

- **ID:** 2026-020-ds20-lo-ren-lam-du-thu
- **Series:** Chuyện làng Đình Sinh — tập 20/30 (xem `series/dinh-sinh/bible.md`)
- **Phiên bản:** v2.1
- **Số âm tiết (VO):** ~318 → **Ước lượng:** ~88–90s
- **Ý chính:** Làm chung một khối không có lỗi; cái hại là khi các phần dính chặt đến mức sửa một chỗ phải dừng cả khối.

## Phương án hook
1. (Hình) Bác Thiết dội nước tắt cả lò rèn; xung quanh, dao, cuốc, bản lề dở dang nằm nguội. VO: "Một mẻ nồi hỏng… cả lò rèn phải tắt."
2. "Lò rèn nhanh nhất làng — cho đến khi nó làm đủ mọi thứ."
3. "Bác Thiết không làm sai gì. Chỉ là mọi thứ ở chung một lò."
**Chọn:** #1 — hình ảnh "một hỏng, tất cả dừng" rõ khi tắt tiếng; được giải thích ở nhịp 5 và 10.

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–3s | Một mẻ nồi hỏng… cả lò rèn phải tắt. | **Một mẻ hỏng — cả lò tắt** | Hơi nước bốc lên từ lò; quanh lò, dao, cuốc, bản lề dở dang. | ASSUMPTION |
| 2 | 3–9s | Làng Đình Sinh, năm ấy đã sáu nghìn người. Lò bác Thiết làm đủ thứ: dao, cuốc, nồi, bản lề. | Cartouche: **Làng Đình Sinh · 6.000 người** | Lò rèn đỏ lửa; bác Thiết cởi trần, búa trong tay; bốn đống hàng quanh lò. | ASSUMPTION |
| 3 | 9–13s | Lúc đầu, chung một lò là nhanh nhất. | **Lúc đầu: chung là nhanh** | Thợ đứng sát nhau, chuyền tay thanh sắt; một tiếng gọi là xong. | ASSUMPTION |
| 4 | 13–22s | Làng lớn dần. Muốn thêm lửa cho nồi, phải nhóm to cả lò. Sửa khuôn bản lề, mẻ dao lại hỏng. | **Thêm lửa cho nồi = nhóm to cả lò** | Bễ thổi phì phò, cả lò bùng to; dao nứt cạnh khuôn bản lề mới. | ASSUMPTION |
| 5 | 22–30s | Một mẻ nồi hỏng: muốn sửa, phải tắt cả lò. Thợ mới phải học hết mọi thứ. | **Sửa một mẻ — dừng cả lò** | Lò tắt, bà Hai đứng chờ con dao đặt từ tập 7; một thợ trẻ nhìn bức tường treo kín khuôn mẫu. | ASSUMPTION |
| 6 | 30–45s | Bác Thiết chia xưởng thành từng gian, vách rõ ràng, muốn nhờ gian khác thì đi qua cửa. Nhưng vẫn chung một xưởng, chung một lò — sửa gian nào vẫn phải tắt lò. Chỉ gian nồi, cần lửa riêng, mới dựng lò riêng. Cái giá: tốn công giữ vách. | **Chia gian · có cửa · chung một xưởng, chung một lò** · *cái giá: phải giữ vách* | Mặt cắt xưởng: ba gian (dao, nông cụ, nồi), vách tre, mỗi gian một cửa có biển; gian nồi có ống khói riêng. | ASSUMPTION |
| 7 | 45–50s | *(tiếng mõ)* Trong hệ thống, cái lò ấy gọi là **monolith** — mọi chức năng chung một khối, triển khai cùng nhau. | **MONOLITH** | Mặt sau tờ giấy: một khối lớn chứa bốn ô nhỏ (biểu tượng dao, cuốc, nồi, bản lề). | FACT [S1][S5] |
| 8 | 50–57s | Monolith không xấu: một chỗ code, một đường triển khai, gọi nhau trực tiếp, không qua mạng. Martin Fowler từng viết: phần lớn hệ thống nên là một monolith. | **Monolith ≠ xấu** · một repo · một pipeline · gọi trực tiếp | Ba dấu ✓ nhỏ cạnh khối; dòng chú thích "Martin Fowler — MicroservicePremium (2015)". | FACT [S2][S4] |
| 9 | 57–62s | Cái khó đến khi nó lớn: các phần dính chặt — **coupling**. Sửa một chỗ, vỡ chỗ không liên quan. | `coupling` · sửa A → vỡ B | Các ô nhỏ bị nối chằng chịt bằng dây mực; một ô đỏ lên kéo ô khác đỏ theo. | FACT [S2] |
| 10 | 62–68s | Đổi một phần nhỏ cũng phải build và deploy lại cả khối. Cần thêm sức cho một phần, phải nhân cả khối lên. | đổi nhỏ → `deploy` cả khối · `scale` cả khối | Cả khối được nhân đôi chỉ vì ô "nồi" cần thêm. | FACT [S1] |
| 11 | 68–75s | Cách bác Thiết làm là **modular monolith**: vẫn triển khai một khối, nhưng ranh giới giữa các phần được giữ nghiêm, mỗi phần có cửa riêng. | `modular monolith` · ranh giới rõ · vẫn 1 lần triển khai | Khối lớn có vách bên trong; mỗi ô một "cửa" (public API). | FACT [S2] |
| 12 | 75–78s | Phần nào thật sự cần triển khai hay scale riêng, mới tách ra. | tách khi có lý do: `independent deploy` · `independent scale` | Ô "nồi" tách khỏi khối, có ống khói riêng. | FACT [S3][S5] |
| 13 | 78–82s | Khác với làng ở chỗ: vách trong phần mềm là vách vô hình. Không có công cụ kiểm tra, rất dễ bị khoét. | **Khác với làng:** ranh giới trong code không tự đứng vững | Vách tre mờ dần thành nét chấm; một lỗ thủng nhỏ có mũi tên chui qua. | FACT [S2] |
| 14 | 82–87s | Làm chung một lò không có lỗi. Lỗi là khi một mẻ hỏng làm tắt cả lò. | Cartouche đỏ son: *"Làm chung một lò không có lỗi. Lỗi là khi một mẻ hỏng làm tắt cả lò."* | Mặt trước tờ tranh: xưởng chia gian, lửa đều; dấu đỏ góc tranh. | OPINION (câu kết của series, đúng về kỹ thuật) |
| 15 | 87–90s | Nhưng rồi… cả làng thi nhau tách phường. | **Tập sau:** Bảy phường cho một cái đinh | Biển phường mọc lên khắp các xóm, người khiêng đe đi ngang làng. | ASSUMPTION |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` (hư cấu / minh hoạ)

## Code trên màn hình
Không có code. Thuật ngữ trên màn hình: `monolith`, `coupling`, `deploy`, `scale`, `modular monolith`, `public API`, `independent deploy`, `independent scale`.

## Takeaway (1 câu)
Monolith là điểm khởi đầu hợp lý; hãy giữ ranh giới rõ bên trong nó, và chỉ tách hẳn phần nào có lý do riêng để triển khai hay mở rộng độc lập.

## Ghi chú cho fact-checker
- Mốc 6.000 người là **minh hoạ** (chương III: ~5.000 → ~10.000).
- (v2) Nhịp 6 nói rõ "chung một xưởng, chung một lò — sửa gian nào vẫn phải tắt lò": modular monolith **không** chữa được việc phải triển khai lại cả khối; chỉ phần tách hẳn (gian nồi có lò riêng) mới độc lập. Câu kết vì vậy không bị hiểu là chia gian đã đủ.
- (v2) Nhịp 8: quan điểm ghi rõ là của Fowler, viết năm 2015 (S4, "The majority of software systems should be built as a single monolithic application"); bài gốc còn khuyên chú ý tính module bên trong monolith.
- ⚠ "Monolith không xấu mặc định": nhịp 8 dựa trên S2 (lợi ích Shopify liệt kê: một repo, một pipeline, gọi trực tiếp) và S4. Câu "phần lớn hệ thống nên được xây như vậy" là **quan điểm của Martin Fowler**, đã ghi tên người nói — S4: "The majority of software systems should be built as a single monolithic application". S3 bổ sung: "Almost all the successful microservice stories have started with a monolith that got too big and was broken up".
- Ánh xạ "một mẻ hỏng phải tắt cả lò" → nhịp 10: "a change made to a small part of the application, requires the entire monolith to be rebuilt and deployed" (S1). Không khẳng định "một lỗi luôn làm sập cả monolith".
- Ánh xạ "thêm lửa cho nồi phải nhóm to cả lò" → "Scaling requires scaling of the entire application rather than parts of it that require greater resource" (S1).
- Nhịp 11: modular monolith **không** cho deploy/scale độc lập — S2: "increased modularity without increasing the number of deployment units". Trong truyện: các gian "vẫn chung một xưởng". Chỉ gian nồi được dựng lò riêng = tách hẳn một phần có lý do riêng (S3: "gradually peel off microservices at the edges").
- Nhịp 13: S2 mô tả "strictly enforced boundaries" và việc Shopify phải làm công cụ (Wedge) để phát hiện vi phạm ranh giới; coupling cao là thứ tích tụ "over time". "Rất dễ bị khoét" là cách nói làng cho ý đó.
- Không đánh giá công nghệ/ngôn ngữ cụ thể; tên Shopify chỉ nằm trong nguồn, không cần đưa lên video.

## Lịch sử sửa
- **v2 (2026-10-26)** — theo `fact-check.md`:
  - minor #2: nhịp 6 nói rõ "Nhưng vẫn chung một xưởng, chung một lò — sửa gian nào vẫn phải tắt lò"; on-screen thêm "chung một lò"; nhịp 11 "vẫn triển khai một khối".
  - minor #5: nhịp 8 "Martin Fowler cho rằng…" → "Martin Fowler từng viết: phần lớn hệ thống nên là một monolith."; chú thích on-screen thêm năm 2015.
  - minor #13: rút nhịp 3 còn ~4s, rút gọn nhịp 4, 5, 7, 11; căn lại thời điểm để kết thúc ở 90s, VO ≤ ~330 âm tiết.
- **v2.1 (2026-10-29)** — nhịp 7: "Trong phần mềm" → "Trong hệ thống" theo bible §5 (câu dẫn cố định). Chỉ đổi cách dẫn, không đổi khẳng định kỹ thuật. Tạo lại VO (thêm nhịp outro).
