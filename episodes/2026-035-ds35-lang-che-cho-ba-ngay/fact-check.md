# Fact-check — 2026-035-ds35-lang-che-cho-ba-ngay

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-11-01
- **Kết quả:** passed (0 blocker · 0 major · 5 minor — #M1 độ dài nên xử lý trước khi render TTS)

Phương pháp: tự tải lại toàn bộ nguồn, không dùng tóm tắt của researcher.
- S1 RFC 3466, S2 RFC 6707, S3 RFC 9111, S4 RFC 8007: bản `.txt` từ rfc-editor.org (curl), grep nguyên văn. Category: 3466/6707 Informational; 9111 Standards Track, STD 98, Obsoletes 7234; 8007 Standards Track — khớp sources.md.
- S5 (Azure CDN guidance), S6 (Azure Caching guidance), S7 (CloudFront How it works), S8 (CloudFront Invalidation): HTML gốc (curl) → text, grep nguyên văn. S5 metadata: `ai-usage: ai-assisted`, `ms.date 2022-07-25`, `updated_at 2026-08-18` — khớp. S6 `ms.date 2026-03-25` — khớp.
- S9 ITU-T G.114: tải PDF gốc, `pdftotext` → Table A.1 "Optical fibre cable system, digital transmission — 5 µs/km (Note 1)"; Note 1 "This value is provisional and is under study." — khớp.
- S10 Steam (30/12/2015): HTML gốc → "configuration error", "Between 11:50 PST and 13:20 PST store page requests for about 34k users", "a second caching configuration was deployed that incorrectly cached web traffic for authenticated users", "all cached data on edge servers had been purged" — khớp nguyên văn. (Không dùng trong video.)
- Thêm (fact-checker tự tìm, đề xuất ghi làm S11): Microsoft Learn — Azure Front Door, "Cache purging" (https://learn.microsoft.com/en-us/azure/frontdoor/standard-premium/how-to-cache-purge, ms.date 2026-06-24, không gắn `ai-usage`): "Cache purging can take up to 10 minutes to propagate across all Azure Front Door POP locations."

Mọi câu trích trong `research/sources.md` cho S1–S10 đều có trong nguồn gốc, **trừ** một ghi chú diễn giải sai (xem #M3: cách mở rộng chữ CDN).

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Xem một cuốn danh mục… mất ba ngày đường." | Hook, VO + on-screen | ASSUMPTION | — | Hư cấu; được nhịp 2–5 chứng minh ("ba ngày" là đi đường) và nhịp 6 giải | — | — |
| 2 | Vùng có năm làng; làng Chè xa nhất; đi về ~3 ngày | Nhịp 2 | ASSUMPTION | season-2.md | Khớp season-2 (Đình Sinh + 4 làng; làng Chè "xa nhất, đi về ~3 ngày, ASSUMPTION"); câu mốc đúng biến thể bible/season-2 | — | — |
| 3 | Ít buôn: một chuyến mua cả mùa; buôn nhiều: câu nào cũng ba ngày; gộp danh sách vào một lá thư vẫn ba ngày | Nhịp 3–4 | ASSUMPTION | — | Đúng ý kỹ thuật: gộp (batching, ds34) giảm số lượt chứ không rút ngắn một lượt — tách bạch đúng với nhịp 10 | — | — |
| 4 | "Ba ngày ấy không phải để xem hàng. Là để đi đường." | Nhịp 5 | ASSUMPTION | (S9) | Ẩn dụ đúng: thời gian truyền theo quãng đường chiếm phần lớn khi ở xa | — | — |
| 5 | Quầy nhánh giữ sẵn bản sao mẫu hàng, danh mục (ít đổi); giá lúc chốt đơn và trừ kho vẫn hỏi kho chính vì "cần đúng từng lúc" | Nhịp 6 | ASSUMPTION (ánh xạ FACT) | S1 §3 (pre-positioning), S6, S7 | Đúng. Được viết là **lựa chọn** vì cần đúng tuyệt đối, không phải luật của CDN — đúng "Ghi chú sau research" của brief. S6: "don't use the cache as the authoritative store of critical information"; S6 cũng lấy "product and pricing information" làm ví dụ nên cache → script không nói "giá không bao giờ để ở nhánh" là đúng | — | — |
| 6 | Danh mục đổi thì báo nhánh bỏ bản cũ; cái giá: thêm quầy phải giữ, báo có khi chậm, hỏi giá vẫn phải chờ | Nhịp 7 | ASSUMPTION (ánh xạ FACT) | S5 (Deployment, Versioning & TTL), S4 §2.1, S7 | verified. "báo bỏ bản cũ" = purge (S4 "purge - used to instruct the dCDN to delete"); "có khi chậm" = S4 §2.1 "Timing of the execution of CI/T Commands is under the dCDN's control"; "hỏi giá vẫn phải chờ" = S7 "Dynamic requests… go directly to the origin" | — | (tuỳ chọn, xem #M1) cụm "và hỏi giá vẫn phải chờ" lặp ý nhịp 6/11 — có thể chỉ để on-screen |
| 7 | "Trong hệ thống, đây là CDN — mạng phân phối nội dung." On-screen: `CDN · content delivery network · mạng phân phối nội dung` | Nhịp 8 | FACT | S1 §2.4 + §3, S2 §1.1, S5 | verified. **Quyết định cách mở rộng:** giữ "content delivery network". Chính RFC 3466 viết cả hai: §2.4 "the CDN (Content Distribution Network or Content Delivery Network)", §3 "CDN — Content Delivery Network or Content Distribution Network"; RFC 6707 §1.1 "Content Distribution Network (CDN) / Content Delivery Network (CDN)". Hai cách là đồng nghĩa theo chính RFC → không cần hiện cả hai trên màn hình. "Mạng phân phối nội dung" dịch được cho cả hai. Câu dẫn "Trong hệ thống" đúng bible §5; tiếng mõ chỉ ở nhịp này | — | Sửa ghi chú sources.md (xem #M3); nhãn nhịp 8 có thể ghi rõ S1 §2.4/§3 |
| 8 | "Kho chính là origin, nơi giữ bản gốc. Quầy nhánh là edge — máy đặt gần người dùng, giữ bản sao." | Nhịp 9 | FACT | S1 §3 (ORIGIN "master" or "authoritative" copy; SURROGATE), S1 §2.4.2, S2 §2, S5 | verified. S1: ORIGIN "holding the "master" or "authoritative" copy"; §2.4.2 "copies of content near to end users"; S2 "caching of content closer to the edge of a network"; S5 "edge servers that are close to end users". "Kho chính ↔ origin" nhất quán bible §4 (kho lương = source of truth) | — | — |
| 9 | "Tín hiệu đi càng xa càng lâu." | Nhịp 10 VO | FACT | S9 | verified (G.114 Table A.1: thời gian truyền một chiều tính theo µs/km). Không có con số trên màn hình — đúng | — | — |
| 10 | "Gần lại thì mỗi lượt đi về ngắn hơn — latency giảm. Số lượt thì vẫn vậy." On-screen `latency ↓ · mỗi lượt ngắn hơn, số lượt không đổi` | Nhịp 10 | FACT | S5, S7, S9, S1 §2.4 | verified ở mức đơn giản hoá chấp nhận được: S5 "close to end users to minimize latency"; S7 "nearest… in terms of latency". "Số lượt không đổi" đúng từ phía người dùng (CDN không bớt số lượt hỏi–đáp của trình duyệt; bớt số lượt là batching ds34). Phần CDN giữ kết nối sẵn tới origin (S7 "persistent connections") là tối ưu chặng edge→origin, ngoài phạm vi theo brief — không làm câu này thành sai. Khoảng cách không phải nguyên nhân duy nhất (S1 §2.4: congestion) — script không nói "duy nhất" | minor (#M2) | Thuật ngữ `latency` không được giải nghĩa tiếng Việt ở VO lẫn on-screen; glossary: "độ trễ (latency)". On-screen: `latency (độ trễ) ↓` — không cần thêm chữ vào VO |
| 11 | On-screen "gần = đi về nhanh, không hẳn gần nhất trên bản đồ" | Nhịp 10 | FACT | S7, S1 §2.4 | verified. S7 "typically the nearest CloudFront POP in terms of latency"; S1 "Static information about geographic locations and network connectivity is usually not sufficient to do a good job of choosing a replica" | — | — |
| 12 | "Hợp với thứ ít đổi, ai xem cũng như nhau: static content. Thứ đổi từng lúc, hay riêng từng người, thường vẫn về tận origin." | Nhịp 11 | FACT | S5, S6, S7, S3 §5.2.2.7 | verified. S5 "CDNs are typically used to deliver static content…", "any other content that the server doesn't need to modify for each request"; S7 "Dynamic requests, as determined at request time… go directly to the origin"; S3 `private`: "a shared cache MUST NOT store the response (i.e., the response is intended for a single user)". Có chữ "thường" → không tuyệt đối hoá, không nói "CDN vô dụng với dữ liệu động" | — | — |
| 13 | "Bản ở edge có thể cũ: trong hạn dùng — TTL — gốc có đổi, edge vẫn đưa bản cũ." On-screen `TTL = hạn dùng của bản sao` | Nhịp 12 | FACT | S3 §4.2, §5.2.2.1; S5 | verified. S3: "A "fresh" response is one whose age has not yet exceeded its freshness lifetime"; bản fresh được dùng lại mà không cần hỏi gốc; S5 "items aren't removed from the CDN until the time to live expires". RFC 9111 dùng chữ "freshness lifetime", không dùng "TTL" — "TTL" là chữ của tài liệu CDN (S5) và glossary; chấp nhận. Mở câu bằng "có thể cũ" nên không bỏ qua trường hợp revalidate (`no-cache`) | — | — |
| 14 | "Muốn bỏ sớm thì purge, nhưng không xong ngay." On-screen `purge = xoá bản sao — không tức thì` | Nhịp 12 | FACT | S4 §2, §2.1, §4; S5; (đề xuất S11) | verified. S4: "purge - used to instruct the dCDN to delete specific metadata or content"; "Timing… is under the dCDN's control"; trạng thái "pending" → "active" → "complete". S5 "You can also manually purge a CDN endpoint". Lưu ý: RFC 8007 nói về **liên thông giữa hai CDN** (uCDN → dCDN), nên dùng nó cho "purge nói chung không tức thì" là suy rộng; Azure Front Door docs nói thẳng "Cache purging can take up to 10 minutes to propagate across all … POP locations" — nên thêm làm nguồn trực tiếp. Không dẫn RFC 9111 cho purge — đúng | minor (#M4) | Thêm S11 (Azure Front Door — Cache purging) vào sources.md; nhãn nhịp 12 (và nhịp 7) → `[S4][S11]`. Không đưa con số "10 phút" lên video (con số của một nhà cung cấp) |
| 15 | "Khác với làng ở chỗ: quầy nhánh thật thường không chép sẵn mọi thứ. Người đầu tiên hỏi thì nhánh mới về kho lấy, rồi giữ lại cho người sau." | Nhịp 13 | FACT | S1 §3, S2 §1.1, S3 §4.1, S7 | verified. S1 DISTRIBUTION: "either in anticipation of a SURROGATE receiving a REQUEST (pre-positioning) or in response to a SURROGATE receiving a REQUEST (fetching on demand)"; S2 "Typically, Surrogates will cache requested content…" và định nghĩa "Dynamic content acquisition"; S3 §4.1 "Typically, the request is forwarded to the origin server"; S7 "adds the object to the cache for the next time someone requests it". Chữ "thường" có nguồn (S2 "Typically"). Nhịp "Khác với làng" có nguồn A — đạt season-2 §2.1 | — | — |
| 16 | "Thứ ít đổi thì nên đến gần người cần. Thứ cần đúng từng lúc thì vẫn phải hỏi tận kho." | Nhịp 14 | OPINION (câu kết series) | S6 | Đúng về kỹ thuật (S6: không dùng cache làm nơi giữ thông tin quan trọng có thẩm quyền). Đổi từ "đổi từng lúc" (outline) sang "cần đúng từng lúc" là tốt hơn: không ngụ ý mọi dữ liệu hay đổi đều cấm cache | minor (#M5) | Cập nhật outline-s2.md hàng 35 cột câu kết theo bản script để hai nơi khớp nhau (việc của người giữ outline) |
| 17 | "Nhưng rồi… khách các làng đổ về thị trấn, mỗi phường tự kiểm thẻ bài một kiểu." · "Tập sau: Mỗi phường một cái cổng" | Nhịp 15 | ASSUMPTION | outline-s2 hàng 35–36 | Khớp teaser hàng 35 và tên tập 36 | — | — |
| 18 | Outro "Follow kênh và ấn thích để không bỏ lỡ video mới!" | outro | — | bible §5, outro.vi.txt | Nguyên văn đúng; không phải phát biểu kỹ thuật | — | Đảm bảo không đọc hai lần nếu `render.py` tự thêm |
| 19 | Độ dài VO | Toàn script | — | bible §6 | Lệnh bible §6 chạy nguyên văn (locale mặc định) → **345** (ds25 cùng lệnh: 332, chạy ~92s). Đếm sạch (bỏ `**`, `—`, `…`, dấu câu, "(tiếng mõ)"): ds35 **319** từ vs ds25 **307** → nhiều hơn ~12 từ (~4%) → ước ~95–96s theo nhịp đo của ds25 (kể cả outro), vượt trần 90s của bible §6. Header script ghi "~85–90s" là lạc quan so với số đo thực tế của ds25. Ngoài ra nhiều thuật ngữ đọc thành nhiều âm tiết (CDN, TTL ~3 âm mỗi chữ) | minor (#M1) — nên xử lý trước khi render TTS | Cắt ~12–15 từ, ví dụ: (a) nhịp 7 bỏ "và hỏi giá vẫn phải chờ" khỏi VO, giữ trên on-screen (−6; ý đã có ở nhịp 6 và 11); (b) nhịp 6 "Còn giá lúc chốt đơn và trừ kho vẫn hỏi kho chính: cần đúng từng lúc." (−3); (c) nhịp 4 bỏ "Hỏi tấm lụa, lại ba ngày." (−6) hoặc nhịp 2 "Muốn xem mẫu hàng, danh mục, phải về tận Đình Sinh" → "Xem hàng, phải về tận Đình Sinh" (−4). Không cắt các chữ "thường", "không xong ngay", "số lượt thì vẫn vậy", "người đầu tiên hỏi" — đó là chỗ giữ độ chính xác. Đọc thử bấm giờ sau khi cắt |

## Kiểm từng ⚠ (outline-s2, tập 35) — season-2 §2.4

| ⚠ | Kết quả | Chỗ trong script |
|---|---|---|
| CDN không làm dữ liệu động "gần" hơn nếu vẫn phải về origin | Đạt | Nhịp 6 (giá chốt đơn, trừ kho về kho chính), nhịp 7 visual + VO "hỏi giá vẫn phải chờ", nhịp 11 "thường vẫn về tận origin" (S7, S3) |
| …nhưng cũng không "vô dụng" với dữ liệu động | Đạt | Không có câu nào nói "vô dụng" hay "chỉ dùng cho nội dung tĩnh"; dùng "hợp với" và "thường". Không giải thích phần tăng tốc chặng edge→origin — đúng phạm vi brief |
| Gần lại rút ngắn mỗi lượt, không giảm số lượt | Đạt | Nhịp 10 VO + on-screen; nhịp 4 dựng đối chiếu với batching ds34 |
| Purge không tức thì | Đạt | Nhịp 12 VO "không xong ngay" + on-screen "không tức thì"; nhịp 7 "báo có khi chậm" (S4; đề xuất thêm S11, #M4) |

## Tiêu chuẩn mùa 2 (season-2 §2)

- **Mỗi giải pháp ≥ 1 nguồn hạng A đã mở:** quầy nhánh/CDN → S1, S2 (RFC); báo bỏ bản cũ/purge → S4 (RFC 8007) (+ S11 đề xuất); hạn dùng/bản cũ → S3 (RFC 9111); "giá chốt đơn hỏi kho chính" → S6, S7, S3. Đạt.
- **Nhịp "Khác với làng" có nguồn:** S1 §3, S2 §1.1, S3 §4.1, S7. Đạt.
- **Từng ⚠ đã kiểm:** xem bảng trên. Đạt.
- **Caption giữ ≥ 1 link hạng A:** việc của publisher-prep; đồng ý đề xuất RFC 3466 hoặc RFC 9111 (trung lập, không quảng cáo nhà cung cấp).

## S5 (`ai-usage: ai-assisted`) — quyết định
Chấp nhận S5 ở hạng A **bổ trợ**: là tài liệu chính thức đã xuất bản của Microsoft, câu trích tồn tại nguyên văn. Không có khẳng định nào trong video chỉ dựa vào S5: nhịp 8–9 có S1/S2; nhịp 10 có S7/S9; nhịp 11 có S7/S3/S6; nhịp 12 có S3 (TTL) và S4 (purge). Nếu publisher-prep cần một link hạng A cho caption, không chọn S5.

## Không dạy lại ds16–18 / không tuyệt đối hoá
- Bà Hai và bảng giá cũ chỉ xuất hiện bằng hình (nhịp 6, 12), không có lời. Nhịp 12 nhắc TTL trong một câu (đã dạy ở ds17) nhưng điểm mới là ngữ cảnh **nhiều bản sao ở nhiều nơi** + purge không tức thì; không giảng lại write-through / invalidate-on-write / stampede. Nhịp 13 (lấy khi có người hỏi) gần với cache miss của ds16 nhưng được đặt đúng chỗ: so sánh pre-positioning vs fetch on demand của CDN. Đạt.
- Không ngụ ý purge tức thì (nhịp 12 nói ngược lại). Không ngụ ý dữ liệu động không bao giờ cache được (nhịp 11 "thường"; nhịp 6 nói "cần đúng từng lúc", không nói "giá không được cache"). Đạt.
- Không có tên nhà cung cấp, không có con số tăng tốc / mili-giây trên màn hình. Đạt.

## Ẩn dụ & nhất quán series
- "Quầy nhánh ↔ CDN/edge cache" khớp bảng ẩn dụ season-2. Bảng đó ghi quầy nhánh giữ "bản sao bảng giá, mẫu hàng"; script giữ giá **lúc chốt đơn** ở kho chính — không mâu thuẫn (giá để xem có thể có ở nhánh, giá chốt đơn hỏi gốc), chỉ cần storyboard đừng vẽ nhánh "không có bảng giá nào".
- "Kho chính / kho lương ↔ origin / source of truth" khớp bible §4. Nhân vật: bà Chè (nón lá, gùi lục), chị Lái (khăn mỏ quạ xanh), Cam (trưởng trạm thư, khăn đỏ) khớp season-2; không ai xuất hiện cùng đội đưa tin.
- Không dùng "dấu", "mã tóm tắt", "số hiệu". Đạt.

## Code
- Không có code trên màn hình; `research/code/` trống — không có gì để chạy. Không có phiên bản phần mềm liên quan.

## Hook & tiêu đề
- Được nội dung chứng minh: có. "Ba ngày" là con số hư cấu được giải thích ngay (đi đường, không phải xem hàng); không clickbait.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII
- [x] Checklist ẩn danh — không áp dụng (không có EXPERIENCE)
- [x] Checklist bảo mật — không áp dụng (pillar SYS). Ví dụ Steam S10 (lộ trang của người dùng qua cache) **không** dùng trong video; nếu publisher-prep đưa vào mô tả: số "about 34k users", 25/12/2015 11:50–13:20 PST, "configuration error" đã được fact-checker đối chiếu nguyên văn; nói "do cấu hình cache sai", không nêu tên đối tác cache, không suy đoán thêm.

## Danh sách lỗi

| ID | Mức độ | Nhịp | Vấn đề | Đề xuất |
|---|---|---|---|---|
| M1 | minor (xử lý trước TTS) | toàn script | Lệnh bible §6 = 345 (ds25: 332 ≈ 92s); đếm sạch 319 vs 307 → ước ~95–96s, vượt 90s | Cắt ~12–15 từ theo gợi ý ở hàng #19; đọc thử bấm giờ; sửa ước lượng ở header |
| M2 | minor | 10 | `latency` không được giải nghĩa tiếng Việt (CLAUDE.md luật 5; glossary "độ trễ (latency)") | On-screen `latency (độ trễ) ↓` |
| M3 | minor | sources.md / 8 | Ghi chú sources.md và "Ghi chú cho fact-checker" nói RFC 3466/6707 viết "content distribution network" — thực ra cả hai RFC ghi **cả hai** cách mở rộng là đồng nghĩa (RFC 3466 §2.4, §3; RFC 6707 §1.1) | Sửa ghi chú; giữ on-screen "content delivery network"; nhãn nhịp 8 dẫn S1 §2.4/§3 |
| M4 | minor | 7, 12 | "Purge không xong ngay" chỉ dựa RFC 8007 — đặc tả cho liên thông giữa hai CDN, suy rộng ra purge nói chung | Thêm S11: Microsoft Learn — Azure Front Door "Cache purging" (https://learn.microsoft.com/en-us/azure/frontdoor/standard-premium/how-to-cache-purge, truy cập 2026-11-01): "Cache purging can take up to 10 minutes to propagate across all Azure Front Door POP locations." Không đưa con số lên video |
| M5 | minor | 14 / outline | Câu kết script ("cần đúng từng lúc") khác outline-s2 hàng 35 ("đổi từng lúc") | Giữ bản script; cập nhật outline-s2 hàng 35 cho khớp |

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 5
- Verdict: **passed**. Khuyến nghị scriptwriter xử lý M1 (độ dài) và M2 trước khi render TTS; M3–M5 là sửa tài liệu nguồn/outline.

## Re-check (v2) — 2026-11-01

- **Script đã kiểm:** script.vi.md (v2). Lệnh bible §6 chạy lại nguyên văn → **326** (header script ghi 328 "tính toán" — lệch 2, chỉ là số ghi chú; nên ghi số đo 326). Đếm sạch **302** (ds25: 307 ≈ 92s kể cả outro) → ước ~90s kể cả outro. Timeline kết thúc nhịp 15 ở 87s, outro ~87–90s. Vẫn cần đọc thử bấm giờ.
- S11 (Azure Front Door "Cache purging"): fact-checker đã tải HTML gốc ngày 2026-11-01 (vòng 1) — câu "Cache purging can take up to 10 minutes to propagate across all Azure Front Door POP locations." có nguyên văn; coordinator cũng xác nhận độc lập. Không gắn `ai-usage`.

| Lỗi vòng 1 | Trạng thái | Ghi chú |
|---|---|---|
| M1 độ dài (minor) | resolved | 345 → 326 (≤ 330 của bible §6; dưới ds25 332). |
| M2 `latency` chưa giải nghĩa (minor) | resolved | On-screen nhịp 10: `latency (độ trễ) ↓`. |
| M3 ghi chú cách mở rộng CDN (minor) | resolved | sources.md và ghi chú script ghi cả hai cách là đồng nghĩa theo RFC 3466 §2.4/§3, RFC 6707 §1.1; nhãn nhịp 8 `[S1 §2.4/§3]`. On-screen giữ "content delivery network". |
| M4 purge chỉ dựa RFC 8007 (minor) | resolved | S11 thêm vào sources.md; nhãn nhịp 12 `[S4][S11]`, nhịp 7 "ánh xạ FACT [S4][S11]"; không có con số trên video. |
| M5 câu kết lệch outline (minor) | resolved | outline-s2 hàng 35 nay ghi đúng câu kết của script. |

**Kiểm các chỗ cắt (mất sắc thái?):**
- Nhịp 2 "Xem danh mục, phải về tận Đình Sinh" — không mất ý: "mẫu hàng" vẫn có ở nhịp 6 (bản sao mẫu hàng, danh mục). Không sao.
- Nhịp 4 bỏ "Hỏi tấm lụa, lại ba ngày." — nhịp tăng dần ngắn hơn nhưng ý "mỗi câu một chuyến ba ngày" vẫn có ("hỏi mẫu bát, ba ngày" + on-screen "câu nào cũng ba ngày"); đối chiếu batching (gộp thư vẫn ba ngày) giữ nguyên → ⚠ "không giảm số lượt / mỗi lượt ngắn hơn" không bị ảnh hưởng.
- Nhịp 6 "Còn giá lúc chốt đơn và trừ kho vẫn hỏi kho chính: cần đúng từng lúc." — vẫn là lựa chọn vì cần đúng tuyệt đối, không thành "giá không bao giờ cache". Không sao.
- Nhịp 7 bỏ "và hỏi giá vẫn phải chờ" khỏi VO — ý vẫn có ở on-screen + visual (khách ngồi chờ) và ở VO nhịp 6 (giá chốt đơn hỏi kho chính) và nhịp 11 ("thường vẫn về tận origin"). ⚠ "dữ liệu động không 'gần' hơn" vẫn đạt. Cái giá vẫn đủ (thêm quầy phải giữ, báo có khi chậm).
- Các cụm giữ độ chính xác ("thường", "số lượt thì vẫn vậy", "không xong ngay", "người đầu tiên hỏi") còn nguyên. Nhịp 8–15 không đổi lời.

### Lỗi mới
| # | Vị trí | Vấn đề | Mức độ | Đề xuất |
|---|---|---|---|---|
| N1 | header script | Ghi 328 (tính toán) thay vì số đo 326 | minor | Sửa header thành 326 (đo bằng lệnh bible §6, 2026-11-01). |

**Verdict:** **passed** — 0 blocker · 0 major · 1 minor mới (N1, không chặn).
