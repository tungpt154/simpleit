# Notes — 2026-053-ds53-luat-moi-ban-cung-mot-sang

> Researcher, 2026-11-01. Nguồn: `sources.md` (S1–S13). Mọi nguồn đã mở và đọc trong phiên này. Không viết script ở đây.
> Nhắc lại tình trạng nguồn (chi tiết ở `sources.md`, mục "Về hạng nguồn"): **không có RFC/đặc tả/chuẩn nào cho "canary release"** — S5 (Argo Rollouts) viết "there is no agreed upon standard for a canary deployment". Các nguồn hạng A ở đây (S1–S10) là **tài liệu chính thức của nền tảng/công cụ/hướng dẫn kiến trúc**; chi tiết cách đánh giá canary nhất nằm ở S12 (hạng B, SRE Workbook). Fact-checker quyết có chấp nhận làm "A" cho một khái niệm thực hành; nếu không, tập 53 chỉ có hạng B cho khái niệm này.

## 1. Tóm tắt dễ hiểu

- **Canary release (phát hành thử)** = chỉ đưa bản mới cho **một phần nhỏ** lưu lượng/người dùng trước, phần còn lại vẫn dùng bản cũ [S1, S2, S3, S4, S5, S8]. Google SRE Workbook định nghĩa: "a partial and time-limited deployment of a change in a service and its evaluation … The part of the service that receives the change is 'the canary,' and the remainder of the service is 'the control.'" [S12]. Phần nhận bản mới là **canary**, phần còn lại là **control** (đối chứng).
- **Đây là bản chạy thật với lưu lượng thật**, không phải môi trường thử: "deploy a canary … so that the new release can receive live production traffic before fully rolling it out" [S2]; "Test the new version with real production traffic" [S3]. Vì vậy **người dùng ở phần canary vẫn có thể gặp lỗi** — canary giảm số người chịu, không loại bỏ [S1: "rolling it out to a subset of users"; S12: canary 5% với lỗi 20% → "serve 20% errors for 5% of traffic"].
- **Mục đích: giới hạn phạm vi ảnh hưởng của lỗi phát hành** (blast radius): "minimize the potential blast radius of deployment-caused issues by adopting a progressive exposure deployment model" [S10]; "limit the scope of impact from any defects" [S9]; ngược lại, bản mới đưa ra cho tất cả cùng lúc thì "all customers are impacted simultaneously" [S9], "If a release deploys instantly everywhere, any defects will deploy in the same way" [S12]. Bảng so sánh của Argo Rollouts: "Failure Blast Radius: Massive impact" (Blue/Green) so với "Low impact" (Canary) [S4] — lưu ý so sánh này là **cho cách chuyển lưu lượng toàn bộ vs dần dần**, thuộc ds54, không dùng ở ds53.
- **Đánh giá bằng cách so số đo của canary với control**, không phải nhìn số chung cả hệ thống: "send a small portion of the traffic to that segment of production (the canary) and compare it against the other segment (the control)" [S12]; ví dụ canary 5% lỗi 20% → toàn hệ thống chỉ thấy lỗi 1%, "indistinguishable from other sources of errors" → phải "break down metrics by population … the canary versus the control" [S12]. Argo Rollouts: so "baseline and canary … for an equal comparison" [S6]. Flagger: đo "success rate, requests average duration and pod health" của canary [S7].
- **Ổn thì mở dần (progressive rollout), lệch thì dừng/thu về (rollback).** "If the error rate of the canary metric is too far from the control error rate, this signals the canary deployment is 'bad.' In response, we should pause and roll back" [S12]; "If there is an elevated rate of errors from a canary deployment, the software is rolled back. Otherwise, the percentage of servers with the new version is gradually increased" [S8]; "After the first group runs the new version without issue, the feature is deployed to successively larger groups until the entire user population is running the new version" [S10]; Cloud Deploy chia pha "canary-25, canary-50, canary-75, stable" [S1]. Thuật ngữ **"progressive rollout"** dùng nguyên văn ở S1 ("A canary deployment is a progressive rollout of an application …").
- **Thu về có cách làm cụ thể nhưng không miễn phí:** ví dụ Kubernetes — thu canary về 0 và đưa bản ổn định về đủ số [S3]; Argo Rollouts giữ bản ổn định ở 100% trong lúc cập nhật để "traffic can be immediately shifted back" — cái giá là "double the number of replica pods running" [S5] (thuộc ds54, không dùng). Thu về khó khi có dữ liệu/schema đã đổi: "Rolling back changes, especially database, schema, or other stateful component changes, can be complex" [S10] (thuộc ds54–55, **không** nói là "quay về là xong").
- **Cái giá:**
  1. **Chậm hơn / nhiều bước.** Thời gian tối thiểu để kiểm và đẩy lên hết ≥ khoảng cách giữa các bước × số bước ("interval * (maxWeight / stepWeight)") [S7]; Azure: "Bake times should be measured in hours and days rather than minutes" [S10]. Số liệu cụ thể chỉ là ví dụ cấu hình — không dùng.
  2. **Phải có hệ thống đo và so.** Cần: "A method to deploy the canary change to a subset"; "An evaluation process"; "Integration of the canary evaluations into the release process" [S12]; Flagger cần "a Layer 7 traffic management solution like a service mesh or an ingress controller" cho canary [S7]; Azure: "Deployments must pass health checks before each phase of progressive exposure can begin" [S10].
  3. **Phải đủ lớn, đủ lâu mới có tín hiệu:** "It should be sizeable and last long enough to be representative"; "Terminating a canary deployment after receiving just a handful of queries doesn't provide a useful signal" [S12].
  4. **Chọn số đo và ngưỡng "ổn" là việc khó:** ngưỡng quá chặt → báo nhầm; quá lỏng → bỏ sót; "Choosing what's acceptable behavior correctly can be an expensive process" [S12].
- **Canary không bắt được mọi lỗi:** "Performance defects typically manifest only under heavy load, so deploying at an off-peak time likely wouldn't trigger performance-related defects" [S12]; "No single testing methodology is a panacea" [S12]; thử ngắn hạn → lỗi chỉ lộ sau thời gian dài có thể lọt (hệ quả của "time-limited", S12). → Không viết "canary bắt hết lỗi".
- **Có hệ thống khó làm canary:** "Not all applications can have different versions running in parallel at the same time … This can be a showstopper for adopting canary deployments especially for legacy applications" [S4]; bảng S4: "Works with shared/locked resources: Yes (Blue/Green) · No (Basic Canary) · No (Canary with Traffic manager)", "Works with queue workers: Yes · No · No".

## 2. Khẳng định dự kiến trong brief — kết quả

| # | Khẳng định (brief) | Kết quả | Nguồn | Ghi chú |
|---|---|---|---|---|
| 1 | Canary = đưa bản mới cho một tập con nhỏ lưu lượng/người dùng trước, phần còn lại dùng bản cũ | **verified** | S1, S2, S3, S4, S5, S8, S12 | Nhiều nguồn A mô tả khớp nhau. Định nghĩa "chuẩn" duy nhất không có (S5). |
| 2 | Đánh giá bằng cách so số đo canary với control | **verified** (A một phần; chi tiết B) | S12 (B), S6 (A), S5/S7 (A: phân tích tự động) | "Compare against the control" có nguồn B rõ nhất (S12); phía A: S6 "compare the metrics produced by the baseline and canary pods"; S5 "If the analysis is unsuccessful the rollout will be aborted"; S7 phân tích KPI để promote/abort. Ý "số chung che lỗi" chỉ có S12 (B). |
| 3 | Ổn thì tăng dần; không ổn thì dừng/rollback | **verified** | S1, S3, S4, S5, S7, S8, S10 | Nhiều nguồn A. |
| 4 | Mục đích: giới hạn blast radius của lỗi phát hành | **verified** | S9, S10, S12; S4 | "blast radius" xuất hiện nguyên văn ở S10 và ở bảng S4. |
| 5 | Cái giá: chậm hơn, cần hệ thống đo và so; phải đủ lớn/đủ lâu | **verified** (chậm hơn: suy ra) | S7, S10, S12 | "Chậm hơn" không có câu nguyên văn kiểu "canary is slower"; suy ra từ pha/bake time (S7 công thức, S10 bake time hours/days). Fact-checker xem có chấp nhận là suy luận hợp lý không. Cần hệ thống đo: S12, S7, S10. |
| 6 | Giới hạn: canary không bắt mọi lỗi; canary và control có thể dùng chung hạ tầng, không cách ly tuyệt đối | **verified** (chung hạ tầng: chỉ B cho "ảnh hưởng ngược") | S12 (B) cho "dùng chung hạ tầng"; S4 (A) cho "không chạy được hai phiên bản song song" | S12: "the canary population and the control may share backends, frontends, networks, data stores"; "bad behavior of the canary deployment can also negatively impact the control". (Đính chính F2: bảng S4 "shared/locked resources: No" nói canary không chạy được khi có tài nguyên dùng chung/khoá — giới hạn khác, **không** là bằng chứng canary/control dùng chung kho. Vế "dùng chung" chỉ có B.) |

Không khẳng định nào **unsupported** hay **wrong**.

## 3. Hình làng → kỹ thuật (đối chiếu outline hàng 53)

| Hình trong truyện | Kỹ thuật | Nguồn |
|---|---|---|
| Quả cân mới dùng cho cả năm chợ cùng một sáng | deploy toàn bộ một lúc (all at once) — "replaces all the code in one deployment action" | S8; S9 (anti-pattern "all of production all at once") |
| Quả cân lệch → cả năm xóm bán sai một ngày | lỗi phát hành lan hết người dùng cùng lúc | S9 ("all customers are impacted simultaneously"), S12 |
| Thử ở một quầy nhỏ trước | canary: phần nhỏ nhận bản mới | S1–S5, S8, S12 |
| Quầy dùng cân cũ cùng buổi | control / baseline | S12, S6 |
| Thầy Phúc bắt mạch (ds29) riêng quầy thử, so với quầy cân cũ | metrics của canary so với control, không nhìn số chung | S12; S6; ds29 (metrics = bắt mạch) |
| Ổn thì mở dần (thêm quầy) | progressive rollout / tăng dần phần nhận bản mới | S1, S4, S8, S10 |
| Lệch thì thu về | rollback (dừng, đưa về bản cũ) | S3, S5, S7, S8, S12 |
| Chậm hơn; phải có cách đo để so | cái giá | S7, S10, S12 |
| Vài khách ở quầy thử vẫn chịu cân lệch | phần canary vẫn là người dùng thật | S1, S2, S3, S12 |

Lưu ý quy ước ẩn dụ: "bắt mạch" = metrics (ds29, thầy Phúc); không dùng "số hiệu", "dấu", "bảng", "hòm thư", "thẻ tre" cho canary; "quầy thử" là cách gọi trong truyện (không phải thuật ngữ).

## 4. Nhịp "Khác với làng ở chỗ…" — các phương án có nguồn

- **K1 (khuyến nghị): bản thử và bản cũ trong hệ thống có thể dùng chung kho, chung sổ — nên bản thử hỏng vẫn có thể kéo cả phần còn lại; có hệ còn không chạy được hai bản cùng lúc.** Gợi ý: "Khác với làng ở chỗ: bản thử và bản cũ trong hệ thống có thể dùng chung kho, chung sổ. Có hệ còn không chạy được hai bản cùng lúc." Nguồn: S12 (B: "the canary population and the control may share backends, frontends, networks, data stores"; "bad behavior of the canary deployment can also negatively impact the control"), S4 (A, chỉ cho vế "không chạy được hai phiên bản song song": "Not all applications can have different versions running in parallel at the same time"). Lợi: chữa đúng chỗ hình "một quầy nhỏ tách riêng" dễ gây hiểu sai là cô lập hoàn toàn. **Lưu ý fact-checker:** vế "có thể dùng chung" có A (S4 bảng, gián tiếp) + B (S12 trực tiếp); vế "không chạy được hai bản cùng lúc" có A (S4 trực tiếp); S4 không hỗ trợ vế "dùng chung" (đính chính F2). Câu "ảnh hưởng ngược" chỉ nên dùng nếu chấp nhận B; trong gợi ý trên đã **bỏ** vế "kéo phần còn lại" khỏi lời đọc để chỉ dùng thứ có A.
- **K2: ở làng, quầy thử là quầy thật với khách thật; ở hệ thống cũng vậy nhưng "người dùng canary" là một tập con có thể chọn** (theo tỉ lệ, theo nhóm nội bộ). Nguồn: S10 ("a small group of internal or external users receive the new feature first"), S1 ("a subset of users"), S4 (chia theo header cần traffic manager). Ít giá trị hơn K1 (không sửa hiểu lầm).
- **K3: làng thử bằng cảm giác ("nghe khách than"), hệ thống phải đo bằng số có định nghĩa trước "thế nào là lệch".** Nguồn: S12 (acceptable behavior, quá chặt → false positive; quá lỏng → bỏ sót). Hay, nhưng hơi trùng với phần "cần cách đo" ở cái giá.

Bible yêu cầu **một** câu (3–5 giây). K1 là phù hợp nhất về độ chính xác.

## 5. Đề xuất sửa brief / outline (chỗ nguồn làm yếu cách viết — chỉ ghi, không sửa outline)

1. **[major — thông tin cho fact-checker] Outline hàng 53 ghi nguồn dự kiến hạng B và "⚠ tìm thêm nguồn A".** Đã tìm: tài liệu chính thức (Kubernetes, Argo Rollouts, Flagger, Google Cloud Deploy, AWS, Azure) mô tả canary; **không có RFC/đặc tả/chuẩn** và S5 nói rõ không có chuẩn. Xem `sources.md`.
2. **[minor] Outline "Làng xoay xở": "so với các quầy cũ"** — nên là "so với các quầy dùng cân cũ **cùng buổi**" (đối chứng song song). S12: "before/after canary … it is difficult to assess degradation of performance with before/after evaluation" vì thời gian là nguồn nhiễu lớn. Script dùng "cùng buổi".
3. **[minor] Outline "Khái niệm liên quan: so sánh số đo"** — cần thêm "so **riêng từng nhóm** (canary vs control), không nhìn số chung" [S12]. Script thêm ý này.
4. **[minor] Câu kết nháp "Luật mới thì thử ở một quầy trước, đừng thử ở cả năm xóm."** Giữ được. Không đổi thành "thử ở một quầy là an toàn" (vì vẫn có khách chịu) hay "thì không bao giờ lỗi".
5. **[minor] Mầm tập sau** ("Lúc thu lại mới biết quả cân cũ đã cất kho, mất nửa ngày mới lấy ra") là truyện — thuộc ds54 (blue-green: giữ bản cũ nguyên). Trong ds53 **không** kết luận "thu về là xong"; script dừng ở quyết định "thu về" để teaser tiếp nối.
6. **[minor] Brief/outline: "rollback"** — tránh nói "quay về bản cũ là dễ/ngay": S10 nói thu về khi có dữ liệu/schema đã đổi "can be complex"; S5 cho thấy giữ bản cũ sẵn sàng có giá. VO chỉ định nghĩa rollback = "quay về bản cũ", không hứa nhanh.

## 6. Kiểm các ⚠ của tập 53 (outline-s2 hàng 53 + "Ghi chú cho người viết")

- Hàng 53 có một ⚠: "**tìm thêm nguồn A**" → đã tìm S1–S10 (tài liệu chính thức nền tảng/công cụ); không có nguồn kiểu đặc tả (xem trên).
- Mục "Ghi chú cho người viết" **không có** ⚠ riêng cho tập 53. Các sắc thái dễ sai (do researcher tự rút ra, để fact-checker kiểm):
  1. **Canary không bắt mọi lỗi** [S12] — lời đọc dùng "chưa chắc bắt được mọi lỗi".
  2. **Canary vẫn có khách chịu lỗi** [S1, S2, S12] — lời đọc nói "vài khách ở quầy thử vẫn chịu".
  3. **Số đo chung che lỗi** → so riêng canary với control [S12].
  4. **So cùng lúc với control, không chỉ trước/sau** [S12 (B), S6 (A)].
  5. **"Ổn" phải định nghĩa trước bằng số đo**; ngưỡng quá chặt/lỏng đều hại [S12].
  6. **Rollback không miễn phí / không luôn đơn giản** [S10, S5] — không nói "quay về là xong".
  7. **Canary ≠ blue-green ≠ feature flag** — ds54, ds56 sẽ làm; ds53 không so sánh. S12 và S10 có nói canary có thể kết hợp với feature flag/blue-green; không đưa vào ds53.
  8. **Không nêu con số %, thời gian** [S1, S5, S7, S12 chỉ là ví dụ cấu hình].

## 7. Ví dụ thực tế (cho mở đầu / câu đối chiếu)

- Ví dụ mở đầu theo brief là chuyện làng (quả cân lệch cả năm xóm một ngày) — `ASSUMPTION`, hư cấu.
- Có ví dụ có nguồn cho thấy "số chung che lỗi": SRE Workbook (S12) — canary 5% lỗi 20% → toàn hệ thống chỉ thấy 1% lỗi. Là ví dụ **của sách**, mô phỏng với "ứng dụng mẫu có tham số điều chỉnh", không phải sự cố thật; **không dùng con số trên video** (brief để ngoài phạm vi; chỉ dùng ý).
- Không dùng sự cố/postmortem công khai cụ thể (kéo theo tên công ty/sản phẩm; brief để ngoài phạm vi).

## 8. Hiểu lầm phổ biến & sắc thái

- **"Canary = thử rồi chắc chắn an toàn"** → sai. Một số lỗi chỉ lộ khi tải nặng hoặc sau thời gian; canary chỉ giảm phạm vi và sớm phát hiện [S12].
- **"Canary là chạy trong môi trường thử"** → sai. Canary chạy với lưu lượng thật [S2, S3]; môi trường thử/kiểm thử là việc khác (S12: "your test environments aren't 100% identical to production").
- **"Canary = A/B testing"** → S12 viết "Canarying is effectively an A/B testing process" (khía cạnh so sánh hai nhóm), nhưng mục đích khác (A/B test tính năng vs. canary kiểm độ an toàn phát hành). Không đưa lên video, tránh gây nhầm. (Flagger tách riêng "A/B Testing" khỏi "Canary Release" [S7].)
- **"Chỉ cần nhìn bảng điều khiển chung"** → sai: lỗi ở canary bị loãng trong số chung [S12].
- **"Bước nào cũng nên làm tự động"** — không có nguồn khẳng định tuyệt đối; Kubernetes tutorial làm bằng tay, S5/S7 tự động [S3, S5, S7]. Không nêu.
- **"Càng ít người càng tốt"** → sai: canary quá nhỏ/quá ngắn thì không có tín hiệu [S12].
- **"Canary luôn dùng được"** → sai: nhiều hệ thống không chạy được hai phiên bản song song (S4).
- **"Một lệnh thu về xong là hết"** → xem §6 #6.

## 9. Code

Brief không có code trên màn hình. Không viết code; `research/code/README.md` ghi rõ điều này.

## Không tìm được nguồn (phải bỏ khỏi script)

- RFC/đặc tả/paper định nghĩa "canary release" (S5: "no agreed upon standard").
- Từ nguyên "canary" (chim hoàng yến) — chỉ có ở S12 (B), không đưa lên video.
- Con số % lưu lượng / thời gian canary "chuẩn"; ngưỡng lệch "chuẩn".
- Mô hình thống kê quyết định canary xấu/tốt.
- Case study công khai có số liệu về sự cố phát hành toàn vùng.
- NIST/chuẩn an ninh về canary (S11 chỉ nhắc tên).
