# Fact-check — 2026-031-ds31-thu-gui-lang-khong-biet-duong

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-11-01
- **Kết quả:** **failed** (1 major: độ dài vượt trần mùa 2. Nội dung kỹ thuật không có lỗi blocker/major.)

Phương pháp: tự tải lại nguyên văn bằng `curl` từ rfc-editor.org: RFC 1034, 1035, 2181, 9499, 8767, 1498, 791, 952, 2606 và IEN 19 (URL `https://www.rfc-editor.org/ien/ien19.txt` hiện chuyển hướng 302 sang `https://history.rfc-editor.org/ien/ien19.txt`, nội dung khớp). Dùng `grep -F` dò từng câu trích trong `research/sources.md`. **Mọi câu trích dùng cho script đều có nguyên văn trong nguồn**, gồm: RFC 1034 §2.1 (dòng 46–68: HOSTS.TXT "FTPed by all hosts", "had to wait for the NIC to change HOSTS.TXT"), §2.2 ("addresses, routes"), §2.3 ("percolate out", "seconds or minutes", "The distributor sets the timeout value"), §3.6 ("assigned by the administrator for the zone where the data originates", "reduced prior to the change", "zero TTL prohibits caching"), §4.1 ("sections called zones"), §4.2 ("unilaterally change the data"), §4.2.1 ("NOT part of the authoritative data"), §4.3.2 3b ("we have a referral"), §5.1 ("milliseconds to several seconds", "eliminate network delay"); RFC 1035 §3.2.1, §3.4.1; RFC 2181 §8 ("a maximum time to live, not a mandatory time to live"); RFC 9499 (TTL "The maximum 'time to live'", Delegation, Referrals); RFC 8767 §4; IEN 19 ("what we seek / where it is / how to get there", "different entities", "may change over time"); RFC 1498; RFC 791 §1.4 ("The selection of a path for transmission is called routing"); RFC 952; RFC 2606.

Độ dài: chạy đúng lệnh bible §6 trong thư mục tập (locale mặc định): `awk -F'|' '/^\| [0-9]/{print $4}' script.vi.md | wc -w` → **357**.

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Các xóm bắt đầu buôn bán với nhau. Và thư bắt đầu đi lạc." + on-screen | Hook (nhịp 1) | ASSUMPTION | — | Nhịp 3–4 chứng minh (thư chỉ ghi tên, quầy dời, người nhớ chỗ cũ đi lạc). Vế đầu KHÔNG còn lặp teaser ds30 (quyết định 2026-11-03: giữ ds30, ds31 mở bằng câu khác); teaser ds30 là nhịp 15 | — | — |
| 2 | "Cam giờ trông trạm thư." | Nhịp 2 | ASSUMPTION | — | Hư cấu. Cam trông trạm thư khớp season-2 §4. Câu không còn mốc dân số hay "thị trấn" (season-2 §1, quy tắc 2026-11-03). "Bốn làng" (nhịp 5, sổ đình 4 dòng) nhất quán với cartouche "Năm làng". Sổ chung ở đình là do các trưởng làng đã thuận (quy tắc quyết định), không phải Đình Sinh tự đặt. Cần fact-checker xác nhận lại sau thay đổi ngày 2026-11-03. | — | — |
| 3 | v2.4: nhịp 3 "Thư chỉ ghi: gửi ông Sành. Ông Sành ở quầy nào, người đưa tin tự nhớ."; nhịp 4 "Rồi ông Sành dời quầy đi chỗ khác. Ai qua chỗ cũ thì gặp quầy trống." | Nhịp 3–4 | ASSUMPTION | (S6) | Re-check v6: ẩn dụ vẫn đúng. Tên ("gửi ông Sành") tách khỏi địa chỉ ("ông Sành ở quầy nào", người đưa tin tự nhớ = địa chỉ gắn phía người dùng); địa chỉ của một tên đổi được (ông Sành dời quầy) khớp IEN 19 "The name (what we seek) need not be bound to the address (where it is)" và "the address (or addresses) associated with a particular name may change over time" (tự tải lại từ history.rfc-editor.org, dòng 72-74). Không dùng "đường"; không ngụ ý DNS sai (chưa nhắc DNS tới nhịp 8). "Ai qua chỗ cũ" hơi rộng hơn "người nhớ chỗ cũ" (cache cũ): vế cache cũ được nhịp 6-7, 13 gánh | minor (xem V6-1) | Không bắt buộc sửa |
| 4 | Sổ chung ở đình; xóm nào đổi cũng phải báo đình; sổ chép không kịp | Nhịp 5 | ASSUMPTION | (S1 §2.1) | Ẩn dụ khớp HOSTS.TXT ở NIC | — | — |
| 5 | Sổ đình chỉ ghi "hỏi xóm Gốm"; xóm Gốm tự giữ trang, tự ghi "dùng đến ngày…"; người đưa tin chép lại, quá ngày thì hỏi lại | Nhịp 6 | ASSUMPTION | (S1 §2.3, §3.6, §4.2, §4.2.1; S3) | Ánh xạ đúng: referral/NS ở vùng cha, dữ liệu authoritative ở vùng con, TTL do **bên giữ bản gốc** đặt (RFC 1034 §2.3 "The distributor sets the timeout value and the recipient … is responsible for performing the refresh"). Visual ghi rõ sổ đình **không** có dòng chỗ quầy nào → đúng ⚠ "không phải sổ trung tâm" | — | — |
| 6 | "Cái giá: hỏi hai nơi thì lâu hơn; quầy dời rồi, ai cầm trang cũ vẫn tìm chỗ cũ tới hết hạn." | Nhịp 7 | ASSUMPTION | (S1 §2.3, §3.6, §5.1) | Đúng cả hai cái giá. "Hai nơi" là đơn giản hoá (xem mục Đơn giản hoá, S-2). Chữ "vẫn … tới hết hạn" ở phần chuyện; phần Engineering (nhịp 13) đã dùng "có thể" | — | — |
| 7 | "Trong hệ thống, đây là DNS — hệ thống tên miền." · on-screen "Domain Name System" | Nhịp 8 | FACT | S1, S3 | verified. Câu dẫn đúng bible §5; tiếng mõ chỉ dùng ở đây | — | — |
| 8 | "Tên cho biết mình tìm ai. Địa chỉ cho biết nó ở đâu." · on-screen tên = *tìm ai*, địa chỉ = *ở đâu* | Nhịp 9 | FACT | S6, S7 | verified (IEN 19: "The 'name' of a resource indicates *what* we seek, an 'address' indicates *where* it is"; RFC 1498 nhắc lại) | — | — |
| 9 | "DNS tra từ tên ra địa chỉ." · on-screen `example.com` → DNS → `địa chỉ IP` | Nhịp 9 | FACT | S1 §3.6, S2 §3.4.1 | verified, là **đơn giản hoá chấp nhận được** (xem S-1). DNS ánh xạ tên sang bản ghi (RR); bản ghi A là "a host address" (RFC 1034 §3.6). Câu không nói "chỉ", không sai | — | Không bắt buộc sửa |
| 10 | "Internet thời đầu dùng một tệp chung do một nơi giữ, máy nào cũng tải về. Ai đổi gì cũng phải chờ nơi ấy sửa." · `HOSTS.TXT` | Nhịp 10 | FACT | S1 §2.1, S9 | verified (RFC 1034 §2.1: "maintained by the Network Information Center (NIC) in a single file (HOSTS.TXT) which was FTPed by all hosts"; "had to wait for the NIC to change HOSTS.TXT to make changes visible to the Internet at large"). Không nêu năm, không nêu số | — | (xem #M1: có thể rút gọn mà giữ ý "một nơi giữ") |
| 11 | "DNS chia theo vùng — zone. Hỏi tên của vùng dưới, vùng trên chỉ đáp: hỏi chỗ kia — uỷ quyền, delegation. Bản ghi gốc do máy chủ authoritative của vùng giữ." | Nhịp 11 | FACT | S1 §4.1, §4.2, §4.2.1, §4.3.2; S3 | verified (zone: "divided up into sections called zones"; referral: "If a match would take us out of the authoritative data, we have a referral"; RFC 9499 Delegation: "when an NS RRset is added in the parent zone for the child origin"; NS ở chỗ cắt "NOT part of the authoritative data"). Câu "vùng trên chỉ đáp: hỏi chỗ kia" giới hạn đúng vào "tên của vùng dưới" | — | — |
| 12 | Visual nhịp 11: "điểm nhấn đỏ ở tầng `example.com`, **nơi duy nhất có bản ghi địa chỉ**" | Nhịp 11 (visual) | FACT | S1 §4.2.1; E1 | partially. Đúng với **địa chỉ của `example.com`**. Nhưng vùng cha nói chung **có** giữ bản ghi địa chỉ của máy chủ tên con (glue, RFC 1034 §4.2.1 "parent zones have all the information needed to access servers for their children zones"; fact-checker tự kiểm `dig @198.41.0.4 com NS +norecurse`: root trả 13 NS kèm 27 bản ghi ADDITIONAL, gồm `A` của `*.gtld-servers.net`; bằng chứng cuối `research/code/output-factcheck-rerun.txt`. Output `+trace` của E1 ẩn phần này). Nếu storyboard viết nguyên chữ "nơi duy nhất có bản ghi địa chỉ" lên hình thì sai một phần | minor | Ghi chú cho storyboard: "nơi duy nhất có địa chỉ **của `example.com`**", hoặc chỉ dùng điểm nhấn đỏ, không viết chữ "nơi duy nhất" |
| 13 | Visual nhịp 11: "Biểu tượng sổ đình cạnh tầng trên" | Nhịp 11 (visual) | — | E1 | Chuyện có 1 tầng trên (đình), cây vẽ 2 tầng trên (`.` và `com`). Nếu sổ đình chỉ đặt cạnh `.`, tầng `com` thành tầng "không có trong chuyện" | minor | Đặt biểu tượng sổ đình cạnh **cả hai** tầng trên (hoặc ngoặc gộp `.` + `com`), để hình nói đúng: "đình" ứng với các tầng phía trên, không chỉ root |
| 14 | "Mỗi bản ghi có TTL — được nhớ tối đa bao lâu — do bên giữ bản ghi đặt." · on-screen `TTL` = nhớ **tối đa** bao lâu | Nhịp 12 | FACT | S1 §3.6, S2 §3.2.1, S3, S4 §8 | verified ("The TTL is assigned by the administrator for the zone where the data originates"; RFC 2181 §8 "a maximum time to live, not a mandatory time to live"; RFC 9499 "The maximum 'time to live'"). ⚠ "TTL là mức tối đa" đạt | — | — |
| 15 | "Resolver, bên đi hỏi, nhớ tạm trong cache cho nhanh." | Nhịp 12 | FACT | S1 §5.1, §5.3.3; S3 | verified ("A very important goal of the resolver is to eliminate network delay and name server load from most requests by answering them from its cache"). "Bên đi hỏi" là đơn giản hoá vai recursive resolver, chấp nhận được (S-3) | — | — |
| 16 | Visual nhịp 12: sổ tay của người đưa tin = cache | Nhịp 12 (visual) | — | bible §4, §7.7; brief | Bible §4 / season-2 §5: "bảng giá ở cổng chợ = cache". Brief "Ràng buộc": ds16–17 (bảng giá = cache, TTL) **nhắc bằng hình**. Script chọn "sổ tay" (có lý do: hạn do bên gốc ghi, khác bảng giá ds17) nhưng không có hình nhắc bảng giá nào → bỏ mất mối nối với mùa 1 mà brief yêu cầu | minor | Thêm một biểu tượng nhỏ bảng giá cổng chợ (ds16) cạnh ô `cache`, bên cạnh sổ tay. Không đổi VO |
| 17 | "Nên đổi địa chỉ không có hiệu lực ngay: nơi đã nhớ bản cũ có thể dùng tới hết hạn." · on-screen **Đổi địa chỉ ≠ có hiệu lực ngay** · nhỏ: *định đổi thì hạ TTL từ trước* | Nhịp 13 | FACT | S1 §2.3, §3.6; S4 §8; S5 | VO verified (có "nơi đã nhớ bản cũ", "có thể"). Dòng nhỏ verified (RFC 1034 §3.6 "the TTL can be reduced prior to the change"). **On-screen chính hơi tuyệt đối:** ở máy chủ authoritative và ở resolver chưa có bản chép, địa chỉ mới có hiệu lực ngay. Người xem chỉ đọc chữ trên màn hình (tắt tiếng) sẽ thiếu vế "ở nơi đã nhớ bản cũ" | minor | On-screen: **Đổi địa chỉ ≠ có hiệu lực ngay ở mọi nơi** (khớp Takeaway của chính script). Không đổi VO |
| 18 | "Khác với làng ở chỗ: DNS cho biết địa chỉ, không chỉ đường. Chọn đường là việc của định tuyến." · on-screen `routing` (định tuyến) | Nhịp 14 | FACT | S6, S7, S8 §1.4, S1 §2.2 | verified (IEN 19 tách name/address/route là "different entities"; RFC 791 §1.4 "The selection of a path for transmission is called routing"; RFC 1034 §2.2 tên không cần chứa "addresses, routes"). ⚠ "DNS trả địa chỉ, không chỉ đường" đạt. **Diễn đạt nghe dễ nhầm:** "không chỉ đường" khi nghe có thể hiểu thành "không **chỉ** (= only) đường", nghĩa ngược lại | minor | VO: "DNS chỉ cho biết địa chỉ; chọn đường là việc của định tuyến." (bớt 2 từ) hoặc "DNS cho biết địa chỉ, không dẫn đường. Chọn đường là việc của định tuyến." |
| 19 | "Nhớ tên thì dễ. Nhớ chỗ ở thì phải biết lúc nào cần hỏi lại." | Câu kết (nhịp 15) | OPINION | — | Câu series, đã gắn nhãn. Đúng về kỹ thuật (địa chỉ có hạn, phải hỏi lại). Dùng "chỗ ở", không dùng "đường" → khớp K1 | — | — |
| 20 | "Nhưng rồi… quầy xóm Gốm mở theo mẻ lò, hết hàng là đóng." · **Tập sau:** Quầy mở rồi lại đóng | Teaser (nhịp 16) | ASSUMPTION | (S1 §2.3, §3.6) | Chỉ nêu vấn đề của làng (quầy đổi nhanh), không có VO kiểu "DNS chậm". ⚠ "không ngụ ý DNS không xử lý được thay đổi nhanh" đạt; thêm vào đó dòng "định đổi thì hạ TTL từ trước" ở nhịp 13 cho thấy DNS có cách xử lý | — | — |
| 21 | Header "Số âm tiết (VO): ~328 (đếm tay…)"; lệnh bible §6 cho **357** | Header / toàn VO | — | season-2 §2.4, bible §6 | **Vi phạm season-2 §2.4**: (a) 357 > trần 330, (b) header ghi số đếm tay, trong khi §2.4 cấm đếm tay và bắt ghi kết quả lệnh. Timeline ghi kết thúc 87s, nhưng 357 từ ở ~220 âm tiết/phút ≈ 97s, cộng outro ~3s ≈ 100s, vượt 70–90s của brief và bible | **major** | Cắt **≥ 27 từ** (357 → ≤ 330). Kế hoạch đã chạy thử, xem mục **M1**. Sửa header thành kết quả lệnh |
| 22 | On-screen không có code; chỉ dùng `example.com`; không lộ output `dig` hay tên nhà cung cấp | Toàn tập | — | S10 | verified (RFC 2606 §3 dành riêng `example.com`) | — | — |

## M1 — Độ dài: cần cắt bao nhiêu, cắt ở đâu

Số từ từng nhịp theo lệnh bible §6 (đếm theo `wc -w`; dấu "—" đứng riêng và `*(tiếng mõ)*` cũng bị tính): 1:15 · 2:18 · 3:14 · 4:15 · 5:25 · **6:40** · 7:22 · 8:13 · 9:20 · 10:25 · **11:32** · **12:29** · 13:20 · 14:20 · 15:15 · 16:13 → **357**. Cần bớt **ít nhất 27**.

Có 5 dấu "—" đứng riêng và 2 token `*(tiếng mõ)*` không phải lời đọc, nhưng §2.4 tính nguyên lệnh. Bỏ dấu thôi (còn ~350) **không** đủ và cũng không làm video ngắn đi, nên phải cắt chữ thật.

Kế hoạch đề xuất (fact-checker đã áp lên một **bản sao tạm**, không sửa script; chạy lại lệnh ra **322**). Phần lớn cắt ở phần chuyện. Không bỏ khẳng định kỹ thuật nào, không đụng nhịp 1 (nối ds30), nhịp 8 (câu dẫn), nhịp 9 (ý chính), nhịp 15 (câu kết):

| Nhịp | Hiện tại | Đề xuất | Bớt |
|---|---|---|---|
| 2 | "Cam, người đưa tin năm nào, giờ trông trạm thư." | "Cam giờ trông trạm thư." (hình Cam đã lớn, khăn đỏ, đã đủ nối mùa 1) | −5 |
| 4 | "Ai nhớ chỗ cũ, đến nơi thì quầy trống trơn." | "Ai nhớ chỗ cũ thì gặp quầy trống." | −2 |
| 5 | "…chỗ quầy **cả** bốn xóm… **Xóm nào** đổi gì cũng phải báo đình." | "…chỗ quầy bốn xóm… Đổi gì cũng phải báo đình." | −3 |
| 6 | "Năm làng bàn lại. Sổ đình chỉ ghi: muốn tìm quầy xóm Gốm, hỏi xóm Gốm." | "Sổ đình chỉ ghi: quầy xóm Gốm, hỏi xóm Gốm." | −6 |
| 7 | "…hơn; quầy dời rồi, ai cầm trang cũ…" | "…hơn; ai cầm trang cũ…" | −3 |
| 10 | "…một tệp chung do một nơi giữ, máy nào cũng tải về. Ai đổi gì cũng phải chờ nơi ấy sửa." | "…một tệp chung, máy nào cũng tải về. Đổi gì cũng phải chờ nơi giữ tệp sửa." (vẫn giữ ý "một nơi giữ", S1 §2.1) | −4 |
| 11 | "Hỏi tên của vùng dưới" | "Hỏi tên vùng dưới" | −1 |
| 12 | "Mỗi bản ghi có TTL — được nhớ tối đa bao lâu — do bên giữ bản ghi đặt." | "Mỗi bản ghi có TTL, hạn nhớ tối đa, do bên giữ bản ghi đặt." (giữ chữ "tối đa") | −4 |
| 14 | "DNS cho biết địa chỉ, không chỉ đường. Chọn đường…" | "DNS chỉ cho biết địa chỉ; chọn đường…" (đồng thời sửa #18) | −2 |
| | | **Tổng** | **−30 → 322** (đã chạy lệnh) |

Nếu muốn giữ "người đưa tin năm nào" ở nhịp 2 (nối mùa 1), bỏ dòng cắt nhịp 2 → **327**, vẫn ≤ 330 nhưng chỉ dư 3. Scriptwriter tự chọn câu chữ. Sau khi sửa, **chạy lại lệnh, ghi kết quả vào header**, đọc thử và bấm giờ (outro tính riêng ~3s).

## Đơn giản hoá (scriptwriter nhờ kiểm)

- **S-1 "DNS tra từ tên ra địa chỉ"** (nhịp 9). Chấp nhận, không lỗi. DNS ánh xạ tên sang các bản ghi; tra địa chỉ (A/AAAA) là việc phổ biến nhất và là việc duy nhất tập này dạy. Câu không nói "chỉ" trả địa chỉ, nên không loại trừ các loại bản ghi khác (brief để ngoài phạm vi). On-screen dùng "`địa chỉ IP`" chung chung, không gắn IPv4, nên không sai với AAAA. Không cần thêm chữ (độ dài đang vượt).
- **S-2 Chuyện 2 tầng (đình → xóm Gốm) so với thực tế ≥ 3 tầng.** Chấp nhận, không thành sai, vì: (a) "hỏi hai nơi" chỉ có ở phần chuyện (nhịp 7, ASSUMPTION); phần Engineering không nói con số tầng; (b) hình nhịp 11 vẽ đủ ba tầng `.` → `com` → `example.com`, khớp E1 (fact-checker chạy lại, xem Code); (c) RFC 1034 §4.2 cho phép "nested delegations", ẩn dụ "vùng trên chỉ đáp hỏi chỗ kia" đúng ở mọi tầng. Còn một điểm nhỏ ở hình: xem #13 (đặt sổ đình cạnh cả hai tầng trên). Ghi chú thêm, không bắt buộc lên video: thực tế resolver cache cả thông tin uỷ quyền (RFC 1034 §5.3.3 bước 4b; E1: NS của `com` TTL 172800), nên phần lớn lượt tra không phải đi lại từ root.
- **S-3 "Resolver, bên đi hỏi" + người đưa tin = resolver.** Chấp nhận. Khớp vai recursive resolver (RFC 9499: stub "depend on a recursive resolver"; recursive "expected to cache the answers it receives").

## Kiểm từng ⚠ hàng 31 (outline-s2 "Ghi chú cho người viết"; season-2 §2.5)

| ⚠ | Kết quả | Ở đâu |
|---|---|---|
| DNS trả địa chỉ, không chỉ đường (K1) | **đạt** | Nhịp 9 (tên/địa chỉ), 14 ("chọn đường là việc của định tuyến", S6/S8). Câu kết dùng "chỗ ở". Phần chuyện dùng "chỗ quầy", không dùng "đường". Chỉ còn lỗi diễn đạt nghe nhầm ở nhịp 14 (#18, minor) |
| DNS là phân cấp/uỷ quyền, không phải một sổ trung tâm | **đạt** | Nhịp 5 → 6 (sổ chung bị thay bằng sổ "hỏi xóm nào"), 10 (HOSTS.TXT là cách cũ), 11 (zone, delegation, authoritative). Visual nhịp 6: sổ đình không có dòng chỗ quầy nào. Lưu ý hình #12, #13 (minor) |
| TTL là mức tối đa | **đạt** | Nhịp 12 VO "tối đa" + on-screen in đậm. Nhịp 13 "có thể dùng tới hết hạn" (S4 §8) |
| Không ngụ ý DNS không xử lý được thay đổi nhanh | **đạt** | Teaser chỉ nói quầy mở/đóng theo mẻ, không có VO "DNS chậm". Nhịp 13 có "định đổi thì hạ TTL từ trước" (RFC 1034 §3.6). Phần chuyện dùng "dùng đến ngày…" làm đơn vị truyện; Engineering không nêu đơn vị/giá trị TTL (đúng brief) |
| TTL nghĩa là bản ghi cũ vẫn được dùng tới hạn; đổi DNS không có hiệu lực ngay | **đạt** | Nhịp 7, 13. On-screen nhịp 13 nên thêm "ở mọi nơi" (#17, minor) |

## Tính liên tục

- **ds30 → ds31:** ds30 nhịp 15 VO "Nhưng rồi… làng bắt đầu buôn bán với các làng khác…", on-screen "**Mùa 2:**", hình toàn cảnh đường nối sang làng mới, xe hàng. ds31 nhịp 1 lặp đúng vế đó, nhịp 2 nối khung toàn cảnh có xe hàng. **Khớp.**
- **ds31 → ds32:** teaser ds31 "quầy xóm Gốm mở theo mẻ lò, hết hàng là đóng" ↔ hook ds32 "Trang sổ ghi quầy này đang mở. Quầy đã đóng từ hôm qua." và ds32 nhịp 2 "Xóm Gốm tự giữ trang ghi chỗ các quầy của mình, chép tay" (đúng hình trang ghi của ds31 nhịp 6). **Khớp.** Ghi chú cho fact-check ds32 (không phải lỗi ds31): trang ở ds31 ghi **chỗ quầy + hạn dùng**, không ghi trạng thái "đang mở". ds32 thêm "đang mở" thì phải giữ ⚠ ds32 (TTL ≠ lease, "chép tay" là vấn đề cập nhật tay, không phải DNS chậm).

## Code
- File: `research/code/dns_demo.py` · Môi trường: macOS Darwin 24.5.0, Python 3 (`python3 -I`, chạy từ thư mục tạm ngoài repo), DiG 9.10.6, resolver `1.1.1.1` · Chạy lại: **2026-10-31T21:35:42Z** · Bằng chứng: `research/code/output-factcheck-rerun.txt`.
- Kết quả: `+trace` root → NS của `com.` → NS của `example.com.` → chỉ máy chủ authoritative trả 2 bản ghi `A`. Hỏi thẳng authoritative: TTL **300**. Hỏi resolver 3 lần cách 5s: **41 → 36 → 230**, đều ≤ 300. Lần 1→2 giảm đúng 5 (đang đếm ngược trong cache); lần 3 là bản chép mới hoặc cache khác phía sau cùng địa chỉ. Khớp README/notes (lần chạy của researcher ra 235/69/21, khác số nhưng cùng tính chất).
- Khớp lời nói: **có** (phân cấp/referral, TTL do bên giữ vùng đặt, cache đếm ngược tới hạn). Không có code trên màn hình.
- Housekeeping (minor, không lên video): `research/code/README.md` ghi IP resolver nội bộ/VPN của máy chạy (`[IP nội bộ đã lược]`). Không phải PII, nhưng là thông tin mạng nội bộ không cần thiết. Đề xuất thay bằng "resolver mặc định của máy chạy (mạng nội bộ)" trước khi commit.

## Hook & tiêu đề
- Được nội dung chứng minh: **có**. Hook "thư bắt đầu đi lạc" được nhịp 3–4 chứng minh. Tiêu đề "Thư gửi làng không biết đường" (theo outline) dùng chữ "đường" theo nghĩa đời thường; nhịp 14 nói thẳng DNS không chọn đường, nên tiêu đề không dạy sai. Không clickbait.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII trên video. Không IP, không tên nhà cung cấp trên màn hình. Chỉ dùng `example.com` (RFC 2606).
- [x] Checklist ẩn danh: không áp dụng (không có EXPERIENCE).
- [x] Checklist bảo mật: không áp dụng (không có nội dung SEC).
- [x] Nhân vật: tên làng theo nghề, trưởng làng gọi theo vai (season-2 §3, §4). Không xóm nào bị gán xấu.

## Nguồn
- 11 nguồn hạng A + E1. Mỗi giải pháp có ≥ 1 nguồn A (season-2 §2.1): sổ "hỏi xóm nào" → S1 §4.2.1/§4.3.2, S3; trang của xóm Gốm → S1 §4.1/§4.2; TTL + cache → S1 §2.3/§3.6/§5.1, S2, S3, S4; cái giá → S1 §2.3/§3.6/§5.1; nhịp "Khác với làng" → S6, S7, S8, S1 §2.2. **Đạt.**
- Info: URL S6 chuyển hướng sang `https://history.rfc-editor.org/ien/ien19.txt`. Nên ghi URL đích vào `sources.md` / caption để link không phụ thuộc chuyển hướng (không tính lỗi).

## Tổng kết
- Blocker: 0 · Major: 1 · Minor: 7
  - **Major:** #21 độ dài 357 > 330 + header ghi số đếm tay (season-2 §2.4). Sửa theo M1.
  - **Minor:** #12 chữ "nơi duy nhất có bản ghi địa chỉ" (visual) · #13 vị trí sổ đình trên cây 3 tầng (visual) · #16 thiếu hình nhắc bảng giá ds16 cạnh `cache` · #17 on-screen nhịp 13 thiếu "ở mọi nơi" · #18 "không chỉ đường" nghe nhầm · IP nội bộ trong `research/code/README.md` · (info) URL S6 chuyển hướng.
- Nội dung kỹ thuật: **không có lỗi blocker/major**. Mọi ⚠ hàng 31 đạt. Gate **failed** chỉ vì độ dài. Sửa M1 (+ khuyến nghị sửa #17, #18) rồi gửi lại để re-check. Vòng sau chỉ cần chạy lại lệnh đếm và soát các câu đã đổi.

## Re-check (v2) — 2026-11-01

- **Script đã kiểm:** script.vi.md (v2). Lệnh bible §6 do fact-checker tự chạy trên file v2: **322** (≤ 330). Timeline kết thúc 81s (+ outro ~3s).
- Phương pháp: đọc lại VO, on-screen và visual của 16 nhịp v2; đối chiếu với changelog; kiểm `research/sources.md` (S6) và việc lược IP nội bộ (`grep` không còn IP đó trong `research/` và `fact-check.md`).

| Lỗi vòng 1 | Trạng thái | Ghi chú |
|---|---|---|
| #21 độ dài (major) | **resolved** | 322 theo lệnh. Câu chữ đúng kế hoạch M1, không mất khẳng định kỹ thuật nào. Nhịp 1, 8, 9, 15, 16 giữ nguyên, nên tính liên tục với ds30 và ds32 không đổi. Header đã ghi kết quả lệnh (xem N2) |
| #18 "không chỉ đường" nghe nhầm (minor) | resolved, nhưng phát sinh **N1** | |
| #17 on-screen nhịp 13 (minor) | resolved | "Đổi địa chỉ ≠ có hiệu lực ngay ở mọi nơi" |
| #12 "nơi duy nhất có bản ghi địa chỉ" (minor) | resolved | "nơi giữ địa chỉ của `example.com`", ghi rõ không viết "nơi duy nhất" (glue) |
| #13 sổ đình trên cây 3 tầng (minor) | resolved | Sổ đình cạnh cả `.` và `com`, ngoặc gộp |
| #16 hình nhắc bảng giá ds16 (minor) | resolved | Biểu tượng bảng giá cạnh ô `cache` |
| IP nội bộ trong README (minor) | resolved | Đã lược ở README và fact-check.md. Không có trong `output*.txt` |
| URL S6 (info) | resolved | `sources.md` dùng `https://history.rfc-editor.org/ien/ien19.txt`, có ghi URL cũ |

### Lỗi mới

| # | Vị trí | Vấn đề | Mức độ | Đề xuất sửa |
|---|---|---|---|---|
| N1 | Nhịp 14 VO | "DNS **chỉ** cho biết địa chỉ" là câu tuyệt đối hoá (bible §7.4), nói rộng hơn điều có nguồn. DNS trả nhiều loại bản ghi, không chỉ địa chỉ (RFC 1034 §3.6: A là một trong các TYPE, cùng NS, MX, CNAME, SOA…). Câu này cũng làm hỏng lập luận ở #9 / S-1, vốn chấp nhận "DNS tra từ tên ra địa chỉ" chính vì script **không** nói "chỉ". Ý của nhịp 14 là địa chỉ ≠ đường đi, chứ không phải giới hạn loại bản ghi. Vế sau "chọn đường là việc của định tuyến" đã nói đủ ý đó | minor | Bỏ chữ "chỉ": **"Khác với làng ở chỗ: DNS cho biết địa chỉ; chọn đường là việc của định tuyến."** (đã chạy lệnh: 321). Khớp on-screen hiện có ("DNS cho biết *ở đâu* — chọn đường là `routing`"). Nếu muốn nhấn mạnh hơn: "DNS cho biết địa chỉ, không dẫn đường. Chọn đường là việc của định tuyến." (324) |
| N2 | Header | Header vẫn ghi "Scriptwriter **chưa** chạy lại lệnh trên file v2… vòng re-check phải chạy lại để xác nhận". Fact-checker đã chạy: 322. Câu ghi chú này đã lỗi thời | minor | Ghi "322 (đã xác nhận trên file v2, 2026-11-01)". Nếu áp N1 thì ghi 321 |

**Verdict:** **passed**: 0 blocker · 0 major · 2 minor mới (N1, N2). Không cần chạy lại gate khi sửa N1/N2; chỉ cần chạy lại lệnh đếm và ghi vào header.

## Re-check (v3) — 2026-11-03

- **Lý do:** nội dung đổi ngày 2026-11-03: (1) nhịp 2 VO còn "Cam giờ trông trạm thư." + cartouche "Năm làng" và nhãn Đình Sinh · Gốm · Chè · Chài · Lụa; (2) đổi tên nhân vật ông Gốm → ông Sành; (3) quy tắc series mới trong `series/dinh-sinh/season-2.md` §1 ("Quy tắc quyết định", "Không dùng ở mùa 2").
- **Phương pháp:** đọc lại toàn bộ `script.vi.md`, `storyboard.md`, `publish.md`, `TREATMENT.md`, `brief.md`, `captions/ds31.vi.srt`, `video/content.json`; `grep` tên cũ và từ cấm trên toàn thư mục tập; chạy lại lệnh đếm bible §6; chạy lại `research/code/dns_demo.py`; tự tải lại RFC 1034 và RFC 2181 từ rfc-editor.org để dò các câu trích then chốt.
- **Độ dài:** lệnh bible §6 trên file hiện tại: **313** (≤ 330). Header script còn ghi 321 (đo 2026-11-01) nên lỗi thời, xem R3.

### 1. Nhịp 2 và cartouche

| Điểm | Kết quả |
|---|---|
| VO "Cam giờ trông trạm thư." | ASSUMPTION, không có khẳng định kỹ thuật, không có "thị trấn", không số dân. Khớp season-2 §1, §4 (Cam trưởng trạm thư liên làng). **Đạt** |
| Cartouche "Năm làng" + nhãn 5 tên | Khớp season-2 §3 (năm làng; tên theo nghề). "Bốn làng" ở nhịp 5, 6 nhất quán (bốn xóm bên). `content.json` và `.srt` khớp script. **Đạt** |
| Bỏ "Thị trấn năm ấy có năm làng" | Không mất khẳng định kỹ thuật. Chữ "Năm làng" trên hình đủ giữ ý. **Đạt** |
| Ghi chú không lỗi | Nhịp 2 chỉ dài 3.42–4.76s (1.3s) cho 6 âm tiết VO kèm cartouche: để QA nghe/xem có đọc kịp không, không phải việc fact-check |

### 2. Đổi tên ông Gốm → ông Sành

- `grep` "ông Gốm / ong gom / ongGom" trong thư mục tập, `series/`, `brand/styles/dong-ho/demo`: **0 kết quả**.
- Nhịp 1, 3, 4, 6, 9, 15 (và hook phương án, ghi chú), `storyboard.md`, `publish.md`, `brief.md`, `.srt`, `content.json` đều dùng "ông Sành" nhất quán; "xóm Gốm" chỉ còn là tên làng, đúng season-2 §3. VO nhịp 3 khớp nguyên văn "Thư chỉ ghi: gửi ông Sành." trong script và `.srt`. Nhịp 6 on-screen "Quầy gốm" là đồ vật, không phải tên người. **Đạt.** Tên trưởng làng (ông Sành) khớp season-2 §1, §4.

### 3. Quy tắc series mới

| Điểm | Kết quả |
|---|---|
| Từ "thị trấn" | Chỉ xuất hiện trong cụm phủ định ("không ghi tên thị trấn") ở visual nhịp 2 của script và `storyboard.md` (ghi chú dựng), không phải VO/chữ trên hình. **Đạt** (xem R2 về cách ghi) |
| Số dân / mốc dân số | Không có ở script, storyboard, publish, content.json, srt. **Đạt** |
| "Toàn vùng", "cả vùng" | `storyboard.md` (nhịp 2, cột máy quay: "Lùi ra toàn vùng") và `TREATMENT.md` ("nhìn toàn vùng", "toàn vùng") dùng "toàn vùng" cho năm làng, trái tinh thần season-2 §1 ("cả vùng" bị cấm). Không lên màn hình/VO. Xem R2 |
| Từ "ban", "ra lệnh", "bắt các làng" | Không có trong VO/on-screen/publish. **Đạt** |
| Đình Sinh tự quyết thay làng khác | Không có câu nào nói như vậy; `script.vi.md` ghi chú fact-check dòng "Hư cấu" nói rõ sổ chung là do năm trưởng làng đã thuận. **Nhưng** điều này chỉ nằm trong ghi chú, không có gì lên VO/hình (xem R1) |

**R1 (minor, cần người quyết) — nhịp 5–6 ngụ ý áp đặt chưa rõ.** VO nhịp 5: "Cam chép chỗ quầy bốn xóm vào một cuốn sổ ở đình. Đổi gì cũng phải báo đình. Sổ chép không kịp." On-screen: "*xóm nào đổi cũng phải báo đình*". Người xem không được nghe/thấy ai đặt ra luật này, nên đọc tự nhiên là "đình (Đình Sinh) bắt các làng báo". Season-2 §1 nói việc liên quan làng khác (sổ chung, luật chung) phải do năm trưởng làng đồng thuận và nên nói rõ cái giá. Phần cái giá đã có ("chép không kịp", nhịp 7). Phần đồng thuận chỉ có trong ghi chú. Bản v1 có câu "Năm làng bàn lại" (nhịp 6), v2 cắt để giảm độ dài (xem M1), nên mất dấu hiệu này; cũng không thấy hình trưởng làng thuận. Không phải lỗi kỹ thuật DNS (ẩn dụ HOSTS.TXT ở NIC vẫn đúng), và không có câu nào vi phạm từ cấm, nên không đủ để xếp major. Phương án để người quyết (không bắt buộc cùng lúc, scriptwriter/storyboarder tự chọn):
  - (a) Giữ nguyên VO; chỉ thêm vào hình nhịp 5 một chi tiết "các trưởng làng cùng gật đầu/ký" trước khi sổ đặt ở đình, và đổi on-screen thành kiểu "*năm làng thuận: đổi gì cũng báo đình*" (không đổi VO, đếm lại lệnh nếu thêm chữ vào cột on-screen không tính, vì lệnh chỉ đếm cột VO).
  - (b) Sửa VO nhịp 5: "Năm làng thuận để chung một cuốn sổ ở đình; Cam chép chỗ quầy bốn xóm. Đổi gì cũng phải báo đình. Sổ chép không kịp." (khoảng +7 từ, 313 → ~320, vẫn ≤ 330, nhưng VO dài hơn có thể ảnh hưởng thời lượng đã khoá).
  - (c) Chấp nhận như hiện tại, dựa vào ghi chú. Rủi ro: người xem hiểu Đình Sinh áp đặt.
  Vì bản đã qua dựng/QA, (a) ít tốn nhất.

**R2 (minor) — từ ngữ ghi chú dựng.** Đổi "toàn vùng" → "toàn cảnh" trong `storyboard.md` (nhịp 2) và `TREATMENT.md`; ở visual nhịp 2 script/storyboard có thể bỏ cụm "không ghi tên thị trấn" (nhắc đến từ cấm trong khi cấm), giữ "không số dân trên hình". Không ảnh hưởng video.

**R3 (minor) — header lỗi thời.** Header script ghi "321 (đo 2026-11-01)", lệnh hiện cho **313**; cũng còn dòng "Cam ... người đưa tin năm nào" không còn. Ghi lại số đo thật (313) theo season-2 §2.4. `brief.md` dòng "nơi trung tâm chỉ nói 'hỏi ai'" và "sổ đường đi chung" là từ cũ của brief, không lên video (info; nếu sửa brief, dùng "nơi ở trên" và "sổ chung" cho khớp quy tắc "không có làng trung tâm" và K1 "đường").

### 4. Nhận định kỹ thuật DNS — xác nhận không bị ảnh hưởng

- Nhịp 8–16: nội dung VO/on-screen/nguồn **không đổi** so với re-check v2 (so từng nhịp; chỉ nhịp 2 và tên nhân vật đổi).
- Tự tải lại và dò `grep` lần nữa: RFC 1034 "FTPed by all hosts" (dòng 48), "had to wait for the NIC to change HOSTS.TXT" (dòng 68), "The TTL is assigned by the administrator for the zone where the data originates" (dòng 704), "the TTL can be reduced prior to the change" (dòng 708), "sections called zones" (dòng 997), "we have a referral" (dòng 1321); RFC 2181 §8 "The TTL specifies a maximum time to live, not a mandatory time to live" (dòng 574-575). **Khớp.**
- Chạy lại `research/code/dns_demo.py` (`python3 -I`): `example.com` trả 2 bản ghi A, TTL hỏi resolver 198 → 195 → 205, đều ≤ 300 (đếm ngược trong cache, rồi làm mới), khớp lần chạy trước và lời nói (TTL là mức tối đa, resolver nhớ tạm).
- Ánh xạ làng → kỹ thuật (ghi chú fact-check trong script) vẫn đúng sau đổi tên: ông Sành = người giữ trang authoritative của xóm Gốm; không đổi nghĩa kỹ thuật.
- Các ⚠ hàng 31: vẫn **đạt** (không nhịp nào liên quan đổi).
- Bảo mật/PII/ẩn danh: không đổi, vẫn đạt (không IP, không EXPERIENCE, chỉ `example.com`).

### Tổng kết v3

- Blocker: **0** · Major: **0** · Minor: **3** (R1 nhịp 5–6 chưa thể hiện đồng thuận, R2 từ ngữ ghi chú dựng "toàn vùng"/"thị trấn", R3 header 321 → 313).
- **Verdict v3: passed** (không blocker/major). Gate giữ `passed`.
- **Điểm cần người quyết:** R1, chọn (a)/(b)/(c). Nếu chọn (b) thì VO đổi: phải chạy lại TTS/đồng bộ và re-check nhịp 5. R2, R3 sửa không cần re-check.

## Re-check (v4) — 2026-11-03 (concept mới: một làng, năm xóm; cụ Bá quyết)

- **Lý do:** season-2 §1 (quy tắc quyền quyết định chốt 2026-11-03: cụ Bá quyết việc chung, trưởng xóm góp ý và thi hành, không phủ quyết; không dùng "thị trấn", "vùng Đình Sinh", "cả vùng", "làng khác/làng bên" cho các xóm, số dân) và §3 (xóm Chợ + bốn xóm). Script đổi: nhịp 1, 2, 4, 5, 6, 16; ông Gốm → ông Sành; "bốn làng" → "bốn xóm".
- **Phương pháp:** đọc lại `script.vi.md`, `storyboard.md`, `publish.md`, `brief.md`, `TREATMENT.md`, `research/notes.md`, `research/sources.md`, `qa.md`, `video/content.json`, `video/cues.json`, `video/main.js`, `video/art.js`, `captions/ds31.vi.srt`, `assets/audio/vo.vi/vo.json`; `grep` từ cũ/cấm trên toàn thư mục (trừ exports, assets, fonts); so từng câu VO giữa script / content.json / vo.json / .srt; chạy lại lệnh đếm bible §6; chạy lại `research/code/dns_demo.py` (`python3 -I`, từ /tmp).
- **Độ dài:** `awk -F'|' '/^\| [0-9]/{print $4}' script.vi.md | wc -w` → **310** (≤ 330). Header script ghi 313: lỗi thời, phải ghi 310 (V4-4).

### 1. Từ cũ / từ cấm

| Nơi | Kết quả |
|---|---|
| VO 16 nhịp: script = content.json = vo.json = .srt | Khớp từng chữ. Chỉ còn "xóm" cho Gốm/Chợ/Chè/Chài/Lụa. "Làng giờ có năm xóm" dùng "làng" cho cả Đình Sinh (đúng). "Khác với làng ở chỗ" là câu cố định bible. Không "thị trấn", "cả vùng", số dân, "làng bên/khác", "bốn làng", "ông Gốm" ở VO, on-screen text trong script/content.json/main.js, publish.md. **Đạt** |
| `publish.md` | Sạch (chỉ "Chuyện làng Đình Sinh", "làng hư cấu"). **Đạt** |
| `storyboard.md` | Sạch ở các nhịp (nhịp 2 đã "toàn cảnh", "xóm Chợ ở giữa, bốn xóm quanh"). **Đạt** |
| **`video/art.js` dòng 69 (chữ vẽ trên hình nhịp 6)** | `add('Làng Gốm',…)`, `add('hỏi làng',…)`. **Còn từ cũ trên màn hình**, trái VO/overlay ("Sổ đình: hỏi xóm nào", "xóm Gốm") và quy tắc mùa 2. Xem V4-1 |
| **`video/art.js` dòng 67 (nhãn cartouche nhịp 2)** | Nhãn `Đình Sinh · Gốm · Chè · Chài · Lụa`, trong khi script/storyboard/content.json ghi `Chợ · Gốm · Chè · Chài · Lụa`. Dưới tiêu đề "Năm xóm", "Đình Sinh" là tên cả làng chứ không phải một xóm: sai logic mới. Xem V4-2 |
| `exports/*.mp4`, `_build/video.mp4`, `stills-v3` | Mốc 09:51 sáng 2026-11-03, trước khi VO/phụ đề/content đổi (17:35–17:39). Bản render **cũ**, còn nội dung cũ. Phải dựng lại trước QA. Xem V4-3 |
| `qa.md` dòng 29 | Còn "sổ đình ghi hỏi làng Gốm; trang làng" (kết quả QA bản cũ). Cần QA chạy lại sau khi dựng lại |
| `brief.md` | Dòng 13 "nơi trung tâm chỉ nói 'hỏi ai'"; dòng 19 "nhớ đường cũ", "sổ đường đi chung" (từ cũ: trái K1 "đường" và "không có trung tâm"). Dòng 19 trích teaser ds30 "các làng khác" là trích đúng, giữ được. Không lên video |
| `research/sources.md` dòng 21–22 | "hỏi làng nào", "Làng Gốm tự giữ trang" |
| `research/notes.md` dòng 45 | "làng chỉ có một trang ở xóm Gốm" (K2) |
| `TREATMENT.md` | Dòng 5 "từng làng", "mở rộng ra vùng"; dòng 9, 11 "làng tự giữ chỗ quầy", "trang làng". Không còn "toàn vùng". Chỉ là ghi chú dựng |
| `script.vi.md` | Header "Phiên bản: v2", "313", chưa có mục lịch sử v3/v4 cho thay đổi ngày 2026-11-03; dòng 47 nhắc chữ "thị trấn" (trong câu phủ định, ghi chú) |

### 2. Quyền quyết định: nhịp 5–6

- **Hợp lý, đạt.** Theo season-2 §1 cụ Bá quyết việc chung: sổ chung đặt ở đình (xóm Chợ, nơi cụ Bá trông) là việc chung của cả làng, nên "Đổi gì cũng phải báo đình" đọc tự nhiên là lệ do cụ Bá chốt, không phải một xóm bắt xóm khác. Việc nội bộ của xóm (giữ trang chỗ quầy, ghi "dùng đến ngày…") do xóm Gốm/ông Sành tự quyết, khớp "mỗi xóm tự quyết việc nội bộ". Cái giá có nêu ("Sổ chép không kịp", nhịp 7 "hỏi hai nơi lâu hơn"), khớp yêu cầu "nói rõ cái giá nếu có". Không câu nào ngụ ý đồng thuận/bỏ phiếu hay trưởng xóm có quyền phủ quyết.
- **R1 của v3 (đồng thuận) hết hiệu lực:** quy tắc đã đổi từ đồng thuận sang cụ Bá quyết. Phương án (a)/(b) của R1 (thêm "năm làng thuận") **không** được áp dụng nữa vì sẽ trái quy tắc mới.
- **V4-5 (minor, người quyết):** trên hình và VO chưa thấy cụ Bá; người xem chỉ thấy "đình". Ghi chú script (dòng 47) đã nói "do cụ Bá chốt" nhưng chỉ ở ghi chú. Không sai, không vi phạm. Tuỳ chọn (không bắt buộc, không đổi VO): hình nhịp 5 thêm cụ Bá ngồi ở sân đình, vài trưởng xóm đứng nghe. Hoặc để nguyên. Nếu để nguyên, giữ visual không vẽ cảnh bàn bạc/biểu quyết.
- Info: nhịp 2 "Cam giờ trông trạm thư" khớp season-2 §4 (trưởng trạm thư liên xóm). §3 gán "trạm ở cổng" của xóm Chợ cho ds36 (API gateway). Hai thứ khác nhau, nên trạm thư ở ds31 không được vẽ như cổng/cổng chợ. Storyboard hiện không vẽ vậy.

### 3. Nhận định DNS: xác nhận không bị ảnh hưởng

- So từng nhịp 8–15: VO, on-screen, nguồn **không đổi** so với re-check v3. Nhịp 16 chỉ đổi "làng Gốm" → "xóm Gốm" (teaser, ASSUMPTION).
- Ánh xạ: đình/xóm Chợ = vùng trên chỉ referral; xóm Gốm/ông Sành = authoritative; "dùng đến ngày…" do xóm Gốm ghi = TTL do bên giữ vùng đặt. Đổi "làng" → "xóm" không đổi nghĩa kỹ thuật.
- Chạy lại `dns_demo.py` hôm nay: `example.com` trả 2 bản ghi A, TTL qua resolver 95 → 152 (làm mới), đều ≤ 300 (TTL gốc authoritative 300): khớp "TTL tối đa", "resolver nhớ tạm". Các câu RFC then chốt đã dò ở v3 (RFC 1034 §2.1, §3.6, §4.1, §4.3.2; RFC 2181 §8); nội dung nguồn không đổi nên không cần tải lại.
- Các ⚠ hàng 31 và bảo mật/PII/ẩn danh: không đổi, **đạt**.

### 4. Lỗi vòng này

| # | Vị trí | Vấn đề | Mức độ | Đề xuất sửa |
|---|---|---|---|---|
| V4-1 | `video/art.js:69` (chữ vẽ nhịp 6) | "Làng Gốm", "hỏi làng" còn trên hình, trái quy tắc mùa 2 ("xóm", không "làng" cho các xóm) và mâu thuẫn overlay/VO ngay cùng nhịp | **major** | Đổi thành "Xóm Gốm", "hỏi xóm" (hoặc "hỏi xóm Gốm"); dựng lại, kiểm layout/bbox chữ vì độ dài khác |
| V4-2 | `video/art.js:67` (nhãn nhịp 2) | Nhãn trung tâm "Đình Sinh" thay vì "Chợ"; dưới cartouche "Năm xóm", "Đình Sinh" đọc như một xóm ngang hàng, trái script và quy tắc (xóm Chợ là lõi, Đình Sinh là cả làng) | **major** | Đổi nhãn thành "Chợ" (khớp script/content.json), dựng lại |
| V4-3 | `exports/` | Bản render mp4/stills là bản 09:51, trước thay đổi 17:35–17:39 | **major** (cho QA/publish; không phải lỗi script) | Dựng lại sau V4-1, V4-2; QA chạy lại toàn bộ (qa.md hiện mô tả bản cũ) |
| V4-4 | Header `script.vi.md` | "313" lỗi thời (thật: **310**); "Phiên bản: v2" và chưa có mục lịch sử cho thay đổi 2026-11-03; mục "Ghi chú cho fact-checker" còn đúng | minor | Ghi 310 (đo 2026-11-03), thêm mục lịch sử v3/v4. Do scriptwriter, fact-checker không sửa |
| V4-5 | Nhịp 5 (hình) | Cụ Bá không xuất hiện | minor, người quyết | Xem mục 2 |
| V4-6 | `brief.md` 13, 19; `sources.md` 21–22; `notes.md` 45; `TREATMENT.md` 5, 9, 11; `qa.md` 29 | Từ cũ ("làng Gốm", "hỏi làng nào", "nơi trung tâm", "sổ đường đi chung", "trang làng", "ra vùng") trong tài liệu nội bộ | minor | Đổi sang "xóm", "nơi ở trên", "sổ chung", "trang của xóm". Không lên video |
| V4-7 | Ngoài phạm vi, tính liên tục | ds32 `script.vi.md` còn "Vùng Đình Sinh · 5 làng", "ông Gốm", "làng Gốm" và trích teaser ds31 là "quầy làng Gốm"; `outline-s2.md` hàng 31 còn "nhớ đường", "đường cũ" | minor cho ds31, **cần xử lý trước khi duyệt ds32** | Cập nhật ds32 theo teaser mới "quầy xóm Gốm", ông Sành, "năm xóm". ds30 giữ nguyên (đúng quyết định) |

### Tổng kết v4

- Blocker: **0** · Major: **3** (V4-1, V4-2: chữ vẽ trong `art.js`; V4-3: bản render cũ) · Minor: **4** (V4-4 đến V4-7).
- **Script/VO/phụ đề/content.json/publish/storyboard: sạch từ cũ, nội dung DNS không đổi, 310 âm tiết.** Major nằm ở lớp dựng (`art.js`, render).
- **Verdict v4: failed** (còn major). Gate `fact_check` đặt `failed`. Chỉ cần sửa `art.js` (2 dòng), dựng lại, rồi fact-checker soát lại khung nhịp 2 và 6 (đổi nhỏ, không cần vòng đầy đủ) là chuyển `passed`.
- **Điểm cần người quyết:** (1) V4-5 có thêm cụ Bá vào hình nhịp 5 không; (2) V4-7 khi nào cập nhật ds32.

## Re-check (v5) — 2026-11-03 (sau sửa art.js, dựng lại video, thu lại VO)

- **Phương pháp:** kiểm mốc file (art.js 17:42, content.json/srt 18:18, mp4 18:19: render mới hơn mọi nguồn); `ffprobe` mp4 = 80.625s khớp `content.json.total` 80.62; trích khung thật bằng ffmpeg từ mp4 mới ở 1.5, 5.0, 8.0, 11.0, 15.0, 24.0, 29.0, 36.5, 40, 42, 52, 60, 65, 67.5, 72.5, 75, 79s (nhịp 1, 2, 3, 4, 5, 6, 7, 9, 10, 11, 12, 13, 14, 15, 16, outro) và NHÌN từng khung; đối chiếu content.json (17 hàng) và `captions/ds31.vi.srt` (28 cue) với VO trong `script.vi.md`; chạy lại lệnh bible §6.
- **Độ dài:** `awk -F'|' '/^\| [0-9]/{print $4}' script.vi.md | wc -w` → **310**; header script ghi 310 (đo 2026-11-03). Khớp (V4-4 phần số đã khắc phục).

### Xác nhận V4-1..V4-3 bằng khung hình thật

| Mã | Kết quả nhìn khung | Verdict |
|---|---|---|
| V4-1 | Khung 24.0s (nhịp 6): hai sổ ghi "Sổ đình" / "Xóm Gốm"; trong sổ trái "hỏi xóm Gốm", sổ phải "Quầy gốm: đầu bến", dưới "dùng đến ngày…". Không còn "Làng Gốm"/"hỏi làng". Overlay đầu khung "Người đưa tin: chép lại, quá ngày hỏi lại" khớp. Sổ đình không chứa chỗ quầy nào (đúng script). Chữ không bị xén | **Đã khắc phục** |
| V4-2 | Khung 5.0s (nhịp 2): cartouche "Năm xóm"; nhãn nhỏ Gốm, Chè, Chợ (nhà trung tâm), Chài, Lụa. Không còn "Đình Sinh" làm nhãn xóm. Phụ đề "Làng giờ có năm xóm. Cam giờ trông trạm thư." Không có số dân | **Đã khắc phục** |
| V4-3 | mp4 18:19 mới hơn art.js (17:42), main.js (17:35), content.json (18:18); nội dung hình khớp bản mới | **Đã khắc phục** |

### Soát chữ trên hình mọi nhịp (season-2 §1)

- Không thấy "thị trấn", "vùng Đình Sinh", "cả vùng", "làng bên/khác", số dân, "trưởng làng" ở bất kỳ khung nào; grep captions/content.json/main.js/art.js cũng sạch.
- "Làng" chỉ xuất hiện đúng chỗ: "Làng giờ có năm xóm" (cả Đình Sinh), "Khác với làng" (nhịp 14 cố định bible), "Làng hư cấu" (disclaimer). Các xóm đều gọi "xóm".
- Nhịp 1, 3, 4, 5, 7, 9, 10, 11, 12, 13, 14, 15, 16: chữ trên hình khớp overlay trong script (nhịp 9, 12, 13 hiển thị theo từng đoạn overlay; nhịp 14 chữ "ở đâu"/"chọn đường" khớp). Nhịp 11 hình ba tầng `.` / `com` / `example.com`, hai mũi tên "hỏi chỗ kia", `authoritative` ở tầng dưới: đúng. Không có chữ "nơi duy nhất". Nhịp 15 cartouche câu kết đúng nguyên văn; nhịp 16 "Tập sau: Quầy mở rồi lại đóng". Cụ Bá không hiện (không vi phạm, xem V4-5).
- Không có lỗi chữ sai chính tả/dấu quan sát được trên các khung đã xem.

### Captions và content.json

- `content.json` 17 hàng (16 nhịp + outro): `text` khớp từng chữ với cột VO của script; `tts_text` nhịp 8 phiên âm "đi-en-ét" chỉ cho TTS, không lên hình. `asr_diffs` là sai khác ASR kiểm tra, không phải chữ hiển thị.
- `ds31.vi.srt` 28 cue: nội dung khớp VO script + câu outro "Follow kênh và ấn thích để không bỏ lỡ video mới!" (đúng `outro.vi.txt`). Cue 80.6s; cue cuối kết thúc 01:20,06. Dấu ngoặc kép trong phụ đề là `"` thẳng, trong script là cong: không ảnh hưởng.

### Lỗi vòng này

| # | Vị trí | Vấn đề | Mức độ | Đề xuất |
|---|---|---|---|---|
| V5-1 | Nhịp 6 (khung 24.0s) | Ô chữ nhật bên cạnh đồng hồ cát (bản chép "dùng đến ngày…" của người đưa tin) để trống, không chữ | minor, thẩm mỹ | QA cân nhắc; không ảnh hưởng độ chính xác |
| V5-2 | Nhịp 9, 14 | Hộp "địa chỉ IP" (nhịp 9) và ô dưới "ở đâu" (nhịp 14) để trống | minor, thẩm mỹ | Như trên |
| V5-3 | Phụ đề dài ngắt giữa câu (vd. "Địa chỉ cho" / "DNS cho biết địa") | Phụ đề cắt cụm 2 dòng, người xem thấy câu dở ở vài khung | minor, QA | QA/storyboarder xem lại cách ngắt |
| V4-5 | Cụ Bá không có trên hình nhịp 5 | Giữ nguyên là minor, người quyết | minor | Người quyết |
| V4-6, V4-7 | Tài liệu nội bộ cũ (`brief.md`, `sources.md`, `notes.md`, `TREATMENT.md`, `qa.md` 29), ds32 script, outline-s2 hàng 31 | Chưa rà lại vòng này (ngoài phạm vi yêu cầu); coi như còn mở | minor | Xử lý trước ds32; `qa.md` phải do QA chạy lại |

### Tổng kết v5

- Blocker: **0** · Major: **0** · Minor: 3 mới (V5-1..V5-3) + V4-5..V4-7 còn mở.
- V4-1, V4-2, V4-3 đã khắc phục (xác nhận bằng khung thật). Script/VO/phụ đề/content.json khớp, 310 âm tiết, DNS không đổi so với v4.
- **Verdict v5: passed.** `gates.fact_check` = passed. QA gate là bước riêng (qa.md chưa chạy lại, vẫn mô tả bản cũ).
- **Người quyết:** (1) thêm cụ Bá vào hình nhịp 5 hay để nguyên; (2) khi nào cập nhật ds32 (V4-7); (3) có làm đầy các ô trống V5-1/V5-2 không.


## Re-check v6, 2026-11-03 (sau sửa lời nhịp 3-4 v2.4, thu lại VO, dựng lại video)

- **Phương pháp:** mốc file (srt 18:41, content.json 18:41, mp4 18:42, art.js 17:42, main.js 17:35: mp4 mới nhất); `ffprobe` mp4 = 82.04s, `content.json.total` = 82.06; tự tải lại IEN 19; so khớp tự động `content.json.beats[].text` với cột VO của script (16 nhịp + outro: khớp từng chữ, khác biệt duy nhất là dấu `**` markdown ở nhịp 8; `tts_text` "đi-en-ét" chỉ cho TTS); trích khung từ mp4 mới ở 3.0, 6.6, 8.0, 9.5 (nhịp 3, mốc 6.04-10.02s), 10.6, 12.0, 13.8 (nhịp 4, mốc 10.02-14.40s), 16.0 (nhịp 5) và NHÌN từng khung.
- **(1) Ẩn dụ nhịp 3-4:** đạt (xem dòng #3 ở bảng trên). Tên != địa chỉ != đường đi: nhịp 3 tách tên và chỗ quầy; nhịp 4 địa chỉ đổi; "đường" chỉ xuất hiện ở nhịp 14 đúng vai routing. Không ngụ ý sai về DNS. Bản v2.4 còn tốt hơn bản cũ: "ông Sành dời quầy" (thực thể được đặt tên tự đổi chỗ) rõ hơn "xóm Gốm dời quầy", và bỏ được tiền đề "xóm dời cả quầy" dễ lẫn với zone.
- **(2) Chữ trên hình vs VO nhịp 4:** overlay "Quầy dời — ai nhớ chỗ cũ thì lạc" vs VO "Ai qua chỗ cũ thì gặp quầy trống": lệch nhẹ (hình nói người *nhớ* chỗ cũ, lời nói người *qua* chỗ cũ). Ghi minor V6-1, KHÔNG sửa theo yêu cầu. Không mâu thuẫn: người nhớ chỗ cũ là tập con của người qua chỗ cũ.
- **(3) Khung hình:** nhịp 3 (6.6/8.0/9.5s): tiêu đề "Thư ghi tên — chỗ quầy thì tự nhớ", lá thư "Gửi ông Sành", người đưa tin, quầy gốm; phụ đề "Thư chỉ ghi: gửi ông Sành. Ông / Sành" rồi "ở quầy nào, người đưa tin tự nhớ." Nhịp 4 (10.6/12.0/13.8s): tiêu đề "Quầy dời — ai nhớ chỗ cũ thì lạc", quầy cũ gạch X, ông Sành (tạp dề đen đỏ) bên quầy mới, phụ đề "Rồi ông Sành dời quầy đi chỗ khác." rồi "Ai qua chỗ cũ thì gặp quầy trống." Chữ đúng chính tả và dấu, không bị xén. Nhịp 5 (16.0s): "Một cuốn sổ chung ở đình", phụ đề đúng; không số dân/"thị trấn".
- **(4) Captions/content.json:** `ds31.vi.srt` 30 cue; VO nhịp 3-4 khớp script (cue 3-6) và các cue 1-30 khớp VO toàn tập + outro. `content.json` 17 hàng khớp script. Dấu ngoặc kép thẳng/cong không ảnh hưởng.
- **(5) Lệnh bible §6:** `awk -F'|' '/^\| [0-9]/{print $4}' script.vi.md | wc -w` -> **318**; header script ghi 318 (đo 2026-11-03), <= trần 330. Khớp.
- **(6) Nhịp khác và season-2 §1:** nhịp 1, 2, 5-16 không đổi lời (so khớp content.json); DNS/TTL/zone không bị ảnh hưởng. Grep script/captions/content.json: không "thị trấn", "trưởng làng", "làng bên", "cả vùng", số dân (chỉ chữ "không số dân" trong ghi chú visual). "Làng" chỉ ở "Làng giờ có năm xóm", "Khác với làng"; các nơi khác gọi "xóm". Sổ chung do cụ Bá chốt (ghi chú script); lời/hình không có câu nào cho thấy ai khác quyết.

### Lỗi vòng này

| # | Vị trí | Vấn đề | Mức độ | Đề xuất |
|---|---|---|---|---|
| V6-1 | Nhịp 4 | Overlay "ai nhớ chỗ cũ thì lạc" lệch nhẹ VO "Ai qua chỗ cũ" (xem trên) | minor | Người quyết; không sửa theo yêu cầu |
| V6-2 | Nhịp 3-4 (hình) | Visual trong script mô tả bong bóng ý nghĩ quầy gốm (nhịp 3) và "hai người đưa tin cầm thư nhìn nhau ở chỗ cũ" (nhịp 4); video thật không có: nhịp 3 chỉ có người đưa tin + quầy, nhịp 4 chỉ có quầy cũ gạch X + ông Sành. Ý "người nhớ chỗ cũ đi lạc" chỉ có ở chữ tiêu đề, không có người đi lạc trên hình | minor | Người quyết/QA; không ảnh hưởng độ chính xác |
| V6-3 | Phụ đề nhịp 3 | Cue 3 kết "Ông" / cue 4 mở "Sành": tên "ông Sành" bị chẻ đôi trên hai khung (6.6s thấy "Ông / Sành" ở dòng cuối) | minor, QA | Ngắt cue sau "Sành." (cùng loại V5-3) |
| V5-1..V5-3, V4-5..V4-7 | như v5 | V5-1, V5-2 (ô trống), V5-3 (ngắt phụ đề) chưa xử lý, không xem lại vòng này; V4-5 (cụ Bá không hiện hình), V4-6/V4-7 (tài liệu nội bộ cũ, ds32, outline-s2) còn mở | minor | Như v5 |

### Tổng kết v6

- Blocker: **0** · Major: **0** · Minor mới: 3 (V6-1..V6-3) + các minor v5 còn mở.
- **Verdict v6: passed.** `gates.fact_check` = passed. `qa.md` không bị sửa; QA phải chạy lại (VO/hình nhịp 3-4 đã đổi).
- **Người quyết:** (1) V6-1: để "ai nhớ chỗ cũ" trên hình hay đồng bộ với VO; (2) V6-2: thêm hình người đưa tin lạc ở nhịp 4 hay để nguyên; (3) các điểm mở từ v5 (cụ Bá nhịp 5, ô trống, ds32).
