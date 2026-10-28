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

## Re-check (v2.3) — 2026-10-28

- **Phạm vi:** script.vi.md v2 → v2.3, đối chiếu bằng `git diff script.vi.md` với bản đã pass.
- **Diff:** đúng 3 chỗ — (1) tiêu đề "Phiên bản: v2" → "v2.3"; (2) nhịp 7 VO "Trong phần mềm" → "Trong hệ thống" (bible §5, câu dẫn cố định); (3) thêm dòng lịch sử v2.3. Cột on-screen, visual, nhãn nguồn `FACT [S1][S2]` của nhịp 7 không đổi. Không còn chuỗi "Trong phần mềm" trong script.
- **Đánh giá:** khẳng định kỹ thuật nhịp 7 (network partition = phân mảnh mạng, đường đứt giữa hai nhóm máy) không đổi nghĩa. Nhịp 1–6, 8–14 giữ nguyên bản v2 (đã duyệt); không có thay đổi nội dung kỹ thuật khác. Ghi chú v2.3 nhắc "tạo lại VO (thêm nhịp outro)" — outro là dòng Follow cố định của series, không phải khẳng định kỹ thuật; chưa kiểm `vo.json` ở vòng này (ngoài phạm vi diff script).
- **Lỗi mới:** không có. **Verdict:** **passed** — 0 blocker · 0 major · 0 minor. `status.yaml: gates.fact_check` giữ `passed`.

## Re-check storyboard — 2026-10-28

- **Phạm vi:** phần chữ/hình kỹ thuật của `storyboard.md` (chưa dựng), đối chiếu `script.vi.md` v2.3 và `research/sources.md` (S1–S3). Không kiểm render. Không sửa storyboard/script.
- **Phương pháp:** mở lại S2 (Kleppmann) trực tiếp, xác nhận nguyên văn: "Consistency in CAP actually means linearizability… a very specific (and very strong) notion of consistency"; "has got nothing to do with the C in ACID"; Partition Tolerance "terribly mis-named"; "you don't really have any choice in this matter". S1/S3 đối chiếu theo trích dẫn đã kiểm ở vòng 1 và v2. Đọc toàn bộ bảng biến chữ, "Chữ/số được phép trên hình", sơ đồ B7–B12 và quy tắc vẽ.

| # | Mục | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|
| 1 | `c_note` "C = consistency ≠ C của ACID" (B8) | Đúng về sự kiện (S2); **chữ chưa tối ưu** | minor | Xem chi tiết (a) |
| 2 | Quả cân đỏ trên cái cân (B8) | Không gợi "chọn 2 trong 3"; **có rủi ro gợi thang liên tục** do nghiêng đòn; **biểu tượng ✓ ở đĩa A có thể đọc thành "đúng"** | minor | Xem chi tiết (b) |
| 3 | `rule_head` "Cụ Bá quyết — tuỳ việc" (B6) | pass | — | Xem (c) |
| 4 | Nhãn `p_label` và mọi chữ còn lại trên hình | pass (không CP/AP, không tên sản phẩm, không số ngoài script); 1 lỗi nhất quán hình vẽ B9 | minor | Xem (d) |

### (a) `c_note`
- **Sự kiện:** S2 xác nhận C trong CAP là linearizability và "nothing to do with the C in ACID". Script (ghi chú fact-checker nhịp 8) đã cho phép thêm chữ nhỏ này. Khẳng định không sai, không bịa.
- **Rủi ro diễn đạt (minor):**
  1. Chuỗi "A = B ≠ C" đọc mơ hồ. Người xem có thể hiểu "≠" là phủ nhận cả vế trước, hoặc "ACID sai". Ngoài ra ACID cũng có chữ C là "consistency", nên "consistency ≠ C của ACID" đọc như tự mâu thuẫn.
  2. "ACID" chưa từng được giải thích. VO không nhắc, và khán giả ngoài ngành không biết (nguyên tắc 5: giải thích thuật ngữ khi bắt buộc dùng).
  3. Thứ tự hiện: `c_note` vào ≈45.3 nhưng `lbl_c` ("consistency") vào ≈46.3, tức chú thích về C ra trước chính nhãn C. Giữ chỉ ~1.9s cho một câu có thuật ngữ lạ thì sát.
- **Đề xuất chữ (thay bảng biến `c_note`):** `C ở đây không phải C của ACID` (29 ký tự, 1 dòng, không cần glyph ≠ nên cũng bỏ rủi ro thiếu font U+2260). Phương án ngắn hơn: `C của CAP ≠ C của ACID`. Nếu giữ glyph, không đặt `= consistency` cùng chuỗi, vì nhãn `lbl_c` đã có chữ đó.
- **Mốc:** cho `lbl_c` hiện **trước hoặc cùng lúc** `c_note` (không muộn hơn). Nếu QA thấy không đọc kịp thì bỏ hẳn `c_note`, vì storyboard đã nêu như vậy ở "Điểm chưa chắc" #4 và nội dung chính không phụ thuộc.
- **Không** nên thêm chữ "linearizability" lên hình: script/VO không dùng, người xem mục tiêu không cần.

### (b) Quả cân đỏ (B8)
- **Không gợi "chọn 2 trong 3":** cân chỉ có hai đĩa C và A, P không phải đĩa; ô P chỉ xuất hiện ở B10 như "nước tự đến". Đúng với S1/S2.
- **Quả cân nằm một đĩa tại một thời điểm** khớp S1 ("one side of the partition must act as if it is unavailable"; "CAP prohibits only a tiny part of the design space") và S3. Cách dựng nhị phân (đặt vào C hoặc A) hợp với "khi đang có partition, không thể vừa A vừa C". Điểm đỏ duy nhất, đúng quy ước.
- **Rủi ro 1 (minor): nghiêng đòn.** Đòn nghiêng ≤12° theo 3 pha, về phía có quả cân, gợi nghĩa "bên nặng hơn thắng / càng thêm A càng bớt C" tức thang liên tục. Mâu thuẫn với chính quy tắc của storyboard ("không vẽ thang điểm liên tục"). S1 tuy nói A và C có thể là các mức (continuous), nhưng script không trình bày hướng đó, và nghĩa của nhịp 8 là "không thể vừa cả hai".
  - **Đề xuất:** giữ **đòn thẳng, bằng** suốt B8; khi quả cân đặt lên một đĩa, chỉ đĩa đó "chùng xuống" một nấc nhỏ hoặc sáng, còn đĩa kia hiện **hình bóng nét đứt trống** ("không đặt được cả hai"). Hoặc dùng phương án thận trọng đã ghi ở storyboard "Điểm chưa chắc" #6.
- **Rủi ro 2 (minor): ✓ trong khung thoại ở đĩa A (`iconTraLoi13`).** A theo S2 là "mọi node không hỏng đều trả lời không lỗi", **không** phải "trả lời đúng". Dấu ✓ lại được dùng ở B5 để biểu thị "sổ luôn đúng" (= C). Người xem có thể đọc ✓ ở đĩa A là "trả lời đúng", trộn A với C, mà cặp A/C chính là chỗ dễ nhầm nhất.
  - **Đề xuất:** thay ✓ bằng dấu hiệu "có hồi đáp" (khung thoại có mũi tên đi ra, hoặc khung thoại đầy đặn, hoặc "…" đã thành nét). Không dùng ✓ cho A. Cập nhật mô tả `iconTraLoi13` và nhãn "khung thoại ✓" ở sơ đồ ASCII/mermaid.
- Gắn quả cân với từ khóa: quả cân rơi đĩa A lúc VO nói "không thể vừa luôn trả lời" rồi sang C lúc "vừa luôn đúng…" **đồng nghĩa "không cùng lúc"** chứ không phải "chọn dần dần"; ok với điều kiện giữ khung kết B8 cho thấy **không** có quả cân thứ hai. Thời điểm chuyển đĩa (≈42.0 và ≈44.3) cần căn lại từ audio như storyboard đã ghi.

### (c) `rule_head` "Cụ Bá quyết — tuỳ việc"
- pass. Là nguyên văn VO nhịp 6 ("Cụ Bá quyết: tuỳ việc."), chính tả "tuỳ" khớp script. Nội dung hư cấu (ASSUMPTION), không phải khẳng định kỹ thuật; không thêm ý mới. Tách ở " — " cho plaque "CỤ BÁ QUYẾT" + "tuỳ việc" không đổi nghĩa.
- Ghi chú nhỏ (QA, không phải fact): plaque và phụ đề `sub_b6a` hiển thị cùng một câu cùng lúc (23.90–25.14); tuỳ QA có thấy thừa không.

### (d) Nhãn P và toàn bộ chữ trên hình
- **`p_label`** "P = chịu được mạng chia cắt (partition tolerance)": đúng như đã duyệt ở vòng 1/2 (#7). Phù hợp S2 (P = giao tiếp trên mạng không đồng bộ, "terribly mis-named"), và khớp visual "nước tự đến" + chip `p_choice` ("partition: không phải lựa chọn"). pass.
- **Không CP/AP:** tìm trong storyboard, chỉ xuất hiện trong câu cấm vẽ ("không gắn CP/AP cho sản phẩm nào", "không ghi chữ CP, AP ở đâu cả"). Không có chuỗi nào trên hình. pass.
- **Không tên sản phẩm/công ty:** không có trên hình hay trong metadata nháp. pass.
- **Không số ngoài script:** số trên hình chỉ là `3.000`, `2`, `3` ("chọn 2 trong 3"), `1` ("1 đấu/nhà") và `2` trong "Ngày 2" — đều có trong script. Không có giây/ms/phần trăm/số máy. pass. Số vạch/bao/người là hình, không phải chữ số.
- **Toàn bộ chuỗi trong "Chữ được phép trên hình"** đã đối chiếu với cột on-screen/Visual/VO của script v2.3: khớp, riêng `c_note` (mục a) và `rule_head` (mục c) nằm ngoài cột on-screen nhưng đã xử lý ở trên. `ACID` là thuật ngữ duy nhất không có trong script ngoài ghi chú fact-checker.
- **Phạm vi CAP:** dải `only_cut` "chỉ khi đường đứt" + dây đứt nhỏ bắt buộc ở B8; "chọn 2 trong 3" bị ✕ và gạch đỏ; chip `normal_note` "bình thường: CAP không ép phải chọn"; ô C viền đứt (nới C cho nhanh), không vẽ A bị nới, không "partition hiếm". Khớp S1 và script v2. pass.
- **Lỗi nhất quán hình vẽ (minor) — B9:** ghi chú vẽ nói "A +3, B +2" nhưng cũng nói "A n=5, B n=2 sau khi ghi" và "hiệu ≥ 3 vạch". Các số này không khớp nhau (cũng không khớp n 3 mỗi cụm ở B7). Nếu mỗi bên bắt đầu từ 3 vạch, +3/+2 cho 6 và 5, hiệu chỉ 1 vạch, và hình sẽ không thể hiện "hai bên lệch nhau" đủ rõ. **Đề xuất:** thống nhất lại số vạch đầu và vạch thêm (ví dụ cả hai bắt đầu từ 2 vạch, A thêm 4, B thêm 1, ra 6 và 3: hiệu 3). Chỉ là hình vẽ, không đổi khẳng định; storyboard sửa trước khi dựng.
- **Quan sát B12 (không tính lỗi):** mũi tên trả lời nét đứt "không bao giờ tới" mạnh hơn "chậm trả lời" của script. Chấp nhận vì máy không biết là chậm hay đứt; nên giữ "…" nhấp để hiểu là đang chờ, chưa phải "chắc chắn mất".

### Kết luận
- Blocker: 0 · Major: 0 · Minor: 3 (đề xuất: `c_note` đổi chữ/mốc, B8 bỏ nghiêng đòn + thay ✓ ở đĩa A, B9 thống nhất số vạch). Không có lỗi sự kiện; không có CP/AP, tên sản phẩm, số liệu ngoài script, PII hay nội dung an ninh nhạy cảm.
- **Verdict storyboard (phần kỹ thuật): pass có điều kiện minor.** `status.yaml: gates.fact_check` giữ `passed`. Storyboarder nên xử lý 3 đề xuất trên trước khi motion-producer dựng; không cần fact-check lại toàn bộ nếu chỉ đổi như đã nêu (chỉ cần kiểm lại chuỗi `c_note` mới và biểu tượng đĩa A).
