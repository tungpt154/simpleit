# Fact-check — 2026-058-ds58-dem-ai-cung-chay-di-sua

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-11-01
- **Kết quả:** **passed** (0 blocker · 0 major · 9 minor)

## Phương pháp (mình tự mở lại nguồn, không dựa vào tóm tắt của researcher)

Tải về `/tmp/fc58dl/` (ngoài repo), chuyển bằng `pdftotext` rồi grep từng câu trích.
- **S1 (FEMA NIMS Third Edition, 10/2017):** `fema.gov` trả **403** với `curl` và `webfetch` (mình cũng gặp như researcher). Mình mở bản lưu Wayback của đúng URL fema.gov. Trang bìa ghi "National Incident Management System Third Edition October 2017"; thư ngỏ ghi ngày 10/10/2017. Có nguyên văn (so khớp được):
  - Unity of command: "each individual only reports to one person… reduces confusion caused by multiple, conflicting directives".
  - "the appropriate authority designates a single Incident Commander who has overall incident management responsibility".
  - "In Unified Command, there is no one 'commander.'"
  - "should clearly establish the command function at the beginning of an incident".
  - "Using ICS for every incident helps hone and maintain skills".
  - "Responsibility for functions that subordinates perform defaults to the next higher supervisory position until the supervisor delegates those responsibilities".
  - "If one individual can simultaneously manage all major functional areas, no further organization is needed" (câu này researcher chưa trích, rất hợp nhịp 10).
  - "These functions default to the Incident Commander or Unified Command until a section chief is assigned".
  - PIO: "gathers, verifies, coordinates, and disseminates… for both internal and external audiences".
  - Documentation Unit: "a complete record of the major steps taken to resolve the incident".
  - Operations: "perform tactical activities to achieve the incident objectives established by the Incident Commander", mục tiêu có "reducing the immediate hazard".
  - Investigations: "Determine the source or cause of an ongoing incident (… cyber incident) to control its impact".
  - Unrequested Resources: "self-dispatching or self-deploying, may interfere with incident management".
  - Glossary IC: "ordering and releasing resources… overall authority and responsibility".
  - "regardless of cause, size, location, or complexity" (thư ngỏ).
  - Lưu ý mình phát hiện thêm: ở NIMS, **"Communications Unit" là đơn vị thuộc Logistics lo thiết bị vô tuyến/mạng liên lạc**, không phải người báo tin cho các bên (xem F2).
- **S2 (ICS Review Document, 3/2018) và S3 (Glossary, cùng bộ ICS 300):** tải PDF từ training.fema.gov (HTTP 200).
  - S2 có nguyên văn "the Incident Commander manages the organization and not the incident", "especially in larger incidents", FIRESCOPE, "applies across disciplines", và "General Staff members may exchange information with any person… Direction takes place through the chain of command".
  - S3 có nguyên văn Unity of Command ("reports to and takes direction from only one person") và định nghĩa Incident Commander.
- **S4 (NIST SP 800-61r3, 4/2025):** tải PDF từ nvlpubs.nist.gov (DOI resolve 200). Có nguyên văn:
  - §2.2 "Roles and responsibilities will differ for each organization and may also differ within an organization based on the nature of a particular incident".
  - §2.3 "Procedures can be tested or exercised periodically…" (chữ **can**).
  - GV.RR-02 R1/R2 ("should be documented in an organization's policies"; "designated the authority necessary").
  - RS.MA-01 C1 "Consider designating an incident lead for each incident".
  - RS.MA-03 N1 "Every response strategy decision has trade-offs".
  - RS.MI-01 N1 "Containment refers to preventing the expansion of an incident… Most incidents require some form of containment"; RS.MI R1 "The intentional delay can be dangerous…".
  - RS.AN-03 R3 (root cause), RS.AN-06 N1 ("a paper logbook"), ID.IM-02 N1 ("exercises… prepare staff").
  - RS.AN-07: R1 là "Collect and retain evidence… in accordance with the organization's evidence preservation procedures… consider factors such as the possibility of prosecution, and the cost of retaining the data"; N1 nói chain-of-custody chính thức "might not be performed for every incident".
- **⚠ 58 — grep toàn văn:** "commander" = **0 lần**; "ICS"/"NIMS"/"Incident Command" = **0 lần** trong r3. Trong r2 (S5) "commander" cũng = 0. r3 chỉ có "incident lead" (2 lần: RS.MA-01 C1 và RS.AN-06 N2). Xác nhận ⚠.
- **S5 (SP 800-61r2):** trang đầu PDF ghi "Withdrawn… April 3, 2025". Có nguyên văn "Larger teams often assign an incident lead as the primary POC…".
- **S6 (Google SRE Book ch.14, HTML):** có nguyên văn "Stop the bleeding, restore service, and preserve the evidence for root-causing", "based on the Incident Command System", "Incident management proficiency atrophies quickly", "De facto, the commander holds all positions that they have not delegated", "Practice. Use the process routinely".
- **S7 (training.fema.gov/programs/nims-ics-position-specific/):** `webfetch` được (200); ảnh bìa ghi "Third Edition (October 2017)"; "incidents of any size".
- **Không có code** (`research/code/README.md`).
- **Độ dài:** chạy đúng lệnh bible §6 trong thư mục tập, locale mặc định: `awk -F'|' '/^\| [0-9]/{print $4}' script.vi.md | wc -w` → **306** (khớp header; thử thêm `LC_ALL=C` và `en_US.UTF-8` đều 306). Trần ≤ 330 → **đạt** (dư 24).
- **Liên tục:** đối chiếu script ds29, ds30, ds53–57, ds59, ds60; outline-s2 hàng 57–59, "Ghi chú cho người viết".

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Đêm ấy, ai cũng chạy đi sửa. Mà chẳng ai nghe ai." · **Ai cũng chạy đi sửa · chẳng ai nghe ai** | Hook (nhịp 1) | ASSUMPTION | — | Nối đúng mầm ds57 nhịp 14 ("một đêm, đơn trễ hàng loạt. Cả làng chạy ra, mỗi người sửa một kiểu") và outline hàng 57. Nhịp 3 ("mười lệnh ngược nhau") và nhịp 4 chứng minh hook. Không hứa "sửa xong ngay". | — | — |
| 2 | [bản cũ, đã đổi 2026-11-03] "Thị trấn Đình Sinh năm ấy có mười chín nghìn người." · cartouche "19.000 người" → nay: "Làng giờ có năm xóm." (không số dân) | Nhịp 2 | ASSUMPTION | season-2 §3 | Mốc chương IV 17.000–20.000. Đối chiếu: ds53 = 17.500; ds54, ds55 = 18.000; ds56 = "gần 19.000"; **ds57 = 19.000**; ds59 = 19.000; ds60 = 20.000. Không đi lùi, không thấp hơn ds57. | — | — |
| 3 | "Một đêm, đơn giao trễ hàng loạt. Anh Tuần đánh trống dồn." | Nhịp 2 | ASSUMPTION | ds29, ds57 | Trống dồn = alerting (ds29; ds29 teaser cũng "tiếng trống dồn"). Không nêu nguyên nhân trễ, đúng ý header. Chi tiết visual "lời hứa… treo ở trạm" lệch ds57 (biển ở **cổng chợ**) và "trạm" là hình API gateway (ds36) → F7. | minor (F7) | Xem F7 |
| 4 | "Cả làng chạy ra. Người bảo đóng kho, người bảo mở. Mười người, mười lệnh ngược nhau. Bác Thiết nhận ba lệnh một lúc… Các xóm bên chờ hàng, không ai báo họ một lời." | Nhịp 3 | ASSUMPTION | S1, S3 (nguyên tắc) | Truyện, không phải số liệu; nguồn chỉ nêu nguyên tắc, không nêu "đêm nào cũng rối". "Mười" chỉ là hình ảnh. Không có khẳng định kỹ thuật riêng. Không vẽ nguyên nhân gây trễ. | — | — |
| 5 | "Cụ Bá bước ra sân đình. Chỉ huy và người lo báo tin, cụ đã cử từ trước: anh Tuần chỉ huy, Cam báo tin cho các xóm. Ai cũng chỉ nghe một người." (v1.3, 2026-11-03; bản cũ: cụ Bá lập lệ giữa đêm) | Nhịp 4 | ASSUMPTION | (S1) | Khớp S1: "the appropriate authority designates a single Incident Commander" (trong truyện cụ Bá = thẩm quyền; trong một thẩm quyền). "Ai cũng chỉ nghe một người" là cách nói của truyện (4 người, một cấp); cấp lớn hơn xem nhịp 7, 10. Cuộn lệnh có dấu đỏ = giao quyền, không dùng thẻ tre. | — | — |
| 6 | "Một người lo báo tin cho các xóm, một người ghi sổ diễn biến, thợ chỉ làm việc chỉ huy giao. Việc đầu: chặn chỗ ùn lan ra. Tìm vì sao, để sau." | Nhịp 4 | ASSUMPTION | (S1, S4) | Truyện, ánh xạ vai đúng nguồn: PIO/Liaison, Documentation Unit, Operations "achieve the incident objectives established by the Incident Commander". Cam khăn đỏ + túi chàm, ông Lành, bác Thiết khớp `cast.md`. "Sổ diễn biến" tách khỏi "sổ trực" ds29. | — | — |
| 7 | "Cái giá: phải định vai từ trước, và phải tập đều. Kẻo đến lúc cháy mới đi chọn người, thì đã muộn." | Nhịp 5 | ASSUMPTION | — | Phần truyện, nhưng (v1.3: chỉ huy đã được cử từ trước nên truyện khớp với cái giá "định vai từ trước"); "thì đã muộn" là cường điệu tu từ. Cùng vấn đề với #19 → F5. | minor (F5) | Xem F5 |
| 8 | "Trong hệ thống, đây là **incident response**, ứng phó sự cố." · `INCIDENT RESPONSE` · ứng phó sự cố | Nhịp 6 | FACT | S4 (Exec Summary), S1 | **verified.** "Incident response" là thuật ngữ của NIST (tên SP 800-61r3); NIMS dùng "incident management". Cùng nằm một nhịp với `incident commander` (NIMS) nhưng on-screen đã ghi nguồn vai → chấp nhận. | — | — |
| 9 | "Người chỉ huy gọi là **incident commander**." · `incident commander` · *vai này mượn từ NIMS/ICS (FEMA)* | Nhịp 6 | FACT | S1 glossary, S3, S2; S4 (không có) | **verified** (⚠ 58). Định nghĩa IC có nguyên văn ở S1 và S3. r3 và r2 không có "commander". VO không nói "NIST khuyến nghị". Hai chỗ diễn đạt nhỏ: "mượn" (ai mượn?) và thiếu "Mỹ" → F3. | minor (F3) | Xem F3 |
| 10 | Sơ đồ: `incident commander` nối `communications` (Cam), `documentation` (ông Lành), `operations` (bác Thiết) | Nhịp 6 (visual/on-screen) | FACT | S1, S4, S6 (B) | **partially.** `documentation` ≈ Documentation Unit (S1), `operations` ≈ Operations Section (S1, S6). `communications` không phải tên vai của NIMS: ở NIMS đó là đơn vị lo thiết bị liên lạc; vai báo tin là PIO/Liaison (S1), còn "Communication" là tên vai của Google SRE (S6, hạng B). Nhịp 6 chưa có chú thích "ví dụ" (chỉ nhịp 7 có). Tag nhịp 6 chưa có S6. | minor (F2) | Xem F2 |
| 11 | "Nguyên tắc **unity of command**: mỗi người chỉ báo cáo cho một người, để khỏi nhận lệnh ngược nhau." · `unity of command` = mỗi người chỉ báo cáo cho một người | Nhịp 7 | FACT | S1, S3 | **verified.** "each individual only reports to one person… reduces confusion caused by multiple, conflicting directives" (S1); S3 cùng ý. Đây là "nguyên tắc dẫn đường" của NIMS, VO viết đúng "nguyên tắc". | — | — |
| 12 | "Việc thì chia vai: chỉ huy, báo tin, ghi chép, xử lý." · *ví dụ chia vai, không phải danh sách chuẩn* | Nhịp 7 | FACT | S1, S4 (từng vai) | **partially.** Từng vai có nguồn (IC; PIO/Liaison; Documentation Unit, S4 RS.AN-06; Operations). Bốn vai này là cách gom của tập, không phải danh sách chuẩn (researcher đã nêu). VO không nói "ICS có bốn vai" nhưng **cũng không có chữ "ví dụ"**; lời khuyên "ví dụ" chỉ nằm ở chữ nhỏ trên màn hình. | minor (F1) | Xem F1 |
| 13 | "Ưu tiên chặn sự cố lan ra, gọi là **containment**." · `containment` = chặn sự cố lan ra | Nhịp 8 | FACT | S4 RS.MI-01 N1, RS.MI R1 | **verified.** "Containment refers to preventing the expansion of an incident… Most incidents require some form of containment". Có hạng A cho kỹ thuật. R1 còn nói trì hoãn containment để quan sát kẻ tấn công "can be dangerous", hỗ trợ chữ "ưu tiên". | — | — |
| 14 | "Tìm nguyên nhân gốc đi sau, nhưng vẫn phải giữ lại bằng chứng." · nguyên nhân gốc (`root cause`): sau · *vẫn giữ bằng chứng* | Nhịp 8 | FACT | S4 RS.AN-03 R3, RS.AN-07 R1, RS.MA-03 N1; S6 (B) | **partially.** Root cause và giữ bằng chứng có nguồn A (RS.AN-03, RS.AN-07; RS.AN-06/07 là outcome mức High). **Thứ tự "chặn trước, nguyên nhân sau" không có nguồn A nào phát biểu thành quy tắc** — A chỉ cho thấy đánh đổi (RS.MA-03 N1) và nguy cơ khi trì hoãn containment; câu gần nhất là hạng B (S6). VO có chữ "ưu tiên" nên giữ được; on-screen thì không có chữ đó. "Vẫn phải" mạnh hơn A một chút (R1: cân nhắc khả năng truy tố, chi phí lưu; N1: chuỗi bảo quản chính thức có thể không làm cho mọi sự cố). Tag nhịp 8 chưa có S6. | minor (F4) | Xem F4 |
| 15 | "Cái giá: vai và quyền phải định sẵn, rồi tập đều." · **Giá:** vai, quyền định sẵn · tập đều (`exercise`) | Nhịp 9 | FACT | S4 GV.RR-02 R1/R2, §2.3, ID.IM-02 N1; S1; S6 (B) | **verified** về nội dung, có sắc thái. GV.RR-02 "should be documented", "designated the authority necessary" ✓. Tập: §2.3 nói "can be tested or exercised periodically" (**can**), ID.IM-02 N1 nói bài tập "may provide helpful information… prepare staff". "Phải tập đều" mạnh hơn chữ "can/may" của NIST; S1 chỉ nói dùng ICS cho mọi sự cố giúp giữ kỹ năng. Không có số liệu. | minor (F5) | Xem F5 |
| 16 | "Đến lúc cần mới tìm thì đã muộn." | Nhịp 9 | FACT (tu từ) | — (S4 gián tiếp: vai/quyền "documented", RS.CO "mechanisms in place in advance") | **unsupported ở dạng tuyệt đối.** Không nguồn nào nói "đã muộn". NIMS thì nói chỉ huy được lập "at the beginning of an incident" (không phải lúc nào cũng phải có sẵn tên người). Chấp nhận là kết luận tu từ nếu hạ giọng ("dễ muộn"). | minor (F5) | Xem F5 |
| 17 | "Khác với làng ở chỗ: sự cố nhỏ thì một người giữ nhiều vai." · **sự cố nhỏ → một người giữ nhiều vai** | Nhịp 10 | FACT | S1, S4 §2.2 | **verified.** S1: "If one individual can simultaneously manage all major functional areas, no further organization is needed"; chức năng chưa giao "defaults to the next higher supervisory position until the supervisor delegates"; "These functions default to the Incident Commander…". S4 §2.2: vai "differ… based on the nature of a particular incident". Không có ngưỡng "nhỏ/lớn", không có số. | — | — |
| 18 | "Sự cố lớn thì chỉ huy lo điều phối, không tự tay sửa." · chỉ huy điều phối, **không tự tay sửa** | Nhịp 10 | FACT | S2 (+ S1) | **verified**, có đơn giản hoá chấp nhận được. S2: "in ICS, and especially in larger incidents, the Incident Commander manages the organization and not the incident". Chữ "sự cố lớn" bám "especially in larger incidents" (không viết tuyệt đối). Hình "chỉ huy không cầm búa" đúng ý. | — | — |
| 19 | Vế "làng": "làng có đủ người cho từng vai, mỗi người một chỗ" (hình mờ) | Nhịp 10 (visual) | ASSUMPTION | — | Đúng là chỗ ẩn dụ không khớp (bible §7.5). Không nêu số. | — | — |
| 20 | "Lúc cháy nhà không cần mười người chỉ huy. Cần một." | Nhịp 11 (câu kết) | OPINION | S1 (Single IC) | Nguyên văn outline hàng 58. Đúng trong phạm vi **một thẩm quyền** (S1 "single jurisdiction… a single Incident Commander"); khi nhiều cơ quan cùng thẩm quyền NIMS dùng Unified Command ("there is no one 'commander'"). Cố ý không đưa Unified Command vào VO (K2). Nhãn OPINION đúng, giống tiền lệ ds52/ds57. Chấp nhận. | — | — |
| 21 | "Nhưng rồi… sáng hôm sau, cả làng họp để tìm xem ai có lỗi." · **Tập sau:** Họp làng không tìm người để phạt | Nhịp 12 | ASSUMPTION | outline-s2 hàng 58, 59 | Mầm khớp cột "Mầm tập sau" hàng 58; tên tập khớp hàng 59. Không vẽ cảnh phạt. Nhưng visual nhịp 12 chỉ vào **bác Thiết** (nhân vật có sẵn), còn ds59 nhịp 1, 3 dùng **"anh thợ trẻ, dân làng không tên, không phải nhân vật có sẵn"** → F6. | minor (F6) | Xem F6 |
| 22 | Outro "Follow kênh và ấn thích để không bỏ lỡ video mới!" | Đuôi tập | — | `series/dinh-sinh/outro.vi.txt` | Đúng nguyên văn, không tính vào số âm tiết, đúng bible §5. | — | — |
| 23 | Header: "~80s ở ~220 âm tiết/phút (~72s ở 250/phút) + outro ~3s" | Header | — | bible §6 | 306/220×60 ≈ **83,5s** (không phải ~80s); ở 250/phút ≈ 73s. Mốc thời gian trong bảng kết thúc ở 84s (+3s outro ≈ 87s ≤ 90s) nên **khớp với 220/phút**. Một số nhịp dày hơn nhịp chung: nhịp 3 (38 âm tiết / 9s ≈ 253/phút), nhịp 4 (57 / 14s ≈ 244/phút). | minor (F8) | Xem F8 |

## Danh sách lỗi và đề xuất sửa

| # | Mức độ | Nhịp | Vấn đề | Đề xuất sửa (scriptwriter quyết câu chữ) |
|---|---|---|---|---|
| F1 | minor | 7 (VO), Takeaway | VO "Việc thì chia vai: chỉ huy, báo tin, ghi chép, xử lý" nghe như danh sách chính thức; chữ "ví dụ" chỉ nằm ở chữ nhỏ (notes của researcher yêu cầu nói "chia vai, ví dụ…"). Takeaway cũng liệt kê bốn vai không kèm "ví dụ". | VO: "Ví dụ, việc chia vai: chỉ huy, báo tin, ghi chép, xử lý." (+2 âm tiết → 308, vẫn ≤ 330). Takeaway: "chia vai (ví dụ: …)". |
| F2 | minor | 6 (on-screen/visual), tag | Nhãn `communications` không phải tên vai trong NIMS (đơn vị Communications Unit ở NIMS là lo thiết bị liên lạc); đây là tên vai của S6 (B) và hợp với S4 RS.CO. `documented roles` (nhịp 9) là chữ tự đặt nhưng để trong ký hiệu code như một thuật ngữ. Nhịp 6 chưa có chú thích "ví dụ" nên người xem NIMS có thể hiểu sai là ba đơn vị chuẩn. Tag nhịp 6 chưa có S6. | Thêm dòng nhỏ ở nhịp 6 (như nhịp 7): "ví dụ chia vai, tên theo cách kể của tập". Hoặc đổi `communications` thành `báo tin` (hoặc `public information`, tên PIO của S1). Bỏ ký hiệu code ở `documented roles` (viết thường: "vai ghi sẵn"). Tag nhịp 6: [S1][S3][S4]; vế `communications` [S4 RS.CO][S6 B]. |
| F3 | minor | 6 (on-screen) | *"vai này mượn từ NIMS/ICS (FEMA)"* có thể đọc thành "ngành IT mượn vai này từ ICS" (chỉ có nguồn B về riêng Google; researcher đã dặn không viết "ngành IT dùng ICS"). Cũng không nói NIMS là khung của Mỹ. | Đổi thành *"vai này có gốc từ NIMS/ICS (FEMA, Mỹ) · không phải từ NIST"* hoặc *"khái niệm của NIMS/ICS (FEMA, Mỹ)"*. Không đổi VO. |
| F4 | minor | 8 | (a) "Tìm nguyên nhân gốc đi sau" chỉ có nguồn B làm câu chốt thứ tự; nguồn A chỉ đỡ vế containment và đánh đổi. On-screen "nguyên nhân gốc: sau" thiếu chữ "ưu tiên" của VO nên đọc như quy tắc cứng. (b) "vẫn **phải** giữ lại bằng chứng" mạnh hơn A (RS.AN-07 R1 có điều kiện cân nhắc). | On-screen: "**ưu tiên** chặn lan trước · nguyên nhân gốc (`root cause`) sau". VO: "…nhưng vẫn nên giữ lại bằng chứng." (hoặc "vẫn nhớ giữ lại bằng chứng"). Tag: thêm [S6] (B, bổ trợ). |
| F5 | minor | 5, 9 | "phải tập đều" mạnh hơn NIST ("can be… exercised", "may provide helpful information"); "thì đã muộn" tuyệt đối, không có nguồn, và chính truyện (nhịp 4) cho thấy chọn chỉ huy giữa đêm vẫn được (bible §7.4: không tuyệt đối hoá). | Nhịp 5, 9: "…nên định vai từ trước và tập đều. Đến lúc cần mới tìm thì dễ muộn." (hoặc "thì khó kịp"). Nhịp 9 cartouche: "Giá: định vai, quyền từ trước · tập đều". |
| F6 | minor (liên tục, chéo tập) | 12 (visual) | Nhịp 12 cho cả làng nhìn **bác Thiết** là "người đã đổi quả cân". ds59 nhịp 1, 3 lại vẽ một **anh thợ trẻ dân làng không tên, không phải nhân vật có sẵn**, và ghi rõ "nếu ds58 vẽ người khác, đổi visual nhịp 1, 3". Outline hàng 59 cũng gọi "anh thợ", không phải "bác". Cùng lúc bác Thiết ở nhịp 4 là người làm theo lệnh chỉ huy (tốt). Lời đọc không bị ảnh hưởng. | Chỉ đổi visual nhịp 12 ds58 thành "một anh thợ trẻ (dân làng không tên) cúi đầu, tay cầm quả cân" cho khớp ds59 và outline; hoặc người điều phối series quyết ngược lại và sửa ds59. Cần quyết **trước storyboard** hai tập. |
| F7 | minor | 2 (visual) | "Lời hứa… treo ở trạm" lệch ds57 nhịp 1 (biển gỗ ở **cổng chợ**); và "trạm ở cổng thị trấn" từ ds36 là hình API gateway, dễ gợi nhầm. | Đổi thành "treo ở cổng chợ" (đúng ds57). |
| F8 | minor | Header, QA | Header ghi "~80s ở ~220/phút" nhưng phép tính là ≈ 83,5s; nhịp 3, 4 dày ≈ 244–253/phút (nhanh hơn mức 220). Không sai kỹ thuật. | Sửa header: "~84s ở ~220/phút (~73s ở 250/phút) + outro ~3s". QA bấm giờ với TTS thật, đặc biệt nhịp 3–4; nếu gấp thì giảm một câu ở nhịp 4 hoặc kéo dài mốc 19–33s. |
| F9 | minor | Mô tả video (publisher-prep) | (a) Link NIMS `fema.gov/…fema_nims_doctrine-2017.pdf` trả **403** với `curl` và `webfetch` (mình cũng gặp); bản đọc là Wayback, **không** dùng URL Wayback cho người xem. (b) Mình không xác nhận độc lập được "Third Edition 2017 là bản mới nhất" ngoài trang S7 (tìm web không ra kết quả). Các khẳng định dùng ở đây (unity of command, định nghĩa IC) là khái niệm ổn định của NIMS. | Caption: dùng ít nhất **một link hạng A mở được**: NIST SP 800-61r3 (`https://doi.org/10.6028/NIST.SP.800-61r3`, đã resolve 200) và một trang FEMA mở được (S7 hoặc S3/S2 trên `training.fema.gov`, HTTP 200). Người xuất bản mở `fema.gov` PDF bằng trình duyệt thật trước khi đưa vào; đưa S6 (B) vào mô tả YouTube/comment ghim, ghi rõ hạng B. |

## Quyết định các điểm researcher để lại

| Điểm | Quyết định |
|---|---|
| S1 đọc qua Wayback | **Chấp nhận hạng A** cho kiểm chứng (trang bìa/thư ngỏ khớp bản FEMA 10/2017, định nghĩa glossary trùng S3). Không dùng URL Wayback làm link công khai (F9). |
| S5 (SP 800-61r2, đã rút) | **Không dùng làm căn cứ trên video.** Script không dẫn S5 nên đạt. Giữ trong notes để đối chiếu lịch sử là được ("incident lead… may not actually perform any actual incident handling" chỉ là tiền lệ). |
| S6 (Google SRE Book, hạng B) | **Chấp nhận hạng B làm bổ trợ**, không thay thế A. Chỉ nên đứng sau câu thứ tự "chặn trước, tìm sau" khi đã có chữ "ưu tiên" (F4). Không dùng ví dụ "Mary/Josephine" như sự cố thật (script không dùng). |
| "Một số đội vận hành mượn lại ICS" | **Bỏ** (đúng như script hiện tại). Chỉ có nguồn B về riêng Google. |
| Bốn vai chỉ huy – báo tin – ghi chép – xử lý | Chấp nhận **là ví dụ**, với điều kiện F1 (có chữ "ví dụ" trong VO) và F2. |
| Con số dân số 19.000 | **Đạt** (xem #2). Ghi chú cuối script ("chưa đối chiếu được ds53–57") có thể bỏ vì giờ đã đối chiếu được. |
| Nhịp 10 đủ nguồn "Khác với làng" (season-2 §2 #1) | **Đạt** (S1 + S2 + S4 §2.2, mình đã đọc cả ba). |

## Kiểm từng ⚠ (season-2 §2.5)

| ⚠ / yêu cầu | Ở đâu trong script | Kết quả |
|---|---|---|
| **58:** NIST SP 800-61r3 không mô tả vai incident commander — dùng NIMS/ICS | Nhịp 6 (VO + on-screen), header, ghi chú | **Đạt.** Tự grep r3 và r2: "commander" = 0, "ICS/NIMS/Incident Command" = 0 trong r3. Vai IC dẫn NIMS/ICS (S1, S3). VO không nói NIST khuyến nghị IC. Có dòng "vai này mượn từ NIMS/ICS (FEMA)" (xem F3 để chỉnh chữ). |
| Outline 58: "một người chỉ huy; mỗi người chỉ nghe một người" | Nhịp 4, 7, 11 | **Đạt.** Đúng trong phạm vi một thẩm quyền (câu kết = OPINION, có ghi chú Unified Command). |
| Outline 58: "một người lo báo tin cho các xóm; người ghi sổ; người làm" | Nhịp 4, 6, 7 | **Đạt có chỉnh.** Có ghi "ví dụ, không phải danh sách chuẩn" ở nhịp 7 (thêm vào VO: F1; nhịp 6: F2). |
| Outline 58: "chặn thiệt hại trước, tìm nguyên nhân sau" — không tuyệt đối | Nhịp 8 | **Đạt có chỉnh.** VO dùng "ưu tiên", có giữ bằng chứng; on-screen thiếu chữ "ưu tiên" (F4). Không có chữ "luôn". |
| Outline 58: "phải tập trước, phải định vai trước" | Nhịp 5, 9 | **Đạt có chỉnh.** Nguồn đủ (GV.RR-02, §2.3, ID.IM-02, S1) nhưng mạnh hơn chữ "can/may" của NIST (F5). |
| Cái giá được nói rõ (bible §7.3) | Nhịp 5, 9 | **Đạt.** |
| Nhịp "Khác với làng ở chỗ" có nguồn (season-2 §2 #1) | Nhịp 10 | **Đạt.** S1 + S2 + S4. Không ngưỡng, không con số. |
| Không con số về thời gian xử lý / tỉ lệ cải thiện / span of control 1:5 | Toàn tập | **Đạt.** Chỉ có mốc dân số (hư cấu). |
| ⚠ 57 (SLO ≠ SLA, 100%) | Toàn tập | **Đạt.** Không nhắc lại 98/99/100. Hình lời hứa "mọi đơn giao trong ngày" chỉ là cảnh nền, không chữ số. |
| ⚠ 59 (không đổ lỗi ≠ không ai chịu trách nhiệm) | Nhịp 12 | **Đạt.** Truyện ds58 không có cảnh tìm người có lỗi. Chỉ còn F6 (chéo tập). |
| Quy ước ẩn dụ | Toàn tập | **Đạt.** "Dấu" = chữ ký: cuộn lệnh có dấu đỏ của cụ Bá = lệnh giao quyền có xác nhận, không lẫn nghĩa khác; không thẻ tre (rate limit), không hòm thư, không số hiệu, không "bảng", không người lạ; tiếng mõ chỉ ở nhịp 6; trống anh Tuần = alerting (ds29); "sổ diễn biến" ≠ "sổ trực". Màu: không có chị Lái/Dừa, bà Tơ/Mít cùng khung. |

## Tiêu chuẩn mùa 2 (season-2 §2)
- **§2.1 Nguồn A cho từng giải pháp:** một chỉ huy / mỗi người một cấp trên (S1, S3) · giao quyền (S1 Delegation of Authority; S4 GV.RR-02 R2) · báo tin (S1 PIO/Liaison; S4 RS.CO) · ghi sổ diễn biến (S1 Documentation Unit; S4 RS.AN-06) · xử lý theo mục tiêu chỉ huy (S1 Operations) · containment (S4 RS.MI-01) · cái giá định vai, quyền, tập (S4 GV.RR-02, §2.3, ID.IM-02; S1) · Khác với làng (S1, S2, S4 §2.2). **Đạt.** Mình đã tự mở lại tất cả. Chỉ riêng thứ tự "chặn trước, tìm sau" chỉ có hạng B làm câu chốt (F4), đã hạ giọng bằng "ưu tiên".
- **§2.2 Link nguồn:** cần ít nhất một link hạng A mở được trong caption → F9.
- **§2.3 Nét vẽ:** thuộc QA GATE, không thuộc fact-check.
- **§2.4 Độ dài:** 306 ≤ 330. **Đạt** (khớp header).
- **§2.5 ⚠:** đã kiểm từng mục ở bảng trên.

## Liên tục series
- ds57 → ds58: hook và nhịp 2 nối đúng teaser ds57 nhịp 14; dân số 19.000 = ds57. Chi tiết "treo ở trạm" lệch ds57 "cổng chợ" (F7).
- ds29: anh Tuần, trống dồn (alerting), sổ trực khác "sổ diễn biến": khớp.
- ds58 → ds59: teaser và tên tập khớp outline; ds59 nhịp 2 ("cái trống đã ngừng, ds58") khớp. Lệch visual nhân vật bị chỉ (F6).
- (Số dân đã bỏ 2026-11-03 ở ds57–ds60.)
- Nhân vật: anh Tuần, cụ Bá, ông Lành, bác Thiết, Cam (đã lớn) khớp `cast.md` và season-2 §4.

## Code
- Không có code trên màn hình. `research/code/README.md` ghi rõ điều này. Các thuật ngữ trên màn hình là tên khái niệm (xem F2 về `communications`, `documented roles`).

## Hook & tiêu đề
- Hook #1 ("Đêm ấy, ai cũng chạy đi sửa. Mà chẳng ai nghe ai.") được nhịp 3 (mười lệnh ngược nhau) và nhịp 4 (một chỉ huy) chứng minh. Tiêu đề "Đêm ai cũng chạy đi sửa" được nội dung chứng minh. Không hứa "sửa xong ngay", không nói "luôn chỉ cần một chỉ huy". Không clickbait.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm hay PII. Không có tên người, công ty, sản phẩm, sự cố thật. Tên **FEMA/NIMS/NIST** chỉ xuất hiện như trích dẫn nguồn công khai (chấp nhận). Không có tên công cụ ứng phó, không dùng ví dụ Google trên video.
- [x] Checklist ẩn danh: không áp dụng (không có EXPERIENCE; truyện hư cấu, đã ghi ASSUMPTION).
- [x] Checklist bảo mật: nội dung chỉ ở mức tổ chức ứng phó/phòng thủ. Không có exploit, payload, CVE; không hướng dẫn tấn công; không có hình người lạ.

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 9 (F1–F9)
- **Verdict: passed.** Các khẳng định kỹ thuật cốt lõi đều có nguồn hạng A đã được mình mở và đối chiếu nguyên văn (unity of command, định nghĩa IC, vai IC không có trong NIST, containment, định vai/quyền/tập, chỉ huy điều phối ở sự cố lớn, một người giữ nhiều vai ở sự cố nhỏ). ⚠ 58 đạt.
- Nên sửa trước storyboard: F1 (một cụm "Ví dụ,"), F4, F5 (chữ "ưu tiên/nên/dễ"), F2, F3 (chữ nhỏ on-screen); **F6 (bác Thiết ↔ anh thợ ds59) cần người điều phối quyết trước storyboard của cả hai tập**; F7 là đổi một cụm visual; F8 cho QA; F9 cho publisher-prep.

---

# Vòng 2 — kiểm lại script v1.1 (sau khi sửa F1–F9)

- **Lưu ý 2026-11-03:** script đã đổi sang v1.2 (concept xóm: bỏ "thị trấn", số dân 19.000; đổi tên nhân vật/xóm; VO nhịp 2 đổi). Kết luận kỹ thuật không đổi; các trích dẫn cũ giữ làm lịch sử. Cần fact-check lại bản v1.2.
- **Script đã kiểm:** script.vi.md (v1.1), outline-s2.md hàng 58 (đã đồng bộ), `research/sources.md`
- **Người/agent kiểm:** fact-checker (độc lập, vòng 2)
- **Ngày:** 2026-11-01
- **Kết quả vòng 2:** **passed** (0 blocker · 0 major · 0 minor mới · 2 ghi chú không chặn)

## Mở lại nguồn cho chỗ đổi (không dựa vào tóm tắt vòng 1)
Tải vào thư mục tạm ngoài repo, `pdftotext` rồi grep.
- **NIST SP 800-61r3 DOI** `https://doi.org/10.6028/NIST.SP.800-61r3`: HTTP **200**, redirect sang `nvlpubs.nist.gov/…/NIST.SP.800-61r3.pdf` (application/pdf). Đầu PDF ghi "NIST SP 800-61r3 … April 2025". grep toàn văn: "commander" = **0**, "NIMS"/"Incident Command" = **0** (⚠ 58 vẫn đúng). Có nguyên văn: "Procedures can be tested or exercised periodically…" (§2.3), "C1: Consider designating an incident lead…" (RS.MA-01), "R1: Collect and retain evidence…" (RS.AN-07), "N1: Containment refers to preventing the…" (RS.MI-01).
- **training.fema.gov** (S7 `…/programs/nims-ics-position-specific/`): HTTP **200**, ghi "Third Edition (October 2017)" và "incidents of any size". S2 (`ics review document.pdf`) và S3 (`glossary of related terms.pdf`): HTTP **200**. S2 có "…the Incident Commander manages the organization and not the incident"; S3 có "reports to and takes direction from only one person". Cả ba link mở được, dùng được cho caption.
- Không có chỗ nào của v1.1 bổ sung nguồn mới ngoài S1–S7.

## Xác minh từng F# đã sửa
| F# | Kiểm trong v1.1 | Kết quả |
|---|---|---|
| F1 | Nhịp 7 VO: "**Ví dụ, việc chia vai**: chỉ huy, báo tin, ghi chép, xử lý."; on-screen và dòng nhỏ "ví dụ, không phải danh sách chuẩn"; Takeaway "chia vai (ví dụ: …)". | **Đã sửa đúng.** VO không còn nghe như danh sách chuẩn. |
| F2 | Nhịp 6: `communications` → `báo tin`; thêm dòng nhỏ "ví dụ chia vai, tên theo cách kể của tập" (cả on-screen lẫn visual); "vai ghi sẵn" không còn ký hiệu code; tag nhịp 6 thêm "ba ô vai là ví dụ [S1][S4]". Xem **G1** về tag S6. | **Đã sửa đúng.** Không còn nhãn gây nhầm với Communications Unit của NIMS. |
| F3 | Nhịp 6 on-screen: "vai này **có gốc từ** NIMS/ICS (FEMA, **Mỹ**) · **không phải từ NIST**". VO không đổi, không nói "NIST khuyến nghị IC", không nói "ngành IT dùng ICS". | **Đã sửa đúng.** Khớp với r3 grep 0 "commander". |
| F4 | Nhịp 8 VO: "…nhưng vẫn **nên** giữ lại bằng chứng."; on-screen có "**ưu tiên** chặn lan trước · nguyên nhân gốc (`root cause`) sau · *vẫn nên giữ bằng chứng*"; tag "thứ tự ưu tiên bổ trợ [S6, hạng B]". | **Đã sửa đúng.** Khớp RS.AN-07 R1 (có điều kiện cân nhắc) và RS.MA-03 N1 (đánh đổi). |
| F5 | Nhịp 5 VO: "nên định vai từ trước, và tập đều. … thì **dễ muộn**."; nhịp 9 VO: "vai và quyền **nên** định sẵn, rồi tập đều. … thì **dễ muộn**."; cartouche nhịp 9 "Giá: định vai, quyền từ trước · tập đều (`exercise`)". Không còn "phải/đã muộn". | **Đã sửa đúng.** Hạ giọng khớp "can/may" của NIST §2.3, ID.IM-02; không tuyệt đối hoá (bible §7.4). |
| F6 | Giữ **bác Thiết** ở nhịp 12 (ai cũng quay nhìn, cúi đầu; không chỉ tay, không quát, không phạt). ds59 v1.1 đã đổi theo ("khớp hình teaser ds58 nhịp 12", bác Thiết ở nhịp 1, 3; người thợ khác ở nhịp 4 là dân làng không tên). Outline hàng 59 ghi "Bác Thiết (thợ rèn đổi quả cân)"; hàng 58 không còn "anh thợ". | **Đã thống nhất.** Quyết định liên tục: ds58 là bản gốc, ds59 khớp theo. Không còn lệch. |
| F7 | Nhịp 2 visual: biển gỗ "mọi đơn giao trong ngày" **ở cổng chợ** (như ds57; "không phải trạm ở cổng thị trấn"). Đối chiếu ds57 nhịp 1 ("tấm biển gỗ ở cổng chợ…Cổng chợ… không phải trạm ở cổng thị trấn") và nhịp 14 (biển treo ở cổng chợ). | **Đã sửa đúng**, khớp ds57. |
| F8 | Header: "~84s ở ~220 âm tiết/phút (~73s ở 250/phút) + outro ~3s (≈ 87s)". 306/220×60 = 83,5s ✓; 306/250×60 = 73,4s ✓. Tính lại từng nhịp: nhịp 3 = 38 âm tiết/9s ≈ 253/phút; nhịp 4 = 57/14s ≈ 244/phút → header "~245–255" đúng. Có ghi chú QA bấm giờ nhịp 3–4. | **Đã sửa đúng.** |
| F9 | Ghi chú nhịp 6 và `sources.md` ("Link công khai cho caption (F9)"): NIST DOI + một trang training.fema.gov, không dùng Wayback; người xuất bản mở PDF fema.gov bằng trình duyệt; S6 ghi hạng B. Các link này mình vừa mở: 200. | **Đã sửa đúng.** Việc còn lại thuộc publisher-prep, không chặn. |

## Soát lỗi mới do chỉnh sửa
- Không có khẳng định kỹ thuật mới. Số khẳng định FACT không đổi (#8–#18); chỉ hạ giọng/đổi nhãn. Không đưa số liệu mới.
- **Độ dài (chạy nguyên văn):** `awk -F'|' '/^\| [0-9]/{print $4}' script.vi.md | wc -w` → **306** (locale mặc định; thử thêm `LC_ALL=en_US.UTF-8` cũng 306). Header ghi 306 → **khớp**; ≤ 330 (dư 24) → **đạt**. Các sửa "Ví dụ,", "nên", "dễ" bù trừ bằng các rút gọn khác, tổng không đổi so với vòng 1.
- Mốc thời gian vẫn khép ở 84s; không nhịp nào vượt quá ~255 âm tiết/phút.
- **Liên tục:** ds57 nhịp 14 → ds58 nhịp 1–2 vẫn khớp (đêm giao trễ, trống dồn, biển ở cổng chợ, 19.000); ds58 nhịp 12 → ds59 nhịp 1–2 khớp (bác Thiết, "cái trống đã ngừng", 19.000); ds60 = 20.000, không đi lùi. Teaser VO = cột "Mầm tập sau" hàng 58; tên tập sau = hàng 59 ("Họp làng không tìm người để phạt"). Outline-s2 hàng 58 đồng bộ với script (nguồn FEMA NIMS 3rd ed. 2017; NIST r3 không có "commander"; ⚠ bốn vai chỉ là ví dụ).
- **Quy ước ẩn dụ:** "dấu" = chữ ký (cuộn lệnh có dấu đỏ của cụ Bá = giao quyền, đúng bible §4 "con dấu của trưởng làng"); không thẻ tre (rate limit), không hòm thư, không số hiệu, không "bảng"; trống anh Tuần = alerting (ds29); "sổ diễn biến" ≠ "sổ trực"; tiếng mõ chỉ ở nhịp 6. Nhịp 10 "Khác với làng" còn nguyên, có nguồn S1 + S2 + S4 §2.2. **Đạt.**
- **PII / bảo mật:** không đổi; không tên người thật/công ty/sản phẩm, không EXPERIENCE, không exploit/CVE. FEMA/NIMS/NIST chỉ là nguồn công khai. **Đạt.**

## Ghi chú không chặn (không phải lỗi)
- **G1 (nit, tùy chọn):** nhịp 6 tag chưa nêu S6 cho cách gọi vai "báo tin" (ví dụ) — không cần thiết vì VO/on-screen đã ghi "ví dụ … tên theo cách kể của tập". Có thể bỏ qua. Ba nhãn ô vai trộn tiếng Việt (`báo tin`) và tiếng Anh (`documentation`, `operations`); không sai nội dung, chỉ nên để designer giữ thống nhất kiểu chữ.
- **G2 (nit):** Ghi chú "Hư cấu" còn câu cũ "fact-checker/orchestrator đối chiếu với con số các tập 53–57 nếu đã có". Đã đối chiếu rồi (ds57 = 19.000); có thể gọn lại ở lần sửa kế tiếp, không ảnh hưởng.

## Tổng kết vòng 2
- Blocker: 0 · Major: 0 · Minor còn mở: 0 (F1–F9 đã sửa đúng; G1, G2 chỉ là ghi chú).
- **Verdict: passed.** `status.yaml`: `gates.fact_check: passed`, `stage: fact-check`.

---

# Vòng 3 — kiểm lại độc lập script v1.3 (sau concept xóm v1.2 và "cụ Bá cử trước" v1.3)

- **Script đã kiểm:** script.vi.md (v1.3, 2026-11-03)
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-11-11
- **Kết quả:** **passed** (0 blocker · 0 major · 2 minor, không chặn)

## Phương pháp
Tải lại vào `/tmp/fc58b/` (ngoài repo) các PDF S1 (bản Wayback của fema.gov), S2, S3, S4; chuyển bằng `pdftotext`, grep từng câu trích. Không dựa vào vòng 1–2 hay tóm tắt của researcher. Kết quả mở nguồn (nguyên văn khớp):
- S1: "each individual only reports to one person"; "If one individual can simultaneously manage all major functional areas, no further organization is needed."; "These functions default to the Incident Commander or Unified Command until a section chief is assigned."; "clearly establish the command function at the beginning of an incident"; "Using ICS for every incident helps hone and maintain skills…"; "In Unified Command, there is no one 'commander.'"
- S2: "the Incident Commander manages the organization and not the incident".
- S3: Unity of Command "reports to and takes direction from only one person"; định nghĩa Incident Commander khớp.
- S4 (SP 800-61r3): "Containment refers to preventing the expansion of an incident"; "Every response strategy decision has trade-offs"; "Collect and retain evidence from an incident in accordance with the organization's evidence preservation procedures…" (có điều kiện cân nhắc); "Procedures can be tested or exercised periodically…"; "Consider designating an incident lead for each incident."; GV.RR-02 "documented in an organization's policies" và "designated the authority necessary…". **Đếm "commander" trong toàn văn = 0; "NIMS" = 0** → ⚠ 58 đúng, script không gán incident commander cho NIST.

## Khẳng định (đủ 12 nhịp, lời đọc + chữ trên màn hình)

| # | Khẳng định | Vị trí | Loại | Nguồn | Verdict | Mức |
|---|---|---|---|---|---|---|
| 1 | Ai cũng chạy đi sửa, chẳng ai nghe ai; năm xóm; đêm giao trễ; mười người mười lệnh; bác Thiết nhận ba lệnh; các xóm không ai báo | nhịp 1–3 | ASSUMPTION | — | đúng nhãn, minh hoạ, không nêu nguyên nhân kỹ thuật, không số dân | — |
| 2 | Cụ Bá cử trước chỉ huy (anh Tuần) và người báo tin (Cam); ghi sổ diễn biến; thợ làm việc được giao | nhịp 4 | ASSUMPTION | outline hàng 58 "cụ Bá cử trước" | khớp outline | — |
| 3 | Việc đầu chặn chỗ ùn lan; tìm vì sao để sau | nhịp 4 | ASSUMPTION (truyện), FACT ở nhịp 8 | — | ok | — |
| 4 | Cái giá: nên định vai từ trước, tập đều; dễ muộn | nhịp 5 | ASSUMPTION | — | giọng "nên/dễ" đúng mức NIST "can/may" | — |
| 5 | Trong hệ thống: incident response = ứng phó sự cố | nhịp 6 | FACT [S4] | S4 | verified | — |
| 6 | Người chỉ huy = incident commander; gốc NIMS/ICS (FEMA, Mỹ), không phải NIST | nhịp 6 VO + on-screen | FACT [S1][S3][S4] | S1, S3; S4 grep 0 | verified | — |
| 7 | Ba ô vai (báo tin / documentation / operations) là ví dụ | nhịp 6 | FACT yếu / ví dụ | S1 PIO/Liaison, Documentation Unit, Operations | verified (có dòng "ví dụ…") | — |
| 8 | Unity of command: mỗi người chỉ báo cáo cho một người, để khỏi nhận lệnh ngược nhau | nhịp 7 | FACT | S1, S3 | verified | — |
| 9 | "Ví dụ, việc chia vai: chỉ huy, báo tin, ghi chép, xử lý" | nhịp 7 | ví dụ | S1, S4 RS.AN-06 | verified (đã đánh dấu "ví dụ, không phải danh sách chuẩn") | minor (M1) |
| 10 | Containment = chặn sự cố lan ra; ưu tiên trước | nhịp 8 | FACT | S4 RS.MI-01 N1; RS.MA-03 N1 | verified (chữ "ưu tiên", không "luôn") | — |
| 11 | Tìm nguyên nhân gốc đi sau, vẫn nên giữ bằng chứng | nhịp 8 | FACT | S4 RS.AN-03/07; S6 (B) bổ trợ | verified | — |
| 12 | Vai và quyền nên định sẵn, tập đều; dễ muộn | nhịp 9 | FACT | S4 GV.RR-02, §2.3, ID.IM-02; S1 | verified | — |
| 13 | Sự cố nhỏ thì một người giữ nhiều vai | nhịp 10 | FACT | S1 "no further organization is needed", Modular Organization | verified | — |
| 14 | Sự cố lớn thì chỉ huy điều phối, không tự tay sửa | nhịp 10 | FACT | S2 ("especially in larger incidents… manages the organization and not the incident") | verified | — |
| 15 | "Lúc cháy nhà không cần mười người chỉ huy. Cần một." | nhịp 11 | OPINION (câu kết series) | S1 Single IC (một thẩm quyền) | chấp nhận; đúng trong phạm vi một thẩm quyền, không nêu Unified Command | — (M2) |
| 16 | Teaser: sáng hôm sau cả làng họp tìm xem ai có lỗi | nhịp 12 | ASSUMPTION | outline hàng 58–59 | khớp | — |

## Kiểm theo yêu cầu
- **⚠ 58 (outline):** NIST không có "commander" — đã kiểm lại bằng grep (0). VO/on-screen chỉ dẫn NIMS/ICS cho incident commander; không có câu "NIST khuyến nghị…", không "ngành IT dùng ICS". Bốn vai chỉ là ví dụ: VO nhịp 7 mở bằng "Ví dụ,", on-screen "ví dụ, không phải danh sách chuẩn". **Đạt.**
- **Nhãn:** nhịp 1–5, 12 ASSUMPTION; nhịp 6–10 FACT có ID nguồn; nhịp 11 OPINION. Mọi thuật ngữ trên màn hình có nguồn hoặc là nhãn truyện. Không có con số thời gian/tỉ lệ (không dùng span of control 1:5). **Đạt.**
- **Số âm tiết (lệnh bible §6, chạy nguyên văn trong thư mục tập):** `awk -F'|' '/^\| [0-9]/{print $4}' script.vi.md | wc -w` = **299**; header ghi 299 → khớp; ≤ 330 (dư 31). Mật độ: nhịp 3 = 38 âm tiết/9s (~253/phút), nhịp 4 = 58/14s (~249/phút), khớp lời header; QA bấm giờ như đã ghi. **Đạt.**
- **Concept xóm:** VO dùng "Làng giờ có năm xóm", "Các xóm bên", "báo tin cho các xóm". Không còn "thị trấn", số dân, "các làng", "làng bên" ở VO/on-screen/visual (grep chỉ còn trong dòng lịch sửa). Tên: ông Sành, bà Tơ (khớp season-2 §4), anh Tuần (trương tuần, đèn lồng), Cam (trưởng trạm thư, khăn đỏ, túi chàm), ông Lành (thủ bạ, sổ), bác Thiết (thợ rèn), cụ Bá (trưởng làng) khớp `cast.md`. Quy ước ẩn dụ giữ (cuộn lệnh dấu đỏ, không thẻ tre/hòm thư/số hiệu/bảng; mõ chỉ ở nhịp 6). **Đạt.**
- **Nối ds57:** ds57 nhịp 14 "một đêm, đơn trễ hàng loạt. Cả làng chạy ra, mỗi người sửa một kiểu" ↔ ds58 nhịp 1–3 (đêm, trống dồn, biển ở cổng chợ ở visual nhịp 2). Khớp, kể cả "Làng giờ có năm xóm" của ds57 nhịp 2.
- **Nối ds59:** ds58 nhịp 12 (sáng hôm sau cả làng họp; bác Thiết cúi đầu, không chỉ tay/quát) ↔ ds59 nhịp 1–2 ("khớp hình teaser ds58 nhịp 12", "cái trống đã ngừng, ds58", "Làng giờ có năm xóm"). Tên tập sau = outline hàng 59. Khớp.
- **Kiểm từng ⚠ (season-2 §2.5):** ⚠ 58 đạt (trên); ⚠ "chặn trước, tìm sau" đã hạ thành "ưu tiên" kèm giữ bằng chứng, đạt; ⚠ "tập trước/định vai trước" dùng "nên", đạt.
- **Code:** không có code; `research/code/README.md` xác nhận. **Hook:** "Đêm ấy, ai cũng chạy đi sửa. Mà chẳng ai nghe ai." được nhịp 3 chứng minh, không hứa quá. **Tiêu đề** "Đêm ai cũng chạy đi sửa" khớp.
- **Bảo mật/PII/ẩn danh:** không EXPERIENCE; không tên hãng, sản phẩm, công cụ ứng phó, sự cố thật; FEMA/NIMS/NIST chỉ là nguồn công khai; không exploit/CVE; luật 9 không áp dụng (phòng thủ/tổ chức). Luật 10–11 thuộc storyboard/QA/publish, chưa phát sinh. **Đạt.**
- **Nguồn hạng:** mỗi giải pháp có ít nhất một nguồn A (S1–S4); S6 (B) chỉ bổ trợ; S5 (đã rút) không dùng trên video. Lưu ý: S1 vẫn phải đọc qua bản Wayback (đã khớp nguyên văn); caption dùng DOI NIST + trang training.fema.gov như đã ghi.

## Danh sách lỗi và đề xuất (không chặn)
- **M1 (minor, nhịp 7 nhãn):** nhãn "FACT [S1][S3]; vế chia vai FACT [S1][S4]" gọi vế "ví dụ chia vai" là FACT; thực chất là cách gom của tập (có nguồn từng vai). Đề xuất đổi nhãn thành "ví dụ (cách gom của tập), từng vai có nguồn [S1][S4]". Không ảnh hưởng VO.
- **M2 (minor, nhịp 11):** nhãn OPINION chỉ nằm trong script; trên video là cartouche câu kết series, không kèm cụm đánh dấu quan điểm. Theo mọi tập trước và vì là câu kết do chủ series duyệt, chấp nhận; nếu muốn chặt hơn thì storyboard giữ đúng vai trò câu kết, không trình bày như số liệu.
- Ghi chú truyện (không phải lỗi sự thật): nhịp 3 người trong làng không nghe ai dù chỉ huy đã được cử từ trước; nhịp 4 "cụ Bá bước ra sân đình" xử lý bằng việc cụ nhắc/đứng sau vai đã treo. Storyboard cần diễn rõ để người xem không hiểu "vai có sẵn nhưng không ai dùng" là chuyện lạ.

## Tổng kết vòng 3
- Blocker: 0 · Major: 0 · Minor: 2 (M1, M2, không chặn).
- **Verdict: passed.** Việc còn lại ngoài gate: thu lại VO nhịp 2, 3, 4 và sinh lại captions/words/cues theo v1.2–v1.3 (status cũ đã ghi); chưa có file VO/video trong thư mục tập nên chưa có gì lệch.
