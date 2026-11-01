# Notes — 2026-044-ds44-them-mot-cuon-so-chep-lai-ca-kho

> Researcher, 2026-11-01. Nguồn: `sources.md` (S1–S4, E1). Mọi nguồn đã tải nguyên văn và đọc (PDF → text, ký hiệu toán đối chiếu trên ảnh trang). Không viết script ở đây.

## 1. Tóm tắt dễ hiểu

- **Chia lấy dư (mod N) và chuyện thêm một cuốn sổ.** Băm khoá ra một số rồi lấy dư theo số máy (`hash(key) mod N`) chia rất đều [E1: lệch khoảng 1–2% so với trung bình]. Nhưng khi N đổi, **phần lớn** khoá đổi máy và phải chuyển dữ liệu hàng loạt [S1: "reassigns most keys and triggers large-scale data migration"]. Bài gốc của Karger nói còn mạnh hơn: với hàm băm kiểu `ax + b (mod p)`, đổi p thì "almost every item would be hashed to a new location", với cache thì mọi dữ liệu đã cache thành vô dụng vì khách đi tìm ở chỗ khác [S2 §4].
  - Con số (suy luận, E1 xác nhận): đi từ N lên N+1 máy, khoá giữ chỗ chỉ khi `h mod N == h mod (N+1)` → chỉ 1/(N+1) khoá ở lại, **N/(N+1) phải dời**. 5→6: ~5/6 ≈ 83% [E1: 83,5%]. Không có câu nguyên văn trong nguồn A → xem "Không tìm được nguồn".
  - Chi tiết đáng giá cho hình: phần lớn hộ dời **giữa hai cuốn sổ cũ** chứ không phải dồn sang sổ mới [E1: 66,7% tổng số khoá chuyển giữa hai sổ cũ khi 5→6]. Đây đúng là cảnh "dọn nhà cả làng": sổ 2 chuyển hộ sang sổ 3, sổ 3 chuyển sang sổ 4…
- **Consistent hashing: vòng tròn.** Máy và khoá cùng được băm ra vị trí trên một vòng (giá trị băm lớn nhất vòng về nhỏ nhất); khoá thuộc máy **đầu tiên theo chiều kim đồng hồ** [S3 §4.2; S4 §4.2]. Mỗi máy giữ đoạn vòng từ máy đứng trước nó tới chính nó [S4 §4.2].
  - Nguồn gốc: Karger và cộng sự, STOC 1997 [S2]. Bài gốc mô tả bằng **đoạn [0,1]** và "bucket gần nhất" (không phải "đầu tiên theo chiều kim đồng hồ"); dạng vòng + successor là của Chord [S3] và Dynamo [S4]. Cả hai đều đúng ý tưởng; chỉ đừng trích "chiều kim đồng hồ" là của Karger.
- **Thêm một máy chỉ dời một phần.** Máy mới chỉ lấy các khoá trong đoạn ngay trước nó, trước đó thuộc máy kế tiếp; không khoá nào chuyển giữa hai máy cũ [S3 §4.2: "No other changes in assignment of keys to nodes need occur"; S2 chứng minh Thm 4.1: "No items move between old buckets"; E1: 0 khoá]. Máy rời đi thì khoá của nó về máy kế tiếp [S3 §4.2]. "departure or arrival of a node only affects its immediate neighbors" [S4 §4.2].
  - Bao nhiêu: **trung bình** 1/(N+1) số khoá [S2 Thm 4.4: tỉ lệ kỳ vọng giữ chỗ = |V1∩V2|/|V1∪V2| = N/(N+1)]; Chord ghi O(K/N) khoá đổi chủ, "this is clearly the minimum necessary to maintain a balanced load" [S3 §4.1, Thm 1]. 5→6: TB ~1/6 ≈ 17% [E1: 16,6%].
- **Mỗi máy một điểm thì chia không đều → virtual nodes.** Vị trí ngẫu nhiên của mỗi máy trên vòng dẫn tới "non-uniform data and load distribution" [S4 §4.2]; không có virtual node, một máy có thể gánh tới O(log N) lần mức trung bình [S3 §4.1]; mô phỏng của Chord: "in all cases some nodes store no keys" [S3 §6.2]. Cách chữa: mỗi máy đặt **nhiều điểm** trên vòng ("virtual nodes", "tokens") [S4 §4.2; S3 §4.1]. E1 (5 nút): 1 điểm/nút → một nút có thể gấp 3,5 lần trung bình; 100 điểm/nút → tệ nhất ~1,26 lần.
  - Thêm lợi ích: máy mới nhận "a roughly equivalent amount of load from each of the other available nodes"; máy hỏng thì tải của nó rải đều cho các máy còn lại; máy khoẻ hơn có thể nhận nhiều điểm hơn [S4 §4.2; E1: với 100 điểm, sổ mới nhận hộ từ cả năm sổ cũ].
  - Nguồn gốc: nhiều điểm cho mỗi bucket đã có trong Karger 1997 (κ·log C điểm) [S2 §4.2]; Chord 2001 đã gọi là "virtual nodes" [S3]; Dynamo 2007 là nơi giải thích rõ lý do dùng trong hệ thống thật [S4].
- **Cái giá.**
  - Vẫn phải **chép phần bị dời**: "Rebalancing moves data between shards and often causes downtime or reduced throughput" [S1]; ở Dynamo, các máy cũ phải quét kho của mình rồi chuyển khoá cho máy mới [S4 §4.9, §6.2] — trong mùa mua sắm cao điểm, việc này từng mất gần một ngày [S4 §6.2] (chỉ để biết; xem §7).
  - Khó hình dung / phải giữ thêm thông tin: phải biết các điểm của mọi máy trên vòng; với cách token ngẫu nhiên, thông tin thành viên mỗi máy phải giữ tăng theo số máy [S4 §6.2]; nhiều virtual node thì bảng định tuyến to ra [S3 §6.2]. Ngược lại, mod N chỉ cần biết N; S1: chiến lược hash "doesn't require maintenance of a separate mapping state".

## 2. Khẳng định dự kiến trong brief — kết quả

| # | Khẳng định (brief) | Kết quả | Nguồn | Ghi chú |
|---|---|---|---|---|
| 1 | Hash mod N: khi N đổi, đa số khoá được ánh xạ sang node khác | **verified** | S1; S2 §4; E1 | Tỉ lệ N/(N+1) là suy luận + E1, không có nguyên văn (xem cuối file). |
| 2 | Consistent hashing (Karger et al. 1997): node và khoá băm lên cùng một vòng; khoá thuộc node đầu tiên theo chiều kim đồng hồ | **verified, sửa gán nguồn** | S3 §4.2; S4 §4.2; ý gốc S2 §4, §4.2 | Karger 1997 dùng đoạn [0,1] + "closest", **không** nói vòng/chiều kim đồng hồ (đã grep toàn văn). Gán "vòng + chiều kim đồng hồ" cho Chord/Dynamo; Karger là người đặt ra consistent hashing. Lỗi **minor** (chỉ ở cột nguồn/ghi chú, không sai về kỹ thuật). |
| 3 | Thêm/bớt một node chỉ ảnh hưởng các khoá của khoảng kề nó — trung bình khoảng K/N khoá | **verified, có sắc thái** | S2 Thm 4.4; S3 §4.1–4.2, Thm 1; S4 §4.2; E1 | (a) Chính xác hơn: trung bình **K/(N+1)** khi thêm vào N nút; "khoảng K/N" ở mức O(K/N) là đúng (S3). (b) "Khoảng kề" chỉ đúng với **1 điểm/node**; có virtual nodes thì node mới lấy một ít từ **nhiều** node (S4 §4.2, E1). (c) Có sao chép nhiều bản (Dynamo N bản) thì nhiều node đổi phần việc (S4 §4.3, §4.9: B, C, D cùng chuyển khoá cho X). (d) Không có virtual node thì một lần thêm cụ thể có thể dời rất ít hoặc rất nhiều (E1: 0,1%–58% qua 20 lần đặt điểm). |
| 4 | Ít node thì phân bố không đều → mỗi node đặt nhiều điểm (virtual nodes) (Dynamo 2007) | **partially** | S4 §4.2; S3 §4.1, §6.2; S2 §4.2; E1 | Phần "virtual nodes giúp đều hơn" **verified**. Phần "**ít** node thì không đều" không đúng như nguồn nói: nguyên nhân là **mỗi node chỉ một điểm, đặt ngẫu nhiên** [S4]; độ lệch tương đối không mất đi khi nhiều node (tới O(log N) lần trung bình [S3]; S3 §6.2 mô phỏng nhiều node vẫn có node không có khoá). Ít node thì độ lệch dễ **thấy** (E1). Và virtual nodes có từ trước Dynamo (S2, S3). |
| 5 | Vẫn phải chuyển dữ liệu của phần bị dời | **verified** | S1; S4 §4.9, §6.2 | Sắc thái: với **cache** (bối cảnh gốc của Karger), "dời" = cache miss, không phải chép [S2 §4]; với **kho dữ liệu** (sổ hộ) thì phải chép thật. Tập này là sổ → chép. |

## 3. Ánh xạ làng → kỹ thuật (đối chiếu outline hàng 44)

| Trong làng (outline) | Kỹ thuật | Khớp? | Nguồn |
|---|---|---|---|
| Chia hộ theo "số hộ chia cho số sổ, lấy phần dư" (ds15) | `hash(key) mod N` | khớp, **nhưng** xem §5.1 (ds15 dùng "tên chủ hộ tính ra một số") | S1 |
| Từ 5 lên 6 sổ, phần lớn hộ đổi sang sổ khác | mod N đổi N → hầu hết khoá đổi chỗ | khớp (≈5/6, E1) | S1; S2 §4; E1 |
| Xếp các sổ quanh một vòng tròn | node trên vòng băm | khớp — chỗ của sổ do **mã tóm tắt** tính ra, không do người chọn (nên nói/vẽ là "rải", không phải đặt đều tay) | S3 §4.2; S4 §4.2 |
| Mỗi hộ thuộc sổ gặp đầu tiên theo chiều kim đồng hồ | successor | khớp | S3 §4.2; S4 §4.2 |
| Thêm sổ chỉ dời một phần hộ | chỉ khoá trong đoạn của node mới đổi chủ; trung bình 1/(N+1) | khớp; phải nói "trung bình"/"chừng một phần sáu", không nói "đúng một phần sáu" | S2 Thm 4.4; S3 Thm 1; E1 |
| Mỗi sổ đặt nhiều điểm trên vòng cho đều | virtual nodes / tokens | khớp | S4 §4.2; S3 §4.1, §6.2 |
| (giá) khó hình dung hơn | phải biết vị trí mọi điểm; nhiều điểm thì danh sách dài | khớp | S4 §6.2; S3 §6.2 |
| (giá) vẫn phải chép phần bị dời | rebalancing / data transfer | khớp | S1; S4 §4.9 |
| Câu kết "Thêm một cuốn sổ không nên bắt cả làng dọn nhà." | consistent hashing tối thiểu hoá phần phải dời | khớp (dùng "không nên", không tuyệt đối hoá — tốt) | S2 §4 (smoothness), S3 §4.1 |

Quy ước ẩn dụ: việc băm tên hộ ra vị trí trên vòng là **mã tóm tắt** (season-2 §5) — không gọi là "dấu".

## 4. Nhịp "Khác với làng ở chỗ…" — các phương án có nguồn

- **K1 (khuyến nghị): "một phần sáu" là trung bình, không phải lần nào cũng thế.** "Khác với làng ở chỗ: chỗ của mỗi sổ do máy tính ra gần như ngẫu nhiên, nên 'một phần sáu' chỉ là trung bình; mỗi sổ chỉ một điểm thì có lần dời rất ít, có lần dời rất nhiều — vì thế mới cần nhiều điểm." Nguồn: S2 Thm 4.4 ("expected fraction"); S3 §4.1 (O(log N) lần trung bình khi không có virtual node), §6.2; S4 §4.2 ("random position assignment … non-uniform"); E1 (0,1%–58%, với 100 điểm còn 15–20%). Lợi: trúng thẳng ⚠ của outline ("~1/(N+1) **trung bình**") và nối sang virtual nodes.
- **K2: có nhiều điểm thì sổ mới nhận hộ từ *mọi* sổ cũ, mỗi sổ một ít** — không phải chỉ từ cuốn đứng cạnh như hình một-điểm. Nguồn: S4 §4.2 ("accepts a roughly equivalent amount of load from each of the other available nodes"); E1 (5/5 sổ cũ đều nhường hộ). Hợp nếu storyboard vẽ sổ mới "cắt" một miếng của sổ bên cạnh.
- **K3: thật ra mỗi hộ thường được chép vào vài cuốn sổ liền nhau trên vòng, nên thêm một cuốn làm đổi việc của vài cuốn.** Nguồn: S4 §4.3 ("replicates these keys at the N-1 clockwise successor nodes"), §4.9 (ví dụ B, C, D cùng chuyển khoá cho X). Nối với bản chép sổ ds11–12; nhưng mở thêm khái niệm replication → tốn chữ.
- (Dự phòng) **K4: mỗi người tự tính được hộ mình ở sổ nào bằng cùng một cách tính — nhưng ai cũng phải biết cùng một danh sách sổ.** Nguồn: S2 §4 (vấn đề "views" khác nhau, "Clients can use the hash function to discover which cache stores a object"); S4 §6.2 (membership phải lan truyền). Khó nói gọn trong 3–5s.

Chọn **một** (bible: một câu, 3–5 giây). K1 có lợi nhất về độ chính xác.

## 5. Đề xuất sửa brief / outline

1. **[minor — liên tục với ds15] Quy tắc chia cũ.** Brief/outline: "số hộ chia cho số sổ, lấy phần dư". ds15 (nhịp 6, script v2.2) nói ông Lành "lấy tên chủ hộ, tính theo một quy tắc cố định ra một số, từ một đến năm" và nhịp 12: "nếu chỉ chia lấy dư, thêm shard là phần lớn khoá đổi chỗ". Đề xuất VO: "lấy tên chủ hộ tính ra một số (như ds15), rồi chia cho số sổ, lấy phần dư" — vừa khớp ds15, vừa đúng `hash(key) mod N`. Ngoài ra "số hộ" dễ hiểu nhầm thành "tổng số hộ" (chia tổng cho 5 thì ra số hộ mỗi sổ, không phải chỗ của từng hộ); nếu giữ, nên viết "**số nhà** của hộ". Toán vẫn đúng với số thứ tự liên tiếp (không băm), nhưng như vậy là không còn khớp ds15. ds15 nhịp 12 đã "hé" đúng vấn đề tập này → nhắc bằng hình ô thứ sáu + mũi tên đổi hướng đã quen.
2. **[minor] Brief khẳng định 2 — gán nguồn.** "Consistent hashing (Karger et al. 1997): … vòng; … chiều kim đồng hồ" → Karger 1997 là nguồn gốc khái niệm; câu "vòng + đầu tiên theo chiều kim đồng hồ" dẫn S3 (Chord) / S4 (Dynamo). Cột nguồn outline hàng 44 nên thêm Chord (SIGCOMM 2001).
3. **[minor → major nếu lên VO] Brief khẳng định 4 "Ít node thì phân bố không đều".** Đổi thành: "mỗi sổ chỉ một điểm, chỗ đặt lại do mã tóm tắt rải ngẫu nhiên → phần của mỗi sổ to nhỏ rất khác nhau" [S4 §4.2; S3 §4.1]. Nói "ít sổ thì lệch, nhiều sổ thì tự đều" là **sai** theo S3 (lệch tới O(log N) lần, tăng chậm theo N). Và "(Dynamo 2007)" chỉ là nguồn minh hoạ, không phải gốc của virtual nodes (S2, S3 có trước).
4. **[minor] Brief khẳng định 3 "trung bình khoảng K/N".** Chính xác hơn: trung bình K/(N+1) khi thêm một node vào N node [S2 Thm 4.4]; *Ý chính* của brief đã ghi đúng "1/(N+1)". "Chỉ ảnh hưởng khoảng kề" đúng với một điểm/node; có virtual node thì lấy từ nhiều node (§4 K2). Nếu VO nói "chừng một phần sáu" thì phải kèm "trung bình"/"chừng" (⚠ outline).
5. **[ghi chú] Teaser ds43 → ds44**: "Các làng mới xin vào sổ chung; … thêm một cuốn là phải chép lại gần hết." — khớp S1/E1 ("gần hết" ≈ 5/6). OK.
6. **[ghi chú] Glossary** chưa có "consistent hashing", "virtual node", "rebalancing". Đề xuất thêm (vd. "băm nhất quán (consistent hashing)" — hoặc giữ tiếng Anh trên màn hình như các thuật ngữ khác); scriptwriter/lead quyết.

## 6. Kiểm ⚠ của tập 44 (outline-s2 "Ghi chú cho người viết")

- ⚠ "thêm một nút chỉ dời ~1/(N+1) khoá **trung bình**" → **đúng** [S2 Thm 4.4 — "expected fraction"; S3 Thm 1 — "with high probability", O(K/N)]. E1 cho thấy vì sao chữ "trung bình" quan trọng: không có virtual node, từng lần thêm cụ thể dao động 0,1%–58% (5→6). Script không được nói "đúng một phần sáu số hộ", "chỉ một phần sáu" như con số chắc chắn. Với virtual node, dao động hẹp lại (15–20% ở E1) nhưng vẫn là xấp xỉ.

## 7. Ví dụ thực tế (cho mở đầu / hình nhắc)

- **Bài gốc (1997) ra đời từ chuyện cache web** [S2 Abstract, §1, §4]: nhiều máy cache chia nhau trang web bằng hàm băm; đổi số máy thì "almost every item would be hashed to a new location. Suddenly, all cached data is useless". Có thể dùng làm câu đối chiếu: "Năm 1997, những người nghĩ ra cách này cũng gặp đúng chuyện ấy với các máy giữ bản sao trang web." (có nguồn, không cần nêu tên sản phẩm).
- **Dynamo (2007)** [S4 §4.2, §6.2]: kho khoá–giá trị của Amazon dùng vòng + virtual nodes; ghi rõ cái giá: máy cũ phải quét kho để chuyển khoá; mùa cao điểm việc thêm máy "has taken almost a day to complete" (với cách token ngẫu nhiên lúc đầu). Brief để "sản phẩm cụ thể" ngoài phạm vi → **khuyến nghị không nêu tên** trên video; nếu cần minh hoạ "vẫn phải chép" thì dùng S1 (tài liệu chung) là đủ.
- Ví dụ mở đầu của tập là chuyện làng (theo series); không tìm/không dùng postmortem sự cố cụ thể.

## 8. Hiểu lầm phổ biến & sắc thái (để không đơn giản hoá sai)

- **"Consistent hashing = không phải chuyển dữ liệu"** → sai. Chỉ giảm phần phải dời, phần ấy vẫn phải chép [S1; S4 §4.9].
- **"Consistent hashing chia đều hơn mod N"** → không hẳn. Với cùng số khoá, mod N chia rất đều (E1: lệch khoảng 1–2%); vòng một-điểm-mỗi-máy chia **kém đều** hơn nhiều [S4 §4.2; E1]. Lợi thế của vòng là **ít dời khi đổi số máy**, không phải đều hơn. Virtual nodes để kéo độ đều lại.
- **"Thêm máy mới thì máy mới lấy đúng 1/(N+1)"** → chỉ là trung bình [S2 Thm 4.4; E1].
- **"Chỉ máy bên cạnh bị ảnh hưởng"** → đúng với một điểm, không sao chép; có virtual nodes và replication thì nhiều máy bị ảnh hưởng (mỗi máy một ít) [S4 §4.2, §4.3, §4.9].
- **"Ít máy mới lệch, nhiều máy thì tự đều"** → không đúng theo S3 (lệch tới O(log N) lần) — xem §5.3.
- **"Khoá nóng được consistent hashing giải quyết"** → không; một khoá vẫn nằm ở một chỗ (ds15 nhịp 11) — vòng không đổi điều đó. (Suy luận từ định nghĩa: một khoá → một vị trí → một máy chính [S3 §4.2; S4 §4.2].) Chỉ nhắc nếu cần, không bắt buộc.
- **Virtual nodes không miễn phí**: danh sách điểm dài hơn, thông tin thành viên/bảng định tuyến lớn hơn [S3 §6.2; S4 §6.2].
- **Hàm băm không cần bí mật hay "không đảo ngược"** ở đây — chỉ cần rải đều; glossary định nghĩa hash là "không đảo ngược được" (đúng cho hash mật mã) — không cần nói lên video. Chord dùng SHA-1 làm hàm băm nền [S3 §4.2].
- **Phạm vi:** không nói rendezvous hashing, jump hash, sản phẩm cụ thể (brief).

## 9. Code

Không có code trên màn hình theo brief. Biểu thức `hash(key) mod N` là ký hiệu minh hoạ lấy nguyên văn từ S1 (như ds15). Demo kiểm chứng ở `research/code/` (`rehash_demo.py`, `output.txt`, `README.md`; Python 3.9.6, macOS; chạy 2026-10-31T21:54Z). Số trong demo **chỉ để kiểm chứng**; nếu storyboard muốn hiện tỉ lệ (vd. "≈5/6 hộ đổi sổ" vs "≈1/6"), phải gắn nhãn "tính minh hoạ/mô phỏng" và để fact-checker quyết.

## Không tìm được nguồn (phải bỏ khỏi script)

- "mod N dời đúng N/(N+1) (5/6) số khoá" — không có nguyên văn trong nguồn A; là suy luận + E1. Dùng "phần lớn"/"gần hết" (S1, S2), hoặc gắn nhãn minh hoạ.
- "Karger 1997 mô tả vòng tròn / chiều kim đồng hồ" — không có trong bài; dẫn Chord/Dynamo.
- "Virtual nodes ra đời từ Dynamo" — sai nguồn gốc (S2 1997, S3 2001 có trước).
- "Ít node thì không đều" như luật — không có nguồn; dùng cách nói ở §5.3.
- Số virtual node "nên dùng" — không đưa lên video.
