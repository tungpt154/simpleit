# Fact-check hiện hành — tập 45

- **Script:** `script.vi.md` v1.3; kiểm cả VO, on-screen và visual gợi ý.
- **Người kiểm:** `fact_check_ds45`, độc lập với người viết/dựng.
- **Ngày:** 2026-11-08.
- **Kết quả: passed — 0 blocker, 0 major; 2 minor tiếp tục theo dõi ở production.**
- Đã tự mở nguồn chính thống qua công cụ web, đọc các đoạn liên quan; không dùng kết luận của báo cáo cũ thay bằng chứng. Báo cáo v1 phía dưới chỉ là lịch sử; kết luận này áp dụng v1.3.

## Đối chiếu từng khẳng định hiện hành

| # | Khẳng định / vị trí | Loại | Nguồn tự đối chiếu | Verdict / mức độ |
|---|---|---|---|---|
| 1 | Hook: nhờ một gánh hàng mà đưa cả thẻ; nhịp 2: năm xóm | ASSUMPTION | season-2 §1, §3; outline-s2 hàng 45 | verified trong thế giới hư cấu; hook được nhịp 3–4 chứng minh |
| 2 | Nhịp 3: cầm thẻ làm mọi việc, không giới hạn thời gian | ASSUMPTION | S1 §1 | Ánh xạ đúng bất lợi của chia sẻ mật khẩu |
| 3 | Nhịp 4: đổi thẻ làm cả ba người mất quyền | ASSUMPTION | S1 §1 | Ánh xạ đúng việc khó thu hồi riêng khi chia sẻ một mật khẩu |
| 4 | Nhịp 5: chị tự xác thực, đồng ý tại kho; kho trao giấy thẳng cho người được nhờ | ASSUMPTION | S1 §1, §1.1 | verified; nơi cấp có thể cùng nơi giữ tài nguyên |
| 5 | Giấy chỉ cho lấy đơn này, có hạn ba ngày | ASSUMPTION | S1 §1.4; outline hàng 45 | verified; **ba ngày chỉ là truyện**, không là thời hạn token tiêu chuẩn |
| 6 | Nhịp 6: rút giấy nhưng giữ thẻ; thêm bước cấp và kiểm giấy | ASSUMPTION | S1 §1.4; S3 §1–3; S8 Abstract | verified ánh xạ; không hứa thu hồi lập tức ở mọi nơi |
| 7 | Giấy ai cầm cũng dùng được | ASSUMPTION | S2 Abstract, §1.2 | verified cho phép ẩn dụ bearer, không ngụ ý mọi token đều bearer |
| 8 | Nhịp 7: OAuth 2.0 là uỷ quyền có giới hạn; client nhận access token thay mật khẩu | FACT | S1 Abstract, §1 | verified |
| 9 | Nhịp 8: scope = phạm vi; expiry = thời hạn | FACT | S1 §1, §1.4 | verified ở mức beginner; xem minor A bên dưới |
| 10 | Nơi cấp xác thực người dùng, có đồng ý rồi cấp token | FACT | S1 §1.1 | verified; không được dựng thành OAuth không xác thực ai |
| 11 | On-screen: nên xin quyền hẹp nhất cần dùng | FACT | S1 §10.3; S5 §2.3 | verified; diễn đạt khuyến nghị đúng mức |
| 12 | Nhịp 9: từng ứng dụng có thể rút quyền riêng, không đổi mật khẩu | FACT | S3 §1, §2, §2.1; S13 | verified; chữ “có thể” giữ đúng giới hạn triển khai |
| 13 | Thu hồi chưa chắc có hiệu lực ngay ở mọi nơi | FACT | S3 §2.1, §3 | verified; đặc tả nêu độ trễ lan truyền |
| 14 | Nhịp 10: bearer ai cầm cũng dùng được, phải giữ kín | FACT | S2 Abstract, §1.2, §5.3 | verified |
| 15 | Khuyến nghị hạn một giờ hoặc ít hơn | FACT | S2 §5.3 | verified; đây là khuyến nghị, đặc biệt trong môi trường dễ lộ, không phải hạn bắt buộc |
| 16 | Cái giá: xin token mới thường hơn | FACT | S7 §5.1.5.3 | verified |
| 17 | On-screen: có thể gắn token với khoá ứng dụng bằng DPoP/mTLS | FACT | S4 §1–2; S5 §2.2.1; S10 Abstract | verified; gắn với khoá chứ không danh tính người; không nói thay HTTPS |
| 18 | Nhịp 11: bản thân OAuth không cho client biết người dùng là ai | FACT | S1 §10.16; S6 §1 | verified về giao thức; không phủ nhận việc nơi cấp xác thực người dùng ở nhịp 8 |
| 19 | Lớp định danh trên OAuth; on-screen OpenID Connect | FACT | S6 Abstract, §1 | verified |
| 20 | Nhịp 12: đưa giấy cho việc đó, đừng đưa cả thẻ | OPINION | Phù hợp S1 §1; S5 §2.3–2.4 | Đúng câu kết trong outline, không giả làm số liệu hay trải nghiệm |
| 21 | Nhịp 13: năm xóm năm thẻ | ASSUMPTION | outline-s2 hàng 45–46 | Continuity đúng, không khẳng định OAuth gây ra năm thẻ |
| 22 | Outro cố định | Lời kêu gọi | `outro.vi.txt` | Khớp nguyên văn; phải tính vào VO/captions và thời lượng thật |

## Nguồn đã tự mở ngày 2026-11-08

- [S1 RFC 6749](https://www.rfc-editor.org/rfc/rfc6749.html): §1, §1.1, §1.4, §10.3, §10.16.
- [S2 RFC 6750](https://www.rfc-editor.org/rfc/rfc6750.html): Abstract, §1.2, §5.2–5.3.
- [S3 RFC 7009](https://www.rfc-editor.org/rfc/rfc7009.html): §2, §2.1, §3; thu hồi ở nơi cấp và độ trễ đến nơi khác là hai điều riêng.
- [S4 RFC 9449](https://www.rfc-editor.org/rfc/rfc9449.html), [S10 RFC 8705](https://www.rfc-editor.org/rfc/rfc8705.html): token ràng buộc khoá/chứng chỉ.
- [S5 RFC 9700](https://www.rfc-editor.org/rfc/rfc9700.html): §2.2.1, §2.3, §2.4; khuyến nghị giới hạn quyền, ràng buộc bên gửi và bỏ password grant.
- [S6 OpenID Connect Core](https://openid.net/specs/openid-connect-core-1_0.html): Abstract, §1.
- [S7 RFC 6819](https://www.rfc-editor.org/rfc/rfc6819.html): §5.1.5.3; [S8 RFC 7662](https://www.rfc-editor.org/rfc/rfc7662.html): Abstract và trạng thái token.
- [S13 Google Account Help](https://support.google.com/accounts/answer/13533235): vẫn có quản lý và gỡ quyền một ứng dụng; phần đăng nhập tách riêng. Chỉ dùng làm nguồn, không đưa hãng lên hình.
- S9, S11, S12 không dùng trong các khẳng định của video hiện hành; không kiểm lại metadata OAuth 2.1 vì không lên video.

## Minor và giới hạn cho storyboard / production

| ID | Mức độ | Vấn đề | Cách giữ đúng khi dựng |
|---|---|---|---|
| A | minor, chấp nhận | “Token ghi phạm vi … và thời hạn” đơn giản hoá; token có thể chỉ là mã tra cứu, không chứa các trường có thể đọc. | Dùng thẻ sơ đồ minh hoạ, không dựng JWT hoặc hứa ứng dụng đọc được nội dung token. Không ghi 3 ngày ở phần Engineering. |
| B | minor, theo dõi | VO còn bốn thuật ngữ mới (OAuth, access token, scope, bearer), vượt khuyến nghị chung 1–2 nhưng trong phạm vi bible cho series; OIDC đã chuyển xuống on-screen. Thuật ngữ chưa có trong từ điển khi kiểm. | Giải thích bằng hình giấy/phạm vi/thời hạn; thêm phát âm và nghe toàn bộ VO. Dòng DPoP/mTLS được phép bỏ nếu chật theo chính script. |

M1 cũ đã sửa (302 đúng header v1.3); M3 đã bổ sung S3 §2.1; M4 đã thêm “tự OAuth”; N2 đã rút câu lặp ở nhịp 2. Ghi chú v1 còn nhắc OIDC trong VO không phải nội dung hiện hành; producer phải lấy bảng v1.3.

## Các phép kiểm khác

- Đã chạy nguyên lệnh bible §6: **302 ≤ 330**, chưa gồm outro. Thời lượng phải đo lại sau TTS.
- Không code trên hình / không `research/code/` cần chạy.
- Đã kiểm tên chuẩn của OAuth 2.0, access token, scope, expiry, revocation, bearer token, DPoP, mTLS, OpenID Connect.
- Đã đọc bible, outline mùa 1, season-2 và hàng 45–46/ghi chú mùa 2; không dùng dân số hoặc gọi các xóm là làng.
- Không PII, mật khẩu hay token thật; không EXPERIENCE cần ẩn danh; không CVE/exploit. Nội dung phòng thủ rõ: không chia sẻ mật khẩu, quyền hẹp, hạn ngắn, giữ kín, thu hồi, ràng buộc khoá.
- Người xóm Lụa là người được nhờ, không là kẻ gian. Cảnh giấy rơi chỉ giải thích hậu quả lộ bearer, không hướng dẫn lấy cắp.
- **Gate fact_check: passed.** QA vẫn pending; đây chưa phải duyệt âm thanh hay bản render.

## Kiểm bổ sung chữ và sơ đồ production — 2026-11-08

Đã đọc `video/main.js` (overlays), `video/scene.js` (hình, `artLabels`) và `storyboard.md`, đối chiếu bảng script v1.3. **Không phát hiện khẳng định kỹ thuật mới thiếu nguồn; 0 blocker, 0 major. Gate vẫn passed.**

- “app 1”, “app 2”, “app 3” chỉ đánh số ba ứng dụng riêng trong nhịp 9; không là số liệu thực nghiệm hoặc thay đổi phạm vi của quyền thu hồi. Token đầu bị gạch trong khi hai token còn lại và mật khẩu giữ nguyên, đúng nhịp 9.
- “OAuth: quyền làm việc” rút từ on-screen nhịp 11; khối OpenID Connect / lớp định danh phía trên biểu thị lớp mở rộng, không đánh đồng OAuth với xác thực người dùng cho ứng dụng.
- Nhịp 7: mũi tên bạn → nơi cấp, nơi cấp → ứng dụng (qua token đỏ), ứng dụng → nơi giữ dữ liệu có chiều đúng. Nhịp 8: nơi cấp → ứng dụng đi sau nhãn xác thực / đồng ý, đúng ý nguồn S1. Đây là sơ đồ vai trò, không là hướng dẫn grant type chi tiết.
- Nhãn `scope`, `expiry`, `revocation`, `bearer token`, OAuth 2.0, access token, OpenID Connect giữ đúng tên. Sơ đồ token là hình chữ nhật tượng trưng; không dựng JWT hoặc hứa đọc được trường bên trong.
- “3 ngày” chỉ xuất hiện nhịp 5 phần truyện. Nhịp 10 giữ nguyên “khuyến nghị ≤ 1 giờ [S2]”, không biến khuyến nghị thành bắt buộc. Dòng DPoP/mTLS được bỏ theo quyền lựa chọn đã có trong script; không làm sai phát biểu chính.
- Nhãn ngắn và ngắt câu ở title không đổi sự thật; storyboard đã ghi quy ước rút gọn. Phần chữ không hiển thị đồng thời vẫn có VO / phụ đề tương ứng. Thời gian đọc, va chạm và việc nghe VO do QA kiểm riêng trên bản render.

---

# Lịch sử — báo cáo v1 (2026-11-01)

# Fact-check — 2026-045-ds45-dua-the-bai-cho-nguoi-khac

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-11-01
- **Kết quả:** **passed** (0 blocker · 0 major · 5 minor · 2 nit)

Phương pháp: tự mở lại nguồn, không dựa vào tóm tắt của researcher.
- S1 (RFC 6749), S2 (RFC 6750), S3 (RFC 7009), S4 (RFC 9449), S5 (RFC 9700), S7 (RFC 6819), S8 (RFC 7662), S10 (RFC 8705): tải lại bản `.txt` chính thức từ rfc-editor.org bằng `curl`, grep từng câu trích. Mọi câu trích dùng cho script đều có nguyên văn, kể cả: S1 Abstract "limited access", §1 bốn gạch đầu dòng (dòng 205–230), §1 "a string denoting a specific scope, lifetime" (dòng 243–247), §1.1 "after successfully authenticating the resource owner and obtaining authorization" và "may be the same server as the resource server", §10.3 "minimal scope", §10.16 "Authenticating resource owners to clients is out of scope"; S2 §1.2 "any party in possession", §5.3 "SHOULD issue short-lived (one hour or less) bearer tokens, particularly when … web browser"; S3 §2 "SHOULD support the revocation of access tokens", §3, §5; S4 §1 "bind issued tokens to the public part of a client's key pair", §2 "typical bearer token"; S5 §2.2.1 (mTLS/DPoP), §2.3 "minimum required"; S7 §5.1.5.3 "more token refreshes".
- Trạng thái (rfc-editor JSON, 2026-11-01): RFC 6749, 6750 Proposed Standard, không bị obsolete (updated by 8252/8996/9700 và 8996/9700); RFC 7009, 9449 Proposed Standard; RFC 9700 BCP. Khớp sources.md.
- S6 (OpenID Connect Core 1.0): tải lại HTML từ openid.net; có "a simple identity layer on top of the OAuth 2.0 protocol" và "without profiling OAuth 2.0, it is incapable of providing information about the authentication of an End-User".
- S13 (Google Account Help): mở lại bằng WebFetch. Có nguyên văn "You can allow apps access to some of your Google Account data.", "If you remove access, the app can't access your Google Account.", nút "Remove access"; "Sign in with Google" là một mục riêng ("Stop using Sign in with Google"). Script không đưa tên Google lên video, chỉ dùng làm nguồn cho nhịp 9.
- S9, S11, S12: script không dùng (S12 bị lead loại khỏi video). Không kiểm lại S12; nếu sau này dùng ở caption thì phải đối chiếu nguyên văn.
- Phát hiện thêm khi đọc lại S3: **§2.1** có câu đỡ trực tiếp nhất cho nhịp 9 mà researcher chưa trích: "In practice, there could be a propagation delay, for example, in which some servers know about the invalidation while others do not." (xem M3).
- Độ dài: chạy nguyên lệnh bible §6 trong repo (locale mặc định của shell là C, `LC_ALL=C` cũng vậy): **312** ≤ 330. Khớp số caller đo.
- Liên tục: ds27 (thẻ bài = xác thực, sổ quyền = phân quyền; nhịp 11 ds27 "ai đưa đúng mật khẩu, khoá hay mã thì máy coi là người ấy"), ds44 teaser (nhịp 16), ds46 brief + outline hàng 46 (ds46 chưa có script), bible §4–§7, season-2 §2–§4, outline-s2 hàng 45 và ghi chú ⚠.

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Chị Lái nhờ lấy một gánh hàng… mà đưa luôn cả thẻ bài." | Hook (VO + on-screen) | ASSUMPTION | — | Nhịp 3–4 chứng minh (làm được mọi việc, bao lâu cũng được, rút một người phải đổi thẻ). Khớp teaser ds44 nhịp 16. Không clickbait. | — | — |
| 2 | "Làng giờ có năm xóm." · xóm Chợ + Gốm, Chè, Chài, Lụa | Nhịp 2 | ASSUMPTION | season-2 §3 | Đúng biến thể câu mốc mà season-2 §3 cho phép; năm nơi = xóm Chợ + bốn xóm, khớp ds46 "Năm xóm". | — | — |
| 3 | "Cầm thẻ, người ấy làm được mọi việc của chị, bao lâu cũng được." | Nhịp 3 | ASSUMPTION | (S1 §1) | Ánh xạ đúng gạch đầu dòng "overly broad access … without any ability to restrict duration". | — | — |
| 4 | "Muốn thôi nhờ một người, chị phải đổi thẻ, cả ba cùng mất quyền." | Nhịp 4 | ASSUMPTION | (S1 §1) | Ánh xạ đúng "cannot revoke access to an individual third party without revoking access to all third parties … changing the … password". | — | — |
| 5 | "chị tự đến kho nói đồng ý. Chú Tào trao thẳng cho người xóm Lụa một giấy uỷ quyền: chỉ lấy hàng, chỉ đơn này, hết hạn sau ba ngày." | Nhịp 5 | ASSUMPTION | (S1 §1, §1.1) | Đúng thứ tự RFC: người dùng xác thực và đồng ý trực tiếp với nơi cấp; token "issued to third-party clients … with the approval of the resource owner". Kho vừa cấp vừa giữ hàng là được phép ("may be the same server"). "Ba ngày" chỉ ở phần xóm. | — | — |
| 6 | "Giá: thêm bước xin giấy, kho phải kiểm từng tờ. Mà giấy ai cầm cũng dùng được." | Nhịp 6 | ASSUMPTION | (S1 §1.4; S8; S2 §1.2) | Cái giá có nguồn (bible §7.3 đạt). Hình tờ giấy rơi chỉ "rơi rồi bị nhặt", không có thao tác lấy cắp (luật 9). | — | — |
| 7 | "Trong hệ thống, đây là **OAuth 2.0**, uỷ quyền có giới hạn. Ứng dụng được nhờ nhận một **access token** thay cho mật khẩu của bạn." | Nhịp 7 | FACT | S1 Abstract, §1 | **verified**. Abstract: "obtain limited access … on behalf of a resource owner"; §1: "Instead of using the resource owner's credentials … the client obtains an access token". Câu dẫn "Trong hệ thống" đúng bible §5. | — | — |
| 8 | "Token ghi phạm vi được làm, gọi là **scope**, và thời hạn." | Nhịp 8 | FACT | S1 §1, §1.4 | **verified** ở mức beginner. S1 §1 "a string denoting a specific scope, lifetime"; §1.4 "Tokens represent specific scopes and durations". Chữ "ghi" là đơn giản hoá: token thường "opaque" với client (§1.4), phạm vi có thể nằm ở nơi cấp thay vì trên chính chuỗi token. Không sai bài học; không hứa mọi token có trường hạn. | nit (N1) | Không bắt buộc sửa |
| 9 | "Nơi cấp xác thực bạn, bạn đồng ý, rồi mới phát token." | Nhịp 8 | FACT | S1 §1.1 | **verified**: authorization server cấp token "after successfully authenticating the resource owner and obtaining authorization". Đây là câu chặn cách hiểu "OAuth không xác thực ai cả" (⚠ 45). | — | — |
| 10 | On-screen nhỏ "nên xin quyền hẹp nhất cần dùng" | Nhịp 8 | FACT | S1 §10.3; S5 §2.3 | **verified** ("SHOULD request … minimal scope"; "SHOULD be restricted to the minimum required"). Chữ "nên" đúng mức SHOULD. | — | — |
| 11 | "Quyền của từng ứng dụng có thể rút riêng, khỏi đổi mật khẩu." | Nhịp 9 | FACT | S3 Abstract, §1, §2; S13; đối chiếu S1 §1 | **verified**. Chữ "có thể" đúng vì thu hồi access token chỉ SHOULD (S3 §2). S13 xác nhận người dùng tự gỡ quyền một ứng dụng. | — | — |
| 12 | "Nhưng rút chưa chắc mọi nơi biết ngay." · on-screen "⚠ chưa chắc có hiệu lực ngay ở mọi nơi" | Nhịp 9 | FACT | S3 §2.1, §3, §5 | **verified**. Nguồn trực tiếp nhất là S3 §2.1 "there could be a propagation delay … some servers know about the invalidation while others do not" — chưa có trong sources.md (M3). ⚠ "thu hồi không tức thì" đạt. | minor (M3, chỉ ở sources) | Xem M3 |
| 13 | "Token kiểu **bearer** ai cầm cũng dùng được, nên phải giữ kín" | Nhịp 10 | FACT | S2 Abstract, §1.2, §5.3; S1 §10.3 | **verified**. Nói "token kiểu bearer", không ngụ ý mọi token đều là bearer hay "phần lớn" là bearer (không có số liệu). "Phải giữ kín" đúng mức MUST (S2 §5.3 "MUST ensure that bearer tokens are not leaked"; S1 §10.3). | — | — |
| 14 | "và hạn nên ngắn, khuyến nghị một giờ hoặc ít hơn." · on-screen "(khuyến nghị ≤ 1 giờ)" | Nhịp 10 | FACT | S2 §5.2, §5.3 | **verified**. Đúng là khuyến nghị (SHOULD, "particularly when … web browser"), không phải luật cứng; không có chữ "luôn". ⚠ "một giờ chỉ là khuyến nghị" đạt. | — | — |
| 15 | "Giá: xin token mới thường hơn." | Nhịp 10 | FACT | S7 §5.1.5.3 | **verified** ("shorter duration may require more token refreshes"). | — | — |
| 16 | On-screen nhỏ "có thể gắn token với khoá riêng của ứng dụng: `DPoP`, `mTLS`" | Nhịp 10 | FACT | S4 §1, §2; S10; S5 §2.2.1, §4.10 | **verified**. Gắn với **khoá** của client, không với danh tính người; dùng "có thể", không ngụ ý là mặc định. Không nói DPoP thay HTTPS. | — | — |
| 17 | "Khác với làng ở chỗ: người xóm Lụa biết ai nhờ mình, còn OAuth không cho ứng dụng biết bạn là ai." · on-screen "OAuth trao **quyền làm việc**, không cho ứng dụng biết **bạn là ai**" | Nhịp 11 | FACT | S1 §10.16; S6 §1 | **verified**. Đúng chỗ không khớp của ẩn dụ, có nguồn A (season-2 §2.1 đạt). Không có câu nào kiểu "OAuth không xác thực ai cả"; nhịp 8 đã nói nơi cấp xác thực bạn. Sắc thái: ứng dụng vẫn có thể dùng token gọi một API hồ sơ để đoán người dùng là ai — chính là cách dùng mà S1 §10.16 cảnh báo; câu nói về giao thức OAuth nên vẫn đúng. Có thể thêm chữ "tự" để kỹ sư không bắt bẻ (M4). | minor (M4, tuỳ chọn) | Xem M4 |
| 18 | "Phần đó cần thêm một lớp, như **OpenID Connect**." · on-screen "`OpenID Connect` = lớp định danh trên OAuth" | Nhịp 11 | FACT | S6 Abstract, §1 | **verified** ("a simple identity layer on top of the OAuth 2.0 protocol"). Chữ "như" đúng: không khẳng định là cách duy nhất. Nối đúng sang ds46. | — (xem M2 về số thuật ngữ) | — |
| 19 | "Nhờ người làm một việc thì đưa giấy cho việc đó, đừng đưa cả cái thẻ." | Câu kết | OPINION | (S1 §1; S5 §2.3, §2.4) | Câu của series, giữ nguyên outline. Đúng kỹ thuật (S5 §2.4: password grant MUST NOT be used). | — | — |
| 20 | "Nhưng rồi… mỗi xóm một kiểu thẻ, chị Lái đi năm xóm mang năm cái thẻ." | Teaser | ASSUMPTION | — | Khớp outline hàng 45 cột teaser và hàng 46 / brief ds46. Không ngụ ý OAuth gây ra chuyện năm cái thẻ. Ghi chú: đây không hẳn là "vấn đề do chính giải pháp tạo ra" như bible §6 nhịp 8 mô tả, nhưng đã được chủ series duyệt trong outline — không tính lỗi. | — | — |
| 21 | Header: "Số âm tiết (VO) … **293** … **Chưa chạy** lệnh bible §6" | Header | — | season-2 §2.4 | Lệnh bible §6 ra **312**. Header phải ghi kết quả lệnh. | minor (M1) | Xem M1 |
| 22 | Outro "Follow kênh và ấn thích để không bỏ lỡ video mới!" | Đuôi tập | — | outro.vi.txt | Đúng bible §5, không gắn nhãn, không tính vào độ dài. | — | — |

## Danh sách lỗi và đề xuất sửa

| # | Mức độ | Nhịp | Vấn đề | Đề xuất sửa (scriptwriter quyết câu chữ) |
|---|---|---|---|---|
| M1 | minor | Header | Header ghi 293 (đếm tay) và "chưa chạy" lệnh bible §6. season-2 §2.4 yêu cầu ghi kết quả lệnh, không dùng đếm tay. Lệnh ra **312** (≤ 330). | Sửa header: "Lệnh bible §6 (locale mặc định): 312". Bỏ số 293. |
| M2 | minor (khán giả/thuật ngữ, không phải lỗi chính xác) | 7, 8, 10, 11 | Lời đọc có 5 thuật ngữ mới: OAuth 2.0 (khái niệm chính) + access token, scope, bearer, OpenID Connect. Theo bible §6 (1 khái niệm chính + 2–4 khái niệm liên quan) thì đang **chạm trần trên**, vẫn hợp lệ. Theo docs/01 ("tối đa 1–2 thuật ngữ mới", checklist "≤ 2") thì vượt. Mọi thuật ngữ đều được giải thích bằng một câu, và ba trong bốn có hình xóm đi kèm (giấy = access token, "chỉ lấy hàng, chỉ đơn này" = scope, giấy rơi = bearer). Riêng **OpenID Connect không có hình xóm** nào, lại là chủ đề của ds46. Với khán giả không học IT, nhịp 10–11 dồn hai thuật ngữ trong ~15s. | Đề xuất: giữ `bearer` (là ⚠ của tập). Đưa **OpenID Connect xuống chỉ trên màn hình**; VO ví dụ: "Phần đó cần thêm một **lớp định danh** đặt trên OAuth." (on-screen giữ `OpenID Connect`). **Không** dùng phương án notes §4 "cần thêm một bước khác: xác thực": câu đó dễ bị nghe thành "OAuth không có xác thực", trái với nhịp 8 và ⚠ 45. Nếu chủ series muốn giữ tên OIDC trong VO thì chấp nhận được theo bible §6; khi đó cân nhắc chỉ đọc "phạm vi" ở nhịp 8, để `scope` trên màn hình. Chủ series quyết. |
| M3 | minor (chỉ sources) | 9 | Vế "rút chưa chắc mọi nơi biết ngay" đang dẫn S3 §3, §5 (nói về token tự chứa và trường hợp không hỗ trợ thu hồi). Câu nói thẳng nhất lại ở S3 **§2.1**: "In practice, there could be a propagation delay, for example, in which some servers know about the invalidation while others do not." Cũng đáng ghi rằng §2.1 nói việc vô hiệu hoá ở nơi cấp "takes place immediately" — độ trễ là ở các nơi khác, đúng như câu VO. | Thêm S3 §2.1 vào sources.md và nhãn nhịp 9 (`FACT [S3 §2.1, §3]`). Không cần sửa VO. |
| M4 | minor (tuỳ chọn) | 11 | "OAuth không cho ứng dụng biết bạn là ai" đúng về giao thức (S1 §10.16, S6 §1). Nhưng kỹ sư từng làm "đăng nhập bằng X" sẽ nghĩ: "ứng dụng của tôi lấy được email người dùng bằng access token mà". Thực tế đó là gọi một API tài nguyên, và dùng nó làm bằng chứng đăng nhập chính là cách S1 §10.16 cảnh báo. | Thêm một chữ để chặn cách bắt bẻ, ví dụ: "còn **tự** OAuth không cho ứng dụng biết bạn là ai" (hoặc "bản thân OAuth"). Không đổi số âm tiết đáng kể. Không bắt buộc. |
| M5 | minor (production/TTS) | 7, 8, 10, 11 | `series/dinh-sinh/pronunciation.tsv` chỉ có `token` và `token bucket`; chưa có `OAuth 2.0`, `access token`, `scope`, `bearer`, `OpenID Connect` (script đã tự ghi chú việc này). | Motion-producer thêm dòng `status: untested` và nghe thử trước khi render. Không chặn gate. |
| N1 | nit | 8 | "Token ghi phạm vi … và thời hạn": token thường opaque; nguồn dùng "denoting"/"represent". Đơn giản hoá chấp nhận được ở mức beginner. | Không cần sửa. Nếu muốn sát hơn: "Token **gắn với** một phạm vi…". |
| N2 | nit | 1–2 | Cụm "đưa luôn (cả) thẻ bài" lặp ở nhịp 1 và nhịp 2 trong ~6s. Chuyện văn phong, không phải chính xác. | Có thể rút nhịp 2 thành "…nhờ người xóm Lụa lấy hàng ở kho." để tiết kiệm vài âm tiết. Không bắt buộc. |

## Kiểm từng ⚠ (season-2 §2.5)

| ⚠ | Ở đâu trong script | Kết quả |
|---|---|---|
| 45: OAuth không cho **ứng dụng** biết người dùng là ai — nơi cấp vẫn xác thực người dùng; không nói "OAuth không xác thực ai cả" | Nhịp 5 (hình chú Tào soi thẻ), 8 ("Nơi cấp xác thực bạn"), 11, Takeaway | **Đạt.** Không có câu nào trong VO, on-screen hay Takeaway ngụ ý OAuth không xác thực ai. Nhịp 8 đặt trước nhịp 11, có nguồn S1 §1.1. Chỉ có gợi ý M4 (tuỳ chọn) và cảnh báo trong M2 về phương án "cần thêm bước xác thực". |
| 45: bearer token ai cầm cũng dùng được — nên hạn phải ngắn | Nhịp 6 (giấy rơi), 10 | **Đạt.** Câu chữ "token kiểu bearer" không tổng quát hoá; "giữ kín" đi trước "hạn ngắn", nên không ngụ ý hạn ngắn thay được việc giữ kín. |
| 45: thu hồi không nhất thiết tức thì | Nhịp 9 (VO + on-screen ⚠ + mũi tên đứt có dấu hỏi) | **Đạt.** Nguồn trực tiếp hơn: S3 §2.1 (M3). Nhịp 6 phần xóm không hứa rút là mất ngay. |
| Caller: "một giờ" chỉ là khuyến nghị | Nhịp 10 | **Đạt** ("khuyến nghị một giờ hoặc ít hơn", S2 §5.3 SHOULD). |
| Caller: "ba ngày" chỉ trong truyện | Nhịp 5 (VO + on-screen giấy) | **Đạt.** Phần Engineering không nhắc con số; nhịp 8 visual ghi rõ đồng hồ cát "không ghi 3 ngày"; mục Code trên màn hình cấm ghi "3 ngày" lên token. Storyboard cần giữ đúng điều này. |
| Outline cột nguồn: DPoP "giấy gắn với khoá riêng của người được nhờ" | Nhịp 10 dòng nhỏ | **Đạt**: gắn với khoá của ứng dụng, không với danh tính. |

## Tiêu chuẩn mùa 2 (season-2 §2)
- Mỗi giải pháp có ≥1 nguồn A đã mở lại: giấy uỷ quyền / access token (S1), scope (S1, S5), thời hạn (S1, S2), rút lại (S3, S13), cái giá (S1 §1.4, S7, S8), bearer + hạn ngắn (S2), gắn khoá (S4, S10, S5), OAuth ≠ cho biết danh tính (S1 §10.16, S6). **Đạt.**
- "Khác với làng" (K1) có nguồn A: S1 §10.16, S6 §1. **Đạt.**
- Độ dài theo lệnh bible §6: **312** ≤ 330. **Đạt** (header cần ghi lại, M1).
- Không tên công ty/sản phẩm trên video (bible §7.6, quyết định của lead). Không dùng vụ S12. **Đạt.**

## Liên tục series
- ds27: thẻ bài = bằng chứng xác thực; ds45 gắn nhãn thẻ bài = "mật khẩu" ở nhịp 7, khớp ds27 nhịp 11 ("ai đưa đúng mật khẩu, khoá hay mã thì máy coi là người ấy"). "Sổ quyền" của ds27 không xuất hiện ở ds45; giấy uỷ quyền là vật mới, không lẫn với sổ quyền. Không mâu thuẫn.
- ds44 → ds45: teaser ds44 nhịp 16 ("chị Lái nhờ người lấy hàng, đưa luôn thẻ bài của mình", visual cổng kho lương, người xóm Lụa) khớp hook và nhịp 1–2 của ds45.
- ds45 → ds46: ds46 chưa có script (mới có brief). Teaser ds45 khớp tên và hàng 46 outline ("Năm xóm, năm cái thẻ"; mỗi xóm tự cấp thẻ). Brief ds46 dùng OpenID Connect làm nguồn, nên nhịp 11 ds45 gài sẵn đúng hướng.
- Nhân vật: chị Lái (season-2 §4, khăn mỏ quạ xanh), chú Tào thủ kho, ông Lành thủ bạ (bible §3) đúng vai. Chú Tào vừa soi thẻ vừa cấp giấy = nơi cấp trùng nơi giữ dữ liệu, được phép theo S1 §1.1; sơ đồ nhịp 7 vẫn tách hai ô, đúng với trường hợp tổng quát.

## Code
- Không có code trên màn hình, `research/code/` trống (notes §9 giải thích). Không có gì để chạy lại. Thuật ngữ trên màn hình (`OAuth 2.0`, `access token`, `scope`, `expiry`, `revocation`, `bearer token`, `DPoP`, `mTLS`, `OpenID Connect`) đúng tên chuẩn. Nếu storyboard hiện một token, phải là chuỗi giả có nhãn minh hoạ, không theo định dạng token của dịch vụ có thật.

## Hook & tiêu đề
- Hook #1 được nhịp 3–4 chứng minh; giải pháp ở nhịp 5–10. Tiêu đề "Đưa thẻ bài cho người khác" mô tả đúng vấn đề. Không clickbait.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII. Không có tên công ty, sản phẩm hay sự cố thật trên video (S12, S13 chỉ là nguồn).
- [x] Checklist ẩn danh: không áp dụng (không có EXPERIENCE).
- [x] Checklist bảo mật (SEC, luật 9): chỉ có nội dung phòng thủ (không đưa mật khẩu, quyền hẹp, hạn ngắn, giữ kín token, thu hồi, gắn khoá). Không có grant type, PKCE, cách lấy token, exploit, payload hay CVE. Cảnh token rơi và bị nhặt chỉ cho thấy *rằng* token lộ thì dùng được, không cho thấy *cách* lấy.
- [x] Kẻ gian là bàn tay không mặt (`nguoiLa`), không gắn với xóm nào. Người xóm Lụa là người được nhờ, không bị vẽ thành kẻ xấu.

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 5 (M1–M5) · Nit: 2 (N1–N2)
- **Verdict: passed.** Nên sửa M1 (header) và cân nhắc M2 (chuyển OpenID Connect xuống on-screen, VO "lớp định danh") trước storyboard; M3 chỉ sửa ở sources.md; M4 tuỳ chọn; M5 là việc của bước production.
