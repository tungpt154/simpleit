# Fact-check — 2026-053-ds53-luat-moi-ban-cung-mot-sang

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-11-01
- **Ghi chú 2026-11-03:** script đổi theo concept xóm (nhịp 1, 2, 3, 11 đổi VO) — cần fact-check lại; kết quả dưới là của v1.
- **Cập nhật 2026-11-10:** đã kiểm lại script v1.2 ở "Vòng 3" cuối file — **passed** (0 blocker · 0 major · 5 minor). Vòng 1–2 giữ nguyên làm lịch sử.
- **Kết quả:** **passed** (0 blocker · 0 major · 8 minor)

## Phương pháp

Mình tự mở lại nguồn, không dựa vào tóm tắt của researcher. Tải HTML bằng `curl` vào `/tmp/fc53/` (ngoài repo), bỏ thẻ HTML, rồi tìm từng câu trích bằng chuỗi nguyên văn (không phân biệt hoa thường).

| Nguồn | Kết quả đối chiếu |
|---|---|
| S1 (Cloud Deploy) | Có nguyên văn: "progressive rollout … splits traffic between an already-deployed version and a new version, rolling it out to a subset of users before rolling out fully", "partially release your application", "canary-25", "to help determine when to advance". |
| S2 (K8s Managing Workloads) | Có nguyên văn "deploy a canary of a new application release … so that the new release can receive live production traffic before fully rolling it out". |
| S3 (K8s tutorial) | Có: "safely test a new application version with a small portion of production traffic", "real production traffic", "Roll back quickly if issues are detected". |
| S4 (Argo concepts) | Có: "exposes a subset of users to the new version", "Not all applications can have different versions running in parallel … showstopper". Bảng: "Works with shared/locked resources: Yes / No / No", "Failure Blast Radius: Massive / Low / Low". **Xem F2:** bảng này nói canary *không chạy được* khi có tài nguyên dùng chung/khoá, nên không hỗ trợ câu "canary và control dùng chung dữ liệu". |
| S5 (Argo canary) | Có nguyên văn "Since there is no agreed upon standard for a canary deployment". |
| S6 (Argo analysis) | Có: "start a baseline and canary deployment in parallel, and compare the metrics … for an equal comparison". |
| S7 (Flagger) | Có "promoted or aborted", "interval * (maxWeight / stepWeight)", "Layer 7 traffic management". Câu "stops the analysis and rolls back the canary" **không nằm** trên trang `usage/deployment-strategies`. Nó nằm ở `usage/how-it-works` và trong `llms-full.txt` (xem F7). Lời "CNCF graduated" không thấy trong trang. |
| S8 (AWS CI/CD whitepaper) | Có: "called canary release … very small percentage of servers", "elevated rate of errors … rolled back", "replaces all the code in one deployment action". Trang tự ghi là tài liệu lịch sử. |
| S9 (AWS WA OPS06-BP03) | Có: "limit the scope of impact from any defects", "all customers are impacted simultaneously", "all of production all at once". |
| S10 (Azure WAF) | Có: "minimize the potential blast radius … progressive exposure", "Canary deployments are a common example of progressive exposure … successively larger groups", "Deployments must pass health checks before each phase", "hours and days rather than minutes", "can be complex" (rollback có dữ liệu/schema). `ms.date` 2026-02-11 khớp. |
| S12 (SRE Workbook ch.16) | Có nguyên văn mọi câu researcher trích: định nghĩa canary/control; "If a release deploys instantly everywhere…"; "compare it against the other segment (the control)"; "too far from the control error rate … pause and roll back"; ví dụ 5%/20%/"1% overall error rate" và "Because monitoring likely looks at the system as a whole"; "sizeable and last long enough to be representative"; "handful of queries"; "Performance defects typically manifest only under heavy load, so deploying at an off-peak time…"; "No single testing methodology is a panacea"; "may share backends, frontends, networks, data stores"; "bad behavior of the canary deployment can also negatively impact the control"; "Before/After Evaluation Is Risky … time is one of the biggest sources of change". |
| S13 (SRE Book ch.8) | Có "A typical canary deployment involves starting a few jobs in our production environment…". Chỉ bổ trợ, script không dựa vào. |
| S11 (NIST SP 800-204C) | Không mở lại (script không dùng; researcher đã ghi "không dùng"). |

- **Độ dài:** chạy đúng lệnh bible §6 trong thư mục tập: `awk -F'|' '/^\| [0-9]/{print $4}' script.vi.md | wc -w` → **314** (locale mặc định của máy, `LC_CTYPE=UTF-8`), khớp header, dưới trần ≤ 330. Với `LC_ALL=C` cùng lệnh ra 306 và Python `split()` ra 306. Con số chính thức theo season-2 §2 #4 là kết quả locale mặc định (314). Xem F6.
- **Liên tục:** đối chiếu bảng kịch bản của ds52 (nhịp 2, 14), ds54 (nhịp 1, 2, 12, 13), ds29 (nhịp 5, 8) và outline hàng 52–54, 56.
- **Dân số:** [bỏ 2026-11-03: concept xóm không dùng mốc dân số].

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Một sáng, năm chợ cùng đổi quả cân. Chiều đến, cả năm xóm đã bán sai." (đổi 2026-11-03; trước: "cả vùng") | Hook (nhịp 1) | ASSUMPTION | — | Nối đúng hình teaser ds52 nhịp 14 (năm chợ, quả cân mới giống hệt, người đưa tin mang tờ lệnh). Nhịp 3 chứng minh hook. Không hứa điều không có. | — | — |
| 2 | [2026-11-03: bỏ câu mốc dân số và cartouche "17.500 người"; VO mới: "Sáng ấy, sau khi nghe các trưởng xóm, cụ Bá ban quả cân mới cho chợ cả năm xóm."] | Nhịp 2 | ASSUMPTION | season-2 §1, §3 | Năm chợ = xóm Chợ + xóm Gốm, Chè, Chài, Lụa khớp bảng thế giới mùa 2. Cần fact-check lại. | — | — |
| 3 | "Quả cân mới đúc lệch một chút… bà Hai nhẩm tính mới thấy. Cả vùng đã bán sai một ngày." | Nhịp 3 | ASSUMPTION | S9, S12 (ý "all at once") | Hình hư cấu của việc ban cho tất cả cùng lúc. S9 anti-pattern "all of production all at once … all customers are impacted simultaneously"; S12 "any defects will deploy in the same way". Không có số độ lệch. | — | — |
| 4 | "Lần sau, cụ Bá bảo: thử ở một quầy nhỏ trước. Thầy Phúc bắt mạch quầy ấy, so riêng với quầy dùng cân cũ cùng buổi." · on-screen "bắt mạch (ds29): so riêng, cùng buổi" | Nhịp 4 | ASSUMPTION | S12 (B), S6 (A) | "Cùng buổi" = đối chứng song song, đúng S6 ("in parallel … equal comparison") và S12 (before/after kém tin cậy vì thời gian là nguồn nhiễu). Bắt mạch = metrics (ds29, thầy Phúc) đúng quy ước. Không có chữ "bảng" cho cache trong lời đọc. | — | — |
| 5 | "Lần này cân lại lệch. Quầy thử tụt khỏi quầy cũ, cụ Bá thu về, bốn chợ kia vẫn bán đúng. Ổn thì mở thêm quầy, lệch thì thu về." | Nhịp 5 | ASSUMPTION | S12, S1, S8, S10 | Hình của "metric canary lệch xa control thì dừng/thu về" (S12). "Ổn → mở dần" (S1, S10). Không nói thu về tức thì hay không tốn công. Có hai chỗ về liên tục truyện (F4). | minor (F4) | Xem F4 |
| 6 | "Giá: chậm hơn, và phải có cách đo để so." · on-screen "Giá: chậm hơn · phải có cách đo" | Nhịp 5, 9 | FACT | S7, S10, S12 | **partially → chấp nhận (suy luận hợp lý).** "Phải có cách đo": S12 "An evaluation process", S10 "health checks before each phase", S7 — verified. "Chậm hơn": không có câu nguyên văn. Suy từ S7 (thời gian tối thiểu = interval × số bước), S10 ("bake times … hours and days"), S12 ("If you release daily, you can't let your canary last for a week"). **Nhưng** S12 phần kết cũng viết canarying có thể "improve development velocity" về lâu dài. Nên "chậm hơn" đúng cho *mỗi lần phát hành* so với đẩy một lượt, không đúng tuyệt đối. | minor (F1) | Xem F1 |
| 7 | "Trong hệ thống, đây là canary release, phát hành thử: bản mới đến một phần nhỏ người dùng thật trước, phần còn lại vẫn dùng bản cũ." · on-screen "CANARY RELEASE · phát hành thử · …" | Nhịp 6 | FACT | S1, S2, S3, S4, S5, S8, S12 | **verified.** S1 ("subset of users … before rolling out fully"), S4 ("subset of users to the new version while serving the rest to the old version"), S8, S12 (định nghĩa). "Người dùng thật" = lưu lượng sản xuất thật (S2 "live production traffic", S3 "real production traffic"); S10 có nói nhóm đầu có thể là người dùng nội bộ, vẫn là lưu lượng thật. Có câu dẫn "Trong hệ thống" và tiếng mõ đúng chỗ. Không nêu tên công cụ. | — | — |
| 8 | "Số đo của phần thử được so riêng với phần còn lại, gọi là control." · `canary ⇄ control` | Nhịp 7 | FACT | S12 (B), S6 (A) | **verified.** S12 "the remainder of the service is 'the control'", "compare it against the other segment (the control)". Phía A: S6 ("baseline and canary … equal comparison"). Chữ "control" được dùng làm thuật ngữ của S12; nguồn A dùng "baseline" (cùng ý, không mâu thuẫn). | — | — |
| 9 | "Ổn thì mở rộng dần, gọi là progressive rollout. Lệch thì thu về, gọi là rollback." | Nhịp 7 | FACT | S1, S4, S5, S8, S10, S12 | **verified.** "progressive rollout" nguyên văn ở S1. "Lệch thì dừng/thu về": S8, S12, S5 (analysis fail → rollout aborted), S3. Rollback chỉ định nghĩa là quay về bản cũ, không hứa nhanh hay dễ (S10 nói có dữ liệu/schema thì "can be complex"; để ds54–55). | — | — |
| 10 | "số chung loãng" (ô "số chung… loãng" trong hình, bảng đếm chung chỉ liếc rồi lắc đầu) | Nhịp 4, 7 (visual) | FACT | S12 | **verified.** Ví dụ S12: canary 5% lỗi 20% → số chung 1%, "might be indistinguishable from other sources of errors", nên phải "break down metrics by population". Chỉ dùng ý, không dùng số. | — | — |
| 11 | "Nhờ vậy, lỗi chỉ chạm một phạm vi nhỏ, gọi là blast radius." · on-screen "blast radius · lỗi chỉ chạm một phần nhỏ" | Nhịp 8 | FACT | S9, S10, S12 | **partially (diễn đạt).** "Blast radius" nguyên văn ở S10 ("minimize the potential blast radius … progressive exposure"); S9 "limit the scope of impact". Ý đúng. Nhưng (a) "chỉ" nghe tuyệt đối trong khi S12 nói cách ly không hoàn hảo, bản thử hỏng "can also negatively impact the control"; (b) "một phạm vi nhỏ, gọi là blast radius" dễ đọc thành blast radius = phạm vi nhỏ, còn blast radius là phạm vi ảnh hưởng của lỗi, canary làm nó nhỏ đi. | minor (F3) | Xem F3 |
| 12 | "Nhưng đó vẫn là người dùng thật, nên vài người vẫn chịu lỗi." | Nhịp 8 | FACT | S1, S2, S3, S12 | **verified.** S12: "serve 20% errors for 5% of traffic". Canary giảm, không loại bỏ ảnh hưởng. Câu này làm tốt việc tránh tuyệt đối hoá (bible §7.4). | — | — |
| 13 | "Cái giá: … phải có hệ thống đo, và phần thử phải đủ lớn, đủ lâu mới có tín hiệu." | Nhịp 9 | FACT | S12 (B), S7, S10 | **verified.** S12: "sizeable and last long enough to be representative", "Terminating a canary deployment after receiving just a handful of queries doesn't provide a useful signal". "Hệ thống đo": S12 "An evaluation process", S10, S7. Phần "đủ lớn" chỉ có S12 (B), chấp nhận vì là khuyến nghị thực hành (docs/07: B dùng cho best practice). | — | — |
| 14 | "Canary cũng chưa chắc bắt được mọi lỗi." · on-screen "⚠ chưa chắc bắt mọi lỗi" · hình bóng "lỗi chỉ lộ khi đông khách" lọt qua | Nhịp 9 | FACT | S12 | **verified**, có hedge "chưa chắc". S12: "Performance defects typically manifest only under heavy load, so deploying at an off-peak time likely wouldn't trigger performance-related defects"; "No single testing methodology is a panacea". Hình hơi nói rộng hơn S12 (F5). | minor (F5) | Xem F5 |
| 15 | "Khác với làng ở chỗ: quầy thử và quầy cũ trong hệ thống có thể dùng chung dữ liệu…" | Nhịp 10 | FACT | S12 (B) | **verified (chỉ B), chấp nhận.** S12: "the canary population and the control may share backends, frontends, networks, data stores, and other infrastructure". Đây là khẳng định kiến trúc/thực hành, không phải số liệu/CVE, nên B dùng được. Mệnh đề dùng "có thể", không tuyệt đối. Lời đọc không nói hệ quả "kéo theo phần còn lại" (an toàn hơn). Nhãn nguồn trong script chưa đúng (F2). | minor (F2) | Xem F2 |
| 16 | "…và có hệ không chạy nổi hai bản cùng lúc." | Nhịp 10 | FACT | S4 (A) | **verified.** S4: "Not all applications can have different versions running in parallel at the same time … This can be a showstopper for adopting canary deployments". | — | — |
| 17 | "Luật mới thì thử ở một quầy trước, đừng thử ở cả năm xóm." (đổi 2026-11-03; trước: "cả vùng") | Nhịp 11 | OPINION | — | Đúng nguyên văn outline hàng 53; là lời khuyên, đúng về kỹ thuật, không tuyệt đối hoá (nhịp 10 đã nói có hệ không làm được canary). | — | — |
| 18 | "Nhưng rồi… lúc thu lại mới biết quả cân cũ đã cất kho, mất nửa ngày mới lấy ra." · "Tập sau: Không quay lại được" | Nhịp 12 | ASSUMPTION | outline hàng 53/54 | Khớp nguyên văn cột "Mầm tập sau" hàng 53 và tên tập hàng 54. Là truyện; ⚠ về dữ liệu/schema của ds54 để ds54 kiểm. Có chỗ chồng lên nhịp 5 (F4). | minor (F4) | Xem F4 |
| 19 | Outro "Follow kênh và ấn thích để không bỏ lỡ video mới!" | Đuôi tập | — | outro.vi.txt | Đúng bible §5, không tính vào số âm tiết. | — | — |

## Danh sách lỗi và đề xuất sửa

| # | Mức độ | Nhịp | Vấn đề | Đề xuất sửa (scriptwriter quyết câu chữ) |
|---|---|---|---|---|
| F1 | minor | 5, 9 | "Phát hành chậm hơn" là suy luận, không có câu nguyên văn. S12 còn viết canarying có thể cải thiện tốc độ phát hành về lâu dài, nên đọc không kèm giới hạn có thể thành sai. Ghi chú của researcher đã nêu đây là điểm "fact-checker quyết". **Quyết định: chấp nhận** vì outline bắt buộc nói cái giá, và đúng khi so một lần phát hành với một lượt đẩy tất cả. | Giữ được. Nếu sửa: "mỗi lần phát hành mất thêm thời gian" thay cho "phát hành chậm hơn". Ghi chú script nhãn rõ "suy luận từ S7/S10/S12" và thêm S12 ("Choosing a Canary Population and Duration") làm nguồn trực tiếp cho thời gian canary đánh đổi với tốc độ phát hành. |
| F2 | minor | 10 (nhãn nguồn) + ghi chú | Nhãn `[S12 (B)][S4 (A)]` và ghi chú "S4 hỗ trợ gián tiếp vế dùng chung dữ liệu" **sai**. Bảng S4 "Works with shared/locked resources: No" nghĩa là canary *không chạy được* khi tài nguyên dùng chung bị khoá, tức là một giới hạn khác, không phải bằng chứng canary/control dùng chung kho. Vế "dùng chung dữ liệu" chỉ có S12 (B). Vế "không chạy nổi hai bản cùng lúc" mới có S4 (A). Lời đọc vẫn đúng. | Sửa nhãn: vế 1 `[S12 (B)]`, vế 2 `[S4 (A)]`; bỏ câu "S4 gián tiếp". Tuỳ chọn thêm 3–4 âm tiết cho nghĩa của vế 1, ví dụ "nên không cách ly tuyệt đối" (S12: "imperfect isolation"). Còn dư chỗ: 314 + vài âm tiết < 330. |
| F3 | minor | 8 | "Lỗi **chỉ** chạm một phạm vi nhỏ, gọi là blast radius": (a) "chỉ" nghe tuyệt đối, trong khi nhịp 10 và S12 cho thấy cách ly không hoàn hảo; (b) "gọi là" gắn nhãn sai chỗ (blast radius là phạm vi ảnh hưởng của lỗi, không phải phạm vi nhỏ). On-screen "lỗi chỉ chạm một phần nhỏ" cùng ý. | Ví dụ: "Nhờ vậy, lỗi chạm ít người hơn: phạm vi ảnh hưởng của lỗi, gọi là blast radius, được giữ nhỏ." On-screen: "blast radius · lỗi chạm phần nhỏ hơn". |
| F4 | minor | 5, 12 | (a) Nhịp 5 cho thấy việc thu về hoàn tất ("quầy thử đổi lại cân cũ") nhưng nhịp 12 mở lại cảnh thu về với chi tiết cân cũ cất kho, nên người xem thấy cùng một sự kiện kể hai lần với kết quả khác nhau. (b) Nhịp 1–3 là "năm chợ", nhịp 4 là "một quầy nhỏ" (trong một chợ), nhịp 5 nói "bốn chợ kia vẫn bán đúng" — lệch cấp độ chợ/quầy; control ở nhịp 4 là "quầy dùng cân cũ" chứ không phải bốn chợ. | (a) Visual nhịp 5 dừng ở "cụ Bá ra lệnh thu về", Cam mang lệnh đi, không vẽ việc đổi lại cân; để nhịp 12 mở phần thu lại. (b) Đổi VO/visual nhịp 5 thành "các quầy khác vẫn bán đúng" hoặc nói rõ quầy thử nằm ở một chợ. |
| F5 | minor | 9 (visual) | Bóng "lỗi chỉ lộ khi đông khách" lọt qua dãy thử có thể bị hiểu canary không bao giờ bắt được lỗi tải nặng. S12 nói rõ điều kiện: *canary chạy ngoài giờ cao điểm* thì không kích hoạt lỗi hiệu năng. | Ghi chú storyboard: bóng lọt qua phải đi kèm cảnh "thử lúc vắng khách" (hoặc đồng hồ ở giờ vắng), không vẽ như quy luật. |
| F6 | minor | Header + storyboard | (a) Header ghi 314 nhưng chưa ghi locale; `LC_ALL=C` ra 306. Quy định season-2 là locale mặc định nên 314 là con số đúng, chỉ nên ghi "locale mặc định, đã được fact-checker chạy lại". (b) Ước lượng ~86s + outro ~3s ≈ 89s, sát trần 90s của brief/bible. Cột thời điểm đang chia thiếu: nhịp 5 có 40 âm tiết trong cửa 9s (≈ 267 âm tiết/phút, nhanh hơn 220–250). | (a) Ghi "314 (locale mặc định, fact-checker chạy lại 2026-11-01)". (b) QA bấm giờ bằng Thanh Bình; nếu tổng > 90s thì cắt lặp "Giá: chậm hơn · phải có cách đo" (có ở nhịp 5 lẫn nhịp 9) trước khi cắt phần khác. Cột thời điểm nên chia lại theo số âm tiết thật. |
| F7 | minor | `research/sources.md` (không ảnh hưởng lời đọc) | (a) S7: câu "stops the analysis and rolls back the canary" thuộc `usage/how-it-works`, không phải `usage/deployment-strategies` (URL đang ghi). (b) "CNCF graduated project" không thấy trong trang đã đọc, không có nguồn. (c) S8 tự ghi "historical reference only", S11 không được script dùng. (d) Ghi chú "S4 gián tiếp" xem F2. | Researcher: sửa URL/ghi chú S7; bỏ cụm "CNCF graduated" hoặc gắn nguồn; đánh dấu S11 "không dùng"; không dùng S8 làm nguồn duy nhất cho câu nào. |
| F8 | minor | 9, 10 (on-screen) + publish | (a) Ký tự `⚠`, `✗`, `⇄` trong chữ trên màn hình có thể không có trong Alfa Slab One/Noto Serif và không hợp phong cách Đông Hồ; `⚠` là ký hiệu của dàn ý nội bộ. (b) season-2 §2.2: caption phải giữ ít nhất một link hạng A. | (a) Storyboard/@designer: dùng chữ hoặc hình khắc thay cho ký hiệu. (b) Publisher-prep: link A gợi ý S3 (Kubernetes tutorial canary) hoặc S10 (blast radius), cộng S12 (B) ở mô tả YouTube. |

## Quyết các điểm researcher để lại

1. **Hạng nguồn của S1–S10: chấp nhận là hạng A**, theo đúng chữ của `docs/07` ("Docs chính thức"). Giới hạn: đây là tài liệu nền tảng/công cụ/hướng dẫn kiến trúc mô tả *cách làm* và *thuật ngữ*, không có RFC/đặc tả/chuẩn nào định nghĩa "canary release" (S5 nói rõ). Vì vậy script **không** được viết "theo tiêu chuẩn…", và hiện cũng không viết. Đã đạt season-2 §2.1 (≥ 1 nguồn A cho mỗi giải pháp): định nghĩa S1–S5, S8; so với control S6; mở dần S1, S10; blast radius S10, S9; hệ không chạy song song S4. Ghi trong mô tả video rằng khái niệm là thực hành phổ biến, chưa có tiêu chuẩn riêng nếu cần.
2. **Các sắc thái chỉ có S12 (B)** (so riêng/số chung loãng; đủ lớn, đủ lâu; không bắt mọi lỗi; dùng chung hạ tầng): **chấp nhận**, vì là khuyến nghị thực hành và hạn chế của phương pháp, không phải số liệu/benchmark/CVE. Các câu đều có hedge ("có thể", "chưa chắc").
3. **"Chậm hơn" là suy luận:** chấp nhận, kèm F1.
4. **Vế "dùng chung dữ liệu" chỉ có B:** chấp nhận (không cần rút gọn nhịp 10). Chỉ sửa nhãn nguồn (F2).
5. **⚠ trong outline hàng 53 ("tìm thêm nguồn A"):** đã giải quyết như mục 1.

## Kiểm từng ⚠ (season-2 §2.5) và sắc thái researcher đã liệt kê

| ⚠ / sắc thái | Ở đâu trong script | Kết quả |
|---|---|---|
| Outline 53: "⚠ tìm thêm nguồn A" | Toàn tập | **Đạt** (xem "Quyết các điểm", mục 1). |
| "Ghi chú cho người viết" không có ⚠ riêng cho 53 | — | Đã xác nhận: dòng ⚠ chỉ liệt kê các tập 31–52, 54, 57–60. |
| ⚠ 54 (rollback khó khi dữ liệu/schema đã đổi) | Nhịp 5, 7, 12 | Ds53 không nói thu về dễ/tức thì. Teaser dừng ở "mất nửa ngày", để ds54 xử lý. Đạt. |
| Canary không bắt mọi lỗi | Nhịp 9 | **Đạt** ("chưa chắc bắt được mọi lỗi"). Hình: F5. |
| Canary vẫn có khách chịu lỗi | Nhịp 8 | **Đạt** ("vài người vẫn chịu lỗi"). |
| Số chung che lỗi → so riêng | Nhịp 4, 7 | **Đạt** (không nêu số). |
| So song song với control, không chỉ trước/sau | Nhịp 4 ("cùng buổi") | **Đạt.** Outline hàng 53 ghi "so với các quầy cũ" chưa nói song song; script đã tốt hơn outline (nên sửa outline, ngoài phạm vi). |
| "Ổn" phải định nghĩa trước bằng số đo | Nhịp 9 ("phải có hệ thống đo") | **Đạt**, không đi vào ngưỡng. |
| Canary ≠ blue-green ≠ feature flag; không dùng quầy bà Hai làm quầy thử (ds56) | Toàn tập | **Đạt.** Quầy thử là "quầy nhỏ", bà Hai chỉ là người nhẩm tính ở nhịp 3. Không so sánh blue-green/flag. |
| Không con số %, thời gian, tên công cụ | Toàn tập | **Đạt.** Quét VO và on-screen: không có "%", Argo/Flagger/Kubernetes/AWS/Azure/Google. (Số dân 17.500 đã bỏ 2026-11-03.) |
| Không nói canary = A/B testing; không kể từ nguyên | Toàn tập | **Đạt.** |

## Quy ước ẩn dụ
- "Bắt mạch" = metrics (ds29, thầy Phúc) ✓. Hình "tấm bảng đếm" là hình metrics của ds29 (ds29 nhịp 5, 8), không phải cache; lời đọc không dùng chữ "bảng".
- Không có "số hiệu", "dấu"/"con dấu", "mã tóm tắt", "hòm thư", "thẻ tre", "thẻ bài" trong lời đọc hoặc on-screen. Các chữ "dấu hỏi", "dấu ✗" chỉ là ký hiệu trong hình (xem F8).
- Tiếng mõ chỉ ở nhịp 6 (chuyển sang Engineering) ✓. Câu dẫn "Trong hệ thống," ✓. Nhịp "Khác với làng ở chỗ" có nguồn ✓. Câu kết, teaser "Nhưng rồi…", cấu trúc 8 nhịp theo bible §6 ✓.

## Tiêu chuẩn mùa 2 (season-2 §2)
- **§2.1 Nguồn A cho từng giải pháp:** đạt (xem trên), kèm giới hạn về hạng.
- **§2.2 Link trong mô tả:** để publisher-prep (F8b).
- **§2.4 Độ dài:** 314 ≤ 330 theo lệnh bible §6; ước lượng ~89s gồm outro (F6).
- **§2.5 ⚠:** đã kiểm từng mục ở bảng trên.

## Liên tục series
- ds52 → ds53: nhịp 1 nối đúng hình teaser ds52 nhịp 14 (năm chợ cùng đặt quả cân mới giống hệt, người đưa tin mang tờ lệnh); ds52 không vẽ quả cân lệch, ds53 tự mở ở nhịp 3 ✓. (mốc dân số đã bỏ 2026-11-03)
- ds29 → ds53: thầy Phúc bắt mạch, bảng đếm ✓.
- ds53 → ds54: tên tập sau khớp ("Không quay lại được"). Ds54 bắt đầu bằng "Quầy cũ đã dỡ" chứ không nhắc "quả cân cũ cất kho" của teaser ds53 — chuyện nối truyện giữa hai tập, ngoài phạm vi, chỉ báo để lane ds54 biết.
- ds56 nói "không dùng quầy bà Hai làm quầy thử" ✓ (ds53 không dùng).
- ds56 (gần mười chín nghìn) và ds57 (mười chín nghìn): không ảnh hưởng ds53.

## Code
- Không có code trên màn hình; `research/code/README.md` ghi rõ. Không có gì để chạy lại. Thuật ngữ trên màn hình (`canary release`, `canary`, `control`, `progressive rollout`, `rollback`, `blast radius`) là tên khái niệm có trong S1, S10, S12.

## Hook & tiêu đề
- Hook #1 ("Một sáng, năm chợ cùng đổi quả cân. Chiều đến, cả vùng đã bán sai" — nay "cả năm xóm") được nhịp 3 chứng minh. Tiêu đề "Luật mới ban cùng một sáng" được nhịp 1–3 chứng minh. Không hứa "thử một quầy là không bao giờ sai"; nhịp 8, 9 nói rõ giới hạn. Không clickbait.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm hay PII. Không có tên người thật, công ty, sản phẩm. Nhân vật là cast series.
- [x] Checklist ẩn danh: không áp dụng (không có EXPERIENCE).
- [x] Checklist bảo mật: không áp dụng (không phải nội dung an ninh mạng; không exploit, payload hay CVE).
- [x] Asset: `assets/LICENSES.md` còn trống (chưa dựng, để bước production).

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 8 (F1–F8)
- **Verdict: passed.** Mọi trích dẫn đã mở lại và khớp nguồn. Nên sửa F2, F3, F4 (vài chữ trong script) trước hoặc trong lúc storyboard; F5, F8a là ghi chú storyboard/@designer; F6 cho QA; F7 cho researcher; F8b cho publisher-prep.

---

# Vòng 2 — kiểm lại script v1.1 (sau khi sửa F1–F8)

- **Script đã kiểm:** script.vi.md (v1.1) + `research/sources.md`, `research/notes.md` đã sửa
- **Người/agent kiểm:** fact-checker (độc lập, phiên riêng)
- **Ngày:** 2026-11-01
- **Kết quả:** **passed** (0 blocker · 0 major · 3 minor mới: F9–F11; F1–F6, F8a đã đóng, F7 đóng một phần)

## Phương pháp vòng 2
Tải lại bằng `curl` vào `/tmp/fc53b/` (ngoài repo), bỏ thẻ HTML, tìm chuỗi nguyên văn: S12, S4, S9, S10, và **ba** URL Flagger (`usage/how-it-works`, `usage/deployment-strategies`, `llms-full.txt`). Đọc lại ds52 (nhịp 1, 2, 14, outro), ds54 hiện tại (nhịp 1–13 + header) và hàng 52–54 của `outline-s2.md`.

## 1. F1–F8 đã sửa đúng chưa?

| F# | Kết quả | Bằng chứng |
|---|---|---|
| F1 "chậm hơn" → "mỗi lần phát hành mất thêm thời gian" | **Đóng.** Không còn "chậm hơn" trong VO/on-screen/Ý chính/Takeaway (chỉ còn trong dòng lịch sử sửa). Nhịp 5 chỉ còn "Giá: phải có cách đo để so". Là suy luận có hedge: S7 `interval * (maxWeight / stepWeight)` (có thật, nằm ở `usage/deployment-strategies`), S10 "Bake times should be measured in hours and days", S12 "Choosing a Canary Population and Duration … If you release daily, you can't let your canary last for a week" (đều có nguyên văn). Nhãn nhịp 9 `[S7][S10][S12]` đúng. | 
| F2 nhãn nhịp 10 | **Đóng ở script.** Nhãn `vế 1 [S12 (B)], vế 2 [S4 (A)]`; ghi chú script không còn "S4 gián tiếp". Vế mới "nên không cách ly tuyệt đối": S12 mục *Dependencies and Isolation* có nguyên văn "the canary population and the control may share backends, frontends, networks, data stores, and other infrastructure" ngay trước "**Imperfect isolation** has several consequences" và "imperfect isolation means that bad behavior of the canary deployment can also negatively impact the control". Suy ra "dùng chung dữ liệu → không cách ly tuyệt đối" là đúng và có hedge "có thể". Vế vẫn chỉ B, chấp nhận như vòng 1 (kiến trúc/thực hành, không phải số liệu). VO không nói "lỗi lan sang bản cũ". Vế 2 S4: "Not all applications can have different versions running in parallel at the same time … a showstopper" ✓. Còn sót ở research: xem F9. |
| F3 blast radius | **Đóng.** "lỗi chạm ít người hơn: phạm vi ảnh hưởng của lỗi, gọi là blast radius, nhỏ lại"; on-screen "lỗi chạm **phần nhỏ hơn**". Không còn "chỉ"; "gọi là" gắn đúng chỗ. S10 "minimize the potential blast radius of deployment-caused issues by adopting a progressive exposure deployment model" ✓, S9 "limit the scope of impact from any defects" ✓. Câu sau "vẫn là người dùng thật, nên vài người vẫn chịu lỗi" giữ nguyên, không mâu thuẫn. |
| F4 cấp độ và trùng sự kiện | **Đóng.** Nhịp 4–5 trong một chợ (Đình Sinh); nhịp 5 "các quầy khác vẫn bán đúng", visual dừng ở lệnh thu về ("Dừng ở đây: không vẽ việc đổi lại cân cũ"); nhịp 12 mở phần thu lại ("quầy thử cần đổi lại cân cũ… chú Tào lục kho"). Nhịp 11 vẫn đúng ý ("các quầy khác ở cả năm chợ bán như thường" là hình của nguyên tắc, không mâu thuẫn). Cam = trưởng trạm thư khớp `cast.md` (`camLon`). |
| F5 hình bóng nhịp 9 | **Đóng.** Bóng chỉ lọt qua khi "quầy thử mở lúc vắng khách", ghi rõ "không vẽ như quy luật; canary chạy lúc đông thì có thể bắt được". Khớp S12 "Performance defects typically manifest only under heavy load, so deploying at an off-peak time likely wouldn't trigger performance-related defects"; vế "chạy lúc đông thì có thể bắt được" là suy ngược hợp lý, có hedge "có thể". |
| F6 header/độ dài | **Đóng (số).** Chạy lại NGUYÊN VĂN `awk -F'|' '/^\| [0-9]/{print $4}' script.vi.md \| wc -w` trong thư mục tập → **327** (locale mặc định) = header ✓ ≤ 330 ✓ (dư 3). `LC_ALL=C` ra **319**, Python `split()` ra 319 (đúng như header nói "thấp hơn"). Cột thời điểm chia lại theo số từ: nhịp 5 = 39 từ/10s (≈ 234/phút), nhịp 9 = 35 từ/8s (≈ 262/phút, vẫn dày nhất) — chấp nhận, đã có kế hoạch cắt. Xem F10 về hai chi tiết còn lệch. |
| F7 research | **Đóng một phần.** Bỏ "CNCF graduated" ✓ (không còn trong sources.md/notes.md ngoài dòng ghi chú). S11 "không dùng" ✓. S8 không là nguồn duy nhất ✓. Còn sót: xem F9. |
| F8a ký hiệu | **Đóng.** Không còn `⚠`, `✗`, `⇄` trong cột On-screen/VO (chỉ còn chữ "không dùng ký tự ⚠" trong cột visual nhịp 9, là chỉ dẫn). Còn dùng `→` (nhịp 3, 7, 10): ký hiệu mũi tên phổ biến, ds54 cũng dùng; @designer xác nhận font khi dựng. |
| F8b link A | Hoãn cho publisher-prep như đã ghi. |

## 2. Lỗi mới do chỉnh sửa (đã tự mở lại nguồn cho mọi chỗ mới/đổi)

Các chỗ mới/đổi đã mở lại: vế "nên không cách ly tuyệt đối" (S12, bảng trên), blast radius (S10, S9), "mỗi lần mất thêm thời gian" (S7, S10, S12), bóng vắng khách (S12), URL S7 mới (dưới). **Không** có câu nói quá tay, nhãn nguồn sai hay mâu thuẫn giữa các nhịp trong lời đọc/on-screen. Mâu thuẫn mềm duy nhất: nhịp 5 "các quầy khác vẫn bán đúng" (truyện) so với nhịp 10 "không cách ly tuyệt đối" (kỹ thuật) — chấp nhận, vì nhịp 10 mở bằng "Khác với làng ở chỗ" nên đã tự đánh dấu rằng làng thì cách ly, hệ thống thì không; header script ghi nhịp 5 là truyện.

| # | Mức độ | Vị trí | Vấn đề | Đề xuất sửa |
|---|---|---|---|---|
| F9 | minor | `research/sources.md` (S7, dòng 32), `research/notes.md` dòng 53 | (a) **URL S7 mới chỉ đúng cho một trong năm trích dẫn.** Mình mở `usage/how-it-works` (200): có "stops the analysis and rolls back the canary" ✓ nhưng **không** có `interval * (maxWeight / stepWeight)`, "Layer 7 traffic management", "promoted or aborted", "control loop" — các câu này ở `usage/deployment-strategies` (và "reduces the risk of introducing a new software version" ở trang gốc `docs.flagger.app`). Nhịp 9 "mất thêm thời gian" dựa vào công thức này. Ghi chú trong ô đã nói webfetch trả về `llms-full.txt` (2 lần có câu "stops the analysis…", có đủ các câu khác) nhưng ai mở URL liệt kê sẽ không thấy công thức. (b) **Sót ghi chú cũ về S4:** `sources.md` dòng 32 vẫn viết vế "dùng chung tài nguyên" có nguồn A (S4 "shared/locked resources"); `notes.md` dòng 53 vẫn có "A (S4 bảng, gián tiếp) + B (S12)" rồi ngay sau tự nói "S4 không hỗ trợ vế dùng chung" — tự mâu thuẫn. F7 và lịch sử sửa của script khẳng định đã bỏ. Không ảnh hưởng lời đọc. | Researcher: ghi URL S7 là `https://docs.flagger.app/usage/deployment-strategies` (công thức, Layer 7, promoted/aborted) **và** `…/how-it-works` (rollback), hoặc `https://docs.flagger.app/llms-full.txt`; sửa dòng 32 sources.md và dòng 53 notes.md: bỏ "gián tiếp", vế "dùng chung" chỉ có S12 (B). |
| F10 | minor | Header "Ước lượng" + mục Outro | (a) Mục Outro ghi outro ở "~83–86s" nhưng nhịp 12 chạy 80–85s → chồng 2s; sau khi chia lại cột thời điểm, outro nên ở ~85–88s (ds52 đặt outro ngay sau nhịp cuối: nhịp 14 hết 81s, outro ~81–84s). (b) "~89s ở ~220 âm tiết/phút … + outro ~3s" đọc mơ hồ: 327/220 ≈ 89s **chưa gồm** outro, cộng outro ≈ 92s > trần 90s ở tốc độ 220 (≈ 81s ở 250). Header đã có kế hoạch cắt nên không phải lỗi sự thật, chỉ là ước lượng dễ gây hiểu lầm. | Sửa "~83–86s" → "~85–88s"; ghi rõ "VO ≈ 89s ở 220/phút, +3s outro ≈ 92s; QA bấm giờ bằng Thanh Bình và cắt vế lặp nếu > 90s". |
| F11 | minor | Mục "Lưu ý ngoài tập này" + `outline-s2.md` hàng 53 | (a) Hai gạch đầu của "Lưu ý ngoài tập này" đã **lỗi thời**: outline hàng 53 nay đã ghi "so **song song** … cùng buổi" và cột nguồn đã liệt kê Kubernetes/Argo/Flagger/AWS/Azure/Cloud Deploy + SRE B, "không có RFC/chuẩn". (b) Cột "Làng xoay xở" của outline vẫn còn "(chậm hơn; phải có cách đo để so)", trong khi script đã đổi thành "mất thêm thời gian" (F1). Không sai sự thật, chỉ lệch giữa outline và script. | Xoá hai gạch đầu lỗi thời trong script; đồng bộ cụm "chậm hơn" trong outline hàng 53 thành "mỗi lần phát hành mất thêm thời gian" (người sở hữu outline quyết). |

## 3. Liên tục series (kiểm lại)
- **ds52 → ds53:** nhịp 1 vẫn nối đúng hình ds52 nhịp 14 ("năm chợ … mỗi quầy cùng lúc đặt lên bàn một quả cân mới giống hệt … người đưa tin mang tờ lệnh"; "Không vẽ quả cân lệch (để ds53 tự mở)") ✓. (mốc dân số đã bỏ 2026-11-03.) ds52 outro đặt sau nhịp cuối — ds53 cần làm tương tự (F10a).
- **ds53 → ds54 (hiện tại):** ds54 nhịp 3 nhắc đúng "chú Tào lục sau bao thóc … quả cân cũ nằm cuối kho" ✓ với ds53 nhịp 12; ds54 nhịp 4 phân biệt đúng "không phải một phần khách đang xếp hàng (khác canary ds53)" ✓;  tên tập sau "Không quay lại được" ✓. ds54 nhịp 8 dùng "rollback" như thuật ngữ đã định nghĩa ở ds53 nhịp 7 ✓.
- **Outline hàng 52–54:** teaser/hook/câu kết nguyên văn ✓ (hàng 53 cột "Mầm tập sau" và "Câu kết" khớp nhịp 12, 11).
- **ds29:** thầy Phúc bắt mạch ✓ (không đổi).

## 4. Quy ước ẩn dụ, PII, bảo mật
- VO (cột 3) quét không có "số hiệu", "dấu", "mã tóm tắt", "bảng", "hòm thư", "thẻ", "%", "chậm hơn" ✓. On-screen cũng không có "bảng" (cache). "Bắt mạch" = metrics ✓. Tiếng mõ chỉ ở nhịp 6 ✓; "Trong hệ thống" ✓; "Khác với làng ở chỗ" ✓. Quầy thử không gắn bà Hai ✓ (ds56).
- Không có PII, không EXPERIENCE, không nội dung tấn công. Không có tên công cụ/con số % trên màn hình ✓. `assets/LICENSES.md` còn trống (chưa dựng).

## 5. Tổng kết vòng 2
- Blocker: 0 · Major: 0 · Minor: 3 mới (F9 researcher, F10 header script, F11 housekeeping outline) · F1–F6, F8a đóng; F7 đóng một phần (F9); F8b hoãn publisher-prep.
- **Verdict vòng 2: passed.** Mọi chỗ mới/đổi đã mở lại nguồn và khớp; lời đọc không có khẳng định quá tay hoặc mâu thuẫn. VO = 327 ≤ 330 theo lệnh bible §6 (nguyên văn, locale mặc định). Nên sửa F9–F11 (chữ trong research/header) nhưng không chặn storyboard.

---

# Vòng 3 — kiểm lại script v1.2 (concept xóm, nhịp 1, 2, 3, 11 đổi VO)

- **Script đã kiểm:** script.vi.md (v1.2, 2026-11-03) + `research/sources.md`, `research/notes.md`, `brief.md`
- **Người/agent kiểm:** fact-checker (độc lập, phiên riêng, không sửa script)
- **Ngày:** 2026-11-10
- **Kết quả:** **passed** (0 blocker · 0 major · 5 minor: G1–G5; F9, F10a, F11 từ vòng 2 vẫn mở, đã gộp vào G3–G4)

## Phương pháp vòng 3
Đã đọc: CLAUDE.md, docs/07, bible, season-2 (§1 quyền quyết định, §2 tiêu chuẩn, §3 bảng xóm), outline-s2 hàng 52–54 và mục "sắc thái dễ sai" (53 không có mục riêng; 54 = rollback khó khi dữ liệu/schema đã đổi), brief, sources, notes, script v1.2, fact-check cũ, script ds52 (nhịp 14) và ds54 (nhịp 1–5). Tải lại 12 trang nguồn bằng `curl` vào `/tmp/fc53d/` (ngoài repo), bỏ thẻ HTML, tìm 50 chuỗi nguyên văn không phân biệt hoa thường.

| Nguồn | Kết quả mở lại 2026-11-10 |
|---|---|
| S1, S2, S3, S4, S5, S6 | Mọi chuỗi trích có nguyên văn (subset of users / partially release / live & real production traffic / "no agreed upon standard" / baseline and canary in parallel / "showstopper" / bảng S4). |
| S7 | `usage/deployment-strategies`: công thức `interval * (maxWeight / stepWeight)`, "promoted or aborted", "Layer 7 traffic management" có. `usage/how-it-works`: "stops the analysis and rolls back the canary" có. (Đúng như F9: sources.md vẫn chỉ ghi URL `how-it-works`.) |
| S8 | **URL hiện tại bị chuyển hướng** sang `wellarchitected/.../devops-guidance/devops-guidance.html`, không còn nội dung canary (0 lần "canary"). Bản lưu Wayback (2026-01-16) của đúng URL cũ có đủ: "called canary release", "very small percentage of servers", "elevated rate of errors", "replaces all the code in one deployment action", "historical reference". Không câu nào của script dựa riêng vào S8 (nhịp 6, 7 có S1–S5, S12). Xem G3. |
| S9 | Có "limit the scope of impact from any defects", "all of production all at once", "all customers are impacted simultaneously". |
| S10 | Có "minimize the potential blast radius", "progressive exposure", "successively larger groups", "Deployments must pass health checks before each phase", "hours and days rather than minutes", "can be complex"; `ms.date` 2026-02-11 (meta tag). |
| S12 | Có đủ: định nghĩa canary/control, "compare it against the other segment", "1% overall error rate", "Because monitoring likely looks at the system as a whole", "sizeable and last long enough to be representative", "just a handful of queries", "Performance defects typically manifest only under heavy load", "off-peak time", "No single testing methodology is a panacea", "may share backends, frontends, networks, data stores", "Imperfect isolation", "negatively impact the control", "An evaluation process", "Before/After Evaluation Is Risky", "If you release daily, you can't let your canary last for a week" (dấu nháy cong trong trang, khớp ý). |

Không khẳng định kỹ thuật nào trong lời đọc mất nguồn so với vòng 2.

## 1. Độ dài (tự đo)
- Lệnh bible §6 nguyên văn trong thư mục tập: `awk -F'|' '/^\| [0-9]/{print $4}' script.vi.md | wc -w` → **323** (locale mặc định) = header ✓ ≤ 330 ✓ (dư 7). `LC_ALL=C` cũng ra 323. Hơn ds52 (311) 12 âm tiết, vẫn dưới trần.
- Số từ từng nhịp (1 → 12): 16 · 19 · 23 · 28 · 39 · 29 · 31 · 31 · 35 · 32 · 14 · 19.
- Tốc độ theo cột thời điểm: nhịp 1 = 16 từ/3s (320/phút, rất dày cho hook; ds52 cùng khung 0–3s), nhịp 8 = 31/7s (266/phút), nhịp 9 = 35/8s (262/phút), nhịp 5 = 39/10s (234/phút). Header nói "nhịp 5 vẫn dày nhất" là **không đúng** (dày nhất là nhịp 1, rồi 8, 9). Cả tập 323 từ/85s ≈ 228/phút. Xem G2.

## 2. Kiểm từng nhịp đã đổi

| Nhịp | VO v1.2 | Loại | Kết quả |
|---|---|---|---|
| 1 | "Một sáng, năm chợ cùng đổi quả cân. Chiều đến, cả năm xóm đã bán sai." | ASSUMPTION | Không còn "vùng". Nối hình ds52 nhịp 14 (chợ cả năm xóm, quả cân mới giống hệt, người đưa tin mang tờ lệnh). Nhịp 3 chứng minh hook. Không hứa "thử là không bao giờ sai". OK. |
| 2 | "Sáng ấy, sau khi nghe các trưởng xóm, cụ Bá ban quả cân mới cho chợ cả năm xóm." | ASSUMPTION | Đúng quy tắc season-2 §1 (cụ Bá quyết việc chung sau khi nghe các trưởng xóm; không phủ quyết; visual "không ai cản"). Không còn mốc dân số, "thị trấn". Năm chợ = xóm Chợ + Gốm, Chè, Chài, Lụa khớp §3. Cái giá của việc một người chốt chính là truyện nhịp 3. OK. |
| 3 | "...Cả năm xóm đã bán sai một ngày." | ASSUMPTION | Không con số độ lệch. Hình hư cấu của "all at once" (S9, S12) — chỉ minh hoạ. OK. |
| 11 | "Luật mới thì thử ở một quầy trước, đừng thử ở cả năm xóm." | OPINION | Khớp nguyên văn cột "Câu kết" outline hàng 53. Lời khuyên, nhịp 9, 10 đã nêu giới hạn nên không tuyệt đối hoá. OK. |
| 4, 5, 6–10, 12 | không đổi VO | — | Đối chiếu lại nguồn ở bảng trên và bảng khẳng định vòng 1–2: không phát sinh lỗi. Nhịp 12 vẫn khớp cột "Mầm tập sau" hàng 53. |

## 3. Quy ước, nhất quán, PII
- Quét VO và on-screen (cột 3 và 4): không có "dấu", "bảng", "vùng", "thị trấn", "làng khác/làng bên", "số hiệu", "mã tóm tắt", "hòm thư", "thẻ", "%", "nghìn", tên công cụ/hãng (Argo, Flagger, Kubernetes, AWS, Azure, Google). Ký hiệu `⚠ ✗ ⇄` không còn. "Dấu" chỉ còn trong dòng lịch sử sửa và cột ghi chú, không phải chữ ký. Nhịp 10 on-screen dùng "Khác với làng" đúng chủ đích (làng đối với hệ thống).
- Từ "làng Đình Sinh" ở cartouche nhịp 2 và "quầy" nội bộ khớp season-2 (Đình Sinh vẫn là một làng, có năm xóm). Cast: cụ Bá, bà Hai, thầy Phúc, chú Tào, Cam (`camLon`, trưởng trạm thư) khớp `cast.md`; quầy thử không gắn bà Hai (ds56); không trưởng xóm nào có lời thoại.
- Không EXPERIENCE, không PII, không tên công ty/sự cố thật, không nội dung bảo mật. Không code (`research/code/README.md` xác nhận).
- Tiếng mõ chỉ ở nhịp 6, câu dẫn "Trong hệ thống" ✓; "Khác với làng ở chỗ" ✓; 8 nhịp bible §6 ✓.

## 4. Liên tục series
- **ds52 → ds53:** ds52 nhịp 14 VO "cụ Bá ban cách cân mới cho chợ cả năm xóm cùng một sáng" (tên tập "Luật mới ban cùng một sáng") → ds53 nhịp 1–2 "năm chợ cùng đổi quả cân… cụ Bá ban quả cân mới cho chợ cả năm xóm". Hình khớp, ds52 không vẽ quả cân lệch, ds53 tự mở. Chỉ lệch chữ "cách cân" (ds52, outline hàng 52) và "quả cân" (ds53): cùng một sự việc, không mâu thuẫn. OK.
- **ds53 → ds54:** ds54 nhịp 3 nhắc đúng chú Tào lục kho/quả cân cũ nằm cuối kho (khớp ds53 nhịp 12); ds54 nhịp 4 phân biệt "bán thử cho vài người làng" không phải canary ds53. Tên tập sau "Không quay lại được" ✓.
- **ds29:** thầy Phúc bắt mạch, ghi hai cột ✓. **ds56:** không dùng quầy bà Hai ✓.
- **Dân số:** không còn ở script, notes hay brief (chỉ còn trong dòng lịch sử v1.1 → v1.2 và ghi chú fact-check cũ).

## 5. Lỗi mới / còn mở (đều minor)

| # | Mức độ | Vị trí | Vấn đề | Đề xuất sửa (scriptwriter/researcher quyết) |
|---|---|---|---|---|
| G1 | minor | Header script dòng 6 | Câu đo ghi "chạy trong thư mục tập **2026-11-01** trên v1.2": v1.2 là bản 2026-11-03, nên ngày sai. Con số 323 đúng (mình chạy lại ra 323). | Đổi thành "2026-11-03" hoặc ghi "fact-checker chạy lại 2026-11-10: 323". |
| G2 | minor | Header "Ước lượng" + mục Outro | (a) "nhịp 5 vẫn dày nhất" sai (nhịp 1 = 320/phút; nhịp 8, 9 = 266, 262; nhịp 5 = 234). (b) "~89s … + outro ~3s": 323/220 ≈ 88s **chưa gồm** outro, cộng ≈ 91s > trần 90s ở 220/phút (≈ 79s + 3s ở 250/phút); mơ hồ. (c) Mục Outro ghi "~83–86s" nhưng nhịp 12 kết thúc ở 85s (đã nêu F10a, chưa sửa). Không sai sự thật, chỉ là ước lượng; QA bấm giờ thật bằng Thanh Bình. | Sửa câu về nhịp dày nhất (nhịp 1, rồi 8, 9); ghi rõ "VO ≈ 88s ở 220/phút, + outro ~3s"; outro "~85–88s". QA nghe hook nhịp 1 (16 từ/3s) xem có đọc kịp, nếu không thì nới cột thời điểm hoặc cắt vế lặp "phải có cách đo để so" (nhịp 5, 9). |
| G3 | minor | `research/sources.md` (S7, S8, dòng 32) + `notes.md` dòng 53 | (a) F9 vẫn mở: S7 chỉ ghi URL `usage/how-it-works` nhưng công thức `interval * (maxWeight / stepWeight)`, "Layer 7", "promoted or aborted" ở `usage/deployment-strategies`. (b) **Mới:** URL S8 hiện chuyển hướng sang trang khác (không còn nội dung canary); chỉ còn trong Wayback 2026-01-16. (c) F9b vẫn mở: `sources.md` dòng 32 còn nói vế "dùng chung tài nguyên" có A (S4 "shared/locked resources"); `notes.md` dòng 53 còn "có A (S4 bảng, gián tiếp)" rồi tự mâu thuẫn "S4 không hỗ trợ vế dùng chung". Không ảnh hưởng lời đọc. | Researcher: ghi cả hai URL Flagger; S8: thêm URL Wayback (`web.archive.org/web/20260116021904/…deployment-methods.html`) và ghi "URL gốc đã đổi"; publisher-prep không dùng S8 làm link A; sửa dòng 32 và notes dòng 53 (vế dùng chung chỉ S12 (B)). |
| G4 | minor | Script "Lưu ý ngoài tập này" + `outline-s2.md` hàng 53 | F11 vẫn mở: hai gạch đầu lỗi thời (outline đã ghi "song song… cùng buổi" và cột nguồn A đã liệt kê); cột "Làng xoay xở" outline còn "chậm hơn" trong khi script dùng "mất thêm thời gian". Không sai sự thật. | Xoá hai gạch lỗi thời; chủ outline đồng bộ cụm "chậm hơn". |
| G5 | minor | Nhịp 1 vs ds52 (chữ) | ds52 nói "cách cân mới", ds53 nói "quả cân mới". Cùng sự việc, hình khớp; chỉ để lane biết. | Không bắt buộc; nếu muốn chắc nối: nhịp 2 ds53 giữ "quả cân" vì cả tập dùng "quả cân". |

Hoãn như cũ: F8b (link hạng A trong caption: gợi ý S3 hoặc S10 + S12; **không** dùng S8) cho publisher-prep.

## 6. Tổng kết vòng 3
- Blocker: 0 · Major: 0 · Minor: 5 (G1–G5). F1–F8a vẫn đóng; F9, F10a, F11 gộp vào G3, G2c, G4.
- **Verdict vòng 3: passed.** Mọi nhịp đã đổi (1, 2, 3, 11) đúng concept xóm, đúng quy tắc quyền quyết định season-2, không mốc dân số, không từ cấm, nối đúng teaser ds52. Nguồn mở lại khớp (S8 cần Wayback). VO = 323 ≤ 330 theo lệnh bible §6 (tự đo). `gates.fact_check: passed`. Cần thu lại VO nhịp 1, 2, 3, 11 (hoặc cả tập) như script đã ghi.
