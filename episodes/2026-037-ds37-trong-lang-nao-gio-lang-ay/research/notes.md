# Notes — 2026-037-ds37-trong-lang-nao-gio-lang-ay

> Researcher, 2026-11-01. Nguồn: `sources.md` (S1–S7, E1, E2). Mọi nguồn đã tải nguyên văn (RFC .txt, PDF → text, HTML → text) và đọc trực tiếp; không qua công cụ tóm tắt. Riêng S4 chỉ đọc bản báo cáo 2003 (bản ACM 2004 bị khoá). Không viết script ở đây.

## 1. Tóm tắt dễ hiểu

- **Mỗi máy một đồng hồ, và chúng lệch nhau.** Đồng hồ máy tính không giữ đúng giờ tuyệt đối [S3 tr. 558]. Có hai thứ khác nhau: **lệch** (offset — lúc này đồng hồ chỉ sai bao nhiêu) và **trôi** (drift / frequency offset — đồng hồ chạy nhanh hay chậm hơn, nên độ lệch thay đổi theo thời gian) [S1 §4]. "Hai đồng hồ khác nhau sẽ không bao giờ chạy đúng cùng một tốc độ, nên chúng có xu hướng trôi xa nhau dần" — vì thế phải có cách so lại định kỳ [S3 tr. 563]. Đồng hồ nguyên tử cũng trôi [S5 §3].
- **Đồng bộ giờ qua mạng (NTP) làm lệch nhỏ đi, không xoá được.** Mục tiêu của NTP là *giảm thiểu* chênh lệch về giờ và về tốc độ so với giờ chuẩn (UTC); đồng hồ được gọi là "đã đồng bộ" khi chênh lệch đã xuống **dưới mức dung sai danh định** — không phải bằng 0 [S1 §4]. Độ chính xác phụ thuộc đường mạng, độ ổn định của đồng hồ, số tầng máy chủ và độ trễ đi–về [S1 §1, §3]. Mỗi lần so, NTP còn tính **sai số tối đa** có thể có (synchronization distance λ = δ/2 + ε) [S1 §4, §10].
- **Cách NTP so giờ.** Máy hỏi gửi đi lúc T1 (theo đồng hồ mình), máy chủ nhận lúc T2 và gửi lại lúc T3 (theo đồng hồ máy chủ), máy hỏi nhận lúc T4. Từ bốn mốc đó tính ra độ lệch θ và thời gian đi–về δ [S1 §8]. Vì không biết đường đi và đường về mỗi chiều mất bao lâu, kết quả chỉ chắc trong một khoảng — RFC dùng δ/2 làm một phần của sai số tối đa [S1 §4, §10, §11.2.1]. *(Câu "vì không biết đường đi/về mỗi chiều mất bao lâu" là suy ra từ công thức, RFC 5905 không viết thành câu.)*
- **Bằng chứng tự đo [E1].** Máy chạy demo đang có tiến trình đồng bộ giờ, nhưng vẫn lệch ~80 ms so với ba máy chủ giờ; đường tới mỗi máy chủ khác nhau nên khoảng sai số khác nhau (δ/2 ≈ 3 ms tới ≈ 32 ms); một lần đo qua đường chậm (delay 107 ms) cho kết quả lệch thêm ~50 ms. Chỉ là một lần chạy, không phải số liệu chung.
- **Vì sao xếp thứ tự bằng giờ của nhiều máy có thể sai.** Hai việc xảy ra ở hai máy, cách nhau một khoảng thật; giờ ghi trên mỗi việc = giờ thật + độ lệch của máy ghi. Nếu **chênh lệch giữa hai đồng hồ** lớn hơn khoảng cách thật giữa hai việc (theo chiều ngược lại), thứ tự theo giờ ghi bị đảo [E2: lệch 90 phút > cách 30 phút → sai; lệch 20 phút → đúng]. Lamport chứng minh điều kiện tương tự cho các việc nối nhau bằng tin nhắn: muốn không bao giờ sai thì độ lệch ε phải nhỏ hơn thời gian truyền tin ngắn nhất μ (ε/(1−κ) ≤ μ) [S3 tr. 563]. **Căn cứ chính cho nhịp 10 của script: S3 tr. 563 + E2** (fact-check F7). Ví dụ dưới đây (tr. 562) nói về timestamp **logic** trong thuật toán của Lamport, chỉ bổ trợ ý "giờ hệ thống ≠ thứ tự thật". Ví dụ kinh điển của Lamport: người A gửi yêu cầu trên máy A rồi gọi điện cho bạn ở thành phố khác gửi yêu cầu B trên máy B — B hoàn toàn có thể nhận dấu thời gian nhỏ hơn và được xếp trước A [S3 tr. 562].
- **Một trạm đánh số khi nhận (sequencer).** Mọi bên gửi tin về một nơi; nơi đó **khi nhận** thì gán số thứ tự, rồi chuyển tin kèm số đi; mọi nơi nhận đều xử lý theo số đó → mọi nơi thấy **cùng một thứ tự** [S4 Abstract, §7.1].
- **Cái giá của trạm.** (1) Số ở trạm là **thứ tự tới trạm**, không phải thứ tự gửi: Lamport chỉ ra một nơi điều phối trung tâm cấp quyền "theo thứ tự nhận" có thể xếp sai, kể cả khi yêu cầu sau là *hệ quả* của yêu cầu trước [S3 tr. 561]. (2) Trạm là nơi mọi tin phải qua: bản cơ bản **không chịu được việc trạm hỏng**, và một trạm duy nhất dễ thành **điểm nghẽn** [S4 §7.1, Note 9]. (Bù lại, cách này đơn giản và thường nhanh hơn các cách khác [S4 Note 9].)
- **Có hệ thống biết mình sai bao nhiêu.** Spanner (Google) dùng TrueTime: hỏi giờ thì nhận về **một khoảng** [sớm nhất, muộn nhất] bảo đảm chứa giờ thật, thay vì một con số; khi khoảng rộng, hệ thống **chờ cho qua** khoảng không chắc đó [S5 §1, §3]. Đây là ví dụ để không tuyệt đối hoá "không bao giờ dùng được giờ máy" — giờ máy dùng được nếu biết và giới hạn được sai số (và chịu trả giá bằng việc chờ). Brief: không bắt buộc đưa vào video.

## 2. Khẳng định dự kiến trong brief — kết quả

| # | Khẳng định (brief) | Kết quả | Nguồn | Ghi chú |
|---|---|---|---|---|
| 1 | Đồng hồ vật lý của các máy lệch nhau (offset) và trôi (drift) theo thời gian | **verified** | S3 tr. 558, 563; S1 §4, §7.2; S5 §3; E1 | RFC 5905 gọi phần "trôi" là *frequency offset*; "drift" dùng ở S3, S1 §7.2, S5. |
| 2 | NTP đồng bộ đồng hồ qua mạng, giảm lệch nhưng không loại bỏ hoàn toàn; sai số phụ thuộc mạng (RFC 5905) | **verified** (sửa nhẹ) | S1 Abstract, §1, §3, §4, §10; E1 | RFC không viết câu "không về 0", nhưng định nghĩa "synchronized" = dưới dung sai (§4) và luôn có sai số tối đa λ > 0. Sai số phụ thuộc **đường mạng *và* độ ổn định đồng hồ**, số tầng, độ trễ đi–về [§3] — nên nói "phụ thuộc mạng" là đúng nhưng chưa đủ; xem §5.2. |
| 3 | Dùng timestamp của nhiều máy để xếp thứ tự có thể sai khi lệch lớn hơn khoảng cách giữa hai sự việc | **verified** | căn cứ chính S3 tr. 563 + E2; tr. 562 chỉ bổ trợ (timestamp logic, fact-check F7) | Chính xác hơn: "lệch **giữa hai đồng hồ**" (không phải lệch của từng máy so với giờ chuẩn). Điều kiện chặt của Lamport là cho việc nối nhau bằng tin nhắn (ε ≤ μ); với hai việc độc lập như truyện, đây là phép cộng trừ đơn giản (E2). |
| 4 | Sequencer cho ra thứ tự tổng mọi bên chấp nhận, nhưng là thứ tự nhận chứ không phải thứ tự gửi; và là một điểm phải qua | **verified** | S4 Abstract, §7.1, Note 9; S3 tr. 561; E2 | Nguồn A định nghĩa sequencer là S4 (outline chỉ ghi Lamport 1978 — Lamport chỉ có phản ví dụ, không định nghĩa sequencer) → nên thêm S4 vào cột nguồn. Thêm sắc thái: bản cơ bản không chịu lỗi trạm [S4 §7.1]. |
| 5 | Có hệ thống dùng đồng hồ với sai số biết/giới hạn (TrueTime của Spanner) | **verified** | S5 §1, §3, §5.3 | Nếu nhắc số (dưới 10 ms; 1–7 ms; 200 µs/s) phải nói rõ là số của Google trong bài 2012. Khuyến nghị: không đưa số. |

Không có khẳng định nào trong brief **unsupported**. Có một chỗ trong outline nên sửa (câu kết, §5.1) và vài sắc thái cần giữ (§5.2–5.5).

## 3. Ánh xạ làng → kỹ thuật (đối chiếu outline hàng 37)

| Trong làng | Kỹ thuật | Khớp? | Nguồn |
|---|---|---|---|
| Mỗi làng đánh trống theo người đánh trống của làng mình | mỗi máy một đồng hồ vật lý riêng | khớp | S3 tr. 563 |
| Trống làng Chè đánh sớm | đồng hồ máy chạy nhanh (lệch dương) | khớp | S1 §4 |
| Trống mỗi ngày lệch thêm (nếu truyện có) | drift / frequency offset | khớp | S1 §4; S3 tr. 563 |
| Thư làng Chè ghi giờ Thìn, Đình Sinh ghi giờ Mão; theo giờ thì Đình Sinh trước, thật ra làng Chè trước | timestamp nhiều máy cho thứ tự sai khi chênh lệch đồng hồ > khoảng cách thật | khớp | S3 tr. 562–563; E2 |
| Các làng định kỳ so trống với trống đình cho đỡ lệch | NTP: máy khách định kỳ hỏi máy chủ giờ (poll interval), chỉnh dần | khớp, có giản lược | S1 §1, §3, §4 |
| Đỡ lệch chứ không hết lệch | "synchronized" = dưới dung sai, không phải 0 | khớp | S1 §4; E1 |
| Trạm ở cổng đánh số theo lúc nhận | fixed sequencer | khớp | S4 §7.1 |
| Số ở trạm = thứ tự cả vùng cùng chấp nhận | total order: mọi nơi nhận theo cùng một thứ tự | khớp | S4 Abstract |
| Thư làng Chè đi ba ngày vẫn nhận số sau | thứ tự nhận ≠ thứ tự gửi | khớp | S3 tr. 561; E2 |
| Trạm thành chỗ mọi thư phải qua | điểm nghẽn, không chịu lỗi trạm (bản cơ bản) | khớp | S4 §7.1, Note 9 |
| Mầm tập sau: làng Gốm nhắn thẳng làng Chài — việc nào trước? | "happened before" chỉ là thứ tự **một phần** — có cặp việc không nói được cái nào trước | khớp, nối đúng ds38 | S3 tr. 558 |

Giản lược chấp nhận được nhưng nên biết:
- **Một trống đình = một nguồn giờ.** NTP thật là cây nhiều tầng (stratum) và khuyến nghị máy hỏi **nhiều** nguồn (≥ 4 nếu cần giờ chính xác) để loại nguồn sai [S1 §3, §5; S2 §3.2]. Không cần đưa lên video; chỉ đừng nói "chỉ cần so với một nơi là đúng".
- **Trống đình cũng không phải "giờ thật".** Nếu truyện ngụ ý trống đình đúng tuyệt đối thì hơi sai: nguồn giờ cũng có sai số; sai ở nguồn truyền sang máy khách [S2 §3.2].
- Trong truyện, Đình Sinh vừa là một bên gửi thư vừa đặt trạm — thư Đình Sinh tới trạm gần như ngay, thư làng Chè đi ba ngày. Đây chính là điểm "không công bằng" của thứ tự nhận; nói rõ được thì tốt [S3 tr. 561].

## 4. Nhịp "Khác với làng ở chỗ…" — các phương án có nguồn

- **K1 (khuyến nghị): máy tính ước được mình có thể sai tối đa bao nhiêu; làng thì không biết trống mình lệch bao nhiêu.** Gợi ý: "Khác với làng ở chỗ: mỗi lần so giờ, máy còn tính được mình có thể sai tối đa bao nhiêu — và có hệ thống dựa vào con số đó để chờ cho chắc." Nguồn: S1 §4 ("LAMBDA … represents the maximum error due to all causes"), §10, §11.2.1 (khoảng θ ± λ); S5 §1, §3 (TrueTime trả về khoảng; "slows down to wait out that uncertainty"). Ưu điểm: khớp đúng cụm "khi không biết sai số" trong *Ý chính*, chặn hiểu lầm "giờ máy thì vô dụng", và cho K5 của brief một chỗ đứng gọn. Lưu ý: λ là *ước lượng* sai số tối đa của giao thức, không phải bảo đảm vật lý tuyệt đối (TrueTime cũng dựa trên giả định độ trôi ≤ 200 µs/s [S5 §5.3]) — tránh từ "chắc chắn", "đảm bảo".
- **K2: lệch ở máy chỉ tính bằng phần nghìn giây, nhưng hai việc cách nhau còn ngắn hơn thế thì vẫn đảo thứ tự như thường.** Gợi ý: "Khác với làng ở chỗ: máy lệch nhau chỉ vài phần nghìn giây chứ không cả canh giờ — nhưng hai việc cách nhau ít hơn thế thì vẫn đảo thứ tự." Nguồn: S1 §1 (độ chính xác cỡ micro- tới mili-giây tuỳ điều kiện), S3 tr. 563 (ε ≤ μ), E1. Lưu ý: không nói "máy làm hàng nghìn việc mỗi mili-giây" (không có nguồn trong research này); "vài phần nghìn giây" chỉ là mức thường gặp theo S1 §1 trong điều kiện tốt — trên Internet có thể vài chục ms (S1 §1, E1). An toàn hơn: "lệch rất nhỏ, tính bằng phần nghìn giây".
- **K3: máy so giờ đo cả thời gian tin đi và về để trừ ra; làng nghe trống thì không trừ được đường xa.** Gợi ý: "Khác với làng ở chỗ: máy so giờ qua mạng còn đo thời gian tin đi và về để trừ ra — phần không đo được mới thành sai số." Nguồn: S1 §8 (θ, δ), §10 (δ/2 trong λ), E1. Lưu ý: chỉ dùng nếu phần truyện có cảnh "so trống" bằng nghe/nhắn tin; nếu không thì không có gì để đối chiếu.
- **K4 (dự phòng): giờ trên máy có thể bị chỉnh nhảy lùi, nên ngay giờ của một máy cũng không chắc luôn tăng.** Nguồn: S6 (CLOCK_REALTIME "affected by discontinuous jumps"; CLOCK_MONOTONIC "will not go backwards"), S1 §11.2.3 + Phụ lục A ("stepped backwards"). Hay nhưng mở thêm khái niệm mới; không khuyến nghị cho video 90 giây.

Chọn **một** (bible: một câu, 3–5 giây). Khuyến nghị **K1**.

## 5. Đề xuất sửa brief / outline

1. **[minor→major tuỳ cách đọc] Câu kết nháp ở outline: "Mỗi làng một cái trống. Đừng bắt chúng nói cùng một giờ."** Vế sau dễ hiểu thành "đừng đồng bộ đồng hồ", trong khi chính tập này cho các làng so trống (NTP), và hệ thống thật xếp theo timestamp còn *yêu cầu* đồng bộ giờ [S7: "Cassandra's correctness does depend on these clocks, so make sure a proper time synchronization process is running such as NTP"]. Ý đúng là "đừng **tin** chúng nói cùng một giờ / đừng xếp thứ tự chỉ bằng giờ của từng trống". Gợi ý (scriptwriter chọn): "Mỗi làng một cái trống. So trống cho đỡ lệch, nhưng đừng tin chúng nói cùng một giờ." hoặc "Mỗi làng một cái trống. Đừng tin chúng cùng một giờ."
2. **[minor] Brief khẳng định 2 "sai số phụ thuộc mạng".** Đúng nhưng thiếu: RFC 5905 §3 nói phụ thuộc "network path **and** system clock stability", tăng theo số tầng và độ trễ đi–về. Nếu VO chỉ nói "phụ thuộc đường mạng" vẫn chấp nhận được; đừng nói "chỉ phụ thuộc mạng".
3. **[minor] Brief khẳng định 3.** Ghi "lệch **giữa hai đồng hồ** lớn hơn khoảng cách giữa hai sự việc". Lệch của từng máy so với giờ chuẩn không quyết định; nếu hai máy cùng nhanh 1 giờ thì vẫn xếp đúng.
4. **[minor] Outline cột nguồn hàng 37 "RFC 5905 (NTPv4); Lamport 1978".** Thêm **Défago, Schiper, Urbán (2003/2004) — fixed sequencer** làm nguồn A cho giải pháp "trạm đánh số" [S4]; Lamport 1978 chỉ có phản ví dụ về điều phối trung tâm [S3 tr. 561], không định nghĩa sequencer. Tùy chọn: Spanner OSDI 2012 [S5] nếu dùng K1.
5. **[minor] "Trạm lại thành một chỗ phải qua" (outline).** Đúng [S4 Note 9]. Có thể thêm "trạm đóng cửa thì cả vùng không đánh số được" [S4 §7.1: "does not tolerate the failure of the sequencer"] — **chỉ** với bản cơ bản; không nói "mọi hệ thống có sequencer đều chết khi sequencer hỏng" (có biến thể thay trạm, moving sequencer [S4 §7.2]).
6. **[minor, phần truyện — chưa kiểm nguồn] Giờ can chi và "trống canh".** (a) Truyện chỉ cần giờ Mão đứng trước giờ Thìn; nếu hình/VO ghi quy đổi ra giờ đồng hồ (vd. "Mão 5–7 giờ") thì cần nguồn — research này chưa kiểm. (b) `season-2.md` §3 gọi là "trống canh"; theo hiểu biết chung, "canh" là các phần của **đêm**, trong khi giờ Mão/Thìn rơi vào sáng sớm — nên kiểm hoặc dùng chung "trống" / "trống báo giờ" cho khỏi vướng. Đây là chi tiết văn hoá, không phải khẳng định kỹ thuật; ghi để scriptwriter/chủ series quyết.
7. **[ghi chú, không sửa] Brief *Ý chính*** khớp nguồn; giữ nguyên cụm "khi không biết sai số" — nó là chỗ nối với K1 và TrueTime.

## 6. Kiểm các ⚠ của tập 37 (outline-s2 "Ghi chú cho người viết")

- ⚠ "NTP giảm chứ không xoá lệch" → **đúng**. S1 §4: mục tiêu "minimize", "synchronized" = "below nominal tolerances"; λ là "maximum error due to all causes" luôn được tính [S1 §4, §10]. Bằng chứng: E1 (~80 ms lệch trên máy có đồng bộ). Cấm các cụm "khớp giờ hoàn toàn", "cùng một giờ", "hết lệch".
- ⚠ "Số ở trạm là thứ tự nhận, không phải thứ tự gửi" → **đúng**. S4 §7.1: sequencer gán số "upon receiving m"; S3 tr. 561: thứ tự nhận ở nơi điều phối trung tâm có thể ngược cả thứ tự nhân quả. Lưu ý vẽ: số trên thư phải được ghi **ở trạm khi thư tới**, không phải ở làng khi gửi.

## 7. Ví dụ thực tế (cho mở đầu / hình nhắc)

- **Ví dụ "gọi điện" của Lamport (1978)** [S3 tr. 562]: một người gửi yêu cầu A trên máy A, rồi gọi điện bảo bạn ở thành phố khác gửi yêu cầu B trên máy B; B có thể được xếp trước A. Ví dụ có thật trong bài báo gốc, dùng được làm câu đối chiếu sau phần truyện. Mở tập vẫn là chuyện làng (theo series).
- **Hệ thống thật xếp theo giờ máy** [S7]: Cassandra gắn timestamp cho mỗi lần ghi (từ client hoặc node điều phối) và "ghi sau cùng thì thắng"; tài liệu chính thức nói tính đúng **phụ thuộc vào đồng hồ** và yêu cầu chạy NTP. Đây cũng là mầm ds39 ("ghi sau cùng thì thắng — mà 'sau cùng' dựa trên trống lệch"). Bible §7.6: chỉ dùng làm ví dụ có nguồn, không đánh giá sản phẩm; không bắt buộc nêu tên.
- **Spanner/TrueTime** [S5]: hệ thống thật trả giờ dưới dạng khoảng và chờ hết khoảng không chắc. Dùng cho K1 nếu cần.
- **Tự đo [E1]**: máy đang đồng bộ vẫn lệch ~80 ms; dùng làm hình được (vd. "một chiếc laptop, so với ba máy chủ giờ: lệch ~0,08 giây") **chỉ khi** ghi rõ là một lần đo, và không nêu tên/IP máy chủ.
- Không dùng postmortem sự cố cụ thể (không tìm/không xác minh; leap second ngoài phạm vi).

## 8. Hiểu lầm phổ biến & sắc thái (để không đơn giản hoá sai)

- **"Bật NTP là giờ các máy khớp nhau."** Sai — giảm lệch, không về 0; sai số tuỳ đường mạng, đồng hồ, số tầng [S1 §3, §4; E1].
- **"Lệch vài mili-giây thì không sao."** Tuỳ: nếu hai việc cách nhau ít hơn độ lệch thì vẫn có thể đảo [S3 tr. 563; E2]. Không có ngưỡng "an toàn" chung.
- **"Xếp theo giờ máy thì sai, nên giờ máy vô dụng."** Không — giờ máy dùng được khi biết và giới hạn được sai số (NTP ước sai số tối đa [S1 §4]; TrueTime [S5]); và vẫn hữu ích cho việc như hiển thị, đo gần đúng. Tránh tuyệt đối hoá "không bao giờ dùng giờ".
- **"Thứ tự ở sequencer là thứ tự thật."** Không — là thứ tự tới nơi; có thể ngược cả nhân quả [S3 tr. 561]. Nhưng nó **nhất quán**: mọi nơi thấy cùng một thứ tự [S4] — đó mới là thứ nó mang lại.
- **"Một đồng hồ tốt thì không trôi."** Mọi đồng hồ đều trôi, kể cả nguyên tử [S3 tr. 563; S5 §3]; khác nhau ở mức độ.
- **"Giờ trên một máy luôn tăng dần."** Không chắc: giờ hệ thống (CLOCK_REALTIME) có thể bị chỉnh nhảy, kể cả lùi; muốn đo khoảng thời gian thì dùng đồng hồ đơn điệu (CLOCK_MONOTONIC) [S6; S1 §11.2.3, Phụ lục A]. Ngoài phạm vi video, chỉ để biết.
- **"Lamport clock là cách sửa đồng hồ lệch."** Không phải ý tập này; Lamport clock (ds38) không đo giờ, chỉ giữ thứ tự nhân quả, và chỉ có chiều a→b ⇒ C(a) < C(b) [S3; ⚠ 38]. Teaser ds37 không được hứa "tập sau biết chính xác việc nào trước" — nên giữ dạng câu hỏi như outline.
- **"Thứ tự một phần" ở mầm tập sau.** Với hai việc không liên quan (làng Gốm nhắn làng Chài, không qua trạm), có thể **không có** câu trả lời "việc nào trước" trong hệ thống [S3 tr. 558]. Teaser dạng câu hỏi là đúng.
- **Phạm vi:** không nói thuật toán NTP chi tiết, leap second, PTP, giá trị PHI/STEPT, con số độ lệch "điển hình" (brief).

## 9. Code

Không có code trên màn hình theo brief. Demo kiểm chứng ở `research/code/`: `ntp_offset.py` (đo θ, δ theo RFC 5905 §8), `order_demo.py` (mô phỏng giả định tình huống brief), output `output-ntp.txt`, `output-sntp.txt`, `output-order.txt`, `README.md` (macOS 15.5, Python 3.9.6; chạy 2026-10-31T21:57Z).

## Không tìm được nguồn (phải bỏ khỏi script)

- Con số độ lệch/độ trôi "điển hình" của máy tính ngày nay, hay "NTP chính xác tới X ms" không kèm điều kiện → không dùng (số trong S1 §1 gắn điều kiện; PHI 15 ppm là giả định dung sai; κ ≤ 10⁻⁶ là của bài 1978; số TrueTime là Google 2012).
- "NTP làm giờ khớp hoàn toàn / về 0" → không có nguồn, trái S1 §4.
- "Thứ tự ở trạm là thứ tự thật / công bằng" → bị S3 tr. 561 bác.
- "Máy làm hàng nghìn việc mỗi mili-giây" (nếu muốn dùng cho K2) → không có nguồn trong research này.
- Postmortem/sự cố công khai do lệch đồng hồ → không tìm/không xác minh.
- Quy đổi giờ can chi ↔ giờ đồng hồ; "trống canh" có dùng cho giờ ban ngày → chưa kiểm (chi tiết văn hoá, §5.6).
