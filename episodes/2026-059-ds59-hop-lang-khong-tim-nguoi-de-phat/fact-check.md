# Fact-check — 2026-059-ds59-hop-lang-khong-tim-nguoi-de-phat

- **Lưu ý 2026-11-03:** script đã đổi sang v1.2 (concept xóm). **Đã fact-check lại ở Vòng 3 (2026-11-11): passed.** Các trích dẫn số dân ở vòng 1 giữ làm lịch sử.
- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-11-01
- **Kết quả vòng 1:** passed (0 blocker · 0 major · 7 minor) · **Kết quả vòng 2 (script v1.1): passed** (0 blocker · 0 major · 2 minor mới G1–G2, xem cuối file)

## Phương pháp (mình tự mở lại nguồn, không dựa vào tóm tắt của researcher)

Tải về thư mục tạm ngoài repo (`/private/var/folders/.../opencode/fc59/`), bóc HTML thành văn bản, chuẩn hoá dấu nháy, rồi tìm từng câu trích bằng chuỗi con.

- **S1** (Google SRE Book ch. 15): có nguyên văn, mỗi câu khớp đúng 1 lần. Gồm định nghĩa postmortem, "not punishment", "inherent cost in terms of time or effort", "without indicting any individual or team", "assumes that everyone … good intentions … information they had", "people will not bring issues to light for fear of punishment", "originated in the healthcare and avionics industries", "widest possible audience", "clearly identifies the actions that led to the incident", "define postmortem criteria before an incident", "contributing causes". Chữ **"deadline" và "due date" không có** trong S1. Khớp ghi chú của researcher.
- **S2** (SRE Workbook ch. 10): có nguyên văn "Declaring official ownership results in accountability, which leads to action", "Without a formal tracking process, action items … are often forgotten", "cover up facts critical to understanding and preventing recurrence", "monitor the closure of action items", "Quality postmortems take time to write", "Focuses on 'what' went wrong, not 'who'", "The more people that can learn…". Lưu ý nhỏ: "Ownership:" và "Prioritization:" trong `sources.md` thật ra là tiêu đề đứng riêng, không có dấu hai chấm. Nội dung câu đúng. Chữ "deadline" và "due date" **không có** trong S2.
- **S3** (SRE Book, ví dụ postmortem): đúng cấu trúc Impact, Root Causes, Trigger, Detection, Action Items với cột Type/Owner/Bug và trạng thái DONE/TODO. Sự cố trong mẫu là hư cấu.
- **S4** (Reason, BMJ 2000;320:768–770, PMC1117770): có nguyên văn "the important issue is not who blundered, but how and why the defences failed", "The same set of circumstances can provoke similar errors, regardless of the people involved", "establishing a reporting culture", "where the line should be drawn between blameless and blameworthy actions". Bài là bài trong tạp chí BMJ, nguồn gốc của "person vs system approach". Bối cảnh y khoa, có nhắc hàng không.
- **S5** (IOM, *To Err Is Human*), tải ch. 3 và Executive Summary từ NAP. **Câu trích researcher đã đánh dấu (tr. 49):**
  - Bản web NAP in thật sự bị xáo thứ tự: "The common initial reaction **when is to find and blame an error occurs someone**." Researcher đã sắp lại đúng ngữ pháp, phần còn lại nguyên văn.
  - Mình đối chiếu thêm với bản gốc qua 4 tài liệu độc lập trích lại (Yale J. Reg. 2001, luận án JHU ghi rõ "p. 49", trích dẫn trên govinfo/Columbia). Cả bốn đều ghi "The common initial reaction when an error occurs is to find and blame someone. However, even apparently single events or errors are due most often to the convergence of multiple contributing factors. Blaming an individual does not change these factors and the same error is likely to recur."
  - Kết luận: **câu đã sắp lại là đúng nguyên văn gốc**. Số trang 49 đúng (marker "Page 49" trong NAP). Một lệch nhỏ: bản gốc ghi "needs to be made safer"; bản trích ở blog Columbia ghi "needs to be safer", đây là lỗi của bên thứ ba.
  - Các câu khác cũng có: tr. 53 "hindsight bias makes it easy…" và "not the same as assigning blame"; **tr. 56** "Although a punitive response may be appropriate in some cases (e.g., deliberate malfeasance), it is not an effective way to prevent recurrence" (marker Page 56); Executive Summary **tr. 14** "implement non-punitive systems for reporting and analyzing errors" (Recommendation 8.1, marker Page 14).
- **S6** (NIST SP 800-61r3, PDF chính thức), **câu trích researcher đã đánh dấu (§1, tr. 2–3):**
  - Chạy `pdftotext` theo từng trang: câu "Lessons learned from incident response activities and root cause analysis help improve cybersecurity risk management and governance efforts and ensure … detect, respond to, and recover from future incidents" bắt đầu ở **trang in 2** (PDF p10, dòng cuối trang) và kết thúc ở **trang in 3** (PDF p11). Khớp ghi chú "bắt đầu ở tr. 2, kết thúc ở tr. 3". **Verified.**
  - "The lessons learned during incident response should often be shared as soon as they are identified, not delayed until after recovery concludes" nằm ở trang in 4, §2.1. Đúng.
  - "…analyzed, prioritized, and used to inform all of the Functions" ở trang in 5. Đúng.
  - ID.IM-03 N3 (tr. 19–20) "Improvements are often identified when creating follow-up reports for incidents or holding 'lessons learned' meetings … Such a meeting can help identify and prioritize potential improvements" có nguyên văn. RS.AN-03 R3 "underlying or systemic root causes" có.
  - Grep toàn văn: **"blameless" và "blame" đều 0 kết quả**. Khớp researcher: NIST r3 không dùng chữ này.
  - Trang CSRC xác nhận r3 (tháng 4/2025) thay thế r2 (08/2012).
- **S8** (Kumah 2025, PMC12405316): có "fear of punishment or blame often discourages …" và "distinguishes between human mistakes, at-risk behaviors, and reckless actions", và bài tự ghi "non-systematic". Script không dẫn S8 ở nhãn nào, nên chỉ là bổ trợ. Đúng.
- **Nguồn mình tự thêm để kiểm chéo (không có trong `sources.md`):**
  - *Atlassian Incident Management Handbook* (mình mở trang atlassian.com/incident-management/handbook/postmortems): "We practice blameless postmortems", "We assume good intentions … never blame people for faults", "why did the system allow them to do this", chuỗi "Who will take the actions and **by when**?", "Priority Action" có SLO 4 hoặc 8 tuần. Đây là nguồn hạng B **độc lập với Google**, củng cố cho thuật ngữ và thực hành, và **có nói tới hạn** (xem mục "Ghi chú cho researcher").
  - ICAO Annex 13 §3.1 ("It is not the purpose of this activity to apportion blame or liability"): mình chỉ thấy câu này được trích trong các tài liệu hosting trên icao.int, ECAC và SKYbrary qua tìm kiếm. **Chưa mở bản Annex gốc** (không tải được). Không ghi vào verdict, chỉ là gợi ý.
- **Độ dài:** chạy đúng lệnh bible §6 trong thư mục tập, locale mặc định: `awk -F'|' '/^\| [0-9]/{print $4}' script.vi.md | wc -w` → **322**, khớp header, dưới trần ≤ 330. Lưu ý: cùng lệnh nếu chạy với `LC_ALL=C` ra 307; cả hai đều dưới trần. Bảng có 13 nhịp. Ước lượng ~88s ở 220 âm tiết/phút (bảng dựng ghi 81s + outro ~3s), nằm trong brief 70–90s. QA sẽ bấm giờ thật.
- **Liên tục series:** đối chiếu ds58 (tập kề trước, script v1), ds60 (tập kề sau), ds53, ds57, `cast.md`. (Số dân đã bỏ 2026-11-03 ở ds57–60.) Trong `season-2.md` §3, chương IV nằm trong khoảng 17.000–20.000.

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Cả làng chỉ vào anh thợ. Chưa ai hỏi: vì sao chuyện này xảy ra được?" · on-screen "Cả làng chỉ một người · chưa ai hỏi 'vì sao'" | Hook (nhịp 1) | ASSUMPTION | — | Nhịp 3–5 chứng minh hook. Không hứa "không bao giờ có lỗi". Hình **không khớp** teaser ds58: ds58 nhịp 12 vẽ **bác Thiết** (thợ rèn trung niên) cúi đầu, còn ds59 vẽ "anh thợ trẻ, không phải nhân vật có sẵn". | minor (F1) | Xem F1 |
| 2 | [bản cũ, đã đổi 2026-11-03] "Thị trấn Đình Sinh năm ấy có mười chín nghìn người." · cartouche "19.000 người" → nay: "Làng giờ có năm xóm." (không số dân) | Nhịp 2 | ASSUMPTION | season-2 §3 | Khớp mốc chương IV (17–20 nghìn), khớp ds57 và ds58 (19.000), không đi lùi so với ds60 (20.000). | — | — |
| 3 | "Họp để tìm người có lỗi. Anh thợ đổi quả cân bị trách trước cả làng. Anh nhận lỗi, chịu phạt. Cả làng hả giận." | Nhịp 3 | ASSUMPTION | — | Truyện hư cấu, đúng ý outline hàng 59. Không vẽ đánh đập (cây gậy tre chỉ là biểu tượng). Visual có chữ "dấu phạt" (xem F4). | minor (F1, F4) | Xem F1, F4 |
| 4 | "Tháng sau, một người khác thấy lệ cân sai. Anh lặng lẽ sửa, không nói ai. Rồi ai cũng giấu." | Nhịp 4 | ASSUMPTION | — | Truyện hư cấu, đúng outline. "Ai cũng giấu" là chuyện làng, phần FACT ở nhịp 8 đã hạ xuống "dễ giấu". Không có con số. | — | — |
| 5 | "Cụ Bá đổi cách họp. Hỏi: chuyện gì xảy ra, và vì sao cách làm của làng để nó xảy ra được. Mỗi việc sửa có một người nhận và hạn. Cụ nhớ nhắc. Không ghi để phạt. Giá: tốn một buổi, họp cả khi chuyện đã yên." | Nhịp 5 | ASSUMPTION | outline hàng 59 | Truyện, "hạn" là chi tiết truyện (đồng hồ cát theo ds46/ds51, không số). Phần Engineering không nói "hạn" nên không có khẳng định kỹ thuật nào thiếu nguồn. Cái giá được nêu ngay trong truyện (bible §7.3). | — | — |
| 6 | "Trong hệ thống, đây là **blameless postmortem**: biên bản sau sự cố, không buộc tội người nào." | Nhịp 6 | FACT | S1, S2 (B); nguyên lý S4, S5 (A) | **verified** (B) cho thuật ngữ. S1: "without indicting any individual or team". Lời đọc không nêu nguồn gốc cụm từ và không gán cho NIST hay Reason. **Quyết định hạng nguồn:** xem mục riêng bên dưới. | — | — |
| 7 | On-screen: `impact` · `contributing factors` · `action items` | Nhịp 6 | FACT | S1, S2, S3 | **verified.** `impact` (S1, S3); `contributing factors` (S3 và S2, S1 dùng "contributing causes"); `action items` (S2, S3). Đây là tên mục thường gặp của biên bản, không nói là bắt buộc. | — | — |
| 8 | "Biên bản ghi tác động, các yếu tố góp phần, và việc cần sửa. Hỏi vì sao hệ thống để lỗi xảy ra được, không hỏi ai gây ra." | Nhịp 7 | FACT | S1, S2, S4, S5 | **verified.** Diễn đạt lại S4 ("not who blundered, but how and why the defences failed") và S2 ("what", not "who"). "Ghi tác động, yếu tố góp phần, việc cần sửa" là tập con của định nghĩa S1 (S1 còn có việc đã làm để xử lý), không nói "chỉ ghi". Có một chỗ sắc thái (F5). | minor (F5) | Xem F5 |
| 9 | Dòng nhỏ: "giả định mọi người có thiện chí, làm đúng với thông tin họ có" | Nhịp 7 | FACT | S1 | **verified** (nguyên văn S1). | — | — |
| 10 | "Vì sao? Đổ lỗi dễ làm người ta giấu vấn đề." · "Đổ lỗi → dễ giấu vấn đề" | Nhịp 8 | FACT | S1, S2 (B); S4, S5 tr. 14, S8 (A, gián tiếp) | **verified** với chữ **"dễ"**. S1 "people will not bring issues to light for fear of punishment", S2 "may be motivated to cover up facts". Không có số liệu, không tuyệt đối hoá. Phần A chỉ gián tiếp (S4 "reporting culture", S5 Rec 8.1 "non-punitive systems for reporting"). Đúng như researcher ghi: partially cho A, đủ B. | — | — |
| 11 | "Mà đổi một người thì cách làm vẫn y nguyên, lỗi dễ lặp lại." | Nhịp 8 | FACT | S5 tr. 49 (A); S4 (A); S1, S2 (B) | **verified.** S5 tr. 49 "Blaming an individual does not change these factors and the same error is likely to recur" (đã đối chiếu bản gốc, xem phần phương pháp). "Đổi một người" diễn đạt S4 "regardless of the people involved". Có "dễ", không "chắc". Nguồn A là y khoa, lời đọc không nêu ngành nên không gán sai (xem F7). | — | — |
| 12 | "Mỗi việc sửa có một chủ, có ưu tiên, và được theo dõi đến khi xong." · `owner` + `priority` + theo dõi đến khi xong | Nhịp 9 | FACT | S2, S3 (B) | **verified** (chỉ B). S2 "All action items have both an owner and a tracking number" / "assigned a priority level" / "monitor the closure". "Ưu tiên" còn có A gián tiếp: S6 ID.IM-03 N3 "identify and prioritize potential improvements". "Chủ" và "theo dõi đến khi xong" không có A. | — | — |
| 13 | "Nhưng không đổ lỗi không có nghĩa là không ai chịu trách nhiệm." · "Không đổ lỗi ≠ không ai chịu trách nhiệm" | Nhịp 9 (⚠ 59) | FACT | S2 (B); S4 (A) | **verified** về ý (S2 "Declaring official ownership results in accountability, which leads to action"). Lời đọc thiếu một chữ so với ⚠ của outline: "không ai chịu trách nhiệm **sửa**". Nhịp sau đã làm rõ ("mỗi việc sửa có một chủ") nên không sai. | minor (F2) | Xem F2 |
| 14 | Dòng nhỏ: "cố ý gây hại: chuyện khác / xử khác" | Nhịp 9 | FACT | S5 tr. 56, S4 (A) | **verified.** S5: "a punitive response may be appropriate in some cases (e.g., deliberate malfeasance)". S4: "where the line should be drawn between blameless and blameworthy actions". Không nói "không bao giờ phạt". Hình ghi rõ không vẽ cảnh phạt. | — | — |
| 15 | "Cái giá: tốn thời gian, và phải viết cả khi sự cố đã yên." | Nhịp 10 | FACT | S1, S2 (B) | **verified.** S1 "inherent cost in terms of time or effort"; S2 "Quality postmortems take time to write". "Viết cả khi đã yên" = viết sau khi xử lý xong (S2 "prompt postmortem"; S1 sau sự cố). Không nói "mọi sự cố đều phải có biên bản" (S1: theo tiêu chí định trước). | — | — |
| 16 | "Khác với làng ở chỗ: không nhờ trí nhớ ai. Biên bản được ghi lại, chia sẻ rộng, và việc sửa được theo dõi đến khi xong." | Nhịp 11 (K1) | FACT | S6, S1, S2 | **partially** về nhãn. "Theo dõi đến khi xong" (S2, B) và "chia sẻ rộng" (S1 "widest possible audience", S2 "as widely as possible", B) có nguồn. **S6 chỉ nói bài học nên được chia sẻ sớm**, không nói "rộng", nên nhãn `[S6]` cho "chia sẻ" đỡ không đúng chỗ. Câu nói như thực hành chung ("trong hệ thống"). | minor (F3, F6) | Xem F3, F6 |
| 17 | "Phạt một người thì lần sau cả làng giấu. Sửa cách làm thì lần sau cả làng kể." | Câu kết nhịp 12 | OPINION | (S1, S2, S4) | Đúng nguyên văn outline. Đã gắn nhãn OPINION. Đúng về kỹ thuật ở mức khuynh hướng; vế "dễ giấu" là FACT ở nhịp 8, nhịp 9 đã nêu "cố ý gây hại: chuyện khác" nên câu kết không thành "không bao giờ phạt". | — | — |
| 18 | "Nhưng rồi… chờ có chuyện mới học thì đắt. Sao không tự tạo chuyện nhỏ?" · "Tập sau: Cố tình đóng cây cầu một khắc" | Teaser nhịp 13 | ASSUMPTION | outline hàng 59/60 | Khớp nguyên văn cột "Mầm tập sau" hàng 59 và tên tập hàng 60. Hình cây cầu sang xóm Chài, cụ Bá đầu cầu, chưa vẽ cảnh đóng cầu. Khớp ds60 nhịp 1–3 (cầu sang xóm Chài, "đợi cầu tự gãy mới biết thì đắt"). ⚠ của ds60 để ds60 kiểm. | — | — |
| 19 | Outro "Follow kênh và ấn thích để không bỏ lỡ video mới!" | Đuôi tập | — | outro.vi.txt | Đúng nguyên văn, không tính vào âm tiết (bible §5). | — | — |

## Quyết định về hạng nguồn (điểm researcher để lại)

1. **Cụm "blameless postmortem" và thực hành owner/priority/tracking chỉ có hạng B (S1–S3): chấp nhận.**
   - Theo `docs/07`, hạng B dùng được cho "kiến trúc, case study, best practice". Google SRE Book và Workbook là sách kinh điển công bố về chính cách làm của Google, đúng loại B.
   - Mình tự tìm một nguồn B **độc lập** thứ hai: Atlassian Incident Management Handbook ("We practice blameless postmortems", "assume good intentions"). Nên thuật ngữ và thực hành không chỉ là một công ty.
   - Mình cũng không tìm được nguồn A dùng đúng cụm: NIST r3 có 0 lần "blame", r2 theo ghi chú của researcher cũng không dùng.
   - Con số và sự cố là loại bắt buộc A hoặc B, nhưng script không có con số hay sự cố thật nào, nên không vướng điểm này.
2. **S5 (IOM, *To Err Is Human*) xếp hạng A: xác nhận.**
   - Đây là báo cáo đồng thuận của National Academies/IOM, nguồn gốc của các kết luận được trích, có quy trình rà soát chính thức (front matter "Reviewers … procedures approved by the National Research Council's Report Review Committee").
   - Đúng loại "nguồn gốc / báo cáo chính thức". Giới hạn: chỉ dùng cho **nguyên lý văn hoá** (đổ lỗi cá nhân, hình phạt, hệ thống báo cáo), không cho thuật ngữ phần mềm.
3. **S4 (Reason, BMJ 2000) xếp hạng A: xác nhận** là bài trong tạp chí BMJ, nguồn gốc của "person approach vs system approach". Mình không dựa vào nhãn "peer-reviewed" (trang PMC không ghi), vì bài đủ tư cách A với tư cách nguồn gốc của mô hình.
4. **S6 (NIST SP 800-61r3) hạng A:** đúng cho "họp rút kinh nghiệm / báo cáo theo dõi sự cố để tìm cải tiến, rồi ưu tiên cải tiến". **Không** được dùng cho "blameless". Script chưa gán sai.
5. **Đạt `season-2.md` §2.1 có điều kiện.** Có A cho nguyên lý (S4, S5), cho "họp rút kinh nghiệm" và "ưu tiên cải tiến" (S6) và cho "cố ý gây hại là chuyện khác" (S5). Không có A cho "chủ" và "theo dõi đến khi xong". Chấp nhận vì: (a) không tồn tại nguồn A tương ứng (đã tìm); (b) nhãn "(hạng B)" đã hiện đúng ở nhịp 6, 9, 10, 11; (c) outline đã dặn "không hạ chuẩn ngầm, ghi rõ để fact-checker quyết". Điều kiện:
   - Lời đọc và chữ trên màn hình **không** nói "theo NIST" hay "theo Reason/IOM" cho cụm "blameless postmortem" hoặc cho chủ/theo dõi (hiện đúng).
   - Mô tả video giữ **≥ 1 link hạng A** (S6 hoặc S4) kèm 1 link B (S1), ghi rõ S4/S5 là y khoa, và NIST r3 không dùng chữ "blameless" (xem F7).
   - Không nêu kết quả "blameless → hệ thống tin cậy hơn" (chỉ là tự báo cáo của Google). Script đã không nêu.

## Danh sách lỗi và đề xuất sửa

| # | Mức độ | Nhịp | Vấn đề | Đề xuất sửa (scriptwriter quyết câu chữ) |
|---|---|---|---|---|
| F1 | minor (liên tục) | Header, 1, 3 | Header và ghi chú nói visual "nối đúng hình teaser ds58". Thực tế ds58 nhịp 12 vẽ **bác Thiết** (thợ rèn trung niên, `bacThiet`) là người bị cả làng nhìn, còn ds59 vẽ "anh thợ trẻ, không phải nhân vật có sẵn" và VO nói "anh thợ" (bác Thiết là "bác" trong cast). Ghi chú cuối script đã đoán trước ("nếu ds58 vẽ người khác, đổi visual") nhưng ds58 hiện đã vẽ bác Thiết. | Chọn một: (a) ds59 đổi visual nhịp 1, 3 sang bác Thiết, VO/on-screen "anh thợ" → "bác thợ" (hoặc "bác Thiết"), số âm tiết không đổi đáng kể; hoặc (b) nhờ scriptwriter ds58 đổi người ở teaser. Bản thân nhịp 4 ("một người khác … Anh lặng lẽ sửa") vẫn đúng. Cần quyết trước storyboard để hai tập khớp nhau. |
| F2 | minor (⚠ 59) | 9 | Lời đọc và chữ trên màn hình: "không ai chịu trách nhiệm" không nói rõ trách nhiệm gì. ⚠ của outline là "không ai chịu trách nhiệm **sửa**". Người xem có thể hiểu thành "không ai chịu trách nhiệm về lỗi". Câu sau ("mỗi việc sửa có một chủ") làm rõ, nên chưa sai. | Đổi thành "không có nghĩa là không ai chịu trách nhiệm **sửa**" (thêm một chữ, on-screen: "Không đổ lỗi ≠ không ai chịu trách nhiệm **sửa**"). |
| F3 | minor (nhãn nguồn) | 11 | Nhãn `[S6][S1][S2] (phần "theo dõi" hạng B)` ngụ ý "ghi lại, chia sẻ rộng" đã có A. S6 tr. 4 chỉ nói bài học nên được chia sẻ **sớm**. "Chia sẻ rộng" chỉ có B (S1, S2). Ghi chú K1 của researcher ("phần chia sẻ có A (S6)") nói quá. | Nhãn: `FACT [S1][S2] (hạng B: "chia sẻ rộng", "theo dõi"); "ghi lại" gián tiếp [S6]`. Cập nhật câu tương ứng trong ghi chú cho fact-checker của script. |
| F4 | minor (quy ước ẩn dụ) | 3, 11 (visual) | (a) Nhịp 3 "cây gậy tre làm **dấu** phạt": "dấu" chỉ dành cho chữ ký số. Không lên lời, chỉ ở mô tả hình. (b) Nhịp 11 "kho chung": "kho lương" = database/nguồn sự thật (bible §4). Dùng "kho chung" cho chỗ lưu biên bản dễ gợi ý niệm database. | (a) "làm hiệu phạt" hoặc "đặt trước mặt anh như lời phạt". (b) "chồng biên bản xếp trên giá/sạp ở sân đình mà nhiều người mở đọc được". Số âm tiết không đổi (cả hai là mô tả hình). |
| F5 | minor (sắc thái) | 7 | "Không hỏi ai gây ra" có thể bị hiểu là biên bản không ghi ai đã làm gì. S1 nói rõ ngược lại: "the postmortem format clearly identifies the actions that led to the incident" và blameless là cách diễn giải (thiện chí, thông tin họ có). Researcher đã tránh nói "blameless = không nêu hành động", nhưng hình và chữ chưa chặn hiểu lầm này. | Thêm vào dòng nhỏ ở nhịp 7: "vẫn ghi rõ việc đã làm, không gắn tên lỗi". Chỉ chữ trên màn hình, không thêm lời đọc. |
| F6 | minor (tuyệt đối hoá) | 11 | "Trong hệ thống: … chia sẻ rộng, theo dõi đến khi xong" nghe như thực hành chung của mọi tổ chức. Nguồn là Google (S1, S2) cộng Atlassian (mình tự mở): đây là thực hành tốt được nhiều nơi áp dụng, chưa có nguồn nói mọi nơi đều làm. | Giữ ý, hạ giọng: "Ở nơi làm tốt, biên bản được ghi lại, chia sẻ rộng, và việc sửa được theo dõi đến khi xong." Nhãn đã có "(hạng B)". Hoặc chỉ cần giữ nguyên VO nếu scriptwriter thấy quá dài, vì phần "mọi tổ chức" chưa được nói ra. |
| F7 | minor (publisher-prep) | Mô tả video | `season-2.md` §2.2 yêu cầu ≥ 1 link A trong caption. Nguồn A của tập là y khoa (S4, S5) hoặc NIST (S6, không có chữ "blameless"). Nếu mô tả viết như "nguồn: NIST, Reason, Google" mà không giải thích ngành thì người xem hiểu sai độ phủ của nguồn A. | Mô tả: link S6 (A, "họp rút kinh nghiệm sau sự cố"), S4 (A, ghi "nguyên lý văn hoá, ngành y"), S1 (B, thuật ngữ "blameless postmortem"). Caption bị cắt thì giữ tối thiểu S6 (hoặc S4) + S1. Không viết "NIST định nghĩa blameless postmortem". |

## Kiểm từng ⚠ (season-2 §2.5)

| ⚠ / yêu cầu | Ở đâu trong script | Kết quả |
|---|---|---|
| ⚠ 59: không đổ lỗi ≠ không ai chịu trách nhiệm sửa | Nhịp 9 (VO, on-screen, dòng nhỏ), nhịp 5, 10, 11 | **Đạt** (có F2: thêm chữ "sửa" cho khớp ⚠). Có chủ việc sửa (S2), có theo dõi, có dòng nhỏ "cố ý gây hại: chuyện khác" (S5 tr. 56 A). Không nói "không bao giờ phạt". |
| Outline 59: "tìm thêm nguồn A" | `sources.md`, nhịp 6, 7, 8, 9 | **Đạt có điều kiện** (xem mục "Quyết định về hạng nguồn"). A cho nguyên lý, họp rút kinh nghiệm, ưu tiên cải tiến, cố ý gây hại. B cho thuật ngữ, chủ, theo dõi. Nhãn B hiện đúng ở nhịp 6, 9, 10, 11. |
| Outline 59: "việc cần sửa có người nhận **và hạn**" | Nhịp 5 (truyện), nhịp 9 (engineering) | **Đạt.** "Hạn" chỉ ở truyện (ASSUMPTION), phần Engineering không nói "hạn". Researcher kết luận không nguồn nào nói "hạn". Mình đối chiếu lại S1/S2: đúng, không có "deadline/due date". Atlassian (B, nguồn mình mở thêm) có nói "by when" và SLO 4–8 tuần cho priority actions, nên có thể bổ sung nếu người giữ outline muốn (xem "Ghi chú cho researcher"). |
| Outline 59: tốn thời gian, phải làm cả khi đã hết chuyện | Nhịp 5 (truyện), nhịp 10 | **Đạt.** S1, S2 (B). |
| Outline 59: không ghi để phạt; phạt thì lần sau giấu | Nhịp 5, 8, 12 | **Đạt.** Phần FACT dùng "dễ giấu", câu kết gắn nhãn OPINION. |
| Brief: không con số tỉ lệ, không tên hãng/sự cố thật | Toàn tập | **Đạt.** Không có Google/Atlassian/NIST trên màn hình hay lời đọc. Không có con số ngoài mốc dân số. Case study Google (S2) không dùng. |
| Brief: "blameless → hệ thống tin cậy hơn" không nêu như sự thật chung | Toàn tập | **Đạt.** Không có. |
| Quy ước ẩn dụ ("dấu" = chữ ký số; "mã tóm tắt"; "bảng"; "hòm thư"; "thẻ tre"; "số hiệu"; "kho" = DB; tiếng mõ chỉ chuyển sang Engineering; "biên bản" = tờ giấy) | Toàn tập | **Đạt ở lời đọc và on-screen.** Tiếng mõ chỉ ở nhịp 6. "Biên bản" là tờ giấy ở cột đình. Hình đồng hồ cát = hạn của làng (theo ds46/ds51). Có hai chỗ ở mô tả hình: F4 ("dấu phạt", "kho chung"). |

## Tiêu chuẩn mùa 2 (season-2 §2)

- **§2.1 Nguồn A cho từng giải pháp:** xem mục "Quyết định về hạng nguồn". **Đạt có điều kiện**, đã tự mở lại tất cả nguồn S1–S6, S8.
- **§2.2 Link nguồn trong mô tả:** F7.
- **§2.4 Độ dài:** 322 ≤ 330. **Đạt.** Header đã ghi kết quả lệnh.
- **§2.5 ⚠:** đã kiểm từng mục ở bảng trên.

## Liên tục series

- **ds58 → ds59:** đêm giao trễ, trống đã ngừng (ds58 nhịp 1–2 có trống dồn). Teaser ds58 nhịp 12 "Sáng hôm sau, cả làng họp để tìm xem ai có lỗi" khớp nội dung hook ds59. Hình người bị chỉ: ds58 là bác Thiết, ds59 là "anh thợ trẻ" (F1).
- **ds53 → ds59:** quả cân mới từ ds53, nhắc đúng bằng hình. Câu "lệ cũ không ai kiểm" khớp bài học ds53 (thử ở một quầy trước).
- **ds59 → ds60:** teaser khớp outline hàng 59/60; ds60 nhịp 1–3 mở đúng bằng cây cầu sang xóm Chài, cụ Bá, "đợi cầu tự gãy mới biết thì đắt".
- **ds46/ds51:** đồng hồ cát = hạn trong thời gian của làng, đúng.

## Code

- Không có code trên màn hình. `research/code/README.md` ghi rõ điều này. Không có gì để chạy lại. Các thuật ngữ trên màn hình là tên khái niệm chuẩn (`impact`, `contributing factors`, `action items`, `owner`, `priority`).

## Hook & tiêu đề

- Hook #1 được nhịp 3–5 chứng minh (cả làng chỉ một người, sau đó ai cũng giấu, rồi đổi cách họp). Tiêu đề "Họp làng không tìm người để phạt" được nhịp 5 chứng minh. Tiêu đề không hứa "không bao giờ phạt"; nhịp 9 nêu rõ ngoại lệ cố ý gây hại. Không clickbait.

## Bảo mật, PII, ẩn danh

- [x] Không có thông tin nhạy cảm hay PII. Truyện hư cấu, anh thợ là dân làng. Không tên người thật, hãng, hay sự cố thật.
- [x] Checklist ẩn danh: không áp dụng (không có EXPERIENCE).
- [x] Checklist bảo mật: không phải nội dung an ninh mạng. Không có exploit, payload hay CVE. Hình phạt chỉ là biểu tượng (cây gậy tre), không vẽ đánh đập.

## Ghi chú cho researcher / người giữ outline (không đếm lỗi, không chặn gate)

1. **"Hạn" có nguồn B.** Researcher kết luận "không nguồn nào nói hạn" là đúng với S1–S3, nhưng *Atlassian Incident Management Handbook* (B) viết "Who will take the actions and by when?" và có SLO 4 hoặc 8 tuần cho priority actions. Nếu người giữ outline muốn giữ chữ "hạn" ở phần khái niệm, có thể bổ sung nguồn này (đã mở, ngày 2026-11-01). Không bắt buộc cho ds59.
2. **Nguồn A tiềm năng cho nguyên lý**: ICAO Annex 13 §3.1 ("not the purpose of this activity to apportion blame or liability"), mình chỉ thấy câu này trích lại, chưa mở bản gốc. Nếu researcher mở và xác minh được thì có thêm một nguồn A ngoài y khoa cho "điều tra sự cố không để quy lỗi" (ngành hàng không, S1 cũng nhắc hàng không).
3. Hai nguồn đang ghi trong `sources.md` không dùng trong script: S7 (NIST r2, đã rút) và S8 (bổ trợ). Không cần gỡ; chỉ đừng dẫn S7 như hiện hành.

## Tổng kết

- Blocker: 0 · Major: 0 · Minor: 7 (F1–F7)
- **Verdict: passed.** Mọi khẳng định FACT đều có nguồn đã mở và khớp nguyên văn (kể cả hai câu trích researcher đánh dấu: IOM tr. 49 xáo thứ tự ở bản web nhưng câu đã sắp lại đúng bản gốc; NIST 800-61r3 §1 bắt đầu ở tr. 2 và kết thúc ở tr. 3). Hạng nguồn đã quyết: "blameless postmortem" và chủ/ưu tiên/theo dõi ở hạng B được chấp nhận có điều kiện, nguyên lý văn hoá ở hạng A (y khoa, không gán cho phần mềm), nhãn "(hạng B)" giữ nguyên. Nên sửa trước khi vào storyboard: **F1** (hình/VO "anh thợ" với bác Thiết của ds58) và **F2** (thêm chữ "sửa"); F3, F4, F5, F6 sửa vài chữ hoặc nhãn; F7 làm ở publisher-prep.


---

# Vòng 2 — kiểm lại script v1.1

- **Script đã kiểm:** script.vi.md (v1.1) · **Người kiểm:** fact-checker (độc lập) · **Ngày:** 2026-11-01
- **Kết quả:** **passed** (0 blocker · 0 major · 2 minor mới: G1, G2). F1–F7 đều đã sửa đúng.

## Phương pháp
Mở lại S1 (sre.google/sre-book/postmortem-culture), S2 (sre.google/workbook/postmortem-culture) và Atlassian handbook (tải về `/private/var/folders/.../opencode/fc59r2/`, bóc HTML, chuẩn hoá dấu nháy, đếm chuỗi con). Đọc lại ds58, ds60, ds53, ds57, `cast.md`, `outline-s2.md` hàng 58–60 (outline nằm ở `series/dinh-sinh/outline-s2.md`).

## Xác minh từng F# đã sửa

| F# | Kết quả | Bằng chứng |
|---|---|---|
| F1 (bác Thiết) | **Đã sửa đúng** | ds58 nhịp 12: "ai cũng quay nhìn bác Thiết đang cúi đầu (người đã đổi quả cân)"; ds59 nhịp 1, 3, 8, 12 và VO nhịp 1, 3 nay dùng bác Thiết (`bacThiet`, thợ rèn, cast.md). Nhịp 4 vẫn đúng: "một người khác" là dân làng không tên. Outline hàng 59 cũng đã ghi "Bác Thiết (thợ rèn đổi quả cân)". "Quả cân mới" nhắc ds53 (ds53 nhịp 1–3: quả cân mới đúc lệch) khớp. Hai tập ăn khớp: ds58 là teaser "quay nhìn, cúi đầu, không chỉ tay, không phạt", ds59 mở "sáng sau" và tăng dần sang chỉ tay, đúng chiều thời gian, không mâu thuẫn. |
| F2 ("sửa") | **Đã sửa đúng** | Nhịp 9 VO và on-screen: "không ai chịu trách nhiệm **sửa**"; khớp ⚠ outline hàng 59 và nghĩa S2 ("Declaring official ownership results in accountability", có 1 lần). |
| F3 (nhãn nhịp 11) | **Đã sửa đúng** | Nhãn nay: `FACT [S1][S2] (hạng B: "chia sẻ rộng", "theo dõi"); "ghi lại" gián tiếp [S6]`. S1 "widest possible audience" (1 lần), S2 "as widely as possible" (2 lần), "monitor the closure" (1), "Without a formal tracking process" (1): nguồn B đúng. Không còn gán "chia sẻ rộng" cho S6. |
| F4 | **Đã sửa đúng** | `grep "dấu phạt\|kho chung"` chỉ còn trong dòng Lịch sử sửa. Thay bằng "như lời phạt" và "sạp ở sân đình". "Sạp" không nằm trong danh sách ẩn dụ giữ chỗ (bible/season-2, grep 0 kết quả), không đụng "kho" = DB. Các từ cấm (dấu, bảng, hòm thư, thẻ tre, số hiệu, mã tóm tắt, kho) không xuất hiện sai nghĩa. |
| F5 | **Đã sửa đúng** | Nhịp 7 dòng nhỏ thêm "vẫn ghi rõ việc đã làm, không gắn tên lỗi" (chỉ on-screen, không thêm VO). Khớp S1 "the postmortem format clearly identifies the actions that led to the incident" (1 lần, nằm ngay trong mục "Avoid Blame and Keep It Constructive") và "without indicting any individual or team" (1). "Không gắn tên lỗi" diễn đạt đúng tinh thần, không nói "không ghi gì". |
| F6 | **Đã sửa đúng** | VO nhịp 11: "Ở nơi làm tốt, biên bản được ghi lại, chia sẻ rộng, …". Câu đã hạ giọng, không nói mọi tổ chức. |
| F7 | **Đã ghi nhận** | Ghi chú publisher-prep có trong script. Chưa thực hiện (đúng, việc của publisher-prep). |

## Lỗi mới do chỉnh sửa gây ra (tự mở lại nguồn cho chỗ đổi)
- Chỗ đổi gồm: tên nhân vật (F1), thêm chữ "sửa" (F2), thêm dòng nhỏ nhịp 7 (F5), thêm "Ở nơi làm tốt" (F6), nhãn nhịp 11 (F3), hai cụm hình (F4). Không có số liệu, nguồn hay thuật ngữ mới. Đối chiếu S1/S2 như bảng trên: đều khớp.
- Hai cụm FACT khác của nhịp 7 vẫn đúng: "giả định thiện chí" khớp S1 "good intentions" (1 lần); nhịp 10 "inherent cost in terms of time or effort" (1), "Quality postmortems take time to write" (1). "deadline"/"due date": 0 ở cả S1 và S2, nên phần Engineering vẫn không nói "hạn" là đúng. Atlassian (B): "by when" (1), "4 or 8 weeks" (1), "blameless postmortems" (2), "good intentions" (1): nguồn B độc lập mình dùng ở vòng 1 vẫn còn, nhưng script không dựa vào nó.
- **G1 (minor, độ dài/thời lượng):** Header ghi "~89s ở 220 âm tiết/phút + outro ~3s" tức ~92s, vượt brief 70–90s nếu bấm giờ thực tế ra gần như vậy. Bảng dựng (mốc) kết thúc ở 81s + outro nên nằm trong khoảng; 328 âm tiết/81s ≈ 243 âm tiết/phút (dày, giống ds58). Đề xuất: QA bấm giờ nhịp 5, 9 (dày nhất); nếu quá 90s thì cắt một câu ở nhịp 5 (ví dụ "Cụ nhớ nhắc") hoặc nhịp 11. Không phải blocker vì độ dài âm tiết ≤ 330 đúng bible.
- **G2 (minor, ghi chú cũ):** Mục "Lưu ý ngoài tập này" của script còn nói outline hàng 59 vẫn ghi "hạn không nguồn" và "nếu muốn đồng bộ, đổi 'anh thợ' thành 'bác Thiết'". Outline hàng 59 hiện đã đồng bộ (đã ghi bác Thiết, "hạn" chỉ là chi tiết truyện, Atlassian B làm nguồn bổ sung, ⚠ "không đổ lỗi ≠ không ai chịu trách nhiệm sửa", cột nguồn A đã cập nhật). Ghi chú nay lỗi thời, không ảnh hưởng nội dung video. Đề xuất: scriptwriter xoá hoặc sửa thành "đã đồng bộ" khi có lượt sửa tiếp.

## Chạy lại lệnh độ dài (nguyên văn, trong thư mục tập)
`awk -F'|' '/^\| [0-9]/{print $4}' script.vi.md | wc -w` → **328**; chạy với `LC_ALL=C` cũng ra 328. Header ghi 328, **khớp**. Trần ≤ 330: **đạt** (dư 2). Bảng có 13 nhịp.

## Liên tục series
- **ds58 → ds59:** khớp (xem F1). (Số dân 19.000 đã bỏ 2026-11-03.)
- **ds59 → ds60:** teaser nhịp 13 ("chờ có chuyện mới học thì đắt — sao không tự tạo chuyện nhỏ?", "Tập sau: Cố tình đóng cây cầu một khắc") khớp outline hàng 59/60 và nhịp 3 của ds60 ("Đợi cầu tự gãy mới biết, thì đắt"). (Số dân đã bỏ 2026-11-03.) Hình cầu ds59 nhịp 13 (chưa đóng cầu) khớp ds60 nhịp 1 (cầu được đóng, tấm chắn "ĐÓNG").
- **ds53:** quả cân mới: đúng.

## Quy ước ẩn dụ, PII
- Quy ước ẩn dụ: đạt (xem F4). "Biên bản" = tờ giấy ở cột đình, tiếng mõ chỉ ở nhịp 6, đồng hồ cát = hạn của làng.
- PII/ẩn danh: bác Thiết là nhân vật hư cấu có sẵn của series, không ám chỉ người thật. Không tên người thật, hãng hay sự cố thật. Không vẽ đánh đập. Không phải nội dung an ninh mạng.

## Tổng kết vòng 2
- Blocker: 0 · Major: 0 · Minor mới: 2 (G1, G2). F1–F6 đã sửa đúng, F7 chuyển publisher-prep.
- **Verdict: passed.** `gates.fact_check: passed`, `stage: fact-check`.


---

# Vòng 3 — kiểm lại script v1.2 (concept xóm)

- **Script đã kiểm:** script.vi.md (v1.2, 2026-11-03) · **Người kiểm:** fact-checker (độc lập) · **Ngày:** 2026-11-11
- **Kết quả:** **passed** (0 blocker · 0 major · 1 minor mới H1, 1 nhắc lại G2). Kết luận kỹ thuật/nguồn của vòng 1–2 không đổi; không kiểm lại từ đầu.

## Chỗ đã đổi v1.1 -> v1.2 và kết quả
| Chỗ đổi | Kiểm | Kết quả |
|---|---|---|
| VO nhịp 2: "Làng giờ có năm xóm. Sáng sau đêm chợ rối, cả làng họp ở sân đình." (bỏ "Thị trấn Đình Sinh năm ấy có mười chín nghìn người") | Đối chiếu `season-2.md` §1 ("Không dùng": thị trấn, vùng, làng khác/làng bên cho xóm, mọi số dân); §3 (năm xóm: Chợ, Gốm, Chè, Chài, Lụa) | **Đạt.** Không số dân, không "thị trấn". "Làng giờ có năm xóm" đúng cách gọi mùa 2. ASSUMPTION, không phải khẳng định kỹ thuật. |
| On-screen nhịp 2: cartouche "Đình Sinh · năm xóm" | như trên | **Đạt.** Bỏ "19.000 người". |
| Nhịp 13 và visual: "cây cầu sang xóm Chài" (trước là "làng Chài") | §1 (nơi mới gọi là xóm); §3 (xóm Chài ven đầm) | **Đạt.** |
| Quét toàn script bằng grep: `thị trấn`, `vùng`, `làng khác`, `làng bên`, `nghìn`, `mười chín`, số dạng nn.nnn, `dân số` | Chạy lại | **0 kết quả trong phần nội dung.** Chỉ xuất hiện ở ghi chú fact-checker và "Lịch sử sửa" (trích dẫn bản cũ, không lên video). Các từ "làng" còn lại ("cả làng", "cách làm của làng", "Khác với làng") chỉ làng Đình Sinh nói chung, đúng §1 (mùa 2 vẫn là một làng). |
| Không còn chỗ nào gọi xóm là "làng" hay "trưởng làng" cho trưởng xóm | grep + đọc bảng | **Đạt.** "Trưởng làng" không xuất hiện. |
| Độ dài | `awk -F'|' '/^\| [0-9]/{print $4}' script.vi.md \| wc -w` (mặc định và `LC_ALL=C`) | **323**, khớp header, <= 330 (dư 7). 13 nhịp. |
| Kỹ thuật/nguồn nhịp 6-11 | So văn bản nhịp 6-11 với v1.1 | **Không đổi**, nên các verdict vòng 1-2 (S1-S6, hạng B/A, ⚠ 59) giữ nguyên. |

## Teaser/tên tập khớp ds60
- Tên tập sau "Cố tình đóng cây cầu một khắc" khớp tiêu đề ds60 và outline hàng 60. Teaser "chờ có chuyện mới học thì đắt. Sao không tự tạo chuyện nhỏ?" khớp cột "Mầm tập sau" hàng 59 và ý ds60 nhịp 3 ("Đợi cầu tự gãy mới biết, thì đắt").
- Hình teaser (cầu sang xóm Chài buổi sáng, cụ Bá đầu cầu, chưa đóng cầu) khớp ds60 nhịp 1 (cụ Bá ở đầu cầu sang xóm Chài, tấm chắn "ĐÓNG"). ds60 v1.3 (2026-11-11) đổi câu chốt nhịp 13, không ảnh hưởng teaser ds59. ds60 không dùng số dân hay "thị trấn".
- Ngược chiều: ds58 nhịp 12 teaser "Tập sau: Họp làng không tìm người để phạt" khớp tiêu đề ds59; hình bác Thiết cúi đầu khớp ds59 nhịp 1.

## Phát hiện mới
- **H1 (minor, lặp lời):** VO ds59 nhịp 2 mở bằng "Làng giờ có năm xóm." và ds60 nhịp 2 cũng mở bằng đúng câu này. Không sai sự thật, chỉ lặp ở hai tập liền kề. Đề xuất: giữ nếu chủ series muốn làm câu nhắc cố định của mùa; hoặc đổi ở một trong hai tập. Không chặn.
- **G2 (nhắc lại, minor, chưa sửa):** mục "Lưu ý ngoài tập này" của script vẫn nói outline hàng 59 còn ghi "hạn" không nguồn và đề nghị đổi "anh thợ" -> "bác Thiết"; outline hàng 59 hiện đã đồng bộ (bác Thiết, "hạn" chỉ là chi tiết truyện). Ghi chú lỗi thời, không lên video.
- **Việc kéo theo (không phải lỗi script):** header script ghi cần thu lại VO nhịp 2 và sinh lại captions/words/cues; thư mục `captions/`, `video/`, `exports/` của tập hiện trống, nên chưa có gì cũ cần bỏ. Phần fact-check ở trên (bảng vòng 1 dòng 2, mục Liên tục series) còn trích số dân 19.000 như lịch sử, đã có lưu ý đầu file.
- Bảo mật/PII/ẩn danh: không đổi, đạt. Code: không có.

## Tổng kết vòng 3
- Blocker: 0 · Major: 0 · Minor mới: 1 (H1) · tồn G2.
- **Verdict: passed.** `gates.fact_check: passed`, `stage: fact-check`.
