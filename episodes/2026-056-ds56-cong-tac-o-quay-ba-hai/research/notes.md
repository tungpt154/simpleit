# Notes — 2026-056-ds56-cong-tac-o-quay-ba-hai

> Researcher, 2026-11-01. Nguồn: `sources.md` (S1–S11; S1–S10 hạng A, S11 hạng B bổ trợ). Mọi nguồn đã mở và đọc. Không viết script ở đây.
> Lưu ý nguồn: ngoài OpenFeature (đặc tả về **flag và cách đánh giá flag**), các ý "deploy ≠ release", "kill switch" và "flag debt" dựa trên tài liệu chính thức của nhà cung cấp dịch vụ (Microsoft, Google, AWS), AOSP và một bài peer-reviewed (S8). Các tài liệu nhà cung cấp là hạng A theo `docs/07` (docs chính thức) nhưng **mô tả tính năng sản phẩm của chính họ**; fact-checker nên cân nhắc khi dùng câu mang tính "quy tắc chung của ngành".

## 1. Tóm tắt dễ hiểu

- **Feature flag (công tắc tính năng)** là một cơ chế cho phép tác giả ứng dụng định nghĩa các **đường chạy thay thế nằm sẵn trong phần mềm đã dựng**, và đường nào chạy được chọn **lúc đang chạy** theo một bộ luật [S1: "alternative codepaths within a deployed piece of software, which is conditionally executed at runtime, based on a rule set"]. Dạng đơn giản nhất là một trạng thái bật/tắt bọc quanh một khối mã [S10: "a feature flag is a reference to a simple decision object. It returns a Boolean state of on or off"; mã `if (featureFlag) { … } else { … }`]. Cờ không chỉ bật/tắt: đặc tả có nhiều kiểu giá trị (chuỗi, số, cấu trúc) [S1 Flag: "Flags have a type, like string, boolean, json"]. → Trên video chỉ nói dạng bật/tắt, đúng với ví dụ "công tắc".
- **Deploy ≠ release.** Có thể đưa tính năng mới lên môi trường thật mà không cho người dùng dùng: "New features can be built and deployed … without having those features available for broad access. The deployment of features is conveniently decoupled from their exposure" [S3]; "decouples feature release from code deployment" [S4]; "Ship new code to production with features disabled by default" [S5]; "deploy code that remains hidden from users until you are ready to release it" [S7]; "deploy new features into a production environment, but restrict their availability" [S10]. Hodgson (B) gọi đó là "separating [feature] release from [code] deployment" [S11].
- **Mở cho ai là chuyện của công tắc.** Có thể mở cho một người, một nhóm nhỏ, hoặc tất cả, "without having to redeploy" [S3]; "target it to specific users, or roll it out gradually" [S4]; "targeting" = áp luật, ghi đè theo người dùng, hoặc đánh giá theo tỉ lệ [S1]. (Mở dần theo tỉ lệ và so số đo là canary → ds53, không giảng lại ở đây.)
- **Công tắc tắt khẩn (kill switch).** Tính năng lỗi → tắt flag → quay về hành vi cũ mà **không cần dựng lại bản cũ**: "quickly turn off the new functionality in order to roll back to trusted behavior without having to redeploy" [S3]; "Instant kill switch – disable a misbehaving feature or dependency in seconds, without redeploying code" [S4, mô tả một dịch vụ]; "When you disable a feature flag, it's often much faster and less disruptive than deploying a previous version of your application" [S5]; "avoiding the risks of a rollback or immediate hotfix" [S10]; "it is much easier to disable an unstable feature than it is to physically revert the set of changes that compose a feature" [S8 §4.4]. Hodgson: "Ops Toggles … operators can disable or degrade that feature quickly in production if needed" [S11].
- **Cái giá 1 — nợ flag (flag debt).** "They also introduce technical debt and additional maintenance for developers" [S8 abstract]; trong Chrome, "53% still exist after 10 releases indicating that many linger as technical debt" và "it is hard to convince a developer to go back and remove them" [S8] (một dự án, không dùng số). "Most feature flags can be retired once a feature has been rolled out to everyone … delete all references to the flag in code and configuration. It's a good practice to include a feature flag review" [S3]. Hodgson: "Savvy teams view their Feature Toggles as inventory which comes with a carrying cost" [S11 B].
- **Cái giá 2 — thêm đường phải thử và giữ.** Mã sau flag vẫn là mã: "this potential codepath could be reactivated … so it needs to be tested and maintained until the option is removed" [S3]; "dependencies can create security or maintenance work even without the feature being exposed" [S3]. AOSP đặt chính sách: "Your tests must cover both enabled and disabled behaviors of the flag" [S9, chính sách một dự án]; Hodgson (B): phải thử "with the toggle flipped On and flipped Off", và không cần thử mọi tổ hợp [S11].
- **Cái giá 3 — đổi flag cũng là một thay đổi.** Một thay đổi cấu hình flag có thể lan khắp nơi cùng lúc nếu không được phát hành từng bước [S5: "a minor flag configuration change … propagates instantaneously across all application instances. If this feature introduces a regression, issues can occur simultaneously across your entire infrastructure"]. → Dùng cho ⚠ "công tắc không phải thuốc tiên", không đưa vào lời đọc (đã chật, và chạm canary).

## 2. Khẳng định dự kiến trong brief — kết quả

| # | Khẳng định (brief) | Kết quả | Nguồn | Ghi chú |
|---|---|---|---|---|
| 1 | Feature flag: nhiều đường chạy nằm sẵn, chọn lúc chạy theo luật | **verified** | S1, S10 | Định nghĩa từ đặc tả. "Chọn theo luật" đúng; không nói luôn là bật/tắt đơn giản. |
| 2 | Deploy ≠ release | **verified** | S3, S4, S5 (A); S6, S7, S10; S11 (B) | Nhiều nguồn chính thức cùng nói. OpenFeature (outline đề xuất) **không** nói ý này. |
| 3 | Mở trước cho nhóm hẹp | **verified** | S3, S4, S6, S1 (Targeting) | Chỉ nói "mở cho một nhóm nhỏ" trong một câu; mở dần/so số đo = canary ds53. |
| 4 | Kill switch: tắt tính năng lỗi, không dựng lại/không hotfix | **verified** | S3, S4, S5, S8, S10; S7 | Sắc thái: "roll back to trusted behavior" là **hành vi**, không hoàn tác việc đã xảy ra (xem §6 ⚠). "Trong vài giây" chỉ là mô tả sản phẩm (S4) → không dùng như bảo đảm chung. |
| 5 | Cái giá: không dọn → nợ; phải thử cả hai trạng thái; phức tạp | **verified** (nợ) / **partially** (thử cả hai) | S8, S3, S11 / S9, S11 | "Thử cả hai trạng thái": hạng A duy nhất là chính sách AOSP (S9); phát biểu chung ở S11 (B). Ghi trong `sources.md` để fact-checker quyết. |
| 6 | Đóng công tắc có hoàn tác việc đã xảy ra không? Flag có tránh được rủi ro hay dời nó? | **unsupported** (không có nguồn) | — | Không nguồn nào nói "hoàn tác" việc đã xảy ra; S5 cho thấy việc **đổi** flag có thể gây lỗi khắp nơi nếu phát hành hấp tấp. Không đưa vào lời đọc; xem §5. |

Không khẳng định nào bị nguồn bác. Khẳng định 6 chỉ được ghi để tránh viết sai.

## 3. Ánh xạ truyện → kỹ thuật (đối chiếu outline hàng 56 và quy ước mùa 2)

| Truyện | Kỹ thuật | Nguồn A |
|---|---|---|
| Cách bán chịu mới đã dựng ở mọi quầy (teaser ds55) | tính năng mới đã deploy, chưa release | S3, S4, S5 |
| Công tắc ở mỗi quầy, dựng xong vẫn "đậy" | flag mặc định tắt: "disabled by default" | S5, S1 |
| Bà Hai mở ở quầy mình trước | mở cho một nhóm hẹp (targeting) | S3, S4, S1 |
| Có chuyện, đậy lại, không dựng lại quầy | kill switch; tắt flag thay vì dựng lại bản cũ | S3, S4, S5, S8, S10 |
| Công tắc cũ không dọn thì quầy đầy công tắc không ai nhớ | flag debt: xoá flag và mã cũ sau khi xong | S8, S3; S11 (B) |
| (Khác với làng) cả hai cách bán nằm trong cùng một quầy đã dựng | cả hai đường chạy đều nằm trong chương trình, đều phải thử và giữ | S1, S3, S10; S9 (A, dự án), S11 (B) |

Quy ước ẩn dụ: "công tắc" (season-2 §5) = feature flag. Không dùng "dấu", "mã tóm tắt", "bảng", "hòm thư", "thẻ tre", "số hiệu" cho khái niệm khác. Hình "cần gạt nối với nắp đậy sổ bán chịu mới" là gợi ý hình ảnh (đậy/mở), không phải khẳng định kỹ thuật.

## 4. Nhịp "Khác với làng ở chỗ…" — các phương án có nguồn

- **K1 (khuyến nghị): ở làng, cần gạt chỉ đậy một cách bán; trong hệ thống, cả hai cách bán nằm chung trong một chương trình đã dựng, nên đường đang đậy vẫn là mã phải thử và giữ.** Gợi ý: "Khác với làng ở chỗ: hai cách bán nằm chung một chương trình. Đường đang đậy vẫn là mã phải thử và giữ." Nguồn: S1 ("alternative codepaths within a deployed piece of software"), S3 ("it needs to be tested and maintained until the option is removed"; "security or maintenance work even without the feature being exposed"), S10 (khối mã `if/else`), S9 (A, chính sách AOSP: cover both enabled and disabled), S11 (B). Lợi: bẻ đúng hình "công tắc = cầu dao" khiến người xem tưởng tắt là cái gì cũng đã xong; nối được với cái giá "nợ".
- **K2: ở làng gạt cần là thấy ngay ở quầy; trong hệ thống, công tắc thường nằm ở một nơi quản lý riêng, chương trình đọc về (có thể giữ bản đệm).** Nguồn: S1 (Flag Management System: "A source-of-truth for flag values and rules"; static-context: "cached in the library … must be re-evaluated"), S10 ("Feature flag configuration values should also be independent from their codebase"), S5 (rollout cấu hình flag). Hay nhưng dài, dễ kéo sang cache (ds17).
- **K3: ở làng chỉ có hai nấc (đậy/mở); trong hệ thống một flag có thể có nhiều giá trị và luật (theo người, theo tỉ lệ).** Nguồn: S1 (Variant, Values, Targeting, Fractional Evaluation), S4. Có nguồn nhưng hơi lệch trọng tâm "deploy ≠ release".
- **K4 (dự phòng): không phải mọi thay đổi đều cần flag.** Nguồn: S3 ("Not every change requires one, so it's a judgment call"). Có thể dùng nếu K1 dài.

Bible yêu cầu **một** câu (3–5 giây). K1 chính xác nhất về sắc thái; K4 là phương án ngắn nếu cần.

## 5. Đề xuất sửa outline / brief (chỗ nguồn bác hoặc làm yếu cách viết)

1. **[major] Cột "Nguồn hạng A dự kiến" của outline: "OpenFeature specification" không đủ.** Đã đọc: đặc tả chỉ định nghĩa flag, targeting, API đánh giá, provider, hook, event. **Không** có nội dung về deploy ≠ release, kill switch hay flag debt. Ba ý trọng tâm của tập nằm ở S3–S8, S10. Đề nghị cập nhật cột nguồn của outline hàng 56 (ngoài phạm vi tập này — ghi trong script "Lưu ý ngoài tập").
2. **[major] "Mở rồi phải đóng lại được" (câu kết nháp).** Giữ được như **lời khuyên/ý kiến** (OPINION), nhưng "đóng lại" nghĩa là **quay về hành vi cũ từ lúc ấy** [S3], không phải hoàn tác việc đã xảy ra lúc đang mở. Không nguồn nào nói công tắc hoàn tác được việc đã làm. Đừng vẽ/kể "đậy công tắc thì mọi thứ về như chưa từng mở".
3. **[minor] "Có chuyện thì đậy lại ngay, không cần dựng lại quầy" (outline).** "Ngay" quá mạnh nếu hiểu là tức thì ở mọi nơi: S4, S7 là mô tả một dịch vụ; S1 cho thấy chương trình phía người dùng có thể giữ bản đánh giá đệm (cached) và phải đánh giá lại. Nên viết "không phải dựng lại" thay vì "ngay lập tức".
4. **[minor] "Trọng tâm … không lặp canary (tập 53)".** Giữ: chỉ một câu "bà Hai mở ở quầy mình trước"; không nói so số đo, mở dần theo tỉ lệ.
5. **[minor] Outline "(công tắc cũ không dọn thì quầy đầy công tắc không ai nhớ)".** Có nguồn cho nợ [S8, S3, S11] nhưng không nên nói "công tắc cũ **luôn** phải dọn": có flag dài hạn có chủ đích [S3: "a set of feature flags that persist for various reasons"; S8: loại long-term business toggles; S11 (B): long-lived Kill Switches]. Viết "không dọn thì **thành nợ**" hoặc "mở cho mọi người rồi, nên gỡ" (đúng với flag phát hành tạm).
6. **[minor] Pillar.** Outline không nêu pillar; docs/02 mô tả SWE = "Phần mềm & Engineering"; mùa 1–2 có 23 tập SYS và 7 tập SEC trong `status.yaml` đã có. Đề xuất `SWE` cho tập này vì trọng tâm là thực hành phát hành, không phải trade-off kiến trúc; orchestrator có thể đổi sang `SYS` nếu muốn đồng nhất chương IV.

## 6. Kiểm các ⚠ của tập 56

Mục "Ghi chú cho người viết" của outline-s2 **không có ⚠ riêng cho tập 56** (có cho 31–54, 57–60; không có 55 và 56). Researcher đề xuất các sắc thái sau (cần fact-checker ghi đã kiểm):

- **⚠1 Tắt công tắc ≠ hoàn tác:** quay về hành vi cũ, không đảo ngược việc đã xảy ra [S3: "roll back to trusted behavior"; không nguồn nào nói khác]. Truyện không được kể "gạt lại thì sổ nợ sai tự sạch".
- **⚠2 Deploy ≠ release không có nghĩa mã chưa dựng thì vô hại:** mã đã dựng vẫn có thể gây việc bảo mật/bảo trì dù chưa mở [S3: "security or maintenance work even without the feature being exposed"].
- **⚠3 Không phải mọi flag đều tạm:** có flag tồn tại lâu có lý do [S3, S8]; nói "không dọn thì dễ thành nợ".
- **⚠4 "Phải thử cả hai đường" là thực hành khuyến nghị:** nguồn A là chính sách AOSP [S9]; nguồn chung ở hạng B [S11]. Không nói thành luật; không nói phải thử mọi tổ hợp [S11].
- **⚠5 Flag không thay thế canary/blue-green:** S6 xếp flag cạnh dark launch, two-phase deployment, canary như các kỹ thuật bổ trợ; không nguồn nào nói thay thế.
- **⚠6 Đổi flag cũng cần cẩn thận:** [S5] đổi cấu hình flag một lượt có thể làm lỗi lan khắp nơi cùng lúc. Chỉ ở ghi chú, không vào lời đọc.

## 7. Ví dụ thực tế (cho mở đầu / câu đối chiếu)

- Ví dụ mở đầu theo brief là chuyện làng (cách bán chịu mới, quầy bà Hai) — `ASSUMPTION`, hư cấu, nối teaser ds55.
- **Ví dụ thật có nguồn A, không nêu tên sản phẩm trên video:** S4 — nhóm đưa thanh toán mới sau một flag "EnableNewCheckout"; nếu tỉ lệ lỗi tăng, người trực tắt flag và mọi người quay về luồng cũ mà không dựng lại (ví dụ minh hoạ trong tài liệu, không phải sự cố có thật). S8 — Chrome dùng hàng nghìn flag, và nhiều flag phát hành còn nằm lại sau nhiều bản (nợ flag); số liệu thuộc một dự án, **không** đưa số lên video.
- Không dùng sự cố công khai cụ thể có liên quan flag: Fowler (S11) trỏ tới một bài ngoài mà researcher chưa mở (xem `sources.md` "Không tìm được nguồn"); thêm tên công ty cũng vi phạm bible §7.6.

## 8. Hiểu lầm phổ biến & sắc thái

- **"Feature flag = chỉ là cái `if`"** → mã dạng `if/else` là cách đơn giản nhất [S10], nhưng thực tế còn có nơi quản lý flag, luật nhắm đối tượng, cấu hình đổi lúc chạy [S1, S4]. Video không dạy cách cài.
- **"Có flag là an toàn"** → flag giúp tách dựng/mở và tắt nhanh, nhưng thêm đường phải thử [S9, S11], mã vẫn phải giữ [S3], và đổi cấu hình flag có thể lan nhanh [S5].
- **"Deploy và release là một"** → với flag, tách được [S3, S4, S5]. Không phải mọi hệ thống đều dùng flag; flag là **một** trong nhiều kỹ thuật phát hành từng bước [S6].
- **"Tắt flag = rollback"** → tắt flag đưa **hành vi** về cũ [S3]; rollback bản dựng là việc khác (dựng lại bản cũ) [S5]. Có chỗ tắt flag không đủ (ví dụ thay đổi dữ liệu/lược đồ đã xảy ra) — nguồn A trực tiếp: **không tìm thấy**; nhắc ds54 là chuyện dữ liệu dùng chung chỉ ở mức "nhắc ds54, không giảng".
- **"Flag nào cũng phải xoá"** → flag tạm (release) nên xoá sau khi xong [S3, S11]; flag dài hạn có lý do là có thật [S3, S8].
- **"Kill switch nghĩa là tính năng lỗi không còn gây hại"** → chỉ dừng tính năng từ lúc tắt; không nguồn nào nói về những gì đã xảy ra trước đó.
- **"Flag là chuyện giao diện"** → S3: "While feature flags are often thought of in terms of user interface features, they can also easily be used for changes in architecture or infrastructure."

## 9. Code

Brief không có code trên màn hình. Không viết code; `research/code/` để trống (xem README).

## Không tìm được nguồn (phải bỏ khỏi script)

- Xem `sources.md` mục "Không tìm được nguồn". Tóm tắt: OpenFeature làm nguồn cho deploy ≠ release/kill switch/flag debt; "tắt công tắc hoàn tác việc đã xảy ra"; "tắt trong vài giây/ngay lập tức" như bảo đảm chung; mọi số liệu về flag; tên sản phẩm/hãng; sự cố cụ thể có flag (Knight Capital…); "flag thay thế canary/blue-green"; trang Google "gradual rollout/decommission" chưa mở.
