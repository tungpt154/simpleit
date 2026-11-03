# Research notes — ds35 "Làng Chè chờ ba ngày"

Truy cập nguồn: 2026-11-01. Không có code trên màn hình → không có gì trong `research/code/`. Không có phiên bản phần mềm nào liên quan (khái niệm, không gắn sản phẩm); phiên bản đặc tả: RFC 9111 (STD 98, 06/2022, thay RFC 7234), RFC 8007 (12/2016), RFC 6707 (09/2012), RFC 3466 (02/2003), ITU-T G.114 (05/2003).

## 1. Tóm tắt dễ hiểu

- **CDN** là một mạng nhiều máy chủ đặt ở nhiều nơi, giữ **bản sao** nội dung để giao cho người dùng từ chỗ **gần hơn** nơi gốc. [S1 §3, §2.4.2] [S2 §1.1, §2] [S5]
- **Origin (nơi gốc)** giữ bản "master/authoritative"; máy ở xa giữ bản sao gọi là **surrogate** hay **edge server**. [S1 §3] [S5]
- **Vì sao gần lại thì nhanh hơn:** tín hiệu đi trên cáp quang mất thời gian tỉ lệ với quãng đường (giá trị lập kế hoạch của ITU: 5 µs/km một chiều, giá trị tạm). [S9] Edge "close to end users to minimize latency". [S5] Mỗi lượt đi về ngắn hơn, **số lượt không đổi**.
- **Hợp với cái gì:** nội dung tĩnh hoặc ít đổi, giống nhau cho mọi người (ảnh, tài liệu, trang HTML…; "content that the server doesn't need to modify for each request"). [S5] Dữ liệu "read frequently but modified infrequently". [S6]
- **Cái gì vẫn về gốc:** yêu cầu động hoặc ghi dữ liệu đi thẳng về origin. [S7] Phản hồi dành riêng cho một người (`private`) thì bộ đệm dùng chung không được lưu. [S3 §5.2.2.7] Đừng dùng cache làm nơi giữ thông tin quan trọng có thẩm quyền. [S6]
- **Bản sao có thể cũ:** mỗi bản có "hạn tươi" (freshness lifetime, vd. `max-age`); quá hạn thì thành "stale", và cache không được dùng bản stale trừ khi được phép. [S3 §4.2, §4.2.4, §5.2.2.1] Ở CDN, nội dung nằm lại tới hết TTL, trừ khi chủ động **purge**. [S5] [S8]
- **Invalidate khác purge:** invalidate = "hỏi lại gốc trước khi dùng tiếp" (không cần xoá); purge = xoá hẳn. [S4 §2, §5.2.2]
- **Cái giá:** thêm bước triển khai, phải lo phiên bản và TTL, khó thử, CDN có thể thành điểm hỏng duy nhất. [S5 Challenges] Có thể giao bản cũ. [S3] [S6]

## 2. Kiểm từng "Khẳng định dự kiến" trong brief

| # | Khẳng định | Kết quả | Nguồn | Ghi chú cho scriptwriter |
|---|---|---|---|---|
| 1 | CDN: mạng máy chủ ở nhiều nơi, giữ bản sao, phục vụ từ chỗ gần hơn origin | **Có nguồn** | S1, S2 (A, Informational), S5 (A) | RFC 3466/6707 nói "near to end users", "closer to the edge", không dùng chữ "latency"; chữ "latency" có ở S5, S7. |
| 2 | Độ trễ tăng theo khoảng cách vật lý; đưa nội dung lại gần làm giảm round trip | **Có nguồn một phần → phải sửa câu chữ** | S9 (A), S5 (A), S7 (A), S1 §2.4 | Đúng: **mỗi** lượt đi về ngắn hơn. Sai nếu nói "giảm số round trip". Độ trễ còn do tắc nghẽn, đường đi (S1 §2.4: vị trí tĩnh "usually not sufficient"); CDN chọn edge "gần nhất **theo độ trễ**", không hẳn gần nhất trên bản đồ (S7). |
| 3 | Hợp với nội dung tĩnh/ít đổi; nội dung động hoặc theo người dùng thường vẫn về origin | **Có nguồn** (giữ chữ "thường") | S5, S7, S3 §5.2.2.7, S6 | Xem mục 4 (sắc thái về "giá"). |
| 4 | Bản ở edge có thể cũ; cần TTL hoặc purge khi gốc đổi (RFC 9111) | **Có nguồn — sửa trích dẫn** | TTL/stale: S3; purge: S4, S5, S8 | RFC 9111 chỉ lo phần hết hạn/stale; **không** định nghĩa purge (§4.4 chỉ nói invalidate sau PUT/POST/DELETE). Ghi nguồn purge là RFC 8007 + tài liệu chính thức. |
| 5 | Cái giá: thêm nơi phải quản lý, nguy cơ giao bản cũ | **Có nguồn** | S5 (Deployment, Versioning & TTL, Testing, Resilience), S3, S6 | "Người làng Chè hỏi giá vẫn phải chờ" = yêu cầu động vẫn về origin (S7). |

Ý mở đầu "Làng Chè đi về ~3 ngày" là hư cấu (`ASSUMPTION`), không cần nguồn.

## 3. Kiểm ⚠ tập 35 (outline-s2): "CDN không làm dữ liệu động 'gần' hơn nếu vẫn phải về origin"

**Đúng, có nguồn.** S7: "Dynamic requests… go directly to the origin"; PUT/POST/DELETE "go directly to the origin". S3 §5.2.2.7: phản hồi `private` không được lưu ở bộ đệm dùng chung. S6: không dùng cache làm nơi giữ thông tin quan trọng.

Sắc thái (đừng nói quá lên thành "CDN vô dụng với dữ liệu động"): CDN có thể vẫn giữ kết nối sẵn tới origin để lấy nhanh hơn (S7: "keeps persistent connections with origin servers"), nhưng **dữ liệu vẫn từ origin**, đoạn đường edge → origin vẫn còn. Câu an toàn: *"Thứ phải hỏi gốc thì vẫn phải đi tới gốc."* Đừng giải thích phần tăng tốc này (đã gần với edge computing/tăng tốc động — ngoài phạm vi).

## 4. Sắc thái và hiểu lầm hay gặp (đọc trước khi viết)

1. **"Giá vẫn phải hỏi kho chính" là lựa chọn thiết kế, không phải luật của CDN.** S6 lấy đúng "product and pricing information" làm ví dụ dữ liệu *nên* cache. Outline giữ giá ở kho chính vì (a) nhắc ds17 (bảng giá cũ làm lỗ), (b) lúc **chốt đơn và trừ kho** cần đúng tuyệt đối. → Viết theo hướng *"giá lúc chốt đơn, và việc trừ kho, vẫn phải hỏi kho chính"*, hoặc *"thứ cần đúng từng lúc"*; **tránh** "giá thì không bao giờ để ở nhánh". Câu này hợp với ý chính của brief ("thay đổi liên tục **hoặc** cần đúng tuyệt đối"). S6 cũng nói chính cách này: cache phần tĩnh, lấy/tính phần động khi cần ("account balance… more dynamic").
2. **Gần lại ≠ ít chuyến hơn.** ds34 giảm *số* chuyến (batching); ds35 rút *độ dài* mỗi chuyến. Nói lẫn hai ý là sai.
3. **"Gần" là gần theo độ trễ**, không phải lúc nào cũng gần nhất trên bản đồ (S7). Trong truyện để "làng Chè xa" là được; phần Engineering đừng nói "luôn chọn máy gần nhất về địa lý".
4. **Nhánh thường không chép sẵn mọi thứ.** Có hai cách đưa nội dung tới edge: chép trước (pre-positioning) hoặc lấy khi có người hỏi (fetch on demand / dynamic acquisition). [S1 §3] [S2 §1.1] Cách hay thấy: lần đầu có người hỏi mà edge chưa có thì edge về gốc lấy, rồi giữ lại cho người sau (S7; S3 §4.1). → Người hỏi đầu tiên vẫn chờ lâu. Truyện "quầy nhánh giữ sẵn bản sao" ứng với pre-positioning — vẫn đúng, nhưng không phải cách duy nhất.
5. **TTL nghĩa là bản cũ vẫn được dùng tới hạn** (giống ⚠ ds31 về DNS). Đổi danh mục ở gốc **không** tự đổi ngay ở nhánh. [S3] [S5]
6. **Purge không tức thì và không với tới mọi nơi.** Lệnh xoá có trạng thái chờ/đang làm/xong, thời điểm do bên nhận quyết (S4). Xoá ở CDN rồi, trình duyệt hoặc proxy công ty vẫn có thể giữ bản cũ tới hết hạn (S8). Cách khác: đổi tên/phiên bản file (S8).
7. **Invalidate ≠ purge** (S4). Truyện "báo quầy nhánh bỏ bản cũ" = purge. Không cần nói thuật ngữ invalidate trên video; nếu dùng thì đừng đánh đồng.
8. **CDN là thêm một chỗ có thể hỏng** (S5 "potential single point of failure") — dùng được làm "cái giá" nếu cần, nhưng brief đã có đủ giá.
9. **Ít người hỏi thì nhánh ít lợi** (S5: "low hit rate"). Không cần đưa vào, chỉ để tránh nói "CDN luôn nhanh hơn".
10. Không nói "CDN" = "cache trong máy" (ds16–18): bảng giá ds16 là cache ở cổng chợ; ds35 là **nhiều** bản sao ở **nhiều nơi xa**, theo người dùng. Nhắc bằng hình, không dạy lại.
11. Từ ẩn dụ: "quầy nhánh" = edge/surrogate; "kho chính" = origin (bible: kho lương = source of truth). Không dùng "dấu" cho gì ở tập này; "bảng" = cache.

## 5. Nhịp "Khác với làng ở chỗ…" — gợi ý có nguồn (chọn một)

- **(a) Khuyên dùng:** *"Khác với làng ở chỗ: quầy nhánh thật thường không chép sẵn mọi thứ. Người đầu tiên hỏi thì nhánh mới về kho lấy, rồi giữ lại cho người sau."* — S1 §3 (pre-positioning **hoặc** fetching on demand), S2 §1.1, S3 §4.1, S7. Phải giữ chữ "thường".
- **(b)** *"Khác với làng ở chỗ: mỗi bản sao có hạn dùng, hết hạn tự bỏ, không cần ai báo."* — S3 §4.2, S5 (TTL). Hơi trùng với phần giải thích nếu đã nói TTL.
- **(c)** *"Khác với làng ở chỗ: báo nhánh bỏ bản cũ rồi, người đã chép mang về nhà vẫn có thể còn bản cũ."* — S8 (trình duyệt/proxy), S3 (private cache). Đúng nhưng thêm một tầng (cache phía người dùng) — có thể rối với khán giả beginner.

## 6. Ví dụ thực tế (công khai)

- **Steam, 25/12/2015** [S10, hạng B — tuyên bố của Valve về hệ thống của chính họ]: một cấu hình cache sai đã "incorrectly cached web traffic for authenticated users", khiến một số người thấy trang cửa hàng tạo cho người khác; Valve cho xoá cache ở edge. Minh hoạ đúng ý "thứ theo từng người dùng không được để ở bản sao dùng chung" (S3 `private`). Truyện mở đầu vẫn là làng Chè (theo brief); ví dụ này có thể dùng trong mô tả video hoặc ghi chú, **không bắt buộc**. Nếu dùng: nói "do cấu hình sai", không suy đoán thêm, không nêu tên nhà cung cấp cache (brief: ngoài phạm vi); số "about 34k" cần fact-checker mở lại S10 trước khi dùng.

## 7. Đề xuất sửa brief / outline

1. **Khẳng định 2 (brief):** đổi "giảm round trip" → "rút ngắn thời gian mỗi lượt đi về (số lượt không đổi)".
2. **Khẳng định 4 (brief) và cột nguồn tập 35 (outline-s2):** RFC 9111 chỉ chứng minh phần TTL/stale; thêm **RFC 8007** cho purge/invalidate. RFC 3466/6707 là Informational — vẫn dùng được cho định nghĩa.
3. **Outline hàng 35** "giá và việc trừ kho vẫn phải hỏi kho chính": giữ ý, nhưng viết là lựa chọn vì cần đúng lúc chốt đơn, **không** phải "giá không được cache" (S6 trái ngược với cách hiểu tuyệt đối).
4. Brief "Ngoài phạm vi: tên nhà cung cấp CDN" — S5/S7/S8 là tài liệu của nhà cung cấp, chỉ để làm nguồn; không hiện tên trên video. Link hạng A nên để trong caption (season-2 §2): **RFC 9111** hoặc **RFC 3466** (trung lập, không quảng cáo nhà cung cấp).

## Không tìm được nguồn

Xem mục cuối `sources.md`. Tóm tắt: không có nguồn cho (1) "giảm số round trip", (2) "purge có hiệu lực ngay", (3) "RFC 9111 định nghĩa purge", (4) mọi dạng tuyệt đối "CDN chỉ cho nội dung tĩnh"/"giá không bao giờ cache", (5) số liệu tăng tốc.
