# Fact-check — 2026-062-sys01-khi-nao-khong-nen-microservices

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker (độc lập; không sửa script)
- **Ngày:** 2026-11-28
- **Kết quả:** failed (1 major; các lỗi còn lại là minor, sửa nhanh)

Đã tự mở lại S1, S2, S3, S4, S5, S6, S7 (bản sống, 2026-11-28). Ngày trang xác nhận: S1 ms.date 2025-06-30, S2 2025-09-25, S3 2022-07-26, S4 2015-05-13. Ngày S5 (2015-06-03), S6 (2014-03-25) chưa tự đối chiếu được từ nội dung trả về; không ảnh hưởng khẳng định (VO không nêu năm).

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Giả sử một app nhỏ bị tách thành 12 service" | B1 VO + hình | ASSUMPTION | — | verified (nhãn "Ví dụ giả định" có trên hình) | — | Giữ nhãn trọn frame đầu. |
| 2 | "Gọi hàm giờ thành gọi qua mạng" | B1 VO | FACT | S6 | verified (remote vs in-process) | — | — |
| 3 | "lỗi nằm ở đâu, không ai biết" | B1 VO | FACT/hook | S1 | partially: S1 chỉ nói "Correlated logging across services can be challenging"; "không ai biết" tuyệt đối hoá (distributed tracing/log tập trung có trong S1) | minor | "...và lỗi nằm ở đâu, rất khó lần ra." Hình "Lỗi ở đâu?" giữ được. |
| 4 | "chia ứng dụng thành nhiều service nhỏ, mỗi service chạy tiến trình riêng, gọi nhau qua API" | B2 VO | FACT | S1, S6 ("each running in its own process", "well-defined APIs") | verified | — | — |
| 5 | "mỗi service triển khai độc lập" | B2 VO | FACT | S1 ("Because services can be deployed independently...") | verified | — | — |
| 6 | "Mỗi service = 1 tiến trình" | B2 hình | FACT | S6 | partially: dấu "=" đồng nhất cứng; nguồn chỉ nói "own process" | minor | "Mỗi service: tiến trình riêng". |
| 7 | "cuộc gọi qua mạng tốn hơn gọi hàm và có thể lỗi" | B3 VO | FACT | S6 ("Remote calls are more expensive than in-process calls"; "Any service call could fail") | verified | — | — |
| 8 | (chuỗi gọi dài thì tăng độ trễ) | không nói trong VO | — | S1, S2 | không được đưa vào script; không cần sửa | — | Ghi nhận: danh sách giá không có mục độ trễ chuỗi, không phải lỗi. Có thể thêm nếu còn thời lượng (không cần). |
| 9 | "dữ liệu khó nhất quán" | B3 VO + hình | FACT | S1 (ACID "unlikely", BASE), S3 ("data integrity and data consistency pose critical challenges") | verified; không nói "không bao giờ có giao dịch" nên không thành sai | — | — |
| 10 | "phải vận hành, giám sát nhiều thành phần" | B3 VO | FACT | S1 ("more moving parts"), S2 (Manageability: monitoring, deploying) | verified | — | — |
| 11 | "Log của một yêu cầu bị rải ở nhiều service, muốn lần theo phải ghép lại" | B3 VO | FACT | S1 ("logging must correlate multiple service calls for a single user operation") | verified | — | — |
| 12 | "cần văn hoá DevOps trưởng thành" | B4 VO | FACT | S1 ("A successful microservice architecture requires a mature DevOps culture"); S2 ("mature development and DevOps practices") | verified | — | — |
| 13 | "tức là biết triển khai và giám sát hệ thống tốt" (DevOps gloss) | B4 VO | FACT (giải nghĩa) | S1 mục "Operate in production": "you must have robust operations for deployment and monitoring" | partially: có nguồn cho nội dung, nhưng "tức là" đồng nhất DevOps với 2 việc | minor | Giữ gloss (có nguồn S1, đừng cắt), đổi "tức là" thành "gồm cả": "...cần văn hoá DevOps trưởng thành, gồm cả triển khai và giám sát hệ thống tốt." Thêm S1 (mục Operate in production) vào cột nguồn. |
| 14 | "Chưa nên!" (vòng 1, đội chưa quen vận hành phân tán) | B4 VO + hình | OPINION (suy luận) | S1 "requires...", "Carefully evaluate whether the team has the skills" | partially: nguồn nói "yêu cầu/hãy đánh giá kỹ"; "chưa nên" là kết luận của người viết, đặt liền sau "Hướng dẫn của Microsoft nói" nên dễ bị hiểu là lời nguồn | major (gộp, xem M1) | Xem M1. |
| 15 | "Ranh giới service dễ lệch" (chưa hiểu nghiệp vụ) | B5 VO | FACT | S1 antipattern ("without a deep understanding of the business domain results in poorly aligned service boundaries") | verified | — | — |
| 16 | "theo Martin Fowler, chuyển chức năng giữa các service khó hơn nhiều so với trong monolith" | B5 VO | OPINION (có attribution) | S5 ("Any refactoring of functionality between services is much harder than it is in a monolith"); S1 "Refactoring across service boundaries can be difficult" | verified; attribution + nhãn đúng | — | — |
| 17 | "Chưa nên!" (vòng 2) | B5 | OPINION (suy luận) | S1 antipattern | partially (như #14); căn cứ S1 khá trực tiếp hơn vòng 1 | major (gộp M1) | Xem M1. |
| 18 | "sản phẩm mới, chưa chắc có người dùng" | B6 VO | OPINION | S5 (Yagni: "how sure are you that it will be useful to your users?") | verified | — | — |
| 19 | "Đây là ý kiến, không phải định luật: Fowler khuyên bắt đầu bằng monolith" | B6 VO | OPINION (đã gắn nhãn + attribution) | S4, S5 ("The majority of software systems should be built as a single monolithic application"; "first reason is classic Yagni") | verified | — | Mẫu tốt; dùng làm chuẩn cho các vòng khác. |
| 20 | "dù giới kiến trúc chưa thống nhất" | B6 VO | FACT (về S5) | S5 ("by no means unanimous"); S7 nghiêng về tách | verified | — | — |
| 21 | "Theo Fowler: monolith trước" | B6 hình (27 ký tự) | OPINION | S4, S5 | verified; dấu "Ý KIẾN" phân biệt | — | — |
| 22 | "miền nghiệp vụ phức tạp, thay đổi thường xuyên... Đây là chỗ microservices hợp, theo bảng chọn kiến trúc của Microsoft" | B7 VO | FACT | S2 (bảng: "Complicated domain. Frequent updates."; "well-suited for complex domains that require frequent changes and innovation") | verified | — | — |
| 23 | "đội đủ năng lực vận hành" | B7 VO | FACT | S2 ("Success requires mature development and DevOps practices... advanced technical capabilities") | verified | — | — |
| 24 | "Nên!" (vòng 4) | B7 VO + hình | OPINION (suy luận) | S2 | partially: S2 dùng "well-suited" và dặn "Determine if the benefits... outweigh the challenges"; "Nên!" mạnh hơn "phù hợp" | minor (+ gộp M1) | "...Đây là chỗ microservices hợp, theo bảng chọn kiến trúc trong tài liệu Azure. Nên cân nhắc!" hoặc để "Hợp!" làm thẻ. |
| 25 | "Fowler gợi ý: vẫn một monolith, nhưng chia module rõ ràng" | B8 VO | OPINION (có attribution) | S4 ("good modularity within that monolith"), S5 ("paying attention to modularity within the software") | verified; không dùng thuật ngữ "modular monolith" (đúng, không có nguồn A) | — | — |
| 26 | "Cách này không đảm bảo tách sau sẽ dễ" | B8 VO + hình "Không hứa tách sau dễ" | OPINION (hedge của người viết) | S5 ("You cannot assume that you can take an arbitrary system and break it into microservices"); S7 (monolith không modular khó bảo trì) | partially: nguồn chỉ nói "không thể mặc định tách được hệ bất kỳ"; câu này là suy ra, không phải lời Fowler. Câu liền sau "Fowler gợi ý" nên dễ bị đọc như lời Fowler | minor | "Theo mình, cách này không đảm bảo tách sau sẽ dễ, nhưng giữ hệ thống đơn giản chừng nào còn được." Hoặc dùng sát nguồn hơn: "Fowler cũng nói: không thể mặc định hệ nào cũng tách ra dễ." |
| 27 | "giữ hệ thống đơn giản chừng nào còn được" | B8 VO | OPINION (Fowler) | S4 ("if you can keep your system simple enough to avoid the need for microservices: do") | verified | — | — |
| 28 | "Mỗi service đơn giản hơn, nhưng cả hệ thống phức tạp hơn" | B9 VO + hình | FACT | S1 ("Each service is simpler, but the entire system as a whole is more complex"). Kiểm tra: câu nguyên văn nằm sau "more moving parts than the equivalent monolithic application", nghĩa là so với monolith tương đương | partially: bỏ mất mốc so sánh nên "phức tạp hơn" lơ lửng; VO không nói nguồn ngay tại câu | minor | "Tài liệu Azure viết: mỗi service đơn giản hơn, nhưng cả hệ thống phức tạp hơn so với monolith tương đương." (hình giữ 2 dòng ngắn; thêm "so với monolith" ở VO hoặc nhãn nhỏ). Câu này đủ làm câu chốt, không cần sửa bản chất. |
| 29 | "Microservices không tệ: đúng chỗ thì tốt, sai chỗ thì đắt" | B9 VO + hình | OPINION (tổng hợp của người viết) | S1, S2, S4 (tổng hợp, không có trích dẫn) | partially: nội dung đúng tinh thần S1/S2/S4 nhưng VO không có dấu hiệu "đây là ý mình" như rule 3 yêu cầu; script ghi OPINION trong cột Nhãn nhưng người xem không thấy | major (M1) | Xem M1. |
| 30 | Phán quyết 4 vòng là "thiết bị game-show" | B4–B7 | OPINION | — | xem M1 | major | Xem M1. |

## Trả lời các câu hỏi riêng

1. **Danh sách chi phí (B3):** đủ nguồn; không nói số/ngưỡng; không có "distributed monolith". Không có lỗi sự thật. Thiếu "chuỗi gọi dài tăng độ trễ" nhưng đó là lựa chọn lược bỏ, không phải sai.
2. **Câu chốt S1:** đúng nguyên ý, đúng hướng ("Each service is simpler, but the entire system as a whole is more complex"). Chỉ cần giữ mốc so với monolith và gắn nguồn bằng lời (#28).
3. **Bốn phán quyết có công bằng không?** Không nguồn nào nói "chưa nên" (đã kiểm: S1 dùng "requires", "Carefully evaluate"; S2 dùng "well-suited", "more suitable for organizations that have advanced technical capabilities"). Phán quyết vòng 1 và 2 là suy luận hợp lý từ điều kiện của nguồn (vòng 2 sát hơn nhờ antipattern S1). Vòng 3 đã gắn Fowler + "ý kiến" nên ổn. Vòng 4 hơi mạnh hơn "well-suited". Trò chơi phán quyết chấp nhận được **nếu** có một câu phân biệt rõ trong VO (xem M1). Hiện câu "Hướng dẫn của Microsoft nói: ... Chưa nên!" đặt hai thứ liền nhau nên người nghe dễ hiểu là Microsoft phán "chưa nên".
4. **OPINION marking (rule 3):**
   - "nên bắt đầu monolith": đạt (B6, attribution "Fowler" + "ý kiến, không phải định luật" + dấu "Ý KIẾN").
   - "chuyển chức năng giữa service khó hơn": đạt (B5 "theo Martin Fowler").
   - "monolith chia module rõ ràng": VO có "Fowler gợi ý", đạt; hình "Monolith chia module rõ" không có nhãn nhưng cùng beat với VO có attribution, chấp nhận.
   - "đúng chỗ thì tốt, sai chỗ thì đắt": **chưa đạt** (không đánh dấu trong VO/hình).
   - Phán quyết "Chưa nên!/Nên!" ở B4, B5, B7: **chưa đánh dấu** là kết luận của người viết.
5. **Tên "Microsoft" trong VO/hình:** brief mục 5 cấm "tên công ty hay vụ việc cụ thể" (quy ước dự án), mục đích là tránh sự cố/khách hàng/độc quyền. Gọi tên tài liệu nguồn là trích dẫn, không phải sự cố hay thông tin độc quyền, nên **không vi phạm tinh thần**, nhưng vi phạm chữ nếu hiểu cứng. Tôi xếp minor và để người quyết. Đề xuất: VO dùng "tài liệu Azure Architecture Center" hoặc "tài liệu kiến trúc của hãng cloud", còn dòng nguồn nhỏ trên hình ghi đúng tên tài liệu (đang là "Microsoft Azure Architecture Center"; có thể bỏ chữ "Microsoft" giữ "Azure Architecture Center"). Bonus: tránh rủi ro TTS đọc "Microsoft" (pronunciation.tsv: ear?).
6. **DevOps gloss:** nên **giữ**. Có nguồn S1 ("you must have robust operations for deployment and monitoring"), không còn là chữ riêng của người viết. Chỉ sửa "tức là" thành "gồm cả" (#13) để khỏi đồng nhất DevOps với hai việc đó.
7. **Hook "12 service":** hợp lệ như ví dụ giả định; có nhãn trên hình ngay frame đầu; không trình bày như thống kê. Chỉ cần nới "không ai biết" (#3). Hook được nội dung chứng minh (B3 có chi phí gọi mạng, log rải).
8. **Số/ngưỡng/"distributed monolith":** không có. Đạt.
9. **Chữ số trong VO vs `pronunciation.tsv`:** VO chỉ có "12" (B1), "Vòng 1/2/3/4" (B4–B7); "bốn vòng" viết bằng chữ. Cả 5 mục đã có trong tsv đúng (mười hai; vòng một/hai/ba/bốn). Không còn chữ số nào thiếu. Lưu ý (không phải lỗi sự thật): `Microsoft`, `DevOps`, `microservices`, `module`, `app` đang `ear?`, cần nghe thử khi TTS. Nếu đổi "Microsoft" thành "Azure" thì thêm "Azure" vào tsv.

## Lỗi

- **M1 (major): Phán quyết và câu chốt của người viết chưa được đánh dấu là ý kiến trong VO (rule 3).** Chỉ B6 và B8 tự đánh dấu; B4, B5, B7 (phán quyết) và B9 (câu "đúng chỗ thì tốt, sai chỗ thì đắt") thì không. Sửa (một câu là đủ, không đổi cấu trúc):
  - B3 cuối: "...Mình chơi bốn vòng nhé, phán quyết là cách mình rút ra từ các tài liệu." (nhãn nhỏ trên hình "Phán quyết: ý mình").
  - B4: "Tài liệu Azure nói: cần văn hoá DevOps trưởng thành, gồm cả triển khai và giám sát hệ thống tốt. Nếu chưa có, theo mình: chưa nên!"
  - B9: "Theo mình, microservices không tệ: đúng chỗ thì tốt, sai chỗ thì đắt."
  Sau khi sửa, nhãn script vẫn là OPINION cho các phán quyết (không còn FACT [S1] [S2] cho cả hàng ở B4/B5/B7).
- **m1 (minor):** hook "không ai biết" -> "rất khó lần ra" (#3).
- **m2 (minor):** "tức là" -> "gồm cả" và ghi thêm S1 mục Operate in production (#13).
- **m3 (minor):** "Nên!" B7 -> "Nên cân nhắc!" hoặc "Hợp!"; ghi S2 dặn phải cân nhắc lợi ích so với thách thức (#24).
- **m4 (minor):** B8 "Cách này không đảm bảo..." là hedge của người viết, tách khỏi lời Fowler (#26).
- **m5 (minor):** B9 thêm "so với monolith tương đương" và nguồn bằng lời (#28).
- **m6 (minor):** hình B2 "Mỗi service = 1 tiến trình" -> "Mỗi service: tiến trình riêng" (#6).
- **m7 (minor, người quyết):** tên "Microsoft" trong VO B4/B7 và dòng nguồn hình; đề xuất ở mục 5.

## Code
- Không có code trên màn hình. `research/code/` (demo gọi hàm vs HTTP loopback) không dùng trong script; không chạy lại, và không có số đo nào trong VO/hình. Khớp lời nói: không áp dụng.

## Hook & tiêu đề
- Được nội dung chứng minh: có — ghi chú: tiêu đề "Khi nào KHÔNG nên dùng Microservices?" được 4 vòng trả lời trực tiếp. Nhắc: thông điệp là "đúng chỗ thì tốt", không phải "đừng dùng"; B9 đã nói rõ ("không tệ"). Hook B1 giả định có nhãn; xem m1.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII
- [x] Checklist ẩn danh: không áp dụng (không có EXPERIENCE)
- [x] Checklist bảo mật: không áp dụng (không phải nội dung SEC)
- Không có tên công ty gắn với sự cố/khách hàng; chỉ có tên nhà cung cấp tài liệu (m7). Thí sinh game-show là "Monolith"/"Microservices" chung chung.

## Tổng kết
- Blocker: 0 · Major: 1 (M1) · Minor: 7 (m1–m7)
- Kết quả: **failed**. Sau khi scriptwriter áp M1 (và nên áp m1–m7), cần fact-check lại phần đã sửa; không cần mở lại toàn bộ nguồn.

---

## Delta v2 (2026-11-28)

- **Script đã kiểm:** script.vi.md v2 (đọc lại toàn bộ VO + nhãn + ghi chú v2; đối chiếu lại trích dẫn S1/S2 trong `research/sources.md`, các nguồn đã mở ở v1, không thay đổi).
- **Kết quả:** **passed** (0 blocker, 0 major; 3 minor, không chặn).

### Kiểm theo 6 điểm
1. **M1 đã giải quyết.** VO có attribution ý kiến ở mọi phán quyết: B3 "phán quyết là cách mình rút ra từ các tài liệu" (dựng khung từ đầu); B4 "Nếu chưa có, theo mình: chưa nên!"; B5 "Theo mình: chưa nên!"; B7 "Theo mình: nên cân nhắc!"; B9 "Theo mình, microservices không tệ…". Lời nguồn tách khỏi phán quyết bằng câu riêng. Nhãn B4/B5/B7 đã tách FACT (phần có nguồn) + OPINION (phán quyết); B9 FACT (câu S1) + OPINION (kết luận). Hình có dấu "Ý MÌNH" và nhãn "Phán quyết: ý mình". Đạt.
2. **Rút gọn không đổi nghĩa, không mất hedge.** B1 giữ "Giả sử" + "rất khó lần ra". B3 "phải vận hành nhiều thành phần" vẫn đúng S1/S2 (bỏ "giám sát" không làm sai; B4 vẫn có "giám sát"). B3 "Log một yêu cầu rải ở nhiều service, phải ghép lại" khớp S1 (correlated logging). B4 "đội chưa quen hệ phân tán" khớp S1 "Microservices are highly distributed systems. Carefully evaluate whether the team has the skills". B5 "theo Fowler" vẫn gắn đúng vào vế "khó hơn nhiều" (S5), còn "ranh giới dễ lệch" là S1 antipattern, không gắn Fowler: đúng. B7 "Theo bảng chọn kiến trúc của hãng cloud, microservices hợp" khớp S2 ("well-suited", bảng "Complicated domain. Frequent updates."); điều kiện "đội đủ năng lực" nằm ngay trước câu và S2 có "Success requires mature…". B8 "Chưa chắc?" chỉ là rút gọn câu dẫn; "Fowler gợi ý" và "Theo mình" tách đúng (m4). B9 giữ "so với monolith tương đương" (S1 "more moving parts than the equivalent monolithic application. Each service is simpler, but the entire system as a whole is more complex") và attribution bằng lời. Đạt.
3. **Tên công ty.** VO không còn "Microsoft"/"Azure" ("hãng cloud"). Dòng nguồn nhỏ "Nguồn: Azure Architecture Center" (B4, B9) là trích dẫn tài liệu, không phải tên công ty trong câu chuyện/sự cố/khách hàng: **chấp nhận được**, phù hợp quyết định của chủ dự án (m7). Lưu ý nhỏ: phụ đề chỉ chép VO nên không lộ tên; nếu sau này muốn nhất quán tuyệt đối thì thay bằng "Nguồn: tài liệu kiến trúc cloud" (không bắt buộc).
4. **m1–m7 đều đã áp:** m1 "rất khó lần ra"; m2 "gồm cả" + S1 Operate in production; m3 "Nên cân nhắc!"; m4 B8 tách "Theo mình"; m5 B9 mốc + nguồn bằng lời; m6 hình B2 "Mỗi service: tiến trình riêng"; m7 bỏ tên hãng khỏi VO.
5. **Số/ngưỡng/"distributed monolith":** không có. "12" chỉ ở B1, có "Giả sử" trong VO và nhãn "Ví dụ giả định" trên hình ngay frame đầu. Không dùng số đo từ `research/code/`. Đạt.
6. **`pronunciation.tsv`:** VO chỉ có chữ số "12" và "Vòng 1–4" (đều có mục: mười hai; vòng một/hai/ba/bốn); "bốn vòng" viết chữ. Các mục `microservices`, `DevOps`, `cloud`, `module`, `app` ở trạng thái `ear?` (cần nghe khi TTS, không phải lỗi sự thật). Không còn "Microsoft"/"Azure" trong VO nên không cần mục. `Martin` dư (không còn dùng), vô hại. Nhất quán.

### Minor còn lại (không chặn gate)
- **m8 (minor, trình bày):** ghi chú "Tất cả telop ≤ 27 ký tự/dòng" không đúng cho hai dòng: "Đúng chỗ thì tốt, sai chỗ thì đắt" (33 ký tự) và "(so với monolith tương đương)" (29 ký tự), cả hai ở B9. Đề xuất: ngắt thành hai dòng ("Đúng chỗ thì tốt," / "sai chỗ thì đắt") và "(so với monolith / tương đương)", hoặc storyboarder xử lý; không đổi nghĩa. Quan trọng là KHÔNG bỏ dòng mốc "so với monolith tương đương" khỏi hình.
- **m9 (minor, thời lượng):** nhiều beat có VO sát hoặc vượt ô giờ ở 270 âm tiết/phút (B6 32 âm tiết ≈ 7,1s/ô 7s; B8 38 ≈ 8,4s/ô 8s). Không liên quan sự thật; đo lại bằng TTS và chỉnh mốc thời gian ở storyboard.
- **m10 (minor, nghe thử):** "Nếu chưa có, theo mình: chưa nên!" (B4) "chưa có" ngầm chỉ "văn hoá DevOps trưởng thành"; nghe đủ rõ nhờ câu liền trước, giữ nguyên. Chỉ cần TTS ngắt nghỉ sau "nói:" để người nghe tách lời nguồn khỏi phán quyết.

### Tổng kết delta
- Blocker: 0 · Major: 0 · Minor: 3 (m8–m10; m1–m7 đã đóng)
- `status.yaml: gates.fact_check` = **passed**. Script không bị sửa bởi fact-checker.

## Ghi chú sau sửa lỗi render (2026-11-28)
Đối chiếu `vo.json` sau khi sửa `lib.py`: nhịp 4 "DevOps" -> "đép ốp" (ASR nghe "đẹp ốp", chấp nhận được); "12 service" -> "mười hai", "Vòng 1-4" -> một/hai/ba/bốn đúng; `text` các nhịp khớp lời đọc. Không có lỗi đọc sai. Gate giữ nguyên.

---

## Delta chữ trên hình (bản game-show) — 2026-11-28

- **Phạm vi:** chỉ chữ/thiết bị hình mới trên bản dựng. Đối chiếu `storyboard.md` mục "Chữ trên màn hình" với cột On-screen của script v2; trích khung từ `exports/sys01-khi-nao-khong-nen-microservices.vi.mp4` (88,3 s; ~40 khung, mỗi cảnh S1–S10 ≥ 2 khung, cộng khung quanh từng phán quyết 36,9/37,3, 46,1/46,3, 62,8/63,3 và bảng S9 ở 75–84,2 s) và ĐỌC chữ. Không kiểm lại nguồn.
- **Kết quả: passed** (0 blocker, 0 major, 3 minor mới). `status.yaml: gates.fact_check` giữ `passed`.

### Đối chiếu
| Hạng mục | Kết quả |
|---|---|
| "Ví dụ giả định" từ frame 0 | Có ở 0 s, 3 s, 6 s cùng "12 service", "Lỗi ở đâu?". Đạt. |
| Chữ ngoài bảng/chưa duyệt, telop thừa | Không thấy. Mọi chữ khớp bảng storyboard và script (kể cả "Vòng thưởng", "Triển khai độc lập" chỉ là cách trình bày). Không tiêu đề tập/mã tập. |
| Tên công ty | Chỉ "Nguồn: Azure Architecture Center" (S4–S5 trở đi) và "…; M. Fowler" (S9), chữ nhỏ. Thẻ nhân vật chỉ "Monolith"/"Microservices". Đạt. |
| Thiết bị game-show có khẳng định kỹ thuật | Ô đỏ nhảy "tìm lỗi" (S1), bean hoảng/✕ mắt (S4), sao chức năng bị tường chặn (S5), trứng + 3 bóng khán giả nét đứt (S6), bean nhảy (S7), 6 khối màu vào ngăn + "tách sau = dễ?" gạch đỏ (S8): đều minh hoạ định tính, đúng lời đọc, không số/ngưỡng. Đạt. |
| Phán quyết có dấu "Ý MÌNH"/"Ý KIẾN" | S4 "Chưa nên!" + Ý MÌNH (hiện ở 37,3 s); S5 + Ý MÌNH (46,3 s); S6 "Theo Fowler: monolith trước" + Ý KIẾN; S7 "Nên cân nhắc!" + Ý MÌNH (63,3 s); S9 câu chốt + Ý MÌNH. Nhãn "Phán quyết: ý mình" có ở S3. Đạt (xem m11). |
| Phán quyết vẫn là ý người viết; Fowler nêu rõ | Lời đọc có "Theo mình" trước S4, S5, S7, S9; S6 và S8 vẫn gắn "Fowler" cả VO lẫn hình ("Ý kiến, chưa đồng thuận"; "Theo Fowler:"). Không có điểm số, không có thang đo. Đạt. |
| Số/ngưỡng | Chỉ "12" (có "Ví dụ giả định") và "Vòng 1–4". Không % / ms / số người. Đạt. |
| Dòng mốc "so với monolith tương đương" (m8) | Có ở S9: "(so với monolith / tương đương)" trên hình + trong phụ đề. Đạt. |
| Phụ đề burned-in + `subtitles_vi.srt` = VO | 37 mục SRT khớp từng câu với cột VO của script v2 và câu outro cố định; không chữ thêm/bớt. Đạt. |
| Câu hỏi "Hệ của bạn ở vòng mấy?" | Có ở ~82,5–84 s, chỉ hiện chữ, không đọc, đúng script. Đạt. |
| Nhãn TTS | "Giọng đọc tạo bằng TTS (AI)" ở thẻ outro, đúng style.md. |

### Minor mới (không chặn)
- **m11 (S4/S5/S7, thời điểm dấu):** từ phán quyết lớn hiện trước con dấu ~0,3–0,5 s (36,9 s S4; 46,1 s S5; 62,8 s S7 chưa có dấu). Phần lời đã có "Theo mình" nên không gây hiểu sai. Đề xuất: cho dấu "Ý MÌNH" vào cùng frame với từ phán quyết (hoặc trước 1–2 frame).
- **m12 (S9, bảng 4 ô):** bảng tóm tắt hiện "Chưa nên!/Chưa nên!/Theo Fowler: monolith trước/Nên cân nhắc!" khoảng 8 s (73–81 s) không kèm dấu hay nhãn nào; dấu "Ý MÌNH" chỉ gắn vào câu chốt sau đó. Dễ đọc thành "đáp án chung" nếu người xem tua vào giữa. Đề xuất: thêm nhãn nhỏ cố định dưới bảng, "Phán quyết: ý mình" (như S3), hoặc dấu Ý MÌNH nhỏ trên ô Vòng 1, 2, 4 và Ý KIẾN trên ô Vòng 3.
- **m13 (S8):** "Không hứa tách sau dễ" là chữ hình mang tính hedge của người viết ("Theo mình" nằm ở VO) nhưng không có dấu Ý MÌNH. Mức thấp vì VO đã đánh dấu và không phải từ phán quyết. Đề xuất (tuỳ chọn): đổi chữ hình thành "Theo mình: chưa chắc tách sau dễ" hoặc thêm dấu Ý MÌNH nhỏ.

### Tổng kết delta
- Blocker: 0 · Major: 0 · Minor mới: 3 (m11–m13). Cộng các minor còn mở từ trước (m9, m10). Gate fact_check = **passed**. Fact-checker không sửa video/script.
