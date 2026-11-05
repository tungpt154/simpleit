# Fact-check — 2026-037-ds37-trong-xom-nao-gio-xom-ay

- **Script đã kiểm:** script.vi.md (v1.5, kiểm lại delta 2026-11-05)
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-11-01
- **Kết quả:** **passed** (0 blocker · 0 major · 7 minor)

Phương pháp: tự mở lại nguồn, không dựa vào tóm tắt của researcher. Nguồn tải vào một thư mục tạm riêng, đọc bằng `grep`/`sed`/`pdftotext`.
- **S1 RFC 5905, S2 RFC 8633:** tải lại `.txt` từ rfc-editor.org. Đã thấy nguyên văn các câu dùng cho script: §3 "accuracy degrades depending on the particular network path and system clock stability"; §4 "minimize both the time difference and frequency difference…", "reduced below nominal tolerances… said to be synchronized", "LAMBDA… represents the maximum error due to all causes"; §11.2.1 "correctness interval centered on theta… theta - lambda… theta + lambda".
- **S3 Lamport 1978:** tải lại PDF từ trang tác giả. Đã thấy tr. 561 ("central scheduling process which grants requests in the order they are received will not work… P2's request to reach P0 before P1's request does"), tr. 562 (ví dụ gọi điện), tr. 563 ("drift further and further apart", μ "less than the shortest transmission time").
- **S4 Défago et al.:** EPFL Infoscience trả **HTTP 429** (Retry-After 900s) cho cả `curl` lẫn WebFetch. Bản JAIST trả về trang HTML, không phải PDF. Bản ACM 2004 đóng (OpenAlex: `closed`). Vì vậy mình đọc **bản PDF gốc mà researcher đã tải** (`DSU03b.pdf`, 54 trang, `IS-RR-2003-009`, tạo 2003-09-10, Producer AFPL Ghostscript 8.0), tự chạy `pdftotext` rồi grep. Mọi câu trích đều có: Abstract "same total order"; §7.1 "elected as the sequencer", "Upon receiving m, the sequencer assigns it a sequence number", "does not tolerate the failure of the sequencer"; Note 9 "bottleneck caused by a single process". Mức độc lập thấp hơn một lần tải mới. Nên tải lại một lần khi soạn caption.
- **S5 Spanner OSDI 2012:** tải lại PDF. Đã thấy §1 "slows down to wait out that uncertainty", §3 "TTinterval: [earliest, latest]" và "unlike standard time interfaces that give clients no notion of uncertainty" (câu này dùng ở F2).
- **S7 Cassandra docs:** tải lại. Câu "correctness does depend on these clocks… NTP" vẫn còn (chỉ dùng trong research, không lên video).
- **Tìm nguồn cho chữ "clock skew" (câu hỏi (a) của scriptwriter):** grep "skew" trong S1, S2, S3, S5: **không có** chữ nào. Mình mở thêm RFC 1305, RFC 2330, RFC 4120 (xem F1).
- Đã đối chiếu: bible §6, §7; season-2 §2–§4; outline-s2 hàng 37 và ⚠ 37; brief (cả "Ghi chú sau research"); notes §1–§5; teaser ds36 (v2) và hook/teaser ds38 (v1).

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Hai lá thư đều ghi giờ, mà không biết ai gửi trước." · **Hai lá thư ghi giờ: ai gửi trước?** | Hook | ASSUMPTION | — | Nhịp 3–4 (đảo thứ tự) và nhịp 10 (lý do) chứng minh. Tập không hứa sẽ biết ai gửi trước: trạm chỉ cho thứ tự nhận (nhịp 7, 11), khớp với teaser ds38. Không clickbait. | — | — |
| 2 | "Làng giờ có năm xóm. Mỗi xóm một trống điểm giờ, người xóm mình đánh." (đã đổi 2026-11-03; trích dẫn cũ: "Vùng Đình Sinh năm ấy có năm làng…") | Nhịp 2 | ASSUMPTION | season-2 §3 | Đúng câu mốc biến thể. Dùng "trống điểm giờ", không có "trống canh" (đã grep cả bảng). | — | — |
| 3 | "Thư xóm Chè ghi giờ Thìn, thư Đình Sinh ghi giờ Mão. Theo giờ, Đình Sinh trước." · dòng nhỏ "giờ Mão đứng trước giờ Thìn" | Nhịp 3 | ASSUMPTION (nhãn truyện) | — | Xem mục **Câu hỏi (b)**: chấp nhận được, vì đây là thứ tự mười hai giờ ai cũng biết, chỉ dùng làm nhãn truyện. Không quy đổi ra giờ đồng hồ trên VO, on-screen hay visual. | — | — |
| 4 | "Thật ra xóm Chè gửi trước, vì trống xóm Chè đánh sớm." | Nhịp 4 | ASSUMPTION | E2 | Đúng hướng: trống đánh sớm, tức đồng hồ chạy nhanh, nên thư gửi trước mang tên giờ muộn hơn. E2 chạy lại, ra đúng kết quả này. | minor (F4, visual) | Xem F4 |
| 5 | "Trống lại mỗi ngày lệch thêm. … định kỳ so trống với trống đình: đỡ lệch, nhưng vẫn còn lệch." | Nhịp 5 | ASSUMPTION (ánh xạ NTP) | S1 §4; S3 tr. 563 | Ánh xạ đúng: trôi, rồi so định kỳ, lệch nhỏ đi nhưng không hết. Trống đình không bị vẽ thành "giờ thật" (S2 §3.2). Giản lược "một nguồn" là chấp nhận được, vì VO không nói "so một nơi là đúng". | — | — |
| 6 | "trạm ở cổng ghi số lúc thư tới: Đình Sinh số một, xóm Chè số hai. Cụ Bá chốt: cả năm xóm theo số ấy." | Nhịp 6 | ASSUMPTION (ánh xạ sequencer) | S4 §7.1; E2 | Số được ghi **ở trạm, lúc thư tới**, khớp "Upon receiving m". | minor (F5, liên tục ds36) | Xem F5 |
| 7 | "Giá: đó là thứ tự tới trạm, không phải thứ tự gửi. Xóm Chè đường xa, gửi trước vẫn số hai." | Nhịp 7 | ASSUMPTION (cái giá) | S3 tr. 561; E2 | Đúng. Không có chữ "công bằng" hay "thứ tự thật". Viết "đường xa" mà không viết "ba ngày" là đúng: tránh được chỗ season-2 §3 và outline ghi khác nhau. | — | — |
| 8 | "Trong hệ thống, trống lệch nhau là **clock skew**: mỗi máy một đồng hồ, lệch nhau và trôi dần." · **CLOCK SKEW** · `offset` = lệch · `drift` = trôi | Nhịp 8 | FACT | S3 tr. 558, 563; S1 §4, §7.2; *(chưa có trong sources)* RFC 4120 §3.2.3 | **verified về hiện tượng.** Tên "clock skew" theo nghĩa *chênh giờ giữa hai đồng hồ* có trong nguồn A: RFC 4120. Nhưng thuật ngữ này có **hai nghĩa** trong nguồn A (xem F1). | minor (F1) | Xem F1 |
| 9 | "Đồng bộ giờ qua mạng, **NTP**, làm lệch nhỏ đi, nhưng không xoá hẳn. Sai số tuỳ đường mạng và độ ổn định đồng hồ." · "không về 0" | Nhịp 9 | FACT | S1 §3, §4, §10; E1 | **verified.** §4 "minimize", "below nominal tolerances" (không phải bằng 0). λ = δ/2 + ε luôn > 0. §3 nói đúng nguyên văn "network path and system clock stability". Chạy lại E1: máy có tiến trình đồng bộ vẫn lệch, đúng ý câu. Không có con số nào lên màn hình. **⚠ 37a đạt.** | — | — |
| 10 | "Lệch giữa hai đồng hồ lớn hơn khoảng cách giữa hai việc thì xếp theo giờ ghi có thể đảo thứ tự." | Nhịp 10 | FACT | S3 tr. 563; E2 | **verified.** "giữa hai đồng hồ" và "có thể" đều đúng: đảo chỉ khi lệch ngược chiều với khoảng cách. Không phát biểu chiều ngược lại. Trích dẫn tr. 562 trong sources/ghi chú đang gán sai ngữ cảnh (F7). | minor (F7, chỉ ở sources) | Xem F7 |
| 11 | "Trạm đánh số lúc nhận là **sequencer**: mọi nơi theo cùng một thứ tự, nhưng là thứ tự nhận, không phải thứ tự gửi." · `total order` | Nhịp 11 | FACT | S4 Abstract, §7.1; S3 tr. 561 | **verified.** Abstract: "delivered by all these processes in the same total order". Không ngụ ý thứ tự ở trạm là thật hay công bằng. **⚠ 37b đạt.** | — | — |
| 12 | "Một trạm cố định thì hỏng là ngừng đánh số, và dễ nghẽn." · "một trạm cố định: hỏng là ngừng" · `bottleneck` | Nhịp 11 | FACT | S4 §7.1, Note 9 | **verified.** Câu chỉ nói về *một* trạm *cố định*, không thành quy luật cho mọi sequencer. Ghi chú: S4 §7.1 có nói biến thể "BB" "makes it easier to tolerate the crash of the sequencer", Note 9 có nói moving sequencer. Chữ "một trạm" (không có trạm thay) giữ cho câu đúng. Caption hay mô tả **đừng** mở rộng thành "sequencer hỏng là hệ thống chết". | — | — |
| 13 | "Khác với làng ở chỗ: mỗi lần so giờ, máy còn ước được mình có thể sai tối đa bao nhiêu. Có hệ thống chờ hết khoảng sai ấy." · "giờ = một khoảng `[sớm nhất, muộn nhất]`" | Nhịp 12 | FACT | S1 §4, §10, §11.2.1; S5 §1, §3 | **verified** cho VO. Dùng "ước được", không có "chắc chắn" hay "đảm bảo" (đã grep). Nhịp "Khác với làng" có nguồn A. Riêng on-screen "giờ = một khoảng" đang đứng chung với ý NTP (F2). | minor (F2) | Xem F2 |
| 14 | "Mỗi xóm một cái trống. So trống cho đỡ lệch, nhưng đừng tin chúng nói cùng một giờ." | Câu kết | OPINION (câu series) | S1 §4; S7 | Đúng bản đã sửa trong brief. Không ngụ ý "đừng đồng bộ giờ". | — | — |
| 15 | "Nhưng rồi… xóm Gốm nhắn thẳng xóm Chài, không qua trạm. Việc nào trước?" | Teaser | ASSUMPTION | S3 tr. 558 | Viết dạng câu hỏi, không hứa tập sau trả lời chính xác. Khớp outline hàng 37. | minor (F6, liên tục ds38) | Xem F6 |
| 16 | Outro "Follow kênh và ấn thích để không bỏ lỡ video mới!" | Đuôi tập | — | outro.vi.txt | Đúng nguyên văn, ngoài bảng, không tính vào độ dài. | — | — |
| 17 | Header: "đếm tay 304… **Chưa chạy** lệnh bible §6… dự kiến ~324" | Header | — | — | Chạy lệnh bible §6 (locale mặc định) ra **321**. Khớp số người giao việc đo, ≤ 330. | minor (F3) | Xem F3 |

## Danh sách lỗi và đề xuất sửa

| # | Mức độ | Nhịp | Vấn đề | Đề xuất sửa (scriptwriter / researcher quyết câu chữ) |
|---|---|---|---|---|
| F1 | minor | 8 (on-screen + nhãn) + sources.md | **(a) Nguồn A cho chữ "clock skew": tìm được.** RFC 4120 (Kerberos V5, Proposed Standard), §3.2.3: "If the local (server) time and the client time in the authenticator differ by more than the allowable clock skew (e.g., 5 minutes), the KRB_AP_ERR_SKEW error is returned". Câu này dùng "clock skew" đúng nghĩa của script: chênh lệch giờ giữa hai máy. **Nhưng thuật ngữ có hai nghĩa trong nguồn A.** Bảng thuật ngữ của NTP, RFC 1305 §2: "the offset of two clocks is the time difference between them, while the skew is the frequency difference (first derivative of offset with time)… variation in skew… is called drift". RFC 2330 §10.1 cũng định nghĩa như vậy. Theo bảng này, phần "trôi dần" (khác tốc độ) mới là *skew*, còn *drift* là độ thay đổi của skew. Cặp on-screen "`offset` = lệch · `drift` = trôi" theo nghĩa thông dụng thì đúng: Lamport tr. 563 "drift further and further apart", RFC 5905 §7.2 "allowed to drift", Spanner §3 "drift significantly due to frequency error". Nó chỉ không khớp với bảng thuật ngữ NTP chặt. Không làm sai bài học, vì người xem học được "đồng hồ lệch và trôi". | **Giữ nhãn "CLOCK SKEW".** Researcher thêm **S8 = RFC 4120 §3.2.3** (https://www.rfc-editor.org/rfc/rfc4120.txt, hạng A) vào sources.md, kèm ghi chú: "RFC 1305 §2 và RFC 2330 §10.1 dùng skew = chênh tần số, drift = biến thiên của skew. Script dùng nghĩa thông dụng trong hệ phân tán." Đổi nhãn nhịp 8 thành `FACT [S8][S3][S1]`. Không viết "skew = chạy nhanh/chậm" ở caption hay bản EN. Nếu muốn chặt hơn nữa thì có thể bỏ cặp nhỏ `drift` = trôi, giữ `offset` = lệch. Không bắt buộc. |
| F2 | minor | 12 (on-screen) | Dòng "giờ = một khoảng `[sớm nhất, muộn nhất]`" đứng giữa ý NTP ("máy ước được sai tối đa") và ý "có hệ thống chờ". `[earliest, latest]` là giao diện TrueTime (S5 §3). Chính S5 viết: "unlike standard time interfaces that give clients no notion of uncertainty". Tức là một chương trình bình thường đọc giờ thì chỉ nhận **một con số**. NTP có khoảng θ ± λ, nhưng đó là khoảng bên trong giao thức (S1 §11.2.1). Để nguyên thì người xem dễ hiểu là "máy nào đọc giờ cũng ra một khoảng". VO "chờ hết khoảng sai ấy" cũng nối hai ý hơi sát, dù ghi chú đã cố tách. | Gắn dòng này vào vế "có hệ thống", ví dụ: "**Khác với làng:** máy ước được **sai tối đa bao nhiêu** · *có hệ thống:* giờ = một khoảng `[sớm nhất, muộn nhất]`, **chờ hết khoảng ấy**". VO có thể giữ nguyên. Nếu muốn tách hẳn thì sửa thành "Có hệ thống còn chờ cho hết khoảng sai của mình", không đổi số âm tiết nhiều. |
| F3 | minor | Header | Header vẫn ghi "đếm tay 304 / chưa chạy / dự kiến ~324". | Ghi đúng: "lệnh bible §6 (locale mặc định): **321** (≤ 330)". Bỏ số đếm tay (season-2 §2.4). QA bấm giờ bằng Thanh Bình. |
| F4 | minor (visual) | 4 → 6 | Nhịp 4 dùng số "1" (xóm Chè) và "2" (Đình Sinh) cho **thứ tự gửi thật**. Mười giây sau, nhịp 6 lại dùng "1" (Đình Sinh) và "2" (xóm Chè) cho **số của trạm**. Cùng một kiểu ký hiệu cho hai thứ tự ngược nhau thì người xem dễ rối. | Nhịp 4 dùng nhãn khác số trạm, ví dụ chữ "gửi trước" / "gửi sau", hoặc một mũi tên thời gian. Để riêng chữ số viết tay trên lá thư cho trạm ở nhịp 6–7. |
| F5 | minor (liên tục) | 3, 6 | Teaser ds36 (v2) dựng cảnh "trạm **ghi giờ** theo trống Đình Sinh, thư xóm Chè ghi theo trống xóm Chè". ds37 mở bằng giờ ghi trên **hai lá thư**, rồi ở nhịp 6 trạm bỗng ghi số. Cảnh trạm ghi giờ mà ds36 hứa không xuất hiện, và không có lý do trạm đổi sang ghi số. | Chỉ cần sửa visual: ở nhịp 3 hoặc 6 cho thấy sổ của trạm có cột giờ (theo trống đình) bị gạch, thay bằng cột số. Không cần thêm VO. |
| F6 | minor (liên tục) | 14 | Hook ds38 (v1) là **hàng**: "hàng tới xóm Chài trước cả lúc xóm Gốm gửi đi", sổ "gửi hàng · giờ Tỵ" / "nhận hàng · giờ Thìn". Visual teaser ds37 lại là trao **lá thư**, với hai nhãn "đã gửi" / "đã nhận". | Visual: người đưa tin mang cả hàng gốm, hai nhãn ghi "đã gửi hàng" / "đã nhận hàng". VO "nhắn thẳng" dùng được cho cả hai trường hợp. |
| F7 | minor (sources/ghi chú) | 10 | Sources.md (S3) và ghi chú cho fact-checker lấy **tr. 562 (ví dụ gọi điện)** làm căn cứ cho "lệch đồng hồ thì đảo thứ tự". Thật ra ví dụ đó nói về timestamp của **đồng hồ logic** trong thuật toán của Lamport: hệ thống không biết A đi trước B vì "precedence information is based on messages external to the system". Nó không nói về lệch đồng hồ vật lý. Căn cứ trực tiếp là tr. 563 (PC2, ε/(1 − κ) ≤ μ) cộng phép tính E2. Không ảnh hưởng VO, vì nhãn nhịp 10 chỉ ghi [S3]. | Ghi trong sources.md và notes §1–§2: "tr. 562 = ví dụ với timestamp logic (bổ trợ ý giờ hệ thống ≠ thứ tự thật); căn cứ chính cho nhịp 10: tr. 563 + E2". Ở ds38 cũng nên lưu ý (tập Lamport): ví dụ gọi điện là ví dụ đúng chỗ ở tập đó. |

## Câu hỏi của scriptwriter

- **(a) Nguồn A dùng chữ "clock skew":** có, **RFC 4120 §3.2.3** (cùng các chỗ khác trong RFC này: "window of acceptable clock skew", `KRB_AP_ERR_SKEW 37 Clock skew too great`, "Acceptable clock skew 5 minutes"). Nghĩa ở đó là chênh lệch giờ giữa hai máy, khớp với script. Không cần đổi nhãn. Cần thêm S8 và ghi chú về nghĩa thứ hai theo F1.
- **(b) "giờ Mão đứng trước giờ Thìn":** **chấp nhận**, coi là kiến thức phổ thông dùng làm nhãn truyện (thứ tự Tý, Sửu, Dần, Mão, Thìn, Tỵ…). Lý do: (1) đây là phần truyện, đã gắn ASSUMPTION; (2) không có quy đổi ra giờ đồng hồ, đúng season-2 §3; (3) dòng nhỏ này làm rõ chỗ "theo giờ thì Đình Sinh trước"; (4) ds38 cũng dựa vào cùng thứ tự đó (Thìn trước Tỵ), nên giữ lại thì hai tập nhất quán. Điều kiện: giữ đúng "chỉ tên giờ, không giờ đồng hồ". Lưu ý: `research/code/order_demo.py` có in quy đổi (vd. "07:30 gio Thin"). Đó chỉ là nhãn nội bộ của mô phỏng, **không được** đưa sang storyboard hay video.

## Kiểm từng ⚠ (season-2 §2.5)

| ⚠ / yêu cầu | Ở đâu | Kết quả |
|---|---|---|
| 37a: NTP giảm chứ không xoá lệch | Nhịp 5, 9, câu kết | **Đạt.** "đỡ lệch, nhưng vẫn còn lệch", "lệch nhỏ đi, nhưng không xoá hẳn", "không về 0". S1 §4. Không có "khớp hoàn toàn", "hết lệch" ở phần Engineering. |
| Sai số tuỳ đường mạng **và** độ ổn định đồng hồ | Nhịp 9 | **Đạt**, khớp nguyên văn S1 §3. |
| 37b: số ở trạm là thứ tự **nhận**, không phải thứ tự gửi (cũng không phải thứ tự thật hay công bằng) | Nhịp 6, 7, 11 | **Đạt.** Số ghi ở trạm lúc thư tới. Không có chữ "thật", "công bằng". S3 tr. 561, S4 §7.1. |
| "Trạm hỏng" chỉ cho fixed sequencer cơ bản | Nhịp 11 | **Đạt.** "Một trạm cố định". Không thành quy luật. Xem #12. |
| Không có con số "điển hình" | Toàn tập | **Đạt.** Không có số lệch, số đo E1, số TrueTime, ms hay ppm trên VO, on-screen hay visual (đã grep). |
| K1 tránh "chắc chắn" / "đảm bảo" | Nhịp 12 | **Đạt.** Dùng "ước được". Chỉ còn chuyện bố cục on-screen (F2). |
| Mốc giờ: "trống điểm giờ", tên giờ chỉ là nhãn | Nhịp 1–5, 14 | **Đạt.** Không có "trống canh", không quy đổi giờ. |
| Độ dài bằng lệnh bible §6 | — | **321** ≤ 330. Đạt (F3 chỉ là sửa header). |

## Tiêu chuẩn mùa 2 (season-2 §2.1)
- Không xếp thứ tự bằng giờ ghi: S3 tr. 563, S1 §4 (A). So trống định kỳ (NTP): S1 (A), S2 (A). Trạm đánh số lúc nhận (sequencer): S4 (A). Cái giá: S3 tr. 561, S4 §7.1, Note 9 (A). "Khác với làng": S1 §4, §10, §11.2.1, S5 §1, §3 (A). Mỗi giải pháp đều có ≥1 nguồn A, mình đã mở lại từng nguồn. **Đạt.**
- Không có tên sản phẩm (Spanner, Cassandra, Kerberos) lên video (bible §7.6). Thêm S8 (RFC 4120) chỉ để làm căn cứ thuật ngữ, **không** nhắc Kerberos trên video.
- Caption: cần ít nhất một link hạng A (vd. RFC 5905). Nếu ghi S4 thì ghi bản 2004 kèm link bản 2003, như sources.md đã ghi.

## Code
- Không có code trên màn hình.
- `research/code/order_demo.py` (Python 3.9.6, macOS 15.5, `python3 -I`): chạy lại cho output **giống hệt** `output-order.txt` (`diff` rỗng). Khớp với nhịp 4, 6, 7, 10: lệch 90 phút > cách 30 phút thì SAI, lệch 20 phút thì ĐÚNG, số ở trạm khác thứ tự gửi.
- `research/code/ntp_offset.py`: công thức θ và δ đúng RFC 5905 §8. Chạy lại lúc 2026-10-31T22:08Z: cả ba máy chủ đều cho offset dương, khoảng +84 tới +92 ms. Delay khác nhau theo máy chủ, khoảng 27 tới 64 ms. Lần chạy đầu ra ~+80 ms. Về định tính thì giống nhau: máy có tiến trình đồng bộ vẫn lệch, khoảng sai số đổi theo đường mạng. Đúng ý nhịp 9. Số đo không lên video, đúng như script cam kết. Mình không chép tên máy chủ hay IP vào đây.

## Hook & tiêu đề
- Hook #1 được nhịp 3–4 và 10 chứng minh. Tiêu đề "Trống xóm nào giờ xóm ấy" mô tả đúng ý chính (mỗi máy một đồng hồ). Không clickbait.

## Bảo mật, PII, ẩn danh
- [x] Không có PII hay thông tin nhạy cảm. Không có tên công ty hay sự cố thật trên video. Output của research có tên và IP của máy chủ NTP **công cộng**, chỉ nằm trong `research/code/`, không được đưa vào video, caption hay storyboard.
- [x] Checklist ẩn danh: không áp dụng (không có EXPERIENCE).
- [x] Checklist bảo mật: không áp dụng (SYS). RFC 4120 chỉ dùng làm căn cứ thuật ngữ, không có nội dung tấn công.
- [x] Nhân vật (cụ Bá, chú Tào, ông Cổng, bà Thơm, ông Sành, ông Kình) khớp bible §3 và season-2 §4. Không làng nào là "làng xấu".

## Ghi chú (không tính lỗi)
- Trong truyện, theo giờ ghi hay theo số trạm thì Đình Sinh đều đứng trước. Lợi ích của trạm (cả năm xóm cùng một thứ tự, không cần tin trống nào) chỉ nằm ở chữ "Cụ Bá chốt: cả năm xóm theo số ấy". Nếu bấm giờ còn dư thì có thể nói rõ hơn. Không bắt buộc, VO đang 311 sau khi đổi sang xóm (2026-11-03; trước đó 321).
- Độ độc lập của S4: xem phần Phương pháp. Nên tải lại từ Infoscience khi hết giới hạn 429.

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 7 (F1–F7)
- **Verdict: passed.** Nên sửa F1 (thêm S8 và nhãn nhịp 8), F2 (bố cục on-screen nhịp 12) và F3 (header) trước storyboard. F4–F6 là việc của visual/storyboard. F7 chỉ sửa ở sources/notes.


## Kiểm lại thay đổi sau gate — 2026-11-05

- Người kiểm: agent `fact_check`, độc lập với người viết/dựng. Phạm vi: toàn bộ VO/on-screen hiện có so báo cáo v1, đặc biệt thay đổi thế giới xóm, quyền cụ Bá và ba giờ. Không sửa script.
- SHA-256 script hiện tại: `3caf324365523cf07fd9712a65df1b37595fbd89336c303ff22230d2857a27d5`.
- Mở lại trực tiếp [RFC 5905](https://www.rfc-editor.org/rfc/rfc5905.txt) §4: đồng bộ là giảm sai lệch xuống dung sai, không bảo đảm lệch bằng không; root synchronization distance là ước lượng sai số. Mở lại [Lamport 1978](https://lamport.azurewebsites.net/pubs/time-clocks.pdf) tr.561,563: thứ tự tới bộ điều phối có thể khác thứ tự gửi; đồng hồ khác nhau có xu hướng trôi. Các khẳng định FACT không thay đổi so bản đã kiểm trước.
- Thử mở lại S4, S5 và S8 qua web: S4/S5 lỗi truy cập, S8 HTTP 429. Không tuyên bố đã đọc lại các nguồn này trong vòng delta; kế thừa kiểm chứng bản v1 cho nội dung không đổi.

| Thay đổi / kiểm tra | Phân loại | Bằng chứng | Kết quả |
|---|---|---|---|
| “Làng giờ có năm xóm”; xóm Gốm/Chè/Chài/Lụa và xóm Chợ | ASSUMPTION | season-2 §1,3; không số dân, không biến xóm thành làng khác | verified |
| “Cụ Bá chốt: cả năm xóm theo số ấy” | ASSUMPTION | season-2 §1: cụ Bá quyết việc chung; trưởng xóm thi hành | verified; không gán thành consensus |
| Xóm Chè đường xa, gửi trước nhưng nhận số hai | ASSUMPTION / mô phỏng | Chạy lại `order_demo.py`: cả ba trường hợp đúng output cũ. Chạy riêng cùng lớp Letter với travel=180 phút thay 3 ngày: Chè gửi 360, đến 540; Đình Sinh gửi 390, đến 400; thứ tự gửi Chè→Đình Sinh, thứ tự nhận Đình Sinh→Chè | verified; logic vẫn đúng khi rút thời gian đường đi |
| “~3 giờ” trong ghi chú | ASSUMPTION | season-2 §3 nói đi về ~3 giờ. VO không nêu số giờ; cả khi dùng 90 phút một chiều vẫn đến sau Đình Sinh | verified; không đưa phút mô phỏng lên video |
| Trạm là thứ tự nhận, không phải gửi; trạm cố định hỏng thì ngừng đánh số | FACT | S3 tr.561 mở lại; S4 đã kiểm vòng trước, VO không đổi | verified |
| NTP giảm lệch, không xoá hẳn; skew/drift; ước sai số và một số hệ thống chờ | FACT | S1/S3 mở lại; S5/S8 kế thừa vòng trước; không thay nội dung | verified |
| Hook, tiêu đề, câu kết, teaser | ASSUMPTION / OPINION | Đúng hiện tượng được chứng minh; teaser gửi/nhận gốm khớp ds38 | verified |

- ⚠37a đạt: VO nhịp 5,9 vẫn nói còn lệch. ⚠37b đạt: VO nhịp 6,7,11 phân biệt nhận/gửi và cụ Bá chốt thứ tự dùng chung.
- F1/F2/F4/F5/F6/F7 từ vòng trước đã có trong script hiện tại và nguồn. Minor còn lại: header v1.3 nhưng changelog nhắc v1.4; không ảnh hưởng nội dung. Code kỹ thuật vẫn dùng tên `lang Che` và 3 ngày, được ghi rõ là mô phỏng độc lập; không dùng nhãn đó trên video.
- Không PII, bí mật, số liệu thực nghiệm mới trên màn hình; không nội dung tấn công.
- Kết quả delta: **passed**, 0 blocker, 0 major, 1 minor về header phiên bản; cho phép chuyển storyboard/production với script có hash trên. QA phải kiểm VO tạo lại và các ràng buộc visual F4–F6.


## Delta v1.5 — bên gửi là xóm Chợ (2026-11-05)

- Người kiểm: agent `fact_check`, độc lập; không sửa kịch bản. Script SHA-256: `106e2998b000ff3da260583a570568016f4b87f1a367b18efcdf87bf302e6c5b`.
- Phạm vi chỉ thay tên bên gửi tương đương xóm Chè: **xóm Chợ**. Đình Sinh tiếp tục là tên làng gồm năm xóm; tên series, trạm ở cổng Đình Sinh và trống đình giữ nguyên. Các khẳng định kỹ thuật không thay đổi, kế thừa vòng kiểm trước.

| Mục kiểm | Loại | Kết quả |
|---|---|---|
| Nhịp 3: thư xóm Chợ ghi giờ Mão, xếp trước theo giờ trên thư | ASSUMPTION | verified, cùng logic cũ và phù hợp season-2 §1,3 |
| Nhịp 4: cảnh và nhãn gửi sau đều là xóm Chợ | ASSUMPTION | verified sau khi người dựng sửa nhãn còn sót; không thay tên làng |
| Nhịp 6: xóm Chợ số một; trạm ở cổng Đình Sinh | ASSUMPTION | verified; phân biệt cấp làng/xóm đúng yêu cầu chủ series |
| Brief, nhãn art.js, research/notes và code đổi bên gửi | ASSUMPTION | verified; art nhịp 1,3,4,6 dùng xóm Chợ |
| Mô phỏng đổi tên `Dinh Sinh` thành `xom Cho` | Minh hoạ | Chạy lại `python3 -I research/code/order_demo.py`; output trùng từng ký tự output-order.txt; thứ tự theo timestamp sai khi skew=90/gap=30 và số tại trạm vẫn khác thứ tự gửi |
| Độ dài VO | Kiểm tra biên tập | Lệnh bible §6 cho 311, không vượt 330 |

- Không có đổi FACT, số liệu thật, PII hay nội dung bảo mật. ⚠37a/b tiếp tục đạt.
- **Verdict v1.5: passed — 0 blocker, 0 major, 0 minor mới.** Minor header phiên bản từ vòng trước đã sửa thành v1.5.
- Phạm vi gate là script hiện tại. `video/content.json`, `cues.json`, storyboard, VO và phụ đề từ bản dựng trước cần tái tạo theo script v1.5; không coi bản render cũ là đã QA cho thay đổi này.
