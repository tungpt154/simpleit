# Notes — 2026-059-ds59-hop-lang-khong-tim-nguoi-de-phat

> Researcher, 2026-11-01. Nguồn: `sources.md` (S1–S8). Mọi nguồn đã tải và đọc nguyên văn. Không viết script ở đây.
> **⚠ Hạng nguồn (đọc trước):** cụm **"blameless postmortem"** và thực hành **action item có owner / priority / tracking** chỉ có nguồn **hạng B** (S1–S3, Google). **Không tìm được nguồn A** dùng đúng cụm đó. **Có nguồn A** cho nguyên lý văn hoá (S4 Reason, S5 IOM — cả hai ngành **y khoa**) và cho "họp rút kinh nghiệm + báo cáo sau sự cố để tìm cải tiến" (S6 NIST SP 800-61r3; S7 r2 đã rút). Fact-checker quyết có chấp nhận cho tập này hay không; tôi **không hạ chuẩn ngầm**.

## 1. Tóm tắt dễ hiểu

- **Postmortem (biên bản sau sự cố)** là "một bản ghi bằng văn bản về sự cố: tác động, việc đã làm để giảm hay xử lý, (các) nguyên nhân gốc, và việc tiếp theo để ngăn nó lặp lại" [S1]. Mục tiêu: ghi lại sự cố, hiểu rõ **các nguyên nhân góp phần**, và đặt ra hành động phòng ngừa hiệu quả [S1]. Không phải hình phạt: "a learning opportunity for the entire company" [S1].
- **Blameless** = tập trung vào các yếu tố góp phần mà không buộc tội cá nhân hay nhóm; giả định mọi người đã có thiện chí và làm điều đúng với thông tin họ có [S1]. Thực hành: nói "cái gì sai", không nói "ai gây ra" [S2]; việc sửa nhắm vào hệ thống, không nhắm vào người [S2].
- **Vì sao không đổ lỗi:**
  - Đổ lỗi/bêu xấu → người ta **không đưa vấn đề ra ánh sáng vì sợ bị phạt** [S1]; "risk-averse… cover up facts critical to understanding and preventing recurrence" [S2]; sự cố "swept under the rug" [S1]. Bài peer-reviewed (bổ trợ): "fear of punishment or blame often discourages … from reporting errors and near-misses" [S8].
  - Đổ lỗi một người **không đổi các yếu tố góp phần**, nên "the same error is likely to recur" [S5 tr. 49]; sai sót thường rơi vào khuôn mẫu lặp lại "regardless of the people involved" [S4]; thường là "the best people who make the worst mistakes" [S4].
  - Câu hỏi đúng: "not who blundered, but how and why the defences failed" [S4].
  - "You can't 'fix' people, but you can fix systems and processes" [S1]; "trying to change human behavior is less reliable than changing automated systems and processes" [S2].
- **Không đổ lỗi ≠ không ai chịu trách nhiệm:**
  - Biên bản "should call out where and how services can be improved" [S1]; "Declaring official ownership results in accountability, which leads to action" [S2]; mỗi action item có owner và tracking number, có priority [S2]. Biên bản không có action item là vô hiệu: "A postmortem with no action items is ineffective" [S2]; "a postmortem without subsequent action is indistinguishable from no postmortem" [S2, Ben Treynor Sloss].
  - Blameless **không** có nghĩa là mọi hành vi đều được bỏ qua: just culture vạch ranh giới giữa "blameless and blameworthy actions" [S4]; xử phạt có thể phù hợp "in some cases (e.g., deliberate malfeasance)" nhưng "is not an effective way to prevent recurrence" [S5 tr. 56]. Bài S8 phân biệt "human mistakes, at-risk behaviors, and reckless actions".
  - Biên bản vẫn **nêu hành động đã dẫn đến sự cố**: "the postmortem format clearly identifies the actions that led to the incident" [S1] — blameless là cách **diễn giải** (hệ thống, thông tin họ có), không phải xoá sự thật.
- **Cấu trúc biên bản (mẫu):** Summary · Impact · Root causes · Trigger · Resolution · Detection · Action Items (loại: mitigate / prevent / process / other; owner; bug theo dõi) · Lessons Learned (what went well / what went wrong / where we got lucky) [S3, mẫu hư cấu].
- **Việc sửa phải theo dõi đến khi xong:** "Without a formal tracking process, action items from postmortems are often forgotten, resulting in outages" [S2]. Ở Google, action item được lập thành bug trong hệ thống theo dõi để "monitor the closure" [S2].
- **Cái giá:** tốn thời gian/công sức — "inherent cost in terms of time or effort, so we are deliberate in choosing when to write one" [S1]; "Quality postmortems take time to write" [S2]; cần định trước tiêu chí viết [S1]; biên bản chất lượng kém hoặc action item thiếu → dễ tái diễn [S2]. Phải làm **sau** khi sự cố đã giải quyết xong; nhanh thì chính xác hơn: "A prompt postmortem tends to be more accurate because information is fresh" [S2]. NIST r3 cũng nói bài học nên chia sẻ sớm, không đợi sau phục hồi [S6 tr. 4].
- **Chia sẻ rộng:** mục tiêu của Google là chia sẻ biên bản "to the widest possible audience that would benefit" [S1]; "The value of a postmortem is proportional to the learning it creates" [S2].
- **Với an ninh mạng (A):** NIST SP 800-61r3 coi "lessons learned" là đầu vào cho cải tiến — "Improvements are often identified when creating follow-up reports for incidents or holding 'lessons learned' meetings … This provides an opportunity to review what happened, what actions were taken, and how effective those actions were, as well as hear from all parties involved" [S6 ID.IM-03 N3]; phân tích tìm "the underlying or systemic root causes" [S6 RS.AN-03 R3]. **Không** nói "không đổ lỗi".

## 2. Khẳng định dự kiến (outline hàng 59) — kết quả

| # | Khẳng định | Kết quả | Nguồn | Ghi chú |
|---|---|---|---|---|
| 1 | Biên bản sau sự cố ghi: chuyện gì xảy ra, vì sao cách làm để nó xảy ra được | **verified** (định nghĩa: B; nguyên lý: A) | S1, S2, S3 (B); S6, S7 (A: họp/bản báo cáo rút kinh nghiệm), S4 (A: "how and why the defences failed") | "Cách làm của làng" ≈ "contributing causes / systemic reasons" [S1]. |
| 2 | Việc cần sửa có người nhận | **verified (chỉ B)** | S2 (owner, priority, tracking), S3 (cột Owner) | Không có nguồn A nào nói "owner". |
| 3 | Việc cần sửa có **hạn** | **unsupported** | — | Không nguồn nào đã đọc nói "deadline/hạn" cho action item. S2 nói "priority", "verifiable end state", "adequate time to implement", "tracking". → **Bỏ "hạn" khỏi lời đọc phần Engineering**; chỉ giữ là chi tiết truyện (ASSUMPTION), hoặc nói "ưu tiên + theo dõi". |
| 4 | Không ghi để phạt | **verified** (B + A) | S1 ("not punishment"), S2; S4, S5 (A) | "Phạt" vẫn có chỗ cho hành vi cố ý gây hại [S5 tr. 56, S4]. |
| 5 | Phạt một người → lần sau cả làng giấu | **partially** | B: S1, S2; A: S8 (bổ trợ, quan điểm), S4/S5 (gián tiếp: cần "reporting culture", "non-punitive systems for reporting") | Không có nghiên cứu định lượng đã đọc. Dùng "dễ làm người khác giấu", **không** "chắc chắn giấu". Câu kết nháp là OPINION của series, vế "cả làng giấu" là hình ảnh, không phải số liệu. |
| 6 | Tốn thời gian | **verified** (B) | S1, S2 | |
| 7 | Phải làm cả khi đã hết chuyện | **verified** (diễn đạt lại) | S1 (postmortem sau sự cố; "Postmortems are expected after any significant undesirable event"), S2 ("prompt"), S7 (họp trong vài ngày sau khi sự cố kết thúc) | Nghĩa: viết sau khi đã xử lý xong — khi áp lực giảm, dễ bỏ qua. |
| 8 | ⚠ Không đổ lỗi ≠ không ai chịu trách nhiệm sửa | **verified** (B cho "owner → accountability"; A cho "ranh giới blameless/blameworthy") | S2, S1, S4, S5 | Xem §6. |
| 9 | Văn hoá học từ sự cố | **verified** | S1 ("Postmortem culture"), S4 ("reporting culture", "just culture"), S6 | |

Không khẳng định nào **wrong**. Khẳng định 3 (hạn) **unsupported** → bỏ khỏi phần Engineering.

## 3. Ánh xạ làng → kỹ thuật (đối chiếu outline hàng 59)

| Trong làng | Trong hệ thống | Nguồn | Hạng |
|---|---|---|---|
| Họp sáng hôm sau, ghi biên bản | postmortem / lessons-learned meeting | S1, S2, S3; S6, S7 | B + A |
| "Chuyện gì xảy ra" | impact, timeline, trigger, resolution | S1, S3, S7 ("Exactly what happened, and at what times?") | B + A |
| "Vì sao cách làm của làng để nó xảy ra được" | contributing factors / root causes (hệ thống, quy trình) | S1, S2, S4, S5, S6 (RS.AN-03 R3 "systemic root causes") | B + A |
| "Việc cần sửa có người nhận" | action items với owner, priority, tracking | S2, S3 | B (chỉ) |
| "Không ghi để phạt" | blameless | S1, S2, S4, S5 | B + A |
| "Hạn" | — | — | **không có nguồn** |
| "Họp cả khi đã hết chuyện" | postmortem sau khi giải quyết xong; kịp thời | S1, S2, S7 | B + A |
| Sổ trực (ds29) làm tư liệu cho biên bản | timeline/logs | S3 (mẫu có mục timeline)*; S6 RS.AN-03 R1 ("sequence of events") | A (S6) |

\* S3 trong bản tôi tải có mục *Timeline*; chỉ lấy S6 RS.AN-03 R1 làm nguồn A cho "xác định chuỗi sự kiện".

Quy ước ẩn dụ: "biên bản" ở đây là **tờ giấy ghi sau họp** — không dùng "sổ" (cuốn sổ = database), "hòm thư", "dấu", "mã tóm tắt", "thẻ tre", "số hiệu", "bảng". "Sổ trực" (ds29) đã là logs → được nhắc lại bằng hình khi cần. Tiếng mõ chỉ là tín hiệu chuyển phần Engineering.

## 4. Nhịp "Khác với làng ở chỗ…" — các phương án có nguồn

- **K1 (khuyến nghị): làng họp xong chuyện có thể trôi theo trí nhớ; trong hệ thống, biên bản được viết ra, chia sẻ rộng, và việc sửa được theo dõi đến khi xong.** Gợi ý: "Khác với làng ở chỗ: biên bản được viết ra, chia sẻ rộng, và việc sửa được theo dõi đến khi xong." Nguồn: S6 tr. 4 (A: chia sẻ bài học sớm), S1 ("widest possible audience"; "An unreviewed postmortem might as well never have existed"), S2 (B: "Without a formal tracking process, action items … are often forgotten"; "monitor the closure"). **Phần "chia sẻ" có A (S6); phần "theo dõi đến khi xong" chỉ B.** Lợi: chữa chỗ hình họp làng (nói miệng, một lần) dễ gây hiểu sai là biên bản chỉ là cuộc họp.
- **K2: trong làng, lỗi nằm ở cách làm của người; trong hệ thống, "cách làm" thường nằm trong công cụ/tự động hoá — sửa bằng cách đổi công cụ chứ không nhắc người cẩn thận hơn.** Nguồn: S2 ("trying to change human behavior is less reliable than changing automated systems and processes"). Chỉ B; ngắn nhưng ít liên quan hình quả cân.
- **K3: "người nhận việc sửa" ở làng là một người; ở hệ thống một việc có một chủ (owner) duy nhất nhưng nhiều người cùng làm.** Nguồn: S2 ("It's better to have a single owner and multiple collaborators"). Chỉ B; phụ.
- **K4: biên bản trong hệ thống không chỉ viết khi có người bị ảnh hưởng nặng — có tiêu chí viết định trước (vd. mất dữ liệu, người dùng thấy lỗi quá ngưỡng).** Nguồn: S1 ("define postmortem criteria before an incident occurs"; liệt kê triggers). Chỉ B; để dành nếu cần.

Bible yêu cầu **một** câu (3–5 giây). K1 an toàn nhất vì có một phần nguồn A.

## 5. Đề xuất sửa brief / outline (chỗ nguồn bác hoặc làm yếu cách viết)

1. **[major] Outline hàng 59: "việc cần sửa có người nhận và hạn".** "Hạn" không có nguồn nào đã đọc (xem §2 #3). Đề xuất: ở phần làng, "hạn" là chi tiết truyện (ASSUMPTION) nếu muốn; ở phần Engineering chỉ nói "owner + ưu tiên + theo dõi". (Tôi không sửa outline — ngoài phạm vi.)
2. **[minor] Outline cột nguồn "Google SRE Book ch. 15 (B)".** Đã có thêm A cho nguyên lý (S4, S5, S6) nhưng **không** có A cho "blameless postmortem" như một thực hành phần mềm. Fact-checker quyết.
3. **[minor] "Phạt một người thì lần sau cả làng giấu" (câu kết nháp).** Giữ được như OPINION của series. Không biến thành số liệu hay "luôn luôn".
4. **[minor] Tên "Họp làng không tìm người để phạt".** Đừng để người xem hiểu "không phạt ai bao giờ": nguồn nói phạt có thể phù hợp với hành vi cố ý gây hại [S5 tr. 56]. Nhịp 8 của script có dòng nhỏ về điều này.

## 6. Kiểm các ⚠ của tập 59 (outline hàng 59 + "Ghi chú cho người viết")

- ⚠ **"không đổ lỗi ≠ không ai chịu trách nhiệm"** → [S2] "Declaring official ownership results in accountability, which leads to action"; "All action items have both an owner and a tracking number" (B). [S1] "it should call out where and how services can be improved" (B). [S4] just culture: "where the line should be drawn between blameless and blameworthy actions" (A). [S5 tr. 56] "a punitive response may be appropriate in some cases (e.g., deliberate malfeasance)" (A). → Cách diễn đạt an toàn: "không đổ lỗi cho người, nhưng mỗi việc sửa có người nhận". **Đừng** nói "không ai phải chịu trách nhiệm" hay "không bao giờ phạt".
- ⚠ **"tìm thêm nguồn A"** → xem đầu file và `sources.md`: A có cho nguyên lý, không có cho cụm "blameless postmortem". Ghi rõ để fact-checker quyết.
- Mục "Ghi chú cho người viết": tập 59 chỉ có ⚠ trên (dòng "59 (không đổ lỗi ≠ không ai chịu trách nhiệm)").

## 7. Ví dụ thực tế (cho mở đầu / câu đối chiếu)

- Mở đầu theo outline là chuyện làng: anh thợ đổi quả cân bị trách → lần sau ai cũng giấu lỗi — `ASSUMPTION`, hư cấu.
- **Ví dụ thật có nguồn (nếu cần câu đối chiếu):** S2 có case study công khai "All Satellite Machines Sent to Diskerase" (sự cố ở Google đã đổi tên người, giấu số liệu) và cặp bản "tệ" / bản "tốt" cho thấy: bản tệ có câu "dylanfour@ is held solely responsible", dùng từ như "careless ignorance"; bản tốt "No individual or team is blamed", "Focuses on 'what' went wrong, not 'who'". Không dùng trong script vì brief để ngoài phạm vi tên hãng và vì series dạy khái niệm (bible §7.6). Có thể dùng nếu chủ series muốn.
- Ví dụ A về cái giá của việc đổ lỗi (y khoa): S5 tr. 49 ("Blaming an individual does not change these factors and the same error is likely to recur").

## 8. Hiểu lầm phổ biến & sắc thái

- **"Blameless = không ai chịu trách nhiệm"** → sai [S2, S1, S4, S5] (xem §6).
- **"Blameless = không nhắc ai đã làm gì"** → sai. Biên bản vẫn nêu hành động dẫn đến sự cố; chỉ không buộc tội và giả định thiện chí [S1: "the postmortem format clearly identifies the actions that led to the incident"].
- **"Không phạt bao giờ"** → sai; hành vi cố ý gây hại có thể xử khác [S5 tr. 56, S4, S8 (reckless actions)].
- **"Tìm một nguyên nhân gốc duy nhất"** → nguồn dùng "root cause(s)" [S1], "multiple contributing factors" [S5], "systemic root causes" [S6]. Đừng nói "tìm nguyên nhân gốc" như một chỉ.
- **"Nhìn lại thì thấy rõ ai sai"** → hindsight bias: "makes it easy to arrive at a simple solution or to blame an individual, but difficult to determine what really went wrong" [S5 tr. 53]. (Có thể làm câu bổ trợ nếu cần; không bắt buộc.)
- **"Blameless làm hệ thống tin cậy hơn" (kết quả)** → chỉ là **tự báo cáo** của Google [S2 "Our experience shows…", S1 "Google weathers fewer outages"], không đo lường độc lập → không nêu như sự thật chung.
- **"Postmortem cho mọi sự cố"** → nguồn nói cho sự cố đáng kể theo tiêu chí định trước [S1]; sự cố nhỏ chỉ cần phân tích hạn chế [S7: "Small incidents need limited post-incident analysis"]. "Phải làm cả khi hết chuyện" ≠ "phải làm cho mọi chuyện".
- **"Viết biên bản là xong"** → biên bản không có hành động theo sau không khác gì không có [S2]; action item không theo dõi thì dễ quên [S2].
- **"Làm càng chi tiết càng tốt"** → S2 nhấn "Conciseness" và độ sâu vừa phải; không cần đưa vào.
- **Bối cảnh ngành:** S4/S5 từ y khoa; S1 nói blameless "originated in the healthcare and avionics industries". Nếu nêu nguồn gốc trên video: nêu "ngành y và hàng không" (S1), không nói "Google phát minh".
- **NIST SP 800-61r2** đã rút (2025-04-03); khi nói "hiện hành" chỉ dùng r3 [S6].

## 9. Code

Brief không có code trên màn hình. Không viết code; `research/code/README.md` ghi rõ điều này.

## Không tìm được nguồn (phải bỏ khỏi script)

- Nguồn A dùng đúng cụm "blameless postmortem" (NIST r2/r3 không dùng; EUR-Lex và blog Etsy không đọc được).
- "Hạn" (deadline) cho action item.
- Số liệu định lượng: tỉ lệ sự cố giảm nhờ blameless; tỉ lệ tổ chức có postmortem; "bao nhiêu % người giấu lỗi khi bị đổ lỗi".
- Kết quả "blameless → hệ thống tin cậy hơn" như sự thật độc lập (chỉ có lời tự báo cáo của Google).
- Nguồn gốc cụm từ "blameless postmortem" (ai đặt, năm nào) — không khẳng định.
- "Psychological safety" như khái niệm có thang đo — chưa đọc nguồn gốc.
- Tên sản phẩm/công ty cụ thể: không đưa lên video.
