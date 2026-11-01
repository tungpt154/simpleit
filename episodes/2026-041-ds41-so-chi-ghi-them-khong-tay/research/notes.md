# Notes — 2026-041-ds41-so-chi-ghi-them-khong-tay

> Researcher, 2026-11-01. Nguồn: `sources.md` (S1–S6, E1). Mọi nguồn đã mở và đọc nguyên văn (S6 là hạng B, chỉ bổ trợ). Không viết script ở đây.

## 1. Tóm tắt dễ hiểu

- **Cách thường: chỉ giữ số cuối.** Phần lớn ứng dụng lưu trạng thái mới nhất rồi ghi đè khi đổi (CRUD). Nếu không có một sổ ghi riêng từng thao tác thì **mất lịch sử** [S1 Context]. → đúng cảnh mở đầu: sổ nợ chỉ có số dư, tẩy sửa, chị Lái hỏi "sao ra con số này?" thì không ai lần lại được.
- **Event sourcing: ghi từng việc, chỉ ghi thêm.** Thay vì chỉ lưu trạng thái hiện tại, lưu **toàn bộ chuỗi việc đã xảy ra** với một đối tượng vào một kho **chỉ ghi thêm** (append-only); kho này là **nguồn sự thật** [S1, S2, S3]. Mỗi đối tượng (vd. mỗi người nợ) có **dòng sự kiện riêng, có thứ tự** [S1].
- **Trạng thái = phát lại.** Muốn biết số dư hiện tại thì lấy các sự kiện của người đó, áp lần lượt từ đầu (replay / "rehydration") [S1, S2, S3]. Dừng ở giữa thì ra trạng thái **tại thời điểm đó** [S2, S3, S6]. E1: số dư tại dòng #2 = 7, cuối cùng = 10.
- **Sự kiện ghi ý định, không ghi số kết quả.** Ghi "đặt 2 chỗ" có giá trị hơn "số chỗ còn lại đổi thành 42" — cái đầu nói chuyện gì đã xảy ra, cái sau chỉ nói kết quả [S1 Event design]. → dòng "chị Lái trả 3 quan" là đúng kiểu; **không** ghi "số dư chị Lái: 7".
- **Sai thì ghi thêm sự kiện bù.** Không sửa dữ liệu sự kiện; cách duy nhất để sửa/huỷ là thêm **compensating event** — "một sự kiện mới đảo ngược hoặc sửa tác dụng của sự kiện trước"; sự kiện gốc **vẫn nằm trong dòng** [S1]. Kế toán làm đúng như vậy: giao dịch đã xảy ra thì không xoá/sửa, chỉ thêm bút toán điều chỉnh/đảo [S2]. E1: dòng #4 ghi nhầm vẫn còn, dòng #5 bù.
- **Snapshot.** Dòng dài thì phát lại tốn thời gian và tính toán; chụp **snapshot** (trạng thái tại một điểm trong dòng) định kỳ, vd. mỗi N sự kiện; khi cần thì lấy snapshot mới nhất rồi chỉ phát lại phần sau [S1, S2, S3]. **Snapshot chỉ để tối ưu, không thay dòng sự kiện**; dòng sự kiện vẫn là nguồn sự thật và có thể tạo lại snapshot bất cứ lúc nào [S1 Note]. Tần suất là đánh đổi (tốn chỗ lưu vs. đỡ thời gian phát lại) và phụ thuộc hệ thống [S1, S2]. E1: snapshot #5 + phát lại #6–#7 = phát lại từ đầu.
- **Lịch sử có sẵn.** Kho chỉ ghi thêm cho sẵn **audit trail** — biết ai làm gì, lúc nào [S1, S2, S3]; giúp gỡ lỗi (phát lại để xem chuyện gì đã xảy ra) [S2, S6].
- **Cái giá.**
  - *Phức tạp:* Microsoft gọi đây là "a complex pattern that introduces significant trade-offs"; đổi cách lưu, xử lý đồng thời, tiến hoá schema, truy vấn; chuyển sang/ra khỏi tốn kém; với đa số hệ thống, cách thường là đủ [S1 Important]. Phải đổi cách nghĩ từ CRUD [S3]; "steep learning curve" là một trong năm thách thức thực tế [S4].
  - *Đọc/tính tốn công:* phát lại tốn → hệ thống thường dựng sẵn bản xem (materialized view/projection), và bản này **nhất quán sau** (có độ trễ) [S1]; truy vấn kiểu "mọi đơn > 250$" khó/đắt [S2, S3].
  - *Phiên bản sự kiện:* định dạng sự kiện sẽ đổi theo thời gian; phải xử lý nhiều phiên bản (version, upcasting…) [S1, S2, S3, S4]. Lỗi phần mềm đã sinh sự kiện sai thì sự kiện sai **vẫn còn** — sửa code không sửa được lịch sử [S1].
  - *Xoá dữ liệu khó:* kho bất biến, chỉ ghi thêm **xung đột** với luật yêu cầu xoá dữ liệu cá nhân ("right to be forgotten"); xoá sự kiện làm hỏng tính toàn vẹn của dòng [S1]. Cách làm: để dữ liệu cá nhân **ngoài** kho sự kiện, sự kiện chỉ giữ mã tham chiếu; hoặc **crypto-shredding** — mã hoá theo từng người, xoá chìa thì dữ liệu không đọc lại được [S1]; một số hệ thống ẩn danh/viết lại sự kiện [S4 §6]. Ví dụ luật có thật: GDPR Điều 17 [S5] — quyền xoá có **điều kiện và ngoại lệ** (vd. nghĩa vụ pháp lý, khiếu kiện).

## 2. Khẳng định dự kiến trong brief — kết quả

| # | Khẳng định (brief) | Kết quả | Nguồn | Ghi chú |
|---|---|---|---|---|
| 1 | Lưu chuỗi sự kiện thay đổi trạng thái vào kho chỉ ghi thêm; trạng thái hiện tại là kết quả phát lại | **verified** | S1, S2, S3; S6 (B); E1 | Sắc thái: thứ tự là **trong từng dòng sự kiện của một đối tượng** [S1]; thực tế đọc thường qua bản xem dựng sẵn, không phát lại mỗi lần hỏi [S1] — đừng nói "mỗi lần hỏi đều cộng lại từ đầu". |
| 2 | Sự kiện không bị sửa; sửa sai bằng sự kiện bù | **verified** (có sắc thái) | S1, S2; S4 | Đúng như **nguyên tắc** của pattern [S1 "you should never update the event data"]. Nhưng "không bị sửa" là **tự đặt, không được cưỡng chế** [S4]; 8/19 hệ thống khảo sát có sửa sự kiện [S4]; S1 coi "in-place migration" là cách cuối cùng. Nói "không sửa", tránh "không thể sửa" / "không ai sửa được" (chống sửa là ds50). |
| 3 | Snapshot định kỳ giúp không phải phát lại từ đầu | **verified** | S1, S2, S3; S6 (B); E1 | Snapshot **không thay** dòng sự kiện [S1 Note]. Tần suất tuỳ hệ thống (S1 "every N events", S2 ví dụ "every 100 events", S6 "overnight") — "mỗi tháng" trong làng là hư cấu, ổn. |
| 4 | Có sẵn lịch sử/audit trail như một hệ quả | **verified** | S1, S2, S3 | Sắc thái: chỉ có lịch sử chưa phải event sourcing — có thể có log riêng bên cạnh số cuối [S6, S1 Context]; điểm cốt lõi là **trạng thái suy ra từ sự kiện** [S6]. Audit trail ở đây **không** đồng nghĩa chống sửa (ds50). |
| 5 | Cái giá: phức tạp hơn, phải quản lý phiên bản sự kiện; xoá dữ liệu (vd. yêu cầu xoá thông tin cá nhân) khó hơn | **verified** | S1, S2, S3, S4, S5 | Nói "khó hơn", **không** nói "không xoá được" — có cách (S1, S4). Nếu nhắc luật: quyền xoá có điều kiện [S5]; không nhắc luật Việt Nam (chưa kiểm). |

Không có khẳng định nào **unsupported**. Khẳng định 2 cần diễn đạt cẩn thận (xem §5).

## 3. Ánh xạ làng → kỹ thuật (đối chiếu outline hàng 41)

| Trong làng (outline) | Kỹ thuật | Khớp? | Nguồn |
|---|---|---|---|
| Sổ nợ ghi số dư, sai thì tẩy sửa | lưu trạng thái hiện tại, cập nhật tại chỗ (CRUD) → mất lịch sử | khớp | S1 Context |
| Chị Lái hỏi "sao nợ tôi ra con số này?", không ai lần lại được | không có audit trail / không tái tạo được trạng thái quá khứ | khớp | S1, S2 |
| Sổ nhật ký chỉ ghi thêm từng việc ("chị Lái trả 3 quan") | append-only event store; sự kiện ghi ý định | khớp | S1 (Solution, Event design), S2 |
| Số dư = cộng lại từ đầu | replay / rehydration | khớp (sắc thái: chỉ cộng các việc **của chị Lái** — một dòng/đối tượng) | S1, S2 |
| Sai thì ghi thêm dòng đính chính | compensating event; dòng gốc vẫn còn | khớp — dòng đính chính phải là **một việc mới có nghĩa** ("ghi nhầm, bớt lại 2 quan"), không phải ghi chú "sửa số dư thành X" hay gạch dòng cũ | S1, S2; E1 |
| Mỗi tháng chốt số dư cho đỡ cộng lại | snapshot | khớp, **với điều kiện** không vẽ/nói là bỏ các trang cũ sau khi chốt | S1 Note, S2 |
| Sổ dài; tính số dư tốn công | chi phí lưu trữ, chi phí phát lại | khớp | S1, S2, S3 |
| ⚠ Muốn xoá hẳn một dòng thì khó | xung đột với yêu cầu xoá dữ liệu cá nhân | khớp | S1, S4, S5 |
| Mầm tập sau: mỗi dòng mới, bốn làng đều muốn biết | sự kiện được phát cho bên đăng ký (dẫn sang pub/sub ds42) | khớp | S1 ("Extra event handlers can listen for specific events"; "decoupled from the systems that subscribe"), S2 ("Events are one-way messages… One or more recipients (subscribers)") |

Quy ước ẩn dụ (season-2 §5): "Sổ nhật ký chỉ ghi thêm, không tẩy" = event log. **Không** gọi bản chốt số dư là "bảng" (bảng = cache) — gọi "chốt số dư"/"số chốt". Không dùng "dấu", "mã tóm tắt" trong tập này (để ds49–50).

## 4. Nhịp "Khác với làng ở chỗ…" — các phương án có nguồn

- **K1 (khuyến nghị): Chốt số dư không thay cuốn sổ.** "Khác với làng ở chỗ: chốt số dư chỉ để tính cho nhanh; hệ thống vẫn giữ mọi dòng cũ làm gốc, và lúc nào cũng tính lại được số chốt từ chúng." Nguồn: S1 Note ("Snapshots are an optimization, not a replacement for the eventstream. The eventstream remains the source of truth, and you can regenerate snapshots from it at any time"), S2 ("In addition to the full stream of events…"). Lý do chọn: chặn đúng hiểu lầm dễ nảy sinh nhất từ chuyện "mỗi tháng chốt sổ" (kiểu sổ sách đời thường: chốt rồi cất/bỏ trang cũ). Lưu ý: hệ thống có thể **lưu trữ** (archive) sự kiện cũ sang chỗ rẻ hơn [S3] — lưu trữ ≠ xoá; câu "vẫn giữ" vẫn đúng.
- **K2: Mỗi người một dòng sự kiện riêng.** "Khác với làng ở chỗ: hệ thống tách sẵn các việc của từng người, tính nợ chị Lái chỉ cần đọc lại các việc của chị Lái, không phải lật cả cuốn sổ." Nguồn: S1 ("Each entity in an event-sourced system has its own eventstream"), S2 ("querying for all of the events that belong to SeatsAvailability aggregate 157"). Dễ hiểu, an toàn; nhưng ít chặn hiểu lầm hơn K1.
- **K3: Thường không cộng lại mỗi lần ai hỏi.** "Khác với làng ở chỗ: hệ thống thường giữ sẵn một bản số dư, cập nhật theo từng dòng mới để tra nhanh — bản ấy có thể chậm hơn sổ một chút." Nguồn: S1 ("Applications typically implement materialized views because it's costly to read and replay events"; "only eventually consistent"). Rủi ro: chạm CQRS (brief: ngoài phạm vi) và dễ lẫn với "bảng" (cache) — chỉ dùng nếu scriptwriter tránh được cả hai.

Không khuyến nghị: "trong hệ thống, 'không sửa' chỉ là luật tự đặt" [S4] — đúng nhưng dạy trước ds50.

## 5. Đề xuất sửa brief / outline

1. **[minor] Brief khẳng định 2 "Sự kiện không bị sửa".** Nguồn A [S4] bác cách hiểu "không thể bị sửa": bất biến là tự đặt; nhiều hệ thống thật có sửa. Đề xuất: "Theo nguyên tắc, sự kiện không bị sửa; sửa sai bằng sự kiện bù." Trên video: "không sửa dòng cũ", tránh "không ai sửa được", "an toàn tuyệt đối".
2. **[minor] Câu kết nháp "Ghi lại từng việc đã xảy ra thì không cần cãi nhau về con số cuối."** Hơi quá: sự kiện ghi sai vẫn nằm trong sổ [S1 "if a bug produces incorrect events, those events persist"] — vẫn có thể cãi nhau về **một dòng**; và "ghi lại từng việc" thôi thì log thường cũng làm được [S6]. Gợi ý giữ ý, nhấn vào suy ra: "Giữ lại từng việc đã xảy ra thì con số cuối lúc nào cũng lần lại được." (scriptwriter chỉnh).
3. **[minor] Outline cột giải pháp "số dư = cộng lại từ đầu".** Đúng về khái niệm; nhưng VO không nên ngụ ý hệ thống thật cộng lại từ đầu mỗi lần hỏi [S1 materialized views; snapshot]. Câu "cộng lại từ đầu" + "chốt cho đỡ cộng" là đủ.
4. **[minor] Outline "mỗi tháng chốt số dư".** Giữ được (hư cấu). Không viết ở phần Engineering "hệ thống chốt theo tháng" — tần suất tuỳ hệ thống (S1 every N events, S2, S6). Hình vẽ: sau khi chốt, **các trang cũ vẫn còn** (khớp K1).
5. **[minor] Brief khẳng định 5 / *Ý chính* "khó xoá hẳn dữ liệu".** Đúng; không được nói thành "không xoá được". Nếu VO nhắc luật: "một số luật bảo vệ dữ liệu" hoặc GDPR [S5]; **không** nêu tên luật Việt Nam (chưa kiểm). Không nói luật "luôn bắt buộc xoá khi được yêu cầu" (S5 có điều kiện, ngoại lệ).
6. **[ghi nhận] Outline cột nguồn "Azure Architecture Center, Event Sourcing pattern"** — đã mở, đọc, xác nhận [S1]. Bổ sung S2 (A), S3 (A), S4 (A, peer-reviewed), S5 (A).
7. **[ghi nhận] Teaser ds40 → ds41** ("chị Lái hỏi: 'Sao nợ của tôi ra con số này?' — sổ chỉ ghi số cuối") khớp brief; mầm ds42 khớp S1/S2. Không có chỗ nào bị nguồn bác.

## 6. Kiểm các ⚠ của tập 41 (outline-s2)

- ⚠ hàng 41 / "Ghi chú cho người viết": "**41 (xoá dữ liệu trong event log khó)**" → **đúng** [S1 Personal data; S4 §6]. Sắc thái bắt buộc: khó chứ không phải không thể; có cách (tách dữ liệu cá nhân ra ngoài, crypto-shredding, ẩn danh/viết lại) [S1, S4].
- ⚠ trọng tâm "trạng thái suy ra từ các việc (khác tập 50: chống sửa)" → nguồn ủng hộ tách bạch: S6 nói điểm cốt lõi là mọi thay đổi trạng thái đi qua sự kiện, còn "có log" chỉ là lợi ích nhỏ; S4 nói event sourcing **không** cưỡng chế bất biến (khác blockchain). → Tập này **không** được hứa "sổ không ai sửa được" hay nhắc mã tóm tắt/hash chain.

## 7. Ví dụ thực tế (cho mở đầu / đối chiếu)

- **Sổ kế toán** (có thật, có nguồn A): "In some domains, such as accounting, event sourcing is the natural, well-established approach: accounting systems store individual transactions from which it is always possible to reconstruct the current state"; "Once a transaction has happened, you cannot delete or change it, although you can create a new corrective or reversing transaction" [S2]; Fowler: "an Account is itself an example of Event Sourcing" [S6, B]. Có thể dùng làm câu đối chiếu sau chuyện làng: "Sổ kế toán xưa nay cũng làm thế: không tẩy, chỉ ghi bút toán điều chỉnh." — nhắc **chung**, không nêu chuẩn mực kế toán cụ thể (chưa kiểm chuẩn nào).
- **Hệ thống quản lý phiên bản** (version control) là ví dụ phổ biến [S6, B]. Không nói "Git là event sourcing" (không có nguồn nói đúng như vậy).
- **Ví dụ đặt chỗ hội nghị** (S1, S2): lưu sự kiện đặt/huỷ thay vì một ô "tổng số chỗ đã đặt" — ví dụ minh hoạ của tài liệu, không phải case study công ty.
- Không dùng postmortem/case study công ty cụ thể (bible §7.6; brief ngoài phạm vi sản phẩm).

## 8. Hiểu lầm phổ biến & sắc thái

- **"Event sourcing = có log/lịch sử"** → không đủ. Có thể giữ số cuối và ghi log bên cạnh [S6, S1 Context]; event sourcing là khi **sự kiện là nguồn sự thật và trạng thái suy ra từ chúng** [S1, S6].
- **"Sự kiện không thể sửa"** → là quy ước thiết kế, không phải tính chất vật lý; nhiều hệ thống thật có sửa (vd. khi đổi schema) [S4]; S1 coi sửa tại chỗ là cách cuối cùng vì phá audit trail.
- **"Snapshot thay sổ, chốt xong bỏ sổ cũ"** → sai [S1 Note]. (Lưu trữ sang chỗ rẻ [S3] ≠ xoá.)
- **"Mỗi lần đọc đều phát lại từ đầu"** → thường không; có snapshot, cache, bản xem dựng sẵn [S1, S2, S6]; bản xem nhất quán sau [S1].
- **"Event store = message broker (vd. Kafka)"** → S1 nói rõ đừng nhầm. Ngoài phạm vi, không nêu tên sản phẩm; chỉ để scriptwriter không vẽ "hòm thư" (= message queue) làm cuốn sổ.
- **"Sửa bug là dữ liệu đúng lại"** → sự kiện sai vẫn còn; phải thêm sự kiện bù hoặc upcaster [S1]. Ngược lại, nếu bug chỉ nằm ở **cách tính** (sự kiện đúng) thì sửa code rồi phát lại là ra số đúng [S2 "Fixing errors"] — đây là một lợi ích thật, có thể dùng nếu cần.
- **"Event sourcing hợp với mọi hệ thống"** → không; Microsoft: đa số hệ thống dùng cách thường là đủ; áp dụng chọn lọc, vd. sổ thanh toán [S1]. Không dùng tuyệt đối hoá.
- **Thứ tự**: thứ tự được giữ **trong dòng của một đối tượng**; nhiều tiến trình cùng ghi phải có cơ chế (số thứ tự tăng dần, kiểm tra đồng thời lạc quan) [S1]. Không cần lên video.
- **Giao sự kiện cho bên nghe thường là "ít nhất một lần"** → bên nghe phải idempotent [S1] (nhắc "số hiệu" ds07 có thể hợp với ds42, không phải tập này). S3 lại nói "at-most-once" — mâu thuẫn giữa hai nguồn, ngoài phạm vi, **không dùng**.
- **Quyền xoá dữ liệu cá nhân** có điều kiện và ngoại lệ [S5]; crypto-shredding đổi lại tốn công mã hoá mỗi lần đọc/ghi và phải quản chìa khoá tốt [S1].

## 9. Code

Không có code trên màn hình theo brief. Bản kiểm chứng logic ở `research/code/` (`event_log_demo.py`, `output.txt`, `README.md`; Python 3.9.6, macOS 15.5; chạy 2026-11-01). Nếu storyboard cần số minh hoạ (vd. dòng sổ của chị Lái), dùng đúng số trong `output.txt` và gắn nhãn minh hoạ; đơn vị "quan" là `ASSUMPTION`.

## Không tìm được nguồn (phải bỏ khỏi script)

- "Sự kiện không thể bị sửa" (nghĩa cưỡng chế) — bị S4 bác; chỉ nói "theo nguyên tắc không sửa".
- "Event sourcing làm dữ liệu không thể xoá" — sai (S1, S4 có cách); chỉ nói "khó hơn".
- Tần suất snapshot "chuẩn" — không có.
- Số liệu hiệu năng/tăng trưởng kho — không có nguồn có điều kiện đo; không dùng "exponential growth" (S3).
- Tên/điều khoản luật Việt Nam về xoá dữ liệu cá nhân — chưa kiểm; không nhắc.
- "Git là event sourcing" — không có nguồn; chỉ nói chung "hệ thống quản lý phiên bản" nếu cần (S6, B).
- Case study công ty cụ thể — không dùng.
