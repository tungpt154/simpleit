# Script (vi) — Cuốn sổ dày quá

- **ID:** 2026-014-ds14-cuon-so-day-qua
- **Series:** Chuyện làng Đình Sinh — tập 14/30 (xem `series/dinh-sinh/bible.md`)
- **Phiên bản:** v2.3
- **Số âm tiết (VO):** ~330 → **Ước lượng:** ~88–90s
- **Ý chính:** Khi một người (một máy) không còn gánh xuể việc ghi của cả làng, chia dữ liệu ra nhiều phần, mỗi phần một người giữ, và biết khoá là biết tìm phần nào — nhưng câu hỏi cho cả làng thì phải hỏi mọi phần.

## Phương án hook
1. (Hình) Ông Lành gục trên cuốn sổ dày như cái gối, ngoài cửa hàng người chờ từ sáng. VO: "Tra một cái tên… phải chờ nửa buổi."
2. "Năm nghìn người. Một cuốn sổ. Một người ghi."
3. "Cuốn sổ không sai. Chỉ là một người không làm xuể việc của cả làng."
**Chọn:** #2 (v2) — nêu đúng nguyên nhân (một người gánh việc của cả làng), vẫn giữ hình cuốn sổ khổng lồ và hàng người làm hình hook; được chứng minh ở nhịp 3–5.

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–3s | Năm nghìn người. Một cuốn sổ. Một người ghi. | **5.000 người · 1 cuốn sổ · 1 người ghi** | Người giữ sổ đình nhỏ bé sau cuốn sổ chính dày như cái gối, ông Lành đứng cạnh; ngoài cửa hàng người chờ từ sáng. | ASSUMPTION |
| 2 | 3–10s | Làng Đình Sinh, năm ấy đã có năm nghìn người. Các bản chép đỡ được việc tra, nhưng mọi việc ghi vẫn dồn về một sổ chính, một người giữ. | Cartouche: **Làng Đình Sinh · 5.000 người** · `bản chép: tra · 1 sổ chính: mọi việc ghi` | Cuốn sổ bìa "Khoá 2" (tập 12) giờ dày cộp; các bản chép ở bên cạnh. | ASSUMPTION |
| 3 | 10–15s | Lúc một nghìn người: dăm chục việc mỗi ngày, xong trước trưa. | **1.000 người — xong trước trưa** | Người giữ sổ đình gác bút, uống chè. | ASSUMPTION |
| 4 | 15–21s | Lúc ba nghìn người: việc ghi, việc tra nối nhau tới tối. | **3.000 người — làm tới tối** | Chồng giấy chờ ghi cao dần; đèn dầu thắp sớm. | ASSUMPTION |
| 5 | 21–31s | Lúc năm nghìn người: ghi một dòng phải chờ nửa buổi. Không phải vì sổ dày — mà vì một người phải ghi việc của cả làng. | **5.000 người — chờ nửa buổi** · *không phải vì sổ dày — vì một người phải ghi việc của cả làng* | Hàng người uốn quanh luỹ tre tới cổng làng — gợi lại hàng người trước nhà cụ Bá ở tập 1. | ASSUMPTION |
| 6 | 31–46s | Ông Lành tách sổ: mỗi xóm một cuốn, một người giữ. Xóm Đông, xóm Đoài, xóm Chợ, xóm Bến, xóm Thượng. Biết hộ ấy ở xóm nào là biết tìm sổ nào. Cái giá: hỏi "cả làng còn nợ bao nhiêu?" thì phải chạy hỏi đủ năm xóm. | **5 xóm → 5 cuốn sổ, 5 người giữ** · *biết xóm → biết sổ* · **Giá:** hỏi cả làng = hỏi cả 5 | Năm cuốn sổ mỏng ở năm mái nhà, mỗi cuốn một nhãn xóm, mỗi nhà một người giữ; người đưa tin khăn màu chạy năm ngả rồi gom về đình. | ASSUMPTION |
| 7 | 46–52s | *(tiếng mõ)* Trong hệ thống, đó là **sharding** — chia mảnh dữ liệu: khi dữ liệu và việc đã quá sức một máy, chia ra nhiều phần, mỗi phần một máy giữ. | **SHARDING** · chia mảnh dữ liệu · *(còn gọi: partitioning)* | Tờ giấy lật sang mặt sau. Một ô `Database` quá tải tách thành năm ô nhỏ; năm biểu tượng sổ xóm cạnh năm ô. | FACT [S1][S2] |
| 8 | 52–57s | Mỗi phần là một **shard**: cùng kiểu sổ, nhưng giữ những dòng khác nhau. | `shard` = cùng cấu trúc, khác dữ liệu | Năm ô có cùng khung bảng, nội dung khác nhau. | FACT [S1][S2] |
| 9 | 57–63s | Thứ quyết định dòng nào vào shard nào gọi là **partition key** — ở làng, đó là tên xóm. Biết khoá là biết hỏi máy nào. | `partition key` = tên xóm · khoá → đúng shard | Mũi tên từ "Xóm Bến" đi thẳng vào ô thứ tư; các ô khác không bị hỏi. | FACT [S1] |
| 10 | 63–70s | Mỗi shard chỉ gánh một phần việc. Cần thêm sức thì thêm shard, thêm máy — miễn là khoá còn chia nhỏ được. | mỗi shard gánh một phần việc · thêm shard = `scale out` · *(khoá phải đủ nhiều giá trị để chia)* | Năm ô cùng làm, mỗi ô một hàng ngắn; một ô mới gắn thêm vào hàng. | FACT [S1][S3] |
| 11 | 70–77s | Cái giá: câu hỏi cho cả làng là **cross-shard query** — phải hỏi mọi shard rồi gộp lại. Và nhanh nhất cũng chỉ bằng shard chậm nhất. | `cross-shard query` · phải chờ shard chậm nhất | Năm mũi tên toả ra, bốn quay về sớm, một mũi tên về muộn; đồng hồ chờ mũi tên cuối. | FACT [S1][S2] |
| 12 | 77–83s | Khác với làng ở chỗ: shard không phải bản sao. Mỗi shard giữ phần riêng — nên mỗi shard vẫn cần bản sao của chính nó. | **Khác với làng:** shard ≠ bản sao (`replica`) · mỗi shard cần bản sao riêng | Mỗi ô nhỏ có một ô "bản sao" mờ phía sau (gợi lại ba bản sổ ở tập 9). | FACT [S4][S2] |
| 13 | 83–88s | Không ai đọc nhanh được một cuốn sổ quá dày. Nhưng năm người đọc được năm cuốn mỏng. | Cartouche đỏ son: *"Không ai đọc nhanh được một cuốn sổ quá dày. Nhưng năm người đọc được năm cuốn mỏng."* | Quay về mặt trước tờ tranh: năm người giữ sổ ở năm xóm, hàng người ngắn lại; con dấu đỏ đóng góc tranh. | OPINION (câu kết của series, đúng về kỹ thuật) |
| 14 | 88–90s | Nhưng rồi… xóm Chợ đông gấp mười các xóm khác. | **Tập sau:** Xóm Chợ quá đông | Người giữ sổ xóm Chợ bị vây kín; bốn người giữ sổ kia ngồi quạt. | ASSUMPTION |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` (hư cấu / minh hoạ)

## Code trên màn hình
Không có code. Thuật ngữ trên màn hình: `sharding` (chia mảnh dữ liệu), `partitioning`, `shard`, `partition key`, `scale out`, `cross-shard query`, `replica`.

## Takeaway (1 câu)
Khi dữ liệu và việc đã quá sức một máy, chia theo một khoá ra nhiều shard; chọn khoá sao cho phần lớn câu hỏi chỉ cần một shard, vì câu hỏi cần mọi shard thì chậm và phức tạp.

## Ghi chú cho fact-checker
- Các mốc 1.000 / 3.000 / 5.000 người, "dăm chục việc", "nửa buổi" là **minh hoạ**.
- ⚠ (v2) Nguyên nhân phải shard được đặt lại theo quyết định của lead: **một người giữ sổ (một máy) không gánh xuể việc ghi/tra của 5.000 người**, không phải "sổ dày nên tra một tên chậm". Khớp S1: "A single server might not provide enough computing power for this load, which results in extended response times and timeouts". Nhịp 5 nói thẳng "Không phải vì sổ dày". Tên tập và câu kết vẫn dùng hình "sổ dày" ở mức đời thường; vế "năm người đọc được năm cuốn mỏng" nhấn vào chia việc song song. Với database thật, tra một dòng theo khoá có index không chậm đi tuyến tính theo kích thước dữ liệu — vì vậy video không dạy "dữ liệu lớn → tra chậm → shard".
- Nhịp 7: "partitioning" nói chung còn gồm chia trong cùng một máy (vd. bảng phân vùng); VO chỉ dùng "sharding" (mỗi phần một máy giữ), "partitioning" để ở on-screen như từ đồng nghĩa thường gặp. S1 nhắc sharding thêm "substantial and permanent complexity" — video chỉ cho thấy làng đã quá sức một người.
- Nhịp 9: chia theo xóm là một **lựa chọn partition key** cụ thể (một danh sách giá trị rời — gần lookup/list/geographic strategy trong S1). Tập 15 sẽ cho thấy chính lựa chọn này gây mảnh nóng.
- (v2) Nhịp 10: "miễn là khoá còn chia nhỏ được" — khoá tên xóm chỉ có 5 giá trị. S3 (MongoDB): "The cardinality of a shard key determines the maximum number of chunks the balancer can create"; ví dụ khoá `continent` có 7 giá trị thì "adding more than seven shards would not provide any benefit". Đây cũng là mầm hợp lý cho tập 15.
- Nhịp 11: S1 — "Even with parallelism, the slowest shard determines overall latency."
- Nhịp 12: S4 — Shard: "Data isn't replicated in all instances."; S2 — "Replicate each partition to provide added protection against failure."
- Thuật ngữ theo `docs/glossary.md`: "chia mảnh dữ liệu (sharding)", "bản sao (replica)".
- Hình ảnh tiến hoá: bìa "Khoá 2" (tập 12), bản chép (tập 9–12), đội đưa tin khăn màu (tập 2), hàng người (tập 1).

## Lịch sử sửa
- **v2 (2026-10-26)** — theo `fact-check.md` v1 (failed, 1 major · 2 minor) và quyết định của lead: **major** đặt lại nguyên nhân: một người giữ sổ (một máy) không gánh xuể việc ghi/tra của 5.000 người, không phải "sổ dày nên tra chậm"; hook đổi sang phương án #2 (giữ hình cuốn sổ khổng lồ); nhịp 3–5 kể bằng khối lượng việc; nhịp 5 nói thẳng "không phải vì sổ dày"; nhịp 7 thêm vế lý do "khi dữ liệu và việc đã quá sức một máy"; nhịp 10 "mỗi shard chỉ gánh một phần việc". Minor: "chia mảnh dữ liệu" theo glossary (VO chỉ dùng sharding); nhịp 10 thêm "miễn là khoá còn chia nhỏ được" (nguồn mới S3 — MongoDB, cardinality); dồn mốc thời gian để kết thúc ≤ 90s.
- v2.1 (2026-10-26, lead) — theo re-check N1: người giữ sổ chính là người giữ sổ đình (khớp tập 12); bản chép lo việc tra (khớp tập 10), gánh nặng còn lại là việc ghi (khớp S1). Cần fact-check lại phần VO nhịp 2, 5.
- v2.2 (2026-10-26, lead) — theo nit của re-check v2.1: triệu chứng là chờ **ghi** (việc tra đã có bản chép lo); "ông" → "người giữ sổ" cho rõ; sửa dòng Ý chính.
- **v2.3 (2026-10-28)** — nhịp 7: "Trong phần mềm" → "Trong hệ thống" theo bible §5 (câu dẫn cố định). Chỉ đổi cách dẫn, không đổi khẳng định kỹ thuật. Tạo lại VO (thêm nhịp outro).
