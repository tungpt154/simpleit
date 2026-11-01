# Notes — 2026-051-ds51-trong-luy-tre-la-nguoi-nha

> Researcher, 2026-11-01. Nguồn: `sources.md` (S1–S7). S1–S3 đã tải PDF nguyên văn và đọc; S4 đọc ở repo chính thức của NCSC, đối chiếu với trang web; S5–S7 tải và đọc. Không viết script ở đây. Nội dung chỉ ở mức giáo dục và phòng thủ: không có bước tấn công nào.

## 1. Tóm tắt dễ hiểu

- **Mô hình "cổng và tường" (perimeter).** Hệ thống dựng một ranh giới mạng: bên ngoài thì kiểm kỹ, bên trong thì **thường** được tin ngầm và được vào rộng [S1 §2 tr. 4; S3 §7.1 "often assumed to be implicitly trusted"]. Google mô tả mô hình này bằng hình **lâu đài**: ai qua được cầu treo thì dùng được tài nguyên trong lâu đài [S5]. NIST dùng ví dụ **sân bay**: qua cửa soi chiếu rồi thì mọi người trong khu chờ đều được coi là tin được, khu chờ là "vùng tin ngầm" [S1 §2 tr. 5].
- **Chỗ yếu.** Kẻ gian lọt được qua biên thì đi tiếp (di chuyển ngang, *lateral movement*) gần như không bị cản [S1 §1]. Tường lửa biên chặn tốt từ ngoài vào nhưng kém với tấn công từ bên trong, và không che được người làm từ xa hay dịch vụ trên cloud [S1 §2 tr. 4]. Biên cũng không còn rõ ràng: người làm từ xa, cloud [S1 §1; S3 §7.1].
- **Zero trust.** Không cấp tin cậy ngầm chỉ vì tài sản hay tài khoản đang ở vị trí mạng nào (mạng nội bộ hay Internet), hoặc thiết bị do ai sở hữu [S1 Abstract]. Yêu cầu từ trong mạng nội bộ phải qua **cùng một mức kiểm** như yêu cầu từ mạng ngoài [S1 tenet 2]. Xác thực và phân quyền là hai bước riêng, làm **trước khi** mở phiên tới một tài nguyên [S1 Abstract]. Được vào tài nguyên này **không** tự động được vào tài nguyên khác [S1 tenet 3]. NCSC nói gọn: "kết nối được vào mạng không có nghĩa là được vào mọi thứ trên mạng"; mỗi yêu cầu được kiểm theo chính sách truy cập [S4].
- **Theo phiên, đặc quyền tối thiểu, chính sách động.** Quyền cấp theo **từng phiên**, ít quyền nhất đủ làm việc [S1 tenet 3]. Quyết định dựa trên chính sách động: danh tính, ứng dụng, tình trạng thiết bị, có thể cả hành vi và bối cảnh [S1 tenet 4, 5]. Có thể xác thực và phân quyền lại giữa chừng, theo thời gian, khi đổi tài nguyên, hay khi thấy bất thường [S1 tenet 6]. Credential **ngắn hạn**: S2 khuyến nghị credential ngắn hạn, kiểm ở mỗi chặng [S2 ID-SEG-REC-2, -4]; BeyondCorp cấp "short-lived tokens" [S5].
- **Cách vận hành (mức khái niệm).** Một bộ quyết định (policy engine/administrator) xét yêu cầu, còn một điểm thực thi (PEP) đứng trước tài nguyên để mở hoặc cắt kết nối [S1 §3]. Ý chính là đưa điểm kiểm **lại gần tài nguyên**, thu nhỏ vùng tin ngầm hết mức có thể [S1 §2 tr. 5].
- **Mục tiêu.** Ngăn rò rỉ dữ liệu và **hạn chế** di chuyển ngang [S1 §1; S3]. Tài khoản bị chiếm mà không có quyền vào tài nguyên nào thì vẫn bị từ chối ở đó [S1 §5.3]. Nhưng kẻ có credential hợp lệ (hoặc người trong nội bộ có ý xấu) **vẫn vào được những gì tài khoản đó được phép** [S1 §5.3]. Zero trust giảm rủi ro chứ không xoá được rủi ro [S1 §5; S4 "won't completely remove the threat"].
- **Không phải một sản phẩm.** ZT "không phải một kiến trúc duy nhất mà là một tập nguyên tắc định hướng"; chuyển sang ZT là một hành trình, không làm được bằng cách thay hết công nghệ một lượt [S1 §1, §7]. NCCoE: ZTA là "một tập khái niệm và nguyên tắc, không phải một bộ đặc tả kỹ thuật để tuân thủ" [S3]. Không có thành phần nào một mình đủ để làm ZTA [S2 tr. 7]. Hầu hết tổ chức sẽ chạy **lai** (zero trust + perimeter) trong thời gian dài [S1 §1, §7.2].
- **Cái giá.**
  - *Phiền:* hỏi đăng nhập lại liên tục gây khó dùng; phải cân bằng an toàn, sẵn sàng, dễ dùng và chi phí [S1 tenet 6, §3.3.1]. Người dùng có thể bị "security fatigue" [S1 B.4.6].
  - *Chậm hơn:* xác thực từng yêu cầu "gây gián đoạn lớn cho thời gian phản hồi", nên làm theo kết nối và giữ kết nối ngắn [S2 ghi chú ID-SEG-REC-2]. BeyondCorp: trải nghiệm như nhau "trừ khác biệt có thể có về độ trễ" [S5] (B).
  - *Phụ thuộc vào hệ danh tính và bộ quyết định:* NIST cho rằng phải có hệ thống quản lý danh tính, credential và truy cập (ICAM) [S1 tenet 6]. Bộ quyết định là thành phần then chốt của cả hệ thống; bị chiếm hay bị cấu hình sai thì nguy, sập thì cả tổ chức có thể đứng [S1 §5.1, §5.2; S4 P4 "Protect the policy engine"]. Một thành phần sống còn trục trặc có thể kéo theo hỏng dây chuyền [S1 B.4.7].
  - *Phức tạp:* phải biết rõ tài sản, người dùng, quy trình. Thiếu thông tin thì bộ quyết định từ chối nhầm việc hợp lệ [S1 §7.3, §3.3.1]. Còn rủi ro khoá chặt nhà cung cấp [S1 §5.6].

## 2. Khẳng định dự kiến trong brief: kết quả

| # | Khẳng định (brief) | Kết quả | Nguồn | Ghi chú |
|---|---|---|---|---|
| 1 | Mô hình perimeter tin ngầm mọi thứ bên trong ranh giới mạng (NIST SP 800-207) | **verified, cần thêm "thường/mặc định"** | S1 §1, §2 tr. 4–5; S3 §7.1; S5 | NIST viết "authenticated subjects are given authorized access to a broad collection of resources once on the internal network"; S3 viết "**often** assumed". Không phải mạng perimeter nào cũng tin **tuyệt đối mọi thứ** (ví dụ ds27: kho đã có sổ quyền). Viết "bên trong thường được tin ngầm" hoặc "mặc định coi là người nhà". |
| 2 | Zero trust: không có tin cậy ngầm dựa trên vị trí mạng; xác thực và cấp quyền trước mỗi phiên truy cập tài nguyên | **verified** | S1 Abstract, tenet 2, 3, 6; S4 | Gần như nguyên văn S1 Abstract. |
| 3 | Truy cập theo từng phiên, đặc quyền tối thiểu, chính sách động | **verified** | S1 tenet 3, 4, 6; S2 tr. 7 | Sắc thái "mỗi yêu cầu" so với "mỗi phiên": xem §5 #1. |
| 4 | Mục tiêu: hạn chế di chuyển ngang khi bị xâm nhập | **verified** | S1 §1, §5.3, B.4.5; S3; S4; S6 | Chữ đúng là **hạn chế** ("limit", "reduce", "minimize or prevent"). Brief *Ý chính* "để kẻ lọt vào không đi lại tự do" là **đúng**; không được nâng thành "không đi được đâu" [S1 §5.3]. |
| 5 | Zero trust là tập nguyên tắc/kiến trúc, không phải một sản phẩm đơn lẻ | **verified (về ý)** | S1 §1, §7, B.2.2, B.3.3, B.3.4; S3; S2 | NIST **không** có nguyên văn câu "not a product". Câu sát nhất: "ZT is not a single architecture but a set of guiding principles" và "cannot simply be accomplished with a wholesale replacement of technology" [S1 §1]; "a set of concepts and principles, not a set of technical specifications" [S3]. Đừng ghi trên màn hình như thể NIST trích "không phải sản phẩm". |
| 6 | Cái giá: phức tạp, phụ thuộc vào hệ thống danh tính và chính sách | **verified** | S1 tenet 6, §3.3.1, §5.1, §5.2, §7.3, B.4.6, B.4.7; S2; S4 P4, P5 | "Chậm hơn" (outline) có S2 làm căn cứ, nhưng **không** có con số nào. |

Không có khẳng định nào trong brief bị **unsupported** hay **wrong**. Có ba chỗ diễn đạt phải giữ đúng sắc thái: #1 ("thường"), #4 ("hạn chế", không phải "chặn hết"), #5 (không gán nguyên văn "not a product" cho NIST).

## 3. Ánh xạ làng → kỹ thuật (đối chiếu outline hàng 51)

| Trong làng (outline / brief) | Kỹ thuật | Khớp? | Nguồn |
|---|---|---|---|
| Cổng kiểm kỹ, vào trong luỹ tre rồi thì không ai hỏi | perimeter + vùng tin ngầm (implicit trust zone) | khớp (hình lâu đài/sân bay của S5/S1) | S1 §2 tr. 5; S5 |
| Kẻ gian lọt vào đi khắp nơi | lateral movement | khớp | S1 §1; S4; S7 (B) |
| Mọi cửa đều kiểm thẻ và quyền, kể cả người trong làng | PEP ở mỗi tài nguyên; không tin theo vị trí mạng | khớp | S1 tenet 2, 3, §2 tr. 5; S4 P5 |
| "Kiểm thẻ" ở mỗi cửa | kiểm credential đã cấp (token) ở mỗi chặng; **không** bắt đăng nhập lại từ đầu mỗi lần | khớp nếu vẽ đúng: người ta **trình** thẻ, cửa **soi** thẻ | S2 ID-SEG-REC-4; S5 |
| Kiểm quyền mỗi lần | phân quyền cho từng yêu cầu/phiên tới tài nguyên | khớp | S1 tenet 3; S2 ID-SEG-REC-5; S5 "on every request" |
| Thẻ ngắn hạn | credential/token ngắn hạn, phiên có time-out, xác thực lại định kỳ | khớp | S1 tenet 6, §3, §3.2.1; S2 ID-SEG-REC-2; S5 |
| Chỉ mở đúng cửa cần (nhắc ds27) | least privilege; vào được A không suy ra được vào B | khớp | S1 §2, tenet 3, 4 |
| Phiền, chậm hơn | usability, độ trễ | khớp | S1 §3.3.1, B.4.6; S2; S5 |
| Phải có nơi cấp thẻ tin được (ds46) | phụ thuộc ICAM/IdP và bộ quyết định chính sách | khớp | S1 tenet 6, §5.1, §5.2; S4 P4 |

**Quy ước ẩn dụ:**
- "Thẻ" ở tập này là **thẻ bài** (xác thực, ds27). **Không** viết "thẻ tre" (thẻ tre là rate limit), **không** gọi là "dấu" (dấu là chữ ký số).
- "Thẻ ngắn hạn": đề xuất thẻ bài ghi "dùng đến giờ…". Đừng dùng "giấy uỷ quyền" của ds45: đó là OAuth (uỷ quyền cho bên thứ ba), dễ nhập hai khái niệm làm một.
- "Sổ quyền" (ds27) là phân quyền. Mỗi cửa có thể vừa soi thẻ bài vừa tra sổ quyền.

## 4. Nhịp "Khác với làng ở chỗ…": các phương án có nguồn

- **K1 (khuyến nghị): Trong hệ thống, "người đi qua cửa" phần lớn là máy: service gọi service cũng phải trình thẻ.** Gợi ý câu: "Khác với làng ở chỗ: trong hệ thống, đi qua các cửa không chỉ có người. Máy gọi máy cũng phải trình thẻ, và cửa nào cũng kiểm." Nguồn: S4 P5 ("Requests between services also need to be authenticated"); S2 ID-SEG-REC-2/3 (service trình credential ngắn hạn, phân quyền service ↔ service); S1 §1 (subject gồm "applications and other non-human entities"). Hợp với mũi tên Rèn → Than của ds36: ở ds36 hai phường gọi thẳng nhau trong luỹ, ở ds51 mũi tên ấy cũng phải qua một chỗ kiểm. Điểm này nối tiếp ds36 chứ không mâu thuẫn: ds36 nói *không bắt buộc qua gateway*, ds51 nói *vẫn phải xác thực và phân quyền*.
- **K2: Trong hệ thống không có một vòng luỹ tre rõ ràng.** Gợi ý câu: "Khác với làng ở chỗ: hệ thống không có một vòng luỹ tre. Người làm ở nhà, kho đặt ở nơi khác, nên không thể dựa vào việc ai đứng trong hay ngoài." Nguồn: S1 §1 ("there is no single, easily identified perimeter"), §2.2 #4 ("Not all enterprise resources are on enterprise-owned infrastructure"); S3 §7.1 (cloud, làm từ xa); S5. Giải thích *vì sao* có zero trust và nối với "luỹ tre trong hệ thống không tự mọc" của ds36. Lưu ý: K2 nghe như "ở làng thì tin theo luỹ là được", nên nên kèm ý "dù có luỹ cũng không tin".
- **K3: Ở làng mỗi cửa có một người gác tự xét. Trong hệ thống, các cửa hỏi chung một nơi quyết theo luật, và việc đó thường chạy tự động.** Nguồn: S1 §3 (PE quyết, PA ra lệnh, PEP thực thi); S4 P4. Rủi ro: dễ nói thừa jargon (PDP/PEP), và mất thời lượng.

Chọn **một** (bible: một câu, 3–5 giây). K1 sát nhất với chỗ ẩn dụ dễ làm hiểu sai (người xem tưởng zero trust chỉ là kiểm *người*). Lưu ý: ds27 đã dùng "Khác với làng: máy không nhìn mặt được ai … kiểm quyền ở **mọi** yêu cầu". Vì vậy ds51 **không nên** dùng lại ý "kiểm ở mọi yêu cầu" làm nhịp Khác với làng, để khỏi lặp.

## 5. Đề xuất sửa brief / outline (chỗ nguồn làm rõ hoặc trái với cách viết)

1. **[minor] Brief *Ý chính* "mỗi yêu cầu tới mỗi tài nguyên đều được xác thực và cấp quyền, theo phiên ngắn" và outline "kiểm thẻ và quyền mỗi lần".** S1 tenet 3 nói **theo phiên** ("per-session"), xác thực có thể là "sometime recently", không nhất thiết ngay trước mỗi giao dịch. Còn S1 §2 dùng "per-request access decisions", S5 kiểm phân quyền "on every request". S2 nói xác thực từng yêu cầu là lý tưởng nhưng quá chậm, nên làm theo kết nối và dùng credential ngắn hạn kiểm ở mỗi chặng. → Không sai, nhưng VO **không** được ngụ ý "đăng nhập lại ở mỗi cửa". Cách nói an toàn: "mỗi lần vào một cửa đều phải trình thẻ và được xét quyền; thẻ chỉ dùng trong thời gian ngắn". Hình: người ta **trình** thẻ bài (đã cấp một lần ở nơi cấp thẻ) cho cửa soi, chứ không đi làm thẻ mới ở mỗi cửa.
2. **[major — mạch truyện, liên tục với ds27] Outline/brief "vào trong rồi thì kho, đình, phường không ai hỏi nữa".** ds27 (đã ở stage publish-ready) cho **kho lương** có sổ quyền: chú Tào chỉ cho người có tên trong sổ vào kho, và "cháu cụ Bá thật cũng không vào được kho". Nếu ds51 nói "kho không ai hỏi" thì mâu thuẫn với ds27. Ở mức kỹ thuật cũng lệch: perimeter thường **có** phân quyền ở vài chỗ; cái thiếu là **tin theo vị trí** và kiểm một lần rồi tin mãi [S1 §2 tr. 5: "should not rely on implied trustworthiness wherein if the subject has met a base authentication level … all subsequent resource requests are assumed to be equally valid"]. Đề xuất (scriptwriter chọn):
   - (a) Kho có sổ quyền, nhưng chỉ tra **tên người ta tự xưng**, không soi thẻ bài nữa, vì "đã qua cổng thì là người nhà". Hình này đúng với vùng tin ngầm.
   - (b) Kho có sổ quyền (ds27), còn đình, nhà ông Thủ Bạ, các phường, hòm chìa khoá thì không hỏi gì. Kẻ gian không vào được kho nhưng đi khắp chỗ khác.
   - Dù chọn cách nào, đừng viết "kho không ai hỏi".
3. **[minor] Brief #1 "tin ngầm mọi thứ bên trong".** Thêm "thường/mặc định" [S3 "often"; S1 §2 "broad collection"]. Xem §2.
4. **[minor] Brief *Ý chính* "để kẻ lọt vào không đi lại tự do".** Đúng. Giữ đúng mức đó, không đẩy thành "không đi được đâu" hay "chặn hết" [S1 §5.3; S4]. Kẻ cầm thẻ thật của người khác vẫn vào được những cửa người ấy được vào. Điều này cũng là mầm hợp lý cho ds52 ("một cửa sơ hở thì sao?").
5. **[minor] Brief #5 / ⚠ 51 "không phải một sản phẩm".** Đúng về ý; NIST không có nguyên văn câu này. Nếu ghi nguồn trên màn hình thì dùng ý "tập nguyên tắc, không phải một món mua về là xong" [S1 §1; S3], không đặt "not a product" trong ngoặc kép như trích NIST. Câu "không hãng nào bán trọn gói" (S1 B.3.3) là khảo sát **năm 2020**, không dùng như sự thật hiện tại.
6. **[minor] Không vẽ cảnh "dỡ cổng / phá luỹ tre".** Zero trust **không** bỏ biên. NIST nói tường lửa biên vẫn là cổng Internet mạnh [S1 §2 tr. 4]; nhiều cách làm ZT vẫn dùng micro-perimeter [S1 §2.1]; và các tổ chức chạy lai trong thời gian dài [S1 §7.2]. Cổng làng và ông Cổng vẫn ở đó, chỉ thêm kiểm ở các cửa bên trong. Như vậy cũng khớp với ds52 (defense in depth).
7. **[ghi chú] Teaser ds50 → ds51** ("Kẻ gian đã lọt vào trong luỹ tre thì đi đâu cũng được — vì 'trong luỹ là người nhà'") khớp với S1 §1, §2. Teaser ds51 → ds52 ("Kiểm nhiều cửa rồi — một cửa sơ hở thì sao?") khớp với S1 B.4.5 (kẻ tấn công nhắm vào những quy trình chưa áp dụng ZT) và S1 §5.

## 6. Kiểm các ⚠ của tập 51 (outline-s2 hàng 51 + "Ghi chú cho người viết")

- ⚠ **"zero trust không phải sản phẩm"** → **đúng**, có nguồn A: S1 §1 ("not a single architecture but a set of guiding principles"; "cannot simply be accomplished with a wholesale replacement of technology"), §7, B.2.2, B.3.4; S3 ("a set of concepts and principles, not a set of technical specifications"); S2 ("No single component or function is sufficient"). Câu "zero trust không phải sản phẩm" trên video là diễn giải đúng. Không nêu tên sản phẩm hay hãng nào (bible §7.6). Nếu muốn nói "nhiều thứ ghép lại": S3 làm 19 bản mẫu với 24 nhà cung cấp, nhưng **không** đưa số này lên video (không cần, dễ bị hiểu như quảng cáo).
- Outline ghi "Nguồn hạng A dự kiến: NIST SP 800-207" → **đã xác nhận**: bản Final 08/2020, chưa có bản sửa (trang CSRC, truy cập 2026-11-01). Đã bổ sung S2, S3, S4 (A) để có nguồn cho credential ngắn hạn, service ↔ service và chỗ "không xoá hết rủi ro".
- Ràng buộc ds36: ⚠ 36 ("service gọi service không bắt buộc qua gateway") **không** mâu thuẫn với ds51. Không qua gateway không có nghĩa là không kiểm: dưới zero trust, lời gọi service ↔ service vẫn phải xác thực và phân quyền [S4 P5; S2 ID-SEG-REC-2/3]. Câu ds36 "luỹ tre trong hệ thống không tự mọc" nói về **ranh giới từ ngoài vào**; ds51 nói về **tin nhau bên trong**. `fact-check.md` của ds36 (F6, resolved) đã ghi rõ cách nói này "không chặn ý zero trust ở hàng 51".

## 7. Ví dụ thực tế (cho mở đầu / hình nhắc)

- **BeyondCorp (Google, 2014) [S5, hạng B]:** Google tự mô tả việc bỏ "mạng nội bộ đặc quyền". Mọi truy cập ứng dụng nội bộ đều được xác thực, phân quyền, mã hoá theo thiết bị và người dùng, **bất kể** người dùng ngồi ở văn phòng, ở nhà hay quán cà phê; phân quyền được kiểm **ở mỗi yêu cầu**; SSO cấp **token ngắn hạn**. Họ chuyển **từng giai đoạn** vì đổi một lượt là "incredibly risky". Bài này cũng dùng hình **lâu đài, cầu treo**, rất gần hình luỹ tre. Có thể dùng một câu đối chiếu sau phần chuyện ("Có công ty lớn đã bỏ hẳn ý 'trong mạng công ty là an toàn'…"). Không cần nêu tên trên video; nếu nêu thì ghi nguồn [S5] và nói rõ đó là bài chính công ty ấy viết về hệ thống của mình.
- **Ví dụ sân bay của NIST [S1 §2 tr. 5]:** qua cửa soi chiếu rồi thì cả khu chờ coi nhau là tin được. Đây là vùng tin ngầm. Có thể dùng làm ý cho nhịp Engineering ("NIST ví nó như khu chờ ở sân bay"), nhưng nên chọn **một** hình (luỹ tre đã đủ), tránh chồng ẩn dụ.
- Không dùng vụ xâm nhập có thật nào (xem `sources.md`, mục "Không tìm được nguồn").

## 8. Hiểu lầm phổ biến & sắc thái (để không đơn giản hoá sai)

- **"Zero trust = không tin ai"** → sai. Tin cậy không bị bỏ; nó **không được cấp ngầm** mà phải được **đánh giá liên tục** [S1 §2]. Câu kết nháp "Đã vào trong luỹ tre chưa có nghĩa là được tin ở mọi cửa" diễn đạt đúng ý này.
- **"Zero trust = bỏ tường lửa/bỏ cổng"** → sai [S1 §2 tr. 4, §2.1, §7.2]. Xem §5 #6.
- **"Zero trust chặn hết di chuyển ngang"** → sai; chỉ **hạn chế**, và kẻ có credential hợp lệ vẫn vào được phần tài khoản đó được phép [S1 §5.3; S4]. Câu mạnh của S3 §7.1 ("will not provide them with any advantage") đừng dùng nguyên ý.
- **"Phải đăng nhập lại ở mỗi yêu cầu"** → không. Theo phiên, credential ngắn hạn, kiểm token ở mỗi chặng, xác thực lại khi có điều kiện (hết hạn, tài nguyên mới, bất thường) [S1 tenet 3, 6; S2]. Hỏi lại liên tục còn bị NIST coi là vấn đề về khả năng dùng [S1 §3.3.1].
- **"Zero trust là một sản phẩm / mua về là có"** → sai [S1 §1, §7; S3].
- **"Zero trust chỉ là chuyện người dùng"** → thiếu. Service, thiết bị, tác vụ tự động cũng là chủ thể phải xác thực [S1 §1, tenet 5; S2; S4 P5]. Đây là lý do khuyến nghị K1.
- **"Chỉ cần kiểm danh tính"** → thiếu. Tình trạng thiết bị và bối cảnh cũng được xét: "Subject credentials alone are insufficient for device authentication" [S1 §2.2 #3, tenet 5; S5]. Không bắt buộc đưa lên video (thời lượng). Nếu muốn thêm một chi tiết hình thì có thể vẽ cửa soi cả thẻ bài lẫn gánh hàng, nhưng không bắt buộc.
- **"Vị trí mạng vô nghĩa hoàn toàn"** → không hẳn. Vị trí không **một mình** tạo ra tin cậy [S1 tenet 2 "Network location alone does not imply trust"], nhưng vẫn có thể là **một tín hiệu** trong chính sách [S1 tenet 4; S2 Limitations]. Video viết "không tin **chỉ vì** ở trong luỹ tre" là đúng; viết "ở đâu cũng như nhau, không xét gì vị trí" là quá tay.
- **Phạm vi:** zero trust theo NIST áp cho người và tài sản của tổ chức (và đối tác), không áp cho khách vô danh của dịch vụ công khai [S1 §2.1 cuối]. Không cần lên video; chỉ cần tránh câu kiểu "mọi người dùng Internet cũng phải…".
- **Không có con số:** không dùng thời lượng phiên "chuẩn" (S2 "15-30 minutes" chỉ là ví dụ cấu hình), tỉ lệ vụ xâm nhập, chi phí.
- **Luật 9:** không mô tả *cách* kẻ gian di chuyển ngang (công cụ, kỹ thuật). Danh sách kỹ thuật ở S7 **không** dùng. Hình "người lạ đi từ nhà này sang nhà khác" ở mức truyện là đủ.

## 9. Code

Không có code trên màn hình (brief không yêu cầu). Không có demo chạy. `research/code/README.md` chỉ ghi môi trường và mã băm của các file nguồn đã tải để tái kiểm.

## Không tìm được nguồn (phải bỏ khỏi script)

- "Zero trust = không tin ai cả": bị S1 §2 bác.
- "Zero trust bỏ cổng/tường lửa biên": bị S1 §2, §2.1, §7.2 bác.
- "Chặn hoàn toàn di chuyển ngang / kẻ lọt vào không đi được đâu": bị S1 §5, §5.3 và S4 bác.
- "Đăng nhập lại ở từng yêu cầu" như yêu cầu của zero trust: không có nguồn A; S1 tenet 3 và S2 nói khác.
- "Không hãng nào bán zero trust trọn gói" như sự thật hiện tại: chỉ có khảo sát năm 2020 (S1 B.3.3) → không dùng.
- Số liệu (thời lượng phiên chuẩn, % vụ xâm nhập có di chuyển ngang, chi phí, % tổ chức áp dụng): không có nguồn → không dùng.
- CISA ZTMM v2.0, NSA CSI 2021: không mở được (403) → không dùng.
- Vụ xâm nhập có thật cụ thể: không tìm, không dùng (luật 9, ngoài phạm vi).
