# Fact-check — 2026-040-ds40-so-dem-khong-bao-gio-cai-nhau

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-11-01
- **Kết quả:** v1 **failed** (0 blocker · 1 major · 5 minor) → re-check v2 **passed** (0 blocker · 0 major · 2 minor)

Phương pháp: tự mở lại toàn bộ nguồn, không dựa vào tóm tắt của researcher.
- S1–S6 tải lại PDF gốc bằng `curl` vào thư mục tạm riêng (HAL chặn UA trình duyệt bằng Anubis, tải lại bằng UA mặc định của curl thì được), chuyển bằng `pdftotext -layout`, gộp khoảng trắng rồi grep từng câu trích. Mọi câu trích trong `research/sources.md` mà script dựa vào đều có **nguyên văn** (vài câu chỉ khớp sau khi tính chữ ghép "ﬁ/ﬂ/ﬀ" của PDF, vd. "Conﬂict-free", "no eﬀect").
  - S1 (HAL hal-00932836, 16 trang): Abstract "accept updates without remote synchronisation"; Def. 2, Def. 3 "have delivered the same updates have equivalent state"; §2.1 "Every replica occasionally sends its local state"; chú thích 6 "would violate some invariant"; §4.1 "Merging two vectors takes the per-index maximum". S1 **không có** chuỗi "G-Counter"/"PN-Counter" (0 lần): đúng như researcher ghi.
  - S2 (HAL inria-00555588, 51 trang, trang bìa "[Research Report] RR-7506 … 2011, pp.50", nộp 2011-01-13): "strong limitations", "converge to 1 instead of the expected 2", "merge is not idempotent", "One entry per replica" (Spec. 6 và 7), "the set of replicas is well-known", "since merge is a max operation, decrement would have no eﬀect", "may diverge temporarily from its true value", "cannot be evaluated based on local information only", "the remaining alternative is to synchronise", "escrow transactions", "cannot be done by a CRDT", "super-peers". **Câu ngay sau "well-known" chưa được trích:** "Alternatively, G-Set … can serve as an increment-only counter. G-Set works even when the set of replicas is not known." (liên quan F3).
  - S3 (arXiv 1603.01529): "increases with the number of replicas", "commutative, associative, and idempotent", "point-wise maximum", "duplication, reordering". S3 viết **"GCounter"/"PNCounter"** (không gạch nối). Fig. 1: "the bottom state ⊥ is an empty map (unmapped keys implicitly mapping to zero)" (liên quan F3).
  - S4 (arXiv 1402.2237v4): "replicas must coordinate", "I-confluent for counter increment", Claim 12 (Counter increments không I-confluent với ràng buộc nhỏ hơn), "negative … account balances" (bị watermark arXiv chen giữa).
  - S5 (arXiv 1503.09052): "bounded counter", "escrow", "maintain stocks", "partition the difference", "tries to contact remote replicas".
  - S6 (arXiv 1806.10254v1): "without coordinating with any other replicas", "some global invariants can be enforced", "unable to enforce such global invariants", "grows linearly".
- Chạy lại `research/code/gcounter_demo.py` (xem mục Code). Chạy lệnh bible §6 (locale mặc định): **321**.
- Kiểm tính liên tục: script ds39 (v1, stage script) và ds41 (v1, stage script), bible §3/§4/§6/§7, season-2 §2, outline-s2 hàng 39–41 và ⚠ 40.

## Hạng nguồn (quyết định của fact-checker)

| ID | Researcher ghi | Fact-checker | Lý do |
|---|---|---|---|
| S2 (INRIA RR-7506) | A (để fact-checker quyết) | **A (giữ)** | Docs/07 xếp hạng A là "nguồn gốc", gồm cả spec. RR-7506 là báo cáo kỹ thuật **của chính nhóm tác giả đặt ra khái niệm**, chứa đặc tả gốc (Specification 6, 7) và là nơi đầu tiên dùng tên "G-Counter"/"PN-Counter". Báo cáo này không qua peer-review, nhưng do viện nghiên cứu (INRIA) phát hành, có số hiệu, văn bản cố định. Nó không phải blog hay bài tổng hợp lại của người khác. Để thận trọng: mọi ý dùng S2 đều có nguồn peer-review đỡ (cấu trúc G-/PN-Counter: S1 §4.1, S3 Fig. 1 và §7.3; tên: S3 "GCounter/PNCounter"; luật kho: S4, S5; tạm lệch: S1 Def. 2–3). Chỉ có một ý dựa **riêng** vào S2 là "phải biết trước có những bản nào", và đó lại là chỗ S2 tự nói có cách khác (F3). |
| S6 | B | B | Bản preprint arXiv của một mục trong Encyclopedia of Big Data Technologies. Script chỉ dùng S6 để bổ trợ. Đạt. |
| S1, S3, S4, S5 | A | A | Bài peer-review (SSS 2011, JPDC 2018, PVLDB 2015, SRDS 2015). |
| E1 | A (tự chạy) | A | Đã chạy lại, kết quả khớp. |

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Đình Sinh bán ba bao, xóm Gốm bán năm. Gộp sổ, lấy số lớn hơn: năm." · **3 + 5 = … 5?** | Hook (VO + on-screen) | ASSUMPTION (cơ chế FACT) | S2 §3.1.2; E1 | **verified**. Gộp một số chung bằng max thì mất lượt: S2 ra "1 instead of the expected 2", E1 ra 3+5 → 5. Nhịp 4–5 chứng minh hook. | — | — |
| 2 | "Làng giờ có năm xóm… mỗi xóm một sổ đếm bao bán ra." (đã đổi 2026-11-03; trước: "Vùng Đình Sinh năm ấy có năm xóm…") | Nhịp 2 | ASSUMPTION | — | Khớp ds39/ds41 (năm xóm). Visual "xe hàng chở bao gạo từ kho… toả đi bốn hướng" có vấn đề, xem F4. | minor (F4) | Xem F4 |
| 3 | "Sổ chỉ có một con số. Cộng lại ra tám, nhưng thư xóm Gốm tới lần nữa là mười ba." | Nhịp 3 | ASSUMPTION (cơ chế FACT) | S2 §3.1.2 "merge is not idempotent"; E1 | **verified**. Thư trùng nhắc ds06 bằng hình. | — | — |
| 4 | "Mỗi xóm một cột, chỉ ghi cột mình. Gộp: lấy số lớn hơn từng cột, tổng là cộng các cột." | Nhịp 4 | ASSUMPTION (cơ chế FACT) | S2 Spec. 6; S3 Fig. 1; S1 §4.1 | **verified**, với điều kiện mỗi xóm giữ một bản sổ (nhịp 2 đã dựng). Có lệch liên tục nhỏ với teaser ds39, xem F5. | minor (F5) | Xem F5 |
| 5 | "Cột nào chỉ một xóm ghi, chỉ tăng, nên số lớn hơn là số mới." | Nhịp 5 | ASSUMPTION (cơ chế FACT) | S2 Spec. 6 (`P[g] := P[g] + 1`, g = myID()) | **verified**. Không mâu thuẫn với hook, vì hook nói về một con số chung, còn nhịp này nói về từng cột. | — | — |
| 6 | "Bao trả lại không trừ vào cột được: số lớn hơn nuốt lần trừ. Phải thêm cột trừ." | Nhịp 6 | ASSUMPTION (cơ chế FACT) | S2 §3.1.3 "since merge is a max operation, decrement would have no eﬀect"; E1 Phần 3 | **verified**. Có giải thích lý do, đúng yêu cầu của brief. | — | — |
| 7 | "Cái giá: kho còn hai bao, Đình Sinh và xóm Chè xem sổ mình, cùng bán hai. Gộp lại: vượt kho." · `12 > 10` | Nhịp 7 | ASSUMPTION (cơ chế FACT) | S4 Claim 12; S2 §3.1.4; E1 Phần 4 | **verified**. Chỉ có phép **cộng** vào cột bán, không có phép trừ, nên không ngụ ý "chỉ khi có trừ mới hỏng". **⚠ đạt.** Visual "cùng giao hai bao" khó hợp lý về vật lý, xem F4. | minor (F4) | Xem F4 |
| 8 | "Trong hệ thống, kiểu sổ ấy gọi là CRDT: mỗi bản sao nhận ghi ngay, không cần hỏi bản khác." | Nhịp 8 | FACT | S1 Abstract; S6 §1 | **verified**. Không nói "không cần mạng". | — | — |
| 9 | "Phép gộp giao hoán, kết hợp, luỹ đẳng: thứ tự nào, mấy lần cũng thế. Các bản đã nhận cùng những lần ghi thì ra cùng kết quả." · `strong eventual consistency` | Nhịp 9 | FACT | S1 §2.3, Def. 3, Theorem 1; S3 §3; E1 | **verified** cho bộ đếm (kiểu gộp trạng thái). Câu "các bản đã nhận cùng…" là đúng nguyên văn Def. 3. Vì câu này đi ngay sau định nghĩa CRDT nói chung, người xem dễ hiểu ba tính chất là điều kiện của **mọi** CRDT. Kiểu op-based không cần luỹ đẳng (S1 §2.4). | minor (F2) | Xem F2 |
| 10 | "Bộ đếm mỗi bản sao một ô, chỉ tăng: G-Counter. Thêm bộ ô trừ: PN-Counter." | Nhịp 10 | FACT | S2 §3.1.2–3.1.3 (tên có gạch nối); S3 Fig. 1, §7.3 ("GCounter", "PNCounter") | **verified**. Nhãn dẫn [S2][S3], không dẫn S1. Đúng, vì S1 không có hai tên này (đã grep: 0 lần). | — | — |
| 11 | "Cái giá: mỗi bản sao một ô, phải biết trước có những bản nào." · `n replicas → n ô (PN-Counter: 2n)` · "danh sách replica phải biết trước" | Nhịp 11 | FACT | S2 Spec. 6–7, §3.1.2; S3 §1 | "mỗi bản sao một ô", n/2n: **verified**. "Phải biết trước có những bản nào": **partially**. Đây là giả định của **phiên bản** trong Spec. 6, và S2 nói ngay câu sau là có cách khác: "G-Set works even when the set of replicas is not known". Bản G-Counter của S3 là một map, "unmapped keys implicitly mapping to zero", tức là không cần danh sách cố định từ trước. | minor (F3) | Xem F3 |
| 12 | "Không phải kiểu dữ liệu nào, luật nào cũng tự gộp được." | Nhịp 11 | FACT | S2 §1 "strong limitations", §3.4.1 "cannot be done by a CRDT" | **verified**. Không viết "chỉ hợp vài kiểu", đúng. | — | — |
| 13 | "Bộ đếm này không giữ được luật không bán quá kho. Muốn giữ phải phối hợp, ví dụ chia trước mỗi bản một phần được bán." · `escrow` · "hết phần thì lại phải hỏi nhau" | Nhịp 12 | FACT | S4 §4.3, Claim 12; S2 §3.1.4; S5 §I, §II.B; S6 §2.3.2 | **verified**. Phạm vi hẹp ("bộ đếm này"), không có câu "CRDT không giữ được luật nào". Chia trước được gọi là một cách phối hợp, đúng với S2 ("synchronise… only occasionally… escrow") và S5 ("avoiding coordination in most cases", hết phần thì "contact remote replicas"). **⚠ đạt.** | — | — |
| 14 | "Khác với làng ở chỗ: không cãi nhau chưa phải là cùng số. Bản sao chưa nhận đủ thì có thể đọc ra số khác." | Nhịp 13 | FACT | S1 Def. 2–3; S2 §3.1.3 "may diverge temporarily"; E1 (sau 3 và 10 lần trao còn lệch, sau 17 lần thì như nhau) | Nội dung: **verified**, có nguồn A. Có chữ "có thể", đúng. **⚠ 40 (tạm lệch) đạt về nội dung.** Nhưng nhịp này **không đạt bible §7.5**, xem F1. | **major (F1)** | Xem F1 |
| 15 | "Ai ghi phần nấy thì gộp lại không ai cãi ai." | Câu kết | OPINION | (S1 §1–2) | Nói về lúc gộp, nên không hứa "lúc nào cũng cùng số". Đúng về kỹ thuật, khớp outline. | — | — |
| 16 | "Nhưng rồi… chị Lái hỏi: 'Sao nợ tôi ra số này?' Sổ chỉ ghi số cuối." · Tập sau: Sổ chỉ ghi thêm, không tẩy | Teaser | ASSUMPTION | — | Khớp outline hàng 40 và hook ds41 v1. Câu chữ lệch nhẹ ("ra số này" ≠ "ra con số này"), xem F5. | minor (F5) | Xem F5 |
| 17 | Tiêu đề "Sổ đếm không bao giờ cãi nhau" | Tiêu đề | FACT (tuyệt đối) | S1 (conflict-free theo thiết kế) | Đúng với nghĩa "không có xung đột phải phân xử". Bible §7.4 cho phép dùng "không bao giờ" khi đúng kỹ thuật. Câu này **cần** một nhịp chặn nghĩa "lúc nào cũng cùng số". Nội dung đó hiện nằm ở nhịp 13, và vẫn phải còn trong lời đọc sau khi sửa F1. | — | — |
| 18 | Header: "Lệnh bible §6 chưa chạy… dự kiến khoảng 325" | Header | — | — | Đã chạy: **321**, dưới trần 330. Header chưa cập nhật số này. | minor (F6) | Xem F6 |
| 19 | Outro "Follow kênh và ấn thích để không bỏ lỡ video mới!" | Đuôi tập | — | outro.vi.txt | Do render.py tự thêm, không tính vào số âm tiết, không gắn nhãn. Đúng bible §5. | — | — |

## Danh sách lỗi và đề xuất sửa

| # | Mức độ | Nhịp | Vấn đề | Đề xuất sửa (scriptwriter quyết câu chữ) |
|---|---|---|---|---|
| **F1** | **major** | 13 ("Khác với làng") | Trả lời câu hỏi của scriptwriter: **K1 chưa đạt bible §7.5.** §7.5 yêu cầu chỉ ra một chỗ **ẩn dụ không khớp với phần mềm**. Ở đây làng và phần mềm **khớp nhau**: ngay nhịp 5, hai bản sổ của làng đọc ra 5 và 9 (tạm lệch), và nhịp 7 cho hai xóm thấy hai số khác nhau. Câu "Khác với làng ở chỗ: không cãi nhau chưa phải là cùng số" vì vậy nói một điều sai về chính câu chuyện: nó ngụ ý ở làng thì "không cãi nhau" đồng nghĩa với "cùng số". Thực ra câu này sửa cách hiểu sai **tên tập**, không phải sửa ẩn dụ. Hậu quả: chỗ ẩn dụ dễ làm hiểu sai nhất (cột = làng/người bán, trong khi trong hệ thống cột = từng **máy giữ bản sao**; notes §3) chỉ còn được ngầm nói qua on-screen nhịp 10–11. Nhịp bắt buộc của bible mà không làm đúng việc của nó thì mình xếp **major**, theo tiêu chuẩn mùa 2. | **Đổi sang K2** (đã có nguồn A: S2 Spec. 6 "One entry per replica", §3.1.3 "super-peers"; S3 §1), ví dụ: "Khác với làng ở chỗ: mỗi cột là một máy giữ bản sao, không phải một xóm hay một người bán." (khoảng 23 từ). On-screen: "**Khác với làng:** cột = máy giữ bản sao, không phải người bán". **Phải giữ ⚠ tạm lệch trong lời đọc** (tên tập tuyệt đối hoá), không chỉ để trên màn hình. Ví dụ thêm vào cuối nhịp 9: "…thì ra cùng kết quả; chưa nhận đủ thì có thể lệch." (+7 từ). Tổng ước tính 321 − 25 + 23 + 7 ≈ 326, vẫn ≤ 330. Chạy lại lệnh để xác nhận. Phương án thay, cũng đạt §7.5 và giữ tạm lệch ngay trong nhịp 13 (K3 + K1): "Khác với làng ở chỗ: không có buổi ngồi gộp sổ. Máy tự gửi bản cho nhau, chưa nhận đủ thì có thể đọc ra số khác." Nguồn: S1 §2.1, S3 §3, S2 §3.1.3. Chỗ không khớp ở đây là: nhịp 4 và nhịp 14 vẽ ông Lành ngồi gộp sổ, còn trong hệ thống thì gộp diễn ra liên tục, tự động. |
| F2 | minor | 9 (VO) | "Phép gộp giao hoán, kết hợp, luỹ đẳng" đi ngay sau định nghĩa CRDT nói chung (nhịp 8), nên dễ hiểu ba tính chất là điều kiện của mọi CRDT. Ba tính chất này chỉ là của kiểu gộp trạng thái. Kiểu op-based không đòi luỹ đẳng, nhưng đòi đường truyền giao đúng một lần (S1 §2.4, Theorem 2). | "Phép gộp **của sổ này** giao hoán, kết hợp, luỹ đẳng…" (+3 từ). Hoặc giữ VO, thêm dòng nhỏ trên màn hình "(kiểu gộp trạng thái — state-based)". |
| F3 | minor | 11 (VO + on-screen) | "Phải biết trước có những bản nào" được nói như cái giá chung của bộ đếm. Thực ra đó là giả định của phiên bản Spec. 6. S2 viết ngay sau: "G-Set works even when the set of replicas is not known". G-Counter dạng map của S3 cũng không cần danh sách cố định ("unmapped keys implicitly mapping to zero"). Cái giá bền hơn là: mỗi bản sao **đã từng ghi** giữ một ô, và vector dài ra theo số bản sao (S3 §1; S2 §3.1.3 "to avoid excessively large vectors"). | VO, ví dụ: "Cái giá: mỗi bản sao một ô, bản sao càng nhiều sổ càng dài." On-screen bỏ dòng "danh sách replica phải biết trước", hoặc viết "(ở bản cơ bản) danh sách replica cố định". Nếu muốn giữ ý này thì phải nói "ở cách làm cơ bản". |
| F4 | minor | 2, 7 (visual) | Nhịp 2 vẽ xe chở bao gạo **từ kho toả đi bốn hướng**, nghĩa là mỗi xóm đã có hàng riêng, tức là đã được **chia trước**. Đây chính là cách sửa escrow ở nhịp 12. Nếu đã chia hàng như vậy thì không xóm nào bán được quá phần hàng mình có, nên cảnh vượt kho ở nhịp 7 trở nên vô lý. Nhịp 7 còn vẽ hai xóm "cùng **giao** hai bao" trong khi kho chỉ còn 2 bao, điều không thể xảy ra về vật lý. Vượt kho trong hệ thống là **nhận đơn** quá số hàng. | Nhịp 2: kho của chú Tào nằm một chỗ, các xóm **nhận đơn** rồi ghi sổ, hàng giao sau (không vẽ hàng đã được chia sẵn về từng làng). Nhịp 7: "cùng **nhận đơn** hai bao", rồi người giao hàng đứng trước kho chỉ còn 2 bao. Có thể giữ nguyên VO ("cùng bán hai"). |
| F5 | minor | 4 (visual), 15 (VO) | Liên tục: (a) teaser ds39 v1 vẽ **cụ Bá** cầm cuốn sổ trống kẻ nhiều cột, còn ds40 nhịp 4 cho **ông Lành** mở sổ mới tự kẻ cột. (b) Teaser ds40 nói "Sao nợ tôi ra **số** này?", còn hook ds41 và outline nói "ra **con số** này?". | (a) Nhịp 4: cụ Bá đưa cuốn sổ đã kẻ cột (từ ds39) cho ông Lành, ông Lành kẻ cho đủ năm cột. Cách khác là sửa teaser ds39 cho khớp. (b) Dùng đúng câu của ds41 "Sao nợ tôi ra con số này?" (+1 từ). |
| F6 | minor | Header | Header vẫn ghi lệnh "chưa chạy, dự kiến khoảng 325". | Ghi "lệnh bible §6 (locale mặc định): 321" và cập nhật lại sau khi sửa F1. |

## Kiểm từng ⚠ (season-2 §2.5)

| ⚠ (outline-s2 hàng 40 + ghi chú) | Ở đâu trong script | Kết quả |
|---|---|---|
| Ràng buộc kiểu giới hạn (không vượt kho, không âm) cần phối hợp | Nhịp 7, 12; Takeaway | **Đạt.** Câu nói về "bộ đếm này" và có nguồn A (S4 Claim 12, §4.3; S2 §3.1.4; S5). |
| Không nói "CRDT không giữ được luật nào" | Toàn tập | **Đạt.** Không có câu nào như vậy, kể cả on-screen và Takeaway. |
| Không ngụ ý chỉ phép trừ mới phá luật kho | Nhịp 6 → 7 → 12 | **Đạt.** Nhịp 7 và 12 chỉ có phép cộng vào cột bán (E1 Phần 4 cũng chỉ dùng `g_inc`). Thứ tự nhịp 6 (trừ) rồi đến nhịp 7 (kho) có thể làm người xem ghép hai ý với nhau, nhưng visual nhịp 7 và 12 đều là "cùng cộng 2", nên không tính lỗi. |
| "Không cãi nhau" ≠ lúc nào cũng cùng số (tạm lệch tới khi nhận đủ) | Nhịp 13; nhịp 9 ("đã nhận cùng…"); Takeaway | **Đạt về nội dung** hiện tại. Khi sửa F1 phải giữ ý này trong lời đọc. |
| Tên G-Counter/PN-Counter dẫn S2/S3, không dẫn S1 | Nhịp 10 | **Đạt.** Đã tự grep: S1 = 0 lần, S2 có tên gạch nối, S3 viết "GCounter/PNCounter". |
| Ba tính chất là của kiểu gộp trạng thái | Nhịp 9 | Đạt về câu chữ trong ghi chú, nhưng VO còn mơ hồ → F2 (minor). |

## Tiêu chuẩn mùa 2 (season-2 §2)
- **§2.1 Nguồn A cho từng giải pháp** (đã tự mở lại): G-Counter (S1 §4.1, S2 Spec. 6, S3 Fig. 1). Hội tụ/SEC (S1 Def. 3, Theorem 1; S3 §3). PN-Counter (S1 §4.1, S2 Spec. 7, S3 §7.3). Luật kho và phối hợp (S4, S2 §3.1.4, S5). Cái giá tốn ô (S2, S3). Không phải kiểu nào cũng làm được (S2 §1, §3.4.1). **Đạt.** "Khác với làng" có nguồn A (K1: S1, S2; K2: S2, S3). Đạt về nguồn, nhưng chưa đạt §7.5 về chức năng (F1).
- **§2.4 Độ dài:** chạy nguyên văn `awk -F'|' '/^\| [0-9]/{print $4}' script.vi.md | wc -w` trong thư mục tập ra **321** ≤ 330, khớp số người gọi đo. Sau khi sửa F1 phải đo lại.
- Không có tên sản phẩm, số liệu hiệu năng/kích thước hay tên Bounded Counter trên video (bible §7.6). **Đạt.**
- Quy ước ẩn dụ: không dùng "bảng", "dấu", "hòm thư". Tiếng mõ chỉ ở nhịp 8. Cam đưa thư. **Đạt.**

## Liên tục series
- ds39 v1 → ds40: teaser ds39 hỏi "có cách ghi nào hai xóm tự gộp, không cần người xem?". ds40 trả lời bằng sổ nhiều cột, còn hình sổ "cần người xem" ở nhịp 4 nối với ds39. Người kẻ cột lệch nhau (cụ Bá / ông Lành) → F5.
- ds40 → ds41 v1: teaser ("Sổ chỉ ghi số cuối", ô số dư bị tẩy nhoè) khớp hook ds41 (vết tẩy, "một ô: số dư"). Chỉ lệch chữ "số" / "con số" → F5.
- Nhân vật (ông Lành, chị Lái, Cam, bà Thơm, chú Tào) và trang phục khớp mô tả ở ds39/ds41.

## Code
- File: `research/code/gcounter_demo.py`. Đã chép sang thư mục tạm riêng rồi chạy bằng `python3 -I`. Môi trường: macOS Darwin 24.5.0, Python 3.9.6, chỉ thư viện chuẩn, seed 40.
- Kết quả: thoát mã 0. Output **giống từng dòng** với `output.txt`, chỉ khác dòng mốc giờ và dòng "Darwin" ở đầu file lưu (bản lưu có thêm dòng hệ điều hành). Các con số: 3+5 → 5; 8 → 13; 120 thứ tự → 1 kết quả (27); giao hoán, kết hợp, luỹ đẳng đều `True`; còn lệch sau 3 và 10 lần trao, hết lệch sau 17 lần; trừ thẳng → 5, PN → 3; kho 10 → 12; n → n / 2n ô.
- Khớp lời nói: **có**. Các số trên màn hình (3, 5, 8, 13, 9, 10, 12, 2) đều là số minh hoạ có trong E1, hoặc là cảnh truyện tương ứng (cột Gốm 5 → 9 là số minh hoạ, đúng cơ chế). Tập không có code trên màn hình. Ký hiệu `⊔` đúng theo S1 §2.3.

## Hook & tiêu đề
- Hook #1 được nhịp 3 (cộng cũng sai) và nhịp 4–5 (sửa bằng cột) chứng minh. Không clickbait.
- Tiêu đề tuyệt đối hoá ("không bao giờ") nhưng đúng theo nghĩa conflict-free. Tiêu đề chấp nhận được **với điều kiện** lời đọc vẫn có ý "tạm lệch" (xem F1).

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII, không có tên công ty hay sản phẩm.
- [x] Checklist ẩn danh: không áp dụng (không có EXPERIENCE).
- [x] Checklist bảo mật: không áp dụng (pillar SYS, không có nội dung tấn công).

## Tổng kết
- Blocker: 0 · **Major: 1** (F1) · Minor: 5 (F2–F6)
- **Verdict: failed.** Để qua cổng chỉ cần sửa F1: đổi nhịp 13 sang K2 (hoặc K3+K1) và giữ một câu ngắn về tạm lệch trong lời đọc, sau đó đo lại độ dài ≤ 330. Nên sửa F3 và F4 cùng lúc, vì cả hai đều chạm đến cái giá và cảnh kho. Sau khi sửa thì re-check nhanh.

## Re-check (v2) — 2026-11-01

- **Script đã kiểm:** script.vi.md (v2). Mình tự chạy lệnh bible §6 (locale mặc định), ra **328** ≤ 330, khớp số coordinator đo.
- Phương pháp: đọc lại cả 15 nhịp, Takeaway và changelog v2, rồi đối chiếu với các câu nguồn đã grep nguyên văn ở vòng 1. Không có nguồn mới nào cần mở. Đối chiếu thêm teaser ds39 v1 (nhịp 14) và hook ds41 v1.1.

| Lỗi vòng 1 | Trạng thái | Ghi chú |
|---|---|---|
| **F1 (major)** nhịp 13 chưa đạt §7.5 | **resolved** | Nhịp 13 đã chuyển sang K2: "mỗi cột là một máy giữ bản sao, không phải một xóm hay người bán". Đây đúng là chỗ ẩn dụ không khớp với hệ thống thật. Nguồn A: S2 Spec. 6 ("One entry per replica"; chỉ `P[myID]` tăng), S3 Fig. 1 ("map from replica identifiers"). Hình "nhiều người bán cùng ghi vào **một** ô replica của máy mình" đúng với S2 Spec. 6. Ý tạm lệch (⚠ 40) giờ nằm trong **lời đọc** ở cuối nhịp 9: "chưa nhận đủ thì có thể lệch". Câu này có chữ "có thể", nguồn là S2 §3.1.3 "may diverge temporarily" và S1 Def. 2–3. Ý này còn được nhắc ở on-screen nhịp 9 ("chưa đủ → tạm lệch"), visual năm ô tạm lệch, và Takeaway. Nhãn nhịp 9 đã thêm [S2]. Tiêu đề tuyệt đối hoá giờ đã có câu chặn trong lời đọc. |
| F2 (minor) phạm vi ba tính chất | resolved | "Phép gộp **của sổ này**…", on-screen thêm "(kiểu gộp trạng thái · state-based)". Không còn ngụ ý đây là điều kiện của mọi CRDT. |
| F3 (minor) "phải biết trước có những bản nào" | resolved | Câu đó đã bỏ khỏi cả VO lẫn on-screen, thay bằng "bản sao càng nhiều, bộ đếm càng dài". Câu mới đúng theo S3 §1 ("increases with the number of replicas") và S2 Spec. 6–7. Nhãn [S3][S2] đúng. Ý chính và Takeaway sửa theo. |
| F4 (minor) gạo chia trước / "cùng giao" | resolved | Nhịp 2: kho nằm một chỗ, các xóm nhận đơn, không còn xe chở gạo đi trước. Nhịp 7: on-screen và visual đổi thành "nhận đơn" hai bao, người giao hàng đứng trước kho chỉ còn 2 bao. Lời đọc "cùng bán hai" vẫn đúng với cảnh này. Không còn mâu thuẫn với escrow ở nhịp 12. Vẫn chỉ có phép cộng, nên ⚠ "không ngụ ý chỉ phép trừ mới phá luật kho" vẫn đạt. |
| F5 (minor) liên tục | resolved | (a) Nhịp 4 "Cụ Bá kẻ sổ" khớp teaser ds39 v1 nhịp 14 ("cụ Bá cầm một cuốn sổ trống, kẻ dọc thành nhiều cột, chưa ghi gì"). Visual ds40 cho cụ Bá cầm sổ đã kẻ cột, cạnh chồng sổ "cần người xem", rồi đưa ông Lành ghi tên cột. Chi tiết này nối thẳng với teaser ds39. Dấu hiệu nhân vật "khăn xếp, râu bạc", "vuốt râu" ở nhịp 14 đúng bible §3. (b) Hook ds41 v1.1 giờ là "Sao nợ tôi ra số này?", **trùng nguyên văn** với teaser ds40. |
| F6 (minor) header | **chưa xong (còn minor)** | Header v2 vẫn ghi "ước tính ~326, cần chạy lại lệnh". Số thật là **328**. → R1. |

### Lỗi còn lại / mới

| # | Vị trí | Vấn đề | Mức độ | Đề xuất sửa |
|---|---|---|---|---|
| R1 | Header script | Chưa ghi số đo thật của v2. | minor | Ghi "lệnh bible §6 (locale mặc định): 328". |
| R2 | Độ dài | 328, sát trần 330. Với cùng lệnh đếm, ds25 ra 332 và chạy ~92s. Timeline script ghi 79s, chưa tính outro. | minor (không phải lỗi chính xác) | QA bấm giờ bằng Thanh Bình. Nếu vượt 90s, cắt theo "Điểm cần quyết" (nhịp 5 có thể chuyển sang chỉ dùng hình), nhưng **không** cắt câu "chưa nhận đủ thì có thể lệch". |

**Kiểm lại các ⚠ 40:** luật kho phát biểu theo phạm vi hẹp và cần phối hợp: đạt. Không có câu "CRDT không giữ được luật nào": đạt. Không ngụ ý chỉ phép trừ mới phá luật kho: đạt. "Không cãi nhau" ≠ cùng số (lời đọc nhịp 9): đạt. Tên G-/PN-Counter dẫn S2/S3: đạt. Ba tính chất ghi rõ là của kiểu state-based: đạt. Mọi giải pháp vẫn có nguồn A. Nhịp "Khác với làng" có nguồn A (S2, S3) và đạt bible §7.5. Không có tên sản phẩm, không có số liệu kỹ thuật, không có PII.

**Verdict v2: passed.** 0 blocker, 0 major, 2 minor (R1, R2).


## Re-check trước production — 2026-11-07

- Reviewer: agent fact-check độc lập với producer; đọc toàn bộ script hiện tại, bảng khẳng định và lỗi vòng trước.
- Script: v2.2 (concept xóm), gồm sửa nhãn do producer thực hiện ngày 2026-11-07: nhịp 2/4 dùng **Chợ · Gốm · Chè · Chài · Lụa**.
- SHA-256 của script được duyệt: `d65e3ed3888edec9c33ce139e5e6ad0e521907ce7b4f1007ead01eeee3d1398a`.
- Lệnh đếm nguyên văn bible §6: **318** ≤ 330, chưa gồm outro. Thời lượng phải đo lại bằng VO thật.

### Kiểm lại nội dung và nguồn

| Phần | Kết quả |
|---|---|
| Nhịp 1–7, 15: chuyện làng, số minh hoạ | ASSUMPTION; phép tính khớp demo. Kho tập trung, các xóm chỉ nhận đơn nên cảnh vượt kho hợp lý. Không chia trước hàng trước khi giải thích escrow. |
| Nhịp 8–10: CRDT, merge, G-/PN-Counter | verified: tự mở [S3 bản HTML](https://arxiv.org/html/1603.01529), §3, Fig.1, §7.3. Một ô theo replica, cộng tổng, gộp max từng ô; PN dùng hai bộ đếm tăng. Các tính chất gộp được giới hạn rõ cho kiểu state-based. Giữ câu tạm lệch khi chưa nhận đủ. |
| Nhịp 11: chi phí và phạm vi | verified: S3 §1 về kích thước tăng theo số replica. Câu không phải mọi luật đều tự gộp được được minh hoạ cụ thể ở nhịp sau, không tuyệt đối hoá mọi bất biến. |
| Nhịp 12: không vượt kho, phối hợp, escrow | verified: tự mở [S4 §4–5, Claim 12](https://arxiv.org/html/1402.2237) và [S5 §I–II](https://arxiv.org/html/1503.09052). Bộ đếm thường không tự bảo đảm trần khi nhận ghi đồng thời; chia quyền trước cho phép ghi cục bộ trong phần được cấp, thiếu quyền cần liên hệ bản khác. |
| Nhịp 13: giới hạn ẩn dụ | verified: S3 Fig.1 dùng định danh replica, không định danh người bán hay xóm. Nhịp này vẫn sửa đúng giới hạn của ẩn dụ. |
| Nhịp 14, tiêu đề và hook | OPINION/câu chốt series; hook được nhịp 3–5 giải thích. Tiêu đề không hứa luôn đọc cùng số vì nhịp 9 chặn rõ. |
| Concept xóm, quyền cụ Bá, liên tục | Không có làng mới hay dân số. Cụ Bá quyết cách kẻ sổ; năm xóm không phủ quyết. Nhãn cột lõi đã sửa sang Chợ. VO “Đình Sinh” được hiểu là lõi xóm Chợ, storyboard cần thể hiện rõ. Teaser khớp hook ds41. |
| Bảo mật/PII | Không có dữ liệu thật, sản phẩm, trải nghiệm cần ẩn danh hay nội dung tấn công. |

S1/S2 HAL được thử mở lại nhưng bị Anubis chặn; không tuyên bố đã đọc lại hai PDF trong lượt này. Nội dung cần duyệt được kiểm trực tiếp bằng S3/S4/S5 kể trên; bảng nguồn và kiểm chứng PDF vòng trước vẫn giữ nguyên để truy vết.

### Chạy lại demo

`python3 -I research/code/gcounter_demo.py` thoát 0 (Python 3.9.6). Lưu `research/code/output-recheck-2026-11-07.txt`; mọi dòng không rỗng của output mới có trong output gốc. 120 thứ tự gộp cho một kết quả; ba tính chất đều đúng; có tạm lệch rồi hội tụ; PN ra 3; đơn nhận gộp 12 vượt kho 10. Không có code thực thi lên màn hình.

**Verdict hiện tại: passed — 0 blocker, 0 major.** Ghi chú minor cho production: làm rõ lõi xóm Chợ trong hình, đo thời lượng bằng TTS, giữ câu tạm lệch. Các ghi chú độ dài và tên cột của vòng trước đã xử lý. Đây là gate nội dung, chưa phải QA video.


## Re-check tên xóm theo yêu cầu người dùng — 2026-11-07

- Reviewer độc lập, chỉ kiểm thay đổi vừa yêu cầu ở nhịp1/7; không sửa source.
- SHA-256 script hiện tại: `5326bc0c1101523a4a9fa8cf48ca8d5f34b473720720eb817f1f5ac29d7f4ff8`.
- Nhịp1: VO, sổ và bao gạo đổi từ Đình Sinh sang **xóm Chợ**. Nhịp7: VO, nhãn nhận đơn và người bán đổi sang **xóm Chợ**. `video/art.js` hai nhãn tương ứng cũng đã là **xóm Chợ**.
- Đối chiếu `series/dinh-sinh/season-2.md` §1/§3: xóm Chợ là lõi cũ của làng Đình Sinh, đúng tên một trong năm xóm. Không còn dùng tên cả làng làm tên xóm ở hai nhịp này.
- Phép tính3+5 và tình huống8+2 tại hai bản vẫn giữ nguyên; cơ chế CRDT, bất biến kho, nguồn và các nhịp kỹ thuật không đổi. Không cần nghiên cứu nguồn mới cho thay đổi tên hư cấu này.
- Hai nhãn **Chợ · Gốm · Chè · Chài · Lụa** ở nhịp2/4 đã được duyệt vòng trước, vẫn giữ đúng.

**Verdict phần thay đổi: passed — 0 blocker,0 major,0 minor mới.** Gate fact-check có thể tiếp tục production. QA cũ gắn hash MP4 cũ; sau retake phải căn lại phụ đề và kiểm nhịp1/7 trên MP4 mới. Chưa duyệt âm thanh/MP4 mới trong lượt fact-check này.
