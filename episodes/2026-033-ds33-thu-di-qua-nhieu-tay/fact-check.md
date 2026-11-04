# Fact-check — 2026-033-ds33-thu-di-qua-nhieu-tay

- **Script đã kiểm gần nhất:** script.vi.md v3 (2026-11-03, concept xóm); lịch sử các vòng bên dưới.
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày kiểm gần nhất:** 2026-11-04
- **Kết quả hiện tại:** **passed** (re-check v3, 2026-11-04) — 0 blocker · 0 major; vòng 1/v2 giữ làm lịch sử.

Phương pháp: tải lại bản `.txt` gốc từ rfc-editor.org bằng `curl` (RFC 9846, 8446, 5280, 9110, 9112, 3552, 9525) và trang info `rfc8446`; kiểm nguyên văn bằng `grep`/`sed`. Mọi câu trích dùng cho các khẳng định trong video đều có nguyên văn trong nguồn:
- **RFC 9846:** header "Obsoletes: 5077, 5246, 6961, 7627, 8422, 8446", ngày "July 2026", Standards Track; tóm tắt "This document obsoletes RFC 8446, which specified TLS 1.3." Trang `info/rfc8446` có "Obsoleted by (1)" và trỏ tới RFC 9846. **Đã xác nhận ngày 2026-11-01.**
- §1 (ba tính chất; "only requirement from the underlying transport is a reliable, in-order data stream"; "does not hide the length"; "complete control of the network"), §1.2 ("saving a round trip at connection setup"; "Static RSA and Diffie-Hellman cipher suites have been removed"), §2 ("The combination of the ClientHello and the ServerHello determines the shared keys"; "Everything after this phase is encrypted"; CertificateVerify "A signature over the entire handshake…"; "Other extensions define the use of key-encapsulation mechanisms (KEMs)"), §4.5.1.3 ("detailed certificate validation procedures are out of scope for TLS"), §5.2 ("MUST terminate the connection with a 'bad_record_mac' alert"), F.1 (active attacker; "Secrecy of the session keys"; "distinct, unrelated session keys"), F.2, F.3.
- RFC 5280 §3.1 ("trusted CA digitally sign each certificate"; "distributed via untrusted communications"), §6 ("matter of policy"; "different applications may rely on different trust anchors"). RFC 9110 §4.3.4 ("server impersonation by an on-path attacker or by an attacker that controls name resolution"; "set of trust anchors"). RFC 9112 §9.3, §9.7. RFC 3552 §3 ("have not themselves been compromised"; "undetectably remove, change, or inject"), §6.1.3 ("None of these security measures provides any real protection against denial of service"). RFC 9525: "This document obsoletes RFC 6125."
- S7 (DigiNotar, hạng B) không đưa vào video → không kiểm lại.

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Lá thư hỏi giá qua mấy tay… tới nơi, giá đã khác." / on-screen **Qua mấy tay — tới nơi, giá đã khác** | Hook (nhịp 1) | ASSUMPTION | — | Được chứng minh ở nhịp 3 (truyện), trả lời đúng mức ở nhịp 9 (phát hiện, không ngăn). Không clickbait | — | — |
| 2 | "Làng giờ có năm xóm." Thư qua lái đò, trạm xóm Chài tới quầy xóm Gốm | Nhịp 2 | ASSUMPTION | — | Câu mốc đúng biến thể season-2 §3; địa lý xóm Gốm (bên kia sông), xóm Chài (ven đầm) khớp §3 | — | — |
| 3 | Bị đọc trộm · "mười quan" thành "mười lăm" · lá rơi vào tay kẻ giả quầy Gốm | Nhịp 3 | ASSUMPTION | — | Hư cấu. Ba mối đe doạ ứng đúng ba tính chất (confidentiality / integrity / authentication). Kẻ giả = người lạ mặt trống ở chỗ quầy vừa đóng — nối đúng teaser ds32 nhịp 15 | — | — |
| 4 | "hai bên gửi nhau vài lá thư, mỗi bên góp một phần, ghép ra một chìa chung… Người mang thấy hết, vẫn không ghép được." Visual: chìa **không** nằm trong thư | Nhịp 4 | ASSUMPTION | S1 §2, F.1 | Đúng ý TLS 1.3 (cả hai cùng đóng góp; không có hình "ổ khoá của server khoá thư"). Đạt yêu cầu brief / outline ⚠ | — | — (xem #M2: chính vì truyện đã đúng, nhịp 12 không còn là "khác với làng") |
| 5 | Giấy chứng nhận có dấu người bảo chứng **bà Hai tin**; dấu riêng lên chính lần trao đổi; kiểm ba thứ; visual: bản chép giấy bị gạch | Nhịp 5 | ASSUMPTION | S1 §2; S3 §3.1, §6; S4 | Ánh xạ đúng: dấu CA trên certificate, CertificateVerify, so tên. "Người bảo chứng bà Hai tin" đúng sắc thái "mỗi bên tự tin" (S3 §6). Bản chép giấy bị gạch đúng (S3 §3.1). Một người bảo chứng thay cho chuỗi certificate là đơn giản hoá chấp nhận được | — | — |
| 6 | "Cái giá: thêm một lượt đi về lúc đầu; thư vẫn có thể bị giữ lại." | Nhịp 6 | ASSUMPTION | S1 §1.2, §2; S6 §3 | Có cái giá (bible §7.3), khớp nhịp 11. Không dùng "làm chậm"/"tốn tính toán" (không có nguồn) — đúng | — | — |
| 7 | "Trong hệ thống, đây là **TLS**: bảo vệ dữ liệu trên đường truyền." | Nhịp 7 | FACT | S1 §1 | verified | — | — |
| 8 | "Lúc bắt tay, handshake, hai bên góp phần tạo khoá chung." · on-screen `key_share` → cùng một khoá phiên · *mỗi lần bắt tay một khoá mới* | Nhịp 8 | FACT | S1 §2 Fig. 1, F.1 | verified ("The combination of the ClientHello and the ServerHello determines the shared keys"; "Any two distinct handshakes should produce distinct, unrelated session keys"). Ghi chú: S1 §2 nhắc KEM (qua extension) — với KEM, phần của server là một giá trị được bọc bằng khoá công khai tạm của client; câu "hai bên góp phần" vẫn đúng | — | — |
| 9 | "Kẻ nắm cả đường mạng vẫn không suy ra được khoá." | Nhịp 8 | FACT | S1 F.1, §1 | partially — đúng với **cả handshake có xác thực** (F.1 mô tả AKE, kẻ tấn công chủ động). Nhưng câu đứng ngay sau "hai bên góp phần", **trước** phần xác thực (nhịp 10): người xem kỹ thuật có thể hiểu riêng việc góp khoá đã chống được kẻ chủ động đứng giữa. Không có xác thực, kẻ chủ động tự lập khoá riêng với từng bên (F.1: "the attacker can establish its own session keys with the server"). Câu không sai theo nghĩa đen (hắn không suy ra khoá *giữa hai bên thật*), nên chỉ là minor | minor | VO đổi "nắm cả" → "**nghe hết**": "Kẻ nghe hết đường mạng vẫn không suy ra được khoá." (cùng số âm tiết). Phần chống kẻ giả đã do nhịp 10 lo |
| 10 | "Sau đó, chỉ hai đầu đọc được, confidentiality." · on-screen "chỉ hai đầu đọc được **nội dung**" | Nhịp 9 | FACT | S1 §1, F.2, F.3 | verified — "only visible to the endpoints". **Trả lời câu hỏi của scriptwriter:** VO không sai: "đọc được" tự nhiên là đọc nội dung, và on-screen đã có chữ "nội dung"; độ dài/nhịp gửi không phải thứ người ta "đọc". Không bắt buộc thêm. Khuyến nghị thêm "nội dung" (+2) nếu sau khi cắt (#M1) còn chỗ, vì season 2 chặt hơn và RFC tự nêu "does not hide the length" ngay trong câu ấy | minor (tuỳ chọn) | "Sau đó, chỉ hai đầu đọc được nội dung, confidentiality." (22 từ) |
| 11 | "Sửa trên đường thì bên nhận phát hiện, cắt kết nối, integrity." · on-screen "bị sửa → phát hiện → cắt kết nối" | Nhịp 9 | FACT | S1 §1, §5.2 | verified — đúng ⚠ "phát hiện, không ngăn". (Tóm tắt RFC 9846 viết lỏng là "designed to prevent … tampering", nhưng §1/§5.2 mô tả chính xác là phát hiện rồi cắt — script theo cách chính xác) | — | — |
| 12 | "Server đưa certificate có chữ ký CA, rồi ký lên lần bắt tay. Máy bạn kiểm như bà Hai, theo danh sách CA mình tin." · on-screen `private key` → chỉ để **ký** lên handshake · kiểm 3 thứ · `trust anchors` | Nhịp 10 | FACT | S1 §1.2, §2, §4.5.1.3; S3 §3.1, §3.2, §6; S4 | verified. "Máy bạn kiểm", không phải "TLS kiểm" — đúng §4.5.1.3. "Danh sách CA mình tin" đúng sắc thái trust anchor theo chính sách từng bên. Ghi nhận đơn giản hoá: thường CA ký certificate là CA trung gian, chuỗi mới dẫn tới CA trong danh sách (S3 §3.2) — on-screen "CA có trong danh sách" là rút gọn chấp nhận được, không nói trong VO. `private key → chỉ để ký` đúng TLS 1.3 (static RSA đã bỏ) | — | — |
| 13 | "TLS không bảo đảm thư tới nơi" · on-screen ⚠ **Không bảo đảm tới nơi** | Nhịp 11 | FACT | S1 §1, §5.2; S6 §3, §3.3.3, §6.1.3 | verified (suy ra, không có câu nguyên văn). **Đánh giá:** chấp nhận được làm FACT. Đây là khẳng định về *điều TLS không hứa*: S1 §1 liệt kê đúng ba tính chất, không có tính chất giao nhận, và giao việc chuyển cho tầng dưới; mô hình kẻ tấn công mà S1 dẫn (S6 §3) cho phép "remove"; sửa thì kết nối bị cắt (§5.2) nên thư sửa cũng không tới; S6 §6.1.3 nói thẳng bảo mật tầng truyền không chống DoS. Không có nguồn nào nói ngược lại. Câu VO không vượt quá suy luận (không nói "làm chậm", không nói cách chặn) | — | Giữ. Trong mô tả/caption nên dẫn S1 §1 + S6 §3 cùng nhau cho ý này |
| 14 | "không lo máy ở hai đầu" · on-screen "hai đầu: ngoài phạm vi TLS" | Nhịp 11 | FACT | S1 §1; S6 §3 | verified ("only visible to the endpoints"; "end-systems … have not themselves been compromised") | — | — |
| 15 | "Cái giá: một lượt đi về khi mở kết nối, không phải mỗi yêu cầu." · on-screen +1 lượt đi về / **kết nối** | Nhịp 11 | FACT | S1 §1.2, §2 Fig. 1; S5 §9.3, §9.7 | verified — chặn đúng ⚠ ds34. Đơn giản hoá chấp nhận: có thể thêm một lượt khi HelloRetryRequest (S1 §2.1) hoặc bớt với 0-RTT (S1 §1.2); con số "1" là handshake đầy đủ thông thường | — | — |
| 16 | "Khác với làng ở chỗ: không ai gửi chìa đi cả. Hai bên góp phần, tính ra một chìa mới riêng cho lần ấy. Dấu chỉ chứng minh đúng là xóm Gốm." | Nhịp 12 | FACT | S1 §1.2, §2, F.1 | Đúng về kỹ thuật, nhưng **không phải điểm khác với làng** — xem **#M2** | **major** | Xem #M2 |
| 17 | Chữ "chỉ" trong "Dấu chỉ chứng minh đúng là xóm Gốm" | Nhịp 12 | FACT | S1 §1.2, §2, F.1 | **Trả lời câu hỏi của scriptwriter:** không quá mạnh về vai trò khoá. Ở TLS 1.3 chế độ certificate, khoá riêng của server chỉ dùng để ký CertificateVerify, không dùng để mã hoá hay chuyển khoá (static RSA đã bỏ). Sắc thái: chữ ký phủ cả handshake, nên nó còn **gắn danh tính với chính lần góp khoá này** (F.1: khoá chung "authenticated by the server's signature over the handshake transcript") — "chỉ chứng minh đúng là xóm Gốm" hơi hẹp nhưng không sai. Vấn đề thật là **nghe nhầm**: "dấu chỉ" trong tiếng Việt là một danh từ ghép (= dấu hiệu) → câu có thể nghe thành "Dấu hiệu chứng minh đúng là xóm Gốm" | minor | Nếu giữ câu này (sau khi sửa #M2): "Con dấu chỉ để chứng minh đúng là xóm Gốm" (chữ "để" tách nghĩa). On-screen "dấu chỉ để chứng minh danh tính" đã ổn |
| 18 | "Thư an toàn không phải vì người mang tốt bụng, mà vì người mang không đọc được, và sửa thì bị lộ ngay." | Câu kết (nhịp 13) | OPINION | S1 §1, §5.2, F.2 | Câu của series, khớp outline hàng 33, đúng kỹ thuật ("lộ ngay": mỗi record kiểm khi nhận). "An toàn" được giới hạn bởi hai lý do nêu ngay sau, và nhịp 11 vừa nói giới hạn — chấp nhận | — | — |
| 19 | "Nhưng rồi… bà Hai đặt một trăm món gốm, mỗi món một lá thư, một chuyến đò." | Teaser (nhịp 14) | ASSUMPTION | — | Khớp outline hàng 33/34. Nhịp 11 đã nói handshake theo kết nối, nên teaser không gợi ý "mỗi lá thư bắt tay lại" (⚠ ds34) | — | — |
| 20 | Header "Số âm tiết (VO): ~329" | Header | — | season-2 §2.4 | **wrong** — lệnh bible §6 chạy nguyên văn ra **348** | **major** | Xem **#M1** |

## Lỗi cần sửa (chi tiết)

### M1 — VO dài 348, vượt trần 330 (major, season-2 §2.4)

Chạy nguyên lệnh bible §6 trong thư mục tập: `awk -F'|' '/^\| [0-9]/{print $4}' script.vi.md | wc -w` → **348**. Header ghi "~329" — sai, và season-2 §2.4 yêu cầu ghi đúng kết quả lệnh. Phải cắt **≥ 18** (≥ 20 nếu thêm "nội dung" ở nhịp 9). Nên nhắm ~325 để có lề.

Số từ từng nhịp (cùng lệnh): 1:12 · 2:28 · 3:26 · 4:38 · **5:43** · 6:16 · 7:15 · 8:22 · 9:20 · 10:25 · 11:28 · **12:34** · 13:24 · 14:17.

Đề xuất cắt (đã đếm bằng `wc -w`), giữ nguyên câu kết (outline), teaser, câu mốc, và mọi FACT bắt buộc:

| Nhịp | Hiện tại → đề xuất | Tiết kiệm |
|---|---|---|
| 12 | Viết lại theo #M2 (vd. 24–28 từ thay cho 34) | −6 … −10 |
| 4 | "Cam bày cách: trước khi làm ăn, mỗi bên gửi một phần, cùng ghép ra một chìa chung khoá tráp thư. Người mang thấy hết, vẫn không ghép được." (31) | −7 |
| 5 | "Xóm Gốm đưa giấy chứng nhận có dấu người bảo chứng bà Hai tin, rồi đóng dấu riêng lên lần trao đổi này. Bà Hai kiểm hai dấu, và tên trên giấy đúng là xóm Gốm." (39) — on-screen vẫn đánh số ①②③ | −4 |
| 2 | "Làng giờ có năm xóm. Bà Hai hỏi giá xóm Gốm, thư qua lái đò, qua trạm xóm Chài." (26) | −2 |
| 3 | "…Có lá vào tay kẻ giả quầy Gốm." (25) | −1 |

Tổng −20 … −24 → **324–328**; thêm "nội dung" ở nhịp 9 → 326–330. Nếu chọn câu nhịp 12 dài 28 từ thì **không** thêm "nội dung" hoặc cắt thêm ở chỗ khác. Sau khi cắt: dồn lại timeline (hiện kết thúc 92s, bible §6 là 70–90s) và đọc thử bằng giọng thật.

### M2 — Nhịp "Khác với làng ở chỗ…" không chỉ ra điểm khác (major, bible §7.5)

Câu hiện tại đối lập với hình "gửi ổ khoá/chìa" — hình đó là phương án A trong notes §4, viết cho truyện **có ổ khoá**. Nhưng truyện ds33 đã bỏ ổ khoá: nhịp 4 nói chính xác "hai bên… mỗi bên góp một phần, ghép ra một chìa chung", visual dặn "không ai mang chìa qua sông"; nhịp 5 cho dấu là để chứng minh danh tính. Vì vậy cả ba ý của nhịp 12 (không ai gửi chìa · hai bên góp phần tính ra chìa · dấu để chứng minh danh tính) **giống hệt làng**. Người xem nghe "Khác với làng…" rồi nhận lại đúng điều làng đã làm → nhịp bắt buộc không làm được việc của nó, và có thể gây rối ("vậy trong làng có ai gửi chìa à?").

Chỗ ẩn dụ thật sự gãy (scriptwriter đã tự ghi trong "Ghi chú cho fact-checker" nhưng không đưa vào VO): trong làng, "phần góp" giống mảnh chìa vật lý đi trong thư, và việc người mang "thấy hết mà không ghép được" là phép màu. Trong hệ thống, mỗi bên **giữ kín một phần ở máy mình**; thứ đi trên đường chỉ là phần công khai tính từ đó; thiếu phần kín thì không tính ra khoá. Nguồn: S1 §2 (key_share là phần "share" của từng bên; "The combination of the ClientHello and the ServerHello determines the shared keys"), F.1 (có "private keys corresponding to key shares" phải xoá sau handshake → mỗi bên có phần riêng không gửi đi; "Secrecy of the session keys").

Gợi ý (scriptwriter chọn và chỉnh; đã đếm từ):
- (a) "Khác với làng ở chỗ: không có phép màu. Người mang thấy hết, nhưng thiếu phần kín mỗi bên giữ riêng, nên không tính ra chìa." (28)
- (b) "Khác với làng ở chỗ: chìa không ghép từ mảnh. Mỗi bên giữ riêng một phần kín; người mang thiếu nó nên không tính ra chìa." (27)

Tránh câu kiểu "không có gì bí mật đi trên đường": với KEM (S1 §2 nhắc qua extension), phần của server là một bí mật **được bọc** bằng khoá công khai tạm của client rồi gửi đi. Hai gợi ý trên đúng cho cả DH lẫn KEM. On-screen nhịp 12 đổi theo, vd. **Khác với làng:** mỗi bên giữ kín một phần · trên đường chỉ có phần công khai. Visual hiện tại (lá thư mở ra không có chìa, chỉ vài nét ký hiệu) hợp với ý mới; thêm hình mỗi bên giữ một mảnh tối trong tay, không đưa ra. Ý "dấu/khoá riêng chỉ để ký" đã có ở on-screen nhịp 10, không cần lặp ở nhịp 12.

## Lỗi minor khác

| # | Vị trí | Vấn đề | Đề xuất |
|---|---|---|---|
| m1 | Nhịp 8 VO | Xem #9: "nắm cả đường mạng" + đặt trước phần xác thực | "Kẻ nghe hết đường mạng vẫn không suy ra được khoá." |
| m2 | Nhịp 9 VO | Xem #10: "nội dung" là tuỳ chọn | Thêm nếu còn chỗ sau M1 |
| m3 | Nhịp 12 VO | Xem #17: "dấu chỉ" dễ nghe thành danh từ ghép | Nếu giữ câu, dùng "Con dấu chỉ để…" |
| m4 | Nhịp 10 on-screen / toàn phần Engineering | Có 9 nhãn kỹ thuật (`handshake`, `key_share`, `confidentiality`, `integrity`, `certificate`, `CA`, `private key`, `trust anchors`, `client/server`); bible §6 cho 2–4 khái niệm liên quan | Bỏ `trust anchors` (giữ chữ "danh sách CA máy bạn tin"); cân nhắc bỏ `key_share` (giữ "mỗi bên gửi một phần") |
| m5 | Header / timeline | Timeline 92s > 90s (bible §6) | Dồn lại sau khi cắt M1, đọc thử bằng giọng thật và bấm giờ |
| m6 | Ghi chú cho fact-checker / sources | Ý "không bảo đảm tới nơi" là suy ra từ nhiều nguồn (#13) | Ghi rõ trong `publish.md`: dẫn S1 §1 + S6 §3 cho ý này; caption giữ ít nhất link S1 (RFC 9846) theo season-2 §2.2 |

## Kiểm từng ⚠ (outline-s2 hàng 33 + "Ghi chú cho người viết")

| ⚠ | Kết quả | Nơi trong script | Nguồn |
|---|---|---|---|
| Không dùng hình "ổ khoá của server khoá thư" (static RSA) | **Đạt.** Truyện không có ổ khoá của bên nhận; chìa do hai bên cùng tạo, không nằm trong thư; khoá riêng server "chỉ để ký" | Nhịp 4, 8, 10 on-screen | S1 §1.2, §2 |
| Hai bên cùng góp phần tạo khoá chung; khoá server chỉ ký handshake | **Đạt** | Nhịp 4, 8, 10 | S1 §2, F.1 |
| Người bảo chứng là người mỗi bên tin (không phải "cả làng tin") | **Đạt** | Nhịp 5 "bà Hai tin", nhịp 10 "danh sách CA mình tin" | S3 §6; S4 |
| TLS phát hiện sửa chứ không ngăn sửa | **Đạt** | Nhịp 9 "phát hiện, cắt kết nối"; câu kết "bị lộ" | S1 §1, §5.2 |
| Không bảo đảm thư tới | **Đạt** (suy ra; chấp nhận — xem #13) | Nhịp 6, 11 | S1 §1, §5.2; S6 §3, §6.1.3 |
| Không bảo vệ dữ liệu ở hai đầu | **Đạt** | Nhịp 11 | S1 §1; S6 §3 |
| Confidentiality ≠ giấu độ dài | **Đạt** ở on-screen ("nội dung"); VO chấp nhận được (m2) | Nhịp 9 | S1 §1, F.3 |
| (⚠ ds34) Bắt tay theo kết nối, không theo từng lá thư | **Đạt** | Nhịp 11 | S1 §2; S5 §9.3, §9.7 |
| Nhịp "Khác với làng ở chỗ…" có nguồn **và** chỉ ra điểm khác | **Không đạt** — có nguồn nhưng không chỉ ra điểm khác | Nhịp 12 | → #M2 |

## Ẩn dụ & tính liên tục
- Quy ước series giữ đúng: "dấu" chỉ dùng cho chữ ký số (dấu CA trên giấy, dấu riêng xóm Gốm trên lần trao đổi); không nhắc MAC/Finished/hash. **"Tráp thư"** thay "hòm thư" đúng season-2 §5 ("không gọi 'hòm thư' — hòm thư là message queue", bible §4) — xác nhận.
- **ds32:** teaser ds32 nhịp 15 ("có kẻ đứng đúng chỗ quầy vừa đóng, xưng là quầy xóm Gốm") → ds33 nhịp 3 nhận đúng hình ảnh đó; ds32 nhịp 12 ("Người gọi phải tự kiểm khi kết nối") được trả lời ở ds33 nhịp 5/10. Liên kết logic đúng với S4 (kiểm certificate chống cả kẻ "controls name resolution"), dù chỉ thể hiện bằng hình — chấp nhận.
- **ds28:** ds28 dạy dấu = chữ ký số, khoá bí mật để ký / khoá công khai để kiểm phải lấy từ nơi tin cậy, "Ký ≠ mã hoá", và "chữ ký số gắn với nội dung". ds33 nhất quán: người bảo chứng chính là "nơi tin cậy" xác nhận mẫu dấu của xóm Gốm; "dấu riêng lên chính lần trao đổi này" chỉ có nghĩa nhờ bài học ds28 (dấu số gắn với nội dung, nên không bóc sang lần khác được); khoá riêng "chỉ để ký" khớp "ký ≠ mã hoá". Không mâu thuẫn. Hình con dấu đỏ theo ds28 — đúng bible §7.7.
- Nhân vật: Cam (đã lớn, khăn đỏ, túi vải chàm), ông Sành (tạp dề đen–đỏ, tay dính đất), bà Hai (khăn đen), người lạ mặt trống — khớp season-2 §4. Một điểm nhấn đỏ ở phần Engineering (nhịp 9) — đúng bible.

## Code
- Không có code trên màn hình. `key_share` là tên extension trong handshake (S1 §2 Fig. 1, §4.3.8), dùng làm nhãn sơ đồ — đúng chính tả. `research/code/` trống, không cần.

## Hook & tiêu đề
- Được nội dung chứng minh: **có**. "Giá đã khác" xảy ra trong truyện (nhịp 3) và được trả lời đúng mức (phát hiện, không ngăn — nhịp 9). Tiêu đề "Thư đi qua nhiều tay" mô tả đúng mô hình kẻ tấn công kiểm soát đường mạng (S1 §1, F.1). Không clickbait.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII; không tên công ty, sản phẩm, domain.
- [x] Checklist ẩn danh — không áp dụng (không có EXPERIENCE).
- [x] Checklist bảo mật (luật 9): chỉ nói TLS bảo vệ gì / không bảo vệ gì và vì sao phải kiểm certificate — thuần giáo dục, phòng thủ. Không mô tả cách chặn/sửa gói tin, cách dựng MITM, cách làm giả certificate, không nêu công cụ. Không CVE. DigiNotar không đưa vào video. Phần phòng thủ rõ: kiểm dấu người bảo chứng, dấu riêng trên lần trao đổi, tên đúng nơi cần tới.
- Kẻ gian là người lạ mặt trống, không gắn vùng miền; không xóm nào là "xóm xấu" (lái đò, trạm xóm Chài chỉ là nơi thư đi qua, bàn tay sửa là "người lạ") — đạt season-2 §4. Lưu ý cho storyboard: visual nhịp 3 "lái đò hé thư liếc đọc" gán hành vi xấu cho một nhân vật làng; nên để bàn tay người lạ, hoặc ghi rõ lái đò là người lạ, để không thành "lái đò xấu".

## Tổng kết
- Blocker: 0 · Major: 2 (M1 độ dài 348 > 330; M2 nhịp "Khác với làng" không chỉ ra điểm khác) · Minor: 6 (m1–m6)
- **Verdict: failed.** Sửa M1 + M2, chạy lại lệnh đếm, ghi đúng kết quả vào header, rồi gửi re-check. Không có lỗi sự thật kỹ thuật nào trong các FACT; mọi nguồn A đã mở lại và khớp nguyên văn.

## Re-check (v2) — 2026-11-01

- **Script đã kiểm:** script.vi.md (v2) · fact-checker tự chạy nguyên lệnh bible §6 → **325** (khớp header và từng nhịp: 1:12 · 2:26 · 3:24 · 4:30 · 5:39 · 6:16 · 7:15 · 8:22 · 9:22 · 10:25 · 11:28 · 12:25 · 13:24 · 14:17) · timeline kết thúc **88s**.
- Nguồn dùng lại bản đã tải ở vòng 1 (S1 RFC 9846 §2, F.1). Không thêm khẳng định FACT mới.

| Lỗi vòng 1 | Trạng thái | Ghi chú |
|---|---|---|
| M1 độ dài 348 > 330 (major) | resolved | 325 ≤ 330 theo đúng lệnh; header ghi kết quả lệnh và số từng nhịp (season-2 §2.4). Các câu cắt không bỏ FACT bắt buộc nào; câu mốc, câu kết, teaser giữ nguyên. Nhịp 4 bỏ "cùng" (31 → 30) vẫn rõ nghĩa vì on-screen "Hai bên cùng góp". |
| M2 nhịp "Khác với làng" không chỉ ra điểm khác (major) | resolved | VO "chìa không ghép từ mảnh. Mỗi bên giữ kín một phần; người mang thiếu nó, không tính ra chìa." chỉ đúng chỗ ẩn dụ gãy so với nhịp 4 (mảnh chìa vật lý / phép màu ↔ phần kín không rời máy). Nguồn S1 §2 ("The combination of the ClientHello and the ServerHello determines the shared keys"), F.1 ("private keys corresponding to key shares"; "Secrecy of the session keys"). **On-screen "trên đường chỉ có phần công khai" — kiểm với KEM:** với DH, thứ đi trên đường là giá trị công khai của từng bên. Với KEM (S1 §2: "Other extensions define the use of key-encapsulation mechanisms"), client gửi khoá đóng gói công khai, server gửi bản bọc (ciphertext) — bí mật của server có đi trên đường nhưng **chỉ ở dạng bọc**, là dữ liệu công khai mà chỉ người giữ khoá kín của client mở được. "Phần công khai" vì vậy vẫn đúng (không hàm ý "không có bí mật nào được gửi ở bất kỳ dạng nào"); VO "người mang thiếu nó" đúng cho cả hai. Chấp nhận. Visual (thư mở ra chỉ có ký hiệu, mỗi bên nắm mảnh tối) khớp. |
| m1 nhịp 8 "nắm cả" | resolved | "Kẻ nghe hết đường mạng vẫn không suy ra được khoá." — đúng S1 F.1, không còn gợi ý góp khoá tự chống được kẻ chủ động. |
| m2 "nội dung" nhịp 9 | resolved | Đã thêm vào VO, khớp S1 §1 ("does not hide the length"). |
| m3 "dấu chỉ" nhịp 12 | resolved | Câu đã bỏ; ý "khoá riêng chỉ để ký" còn ở on-screen nhịp 10 ("khoá riêng của server → chỉ để **ký** lên handshake") — đúng S1 §1.2, §2. |
| m4 quá tải nhãn | resolved | Bỏ `trust anchors`, `key_share`; `private key` → "khoá riêng của server". Còn TLS + handshake, confidentiality, integrity, certificate/CA — trong khung bible §6. |
| m5 timeline 92s | resolved | 88s. Vẫn cần đọc thử bằng giọng thật và bấm giờ ở production. |
| m6 dẫn nguồn cho "không bảo đảm tới nơi" | resolved | Mục "Ghi chú cho publish": S1 §1 + S6 §3; caption giữ link RFC 9846 (season-2 §2.2). |
| Ghi chú storyboard: hành vi xấu nhịp 3 | resolved | Mọi hành vi xấu (đọc trộm, sửa, nhận thay) là của người lạ mặt trống; nhịp 2 ghi lái đò, trạm xóm Chài là người tốt; nhịp 6, 11 "góc bến" (không gắn với trạm xóm Chài); nhịp 8 biểu tượng giữa đường là người lạ. Đạt season-2 §4 ("không làng nào là 'làng xấu'"). |

### Lỗi mới
- Không có. Các FACT nhịp 7–11 không đổi nội dung kỹ thuật so với v1 (đã verified). Bảo mật vẫn thuần giáo dục/phòng thủ; không PII.

**Verdict:** **passed** — 0 blocker · 0 major · 0 minor mới.


## Re-check (v3, concept xóm) — 2026-11-04

**Reviewer:** `factcheck_ds32`, độc lập với người dựng. **Verdict: passed** — 0 blocker, 0 major; một ghi chú minor về số mục nguồn cũ, không ảnh hưởng VO/on-screen. Không sửa script.

### Phạm vi và bằng chứng

Đọc lại toàn bộ VO, on-screen, visual, ghi chú v3 cùng bible, season-2 và outline-s2 hiện hành. Tự mở nguồn chính thức để kiểm lại nội dung, đặc biệt kiểm số hiệu RFC trước khi dựa vào hồ sơ cũ. Không có code trên màn hình, không có demo cần chạy.

Lệnh bible §6 đã tự chạy:

```sh
awk -F'|' '/^\| [0-9]/{print $4}' episodes/2026-033-ds33-thu-di-qua-nhieu-tay/script.vi.md | wc -w
```

**Kết quả: 318**, khớp header, dưới trần330; chưa gồm outro. Thời gian thật lấy từ TTS khi sản xuất.

### Xác minh nguồn và các FACT

- **S1 hợp lệ:** [RFC9846 chính thức](https://www.rfc-editor.org/rfc/rfc9846.txt) ghi TLS1.3, July2026 và thay RFC8446; [trang trạng thái RFC8446](https://www.rfc-editor.org/info/rfc8446) cũng dẫn sang9846. Không có blocker do số hiệu nguồn.
- S1 §1, §2, §5.2, F.1/F.2/F.3 hỗ trợ nhịp7–9/12: góp khoá, kín nội dung, phát hiện sửa và kết thúc kết nối; phần kín không chuyển qua người mang. Đọc CertificateVerify và tính riêng biệt của khoá phiên. Phần truyện không mang chìa qua sông; phần kỹ thuật không dùng khoá certificate để mã hoá thư.
- S1 §2 Figure1 hỗ trợ full handshake thông thường; §2.1/§2.3 có ngoại lệ HRR/0-RTT. “+1 lượt/kết nối” tiếp tục được chấp nhận trong tình huống bắt tay đầy đủ bằng certificate đang minh hoạ, không khẳng định cho mọi chế độ.
- [RFC5280 §3.1/§3.2/§6](https://www.rfc-editor.org/rfc/rfc5280.txt) (S3): CA ký certificate, chuỗi dẫn về trust anchor theo chính sách bên kiểm. [RFC9110 §4.3.4](https://www.rfc-editor.org/rfc/rfc9110.txt) (S4): kiểm đúng danh tính đích. Nhịp5/10 kiểm dấu người bảo chứng, chữ ký lần bắt tay và tên đúng là đơn giản hoá phù hợp; không nói mọi người buộc tin cùng một CA.
- [RFC9112 §9.3/§9.7](https://www.rfc-editor.org/rfc/rfc9112.txt) (S5): nhiều request trên cùng kết nối, handshake trước request đầu. Đạt sắc thái bắt tay theo kết nối, không theo từng thư.
- [RFC3552 §3](https://www.rfc-editor.org/rfc/rfc3552.txt) (S6) cho mô hình đầu cuối chưa bị chiếm và đối phương có thể loại bỏ gói. Kết hợp giới hạn S1 §1, ý không bảo đảm chuyển tới/không lo máy hai đầu là **suy luận giới hạn bảo vệ**, không phải bảo đảm chống DoS; giữ cách dẫn đôi S1+S6 trong mô tả.

### Kiểm concept, ẩn dụ và từng ⚠

| Mục | Kết quả |
|---|---|
| Concept xóm / nhân vật | Nhịp2 “Làng giờ có năm xóm”, xóm Gốm/Chài và ông Sành khớp season-2. Không dân số, thị trấn hay vùng Đình Sinh trong nội dung lên video. Cam bày cách làm ăn, không tuyên bố thay cụ Bá quyết việc chung. |
| Nối ds32 | Kẻ giả quầy ở nhịp3/5 là đáp án cho teaser ds32; không biến lái đò/người xóm Chài thành kẻ gian. |
| Góp phần tạo khoá, không static RSA | Đạt: chìa hiện ở hai đầu, không nằm trong thư; khoá certificate server dùng ký lần bắt tay. |
| CA mỗi bên tin + ba phép kiểm | Đạt: không chỉ kiểm bản chép certificate, còn ký lần trao đổi và đúng tên đích. |
| Phát hiện sửa, không ngăn sửa | Đạt: nhịp9 nói phát hiện/cắt kết nối; câu kết nói bị lộ. |
| Bí mật nội dung, không tuyên bố giấu mọi metadata | Đạt: nhịp9 đã dùng từ “nội dung”. |
| Không hứa thư tới / không bảo vệ máy hai đầu | Đạt, giới hạn được nói thẳng ở nhịp11; không được vẽ người lạ không thể giữ tráp lại. |
| Bắt tay theo kết nối | Đạt: nhịp11 nói rõ không theo mỗi yêu cầu; teaser một trăm chuyến là chuyện hỏi giá, không phải một trăm handshake. |
| “Khác với làng” | Đạt: nhịp12 nêu phần kín giữ ở mỗi đầu, đối lập mảnh chìa vật lý. Không cần thêm thuật ngữ DH/KEM trên video. |
| Hook, opinion, PII/bảo mật | Hook được nhịp3 chứng minh; câu kết có nhãn OPINION. Hư cấu có nhãn ASSUMPTION. Không PII, exploit, payload, CVE hay cách dựng tấn công; nội dung giáo dục/phòng thủ. |

### Minor và yêu cầu cho production

- **N1 — số mục nguồn:** hồ sơ cũ gán phần “Major Differences from TLS1.2” và 0-RTT cho S1 §1.2. Trong RFC9846 tự mở hôm nay, §1.2 là “Relationship to RFC8446”; phần soTLS1.2 ở **§1.3**, 0-RTT ở **§2.3**. Nội dung căn cứ vẫn tồn tại; không thay FACT. Khi ghi nguồn/caption dùng mục đúng, không sao lại số mục cũ.
- Dựng handshake đang mô tả như **full handshake TLS1.3 dùng certificate**. Không thêm chữ “luôn đúng1RTT” hay “mọi TLS đều dùng CA”. Có thể ghi ngữ cảnh này trong mô tả dài mà không đổi lời đọc.
- Chìa không xuất hiện trong các lá thư trao đổi; chìa phiên và con dấu phải khác hình. Giấy có dấu CA và tập thư có dấu server là hai đối tượng khác nhau; không biến CertificateVerify thành đóng thêm dấu lên certificate.
- Các hành vi xấu là người lạ mặt trống; lái đò và trạm xóm Chài chỉ vận chuyển. Giữ câu disclaimer hư cấu và TTS, giữ ít nhất URL S1 trong caption. Từ chuyên môn cần kiểm giọng thật ở QA.

**Gate:** `fact_check: passed`; `qa: pending`. Cho phép sang TTS/storyboard/production. Chưa xác nhận thời lượng bản đọc hoặc chất lượng hình/âm thanh; không chuyển publish-ready.
