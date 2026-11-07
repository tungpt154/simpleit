# Fact-check — 2026-044-ds44-them-mot-cuon-so-chep-lai-ca-kho

- **Script đã kiểm hiện hành:** script.vi.md **v1.4**
- **Người/agent kiểm lại:** Codex `fact_check_ds44` (độc lập với người viết/dựng)
- **Ngày kiểm lại:** 2026-11-08
- **Kết quả hiện hành:** **passed** (0 blocker · 0 major · 0 minor nội dung chưa xử lý; F3 là ràng buộc dựng hình)

## Kiểm lại v1.4 — 2026-11-08

Phạm vi: đối chiếu thay đổi v1 → v1.4 với báo cáo gốc và đọc lại toàn bộ cột VO/on-screen/visual. Nội dung kỹ thuật không đổi; thay đổi chính là bỏ số dân và đổi nhịp 2 thành "Các hộ mới xin vào sổ chung.", đồng bộ với mùa 2: năm xóm đã có sẵn. Không có khẳng định kỹ thuật mới, không thêm dữ liệu thực tế hay PII.

- F1 đã xử lý: dòng nhỏ `mod N` chỉ cần biết N đã bỏ khỏi on-screen nhịp 13.
- F2 đã xử lý: căn cứ chuyển giữa hai sổ cũ có trong ghi chú script và sources.md.
- F3 đã xử lý ở chỉ dẫn visual: không hiện phần dư cạnh số sổ, hoặc phải ánh xạ dư 0 → sổ 1. Storyboard/QA vẫn phải tuân thủ.
- F4 đã xử lý: chạy lại nguyên lệnh bible §6 ra **294**, khớp header v1.4, dưới trần 330. Các con số 306 trong báo cáo phía dưới chỉ thuộc bản v1.
- Liên tục: v1.4 bỏ số dân, không gọi các xóm là làng/thị trấn; nhịp 2 nối đúng teaser ds43; teaser nhịp 16 vẫn nối ds45. Con ấn đỏ nhịp 15 là hoạ tiết, không gọi hash là dấu.
- Đã tự mở lại S1 (Azure), S3 (Chord), S4 (Dynamo) ngày 2026-11-08 bằng web và kiểm các đoạn mod N, successor theo chiều kim đồng hồ, virtual nodes, chi phí danh sách điểm và chuyển dữ liệu. URL Princeton của S2 trả 403 ở công cụ web; mở bản bài gốc do tác giả lưu tại https://people.csail.mit.edu/karger/Papers/web.pdf để đối chiếu §4 và Thm 4.4 (trang 7). Đây là nguồn A cùng bài, không thay đổi nội dung nguồn dùng trong script.
- Chạy lại `python3 -I research/code/rehash_demo.py 100000 5 20`: mod N dời 0,8346; chuyển giữa hai nút cũ 0,6670; vòng 1 điểm trung bình 0,1657 (0,0013–0,5802); vòng 100 điểm trung bình 0,1649; 0 khoá chuyển giữa hai nút cũ trên vòng. Các hàng số trùng output.txt; mô phỏng chỉ dùng kiểm chứng, không đưa phần trăm lên video.
- Giữ cách hiểu của báo cáo gốc: danh sách mọi điểm là chi phí ở mức hệ thống, không khẳng định mọi nút Chord giữ toàn bộ danh sách; 1/6 là trung bình; phần bị dời vẫn phải chuyển dữ liệu. Câu kết là OPINION đã gắn nhãn.

**Cho phép qua bước storyboard/production với script v1.4.** Gate QA vẫn pending; lời đọc phải tạo lại từ v1.4 và dùng thời gian thực từ vo.json.

---

## Báo cáo lịch sử — v1, 2026-11-01

Kết quả lúc kiểm v1: passed (0 blocker · 0 major · 4 minor F1–F4). Phần dưới được giữ làm bằng chứng lịch sử; kết luận hiện hành ở trên.

Phương pháp: mình tự mở lại toàn bộ nguồn, không dựa vào tóm tắt của researcher.
- S1 (Azure Sharding pattern): tải HTML bằng `curl` (HTTP 200), `ms.date` 2026-04-02. Ba câu trích ("hash(key) mod N … reassigns most keys…", "Rebalancing moves data…", "The hash strategy doesn't require maintenance of a separate mapping state.") đều còn nguyên văn. **Ngữ cảnh:** câu "doesn't require … mapping state" nằm ngay **sau** câu giới thiệu consistent hashing, trong cùng đoạn "hash strategy". Vì vậy nó nói về chiến lược hash nói chung, không đối lập mod N với consistent hashing (xem F1).
- S2 (Karger et al., STOC '97): tải PDF, chạy `pdftotext` rồi grep. Có đủ các câu "almost every item would be hashed to a new location", "expected fraction … minimum needed", Thm 4.4, "No items move between old buckets" (chứng minh Thm 4.1) và định nghĩa monotone "an item may move from an old bucket to a new bucket, but not from one old bucket to another". Grep "circle/clockwise" **không ra kết quả nào**, đúng như researcher ghi. Metadata xác nhận qua doi.org (CSL-JSON): STOC '97, năm 1997, sáu tác giả.
- S3 (Chord, SIGCOMM 2001): có "identifier circle", "first node clockwise from k", "No other changes in assignment…", "clearly the minimum necessary…", đoạn về virtual nodes và O(log N), §6.2 "large variations … some nodes store no keys", "node identifiers do not uniformly cover…".
- S4 (Dynamo, SOSP 2007): có "walking the ring clockwise", "immediate neighbors", "random position assignment … non-uniform", "virtual nodes", "roughly equivalent amount of load from each of the other available nodes", §4.9 "transfer those keys to X", §6.2 Strategy 1 "increases linearly with the number of nodes". Dynamo còn tự ghi biến thể nhiều điểm là "similar to the one used in [10, 20]". Điều này xác nhận virtual nodes không bắt đầu từ Dynamo.
- Tài liệu đã đối chiếu: CLAUDE.md, docs/07, bible §6–§7, season-2 §2/§3/§5, outline-s2 hàng 43–45 và ⚠ 44, brief (kể cả "Ghi chú sau research"), notes.md, ds15 v2.2 (nhịp 6, 11, 12), ds43 nhịp 14 (teaser), ds45 nhịp 1–3 (hook).

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Thêm một cuốn sổ, gần hết các hộ phải chép sang sổ khác." · visual có mũi tên giữa hai cuốn cũ | Hook (VO + on-screen + visual) | ASSUMPTION | (S1, S2 §4, E1) | Được nhịp 5 và 9 chứng minh. "Gần hết" ứng với ~5/6 (E1 83,5%) và S2 "almost every item". Không có con số. Không clickbait. | — | — |
| 2 | "Các hộ mới xin vào sổ chung." (v1.4; bản cũ có "~15.000 người", đã bỏ 2026-11-03) | Nhịp 2 | ASSUMPTION | season-2 §1 | Không còn số dân. Nối đúng teaser ds43 ("hộ mới xin vào sổ chung"). | — | Ghi chú liên tục ds47 (N1) |
| 3 | "tên chủ hộ tính ra một số, chia cho năm, lấy phần dư" | Nhịp 3 | ASSUMPTION | (S1) | Khớp ds15 nhịp 6 (tên chủ hộ → quy tắc cố định → số) và ds15 nhịp 12 ("chỉ chia lấy dư"). "Tính ra" = mã tóm tắt; không gọi là "dấu" (season-2 §5). | minor (F3, chỉ ở visual) | Xem F3 |
| 4 | "Năm cuốn đầy, ông thêm cuốn thứ sáu, chia cho sáu." | Nhịp 4 | ASSUMPTION | — | Truyện. | — | — |
| 5 | "Gần hết các hộ đổi sổ, kể cả giữa các sổ cũ." | Nhịp 5 | ASSUMPTION (cơ sở toán học) | S1, S2 §4 (định nghĩa monotone), suy luận số học, E1 | **Giữ.** Đây là hệ quả số học kiểm được, không phải chi tiết bịa (xem phần "Quyết định nhịp 5"). | minor (F2, chỉ ở tài liệu) | Xem F2 |
| 6 | Vòng tròn; tên hộ, tên sổ tính ra một chỗ trên vòng; theo chiều kim đồng hồ, gặp sổ nào trước thì vào sổ ấy · sổ ở chỗ **không đều** | Nhịp 6 | ASSUMPTION | (S3 §4.2, S4 §4.2) | Ánh xạ đúng successor. Visual vẽ chỗ không đều do tính ra, đúng S4 "random value". | — | — |
| 7 | "Cuốn thứ sáu chỉ nhận các hộ ngay trước nó, chừng một phần sáu. Sổ khác để yên." | Nhịp 7 | ASSUMPTION | (S3 §4.2, S2 Thm 4.1, S4 §4.2) | Đúng với giai đoạn một điểm mỗi sổ, không có bản chép. Hộ rời **cuốn kế tiếp** sang cuốn mới, đúng Chord ("keys previously assigned to n's successor"). "Chừng một phần sáu" là chuyện **một lần** trong truyện, nhịp 14 đã giải thích. | — | — |
| 8 | "Mỗi cuốn một chỗ thì cuốn ôm phần to, cuốn phần bé. Ông rải mỗi cuốn ra nhiều chỗ…" · "Giá: khó hình dung hơn · hộ bị dời vẫn phải chép" | Nhịp 8 | ASSUMPTION | (S4 §4.2, S3 §6.2, S1) | Nguyên nhân lệch là **một chỗ mỗi sổ**, không phải "ít sổ". Có nói cái giá (bible §7.3). | — | — |
| 9 | "Trong hệ thống, chia lấy dư theo số máy, thêm một máy là phần lớn khoá đổi chỗ." · `hash(key) mod N` | Nhịp 9 | FACT | S1, S2 §4 | **verified.** S1: "reassigns most keys". `hash(key) mod N` lấy nguyên văn S1, là pseudo-code. | — | — |
| 10 | "Consistent hashing đặt máy và khoá lên một vòng; khoá thuộc máy đầu tiên theo chiều kim đồng hồ." · "`hash` máy và khoá → vị trí trên vòng" | Nhịp 10 | FACT | S3 §4.2, S4 §4.2 | **verified.** Chord băm cả node lẫn key bằng SHA-1 lên "identifier circle", rồi lấy "first node clockwise". Dynamo: "walking the ring clockwise". Không gán vòng/chiều kim đồng hồ cho Karger. | — | — |
| 11 | "*(nhỏ)* ý tưởng gốc: Karger và cộng sự, 1997" | Nhịp 10 on-screen | FACT | S2 (+ DOI) | **verified.** Tên tác giả và năm khớp DOI. Dòng này chỉ nói ai đặt ra khái niệm, không nói ai vẽ vòng. Đây là tên người, không phải tên sản phẩm. | — | — |
| 12 | "Thêm một máy, **trung bình** chỉ chừng một phần N cộng một số khoá phải dời." · "≈ `1/(N+1)`" · "5 → 6: trung bình ≈ 1/6" | Nhịp 11 | FACT | S2 Thm 4.4; S3 §4.1, Thm 1; E1 | **verified.** Thm 4.4 cho tỉ lệ kỳ vọng giữ chỗ là \|V1∩V2\|/\|V1∪V2\| = N/(N+1), nên tỉ lệ dời là 1/(N+1). Chữ "trung bình" có ở cả VO lẫn màn hình. E1 chạy lại: TB 0,1657 (1 điểm), 0,1649 (100 điểm). | — | — |
| 13 | "chỉ từ máy cũ sang máy mới" · visual "không mũi tên nào giữa hai máy cũ" | Nhịp 11 on-screen | FACT | S2 (định nghĩa monotone, Thm 4.1); S3 Thm 1 ("only to or from the joining or leaving node") | **verified.** Đúng cả khi có nhiều điểm (E1: 0 khoá sang nút cũ ở mọi cấu hình). | — | — |
| 14 | "Mỗi máy một điểm ngẫu nhiên thì phần việc lệch nhiều; nên mỗi máy đặt nhiều điểm: virtual nodes." · "máy mới nhận một ít từ **mọi** máy cũ" | Nhịp 12 | FACT | S4 §4.2; S3 §4.1, §6.2 | **verified.** S4: "random position assignment … non-uniform", "roughly equivalent amount of load from each of the other available nodes" (chữ "mọi" có nguyên văn "each of the other"). S3: lệch tới O(log N) lần, "some nodes store no keys". Không nói "ít máy thì lệch". Không nói virtual nodes bắt đầu từ Dynamo. Không có số virtual node "nên dùng". | — | Tuỳ chọn: thêm [S2] vào nhãn (κ·log C điểm mỗi bucket, 1997) |
| 15 | "Cái giá: phải giữ danh sách mọi điểm" · "Giá: phải giữ danh sách điểm của mọi máy" | Nhịp 13 | FACT | S4 §6.2, S3 §6.2 | **verified ở mức hệ thống.** S4 Strategy 1: thông tin thành viên mỗi nút giữ "increases linearly with the number of nodes". S3: nhiều virtual node thì "routing table space usage will increase". Ghi chú: trong Chord, mỗi nút **không** giữ toàn bộ danh sách, nhưng hệ thống nói chung vẫn phải có vị trí các điểm. Takeaway viết "hệ thống phải giữ…", nên chấp nhận được. | — | — |
| 16 | "*(nhỏ)* `mod N` chỉ cần biết N" · nhãn [S1] | Nhịp 13 on-screen | FACT | S1 (được dẫn) | **partially.** Ý này suy ra được (mod N chỉ cần N và thứ tự các máy), nhưng **S1 không đỡ phép so sánh này**. Câu S1 "The hash strategy doesn't require maintenance of a separate mapping state" đứng ngay sau câu về consistent hashing, tức là nói cả hai cách. Người xem mở S1 (link trong caption) sẽ thấy nguồn không nói điều màn hình gán cho nó. | minor (F1) | Xem F1 |
| 17 | "phần bị dời vẫn phải chuyển dữ liệu: rebalancing" | Nhịp 13 | FACT | S1, S4 §4.9 | **verified.** S1: "Rebalancing moves data between shards and often causes downtime or reduced throughput". S4 §4.9: "these nodes transfer those keys to X". | — | — |
| 18 | "Khác với làng ở chỗ: một phần sáu chỉ là trung bình. Mỗi máy một điểm thì có lần dời rất ít, có lần rất nhiều." | Nhịp 14 | FACT | S2 Thm 4.4 ("expected"); S3 §4.1, §6.2; S4 §4.2; E1 minh hoạ | **verified.** Phần dời bằng đúng phần vòng của máy mới. Phần này dao động mạnh khi mỗi máy chỉ có một điểm (S3: tới O(log N) lần trung bình; "some nodes store no keys", nên có thể "rất ít"). E1 chạy lại: 0,13%–58% qua 20 lần thử. Không có số phần trăm trên màn hình. Nhịp này có nguồn A, đạt season-2 §2.1. | — | — |
| 19 | "Thêm một cuốn sổ không nên bắt cả làng dọn nhà." | Câu kết | OPINION | (S2 §4 smoothness, S3 §4.1) | Đúng câu trong outline. Chữ "không nên" là khuyến nghị, không tuyệt đối hoá. | — | — |
| 20 | "Nhưng rồi… chị Lái nhờ người lấy hàng, đưa luôn thẻ bài của mình." · "Tập sau: Đưa thẻ bài cho người khác · Chương III · Tin nhau giữa các xóm" | Teaser | ASSUMPTION | outline-s2 hàng 44–45 | Khớp hook ds45 (chị Lái, người xóm Lụa, cửa kho lương, "đưa luôn cả thẻ bài"). Tên chương III đúng outline. ⚠ 45 để ds45 kiểm. | — | — |
| 21 | Outro "Follow kênh và ấn thích để không bỏ lỡ video mới!" | Đuôi tập | — | outro.vi.txt | Được tự thêm, không tính âm tiết, không gắn nhãn. Đúng bible §5. | — | — |

## Quyết định nhịp 5 ("đổi cả giữa các sổ cũ")

**Giữ nguyên câu, giữ nhãn ASSUMPTION** (đây là nhịp truyện, theo bible §7.2). Chỉ cần ghi cơ sở đầy đủ hơn trong tài liệu (F2).

Lý do chấp nhận suy luận toán học làm căn cứ:
- Luật 2 cấm **bịa** số liệu và sự kiện. Đây là một tính chất số học **kiểm chứng được** chỉ bằng một phép tính. Ví dụ hộ có số 6: `6 mod 5 = 1`, còn `6 mod 6 = 0`, tức là hộ này rời một sổ cũ sang một sổ cũ khác. Chỉ cần **một** phản ví dụ như vậy là đủ chứng minh câu định tính "có hộ đổi giữa các sổ cũ". Câu "gần hết" thì đã có nguồn A (S1, S2).
- Nguồn A đỡ gián tiếp: S2 §4 định nghĩa tính đơn điệu (monotone) là "an item may move from an old bucket to a new bucket, but not from one old bucket to another", và gọi hàm băm cổ điển kiểu `ax + b (mod p)` là trường hợp "inconsistent". Nói cách khác, chia lấy dư chính là cách **không** có tính chất này.
- Tỉ lệ tính được (N−1)/(N+1) = 4/6 ≈ 66,7% khớp E1 (mình chạy lại ra 0,6670). Script **không** đưa con số này lên, và đúng là không nên đưa.
- Suy luận toán học chỉ đủ cho câu **định tính**. Nếu sau này muốn đưa tỉ lệ lên màn hình thì phải gắn nhãn "tính minh hoạ".

## Danh sách lỗi và đề xuất sửa

| # | Mức độ | Nhịp | Vấn đề | Đề xuất sửa (scriptwriter quyết câu chữ) |
|---|---|---|---|---|
| F1 | minor | 13 (on-screen nhỏ) + ghi chú nhịp 13 | "`mod N` chỉ cần biết N" được dẫn S1, nhưng câu S1 nói về **cả** chiến lược hash, kể cả consistent hashing vừa được giới thiệu ngay trước đó. Nguồn không đỡ phép so sánh mà màn hình đang ngụ ý. | Có hai cách. (a) Bỏ dòng nhỏ này, vì VO và dòng "Giá" đã đủ ý. (b) Giữ dòng nhưng bỏ [S1] khỏi căn cứ của nó, ghi là suy luận (mod N chỉ cần N và thứ tự máy), còn phía consistent hashing dẫn S4 §6.2 / S3 §6.2. Cũng sửa ghi chú cho fact-checker và sources.md S1 ("Không cần bảng tra" là nói chung cho chiến lược hash, không đối lập hai cách). |
| F2 | minor | 5 (ghi chú) + sources.md | Cơ sở của "đổi cả giữa các sổ cũ" mới chỉ ghi "hệ quả toán học, E1". Chưa có phản ví dụ số học, chưa dẫn định nghĩa monotone của S2 §4. | Thêm vào sources.md (mục "Nguồn hạng A cho từng giải pháp") một dòng cơ sở: "suy luận: `6 mod 5 = 1`, `6 mod 6 = 0`; tổng quát (N−1)/(N+1); S2 §4 định nghĩa monotone; E1 0,667". Có thể đổi chú thích nhãn nhịp 5 thành "ASSUMPTION (truyện); cơ sở: S1, S2 §4, suy luận số học, E1". **Không** đổi câu VO. |
| F3 | minor | 3–4 (visual) | Phần dư khi chia cho 5 là 0–4, mà visual lại có "năm cuốn sổ … đánh số" (ds15 dùng số 1–5). Người xem tinh ý sẽ thấy lệch nếu storyboard để chữ số phần dư cạnh sổ số 1–5. | Storyboard có hai cách: không hiện chữ số phần dư, hoặc ghi rõ "dư 0 → sổ 1…". Không cần sửa VO. |
| F4 | minor | Header script | Header ghi đếm tay 295 và "lệnh bible §6 chưa chạy". Fact-checker đã chạy đúng lệnh (locale mặc định): **306**. `LC_ALL=C` cũng ra 306. Dưới trần 330. | Ghi "lệnh bible §6: 306" vào header. QA vẫn phải bấm giờ bằng Thanh Bình (dự kiến khoảng 85s + outro). |

### Ghi chú (không tính lỗi cho ds44)
- **N1, liên tục với ds47:** [Hết hiệu lực 2026-11-03: mùa 2 không còn số dân; ds44 đã bỏ "~15.000"; ds47 cũng không được nêu số dân.] Ghi chú cũ: ds47 nhịp 2 từng viết một mốc dân số khác ds44. Fact-checker của ds47 kiểm.
- **N2, glossary:** chưa có "consistent hashing", "virtual node", "rebalancing". Lead quyết có thêm hay không. Trên màn hình vẫn giữ thuật ngữ tiếng Anh như các tập khác.
- **Tiêu đề** "chép lại cả kho" là phóng đại cho vấn đề mod N (thực tế ~5/6, S2 "almost every item"). Vấn đề này được giải ngay trong tập, tên đã cố định trong outline, nên chấp nhận được. Hook dùng chữ "gần hết", đúng mức.

## Kiểm từng ⚠ (season-2 §2.5)

| ⚠ (outline-s2 hàng 44 + brief "Ghi chú sau research") | Ở đâu trong script | Kết quả |
|---|---|---|
| Thêm một nút chỉ dời ~1/(N+1) khoá **trung bình** | Nhịp 11 (VO + on-screen, cả hai lần đều có chữ "trung bình"), nhịp 7 ("chừng", chuyện một lần), nhịp 14 | **Đạt.** Không có chỗ nào viết "đúng một phần sáu". Nguồn S2 Thm 4.4. |
| Lệch là do mỗi máy **một điểm ngẫu nhiên**, không phải do "ít máy" | Nhịp 8, 12, 14 | **Đạt.** Không có câu "ít sổ / ít máy thì lệch". Nguồn S4 §4.2, S3 §4.1/§6.2. |
| Virtual nodes đã có từ Karger/Chord, không bắt đầu từ Dynamo | Nhịp 12 | **Đạt.** Script không gán nguồn gốc cho ai. Nhãn [S4][S3]; S3 đã gọi là "virtual nodes" từ 2001, S4 tự ghi "similar to [10, 20]". |
| "Vòng, chiều kim đồng hồ" dẫn Chord/Dynamo, không dẫn Karger | Nhịp 6, 10 | **Đạt.** Nhãn [S3][S4]. Karger chỉ ở dòng "ý tưởng gốc". |
| "Chỉ khoảng kề" chỉ đúng khi một điểm, không bản sao | Nhịp 7 (truyện một điểm), 11, 12 | **Đạt.** Nhịp 12 cho thấy máy mới nhận từ mọi máy cũ khi có nhiều điểm. Không nhắc replication, nên không có câu nào sai. |
| Không có số nguyên văn cho 5/6: dùng "phần lớn / gần hết" | Hook, nhịp 5, 9 | **Đạt.** Không có con số 5/6 hay phần trăm E1. |
| Không tên sản phẩm; không số virtual node "nên dùng" | Toàn tập | **Đạt.** Grep cột VO và on-screen không ra Amazon, Dynamo hay Chord. Không có số virtual node. |
| "Khác với làng" có nguồn (season-2 §2.1) | Nhịp 14 | **Đạt.** K1, có S2, S3, S4 (A), E1 minh hoạ. |

## Tiêu chuẩn mùa 2 (season-2 §2)
- **§2.1:** mọi giải pháp có ít nhất một nguồn A đã mở lại. Vấn đề mod N: S1, S2. Vòng/successor: S3, S4. Dời trung bình 1/(N+1): S2, S3. Virtual nodes: S4, S3 (S2). Cái giá: S1, S3, S4. Nhịp "Khác với làng" có nguồn A. **Đạt** (F1 chỉ là căn cứ của một dòng nhỏ).
- **§2.4:** lệnh bible §6 ra 306, ≤ 330. **Đạt** (F4: header cần ghi số).
- **§2.5:** đã ghi từng ⚠ ở bảng trên.
- **Không có số liệu nào thiếu nhãn.** ("~15.000" đã bỏ.) "1997", "1/(N+1)", "1/6" có [S2]. "5 → 6" là truyện.

## Liên tục series
- **ds15:** nhịp 3 dùng "tên chủ hộ tính ra một số" (ds15 nhịp 6), nhịp 5 và 9 lặp lại đúng hình "ô thứ sáu, mũi tên đổi hướng" của ds15 nhịp 12, và S1 giữ nguyên câu đã dùng ở ds15. Chỉ có F3 ở visual.
- **ds43 → ds44:** teaser ds43 "hộ mới xin vào sổ chung, thêm một cuốn sổ là chép lại gần hết" khớp hook và nhịp 2 ds44 ("gần hết", "hộ mới xin vào sổ chung"). Visual ds43 (nhà ông Thủ Bạ, năm sổ nhắc ds15) khớp nhịp 2 ds44.
- **ds44 → ds45:** teaser khớp hook ds45: chị Lái, người xóm Lụa, cửa kho lương, "đưa luôn thẻ bài". Nhãn "Chương III · Tin nhau giữa các xóm" đúng outline.
- Ông Lành và ông Thủ Bạ dùng đúng như các tập trước. Tiếng mõ chỉ ở nhịp 9. Không dùng "dấu" cho hash.

## Code
- File: `research/code/rehash_demo.py`. Môi trường: macOS Darwin 24.5.0, Python 3.9.6, chỉ thư viện chuẩn. Lệnh chạy lại `python3 -I rehash_demo.py 100000 5 20` (2026-11-01) cho output **trùng từng chữ số** với `output.txt` (mod N 0,8346; giữa hai nút cũ 0,6670; vòng 1 điểm TB 0,1657, min 0,0013, max 0,5802; 100 điểm 0,1494–0,2039; 0 khoá sang nút cũ).
- Luật successor trong code (`bisect_left`, vòng lại khi vượt điểm lớn nhất) đúng với Chord §4.2 / Dynamo §4.2.
- Khớp lời nói: **có**. Không có code chạy được trên màn hình. `hash(key) mod N` và `1/(N+1)` là ký hiệu, script đã ghi rõ là pseudo-code / biểu thức kỳ vọng.

## Hook & tiêu đề
- Có được nội dung chứng minh: **có**. "Gần hết" được nhịp 5 và 9 chứng minh (S1, S2). Tiêu đề hơi phóng đại nhưng là phát biểu vấn đề, được giải ngay trong tập (xem ghi chú).

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII. Không có tên công ty, sản phẩm hay sự cố thật trên video. Chuyện "gần một ngày" của S4 không được dùng.
- [x] Checklist ẩn danh: không áp dụng (không có EXPERIENCE).
- [x] Checklist bảo mật: không áp dụng (pillar SYS, không có nội dung tấn công).

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 4 (F1–F4) · Ghi chú: N1 (ds47), N2 (glossary)
- **Verdict: passed.** Nên sửa F1 (bỏ hoặc đổi căn cứ dòng "`mod N` chỉ cần biết N") và F4 (ghi số đếm 306) trước storyboard. F2 sửa ở tài liệu research/script notes. F3 để storyboarder xử lý.
