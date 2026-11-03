# Notes — 2026-039-ds39-hai-xom-cung-sua-mot-mon-no

> Researcher, 2026-11-01. Nguồn: `sources.md` (S1–S11, E1). Mọi nguồn đã tải nguyên văn (curl; PDF qua `pdftotext`) và đọc trực tiếp, không qua công cụ tóm tắt. Không viết script ở đây.

## 1. Tóm tắt dễ hiểu

- **Nhiều nơi cùng được ghi (multi-leader / multi-master / peer-to-peer).** Mỗi nơi giữ một bản sao, nhận ghi ngay tại chỗ, rồi gửi thay đổi cho nơi khác **sau** (bất đồng bộ) [S3, S1 The Model/Timestamps, S2 Abstract + §1, S8 MREC]. Lợi: đường đứt vẫn ghi được, ghi ở gần thì nhanh [S1 Introduction, S2 §1]. Đây là thiết kế **cố ý**.
- **Xung đột ghi (write conflict).** Hai nơi sửa cùng một mục mà **không nơi nào thấy lần sửa của nơi kia trước** [S2 §4.2 "without one of them first observing the other's update"; S3 "Update-update"]. Lúc ghi, mỗi nơi đều báo "xong"; xung đột chỉ **lộ ra khi đồng bộ** [S3: "not detected when changes are committed at individual peers. Instead, they are detected when those changes are replicated"]. Có khi phát hiện lúc chẳng có ai ở đó [S2 §1].
- **Cách 1 — "ghi sau cùng thì thắng" (last-write-wins, LWW).** Mỗi lần ghi gắn một mốc giờ (+ tên nơi ghi để phân xử khi trùng giờ); khi gặp nhau, giữ bản có mốc lớn hơn [S1 Timestamps/Assignment; S3; S6; S8 "latest internal timestamp on a per-item basis"]. Mọi bản sao **hội tụ** về cùng một giá trị [S1 Consistency; S8 "eventually converge"] — nhưng lần ghi thua thì **mất** [S7 "will necessarily drop some writes"; S3 "lost update"; E1].
  - **"Sau cùng" theo đồng hồ của ai?** Theo đồng hồ của từng máy — mà đồng hồ có thể lệch. Ngay từ 1975, RFC 677 đã ghi: người dùng gán giá trị ở nơi này, sau đó gán giá trị mới ở nơi kia, rồi thấy **giá trị đầu** vẫn còn — vì đồng hồ hai nơi lệch đủ nhiều; xác suất có thể làm rất nhỏ nhưng "can never be zero" [S1 Conclusion]. Docs SQL Server: máy B chậm **một tuần** thì máy A thắng mọi xung đột, "even if objectively it was not last" [S3]. Cassandra: "correctness does depend on these clocks … NTP" [S6]. Riak: timestamp "always bear the risk of data loss" [S7]. → nối thẳng ds37 (trống lệch).
  - **Ngay cả đồng hồ đúng, LWW vẫn mất một lần sửa** (E1: không lệch thì giữ 12, mất 7). Đồng hồ lệch chỉ làm tệ hơn: có khi giữ nhầm bản cũ hơn.
- **Cách 2 — giữ cả hai, đánh dấu "cần xem" (multiple versions / siblings / conflicting revisions).** Hệ thống không vứt bản nào, giữ song song cho ứng dụng hoặc người gộp [S5 "both versions exist on both sides!"; S7 `allow_mult`; S4 §4.4]. Cái giá: phải có người/chương trình gộp; giữa lúc có xung đột và lúc gộp có một "khoảng hở" [S5 §2.3.6]; quên gộp thì coi như mất [S5 §2.3.1 "otherwise they will effectively have been lost"]; gộp kiểu "hợp lại" có thể làm món đã xoá sống lại [S4 §4.4 "deleted items can resurface"].
- **Cách 3 — gộp theo luật của ứng dụng (Bayou).** Mỗi lần ghi mang theo (a) **dependency check**: câu hỏi + kết quả mong đợi, sai thì là xung đột; (b) **merge procedure**: chương trình tự sửa khi có xung đột [S2 §4.2, §4.3]. Ví dụ ngay trong bài Bayou rất gần truyện: chuyển $100 khỏi tài khoản có $150 — điều kiện thật không phải "số dư vẫn là $150" mà là "còn ít nhất $100" [S2 §4.2]. Không tự gộp được thì ghi vào **sổ lỗi** để người xử lý sau [S2 §4.3]. Luật gộp phải tất định, không được đọc đồng hồ máy [S2 §5].
- **Vì sao "7" và "12" đều có thể sai.** Nếu nợ gốc là 10 (giả định): Đình Sinh ghi chị Lái trả 3 → 7; xóm Chài ghi chị Lái vay thêm 2 → 12. Số đúng là 9 — **không** bản nào bằng 9. Muốn gộp đúng phải biết bản gốc chung và từng thay đổi [S5 §2.3.7 merge kiểu Git dựa trên bản gốc; S2 §4.2; E1]. RFC 677 đã cố ý chỉ cho "gán giá trị", cấm kiểu "X := f(X)" vì sẽ cần khoá toàn hệ thống [S1 The Database]. → mầm tự nhiên cho ds40 (CRDT: mỗi làng ghi phần mình) và ds41 (sổ chỉ ghi thêm).

## 2. Khẳng định dự kiến trong brief — kết quả

| # | Khẳng định (brief) | Kết quả | Nguồn | Ghi chú |
|---|---|---|---|---|
| 1 | Multi-leader: nhiều node cùng nhận ghi và đồng bộ với nhau, có thể bất đồng bộ | **verified** (có sắc thái) | S3, S1, S2, S8; S10 (sắc thái) | "Có thể" là đúng chữ: MySQL Group Replication multi-primary vẫn cần **đa số đồng ý** trước khi commit, mất đa số thì dừng [S10]; DynamoDB MRSC đồng bộ, từ chối ghi đang tranh chấp [S8]. Truyện đang kể loại **bất đồng bộ** — nên nói rõ "mỗi nơi ghi trước, báo nhau sau". |
| 2 | Hai node sửa cùng mục đồng thời → write conflict, phát hiện khi đồng bộ | **verified** | S3 (nguyên văn), S2 §1 §4.2, S5, S4 §4.4 | "Đồng thời" nên hiểu là "không bên nào thấy lần sửa của bên kia" [S2 §4.2], không phải cùng một giây. Với hệ đồng bộ như MySQL GR thì phát hiện **lúc commit** [S10] — không thuộc truyện này. |
| 3 | LWW chọn bản timestamp lớn nhất, mất các lần ghi khác; timestamp có thể sai do clock skew | **verified** | S1, S3, S4 §6, S6, S7, S8; E1 | RFC 677 dùng cặp (giờ, mã nơi ghi) để phá hoà [S1]. Không nói "hệ thống nào cũng dùng giờ" (xem §5.3). |
| 4 | Giữ nhiều phiên bản (siblings) cho ứng dụng/người gộp; hoặc thủ tục gộp theo ứng dụng (Bayou: dependency check + merge procedure) | **verified** | S7 (siblings), S5, S4 §4.4; S2 §4.2–§4.3 | "Siblings" là chữ của Riak [S7]; CouchDB gọi "conflicting revisions" [S5]. Bayou: xung đột không tự gộp được → merge procedure ghi vào sổ lỗi cho người xem [S2 §4.3] — tức Bayou **gồm** cả "đánh dấu cần người xem". |
| 5 | Khác split brain (ds12): ở đây cố ý nhiều nơi ghi; split brain là lỗi khi hai bên cùng tưởng mình là nơi ghi duy nhất | **verified** | S11 (split brain trong hệ một primary: "both systems think they are the primary … data loss"); S3, S1, S2 (nhiều nơi ghi là thiết kế) | Câu "tranh nhau làm chủ" của outline ổn. Thêm sắc thái: hệ multi-leader vẫn có thể có lỗi khác (vd. mất bản ghi), nhưng không phải vì "hai bên cùng tưởng mình là chủ duy nhất". |

Không có khẳng định nào **unsupported**. Có ba chỗ diễn đạt cần chỉnh (§5).

## 3. Ánh xạ làng → kỹ thuật (outline hàng 39)

| Trong làng | Kỹ thuật | Khớp? | Nguồn |
|---|---|---|---|
| Đường sang xóm Chài ngập (ds13) | network partition | khớp | S1 The Model |
| Xóm Chài và Đình Sinh **được phép** cùng ghi sổ nợ chị Lái | multi-leader, bất đồng bộ | khớp | S3, S1, S2 |
| Cả hai sửa ô "số dư": 7 và 12 | write conflict (update-update) | khớp | S3, S2 §4.2 |
| Thông đường: hai số khác nhau | phát hiện khi đồng bộ | khớp | S3 |
| "Ghi sau cùng thì thắng" | LWW | khớp | S1, S3, S6, S7, S8 |
| "Sau cùng" dựa trên trống lệch (ds37) | clock skew làm LWW chọn nhầm | khớp | S1 Conclusion, S3, S6 |
| Giữ cả hai, đánh dấu "cần người xem" | multiple versions / siblings + manual merge | khớp | S5, S7, S2 §4.3 |
| "Chậm, tốn người" | cái giá của manual merge | khớp | S5 §2.3.6 (khoảng hở, sweeper dễ bị quên), S3 (dừng chờ người, khuyến nghị dựng lại nút từ bản sao lưu) |
| Mầm tập sau "cách ghi nào hai bên tự gộp được?" | CRDT (ds40) | khớp | S7 (Riak khuyên dùng Data Types có sẵn luật gộp), S2 §4.3 |

**Ghi chú hình:** mỗi ô sổ nên ghi kèm **trống canh lúc ghi** (giờ trống + tên xóm/nơi ghi), để cảnh LWW cho thấy "so giờ trống" — đúng hình RFC 677 (giờ, nơi ghi) [S1].

## 4. Nhịp "Khác với làng ở chỗ…" — các phương án có nguồn

- **K1 (khuyến nghị): Trong làng, thông đường thì ai cũng thấy hai con số; trong hệ thống, lúc ghi cả hai bên đều được báo "xong", và nếu dùng "ghi sau cùng thì thắng" thì bản thua thường biến mất lặng lẽ — không ai thấy hai số.**
  Gợi ý câu: "Khác với làng ở chỗ: máy không tự kêu lên khi thấy hai con số. Dùng 'ghi sau cùng thì thắng' thì một bản lặng lẽ biến mất."
  Nguồn: S3 (phát hiện khi đồng bộ, không phải lúc ghi; "lost update"; muốn biết phải bật conflict detection), S8 (DynamoDB "will resolve the conflict … converge … to the version created by the last write"), S5 §2.3.4 ("no indication as to whether other conflicting revisions exist"), S2 §1 (xung đột có thể được phát hiện "when no user is present"), S7 ("drop some writes").
  Lưu ý chữ: nói "thường" / "có thể" — SQL Server mặc định **dừng và báo lỗi** khi bật phát hiện [S3]; không được nói "hệ thống nào cũng lặng lẽ".
- **K2: Thế nào là "cùng sửa một ô" do hệ thống định, không phải lúc nào cũng rõ như ô số dư.** Hai người sửa hai ô khác nhau của cùng một tờ có thể bị coi là xung đột (CouchDB: Alice sửa email và số điện thoại ở hai máy → xung đột cả tài liệu [S5]); ngược lại Cassandra so từng cột nên không xung đột [S6]; còn Bayou chỉ ra hai lần ghi vào hai bản ghi khác nhau vẫn có thể xung đột theo nghĩa nghiệp vụ (hai cuộc họp trùng giờ cùng phòng) [S2 §4.1].
  Gợi ý: "Khác với làng ở chỗ: máy chỉ thấy 'cùng ô' hay 'khác ô'; hai ô khác nhau vẫn có thể cãi nhau." — hay nhưng khó nói gọn trong 3–5 giây.
- **K3: Máy không nhất thiết so giờ.** Có hệ chọn bản thắng theo một luật tất định không dính tới giờ (CouchDB "arbitrary … deterministic" [S5]; SQL Server chế độ cũ: nút có ID cao nhất [S3]; MySQL GR: bản được xếp trước thắng [S10]). Gợi ý: "Khác với làng ở chỗ: có hệ không so giờ mà định trước ai thắng." — đúng, nhưng làm loãng bài học LWW + trống lệch.

Chọn **một**. K1 sát bài học nhất (vì sao LWW nguy hiểm) và chỉ ra đúng chỗ ẩn dụ "thông đường thấy hai số" khác thực tế.

## 5. Đề xuất sửa brief / outline

1. **[major] Không bản nào trong hai số là "đúng" — kịch bản cần cho người xem hiểu điều này, hoặc ít nhất không ngụ ý ngược lại.** Ở cách 2 "giữ cả hai, đánh dấu cần người xem", người xem (người gộp) chỉ gộp đúng nếu biết **chuyện gì đã xảy ra** (nợ gốc bao nhiêu, ai trả/vay bao nhiêu) [S5 §2.3.7; S2 §4.2; E1]. Đề xuất scriptwriter: chốt nợ gốc (vd. 10 quan, `ASSUMPTION`) và lý do mỗi bên sửa (trả 3 / vay thêm 2) — để câu "chọn 7 hay 12 đều mất tiền" có cơ sở, và để mầm ds40/ds41 (ghi từng lần thay đổi) tự nhiên. Không bắt buộc nói số 9 trên VO; nếu nói thì phải dựng đủ dữ kiện.
2. **[minor] Brief khẳng định 1 / *Ý chính*: "multi-leader … có thể bất đồng bộ".** Đúng; nhưng trong VO đừng định nghĩa multi-leader là "đường đứt thì cả hai vẫn ghi được" như tính chất chung — có hệ multi-primary chặn ghi khi mất đa số [S10] hoặc từ chối ghi tranh chấp [S8 MRSC]. Nói: "mỗi nơi ghi trước, báo nhau sau".
3. **[minor] Brief khẳng định 3: "LWW chọn bản có timestamp lớn nhất".** Đúng với LWW. Không mở rộng thành "hệ thống tự chọn bản mới nhất" nói chung — xem K3 [S5, S3, S10]. Thêm: RFC 677 phá hoà bằng mã nơi ghi [S1] (không cần lên VO).
4. **[minor] Outline cột giải pháp: "Cách 2: giữ cả hai, đánh dấu 'cần người xem' (chậm, tốn người)".** Có nguồn [S5, S7, S3]. Bổ sung sắc thái để không phiến diện: không phải xung đột nào cũng cần người — nhiều kiểu gộp làm tự động được theo luật ứng dụng (Bayou merge procedure [S2 §4.3]; danh sách chỉ thêm → hợp lại [S5 §2.3.7]); "cần người xem" là khi không tự gộp được. Chính điều này dẫn tới mầm tập sau ("Có cách ghi nào hai bên tự gộp được?") — nên giữ.
5. **[minor] Outline cột nguồn: "Terry et al., 'Managing Update Conflicts in Bayou' (SOSP 1995)".** Đúng tên, đúng hội nghị (SOSP lần 15, 12/1995) [S2]. "CouchDB/Cassandra — chỉ minh hoạ": cả hai đã đọc [S5, S6]; lưu ý **Cassandra là leaderless**, không phải multi-leader — chỉ dùng để minh hoạ LWW phụ thuộc đồng hồ, không gọi là "CSDL multi-leader". Nguồn A sát multi-leader nhất là **SQL Server peer-to-peer** [S3] (định nghĩa + phát hiện khi đồng bộ + LWW + lệch đồng hồ, tất cả trong một trang) — đề xuất dùng S3 làm link hạng A trong caption.
6. **[minor] Brief *Ý chính*: "phải định trước cách phát hiện và gộp".** Đúng [S2 §4.1 "storage systems must provide means for an application to specify its notion of a conflict along with its policy for resolving conflicts"]. Câu kết nháp "Hai nơi cùng được ghi thì sớm muộn cũng ghi khác nhau" — "sớm muộn" là khẳng định mạnh; nguồn chỉ nói *có thể* xung đột [S3 "could conflict"], RFC 677: xác suất lạ "never be zero" [S1]. Với bài học series, chấp nhận được như câu kết (không phải định luật); nếu muốn chặt: "Hai nơi cùng được ghi thì sẽ có lúc ghi khác nhau."

## 6. Kiểm các ⚠ của tập 39 (outline-s2 "Ghi chú cho người viết")

- ⚠ **"multi-leader cố ý ≠ split brain ds12"** → **đúng**. Split brain: hệ được thiết kế **một** nơi ghi, nhưng hai nơi cùng tưởng mình là nơi đó → "confusion and ultimately data loss" [S11]; ds12 chữa bằng quorum/term/fencing. Multi-leader: nhiều nơi ghi là **thiết kế**, xung đột là chuyện dự tính trước và có luật xử lý [S3, S1, S2]. Gợi ý hình: ds12 = hai người giành **một** cuốn sổ chính; ds39 = **hai** cuốn sổ, mỗi cuốn có quyền ghi, đóng dấu/ghi rõ "được phép ghi". Tránh câu kiểu "lại một lần nữa hai bên cùng làm chủ".
  Sắc thái: cả hai đều có thể "mất dữ liệu", khác nhau ở chỗ ds39 thì mất là **do luật đã chọn** (LWW) — đây là điểm hay để nói.

## 7. Ví dụ thực tế (cho mở đầu / đối chiếu)

- **RFC 677 (1975)** — ví dụ có thật, cổ nhất tìm được: cơ sở dữ liệu người dùng cho đăng nhập TIP trên ARPANET, có bản sao ở mỗi nơi; dùng đúng luật "giữ bản mới nhất theo giờ" và chính tác giả đã cảnh báo đồng hồ lệch làm giá trị cũ thắng [S1]. Câu đối chiếu: "Từ năm 1975, những người làm mạng ARPANET đã ghi lại đúng chuyện này." — có nguồn.
- **CouchDB docs** — ví dụ dễ hiểu cho người ngoài ngành: danh thiếp của Bob sửa trên máy bàn và laptop khi chưa đồng bộ → hai phiên bản [S5].
- **SQL Server docs** — ví dụ số cụ thể có nguồn: máy chậm **một tuần** thì máy kia thắng mọi xung đột [S3]. Dùng được trên màn hình kèm [S3].
- **DynamoDB global tables** — dịch vụ đang chạy, mặc định LWW khi nhiều vùng cùng sửa một mục [S8]. Chỉ nêu nếu cần "hệ thật làm vậy"; series không đánh giá sản phẩm (bible §7.6) → nếu nêu thì chỉ như ví dụ có nguồn.
- Không tìm/không dùng postmortem sự cố mất dữ liệu do LWW cụ thể (brief để ngoài phạm vi so sánh sản phẩm). Không có số liệu tỉ lệ xung đột dùng được.

## 8. Hiểu lầm phổ biến & sắc thái

- **"Đồng bộ đồng hồ (NTP) thì LWW an toàn"** → không: đồng hồ đúng vẫn mất một lần sửa đồng thời (E1; S7 "will necessarily drop some writes"); NTP chỉ giảm lệch (ds37), RFC 677: "never be zero" [S1].
- **"LWW lúc nào cũng tệ"** → không: an toàn khi chắc chắn **không** có ghi đồng thời, vd. dữ liệu không đổi, mỗi mục một khoá riêng [S7]; Dynamo dùng LWW cho dữ liệu phiên đăng nhập [S4 §6]. Câu "LWW làm mất dữ liệu" nên nói "khi hai bên cùng sửa".
- **"Xung đột = cùng một ô"** → tuỳ hệ: cả tài liệu [S5], từng cột [S6], hay theo luật nghiệp vụ [S2 §4.1] (K2).
- **"Giữ cả hai thì an toàn"** → chỉ an toàn nếu có người/chương trình gộp; quên gộp thì coi như mất [S5]; gộp "hợp lại" có thể làm món đã xoá sống lại [S4 §4.4].
- **"Phát hiện được xung đột = giải quyết được"** → không: PostgreSQL 18 phát hiện `update_origin_differs` nhưng "the update is always applied regardless" [S9]; SQL Server mặc định dừng đồng bộ chờ người [S3].
- **"Hệ tự chọn bản mới nhất"** → không phải luôn theo giờ (K3) [S5, S3, S10].
- **"Multi-leader nào cũng ghi được khi đứt mạng"** → không [S10, S8 MRSC] (§5.2).
- **Đơn giản hoá chấp nhận được:** "ghi sau cùng thì thắng" = so giờ trống ghi trên ô; "đánh dấu cần người xem" = siblings/conflicting revisions; "đường thông thì đối chiếu" = đồng bộ (anti-entropy, S2 §3). Không cần nói version vector trên VO (ngoài phạm vi: "chi tiết thuật toán đồng bộ").
- **Phạm vi:** không so sánh sản phẩm; tên CSDL chỉ ở mô tả/nguồn, không đánh giá.

## 9. Code

Không có code trên màn hình theo brief. Mô phỏng kiểm chứng ở `research/code/` (`lww_demo.py`, `output.txt`, `README.md`; Python 3.9.6, macOS 15.5; chạy 2026-10-31T21:56Z). Kết quả chính: trống Chài lệch → LWW giữ 7 dù 12 ghi sau; không lệch → giữ 12, vẫn mất 7; gộp theo nghiệp vụ = 9 (số giả định).

## Không tìm được nguồn (phải bỏ khỏi script)

- Tỉ lệ xung đột / tỉ lệ mất dữ liệu do LWW: không có nguồn A/B dùng được (số trong S4 §6.3 không dùng — phần trăm in sai tổng, chỉ một dịch vụ, 24 giờ, 2007).
- "Multi-leader luôn ghi được khi đứt mạng": bị S10, S8 bác → chỉ nói về loại bất đồng bộ.
- "Hệ thống luôn chọn bản theo giờ": bị S5, S3, S10 bác → chỉ nói cho LWW.
- "Siblings" như thuật ngữ chuẩn chung: chỉ có nguồn ở Riak [S7] → ghi "multiple versions" hoặc chú "(Riak)".
