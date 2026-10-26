# Fact-check — 2026-013-ds13-duong-dut-giua-hai-xom

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-10-26
- **Kết quả:** failed (0 blocker · 1 major · 3 minor)

Phương pháp: tải lại S1 (Brewer 2012, PDF UCSB), S2 (Kleppmann 2015), S3 (Gilbert & Lynch 2012, PDF MIT), S4 (Vogels); trích bằng `pdftotext`. Mọi câu trích **có thật, đúng nguyên văn**. Đã đọc thêm phần "CAP-Latency connection" của S1 — đây là chỗ phát hiện lỗi major.

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | 3.000 người; kho gạo xóm Đông, **quầy bà Hai ở xóm Đoài**; Cam chạy trừ sổ kho; đường đứt; giờ đầu/chiều/ngày 2; bán quá 10/20 bao; cụ Bá quyết tuỳ việc; mỗi nhà một đấu; giấy ruộng dừng | VO nhịp 2–6 | ASSUMPTION | — | hư cấu; mapping khớp ví dụ ATM của Brewer (partition mode giới hạn thao tác, đối chiếu sau). **Nhất quán thế giới:** bible đặt quầy bà Hai ở **chợ**, và tập 15 nói chợ nằm ở **xóm Chợ** ("Ai buôn bán cũng dọn về gần chợ — xóm Chợ"); đặt quầy ở xóm Đoài mâu thuẫn. | minor | Đổi "Quầy bà Hai ở xóm Đoài" → "Quầy bà Hai ở xóm Chợ" (nhịp 2, on-screen `Quầy xóm Chợ ⇄ Sổ kho xóm Đông`), và sửa visual teaser tập 12 tương ứng (đường giữa xóm Đông và xóm Chợ). |
| 2 | "đường đứt giữa hai nhóm máy gọi là network partition — mạng bị chia cắt" | VO + on-screen nhịp 7 | FACT | S1, S2 | verified. Glossary dự án ghi "phân mảnh mạng (network partition)" — script dùng "mạng bị chia cắt" (dễ hiểu hơn nhưng lệch glossary). | minor | Chọn một: sửa script thành "phân mảnh mạng", hoặc (khuyến nghị) cập nhật glossary sang "mạng bị chia cắt" — quyết định ở glossary trước, rồi dùng nhất quán tập 12–13. |
| 3 | "Định lý CAP nói: khi đang có partition, không thể vừa luôn trả lời — availability — vừa luôn đúng như chỉ có một bản dữ liệu — consistency." | VO + on-screen nhịp 8 | FACT | S3, S2 | verified (G&L "In a network subject to communication failures, it is impossible… atomic read/write shared memory that guarantees a response to every request"; S2 C = linearizability, A = mọi node không hỏng đều trả lời). "Như chỉ có một bản dữ liệu" là cách nói gọn đúng của linearizability. **Giới hạn "chỉ khi có partition" được nói đúng** (sắc thái ⚠ outline). | — | — |
| 4 | "Bên nào vẫn nhận ghi, hai bên sẽ lệch nhau. Muốn không lệch, một bên phải tạm từ chối." | VO + on-screen nhịp 9 | FACT | S1 | verified (nguyên văn: "Allowing at least one node to update state will cause the nodes to become inconsistent, thus forfeiting C… one side of the partition must act as if it is unavailable, thus forfeiting A") | — | — |
| 5 | "Câu 'chọn 2 trong 3' dễ gây hiểu sai. Mạng đứt hay không, mình đâu được chọn." · on-screen ✕ *"chọn 2 trong 3"* · partition: không phải lựa chọn | VO + on-screen nhịp 10 | FACT | S1, S2 | verified (S1 "The '2 of 3' formulation was always misleading"; "designers cannot forfeit P"; S2 "you don't really have any choice in this matter"). "Chọn 2 trong 3" được trình bày đúng là cách hiểu sai. | — | — |
| 6 | "Và lúc đường thông, **chẳng có lý do gì** bỏ C hay A." · on-screen *bình thường: có cả C lẫn A* | VO + on-screen nhịp 10 | FACT | S1 | **wrong as worded (tuyệt đối hoá)**. S1 viết "there is **little** reason to forfeit C or A when the system is not partitioned" — và cùng bài, mục CAP-Latency, Brewer nói ngược lại cách diễn đạt của script: "Sometimes it makes sense to forfeit strong C to avoid the high latency of maintaining consistency over a wide area"; "it is relatively common to forfeit perfect consistency across the wide area for better performance". Tức là: lúc mạng bình thường, **CAP không ép** phải bỏ C hay A, nhưng vẫn **có lý do** (độ trễ) để nhiều hệ thống chủ động nới C. Mâu thuẫn trực tiếp với tập 10–11 của chính series: bản sao đọc ra số cũ khi **không có** partition, vì chép bất đồng bộ cho nhanh (PG docs: "Asynchronous communication is used when synchronous would be too slow"). Người xem theo dõi series sẽ bị dạy hai điều trái nhau; on-screen "bình thường: có cả C lẫn A" còn tuyệt đối hơn (vi phạm bible §7.4). | **major** | VO: "Và lúc đường thông, CAP không bắt mình bỏ C hay A — dù có hệ thống vẫn nới C cho nhanh." · On-screen: bình thường: CAP không ép phải chọn. (Nếu thiếu thời lượng, bỏ vế sau, chỉ giữ "CAP không bắt mình bỏ C hay A".) |
| 7 | Ô "C–A–P" trên màn hình; VO không bao giờ nói P là gì | on-screen nhịp 10 | FACT (thiếu) | S2 | P xuất hiện trên màn hình nhưng chưa được gọi tên → người mới không biết P = partition tolerance. | minor | On-screen nhịp 10 thêm nhãn nhỏ dưới ô P: `P` = chịu được mạng chia cắt (partition tolerance). Không cần thêm VO. |
| 8 | "Như làng, mỗi việc có thể chọn khác nhau: mở có giới hạn, hoặc dừng hẳn. Đường thông thì đối chiếu, bù sai sót." | VO + on-screen nhịp 11 | FACT | S1 | verified ("the choice can change according to the operation or even the specific data or user involved"; "enter an explicit partition mode that can limit some operations… restore consistency and compensate for mistakes"; ATM "limit the net withdrawal to at most k") | — | — |
| 9 | "Khác với làng ở chỗ: máy không nhìn thấy con nước. Nó chỉ thấy bên kia chậm trả lời — và tự định chậm bao lâu thì coi là đứt." | VO + on-screen nhịp 12 | FACT | S1 | verified ("there is no global notion of a partition…"; "designers can set time bounds intentionally according to target response times"; "the essence of CAP takes place during a timeout") | — | — |
| 10 | "Khi đường đứt, không thể vừa luôn đúng vừa luôn mở cửa." | câu kết | OPINION (câu của series) | — | đúng kỹ thuật, giữ đúng giới hạn "khi đường đứt" | — | — |
| 11 | "Nhưng rồi… làng năm nghìn người, cuốn sổ dày đến mức tra một tên mất nửa buổi." | teaser | ASSUMPTION | outline tập 14 | khớp outline | — | — |

## Ẩn dụ
- Đường đứt giữa kho và quầy = partition; bán có giới hạn rồi đối chiếu = chọn A có kiểm soát; dừng giấy ruộng = chọn C; chọn theo từng việc: **đúng chuẩn Brewer**, rất tốt cho người mới.
- CAP được giới hạn đúng vào lúc có partition; "chọn 2 trong 3" được trình bày đúng là hiểu sai. Lỗi duy nhất là câu tuyệt đối ở #6.
- Không gắn nhãn CP/AP cho sản phẩm nào — đúng bible §7.6.

## Code
- Không có code.

## Hook & tiêu đề
- "Đường đứt giữa hai xóm"; hook "Bán tiếp thì có thể bán gạo không có. Ngừng bán thì cả xóm đói." được chứng minh ở nhịp 5–6 và 8–11.

## Nhất quán series
- Nhân vật (bà Hai, Cam, cụ Bá) nhất quán; vị trí quầy bà Hai lệch (#1). Teaser khớp outline tập 14. Không tục ngữ bịa.
- Quan sát (không tính lỗi): kết thúc 95s, vượt khung 70–90s.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII
- [x] Ẩn danh — không áp dụng
- [x] Bảo mật — không áp dụng

## Tổng kết
- Blocker: 0 · Major: 1 (#6 "chẳng có lý do gì bỏ C hay A") · Minor: 3 (#1 vị trí quầy, #2 thuật ngữ glossary, #7 chưa gọi tên P)

## Re-check (v2) — 2026-10-26

- **Script đã kiểm:** script.vi.md (v2) · VO 328 từ · timeline kết thúc 90s (trước: 95s).
- Phương pháp: tải lại PDF Brewer 2012 (S1, pdftotext), đối chiếu nguyên văn: "because partitions are rare, there is little reason to forfeit C or A when the system is not partitioned" và (mục CAP-latency) "Sometimes it makes sense to forfeit strong C to avoid the high latency of maintaining consistency over a wide area" — **cả hai có thật, đúng ngữ cảnh**.

| Lỗi vòng 1 | Trạng thái | Ghi chú |
|---|---|---|
| #6 "chẳng có lý do gì bỏ C hay A" (**major**) | resolved | Nhịp 10: "lúc đường thông, CAP không bắt mình bỏ C hay A — dù có hệ thống vẫn nới C cho nhanh"; on-screen "bình thường: CAP không ép phải chọn". Khớp cả "little reason" lẫn mục CAP-latency của S1, và nhất quán tập 10–11 (bản sao đọc ra số cũ khi không có partition). Không còn tuyệt đối hoá. |
| #1 vị trí quầy bà Hai (minor) | resolved | Quầy ở xóm Chợ, kho ở xóm Đông; khớp teaser tập 12 và tập 15. |
| #2 thuật ngữ partition (minor) | resolved | "phân mảnh mạng" theo glossary, kèm giải thích "mạng bị chia cắt". |
| #7 chưa gọi tên P (minor) | resolved | Nhãn nhỏ `P` = chịu được mạng chia cắt (partition tolerance). |

**Lỗi mới:** không có. Nhịp 8 giữ đúng phạm vi CAP "khi đang có partition"; "chọn 2 trong 3" vẫn được trình bày là cách hiểu sai; không gắn nhãn CP/AP cho sản phẩm nào.

**Nhất quán:** teaser v2 ("tra một tên phải chờ nửa buổi") khớp nhịp 5 tập 14 v2. (Quan sát, không tính lỗi: visual teaser vẫn vẽ "cuốn sổ dày như cái gối" — chấp nhận vì tên tập 14 vẫn là "Cuốn sổ dày quá" và tập 14 nói rõ "không phải vì sổ dày".)

**Verdict:** **passed** — 0 blocker · 0 major · 0 minor mới.
