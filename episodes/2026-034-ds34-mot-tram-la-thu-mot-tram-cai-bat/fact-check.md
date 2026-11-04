# Fact-check — 2026-034-ds34-mot-tram-la-thu-mot-tram-cai-bat

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-11-01
- **Kết quả:** passed sau re-check v2 (vòng 1: failed, 3 major, 6 minor)

Phương pháp: tải lại bằng curl và grep nguyên văn: RFC 9110, 2681, 7413, 9112, 896, 8446, **9846** (bản .txt, rfc-editor.org); HPBN ch.1 (S3, HTML, mở lại vì research đọc qua công cụ tóm tắt); Rails Guides v8.1.4 (S8, HTML, mở lại câu "just 2 queries"); Azure Chatty I/O (S7); AIP-231/233/158 (bản markdown trên GitHub `aip-dev/google.aip.dev` master); SQS `SendMessageBatch` (S12); DynamoDB `BatchGetItem` (S13); Kafka `ProducerConfig.java` trunk (S14). Mở thêm Firestore REST `documents.batchGet` (đề xuất nguồn mới, xem #F7). Đã chạy lại `research/code/batch_sim.py`. Đã đối chiếu ds33 (`script.vi.md` v1) và ds35 (`script.vi.md`).

**Kết quả đối chiếu câu trích trong `sources.md`:** mọi câu trích của S1–S4, S6–S15 đều có nguyên văn trong nguồn.
- S3 (HPBN): ba câu "a function of distance over speed with which the signal propagates", "the speed of light places a hard limit on the minimum latency", "Latency, not bandwidth, is the performance bottleneck for most websites!" — **có nguyên văn**.
- S8 (Rails): "The above code will execute just 2 queries, as opposed to the 11 queries from the original case" — **có nguyên văn** (với `includes` và cả `preload`; riêng `eager_load` ra 1 truy vấn — script dùng "gộp còn 2", đúng với `includes`).
- S5: câu trích đúng với RFC 8446, nhưng **RFC 8446 đã bị RFC 9846 thay thế** (xem #F3). Trong RFC 9846, Figure 1 "Message Flow for Full TLS Handshake" và câu "A failure of the handshake… triggers the termination of the connection" nằm ở **§2**; gạch đầu dòng 0-RTT ("saving a round trip at connection setup for some application data") nằm ở **§1.3** (không còn ở §1.2 như RFC 8446 — §1.2 của 9846 là "Relationship to RFC 8446").

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Một trăm cái bát… một trăm chuyến đò." | Hook, nhịp 1 (VO + on-screen) | ASSUMPTION | — | Nhịp 5 chứng minh (100 lá, 100 chuyến). Khớp teaser ds33 nhịp 14 ("một trăm món gốm, mỗi món một lá thư, một chuyến đò") | — | — |
| 2 | "Làng giờ có năm xóm. Hỏi gì xóm Gốm, phải gửi thư qua đò, chờ thư về." | Nhịp 2 | ASSUMPTION | — | Hư cấu, đúng season-2 §3 (xóm Gốm bên kia sông) | — | — |
| 3 | Visual nhịp 2: "**Hòm thư** có khoá chung (nhắc ds33) chỉ vẽ một lần" | Nhịp 2 (visual) | — | season-2 §5 | Sai từ ẩn dụ: season-2 §5 quy định cái được khoá chung là **tráp thư**, "không gọi 'hòm thư' — hòm thư là message queue". ds33 dùng "tráp thư" | minor | Đổi thành "**Tráp thư** có khoá chung (nhắc ds33) chỉ vẽ một lần". Cũng áp dụng cho mọi chỗ storyboard nhắc lại |
| 4 | "Hỏi một món: một chuyến. Viết thư thì nhanh, ngồi đò mới lâu." · "Mười món: mười chuyến. Lá này về, lá kia mới đi." · "100 kiểu bát — 100 lá thư — 100 chuyến… Tối rồi, chưa đủ giá." | Nhịp 3–5 | ASSUMPTION | — | Hư cấu; "lá này về, lá kia mới đi" dựng đúng điều kiện tuần tự mà nhịp 9 dùng | — | — |
| 5 | Cam: "Gộp lại." Một lá cả danh sách, một chuyến đi về. Cái giá: chờ ghi đủ mới gửi; lá có hạn; dòng hỏi nhầm thì có quầy trả cả lá, có quầy điền từng dòng, ghi rõ dòng nào thiếu | Nhịp 6 | ASSUMPTION | (đối ứng S7, S9, S10, S12, S14) | Ẩn dụ đúng: có giá, có giới hạn, lỗi từng phần **tuỳ quầy**. Câu dài nhất tập (59 từ) và lặp gần nguyên ý ở nhịp 10–11 — xem #F1 | — (xem #F1) | Rút gọn, xem #F1 |
| 6 | "Trong hệ thống, mỗi chuyến đò đi về là một **round trip**." · on-screen "một lượt đi về (khứ hồi)" | Nhịp 7 | FACT | S2 (S1) | verified — RFC 2681 định nghĩa round-trip delay (gửi đi → nhận về). S1 chỉ nêu mô hình request/response, không định nghĩa RTT; nên đặt S2 trước | — | (tuỳ chọn) Nhãn `FACT [S2][S1]` |
| 7 | "Mỗi lần hỏi rồi chờ tốn ít nhất một lượt đi về." · on-screen `request → response = ≥ 1 round trip` | Nhịp 8 | FACT | S1, S2 | verified (suy luận trực tiếp: S1 "stateless request/response protocol"; một yêu cầu chờ trả lời phải có đi và về). Điều kiện "hỏi rồi chờ" đúng; kể cả 0-RTT/TFO vẫn cần một lượt để có câu trả lời | — | — |
| 8 | "Đường càng xa càng lâu." · on-screen "đường xa → mỗi lượt lâu hơn" | Nhịp 8 | FACT | S2 (A), S3 (B) | verified — S2: giá trị tối thiểu phản ánh "delay due only to propagation and transmission delay"; S3 (đã mở lại): propagation "a function of distance over speed". Phần "theo khoảng cách" chỉ nằm nguyên văn ở nguồn B; chấp nhận vì đây là mô tả vấn đề (không phải giải pháp) và là vật lý cơ bản | — | — |
| 9 | "Với câu hỏi nhỏ, thời gian đi về chiếm phần đáng kể." | Nhịp 8 | FACT | S4 | verified — RFC 7413 §1: "For short Web transfers this additional RTT is a significant portion of overall network latency". Đã bỏ "phần lớn" theo brief. RFC 7413 là Experimental — chỉ dùng cho câu mô tả RTT, chấp nhận | — | — |
| 10 | "Hỏi từng món, chờ xong mới hỏi tiếp: thời gian cộng dồn theo số món." | Nhịp 9 | FACT | S7 + mô phỏng | verified, có điều kiện tuần tự — S7: "the cumulative effect of numerous I/O operations can slow down the system", "too many network round trips". Mô phỏng chạy lại: tuần tự 100 lượt ≈ 5,29 s ≈ 100 × RTT (ASSUMPTION 50 ms) | — | — |
| 11 | "Gọi là **chatty API**." · on-screen `chatty API` | Nhịp 9 | FACT | S7 | partially — S7 không có cụm "chatty API" (đã grep cả trang: chỉ có "chatty I/O"). S7 có mô tả đúng trường hợp API ("Implementing a single logical operation as a series of HTTP requests… too many network round trips") nên **nội dung** đúng, chỉ **tên** không có trong nguồn A | minor | Hoặc đổi on-screen thành `chatty I/O` (đúng tên S7) và VO "gọi là chatty, hỏi han lắt nhắt" / "chatty I/O"; hoặc giữ `chatty API` nhưng researcher bổ sung một nguồn A dùng đúng cụm này. Không bắt buộc đổi VO nếu thêm nguồn |
| 12 | "Một dạng: vấn đề **N+1**." | Nhịp 9 | FACT | S7 | verified — S7: O/RM lấy từng bản ghi con "is known as the N+1 problem", nằm trong mục nguyên nhân của chatty I/O | — | — |
| 13 | On-screen: "ví dụ Rails: 1 + 10 = 11 lần hỏi → gộp còn 2"; visual "10 cuốn sách" + 10 mũi tên "tác giả?" | Nhịp 9 | FACT | S8 | verified — nguyên văn "executes 1 (to find 10 books) + 10 (one per each book to load the author) = 11 queries in total" và "will execute just 2 queries, as opposed to the 11 queries" (đã mở lại HTML v8.1.4). Đã ghi "ví dụ Rails" — là truy vấn DB, không phải đường xa; đúng ghi chú script | — | — |
| 14 | "Cách làng làm là **batching**: ít lần gửi hơn, mỗi lần to hơn." | Nhịp 10 | FACT | S7 | verified — "packaging the data into larger, fewer requests"; "larger response body per request" | — | — |
| 15 | "Đổi lại: **món đầu phải chờ gom**, gói có giới hạn." | Nhịp 10 | FACT | S14, S12, S13 | partially — "gói có giới hạn" verified (SQS 10 tin / 1 MiB; DynamoDB 100 món / 16 MB). "Món đầu phải chờ gom": S14 nói producer "will wait **for up to** the given delay", và gửi ngay khi đủ `batch.size`; khi đã có sẵn cả danh sách (đúng truyện bà Hai) thì không có chờ gom ở phía mạng. "Phải" hơi tuyệt đối | minor | "món đầu **có thể** phải chờ gom" — hoặc bỏ hẳn nửa câu này ở nhịp 10 (xem #F1: cái giá đã nói ở nhịp 6 và còn trên màn hình) |
| 16 | "Một món lỗi thì tuỳ nơi: có nơi trả cả lô hoặc không gì; có nơi trả từng món, nói rõ món nào lỗi." · on-screen `partial failure` · **cả lô / không gì** — hoặc — **từng món + chỉ rõ món nào lỗi** | Nhịp 11 | FACT | S9, S10, S12 | verified — S10 (AIP-231): batch get "must be atomic… (no partial success)"; S9 (AIP-233): "may support atomic… or partial success", `failed_requests` theo "index of the request"; S12: "result of sending each message is reported individually… check for batch errors even when the call returns an HTTP status code of 200". ⚠34 "batch không phải lúc nào cũng thành công từng phần" — **đạt**, nói rõ là tuỳ thiết kế. Xem #F7 về ví dụ **đọc** | — (xem #F7) | — |
| 17 | "Danh sách quá dài thì chia trang, kèm mốc để hỏi trang sau: **pagination**." · `page token` · visual "tờ cuối ô mốc để trống" | Nhịp 12 | FACT | S11 | verified — AIP-158: `page_token`/`next_page_token`; "If the end of the collection has been reached, the `next_page_token` field must be empty"; token "must be opaque". Dùng "mốc", không dùng "dấu" — đúng season-2 §5 | — | — |
| 18 | "Khác với làng ở chỗ: chuyến đầu đắt hơn, phải mở kết nối, bắt tay trước. Các lá sau dùng lại kết nối, khỏi bắt tay lại, nhưng hỏi rồi chờ thì mỗi lá vẫn một lượt." | Nhịp 13 | FACT | S4, S5, S6 | Về kỹ thuật: verified (RFC 7413 "3WHS… adds one RTT"; RFC 9846 §2 handshake trước Application Data; RFC 9112 §9.3 persistent connections; vế "hỏi rồi chờ" có điều kiện đúng vì §9.3.2 pipelining). Nhưng **không phải điểm "khác với làng"** — mâu thuẫn với chính truyện làng ds33 và lặp ds33 — xem #F2 | **major** | Dùng phương án dự phòng (gửi song song), xem #F2 |
| 19 | (Ngầm) "Các lá sau… khỏi bắt tay lại" | Nhịp 13 | FACT | S6 | partially — chỉ đúng khi kết nối còn được giữ (S6 §9.3 là mặc định, nhưng kết nối có thể bị đóng; mở lại thì bắt tay lại, có thể rút gọn bằng resumption — RFC 9846 §2.2) | minor | Nếu vẫn giữ nhịp 13 hiện tại: "…**nếu giữ kết nối**, các lá sau khỏi bắt tay lại". Nếu đổi theo #F2 thì không còn áp dụng |
| 20 | "Thư nhẹ mà đường xa, thì cái đắt là số chuyến, không phải số chữ." | Nhịp 14 (câu kết, cartouche) | OPINION | S3, S4, S7 | Chấp nhận — câu có điều kiện "thư nhẹ mà đường xa"; ⚠34 "quy tắc cho request nhỏ, không phải định luật" — **đạt**. Gắn OPINION đúng. S7 "don't make your I/O requests too large" là giới hạn của quy tắc, script đã ghi | — | — |
| 21 | "Nhưng rồi… gộp rồi vẫn xa: xóm Chè đi về ba giờ, chỉ để xem mẫu hàng." · **Tập sau:** Xóm Chè chờ ba giờ | Nhịp 15 | ASSUMPTION | season-2 §3 | Khớp outline hàng 34 "Mầm tập sau", tên tập 35, và ds35: hook "Xem một cuốn danh mục… mất ba giờ đường", nhịp 2 `đi về ~3 ngày`, nhịp 4 "Gộp cả danh sách vào một lá thư rồi — vẫn ba giờ (hình đã quen từ tập 34)" | — | — |
| 22 | Header: "**Số âm tiết (VO):** ~327 (đếm tay theo từ…)" | Header | — | season-2 §2.4 | wrong — chạy nguyên lệnh bible §6 trong repo ra **347** (> 330). season-2 §2.4 cấm đếm tay và yêu cầu ghi kết quả lệnh vào header | **major** (cùng #F1) | Cắt ≥ 17 từ, xem #F1; ghi kết quả lệnh vào header |
| 23 | `[S5]` = RFC 8446 | Nhãn nhịp 13, sources.md | FACT (trích dẫn) | S5 | Nguồn đã bị thay thế — xem #F3 | **major** | Xem #F3 |
| 24 | Ghi chú cho fact-checker, nhịp 11: "khớp với việc AIP-231 nguyên khối và **DynamoDB BatchGetItem thành công một phần**" (ý: quầy "ghi rõ dòng nào thiếu") | Ghi chú script / sources | — | S13 | wrong (lập luận, không phải lời đọc) — xem #F7 | minor | Xem #F7 |

## Phát hiện chi tiết

### F1 — Độ dài vượt trần (major)

Lệnh (chạy nguyên văn trong thư mục tập, locale mặc định):
```
awk -F'|' '/^\| [0-9]/{print $4}' script.vi.md | wc -w   →   347
```
Trần season-2 §2.4: **≤ 330** → phải cắt **ít nhất 17 từ**; khuyến nghị cắt ~25 để có dư (header tự ghi các thuật ngữ tiếng Anh đọc lên dài hơn ~7 âm; ds25 ở 332 đã chạy ~92s).

Đếm theo nhịp (cùng lệnh, từng dòng): 1: 8 · 2: 20 · 3: 13 · 4: 11 · 5: 23 · **6: 59** · 7: 14 (có 2 từ "(tiếng mõ)") · 8: 29 · 9: 24 · 10: 24 · 11: 24 · 12: 14 · **13: 37** · 14: 15 · 15: 17.

Chỗ nên cắt (cả ba đều không làm mất ý, vì nhịp 6 và nhịp 10–11 đang nói cùng một danh sách "cái giá" hai lần):

| Nhịp | Hiện tại | Đề xuất (scriptwriter chọn chữ cuối) | Từ |
|---|---|---|---|
| 6 | "…Cái giá: phải chờ ghi đủ mới gửi; mỗi lá chỉ ghi được có hạn; một dòng hỏi nhầm thì có quầy trả lại cả lá, không điền gì, có quầy điền từng dòng, ghi rõ dòng nào thiếu." | "…Cái giá: phải chờ ghi đủ mới gửi; lá có hạn; dòng hỏi nhầm thì có quầy trả cả lá, có quầy ghi rõ dòng nào thiếu." | 59 → 49 (−10) |
| 13 | (nhịp "Khác với làng" hiện tại) | Phương án dự phòng, xem #F2: "Khác với làng ở chỗ: máy không cần chờ lá này về mới gửi lá kia; gửi nhiều lá cùng lúc được, nhưng mở quá nhiều đường thì nơi nhận tốn sức." | 37 → 34 (−3) |
| 10 | "Cách làng làm là batching: ít lần gửi hơn, mỗi lần to hơn. Đổi lại: món đầu phải chờ gom, gói có giới hạn." | "Cách làng làm là batching: ít lần gửi hơn, mỗi lần to hơn." (cái giá giữ trên màn hình `cái giá: chờ gom · gói có giới hạn`, và đã có trong VO nhịp 6) — đồng thời giải quyết #15 | 24 → 14 (−10) |

Đã thử áp ba thay đổi trên vào **bản sao tạm** (không sửa script) và chạy lại lệnh: **320**. Chỉ áp nhịp 6 + 13 thì ra **334** (vẫn vượt); áp nhịp 6 + 10 (giữ nhịp 13 cũ) ra **327**. Phương án khác nếu muốn giữ nhịp 10: bỏ VO nhịp 12 (pagination, 14 từ, outline ghi là "ghi chú phụ") và chỉ để on-screen — nhưng ưu tiên phương án bảng trên.

Sau khi sửa: ghi đúng kết quả lệnh vào header (bỏ "~327 đếm tay"), đọc thử bằng Thanh Bình và bấm giờ.

### F2 — Nhịp "Khác với làng" mâu thuẫn với ds33 và lặp ds33 (major)

Đánh giá yêu cầu: nhịp 13 hiện tại **không đọc được như một mạch nối tiếp** ds33; nó **mâu thuẫn** với truyện làng đã dựng ở ds33.

- Nhịp này phải chỉ ra chỗ làng **không** khớp với hệ thống (bible §7.5). Script nói chỗ khác là "chuyến đầu đắt hơn, phải mở kết nối, bắt tay trước"; ghi chú cho fact-checker giải thích "còn chuyến đò thì chuyến nào cũng như nhau".
- Nhưng ở ds33, **chính làng** đã có bước này: nhịp 4 "trước khi làm ăn, hai bên gửi nhau vài lá thư… ghép ra một chìa chung"; nhịp 6 "Cái giá: thêm một lượt đi về lúc đầu" (visual: "Đò đi rồi về thêm một chuyến trước lá thư hỏi giá đầu tiên"). ds34 nhịp 2 còn vẽ lại tráp/chìa chung của ds33. Vậy trong làng Đình Sinh, chuyến đầu **cũng** đắt hơn → điều nhịp 13 gọi là "khác với làng" thực ra **giống** làng. Người đã xem ds33 sẽ thấy mâu thuẫn; người chưa xem thì hiểu sai rằng làng không có bước mở đầu.
- Phần còn lại không có trong làng (bắt tay TCP riêng ngoài TLS) không được VO tách ra, và tách ra thì quá chi tiết cho 9 giây.
- Thêm nữa, ý "một lượt đi về khi mở kết nối, không phải mỗi yêu cầu" đã được ds33 nhịp 11 dạy gần nguyên văn ("Cái giá: một lượt đi về khi mở kết nối, không phải mỗi yêu cầu"; visual "sau đó nhiều thư đi trên cùng một đường ống"). ds34 nhắc lại thì không thêm gì mới.

Về kỹ thuật, các câu trong nhịp 13 đúng (#18). Lỗi nằm ở chức năng của nhịp: nó gây hiểu lầm về chỗ ẩn dụ khớp và không khớp. Vì vậy xếp **major**, không phải blocker.

**Đề xuất:** dùng phương án dự phòng của scriptwriter (gửi song song), với hai chỉnh chữ:
- VO (34 từ): "Khác với làng ở chỗ: máy không cần chờ lá này về mới gửi lá kia; gửi nhiều lá cùng lúc được, nhưng mở quá nhiều đường thì nơi nhận tốn sức."
- Đổi "nơi nhận quá tải" thành "nơi nhận tốn sức" (hoặc "tốn sức cả hai đầu"). S6 §9.4 nói "A client ought to limit the number of simultaneous open connections" và "each connection consumes server resources", **không** nói là quá tải. "Quá tải" là suy rộng.
- Nguồn: S6 §9.3.2 (pipelining: "send multiple requests without waiting for each response") và §9.4 (giới hạn kết nối, tốn tài nguyên server). Đây đều là nguồn hạng A, đạt season-2 §2.1. Mô phỏng `batch_sim.py` có trường hợp song song 10 luồng ≈ 10 × RTT, chỉ dùng để minh hoạ, không lên màn hình.
- Phương án này là một điểm "khác" thật: làng chỉ có một con đò và đã dựng sẵn "lá này về, lá kia mới đi" ở nhịp 4. Nó cũng làm rõ điều kiện "chờ xong mới hỏi tiếp" của nhịp 9: 100 câu bằng 100 lần chờ **chỉ khi** gửi tuần tự. Phương án không đụng ds33 hay ds35 (⚠35 "gần lại rút ngắn mỗi lượt, không giảm số lượt" vẫn giữ được).
- Cần sửa đi kèm: on-screen nhịp 13, ví dụ `Khác với làng: không cần chờ từng lá · gửi song song được · nhiều đường quá → tốn sức nơi nhận`. Visual: bỏ vòng "bắt tay"/trao chìa; thay bằng nhiều mũi tên đi về chồng lên nhau theo thời gian, cạnh một con đò đơn lẻ của làng. Nhãn `FACT [S6]`.
- ⚠34 "bắt tay TLS tính theo kết nối, không theo từng lá" vẫn đạt: visual nhịp 2 chỉ vẽ trao chìa **một lần**, và ds33 nhịp 11 đã nói ý này. Không cần nhắc lại.

Nếu chủ series vẫn muốn giữ ý "chuyến đầu đắt hơn", câu phải tự nhận là nối tiếp ds33, không được gọi là "khác với làng". Lúc đó vẫn phải tìm một điểm "khác với làng" khác cho nhịp 13, nên phương án song song vẫn là lựa chọn gọn nhất.

### F3 — S5 dẫn RFC 8446 đã bị thay thế (major)

Đã tự mở https://www.rfc-editor.org/rfc/rfc9846.txt. Header ghi "Request for Comments: 9846 · **Obsoletes: 5077, 5246, 6961, 7627, 8422, 8446** · July 2026 · Standards Track". Abstract ghi "This document obsoletes RFC 8446, which specified TLS 1.3". §1.2 ghi đây là "a minor update to TLS 1.3 that retains the same version number". Vì vậy nội dung kỹ thuật không đổi, nhưng tài liệu dẫn phải là bản hiện hành. Season-2 §2.1–2.2 yêu cầu nguồn A, và caption có thể chọn link này.

**Yêu cầu (researcher sửa `research/sources.md`):** đổi S5 thành `RFC 9846 — The Transport Layer Security (TLS) Protocol Version 1.3 (July 2026; obsoletes RFC 8446)`, URL `https://www.rfc-editor.org/rfc/rfc9846.txt`, với **số mục mới**: §2 (Figure 1 "Message Flow for Full TLS Handshake"; "A failure of the handshake or other protocol error triggers the termination of the connection"), §1.3 (gạch đầu dòng 0-RTT "saving a round trip at connection setup for some application data, at the cost of certain security properties"). Đã kiểm: ba câu trích này có nguyên văn trong RFC 9846. Ghi chú truy xuất cập nhật tương ứng.

Nếu áp #F2 thì nhịp 13 không còn dẫn S5. Khi đó có thể bỏ S5 khỏi script, nhưng vẫn phải sửa `sources.md` (hoặc ghi S5 "không dùng trong script") để không còn tham chiếu RFC 8446 như nguồn hiện hành. Không dùng RFC 8446 trong caption.

### F7 — Ví dụ lô **đọc** trả từng món (minor)

Truyện là hỏi giá, tức một thao tác **đọc**. Ghi chú của script cho rằng quầy "ghi rõ dòng nào thiếu" khớp với DynamoDB `BatchGetItem` thành công một phần. Điều này không đúng với nguồn S13 (đã mở lại):
- Thành công một phần của `BatchGetItem` xảy ra khi vượt giới hạn kích thước hoặc throughput, hoặc lỗi nội bộ (`UnprocessedKeys` là phần **chưa đọc**, để gửi lại). Đó không phải món "hỏi nhầm".
- Với món không tồn tại: "If a requested item does not exist, it is not returned in the result". Nghĩa là món đó bị **bỏ qua im lặng**, không có dòng nào ghi "thiếu". DynamoDB cũng "does not return items in any particular order".

VO nhịp 11 là câu khái quát, đúng nhờ S9 (AIP-233 `failed_requests` theo index) và S12 (SQS). Tuy vậy hai nguồn này đều là thao tác **ghi**. Lời đọc không sai, chỉ có lập luận nguồn cho cảnh "quầy (đọc) ghi rõ dòng nào thiếu" là chưa chuẩn.

**Đề xuất:** researcher bổ sung một nguồn A cho lô đọc báo từng món. Ví dụ đã mở: Google Cloud Firestore REST `projects.databases.documents.batchGet` (https://cloud.google.com/firestore/docs/reference/rest/v1/projects.databases.documents/batchGet). Response có union `found` ("A document that was requested") / `missing` ("A document name that was requested but does not exist"). Sửa ghi chú script: bỏ ý "DynamoDB khớp cảnh ghi rõ dòng nào thiếu"; giữ DynamoDB cho "gói có giới hạn" (100 món / 16 MB). Không cần đổi VO.

## Kiểm các ⚠ (season-2 §2.5, outline-s2 "Ghi chú cho người viết", mục 34)

| ⚠34 | Kết quả |
|---|---|
| Bắt tay TLS tính theo kết nối, không theo từng lá | **Đạt**: không có chỗ nào ngụ ý mỗi lá bắt tay lại. Visual nhịp 2 và 13 chỉ vẽ trao chìa một lần, VO nhịp 13 nói "khỏi bắt tay lại". Nhịp 13 có vấn đề về chức năng "khác với làng" (#F2), không vi phạm ⚠ này. Sau khi áp #F2 vẫn đạt (visual nhịp 2 giữ một lần; ds33 nhịp 11 đã dạy) |
| Batch không phải lúc nào cũng thành công từng phần | **Đạt**: nhịp 6 "có quầy… có quầy…", nhịp 11 "tuỳ nơi: có nơi trả cả lô hoặc không gì; có nơi trả từng món", có nguồn S10 nguyên khối / S9, S12 từng món. Nguồn cho lô **đọc** từng món còn thiếu (#F7, minor) |
| "Số chuyến không phải số chữ" là quy tắc cho request nhỏ, không phải định luật | **Đạt**: câu kết có điều kiện "Thư nhẹ mà đường xa", gắn OPINION; nhịp 8 "Với câu hỏi nhỏ…" |
| (brief) Không "batch luôn nhanh hơn" | **Đạt**: không có câu nào nói lô luôn nhanh hơn hay luôn chậm hơn. Nhịp 10 nêu cái giá. "Món đầu **phải** chờ gom" hơi tuyệt đối (#15, minor) |
| (brief) Không con số độ trễ | **Đạt**: con số duy nhất trên màn hình là 1 + 10 = 11 → 2 truy vấn [S8] |

## Liên tục với ds33 / ds35

- **ds33 → ds34:** teaser ds33 ("bà Hai đặt một trăm món gốm, mỗi món một lá thư, một chuyến đò") khớp hook và nhịp 5 của ds34. Cam (đã lớn, khăn đỏ, trưởng trạm thư) và bà Hai (khăn đen) nhất quán. Chỗ chưa khớp: nhịp 13 (#F2) và chữ "hòm thư" ở visual nhịp 2 (#3).
- **ds34 → ds35:** teaser khớp hook ds35 ("Xem một cuốn danh mục… mất ba giờ đường"), khớp nhịp 4 ds35 (lá thư gộp "hình đã quen từ tập 34", "vẫn ba giờ") và tên tập 35. Áp #F2 không ảnh hưởng ds35.
- Lưu ý ngoài phạm vi tập này: `gates.fact_check` của ds33 và ds35 vẫn đang `pending`. Nếu ds33 đổi nhịp 4/6/11 thì phải soát lại #F2.

## Code
- File: `research/code/batch_sim.py` (mô phỏng, không phải code trên màn hình). Môi trường: Python 3.9.6, macOS arm64, chỉ thư viện chuẩn, lệnh `python3 -I batch_sim.py`. Chạy lại 2026-11-01:
  ```
  Tuan tu 100 request :   5.29 s  (~N x RTT = 5.00 s)
  Mot lo 100 mon      :   0.11 s  (~1 x RTT + N x xu ly = 0.10 s)
  Song song 10 luong  :   0.53 s  (~N/10 x RTT = 0.50 s)
  Lo: 98 mon xong, 2 mon loi -> [index 42 NOT_FOUND, index 77 NOT_FOUND]
  Gom 30 ms roi gui    : mon dau cho    99 ms (lo 25 mon) vs gui ngay ~50 ms
  ```
- Khớp `output.txt` về tỷ lệ (bản lưu: 5,43 / 0,13 / 0,55 s; 101 ms, lô 23 món). Độ lệch do độ phân giải `sleep`, đúng như README ghi. Khớp lời nói: có. Tuần tự cộng dồn theo N (nhịp 9), một lô ≈ 1 lượt (nhịp 6, 10), lô báo từng món (nhịp 11), gom làm món đầu chậm hơn (nhịp 10). Mọi số là ASSUMPTION và không lên màn hình — đúng.
- Không có code trên màn hình (script §"Code trên màn hình").

## Hook & tiêu đề
- Được nội dung chứng minh: **có**. Hook "Một trăm cái bát… một trăm chuyến đò" được nhịp 5 chứng minh. Tiêu đề "Một trăm lá thư cho một trăm cái bát" khớp truyện. Không clickbait. Script không chọn hook #3 vì dễ hiểu thành số độ trễ — lý do hợp lý.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII
- [x] Checklist ẩn danh — không áp dụng (không có EXPERIENCE)
- [x] Checklist bảo mật — không áp dụng (không phải nội dung SEC; nhắc TLS chỉ ở mức khái niệm)
- Tên công nghệ thật (Rails) chỉ xuất hiện như ví dụ minh hoạ có nguồn A, không đánh giá công nghệ (bible §7.6) — đạt. AWS/Google/Kafka chỉ nằm trong nguồn, không lên màn hình.
- Nhân vật thiện lương, không gắn vùng miền; tên xóm theo nghề (season-2 §3, §4) — đạt.

## Tổng kết
- Blocker: 0 · **Major: 3** (#F1/#22 độ dài 347 > 330 · #F2/#18 nhịp "Khác với làng" mâu thuẫn và lặp ds33 · #F3/#23 S5 là RFC 8446 đã bị RFC 9846 thay thế) · Minor: 6 (#3 "hòm thư" → "tráp thư" · #11 "chatty API" không có trong S7 · #15 "món đầu phải chờ gom" · #19 "khỏi bắt tay lại" thiếu điều kiện, nếu giữ nhịp 13 cũ · #F7/#24 nguồn cho lô đọc báo từng món · #6 thứ tự nhãn S2/S1, tuỳ chọn)
- **Gate: failed.** Scriptwriter sửa F1, F2 (và các minor). Researcher sửa F3 (S5 → RFC 9846, số mục mới) và F7 (thêm nguồn lô đọc). Sau đó gửi lại để re-check: chạy lại lệnh độ dài và đối chiếu nhịp 13 mới với S6.

## Re-check (v2) — 2026-11-01

- **Script đã kiểm:** script.vi.md (v2) · lệnh bible §6 chạy lại trên file v2: **320** (≤ 330) · timeline 0–85s.
- Phương pháp: tự mở lại S16 (Firestore `documents.batchGet`, trang firebase.google.com "Last updated 2026-03-20 UTC" + `firestore.proto` trên googleapis master) và S17 (Azure "RESTful Web API Implementation Best Practices", ms.date 2026-10-20); grep nguyên văn. S5 (RFC 9846) đã kiểm ở vòng 1. Đối chiếu ds33 `script.vi.md` v2.
- Nguyên văn đã kiểm: S16 "Documents returned by this method are not guaranteed to be returned in the same order that they were requested"; `missing`: "A document name that was requested but does not exist"; proto `returns (stream BatchGetDocumentsResponse)`. S17 "Avoid designing your API based on chatty operations… running 100 smaller requests instead of one larger batch request incurs added overhead…"; "Specify whether a batch is atomic or can partially succeed, and return an outcome for each operation." Có nguyên văn hết.

| Lỗi vòng 1 | Trạng thái | Ghi chú |
|---|---|---|
| F1 / #22 độ dài (major) | resolved | 320. Header đã ghi kết quả lệnh |
| F2 / #18 "Khác với làng" (major) | resolved | Nhịp 13 dùng phương án song song, chữ "tốn sức" khớp S6 §9.4 ("each connection consumes server resources"); §9.3.2 pipelining cho vế "không cần chờ". Visual không còn vòng bắt tay. Đối chiếu ds33 v2: ds33 không nói gì về gửi song song; nhịp 6/11 ds33 (thêm một lượt lúc đầu, theo kết nối) không bị ds34 lặp hay phủ định. Đọc trơn như mạch nối tiếp |
| F3 / #23 S5 = RFC 8446 (major) | resolved | S5 là RFC 9846 (§2, §1.3), câu trích khớp. Script v2 không còn dẫn S5 hay RFC 8446 |
| #3 hòm thư → tráp thư (minor) | resolved | — |
| #11 chatty API (minor) | resolved | Dùng `chatty I/O` (tên S7). S17 dùng "chatty operations", không phải "chatty API", nên giữ `chatty I/O` là đúng |
| #15 "món đầu phải chờ gom" (minor) | resolved | VO bỏ câu; on-screen "có thể phải chờ gom" [S14] |
| #19 "khỏi bắt tay lại" (minor) | n/a | Nhịp cũ đã bỏ |
| F7 / #24 lô đọc báo từng món (minor) | resolved | S16 là lô **đọc** trả `found`/`missing` từng món; S17 "atomic or can partially succeed". S13 ghi chú đúng (món không tồn tại bị bỏ qua im lặng), không còn dùng cho cảnh "ghi rõ dòng nào thiếu" |
| #6 thứ tự nhãn S2/S1 (minor) | resolved | `FACT [S2][S1]` |

### Ghi chú mới (không chặn gate)

| # | Vị trí | Vấn đề | Mức độ | Đề xuất |
|---|---|---|---|---|
| R1 | Header script | Header còn câu "Scriptwriter không chạy được lệnh… cần chạy lại trên file v2 và ghi số đo được vào đây". Fact-checker đã chạy trên v2: 320 | minor | Bỏ câu rào, ghi "320 (fact-checker chạy trên v2, 2026-11-01)" |
| R2 | ds33 nhịp 14 (visual, ngoài tập này) | Teaser ds33 vẽ "một hàng dài đò chở từng lá thư một". Nhiều con đò cùng lúc gợi ý gửi song song, ngược với ds34: làng chỉ có một con đò, "lá này về, lá kia mới đi", và đó chính là điểm "khác với làng" ở nhịp 13 | minor (cho ds33) | Khi storyboard ds33: một con đò đi về nhiều lượt (vạch đếm), không phải nhiều đò |

### Tổng kết re-check
- Blocker: 0 · Major: 0 · Minor: 2 (R1, R2; R2 thuộc ds33)
- **Gate: passed.**

## Re-check độc lập v3.1 — 2026-11-04

- **Phạm vi:** bản script hiện tại (header v3, lịch sử v3.1), SHA-256 `af16d7360543135372e871879361fdf248d433131e428303ad588e19c1a1633e`. Kiểm lại thay đổi sau v2 đã pass, đọc toàn bộ lời đọc và chữ/hình dự kiến; không sửa script.
- **Độ dài:** chạy nguyên lệnh bible §6 trong thư mục tập: `awk -F'|' '/^\| [0-9]/{print $4}' script.vi.md | wc -w` → **313**, đúng header và dưới trần 330. Thời lượng thực tế, phát âm và outro thuộc QA sau khi tạo lại VO.
- **Tự mở nguồn ngày 2026-11-04:** [S2 — RFC 2681](https://www.rfc-editor.org/rfc/rfc2681.txt), [S4 — RFC 7413](https://www.rfc-editor.org/rfc/rfc7413.txt), [S6 — RFC 9112](https://www.rfc-editor.org/rfc/rfc9112.txt), [S7 — Azure Chatty I/O](https://learn.microsoft.com/en-us/azure/architecture/antipatterns/chatty-io/), [S8 — Rails](https://guides.rubyonrails.org/active_record_querying.html#eager-loading-associations), [S10 — AIP-231](https://google.aip.dev/231), [S11 — AIP-158](https://google.aip.dev/158), [S12 — SQS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/APIReference/API_SendMessageBatch.html), [S14 — Kafka source](https://raw.githubusercontent.com/apache/kafka/trunk/clients/src/main/java/org/apache/kafka/clients/producer/ProducerConfig.java), [S16 — Firestore](https://firebase.google.com/docs/firestore/reference/rest/v1/projects.databases.documents/batchGet).

| Khẳng định / thay đổi | Phân loại | Verdict và đối chiếu |
|---|---|---|
| Nhịp 2: một làng, năm xóm; hỏi xóm Gốm qua đò | ASSUMPTION | verified về continuity: season-2 §1/§3. Không còn dân số hay gọi các xóm là làng. Tráp thư có khoá chỉ xuất hiện một lần, không lập lại bắt tay theo mỗi lá. |
| Nhịp 15: xóm Chè đi về ba giờ, bà Thơm mang giỏ chè ở hông | ASSUMPTION | Khớp season-2 §3/§4 và outline-s2 hàng 34–35. Ba giờ là chi tiết hư cấu, không phải latency benchmark. Không cần nguồn ngoài cho con số truyện. |
| Nhịp 7–8: round trip, một lượt đi về; câu hỏi nhỏ có phần chờ đáng kể | FACT S2/S4 | verified: RTT đo hành trình hai chiều; RFC 2681 phân biệt sàn truyền/lan truyền với nghẽn. RFC 7413 nói RTT bổ sung đáng kể với truyền Web ngắn. Script không đổi thành “phần lớn”, không đưa con số tốc độ. |
| Nhịp 9–10: hỏi tuần tự cộng dồn; N+1; Rails 11 → 2; batching ít lần hơn/to hơn | FACT S7/S8 | verified: điều kiện tuần tự được nói rõ. Ví dụ Rails là số truy vấn, không phải đo tốc độ. Azure có N+1 và hướng gom dữ liệu để giảm lượt I/O. |
| Nhịp 6/10–11: có thể chờ gom, gói giới hạn, nguyên khối hoặc từng món | FACT S10/S12/S14/S16 | verified: Kafka cho phép đợi để gom nhưng gửi ngay khi đủ; SQS có giới hạn và báo kết quả từng mục; AIP-231 yêu cầu nguyên khối; Firestore batch đọc có `found`/`missing`, dùng tên món để khớp kết quả, không giả định cùng thứ tự. |
| Nhịp 12: phân trang với mốc trang sau | FACT S11 | verified ở mức khái quát: token mờ, hết kết quả thì không có token tiếp. Khi dựng phải thể hiện đây là khái niệm phân trang riêng; không gắn nhãn AIP-231 cho batch get có pagination (AIP-231 không hỗ trợ phân trang). |
| Nhịp 13: không cần đợi từng lá; nhiều kết nối tiêu tốn tài nguyên bên nhận | FACT S6 | verified: RFC 9112 §9.3.2 cho gửi tiếp trước khi nhận từng phản hồi, §9.4 yêu cầu giới hạn kết nối đồng thời. Không hàm ý phải mở một kết nối cho mỗi request. |
| Nhịp 14: thư nhẹ/đường xa thì chú ý số chuyến | OPINION | Chấp nhận như quy tắc kinh nghiệm có điều kiện; nhịp 10 có giới hạn gói, không biến thành định luật “kích thước không quan trọng”. |

### Kiểm lại toàn bộ ⚠34

| ⚠ | Kết quả |
|---|---|
| TLS bắt tay theo kết nối, không theo từng lá | **Đạt ở script:** tráp đầu cảnh một lần; nhịp 13 không vẽ bắt tay. Khi dựng giữ nguyên quy tắc này. |
| Batch không mặc định thành công từng phần | **Đạt:** nhịp 6/11 có hai cách và nói “tuỳ nơi”. |
| Số chuyến/số chữ là quy tắc cho yêu cầu nhỏ | **Đạt:** “Với câu hỏi nhỏ”, “Thư nhẹ mà đường xa”, nhãn OPINION. |

### Bằng chứng code và kiểm tra khác

- Chạy lại `python3 -I batch_sim.py` (Python 3, thư viện chuẩn): tuần tự **5,29s**, một lô **0,12s**, song song 10 luồng **0,53s**; 98 món xong/2 món lỗi (index 42 và 77); gom 30ms: món đầu **98ms**, lô 24 món so với gửi ngay khoảng 50ms. Khớp xu hướng mô phỏng đã ghi; thay đổi nhẹ do lịch chạy/sleep. Các số là **ASSUMPTION**, không lên màn hình. Không có code cần chạy trên màn hình.
- Hook/tiêu đề được nhịp 5 chứng minh. Không có PII, bí mật, trải nghiệm thật hay hướng dẫn tấn công. Giữ nhân vật và xóm theo bible/season-2; không phát sinh ánh xạ thuật toán đồng thuận.
- **Minor tài liệu duy nhất (không chặn):** ghi chú script nhịp 11 vẫn ghi “Còn chờ” bổ sung nguồn lô đọc, trong khi S16/S17 đã có và nhãn nhịp 11 đã dẫn chúng. Đây là ghi chú cũ; không đưa câu “Còn chờ” vào sản phẩm.

**Kết luận v3.1: blocker 0 · major 0 · minor 1 (ghi chú nội bộ cũ). Gate fact_check: passed.** Việc pass này cho phép làm storyboard/production từ bản đã kiểm; không thay thế QA hình, nghe VO và đo thời lượng.
