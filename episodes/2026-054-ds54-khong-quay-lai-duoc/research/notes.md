# Notes — 2026-054-ds54-khong-quay-lai-duoc

> Researcher, 2026-11-01. Nguồn: `sources.md` (S1–S6). S1, S3, S4, S5, S6 là tài liệu chính thức của nhà cung cấp (hạng A); S2 là bài của Martin Fowler (hạng B, chỉ bổ trợ). Mọi nguồn đã mở và đọc nguyên văn. Không viết script ở đây.
> **Lưu ý về chuẩn nguồn (để fact-checker quyết, không hạ chuẩn ngầm):** không có RFC/chuẩn/đặc tả độc lập nào định nghĩa "blue-green deployment". Nguồn hạng A tìm được đều là tài liệu của nhà cung cấp dịch vụ về chính pattern/sản phẩm của họ (AWS ×3, Microsoft, Argo Rollouts). Khẳng định chung trong script chỉ dùng khi **S1 + S3 (A, AWS) khớp S2 (B, độc lập)** và khớp S5/S6 (A, nhà khác). S1 tự ghi "for historical reference only" (xem `sources.md`).

## 1. Tóm tắt dễ hiểu

- **Blue-green deployment:** có **hai môi trường giống hệt nhau** chạy hai phiên bản. Môi trường **blue** đang phục vụ người dùng thật; môi trường **green** được dựng sẵn với phiên bản mới. Khi green "đã sẵn sàng và đã được thử", **lưu lượng được chuyển từ blue sang green** [S1]. Cách chuyển có thể là đổi bản ghi DNS, hoặc chuyển ở bộ cân bằng tải / router [S1][S2]. S3: nhà cung cấp "dựng phiên bản mới *cạnh* phiên bản cũ trước khi chuyển lưu lượng sản xuất".
- **Quay lại (rollback):** có chuyện thì **chuyển lưu lượng ngược về blue** [S1][S2]. S1: đây là "lợi ích chính" của kiểu này; so với cách truyền thống (sửa sự cố bằng cách **cài lại bản cũ từ đầu**, "mất thời gian, ứng dụng có thể không dùng được lâu") [S1]. S3: chuyển về bản cũ "nhanh hơn và đáng tin hơn", **vì lưu lượng có thể được định tuyến lại về các máy gốc "miễn là chúng chưa bị tắt/xoá"** [S3]. → Đây chính là câu kết: đừng dỡ đường cũ khi chưa chắc đường mới.
- **Giữ bên cũ một thời gian:** công cụ cho phép đặt bên cũ **tiếp tục chạy** (KEEP_ALIVE) hoặc **bị xoá sau một thời gian chờ** (TERMINATE + `terminationWaitTimeInMinutes`) [S4]; Argo Rollouts: sau khi chuyển, đợi `scaleDownDelaySeconds` rồi mới thu nhỏ bản cũ [S6]; S1: "Khi triển khai thành công thì dỡ môi trường blue và ngừng trả tiền" [S1]. → "Dãy cũ để nguyên một thời gian" có nguồn.
- **Cái giá chính:** cần **thêm tài nguyên để dựng môi trường song song**. S1: kiểu này ít thấy ở trung tâm dữ liệu tự quản "vì chi phí và công sức dựng thêm tài nguyên"; trên đám mây dễ hơn [S1]. **Không có nguồn nào nói "gấp đôi"** — S1 còn nói có thể tăng green dần, giảm blue dần theo lượng lưu lượng [S1]. Chỉ nói "tốn thêm một dãy/môi trường trong lúc giữ cả hai".
- **Dữ liệu dùng chung là chỗ khó.** Cả hai môi trường cần dữ liệu cập nhật: green vì sắp thành môi trường chính, blue vì còn có thể phải nhận lại lưu lượng khi rollback [S1]. Cách thường làm: **cả hai dùng chung một kho dữ liệu** [S1][S2]. Khi cấu trúc (schema) khác nhau giữa hai phiên bản thì cần cân nhắc thêm: **tách đổi cấu trúc khỏi đổi mã**; thay đổi cấu trúc phải **tương thích ngược** để bản cũ vẫn dùng được dữ liệu [S1][S2]. S1 phân biệt hai hướng: đổi cấu trúc **trước** mà chỉ **thêm** (additive) thì bản cũ vẫn chạy; đổi **sau** theo kiểu **bỏ bớt** (deletive): "**sau khi bỏ, bản ứng dụng cũ không còn chạy được**" và rủi ro cao hơn vì lỗi lúc đổi cấu trúc có thể ảnh hưởng môi trường thật [S1]. → Đây là ⚠ của outline: "sổ dùng chung thì quay lại không trọn".
- **Khi không nên dùng:** S1 liệt kê: không dùng chung được kho dữ liệu / phải đồng bộ hai chiều giữa hai bên ("hệ thống để làm việc đó thường phức tạp, bị giới hạn bởi yêu cầu nhất quán dữ liệu") → thêm rủi ro cho đợt triển khai [S1].

## 2. Khẳng định dự kiến trong brief — kết quả

| # | Khẳng định (brief) | Kết quả | Nguồn | Ghi chú |
|---|---|---|---|---|
| 1 | Hai môi trường giống nhau, hai phiên bản; blue phục vụ, green dựng/thử; thử xong chuyển lưu lượng | **verified** | S1, S3, S2 (bổ trợ) | S1: "two identical environments … blue … current application version serving production traffic … green … staged … After the green environment is ready and tested, production traffic is redirected from blue to green." Màu là quy ước gọi tên; vai trò đổi qua mỗi đợt [S2: "cycling between live, previous version, and staging the next version"]. |
| 2 | Rollback bằng chuyển lưu lượng ngược; nhanh/đáng tin hơn dựng lại bản cũ, miễn là bên cũ chưa dỡ | **verified** (có điều kiện) | S1, S3; S5 (cùng hướng), S2 | Điều kiện "chưa dỡ" là nguyên văn S3. Không đưa số "nhanh gấp N lần". "Nhanh/đáng tin hơn" là so với **cài lại bản cũ**, không phải "tức thì" (xem khẳng định 6). |
| 3 | Bên cũ thường được giữ một thời gian rồi mới dỡ (có thiết lập thời gian chờ) | **verified** (nói là "công cụ cho đặt", không nói "luôn luôn") | S4, S6, S1 | Chỉ nói "thường/ có thể". Không dùng con số thời gian (S4 có trần tối đa, S6 có mặc định — đều là chi tiết sản phẩm). |
| 4 | Cái giá: tốn thêm tài nguyên/môi trường song song | **verified** (bỏ "gấp đôi") | S1 | "cost and effort required to provision additional resources". Cụm "tốn gấp đôi" trong outline **không có nguồn** → bỏ. |
| 5 | Dữ liệu dùng chung là chỗ khó; tách đổi cấu trúc khỏi đổi mã; tương thích ngược; bỏ bớt thì bản cũ không chạy | **verified** | S1; S2 bổ trợ | Nguyên văn S1 như §1. |
| 6 | "Khác với làng": chuyển lưu lượng không tức thì với mọi client nếu chuyển qua DNS (TTL) | **verified** (giới hạn ở DNS) | S1, S6 | S1: "DNS TTL determines how long clients cache query results. However, with earlier clients and potentially clients that aggressively cache DNS records, certain sessions may still be tied to the previous environment." S6 (cơ chế khác, không DNS): "there is a propagation delay before all the nodes update their IP tables … During this delay, traffic will be directed to the old pods". **Không** khẳng quát "chuyển lưu lượng nào cũng chậm". |

Không khẳng định nào **unsupported**; chỉ cụm "tốn gấp đôi" trong outline bị bỏ.

## 3. Làng → kỹ thuật (đối chiếu outline hàng 54)

| Hình trong làng | Kỹ thuật | Nguồn A |
|---|---|---|
| Dỡ quầy cũ rồi dựng quầy mới đúng chỗ ấy; quầy mới lỗi thì phải dựng lại quầy cũ từ đầu | cách truyền thống: sửa sự cố bằng cách cài lại bản cũ lên cùng bộ tài nguyên | S1 (Introduction) |
| Dãy quầy mới dựng cạnh dãy cũ, dãy cũ để nguyên | green dựng song song với blue | S1, S3 |
| Thử dãy mới (người làng thử bán) trước khi mở cho khách | "validate it … test traffic" / thử trước khi chuyển | S1 (Benefits), S3 ("An optional wait time … application testing and system verification") |
| Người chỉ lối ở đầu chợ dẫn khách sang dãy mới | chuyển lưu lượng (router / load balancer / DNS) | S1, S2 |
| Có chuyện thì dẫn khách về dãy cũ | rollback = chuyển ngược | S1, S3 |
| Chắc ổn rồi mới dỡ dãy cũ; trước đó dãy cũ vẫn đứng đó | giữ blue rồi mới terminate/scale down | S4, S6, S1 |
| Tốn thêm một dãy quầy | tài nguyên song song | S1 |
| Hai dãy dùng chung một cuốn sổ | kho dữ liệu dùng chung | S1, S2 |
| Sổ đổi kiểu mà dãy cũ không đọc nổi → dẫn khách về cũng vô ích | schema "deletive" làm bản cũ không chạy được | S1 |
| Sổ ghi chỗ quầy "dùng đến ngày…" (ds31) — nhớ địa chỉ cũ đến hết hạn | DNS TTL / client cache | S1 |

Quy ước ẩn dụ: "người chỉ lối ở đầu chợ" = router/load balancer. Có thể nhắc lại **hình bàn phân thư** (ds02, load balancer) và **trạm ở cổng Đình Sinh** (ds36) vì chúng cùng là "chỗ mọi người phải qua". **Không** dùng "bảng" (cache) làm biển chỉ lối. **Không** dùng "số hiệu"/"dấu"/"hòm thư" cho khái niệm này.

## 4. Nhịp "Khác với làng ở chỗ…" — phương án có nguồn

- **K1 (khuyến nghị): người chỉ lối đổi tay là khách đi dãy mới ngay; trong hệ thống, chuyển lưu lượng không phải lúc nào cũng tức thì.** Ví dụ DNS: máy khách giữ kết quả tra cũ đến hết TTL (hết hạn), một số máy giữ lâu hơn nên có phiên còn dính môi trường cũ [S1]; kể cả bên trong cụm máy, đổi quy tắc chuyển lưu lượng cũng có độ trễ lan truyền [S6]. Hệ quả cho rollback: nếu chuyển bằng DNS thì **quay lại cũng không tức thì** [S1: "you should take into consideration how quickly can you complete a rollback"]. Nối với ds31 (trang "dùng đến ngày…") bằng hình, không giảng lại.
- **K2 (dự phòng): dãy quầy ở làng là hai dãy có hình, ai cũng thấy; trong hệ thống, hai môi trường "giống hệt nhau" phải được **giữ** giống nhau** (cấu hình, phiên bản phụ thuộc…). Nguồn: S1 ("two identical environments"), S2 ("as identical as possible"). Cảnh báo: S1 không có đoạn nói riêng về "lệch cấu hình"; chỉ hỗ trợ ở mức "càng giống càng tốt" → dùng yếu hơn K1.
- **K3 (dự phòng): ở làng, dãy cũ đứng yên tới lúc dỡ; trong hệ thống, bản cũ còn **đọc ghi chung dữ liệu** với bản mới nên không đứng yên.** Nguồn: S1 (shared data stores). Gần với ⚠ dữ liệu ở nhịp Engineering → dễ lặp ý.

Bible yêu cầu **một** câu (3–5 giây). K1 chính xác nhất và chưa dùng ở Engineering.

## 5. Kiểm các ⚠ của tập 54 (outline-s2 hàng 54 + "Ghi chú cho người viết")

- **⚠ "sổ dùng chung thì quay lại không trọn" / "54 (rollback khó khi dữ liệu/schema đã đổi)":** có nguồn A [S1]: (a) cả hai môi trường cần dữ liệu cập nhật, blue cần khi rollback; (b) đổi cấu trúc kiểu **bỏ bớt** làm bản cũ không chạy được; (c) kiểu **thêm** vẫn để bản cũ chạy. Cách nói an toàn: "dữ liệu dùng chung là chỗ khó; đổi kiểu bỏ bớt thì bản cũ không chạy nổi → chuyển ngược vô ích; nên đổi cấu trúc theo cách bản cũ vẫn dùng được". **Không** nói "blue-green không dùng được với database" (S1/S2 mô tả cách làm được). **Không** nói "rollback luôn an toàn". Chi tiết cách đổi từng bước → ds55, không nói ở đây.
- **Giao dịch xảy ra lúc green đang phục vụ:** S2: "There's still the issue of dealing with missed transactions while the green environment was live" — S2 (B) nêu thêm nhưng S1 (A) cũng khẳng định blue cần dữ liệu mới khi rollback. Dùng ý của S1; S2 bổ trợ.
- **"tốn gấp đôi quầy":** nguồn không nói "gấp đôi" → dùng "tốn thêm một dãy quầy".
- **Không hứa không ngừng chợ chút nào:** S1 nói "near zero-downtime". Giữ "gần như không gián đoạn" nếu nhắc; đề xuất không nhắc.
- **Quy ước ẩn dụ:** không dùng "dấu"/"mã tóm tắt"/"bảng"/"hòm thư"/"tráp thư"/"thẻ tre"/"số hiệu" cho khái niệm này.

## 6. Hiểu lầm phổ biến & sắc thái

- **"Blue-green = canary"** → khác nhau. Blue-green chuyển lưu lượng sang môi trường mới (có thể "all at once" hoặc theo tỉ lệ [S1]); canary là thử với phần nhỏ lưu lượng — S1 nói có thể kết hợp ("canary analysis" khi dùng weighted DNS). Canary là ds53; tập này **không** giảng canary, chỉ nhắc nếu cần bằng hình "thử ở quầy nhỏ" (ds53).
- **"Quay lại luôn tức thì"** → sai. Phụ thuộc cách chuyển (DNS có cache/TTL [S1]; lan truyền quy tắc [S6]), và bên cũ còn nguyên hay không [S3].
- **"Rollback luôn an toàn với dữ liệu"** → sai: dữ liệu dùng chung, đổi cấu trúc kiểu bỏ bớt [S1]; giao dịch ghi lúc green chạy [S2].
- **"Cứ giữ bên cũ mãi"** → không: tốn tài nguyên; thực hành là giữ đến khi chắc rồi dỡ [S1, S4, S6].
- **"Blue-green = hai bản sao dữ liệu"** → thường ngược lại: hai bên **dùng chung** kho dữ liệu [S1]. Trường hợp không dùng chung được/ phải đồng bộ hai chiều thì S1 coi là **không khuyến nghị** [S1].
- **"Blue luôn là cũ, green luôn là mới"** → màu chỉ là nhãn vai trò; đợt sau đổi vai [S2]. Trong script dùng "đang phục vụ" / "dựng sẵn", ghi `blue`/`green` như nhãn.
- **"Zero-downtime tuyệt đối"** → không hứa. S1 "near zero-downtime"; S6 ghi rõ có tổ hợp công cụ có thể gây downtime (ALB Ingress) — chi tiết sản phẩm, không đưa vào.
- **"Blue-green = Kubernetes/AWS"** → không; đó là pattern; S2 mô tả từ năm 2010, không gắn công cụ. Không nêu tên sản phẩm trên video (ngoài phạm vi); nguồn sản phẩm chỉ để trong mô tả.

## 7. Ví dụ thực tế (cho mở đầu / câu đối chiếu)

- Mở đầu theo brief là chuyện làng (`ASSUMPTION`). Ví dụ thật có nguồn A cho "đối chiếu cách cũ": S1 viết cách truyền thống là cài lại bản cũ từ đầu lên cùng bộ tài nguyên, "mất thời gian, ứng dụng có thể không dùng được lâu" [S1]. Không dùng sự cố/postmortem công khai cụ thể (kéo theo tên công ty, ngoài phạm vi).
- Ví dụ thật cho "đổi chỗ hai ô": S5 (Azure): đổi (swap) hai "slot" rồi, nếu có lỗi thì **swap lại ngay** để về bản chạy tốt gần nhất [S5]. Chỉ để làm chứng cùng hướng; không nêu tên sản phẩm trên video.

## 8. Code

Brief không có code trên màn hình. Không viết code; `research/code/README.md` ghi rõ điều này.

## Không tìm được nguồn (phải bỏ khỏi script)

- "Tốn gấp đôi" quầy/chi phí; mọi số liệu thời gian/chi phí/tỉ lệ.
- "Không ngừng chợ chút nào" / zero-downtime tuyệt đối.
- Nguồn gốc/tên gọi (ai đặt tên blue-green, năm nào) — Fowler chỉ nói "foggy combination".
- Google Cloud "Application deployment and testing strategies" (không mở được nội dung).
- Chi tiết expand/contract, backfill (thuộc ds55).
- Mọi so sánh định lượng blue-green vs canary vs rolling.

## Bổ sung sau fact-check (2026-11-01, v1.1)
- Nhịp "Khác với làng" (K1) có thêm nguồn A hiện hành: S7 (Elastic Beanstalk: bản ghi DNS cũ có thể còn trong cache dù đã đặt TTL) và S8 (RFC 1035 §3.2.1: TTL = thời gian tối đa bản ghi được nhớ). Lời đọc dùng "có thể còn phiên dính bên cũ" (S1 "may").
- S3 "faster and more reliable" chỉ nói riêng nền EC2/On-Premises; ý chung "nhanh hơn cài lại từ đầu" dựa S1 + S2.
- "Thường giữ bên cũ một thời gian": S4 là tuỳ chọn công cụ; lý do `scaleDownDelaySeconds` (S6) là chờ lan truyền quy tắc, không phải để quay lại.
- Dữ liệu: "thường dùng chung" (S1 "Broadly"); đổi kiểu thêm "thường" để bản cũ vẫn chạy (S1 cảnh báo có thể làm sập bản cũ nếu mã bỏ qua trường lạ không đúng).
