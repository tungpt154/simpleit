# Notes — 2026-050-ds50-so-ra-vao-bi-sua

> Researcher, 2026-11-01. Nguồn: `sources.md` (S1–S14, E1). Mọi nguồn đã được tải nguyên văn và đọc. Không viết script ở đây. Nội dung bảo mật chỉ ở mức phòng thủ: không mô tả cách xoá/sửa log.

## 1. Tóm tắt dễ hiểu

- **Audit log là gì.** Là sổ ghi các việc liên quan đến an ninh: việc gì, lúc nào, ở đâu, từ đâu, kết quả, và **ai** làm [S4 AU-3]. Nó là một loại log (sổ trực ds29), nhưng dùng để quy trách nhiệm và điều tra, nên cần được bảo vệ chặt hơn.
- **Vì sao phải chống sửa.** Log cất không cẩn thận có thể bị sửa hay xoá, khiến việc xấu không ai thấy và kẻ gian che được dấu vết. NIST nêu ví dụ: nhiều rootkit được làm ra để sửa log, xoá dấu vết của chính nó [S1 §2.3.2]. Log của một máy đã bị chiếm thì phải dè chừng, nên xem cả log ở nơi khác [S1 §2.1.4]. ATT&CK cũng ghi kẻ gian "xoá hoặc sửa" log để lẩn vào hoạt động bình thường [S14] (hạng B, chỉ bổ trợ).
- **Lớp 1. Chỉ ghi thêm, không xoá, không đổi tên.** Người dùng chỉ được đụng tới log khi cần để ghi; nếu vậy thì chỉ được **ghi thêm**, nếu được thì không cho đọc, và không được đổi tên hay xoá file log [S1 §5.1.3]. Người có đặc quyền nên chỉ được đọc, để không xoá được bản ghi nhằm che giấu [S4 AU-9(6)].
- **Lớp 2. Cất nơi khác, người bị ghi không quản.** Lưu bản ghi ở một hệ thống khác về vật lý với hệ thống đang bị ghi, để chiếm được hệ thống đó cũng không chiếm được log [S4 AU-9(2)]. NIST SP 800-92 nói khi có sự cố, log trên máy có thể bị sửa, nhưng kẻ gian "thường" không chạm tới log ở hạ tầng log; so hai bản sẽ thấy chỗ bị sửa [S1 §5.1.2]. Người có đặc quyền mà **chính họ cũng bị ghi** có thể làm log kém tin cậy (tắt ghi, sửa bản ghi), nên quyền quản log phải tách riêng cho ít người [S4 AU-9(4)]. Tách nhiệm vụ: người quản quyền truy cập không quản luôn phần audit [S4 AC-5]; để người khác xem log của một quản trị viên thì người đó mới phải chịu trách nhiệm [S1 §4.1].
- **Lớp 3. Móc nối bằng mã tóm tắt (hash chain).** Mã tóm tắt (hash) là một chuỗi ngắn tính từ dữ liệu; đổi dữ liệu dù chỉ một chút thì gần như chắc chắn ra mã khác [S9]. Mỗi mục log mang một phần tử của chuỗi, tính từ mã của mục trước và nội dung mục này, nên mã cuối "bảo chứng" cho mọi mục trước nó; chỉ cần xác thực **một** mã là kiểm được cả sổ [S5 §3]. Sửa một mục cũ thì mã không khớp nữa [E1 kịch bản 1, 1b]. Ở mức file, NIST gọi là "kiểm tính toàn vẹn": tính mã của file, cất mã ở chỗ an toàn; file bị sửa thì mã tính lại không khớp mã gốc [S1 §3.2].
- **Điểm yếu: người giữ cả cuốn sổ tính lại được hết.** Hàm băm không có khoá, ai có dữ liệu cũng tính được [S9]. Vì vậy kẻ giữ cả cuốn sổ có thể sửa một trang rồi tính lại mọi mã phía sau; tự kiểm bên trong sổ vẫn "đúng" [E1 kịch bản 2]. Bài báo gọi đây là bên giữ log "dựng lại lịch sử": quay lui log, tạo một nhánh mới, bỏ nhánh cũ [S6 §2]. Nếu không có cơ chế thêm, bên giữ log có thể đưa ra các bản chụp nói khác nhau về quá khứ [S6 §1]. NIST cũng dặn: mã gốc phải được bảo vệ khỏi bị sửa, bằng mã hoá, phương tiện chỉ đọc hoặc cách tương đương [S1 §3.2].
- **Cách vá: mốc ở bên ngoài.** Mã mới nhất (commitment) được gửi cho bên khác giữ: khách hàng của log phải gửi ngay mã nhận được cho các auditor, nếu không họ có thể thông đồng với bên giữ log để sửa lại [S6 §2.2]; hoặc bên giữ log công bố mã công khai để mọi người cùng có một mã [S6 §2.2]. Schneier & Kelsey cũng dựa vào một máy tin cậy T giữ bí mật ban đầu: lần sau U liên lạc với T thì T sẽ thấy có mục bị xoá [S5 §3]. Certificate Transparency là ví dụ quy mô Internet: log chỉ ghi thêm, ai cũng giám sát được; root hash không khớp với bản sao của người khác là bằng chứng log đã vi phạm tính chỉ-ghi-thêm [S7 §1, §11.3]. Demo: sửa rồi tính lại toàn chuỗi, nhưng mã mới nhất lệch với mã người ngoài giữ, nên lộ [E1 kịch bản 2]; cắt đuôi sổ cũng lộ [E1 kịch bản 4]. Người ngoài chỉ cần giữ **một mã ngắn** (SHA-256: 256 bit) chứ không phải cả sổ [S5 §3, S9, S12].
- **Phát hiện, không ngăn.** Schneier & Kelsey nói thẳng: "This is not a system to prevent all possible manipulations of the audit log; this is a system to detect such manipulations after the fact" [S5 §1]; mật mã không ngăn được việc xoá, muốn ngăn phải dùng phần cứng ghi một lần (WORM, giấy in) [S5 §1; S4 AU-9(1)]. Crosby & Wallach: chống sửa (tamper-resistance) "might be impossible", còn phát hiện sửa (tamper-detection) thì phải bảo đảm; với dữ liệu nằm trong tay bên giữ log không trung thực thì "impractical to prevent the destruction or alteration" [S6 §1, §2]. CT cũng nói log "do not themselves prevent misissuance", chỉ giúp phát hiện [S7 §1].
- **Phải có người kiểm.** "Tamper-evidence requires auditing. If the log is never examined, then tampering cannot be detected." [S6 §1]; "Audit logs are useless unless someone reads them." [S5 §5]. CloudTrail ghi rõ: bật tính năng chỉ tạo file digest, **không** tự kiểm [S10].

## 2. Khẳng định dự kiến trong brief: kết quả

| # | Khẳng định (brief) | Kết quả | Nguồn | Ghi chú |
|---|---|---|---|---|
| 1 | Log cần được bảo vệ khỏi sửa đổi trái phép và lưu tách khỏi hệ thống sinh log (NIST SP 800-92) | **verified** (có sắc thái) | S1 §2.3.2, §2.4, §3.2, §5.1.2, §5.1.3; S4 AU-9, AU-9(2) | SP 800-92 (2006, final [S2]) là hướng dẫn ("should"), và khuyên giữ log **ở cả hai nơi**: trên máy và ở hạ tầng log [S1 §5.1.2]. Yêu cầu "lưu ở hệ thống khác về vật lý" được phát biểu rõ nhất ở SP 800-53 AU-9(2) [S4]. Rev.1 chỉ là bản nháp (2023) [S3]: không dẫn. |
| 2 | Separation of duties: người bị giám sát không quản lý log của chính mình | **verified** | S4 AU-9(4), AC-5; S1 §4.1 | SP 800-92 chỉ nói "might want to consider separation of duties" [S1 §4.1] (mức nhẹ). Câu mạnh hơn là SP 800-53 AU-9(4) [S4]: người có đặc quyền mà cũng bị audit có thể "inhibiting audit activities or modifying audit records". Nên dẫn S4 cho câu kết "Sổ ghi việc của ai thì người đó không được giữ". |
| 3 | Hash chain: mỗi mục chứa hash mục trước → sửa một mục làm lệch các hash sau (Schneier & Kelsey 1999) | **verified**, cần chỉnh cách nói | S5 §3; S9; E1 | (a) Sửa một trang: lệch xuất hiện **ngay ở trang đó** (nếu trang lưu mã của mình) hoặc ở **trang kế** (mã-trước không khớp). Muốn giấu thì phải tính lại **mọi** mã phía sau [E1 1, 1b, 2]. Câu "lệch các hash sau" đúng theo nghĩa đó. (b) S&K **không** phát minh hash chain: họ dẫn [HS91, SK97a]; cách của họ còn có khoá xác thực đổi sau mỗi mục và máy tin cậy T [S5 §3]. Xem §5. |
| 4 | Kẻ nắm toàn bộ log có thể tính lại toàn chuỗi; cần neo bên ngoài (Crosby & Wallach 2009; RFC 9162) | **verified** (có sắc thái) | S6 §1, §2, §2.2; S7 §1, §11.3; S9; E1; S5 §3 | Ý "tính lại toàn chuỗi" không được câu nào trong nguồn nói nguyên chữ; nó suy ra từ: hàm băm không có khoá [S9], bên giữ log có thể "rolling back the log, creating a new fork" [S6 §2], và demo [E1 2]. RFC 9162 dùng **Merkle tree**, không phải chuỗi thẳng; cách phát hiện bằng so mã giữa nhiều bên ("gossip") thì RFC "not defined here", và RFC nói phải coi mỗi log là "trusted third party" [S7 §1, §11.3]. RFC 9162 là **Experimental**, thay RFC 6962 [S7, S8]. RFC không dùng từ "witness". |
| 5 | Tamper-evident ≠ tamper-proof | **verified** | S5 §1; S6 §1, §2; S7 §1; S4 AU-9(1) | Nói chính xác: hash chain + mốc ngoài chỉ **phát hiện**; ngăn xoá/sửa cần phần cứng ghi một lần [S5 §1; S4 AU-9(1)] hoặc quyền truy cập [S1 §5.1.3]. |

Không có khẳng định nào trong brief bị **unsupported**. Có ba chỗ ghi nguồn chưa đúng (S&K "phát minh", RFC 9162 = "witness", SP 800-92 = nguồn chính cho separation of duties): xem §5.

## 3. Ánh xạ làng → kỹ thuật (đối chiếu outline hàng 50)

| Trong làng (outline) | Kỹ thuật | Khớp? | Nguồn |
|---|---|---|---|
| Sổ trực để ngay trong kho; ai vào kho cũng sửa được trang của mình | log nằm trên chính hệ thống bị ghi, người bị ghi có quyền sửa | khớp | S1 §2.3.2, §5.1.2; S4 AU-9(4) |
| Sổ ra vào chỉ ghi thêm | append-only privileges, không đổi tên/xoá | khớp | S1 §5.1.3 |
| Cất nơi người vào kho không chạm tới | lưu ở hệ thống/thành phần khác về vật lý; quyền quản log tách riêng | khớp | S4 AU-9(2), AU-9(4) |
| "Sổ ghi việc của ai thì người đó không được giữ" | separation of duties | khớp | S4 AU-9(4), AC-5; S1 §4.1 |
| Mỗi trang mới ghi mã tóm tắt của trang trước; sửa trang cũ là lệch mã | hash chain | khớp (sắc thái §2 #3) | S5 §3; S9; E1 |
| Mã trang mới nhất gửi cho người ngoài giữ | commitment gửi cho auditor/công bố; máy tin cậy T | khớp | S6 §2.2; S5 §3; S7 §11.3 |
| Không gửi thì kẻ giữ cả cuốn có thể chép lại hết các trang sau | logger không trung thực dựng lại lịch sử (fork/rollback) | khớp | S6 §1, §2; E1 2 |
| ⚠ Phát hiện được sửa, không ngăn được sửa | tamper-evident, không phải tamper-proof | khớp | S5 §1; S6 §1 |

Cần làm rõ trong truyện: **ai ghi** vào sổ khi sổ cất "nơi người vào kho không chạm tới"? Có hai cách đều có nguồn: (a) người canh (bên thứ ba) ghi thay; (b) người vào kho chỉ được **viết thêm một dòng** qua một khe/ô, không lật lại được trang cũ (append-only, không đọc, không xoá) [S1 §5.1.3]. Đừng để hình ảnh người vào kho cầm cả cuốn sổ trong tay.

## 4. Nhịp "Khác với làng ở chỗ…": các phương án có nguồn

- **K1 (khuyến nghị): Người ngoài chỉ giữ một mã ngắn, không giữ cả cuốn sổ.** "Khác với làng ở chỗ: người ngoài không cần chép cả cuốn sổ (như bản sao ở làng bên, ds30), chỉ giữ một mã ngắn, vậy mà vẫn kiểm được mọi trang trước đó." Nguồn: S5 §3 ("remotely verify all previous log entries by authenticating a single hash value"), S9 (SHA-256 = 256 bit), S12 (TSA chỉ đóng dấu thời gian lên "a hash representation of the datum"). Ưu điểm: chữa luôn hiểu lầm "phải gửi cả sổ cho người ngoài".
- **K2: Máy tính tính lại cả nghìn trang trong chớp mắt, và ai cũng tính được.** "Khác với làng ở chỗ: chép lại hết các trang thì làng mất cả đêm, máy tính làm trong chớp mắt; mã tóm tắt không cần chìa, ai có sổ cũng tính được. Vì thế mốc ở ngoài là bắt buộc, không phải thêm cho chắc." Nguồn: S9 (hàm băm không khoá; dùng với chữ ký hoặc MAC thì mới thành kiểm chứng), E1 kịch bản 2, S6 §2. ⚠ Không đưa con số tốc độ (không có benchmark có nguồn).
- **K3: Hệ thống thật thường đóng thêm dấu lên mã.** "Khác với làng ở chỗ: hệ thống thật thường đóng thêm **dấu** (chữ ký số) lên mã tóm tắt, để ai cũng kiểm được mà không ai làm giả được." Nguồn: S4 AU-9(3) ("signed hash functions using asymmetric cryptography"), S10 (CloudTrail ký từng file digest, file digest chứa `previousDigestHashValue`), S13. Lưu ý quy ước: "dấu" = chữ ký, "mã tóm tắt" = hash; đừng gộp hai thứ làm một.

Chọn **một** (bible: một câu, 3–5 giây). K1 dễ hiểu nhất và nối được ds30; K2 nhấn đúng ⚠ "cần mốc ngoài".

## 5. Đề xuất sửa brief / outline

1. **[major] Brief khẳng định 3 / outline cột nguồn: "(Schneier & Kelsey 1999)" cho hash chain.** S&K **dùng** hash chain và dẫn tác giả trước [HS91, SK97a] [S5 §3]; cách của họ còn có khoá đổi sau mỗi mục và máy tin cậy T. Được nói "theo Schneier & Kelsey (1999), mỗi mục mang một mắt xích của chuỗi băm…"; **không** nói họ nghĩ ra chuỗi băm hay "cách của S&K chỉ là hash chain".
2. **[major] Brief khẳng định 4: gắn RFC 9162 với "witness".** RFC 9162 không có từ "witness", dùng Merkle tree, và để phần so mã giữa nhiều bên ("gossip") ngoài phạm vi [S7 §11.3]. Đề xuất: dẫn **Crosby & Wallach §2.2** [S6] cho "gửi mã mới nhất cho auditor"; RFC 9162 chỉ dẫn cho ý "log chỉ ghi thêm, công khai cho người khác giám sát; root hash không khớp với bản sao là bằng chứng sai" [S7 §1, §11.3]. Có dẫn CT thì ghi "RFC 9162 (Experimental, thay RFC 6962)".
3. **[minor] Brief khẳng định 2: nguồn.** SP 800-92 chỉ nói "might want to consider" [S1 §4.1]. Ý "người bị giám sát không quản log của mình" nên gắn **NIST SP 800-53 Rev.5 AU-9(4) + AC-5** [S4]. Đề xuất thêm S4 vào cột nguồn outline hàng 50.
4. **[minor] Brief khẳng định 1: "lưu tách khỏi hệ thống sinh log".** SP 800-92 khuyên giữ ở **cả** máy lẫn hạ tầng log, rồi so hai bản [S1 §5.1.2]; không nói "chỉ" lưu ở nơi khác. Cách nói an toàn: "luôn có một bản cất ở nơi người bị ghi không chạm tới" [S4 AU-9(2)].
5. **[minor] Không trích câu SP 800-92 "A message digest is a digital signature…"** [S1 §3.2]. Câu đó gộp hash với chữ ký, trái quy ước mùa 2 (mã tóm tắt ≠ dấu) và trái FIPS 180-4, nơi hash là thứ *dùng cùng* chữ ký hoặc MAC [S9]. Cũng không lặp lại "MD5 và SHA-1 phổ biến nhất" (thông tin 2006; chính chú thích 25 của S1 đã khuyên chuyển sang SHA-256).
6. **[minor] Mở đầu: "Sổ trực (ds29)" và tiêu đề "Sổ ra vào".** ds29 dùng sổ trực = logs nói chung (sự kiện + thời điểm). Audit log là một loại hẹp hơn: **ai** làm gì, lúc nào, kết quả ra sao [S4 AU-3]. Đề xuất: "Sổ ra vào kho, một cuốn sổ trực ghi ai vào, lấy gì, lúc nào…", để người xem thấy đây là loại sổ trực đặc biệt, không phải một ẩn dụ mới cho logs.
7. **[minor] Ý chính: "với điều kiện mã mới nhất được giữ ở nơi khác".** Đúng, nhưng còn thiếu hai điều kiện để khỏi dạy sai: (a) phải có người **thực sự so** mã [S6 §1; S5 §5; S10]; (b) chỉ che được các trang **trước lần gửi mã gần nhất** [E1 3; S5 §1]. VO không cần nói hết, nhưng đừng nói kiểu "đã gửi mã đi là sổ an toàn tuyệt đối".

## 6. Kiểm các ⚠ của tập 50 (outline-s2 "Ghi chú cho người viết": "tamper-evident ≠ tamper-proof; cần mốc ngoài")

- ⚠ **tamper-evident ≠ tamper-proof** → **đúng**, có nguồn A trực tiếp [S5 §1; S6 §1, §2]. Hình vẽ: kẻ gian *vẫn sửa được* trang sổ; cái thay đổi là việc sửa **bị lộ** khi so mã. Không vẽ sổ "không sửa được" hay khoá sổ lại, trừ khi tách bạch đó là lớp 1 (quyền: chỉ ghi thêm) hoặc phần cứng ghi một lần [S4 AU-9(1)].
- ⚠ **cần mốc ngoài** → **đúng** [S6 §2.2; S5 §3; E1 2]. Không có mốc ngoài, chuỗi chỉ bắt được người sửa vụng (sửa mà không tính lại) [E1 1, 1b].
- Ghi chú outline hàng 50 "(nếu không, kẻ giữ cả cuốn sổ có thể chép lại hết các trang sau)" → **đúng** [E1 2; S6 §2]. Nên nói "**tính lại** mã của mọi trang sau" (chép lại = viết lại mã), cho khớp ý kỹ thuật.
- Trọng tâm "khác tập 41" → giữ: ds41 nói *trạng thái suy ra từ sự kiện*; ds50 nói *chống sửa + tách người làm khỏi người ghi*. Không giảng lại event sourcing.

## 7. Ví dụ thực tế (cho mở đầu / hình nhắc)

- **Rootkit sửa log để xoá dấu vết** (NIST SP 800-92 §2.3.2 [S1]): "many rootkits are specifically designed to alter logs to remove any evidence of the rootkits' installation or execution." Dùng được nguyên ý: "Nhiều phần mềm độc hại được làm ra để sửa chính cuốn sổ ghi lại nó." Không nêu tên công cụ, không mô tả cách làm.
- **Cliff Stoll gắn máy in vào máy tính để ghi log ra giấy**, kẻ xâm nhập không sửa được (S&K chú thích 1, dẫn *The Cuckoo's Egg* [S5]). Hợp với làng: sổ ghi ra giấy ở nơi khác. ⚠ Chỉ có nguồn thứ cấp là S5 dẫn lại; nếu đưa lên video thì nói đúng như S5: "gắn máy in vào máy tính trên mạng để làm việc này", không thêm chi tiết.
- **AWS CloudTrail log file integrity validation** [S10]: mỗi giờ tạo một file digest chứa mã SHA-256 của các file log, có trường `previousDigestHashValue` (mã của file digest trước) và được AWS ký bằng khoá riêng. Đây là hash chain + dấu trong một hệ thống thật, và khoá ký nằm ngoài tay chủ tài khoản. Tài liệu cũng ghi bật tính năng **không** đồng nghĩa với đã kiểm. (Nhắc tên sản phẩm chỉ như ví dụ, không đánh giá; brief chỉ loại trừ SIEM.)
- **systemd-journald Forward Secure Sealing** [S11]: khoá niêm phong ở lại máy, khoá kiểm "should be stored externally". Cùng tinh thần "người kiểm giữ thứ nằm ngoài tay người bị ghi".
- **Certificate Transparency** [S7]: log công khai chỉ ghi thêm về chứng chỉ TLS; ai cũng giám sát được; nối ds33 (giấy chứng nhận có dấu người bảo chứng). Chỉ nên dùng làm hình nhắc, vì CT dùng Merkle tree.

## 8. Hiểu lầm phổ biến & sắc thái (để không đơn giản hoá sai)

1. **"Có hash chain thì log không sửa được."** Sai. Vẫn sửa được; chỉ là sửa thì lộ, và chỉ lộ nếu có mốc ngoài và có người so [S5 §1; S6 §1].
2. **"Hash chain tự nó đã đủ."** Sai với kẻ giữ cả sổ: hàm băm không có khoá, kẻ đó tính lại được hết [S9; E1 2; S6 §2]. Cần mốc ngoài, hoặc khoá/chữ ký mà kẻ đó không có [S5 §3; S4 AU-9(3); S10].
3. **"Mốc ngoài che được mọi trang."** Chỉ che các trang **trước** lần gửi mã gần nhất; trang ghi sau đó vẫn sửa được mà không lộ [E1 3]. Vì thế CloudTrail tạo digest mỗi giờ [S10]; S&K gọi đây là "knob": gửi thường xuyên hơn thì an toàn hơn nhưng phải online nhiều hơn [S5 §1].
4. **"Log chống sửa thì ghi đúng sự thật."** Sai. Sau khi kẻ gian chiếm máy ghi log, nó ghi gì cũng được; chuỗi chỉ bảo vệ những gì ghi **trước** đó [S5 §1, §6].
5. **"Xoá cả cuốn sổ thì không ai biết."** Xoá thì không ngăn được bằng mật mã, nhưng **phát hiện** được nếu bên ngoài biết sổ phải có tới đâu [S5 §1, §3; E1 4]. Ngăn hẳn thì cần phần cứng ghi một lần [S4 AU-9(1); S5 §1].
6. **"Mã tóm tắt = chữ ký."** Sai (quy ước mùa 2, ds49 checksum ≠ signature). Hash không có khoá; chữ ký thì có khoá riêng [S9; S4 AU-9(3)]. Đừng lặp cách nói của SP 800-92 §3.2.
7. **"Separation of duties = không ai trong nhóm được xem log."** Không phải. Ý là người bị ghi (nhất là người có đặc quyền) không được **quản** log của chính mình; xem/phân tích do người khác làm [S4 AU-9(4), AC-5; S1 §4.1]. Người dùng vẫn có thể có quyền **ghi thêm** [S1 §5.1.3].
8. **"Tách nơi lưu là đủ."** Kẻ gian vẫn có thể nhắm vào chính hạ tầng log; NIST dặn phải bảo vệ hạ tầng log và tiến trình sinh log [S1 §2.4, §5.1.3]. Đây cũng là mầm cho ds51 (vào được trong rồi thì sao).
9. **Ngoài phạm vi (brief):** blockchain, SIEM, cách xoá log từng bước. Đừng nói "đây là blockchain" dù có móc nối hash; CT/Merkle tree chỉ nhắc nếu thật cần.

## 9. Code

`research/code/hash_chain_demo.py` (E1), Python 3.9.6, chỉ thư viện chuẩn, output tất định trong `output.txt`, môi trường trong `README.md`. Nếu đưa mã lên màn hình: dùng 8 ký tự đầu từ `output.txt` (vd. `c351df0e` → `f16b2c71`) và ghi "rút gọn". Code chỉ minh hoạ phòng thủ (dựng và kiểm sổ), không nhắm hệ thống thật.

## Không tìm được nguồn (phải bỏ khỏi script)

- "Schneier & Kelsey **phát minh** hash chain": không có nguồn; bài báo dẫn người trước [S5 §3].
- "RFC 9162 định nghĩa **witness**": không có; RFC không dùng từ này, phần gossip "not defined here" [S7].
- Mọi **con số** (bao nhiêu vụ tấn công có sửa log, tốc độ tính hash…): không có nguồn A/B đã kiểm → không đưa.
- Chi tiết thêm về vụ Cliff Stoll ngoài câu trong S5 (năm, nơi, cách in): chưa mở nguồn gốc (sách) → không đưa.
