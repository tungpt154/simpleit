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
| 1 | "Làng bắt đầu buôn bán với các làng khác. Và thư bắt đầu đi lạc." + on-screen | Hook (nhịp 1) | ASSUMPTION | — | Nhịp 3–4 chứng minh (thư chỉ ghi tên, quầy dời, người nhớ chỗ cũ đi lạc). Vế đầu lặp đúng teaser ds30 nhịp 15 | — | — |
| 2 | "Vùng Đình Sinh, năm ấy có năm làng. Cam, người đưa tin năm nào, giờ trông trạm thư." | Nhịp 2 | ASSUMPTION | — | Hư cấu. Biến thể câu mốc đúng season-2 §3. Cam trông trạm thư khớp season-2 §4. "Năm làng" (nhịp 2, 6) và "bốn làng" (nhịp 5, sổ đình 4 dòng) nhất quán: thị trấn + 4 làng | — | (xem #M1: có thể cắt "người đưa tin năm nào") |
| 3 | Thư chỉ ghi tên; người đưa tin tự nhớ chỗ quầy; quầy dời thì người nhớ chỗ cũ lạc | Nhịp 3–4 | ASSUMPTION | (S6) | Ẩn dụ đúng: tên không gắn cứng với địa chỉ, địa chỉ của một tên có thể đổi (IEN 19: "the address (or addresses) associated with a particular name may change over time"). Chuyện dùng "chỗ quầy", không dùng "đường" | — | — |
| 4 | Sổ chung ở đình; làng nào đổi cũng phải báo đình; sổ chép không kịp | Nhịp 5 | ASSUMPTION | (S1 §2.1) | Ẩn dụ khớp HOSTS.TXT ở NIC | — | — |
| 5 | Sổ đình chỉ ghi "hỏi làng Gốm"; làng Gốm tự giữ trang, tự ghi "dùng đến ngày…"; người đưa tin chép lại, quá ngày thì hỏi lại | Nhịp 6 | ASSUMPTION | (S1 §2.3, §3.6, §4.2, §4.2.1; S3) | Ánh xạ đúng: referral/NS ở vùng cha, dữ liệu authoritative ở vùng con, TTL do **bên giữ bản gốc** đặt (RFC 1034 §2.3 "The distributor sets the timeout value and the recipient … is responsible for performing the refresh"). Visual ghi rõ sổ đình **không** có dòng chỗ quầy nào → đúng ⚠ "không phải sổ trung tâm" | — | — |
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
| 20 | "Nhưng rồi… quầy làng Gốm mở theo mẻ lò, hết hàng là đóng." · **Tập sau:** Quầy mở rồi lại đóng | Teaser (nhịp 16) | ASSUMPTION | (S1 §2.3, §3.6) | Chỉ nêu vấn đề của làng (quầy đổi nhanh), không có VO kiểu "DNS chậm". ⚠ "không ngụ ý DNS không xử lý được thay đổi nhanh" đạt; thêm vào đó dòng "định đổi thì hạ TTL từ trước" ở nhịp 13 cho thấy DNS có cách xử lý | — | — |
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
| 5 | "…chỗ quầy **cả** bốn làng… **Làng nào** đổi gì cũng phải báo đình." | "…chỗ quầy bốn làng… Đổi gì cũng phải báo đình." | −3 |
| 6 | "Năm làng bàn lại. Sổ đình chỉ ghi: muốn tìm quầy làng Gốm, hỏi làng Gốm." | "Sổ đình chỉ ghi: quầy làng Gốm, hỏi làng Gốm." | −6 |
| 7 | "…hơn; quầy dời rồi, ai cầm trang cũ…" | "…hơn; ai cầm trang cũ…" | −3 |
| 10 | "…một tệp chung do một nơi giữ, máy nào cũng tải về. Ai đổi gì cũng phải chờ nơi ấy sửa." | "…một tệp chung, máy nào cũng tải về. Đổi gì cũng phải chờ nơi giữ tệp sửa." (vẫn giữ ý "một nơi giữ", S1 §2.1) | −4 |
| 11 | "Hỏi tên của vùng dưới" | "Hỏi tên vùng dưới" | −1 |
| 12 | "Mỗi bản ghi có TTL — được nhớ tối đa bao lâu — do bên giữ bản ghi đặt." | "Mỗi bản ghi có TTL, hạn nhớ tối đa, do bên giữ bản ghi đặt." (giữ chữ "tối đa") | −4 |
| 14 | "DNS cho biết địa chỉ, không chỉ đường. Chọn đường…" | "DNS chỉ cho biết địa chỉ; chọn đường…" (đồng thời sửa #18) | −2 |
| | | **Tổng** | **−30 → 322** (đã chạy lệnh) |

Nếu muốn giữ "người đưa tin năm nào" ở nhịp 2 (nối mùa 1), bỏ dòng cắt nhịp 2 → **327**, vẫn ≤ 330 nhưng chỉ dư 3. Scriptwriter tự chọn câu chữ. Sau khi sửa, **chạy lại lệnh, ghi kết quả vào header**, đọc thử và bấm giờ (outro tính riêng ~3s).

## Đơn giản hoá (scriptwriter nhờ kiểm)

- **S-1 "DNS tra từ tên ra địa chỉ"** (nhịp 9). Chấp nhận, không lỗi. DNS ánh xạ tên sang các bản ghi; tra địa chỉ (A/AAAA) là việc phổ biến nhất và là việc duy nhất tập này dạy. Câu không nói "chỉ" trả địa chỉ, nên không loại trừ các loại bản ghi khác (brief để ngoài phạm vi). On-screen dùng "`địa chỉ IP`" chung chung, không gắn IPv4, nên không sai với AAAA. Không cần thêm chữ (độ dài đang vượt).
- **S-2 Chuyện 2 tầng (đình → làng Gốm) so với thực tế ≥ 3 tầng.** Chấp nhận, không thành sai, vì: (a) "hỏi hai nơi" chỉ có ở phần chuyện (nhịp 7, ASSUMPTION); phần Engineering không nói con số tầng; (b) hình nhịp 11 vẽ đủ ba tầng `.` → `com` → `example.com`, khớp E1 (fact-checker chạy lại, xem Code); (c) RFC 1034 §4.2 cho phép "nested delegations", ẩn dụ "vùng trên chỉ đáp hỏi chỗ kia" đúng ở mọi tầng. Còn một điểm nhỏ ở hình: xem #13 (đặt sổ đình cạnh cả hai tầng trên). Ghi chú thêm, không bắt buộc lên video: thực tế resolver cache cả thông tin uỷ quyền (RFC 1034 §5.3.3 bước 4b; E1: NS của `com` TTL 172800), nên phần lớn lượt tra không phải đi lại từ root.
- **S-3 "Resolver, bên đi hỏi" + người đưa tin = resolver.** Chấp nhận. Khớp vai recursive resolver (RFC 9499: stub "depend on a recursive resolver"; recursive "expected to cache the answers it receives").

## Kiểm từng ⚠ hàng 31 (outline-s2 "Ghi chú cho người viết"; season-2 §2.5)

| ⚠ | Kết quả | Ở đâu |
|---|---|---|
| DNS trả địa chỉ, không chỉ đường (K1) | **đạt** | Nhịp 9 (tên/địa chỉ), 14 ("chọn đường là việc của định tuyến", S6/S8). Câu kết dùng "chỗ ở". Phần chuyện dùng "chỗ quầy", không dùng "đường". Chỉ còn lỗi diễn đạt nghe nhầm ở nhịp 14 (#18, minor) |
| DNS là phân cấp/uỷ quyền, không phải một sổ trung tâm | **đạt** | Nhịp 5 → 6 (sổ chung bị thay bằng sổ "hỏi làng nào"), 10 (HOSTS.TXT là cách cũ), 11 (zone, delegation, authoritative). Visual nhịp 6: sổ đình không có dòng chỗ quầy nào. Lưu ý hình #12, #13 (minor) |
| TTL là mức tối đa | **đạt** | Nhịp 12 VO "tối đa" + on-screen in đậm. Nhịp 13 "có thể dùng tới hết hạn" (S4 §8) |
| Không ngụ ý DNS không xử lý được thay đổi nhanh | **đạt** | Teaser chỉ nói quầy mở/đóng theo mẻ, không có VO "DNS chậm". Nhịp 13 có "định đổi thì hạ TTL từ trước" (RFC 1034 §3.6). Phần chuyện dùng "dùng đến ngày…" làm đơn vị truyện; Engineering không nêu đơn vị/giá trị TTL (đúng brief) |
| TTL nghĩa là bản ghi cũ vẫn được dùng tới hạn; đổi DNS không có hiệu lực ngay | **đạt** | Nhịp 7, 13. On-screen nhịp 13 nên thêm "ở mọi nơi" (#17, minor) |

## Tính liên tục

- **ds30 → ds31:** ds30 nhịp 15 VO "Nhưng rồi… làng bắt đầu buôn bán với các làng khác…", on-screen "**Mùa 2:**", hình toàn cảnh đường nối sang làng mới, xe hàng. ds31 nhịp 1 lặp đúng vế đó, nhịp 2 nối khung toàn cảnh có xe hàng. **Khớp.**
- **ds31 → ds32:** teaser ds31 "quầy làng Gốm mở theo mẻ lò, hết hàng là đóng" ↔ hook ds32 "Trang sổ ghi quầy này đang mở. Quầy đã đóng từ hôm qua." và ds32 nhịp 2 "Làng Gốm tự giữ trang ghi chỗ các quầy của mình, chép tay" (đúng hình trang ghi của ds31 nhịp 6). **Khớp.** Ghi chú cho fact-check ds32 (không phải lỗi ds31): trang ở ds31 ghi **chỗ quầy + hạn dùng**, không ghi trạng thái "đang mở". ds32 thêm "đang mở" thì phải giữ ⚠ ds32 (TTL ≠ lease, "chép tay" là vấn đề cập nhật tay, không phải DNS chậm).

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
- [x] Nhân vật: tên làng theo nghề, trưởng làng gọi theo vai (season-2 §3, §4). Không làng nào bị gán xấu.

## Nguồn
- 11 nguồn hạng A + E1. Mỗi giải pháp có ≥ 1 nguồn A (season-2 §2.1): sổ "hỏi làng nào" → S1 §4.2.1/§4.3.2, S3; trang của làng Gốm → S1 §4.1/§4.2; TTL + cache → S1 §2.3/§3.6/§5.1, S2, S3, S4; cái giá → S1 §2.3/§3.6/§5.1; nhịp "Khác với làng" → S6, S7, S8, S1 §2.2. **Đạt.**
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
