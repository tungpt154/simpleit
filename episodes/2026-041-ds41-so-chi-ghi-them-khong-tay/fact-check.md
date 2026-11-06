# Fact-check — 2026-041-ds41-so-chi-ghi-them-khong-tay

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-11-01
- **Kết quả:** **passed** (0 blocker · 0 major · 5 minor · 2 nit)

Phương pháp: tự mở lại toàn bộ nguồn, không dựa vào tóm tắt của researcher.
- S1, S2, S3, S6: tải lại HTML bằng `curl` (mỗi nguồn một thư mục tạm riêng), bỏ thẻ rồi `grep -F` từng câu trích. **Mọi câu trích dùng cho script đều có nguyên văn.** S1 vẫn `ms.date 2026-03-27`, "Last updated on 2026-03-28" (trang không đổi kể từ lúc researcher đọc).
- S4: tải lại bản HTML toàn văn arXiv 2104.01146. Có nguyên văn: "immutability is not enforced in any manner", "8 out of 19 systems allow events to change", "this immutability is self imposed", "steep learning curve", "Obviously, this requires them to rewrite events". S4 còn tự nói "stored as an append-only log of all state changes", có liệt kê "Snapshots", "Projections" trong các hệ thống được khảo sát, và "added complexity".
- S5: tải lại XHTML GDPR từ CELLAR (phải gửi kèm `Accept-Language: eng`, nếu không thì CELLAR trả 400). Có Điều 17(1) và 17(3) "Paragraphs 1 and 2 shall not apply to the extent that processing is necessary: (a)… (b) for compliance with a legal obligation…".
- Chạy lại `research/code/event_log_demo.py` (xem mục Code).
- Lệnh độ dài bible §6, chạy nguyên văn trong repo (locale mặc định): **313** (≤ 330).
- Liên tục: đã đọc script ds39 (nhịp 13–14), ds40 (nhịp 1, 13–15), ds42 (nhịp 1–3). Cả ba đều ở stage `script`, chưa qua fact-check.

## Hạng nguồn (quyết định của fact-checker)

| ID | Researcher ghi | Fact-checker | Lý do |
|---|---|---|---|
| S1 | A | **A (giữ)** | Event sourcing không có RFC hay đặc tả. Azure Architecture Center là tài liệu chính thức, có ngày cập nhật, được duy trì liên tục, và đúng loại nguồn mà ds36 đã giữ hạng A. Nội dung cốt lõi của S1 khớp với khảo sát peer-reviewed S4 (log chỉ ghi thêm của mọi thay đổi trạng thái, projection, snapshot, độ phức tạp, xung đột với quyền xoá dữ liệu). Tức là S1 không phải ý riêng của nhà cung cấp. |
| S2 | A | **B (hạ)** | *Exploring CQRS and Event Sourcing* (2012) là **sách** hướng dẫn của Microsoft patterns & practices, có xuất bản bản in, và đã được đưa vào mục lưu trữ "Previous versions". Không phải tài liệu sản phẩm hay đặc tả. Hạ hạng để nhất quán với ds36 F7 (eBook hướng dẫn kiến trúc → B). |
| S3 | A | **A (giữ, dùng hẹp)** | Đây là tài liệu chính thức AWS Prescriptive Guidance. Tuy vậy, chính researcher đã phải loại ba đoạn có chất lượng kém ("exponential growth", mục Snapshots trộn với backup, "at-most-once" trái với S1). Vì thế chỉ giữ hạng A cho các câu đã dùng, và **mỗi câu đó đều có S1 đi kèm**. Không có ý nào của script chỉ dựa vào S3. |
| S4 | A | A | Bài peer-reviewed (JSS 2021). Ghi chú: researcher đọc bản preprint "accepted for publication", không đọc bản in. Các câu dùng là câu định tính, chấp nhận được. |
| S5 | A | A | Văn bản luật gốc. |
| S6 | B | B | Fowler (2005), bản nháp, không cập nhật. Chỉ dùng bổ trợ. |

**Kiểm chuyện "nếu hạ S1/S3":** nếu cả S1 và S3 đều chỉ đáng hạng B thì còn lại S4 (A). S4 đỡ được log chỉ ghi thêm, việc dùng snapshot/projection trong thực tế, độ phức tạp, phiên bản event và xung đột với quyền xoá. Nhưng S4 **không đỡ** được hai ý: event bù (compensating event), và "snapshot là tối ưu, tạo lại được" (nhịp 10 và 13, chỗ đó chỉ còn S2 và S6, đều hạng B). Vì vậy quyết định giữ S1 hạng A là quyết định quan trọng. Mình giữ A với lý do đã nêu ở trên. Nếu chủ series muốn chuẩn khắt khe hơn (tài liệu "pattern" của nhà cung cấp chỉ đáng hạng B), thì phải tìm nguồn A cho event bù và snapshot trước khi publish, và việc đó cũng phải làm lại cho ds36.

Sau khi hạ S2: mọi nhãn có [S2] (nhịp 8, 9, 10, 11, 13) vẫn còn S1 hạng A đi kèm. **Ngoại lệ là câu "Sổ kế toán cũng làm vậy" (nhịp 10)**: chỉ có S2 và S6, cả hai hạng B (S1 chỉ có tip "payment ledger"). Đây là ví dụ thực tế, không phải giải pháp, nên theo docs/07 dùng hạng B là được (B dùng cho "kiến trúc, case study, best practice"). Có hai nguồn B độc lập, nói chung chung, không nêu chuẩn mực kế toán nào → chấp nhận được. Chỉ cần sửa nhãn (F2).

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "“Sao nợ tôi ra con số này?” Lật sổ, chỉ thấy vết tẩy." | Hook (VO + on-screen) | ASSUMPTION | — | Nhịp 4 trả lời vì sao không lần lại được, nhịp 5–6 và 14 trả lời cách lần lại. Không clickbait. Câu chữ hơi lệch với teaser ds40 (F7). | nit (F7) | Xem F7 |
| 2 | "Làng giờ có năm xóm. Sổ nợ chỉ ghi một ô: số dư." · trả ba quan: 10 → 7 | Nhịp 2–3 | ASSUMPTION | — | Biến thể câu mốc đúng season-2 §3. 10 → 7 khớp ds39 (nợ gốc 10, Đình Sinh ghi trả 3 thành 7). | — | — |
| 3 | "Cãi nhau thì chỉ còn số cuối, không ai lần lại được." | Nhịp 4 | ASSUMPTION | (S1 Context: "CRUD systems only store the latest state… you lose data history") | Truyện ánh xạ đúng vấn đề có nguồn. S1 cũng ghi rõ "if you don't implement an auditing mechanism", và script không nói CRUD thì luôn mất lịch sử. | — | — |
| 4 | Sổ nhật ký "chỉ ghi thêm từng việc: vay mười, trả ba. Số dư là cộng lại từ đầu." · `#1 vay 10` · `#2 trả 3` | Nhịp 5 | ASSUMPTION | (S1 Solution, Event design; E1) | Dòng sổ ghi **việc** ("trả 3"), không ghi kết quả ("số dư 7"), đúng S1 Event design. "Cộng lại từ đầu" chỉ nằm trong chuyện làng, nhịp 7 có chốt ngay sau. | — | — |
| 5 | "Ghi nhầm trả bốn, thật ra trả hai? Không tẩy. Ghi thêm dòng đính chính: trả hai chứ không phải bốn." · `#4 trả 4` · `#5 đính chính dòng 4: trả 2, không phải 4 (+2)` | Nhịp 6 | ASSUMPTION | (S1 Versioning events; E1) | Dòng đính chính là **một việc mới có nghĩa** (+2, chỉ về dòng 4), không phải "sửa số dư thành X". Dòng #4 vẫn còn nguyên. Đạt ghi chú sau research. Nhưng số dòng nhảy từ #2 sang #4 (F4). | minor (F4) | Xem F4 |
| 6 | "cuối tháng chốt số dư cho đỡ cộng. Cái giá: sổ dài, tính tốn công, muốn xoá hẳn một dòng cũng khó." · visual: các trang trước dòng chốt vẫn còn | Nhịp 7 | ASSUMPTION | (S1, S2, S3) | "Cuối tháng" chỉ nằm trong chuyện làng. Visual giữ trang cũ. Chữ "khó", không phải "không thể". Đạt. | — | — |
| 7 | "Trong hệ thống, đó là event sourcing: lưu mọi việc đã xảy ra vào một kho chỉ ghi thêm, không chỉ số cuối." · `append-only` | Nhịp 8 | FACT | S1, S3 (A); S4 (A); S2, S6 (B) | **verified**. S1: "Instead of storing only the current state… store the full series of actions taken on an object in an append-only store". S4: "stored as an append-only log of all state changes". Có câu dẫn "Trong hệ thống" (bible §5). Không vẽ hòm thư (S1: store ≠ broker). | — | — |
| 8 | "Mỗi việc là một event. Trạng thái hiện tại suy ra bằng cách phát lại các event theo thứ tự: replay." | Nhịp 9 | FACT | S1, S3 (A); S2 (B) | **verified**. S1: "Applications derive the current state of an entity by replaying all the events in its stream"; "ordered sequence of events". Câu không nói tần suất, nên không ngụ ý mỗi lần đọc đều phát lại từ đầu (xem mục Materialized view). | — | — |
| 9 | "Theo nguyên tắc, không sửa event cũ. Sai thì thêm một event bù; event gốc vẫn còn." · `compensating event` | Nhịp 10 | FACT | S1 (A); S4 (A, sắc thái); S2 (B) | **verified**. S1: "you should never update the event data. The only way to update an entity or undo a change is to add a compensating event"; "The original event remains in the stream". Chữ "Theo nguyên tắc" đúng với S4 ("self imposed", "not enforced in any manner"). **⚠ "không sửa" là quy ước, không phải cơ chế: đạt.** | — | — |
| 10 | On-screen: "có sẵn lịch sử (`audit trail`)" | Nhịp 10 | FACT | S1, S3 (A) | **verified**. S1: "Append-only event storage provides an audit trail". Không có ổ khoá, niêm phong, "dấu", "mã tóm tắt" → **không dạy trước ds50**. | — | — |
| 11 | "Sổ kế toán cũng làm vậy." · *(dòng nhỏ)* "sổ kế toán: không xoá, ghi thêm bút toán điều chỉnh" | Nhịp 10 | FACT (ví dụ thực tế) | S2 (B), S6 (B) | **verified ở mức B**. S2: "accounting systems store individual transactions…"; "you cannot delete or change it, although you can create a new corrective or reversing transaction". S6: "an Account is itself an example of Event Sourcing". Nói chung, không nêu chuẩn mực nào. Nhãn nhịp đang ghi "FACT [S1][S2]; bổ trợ [S6]", như thể S1 đỡ ý kế toán. | minor (F2) | Xem F2 |
| 12 | "Phát lại dài thì tốn, nên chụp snapshot: trạng thái tại một điểm, rồi chỉ phát lại phần sau." · `#5 = 5` + phát lại `#6 #7` → `10` | Nhịp 11 | FACT | S1, S3 (A); S2 (B); E1 | **verified**. S1: "If the streams are large, replaying every event… becomes costly… A snapshot is a serialized representation of the entity's state at a specific point… load the most recent snapshot and replay only the events that occur after it". Số khớp E1 (đã chạy lại). Không nêu tần suất chụp. Visual giữ ô #1–#5. | — | — |
| 13 | "Cái giá: phức tạp hơn, và xoá hẳn dữ liệu cá nhân khi luật yêu cầu thì khó hơn." · on-screen: nhiều phiên bản event (`event versioning`) · "khó hơn, không phải không thể (vd. GDPR Điều 17, có điều kiện, ngoại lệ)" · "nhiều hệ thống dùng cách lưu thường là đủ" | Nhịp 12 | FACT | S1, S3, S4, S5 (A) | **verified**. Độ phức tạp: S1 "a complex pattern that introduces significant trade-offs", S4 "steep learning curve". Phiên bản: S1, S3, S4. Xoá: S1 "conflicts with data protection regulations… design for this tension" + cách làm (để dữ liệu ngoài kho, crypto-shredding), S4 §6 (viết lại, tách kho). GDPR 17(1)/(3) có điều kiện và ngoại lệ (S5). Chữ "nhiều" yếu hơn "most" của S1, vẫn an toàn. Không nêu luật Việt Nam. **⚠ xoá khó, không phải không thể: đạt.** | — | — |
| 14 | "Khác với làng ở chỗ: snapshot không phải gốc, chỉ để tính cho nhanh. Gốc vẫn là các event, tạo lại snapshot lúc nào cũng được." | Nhịp 13 | FACT | S1 (A); S2 (B) | **verified**. Gần như nguyên văn S1 Note: "Snapshots are an optimization, not a replacement for the eventstream. The eventstream remains the source of truth, and you can regenerate snapshots from it at any time." Nhịp "Khác với làng" có nguồn A, đạt season-2 §2.1. **⚠ snapshot là tối ưu: đạt.** Điểm "khác" hơi mờ so với cảnh làng đã vẽ (F3). | minor (F3) | Xem F3 |
| 15 | "Giữ lại từng việc đã xảy ra thì con số cuối lúc nào cũng lần lại được." | Câu kết | OPINION | (S1, S2) | Đúng câu trong outline hàng 41 và ghi chú sau research. Câu nói về khả năng **lần lại** con số cuối, không hứa các dòng đều đúng (S1: event sai vẫn nằm trong store). Đúng về kỹ thuật. | — | — |
| 16 | "Nhưng rồi… mỗi dòng mới, bốn xóm đều muốn biết, người đưa tin chạy tới từng xóm." · **Tập sau:** Một tin, bốn hòm thư | Teaser | ASSUMPTION | (S1 "Extra event handlers can listen…") | Mầm khớp outline hàng 41 và tên tập ds42. Người đưa tin chỉ mang **bản chép**, sổ vẫn ở nhà (đúng S1: store ≠ broker). Nhưng hình ảnh lệch với hook ds42 (F5). | minor (F5) | Xem F5 |
| 17 | Outro "Follow kênh và ấn thích để không bỏ lỡ video mới!" | Đuôi tập | — | outro.vi.txt | Đúng nguyên văn, không gắn nhãn, không tính vào số âm tiết. Đúng bible §5. | — | — |

## Danh sách lỗi và đề xuất sửa

| # | Mức độ | Nhịp | Vấn đề | Đề xuất sửa (scriptwriter quyết câu chữ) |
|---|---|---|---|---|
| F1 | minor | Header | Header vẫn ghi "đếm tay v1 = 298… **Chưa chạy** lệnh bible §6". season-2 §2.4 yêu cầu ghi kết quả lệnh. Số đo thật: **313** (locale mặc định). | Ghi "lệnh bible §6: 313", bỏ số đếm tay. Để QA bấm giờ bằng Thanh Bình (timeline 78s + outro ~3s). |
| F2 | minor | 10 (nhãn) + sources.md | (a) Mình hạ S2 xuống **B** (xem bảng hạng nguồn). (b) Câu "Sổ kế toán cũng làm vậy" chỉ có S2 và S6 (B) đỡ, S1 không nói gì về kế toán. Nhãn "FACT [S1][S2]; bổ trợ [S6]" khiến người đọc tưởng ý kế toán có nguồn A. Mức B là đủ cho ví dụ thực tế (docs/07), nhưng nhãn cần ghi đúng. | sources.md: đổi S2 → B (ghi là sách 2012, đã lưu trữ). Nhãn nhịp 10, ví dụ: "FACT [S1] (event bù, audit trail); ví dụ kế toán [S2][S6] (B)". Giữ nguyên VO. |
| F3 | minor | 13 | Câu "snapshot không phải gốc" đúng và có nguồn A. Nhưng cảnh làng ở nhịp 7 **đã** giữ trang cũ, và ông Lành cũng chưa từng coi số chốt là gốc. Vì vậy người xem khó thấy "khác" ở chỗ nào. Chỗ ẩn dụ thật sự không khớp: ở làng, "chốt số dư" được **ghi thành một dòng trong chính sổ nhật ký** (visual nhịp 7). Trong hệ thống, snapshot nằm **ngoài** dòng event, không phải một event (S2: "In addition to the full stream of events in the event store, you can store a snapshot"; S1: "serialized representation of the entity's state"). Ngoài ra, ở làng cộng lại từ đầu rất cực, còn trong hệ thống tạo lại snapshot là việc làm được bất cứ lúc nào. | Tuỳ chọn, không bắt buộc. Ví dụ: "Khác với làng ở chỗ: snapshot không ghi vào sổ như một dòng. Nó nằm riêng, chỉ để tính cho nhanh; gốc vẫn là các event, tạo lại lúc nào cũng được." Nhãn giữ [S1][S2]. Nếu giữ câu cũ thì vẫn pass. |
| F4 | minor | 5–6, 11 (on-screen) | Số dòng của chị Lái trên màn hình là #1, #2, rồi nhảy sang #4, #5 (theo E1, #3 là dòng "Hai vay 5"). Người xem sẽ thấy thiếu #3 mà không biết vì sao. Nhịp 11 có `#6 #7` nhưng VO không nhắc hai dòng này là gì. | Storyboard cho dòng `#3 Hai vay 5` hiện **mờ** (dòng của người khác) ở nhịp 5–6. Làm vậy còn minh hoạ luôn ý "mỗi người một dòng event" (S1 "Each entity… has its own eventstream"), không cần thêm lời. Nhịp 11: ghi kèm giá trị `#6 vay +6` · `#7 trả −1` để phép cộng 5 + 6 − 1 = 10 tự giải thích. Không đổi số (giữ khớp E1). |
| F5 | minor | 15 (teaser) ↔ ds42 nhịp 1–2 | Teaser ds41: **ông Lành** ghi một dòng **sổ nợ**, **Cam** và người đưa tin toả đi bốn ngả. Hook ds42 (script v1): **chú Tào** ghi **giá gạo** ở sổ kho, **Quýt, Dừa, Mít, Na** viết bốn lá thư rồi chạy. Ý mầm thì khớp, nhưng người, sổ và tin đều khác. Thêm nữa: season-2 §4 dựng Cam (đã lớn) là "đứng thay vì chạy", trong khi visual teaser cho Cam toả đi cùng người đưa tin. | Chọn một phía để thống nhất: (a) teaser ds41 vẫn là ông Lành, nhưng VO ds42 nhịp 2 nhắc "sổ ghi việc gì mới thì các làng đều muốn biết, giá gạo cũng vậy"; hoặc (b) visual teaser ds41 chuyển sang dòng mới ở sổ kho của chú Tào. Cam chỉ đứng ở trạm phân người, không chạy. Báo cho scriptwriter của ds42 cùng lúc. |
| F6 | nit | research/code/README.md | Câu "xem notes.md §8, S5" ghi sai nguồn. Ý "không sửa là quy ước" là của **S4**, không phải S5 (S5 là GDPR). | Đổi thành "S4". |
| F7 | nit | 1 ↔ ds40 nhịp 15 | ds40 VO: "Sao nợ tôi ra **số** này?"; ds41: "Sao nợ tôi ra **con số** này?". | Thống nhất một câu cho cả hai tập (outline viết "con số"). |

## Kiểm từng ⚠ (season-2 §2.5) và các điểm được yêu cầu

| ⚠ / điểm cần kiểm | Ở đâu | Kết quả |
|---|---|---|
| 41: xoá dữ liệu trong event log **khó, không phải không thể** | Nhịp 7 (làng), 12 (VO "khó hơn", on-screen "không phải không thể") | **Đạt.** S1 (cách làm: dữ liệu ngoài kho, crypto-shredding), S4 §6 (viết lại, tách kho). Quyền xoá có điều kiện và ngoại lệ (S5 17(3)). Không nêu luật Việt Nam. |
| 41: "không sửa" là **quy ước, không phải cơ chế** | Nhịp 10 "Theo nguyên tắc, không sửa event cũ" | **Đạt.** Không có câu "không thể sửa" hay "không ai sửa được". S4 "self imposed". Code: README ghi rõ `frozen` chỉ là chi tiết của chương trình demo (code không lên màn hình). |
| 41: snapshot là **tối ưu**, không thay chuỗi event | Nhịp 7 visual, 11 (ô #1–#5 vẫn hiện), 13 | **Đạt.** S1 Note. Không nêu tần suất ở phần Engineering. "Cuối tháng" chỉ có trong chuyện làng. |
| Trọng tâm "trạng thái suy ra từ các việc" (khác ds50) | Nhịp 8, 9 | **Đạt.** |
| Không ngụ ý mỗi lần đọc đều phát lại từ đầu | Nhịp 9, 11 | **Đạt.** Nhịp 9 không nói tần suất. Nhịp 11 mô tả đúng cách S1 dựng lại một entity (snapshot + phần sau). "Cộng lại từ đầu" chỉ có ở nhịp 5 (truyện) và có chốt ngay ở nhịp 7. |
| Dòng đính chính là một việc có nghĩa | Nhịp 6, 10 | **Đạt.** "+2, đính chính dòng 4", không phải "số dư = X". |
| Không dạy trước tamper-evidence (ds50) | Toàn tập | **Đạt.** Không có "dấu", "mã tóm tắt", ổ khoá, niêm phong. Audit trail chỉ ở nghĩa "có lịch sử". |
| Quy ước ẩn dụ (season-2 §5) | Toàn tập | **Đạt.** Số chốt không bị gọi là "bảng" (cache). Không vẽ cuốn sổ thành hòm thư. Tiếng mõ chỉ có ở nhịp 8. "Sổ nhật ký chỉ ghi thêm, không tẩy" đúng bảng ẩn dụ. |

### Câu hỏi của scriptwriter: có cần một dòng nhỏ về materialized view không?
**Không cần.** Script hiện tại không nói sai: S1 dùng snapshot đúng cho việc dựng lại một entity, và không có câu nào nói "mỗi lần hỏi đều phát lại". Nếu thêm dòng này thì (1) phải đưa vào một thuật ngữ mới, chạm sang CQRS (brief để ngoài phạm vi); (2) dễ lẫn với "bảng" (= cache); (3) on-screen nhịp 12 đã dày chữ. Nếu sau này vẫn muốn thêm, chỉ để trên màn hình ở nhịp 11, ví dụ "*(dòng nhỏ)* để đọc nhanh, hệ thống thường dựng sẵn bản xem (`materialized view`), có độ trễ" [S1: "Applications typically implement materialized views…"; "only eventually consistent"], và không vẽ thành bảng.

## Tiêu chuẩn mùa 2 (season-2 §2)
- **§2.1 nguồn A cho từng giải pháp** (đã mở lại): kho chỉ ghi thêm → S1, S3, S4. Replay → S1, S3. Event bù → S1. Snapshot → S1, S3. Audit trail → S1, S3. Cái giá → S1, S3, S4, S5. "Khác với làng" → S1. **Đạt.** Lưu ý điều kiện đi kèm: kết quả này phụ thuộc vào việc giữ S1 hạng A (xem mục Hạng nguồn).
- **§2.4 độ dài:** lệnh bible §6 = **313** ≤ 330. **Đạt** (header cần ghi số này, F1).
- **§2.5 ⚠:** đã kiểm đủ (bảng trên).
- Không có tên sản phẩm, con số hiệu năng hay câu "exponential growth" (bible §7.6). **Đạt.**

## Code
- File: `research/code/event_log_demo.py` · Môi trường: Python 3.9.6 (`python3 -I`), macOS (Darwin 24.5.0) · Kết quả chạy: thành công. `diff` với `research/code/output.txt`: **giống hệt**.
- Output: phát lại từ đầu = 10. Snapshot #5 = 5, cộng phát lại #6, #7 = 10 (khớp). Số dư tại #2 = 7. Dòng ghi nhầm #4 vẫn còn. Thử sửa dòng cũ → `FrozenInstanceError`. Có 7 dòng cả sổ, 6 dòng của chị Lái.
- Khớp lời nói: **có**. Kiểm tay: 10 − 3 − 4 + 2 = 5; 5 + 6 − 1 = 10. Không có code nào lên màn hình. `frozen` chỉ là chi tiết của bản demo, không được dùng làm bằng chứng cho "không sửa được" (README đã ghi rõ).

## Hook & tiêu đề
- Được nội dung chứng minh: **có**. Hook #1 được nhịp 4 (vì sao không lần lại được) và nhịp 5–6, 14 (cách lần lại) chứng minh. Tiêu đề "Sổ chỉ ghi thêm, không tẩy" mô tả đúng quy ước, không hứa "không ai sửa được".

## Liên tục series
- ds39: nợ gốc 10, Đình Sinh ghi trả 3 thành 7. Khớp nhịp 3.
- ds40 → ds41: teaser ds40 (chị Lái hỏi, sổ chỉ ghi số cuối, chỗ tẩy nhoè) khớp hook ds41. Chỉ lệch một chữ (F7).
- ds41 → ds42: ý mầm khớp, hình ảnh lệch (F5).
- Nhân vật: chị Lái (đòn gánh, khăn mỏ quạ xanh), ông Lành (kính, bút lông) đúng bible §3 và season-2 §4. Cam (F5).

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm hay PII. Không có tên công ty, sản phẩm hay sự cố thật.
- [x] Checklist ẩn danh: không áp dụng (không có EXPERIENCE).
- [x] Checklist bảo mật: không áp dụng (SYS). Có nhắc GDPR ở mức khái niệm, có điều kiện, không phải lời khuyên pháp lý.

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 5 (F1–F5) · Nit: 2 (F6–F7)
- **Verdict: passed.** Nên sửa F1 và F2 (header, nhãn, hạng S2) trước storyboard. F4 và F5 xử lý ở storyboard (F5 phối hợp với ds42). F3 là tuỳ chọn.


## Re-check trước production — 2026-11-07

- Reviewer: agent fact-check độc lập với producer; đọc toàn bộ script hiện tại và bảng khẳng định/lỗi vòng trước.
- Script: **v1.3**, concept xóm (2026-11-03).
- SHA-256 của script được duyệt: `af7f95c9f37a2ec7d5dd26475dadc64f62c3703f19bf86bbc6de808666934675`.
- Lệnh đếm nguyên văn bible §6: **313** ≤ 330, chưa gồm outro. Thời lượng phải đo bằng VO thật.

### Kiểm lại nội dung và nguồn

| Phần | Kết quả |
|---|---|
| Nhịp 1–7, 15: chuyện làng và số minh hoạ | ASSUMPTION; giữ một làng, năm xóm. Dòng #3 của bà Hai hiện mờ giải thích số dòng bị xen; dòng bù #5 sửa tác động #4, không xoá #4. Teaser ở kho với chú Tào và bốn người đưa tin khớp ds42; không để Cam chạy. |
| Nhịp 8–9: event sourcing và replay | verified: tự mở [Azure S1](https://learn.microsoft.com/en-us/azure/architecture/patterns/event-sourcing), phần Solution. Event là việc đã xảy ra; thứ tự thuộc stream của đối tượng; không ngụ ý đọc lần nào cũng phát lại từ đầu. |
| Nhịp 10: event bù và kế toán | verified: S1 Versioning events; tự mở [sách S2](https://learn.microsoft.com/en-us/previous-versions/msp-n-p/jj591559(v=pandp.10)), phần Why should I use event sourcing. Nhãn nguồn đã tách đúng ví dụ kế toán hạng B. |
| “Theo nguyên tắc, không sửa” | verified: tự mở [paper S4](https://arxiv.org/html/2104.01146), §4.2 và phần so sánh blockchain: bất biến là quy ước của pattern, không phải bảo đảm chống sửa. Script không vẽ khoá/niêm phong. |
| Nhịp 11 và 13: snapshot | verified: S1 Entity state re-creation + Note; S2 Event stores. Snapshot giúp giảm replay, nằm riêng ngoài chuỗi event trong mô hình đang giải thích; eventstream vẫn là gốc. Không nêu tần suất “chuẩn”. |
| Nhịp 12: chi phí và quyền xoá | verified: S1 Important, Personal data; S4 phần thách thức và Privacy. Chỉ nói khó hơn, không nói bất khả thi. Tự mở [GDPR bản gốc EUR-Lex, Điều 17](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32016R0679): quyền xoá có căn cứ áp dụng và ngoại lệ; on-screen ghi rõ sắc thái này. Không đưa luật Việt Nam hoặc lời khuyên pháp lý. |
| Nhịp 14, hook và tiêu đề | Câu kết OPINION của series nói khả năng tái dựng từ các dòng đã lưu, không bảo đảm mỗi event đúng. Hook được trả lời ở nhịp 5–6/9–10; tiêu đề chỉ mô tả quy ước ghi. |
| Bảo mật/PII | Không có dữ liệu thật, thông tin nội bộ, trải nghiệm cần ẩn danh hoặc nội dung tấn công. |

### Lỗi vòng trước

F1 header đã ghi số đo thật. F2 nhãn kế toán và S2 hạng B đã sửa. F3 snapshot nằm riêng được nói rõ trong VO. F4 số dòng và số #6/#7 có visual giải thích. F5 teaser chuyển sang chú Tào và bốn người đưa tin. F6 README nguồn S4 đã đúng. F7 hook khớp nguyên văn teaser ds40. Không phát hiện blocker/major mới do concept xóm.

### Chạy lại demo

`python3 -I research/code/event_log_demo.py` thoát 0 (Python 3.9.6). Lưu `research/code/output-recheck-2026-11-07.txt`; mọi dòng không rỗng của output mới có trong output gốc. Phát lại đầy đủ = 10; snapshot #5 (=5) rồi #6 (+6), #7 (−1) cũng =10; số dư tại #2 =7; dòng sai vẫn còn. FrozenInstanceError chỉ mô tả bản demo, không được dùng để hứa event thực tế không sửa được.

**Verdict hiện tại: passed — 0 blocker, 0 major.** Ghi chú production: giữ event cũ khi dựng snapshot/bù và đo thời lượng bằng TTS; đây chưa phải QA video.
