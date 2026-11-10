# Fact-check — 2026-054-ds54-khong-quay-lai-duoc

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-11-01
- **Ghi chú 2026-11-10:** v1.2 (concept xóm) đã kiểm lại ở "Vòng 3" cuối file: passed.
- **Kết quả:** **passed** (0 blocker · 0 major · 8 minor)

## Phương pháp (mình tự mở lại nguồn, không dựa vào tóm tắt của researcher)
Tải bằng `curl` vào `/private/var/folders/xd/zgc3m4b52fsbp6cf70w3qptc0000gp/T/opencode/fc54/` (ngoài repo), chuyển PDF bằng `pdftotext`, bỏ thẻ HTML, rồi tìm từng câu trích bằng chuỗi nguyên văn (có chuẩn hoá khoảng trắng và ký tự ghép ﬁ/ﬃ/ﬀ của PDF).
- **S1** (AWS whitepaper *Blue/Green Deployments on AWS*, PDF): có nguyên văn các câu sau.
  - Định nghĩa: "The fundamental idea behind blue/green deployment is to shift traffic between two identical environments…", "The blue environment represents the current application version serving production traffic", "the green environment is staged running a different version", "After the green environment is ready and tested, production traffic is redirected from blue to green", "If any problems are identified, you can roll back by reverting traffic back to the blue environment", "near zero-downtime".
  - Cách truyền thống: "Rollback isn't easy because it's implemented by redeployment of an earlier version from scratch. This process takes time…". Các câu "Redeployment in traditional data centers…", "due to the cost and effort of provisioning additional resources" cũng có.
  - Rollback: "This ability to simply roll traffic back to the operational environment is a key benefit", "You can roll back to the blue environment at any time during the deployment process".
  - Cái giá và dỡ: "Once the deployment succeeds, you decommission the blue environment and stop paying for the resources it was using", "scale out the green … scale the blue environment back in".
  - Dữ liệu: "Both the blue and green environments need up-to-date data", "have both the green and blue environments share the same data stores", "decouple schema changes from the code changes", "Database updates must be backward compatible, so the old version of the application can still interact with the data", "Schema modifications in the second approach are often deletive… After this removal, the earlier application version is no longer operational".
  - DNS: "DNS Time to Live (TTL) determines how long clients cache query results. However, with earlier clients and potentially clients that aggressively cache DNS records, certain sessions may still be tied to the previous environment", "you should take into consideration how quickly can you complete a rollback", "Although rollback can be challenging".
  - Đầu tài liệu có "This whitepaper is for historical reference only. Some content might be outdated…", ngày 2021-09-29.
- **S2** (Fowler): có nguyên văn "two production environments, as identical as possible", "switch the router", "rapid way to rollback", "missed transactions", "Databases can often be a challenge…", "separate the deployment of schema changes from application upgrades", "foggy combination". Ngày trang 1 March 2010; mục Updates ghi 2015-06-05 thêm đoạn về cơ sở dữ liệu.
- **S3** (CodeDeploy User Guide): có "provisions your new application version alongside the old version before rerouting your production traffic", "switching back … is faster and more reliable. That's because traffic can be routed back to the original instances as long as they have not been terminated. With an in-place deployment, versions must be rolled back by redeploying the previous version", "An optional wait time occurs for activities such as application testing", "can be terminated or kept running". Câu "faster and more reliable" gắn với nền tảng **EC2/On-Premises** (xem F7).
- **S4**: có TERMINATE ("terminated after a specified wait time") và KEEP_ALIVE. **S6**: có `scaleDownDelaySeconds` và khung *Important* về "propagation delay" (mặc định 30, không dùng trong script). **S5** đã mở, đúng như `sources.md`, nhưng script không dẫn.
- **Mình mở thêm (ngoài danh sách researcher):**
  - AWS Elastic Beanstalk "Blue/Green deployments": "do not terminate your old environment until the DNS changes are propagated and your old DNS records expire. DNS servers don't always clear old records from their cache based on the time to live (TTL)". Trang còn nói blue/green đòi môi trường chạy độc lập với cơ sở dữ liệu production.
  - RFC 1035 §3.2.1: TTL là "the time interval that the resource record may be cached before the source of the information should again be consulted".
  - Hai nguồn này củng cố nhịp 11 bằng nguồn A **hiện hành** (xem F1).
- **Độ dài:** chạy đúng lệnh bible §6 trong thư mục tập, locale mặc định: `awk -F'|' '/^\| [0-9]/{print $4}' script.vi.md | wc -w` → **311**, ≤ 330 (khớp header). Đếm bằng `LC_ALL=C` hoặc Python `split()` ra 303; số quy định là 311. **Đạt.**
- **Liên tục:** đã đọc script ds53, ds55–ds60 (cột nhịp 2 và nhịp 1/12).

## Quyết định về các điểm researcher để lại cho fact-checker
| Điểm | Quyết định |
|---|---|
| S1 (AWS whitepaper, tự ghi "historical reference only") có đủ hạng A không? | **Chấp nhận là A, có điều kiện.** (a) Nhãn "historical" nói tới kỹ thuật theo dịch vụ AWS, còn script chỉ dùng nguyên lý chung. (b) Mọi khẳng định kỹ thuật ở nhịp 7–9 đều có nguồn hiện hành khớp: S3 (tài liệu AWS còn cập nhật), S2, S6; nhịp 11 có thêm tài liệu Elastic Beanstalk và RFC 1035 mình vừa mở. (c) Nhịp 10 (dữ liệu) chỉ S1 (A) và S2 (B) đỡ. Cả hai khớp nhau và khớp trang Elastic Beanstalk, nên chấp nhận nhưng ghi F1. Không nguồn nào ngoài nhà cung cấp định nghĩa blue-green; Fowler (B) là nguồn khái niệm kinh điển. Đây là tình huống không có RFC, không hạ chuẩn ngầm. |
| Caption phải có ít nhất một link A (season-2 §2.2) | Đặt **S3** (còn hiện hành) và **S1** lên đầu; S2 ở danh sách đầy đủ. Việc của publisher-prep. |
| "Tốn gấp đôi" (outline) | Đồng ý bỏ. S1 còn nói có thể tăng green dần và giảm blue dần. Script dùng "tốn thêm một môi trường": **đúng**. |
| S1 nói nếu không dùng chung được kho dữ liệu thì phải đồng bộ hai chiều ("generally complex"); có cần đưa vào không? | **Không bắt buộc.** Đó là hướng khác, ngoài phạm vi 90 giây. Chỉ cần lời đọc không nói "luôn luôn dùng chung" (xem F3). |
| "Giữ bên cũ một thời gian rồi mới dỡ" nói như thực hành | Chấp nhận với chữ "thường" (F2). |

## Khẳng định
| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Quầy mới trục trặc. Quầy cũ thì đã dỡ rồi." · on-screen "Quầy mới trục trặc · quầy cũ đã dỡ" | Nhịp 1 (hook) | ASSUMPTION | brief | Truyện. Được nhịp 3 chứng minh (quầy cũ dỡ thì phải dựng lại từ đầu), nhịp 4–10 trả lời. Không hứa "không bao giờ lỗi" hay "quay lại tức thì". | — | — |
| 2 | [2026-11-03: bỏ câu mốc dân số "Thị trấn Đình Sinh năm ấy có mười tám nghìn người" và cartouche "18.000 người"; concept xóm không dùng số dân] | Nhịp 2 | ASSUMPTION | season-2 §1, §3 | Không còn mốc dân số. | — | — |
| 3 | "Mỗi lần đổi quầy, làng dỡ dãy cũ rồi dựng dãy mới ngay chỗ ấy." | Nhịp 2 | ASSUMPTION | S1 (Introduction) | Hình của cách truyền thống "redeploy lên cùng bộ tài nguyên": đúng ý S1 ("Redeployment in traditional data centers is typically done on the same set of resources"). | — | — |
| 4 | "Lần này quầy mới có chỗ lỗi. Muốn bán như cũ, phải dựng lại dãy cũ từ đầu. Cả chợ ngồi chờ." · "dựng lại dãy cũ từ đầu" | Nhịp 3 | ASSUMPTION | S1 | Khớp "redeployment of an earlier version from scratch. This process takes time, making the application potentially unavailable for long periods". Chú Tào lục kho khớp ds53 nhịp 12 (chú Tào lục sau bao thóc tìm quả cân cũ). | — | — |
| 5 | "Cụ Bá ra lệ: dựng dãy mới ngay cạnh dãy cũ. Dãy mới bán thử cho vài người làng. Ổn rồi, người chỉ lối ở đầu chợ dẫn khách sang. Dãy cũ cứ để nguyên, có chuyện thì dẫn khách về." | Nhịp 4 | ASSUMPTION | S1, S3 | Ánh xạ đúng: alongside (S3), validate with test traffic (S1), redirect (S1), keep blue / roll back (S1, S3). "Bán thử cho vài người làng" dễ lẫn với canary ds53 (F4). | minor (F4) | Xem F4 |
| 6 | "Cái giá: phải nuôi hai dãy quầy một thời gian. Chắc ổn rồi mới dỡ dãy cũ." · "Vài ngày sau thợ dỡ dần dãy cũ" | Nhịp 5 | ASSUMPTION | S1, S4 | Khớp "cost and effort required to provision additional resources" và decommission sau khi thành công. "Vài ngày" nằm ở visual, là thời gian của truyện (F6). | minor (F6) | Xem F6 |
| 7 | "Hai dãy dùng chung một cuốn sổ. Sổ mà đổi kiểu bỏ ô, dãy cũ đọc không nổi. Dẫn khách về cũng vô ích." | Nhịp 6 | ASSUMPTION | S1 | Truyện, ánh xạ đúng "deletive … the earlier application version is no longer operational". Hình ông Lành gạch một ô khớp. "Cuốn sổ" = database (bible). | — | — |
| 8 | "Trong hệ thống, đây là blue-green deployment: hai môi trường giống nhau, một cái đang phục vụ, một cái dựng sẵn bản mới. Thử xong thì chuyển lưu lượng sang." | Nhịp 7 VO | FACT | S1, S3, S2 | **verified.** Sát nguyên văn S1; S3 "alongside … before rerouting"; S2 "as identical as possible … switch the router". | — | — |
| 9 | `blue` = đang phục vụ · `green` = dựng sẵn bản mới · chuyển lưu lượng | Nhịp 7 on-screen | FACT | S1, S2 | **verified.** Đúng S1 tại thời điểm trước khi chuyển. S2: vai đổi qua mỗi đợt. Nhãn chỉ là nhãn vai trò, nhịp 8 vẽ mũi tên green→blue nên cần giữ rõ thời điểm (F5). | minor (F5) | Xem F5 |
| 10 | "Có chuyện thì chuyển ngược về." · mũi tên green→blue · `rollback` | Nhịp 8 | FACT | S1, S2, S3 | **verified.** S1 "roll back by reverting traffic back to the blue environment"; S2 "switch the router back". | — | — |
| 11 | "Nhanh hơn cài lại bản cũ từ đầu" | Nhịp 8 | FACT | S1, S3, S2 | **verified.** So với "redeployment of an earlier version from scratch. This process takes time" (S1), "faster and more reliable" (S3, riêng nền EC2/On-Premises), "rapid way to rollback" (S2). Không nói "tức thì" hay "gấp N lần". Nhịp 11 bổ sung đúng rằng không tức thì. | — | Xem F7 (ghi chú phạm vi S3) |
| 12 | "miễn là bên cũ chưa bị dỡ" · ⚠ | Nhịp 8 | FACT | S3 | **verified.** Nguyên ý "as long as they have not been terminated". | — | — |
| 13 | "Giữ bên cũ một thời gian rồi mới dỡ." · "Giữ bên cũ một thời gian → rồi dỡ" | Nhịp 9 | FACT | S4, S6, S1 | **verified, có hạn chế.** S4: TERMINATE sau thời gian chờ, KEEP_ALIVE giữ chạy. S6: chờ `scaleDownDelaySeconds` rồi mới thu bản cũ. S1: decommission sau khi thành công. Câu nói như quy tắc chung. Riêng S6, lý do ghi trong tài liệu là để các node kịp lan truyền quy tắc chuyển lưu lượng, không phải để sẵn sàng quay lại. Không dẫn S6 làm lý do "để còn quay lại". | minor (F2) | Xem F2 |
| 14 | "Giá: tốn thêm một môi trường." · "tốn thêm" · không có con số | Nhịp 9 | FACT | S1 | **verified.** "cost and effort required to provision additional resources". Không nói "gấp đôi". Có hạn chế: S1 cho phép tăng/giảm dần, nên đúng trong lúc giữ cả hai. | — | — |
| 15 | "Chỗ khó là dữ liệu dùng chung." · `shared data` · `database` | Nhịp 10 | FACT | S1, S2 | **verified.** S1: cả hai bên cần dữ liệu mới, thường dùng chung kho dữ liệu; kho có cấu trúc "typically require additional considerations". S2: "Databases can often be a challenge". Câu nói như "luôn dùng chung" (F3). | minor (F3) | Xem F3 |
| 16 | "Đổi cấu trúc kiểu bỏ bớt thì bản cũ không chạy được." · "đổi kiểu bỏ bớt → bản cũ không chạy" | Nhịp 10 | FACT | S1 | **verified** ("deletive … no longer operational"). Lưu ý bối cảnh: S1 đặt bước bỏ ở **sau** khi chuyển mã. Đây là thiết kế hợp lệ khi không còn cần quay lại (F3). | minor (F3) | Xem F3 |
| 17 | "Nên đổi sao cho bản cũ vẫn dùng được." | Nhịp 10 | FACT | S1, S2 | **verified.** "backward compatible, so the old version … can still interact with the data" · S2 "change the schema to support both the new and old version". | — | — |
| 18 | "đổi kiểu thêm → bản cũ vẫn chạy" · đèn xanh | Nhịp 10 on-screen + visual | FACT | S1 | **partially.** S1 nói thêm trường thì bản cũ vẫn tương tác được nếu mã bản cũ bỏ qua trường lạ, và cảnh báo "Your additive changes can bring down the earlier application because of an undocumented issue…". Viết tuyệt đối "vẫn chạy" là quá chắc. VO không nói vậy. | minor (F3) | Xem F3 |
| 19 | "Khác với làng ở chỗ: người chỉ lối giơ tay là khách sang ngay." | Nhịp 11 vế làng | ASSUMPTION | — | Truyện, đối chiếu để cho thấy chỗ không khớp. | — | — |
| 20 | "Chuyển qua DNS thì vẫn có phiên còn dính bên cũ" · `DNS` · `TTL` | Nhịp 11 | FACT | S1; mình đối chiếu thêm Elastic Beanstalk docs và RFC 1035 §3.2.1 | **verified.** Giới hạn đúng ở DNS, khớp bước K1. S1 dùng "may still be tied", còn VO nói chắc hơn, nên thêm "có thể" (F1). Không khái quát cho mọi cách chuyển. | minor (F1) | Xem F1 |
| 21 | "nên chuyển, cả chuyển ngược, không tức thì." | Nhịp 11 | FACT | S1 | **verified** (suy từ "how quickly can you complete a rollback … rollback can be challenging" trong đoạn DNS). Câu nằm sau "Chuyển qua DNS" nên không khái quát. Khớp với nhịp 8 ("nhanh hơn", không "tức thì"). | — | — |
| 22 | Biểu tượng "dùng đến ngày…" (ds31) cạnh mũi tên còn trỏ vào blue | Nhịp 11 visual | ASSUMPTION | ds31 | Khớp ds31 nhịp 6, 12: trang "dùng đến ngày…" = TTL, tối đa. Không giảng lại TTL. | — | — |
| 23 | "Muốn quay lại được thì đừng dỡ đường cũ khi chưa chắc đường mới." | Nhịp 12 | OPINION (đúng về kỹ thuật) | S3, S1 | Khớp outline hàng 54. Đã đánh dấu OPINION. Không nói quá: không "đảm bảo quay lại". Nhịp 10 đã nêu thêm chuyện dữ liệu. | — | — |
| 24 | "Nhưng rồi… muốn thêm ô 'xóm' vào sổ nợ, mà hai dãy quầy dùng chung một cuốn sổ." (đổi 2026-11-03; trước: ô 'làng') · "Tập sau: Đổi mẫu sổ khi chợ đang mở" | Nhịp 13 | ASSUMPTION | outline hàng 54/55 | Khớp cột "Mầm tập sau" hàng 54 và tên hàng 55. Khớp ds55 nhịp 1 (ông Lành, bút lông, ô trống cạnh ô "tên", chợ vẫn đông). Không lộ expand/contract. | — | — |
| 25 | Outro "Follow kênh và ấn thích để không bỏ lỡ video mới!" | Đuôi tập | — | `outro.vi.txt` | Đúng nguyên văn `series/dinh-sinh/outro.vi.txt`, không tính vào số âm tiết. | — | — |

## Danh sách lỗi và đề xuất sửa
| # | Mức độ | Nhịp | Vấn đề | Đề xuất sửa (scriptwriter quyết câu chữ) |
|---|---|---|---|---|
| F1 | minor | 11 (VO + nguồn) | (a) S1 viết "certain sessions **may** still be tied" còn VO nói "thì vẫn có phiên còn dính bên cũ" (chắc hơn). (b) Nguồn A duy nhất đã liệt kê cho vế DNS là S1, mà S1 có nhãn "historical reference only". Mình đã mở được hai nguồn A hiện hành khớp ý (xem Phương pháp). | (a) "…thì có thể còn phiên dính bên cũ…" (b) Researcher/publisher: thêm vào `sources.md` tài liệu Elastic Beanstalk blue/green (câu "do not terminate your old environment until … old DNS records expire" và "DNS servers don't always clear old records … based on the TTL") và RFC 1035 §3.2.1 (TTL = thời gian tối đa được nhớ). |
| F2 | minor | 9 (VO) | "Giữ bên cũ một thời gian rồi mới dỡ" nói như quy tắc chung. Nguồn nói công cụ **cho phép** đặt (S4), và lý do ghi trong S6 là propagation, không phải để quay lại. | Đổi thành "Thường giữ bên cũ một thời gian rồi mới dỡ." (hoặc "có thể giữ"). Không dẫn S6 làm lý do "để còn quay lại". |
| F3 | minor | 10 (VO + on-screen) | (a) Dòng nhỏ "đổi kiểu thêm → bản cũ vẫn chạy" và đèn xanh quá chắc: S1 nói bản cũ phải bỏ qua được trường thừa, nếu không thay đổi thêm vẫn có thể làm sập bản cũ. (b) "dữ liệu dùng chung" ngầm hiểu luôn dùng chung (S1: "Broadly… share the same data stores"; trường hợp không chung được thì phức tạp). (c) S1 đặt bước bỏ **sau** khi chuyển mã, là hợp lệ khi không còn cần quay lại. Câu "Nên đổi sao cho bản cũ vẫn dùng được" đúng, nhưng có thể bị hiểu là "bỏ bớt là sai". ds55 sẽ xử lý. | (a) "đổi kiểu thêm → **thường** bản cũ vẫn chạy" và đèn xanh vừa (không tuyệt đối). (b) "Chỗ khó là dữ liệu **thường** dùng chung." (c) Tuỳ chọn: thêm "khi còn cần quay lại" vào dòng nhỏ về bỏ bớt, ví dụ "bỏ bớt → bản cũ không chạy (quay lại không trọn)". |
| F4 | minor (khái niệm, ds53) | 4 (visual) | "Dãy mới bán thử cho vài người làng" dễ làm người vừa xem ds53 tưởng đây là canary (thử với một phần khách thật). S1 phân biệt "test traffic" trước khi chuyển và "very small fraction of production traffic" (canary). Ở ds54, thử là ở môi trường dựng sẵn, rồi mới chuyển cả khách. | Storyboard: vẽ người thử là người làng đến mua thử, không phải một phần khách đang xếp hàng; sau thử mới đổi hướng cả hàng khách. Không thêm chữ "canary" trong tập (đúng brief). |
| F5 | minor (diễn đạt) | 7 (on-screen) | `blue` = đang phục vụ, `green` = dựng sẵn: đúng lúc **trước** khi chuyển. Nhịp 8 vẽ mũi tên về blue và nhịp 10–11 giữ nhãn cũ. Nếu để nguyên, người xem có thể hiểu blue luôn là "đang phục vụ". Notes §6 đã nêu màu chỉ là vai trò. | Thêm "(trước khi chuyển)" hoặc "lúc đầu" vào on-screen nhịp 7; hoặc ghi chú storyboard giữ rõ thời điểm. |
| F6 | minor (liên tục, độ dài) | 3, 4, 5, 11, header | (a) **Giờ:** bảng chạy tới 85–90s cho nhịp cuối, cộng outro ~3s thành ~93s, trong khi header ghi ~85s + 3s. Nhịp 7 gói 32 âm tiết trong 8s (nhanh nhất bảng). (b) Visual nhịp 5 "Vài ngày sau" gợi một khoảng thời gian điển hình. (c) Nhịp 3: "cùng hình quả cân cũ" gây rối, vì ds53 nhịp 12 là quả cân, còn ds54 dựng lại cột và ván. Đã đối chiếu ds53 (chú Tào lục kho), nay đã khớp. (d) "Người chỉ lối ở đầu chợ" là hình mới, gần với "ông Cổng, trạm ở cổng" (ds36, cũng "chỉ đường") và với "sổ ở đình" của DNS (ds31); cần phân biệt khi dựng. (e) Header vẫn ghi "chưa đọc script ds53". | (a) Nén mốc thời gian về ~85s hoặc ghi lại giờ ước lượng cho khớp; QA bấm giờ. (b) Đổi "Vài ngày sau" thành "Sau một thời gian". (c) Ghi rõ trong visual: "quả cân cũ" chỉ là nhắc ds53 bằng một chi tiết nhỏ; câu chuyện là dãy quầy. (d) Storyboard: người chỉ lối đứng cạnh hai dãy, không đứng ở trạm cổng; DNS luôn là sổ ở đình với "dùng đến ngày…". (e) Cập nhật header cho đúng. |
| F7 | minor (nguồn) | 8 (nguồn) | S3 giới hạn "faster and more reliable" cho nền EC2/On-Premises. Câu "nhanh hơn cài lại bản cũ" của script vẫn đúng vì S1 và S2 nói chung. | Trong `sources.md` ghi chú S3 là trường hợp EC2/On-Premises. Không cần sửa lời đọc. |
| F8 | minor (ngoài tập, nhắc lại) | Outline | Outline hàng 54 còn "tốn gấp đôi quầy" (không nguồn) và nguồn AWS whitepaper không nói tới nhãn "historical reference only". | Người giữ outline sửa "gấp đôi" thành "tốn thêm dãy quầy", ghi chú nhãn "historical" ở cột nguồn. |

## Kiểm từng ⚠ (season-2 §2.5; outline 54: "rollback khó khi dữ liệu/schema đã đổi" và "⚠ sổ dùng chung thì quay lại không trọn")
| ⚠ / yêu cầu | Ở đâu trong script | Kết quả |
|---|---|---|
| Rollback khó/không trọn khi schema đã đổi kiểu bỏ bớt | Nhịp 6 (truyện), nhịp 10 | **Đạt.** Nêu đúng: hai bên dùng chung dữ liệu, đổi kiểu bỏ bớt thì bản cũ không chạy được, dẫn khách về cũng vô ích. Có phần khắc phục (đổi sao cho bản cũ vẫn dùng được). Hạn chế: F3. Giao dịch ghi lúc green đang chạy (S2 "missed transactions") không nói trong tập, chấp nhận vì S1 (A) cũng chỉ đề cập chung. |
| Không nói "blue-green không dùng được với cơ sở dữ liệu" | Toàn tập | **Đạt.** Không có câu nào như vậy; script có cách làm (đổi tương thích). |
| Không nói "rollback luôn an toàn / tức thì" | Nhịp 8 ("miễn là…"), nhịp 10, nhịp 11 | **Đạt.** Có điều kiện bên cũ chưa dỡ, dữ liệu và DNS. Câu kết cũng không "đảm bảo". |
| Không nói "tốn gấp đôi" | Nhịp 5, 9 | **Đạt.** "Nuôi hai dãy quầy một thời gian" / "tốn thêm một môi trường". |
| Không hứa "không ngừng chợ chút nào" / zero-downtime | Toàn tập | **Đạt.** Không có. |
| Không hứa số liệu (nhanh gấp N lần, thời gian chờ) | Toàn tập | **Đạt.** Không số phút, giây, tỉ lệ. |
| "Khác với làng" có nguồn | Nhịp 11 | **Đạt** (S1, kèm F1). Có S6 và Elastic Beanstalk docs củng cố ý chung "cập nhật không tức thì". |
| Canary là ds53 (không giảng ở đây) | Toàn tập | **Đạt.** Không có chữ "canary". Xem F4 về hình. |
| Không tên hãng/sản phẩm trên màn hình | Toàn tập | **Đạt.** Chỉ có `blue`, `green`, `rollback`, `shared data`, `database`, `DNS`, `TTL`. |
| Quy ước ẩn dụ (dấu, mã tóm tắt, bảng, hòm thư, tráp thư, thẻ tre, số hiệu, người lạ, tiếng mõ) | Toàn tập | **Đạt.** Không có từ cấm. "Cuốn sổ" = database. Tiếng mõ chỉ ở nhịp 7. "Con ấn đỏ" ở nhịp 12 là con dấu tranh (cùng cách dùng ds50, ds51), không phải chữ ký số. "Người chỉ lối" là hình mới (F6d). |
| Lệnh đếm từ (≤ 330) | Header | **Đạt.** 311 chạy đúng lệnh bible §6, locale mặc định. |

## Tiêu chuẩn mùa 2 (season-2 §2)
- **§2.1 Nguồn A cho từng giải pháp:** dựng cạnh rồi chuyển (S1, S3) · chuyển ngược/nhanh hơn/miễn chưa dỡ (S1, S3) · giữ rồi dỡ (S4, S6, S1) · cái giá (S1) · dữ liệu dùng chung (S1) · "Khác với làng" (S1; thêm Elastic Beanstalk, RFC 1035). **Đạt** (F1 về độ bền nguồn nhịp 10–11).
- **§2.2 Link A trong caption:** để publisher-prep; đề xuất S3 và S1 trước, S2 sau.
- **§2.4 Độ dài:** 311 ≤ 330. **Đạt.** Giờ (F6a) do QA bấm.
- **§2.5 ⚠:** đã kiểm từng mục ở bảng trên.

## Code
- Không có code trên màn hình. `research/code/README.md` ghi rõ. Không có gì để chạy lại. Các thuật ngữ trên màn hình là tên khái niệm chuẩn.

## Hook & tiêu đề
- Hook #1 ("Quầy mới trục trặc. Quầy cũ thì đã dỡ rồi.") được nhịp 3 chứng minh ngay (dựng lại dãy cũ từ đầu, cả chợ chờ) và nhịp 4–10 giải. Tiêu đề "Không quay lại được" là tình huống mở đầu, còn tập chỉ ra khi nào quay lại được (bên cũ chưa dỡ) và khi nào vẫn không trọn (dữ liệu). Không hứa tuyệt đối, không clickbait.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII. Không tên hãng, sản phẩm, khách hàng; không số liệu kinh doanh. Nhân vật hư cấu theo bible.
- [x] Checklist ẩn danh: không áp dụng (không có EXPERIENCE; brief ghi "không").
- [x] Checklist bảo mật: không phải nội dung SEC; không có exploit, payload hay CVE.
- Ghi chú sản xuất: `assets/LICENSES.md` còn là mẫu rỗng. Nếu dùng nhạc/sfx (tiếng mõ) thì phải điền trước QA.

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 8 (F1–F8)
- **Verdict: passed.** Mọi trích dẫn nguồn đã mở lại và có nguyên văn. Nên sửa trước hoặc trong lúc làm storyboard: F1, F2, F3 (vài chữ trong lời đọc và dòng nhỏ), F4 và F6c–d (ghi chú storyboard), F5, F6a–b, F6e (header/timing). F7 và F8 chỉ cần ghi chú trong `sources.md` và outline. Publisher-prep: đưa link A (S3 trước, rồi S1) vào caption.

---

# Vòng 2 — kiểm lại script v1.1

- **Script đã kiểm:** script.vi.md (v1.1) · `research/sources.md` (S1–S8) · `series/dinh-sinh/outline-s2.md` hàng 54
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-11-01
- **Kết quả:** **passed** (0 blocker · 0 major · 1 minor mới G1; F1–F8 vòng 1 đã sửa đúng)

## Phương pháp
Tải lại ngoài repo vào `/private/var/folders/xd/zgc3m4b52fsbp6cf70w3qptc0000gp/T/opencode/fc54r2/`: S1 (PDF → `pdftotext`, chuẩn hoá ligature), S7 (HTML Elastic Beanstalk), S8 (RFC 1035 txt). Tìm câu trích bằng chuỗi nguyên văn.
- **S7** (https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.CNAMESwap.html): có nguyên văn "do not terminate your old environment until the DNS changes are propagated and your old DNS records expire. DNS servers don't always clear old records from their cache based on the time to live (TTL) that you set on your DNS records" và "Blue/green deployments require that your environment runs independently of your production database, if your application uses one". Khớp `sources.md`.
- **S8** (RFC 1035 §3.2.1 Format; mục có thật, dòng 563): "a 32 bit signed integer that specifies the time interval that the resource record may be cached before the source of the information should again be consulted". Khớp `sources.md`.
- **S1** (mở lại cho nhịp 9–11): có "certain sessions may still be tied to the previous environment", "you should take into consideration how quickly can you complete a rollback", "Broadly, you accomplish this by having both the green and blue environments share the same data stores", "Database updates must be backward compatible…", "After this removal, the earlier application version is no longer operational", "Your additive changes can bring down the earlier application because of an undocumented issue…", "validate it. You might do that with test traffic … or by using a very small fraction of production traffic … canary", "Once the deployment succeeds, you decommission the blue environment".

## (1) Xác minh từng F# đã sửa
| F# | Kiểm ở đâu | Kết quả |
|---|---|---|
| F1 | Nhịp 11 VO + on-screen: "có thể còn phiên dính bên cũ"; `sources.md` có S7, S8 (dòng "Khác với làng" liệt kê S1, S7, S8, S6) | **Đúng.** "Có thể" khớp "may still be tied". S7 và S8 mở lại, có nguyên văn. |
| F2 | Nhịp 9 VO "Thường giữ bên cũ một thời gian rồi mới dỡ"; on-screen "Thường giữ…"; ghi chú nêu S6 không dùng làm lý do quay lại | **Đúng.** |
| F3 | Nhịp 10: "dữ liệu thường dùng chung"; "thêm → thường bản cũ vẫn chạy"; "bỏ bớt → bản cũ không chạy (quay lại không trọn)" | **Đúng** (a, b, c). Còn chi tiết nhỏ G1 ở visual. |
| F4 | Nhịp 4 visual: người thử là thợ/người nhà, "không phải một phần khách đang xếp hàng (khác canary ds53)", cả hàng khách đổi hướng sau thử; không có chữ "canary" trên màn hình hay lời đọc | **Đúng.** Khớp S1 (test traffic ≠ canary). |
| F5 | Nhịp 7 on-screen: "*(lúc đầu, trước khi chuyển; vai đổi qua mỗi đợt)*"; nhịp 8 vẽ mũi tên green→blue | **Đúng.** Khớp S2 (cycling). |
| F6a | Header ~85s (+3s outro); bảng kết thúc ở 84s. Tính tốc độ từng nhịp theo số từ/thời lượng: 200–240 âm tiết/phút (nhịp 9 nhanh nhất 240, nhịp 7 giảm còn 213) | **Đúng.** QA bấm giờ. |
| F6b | Nhịp 5 visual "Sau một thời gian"; không còn "Vài ngày" | **Đúng.** |
| F6c | Nhịp 3 visual ghi chú nhắc ds53 nhịp 12, "không là trọng tâm". Đối chiếu ds53 v1.1 nhịp 12: chú Tào mở kho, lục sau bao thóc, quả cân cũ nằm cuối kho | **Đúng,** khớp. |
| F6d | Nhịp 4 (người chỉ lối đứng cạnh hai dãy, không ở trạm cổng ds36) và nhịp 11 (không vẽ thành sổ ở đình ds31) | **Đúng.** |
| F6e | Header không còn "chưa đọc ds53" (grep: không có); ghi chú nêu đã đối chiếu ds53, ds55 | **Đúng.** |
| F7 | `sources.md` S3: "Phạm vi: câu 'faster and more reliable' nói riêng về nền EC2/On-Premises (F7)" | **Đúng.** |
| F8 | `outline-s2.md` hàng 54: "tốn thêm một dãy quầy trong một thời gian" (hết "gấp đôi"); cột nguồn ghi "⚠ trang ghi 'historical reference only' — ưu tiên nguồn A bổ sung" | **Đúng.** Grep "gấp đôi" trong outline: không còn ở hàng 54. |

## (2) Lỗi mới do chỉnh sửa
| # | Mức độ | Nhịp | Vấn đề | Đề xuất |
|---|---|---|---|---|
| G1 | minor (storyboard) | 10 (visual) | Visual vẫn viết "khối `blue` vẫn nối được, đèn xanh" cho "thêm ô". Dòng on-screen đã đổi thành "thường…" (F3a), còn cue visual chưa nêu mức "vừa, không tuyệt đối" như ghi chú đã hứa ("đèn xanh vừa"). | Khi dựng: đèn xanh nhạt hoặc kèm dấu "thường"; không cần sửa VO. Không chặn pass. |

Các câu nhịp 9–11 đã soát lại:
- **Nhịp 9** "Thường giữ… Giá: tốn thêm một môi trường": S4, S6, S1. Không nói "luôn", không "gấp đôi". Đúng.
- **Nhịp 10** "Chỗ khó là dữ liệu thường dùng chung. Đổi cấu trúc kiểu bỏ bớt thì bản cũ không chạy được. Nên đổi sao cho bản cũ vẫn dùng được": khớp S1 (Broadly… share; deletive; backward compatible). Không nói "blue-green không dùng được với database". Đúng.
- **Nhịp 11** "Chuyển qua DNS thì có thể còn phiên dính bên cũ, nên chuyển, cả chuyển ngược, không tức thì": phạm vi giới hạn ở DNS; S1 + S7 + S8 đỡ. "Cả chuyển ngược" suy từ S1 "how quickly can you complete a rollback" và S7 (không dỡ môi trường cũ đến khi bản ghi cũ hết hạn). Chấp nhận.
- Không thêm khẳng định số liệu mới; không còn chữ nào trên màn hình bị đổi nghĩa.

## (3) Số âm tiết
Chạy nguyên văn trong thư mục tập: `awk -F'|' '/^\| [0-9]/{print $4}' script.vi.md | wc -w` → **313**. Khớp header (313), ≤ 330. **Đạt.**

## (4) Liên tục với ds53, ds55 hiện tại
- **ds53 (v1.1):** nhịp 12 teaser (quả cân cũ đã cất kho, "Tập sau: Không quay lại được") nối đúng ds54 nhịp 1, 3. (mốc dân số đã bỏ 2026-11-03.) Không còn chữ "canary" trong ds54.
- **ds55 (v1.2):** nhịp 1 (ông Lành, ô mới bên cạnh ô "tên", chợ vẫn đông) nối ds54 nhịp 13; nhịp 3 dùng cùng hình ds54 nhịp 4–6 (hai dãy, người chỉ lối ở đầu chợ, ông Lành với một cuốn sổ); nhịp 6 "quầy cũ dùng được cho tới bước cuối" khớp ds54 nhịp 10. Tên tập sau "Đổi mẫu sổ khi chợ đang mở" khớp. Không mâu thuẫn.

## (5) Quy ước ẩn dụ, PII
- Lời đọc và on-screen: không có "dấu", "mã tóm tắt", "bảng", "hòm thư", "tráp thư", "thẻ tre", "số hiệu", "người lạ" (chỉ xuất hiện trong dòng ghi chú liệt kê từ cấm). "Tiếng mõ" chỉ ở nhịp 7. "Cuốn sổ" = database; "con ấn đỏ" nhịp 12 là con dấu tranh, không phải chữ ký số. Không tên hãng/sản phẩm trên màn hình.
- PII/ẩn danh: không EXPERIENCE; nhân vật hư cấu; không dữ liệu thật. Không nội dung SEC.
- `assets/LICENSES.md` còn mẫu rỗng: điền trước QA nếu dùng tiếng mõ/sfx.

## Tổng kết vòng 2
- Blocker: 0 · Major: 0 · Minor: 1 (G1, storyboard)
- **Verdict: passed.** F1–F8 đã sửa đúng; không phát sinh lỗi mới đáng kể; 313 ≤ 330. Publisher-prep: link A trong caption (S3 trước, rồi S1/S7).

---

# Vòng 3 — kiểm lại script v1.2 (concept xóm 2026-11-03)

- **Script đã kiểm:** script.vi.md (**v1.2**) · `research/sources.md` (S1–S8) · `series/dinh-sinh/outline-s2.md` hàng 54, 55 · `season-2.md` §1, §3
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-11-10
- **Kết quả:** **passed** (0 blocker · 0 major · 0 minor mới). Kết quả "v1.1" ở các vòng trên được thay bằng vòng này cho v1.2.

## (1) So v1.2 với v1.1
Lấy v1.1 từ git (commit `ab85508`) và so từng dòng bảng kịch bản. Chỉ **3 dòng** đổi, khớp changelog trong script:
| Nhịp | Đổi | Ảnh hưởng kỹ thuật |
|---|---|---|
| 2 | VO bỏ câu "Thị trấn Đình Sinh năm ấy có mười tám nghìn người."; cartouche "Thị trấn Đình Sinh · 18.000 người" -> "Làng Đình Sinh"; visual "chợ lớn của thị trấn" -> "chợ lớn ở xóm Chợ" | Không. Là truyện; bỏ mốc dân số đúng `season-2.md` §1 ("không dùng thị trấn, mọi số dân"). |
| 4 | Chỉ visual: "trạm cổng thị trấn ds36" -> "trạm ở cổng Đình Sinh ds36" (VO, on-screen không đổi) | Không. |
| 13 | VO và visual: ô "làng" -> ô "xóm" | Không. Khớp outline hàng 54 cột "Mầm tập sau". |
Nhịp 1, 3, 5-12: VO, on-screen, nhãn **không đổi** so với v1.1. Không khẳng định kỹ thuật nào mới hay đổi nghĩa.

## (2) Kiểm lại nguồn
Vì không có khẳng định kỹ thuật mới/đổi nghĩa, không mở lại toàn bộ nguồn. Spot-check lại độc lập (tải S1 PDF, S3 HTML vào thư mục tạm ngoài repo): S1 có nguyên văn "from scratch. This process takes time", "may still be tied to the previous environment", "share the same data stores", "backward compatible", "no longer operational", và nhãn "historical reference only"; S3 có "alongside the old version before rerouting" và "as long as they have not been terminated". Verdict các khẳng định #3-#23 của vòng 1/2 **giữ nguyên** (S1 chấp nhận hạng A có điều kiện như đã ghi).
- Khẳng định #2 (nhịp 2): hiện chỉ còn "Mỗi lần đổi quầy, làng dỡ dãy cũ rồi dựng dãy mới ngay chỗ ấy." -> ASSUMPTION, khớp S1 ("redeployment ... on the same set of resources"). Đạt.
- Khẳng định #24 (nhịp 13): "muốn thêm ô "xóm" vào sổ nợ, mà hai dãy quầy dùng chung một cuốn sổ." + "Tập sau: Đổi mẫu sổ khi chợ đang mở" khớp nguyên văn outline hàng 54 (Mầm tập sau) và tên hàng 55. Khớp ds55 v1.3 (ông Lành, ô mới cạnh ô "tên"). Đạt.

## (3) Kiểm khác
- **Số âm tiết:** `awk -F'|' '/^\| [0-9]/{print $4}' script.vi.md | wc -w` -> **301** (khớp header; v1.1 = 313 chạy cùng lệnh trên bản git). ≤ 330. Đạt. Giờ ~85s do QA bấm.
- **Ẩn danh / EXPERIENCE:** không có EXPERIENCE; nhân vật hư cấu; không PII, không tên hãng/sản phẩm, không SEC. Đạt.
- **OPINION:** chỉ câu kết nhịp 12 (đã gắn OPINION, đúng kỹ thuật). Các câu khác gắn FACT/ASSUMPTION đúng. Đạt.
- **Concept xóm (season-2 §1):** grep `script.vi.md`: không còn "thị trấn", "mười tám", số dân trong VO/on-screen/visual (chỉ nhắc trong ghi chú/lịch sử sửa). Nhịp 2 chỉ nói tình hình hiện tại. Đạt.
- **Teaser hàng 54/55:** đạt (xem trên). **Quy ước ẩn dụ:** không từ cấm.
- **Code:** không có (`research/code/README.md`).

## Tổng kết vòng 3
- Blocker: 0 · Major: 0 · Minor: 0 mới (G1 vòng 2 còn là ghi chú storyboard: đèn xanh nhạt cho "thêm ô" nhịp 10, không chặn).
- **Verdict: passed** cho v1.2. Việc còn lại ngoài gate: thu lại VO nhịp 2, 13 (nên cả tập, vì đổi nhịp); `assets/LICENSES.md` còn mẫu rỗng, điền trước QA nếu dùng tiếng mõ; publisher-prep đưa link A (S3, S1/S7) vào caption.
