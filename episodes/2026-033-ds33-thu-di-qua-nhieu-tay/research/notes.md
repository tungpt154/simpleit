# Research notes — ds33 "Thư đi qua nhiều tay"

Researcher, 2026-11-01. Nguồn: `research/sources.md` (S1–S8). Không có code trên màn hình nên `research/code/` để trống.

## 0. Cần sửa brief / outline trước khi viết script

1. **RFC 8446 đã bị thay thế.** Trang rfc-editor ghi RFC 8446 "Obsoleted by RFC 9846" (RFC 9846, tháng 7/2026, vẫn là TLS 1.3) [S1, S2]. Các tính chất dùng trong tập này giữ nguyên ý ở RFC 9846. → Brief (khẳng định 3), outline hàng 33 và link trong caption nên dẫn **RFC 9846**. Có thể ghi "(trước đây: RFC 8446)".
2. **Ẩn dụ "ổ khoá mở sẵn, người gửi khoá thư lại" là cách của TLS đời cũ, không phải TLS 1.3.** Hình ảnh này ứng với việc người gửi dùng khoá công khai của server để khoá bí mật (static RSA key transport). RFC ghi: "Static RSA and Diffie-Hellman cipher suites have been removed" ở TLS 1.3 [S1 §1.2]. Ở TLS 1.3, **hai bên cùng gửi phần góp khoá (key_share) và cùng tính ra một khoá chung** [S1 §2, Figure 1]. Khoá riêng trong certificate của server chỉ dùng để **ký** lên toàn bộ handshake (CertificateVerify), không dùng để khoá thư [S1 §2, F.1]. Đây là `ASSUMPTION` (đơn giản hoá). Có hai cách xử lý, scriptwriter chọn:
   - (a) Giữ ổ khoá cho dễ hiểu, và dùng nhịp **"Khác với làng ở chỗ…"** để nói rõ: *"Khác với làng ở chỗ: thật ra không ai gửi ổ khoá cả. Hai bên mỗi người góp một phần, cùng ghép ra một chìa mới chỉ dùng cho lần làm ăn ấy. Giấy chứng nhận chỉ để chứng minh người đang góp phần kia đúng là làng Gốm."* [S1 §2, F.1; S3 §3.1]
   - (b) Đổi hình ảnh: hai bên trao nhau "nửa chìa", người đứng giữa thấy hai nửa vẫn không ghép ra được chìa [S1 F.1 "Secrecy of the session keys"]; làng Gốm đóng **dấu của mình** lên cuộc trao đổi, kèm giấy chứng nhận có dấu người bảo chứng. Cách này đúng hơn nhưng khó vẽ hơn.
   - Dù chọn cách nào, **không** được nói "thư được khoá bằng ổ khoá của làng Gốm" như một `FACT` ở phần Engineering.
3. **"Người bảo chứng mà cả vùng tin"** nói hơi quá. Mỗi bên tự có danh sách người bảo chứng mình tin (trust anchor), và danh sách đó là chuyện chính sách của từng bên: "different applications may rely on different trust anchors" [S3 §6; S4]. Trong truyện có thể giữ "người bảo chứng mà người gửi đã tin từ trước". Ở phần Engineering, nói là *"CA nằm trong danh sách mà máy bạn tin sẵn"*.
4. **Chỉ đưa ra giấy chứng nhận thì chưa đủ.** Giấy chứng nhận được phép đi qua đường không an toàn ("certificates can be distributed via untrusted communications") [S3 §3.1], nên kẻ giả quầy hoàn toàn có thể **chép lại giấy thật**. Thứ hắn không có là **chìa riêng** để đóng dấu làng Gốm lên cuộc trao đổi (CertificateVerify) [S1 §2]. Truyện nên cho thấy người gửi kiểm *cả hai*: (i) dấu của người bảo chứng trên giấy, (ii) dấu của làng Gốm trên lần trao đổi này. Thêm nữa, (iii) **tên trên giấy phải đúng là "làng Gốm"** — chỗ cần gửi tới [S4 §4.3.4].

## 1. Ý chính đã kiểm (tóm tắt dễ hiểu)

TLS là một lớp bọc lên đường truyền giữa hai đầu (client, server). Sau khi bắt tay xong:
- **Người đứng giữa không đọc được nội dung**: "only visible to the endpoints" [S1 §1, F.2].
- **Sửa trên đường thì bị phát hiện**: "cannot be modified by attackers without detection" [S1 §1]. Bên nhận giải mã thất bại thì **phải cắt kết nối** ("MUST terminate the connection with a 'bad_record_mac' alert") [S1 §5.2]. Tức là TLS **phát hiện** chứ không **ngăn** được việc sửa. Thư bị sửa sẽ không được nhận, và cũng không tới nơi.
- **Biết đúng đang nói với ai**: phía server luôn được xác thực; phía client thì tuỳ chọn [S1 §1]. Server xác thực thường bằng certificate do CA ký [S3 §3.1]. Ngoài ra còn có cách dùng khoá chia sẻ trước (PSK) [S1 §1, §2.2], ngoài phạm vi tập này.
- Các tính chất trên được thiết kế để đứng vững cả khi kẻ tấn công **kiểm soát toàn bộ đường mạng** [S1 §1, F.1; S6 §3]. Đây đúng là hình ảnh "thư đi qua nhiều tay".

## 2. Từng khẳng định trong brief

### 2.1 — TLS: bí mật, toàn vẹn, xác thực server (client tuỳ chọn) → **có nguồn** [S1 §1, §5.2, F.2]
- Câu gần nguyên văn có thể dùng: "TLS giữ cho chỉ hai đầu đọc được thư; ai sửa trên đường thì bên nhận phát hiện và cắt kết nối; và server luôn phải chứng minh mình là ai."
- Sắc thái: "bí mật" là bí mật **nội dung**. TLS **không giấu độ dài** thư ("TLS does not hide the length of the data it transmits") [S1 §1], và vẫn có thể bị phân tích qua độ dài, nhịp gửi [S1 F.3]. Không nói "không ai biết gì về thư".
- Ẩn dụ "sửa thì bị lộ ngay" (câu kết nháp) **đúng** với S1 §1/§5.2. Chữ "ngay" chấp nhận được: kiểm từng record khi nhận (F.2).

### 2.2 — Certificate do CA ký; client kiểm chuỗi tới CA mình tin → **có nguồn** [S3 §3.1, §3.2, §6, §6.1; S1 §4.5.1.3; S4]
- Certificate gắn khoá công khai với một danh tính; sự gắn này được bảo chứng bằng chữ ký số của CA [S3 §3.1]. Theo quy ước series, đây là **"dấu"** (chữ ký số, ds28).
- Có thể là một **chuỗi**: cert của server được một CA ký, CA đó lại được CA khác ký, cho tới một **trust anchor** mà client đã có sẵn [S3 §3.2, §6.1]. Nếu muốn giữ một người bảo chứng duy nhất cho đơn giản thì nên ghi nhận là đơn giản hoá (không bắt buộc nói trong video).
- Certificate **có hạn dùng** [S3 §3.1, §6.1(d)]. Nếu cần một chi tiết hình, có thể vẽ giấy có ghi hạn.
- TLS **không tự định nghĩa** cách kiểm certificate. TLS dẫn sang RFC 5280 [S1 §4.5.1.3], còn việc so tên do giao thức phía trên quy định (với HTTPS là RFC 9110 §4.3.4) [S1 §1; S4].
- **Vì sao chặn được kẻ giả quầy (nối ds32)**: RFC 9110 nói rõ việc kiểm certificate là để chống "server impersonation by an on-path attacker **or by an attacker that controls name resolution**" [S4]. Tức là dù danh sách/sổ đường đi (ds31 DNS, ds32 registry) bị trỏ sai tới kẻ giả, kẻ giả vẫn không qua được bước kiểm này. Đây là cầu nối tốt với ⚠ ds32 ("registry không xác thực danh tính").

### 2.3 — Thoả thuận khoá phiên qua kênh mở; kẻ nghe lén không suy ra được khoá → **có nguồn**, cần sửa cách nói về ổ khoá (xem §0.2) [S1 §2, F.1]
- Handshake "establishes shared keying material". Sau bước trao đổi khoá thì "Everything after this phase is encrypted." [S1 §2]
- Mục tiêu thiết kế: khoá phiên "should be known only to the communicating parties and not to the attacker", kể cả khi kẻ tấn công là kẻ **chủ động** kiểm soát mạng [S1 F.1].
- Mỗi lần bắt tay ra một khoá khác nhau ("Any two distinct handshakes should produce distinct, unrelated session keys") [S1 F.1]. Điều này khớp với "chìa mới cho mỗi lần làm ăn".
- Sắc thái cần giữ: RFC viết "should" (đây là mục tiêu thiết kế, mô tả không hình thức trong phụ lục). Trong video nói "kẻ đứng giữa **không suy ra được** chìa" là được. Không nói "tuyệt đối không bao giờ". Không đi vào thuật toán.
- Sắc thái phụ (không bắt buộc đưa vào): nếu client không xác thực thì kẻ tấn công vẫn có thể tự mở **kết nối riêng của hắn** với server, nhưng khoá đó khác khoá của client [S1 F.1].

### 2.4 — TLS không chống chặn/bỏ/làm chậm; không bảo vệ dữ liệu sau khi tới đầu nhận → **có nguồn một phần** (bằng suy luận từ nhiều nguồn A; RFC TLS không có câu nguyên văn)
- **Chặn/bỏ (thư không tới)**: mô hình kẻ tấn công mà TLS dùng [S1 §1 dẫn RFC 3552] cho phép kẻ tấn công "remove, change, or inject" gói tin [S6 §3, §3.3.3]. TLS chỉ hứa bí mật, toàn vẹn, xác thực [S1 §1], **không** có tính chất nào về việc thư chắc chắn tới. TLS còn cần tầng dưới lo việc chuyển ("the only requirement from the underlying transport is a reliable, in-order data stream") [S1 §1]. Bị sửa thì kết nối bị cắt [S1 §5.2], nghĩa là sửa → không tới. RFC 3552 §6.1.3 nói rõ với SMTP: các biện pháp bảo mật "none … provides any real protection against denial of service", và kết nối có bảo mật tầng truyền vẫn bị phá được bằng "forged RSTs or other kinds of packet injection" [S6]. → **Đủ để nói** "TLS không bảo đảm thư tới nơi; kẻ đứng giữa vẫn chặn hoặc giữ lại được". Fact-checker nên biết đây là suy ra từ nhiều nguồn, không có một câu nguyên văn.
- **"Làm chậm"**: không có câu nguyên văn (xem "Không tìm được nguồn" trong sources.md). Đề xuất: trong truyện dùng "giữ lại", "chặn"; nếu nói "làm chậm" thì chỉ ở phần truyện (`ASSUMPTION`).
- **Không bảo vệ ở hai đầu**: TLS bảo vệ dữ liệu "sent over the channel"; dữ liệu "only visible to the endpoints" [S1 §1], nghĩa là tới đầu nhận thì đã được giải mã. Mô hình đe doạ giả định "end-systems … have not themselves been compromised" [S6 §3]. → Câu an toàn: "Tới nơi rồi thì thư được mở ra. Ai lục được nhà người nhận vẫn đọc được — TLS không lo phần đó." Trong `docs/01-editorial-principles.md` có ví dụ chuẩn: HTTPS "không chống được lỗi trong chính ứng dụng như SQL injection".

### 2.5 — Cái giá: thêm khứ hồi lúc bắt đầu kết nối, theo kết nối chứ không theo từng request → **có nguồn** cho khứ hồi và "theo kết nối"; **không có nguồn** cho "tính toán"
- Handshake đầy đủ: client gửi ClientHello, server trả một loạt tin, xong đó mới có dữ liệu ứng dụng (Figure 1) [S1 §2]. Đây là bản "1-RTT" (một lượt đi về). TLS 1.3 có chế độ 0-RTT "saving a round trip at connection setup … at the cost of certain security properties" [S1 §1.2]. Như vậy RFC tự xác nhận handshake tốn **một lượt đi về lúc mở kết nối**.
- Có thể tốn thêm một lượt nữa nếu hai bên lệch tham số (HelloRetryRequest) [S1 §2.1]. Không cần đưa vào video.
- **Theo kết nối, không theo từng request**: "When the TLS handshake has finished, the client may then initiate the first HTTP request… (including potential reuse as a persistent connection)" [S5 §9.7]; một kết nối mang được nhiều request [S5 §9.3]; handshake dùng "when first communicating with each other" [S1 §2]. Lần sau có thể nối lại (resumption) "instead of a full handshake" [S1 §2.2].
- Lưu ý cho mầm ds34: teaser "mỗi món một lá thư, mỗi lá một chuyến đò" nói về **số chuyến đi về của câu hỏi**, không phải handshake. Đừng để người xem hiểu "mỗi lá thư phải bắt tay TLS lại" (⚠ ds34).
- "Tốn tính toán": không tìm được nguồn đã đọc → không đưa thành `FACT`.

## 3. Kiểm ⚠ của tập 33 (outline-s2 "Ghi chú cho người viết")

| ⚠ | Kết luận | Nguồn |
|---|---|---|
| TLS phát hiện sửa chứ không ngăn sửa | Đúng; sửa → giải mã thất bại → cắt kết nối | S1 §1, §5.2 |
| Không bảo đảm thư tới | Đúng (suy ra; không có câu nguyên văn trong RFC TLS) | S1 §1; S6 §3, §6.1.3 |
| Không bảo vệ dữ liệu ở hai đầu | Đúng | S1 §1; S6 §3 |
| (ds34) bắt tay theo kết nối, không theo từng lá thư | Đúng | S5 §9.3, §9.7; S1 §2 |

## 4. Nhịp "Khác với làng ở chỗ…" — các phương án có nguồn

Chọn **một** câu (khuyến nghị A, vì nó sửa luôn lỗi ẩn dụ ở §0.2):
- **A.** "Khác với làng ở chỗ: không ai gửi ổ khoá đi cả. Hai bên cùng góp phần, ghép ra một chìa mới cho riêng lần ấy; giấy và dấu chỉ để chứng minh bên kia đúng là làng Gốm." [S1 §1.2, §2, F.1]
- **B.** "Khác với làng ở chỗ: giấy chứng nhận ai cũng chép được. Cái kẻ giả không có là chìa riêng để đóng dấu lên đúng lần trao đổi này." [S3 §3.1; S1 §2 CertificateVerify]
- **C.** "Khác với làng ở chỗ: không có một người bảo chứng cho cả vùng — mỗi máy tự giữ danh sách người bảo chứng mình tin." [S3 §6; S4]

## 5. Ví dụ thực tế (cho ghi chú/caption, không bắt buộc đưa vào video)

- **DigiNotar (2011)**: một CA bị xâm nhập. Theo Mozilla, "more than 200 certificates had been issued against more than 20 different domains", trong đó có một certificate giả cho `*.google.com`. Mozilla gỡ hẳn CA này khỏi danh sách tin cậy ("complete removal from our trusted root program") [S7, hạng B]. Bài học: TLS chỉ chắc khi **người bảo chứng** đáng tin, và trình duyệt có cách rút lại niềm tin. Nếu dùng, chỉ kể ở mức sự kiện đã công bố; không mô tả cách tấn công (luật 9).
- Ví dụ mở đầu của tập là truyện làng (`ASSUMPTION`) theo brief. Không cần sự cố thật.

## 6. Hiểu lầm phổ biến, sắc thái (để scriptwriter không đơn giản hoá sai)

- "HTTPS/TLS = trang web an toàn": sai. TLS chỉ lo **đường truyền**; không lo lỗi ứng dụng, không lo máy ở hai đầu [S1 §1; S6 §3].
- "Có ổ khoá/certificate = đúng trang mình muốn": chỉ đúng khi tên trên certificate khớp với nơi mình định tới, và client không bỏ qua bước kiểm [S4]. Bỏ qua kiểm danh tính thì "leaves a connection open to active attack" [S4].
- "Bị nghe lén thì vẫn đọc được một phần": nội dung thì không; còn độ dài/nhịp gửi thì có thể lộ [S1 §1, F.3].
- "TLS ngăn sửa": không. TLS **phát hiện** sửa rồi cắt kết nối [S1 §5.2].
- "Thư mã hoá bằng khoá công khai của server": đó là cách cũ, TLS 1.3 đã bỏ [S1 §1.2] (xem §0.2).
- "Mỗi request lại bắt tay": không. Bắt tay theo kết nối; kết nối dùng lại được [S5].
- Quy ước series: "dấu" = chữ ký số (dấu CA trên giấy chứng nhận; dấu làng Gốm trên lần trao đổi). **Không** gọi phần MAC/Finished hay hash là "dấu" (hash là "mã tóm tắt"). Tập này không cần nhắc MAC/hash.

## 7. Bảo mật (luật 9)

Tập chỉ nói ở mức khái niệm, phòng thủ: TLS bảo vệ gì, không bảo vệ gì, vì sao phải kiểm certificate. **Không** mô tả cách dựng MITM, cách làm giả certificate, công cụ chặn gói tin. DigiNotar (nếu dùng) chỉ nêu kết quả đã công bố [S7].

## 8. Không tìm được nguồn (bỏ khỏi script hoặc chỉ để trong phần truyện)

- Handshake tốn thêm **tính toán** (CPU) — không có nguồn đã đọc; bỏ khỏi `FACT`.
- TLS không chống được việc **làm chậm** (nguyên văn) — không có câu trực tiếp; nói "chặn/giữ lại" (có nguồn suy ra, §2.4).
