# Notes — 2026-045-ds45-dua-the-bai-cho-nguoi-khac

> Researcher, 2026-11-01. Nguồn: `sources.md` (S1–S13). S1–S10 tải nguyên văn và đọc trực tiếp; S11 là metadata; S12–S13 đọc qua WebFetch. Không viết script ở đây.

## 1. Tóm tắt dễ hiểu

- **Vấn đề: đưa mật khẩu cho bên thứ ba.** Cách cũ: muốn cho ứng dụng khác dùng dữ liệu của mình thì đưa luôn mật khẩu. RFC 6749 kể đúng những cái hại của cách đó: bên kia phải cất mật khẩu của mình; bên kia có quyền **quá rộng**, mình **không giới hạn được thời gian** hay phạm vi; muốn cắt quyền **một** bên thì phải đổi mật khẩu, tức cắt **mọi** bên; một bên bị lộ là lộ luôn mật khẩu và mọi dữ liệu [S1 §1]. → Khớp chính xác cảnh chị Lái đưa luôn thẻ bài: "làm được mọi việc chị làm, bao lâu cũng được".
- **OAuth 2.0: đưa giấy uỷ quyền, không đưa thẻ.** Ứng dụng bên thứ ba nhận một **access token** — "một chuỗi ghi phạm vi (scope), thời hạn và các thuộc tính truy cập khác" — thay cho mật khẩu của chủ tài nguyên; token do **authorization server** cấp **khi chủ tài nguyên đồng ý** [S1 §1]. Ví dụ trong chính RFC: cho dịch vụ in ảnh lấy ảnh ở trang chia sẻ ảnh mà "không chia sẻ tên đăng nhập và mật khẩu" [S1 §1]. Token có thể hẹp hơn quyền gốc [S1 §1.4]; nơi cấp có thể cấp ít hơn số quyền xin [S1 §3.3, §10.3].
- **Bốn vai** [S1 §1.1]: chủ tài nguyên (chị Lái), client = ứng dụng bên thứ ba (người làng Lụa), resource server = nơi giữ tài nguyên (kho), authorization server = nơi cấp token (có thể **chính là** kho hoặc một nơi riêng [S1 §1.1]).
- **Phạm vi nhỏ nhất.** Client nên xin phạm vi nhỏ nhất cần dùng [S1 §10.3]; thực hành tốt hiện hành: quyền của token nên giới hạn ở mức tối thiểu, ở đúng nơi nhận, đúng tài nguyên và hành động [S5 §2.3]. → "chỉ lấy hàng, chỉ đơn này".
- **Có hạn.** Token có thời hạn [S1 §1, §1.4]; `expires_in` (giây) là RECOMMENDED [S1 §5.1]. Hết hạn thì client có thể dùng **refresh token** để xin token mới (nếu nơi cấp có phát) — refresh token chỉ đưa cho nơi cấp, không bao giờ đưa cho kho [S1 §1.5].
- **Rút lại được.** RFC 7009 thêm cách để client báo nơi cấp "token này không cần nữa", làm token (và nếu có, các token cùng lần cấp quyền) mất hiệu lực [S3 Abstract, §1]. Bắt buộc hỗ trợ thu hồi refresh token, **chỉ nên** (SHOULD) hỗ trợ thu hồi access token [S3 §2]. Ngoài đời, người dùng tự gỡ quyền của ứng dụng trong trang tài khoản (ví dụ Google: "Remove access" → "the app can't access your Google Account") [S13]. Kho có thể hỏi nơi cấp "giấy này còn hiệu lực không, có bị chủ rút chưa?" (introspection) [S8].
- **Bearer: ai cầm cũng dùng được.** Token kiểu bearer là token mà "bất kỳ ai đang cầm" đều dùng được như nhau, không phải chứng minh có khoá gì [S2 Abstract, §1.2]. Vì thế phải giữ kín khi lưu và khi gửi [S2 Abstract; S1 §10.3], và hạn phải có giới hạn — khuyến nghị "một giờ hoặc ít hơn", nhất là ứng dụng chạy trong trình duyệt, để nếu lộ thì thiệt hại nhỏ [S2 §5.2, §5.3; S7 §5.1.5.3].
- **Gắn giấy với người được nhờ (sender-constrained).** DPoP gắn token với **khoá công khai của client**; khi dùng token, client phải chứng minh có khoá bí mật tương ứng → token bị lộ một mình thì không dùng được [S4 §1, §2]. mTLS là cách khác [S10]. RFC 9700 khuyến nghị (SHOULD) dùng một trong hai, nhưng thừa nhận không phải hệ thống nào cũng làm được [S5 §2.2.1, §4.10].
- **OAuth là uỷ quyền, không phải xác thực.** Token nói "được làm gì", không nói cho ứng dụng biết "người dùng là ai": việc xác thực chủ tài nguyên với client nằm ngoài phạm vi RFC 6749 [S1 §10.16]; nếu không bổ sung thêm thì OAuth "không cung cấp được thông tin về việc người dùng đã được xác thực" [S6 §1]. **OpenID Connect** là "lớp định danh" trên OAuth 2.0, thêm **ID Token** chứa thông tin về lần xác thực người dùng [S6 Abstract, §1, §2]. (Nối sang ds46 SSO.)
- **Thực hành tốt hiện hành = RFC 9700 (BCP 240, 01/2025)**, cập nhật RFC 6749/6750/6819 [S5]. Riêng chuyện "đưa mật khẩu": kiểu cấp quyền bằng mật khẩu của người dùng (password grant) trong RFC 6749 nay **"MUST NOT be used"** vì nó lộ thông tin đăng nhập cho client [S5 §2.4]. OAuth 2.1 vẫn đang là bản nháp [S5 §1; S11].

## 2. Khẳng định dự kiến trong brief — kết quả

| # | Khẳng định (brief) | Kết quả | Nguồn | Ghi chú |
|---|---|---|---|---|
| 1 | OAuth 2.0 cho bên thứ ba truy cập hạn chế thay mặt chủ sở hữu, không cần chia sẻ thông tin đăng nhập (RFC 6749 §1) | **verified** | S1 Abstract, §1, §1.1 | "limited access … on behalf of a resource owner" ở **Abstract**; "không chia sẻ mật khẩu" ở §1. Abstract còn có trường hợp client tự truy cập cho chính nó ("on its own behalf") — ngoài phạm vi. |
| 2 | Access token có scope và thời hạn; có thể thu hồi (RFC 7009) | **verified, có sắc thái** | S1 §1, §1.4, §3.3, §5.1; S3 §2, §3, §5; S8 | `expires_in` chỉ RECOMMENDED; thu hồi access token chỉ SHOULD; thu hồi **không nhất thiết có hiệu lực ngay** với token tự chứa thông tin [S3 §3, §5]. Trong RFC 7009, bên gửi yêu cầu thu hồi là **client**; người dùng rút quyền qua giao diện của nơi cấp (S13 là ví dụ). |
| 3 | Bearer: ai sở hữu đều dùng được (RFC 6750) → bảo vệ, hạn ngắn; DPoP (RFC 9449) gắn token với khoá của client | **verified** | S2 Abstract, §1.2, §5.2, §5.3; S4 §1, §2; S5 §2.2.1 | "Hạn ngắn" = khuyến nghị "≤ 1 giờ" (SHOULD), không phải luật cứng. DPoP gắn với **khoá của client**, không gắn với **danh tính người**; DPoP **không thay** HTTPS và không chống được XSS dùng token qua chính client [S4 §2]. |
| 4 | OAuth 2.0 không phải giao thức xác thực người dùng; OpenID Connect thêm lớp xác thực | **verified, có sắc thái** | S1 §1.1, §10.16; S6 Abstract, §1, §2 | Authorization server **có** xác thực chủ tài nguyên trước khi cấp [S1 §1.1]. Điều đúng: OAuth **không cho client biết** người dùng là ai / đã xác thực ra sao. Viết "OAuth không xác thực gì cả" là sai. |
| 5 | Thực hành tốt hiện hành: RFC 9700 | **verified** | S5; S11 | BCP 240, 01/2025; không bị thay thế (rfc-editor JSON, 2026-11-01). |

Không có khẳng định nào bị **unsupported**. Hai chỗ cần diễn đạt cẩn thận (2, 4) và một chỗ ở outline cần chỉnh nhẹ (§5).

## 3. Ánh xạ làng → kỹ thuật (đối chiếu outline hàng 45)

| Trong làng (outline/brief) | Kỹ thuật | Khớp? | Nguồn |
|---|---|---|---|
| Chị Lái đưa luôn thẻ bài: làm được mọi việc chị làm, bao lâu cũng được | chia sẻ credentials với bên thứ ba: quyền quá rộng, không giới hạn thời gian/phạm vi, không rút riêng được | khớp rất sát | S1 §1; S5 §2.4 |
| Thẻ bài (bible: thẻ bài = xác thực, ds27) | credentials của chủ tài nguyên (mật khẩu) | khớp | S1 §1 |
| Người làng Lụa | client (ứng dụng bên thứ ba) | khớp | S1 §1.1 |
| Kho | resource server; kho tự cấp giấy = authorization server trùng resource server (được phép) | khớp | S1 §1.1 |
| Giấy uỷ quyền | access token | khớp | S1 §1, §1.4 |
| "Chỉ lấy hàng, chỉ đơn này" | scope; quyền tối thiểu, đúng tài nguyên/hành động | khớp | S1 §3.3, §10.3; S5 §2.3 |
| "Hết hạn sau ba ngày" | expiry | khớp về khái niệm; con số là `ASSUMPTION` của làng | S1 §5.1; S2 §5.3 |
| "Chị rút lại được" | revocation (người dùng gỡ quyền ở nơi cấp; client gọi revocation endpoint) | khớp, có sắc thái (không nhất thiết tức thì) | S3; S8; S13 |
| "Thẻ bài chị vẫn giữ" | credentials không rời chủ; token tách khỏi mật khẩu | khớp | S1 §1 |
| Cái giá: thêm bước xin giấy; kho phải kiểm giấy | luồng cấp quyền thêm bước; resource server phải kiểm token (introspection hoặc tự kiểm hạn/chữ ký) | khớp | S1 §1; S8; S9 §4 |
| ⚠ Ai cầm giấy cũng dùng được — nên hạn phải ngắn | bearer token; khuyến nghị token ngắn hạn | khớp | S2 §1.2, §5.3; S7 |
| (Outline cột nguồn) "giấy gắn với người cầm" | sender-constrained token (DPoP/mTLS) | khớp nếu nói "gắn với **khoá** của người được nhờ"; xem §5.3 | S4; S10; S5 §2.2.1 |

## 4. Nhịp "Khác với làng ở chỗ…" — các phương án có nguồn

- **K1 (khuyến nghị): giấy không nói người cầm là ai.** Ví dụ câu: "Khác với làng ở chỗ: tờ giấy chỉ nói được làm gì, không nói người cầm là ai. Muốn biết là ai, cần thêm một lớp khác — OpenID Connect." Nguồn: S1 §10.16 ("Authenticating resource owners to clients is out of scope"), S6 Abstract/§1/§2. Ưu điểm: đúng ⚠ chính của tập, nối thẳng ds46 (SSO). Lưu ý: chỉ thêm **một** thuật ngữ (OpenID Connect) — cân với giới hạn 1–2 thuật ngữ mới (docs/01 §5–7); nếu đã quá nhiều thuật ngữ thì nói "cần một bước khác: xác thực" và để tên OIDC trên màn hình nhỏ.
- **K2: rút giấy không phải lúc nào cũng có hiệu lực ngay.** "Khác với làng ở chỗ: rút giấy chưa chắc mọi kho biết ngay — nếu kho chỉ đọc hạn trên giấy mà không hỏi lại nơi cấp, giấy đã rút vẫn qua cửa tới khi hết hạn. Vì thế hạn càng phải ngắn." Nguồn: S3 §3 (token tự chứa; "short-lived access tokens" là một cách), S3 §5, S8 (hỏi nơi cấp). Ưu điểm: củng cố "hạn phải ngắn"; nhược: dài, khó gói trong 3–5 giây.
- **K3: hạn tính bằng phút, giờ — rồi xin giấy mới tự động.** "Khác với làng ở chỗ: giấy thật thường chỉ sống khoảng một giờ hoặc ít hơn, và ứng dụng tự xin giấy mới mà không làm phiền người dùng." Nguồn: S2 §5.3 ("one hour or less", SHOULD), S1 §1.5, S5 §4.14. Phải giữ "thường"/"khuyến nghị", không tuyệt đối.
- **K4: giấy có thể gắn với khoá của người được nhờ.** "Khác với làng ở chỗ: hệ thống có thể gắn giấy với một chiếc khoá riêng của người được nhờ — giấy rơi vào tay người khác mà không có khoá thì vô dụng." Nguồn: S4 §1, §2; S5 §2.2.1. Lưu ý: mặc định phổ biến vẫn là bearer [S4 §2: "the typical bearer token"], nên câu phải nói "có thể", không nói "luôn".

Chọn **một** (bible: một câu, 3–5 giây). K1 có lợi nhất cho độ chính xác của *Ý chính*.

## 5. Đề xuất sửa brief / outline

1. **[major nếu viết sai] "OAuth là uỷ quyền, không phải xác thực".** Giữ ý, nhưng VO không được ngụ ý "OAuth không xác thực ai": nơi cấp **có** kiểm người dùng trước khi cấp [S1 §1.1]. Câu an toàn: "OAuth trao **quyền làm việc**; nó không cho ứng dụng biết **bạn là ai**. Phần đó là việc của OpenID Connect." [S1 §10.16; S6 §1]. Thêm cảnh báo ngầm đúng: dùng access token như bằng chứng đăng nhập là một lỗi đã được RFC nêu [S1 §10.16] — chỉ nói ở mức khái niệm.
2. **[minor] Outline: "Kho cấp giấy uỷ quyền" + "chị rút lại được".** Đúng. Chi tiết nên giữ: giấy do **kho (nơi cấp) cấp cho người làng Lụa sau khi chị Lái tự đến kho đồng ý** — vì token được cấp cho client "with the approval of the resource owner", và người dùng xác thực **trực tiếp với nơi cấp**, không qua bên thứ ba [S1 §1]. Tránh hình chị Lái đưa thẻ bài cho người Lụa cầm đi xin giấy (ngược ý). Việc chị "nhận giấy rồi trao tay" cũng chấp nhận được như đơn giản hoá, nhưng phương án "kho trao giấy thẳng cho người được nhờ" sát RFC hơn.
3. **[minor] Outline cột nguồn: "giấy gắn với người cầm" (DPoP).** DPoP gắn token với **khoá** của client, không với danh tính hay "người" [S4 §1]; và "DPoP itself is not used for client authentication" [S4 §1]. Diễn đạt: "giấy gắn với một chiếc khoá riêng của người được nhờ".
4. **[minor] "Hết hạn sau ba ngày" + "hạn phải ngắn".** Ba ngày là thời gian của làng (`ASSUMPTION`); trong phần Engineering **không** chuyển thành "token sống ba ngày". Nếu cần con số thật: "thường khuyến nghị một giờ hoặc ít hơn" [S2 §5.3]. Không nói "luôn 1 giờ".
5. **[minor] "Thu hồi được" (brief Ý chính, khẳng định 2).** Đúng như khái niệm; tránh "rút là mất hiệu lực ngay ở mọi nơi" [S3 §3, §5]. Nếu không dùng K2, ít nhất đừng hứa tức thì.
6. **[minor] Brief khẳng định 1 trích "RFC 6749 §1".** Cụm "limited access … on behalf of a resource owner" nằm ở **Abstract**; §1 có phần "không chia sẻ mật khẩu". Ghi "RFC 6749 Abstract & §1".
7. **Câu kết nháp** "Nhờ người làm một việc thì đưa giấy cho việc đó, đừng đưa cả cái thẻ." → **không mâu thuẫn nguồn**; khớp S1 §1, S5 §2.3, §2.4. Giữ.
8. **Teaser ds46** "Mỗi làng một kiểu thẻ — chị Lái đi năm làng mang năm cái thẻ." → không có khẳng định kỹ thuật; ổn. Lưu ý đừng để teaser ngụ ý OAuth gây ra vấn đề này.

## 6. Kiểm các ⚠ của tập 45 (outline-s2 "Ghi chú cho người viết" + hàng 45)

- ⚠ "OAuth ≠ authentication (OpenID Connect làm phần đó)" → **đúng** [S1 §10.16; S6 Abstract, §1]. Sắc thái ở §5.1.
- ⚠ "Bearer token ai cầm cũng dùng được — nên hạn phải ngắn" → **đúng** [S2 Abstract, §1.2, §5.2, §5.3; S7 §5.1.5.3]. Bổ sung: hạn ngắn **giảm** thiệt hại khi lộ, **không ngăn** lộ; vẫn phải giữ kín token [S2 §5.3; S1 §10.3]. Cái giá của hạn ngắn: xin giấy mới nhiều lần hơn, đồng hồ hai bên phải khớp hơn [S7 §5.1.5.3] — có thể dùng làm "giá" thứ hai.

## 7. Ví dụ thực tế (cho mở đầu / hình nhắc)

- **Ví dụ trong chính RFC 6749 §1** [S1]: cho dịch vụ in ảnh lấy ảnh ở trang chia sẻ ảnh mà không đưa mật khẩu. Đây là ví dụ minh hoạ của đặc tả (không phải sự kiện) — nếu dùng, gọi là "ví dụ trong đặc tả OAuth".
- **Đời thường, kiểm được** [S13]: trang tài khoản Google cho xem các ứng dụng đã được cấp quyền truy cập "một phần dữ liệu" và nút "Remove access"; mục "Sign in with Google" tách riêng — minh hoạ cả *rút lại được* lẫn *đăng nhập là chuyện khác*. Giao diện vendor có thể đổi; nếu lên màn hình thì dựng lại bằng mock, không chụp màn hình thật.
- **Sự cố công khai (hạng B)** [S12]: 04/2022, GitHub công bố token OAuth cấp cho hai ứng dụng bên thứ ba bị đánh cắp và bị dùng để tải kho mã riêng của hàng chục tổ chức; GitHub cho rằng token **không** bị lấy từ hệ thống của GitHub; cách xử lý chính là **thu hồi** token. Bài học khớp tập: token ở tay bên được nhờ là token "ai cầm cũng dùng được", và thu hồi được là điều cứu vãn. Được RFC 9449 §2 dẫn lại [S4]. **Lưu ý:** chỉ nhắc ở mức "đã có vụ token bị lộ ở phía ứng dụng bên thứ ba và phải thu hồi hàng loạt"; **không** kể các bước kẻ gian làm (S12 có liệt kê — luật 9). Bible §7.6 không khuyến khích nêu tên sản phẩm; nếu nêu tên GitHub/Heroku/Travis CI thì chủ series quyết.
- Phần mở đầu của tập vẫn là chuyện làng (theo series); các ví dụ trên dùng cho caption/hình nhắc nếu cần.

## 8. Hiểu lầm phổ biến & sắc thái (để không đơn giản hoá sai)

- **"Đăng nhập bằng Google/Facebook chính là OAuth"** → đăng nhập liên kết thường là OpenID Connect xây **trên** OAuth [S5 §1; S6]. OAuth thuần không cho ứng dụng biết người dùng là ai [S1 §10.16].
- **"Token có hạn rồi thì lộ cũng không sao"** → không; vẫn phải giữ kín khi lưu và khi gửi, chỉ qua TLS [S1 §10.3; S2 §5.3]. Hạn ngắn chỉ giảm thiệt hại [S2 §5.2].
- **"Thu hồi là mất hiệu lực ngay"** → tuỳ kiến trúc: kho hỏi lại nơi cấp (introspection) thì biết ngay; kho tự đọc token tự chứa thì có thể phải đợi hết hạn [S3 §3, §5; S8; S9].
- **"Scope = toàn bộ quyền của người dùng"** → scope là phần được cấp, có thể hẹp hơn quyền xin [S1 §1.4, §3.3]; client nên xin tối thiểu [S1 §10.3; S5 §2.3].
- **"Access token luôn là JWT / đọc được nội dung"** → định dạng không cố định; thường "opaque" với client [S1 §1.4]; JWT là một profile tuỳ chọn [S9]. Không cần lên video.
- **"Token luôn hết hạn sau 1 giờ"** → chỉ là khuyến nghị (SHOULD, "one hour or less") [S2 §5.3]; `expires_in` cũng chỉ RECOMMENDED [S1 §5.1].
- **"DPoP thay được HTTPS / chống được mọi kiểu lấy token"** → không; DPoP phải đi cùng HTTPS, và không chống được mã độc chạy ngay trong ứng dụng [S4 §2]. DPoP cũng không phải mặc định ở mọi hệ thống [S5 §4.10].
- **"Refresh token cũng gửi cho kho"** → không; refresh token chỉ gửi cho nơi cấp [S1 §1.5]. Ngoài phạm vi video.
- **"OAuth 2.1 đã thay OAuth 2.0"** → chưa; vẫn là draft -17 tại 2026-10-31 [S11]. Chuẩn hiện hành: RFC 6749/6750 + BCP RFC 9700 [S5].
- **Password grant**: RFC 6749 từng có kiểu client nhận thẳng mật khẩu người dùng; RFC 9700 nay cấm (MUST NOT) [S5 §2.4]. Đây là phiên bản "đưa thẻ bài" ngay trong OAuth — có thể dùng cho kỹ sư, không bắt buộc lên video (brief: grant type chi tiết là ngoài phạm vi).
- **Phạm vi:** không nói grant type chi tiết, PKCE, cách lấy cắp token (brief + luật 9).

## 9. Code

Brief không có code trên màn hình → không viết code trong `research/code/`. Nếu storyboard muốn hiện một token minh hoạ, chỉ dùng chuỗi giả rõ ràng (vd. `token: XXXX… · scope: lay-hang · het-han: 3 ngay`) và gắn nhãn minh hoạ; không dùng token thật hay định dạng gợi ý token của dịch vụ có thật.

## Không tìm được nguồn (phải bỏ khỏi script)

- "Thời hạn chuẩn" bắt buộc cho token — không có; chỉ có khuyến nghị "≤ 1 giờ" [S2 §5.3].
- "Thu hồi có hiệu lực ngay ở mọi nơi" — không đúng trong trường hợp chung [S3 §3, §5].
- "OAuth 2.1 là chuẩn hiện hành" — sai tại ngày truy cập [S11].
- "OAuth không xác thực ai cả" — bị S1 §1.1 bác; dùng cách nói ở §5.1.
- Số liệu phổ biến/số vụ lộ token/thiệt hại — không tìm, không dùng.
- Các bước tấn công trong S12 — không dùng (luật 9).
