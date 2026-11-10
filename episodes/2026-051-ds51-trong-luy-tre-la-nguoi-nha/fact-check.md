# Fact-check — 2026-051-ds51-trong-luy-tre-la-nguoi-nha

> **Ghi chú 2026-11-03 (concept xóm):** các trích dẫn VO/tên cũ bên dưới (thị trấn, mốc dân số, "làng Lụa"...) là lịch sử của lần kiểm trước; script đã đổi (xem "Lịch sử sửa" trong `script.vi.md`). Kết luận kỹ thuật không đổi nhưng cần fact-check lại các câu VO đã đổi.

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-11-01
- **Kết quả:** v1 **failed** (0 blocker · 1 major · 6 minor) → re-check v2 **passed** (0 blocker · 0 major · 3 minor)

Phương pháp: mình tự mở lại nguồn, không dựa vào phần tóm tắt của researcher.
- S1 (NIST SP 800-207), S2 (SP 800-207A), S3 (SP 1800-35): tải lại PDF từ nvlpubs.nist.gov vào thư mục tạm, kiểm SHA-256 (**khớp cả ba** với `research/code/README.md`), chuyển bằng `pdftotext` rồi grep từng câu trích. Các câu dùng làm căn cứ cho script đều có **nguyên văn**: "further lateral movement is unhindered", "limit internal lateral movement", "not a single architecture but a set of guiding principles", "wholesale replacement of technology", "hybrid zero trust/perimeter-based mode", "perimeter firewalls provide strong internet gateways", "broad collection of resources once on the internal network", "all subsequent resource requests are assumed to be equally valid", "Network location alone does not imply trust", "granted on a per-session basis", "sometime recently", "will not automatically grant access to a different resource", "may still be able to access resources for which the account has been granted access", "key components of the entire enterprise", "can lead to usability issues", ICAM (tenet 6), "business processes that have not had ZTA tenets applied" (B.4.5), "not to anonymous public…". S2: "short-lived cryptographically verifiable identity credential", "highly disruptive", "not allowing the connections to be very long", "Service to service authorization" (ID-SEG-REC-3), "authenticate the credential at each hop". S3: "often assumed to be implicitly trusted"; "a set of concepts and principles, not … a set of technical specifications" (bị ngắt trang ở tr. 6, câu vẫn nguyên).
  - Sai chính tả nhỏ trong sources.md: S1 viết "nonhuman entities", không có gạch nối. Không ảnh hưởng gì.
- S4 (NCSC): tải lại repo `ukncsc/zero-trust-architecture`. Có nguyên văn "Requests between services also need to be authenticated" (P5), "Each request for data or services should be authorised against a policy", "Protect the policy engine" (P4), và trong Introduction: "everything and everyone already on the network is trusted" … "zero trust won't completely remove the threat". Mình đối chiếu thêm với trang web có thẩm quyền (introduction-to-zero-trust) qua WebFetch, hai câu về lateral movement và câu "Just because you're connected to a network…" đều khớp.
- S5, S6, S7: chỉ dùng bổ trợ (S5, S7) hoặc không dùng (S6). Mình không tải lại vì không nhịp nào chỉ dựa vào chúng. Mọi nhịp có [S5] hoặc [S7] đều có thêm nguồn A đi kèm.
- Độ dài: mình chạy nguyên lệnh của bible §6 trong repo (locale mặc định) và ra **323**, ≤ 330, khớp số người giao việc đo.
- Liên tục: đã đọc ds27 v-final, ds36 (script + fact-check, có F4/F6), ds50 script (teaser nhịp 14), brief ds52 (chưa có script), outline-s2 hàng 46, 50, 51, 52 và các ⚠, bible §2/§6/§7, season-2 §2/§3. ds46 chưa có script nên mình chỉ đối chiếu với outline hàng 46.

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Cổng soi thẻ bài kỹ. Vậy mà người lạ vẫn đi khắp xóm Chợ." · on-screen "Cổng kiểm kỹ, người lạ vẫn đi khắp nơi" | Hook | ASSUMPTION | — | Được nhịp 3–4 chứng minh (vấn đề) và nhịp 5, 7–8 trả lời (kèm giới hạn). Không hứa "chặn hết". Không clickbait. | — | — |
| 2 | "Thị trấn Đình Sinh năm ấy có mười lăm nghìn người." | Nhịp 2 | ASSUMPTION | — | Nằm trong khoảng ~10.000–20.000 của season-2 §3, **nhưng** ds47 và ds50 đã ghi 17.000. Dân số đi lùi. | minor | F5 |
| 3 | "vào trong luỹ tre rồi thì là người nhà. Đình, phường không hỏi ai. Kho có sổ quyền, nhưng chỉ tra tên tự xưng." | Nhịp 3 (VO + on-screen) | ASSUMPTION | (S1 §2 tr. 5) | Phần kho khớp ds27 (cách (a)) và đúng vùng tin ngầm của S1. **Phần "phường không hỏi ai" mâu thuẫn với ds36**: VO ds36 nhịp 6 "Phường vẫn tự xem sổ quyền", on-screen "Phường vẫn giữ sổ quyền", nhịp 11 "service vẫn nên tự kiểm", và ⚠ 36 (gateway không thay authZ ở service). | **major** | F1 |
| 4 | "Một hôm, người lạ lọt vào trong luỹ. Xưng một cái tên có trong sổ, vào được kho. Rồi đi khắp đình, phường, chẳng ai hỏi." | Nhịp 4 | ASSUMPTION | (S1 §1, S4 Intro) | Không mô tả cách lọt vào (luật 9, đạt). "Đi khắp phường, chẳng ai hỏi" vướng cùng lỗi với #3. | (gộp F1) | F1 |
| 5 | "cửa nào cũng soi thẻ bài, tra sổ quyền, kể cả người trong luỹ. Thẻ bài cấp sẵn, dùng đến hết buổi. Vào được kho chưa chắc vào được phường rèn. Giá: đi đâu cũng trình thẻ." · "Cổng, luỹ vẫn giữ" | Nhịp 5 | ASSUMPTION | (S1 tenet 2, 3, 6; S2 REC-2/4; S4 P5) | Ánh xạ đúng: PEP trước từng tài nguyên, credential đã cấp được soi chứ không cấp lại, ngắn hạn, least privilege, giữ biên, có nói giá. Visual "Người lạ không có thẻ bài" lệch với hình teaser ds50 (người lạ qua cổng "đã soi thẻ bài"). Visual "thẻ bài cấp ở nơi cấp thẻ ở đình (nhắc ds46)": theo outline, ở ds46 nơi cấp viết **tờ** có dấu, không phải thẻ bài. | minor | F4, F6 |
| 6 | "Trong hệ thống, cách cũ là bảo vệ theo biên, perimeter: ở trong mạng thường được tin ngầm." · on-screen "trong mạng = vùng **thường** được tin ngầm (`implicit trust zone`)" | Nhịp 6 | FACT | S1 §2 tr. 4–5; S3 §7.1; S4 Intro | **verified.** S3: "often assumed to be implicitly trusted"; S1: "broad collection of resources once on the internal network"; S1 §2.2 #1 ngầm cho thấy perimeter coi cả mạng là implicit trust zone. Có chữ "thường" ở cả VO lẫn on-screen. | — | — |
| 7 | "Kẻ lọt vào dễ đi sang chỗ khác, gọi là lateral movement." · "`lateral movement` = đi ngang sang tài nguyên khác" | Nhịp 6 | FACT | S1 §1; S4 Intro; S3 §7.1; S7 (B) | **verified.** S1 "further lateral movement is unhindered"; S4 "gain a foothold … and then move laterally". Chỉ có định nghĩa, không có kỹ thuật. Chữ "dễ" nhẹ hơn "unhindered", vẫn đúng. | — | — |
| 8 | "Zero trust: không tin chỉ vì ở trong mạng." · "không tin **chỉ vì** vị trí mạng" | Nhịp 7 | FACT | S1 Abstract ("based solely on"), tenet 2 | **verified.** Có chữ "chỉ vì", không biến thành "vị trí vô nghĩa" (S2 Limitations). | — | — |
| 9 | "Mỗi lần vào một tài nguyên đều phải xác thực và xét quyền, theo phiên ngắn, chỉ đủ quyền cần dùng." · `authentication` + `authorization` · `per-session` · `least privilege` | Nhịp 7 | FACT | S1 Abstract, tenet 3, tenet 6; S2 REC-2, REC-4; S4 P4 | **verified.** S1 tenet 6: "All resource authentication and authorization are dynamic and strictly enforced before access is allowed". Tenet 3: per-session, least privilege, quyền vào tài nguyên này không tự cho vào tài nguyên khác. "Ngắn" theo S2 REC-2 ("not allowing the connections to be very long"). Không ngụ ý "đăng nhập lại ở mỗi cửa", vì có "theo phiên" và visual **trình** thẻ đã cấp. Câu hỏi của scriptwriter về chữ "xác thực": xem mục riêng bên dưới. | — | (F7, không bắt buộc) |
| 10 | "Nó hạn chế kẻ lọt vào đi lại, không chặn hết: ai có thông tin đăng nhập thật vẫn vào được chỗ tài khoản ấy được phép." | Nhịp 8 | FACT | S1 §1, §5.3; S4 Intro | **verified.** S1 §5.3: "an attacker with valid credentials … may still be able to access resources for which the account has been granted access"; S4: "won't completely remove the threat". Không dùng câu mạnh của S3 §7.1. | — | — |
| 11 | "Đây là tập nguyên tắc kiến trúc, không phải món mua về là xong." | Nhịp 9 | FACT | S1 §1, §7; S3 §3 | **verified (diễn giải đúng).** Không đặt "not a product" trong ngoặc như trích NIST. Không dùng câu khảo sát 2020 (B.3.3). Hình hộp quà gạch chéo không nêu hãng nào. | — | — |
| 12 | "Tường lửa ở biên thường vẫn giữ." · "thường chạy **lai**: zero trust + biên" · nhãn `perimeter firewall` | Nhịp 9 | FACT | S1 §1, §2 tr. 4, §7 | **verified.** S1: "perimeter firewalls provide strong internet gateways"; "Most enterprise infrastructures will operate in a hybrid zero trust/perimeter-based mode"; §7 "for an indefinite period". Có "thường". | — | — |
| 13 | "Cái giá: có thể chậm và phiền hơn, và cả hệ thống dựa vào nơi quản lý danh tính, nơi quyết quyền." · `identity management` & `policy engine` | Nhịp 10 | FACT | S2 REC-2 (ghi chú); S1 §3.3.1, tenet 6, §5.1, §5.2; S4 P4 | **verified.** "Có thể chậm" theo S2 ("highly disruptive from the point of view of application transaction response"). "Phiền" theo S1 §3.3.1 ("can lead to usability issues"). "Dựa vào" theo S1 §5.1 ("key components of the entire enterprise"), §5.2, S4 P4. Không có con số. | — | — |
| 14 | "Khác với làng ở chỗ: đi qua các cửa không chỉ có người. Service gọi service cũng phải xác thực và xét quyền." | Nhịp 11 | FACT | S4 P5; S2 REC-2, REC-3; S1 §1 | **verified.** S4 P5: "Requests between services also need to be authenticated"; S2 REC-3 "Service to service authorization"; S1: subject gồm "applications and other nonhuman entities". Nguồn A, đạt season-2 §2.1. Không lặp ý "kiểm ở mọi yêu cầu" của ds27. Visual giữ mũi tên Rèn → Than đi thẳng, không qua gateway, chỉ thêm chốt trước ô Than, nên khớp ⚠ 36 và ds36 F6. | — | — |
| 15 | "Đã vào trong luỹ tre chưa có nghĩa là được tin ở mọi cửa." | Câu kết | OPINION | (S1 §2 "never granted implicitly but must be continually evaluated") | Câu của series, đúng nguyên văn outline, đúng về kỹ thuật, có nhãn OPINION. Không nói "không tin ai". | — | — |
| 16 | "Nhưng rồi… kiểm nhiều cửa rồi, một cửa sơ hở thì sao?" · "Tập sau: Bảy lớp rào quanh kho lương" | Teaser | ASSUMPTION | (S1 B.4.5) | Khớp outline hàng 51 và tên tập hàng 52. ds52 chưa có script. Brief ds52 mở bằng "làng mong một cách duy nhất chặn hết", nối được. ⚠ 52 để ds52 kiểm. | — | — |
| 17 | Thuật ngữ trên màn hình (perimeter, implicit trust zone, lateral movement, zero trust, authentication, authorization, per-session, least privilege, perimeter firewall, identity management, policy engine, service) | Nhịp 6–11 | FACT | S1, S2, S4 | Đúng tên khái niệm chuẩn. Không có tên sản phẩm, hãng hay vụ xâm nhập nào. | — | — |
| 18 | Header: "Lệnh bible §6 … **chưa chạy** … Người tiếp theo phải chạy nguyên lệnh và ghi kết quả vào đây" | Header | — | season-2 §2.4 | Lệnh ra **323** (≤ 330), đạt. Nhưng season-2 §2.4 yêu cầu ghi kết quả lệnh vào header. | minor | F2 |
| 19 | Outro "Follow kênh và ấn thích để không bỏ lỡ video mới!" | Đuôi tập | — | outro.vi.txt | Đúng bible §5, không tính vào số âm tiết, không gắn nhãn. | — | — |

## Danh sách lỗi và đề xuất sửa

| # | Mức độ | Nhịp | Vấn đề | Đề xuất sửa (scriptwriter quyết câu chữ) |
|---|---|---|---|---|
| **F1** | **major** | 3, 4 (VO, on-screen, visual) + Ý chính/ghi chú | "Đình, phường không hỏi ai" và "đi khắp đình, **phường**, chẳng ai hỏi" (visual: "qua phường rèn, phường nồi; cửa nào cũng mở"). ds36 đã cho phường **tự xem sổ quyền**: VO nhịp 6, on-screen "Phường vẫn giữ sổ quyền", visual "trong phường rèn, người giữ cửa kho vẫn mở sổ quyền", nhịp 11 "service vẫn nên tự kiểm". Đây cũng là ⚠ 36. Đây là cùng loại lỗi liên tục mà researcher xếp **major** với ds27 (notes §5 #2): người xem mùa 2 thấy phường có sổ quyền ở ds36, sang ds51 lại thấy phường không hỏi gì. Về kỹ thuật, nó còn ngầm dạy rằng service bên trong không cần authZ, trái bài học ds36. | Dùng cách (a) cho cả kho **và** phường: "Kho, phường có sổ quyền, nhưng chỉ tra tên tự xưng. Đình không hỏi ai." Nhịp 4: "Xưng tên người có trong sổ, vào được kho, sang cả phường." (hoặc tương đương). On-screen nhịp 3–4 đổi theo. Visual: ở cửa phường rèn, phường nồi, người giữ cửa dò sổ theo tên rồi gật, không nhìn thẻ. Hook vẫn đúng ("người lạ vẫn đi khắp thị trấn"). Sửa luôn câu "đình, phường không hỏi gì" trong Ghi chú cho fact-checker. Ghi chú: outline hàng 51 và brief cũng viết "đình, phường thì không hỏi gì", nên đề xuất người giữ outline sửa cột tương ứng. |
| F2 | minor | Header | Chưa ghi kết quả lệnh bible §6 (season-2 §2.4). | Ghi "Lệnh bible §6 (locale mặc định): **323**", bỏ câu "chưa chạy". Nếu sửa F1 thì chạy lại lệnh. |
| F3 | minor | 2 (visual) | Địa lý lệch với ds36. ds36 nhịp 2: thị trấn "tràn ra ngoài cổng làng cũ", phường "toả ra ngoài luỹ tre cũ", cổng làng cũ "nằm lọt giữa thị trấn", ông Cổng chuyển sang ngồi ở **trạm** (ds36 F4). ds51 lại vẽ "cổng làng, luỹ tre bao quanh (vẫn nguyên), trạm ở cổng thị trấn; bên trong là kho, đình, các phường", tức có hai cổng, và phường nằm trong luỹ cũ. | Vẽ **một** luỹ tre bao quanh cả thị trấn (luỹ "phải tự dựng" của ds36 nhịp 12), cửa ngoài là trạm ở cổng thị trấn, ông Cổng soi thẻ bài ở trạm (hook và nhịp 5 cũng thế). Cổng làng cũ, nếu có, chỉ là cảnh nền bên trong. VO không đổi. |
| F4 | minor | 5 (visual) | "Người lạ **không có thẻ bài** đứng lại trước cửa kho" lệch với teaser ds50 nhịp 14 (người lạ qua cổng làng "đã soi thẻ bài"). | Cho người lạ trình một thẻ bài **không đúng tên đã xưng** (hoặc thẻ của chính hắn, không có tên trong sổ quyền kho), người giữ cửa lắc đầu. Cách này khớp ds50, và nói đúng ý: soi thẻ thì không còn "xưng tên là vào" được nữa. |
| F5 | minor | 2 (VO + cartouche) | 15.000 người đứng sau ds47 = 17.000 và ds50 = 17.000. Dân số đi lùi, trái ý "lớn dần" (bible §2, season-2 §3). | "mười bảy nghìn" (giữ nguyên số âm tiết) hoặc lớn hơn, ≤ ~20.000. |
| F6 | minor | 5, 10 (visual) | "Thẻ bài … cấp ở nơi cấp thẻ ở đình (nhắc ds46)". Theo outline hàng 46, nơi cấp ở đình viết **tờ có dấu, hạn ngắn**, không phải thẻ bài. Nếu ds46 dựng đúng outline thì hai hình cho cùng một thứ (credential do IdP cấp) sẽ lệch nhau. Ngoài ra nhịp 3–4 đang cho người lạ đi qua "gian giữ sổ ở đình" mà không ai hỏi. Gian này đặt cạnh nơi cấp thẻ, nên dễ đọc thành "kẻ gian vào được nơi cấp thẻ", một ý lớn hơn hẳn bài này. | Khi ds46 có script, storyboard thống nhất **một** hình (thẻ bài do nơi cấp ở đình phát, hoặc tờ có dấu). Ở ds51, để gian giữ sổ tách khỏi nơi cấp thẻ, hoặc thay "đình" ở nhịp 3–4 bằng nhà ông Thủ Bạ (bible §2: nơi giữ sổ sách). |
| F7 | minor (không bắt buộc) | 7 | Câu hỏi của scriptwriter về chữ "xác thực". | **Giữ "xác thực".** Lý do: (1) khớp on-screen `authentication` và định nghĩa ds27 nhịp 7; (2) S1 tenet 6 viết đúng như vậy ("All resource authentication and authorization … before access is allowed"), và S2 REC-4 nói "authenticate the credential at each hop", nghĩa là soi một credential đã cấp **vẫn là xác thực**; (3) "theo phiên ngắn" cùng visual **trình** thẻ đã cấp đã chặn cách hiểu "đăng nhập lại". Ngược lại, "kiểm danh tính" **không** cùng số âm tiết (3 so với 2), mất mối nối với thuật ngữ trên màn hình, và cũng có thể bị hiểu là "chứng minh lại mình là ai". Nếu muốn chắc hơn, có thể thêm một dòng nhỏ trên màn hình: `authentication` (soi thẻ đã cấp, **không** đăng nhập lại). Không cần đổi VO. |

## Kiểm từng ⚠ (season-2 §2.5)

| ⚠ (outline-s2 hàng 51 + ghi chú) | Ở đâu trong script | Kết quả |
|---|---|---|
| Zero trust là tập nguyên tắc, không phải món mua về là xong | Nhịp 9 VO + on-screen, Takeaway | **Đạt.** Diễn giải đúng S1 §1, §7 và S3 §3. Không gán nguyên văn "not a product" cho NIST, không nêu hãng, không dùng khảo sát 2020. |
| Cấp quyền theo phiên, không ngụ ý "đăng nhập lại ở mỗi cửa" | Nhịp 5 ("thẻ bài cấp sẵn, dùng đến hết buổi"; visual trình thẻ đã cấp, không làm thẻ mới), nhịp 7 ("theo phiên ngắn", `per-session`, thẻ đồng hồ cát) | **Đạt.** Khớp S1 tenet 3 ("sometime recently") và S2 REC-4. Xem F7 về chữ "xác thực" (giữ nguyên được). |
| Không "chặn hết": kẻ cầm thẻ hợp lệ vẫn vào được phần thẻ đó cho phép | Nhịp 8 VO + on-screen + visual (chấm cầm thẻ thật qua đúng chốt được phép) | **Đạt.** Khớp S1 §5.3 và S4. |
| Không vẽ dỡ cổng / phá luỹ | Nhịp 2, 5 ("Cổng, luỹ vẫn giữ"), 7 ("vòng nét đứt vẫn còn"), 9 (`perimeter firewall`), 12 | **Đạt.** Có nói rõ chạy lai (S1 §1, §7). Riêng địa lý luỹ cần chỉnh theo F3, nhưng không phải dỡ luỹ. |
| Brief: "thường/mặc định" cho tin ngầm | Nhịp 6 VO + on-screen | **Đạt** (S3 "often"). |
| Không số liệu | Toàn tập | **Đạt.** Chỉ có dân số minh hoạ (ASSUMPTION). "Dùng đến hết buổi" là thời gian của làng, không phải thời lượng phiên thật; không dùng "15–30 phút" của S2. |
| Quy ước ẩn dụ: chỉ "thẻ bài" + "sổ quyền"; tiếng mõ chỉ ở chỗ lật | Toàn tập | **Đạt.** Không có thẻ tre, dấu, giấy uỷ quyền hay hòm thư. Tiếng mõ chỉ ở nhịp 6. (Xem F6 về hình ds46.) |
| ⚠ 36: service gọi service không bắt buộc qua gateway; gateway không thay authZ ở service | Nhịp 11 (mũi tên Rèn → Than đi thẳng + chốt kiểm); nhịp 3–4 | Nhịp 11 **đạt**. Nhịp 3–4 **không đạt** về liên tục vì cho phường không có kiểm quyền → **F1**. |

## Tiêu chuẩn mùa 2 (season-2 §2)
- Mỗi giải pháp có ≥ 1 nguồn A mà mình đã tự mở lại:
  - Bỏ tin ngầm theo vị trí: S1 Abstract, tenet 2.
  - Xác thực và xét quyền ở mỗi tài nguyên: S1 tenet 3, 6; S4 P4.
  - Theo phiên, ngắn hạn: S1 tenet 3; S2 REC-2, REC-4.
  - Least privilege: S1 tenet 3.
  - Hạn chế lateral movement, không chặn hết: S1 §1, §5.3; S4.
  - Không phải sản phẩm: S1 §1, §7; S3.
  - Giữ biên, chạy lai: S1 §1, §2, §7.
  - Cái giá: S1 §3.3.1, §5.1, §5.2; S2; S4 P4.
  - **Đạt.**
- Nhịp "Khác với làng" có nguồn A (S4 P5, S2 REC-2/3, S1 §1). **Đạt.**
- Độ dài: lệnh bible §6 = **323** ≤ 330. **Đạt** (header chưa ghi, xem F2). QA bấm giờ bằng Thanh Bình.
- Hạng nguồn: đồng ý với researcher (S1–S4 = A; S5, S7 = B, chỉ bổ trợ; S6 không dùng).

## Liên tục series
- **ds27:** kho có sổ quyền, chỉ tra tên tự xưng (cách (a)). Khớp, không có câu "kho không ai hỏi". "Tào — kho lương" và least privilege ở nhịp 5 khớp ds27.
- **ds36:** mũi tên Rèn → Than không qua gateway, khớp. Phường có sổ quyền ở ds36 nhưng ds51 cho "phường không hỏi ai" → **F1 (major)**. Địa lý luỹ/cổng/trạm → F3.
- **ds46:** chưa có script. Hình credential ở nơi cấp ở đình có thể lệch → F6.
- **ds50 → ds51:** teaser ds50 ("người lạ đã lọt vào trong luỹ tre, kho chẳng soi lại thẻ bài: trong luỹ là người nhà") khớp hook và nhịp 3. Visual teaser ds50 cho người lạ qua cổng "đã soi thẻ bài" → F4. Dân số → F5.
- **ds51 → ds52:** teaser khớp outline. ds52 chưa có script nên chưa kiểm được hook ds52.

## Code
- Không có code trên màn hình. `research/code/README.md` chỉ ghi môi trường và mã băm. Mình tải lại S1–S3 và **mã băm khớp**, nên không có gì khác để chạy.

## Hook & tiêu đề
- Hook #1 được nội dung chứng minh (nhịp 3–4), giải pháp có giới hạn (nhịp 8). Tiêu đề "Trong luỹ tre là người nhà?" là câu hỏi được nhịp 5–12 trả lời. Không clickbait.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm hay PII. Không có tên công ty, sản phẩm hay vụ xâm nhập thật trên video. BeyondCorp chỉ ở mức nguồn bổ trợ.
- [x] Checklist ẩn danh: không áp dụng (không có EXPERIENCE).
- [x] Checklist bảo mật: nội dung chỉ ở mức phòng thủ và nguyên tắc. Không có kỹ thuật lateral movement (không dùng danh sách S7), không mô tả cách người lạ lọt vào, không có exploit, payload hay CVE. "Xưng một cái tên có trong sổ" là lỗi thiết kế của làng ở mức truyện, giống ds27, không phải hướng dẫn giả danh.
- [x] Người lạ mặt trống, không gắn với làng, vùng miền hay nhóm người nào.

## Tổng kết
- Blocker: 0 · **Major: 1** (F1) · Minor: 6 (F2–F6, F7 là khuyến nghị không bắt buộc)
- **Verdict: failed.** Phần Engineering (nhịp 6–11) đúng với nguồn A và đạt cả bốn ⚠ của hàng 51. Lỗi chặn gate là F1, chỉ nằm ở vài chữ của nhịp 3–4: cho phường cũng tra sổ quyền theo tên tự xưng như kho. Nên sửa luôn F2 (header), F5 (dân số) và F3/F4 (visual) trong cùng lượt, rồi gửi re-check.

## Re-check (v2) — 2026-11-01

- **Script đã kiểm:** script.vi.md (v2). Mình chạy lại lệnh bible §6 (locale mặc định) và ra **321** ≤ 330, khớp số coordinator đo.
- Phương pháp: đọc lại cả 13 nhịp, Takeaway, ghi chú và changelog. Đối chiếu brief ("Ghi chú sau research" đã sửa), outline-s2 hàng 51 (đã sửa: "kho và phường có sổ quyền … chỉ tra tên tự xưng; đình thì không hỏi gì"), ds46 script v-final (fact-check passed) cho F6. Các nhịp Engineering 6, 8–11 không đổi VO nên các verdict FACT của vòng 1 vẫn giữ (nguồn S1–S4 đã mở lại ở vòng 1).

| Lỗi vòng 1 | Trạng thái | Ghi chú |
|---|---|---|
| F1 (major) phường "không hỏi ai" | **resolved** | Nhịp 3: "Kho, phường có sổ quyền, nhưng chỉ tra tên tự xưng. Đình không hỏi ai." Nhịp 4: "vào được kho, sang cả phường. Ở đình, chẳng ai hỏi." On-screen và visual theo (người giữ cửa phường dò sổ theo tên, không nhìn thẻ). Khớp ds36 nhịp 6/11 và ⚠ 36, vẫn đúng vùng tin ngầm S1 §2 tr. 5. Hook vẫn được chứng minh. Brief và outline đã sửa theo. |
| F2 (minor) header | **còn mở → N1** | Header ghi 323 (v1) và nhờ người re-check thay bằng số v2. Số v2 = **321**. |
| F3 (minor) địa lý | resolved | Một luỹ bao xóm Chợ (v2.3: không bao cả năm xóm), cửa ngoài là trạm, ông Cổng ở trạm, cổng làng cũ chỉ là nền. Khớp ds36 nhịp 2, 12 và F4 của ds36. |
| F4 (minor) người lạ "không có thẻ" | resolved (xem N3) | Người lạ đưa thẻ bài mang tên khác, khớp teaser ds50. |
| F5 (minor) dân số | resolved | 17.000, bằng ds47/ds50, không đi lùi. |
| F6 (minor) hình credential ds46 | **resolved, kèm ghi chú N2** | Xem phân tích bên dưới. Gian giữ sổ sách ở đình đã tách khỏi bàn nơi cấp; người lạ không tới bàn ông Lành. |
| F7 (khuyến nghị) "xác thực" | resolved | Giữ "xác thực", thêm dòng nhỏ "`authentication` ở đây: soi thông tin đã cấp, **không** đăng nhập lại". Đúng S1 tenet 6, S2 REC-4. |

### F6: "tờ có dấu của đình" — kiểm với ds46, zero trust và quy ước "dấu"
- **Khớp ds46:** thẻ bài chỉ trình **một lần** ở nơi cấp ở đình (ông Lành). Nơi ấy viết tờ có dấu đỏ, có đồng hồ cát và không ghi con số. Nơi nhận treo sẵn mẫu dấu của đình rồi so dấu. Cả bốn chi tiết đều trùng ds46 nhịp 4–6, 9–10 (IdP cấp token có chữ ký, nơi nhận kiểm bằng khoá nhận trước). Quyền vào đâu thì từng cửa tự tra sổ quyền, trùng câu kết ds46 ("mỗi làng vẫn tự quyết").
- **Đúng zero trust:** tờ hạn ngắn được soi ở mỗi cửa là đúng S2 ID-SEG-REC-4 ("short-lived end user credentials … a locally authenticatable token … authenticated at each hop") và REC-2 ("short-lived cryptographically verifiable"). Mỗi cửa vẫn quyết quyền riêng ("Vào được kho chưa chắc vào được phường rèn"), đúng S1 tenet 3: quyết định truy cập theo phiên, theo từng tài nguyên, và "will not automatically grant access to a different resource". Không ngụ ý đăng nhập lại, vì thẻ bài chỉ trình một lần ở đình. "Dùng đến hết buổi" là thời gian của làng (ASSUMPTION), không phải thời lượng phiên thật.
- **"Dấu" chỉ mang nghĩa chữ ký:** tờ có dấu, mẫu dấu, so dấu đều là chữ ký số và khoá kiểm (season-2 §5, bible §4). Không có chỗ nào dùng "dấu" cho hash hay cho xác thực người. "Con dấu đỏ góc tranh" là yếu tố hình cố định của series, không phải phát biểu. Ghi chú trong brief "chỉ thẻ bài, không dấu" đã được ghi rõ ở script là viết trước ds46. **Đạt.**
- **N2 (minor, storyboard):** ở ds46, mỗi tờ **ghi tên một làng** và chỉ dùng **một lần** ("tờ chưa dùng lần nào"). Ở ds51, một tờ dùng được ở nhiều cửa cho tới hết buổi. Về kỹ thuật thì không sai: token ở ds46 là ID Token/assertion dùng một lần cho một RP, còn ds51 là credential ngắn hạn dùng lại trong phiên và kiểm ở mỗi chặng (S2 REC-4). Nhưng người xem ds46 có thể thấy luật làng đổi. Đề xuất: trên tờ ghi "thị trấn Đình Sinh" (phạm vi), còn người giữ cửa ở ds51 **không** tích ô "chưa dùng" mà chỉ so dấu, tên, hạn. Không cần đổi VO.

### Lỗi còn lại (đều minor)
| # | Mức độ | Nhịp | Vấn đề | Đề xuất |
|---|---|---|---|---|
| N1 | minor | Header | Chưa ghi số đo v2. | Ghi "lệnh bible §6 (v2): **321**". |
| N2 | minor | 5, 7 (visual) | Tờ dùng nhiều cửa và lâu hơn so với luật "một tờ một làng, một lần" ở ds46. | Như trên. Chuyển cho storyboarder. |
| N3 | minor | 5 (visual) | Cửa giờ soi **tờ**, mà người lạ lại đưa **thẻ bài** tên khác. Vẫn bị từ chối nên không sai, nhưng hình hơi lệch luật mới. | Cho người lạ đưa thẻ bài thay vì tờ, cửa lắc đầu vì "phải có tờ của đình"; hoặc cho hắn đưa tờ mang tên khác tên đã xưng. Storyboarder chọn. |

### Tổng kết re-check
- Blocker: 0 · Major: 0 · Minor: 3 (N1–N3)
- **Verdict: passed.** Nên sửa N1 trước khi dựng VO. N2 và N3 chuyển cho storyboarder. QA bấm giờ bằng Thanh Bình (321).

## Re-check (v2.3) — 2026-11-10

- **Script đã kiểm:** script.vi.md (v2.3, sửa 2026-11-03: luỹ tre chỉ bao xóm Chợ; VO nhịp 1 "đi khắp xóm Chợ", nhịp 5 "kể cả người trong luỹ", nhịp 2 "Trong luỹ tre là kho lương, đình và bốn phường.").
- **Người/agent kiểm:** fact-checker (độc lập).
- **Độ dài:** chạy nguyên lệnh bible §6 trong thư mục tập, locale mặc định (`awk -F'|' '/^\| [0-9]/{print $4}' script.vi.md | wc -w`) ra **319** ≤ 330, khớp header. Chạy thêm `LC_ALL=C` và `LC_ALL=en_US.UTF-8`: cùng 319. Theo nhịp: 14·10·25·25·47·32·30·27·21·22·23·14·12 (đếm bằng `NF` của awk cho 302, thấp hơn lệnh 17, đúng chiều "đếm tay thấp hơn" của season-2 §2.4; số tính là số của lệnh).
- **Nguồn:** không mở thêm nguồn mới vì không câu kỹ thuật nào đổi. Mình tải lại S1 (SP 800-207), SHA-256 `0290d6ec…5e03d` **khớp** `research/code/README.md`, rồi grep lại các câu dùng làm căn cứ cho ⚠ 51: "trust is never granted implicitly but must be continually evaluated", "Network location alone does not imply trust", "granted on a per-session basis" + "sometime recently", "should not rely on implied trustworthiness…", "further lateral movement is unhindered", "may still be able to access resources for which the account has been granted access", "ZT is not a single architecture but a set of guiding principles", "hybrid zero trust/perimeter-based mode", "can lead to usability issues", "key components of the entire enterprise". Đều có nguyên văn. Các câu S2/S3/S4 đã kiểm ở vòng 1 và không đổi (người giao việc báo đã tự mở lại, mình không nghi ngờ gì thêm).
- **Link:** `script.vi.md`, `brief.md` không có URL; chỉ có link trong `research/sources.md`.
- **Đối chiếu:** ds27 (script), ds36 (script + fact-check), ds46 (script), ds50 (script + fact-check), ds52 (script, hook/nhịp 3/5), outline-s2 hàng 36/46/50/51/52, season-2 §1–§5, bible §2–§7 và cast.md, brief.md, research/notes.md, research/sources.md.

### Các nhịp/chỗ đã đổi ở v2.3

| Chỗ | Nguyên văn (v2.3) | Kiểm | Kết quả |
|---|---|---|---|
| Hook / nhịp 1 | VO "Cổng soi thẻ bài kỹ. Vậy mà người lạ vẫn đi khắp xóm Chợ." · on-screen "Cổng kiểm kỹ, người lạ vẫn đi khắp nơi" | Khớp địa lý: xóm Chợ là lõi có chợ, đình, kho, các phường, trạm ở cổng (season-2 §3). Khớp ds50 teaser (người lạ đã ở trong luỹ, kho chỉ hỏi tên). Hook được nhịp 3–4 chứng minh và nhịp 5, 7–8 trả lời; không hứa "chặn hết". Mã `nguoiLa`, không gắn vùng miền. | **Đạt** |
| Nhịp 2 | VO "Trong luỹ tre là kho lương, đình và bốn phường." · "Trong luỹ tre · kho lương · đình · bốn phường" | Bốn phường Than · Rèn · Nồi · Sửa xe đúng ds21/ds36. Một luỹ bao xóm Chợ, bốn xóm xa ngoài luỹ; không dùng "thị trấn", số dân, "làng bên" (season-2 §1, §3). Cửa ngoài là trạm ở cổng xóm Chợ (= "cổng Đình Sinh" của ds36, ds50, ds52). Cổng làng cũ, nếu vẽ, chỉ là nền, khớp ds36 nhịp 2 ("cổng làng cũ nằm lọt giữa Đình Sinh"). Xem m6. | **Đạt** (kèm m6) |
| Nhịp 5 | VO "Cụ Bá giữ cổng, giữ luỹ, thêm lệ mới: cửa nào cũng soi tờ có dấu của đình, tra sổ quyền, kể cả người trong luỹ. Tờ chỉ dùng đến hết buổi. Vào được kho chưa chắc vào được phường rèn. Giá: đi đâu cũng trình tờ." | "kể cả người trong luỹ" thay "người trong làng": đúng quy ước (không còn "làng" cho xóm). "Cụ Bá giữ cổng" nghĩa là cổng xóm Chợ, và xóm Chợ do cụ Bá trông (season-2 §1), đúng quy tắc "cụ Bá chốt" và có nói giá. Nhãn ASSUMPTION; "hết buổi" là thời gian của làng, không phải thời lượng phiên thật. Giữ biên (không dỡ cổng, không phá luỹ). Chú Tào vào kho (ds27), phường rèn lắc đầu (least privilege). | **Đạt** |
| Nhịp 12 | "Đã vào trong luỹ tre chưa có nghĩa là được tin ở mọi cửa." · visual "trong luỹ xóm Chợ, mỗi cửa một người soi tờ có dấu" | Nguyên văn câu kết outline hàng 51; OPINION, đúng về kỹ thuật (S1 §2 "never granted implicitly but must be continually evaluated"); không nói "không tin ai". Luỹ và trạm vẫn nguyên. | **Đạt** |
| Nhịp 13 | VO "Nhưng rồi… kiểm nhiều cửa rồi, một cửa sơ hở thì sao?" · "Tập sau: Bảy lớp rào quanh kho lương" · visual "dãy cửa trong luỹ xóm Chợ… cửa nhỏ sau kho lương không có người, đèn lồng chao nhẹ" | Khớp outline hàng 51 (cột teaser), tên tập hàng 52 và hook ds52 ("Cửa nào cũng soi tờ. Riêng cửa nhỏ sau kho thì không."; visual ds52 ghi rõ "cùng hình teaser ds51"). Không có lời đọc nào hứa điều ds52 không giữ. | **Đạt** |
| Mọi chỗ "thị trấn/làng/xóm Chợ/luỹ" | grep toàn script, brief, notes | Không còn "thị trấn", "mười bảy nghìn", "vùng Đình Sinh", "làng bên/làng khác", "trưởng làng" ngoài lịch sử sửa và trích lỗi cũ. "làng" chỉ còn ở công thức "Khác với làng ở chỗ" (nhịp 11), tên series, và "cổng làng cũ" (cảnh nền). | **Đạt** |

### Tình trạng N1–N3 cũ

| # | Trạng thái | Ghi chú |
|---|---|---|
| N1 (header chưa ghi số đo) | **resolved** | Header ghi lệnh bible §6, locale mặc định, = **319**; mình chạy lại ra 319. (Còn hai lỗi nhỏ về câu chữ ở header: m1, m2.) |
| N2 (tờ dùng nhiều cửa, khác "một tờ một lần" ở ds46) | **resolved** | Nhịp 5 visual: tờ ghi phạm vi "Đình Sinh", người giữ cửa so dấu, tên, hạn và **không** có ô "chưa dùng". Khớp ds46 (tờ xóm Gốm dùng một lần, có ô "chưa dùng"; token ds46 là assertion một RP, ds51 là credential ngắn hạn kiểm ở mỗi chặng theo S2 REC-4). |
| N3 (người lạ đưa thẻ bài trong khi cửa soi tờ) | **resolved** | Nhịp 5 visual: hắn đưa thẻ bài mang tên khác, người giữ cửa tìm dấu không thấy, tên không khớp, lắc đầu vì "cửa chỉ nhận tờ của đình"; không vẽ cách hắn vào, không vẽ thẻ ở trạm (khớp ds50 teaser). |

### Kiểm từng ⚠ (season-2 §2.5) trên v2.3

| ⚠ | Ở đâu | Kết quả |
|---|---|---|
| Zero trust là **nguyên tắc kiến trúc**, không phải sản phẩm | Nhịp 9 VO + on-screen ("Tập nguyên tắc kiến trúc · không phải một món mua về là xong"), Takeaway | **Đạt.** Diễn giải S1 §1 ("not a single architecture but a set of guiding principles"; "wholesale replacement of technology"), §7, S3 §3. Không đặt "not a product" trong ngoặc như trích NIST; không tên hãng; không dùng khảo sát 2020. Hình hộp quà gạch chéo không nêu sản phẩm nào. |
| Cấp quyền **theo phiên**, không phải đăng nhập lại ở mỗi cửa | Nhịp 5 ("Tờ chỉ dùng đến hết buổi"; dân làng trình thẻ bài **một lần** ở đình, các cửa **soi** tờ), nhịp 7 ("theo phiên ngắn", dòng nhỏ "`authentication` ở đây: soi thông tin đã cấp, **không** đăng nhập lại", `per-session`) | **Đạt.** Khớp S1 tenet 3 ("per-session", "sometime recently"), S2 REC-2/4. Chữ "xác thực" giữ nguyên (F7 vòng 1). Giá "đi đâu cũng trình tờ" nói thẳng, không bịa số. |
| **Không "chặn hết"** | Nhịp 8 VO + on-screen + visual (chấm cầm tờ thật qua đúng chốt được phép) | **Đạt.** S1 §5.3, S4 "won't completely remove the threat". Không dùng câu mạnh S3 §7.1. |
| **Không dỡ cổng, không phá luỹ** | Nhịp 5 ("Trạm, luỹ vẫn giữ"), 7 ("vòng nét đứt vẫn còn"), 9 (`perimeter firewall`, "chạy lai"), 12 | **Đạt.** S1 §1, §2 tr. 4, §7. Không có cảnh dỡ nào. Việc luỹ chỉ bao xóm Chợ không làm yếu ý này. |
| Brief: "thường/mặc định" cho tin ngầm | Nhịp 6 VO + on-screen | **Đạt** (S3 "often"; S1 "broad collection of resources"). |
| Không số liệu | Toàn tập | **Đạt.** Mốc dân số đã bỏ; "hết buổi" không phải "15–30 phút" của S2. |
| ⚠ 36: service gọi service không bắt buộc qua gateway; gateway không thay authZ ở service | Nhịp 3 (kho, phường tự xem sổ quyền), nhịp 11 (mũi tên Rèn → Than đi thẳng, chỉ thêm chốt trước ô Than) | **Đạt.** Khớp ds36 nhịp 6 ("Phường vẫn tự xem sổ quyền"), nhịp 11, F6 và ghi chú ds36 ("không chặn ý zero trust ở hàng 51"). |
| ⚠ 46: tờ/token do nơi cấp ở đình phát; mỗi nơi nhận tự quyết quyền; cái giá phụ thuộc IdP | Nhịp 5 (ông Lành, tờ có dấu, đồng hồ cát không số, treo mẫu dấu), nhịp 10 | **Đạt.** Khớp ds46 nhịp 4–6, 10, 14: thẻ bài trình ở đình một lần, tờ có dấu hạn ngắn, nơi nhận so mẫu dấu, "mỗi xóm tự quyết". Người lạ không tới bàn ông Lành nên không ngụ ý nơi cấp bị xâm nhập (ds46 nhịp 12 chỉ nói "có thể lan"). |
| "Dấu" chỉ mang nghĩa **chữ ký** | Mọi chỗ có chữ "dấu" (tờ có dấu, mẫu dấu, so dấu, tìm dấu không thấy, dấu đỏ trên tờ) | **Đạt.** Tất cả đều là chữ ký số và khoá kiểm (season-2 §5; bible §4), đúng cách ds46/ds52 dùng. Không dùng "dấu" cho hash ("mã tóm tắt" không xuất hiện) hay cho xác thực người. "Con ấn đỏ góc tranh" là yếu tố style. Không có "thẻ tre", "hòm thư", "giấy uỷ quyền" (bible §4; ds45). |

### Tên và địa lý nhất quán

- **Xóm Chợ**: lõi cũ do cụ Bá trông, có chợ, đình, kho lương, bốn phường, trạm ở cổng (season-2 §1, §3); luỹ chỉ bao xóm này. Khớp ds46 nhịp 2 ("xóm Chợ ở giữa và bốn xóm") và ds52 ("dãy cửa trong xóm Chợ").
- **Bốn phường Than · Rèn · Nồi · Sửa xe**: nhịp 2, 4, 5 đúng ds21/ds36. Nhịp 5 chỉ dùng "kho" và "phường rèn", nhịp 4 thêm "phường nồi".
- **Ông Cổng** (ghế tre, điếu cày) ở trạm, **ông Lành** (kính, bút lông) ngồi nơi cấp ở đình, **cụ Bá** (vuốt râu), **chú Tào** (thủ kho, vào kho được): đúng bible §3, cast.md, ds27, ds36, ds46. "Trưởng" chỉ dùng cho cụ Bá (trưởng làng); không có "trưởng làng" nào cho xóm.
- **Cổng**: "cổng xóm Chợ (cổng Đình Sinh)" là cổng có trạm của ds36; "cổng làng cũ" của ds27 chỉ là nền. Không có hai cổng có người gác.

### Danh sách lỗi (v2.3)

| # | Mức độ | Chỗ | Vấn đề | Đề xuất (scriptwriter/storyboarder quyết) |
|---|---|---|---|---|
| — | blocker | — | Không có. | — |
| — | major | — | Không có. | — |
| m1 | minor | script header, dòng "Ước lượng" | "~80s ở ~220 âm tiết/phút (~72s ở 250/phút)" không khớp 319: 319/220×60 ≈ **87s**; 319/250×60 ≈ **77s**. Số cũ là của bản trước. Cột thời gian trong bảng (kết thúc 80s) là kế hoạch ban đầu. Không ảnh hưởng nội dung; vẫn ≤ 330 và ≤ 90s. | Sửa thành ~87s (220/phút) và ~77s (250/phút), hoặc ghi "bấm giờ ở QA". |
| m2 | minor | script header, dòng "Số âm tiết" | Câu "chạy trong thư mục tập 2026-11-01 trên v2.3 (đo lại 2026-11-03 …)" đọc nhầm thành thư mục có tên "2026-11-01". Chỉ là chữ. | Viết lại: "chạy trong thư mục tập; đo 2026-11-03 trên v2.3 = 319; kiểm lại 2026-11-10 = 319". |
| m3 | minor (tài liệu) | `brief.md` mục "Ví dụ thực tế mở đầu" | Vẫn ghi "kho, đình, phường không ai hỏi nữa", cũ hơn "Ghi chú sau research" ngay bên dưới (kho và phường tra tên tự xưng, chỉ đình không hỏi; F1 vòng 1). Brief tự mâu thuẫn. Script đúng. | Người giữ brief sửa dòng này thành "kho, phường chỉ tra tên tự xưng; đình không hỏi". |
| m4 | minor (tài liệu) | `research/sources.md` dòng "Mọi cửa đều kiểm thẻ… kể cả người trong làng" | v2.3 đổi VO thành "người trong luỹ" nhưng dòng trích này còn "trong làng". Không ảnh hưởng nguồn. Ngoài ra `brief.md` ("Chỉ thẻ bài; không … dấu") và `notes.md` §3 ("không gọi là dấu") còn quy ước cũ, mà script đã ghi là viết trước ds46. | Đồng bộ chữ; thêm một dòng vào brief/notes: "hình credential theo ds46: tờ có dấu". |
| m5 | minor (tài liệu) | `outline-s2.md` hàng 50 (cột mầm) và hàng 51 | Hàng 50 mầm tập sau còn "đi đâu cũng được — vì trong luỹ là người nhà", trong khi ds50 teaser là "kho chỉ hỏi tên" (đã báo ở ds50 fact-check m2). Hàng 51 viết "soi **thẻ bài** đã cấp sẵn… thẻ ngắn hạn", script dùng **tờ có dấu** theo ds46 (đã ghi trong script F6). | Người giữ outline đồng bộ hai hàng. Không ảnh hưởng video. |
| m6 | minor (storyboard) | Nhịp 2, 5, 12 (visual) | ds36 nhịp 2 vẽ "nhà cửa, phường nghề toả ra ngoài luỹ tre cũ", còn ds51 để **bốn phường nằm trong luỹ** (luỹ bao xóm Chợ). Không mâu thuẫn nếu luỹ của ds51 là luỹ bao cả xóm Chợ (lớn hơn, hoặc dựng thêm) chứ không phải luỹ làng cũ; ds36 chỉ vẽ luỹ ở sơ đồ hệ thống (nhịp 12). Nhưng câu "luỹ tre… vẫn nguyên" ở nhịp 5 có thể khiến storyboarder vẽ lại luỹ làng cũ với phường ở ngoài. | Storyboard: vẽ **một** vòng luỹ bao cả kho, đình, bốn phường và trạm ở cổng (đúng script); cổng làng cũ để làm cảnh nền bên trong. Không cần đổi VO. |

### Tổng kết re-check (v2.3)
- Blocker: 0 · Major: 0 · Minor: 6 (m1–m6; m3–m5 là lệch tài liệu, không phải script).
- **Verdict: passed.** Mọi khẳng định kỹ thuật (nhịp 6–11) vẫn đúng với nguồn A; các câu đổi ở v2.3 (nhịp 1, 2, 5, 12, 13) khớp ds27/36/46/50/52, season-2 §1–§3, và cả bốn ⚠ của hàng 51 cùng ⚠ 36/46. Nên sửa m1–m2 (header) trước khi dựng VO; m3–m5 giao người giữ tài liệu; m6 giao storyboarder. Phải thu lại VO nhịp 1 và 5 (đã ghi ở changelog). QA bấm giờ bằng Thanh Bình (319).
