# Notes — 2026-040-ds40-so-dem-khong-bao-gio-cai-nhau

> Researcher, 2026-11-01. Nguồn: `sources.md` (S1–S6, E1). Mọi nguồn đã tải PDF nguyên văn và đọc trực tiếp (không qua công cụ tóm tắt). Không viết script ở đây.

## 1. Tóm tắt dễ hiểu

- **Vấn đề: một con số, nhiều nơi cùng sửa.** Nếu mỗi bản sao giữ **một** con số rồi gộp:
  - gộp bằng "lấy số lớn hơn" → mất lượt bán: hai nơi cùng cộng một, gộp ra 1 thay vì 2 [S2 §3.1.2]; E1: bán 3 + 5 mà gộp ra 5.
  - gộp bằng "cộng hai số" → nhận lại cùng một bản là đếm trùng, vì phép cộng không luỹ đẳng [S2 §3.1.2]; E1: 8 → 13.
  - "ghi sau cùng thì thắng" (ds39) → mất một lần cập nhật (lost update) [S4 §5.2].
- **CRDT là gì.** Kiểu dữ liệu được thiết kế sao cho mỗi bản sao **nhận ghi ngay, không cần hỏi ai** [S1 Abstract], và các bản sao **đã nhận cùng những lần ghi thì có cùng trạng thái** (strong eventual consistency) [S1 Def. 3; S6 §1] — không cần đồng thuận, không cần phân xử, không phải hoàn tác [S1 §2.2, §3.1].
- **Vì sao gộp không cãi nhau (kiểu gộp trạng thái).** Phép gộp có ba tính chất: **giao hoán** (A gộp B = B gộp A), **kết hợp** (gộp theo nhóm nào trước cũng được), **luỹ đẳng** (gộp lại bản đã gộp không đổi gì) [S1 §2.3; S3 §3]; và mỗi lần ghi chỉ làm trạng thái "lớn thêm" [S1 Def. 4]. Khi đó, miễn mọi lần ghi rồi cũng tới mọi nơi, các bản sao hội tụ [S1 Theorem 1]. Vì thế gửi trùng, lệch thứ tự, mất thư rồi gửi lại đều không làm sai [S3 §3]. E1: 120 thứ tự gộp → 1 kết quả.
- **G-Counter (bộ đếm chỉ tăng).** Mỗi bản sao một ô; mỗi nơi **chỉ tăng ô của mình**; gộp = lấy **số lớn hơn ở từng ô**; giá trị = **tổng các ô** [S2 Spec. 6; S3 Fig. 1; S1 §4.1]. Lấy max từng ô an toàn vì mỗi ô chỉ một nơi ghi và chỉ tăng — số lớn hơn luôn là bản mới hơn của ô đó.
- **PN-Counter (đếm cả tăng và giảm).** Không trừ thẳng vào ô được: gộp bằng max sẽ "nuốt" lần trừ [S2 §3.1.3; E1]. Cách làm: hai bộ ô — một bộ ghi tăng, một bộ ghi giảm; giá trị = tổng tăng − tổng giảm [S2 Spec. 7; S3 §7.3; S1 §4.1].
- **Cái giá 1 — luật toàn cục.** "Không bán quá kho" là luật trên **tổng của cả vùng**, mà mỗi làng chỉ thấy bản của mình (có thể cũ): hai làng cùng thấy "còn 2 bao", cùng bán 2 → gộp lại vượt kho [S4 Claim 12; S2 §3.1.4; E1: 12 > 10]. Nguồn nói thẳng: kiểu ràng buộc này "cannot be evaluated based on local information only" [S2 §3.1.4]; muốn giữ thì phải **phối hợp** — có thể chỉ thỉnh thoảng, vd. **chia trước** cho mỗi làng một phần được bán (escrow) [S2 §3.1.4; S5]; hết phần thì phải hỏi làng khác hoặc từ chối [S5 §II.B; S6 §2.3.2].
- **Cái giá 2 — tốn chỗ, phải biết trước ai giữ sổ.** Một con số mà giữ n ô (PN-Counter: 2n ô) với n bản sao [S2 Spec. 6–7; S3 §1]; phải biết trước danh sách bản sao [S2 §3.1.2]; nhiều bản sao quá thì tác giả gợi ý chỉ để một số nút giữ bộ đếm [S2 §3.1.3].
- **Cái giá 3 — không phải thứ gì cũng làm thế được.** Phải thiết kế riêng cho từng kiểu dữ liệu; vì không dùng đồng thuận nên cách này có "strong limitations" [S2 §1]; vd. giữ hình cây/không vòng của đồ thị thì không làm được bằng CRDT [S2 §3.4.1].

## 2. Khẳng định dự kiến trong brief — kết quả

| # | Khẳng định (brief) | Kết quả | Nguồn | Ghi chú |
|---|---|---|---|---|
| 1 | CRDT: các bản sao cập nhật độc lập, gộp theo phép giao hoán, kết hợp, luỹ đẳng → hội tụ (SEC) (Shapiro et al. 2011) | **verified, có sắc thái** | S1 Abstract, Def. 3, §2.3, Theorem 1; S3 §3 | Ba tính chất là của **kiểu gộp trạng thái** (state-based, CvRDT). S1 còn kiểu thứ hai (op-based, CmRDT): chỉ cần các thao tác đồng thời giao hoán, nhưng đòi đường truyền giao **đúng một lần, đúng thứ tự nhân quả** — không đòi luỹ đẳng [S1 §2.4, Theorem 2]. G-Counter là state-based → dùng ba tính chất là đúng, nhưng đừng nói "mọi CRDT gộp bằng phép luỹ đẳng". "Hội tụ" có điều kiện: mọi lần ghi rồi cũng phải tới mọi bản sao [S1 Theorem 1, §7]. |
| 2 | G-Counter: mỗi replica một ô chỉ tăng; gộp = max từng ô; giá trị = tổng | **verified** | S2 §3.1.2 Spec. 6; S3 Fig. 1; S1 §4.1; E1 | Tên "G-Counter" có ở S2, S3 — **không** có trong bài SSS 2011 (S1 chỉ mô tả cấu trúc). |
| 3 | PN-Counter: hai G-Counter (tăng, giảm) để hỗ trợ trừ | **verified** | S2 §3.1.3 Spec. 7; S3 §7.3; S1 §4.1; E1 | Tên "PN-Counter" ở S2, S3. |
| 4 | CRDT không đảm bảo bất biến toàn cục (số dư không âm, không bán quá kho) nếu không có phối hợp | **verified cho bộ đếm và cho các bất biến kiểu ngưỡng; quá rộng nếu nói "mọi bất biến"** | S2 §3.1.4, §3.4.1; S4 Bảng 2, Claim 12–13, §4.3; S5 §I; S6 §2.3.2; E1 | Một số bất biến toàn cục **giữ được** không cần phối hợp (S4 Bảng 2: chỉ tăng + ràng buộc "lớn hơn"; S6 "some global invariants can be enforced under weak consistency"). Bounded Counter [S5] giữ được giới hạn bằng chia phần trước — đó vẫn là một dạng phối hợp (lúc chia và khi hết phần) [S2 §3.1.4; S6 §2.3.2]. Câu an toàn: "bộ đếm tự gộp này không giữ được luật 'không bán quá kho'; muốn giữ phải phối hợp". |
| 5 | Cái giá: chỉ một số kiểu dữ liệu; tốn chỗ theo số replica | **verified, có sắc thái** | S2 §1, §3.1.2–3.1.3, §3.4.1; S3 §1; S6 §4.1.1 | "Chỉ một số kiểu dữ liệu" dễ hiểu thành "chỉ có bộ đếm" — sai: có CRDT cho thanh ghi, tập, map, đồ thị, chuỗi [S2 §1, §3]. Nói đúng hơn: "phải chọn kiểu dữ liệu thiết kế riêng; không phải phép nào, luật nào cũng làm được". "Tốn chỗ theo số replica" đúng cho bộ đếm (một ô mỗi replica) [S2 Spec. 6; S3 §1]; với CRDT nói chung, metadata "typically" tăng tuyến tính theo số replica [S6 §4.1.1] — B, chỉ bổ trợ. |

Không có khẳng định nào bị **unsupported**. Khẳng định 4 phải thu hẹp phạm vi; 1 và 5 cần giữ sắc thái (xem §5).

## 3. Ánh xạ làng → kỹ thuật (đối chiếu outline hàng 40)

| Trong làng (outline) | Kỹ thuật | Khớp? | Nguồn |
|---|---|---|---|
| Mỗi làng sửa chung một con số → lệch | một số nguyên nhân bản; gộp max mất lượt, gộp cộng đếm trùng; LWW mất cập nhật | khớp | S2 §3.1.2; S4 §5.2; E1 |
| Mỗi làng một cột riêng, chỉ tự ghi cột mình | mỗi replica một ô, chỉ `P[myID]` tăng | khớp — với điều kiện **mỗi làng giữ một bản sổ** (cột = bản sao, không phải người bán) | S2 Spec. 6 |
| Gộp hai bản thì lấy số lớn hơn ở từng cột | merge = max từng ô | khớp | S2 Spec. 6; S3 Fig. 1 |
| Tổng = cộng các cột | value = Σ ô | khớp | S2 Spec. 6; S1 §4.1 |
| Muốn trừ phải thêm cột | PN-Counter: thêm bộ ô "giảm" | khớp; nên giải thích **vì sao** không trừ thẳng được (max nuốt lần trừ) nếu còn chỗ | S2 §3.1.3; E1 |
| Chỉ hợp vài kiểu dữ liệu | CRDT phải thiết kế theo kiểu; có giới hạn | khớp một nửa — xem §5.3 | S2 §1, §3.4.1 |
| Không giữ được luật "không bán quá kho" | bất biến ngưỡng trên bộ đếm không I-confluent | khớp — đây là **đúng** trường hợp S4 Claim 12 (bộ đếm chỉ tăng + giới hạn trên) | S4; S2 §3.1.4; E1 |
| "Không ai cãi ai" | không có xung đột cần phân xử; cùng nhận đủ → cùng số | khớp nếu không ngụ ý "lúc nào cũng cùng số" — xem §4 K1 | S1 Def. 3; S2 §3.1.3 |

Lưu ý hình ảnh: bán hàng = **tăng** ô (đếm "bao đã bán"). Luật kho là giới hạn **trên** của tổng đã bán — không cần đến PN-Counter mới vi phạm; ngay G-Counter đã vi phạm được [S4 Claim 12; E1]. Đừng để script ngụ ý "chỉ khi có trừ mới hỏng luật".

## 4. Nhịp "Khác với làng ở chỗ…" — các phương án có nguồn

- **K1 (khuyến nghị): Các bản có thể tạm lệch nhau.** "Khác với làng ở chỗ: lúc chưa nhận đủ thư, mỗi máy có thể đọc ra một số khác; chỉ khi đã nhận cùng những lần ghi thì mới chắc chắn ra cùng một số." Nguồn: S1 Def. 2–3 ("Correct replicas that have delivered the same updates have equivalent state"); S2 §3.1.3 ("the count may diverge temporarily from its true value, but it will eventually be exact"); E1 (sau 3 và 10 lần trao, các làng còn đọc khác nhau). Lý do chọn: chặn cách hiểu sai **do chính tên tập** gây ra ("không bao giờ cãi nhau" ≠ "lúc nào cũng cùng một số").
- **K2: Mỗi cột là một máy giữ bản sao, và phải biết trước có những máy nào.** "Khác với làng ở chỗ: cột không phải của từng làng mà của từng máy giữ bản sao; hệ thống có hàng trăm máy là hàng trăm cột cho một con số." Nguồn: S2 §3.1.2 ("One entry per replica"; "the set of replicas is well-known"), §3.1.3 ("To avoid excessively large vectors…"); S3 §1.
- **K3: Không có buổi ngồi gộp sổ — máy tự gửi bản cho nhau, gửi trùng hay lệch thứ tự cũng được.** Nguồn: S1 §2.1 ("Every replica occasionally sends its local state to some other replica, which merges…"); S3 §3 ("working under message loss, duplication, reordering"). Yếu hơn K1 vì là điểm mạnh, ít chống hiểu sai.

Chọn **một** (bible: một câu, 3–5 giây). K1 có lợi nhất về độ chính xác.

## 5. Đề xuất sửa brief / outline

1. **[major] Phạm vi ⚠ "invariant toàn cục vẫn cần phối hợp" (outline hàng 40, brief khẳng định 4).** Nguồn A cho thấy *không phải mọi* bất biến toàn cục đều cần phối hợp [S4 Bảng 2; S6 §2.3.2], và có CRDT giữ được giới hạn số nhờ chia phần trước [S5]. Đề xuất ghi: "bất biến **kiểu giới hạn** (không vượt kho, không âm) không giữ được nếu mỗi nơi tự quyết theo bản của mình — cần phối hợp (có thể là chia phần trước)". Trên video: nói về **bộ đếm này**, không nói "CRDT không bao giờ giữ được luật nào".
2. **[major nếu lên VO] Tên tập / câu kết "không bao giờ cãi nhau", "gộp lại không ai cãi ai".** Đúng theo nghĩa "không có xung đột phải phân xử" [S1 §1–2]. Sai nếu hiểu "lúc nào các sổ cũng cùng số" [S2 §3.1.3; E1]. Tên tập là tiêu đề truyện, chấp nhận được; nhưng VO **không** được nói "các làng lúc nào cũng thấy cùng một số" và nên dùng K1. Câu kết nháp "Ai ghi phần nấy thì gộp lại không ai cãi ai" — ổn (nói về lúc gộp).
3. **[minor] "Chỉ hợp vài kiểu dữ liệu"** (outline, brief khẳng định 5) → dễ hiểu thành "chỉ có bộ đếm". Gợi ý: "không phải kiểu dữ liệu nào, luật nào cũng gộp tự động được" [S2 §1, §3.4.1].
4. **[minor] Brief khẳng định 1** — "gộp theo phép giao hoán, kết hợp, luỹ đẳng" là của kiểu **gộp trạng thái**; kiểu gửi thao tác (op-based) không đòi luỹ đẳng nhưng đòi giao đúng một lần [S1 §2.4]. Video chỉ dùng G-Counter nên giữ ba tính chất là đúng; caption/nguồn ghi đủ.
5. **[minor] Cột nguồn outline chỉ ghi SSS 2011.** Tên "G-Counter"/"PN-Counter" và đặc tả chi tiết nằm ở **INRIA RR-7506** [S2] và **Almeida et al. JPDC 2018** [S3]; luật kho ở **Bailis et al. PVLDB 2015** [S4] và **Balegas et al. SRDS 2015** [S5]. Caption giữ tối thiểu một link A: đề xuất S1 (HAL).
6. **[minor] "Hội tụ" có điều kiện**: mọi lần ghi phải tới được mọi bản sao [S1 Theorem 1, §7]. Nếu làng Chài mất liên lạc mãi, số của làng Chài không bao giờ tới. VO "thông đường rồi gộp" là đủ, không nói "tự đúng ngay".

## 6. Kiểm các ⚠ của tập 40 (outline-s2 "Ghi chú cho người viết")

- ⚠ "CRDT không giữ invariant toàn cục" → **đúng cho bất biến kiểu giới hạn trên bộ đếm** (đúng tình huống tập: kho) [S2 §3.1.4; S4 Claim 12; S5 §I; E1]. **Quá rộng** nếu áp cho mọi bất biến/mọi CRDT [S4 Bảng 2; S5; S6 §2.3.2] → xem §5.1. Fact-checker kiểm câu chữ VO theo phạm vi hẹp.

## 7. Ví dụ thực tế (cho mở đầu / hình nhắc)

- **Ví dụ trong chính nguồn A** (không tên sản phẩm, dùng được làm câu đối chiếu): đếm lượt bấm vào một đường link, bình chọn "thích / không thích" [S2 §3.1.2]; đếm số người đang đăng nhập [S2 §3.1]; nút thích, lượt bình chọn, lượt xem quảng cáo, lượt xem trang [S5 §I]; ví điện tử, **tồn kho** — là chỗ cần luật giới hạn [S5 §I]. Câu kiểu "Đếm lượt thích trên mạng xã hội cũng làm theo cách này" chỉ được nói ở mức "là một ứng dụng được nêu trong bài báo gốc", **không** khẳng định một nền tảng cụ thể dùng CRDT.
- **Ngân hàng rút tiền âm số dư** — ví dụ chuẩn của S4 §1 ("negative account balances") cho luật toàn cục.
- **Demo E1**: số minh hoạ (3 + 5 → 5; 8 → 13; kho 10 → 12) hợp với cảnh làng; là ví dụ hư cấu, ghi rõ không phải số liệu.
- Sản phẩm thật (Riak, Cassandra, giỏ hàng Amazon…) có được nhắc trong S1 §1, S3 §7.3, S5 §I nhưng brief để **ngoài phạm vi** → không đưa lên video. Không tìm postmortem cụ thể (không cần cho format series).

## 8. Hiểu lầm phổ biến & sắc thái (để không đơn giản hoá sai)

- **"CRDT = các bản luôn giống nhau"** → sai. Chỉ bảo đảm: nhận cùng những lần ghi → cùng trạng thái [S1 Def. 3]; trong lúc truyền thì có thể lệch [S2 §3.1.3; E1]. CRDT là một dạng nhất quán **sau cùng** (mạnh hơn bản thường), **không** phải nhất quán mạnh [S1 §3.1, §3.3].
- **"Lấy số lớn hơn thì mất số"** → đúng với **một** con số chung [S2 §3.1.2], **sai** với từng ô của G-Counter (mỗi ô một nơi ghi, chỉ tăng).
- **"Muốn trừ thì cứ trừ vào ô mình"** → sai; max nuốt lần trừ [S2 §3.1.3; E1]. Phải có bộ ô "giảm".
- **"PN-Counter cấm được số âm"** → sai; giá trị có thể âm, và giữ "không âm" là bất biến toàn cục [S2 §3.1.4].
- **"Mỗi làng tự kiểm trước khi bán là đủ"** → sai; hai nơi cùng kiểm trên bản cũ vẫn vượt [S2 §3.1.4: "two replicas at value 1 might still concurrently decrement, and the value converges to −1"; S4 Claim 12; E1]. Cách chặt là luật cục bộ đủ mạnh (vd. mỗi làng chỉ bán phần được chia) — có thể "too strong" [S2 §3.1.4].
- **"Bất biến toàn cục nào cũng cần phối hợp"** → quá rộng [S4 Bảng 2]. Quy tắc gọn của S4 §4.3: phối hợp chỉ tránh được khi **mọi quyết định cục bộ đều hợp lệ khi gộp**.
- **"Chia phần trước (escrow) là không cần phối hợp"** → không hẳn: tránh phối hợp **trong phần lớn trường hợp**, vẫn cần khi hết phần [S5 §I, §II.B; S6 §2.3.2]. Nếu script muốn hé "cách giữ luật kho", chỉ nói "phải hỏi nhau, hoặc chia trước mỗi làng một phần" — không cần tên Bounded Counter.
- **"Ba tính chất giao hoán–kết hợp–luỹ đẳng là định nghĩa CRDT"** → chỉ là điều kiện **đủ** cho kiểu state-based (cùng với "ghi chỉ làm lớn thêm") [S1 §2.3, Def. 4, Theorem 1]; op-based dùng điều kiện khác [S1 §2.4].
- **"Không cần phối hợp" = không cần mạng** → sai; vẫn phải gửi bản cho nhau cho tới khi mọi lần ghi tới mọi nơi [S1 §2.1, Theorem 1].
- **"Tràn số"**: đặc tả giả định không tràn [S2 §3.1.2; S1 §1] — chi tiết, không cần lên video.
- **Phạm vi**: không nói sequence/map CRDT, sản phẩm cụ thể (brief).

## 9. Code

Không có code trên màn hình theo brief. Demo kiểm chứng: `research/code/gcounter_demo.py`, `output.txt`, `README.md` (Python 3.9.6, macOS Darwin 24.5.0, chỉ thư viện chuẩn; chạy 2026-10-31T21:55Z).

## Không tìm được nguồn (phải bỏ khỏi script)

- Gán tên "G-Counter"/"PN-Counter" cho riêng bài SSS 2011 — bài không dùng hai tên này; dùng S2/S3.
- "CRDT không bao giờ giữ được bất biến toàn cục" (mọi bất biến, mọi CRDT) — bị S4/S5/S6 bác một phần; dùng phạm vi hẹp (§5.1).
- Mọi số liệu hiệu năng/độ trễ/kích thước (byte, ms, số replica "thường gặp") — không dùng.
- Khẳng định một nền tảng/sản phẩm cụ thể (mạng xã hội, CSDL) dùng CRDT — ngoài phạm vi; không dùng.
