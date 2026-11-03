# Notes — 2026-046-ds46-nam-lang-nam-cai-the

> Researcher, 2026-11-01. Nguồn: `sources.md` (S1–S8 hạng A, B1–B2 hạng B, E1 demo tự chạy). Mọi nguồn đã tải nguyên văn và đọc. Không viết script ở đây.
> Phiên bản đã kiểm: **NIST SP 800-63C-4 Final (07/2025)** là bản hiện hành, không có errata tới 2026-11-01 [S3]; **OIDC Core 1.0 errata set 2 (12/2023)** [S1]; **SAML 2.0 (2005) + Errata 05 (2012)** [S4–S7].

## 1. Tóm tắt dễ hiểu

- **Federation (liên kết danh tính) là gì.** Người dùng chứng minh mình là ai ở **một** nơi — identity provider (IdP). IdP gửi cho ứng dụng (relying party, RP) một **assertion**: một lời khẳng định có thể kiểm chứng về người dùng. RP kiểm assertion, mở phiên đăng nhập, rồi cho người dùng dùng các chức năng của mình [S2 §1]. RP **không** tự kiểm mật khẩu/thiết bị xác thực của người dùng [S2 §1, §3.2.3]. Trong OpenID Connect, assertion là **ID Token** (một JWT) và IdP gọi là OpenID Provider [S1 §1.2, §2]; trong SAML là SAML assertion, IdP cấp cho "service provider" [S4 §2, S5 §4.1]. NIST ghi RP "also known as the service provider (SP)" [S2 §3.2.3].
- **SSO (đăng nhập một lần).** Nhờ federation, người dùng dùng được nhiều RP "without the need to hold or maintain separate authenticators at each RP. This process is sometimes known as single sign-on." [S2 §1]. Định nghĩa NIST: SSO là "one account and its authenticators are used to access multiple applications in a seamless manner, generally implemented with a federation protocol" [S2 Glossary]. Cảm giác "không phải đăng nhập lại" có được vì người dùng còn phiên ở IdP; IdP dùng phiên đó để cấp assertion mới cho RP khác [S2 §4.7].
- **Tin nhau dựa trên chữ ký + thoả thuận trước.** IdP **phải ký** assertion; RP kiểm chữ ký bằng khoá kiểm của IdP [S2 §3.13.2; S1 §2 "ID Tokens MUST be signed"]. Khoá công khai thường do IdP công bố ở một URL; RP lấy về, và lấy khoá mới khi IdP đổi khoá [S2 §3.6, §3.6.1; S1 §3.1.3.7 "MUST use the keys provided by the Issuer"]. RP tin IdP vì có **thoả thuận tin cậy** (trust agreement) từ trước [S2 §3.5] — không phải ai ký cũng được tin (demo E1 `2d`).
- **Kiểm gì trên token.** Không chỉ chữ ký. NIST yêu cầu RP kiểm **tất cả**: chữ ký, đúng IdP phát hành (issuer), còn trong hạn (time), **cấp cho chính RP này** (audience), nonce, mức đảm bảo phù hợp, và không bị dùng lại [S2 §4.9]. OIDC: `iss` khớp chính xác, `aud` chứa `client_id` của RP, hiện tại trước `exp`, nonce khớp [S1 §3.1.3.7]. SAML: kiểm chữ ký, `Recipient`, `NotOnOrAfter`, `InResponseTo`, `AudienceRestriction` [S5 §4.1.4.2–4.1.4.3]. Demo E1 `2a`–`2d`: mỗi phép kiểm bắt một lỗi khác.
- **Xác thực tập trung ≠ phân quyền tập trung.** RP giữ "RP subscriber account" riêng, chứa cả quyền truy cập tại RP, có vòng đời riêng [S2 §3.8]. "The means by which an RP determines authorization and access is out of scope for these guidelines" [S2 §3.8.1]; "The details of authorization and access control are outside of the scope" [S2 §3.2.3]. RP có thể cho cùng một người những quyền khác nhau [S2 §3.8.1] và tự chấm dứt tài khoản của người đó tại RP bất kể IdP [S2 §3.8]. Demo E1 `1b`: xác thực OK, vẫn bị từ chối vào kho.
- **Cái giá: IdP thành chỗ cả vùng dựa vào.**
  - *Bị xâm phạm:* "successful attacks on the IdP can propagate through to the RPs that rely on that IdP" [S2 §6.1]; ví dụ trong bảng đe doạ: "Compromised IdP asserts the identity of a claimant who has not properly authenticated" [S2 §6.1 Bảng 3]. Ai lấy được khoá ký riêng của IdP thì làm được token có chữ ký hợp lệ mà RP chấp nhận [B1].
  - *Ngừng hoạt động:* NIST SP 800-63C-4 **không bàn** chuyện này. Sự cố công khai: 14/12/2020, hệ thống quản lý danh tính tập trung của Google trả lỗi toàn cầu → "we couldn’t verify that user requests were authenticated and served errors to our users"; mọi dịch vụ cần đăng nhập bằng tài khoản Google bị ảnh hưởng ở mức khác nhau [B2]. (Hạng B; là xác thực tập trung trong một công ty, không phải liên kết giữa nhiều tổ chức.)
  - *Phòng thủ (mức khái niệm):* RP vẫn tự theo dõi và đánh giá rủi ro [S2 §6.1]; khoá ký cất an toàn, xoay vòng được [S2 §3.6.1, §3.6.2]; assertion hạn ngắn, chỉ cho một RP [S2 §3.13.4, §4.9]; IdP và RP báo cho nhau khi tài khoản bị khoá/nghi bị chiếm [S2 §4.8].

## 2. Khẳng định dự kiến trong brief — kết quả

| # | Khẳng định (brief) | Kết quả | Nguồn | Ghi chú |
|---|---|---|---|---|
| 1 | Federated identity: RP tin assertion/ID token do IdP cấp và ký (OIDC Core 1.0, SAML 2.0) | **verified** (có sắc thái) | S1 §1.2, §2; S2 §1, §3.5, §3.13.2; S4 §2; S5 §4.1, §4.1.4.5; S7 E26; S6 | Sắc thái: (a) "tin" là do **thoả thuận trước** + khoá công khai lấy qua kênh an toàn [S2 §3.5, §3.6]; (b) SAML Core chỉ nói assertion "MAY be signed" [S4 §5.1] — bắt buộc ký là ở Profiles (POST binding) [S5 §4.1.4.5, S7]; (c) OIDC code flow: ID Token nhận thẳng từ Token Endpoint thì "TLS server validation MAY be used … in place of checking the token signature" [S1 §3.1.3.7]. Không ảnh hưởng mức khái niệm. |
| 2 | SSO: đăng nhập một lần ở IdP, dùng cho nhiều ứng dụng | **verified** | S2 §1, Glossary (SSO), §4.7; S5 §4.1 | NIST: SSO "generally implemented with a federation protocol" — tức thường, không phải luôn luôn. Federation dùng được cả trong một tổ chức lẫn giữa các tổ chức [S2 §1]. |
| 3 | RP kiểm chữ ký, issuer, audience, thời hạn của token | **verified** | S2 §4.9, §3.13.2, §3.13.4; S1 §3.1.3.7; S5 §4.1.4.3; S8 §4.1.3–4.1.4; E1 | Danh sách đầy đủ còn có nonce, chống dùng lại, mức đảm bảo [S2 §4.9]. Bốn mục trong brief là đủ cho video, miễn **không** nói "chỉ cần kiểm chữ ký" (xem F1). |
| 4 | Xác thực tập trung không có nghĩa phân quyền tập trung — mỗi ứng dụng vẫn quyết authorization | **verified** (có sắc thái) | S2 §3.2.3, §3.8, §3.8.1; S1 §1.2 (Authentication Context); S4 §2; E1 | Sắc thái: IdP có thể gửi **thuộc tính** (vd. phòng ban) để RP dùng khi tự quyết quyền [S2 §3.2.3 ABAC, §4.9]; SAML còn có `AuthzDecisionStatement` (đã "frozen") [S4 §2.7.4]; IdP có thể **không cấp** assertion cho một RP nằm trong blocklist [S2 §4.6.1.2]. → Không nói "IdP không bao giờ dính tới quyền"; nói "quyết bạn được làm gì ở đây là việc của ứng dụng". |
| 5 | IdP là điểm phụ thuộc: hỏng/bị xâm phạm ảnh hưởng mọi bên (NIST SP 800-63C-4) | **partially** | Bị xâm phạm: S2 §6.1 (A), B1. Hỏng/ngừng: chỉ B2 (B). | NIST nói tấn công IdP "**can** propagate" tới RP và "**could potentially** move laterally" [S2 §6.1] — không nói "mọi bên". NIST **không** nói gì về IdP ngừng hoạt động. Cụm "mục tiêu giá trị cao" không có nguyên văn trong nguồn (xem sources.md "Không tìm được nguồn"). Đề xuất lời: *"Nơi cấp thẻ hỏng hay bị kẻ gian chiếm thì các làng dựa vào nó đều có thể bị ảnh hưởng."* (bị chiếm: S2 §6.1; hỏng: B2 — fact-checker quyết có chấp nhận B2 cho nửa "hỏng" không; nếu không, chỉ giữ nửa "bị chiếm"). |

## 3. Ánh xạ làng → kỹ thuật (đối chiếu outline hàng 46)

| Trong làng (outline/brief) | Kỹ thuật | Khớp? | Nguồn |
|---|---|---|---|
| Mỗi làng tự cấp thẻ, tự giữ danh sách; chị Lái mang năm cái thẻ | mỗi ứng dụng tự quản tài khoản + mật khẩu riêng ("direct authentication") | khớp | S2 §1 ("without the need to hold or maintain separate authenticators at each RP"), §3.8.3 |
| Mất thẻ, làng vẫn giữ danh sách cũ | tài khoản ở từng RP không tự biết khi người dùng đổi/khoá ở nơi khác | khớp | S2 §3.8 (vòng đời riêng), §4.8 |
| Các làng thoả thuận cùng tin **một nơi cấp thẻ** ở đình | IdP + trust agreement | khớp | S2 §3.5, §3.6 |
| Làng khác chỉ kiểm **dấu** của nơi ấy | RP kiểm chữ ký assertion bằng khoá công khai IdP | khớp **một phần** — còn phải kiểm "cấp cho làng nào", "còn hạn" (F1) | S2 §3.13.2, §4.9 |
| Ai được vào đâu thì mỗi làng tự quyết (nhắc ds27) | authZ ở RP | khớp | S2 §3.8.1 |
| Nơi cấp thẻ hỏng hoặc bị lừa → cả vùng ảnh hưởng | IdP là điểm phụ thuộc | khớp với sắc thái #5; "bị lừa" nên đổi thành "bị kẻ gian chiếm" cho đúng nghĩa *compromised* | S2 §6.1; B1; B2 |
| "Người thì đã có **thẻ chung**" | một tài khoản ở IdP | **dễ hiểu sai** (F2) | S2 Glossary (SSO), §3.13.4 |
| Các phường, các kho mở hòm của nhau vẫn dùng mật khẩu chép tay (mầm ds47) | thông tin xác thực giữa máy với máy (secrets) | là chi tiết truyện (`ASSUMPTION`); về phạm vi: NIST SP 800-63C-4 dành cho *subscriber* = "An individual" [S2 Glossary] — tức chuẩn này nói về **người**, không về service với service. Nguồn A cho phần secrets: để ds47 (CWE-798…) | S2 Glossary |
| Ẩn dụ chung: "dấu" = chữ ký số (ds28), "thẻ bài" = xác thực (ds27) | | đúng quy ước season-2 §5 | — |

## 4. Nhịp "Khác với làng ở chỗ…" — phương án có nguồn

- **K1 (khuyến nghị): Không có một "thẻ chung" đem đi khắp nơi.** *"Khác với làng ở chỗ: mỗi lần chị Lái vào một làng, nơi cấp thẻ viết một tờ mới, ghi đúng tên làng ấy, chỉ dùng được ít phút."* Nguồn: S2 §3.13.4 ("All RPs SHALL check that the audience of an assertion contains an identifier for their RP … prevent … replay of an assertion generated for one RP at another RP"; một audience bắt buộc từ FAL2), §4.9 (mỗi assertion là một lần xác thực riêng; hạn ngắn); S1 §2, §3.1.3.7 (`aud`, `exp`); S5 §4.1.4.2; S8 §4.1.3; E1 `2a`. Ưu điểm: sửa luôn hình ảnh "thẻ chung" (F2). Lưu ý: NIST/OIDC **không** cho con số "ít phút" — chỉ nói hạn ngắn, "should not be longer than necessary" [S2 §4.9]; OIDC cho phép lệch đồng hồ "usually no more than a few minutes" [S1 §2]. Nếu muốn an toàn tuyệt đối: "chỉ dùng được một lúc ngắn".
- **K2: Khoá ở nơi cấp không tự đuổi người đang ở trong làng.** *"Khác với làng ở chỗ: khoá tài khoản ở nơi cấp thẻ, người đã vào ứng dụng vẫn có thể ở lại tới hết phiên — trừ khi hai bên có báo cho nhau."* Nguồn: S2 §4.7 ("The IdP terminating the subscriber’s session at the IdP will not necessarily terminate any sessions … at downstream RPs"; phiên ở RP "will far outlive the validity of the assertion"), §4.8 (IdP SHOULD báo khi tài khoản bị khoá), §3.8; S1 §2 (NOTE: `exp` "unrelated" với phiên). Ưu điểm: nối thẳng với hook "mất thẻ, làng vẫn giữ danh sách cũ" và chặn hiểu lầm "SSO = khoá một chỗ là xong mọi nơi ngay". Nhược: dài, khó gói trong 3–5 giây.
- **K3: Làng không nhìn mặt nơi cấp thẻ — tin vì đã nhận trước "mẫu dấu".** *"Khác với làng ở chỗ: máy không nhận ra dấu bằng mắt; mỗi ứng dụng phải lấy trước khoá kiểm của nơi cấp thẻ qua đường an toàn, và lấy lại khi nơi cấp đổi khoá."* Nguồn: S2 §3.5, §3.6, §3.6.1; S1 §3.1.3.7. Nối ds28 (con dấu). Nhược: trùng ý ds28/ds33.

Chọn **một** (bible §6: một câu, 3–5 giây). K1 quan trọng nhất về độ chính xác của ẩn dụ chính; nếu K1 đã được đưa vào phần truyện (xem F2), dùng K2.

## 5. Đề xuất sửa brief / outline (nguồn mâu thuẫn hoặc không đủ)

1. **F1 [major] Brief *Ý chính*: "mỗi bên chỉ cần kiểm chữ ký".** Bị nguồn A bác: RP "SHALL validate the assertion by checking that **all** of the following are true" — chữ ký, issuer, thời hạn, audience, nonce, điều khoản, chống dùng lại [S2 §4.9]; OIDC [S1 §3.1.3.7]; SAML [S5 §4.1.4.3]. Nếu chỉ kiểm chữ ký, một token hợp lệ cấp cho làng A dùng được ở làng B (E1 `2a`, S2 §3.13.4, §6.1 "Assertion Redirect"). Đề xuất: *"mỗi bên kiểm dấu và vài dòng trên tờ: ai cấp, cấp cho làng nào, còn hạn không"*. Ở mức làng: tờ có dấu ghi tên làng nhận và ngày hết hạn.
2. **F2 [major nếu script nói thẻ dùng chung ở mọi làng] Outline cột giải pháp: "người thì đã có thẻ chung".** Cái người dùng có chung là **một tài khoản và cách đăng nhập ở một nơi** [S2 Glossary SSO: "one account and its authenticators"]; còn bằng chứng đưa cho từng ứng dụng là **từng tờ riêng, ghi tên ứng dụng đó, hạn ngắn** [S2 §3.13.4, §4.9]. Một thẻ dùng được ở mọi làng giống đúng loại đe doạ NIST liệt kê ("Assertion Redirect", "Assertion Reuse" — S2 §6.1 Bảng 3). Đề xuất: "chị Lái chỉ trình diện ở nơi cấp thẻ; đến làng nào, nơi ấy đưa chị một tờ có dấu ghi tên làng ấy", hoặc giữ chữ "thẻ chung" trong truyện nhưng dùng K1 để chữa.
3. **F3 [minor] Brief khẳng định 5: "ảnh hưởng mọi bên".** NIST dùng "can"/"could potentially" [S2 §6.1]; không tuyệt đối hoá (bible §7.4). Nửa "hỏng" không có nguồn A (chỉ B2). Xem đề xuất lời ở §2 #5. Outline "bị lừa" → "bị kẻ gian chiếm".
4. **F4 [minor] Khẳng định 4 — đừng nói quá:** không nói "IdP không liên quan gì tới quyền" (IdP gửi thuộc tính dùng cho ABAC; SAML có AuthzDecisionStatement; IdP có thể chặn cấp cho một RP) [S2 §3.2.3, §4.6.1.2; S4 §2.7.4]. Câu kết outline *"Một nơi biết bạn là ai. Mỗi nhà vẫn tự quyết bạn được vào đâu."* — **khớp** nguồn [S2 §3.8.1], giữ được.
5. **F5 [minor] Hook "mất thẻ, làng vẫn giữ danh sách cũ" → giải pháp không được hứa "khoá một chỗ là mọi làng biết ngay".** Phiên ở RP tách khỏi IdP; khoá ở IdP chặn được **lần đăng nhập mới** qua IdP, còn phiên đang mở ở RP thì tuỳ có tín hiệu/đồng bộ hay không [S2 §4.7, §4.8, §9.5]. Cách nói an toàn: "khoá ở nơi cấp thì từ lần sau không vào làng nào được nữa".
6. **F6 [minor] Outline cột nguồn "OpenID Connect Core 1.0; NIST SP 800-63C-4; OASIS SAML 2.0 Core":** đúng, nên ghi rõ bản: OIDC Core 1.0 **errata set 2** (2023); NIST SP 800-63C-4 **Final 07/2025**; thêm **SAML 2.0 Profiles §4.1** (luồng SSO, quy tắc kiểm) và **Errata 05**. NIST tự dẫn OIDC "errata set 1" — ghi nhận, không ảnh hưởng nội dung dùng ở đây. Bảng 4 của NIST có số mục lệch (xem sources.md).

## 6. Hiểu lầm phổ biến & sắc thái (cho scriptwriter)

- **"SSO = một mật khẩu cho mọi trang."** Sai hình ảnh: mật khẩu chỉ nhập ở IdP; các ứng dụng **không** thấy mật khẩu, chỉ nhận assertion có chữ ký [S2 §1, §3.2.3; S2 §4.9 "Assertions SHALL NOT contain subscriber authentication secrets (e.g., passwords)"]. Dùng chung một mật khẩu ở nhiều trang (password reuse) là chuyện khác hẳn.
- **"Kiểm chữ ký là đủ."** Sai — xem F1.
- **"Token của IdP dùng ở đâu cũng được."** Sai — `aud` [S2 §3.13.4, S1 §2].
- **"Hạn của token = thời gian đăng nhập."** Sai — hạn assertion chỉ để RP xử lý; phiên ở RP sống riêng và thường lâu hơn [S2 §4.7, §4.9 "Assertion validity time windows SHALL NOT be used to limit the session at the RP"; S1 §2 NOTE].
- **"Đăng xuất ở IdP là đăng xuất khắp nơi."** Không nhất thiết [S2 §4.7].
- **"OAuth là đăng nhập."** OIDC là lớp danh tính *trên* OAuth 2.0 [S1 Abstract]; ds45 lo phần OAuth = uỷ quyền. Trong ds46 chỉ cần nói OpenID Connect/SAML.
- **"Federation chỉ dùng giữa các công ty."** Không — dùng được cả trong một tổ chức [S2 §1].
- **"SSO an toàn hơn/kém an toàn hơn"** — không tuyên bố tuyệt đối; nguồn chỉ nói lợi ích (không phải giữ thẻ riêng ở mỗi nơi — S2 §1) và rủi ro (tấn công IdP lan sang RP — S2 §6.1). Nếu nói đánh giá → đánh dấu `[OPINION]`.
- **Bearer:** assertion kiểu bearer — ai cầm được bản hợp lệ thì có thể mạo danh ở RP đó [S2 §3.14; S5 §4.1 "bearer"]. Nối ds45 ("ai cầm giấy cũng dùng được") nếu cần; không bắt buộc.

## 7. Ví dụ thực tế (cho phần mở/đối chiếu — không bắt buộc đưa lên video)

1. **Khoá ký bị lấy → token giả được tin (2023)** [B1]: kẻ tấn công có được một khoá ký (loại dành cho tài khoản cá nhân) và một lỗi kiểm token khiến khoá đó được chấp nhận cho cả token doanh nghiệp → đọc email của khoảng 25 tổ chức. Bài học khái niệm: (a) ai giữ khoá ký của IdP là "làm được dấu"; (b) RP phải kiểm **đúng khoá của đúng IdP cho đúng loại token** — chính lỗi kiểm này mở đường. Khắc phục công bố: thay & thu hồi khoá, sửa lỗi kiểm, chuyển khoá sang kho bảo vệ cứng hơn [B1]. Chỉ dùng ở mức này; không mô tả kỹ thuật tấn công.
2. **Hệ thống danh tính tập trung ngừng 47 phút (14/12/2020)** [B2]: dịch vụ cần đăng nhập tài khoản Google trả lỗi trên toàn cầu vì hệ thống quản lý danh tính tập trung bị giảm năng lực do lỗi tự động hoá quota. Bài học: mọi thứ phụ thuộc một nơi xác thực thì nơi đó ngừng là cả loạt dịch vụ ngừng. Lưu ý: trong một công ty, không phải federation liên tổ chức.
3. **Ví dụ đời thường (giả định, không cần nguồn):** "Đăng nhập bằng tài khoản công ty" vào nhiều ứng dụng nội bộ; nghỉ việc → tài khoản bị khoá ở một nơi. NIST có ví dụ tương ứng: SSO doanh nghiệp, tài khoản bị chấm dứt ở IdP thì IdP báo qua provisioning API để RP chấm dứt ngay [S2 §9.5]. Nếu dùng trong script, gắn `[ASSUMPTION]`.

Bible §7.6: series dạy khái niệm, không nêu tên sản phẩm. Hai sự cố trên **không nên** nêu tên công ty trên màn hình; nếu cần nhắc, dùng mô tả chung + nguồn trong mô tả video.

## 8. Code
Không có code trên màn hình (brief). Demo kiểm chứng E1 ở `research/code/` (README ghi môi trường và giới hạn). Không có khoá/secret nào được lưu.

## Không tìm được nguồn
- Phát biểu chung "IdP hỏng thì **mọi** bên ngừng" có nguồn A → không có (chỉ B2). Không dùng tuyệt đối.
- Cụm "mục tiêu giá trị cao" → không có nguyên văn; thay bằng ý của S2 §6.1 + B1.
- Mọi con số (tỉ lệ dùng SSO, thời hạn token "chuẩn", số sự cố) → không có trong nguồn đã đọc; không dùng.
- Trang CISA (advisory AA20-352A và trang báo cáo CSRB về sự cố email 2023) → HTTP 403, không đọc được, không trích, không dẫn chi tiết nào từ đó.
