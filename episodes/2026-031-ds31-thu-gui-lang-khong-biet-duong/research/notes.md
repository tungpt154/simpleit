# Notes — 2026-031-ds31-thu-gui-lang-khong-biet-duong

> Researcher, 2026-11-01. Nguồn: `sources.md` (S1–S11, E1). Mọi nguồn đã tải nguyên văn và đọc. Không viết script ở đây.

## 1. Tóm tắt dễ hiểu

- **Tên khác địa chỉ.** Tên (vd. `example.com`, "ông Gốm") cho biết *mình tìm ai*; địa chỉ cho biết *người đó ở đâu*; còn *đi đường nào tới đó* là chuyện thứ ba (route). Cả ba là ba thứ khác nhau [S6, S7]. DNS được thiết kế để tên **không** phải chứa địa chỉ hay đường đi [S1 §2.2]; DNS ánh xạ tên sang các bản ghi, ví dụ bản ghi A = một địa chỉ IP [S1 §3.6, S2 §3.4.1]. Một tên có thể có nhiều địa chỉ [S2 §3.4.1, E1], và địa chỉ của một tên có thể đổi theo thời gian [S6].
- **Trước DNS: một cuốn sổ chung.** Mọi máy trên mạng tải về một file `HOSTS.TXT` do một nơi (NIC) giữ [S1 §2.1, S9]. Khi mạng lớn: chép file tới mọi máy tốn băng thông tăng theo **bình phương** số máy; các tổ chức tự quản tên của mình nhưng **phải chờ NIC sửa file** thì thay đổi mới tới được cả mạng [S1 §2.1]. → đúng cảnh "làng nào đổi gì cũng phải báo đình, sổ chép không kịp".
- **DNS phân cấp & uỷ quyền.** Dữ liệu chia thành các **vùng (zone)**; một tổ chức nhận quyền quản một nhánh cây tên và **tự sửa** dữ liệu của mình, hoặc **uỷ quyền tiếp** nhánh con cho nơi khác [S1 §4.2]. Vùng cha chỉ giữ bản ghi NS "nhánh này do máy chủ nào giữ" (kèm địa chỉ để tới hỏi — glue) — những dòng đó **không** phải dữ liệu gốc của vùng cha [S1 §4.2.1, S3 Delegation]. Hỏi một máy chủ về tên không thuộc vùng nó giữ → nó trả **referral** ("hỏi chỗ kia") chứ không trả đáp án [S1 §4.1, §4.3.2 bước 3b; S3 Referrals]. Chỉ máy chủ **authoritative** của vùng mới trả lời bản ghi của tên trong vùng ấy [S1 §4.1, §4.2]. Demo E1: root → `com` → `example.com` → mới có địa chỉ.
- **TTL và cache.** Mỗi bản ghi mang một **TTL** (tính bằng giây) = thời gian tối đa được giữ bản chép trong cache trước khi phải hỏi lại nguồn [S1 §3.6, S2 §3.2.1]. TTL **do người quản vùng gốc đặt** [S1 §3.6]; "người phát đặt hạn, người nhận tự lo hỏi lại" [S1 §2.3]. Resolver xem cache trước, có thì dùng, không thì đi hỏi và **cất cả đáp án lẫn thông tin uỷ quyền** vào cache [S1 §5.3.3]. Demo E1: authoritative trả TTL 300; resolver trả 235 / 69 / 21 → bản chép đang đếm ngược.
- **Vì sao đổi địa chỉ không có hiệu lực ngay.** DNS cố ý chọn "luôn hỏi được" hơn "mọi bản chép cùng mới ngay": thay đổi "thấm dần" ra các bản chép, không có cơ chế bảo đảm mọi bản cùng đổi một lúc [S1 §2.3]. Ai đã chép bản cũ thì vẫn dùng bản cũ tới hết TTL. Muốn đổi ít lộn xộn: **hạ TTL trước khi đổi**, đổi xong thì nâng lại [S1 §3.6].
- **Cái giá.** Phải hỏi qua nhiều nơi nên thời gian tra cứu "từ mili-giây đến vài giây" [S1 §5.1]; cache bù lại — mục tiêu quan trọng của resolver là trả lời phần lớn câu hỏi từ cache để bớt chờ mạng và bớt tải máy chủ [S1 §5.1]; cache dùng chung cho nhiều người hiệu quả hơn [S1 §5.1]. Đổi lại: dữ liệu có thể cũ tới hết TTL [S1 §2.3, §3.6]. Đây là trade-off mà RFC nói "nguồn dữ liệu nên là bên quyết" [S1 §2.2] — tức bên giữ bản ghi chọn TTL ngắn (tươi, nhiều lượt hỏi) hay dài (ít hỏi, cũ lâu).

## 2. Khẳng định dự kiến trong brief — kết quả

| # | Khẳng định (brief) | Kết quả | Nguồn | Ghi chú |
|---|---|---|---|---|
| 1 | Tên và địa chỉ là hai thứ khác nhau; DNS ánh xạ tên sang bản ghi (vd. địa chỉ) | **verified** | S1 §2.2, §3.6; S2 §3.4.1; S6; S7 | Nhưng *Ý chính* của brief viết "địa chỉ (đường đi)" → **sai**, xem §5. |
| 2 | DNS phân cấp; vùng uỷ quyền phần dưới cho nơi khác; authoritative trả lời cho tên của vùng | **verified** | S1 §4.1, §4.2, §4.2.1, §4.3.2; S3; E1 | |
| 3 | Trước DNS, HOSTS.TXT tập trung không theo kịp khi mạng lớn (RFC 1034 phần giới thiệu) | **verified** | S1 **§2.1**; S9 | Vị trí chính xác là RFC 1034 **§2.1** "The history of domain names" (outline ghi "§2" — chấp nhận được, nên ghi §2.1). |
| 4 | TTL do bên giữ bản ghi đặt; resolver được phép cache tới hết TTL, nên thay đổi không có hiệu lực ngay ở mọi nơi | **verified** (có sắc thái) | S1 §2.3, §3.6; S2 §3.2.1; S4 §8; S5 | "Được phép", không "bắt buộc": resolver có thể bỏ sớm hoặc đặt trần TTL [S4]; khi không hỏi lại được nguồn, resolver có thể dùng tạm bản quá hạn [S5]. |
| 5 | Cái giá: tra qua nhiều nơi tốn thời gian (cache bù lại); dữ liệu cũ tới hết TTL | **verified** | S1 §2.3, §3.6, §5.1 | Không dùng số ms cụ thể. |

Không có khẳng định nào trong brief bị **unsupported**; một cách diễn đạt trong *Ý chính* (địa chỉ = đường đi) bị nguồn A **bác** → phải sửa (§5).

## 3. Ánh xạ làng → kỹ thuật (đối chiếu outline hàng 31)

| Trong làng (outline) | Kỹ thuật | Khớp? | Nguồn |
|---|---|---|---|
| Thư ghi "gửi ông Gốm" | tên (domain name) | khớp | S1 §2.2, S6 |
| Mỗi người đưa tin tự nhớ đường; làng dời quầy thì đi lạc | địa chỉ gắn cứng ở phía người dùng; địa chỉ của tên đổi theo thời gian | khớp (nên đổi "đường" → "chỗ quầy", xem §5) | S6 |
| Chép hết vào một cuốn sổ ở đình; làng nào đổi cũng phải báo đình; chép không kịp | HOSTS.TXT ở NIC | khớp | S1 §2.1, S9 |
| Sổ ở đình chỉ ghi "muốn tìm quầy làng Gốm thì hỏi làng Gốm" | vùng cha giữ NS (+ glue), trả referral | khớp | S1 §4.2.1, §4.3.2; S3 |
| Chính làng Gốm giữ trang của mình, tự sửa | authoritative server của zone; tổ chức "unilaterally change the data in the zone" | khớp | S1 §4.1, §4.2 |
| Làng Gốm tự ghi "dùng đến ngày…" | TTL do người quản vùng đặt | khớp | S1 §2.3, §3.6 |
| Người đưa tin chép lại, quá ngày thì hỏi lại | resolver cache, hết TTL thì hỏi lại | khớp (sắc thái S4, S5) | S1 §5.3.3; S2 §3.2.1 |
| Đường đổi thì có người vẫn đi đường cũ tới hạn | dữ liệu cũ trong cache tới hết TTL | khớp | S1 §2.3, §3.6 |
| Hỏi qua hai nơi lâu hơn | tra cứu qua nhiều máy chủ tốn thời gian | khớp; thực tế thường ≥ 3 tầng (root → `com` → vùng) | S1 §5.1; E1 |

Lưu ý ds17: ở bảng giá ds17, **người chép** tự quyết khi nào xoá (mỗi sáng). Ở DNS, hạn do **bên giữ bản gốc** ghi lên chính bản ghi [S1 §2.3, §3.6] — khớp đúng chi tiết "làng Gốm tự ghi 'dùng đến ngày…'". Scriptwriter nên giữ chi tiết này (đừng để người đưa tin tự chọn hạn).

## 4. Nhịp "Khác với làng ở chỗ…" — các phương án có nguồn

- **K1 (khuyến nghị): DNS chỉ trả *địa chỉ*, không chỉ *đường*.** "Khác với làng ở chỗ: DNS chỉ cho biết quầy ở đâu, không chỉ đường; tìm đường là việc của phần khác trong mạng (định tuyến)." Nguồn: S6 (name/address/route là ba thứ), S7, S8 §1.4 ("The selection of a path for transmission is called routing"), S1 §2.2. Phương án này đồng thời chữa chỗ "địa chỉ (đường đi)" của brief.
- **K2: Mỗi vùng phải có ít nhất hai máy chủ giữ cùng dữ liệu** — làng chỉ có một trang ở làng Gốm. Nguồn: S1 §4.1 ("we require every zone to be available on at least two servers"), S1 §2.3, S3 (Zone).
- **K3: Cây tên có nhiều tầng** — đình không biết thẳng làng Gốm; thật ra root chỉ biết `com`, `com` mới biết `example.com`. Nguồn: S1 §4.2 ("nested delegations"), E1.
- **K4: Hạn tính bằng giây, tra cứu mất mili-giây** chứ không phải ngày đường. Nguồn: S1 §3.6 ("in units of seconds"), §5.1.

Chọn **một** (bible: một câu, 3–5 giây). K1 có lợi nhất về độ chính xác.

## 5. Đề xuất sửa brief / outline

1. **[major] Brief *Ý chính*: "tên (ông Gốm) khác địa chỉ (đường đi)".** Địa chỉ ≠ đường đi [S6, S7, S8]. DNS trả địa chỉ (ở đâu), không trả route. Đề xuất: "tên (ông Gốm) khác địa chỉ (quầy ở đâu)". Tương tự outline cột giải pháp "trang **đường đi** tới các quầy" → "trang ghi **chỗ các quầy**" (vd. "quầy số 3, đầu bến"). Nếu muốn giữ hình người đưa tin "nhớ đường" trong phần chuyện cho tự nhiên, thì bắt buộc dùng K1 ở nhịp "Khác với làng" để không dạy sai.
2. **[minor] Câu kết nháp "Nhớ tên thì dễ. Nhớ đường thì phải biết lúc nào cần hỏi lại."** Cùng lỗi "đường" = địa chỉ. Gợi ý giữ ý: "Nhớ tên thì dễ. Nhớ chỗ ở thì phải biết lúc nào cần hỏi lại." (scriptwriter chỉnh).
3. **[minor] Brief khẳng định 3 / outline cột nguồn:** "RFC 1034 phần giới thiệu"/"§2" → ghi chính xác **RFC 1034 §2.1**.
4. **[minor] Brief khẳng định 4:** "resolver được phép nhớ tới hết TTL" đúng; tránh nói thành "resolver nhớ đúng tới hết TTL rồi tự động hỏi lại" như luật tuyệt đối — TTL là **tối đa** [S4 §8]; khi không hỏi lại được, có resolver dùng tạm bản quá hạn [S5]. Mức VO đơn giản "quá hạn thì hỏi lại" vẫn chấp nhận được (là hành vi bình thường theo S2 §3.2.1).
5. **[minor] Mầm tập sau (ds32) "Làng Gốm có quầy mở, quầy đóng mỗi ngày — trang chép tay không theo kịp."** Không được ngụ ý "DNS không xử lý được thay đổi nhanh": RFC 1034 §2.3 đã tính tới dữ liệu đổi "on the order of seconds or minutes", và TTL có thể đặt ngắn hoặc bằng 0 [S1 §3.6]. Câu teaser nói về "trang chép tay" và "quầy tự báo" là ổn; đừng thêm VO kiểu "DNS chậm quá nên…".

## 6. Kiểm các ⚠ của tập 31 (outline-s2 "Ghi chú cho người viết")

- ⚠ "DNS là phân cấp/uỷ quyền, không phải một sổ trung tâm" → **đúng**; chính RFC 1034 nói phải tránh cách "thu một bản đầy đủ nhất quán của cả cơ sở dữ liệu" và phải phân tán [S1 §2.2]. Sổ ở đình chỉ được ghi "hỏi ai", **không** chép trang của làng. Lưu ý vẽ: sổ đình không được có dòng địa chỉ quầy.
- ⚠ "TTL nghĩa là bản ghi cũ vẫn được dùng tới hạn — đổi DNS không có hiệu lực ngay" → **đúng** [S1 §2.3, §3.6; S2 §3.2.1]. Thêm sắc thái: tối đa chứ không bắt buộc [S4]; serve-stale [S5].

## 7. Ví dụ thực tế (cho mở đầu / hình nhắc)

- **HOSTS.TXT** (có thật, lịch sử Internet): một file ở máy SRI-NIC, mọi máy tải về bằng FTP [S9]; các tổ chức phải chờ NIC sửa file [S1 §2.1]. Có thể dùng làm câu đối chiếu sau phần chuyện: "Internet thời đầu cũng làm đúng như vậy: một file tên–địa chỉ chung, ai cũng tải về." — có nguồn, không cần năm cụ thể (nếu cần mốc: RFC 952 là 10/1985, RFC 1034 là 11/1987).
- **Demo E1** (tự chạy, có thật): `dig +trace example.com` cho thấy 3 lần "hỏi chỗ kia" trước khi có địa chỉ; hai bản ghi A; TTL gốc 300 và TTL trong cache nhỏ hơn. Dùng được cho hình nếu storyboard cần, chỉ với `example.com` [S10], không nêu tên nhà cung cấp.
- Không tìm/không dùng postmortem sự cố DNS cụ thể (brief để ngoài phạm vi tên sản phẩm; ví dụ mở đầu là chuyện làng theo series).

## 8. Hiểu lầm phổ biến & sắc thái (để không đơn giản hoá sai)

- **"DNS propagation" như là đẩy thay đổi đi khắp nơi** → sai hình ảnh. Không ai đẩy; các bản chép hết hạn rồi người giữ bản chép tự hỏi lại [S1 §2.3]. Không dùng con số "24–48 giờ" (không có nguồn).
- **Hạ TTL ngay lúc đổi là đủ** → không đủ: bản chép đã cầm TTL cũ vẫn giữ theo hạn cũ. RFC khuyên hạ TTL **trước** khi đổi [S1 §3.6] (suy luận từ định nghĩa: phải hạ trước ít nhất bằng TTL cũ — đây là suy luận, không phải câu trích).
- **TTL là thời hạn bắt buộc** → không; là **tối đa** [S4 §8, S3]; resolver có thể đặt trần [S4] và có thể dùng tạm bản quá hạn khi nguồn không trả lời [S5].
- **Máy chủ tên trung tâm (root) biết mọi tên** → không; vùng cha chỉ biết vùng con do ai giữ [S1 §4.2.1; E1].
- **Bản ghi NS ở vùng cha là dữ liệu gốc** → không; dữ liệu gốc của vùng con là ở vùng con [S1 §4.2.1; S3 Authoritative data]. (Chi tiết kỹ thuật, không cần lên video.)
- **TTL áp dụng cho cả máy chủ authoritative** → không; TTL là giới hạn cho cache; máy chủ authoritative làm mới theo chính sách của vùng [S1 §3.6]. (Không cần lên video.)
- **"Không có tên" cũng được nhớ** (negative caching) [S11] — ngoài phạm vi, chỉ để biết: tra một tên chưa có rồi mới tạo tên, có thể vẫn bị báo "không có" một lúc.
- **Ai đi hỏi:** trong làng, người đưa tin tự đi hỏi đình rồi hỏi làng Gốm (giống resolver đi hỏi lần lượt — iterative). Thực tế máy người dùng thường nhờ một recursive resolver đi hỏi giùm và resolver đó giữ cache chung cho nhiều người [S3 Stub resolver, Recursive resolver; S1 §5.1]. Đơn giản hoá "người đưa tin = resolver, sổ tay của người đưa tin = cache" là chấp nhận được.
- **Phạm vi:** không nói DNSSEC, anycast, giá trị TTL "chuẩn", loại bản ghi khác (brief). Demo E1 có tên nhà cung cấp trong output — **không** đưa lên màn hình.

## 9. Code

Không có code trên màn hình theo brief. Demo kiểm chứng ở `research/code/` (`dns_demo.py`, `output.txt`, `README.md`; DiG 9.10.6, Python 3, macOS; chạy 2026-10-31T21:18Z).

## Không tìm được nguồn (phải bỏ khỏi script)

- "Địa chỉ = đường đi" — bị S6/S7/S8 bác → sửa theo §5.1.
- Giá trị TTL "chuẩn"/"thường dùng" — không dùng.
- "Đổi DNS mất 24–48 giờ để lan truyền" — không có trong nguồn đã đọc → không dùng.
- Số đo thời gian tra cứu cụ thể (ms) — không dùng (chỉ dùng "từ mili-giây đến vài giây", S1 §5.1, nếu cần).
