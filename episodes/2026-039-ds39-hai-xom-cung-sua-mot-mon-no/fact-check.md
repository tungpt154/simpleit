# Fact-check — 2026-039-ds39-hai-xom-cung-sua-mot-mon-no

- **Script đã kiểm:** script.vi.md v2.2 (2026-11-03); lịch sử v1/v2 giữ bên dưới
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-11-06 (vòng mới nhất)
- **Kết quả:** v1 **failed** (0 blocker · 1 major · 5 minor) → re-check v2 **passed** (0 blocker · 0 major · 3 minor)

Phương pháp: tự tải lại nguồn, không dựa vào tóm tắt của researcher.
- S1 (RFC 677 .txt), S3, S5, S6, S7, S8, S11 (HTML): tải lại bằng `curl` vào thư mục tạm, bỏ thẻ bằng script stdlib, grep từng câu trích. S2 (preprint Bayou PDF): tải lại, trích bằng `pdftotext`, grep. S10 (MySQL 8.4 §20.1.1.2): `curl` bị chặn (trang "Technical Difficulties"), mở lại qua WebFetch.
- **Mọi câu trích trong `research/sources.md` mà script dựa vào đều có nguyên văn trong nguồn.** Gồm: S1 "originate at any of the DBMPs", "keeps whichever is more 'recent'", "prone to error", "can never be zero", "Factorial(X)". S2 "read and write any accessible replica", "without one of them first observing the other's update", "enable a person to resolve the conflict later", "error log for unresolvable conflicts", "when no user is present", "storage systems must provide means…". S3 "insert, update, or delete data at any node", "asynchronous distributed system", "not detected when changes are committed…", "lost update", "critical error", "last write wins", "a week behind… win every conflict". S5 "no indication as to whether other conflicting revisions exist", "application-specific function", "effectively have been lost", "arbitrary revision… deterministic", "window between". S6 "last-write-wins model", "correctness does depend on these clocks". S7 "necessarily drop some writes", "use-case-specific conflict resolution logic", "always bear the risk of data loss". S8 "asynchronously replicated", "modified in multiple Regions simultaneously… latest internal timestamp", "eventually converge", "ReplicatedWriteConflictException". S10 "commit only after they have been approved by the group", "distributed first commit wins rule". S11 "both systems think they are the primary… data loss".
- Tìm thêm trong S3: khi có xung đột, SQL Server "the peer-to-peer conflict detection alert is raised. Configure this alert so that you are notified", và có "conflict viewer". Như vậy có hệ báo cho người. Chữ "thường" ở nhịp 12 là bắt buộc (đã giữ).
- Đã đối chiếu tính liên tục với: ds12 và ds13 (mùa 1, script.vi.md), ds37, ds38, ds40 (script.vi.md), bible §3/§6/§7/§8, season-2 §2–§5, outline-s2 hàng 37–40 và ghi chú ⚠.

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Một món nợ, hai cuốn sổ, hai con số. Và cả hai đều sai." | Hook (VO + on-screen) | ASSUMPTION | E1 | Được chứng minh: nhịp 4 ("nợ thật là chín") và nhịp 6 (10 − 3 + 2 = 9). Không clickbait. | — | — |
| 2 | "Làng giờ có năm xóm. Chị Lái nợ mười quan. Đình Sinh và xóm Chài đều giữ sổ nợ, đều được ghi trước, báo nhau sau." | Nhịp 2 | ASSUMPTION | — | Câu mốc khớp season-2 §3. Ông Lành giữ sổ (bible §3), ông Kình và chị Lái đúng dấu hiệu nhận biết (season-2 §4). **Thẻ "được ghi" là chữ viết, không đóng dấu: đúng** (season-2 §5: "dấu" chỉ là chữ ký số). Hai cuốn sổ, cuốn nào cũng được ghi, nên phân biệt rõ với ds12 (giành **một** sổ chính). | — | — |
| 3 | "Ở Đình Sinh, người nhà chị trả ba quan: sổ ghi bảy. Ở xóm Chài, chị vay thêm hai: sổ ghi mười hai." | Nhịp 3 | ASSUMPTION | E1 | **Lựa chọn truyện hợp lý.** Đường ngập nên chị Lái không thể có mặt ở hai nơi. Cho người nhà trả ở Đình Sinh vừa giải quyết chỗ vô lý đó, vừa làm rõ "không sổ nào thấy sổ kia" (S2 §4.2). Chị Lái biết cả hai việc nhưng sổ thì không, đúng với điều cần dạy. Số liệu khớp E1. Nhãn giờ "Thìn/Tỵ" hợp lệ (season-2 §3, không quy đổi). | — | Xem F1 về chiều lệch trống. |
| 4 | "Thông đường: hai sổ, hai số. Mà nợ thật là chín." | Nhịp 4 | ASSUMPTION | E1 | Khớp E1: `merged = 9`. | — | — |
| 5 | "Luật thứ nhất: ô nào ghi giờ trống muộn hơn thì giữ. Giữ mười hai là mất ba quan đã trả. Mà trống xóm Chài lệch, muộn hơn chưa chắc là sau." Visual: "người đánh trống xóm Chài đánh **sớm hơn** trống đình Đình Sinh" | Nhịp 5 | ASSUMPTION (ánh xạ S1, S3) | S1 Conclusion, S3, E1 | Ý tổng quát đúng: LWW giữ một bản thì mất một lần sửa, và giờ ghi lệch thì "muộn hơn" không chắc là "sau". **Nhưng chiều lệch mâu thuẫn với ds38 và E1** (xem F1). | **major (F1)** | Xem F1 |
| 6 | "Luật thứ hai: giữ cả hai, ghi chữ cần người xem. Người xem lần lại: mười, trả ba, vay hai, ra chín. Giá: chậm, tốn người." | Nhịp 6 | ASSUMPTION (ánh xạ S2 §4.3, S5, S7) | S2, S5, S3 | "Số 9 chỉ đúng khi biết số gốc và từng thay đổi" thể hiện được qua VO ("lần lại: mười, trả ba, vay hai") và visual (lần ngón tay qua từng dòng). Khớp S5 §2.3.7 (gộp dựa trên bản gốc) và E1. Cái giá đã nêu (bible §7.3). | — | — |
| 7 | "Trong hệ thống, nhiều nơi cùng nhận ghi, ghi trước, báo nhau sau, gọi là **multi-leader replication**." · on-screen "*ghi trước, báo sau (bất đồng bộ)*" | Nhịp 7 | FACT | S3, S1, S2, S8 (A) | **verified** về cơ chế: S3 "insert, update, or delete data at any node… propagated", "asynchronous distributed system". S8 "asynchronously replicated". **⚠ "không định nghĩa là đứt đường vẫn ghi được": đạt**, VO không nói vậy. Còn hai điểm nhỏ: (a) không nguồn A nào dùng đúng chữ "multi-leader". Các nguồn gọi là peer-to-peer (S3), multi-master (S5), multi-active (S8), multi-primary (S10). (b) Câu VO định nghĩa multi-leader là bất đồng bộ, trong khi S10 (multi-primary, phải được group duyệt trước khi commit) và S8 MRSC là những dạng không "ghi trước, báo sau". | minor (F2) | Xem F2 |
| 8 | "Đây là thiết kế cố ý, không phải **split brain**." · on-screen "(ds12: hai bên cùng tưởng mình là nơi ghi **duy nhất** — là lỗi)" | Nhịp 8 | FACT | S11; S3, S1, S2 | **verified.** S11: "both systems think they are the primary… data loss". Nhiều nơi ghi là thiết kế (S3, S1, S2). Định nghĩa khớp ds12 nhịp 7 ("hai nơi cùng tưởng mình là chính"). **⚠ đạt.** | minor (F4, chỉ về chữ "ds12" trên màn hình) | Xem F4 |
| 9 | "Hai nơi sửa cùng một mục mà không bên nào thấy bên kia sửa: **write conflict**. Lúc ghi, bên nào cũng báo xong. Đồng bộ mới lộ ra." | Nhịp 9 | FACT | S2 §4.2, S3 | **verified.** S2 "without one of them first observing the other's update". S3 "not detected when changes are committed at individual peers… detected when those changes are replicated". Câu này đúng cho loại bất đồng bộ đã giới hạn ở nhịp 7. | — | — |
| 10 | "Luật thứ nhất là **last write wins**: giữ bản có mốc giờ lớn hơn, bản kia mất. Mà đồng hồ từng máy có thể lệch." · on-screen "máy chậm **một tuần** thì máy kia thắng mọi xung đột [S3]" | Nhịp 10 | FACT | S1, S3, S6, S7, S8 | **verified.** S1 Assignment, S8 "latest internal timestamp", S7 "necessarily drop some writes", S3 "lost update". Đồng hồ lệch: S1 Conclusion và chú thích, S6. Con số "một tuần" có nguyên văn ở S3 ("server B is a week behind… win every conflict, even if objectively it was not last"). **⚠ "không phải hệ nào cũng chọn bản thắng theo giờ": đạt.** Câu chỉ nói về LWW, nhịp 11 không nhắc giờ. Không có câu "hệ thống chọn bản mới nhất". | minor (F5, chỉ ở visual "trống canh") | Xem F5 |
| 11 | "Luật thứ hai: giữ nhiều phiên bản. Ứng dụng có thể tự gộp theo luật riêng; không tự gộp được mới cần người." · on-screen `multiple versions`, giá: phải viết luật gộp · có lúc chờ người · quên gộp = coi như mất | Nhịp 11 | FACT | S5, S7, S2 (A) | **verified.** S5 "application-specific function", "effectively have been lost", "window between…". S7 siblings và "use-case-specific conflict resolution logic". S2 §4.3: tự gộp, không gộp được thì ghi vào error log cho người. Dùng `multiple versions` thay "siblings" là đúng (notes). Không nói "nhiều/thường" về tỉ lệ tự gộp được. | — | — |
| 12 | "Khác với làng ở chỗ: làng thấy hai số. Máy dùng last write wins chỉ giữ một, bản thua thường lặng lẽ biến mất." | Nhịp 12 | FACT | S8, S7, S6 (A); S3, S5 bổ trợ | **verified, có giữ chữ "thường".** S8: LWW tự giải quyết và hội tụ về bản ghi sau cùng, không nói có báo ai. S7 "drop some writes". Chữ "thường" là cần, vì S3 có alert và conflict viewer. Ghi chú: S5 (CouchDB) không phải LWW, bản thua bị **giấu** chứ không mất. S5 chỉ đỡ được ý "không báo ai" ("no indication"), nên đặt S5 cuối nhãn hoặc bỏ cũng được. Nhịp "Khác với làng" có nguồn A, đạt season-2 §2.1. | — | — |
| 13 | "Hai nơi cùng được ghi thì sẽ có lúc ghi khác nhau. Phải định trước cách gộp." | Câu kết | OPINION | S2 §4.1, S1, S3 | Đúng nguyên văn outline. Dùng "sẽ có lúc", không dùng "sớm muộn". S2: "storage systems must provide means for an application to specify… its policy for resolving conflicts". | — | — |
| 14 | "Nhưng rồi… có cách ghi nào hai bên tự gộp, không cần người xem?" | Teaser | ASSUMPTION | — | Khớp outline hàng 39 và tên tập ds40. Hình cuốn sổ kẻ cột gợi đúng ds40 nhịp 4. Người kẻ cột thì lệch với ds40 (F6). | minor (F6) | Xem F6 |
| 15 | Outro "Follow kênh và ấn thích để không bỏ lỡ video mới!" | Đuôi tập | — | outro.vi.txt | Đúng nguyên văn, không tính vào số âm tiết, đúng bible §5. | — | — |

## Danh sách lỗi và đề xuất sửa

| # | Mức độ | Nhịp | Vấn đề | Đề xuất sửa (scriptwriter quyết câu chữ) |
|---|---|---|---|---|
| **F1** | **major** | 5 (VO + visual), 3 (nhãn giờ) | **Chiều lệch của trống xóm Chài ngược với ds38 và với E1.** (a) ds38 nhịp 3 (VO, ngay tập trước): "Trống Gốm nhanh, **trống Chài chậm**." (b) E1 (`lww_demo.py`, bằng chứng của nhịp này) cũng cho Chài chậm: `CHAI_SKEW = -30`, kết quả "LWW giữ 7, chọn NHẦM". (c) ds39 thì vẽ trống Chài "đánh **sớm hơn**" trống đình, tức là trống nhanh. VO "trống xóm Chài lệch, muộn hơn chưa chắc là sau", áp vào ô Chài "giờ Tỵ", cũng ngầm nói giờ của Chài bị **đẩy muộn lên**, tức là trống nhanh. Người xem đã xem ds38 sẽ suy ra ngược lại: trống Chài chậm mà vẫn ghi muộn hơn thì việc ở Chài **thật sự** xảy ra sau, nên LWW chọn đúng theo giờ. Lời cảnh báo về trống lệch lúc đó không còn đúng với chính ví dụ đang xem, và nhịp này dạy sai cách lệch giờ tác động (trống chậm thì giờ ghi bị **sớm đi**). Đây là chỗ dạy khái niệm clock skew, nên mình xếp mức major chứ không chỉ là lỗi liên tục. | Chọn một trong hai cách: **(a) theo đúng canon và E1:** Chài ghi sau, nhưng trống chậm nên nhãn ra giờ **sớm hơn** (vd. Đình Sinh "giờ Thìn", Chài "giờ Mão"). LWW giữ **7**, mất hai quan vừa vay. VO nhịp 5, ví dụ: "…ô nào ghi giờ trống muộn hơn thì giữ: giữ bảy, mất hai quan vừa vay. Mà trống xóm Chài chậm, ghi sau mà giờ lại sớm hơn." Khớp đúng output E1. Hook #3 ("mất tiền") và on-screen nhịp 5 phải đổi theo. **(b) ít sửa nhất:** giữ Thìn/Tỵ và giữ 12. Bỏ chiều lệch khỏi hình (không vẽ trống Chài đánh sớm). VO nói chung, không gán cho Chài, ví dụ: "Mà trống mỗi làng một giờ, muộn hơn chưa chắc là sau." Cả hai cách đều không làm tăng đáng kể số âm tiết. Sau khi sửa, kiểm lại nhịp 10 visual ("một đồng hồ quay chậm hơn đồng hồ kia") cho thống nhất. |
| F2 | minor | 7 | (a) Tên `multi-leader replication` là chữ chính trên màn hình, nhưng không nguồn A nào trong sources.md dùng đúng chữ này. Khái niệm thì có nguồn: S3 peer-to-peer, S5 multi-master, S8 multi-active, S10 multi-primary. (b) VO và on-screen "(bất đồng bộ)" đọc như định nghĩa, trong khi có multi-primary đồng bộ (S10: "commit only after they have been approved by the group"; S8 MRSC). | (a) Thêm vào sources.md một nguồn cho tên gọi. Ví dụ Kleppmann, *Designing Data-Intensive Applications*, ch. 5 "Multi-Leader Replication" (hạng B, phải mở và đọc trước khi ghi), hoặc thêm dòng nhỏ trên màn hình `multi-master` (S5). (b) On-screen đổi thành "*ghi trước, báo sau (loại bất đồng bộ)*", hoặc VO thêm "thường": "…nhiều nơi cùng nhận ghi, thường ghi trước, báo nhau sau…" (+1 từ). |
| F3 | minor | Header script | Header ghi "Lệnh bible §6 **chưa chạy**… dự kiến ~323". Season-2 §2.4 yêu cầu ghi kết quả lệnh vào header. Số đo thật: **317** (locale mặc định; C-locale cũng 317), ≤ 330. | Ghi "lệnh bible §6: 317" vào header và mục Độ dài, bỏ câu ước lượng. Nếu F1 làm đổi câu chữ thì chạy lại lệnh. QA vẫn bấm giờ bằng Thanh Bình. |
| F4 | minor | 3, 5, 8 (on-screen) | Cột on-screen có mã tập nội bộ: "(như ds13: …)", "trống lệch (ds37)", "(ds12: …)". Người xem không biết "ds13" là gì. Không script mùa 1–2 nào khác đưa mã tập lên màn hình. | Bỏ mã tập, hoặc đổi thành "như tập trước" / "nhớ chuyện trống lệch". Nếu chỉ là ghi chú cho storyboarder thì chuyển sang cột Visual. |
| F5 | minor | 10 (visual) | "Biểu tượng **trống canh**". Season-2 §3 quy định: "Không gọi là 'trống canh' (canh là các phần của ban đêm)". | Đổi thành "trống điểm giờ". (Notes §3 cũng dùng "trống canh". Không tính lỗi cho script, nhưng researcher nên sửa luôn.) |
| F6 | minor | 14 (visual) | Teaser cho **cụ Bá** kẻ cột vào sổ. ds40 nhịp 4: "**Ông Lành** kẻ lại: mỗi làng một cột". | Cho ông Lành cầm sổ kẻ cột (cụ Bá đứng cạnh nếu cần), để khớp ds40. |

## Kiểm từng ⚠ (season-2 §2.5; outline-s2 hàng 39 + ghi chú)

| ⚠ / yêu cầu | Ở đâu | Kết quả |
|---|---|---|
| Multi-leader cố ý ≠ split brain ds12 | Nhịp 2 (hai sổ, cuốn nào cũng có thẻ "được ghi"), nhịp 8 VO + on-screen + visual | **Đạt.** Nguồn A: S11 so với S3/S1/S2. Hình ảnh hai sổ đối lại một sổ bị giành nhau là đúng brief. Ghi chú liên tục: cốt truyện ds12 nhịp 4–5 (bác Thiết trả nợ ở đình, vay thêm ở nhà ông Lành, mỗi sổ một số) **cùng triệu chứng** với ds39. Đó không phải lỗi, mà lại làm rõ bài học "cùng triệu chứng, khác nguyên nhân (lỗi so với thiết kế)". Nhịp 8 đã nói rõ chỗ khác nhau. Storyboard có thể dùng đúng biểu tượng bác Thiết của ds12. |
| Không định nghĩa multi-leader là "đứt đường vẫn ghi được" | Nhịp 2, 7 | **Đạt.** Chỉ nói "ghi trước, báo nhau sau". Chuyện đường ngập vẫn ghi được chỉ thuộc truyện của loại bất đồng bộ. Còn F2(b) (định nghĩa hẹp thành bất đồng bộ), mức minor. |
| Không phải hệ nào cũng chọn bản thắng theo giờ | Nhịp 10–11 | **Đạt.** Giờ chỉ gắn với LWW. Nhịp 11 không nhắc giờ. |
| Bản thua "thường" biến mất lặng lẽ (K1, giữ "thường") | Nhịp 12 VO + on-screen | **Đạt.** "thường" có ở cả VO lẫn on-screen. S3 (alert, conflict viewer) cho thấy chữ này là cần. |
| Cả 7 lẫn 12 đều sai; 9 chỉ đúng khi biết số gốc + thay đổi | Hook, nhịp 3, 4, 6 | **Đạt.** Nợ gốc và lý do mỗi bên sửa được chốt (10, trả 3, vay 2). Nhịp 6 lần lại từng dòng. Khớp E1. |
| Không số liệu tỉ lệ xung đột | Toàn tập | **Đạt.** Con số duy nhất là "một tuần" (S3), một ví dụ có nguyên văn, không phải tỉ lệ. S4 §6.3 không dùng. |
| Không gọi Cassandra/Dynamo là multi-leader; không tên sản phẩm trên video | Toàn tập | **Đạt.** S6 chỉ dùng cho LWW và đồng hồ, chỉ nêu bằng ID. |

## Tiêu chuẩn mùa 2 (season-2 §2)
- **§2.1 Nguồn A cho từng giải pháp:** LWW có S1, S3, S6, S7, S8. Giữ nhiều phiên bản và gộp theo ứng dụng có S5, S7, S2. Phân biệt split brain có S11. Nhịp "Khác với làng" có S8, S7 (A). **Đạt.**
- **§2.4 Độ dài:** lệnh bible §6 ra **317** ≤ 330. **Đạt** (header chưa ghi, xem F3).
- **§2.5 ⚠:** đã kiểm từng mục ở bảng trên.
- Quy ước ẩn dụ (season-2 §5): thẻ "được ghi" là chữ, không phải dấu. Con ấn đỏ ở nhịp 13 là con ấn trang trí không chữ của style (bible §8), hợp lệ. Tiếng mõ chỉ có ở nhịp 7. **Đạt.** Riêng chữ "trống canh" vi phạm §3 (F5).

## Liên tục series
- **ds38 → ds39:** teaser ds38 ("đường sang xóm Chài ngập… cùng sửa một món nợ, không bên nào biết bên kia") được nhịp 3 nhận đúng. **Chiều lệch trống Chài thì ngược (F1).**
- **ds37:** trống điểm giờ, "so trống cho đỡ lệch" được nhắc bằng hình, đúng bible §7.7. Cụm "trống canh" thì sai (F5).
- **ds13:** "vẫn bán, đối chiếu sau" khớp ds13 nhịp 6, 11. ds39 kể đúng phía availability. Mã "ds13" trên màn hình (F4).
- **ds12:** khớp (xem bảng ⚠).
- **ds39 → ds40:** câu teaser khớp tên tập ds40. Hook ds40 ("Gộp sổ, lấy số lớn hơn") đi tiếp tự nhiên. Người kẻ cột lệch (F6).
- Nhân vật: Cam khăn đỏ, túi vải chàm; chị Lái khăn xanh; ông Kình nón, vó; ông Lành kính, bút lông; cụ Bá vuốt râu. Đúng bible §3 và season-2 §4. Không cảnh nào có đội đưa tin cùng khung với chị Lái.

## Code
- File: `research/code/lww_demo.py` · Môi trường: macOS, Python 3.9.6, `python3 -I lww_demo.py`, chỉ thư viện chuẩn · Kết quả chạy lại 2026-11-01: **trùng từng byte** với `output.txt` (`diff` rỗng).
- Khớp lời nói: **có** ở các điểm 10/7/12/9 và "LWW vẫn mất một lần sửa khi đồng hồ không lệch". **Không khớp** chiều lệch: E1 cho Chài chậm (−30) và LWW giữ 7, còn script cho Chài nhanh và LWW giữ 12 (F1). Không có code trên màn hình.

## Hook & tiêu đề
- Được nội dung chứng minh: **có.** "Cả hai đều sai" được nhịp 4 và 6 chứng minh. Tiêu đề "Hai xóm cùng sửa một món nợ" mô tả đúng. Hook #3 (không chọn) nếu dùng thì phải sửa theo F1(a).

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII. Không có tên sản phẩm hay sự cố thật trên video.
- [x] Checklist ẩn danh: không áp dụng (không có EXPERIENCE).
- [x] Checklist bảo mật: không áp dụng (không phải SEC).
- [x] Không làng nào là "làng xấu". Chị Lái vay và trả bình thường, không bị vẽ thành người gian.

## Tổng kết
- Blocker: 0 · **Major: 1** (F1) · Minor: 5 (F2–F6)
- **Verdict: failed.** Chỉ cần sửa F1 (nhịp 5, và nhịp 3 nếu chọn cách (a)) là re-check nhanh được. Nên sửa F3 và F4 cùng lúc. F2(a) cần researcher thêm nguồn cho tên gọi.

## Re-check (v2) — 2026-11-01

- **Script đã kiểm:** script.vi.md (v2). Lệnh bible §6 (locale mặc định) ra **319** ≤ 330, trùng số điều phối viên đo.
- Phương pháp: đọc lại cả 14 nhịp, header, hook và lịch sử sửa. Đối chiếu với E1 (`output.txt`), ds38 nhịp 3 và ds10 (thuật ngữ mùa 1). Câu S5 "is automatically multi-master capable" đã được kiểm nguyên văn ở vòng 1. Không có nguồn mới cần mở.

| Lỗi vòng 1 | Trạng thái | Ghi chú |
|---|---|---|
| F1 (major) chiều lệch trống Chài | **resolved** | Nhịp 3: Chài ghi **sau** ("Sau đó ở xóm Chài…", on-screen "(ghi sau)", mặt trời bên phải cao hơn), nhãn "giờ Thìn · Đình Sinh" / "giờ Mão · Chài". Nhịp 5: LWW giữ 7, mất 2 quan vừa vay. Câu "trống xóm Chài chậm, ghi sau mà giờ lại sớm hơn" đúng cơ chế: đồng hồ chậm làm mốc giờ **sớm đi**, việc ghi sau vẫn thua (S1 Conclusion, S3 "a week behind… win every conflict, even if objectively it was not last"). Khớp ds38 ("trống Chài chậm") và E1 (Chài −30, LWW giữ 7, "chọn NHẦM"). Thứ tự tên giờ Mão < Thìn đúng. On-screen `giờ Thìn (7) > giờ Mão (12)` đúng. Visual nhịp 10 (đồng hồ của ô bị xoá là đồng hồ chậm) thống nhất với nhịp 5. Hook #3 v2 cũng được nhịp 5 chứng minh. Bài học "đồng hồ đúng vẫn mất một lần sửa" vẫn còn ở nhịp 10 ("bản kia mất"). |
| F2 (minor) tên gọi + định nghĩa bất đồng bộ | **resolved** | `multi-master` có nguồn A (S5: "automatically multi-master capable"). Đây là tên phổ biến, đúng chính tả gốc, nên dùng được cho người xem phổ thông. VO thêm "thường"; on-screen ghi "(loại bất đồng bộ)", nên không còn định nghĩa multi-master là bất đồng bộ. ⚠ "không định nghĩa là đứt đường vẫn ghi được" vẫn đạt. Còn một gợi ý nhỏ (R1). |
| F3 (minor) header | **open → R2** | Header v2 vẫn ghi "chưa chạy lại lệnh trên v2. Cần chạy lại". Số thật là 319. |
| F4 (minor) mã tập trên màn hình | **resolved** | Cột On-screen nhịp 3, 5, 8 không còn "ds12/ds13/ds37". Các mã này chỉ còn ở cột Visual, là ghi chú cho storyboarder. |
| F5 (minor) "trống canh" | **resolved** | Nhịp 10: "trống điểm giờ". |
| F6 (minor) người kẻ cột ở teaser | **deferred (chấp nhận)** | Người viết giữ cụ Bá ở nhịp 14 và để ds40 sửa theo. ds40 script.vi.md hiện vẫn ghi "**Ông Lành** kẻ lại". Việc này **phải được ghi** vào brief/script ds40 (hoặc ở fact-check ds40) để không bị quên. Không chặn gate ds39. |

### Lỗi/ghi chú mới

| # | Vị trí | Vấn đề | Mức độ | Đề xuất sửa |
|---|---|---|---|---|
| R1 | Nhịp 7 (on-screen) | Mùa 1 (ds10) dạy `leader–follower` và có nhãn `Leader`. Người xem đi theo series sẽ không thấy ngay `multi-master` là bản "nhiều leader" của ds10. Đây không phải lỗi chính xác. | minor | Tuỳ chọn: thêm một dòng nhỏ trên màn hình "còn gọi: `multi-primary`" (S10, researcher xác nhận nguyên văn trang MySQL) hoặc "`multi-leader`" (cần thêm nguồn B, vd. DDIA ch. 5, đã mở và đọc). Không bắt buộc. |
| R2 | Header script | Còn câu "chưa chạy lại lệnh trên v2". | minor | Ghi "lệnh bible §6 (v2): 319", bỏ câu yêu cầu chạy lại. |
| R3 | Nhịp 5 (visual) | "dùi trống xóm Chài đánh **thong thả**" dễ bị hiểu là nhịp đánh chậm, không phải trống điểm giờ **trễ** hơn giờ thật. | minor | Ví dụ: "trống xóm Chài điểm giờ Mão khi trống đình đã điểm giờ Thìn" hoặc "trống Chài điểm giờ trễ hơn trống đình". |

**Nhất quán:** ds38 → ds39 (trống Chài chậm, đường ngập, cùng sửa một món nợ) đã khớp. ds12 và ds13 vẫn khớp. Nhân vật và quy ước ẩn dụ không đổi. Không có số liệu tỉ lệ, không có tên sản phẩm trên video, không có PII.

**Verdict:** **passed**, gồm 0 blocker, 0 major, và 3 minor mới (R1–R3). F6 hoãn sang ds40. Nên sửa R2 và R3 trước storyboard. QA bấm giờ bằng Thanh Bình.


## Re-check v2.2 — 2026-11-06 (concept năm xóm, trước production)

**Reviewer:** fact-checker độc lập với người viết/dựng. **Verdict: passed** — 0 blocker, 0 major, 1 minor tài liệu (R4). Không sửa script.

Phạm vi: đọc toàn bộ VO, on-screen, hình gợi ý và ghi chú v2.2; đối chiếu canon mùa 2 đã duyệt, outline hàng 39 và các ⚠; kiểm nối ds38 → ds39 → ds40. Các bảng v1/v2 phía trên là lịch sử, không phải lỗi đang mở của v2.2.

### Nguồn tự mở lại

Mở và đọc trực tiếp ngày 2026-11-06: [S2 Bayou §4.2–4.3](https://people.eecs.berkeley.edu/~brewer/cs262b/update-conflicts.pdf), [S3 SQL Server P2P](https://learn.microsoft.com/en-us/sql/relational-databases/replication/transactional/peer-to-peer-conflict-detection-in-peer-to-peer-replication?view=sql-server-ver17), [S5 CouchDB §2.3](https://docs.couchdb.org/en/stable/replication/conflicts.html), [S7 Riak conflict resolution](https://docs.riak.com/riak/kv/latest/developing/usage/conflict-resolution/index.html), [S8 DynamoDB global tables](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/V2globaltables_HowItWorks.html), [S11 PostgreSQL failover](https://www.postgresql.org/docs/current/warm-standby-failover.html). Dùng các nguồn này đủ kiểm chứng nội dung hiện tại; không dựa riêng vào tóm tắt của researcher.

### Bảng khẳng định hiện tại

| Nhịp | Loại | Kết quả / bằng chứng |
|---|---|---|
| 1 | ASSUMPTION | Hook được chứng minh: 7 và 12 đều khác số đúng 9; E1 chạy lại thành công. |
| 2 | ASSUMPTION | Năm xóm, cụ Bá quyết việc chung, ông Lành/ông Kình giữ hai sổ được phép ghi: khớp season-2 §1/§3/§4. Đình Sinh là cách gọi lõi xóm Chợ trong outline; hình cần thể hiện Chài thuộc cùng một làng. Không dân số, không làng mới. |
| 3 | ASSUMPTION | Hai nơi ghi mà chưa nhận thay đổi của nhau. Trả 3: 10−3=7; vay 2: 10+2=12. Chài ghi sau nhưng trống chậm, giờ Mão sớm hơn Thìn; khớp chiều lệch ds38 và E1. Không quy đổi tên giờ ra giờ đồng hồ. |
| 4 | ASSUMPTION | 7≠12; tổng nợ sau cả hai giao dịch là 10−3+2=9. |
| 5 | ASSUMPTION | Mốc giờ lớn hơn giữ 7, bỏ lần vay thêm 2 khỏi số dư. E1: giờ thật 110/120, timestamp 110/90. “Mất” là mất cập nhật trong sổ, không làm biến mất tiền thật. |
| 6 | ASSUMPTION | Có số gốc và từng thay đổi mới gộp được 9; không cộng trực tiếp 7+12. Chờ người là chi phí của cách làng chọn. |
| 7 | FACT | S5 xác nhận tên multi-master; S3 và S8 xác nhận nhận ghi tại nhiều nơi rồi truyền thay đổi. On-screen giữ giới hạn “loại bất đồng bộ”; không biến mọi multi-master thành bất đồng bộ. |
| 8 | FACT | S11: lỗi khi hai hệ cùng tưởng mình là primary; đối chiếu thiết kế cố ý nhiều nơi ghi ở S3/S5. Đúng phạm vi split brain của ds12. |
| 9 | FACT | S2 §4.2: sửa cùng mục mà chưa thấy sửa đổi của nhau; S3: từng nơi commit trước, xung đột được phát hiện khi áp dụng thay đổi đã truyền. Đúng loại bất đồng bộ ở nhịp 7. |
| 10 | FACT | S8: chọn timestamp nội bộ mới nhất cho LWW; S7: có lần ghi đồng thời bị bỏ. S3 xác nhận ảnh hưởng đồng hồ lệch và ví dụ một máy chậm một tuần. Đây là ví dụ nguồn, không benchmark hay tần suất. |
| 11 | FACT | S5: merge phụ thuộc ứng dụng, có thể dựa vào bản chung và thay đổi; S7: giữ các bản để ứng dụng xử lý; S2 §4.3: khi không giải tự động được, ghi lỗi cho người xử lý sau. |
| 12 | FACT | S7/S8 hỗ trợ LWW chỉ giữ kết quả thắng. Chữ “thường” phải giữ vì S3 có cơ chế cảnh báo và xem xung đột. Không dùng CouchDB làm ví dụ LWW: S5 giữ bản xung đột, chỉ ẩn trong truy vấn mặc định. |
| 13 | OPINION | Bài học series đã đánh dấu, không quảng bá công nghệ cụ thể. Cần định luật gộp phù hợp ngữ nghĩa ứng dụng (S2/S5). |
| 14 + outro | ASSUMPTION / CTA | Teaser cụ Bá kẻ cột nay khớp ds40 nhịp 4 “Cụ Bá kẻ sổ”, nên F6 cũ đã resolved. Outro đúng bible. |

### Các ⚠ và quy tắc mùa 2

- Multi-master cố ý khác split brain: **đạt**, nhịp 2/8; dùng hai sổ được ghi, không tranh một sổ chính.
- Không định nghĩa multi-master là đứt đường vẫn ghi được: **đạt**, chuyện thuộc loại bất đồng bộ; S8 còn có MRSC đồng bộ.
- Không phải hệ nào cũng chọn bằng giờ: **đạt**, luật giờ chỉ gắn LWW; giữ nhiều bản là cách khác.
- Bản thua “thường” mất lặng lẽ: **đạt**, chữ “thường” có cả VO và on-screen.
- Không dùng số liệu tỉ lệ, không gọi Cassandra/Dynamo là multi-master, không tên sản phẩm trên video: **đạt**.
- Mỗi giải pháp và nhịp giới hạn ẩn dụ có nguồn A: **đạt** theo bảng trên.
- Chuyện hư cấu, không PII/credentials/công ty thật; không exploit: **đạt**.
- Các thay đổi “năm xóm” không đổi cơ chế kỹ thuật hay thẩm quyền cụ Bá; Cam đã lớn đi thay vì chạy; dùng thẻ chữ “được ghi”, không dùng con dấu làm quyền: **đạt**.

### Bằng chứng chạy lại và minor còn lại

- `python3 -I research/code/lww_demo.py`: exit **0**, Python **3.9.6**. Output lưu tại `research/code/output-recheck-2026-11-06.txt`: hai lần ghi đồng thời theo vector, LWW giữ **7**, đồng hồ đúng vẫn bỏ một lần sửa, gộp nghiệp vụ **9**.
- Lệnh bible §6 chạy nguyên văn trên script v2.2: **311 ≤ 330**, đúng header. Thời lượng thực cần VO/QA, chưa suy ra từ số từ.
- **R2 cũ resolved** ở header; **R3 cũ resolved**: hình nhịp 5 đã nói trống điểm giờ trễ, không chỉ đánh thong thả. **R1** chỉ là gợi ý thuật ngữ tuỳ chọn, không bắt buộc.
- **R4 (minor, tài liệu nội bộ):** phần “Ghi chú cho fact-checker — Độ dài” vẫn giữ ghi chú v2 319/chưa chạy, và lịch sử chưa có dòng v2.2; header hiện tại 311 đúng. Code/output cũ vẫn dùng nhãn nội bộ `lang-chai`. Không đưa các ghi chú/nhãn nội bộ này lên hình; có thể dọn sau, không chặn production.

**Gate:** `fact_check: passed`; `qa: pending`. Chỉ pass nội dung; VO, timing, bố cục và export vẫn cần QA độc lập.

## Chỉnh hình do người dùng 2026-11-06
Nhịp2 đổi nhãn hai ô thành Xóm Chợ · 10 quan và Xóm Chài · 10 quan, bỏ nhãn rời. VO không đổi. Gate pending để reviewer xác nhận thay đổi sau vòng đã passed.

2026-11-06: người dùng yêu cầu đồng bộ cả VO/phụ đề nhịp 2–3: Đình Sinh → xóm Chợ. Gate pending; kỹ thuật và số không đổi.
