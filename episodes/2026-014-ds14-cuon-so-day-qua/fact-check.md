# Fact-check — 2026-014-ds14-cuon-so-day-qua

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-10-26
- **Kết quả:** failed (0 blocker · 1 major · 2 minor)

Phương pháp: tải lại S1 (Azure Sharding pattern), S2 (Azure WAF partition-data), S3 (Azure WAF redundancy), đối chiếu nguyên văn. Mọi câu trích **có thật, đúng nguyên văn** (kể cả "Even with parallelism, the slowest shard determines overall latency").

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | Hook "Tra một cái tên… mất nửa buổi."; 1.000/3.000/5.000 người; "một khắc", "nửa buổi"; ông Lành ghi không xuể; tách sổ theo năm xóm; hỏi cả làng phải hỏi đủ năm xóm | VO nhịp 1–6 | ASSUMPTION | — | hư cấu; xem #6 về cách câu chuyện đặt nguyên nhân | (gộp #6) | — |
| 2 | "cách chia này gọi là sharding, hay partitioning — chia dữ liệu ra nhiều phần, mỗi phần một máy giữ" | VO + on-screen nhịp 7 | FACT | S1, S2 | verified cho horizontal partitioning/sharding ("Divide the data store into horizontal partitions or shards"). "Partitioning" nói chung còn gồm chia trong **cùng một máy** (vd. bảng phân vùng); "mỗi phần một máy giữ" đúng cho sharding. Glossary: "chia mảnh dữ liệu (sharding)" — script chưa dùng từ Việt chuẩn. | minor | VO: "…gọi là **sharding** — chia mảnh dữ liệu: chia ra nhiều phần, mỗi phần một máy giữ." Giữ "partitioning" ở on-screen như từ đồng nghĩa thường gặp. |
| 3 | "Mỗi phần là một shard: cùng kiểu sổ, nhưng giữ những dòng khác nhau." | VO + on-screen nhịp 8 | FACT | S1, S2 | verified ("Each shard has the same schema but contains its own distinct subset of the data") | — | — |
| 4 | "Thứ quyết định dòng nào vào shard nào gọi là partition key — ở làng, đó là tên xóm. Biết khoá là biết hỏi máy nào." | VO + on-screen nhịp 9 | FACT | S1 | verified ("shard key, sometimes referred to as the partition key"; "the sharding logic directs it to the appropriate shard") | — | — |
| 5 | "Cần thêm sức thì thêm shard, thêm máy." · `thêm shard = scale out` | VO + on-screen nhịp 10 | FACT | S1 | verified ("You can scale out the system by adding more shards"). **Nhưng mâu thuẫn với chính khoá của làng**: khoá = tên xóm, chỉ có 5 giá trị → không thể có shard thứ sáu nếu không đổi khoá. (Đây có thể là mầm tốt cho tập 15, nhưng hiện VO nói như thể cứ thêm là được.) | minor | VO: "Cần thêm sức thì thêm shard, thêm máy — miễn là khoá chia được nhỏ thêm." Hoặc giữ VO, thêm on-screen nhỏ: *(khoá phải đủ nhiều giá trị để chia)*. |
| 6 | "Mỗi shard nhỏ hơn, nên tra nhanh hơn." (nhịp 10) cùng toàn bộ khung chuyện: hook "Tra một cái tên… mất nửa buổi", nhịp 3–5 thời gian tra tăng theo độ dày sổ | VO + on-screen nhịp 10; hook | FACT + ẩn dụ | S2 | partially. S2 có câu "In each partition, data access operations are performed over a smaller volume of data", nhưng lý do **chính** S1 đưa ra để shard là giới hạn của **một server** về storage/compute/network ("A single server might not provide enough computing power for this load, which results in extended response times and timeouts"), và S1 cảnh báo sharding thêm "substantial and permanent complexity". Ẩn dụ "sổ dày → tra một tên lâu dần" dạy người xem rằng database chậm **tỉ lệ với kích thước** khi tra một dòng, và sharding là thuốc cho việc đó. Với index, tra một dòng theo khoá hầu như không chậm đi tuyến tính khi dữ liệu tăng; "tra một dòng chậm" thường được chữa bằng index trước, không phải shard. Kỹ sư xem sẽ không gật đầu "đúng, chính nó". Ghi chú của writer đã nhận ra lệch này, nhưng script không nói cho người xem; nhịp "Khác với làng" đang dùng cho shard ≠ replica. | **major** | Giữ chuyện làng, đổi trọng tâm từ "sổ dày" sang "một người không gánh xuể": **Nhịp 10 VO:** "Mỗi shard giữ ít dữ liệu hơn và chỉ gánh một phần việc. Cần thêm sức thì thêm shard, thêm máy." · **On-screen:** mỗi shard gánh một phần việc · thêm shard = `scale out`. · **Nhịp 7 VO (thêm vế lý do):** "…mỗi phần một máy giữ — khi dữ liệu và việc đã quá sức một máy." · Tuỳ chọn hook: "Năm nghìn người — một cuốn sổ — một người ghi." (phương án #2 đã có). Nếu muốn giữ hook "tra mất nửa buổi", nhịp 5 cần nhấn rõ: "Không phải vì sổ dày. Mà vì một mình ông Lành phải làm việc của cả làng." |
| 7 | "Cái giá: câu hỏi cho cả làng là cross-shard query — phải hỏi mọi shard rồi gộp lại. Và nhanh nhất cũng chỉ bằng shard chậm nhất." | VO + on-screen nhịp 11 | FACT | S1, S2 | verified ("Cross-shard queries add latency, resource consumption, and complexity… parallel fan-out queries… Even with parallelism, the slowest shard determines overall latency"; S2 cross-partition "typically have higher latency and complexity"). Cái giá được nói **chính xác và cụ thể** — đáp ứng yêu cầu kiểm tra chi phí truy vấn liên shard. | — | — |
| 8 | "Khác với làng ở chỗ: shard không phải bản chép. Mỗi shard giữ phần riêng — nên mỗi shard vẫn cần replica của chính nó." | VO + on-screen nhịp 12 | FACT | S3, S2 | verified (S3 "Data isn't replicated in all instances"; S2 "Replicate each partition to provide added protection against failure"). Nối đúng với tập 9–12. | — | — |
| 9 | "Không ai đọc nhanh được một cuốn sổ quá dày. Nhưng năm người đọc được năm cuốn mỏng." | câu kết | OPINION (câu của series) | — | vế 2 (song song, năm người) đúng tinh thần; vế 1 lặp lại ý "sổ dày" của #6 nhưng ở mức câu đời thường, chấp nhận được nếu #6 đã sửa. Không phải tục ngữ. | — | — |
| 10 | "Nhưng rồi… xóm Chợ đông gấp mười các xóm khác." | teaser | ASSUMPTION | outline tập 15 | khớp outline | — | — |

## Ẩn dụ
- Sổ từng xóm = shard; tên xóm = partition key; hỏi cả làng = cross-shard query; mỗi sổ xóm cần bản chép = mỗi shard cần replica: **đúng**.
- Lệch: nguyên nhân phải shard được kể là "sổ dày nên tra chậm" (#6). Chọn xóm làm khoá có ít giá trị — mầm hợp lý cho tập 15 nhưng mâu thuẫn với "cứ thêm shard" (#5).

## Code
- Không có code.

## Hook & tiêu đề
- "Cuốn sổ dày quá" và hook được chứng minh **trong truyện**, nhưng nguyên nhân kỹ thuật cần chỉnh (#6). Không clickbait.

## Nhất quán series
- Năm xóm đúng bản đồ bible §2; ông Lành, bìa "Khoá 2", đội đưa tin khăn màu nhất quán; dân số 5.000 khớp teaser tập 13. Teaser khớp outline tập 15. Không tục ngữ bịa.
- Quan sát (không tính lỗi): kết thúc 93s, vượt khung 70–90s.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII
- [x] Ẩn danh — không áp dụng
- [x] Bảo mật — không áp dụng

## Tổng kết
- Blocker: 0 · Major: 1 (#6 sharding được kể như thuốc chữa "tra chậm vì dữ liệu lớn") · Minor: 2 (#2 thuật ngữ/partitioning, #5 khoá chỉ 5 giá trị vs scale out)

## Re-check (v2) — 2026-10-26

- **Script đã kiểm:** script.vi.md (v2) · VO 330 từ · timeline kết thúc 90s (trước: 93s).
- Phương pháp: mở lại Azure Sharding pattern (S1, WebFetch) và MongoDB "Choose a Shard Key" (S3, WebFetch). Nguyên văn đã kiểm: S1 "A single server might not provide enough computing power for this load, which results in extended response times and timeouts"; "You can scale out the system by adding more shards on extra storage nodes"; "Even with parallelism, the slowest shard determines overall latency". S3 "The cardinality of a shard key determines the maximum number of chunks the balancer can create"; ví dụ `continent` cardinality 7 → "adding more than seven shards would not provide any benefit". **Có thật, đúng ngữ cảnh.**

| Lỗi vòng 1 | Trạng thái | Ghi chú |
|---|---|---|
| #6 sharding như thuốc chữa "sổ dày → tra chậm" (**major**) | resolved | Nhịp 5 nói thẳng "Không phải vì sổ dày — mà vì một mình ông Lành làm việc của cả làng"; nhịp 7 "khi dữ liệu và việc đã quá sức một máy"; nhịp 10 "Mỗi shard chỉ gánh một phần việc". Khớp lý do tải/compute của S1. Không còn dạy "dữ liệu lớn → tra một dòng chậm → shard". |
| #2 thuật ngữ / partitioning (minor) | resolved | VO "sharding — chia mảnh dữ liệu"; "partitioning" chỉ ở on-screen như từ đồng nghĩa. |
| #5 khoá 5 giá trị vs scale out (minor) | resolved | "miễn là khoá còn chia nhỏ được" + on-screen *(khoá phải đủ nhiều giá trị để chia)*; có nguồn S3 (cardinality). Đây cũng là mầm hợp lý cho tập 15. |

### Lỗi mới

| # | Vị trí | Vấn đề | Mức độ | Đề xuất sửa (nguyên văn) |
|---|---|---|---|---|
| N1 | VO nhịp 2, 5 (và visual nhịp 2) | Lệch liên tục với tập 10 và tập 12. (a) Tập 12 v2: người thắng cử, giữ sổ chính bìa "Khoá 2", là **người giữ sổ ở đình**, không phải ông Lành; tập 14 lại nói "vẫn một mình ông Lành ghi và tra" bên cạnh cuốn "Khoá 2". (b) Tập 10 đã lập luật: các bản chép **phục vụ tra**; nói "một người ghi **và tra**" mâu thuẫn, và về kỹ thuật S1 ghi rõ sharding không phù hợp khi "your bottleneck is read volume… Read replicas and caching layers can offload read traffic", nên đúng ra gánh nặng còn lại là **việc ghi** dồn về một sổ chính (S1: "read replicas alone don't resolve the bottleneck because write load is also high"). | minor | Nhịp 2 VO: "Làng Đình Sinh, năm ấy đã có năm nghìn người. Các bản chép đỡ được việc tra, nhưng mọi việc ghi vẫn dồn về một sổ chính, một người giữ." · Nhịp 5 VO: "…Không phải vì sổ dày — mà vì một người phải ghi việc của cả làng." · Visual nhịp 1–2: người giữ sổ đình (sổ "Khoá 2") ngồi sau cuốn sổ; ông Lành (thủ bạ) đứng cạnh — nhịp 6 giữ "Ông Lành tách sổ" (ông là người đề xuất). Nếu muốn giữ ông Lành là người ghi, phải thêm một chi tiết ở đâu đó rằng ông được giao giữ sổ chính sau tập 12. |

**Nhất quán khác:** năm xóm đúng bible §2; teaser dẫn đúng tập 15; outline hàng 14 v2 ("vấn đề là tải, không phải sổ dày") được tuân thủ.

**Verdict:** **passed** — 0 blocker · 0 major · 1 minor mới (N1, nên sửa trước storyboard).

## Re-check (v2.1) — 2026-10-26

- **Script đã kiểm:** script.vi.md (v2.1, theo dòng "v2.1" ở Lịch sử sửa) · VO 334 từ (≤ ~335, sát trần) · timeline kết thúc 90s.
- Phương pháp: tự tải lại S1 (https://learn.microsoft.com/en-us/azure/architecture/patterns/sharding, curl, bóc HTML). Nguyên văn đã kiểm: "This pattern might not be suitable when: … Your bottleneck is read volume, not write volume or storage capacity. Read replicas and caching layers can offload read traffic…"; "Use this pattern when: … The transaction throughput or query concurrency exceeds what a single instance can sustain, and read replicas alone don't resolve the bottleneck because write load is also high"; "A single server might not provide enough computing power for this load…"; "You can scale out the system by adding more shards on extra storage nodes"; "Even with parallelism, the slowest shard determines overall latency". **Có thật, đúng ngữ cảnh.**

| Lỗi re-check v2 | Trạng thái | Ghi chú |
|---|---|---|
| N1 lệch với tập 10/12 về ai giữ sổ chính và "ghi và tra" (minor) | **resolved** | Nhịp 1 VO "Một người ghi", visual: người giữ sổ đình sau cuốn sổ chính, ông Lành đứng cạnh. Nhịp 2 VO "Các bản chép đỡ được việc tra, nhưng mọi việc ghi vẫn dồn về một sổ chính, một người giữ" + on-screen `bản chép: tra · 1 sổ chính: mọi việc ghi` — khớp tập 10 (bản chép để tra), tập 12 (sổ "Khoá 2" của người giữ sổ đình) và đúng S1 (replica gánh đọc; sharding khi tải **ghi** cao). Nhịp 5 VO "…mà vì một người phải ghi việc của cả làng". Không còn "ông Lành ghi và tra" trong VO/on-screen/visual. Nhịp 6 "Ông Lành tách sổ" hợp lý (thủ bạ đề xuất). Teaser nhịp 14 "xóm Chợ đông gấp mười các xóm khác" khớp outline hàng 14 và dẫn đúng tập 15 (hot partition). |

### Ghi chú mới (không chặn)

| # | Vị trí | Vấn đề | Mức độ | Đề xuất |
|---|---|---|---|---|
| N3 | VO + on-screen nhịp 5 | Triệu chứng vẫn là "**tra** một tên phải chờ nửa buổi" trong khi nhịp 2 vừa nói bản chép lo việc tra và nguyên nhân là việc **ghi**. Có thể biện minh (tập 10: ai vừa ghi thì tra ở sổ chính), nhưng người xem dễ hỏi "bản chép đâu?". | nit | "Lúc năm nghìn người: **ghi một dòng** phải chờ nửa buổi." (giữ nguyên số âm tiết). |
| N4 | VO nhịp 3–4 | "ông làm xong trước trưa" / "việc ghi, việc tra" là hồi tưởng thời ông Lành còn giữ sổ duy nhất (tập 9) — đúng lịch sử làng nhưng chủ ngữ "ông" ngay sau "một người giữ" (người giữ sổ đình) hơi mơ hồ. | nit | Có thể để nguyên; storyboard nên cho nhịp 3–4 tông hồi tưởng rõ. |
| N5 | Header "Ý chính" | Còn cụm "việc ghi và tra của cả làng" (không phải VO). | nit | Đổi thành "việc ghi của cả làng" cho đồng bộ. |

**Verdict:** **passed** — 0 blocker · 0 major · 0 minor mở (3 nit tuỳ chọn).

## Re-check (v2.3) — 2026-10-28

- **Script đã kiểm:** script.vi.md (v2.3). `git diff HEAD -- script.vi.md` chỉ có 3 hunk: số phiên bản, nhịp 7 VO "Trong phần mềm" → "Trong hệ thống", dòng lịch sử v2.3. Không đổi on-screen, nhãn, visual hay khẳng định kỹ thuật nào khác.
- **Câu dẫn:** "Trong hệ thống, …" khớp bible §5 (câu dẫn cố định). Đổi cách dẫn, không đổi nghĩa; nhãn FACT [S1][S2] của nhịp 7 vẫn đúng.
- **VO vs script:** so sánh bằng chương trình `assets/audio/vo.vi/vo.json` (15 nhịp) với cột VO của script, bỏ ghi chú *(tiếng mõ)* và dấu `**`. Nhịp 1–14 khớp từng ký tự (14/14). Nhịp 15 (outro) khớp từng ký tự `series/dinh-sinh/outro.vi.txt`: "Follow kênh và ấn thích để không bỏ lỡ video mới!". Tổng VO 81,38s (voice Thanh Bình, gap 0,3s), nằm trong khung ≤ 90s.
- **Nguồn:** tải lại S1–S4 ngày 2026-10-28, tìm đúng nguyên văn. S1 (6/6 câu), S3 (2/2), S4 (1/1) khớp. S2: "Replicate each partition to provide added protection against failure" khớp; định nghĩa Horizontal partitioning khớp nội dung, chỉ khác khoảng trắng trong HTML ("shard ,"). Không có nguồn nào đổi.
- **Bảo mật / PII / ẩn danh / opinion:** không đổi so với bản đã passed (nhịp 13 vẫn gắn OPINION).

**Verdict:** **passed** — 0 blocker · 0 major · 0 minor mở (N3, N5 đã được sửa ở v2.2; N4 là nit tuỳ chọn, giữ nguyên).
