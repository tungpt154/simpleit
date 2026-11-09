# Fact-check — 2026-046-ds46-nam-xom-nam-cai-the

## Kiểm lại độc lập v1.3 — 2026-11-09

**Kết quả hiện hành: passed** sau khi sửa major bên dưới. Bản v1 được kiểm bên dưới không bao phủ thay đổi v1.3. Bản đầu kiểm có SHA-256 `1474b93dbe5387e3dc4db6f2822cc67daa220f0b4000e08aa0ae11bb4995f66c`; bản sau sửa được kiểm lại có SHA-256 `8cc4c6b29a5f96aa1482309f95a068f616000f19f46d4cd6533de252cdc2f095`. Lệnh đếm VO theo bible cho 317 từ.

| Vị trí | Khẳng định | Kết quả | Mức độ / đề xuất |
|---|---|---|---|
| Nhịp 13, dòng nhỏ | “trừ khi IdP báo cho ứng dụng” | partially: tín hiệu có thể giúp phối hợp nhưng tự nó không đảm bảo phiên được cắt ngay. [NIST SP 800-63C-4 §4.7–4.8](https://pages.nist.gov/800-63-4/sp800-63c.html) mô tả phiên độc lập, tín hiệu và hành động ở RP theo thỏa thuận. | **major đã sửa:** dòng trên màn hình nay là “có thể cắt nếu IdP báo và ứng dụng xử lý phù hợp”; verified. Ghi chú fact-check trong script vẫn dẫn câu cũ, cần cập nhật khi thuận tiện. |

Kiểm lại nguồn gốc NIST §3.13, §4.7–4.9, §6.1 và [OpenID Connect Core §3.1.3.7](https://openid.net/specs/openid-connect-core-1_0.html): ký và kiểm assertion, giới hạn audience, thời hạn, phiên độc lập và rủi ro IdP phù hợp ví dụ; OIDC có ngoại lệ kiểm TLS trong luồng cụ thể nên không diễn giải câu chuyện là quy tắc bắt buộc cho mọi triển khai. Nhịp 1–7 và 15 là truyện giả định; hook được nhịp 3 chứng minh; nhịp 14 được gắn OPINION; không có mã chạy trên màn hình, PII hay hướng dẫn tấn công. Nhịp 8–12 và phần VO nhịp 13 không phát hiện blocker/major khác. Visual nhịp 6 cần giữ khác biệt hạn tờ với hạn phiên được nêu rõ ở nhịp 13. Kiểm QA lại thời lượng giọng đọc, tính liên tục và hình ở storyboard.

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-11-01
- **Kết quả:** **passed** (0 blocker · 0 major · 8 minor)

Phương pháp: tự tải lại nguồn gốc vào thư mục tạm riêng, không dựa vào tóm tắt của researcher.
- **S2 NIST SP 800-63C-4:** tải PDF chính thức từ nvlpubs.nist.gov, `pdftotext -layout`, grep từng câu dùng trong script. Có nguyên văn: §1 "sometimes known as single sign-on", "within a single security domain"; Glossary SSO "one account and its authenticators … generally implemented with a federation protocol" (ngắt dòng trong PDF); §3.8.1 "different access rights with the same account … out of scope"; §3.13.2 "SHALL be cryptographically signed"; §3.13.4 "Restriction to a single audience is required at FAL2 and above"; §4.7 "far outlive the validity of the assertion", "will not necessarily terminate any sessions … at downstream RPs"; §4.8 "SHOULD send a signal … terminated, suspended, or disabled"; §4.9 "all of the following are true" (7 mục: chữ ký, issuer, thời gian, audience, nonce, transaction terms, assertion identifier/replay), "Assertion validity time windows SHALL NOT…", "SHALL NOT contain subscriber authentication secrets"; §3.6.1 khoá mới qua "authenticated protected channel, as in the initial cryptographic key establishment"; §6.1 "can propagate through to the RPs", "independent monitoring", Bảng 3 "Compromised IdP".
- **S3 CSRC:** "Date Published: July 2025", lịch sử "07/31/25: SP 800-63C-4 (Final)" là bản hiện hành. Đúng "Final 07/2025".
- **S1 OIDC Core:** tải HTML, tiêu đề "OpenID Connect Core 1.0 incorporating errata set 2". Có nguyên văn: "ID Tokens MUST be signed using JWS"; §3.1.3.7 "does not list the Client as a valid audience", "TLS server validation MAY be used … in place of checking the token signature", "MUST use the keys provided by the Issuer"; nonce "to mitigate replay attacks"; NOTE `exp` "unrelated the lifetime of the authenticated session between the RP and the OP".
- **S4/S5 SAML 2.0 Core + Profiles:** tải PDF OASIS. Core dòng 343, 351 ("relying parties", "identity provider"), §5.1 "MAY be signed". Profiles dòng 386 (SP "consumes the assertion"), 567 (AudienceRestriction), 575 ("Verify any signatures present"). Khớp sources.md.
- S6, S7, S8: không mở lại (chỉ bổ trợ, không có câu nào trên video chỉ dựa vào chúng).
- **Độ dài:** chạy nguyên lệnh bible §6 trong repo, locale mặc định: **330** (= trần ≤ 330). C-locale: 304 (trùng số đếm tay của scriptwriter).
- **Liên tục:** đọc ds27, ds28 script (bảng nhịp), ds45 (hook + teaser), ds47 (nhịp 1–3), cast.md, bible §3, season-2 §3–§5, outline-s2 hàng 45–47, 51.

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Chị Lái đánh rơi túi thẻ… phải đi báo đủ năm xóm." | Hook (VO + on-screen) | ASSUMPTION | — | Nhịp 3 chứng minh. Không hứa "khoá một chỗ là xong". | minor (M2, visual) | Xem M2 |
| 2 | "Làng giờ có năm xóm. Xóm nào cũng tự cấp thẻ bài, tự giữ danh sách." | Nhịp 2 | ASSUMPTION | (S2 §1 "separate authenticators at each RP") | Câu mốc đúng season-2 §3. Xóm Chợ + 4 xóm = 5. Ánh xạ đúng: mỗi ứng dụng tự giữ tài khoản. | — | — |
| 3 | "Mất túi, chị lội đi báo từng xóm. Xóm chưa được báo, ai cầm thẻ vẫn vào được." | Nhịp 3 | ASSUMPTION | (S2 §3.8, §4.8) | Ánh xạ đúng (tài khoản ở mỗi nơi có vòng đời riêng). Người lạ chỉ đứng cầm thẻ, không có thao tác tấn công. | — | — |
| 4 | "Cụ Bá chốt cho các xóm cùng tin một nơi cấp thẻ ở đình, mỗi xóm giữ sẵn mẫu dấu của đình" | Nhịp 4 | ASSUMPTION | (S2 §3.5, §3.6, §3.6.1) | Ánh xạ đúng: trust agreement có trước, khoá kiểm nhận qua kênh tin cậy ("nhận tận tay"). "dấu" = chữ ký số, đúng season-2 §5. | minor (M4, liên tục ds28) | Xem M4 |
| 5 | "Chị Lái chỉ trình thẻ ở đình. Vào xóm nào, đình viết một tờ mới có dấu, ghi tên xóm ấy, hạn ngắn." | Nhịp 5 | ASSUMPTION | (S2 §3.13.4, §4.9; S1 §2) | **⚠/F2 đạt.** Không có "thẻ chung" đem đi khắp xóm. Thẻ của đình không trình ở xóm (visual nhịp 5, 9). Không có con số hạn. | — | — |
| 6 | "Xóm kiểm dấu, tên xóm, hạn, tờ chưa dùng lần nào. Chị vào được gian nào, xóm tự quyết." | Nhịp 6 | ASSUMPTION | (S2 §4.9 mục 1, 3, 4, 7; §3.8.1) | **⚠/F1 đạt** ở phần xóm. Cảnh tờ "xóm Gốm" bị xóm Chè trả lại khớp S2 §3.13.4 và demo E1 `2a`. Sổ quyền nhắc ds27 đúng. | — | — |
| 7 | "Mất thẻ, chị chỉ báo đình, từ lần sau không ai xin được tờ mang tên chị. Giá: cả năm xóm dựa vào đình." | Nhịp 7 | ASSUMPTION | (S2 §4.7, §4.8; §3.5) | **⚠/F5 đạt.** Chỉ hứa chặn lần sau. "Cả năm xóm dựa vào đình" là sự phụ thuộc, không khẳng định "đình ngừng là cả năm xóm ngừng". | — | — |
| 8 | "Trong hệ thống, đây là SSO, đăng nhập một lần, thường nhờ liên kết danh tính. Nơi cấp thẻ là identity provider." · on-screen `federation`, `IdP`, `OpenID Connect` · `SAML`, `relying party (RP)` | Nhịp 8 | FACT | S2 §1, Glossary; S1 §1.2; S4 §2; S5 §4.1 | **verified.** "thường" khớp "generally implemented with a federation protocol". RP/IdP đúng tên trong OIDC và SAML Core. | — | — |
| 9 | "Nó xác thực bạn, rồi gửi cho từng ứng dụng một token riêng, có chữ ký." · `ID Token` / `assertion` · dòng nhỏ "ứng dụng không thấy mật khẩu của bạn" | Nhịp 9 | FACT | S2 §1, §3.13.2, §3.13.4, §4.9; S1 §2 | **verified.** NIST SHALL ký; OIDC "MUST be signed". "token riêng": NIST SHOULD một audience, bắt buộc từ FAL2; lời đọc mô tả cách làm, không nói "luôn luôn" nên chấp nhận được. Dòng nhỏ khớp §4.9 "SHALL NOT contain subscriber authentication secrets". SAML Core chỉ "MAY be signed", bắt buộc nằm ở Profiles. Không ảnh hưởng mức khái niệm. | — | — |
| 10 | "Ứng dụng kiểm chữ ký bằng khoá nhận trước, kiểm ai cấp, cấp cho ai, còn hạn không. Chỉ kiểm chữ ký thì chưa đủ." · `signature` `issuer` `audience` `expiry` · dòng nhỏ "và `nonce`, chống dùng lại" | Nhịp 10 | FACT | S2 §4.9, §3.13.2, §3.6.1; S1 §3.1.3.7; S5 dòng 575; S8 | **verified.** **⚠/F1 đạt**: câu "Chỉ kiểm chữ ký thì chưa đủ" có trong VO và on-screen. "Khoá nhận trước" khớp §3.6.1 (kênh có xác thực, thiết lập ban đầu) và OIDC "keys provided by the Issuer". Sắc thái OIDC code flow (TLS thay cho kiểm chữ ký) không đưa lên video: chấp nhận, vì NIST §3.13.2 vẫn là SHALL. "nonce, chống dùng lại": OIDC nói nonce "mitigate replay"; NIST tách nonce và assertion identifier. Gộp ở dòng nhỏ là chấp nhận được. | — | — |
| 11 | "Bạn là ai, identity provider xác thực. Bạn được làm gì, ứng dụng tự quyết." · dòng nhỏ "IdP có thể gửi thêm thông tin (vd. phòng ban); quyết quyền vẫn là việc của ứng dụng" | Nhịp 11 | FACT | S2 §3.2.3, §3.8, §3.8.1, §4.9 | **verified.** **⚠ authN tập trung ≠ authZ tập trung đạt**, không nói quá (KĐ4). Ghi chú nhỏ cho sources: §3.8.1 nói "different access rights … depending on which federated account is used", nên căn cứ mạnh nhất là §3.8 ("access rights at the RP") cùng câu "out of scope" của §3.8.1 và §3.2.3. | — | — |
| 12 | "Giá: identity provider bị kẻ gian chiếm thì hại có thể lan sang các ứng dụng tin nó." · "cả hệ thống dựa vào IdP" · dòng nhỏ "giữ kỹ khoá ký, ứng dụng vẫn tự theo dõi" | Nhịp 12 | FACT | S2 §6.1, Bảng 3; §3.6.2 | **verified.** Đúng "can propagate through to the RPs that rely on that IdP". Có "có thể", không có "mọi bên", không có "mục tiêu giá trị cao". **Nửa "IdP ngừng hoạt động" (chỉ có nguồn B2) đã bỏ** khỏi VO và màn hình. Visual "có ô bị lan, có ô không" đúng. Có phần phòng thủ. | — | — |
| 13 | "Khác với làng ở chỗ: vào rồi, ứng dụng giữ phiên riêng, thường lâu hơn hạn token. Khoá ở identity provider chưa chắc cắt ngay người đang dùng." · dòng nhỏ "trừ khi IdP báo cho ứng dụng" | Nhịp 13 | FACT | S2 §4.7, §4.8, §4.9, §3.8 | **verified.** "In most cases … far outlive" → "thường". "will not necessarily terminate" + §4.8 chỉ là SHOULD → "chưa chắc". Nhịp "Khác với làng" có nguồn A, đạt season-2 §2.1. S1 §2 NOTE nói về phiên "between the RP and the OP", nên chỉ là bổ trợ yếu; NIST là căn cứ chính. | minor (M5, M6) | Xem M5, M6 |
| 14 | "Một nơi biết bạn là ai. Mỗi xóm vẫn tự quyết bạn được vào đâu." | Câu kết | OPINION | (S2 §3.8.1) | Đúng về kỹ thuật, khớp outline (đổi "nhà" thành "xóm"). | — | — |
| 15 | "Nhưng rồi… người thì có nơi cấp thẻ, còn các phường mở kho vẫn dùng mã khắc trên cột đình." | Teaser | ASSUMPTION | (S2 Glossary: subscriber = "An individual") | Khớp outline hàng 46 (teaser), hàng 47 và hook ds47 "Mã khoá kho lương, khắc ngay trên cột đình." Có phường Rèn, chú Tào hay quên, đúng ds47. | minor (M3, visual) | Xem M3 |
| 16 | Outro "Follow kênh và ấn thích để không bỏ lỡ video mới!" | Đuôi tập | — | outro.vi.txt | Đúng bible §5, không tính vào số âm tiết. | — | — |

## Danh sách lỗi và đề xuất sửa

| # | Mức độ | Nhịp | Vấn đề | Đề xuất sửa (scriptwriter quyết câu chữ) |
|---|---|---|---|---|
| M1 | minor | Header | Header vẫn ghi "Chưa chạy lệnh bible §6", dự kiến ~324. Season-2 §2.4 yêu cầu ghi kết quả lệnh. Kết quả thật: **330** (locale mặc định), đúng bằng trần; C-locale ra 304. | Ghi "lệnh bible §6: 330". Không được thêm chữ nào nữa. QA phải bấm giờ bằng giọng Thanh Bình: ds25 ra 332 đã chạy tới ~92s. |
| M2 | minor | 1 ↔ 3 (visual) | Hook vẽ **túi vải** năm thẻ rơi, VO nhịp 3 nói "Mất túi". Nhưng visual nhịp 3 (và teaser ds45) lại cho năm thẻ **treo lách cách ở thắt lưng**. | Storyboard: năm thẻ xâu vào một túi nhỏ hoặc dây đeo ở thắt lưng, rồi cả túi rơi. Cách này giữ được hình ds45. |
| M3 | minor | 15 (visual) | Visual ghi "một dãy **chữ số** khắc thô", nhưng ngay câu sau lại ghi "ký hiệu giả, không đọc được". ds47 nhịp 1 thì ghi rõ "không phải chữ số hay mật khẩu thật nào, chỉ là nét khắc trang trí". | Đổi thành "một dãy ký hiệu khắc thô (nét trang trí, không phải chữ số)" cho khớp ds47. |
| M4 | minor | 4 (liên tục ds28) | Ở ds28, con dấu là **của riêng cụ Bá** ("chỉ cụ giữ"), mẫu dấu của cụ treo ở đình. Ở ds46, dấu là của **nơi cấp thẻ**, do ông Lành ngồi giữ. Người xem mùa 1 có thể tưởng ông Lành đóng dấu của cụ Bá, tức là "dấu ai giữ cũng được". Như vậy ngược với ds28 và ds47. | Storyboard cho nơi cấp thẻ một con dấu riêng, có hình khác dấu cụ Bá (ví dụ dấu vuông có hình mái đình), cất trong hộp chỉ người ở bàn cấp thẻ giữ. Không cần sửa VO. |
| M5 | minor | 13 (dựng ý "Khác với làng") | Vế xóm của phép so sánh ("hết cát thì chị ra khỏi xóm ấy") chỉ có ở visual nhịp 13. Nhịp 5–6 không cho thấy hạn của tờ cũng là thời gian được ở trong xóm ấy, nên chỗ "khác" khó thấy. Đây không phải lỗi chính xác. | Storyboard nhịp 6: cho người gác lật đồng hồ cát khi chị bước vào. Nhịp 13 bên trái giữ cảnh "hết cát, chị đã ra cổng". |
| M6 | minor | sources.md / ghi chú nhịp 13 | Dẫn S1 §2 NOTE ("unrelated the lifetime of the authenticated session between the RP and the OP") làm căn cứ cho "phiên ở ứng dụng". NOTE nói về phiên giữa RP và OP, chưa hẳn là phiên người dùng ở ứng dụng. | Ghi S1 §2 NOTE là bổ trợ; căn cứ chính là S2 §4.7 và §4.9. Nhãn nhịp 13 có thể giữ [S2][S1]. |
| M7 | minor | TTS / thuật ngữ | `pronunciation.tsv` chưa có "SSO", "identity provider" (chỉ có "token" = ok). `docs/glossary.md` chưa có federation / SSO / identity provider / session (phiên). | Thêm dòng vào pronunciation.tsv và nghe thử trước khi dựng VO. Đề xuất thêm vào glossary: federation = liên kết danh tính, session = phiên. |
| M8 | minor (sản xuất) | 2, 4 | "Trưởng xóm Lụa" chưa có trong bảng nhân vật season-2 §4 (mới có ông Sành, bà Thơm, ông Kình). | Lead/storyboarder chốt dấu hiệu (tên theo vai, không gắn vùng miền) và ghi vào cast.md trước khi dựng. Không phải lỗi nội dung. |

## Kiểm từng ⚠ (season-2 §2.5; outline hàng 46 + ghi chú sau research)

| ⚠ | Ở đâu trong script | Kết quả |
|---|---|---|
| F1: RP kiểm nhiều thứ chứ không chỉ chữ ký | Nhịp 6 (dấu · tên xóm · hạn · chưa dùng), nhịp 10 VO + on-screen "chỉ kiểm chữ ký: chưa đủ", Takeaway | **Đạt.** Khớp S2 §4.9 "all of the following", S1 §3.1.3.7, S5 dòng 575. |
| F2: không có thẻ chung dùng ở mọi xóm | Nhịp 5, 6, 9, 10 (cảnh "app A" sang "app B" bị trả lại) | **Đạt.** Một tài khoản ở IdP (Glossary SSO), mỗi ứng dụng một token riêng ghi audience, hạn ngắn. Ý cũ "người thì đã có thẻ chung" trong outline không còn trong script. |
| authN tập trung ≠ authZ tập trung (nhắc ds27) | Nhịp 6, 11, câu kết | **Đạt.** Không nói IdP không dính gì tới quyền (dòng nhỏ có thuộc tính). |
| Nơi cấp thẻ bị chiếm → có thể lan | Nhịp 12 | **Đạt.** Có "có thể", "các ứng dụng tin nó". **Nửa "IdP ngừng" (chỉ B2) đã bỏ.** Không nêu tên công ty hay sự cố (B1, B2). |
| Khoá ở nơi cấp không tự đuổi người đang ở trong làng | Nhịp 7 ("từ lần sau"), nhịp 13 | **Đạt.** "chưa chắc cắt ngay", có dòng nhỏ "trừ khi IdP báo". |
| Mầm ds47: phường, kho vẫn dùng mã chép tay | Teaser | **Đạt** (truyện). Khớp ds47 nhịp 1–3. Chỉ có visual M3. |
| Quy ước: dấu = chữ ký số; thẻ bài = xác thực; người lạ = kẻ gian; tiếng mõ chỉ ở nhịp 8 | Toàn tập | **Đạt.** Không có "dấu" nào dùng cho hash. Tiếng mõ chỉ ở nhịp 8. |

## Tiêu chuẩn mùa 2 (season-2 §2)
- **#1 nguồn A cho từng giải pháp** (đã tự mở lại). Một nơi cấp thẻ / SSO / federation: S2 §1, Glossary; S1 §1.2; S4 §2. Tờ riêng ký, ghi audience, hạn ngắn: S2 §3.13.2, §3.13.4, §4.9; S1 §2. Kiểm nhiều thứ: S2 §4.9; S1 §3.1.3.7; S5. authZ ở ứng dụng: S2 §3.2.3, §3.8, §3.8.1. Cái giá: S2 §6.1. "Khác với làng": S2 §4.7, §4.8, §4.9. **Đạt.**
- **#4 độ dài:** lệnh bible §6 ra 330, vừa đúng trần, **đạt** (xem M1 về header và bấm giờ).
- **#5 ⚠:** đã kiểm hết, xem bảng trên.
- Thuật ngữ mới trong VO chỉ có **SSO** (kèm "liên kết danh tính"), **identity provider**, **phiên**. "token" và "chữ ký" đã có từ trước (ds45, ds28). OpenID Connect, SAML, RP, issuer, audience, nonce chỉ có trên màn hình. **Đạt.**
- Không có con số kỹ thuật nào (hạn token, tỉ lệ). Không có tên sản phẩm hay công ty (đã grep script, không thấy Google, Microsoft, Okta, Azure, Storm). **Đạt.**

## Liên tục series
- **ds27:** thẻ bài = xác thực, sổ quyền = phân quyền, "qua bước một vẫn bị từ chối ở bước hai". ds46 nhịp 6 và 11 dùng đúng. **Đạt.**
- **ds28:** mẫu dấu = khoá công khai lấy từ nơi tin cậy; "khoá lộ, kẻ gian ký như thật". ds46 nhịp 4 ("nhận tận tay"), nhịp 10 ("khoá nhận trước") và nhịp 12 khớp. Chỗ dấu ai giữ: xem M4.
- **ds45 → ds46:** teaser ds45 ("mỗi xóm một kiểu thẻ, chị Lái đi năm xóm mang năm cái thẻ", năm thẻ treo ở thắt lưng) khớp nhịp 2–3 và tiêu đề. Có một lệch nhỏ ở visual túi / thắt lưng (M2). ds45 đã dạy OAuth là uỷ quyền; ds46 không nhắc OAuth trong VO, nên không có nguy cơ lẫn.
- **ds46 → ds47:** teaser khớp hook ds47 (mã khắc trên cột đình, chú Tào hay quên, các phường chép vào sổ). Có M3 (chữ số / ký hiệu).
- Nhân vật: chị Lái (khăn mỏ quạ xanh), cụ Bá, ông Lành (kính, bút lông; cast.md: kính tròn, râu dê, sổ), ông Sành, bà Thơm, ông Kình đều đúng cast. Trưởng xóm Lụa là nhân vật mới (M8).

## Code
- File: `research/code/federation_demo.py` (demo kiểm chứng, không có code trên màn hình). Môi trường: macOS Darwin 24.5.0, Python 3.9.6, OpenSSL 4.0.3. Chạy lại bằng `python3 -I` từ /tmp lúc 2026-10-31T22:10Z.
- Kết quả: exit 0. Output **trùng từng dòng** với `output.txt` (chỉ khác mốc giờ): 1a/1c xác thực OK ở hai xóm; 1b xác thực OK nhưng bị từ chối ở bước phân quyền; 2a bị từ chối vì `aud`; 2b sửa nội dung thì hỏng chữ ký; 2c hết hạn; 2d IdP lạ bị từ chối (ở bước chữ ký, vì khoá không khớp).
- Khớp lời nói: **có**. Demo minh hoạ nhịp 6, 10, 11. Mục 3 chỉ in một câu, không có code tạo token giả. Khoá sinh tạm rồi xoá, tên miền `example.com`. Không có secret nào được lưu.

## Hook & tiêu đề
- Hook #1 ("Chị Lái đánh rơi túi thẻ… phải đi báo đủ năm xóm") được nhịp 3 chứng minh, nhịp 7 trả lời, và nhịp 13 nói giới hạn. Tiêu đề "Năm xóm, năm cái thẻ" mô tả đúng vấn đề. Không clickbait.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII. Không có tên công ty, sản phẩm hay sự cố thật trên video.
- [x] Checklist ẩn danh: không áp dụng (không có EXPERIENCE).
- [x] Checklist bảo mật: có phần phòng thủ (kiểm đủ các trường, giữ kỹ khoá ký, ứng dụng tự theo dõi, IdP báo khi khoá tài khoản). Không có exploit, payload hay CVE. Người lạ chỉ đứng cầm thẻ; nhịp 12 chỉ có vệt mực, không vẽ cách chiếm. Demo chạy trên khoá tạm và `example.com`.
- [x] Kẻ gian là người lạ mặt trống, không gắn với xóm nào (season-2 §4).

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 8 (M1–M8)
- **Verdict: passed.** Nên sửa M1 (header) trước khi dựng VO. M2–M5 và M8 chuyển cho storyboarder. M6 sửa ở sources.md. M7 cần làm trước khi chạy TTS. QA phải bấm giờ vì lệnh đếm ra đúng 330.
