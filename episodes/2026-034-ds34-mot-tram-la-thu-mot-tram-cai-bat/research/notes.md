# Research notes — ds34 "Một trăm lá thư cho một trăm cái bát"

Ngày research: 2026-11-01. Nguồn: `research/sources.md` (S1–S17). Cập nhật 2026-11-01 theo fact-check: S5 đổi sang RFC 9846; thêm S16 (Firestore batchGet), S17 (Azure "chatty operations"); sửa ghi chú S13. Mô phỏng: `research/code/` (mọi số là ASSUMPTION).

## Tóm tắt dễ hiểu

- **Một lần hỏi = ít nhất một lượt đi về.** HTTP là giao thức hỏi–đáp: gửi yêu cầu rồi chờ trả lời [S1]. Thời gian một lượt đi về (round trip time, RTT) có phần **sàn** do đường truyền (đường càng dài càng lớn, tốc độ tín hiệu có giới hạn) [S2][S3], cộng phần dao động khi đường nghẽn [S2].
- **Với yêu cầu nhỏ, RTT là phần đáng kể.** RFC 7413: một RTT thêm vào lúc mở kết nối đã là "a significant portion" của độ trễ cho các lần tải nhỏ [S4]. Sách HPBN (B): latency, không phải băng thông, là nút thắt của phần lớn trang web [S3]. → Câu kết "Đường xa thì cái đắt là số chuyến, không phải số chữ" đúng **như kinh nghiệm chung cho yêu cầu nhỏ**, không phải định luật (xem sắc thái).
- **Chatty I/O / thao tác chatty / N+1.** Gọi nhiều yêu cầu nhỏ thay vì một yêu cầu gộp → "too many network round trips" [S7]. Azure khuyên "Avoid designing your API based on chatty operations": "running 100 smaller requests instead of one larger batch request incurs added overhead in the client, on the network, and at the resource server" [S17]. **Thuật ngữ:** tên chính thức trong nguồn A là "Chatty I/O antipattern" [S7] hoặc "chatty operations" [S17]; cụm "chatty API" **không** xuất hiện nguyên văn → script dùng `chatty I/O` (hoặc "API kiểu chatty" như mô tả, không như tên riêng). Rails Guides: lấy 10 cuốn sách rồi hỏi tác giả từng cuốn = 1 + 10 = **11 truy vấn**; dùng `includes` còn **2** [S8]. Azure gọi hiện tượng ORM lấy từng bản ghi con là "N+1 problem" [S7]. Nếu chờ xong lá này mới gửi lá kia, thời gian cộng dồn theo N (tự suy từ S1 + phép cộng; minh hoạ trong `code/output.txt`).
- **Batching = gộp vào một yêu cầu.** Cách sửa chuẩn: "packaging the data into larger, fewer requests" [S7]. Ví dụ API thật: Google AIP-233/231 (batch create/get) [S9][S10], SQS `SendMessageBatch` (tối đa 10 tin) [S12], DynamoDB `BatchGetItem` (tối đa 100 món) [S13], Firestore `documents.batchGet` [S16]. Azure: nên dùng "bounded batch requests" — lô có giới hạn [S17].
- **Lỗi từng phần (partial failure) — TUỲ THIẾT KẾ:**
  - Nguồn A nói thẳng: phải "Specify whether a batch is atomic or can partially succeed, and return an outcome for each operation" [S17].
  - Có API **nguyên khối**: cả lô cùng thành hoặc cùng hỏng. Google: batch **get** phải atomic; batch create **đồng bộ** phải atomic [S10][S9]. Lý do: trả "OK" thì client hiểu là tất cả đã xong [S9].
  - Có API **thành công một phần**: SQS báo kết quả **từng tin** (`Successful`/`Failed` theo `Id`), phải kiểm lỗi kể cả khi HTTP 200 [S12]; **đọc theo lô báo từng món**: Firestore `batchGet` trả mỗi món là `found` (tìm thấy) hoặc `missing` ("A document name that was requested but does not exist"), thứ tự không theo thứ tự hỏi [S16] — đây là ví dụ sát nhất với cảnh bà Hai hỏi giá; DynamoDB thì khác: món **không tồn tại bị bỏ qua im lặng** ("it is not returned in the result"), còn `UnprocessedKeys` chỉ dành cho món chưa xử lý được do giới hạn kích thước/thông lượng/lỗi nội bộ, khuyên gửi lại phần đó có giãn cách (exponential backoff) [S13] — tức là DynamoDB **không** "báo món nào lỗi" theo nghĩa thiếu hàng; Google batch create bất đồng bộ có thể báo `failed_requests` theo **vị trí** từng món [S9].
  - Điểm chung: phản hồi phải chỉ rõ **món nào** (theo vị trí hoặc mã); một danh sách lỗi không chỉ món thì vô dụng [S9 — phần Rationale].
- **Phân trang (ghi chú phụ).** Danh sách có thể dài tuỳ ý và ngày càng dài [S11]. Mỗi trang trả kèm `next_page_token` (mốc để hỏi trang sau); hết danh sách thì mốc rỗng; mốc là chuỗi "mờ" (opaque), người dùng không tự đọc/chế được [S11]. Trang có thể ít món hơn yêu cầu mà chưa phải trang cuối [S11]. DynamoDB cũng dùng `UnprocessedKeys` như "trang tiếp" khi vượt giới hạn kích thước [S13].
- **Cái giá của batching:**
  - **Chờ gom**: Kafka producer cố tình thêm "artificial delay" (`linger.ms`) để gom; tăng lên 50 ms thì giảm số request nhưng thêm tới 50 ms độ trễ khi ít tải [S14]. Cùng ý với thuật toán Nagle trong TCP [S15].
  - **Gói lớn hơn**: phản hồi to hơn, có thể lấy thừa dữ liệu; "don't make your I/O requests too large" [S7]; API có trần kích thước/số món (SQS 1 MiB, 10 tin [S12]; DynamoDB 16 MB, 100 món [S13]).
  - **Gom trong bộ nhớ thì có thể mất** nếu tiến trình chết trước khi gửi [S7].
  - **Phải xử lý lỗi từng phần** (ở trên) [S9][S12][S13].

## Ánh xạ khẳng định trong brief

| # | Khẳng định (brief) | Kết quả | Nguồn | Ghi chú cho scriptwriter |
|---|---|---|---|---|
| 1 | Mỗi request tốn ít nhất một round trip; đường xa thì RTT chiếm phần lớn thời gian request nhỏ | **partially** | S1, S2, S4 (A); S3 (B) | Vế "ít nhất một lượt đi về" cho mỗi lần hỏi-rồi-chờ: OK [S1]. Vế "**phần lớn**": không có nguồn A định lượng → nói "một phần đáng kể" [S4] hoặc nói có điều kiện. |
| 2 | Chatty API / N+1: N request nhỏ → thời gian cộng dồn theo N (nếu tuần tự) | **verified** (giữ chữ "nếu tuần tự"; đổi thuật ngữ) | S7, S8, S17 | Thuật ngữ trong nguồn A: "chatty I/O" [S7], "chatty operations" [S17] — dùng `chatty I/O` trên màn hình. Ví dụ thật: 11 → 2 truy vấn [S8]. Gửi song song/pipeline thì không cộng thẳng N × RTT [S6] — xem nhịp "Khác với làng". |
| 3 | Batch API: một request nhiều thao tác; có thể thành công một phần → phản hồi nói rõ từng món | **verified, cần sửa câu chữ** | S9, S10, S12, S16, S17 | Không khái quát "có thể thành công một phần" cho mọi batch: Google bắt buộc batch get và batch create đồng bộ là nguyên khối [S10][S9]. Viết: "Tuỳ nơi: có nơi trả cả lô hoặc không gì; có nơi trả từng món — khi đó phải nói rõ món nào xong, món nào lỗi" [S9][S12][S17]. Ví dụ **đọc** báo từng món: Firestore `found`/`missing` [S16]. Không dùng DynamoDB làm ví dụ "báo món thiếu" (món thiếu bị bỏ qua) [S13]. |
| 4 | Pagination: kết quả dài chia trang, trang sau dùng mốc tiếp (page token) | **verified** | S11 (A), S13 | Mốc là chuỗi mờ, server cấp; hết trang thì mốc rỗng. |
| 5 | Cái giá: chờ gom làm tăng độ trễ món đầu; gói lớn hơn | **verified** | S14, S15, S7, S12 | Sắc thái: khi tải cao, gom có thể **không** làm chậm, thậm chí nhanh hơn (Kafka đổi mặc định 0→5 ms vì lý do này) [S14]. Nói "món đầu phải chờ" là đúng; đừng nói "batch luôn chậm hơn cho từng món". |
| ⚠34 | Bắt tay TLS tính theo kết nối, không theo từng lá thư | **verified** | S5, S6, S4 | Bắt tay (TLS 1.3, và bắt tay TCP) xảy ra lúc **mở kết nối** [S5][S4]; HTTP/1.1 mặc định giữ kết nối để chở nhiều request [S6]. Nếu truyện nhắc ổ khoá ds33 thì **không** vẽ cảnh mỗi lá thư phải trao ổ khoá mới. |
| Câu kết | "Đường xa thì cái đắt là số chuyến, không phải số chữ." | **partially (rule of thumb)** | S3 (B), S4, S7 | Đúng cho yêu cầu nhỏ/vừa. Với gói rất lớn thì băng thông và kích thước lại quan trọng [S7 "don't make your I/O requests too large"; S12 trần 1 MiB]. Nên coi là câu đúc kết, không phải định luật; cân nhắc giữ vì truyện nói về lá thư hỏi giá (nhỏ). |

## Nhịp "Khác với làng ở chỗ…" — đề xuất (có nguồn)

**Đề xuất chính (khớp ⚠34):** "Khác với làng ở chỗ: chuyến đầu trên mạng đắt hơn các chuyến sau — phải bắt tay mở đường (kết nối) trước; mở rồi thì các lá sau đi luôn trên đường đó, không phải bắt tay lại." [S4][S5][S6]
- Ở làng mỗi chuyến đò như nhau; trên mạng, mở kết nối mới tốn thêm lượt đi về (TCP 3WHS "adds one RTT" [S4]; TLS bắt tay trước khi có Application Data [S5]), giữ kết nối thì dùng lại [S6].

**Phương án thay thế:** "Khác với làng ở chỗ: máy tính không phải chờ lá này về mới gửi lá kia — có thể gửi nhiều lá cùng lúc; nhưng mở quá nhiều đường cùng lúc thì nơi nhận quá tải hoặc chặn." [S6 §9.3.2, §9.4][S13 "may retrieve items in parallel"]
- Hệ quả: "100 câu = 100 lần chờ" chỉ đúng khi tuần tự (khớp chữ "nếu tuần tự" ở KĐ2).

Không nên dùng: "khác ở chỗ trên mạng nhanh hơn nhiều" (tầm thường, không giúp tránh hiểu sai).

## Ví dụ thực tế (để mở đầu hoặc chèn phần Engineering)
- **Rails Guides [S8]:** 10 cuốn sách + hỏi tác giả từng cuốn = 11 truy vấn; gộp lại còn 2. Ngắn, dễ hiểu, nguồn chính thức. Lưu ý: đây là truy vấn tới cơ sở dữ liệu (cũng là một lượt đi về qua mạng/IPC), không phải "đường xa" kiểu liên lục địa.
- **Azure Chatty I/O [S7]:** ứng dụng mẫu của Microsoft chạy 45 câu SELECT cho một thao tác; sau khi gộp thành một truy vấn, load test tăng từ 410 lên 3,970 request/phút. Đây là **ứng dụng mẫu trong tài liệu**, không phải sự cố production — nếu dùng thì nói "trong ví dụ của Microsoft". Số liệu có nguồn A nhưng gắn với một bài test cụ thể; không khái quát.
- Không tìm được postmortem công khai hạng A/B đủ ngắn gọn về N+1/chatty API cho tập này — không cần, vì brief mở đầu bằng truyện làng.

## Hiểu lầm phổ biến & sắc thái
1. **"Gộp lô là luôn nhanh hơn."** Sai. Ít request hơn nhưng mỗi cái to hơn; phải cân trade-off theo cách dùng [S7]; món đầu phải chờ gom [S14].
2. **"Batch nào cũng trả kết quả từng món."** Sai — nhiều API nguyên khối [S9][S10]; có API bỏ qua im lặng món không tồn tại [S13]. Ngược lại, API có thành công một phần mà client chỉ nhìn HTTP 200 là bỏ sót lỗi [S12].
3. **"100 request = 100 × RTT."** Chỉ khi tuần tự. Có thể song song/pipeline [S6], nhưng có giới hạn số kết nối và tài nguyên máy chủ [S6 §9.4]; mỗi yêu cầu vẫn tốn công xử lý riêng [S7 "significant overhead"].
4. **"Mỗi request phải bắt tay TLS lại."** Sai — bắt tay theo kết nối; kết nối giữ lại dùng cho nhiều request [S5][S6] (⚠34).
5. **"Tăng băng thông là hết chậm."** Không xoá được độ trễ do khoảng cách [S3 (B)][S2].
6. **Page token** không phải số trang để tự cộng; là mốc mờ do server cấp, có thể hết hạn [S11]. Trang ít món chưa chắc là trang cuối — chỉ mốc rỗng mới là hết [S11].
7. **Gửi lại phần chưa xử lý trong lô** (vd. `UnprocessedKeys` khi vượt giới hạn, không phải món không tồn tại) nên có giãn cách (backoff) [S13] — có thể nhắc hình ảnh ds06–08, không cần giảng.
8. Gom trong bộ nhớ chờ gửi → mất nếu sập trước khi gửi [S7] (không bắt buộc đưa vào video).

## Gợi ý câu chữ an toàn (không phải script)
- "Mỗi lần hỏi rồi chờ trả lời là một lượt đi về." [S1]
- "Đường càng xa, mỗi lượt đi về càng lâu — và không mua băng thông mà rút ngắn được." [S2][S3]
- "Hỏi từng món một, chờ xong mới hỏi tiếp: thời gian cộng dồn theo số món." [S7][S8]
- "Gộp vào một lá: một lượt đi về. Đổi lại: phải chờ gom, lá to hơn, và phải biết món nào lỗi — hoặc nơi nhận trả cả lô, hoặc không gì." [S7][S9][S12][S14]

## Không tìm được nguồn (đã bỏ / phải đổi)
- "RTT chiếm **phần lớn** thời gian request nhỏ" — không có nguồn A định lượng → đổi thành "một phần đáng kể" [S4] hoặc nói có điều kiện.
- Mọi con số độ trễ cụ thể — không dùng.
- "Batch luôn nhanh hơn", "mọi batch đều thành công từng phần" — không có nguồn / trái nguồn.

## Ghi chú cho brief / outline
- **Sửa KĐ3:** "có thể thành công một phần" → "tuỳ thiết kế: nguyên khối hoặc từng món" (S9, S10). Truyện bà Hai là **hỏi giá** (đọc) — theo Google AIP-231 batch get phải nguyên khối; nếu muốn giữ cảnh "món nào lỗi, món nào xong" thì dẫn ví dụ đọc theo lô kiểu Firestore `batchGet` (`found`/`missing`) [S16] hoặc ghi lô kiểu SQS [S12], hoặc nói rõ "có nơi trả từng món" [S17].
- **KĐ1:** bỏ chữ "phần lớn" hoặc gắn điều kiện.
- **Outline hàng 34, cột nguồn:** AIP-233, AIP-158 đã xác nhận; nên thêm AIP-231 (vì là batch **get**, sát với chuyện hỏi giá), Azure Chatty I/O (nguồn A cho chatty I/O/N+1), Azure API implementation "chatty operations" [S17], Firestore batchGet [S16]; TLS dẫn RFC 9846 (thay RFC 8446). "⚠ nguồn về độ trễ khứ hồi" → đã có S1, S2, S4 (A), S3 (B).
- Lưu ý nhỏ: cột "Mầm tập sau" của **hàng 33** chính là cảnh mở đầu của ds34 (bà Hai 100 lá thư) — khớp với brief; không phải lỗi.
- Link hạng A đề xuất giữ trong caption (season-2 §2): https://google.aip.dev/233 (hoặc Azure Chatty I/O).
