# Fact-check — 2026-056-ds56-cong-tac-o-quay-ba-hai

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-11-01
- **Ghi chú 2026-11-11:** vòng 3 đã kiểm lại script v1.2 (concept xóm) — passed, xem mục "Vòng 3" cuối file.
- **Kết quả vòng 1:** **passed** (0 blocker · 0 major · 8 minor) · **Vòng 2 (script v1.1):** **passed** (0 blocker · 0 major · 2 minor mới, N1–N2) — xem mục "Vòng 2" cuối file · **Vòng 3 (v1.2):** **passed** (0 blocker · 0 major)

Phương pháp: mình tự mở lại nguồn, không dựa vào phần tóm tắt của researcher. Bản tải tạm nằm ngoài repo (`/private/var/folders/.../opencode/fc56/`).
- **S1** (OpenFeature, Glossary): webfetch. Có nguyên văn "alternative codepaths within a deployed piece of software, which is conditionally executed at runtime, based on a rule set"; Targeting; Flag Management System; Static-context ("cached evaluations are no longer valid and must be re-evaluated"). Trang giới thiệu đặc tả không hiển thị số phiên bản đặc tả, chỉ có các mức Experimental/Hardening/Stable.
- **Kiểm OpenFeature có phải nguồn cho deploy ≠ release / kill switch / flag debt không:** tải 11 trang đặc tả (glossary, types, flag-evaluation, providers, evaluation-context, hooks, events, tracking, appendix A, D, E). Grep "kill switch", "technical debt", "rollback", "decouple" → **0 kết quả** ở mọi trang; "deploy" chỉ có 1 lần ở flag-evaluation, không liên quan. **Khớp ghi chú của researcher:** cột nguồn của outline không đỡ ba ý trọng tâm.
- **S2** (Flag Evaluation 1.4.10): có nguyên văn "MUST NOT throw exceptions … must always return the default value". Script không dùng.
- **S3** (Microsoft Learn, progressive experimentation; ms.date 2022-08-18, updated_at 2026-09-04): webfetch toàn văn. Có nguyên văn: "The deployment of features is conveniently decoupled from their exposure"; "whether for one user, a small group, or everyone … without having to redeploy"; mục "Quick off switch": "quickly turn off the new functionality in order to roll back to trusted behavior without having to redeploy"; "Most feature flags can be retired once a feature has been rolled out to everyone"; "there may be a set of feature flags that persist for various reasons"; "it needs to be tested and maintained until the option is removed"; "security or maintenance work even without the feature being exposed"; "Not every change requires one". Trang này có nhắc tên hãng ("LaunchDarkly", "Split") ở mục Build vs. buy; script **không** dùng.
- **S4** (Azure App Configuration; ms.date 2026-08-12): có nguyên văn "decouples feature release from code deployment …"; "Instant kill switch – disable a misbehaving feature or dependency in seconds, without redeploying code"; ví dụ EnableNewCheckout "every user instantly falls back". Đây là mô tả tính năng của một dịch vụ; script không dùng "trong vài giây", "tức thì".
- **S5** (Google Cloud ALM flags): có nguyên văn "Ship new code to production with features disabled by default"; "disable problematic features without rolling back binaries"; "propagates instantaneously across all application instances".
- **S6, S7** (AWS): webfetch trả về trang chỉ mục như researcher ghi, nên mình `curl` HTML rồi trích văn bản. S6: "Feature flags allow developers to turn on or off certain features …", "Dark launches allow teams to integrate and test new features in a live environment …", "The specific choice of technique, be it dark launching, two-phase deployments, feature flags, canary releases, or a combination, depends on your unique needs" (khớp ⚠5). S7: "remains hidden from users until you are ready to release it … disable the feature immediately without rolling back the deployment". Script không dựa vào S7 cho chữ "ngay".
- **S8** (Rahman et al., MSR 2016): `curl` PDF + `pdftotext`, nối dòng rồi grep. Có nguyên văn: "quickly disable a new feature that is behaving erratically"; "However they also introduce technical debt and additional maintenance for developers"; mục **4.4 Development Stage**: "Since toggles are designed to be disabled, it is much easier to disable an unstable feature than it is to physically revert the set of changes that compose a feature"; "53% still exist after 10 releases indicating that many linger as technical debt"; "hard to convince a developer to go back and remove them". Dữ liệu Chrome 2010–2015, 39 bản phát hành (release 5 đến 43). Trang 201–211 đối chiếu qua Crossref (doi:10.1145/2901739.2901745). Script **không** dùng con số 53%.
- **S9** (AOSP, Test code within feature launch flags): có nguyên văn "there are new testing policies that you must adhere to: Your tests must cover both enabled and disabled behaviors of the flag." Đây là chính sách của một dự án.
- **S10** (Microsoft Learn .NET, ms.date 2022-04-06): có nguyên văn "deploy new features into a production environment, but restrict their availability"; "quickly deactivating a problem feature, avoiding the risks of a rollback or immediate hotfix"; "reference to a simple `decision object`. It returns a Boolean state of `on` or `off`"; mã `if (featureFlag) … else …`.
- **S11** (Hodgson, martinfowler.com, 09 October 2017, hạng B): có nguyên văn "separating [feature] release from [code] deployment"; "small number of long-lived 'Kill Switches'"; "inventory which comes with a carrying cost"; "we must perform test our artifact in both states"; "it is not necessary to test *every* possible combination".
- **Độ dài:** chạy đúng lệnh bible §6 trong thư mục tập, locale mặc định: `awk -F'|' '/^\| [0-9]/{print $4}' script.vi.md | wc -w` → **306**, dưới trần ≤ 330. Khớp header (306). Ước lượng ~83s + outro ~3s, nằm trong 70–90s; QA sẽ bấm giờ.
- **Liên tục:** đã đọc bảng kịch bản của ds53, ds54, ds55, ds57, ds58 (và nhịp 13 teaser của ds55). Status ds55 và ds57 đang `fact_check: pending`.

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Cách bán chịu cho xóm khác đã dựng xong ở mọi quầy. Chưa quầy nào dám mở." (đổi 2026-11-03; trước: "làng khác") · "Dựng xong · chưa ai dám mở" | Hook (nhịp 1) | ASSUMPTION | — | Nối đúng ý teaser ds55 nhịp 13 ("đã dựng xong ở mọi quầy, mà chưa ai dám mở"). Nhịp 3–4 chứng minh hook: lý do chưa dám mở, rồi lối ra. Không hứa "an toàn tuyệt đối". Hình thì lệch nhẹ với ds55 (xem F6). | minor (F6) | Xem F6 |
| 2 | [2026-11-03: bỏ câu mốc dân số "Thị trấn Đình Sinh năm ấy có gần mười chín nghìn người" + "gần 19.000 người"; concept xóm không dùng số dân] | Nhịp 2 | ASSUMPTION | season-2 §1, §3 | Không còn mốc dân số. | — | — |
| 3 | "Cách bán mới sai ở một quầy thì sửa một quầy." · "Mở cho cả chợ một lượt mà sai thì sai khắp nơi. Muốn thu lại, phải dựng lại từng quầy." | Nhịp 2–3 | ASSUMPTION | S5 (gián tiếp: "issues can occur simultaneously across your entire infrastructure") | Là truyện, nói đúng vấn đề mà flag giải. Cảnh không vẽ chuyện sổ nợ sai cụ thể bao nhiêu. Không có con số. | — | — |
| 4 | "Bác Thiết gắn cho mỗi quầy một cần gạt, nối với nắp đậy cách bán mới. Dựng xong, nắp vẫn đậy. Bà Hai gạt mở ở quầy mình trước. Có chuyện, bà gạt đậy lại, không phải dựng lại quầy." | Nhịp 4 | ASSUMPTION | S5 ("disabled by default"), S3 | Ánh xạ đúng: nắp đậy = flag tắt mặc định; mở ở quầy mình = mở cho một nhóm nhỏ; gạt lại = tắt. **⚠1 giữ đúng ở hình:** dòng ghi lúc đang mở vẫn nằm trong sổ (chỉ bằng hình). Không kể "gạt lại thì sổ tự sạch". Không vẽ mở dần theo bước, không so số đo, nên không lặp ds53. Về ẩn dụ: "quầy" ở đây là đơn vị được mở, còn nhịp 7 nói "nhóm nhỏ người dùng". Nguồn đều cho phép nhắm theo người dùng, nhóm, vùng hay thiết bị (S4, S1 Targeting), nên chấp nhận. | — | — |
| 5 | "Cái giá: quầy nào cũng có hai cách bán, cả hai phải thử. Cần gạt cũ không gỡ thì quầy đầy cần gạt, không ai nhớ cái nào để làm gì." | Nhịp 5 | ASSUMPTION | S3, S8, S9, S11 | Là truyện. Hai vế đều khớp nguồn ở nhịp 9–10. Có chồng chéo với nhịp 10 (xem F4). | minor (F4) | Xem F4 |
| 6 | "Trong hệ thống, cần gạt ấy là **feature flag**, công tắc tính năng. Chương trình mang sẵn cả hai đường chạy; công tắc chọn đường nào chạy, ngay lúc đang chạy." · on-screen `đường cũ` / `đường mới` · "chọn lúc đang chạy" | Nhịp 6 | FACT | S1, S10 | **verified.** "alternative codepaths within a deployed piece of software … conditionally executed at runtime" (S1) và flag bọc một khối mã (S10) đỡ đủ ý. Chỉ nói dạng bật/tắt vì hình là "công tắc"; S1 ghi cờ còn có kiểu chuỗi/số/json, không sai vì không nói "chỉ có hai". Chữ "ngay" làm câu đọc như "tức thì", trái với ý của chính tập (xem F1). | minor (F1) | Xem F1 |
| 7 | "Đưa tính năng lên môi trường thật gọi là **deploy**. Cho người dùng dùng được gọi là **release**. Có công tắc thì hai việc ấy tách rời, và mở được cho một nhóm nhỏ trước." | Nhịp 7 | FACT | S3, S4, S5, S10 (A); S6, S7; S11 (B); S1 Targeting | **verified.** "decoupled from their exposure" (S3), "decouples feature release from code deployment" (S4), "Ship new code to production with features disabled by default" (S5), "deploy … into a production environment, but restrict their availability" (S10). "Một nhóm nhỏ" khớp S3 "one user, a small group, or everyone". Câu "Có công tắc thì tách rời" không nói công tắc là cách duy nhất (S6 xếp flag cạnh dark launch, canary…). Chỉ một vế, không nói tỉ lệ phần trăm. | — | — |
| 8 | "Tính năng lỗi thì tắt công tắc: từ lúc ấy quay về cách cũ, không phải dựng lại bản cũ. Gọi là **kill switch**." · on-screen "*từ lúc ấy*", "không dựng lại bản cũ" | Nhịp 8 | FACT | S3 ("roll back to trusted behavior without having to redeploy"), S5, S8 §4.4, S10; thuật ngữ: S4, S11 | **verified. ⚠1 đạt:** chữ "từ lúc ấy" giữ đúng ý nguồn (quay về hành vi cũ, không hoàn tác việc đã xảy ra). Không nguồn nào nói công tắc hoàn tác được thứ đã xảy ra; script cũng không nói. Hình có vạch "từ lúc tắt" và dòng ghi lúc đang mở vẫn còn. Không có "tức thì/ngay lập tức/trong vài giây". Thuật ngữ "kill switch": nguồn A là S4 (tên một khả năng của dịch vụ, nghĩa "disable a misbehaving feature"), nguồn B S11 dùng cho kill switch dài hạn. Nghĩa trong script khớp S4. | — | — |
| 9 | "Đổi lại, thêm đường phải thử." · on-screen "thêm đường phải thử" | Nhịp 9 | FACT | S9 (A, chính sách dự án), S3 (A), S11 (B) | **verified (dạng nhẹ), quyết điểm researcher để lại: giữ.** Xem mục "Quyết định" bên dưới. Nên thêm S3 vào nhãn nguồn (F3). | minor (F3) | Xem F3 |
| 10 | "Công tắc mở cho mọi người rồi mà không gỡ thì dần thành nợ kỹ thuật." · on-screen "công tắc cũ không gỡ → **nợ kỹ thuật** (`technical debt`)" | Nhịp 9 | FACT | S8 (abstract: "introduce technical debt"; "many linger as technical debt"), S3 ("Most feature flags can be retired once …") | **partially → verified với sắc thái.** Nguồn đỡ chuyện flag phát hành không gỡ thì tồn đọng thành nợ. S3 và S8 cũng nói flag dài hạn có lý do là có thật (⚠3). VO đã chặn bằng "mở cho mọi người rồi" và "dần". Mũi tên "→ nợ kỹ thuật" trên màn hình thì tuyệt đối hơn lời (F2). Brief ghi dùng "dễ thành nợ". | minor (F2) | Xem F2 |
| 11 | "Khác với làng ở chỗ: hai cách bán nằm chung một chương trình. Đường đang tắt vẫn là code phải thử và giữ." · on-screen "đường đang tắt **vẫn là code phải thử và giữ**" · `đã dựng · cần thử · cần giữ` | Nhịp 10 | FACT | S1, S3, S10; vế "phải thử" S9, S11 | **verified** (K1 theo notes §4). S3: "this potential codepath could be reactivated … so it needs to be tested and maintained until the option is removed"; "security or maintenance work even without the feature being exposed" (⚠2 đạt, hiện bằng nhãn "cần thử · cần giữ"). Có nguồn A cho nhịp "Khác với làng" như season-2 §2.1 yêu cầu. Có hai chỗ nhỏ: chồng chéo với nhịp 5 (F4) và từ "code" (F7). | minor (F4, F7) | Xem F4, F7 |
| 12 | "Dựng xong chưa có nghĩa là phải mở. Mở rồi phải đóng lại được." | Câu kết (nhịp 11) | OPINION | S3, S4, S5 | Đúng nguyên văn cột kết của outline hàng 56. Là lời khuyên, đã gắn nhãn OPINION. Đúng về kỹ thuật nếu hiểu "đóng lại" là quay về hành vi cũ (nhịp 8), không phải hoàn tác. Hình cho khách làng khác "lại hàng", không vẽ cảnh "như chưa từng mở". | — | — |
| 13 | "Nhưng rồi… các xóm hỏi: Đình Sinh hứa giao hàng trong bao lâu?" · "Tập sau: Lời hứa với xóm bên" | Teaser (nhịp 12) | ASSUMPTION | outline-s2 hàng 56/57 | Khớp nguyên văn cột "Mầm tập sau" của hàng 56 và tên tập hàng 57. Cast đúng `cast.md`: ông Gốm (tạp dề đen viền đỏ), bà Chè (nón lá), ông Chài (nón chàm, lưới vắt vai); không có đội đưa tin cùng khung. Hình chỉ có ba trong bốn trưởng làng, "các làng hỏi" vẫn đúng. Nhịp 1 của ds57 mở bằng tấm biển "Mọi đơn giao trong ngày" đã có sẵn, nên lời hứa đã tồn tại. Teaser này là truyện, ⚠ của ds57 do ds57 kiểm. | — | — |
| 14 | Outro "Follow kênh và ấn thích để không bỏ lỡ video mới!" | Đuôi tập | — | outro.vi.txt | Đúng cách xử lý bible §5 (render.py tự thêm, không tính vào âm tiết). | — | — |

## Danh sách lỗi và đề xuất sửa

| # | Mức độ | Nhịp | Vấn đề | Đề xuất sửa (scriptwriter quyết câu chữ) |
|---|---|---|---|---|
| F1 | minor | 6 (VO) | "…chọn đường nào chạy, **ngay** lúc đang chạy." Chữ "ngay" dễ đọc thành "tức thì", trái với việc tập tránh "ngay lập tức/tức thì" (S1 static-context cho thấy bản đánh giá đệm phải đánh giá lại; S4/S7 chỉ là mô tả sản phẩm). Màn hình đã viết đúng "chọn lúc đang chạy". | Bỏ "ngay": "…công tắc chọn đường nào chạy, lúc đang chạy." |
| F2 | minor | 9 | VO "dần thành nợ" tương đối an toàn, nhưng mũi tên on-screen "công tắc cũ không gỡ → nợ kỹ thuật" đọc như tuyệt đối. S3/S8 nói có flag dài hạn có chủ đích (⚠3). Brief dự định "dễ thành nợ". | VO: "…thì dễ thành nợ kỹ thuật." On-screen: "công tắc đã mở cho mọi người, không gỡ → **dễ** thành nợ kỹ thuật". |
| F3 | minor | 9, 10 (nhãn nguồn) | Nhãn nhịp 9 ghi `[S9][S11 (B)]` cho "thêm đường phải thử", trong khi S3 (A, tài liệu thực hành chung của Microsoft) là nguồn A gần nhất với ý "đường còn lại vẫn phải thử và giữ". | Đổi nhãn nhịp 9 thành `FACT [S8][S3]; vế "phải thử" [S3][S9][S11 (B)]`. Thêm S3 cho vế "phải thử" ở nhịp 10 (đã có S3). Mô tả video ghi S3 và S9 là link hạng A. |
| F4 | minor | 5 so với 10 | Nhịp 5 (truyện) đã nói "quầy nào cũng có hai cách bán, cả hai phải thử" và cảnh ông Lành thử cả hai cách. Rồi nhịp 10 lại mở bằng "Khác với làng ở chỗ: hai cách bán nằm chung một chương trình", nên điểm khác không rõ: ở làng cũng đã có hai cách trong một quầy. Điểm khác thật là: tấm gỗ sau nắp ở làng chỉ là đồ vật, còn đường đang tắt trong hệ thống vẫn là mã đã dựng, tiếp tục nằm trong chương trình phải thử, phải giữ, kể cả mặt bảo mật/bảo trì (S3). Còn "phải thử" bị nói ba lần (5, 9, 10). | Chọn một: (a) nhịp 5 chỉ giữ vế cần gạt cũ không gỡ (bỏ "hai cách bán, cả hai phải thử") để nhịp 9–10 mới là chỗ nói "phải thử"; hoặc (b) giữ nhịp 5 và sửa nhịp 10 thành "…ở làng, nắp đậy là xong; trong hệ thống, đường đang tắt vẫn nằm trong chương trình, vẫn phải thử và giữ". Số âm tiết còn dư (306 so với trần 330). |
| F5 | minor | 2 (visual), 8 (visual) | Convention: "dấu" chỉ là chữ ký số. Visual nhịp 2 viết "dấu chấm đỏ", nhịp 8 "đánh dấu". Lời đọc và chữ trên màn hình không có "dấu", đúng như ghi chú của script. Chỉ là chữ trong gợi ý hình, nhưng storyboard dễ bê nguyên vào nhãn hình. | Đổi thành "chấm đỏ nhỏ" và "một vạch đứng ghi mốc 'từ lúc tắt'". |
| F6 | minor (liên tục) | 1 (visual) | Visual nhịp 1 ghi "nối hình teaser ds55". Teaser ds55 nhịp 13 lại vẽ **bảng "bán chịu làng khác" phủ vải, chưa ai vén**, và ghi rõ "không vẽ công tắc (để ds56 tự mở)". ds56 vẽ cần gạt nối nắp đậy lên tấm. Hai hình không mâu thuẫn nếu cho vải thành nắp, nhưng cần nối. ds55 đang `fact_check: pending`, hình có thể đổi. | Storyboard: hình đầu ds56 giữ cái bảng phủ vải của ds55, rồi hiện cần gạt/nắp gắn lên (hoặc nắp chính là tấm vải). Kiểm lại với ds55 sau khi ds55 qua fact-check. |
| F7 | minor | 10 | VO dùng "code" ("vẫn là code phải thử và giữ"). Glossary không có mục này, người xem không học IT có thể không rõ. Script đã giải thích bằng hình `đã dựng · cần thử · cần giữ`. | Đổi VO thành "đoạn chương trình" (đã dùng "chương trình" ở câu trước) hoặc giữ "code" và để hình giải thích. Tránh "mã" trơn vì "mã tóm tắt" đã là hash. |
| F8 | minor (ngoài tập) | — | (a) Cột "Nguồn hạng A dự kiến" của outline-s2 hàng 56 ghi "OpenFeature specification", nhưng mình đã mở 11 trang đặc tả và xác nhận không có nội dung về deploy ≠ release, kill switch hay flag debt. (b) Outline hàng 56 không có ⚠ riêng trong "Ghi chú cho người viết" (cũng không có ở 53 và 55). (c) `assets/LICENSES.md` còn là template trống; không có asset bên thứ ba nào được nêu, nên chưa phải lỗi. | Orchestrator: sửa cột nguồn hàng 56 thành "Microsoft Learn (progressive experimentation; feature management), Google Cloud ALM flags, Rahman et al. MSR 2016, AOSP, OpenFeature glossary (định nghĩa flag); Hodgson/Fowler (B)". Thêm ⚠ cho 56: "tắt công tắc quay về hành vi cũ, không hoàn tác việc đã xảy ra; không phải mọi flag đều tạm; 'phải thử cả hai đường' là thực hành khuyến nghị, không phải luật." |

## Quyết định các điểm researcher để lại

1. **"Phải thử cả hai đường" chỉ có AOSP là hạng A?** Không đúng hoàn toàn. Mình đọc lại S3: ngoài S9 (chính sách AOSP), S3 (Microsoft Learn, A) nói đường mã còn lại sau flag "needs to be tested and maintained until the option is removed". S11 (B) nói chung "must perform test our artifact in both states". Quyết định: **giữ** vế này ở dạng nhẹ như script đang viết ("thêm đường phải thử", "đường đang tắt vẫn là code phải thử và giữ"). Điều kiện: không viết thành "luật chung" của ngành, không nói "phải thử mọi tổ hợp" (S11 nói ngược lại), ghi S3 vào nhãn (F3). S9 chỉ dùng như một ví dụ chính thức. Đúng theo ⚠4.
2. **Kill switch dài hạn là có thật:** script không khẳng định điều này trong VO hay chữ trên màn hình. Không cần quyết thêm. Nếu sau này đưa vào thì cần S11 (B) cho cụm "Kill Switch" dài hạn kèm S3/S8 (A, gián tiếp).
3. **Cột nguồn của outline:** xác nhận researcher đúng (F8a). Không phải lỗi script, vì script đã dùng các nguồn A thật. Season-2 §2.1 vẫn đạt.
4. **Hạng nguồn:** S1–S10 là A theo `docs/07` (đặc tả, tài liệu chính thức, paper peer-reviewed). Lưu ý S4/S5/S7 là tài liệu sản phẩm nên chỉ dùng cho "tách dựng–mở" và "tắt không cần dựng lại", đã có S3, S10, S8 độc lập hỗ trợ. S11 là B và chỉ bổ trợ. Mình không phát hiện chỗ nào script dựa riêng vào một nguồn B hay nguồn sản phẩm.

## Kiểm từng ⚠ (season-2 §2.5)

Outline-s2 hàng 56 không có ⚠ riêng (mình đã đọc mục "Ghi chú cho người viết": danh sách ⚠ đi từ 54 sang 57, không có 53, 55, 56). Các ⚠ sau do researcher đề xuất (notes §6) và mình kiểm lại. Thêm ⚠ của ds54 vì liên quan.

| ⚠ / yêu cầu | Ở đâu trong script | Kết quả |
|---|---|---|
| ⚠1 Tắt công tắc ≠ hoàn tác; quay về hành vi cũ từ lúc tắt | Nhịp 4 (visual), 8 (VO "từ lúc ấy", vạch "từ lúc tắt"), 11 | **Đạt.** Không nguồn nào nói hoàn tác; script không nói. Dòng ghi lúc đang mở vẫn nằm trong sổ. |
| ⚠2 Deploy ≠ release không có nghĩa mã chưa mở thì vô hại | Nhịp 10 ("vẫn là code phải thử và giữ", nhãn `đã dựng · cần thử · cần giữ`) | **Đạt** (S3 "security or maintenance work even without the feature being exposed" nằm ở ghi chú; lời đọc không nói mã chưa mở là vô hại). |
| ⚠3 Không phải mọi flag đều tạm | Nhịp 9 ("mở cho mọi người rồi", "dần thành") | **Đạt, với F2** (mũi tên on-screen nên mềm hơn). |
| ⚠4 "Phải thử cả hai đường" là thực hành khuyến nghị, không phải luật | Nhịp 5, 9, 10 | **Đạt** (xem mục Quyết định #1). Không nói "mọi tổ hợp". |
| ⚠5 Flag không thay canary/blue-green | Toàn tập | **Đạt.** Không có câu nào nói thay thế. Nhịp 7 chỉ nói "mở cho một nhóm nhỏ trước", không nói tỉ lệ, so số đo hay mở dần (canary là ds53). |
| ⚠6 Đổi flag cũng cần cẩn thận (S5) | — | **Đạt** (không vào lời đọc, chỉ ở ghi chú). Không có câu nào nói flag "an toàn tuyệt đối". |
| Outline 56: không "đậy lại ngay" như bảo đảm tức thì | Nhịp 8 | **Đạt** (viết "không phải dựng lại"). F1 chỉ liên quan chữ "ngay lúc đang chạy" ở nhịp 6. |
| ⚠54 (rollback khó khi dữ liệu/schema đã đổi) | Không nhắc | **Đạt.** Script không khẳng định kill switch luôn đủ để quay về, chỉ nói quay về cách cũ và không dựng lại bản cũ. Không mâu thuẫn ds54. Hình nhịp 4 để dòng ghi trong sổ vẫn còn. |
| Tách bạch FACT / OPINION / ASSUMPTION | Cột Nhãn | **Đạt.** Nhịp 1–5 và 12 là truyện (ASSUMPTION), 6–10 là FACT, 11 là OPINION. |

## Tiêu chuẩn mùa 2 (season-2 §2)
- **§2.1 Nguồn A cho từng giải pháp:** feature flag (S1, S10), deploy ≠ release (S3, S4, S5, S10), mở nhóm nhỏ (S3, S1 Targeting, S4), kill switch (S3, S5, S8, S10, S4), cái giá nợ flag (S8, S3), cái giá thử (S3, S9). Nhịp "Khác với làng" có S1, S3, S10. **Đạt.** Mình đã tự mở lại tất cả.
- **§2.2 Link nguồn trong mô tả:** publisher-prep cần đưa ít nhất một link hạng A vào caption (đề xuất S3 hoặc S1) và danh sách đầy đủ ở mô tả YouTube/comment ghim, kèm doi:10.1145/2901739.2901745 và S9.
- **§2.4 Độ dài:** 306 ≤ 330. **Đạt.**
- **§2.5 ⚠:** đã kiểm từng mục ở bảng trên.

## Quy ước ẩn dụ
- **Đạt.** "Cần gạt/công tắc" = feature flag (season-2 §5). "Tiếng mõ" chỉ ở nhịp 6. VO và on-screen không có "dấu", "mã tóm tắt", "bảng", "hòm thư", "thẻ tre", "thẻ bài", "số hiệu". Câu dẫn "Trong hệ thống" đúng bible. "Con ấn đỏ" ở nhịp 11 chỉ là hình (như ds52, ds54). Chỉ có F5 (chữ "dấu" trong gợi ý hình).
- Nhân vật đúng `cast.md`; chị Lái (khăn xanh) không đứng cùng Dừa; bà Hai (khăn đen).

## Code
- Không có code trên màn hình. `research/code/README.md` ghi rõ điều này. Mã `if/else` ở S10 chỉ nằm trong nguồn, script không hiện. Thuật ngữ trên màn hình (`feature flag`, `deploy`, `release`, `kill switch`, `technical debt`) là tên khái niệm chuẩn.

## Hook & tiêu đề
- Được nội dung chứng minh: **có.** Hook #1 ("dựng xong, chưa quầy nào dám mở") được nhịp 3–4 chứng minh. Tiêu đề "Công tắc ở quầy bà Hai" được nhịp 4 chứng minh. Không hứa "an toàn tuyệt đối", không clickbait.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII. Không có tên sản phẩm, hãng hay dịch vụ flag (LaunchDarkly, Split, Azure, AWS… chỉ ở sources.md). Không có con số của Chrome hay số liệu về flag.
- [x] Checklist ẩn danh: không áp dụng (không có EXPERIENCE; hư cấu đã gắn ASSUMPTION).
- [x] Checklist bảo mật: không áp dụng (brief ghi không có nội dung tấn công; script không bàn việc kẻ gian đổi công tắc; không có exploit, payload hay CVE).

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 8 (F1–F8)
- **Verdict: passed.** Nên sửa trước hoặc trong lúc làm storyboard: F1, F2 (vài chữ ở VO/on-screen), F4 (làm rõ nhịp "Khác với làng", đáng sửa nhất vì đây là chỗ ẩn dụ không khớp phải rõ nhất), F3 (nhãn nguồn). F5, F6, F7 là ghi chú storyboard hoặc chữ nhỏ. F8 là việc của orchestrator (cột nguồn outline). Sau khi ds55 qua fact-check, đối chiếu lại F6 và mốc dân số (18.000 → "gần 19.000" → 19.000).

---

## Vòng 2 — kiểm lại script v1.1 (2026-11-01)

- **Script đã kiểm:** script.vi.md (v1.1) · **Người kiểm:** fact-checker độc lập · **Kết quả: passed** (0 blocker · 0 major · 2 minor mới).
- **Nguồn mở lại cho chỗ đổi:** S3 (webfetch toàn văn): có nguyên văn "it needs to be tested and maintained until the option is removed", "security or maintenance work even without the feature being exposed", "Most feature flags can be retired once a feature has been rolled out to everyone", "there may be a set of feature flags that persist for various reasons". S8 (curl PDF + pdftotext, nối dòng grep): "However they also introduce technical debt and additional maintenance for developers"; "many linger as technical debt"; "hard to convince a developer to go back and remove them". Các nguồn còn lại (S1, S4, S5, S9, S10, S11) không có chỗ nào đổi nội dung được dùng ở v1.1, giữ kết quả vòng 1.
- **Độ dài:** chạy nguyên văn `awk -F'|' '/^\| [0-9]/{print $4}' script.vi.md | wc -w` trong thư mục tập, locale mặc định → **301** (12 dòng nhịp). Khớp header v1.1 (301), ≤ 330. Ước lượng ~82s ở 220 âm tiết/phút, trong 70–90s.

### Kiểm từng lỗi vòng 1

| # | Kết quả | Chứng cứ |
|---|---|---|
| F1 | **Đã sửa đúng** | Nhịp 6 VO: "công tắc chọn đường nào chạy, lúc đang chạy." (không còn "ngay"). Toàn bảng không có "tức thì/ngay lập tức/trong vài giây". |
| F2 | **Đã sửa đúng** | Nhịp 9 VO "…không gỡ thì **dễ** thành nợ kỹ thuật"; on-screen "công tắc đã mở cho mọi người, không gỡ → **dễ** thành nợ kỹ thuật". Khớp S8 ("many linger", chỉ một dự án) + S3 ("Most feature flags can be retired", flag dài hạn có thật). Giữ ⚠3, không nói "luôn" hay "mọi flag". Không có số 53%. |
| F3 | **Đã sửa đúng** | Nhãn nhịp 9: `FACT [S8][S3]; vế "phải thử" [S3][S9][S11 (B)]`. Nhịp 10: `[S1][S3][S10]; vế "phải thử" [S9][S11 (B)]` (S3 đã nằm ở vế FACT chính của nhịp). Khớp S3 vừa mở lại. |
| F4 | **Đã sửa đúng, rõ hơn** | Nhịp 5 chỉ còn "cần gạt đã dùng xong mà không gỡ…", hết "hai cách bán, cả hai phải thử" và hết cảnh ông Lành thử. Nhịp 10 VO: "Khác với làng ở chỗ: ở làng, nắp đậy là xong. Trong hệ thống, đường đang tắt vẫn nằm trong chương trình, vẫn phải thử và giữ." Vế làng là truyện (nắp đậy, tấm gỗ chỉ là đồ vật nằm yên). Vế hệ thống khớp S1 (alternative codepaths trong phần mềm đã deploy), S3 ("tested and maintained until the option is removed"; bảo mật/bảo trì kể cả khi chưa mở). Hết chồng chéo: "phải thử" còn nói ở nhịp 9 (ngắn, "thêm đường phải thử") và nhịp 10 (giải thích), không còn ở nhịp 5. Giữ dạng nhẹ, không nói "luật chung", không nói "mọi tổ hợp" (⚠4). Cách nói không dựng quá S3: S3 viết về flag giữ lại sau khi đã chuyển hẳn, còn S9/S11 nói thử cả hai trạng thái bật/tắt; hai nguồn gộp lại đỡ câu "đường đang tắt vẫn phải thử và giữ". |
| F5 | **Đã sửa đúng** | Nhịp 2 visual "chấm đỏ nhỏ"; nhịp 8 visual "vạch đứng ghi mốc"; grep "dấu" trong VO, on-screen, visual: 0 kết quả. |
| F6 | **Đã sửa đúng** | Đối chiếu ds55 **v1.2** nhịp 13: "mỗi quầy một tấm biển 'bán chịu làng khác' phủ vải, vải chưa ai vén … Không vẽ công tắc (để ds56 tự mở)". ds56 nhịp 1 giữ biển phủ vải, thêm cần gạt gắn vào vải, vải là cái nắp đậy. Nối hình đúng, không mâu thuẫn. VO hook khớp ý "đã dựng xong ở mọi quầy, mà chưa ai dám mở". |
| F7 | **Đã sửa đúng** | Nhịp 10 VO dùng "chương trình"; VO và on-screen không còn "code" (chỉ nằm trong ghi chú/lịch sử). On-screen nhịp 10 dùng "chương trình" cả hai. |
| F8 | **Đã sửa đúng** | `series/dinh-sinh/outline-s2.md` hàng 56, cột nguồn: liệt kê Microsoft Learn (2 trang), Google Cloud ALM, AWS DL.ADS.4, AWS AppConfig, Rahman et al. MSR 2016, AOSP, Fowler/Hodgson (B); ghi ⚠ "OpenFeature specification chỉ định nghĩa flag/targeting, KHÔNG nói về deploy ≠ release, kill switch hay flag debt". Khớp kết quả vòng 1. |

### Lỗi mới do chỉnh sửa gây ra

Không có blocker hay major. Hai minor nhỏ, ghi chú storyboard:

| # | Mức độ | Nhịp | Vấn đề | Đề xuất |
|---|---|---|---|---|
| N1 | minor | 1 (visual), ghi chú liên tục | Ghi chú trong visual nhịp 1 ("đối chiếu lại khi ds55 xong fact-check, ds55 đang sửa nhẹ") và ghi chú fact-checker ("ds55 v1.1") đã lỗi thời: ds55 nay là v1.2 (nhịp 13 giữ nguyên hình biển phủ vải), nhưng `fact_check` ds55 vẫn `pending`. | Khi làm storyboard, đối chiếu lại hình ds55 nhịp 13 một lần nữa sau khi ds55 qua fact-check; đổi chữ "v1.1" thành "v1.2" trong ghi chú. Không ảnh hưởng nội dung. |
| N2 | minor | 1 so với 4 | Hook (nhịp 1) cho thấy cần gạt đã có ở mọi quầy và bà Hai tay đặt trên cần, trong khi nhịp 3–4 kể bác Thiết mới đóng cần gạt. Đọc như đoạn mở cảnh "nhảy trước" (cold open) nên chấp nhận được, nhưng storyboard cần cho rõ là khung mở đầu nhìn trước, hoặc cho cần gạt hiện lên sau khi VO hook đọc xong (đúng như visual: "rồi ở mỗi quầy hiện thêm một cần gạt"). | Giữ thứ tự visual hiện tại (vải trước, cần gạt hiện sau); cảnh nhịp 4 bác Thiết đóng cần có thể dùng lại hình cần gạt đã hiện ở nhịp 1. |

### Kiểm liên tục và quy ước

- **Dân số:** [bỏ 2026-11-03: concept xóm không dùng số dân].
- **ds55 v1.2:** hình biển phủ vải nối đúng (xem F6). Tên tập sau "Công tắc ở quầy bà Hai" khớp.
- **ds57 hiện tại:** nhịp 1–2 vẫn mở bằng biển "Mọi đơn giao trong ngày", ông Gốm (nay ông Sành), "mười chín nghìn người" (ds57 cần sửa theo concept xóm); teaser ds56 nhịp 12 (ông Sành, bà Thơm, ông Kình cùng bà Hai, "Lời hứa với xóm bên") khớp. Không mâu thuẫn. Cast: chị Lái không đứng chung khung với Dừa; bà Hai (khăn đen); ba trưởng xóm đúng `cast.md`.
- **Quy ước ẩn dụ:** "cần gạt/công tắc" = feature flag (season-2 §5). Không có "dấu", "mã tóm tắt", "bảng", "hòm thư", "thẻ tre", "số hiệu" trong VO, on-screen, visual. Tiếng mõ chỉ ở nhịp 6. Câu dẫn "Trong hệ thống" đúng bible. "Con ấn đỏ" nhịp 11 chỉ là hình. Đạt.
- **⚠ (notes §6):** ⚠1 giữ ("từ lúc ấy", vạch "từ lúc tắt", dòng ghi vẫn trong sổ). ⚠2 giữ (nhịp 10 nhãn `đã dựng · cần thử · cần giữ`). ⚠3 mạnh hơn nhờ "dễ". ⚠4 giữ. ⚠5, ⚠6 giữ. Tách FACT / OPINION / ASSUMPTION vẫn đúng (1–5, 12 truyện; 6–10 FACT; 11 OPINION).
- **PII / bảo mật:** không có EXPERIENCE; không tên hãng/sản phẩm (LaunchDarkly, Split, Azure, AWS…); không có số Chrome; không có nội dung tấn công hay exploit. Đạt.
- **Hook & tiêu đề:** vẫn được nội dung chứng minh (nhịp 3–4); không hứa "an toàn tuyệt đối".

### Tổng kết vòng 2
- Blocker: 0 · Major: 0 · Minor: 2 mới (N1–N2); F1–F8 đã sửa đúng.
- **Verdict: passed.** Có thể sang storyboard. Lưu ý: ds55 và ds57 vẫn `fact_check: pending`; đối chiếu lại hình teaser ds55 nhịp 13 khi ds55 qua fact-check.

---

## Vòng 3 (script v1.2, concept xóm 2026-11-03)

- **Script đã kiểm:** script.vi.md (v1.2) · **Người kiểm:** fact-checker độc lập · **Ngày:** 2026-11-11 · **Kết quả: passed** (0 blocker · 0 major · 0 minor mới; còn 2 ghi chú nhẹ cho storyboard/publisher).
- **Bản so sánh:** v1.1 lấy từ git `ab85508` (bản vòng 2 đã kiểm; `6c04054` là bản v1.2 hiện tại). Diff từng dòng 12 nhịp bảng kịch bản (so khớp nguyên dòng):
  - **Giống hệt:** nhịp 3, 5, 6, 7, 8, 9, 10 (toàn bộ VO, on-screen, visual, nhãn). Mọi khẳng định kỹ thuật (feature flag, deploy ≠ release, kill switch "từ lúc ấy", nợ kỹ thuật "dễ thành", "phải thử và giữ") không đổi một chữ, nên kết quả F1–F8 và kiểm nguồn S1, S3–S5, S8–S11 của vòng 1–2 vẫn còn hiệu lực. Không có khẳng định kỹ thuật mới hoặc đổi nghĩa nên không cần mở lại nguồn; mình không dựa vào tóm tắt, mà dựa vào việc diff chứng minh văn bản được kiểm không đổi.
  - **Đổi (chỉ lớp truyện, toàn ASSUMPTION):**

| Nhịp | Đổi gì | Verdict |
|---|---|---|
| 1 | VO "cho làng khác" → "cho xóm khác"; visual "chợ thị trấn" → "chợ xóm Chợ", biển "bán chịu xóm khác" | OK. Khớp teaser ds55 nhịp 13 hiện tại ("bán chịu cho xóm khác … chưa ai dám mở", biển "bán chịu xóm khác" phủ vải) và outline-s2 hàng 55 cột "Mầm tập sau". |
| 2 | Bỏ câu "Thị trấn Đình Sinh năm ấy có gần mười chín nghìn người."; cartouche → "Làng Đình Sinh"; "chợ thị trấn" → "chợ xóm Chợ"; tờ lệ "cho xóm khác" | OK. Hết mốc dân số (season-2 §1, §3); không còn "thị trấn". VO còn một câu, vẫn đúng ý "sai một quầy thì sửa một quầy". |
| 4 | Chỉ visual: tấm "bán chịu cho xóm khác" | OK. |
| 11 | Chỉ visual: "khách xóm khác" | OK. |
| 12 | VO "các làng hỏi" → "các xóm hỏi"; on-screen "Lời hứa với làng bên" → "Lời hứa với xóm bên"; ông Gốm/bà Chè/ông Chài → ông Sành/bà Thơm/ông Kình | OK. Khớp nguyên văn outline-s2 hàng 56 cột "Mầm tập sau" ("Các xóm hỏi: 'Đình Sinh hứa giao hàng trong bao lâu?'") và tên tập hàng 57 ("Lời hứa với xóm bên"). Cast khớp season-2 §4 (ông Sành tạp dề đen viền đỏ; bà Thơm nón lá; ông Kình nón chàm, lưới vắt vai). |

- **Từ cấm mùa 2:** grep toàn script ("thị trấn", "làng khác", "làng bên", "các làng", "nghìn", "19.000", "ông Gốm", "bà Chè", "ông Chài") → chỉ còn trong dòng "Lịch sử sửa" (mô tả bản cũ), không nằm trong VO, on-screen hay visual. "Khác với làng ở chỗ…" và "ở làng" (nhịp 10) là câu cố định của bible, không phải từ cấm. Cartouche "Làng Đình Sinh" đúng (một làng, nhiều xóm).
- **Độ dài:** chạy nguyên lệnh bible §6 `awk -F'|' '/^\| [0-9]/{print $4}' script.vi.md | wc -w` trong thư mục tập, locale mặc định → **287** (v1.1 chạy lại từ `ab85508` = 301). Khớp header (287), ≤ 330. Ước ~82s ở 220 âm tiết/phút (thực tế ngắn hơn, ~78s; nằm trong 70–90s), chưa gồm outro. Do đã bỏ một câu và đổi VO nên cần thu lại VO cả tập; bấm giờ ở QA.
- **Nhãn FACT / OPINION / EXPERIENCE / ASSUMPTION:** nhịp 1–5, 12 ASSUMPTION; 6–10 FACT có ID nguồn; 11 OPINION (câu kết series, đúng kỹ thuật). Không có EXPERIENCE nên không áp ẩn danh hoá thật; không PII, không tên khách hàng/công ty/sản phẩm/hãng, không số liệu trên màn hình, không code, không nội dung tấn công (luật 9). Đạt.
- **Hook và tiêu đề:** hook nhịp 1 vẫn được nhịp 3–4 chứng minh; "Công tắc ở quầy bà Hai" không clickbait; không hứa an toàn tuyệt đối. Đạt.
- **Teaser:** VO nhịp 12 và on-screen khớp hàng 56/57. Khớp ds57 nhịp 1–2 hiện tại (ông Sành, biển "Mọi đơn giao trong ngày", "Làng giờ có năm xóm"). Không mâu thuẫn.
- **⚠ notes §6:** ⚠1 ("từ lúc ấy", dòng ghi vẫn trong sổ), ⚠2, ⚠3 ("dễ thành"), ⚠4, ⚠5, ⚠6 không đổi, vẫn giữ.

### Ghi chú (không phải lỗi)
- **Storyboard:** (a) hình nhịp 1 phải nối với ds55 nhịp 13 (biển phủ vải, "bán chịu xóm khác"); ds55 hiện v1.3 và `fact_check` vẫn `pending`, nên đối chiếu lại hình khi ds55 qua gate (tiếp N1 vòng 2, "v1.1/v1.2" trong ghi chú script lỗi thời, nội dung không ảnh hưởng). (b) Giữ thứ tự vải trước, cần gạt hiện sau (N2). (c) Ba trưởng xóm đứng chung khung với bà Hai ở nhịp 12 không trùng màu khăn đội đưa tin. (d) Chỉ chữ có trong script mới lên màn hình; không thêm số dân, "thị trấn".
- **Publisher:** caption phải giữ ít nhất một link hạng A (season-2 §2 #2): ưu tiên S3/S4/S5 (Microsoft Learn, AWS) cho deploy ≠ release và kill switch; nêu S8 (MSR 2016) cho nợ kỹ thuật; không dùng OpenFeature làm nguồn cho ba ý trọng tâm (S1 chỉ cho định nghĩa flag). Nhãn "Mùa 2" theo ds30 đã có cơ sở.
- **Phụ thuộc:** ds55 và ds57 `fact_check` vẫn `pending`; không chặn ds56 vì hình/teaser đã khớp chữ hiện tại.

### Tổng kết vòng 3
- Blocker: 0 · Major: 0 · Minor: 0 mới. **Verdict: passed.** Sang storyboard.
