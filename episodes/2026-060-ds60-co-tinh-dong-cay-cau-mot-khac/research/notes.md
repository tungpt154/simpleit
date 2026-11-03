# Notes — 2026-060-ds60-co-tinh-dong-cay-cau-mot-khac

> Researcher, 2026-11-01. Nguồn: `sources.md` (S1–S5). Mọi nguồn đã tải và đọc nguyên văn. Không viết script ở đây.
> Lưu ý chung: **không có nguồn độc lập kiểu tiêu chuẩn (NIST/ISO/RFC)** cho chaos engineering mà mình đã đọc. Bốn trên năm nguồn (S1, S2, S3–S5) đến từ bên thực hành (Netflix, AWS). `sources.md` ghi rõ để fact-checker quyết phân hạng; mình **không hạ chuẩn ngầm** và không nâng hạng thay fact-checker.
> Lưu ý nối tập: research của ds53–ds59 do lane khác làm song song; phần nhắc lại ds53 (canary), ds59 (postmortem) dựa trên outline, không dựa trên script của các tập đó.

## 1. Tóm tắt dễ hiểu

- **Chaos engineering** là kỷ luật **thí nghiệm** trên một hệ thống để **xây niềm tin** rằng nó chịu nổi điều kiện xấu khi chạy thật [S1][S2]. Điều kiện xấu có thể là máy hỏng, đột biến lượng yêu cầu, giá trị cấu hình sai [S1]. Theo chính các tác giả, đó là điều "tinh tế hơn nhiều so với chỉ 'phá hỏng thứ gì đó trên production'" [S1].
- **Bốn bước của một thí nghiệm** [S1][S2]:
  1. Định nghĩa **steady state** (trạng thái ổn định) = một **số đo đầu ra** của hệ thống cho biết nó đang hoạt động bình thường.
  2. Đặt **giả thuyết** rằng steady state sẽ giữ nguyên (ở cả nhóm đối chứng và nhóm thử nghiệm).
  3. Đưa vào **biến số** giống sự kiện thật: máy sập, ổ đĩa hỏng, **kết nối mạng bị cắt**.
  4. **Cố bác bỏ** giả thuyết bằng cách tìm sự khác biệt về steady state giữa hai nhóm.
- **Steady state là số đo ở biên hệ thống** (cái người dùng thấy), không phải chỉ số bên trong như CPU hay thời gian một truy vấn [S1]. Ví dụ trong S1: số lượt xem bắt đầu mỗi giây ở Netflix; với trang bán hàng có thể là "số đơn hoàn tất mỗi giây". S2: "tập trung vào đầu ra đo được … chaos kiểm chứng rằng hệ thống *có* chạy, chứ không kiểm chứng *chạy thế nào*". Chỉ số bên trong vẫn được theo dõi trong lúc chạy để biết có hỏng ngầm không [S1].
- **Giả thuyết** có dạng: "với sự cố loại X, hệ thống vẫn giữ steady state vì đã thiết kế biện pháp Y" [S3]. Steady state **không nhất thiết là "không ảnh hưởng gì"**: một mức ảnh hưởng nằm trong giới hạn chấp nhận được vẫn là giữ steady state [S3].
- **Giữ tác động nhỏ (blast radius).** S2: "Minimize Blast Radius … trách nhiệm của người làm chaos là bảo đảm hậu quả được giảm thiểu và khoanh lại", có thể có "một chút tác động tiêu cực ngắn hạn". S1: chỉ cho một nhóm nhỏ người dùng tham gia, hoặc "chỉ áp dụng sự kiện cho một tập con người dùng … giảm phạm vi của thí nghiệm như một cách giảm rủi ro".
- **Điều kiện dừng và đường lui.** AWS: thí nghiệm "nên có kế hoạch cẩn thận, phạm vi tác động rõ ràng, và cơ chế rollback"; "thiết lập điều kiện dừng để dừng thí nghiệm nếu chạm ngưỡng của chỉ số rào chắn" [S3]; điều kiện dừng gắn với steady state đã định [S4]. Trong S1, người làm "có thể kết thúc thí nghiệm sớm" nếu số đo chi tiết cho thấy hệ thống không chạy đúng. Cuối thí nghiệm phải **đưa hệ thống về trạng thái tốt đã biết** [S3]. Đây là **khuyến nghị thực hành** (S3, S4) và một ý trong S1, không phải một phần của định nghĩa gốc ở S2.
- **Không chạy nếu đã biết sẽ hỏng.** S3: "Nếu bạn biết workload sẽ hỏng, đừng chạy thí nghiệm"; thí nghiệm "mặc định phải an toàn và chịu được". Tức là chaos engineering **không** phải để xem cái gì vỡ khi đập bừa; nó thử xem biện pháp *đã thiết kế* có hoạt động thật không [S3].
- **Báo các bên liên quan.** S3: "đảm bảo mọi bên có trách nhiệm đều được báo"; S5 (game day): "tất cả bên liên quan nên được báo trước về ngày, giờ và kịch bản mô phỏng"; "nếu thấy tác động tiêu cực, họ rollback phép thử" [S5].
- **Kết quả.** Hoặc có thêm niềm tin vào khả năng giữ hành vi của hệ thống, hoặc tìm ra một điểm yếu và "gợi ra hướng cải thiện" [S1]; có điểm yếu thì "có mục tiêu để sửa trước khi nó xảy ra ở hệ thống thật" [S2]. Sửa xong thì chạy lại thí nghiệm để xem đã hiệu quả chưa [S3]. Càng khó phá steady state, càng tin hệ thống [S2].
- **Cái giá.** Làm thủ công "tốn công và rốt cuộc không bền" [S2] → phải tự động hoá, nghĩa là thêm công xây dựng. Có **rủi ro thật**: "tiềm năng gây khó chịu không cần thiết cho khách hàng" [S2]; phải cân giữa độ thật của sự kiện và nguy cơ gây hại [S1]; có khi phải **mô phỏng** thay vì gây thật [S1]. Cần người trực, giám sát, kế hoạch khôi phục [S3][S5].

## 2. Khẳng định dự kiến trong brief — kết quả

| # | Khẳng định (brief) | Kết quả | Nguồn | Ghi chú |
|---|---|---|---|---|
| 1 | Chaos engineering = kỷ luật thử nghiệm để xây niềm tin | **verified** | S1, S2 | Nguyên văn định nghĩa có ở cả hai. S1 nói "distributed system", S2 nói "system". |
| 2 | Bốn bước (steady state → giả thuyết → biến số → tìm khác biệt) | **verified** | S1, S2 | Giống nhau từng chữ ở hai nguồn. |
| 3 | Giữ blast radius nhỏ; nên có điều kiện dừng; có cách khôi phục | **verified** (có sắc thái) | S2 (blast radius), S3, S4, S1 | "Blast radius" là nguyên tắc có tên trong S2. "Điều kiện dừng", "rollback" là khuyến nghị của AWS (S3, S4) và S1 chỉ nói "kết thúc sớm"; định nghĩa gốc không bắt buộc. Trên video nói "nên có". |
| 4 | Kết quả: thêm niềm tin hoặc tìm chỗ yếu để sửa | **verified** | S1, S2, S3 | Không nói "chứng minh an toàn" (S1, S2 chỉ nói "build confidence"). |
| 5 | ⚠ Không phải phá bừa | **verified** | S1, S2, S3 | S1: "more subtle than simply 'break things in production'"; S3: "If you know that the workload will fail, do not run the experiment". |
| 6 | Khác với làng: hệ thống đổi liên tục → niềm tin giảm → chạy lại/tự động | **verified** | S1, S2 | S1: "our confidence in the results of past experiments decreases over time"; "ultimately need to be automated". Trong S1 đây là luận điểm cho **mọi** thí nghiệm, không riêng một loại. |
| 7 | Cái giá: tốn công, rủi ro thật | **verified** | S2, S1, S3, S5 | Không có số liệu về mức tốn kém; chỉ dùng mức định tính. |

## 3. Các lệ cũ được "thử" → kỹ thuật (đối chiếu outline hàng 60; hình lấy từ script tập cũ)

| Lệ làng | Tập | Kỹ thuật | Sự cố "đóng cầu" thử gì | Nguồn |
|---|---|---|---|---|
| Giờ hẹn ("quá giờ Ngọ") | ds05 | timeout | liệu quầy có thôi chờ đúng hạn, hay treo mãi | S2 liệt kê "retry storms from improperly tuned timeouts" là điểm yếu loại này; S3 ("increased latency", "dropped messages") |
| Gửi lại có giãn cách (chờ gấp đôi + bốc thăm + tối đa năm lần) | ds06–ds08 | retry, backoff, jitter, retry budget | liệu cả làng có ùa gửi lại cùng lúc khi cầu mở lại không | S2 ("retry storms") |
| Cầu dao ("tạm hết") | ds23 | circuit breaker, fail fast, fallback | liệu quầy có ngắt sớm và báo "tạm hết" thay vì chờ | S2 ("cascading failures", "improper fallback settings when a service is unavailable") |
| Cách bán khi đường đứt (gạo cứu đói bán có giới hạn, giấy ruộng dừng) | ds13 | partition handling, degraded mode | liệu chợ có bán được phần việc cho phép bán | S1 ("fallbacks … graceful degradation"); S3 ("validate fallback or failover mechanisms") |
| Bắt mạch, sổ trực, đánh trống | ds29 | metrics, alerting | số đo "bình thường" để so; báo động khi tụt | S1, S3 ("validate that alerts fire") |

Lưu ý: S2 viết **chính các điểm yếu này** (fallback sai, retry storm do timeout chỉnh sai, cascading failure) làm lý do cần chaos engineering — đây là nguồn A/B tốt để nối ds05–ds23 với ds60. Không nói "các kỹ thuật ấy là của chaos engineering": chúng là thứ **được thử**.

## 4. Nhịp "Khác với làng ở chỗ…" — các phương án có nguồn

- **K1 (khuyến nghị): làng thử một ngày rồi xong; hệ thống thì thay đổi liên tục, nên kết quả thí nghiệm cũ hết đáng tin dần → phải chạy lại, về lâu dài tự động.** Gợi ý: "Khác với làng ở chỗ: hệ thống đổi liên tục, nên thử một lần chưa đủ — phải thử lại, về sau nên tự động." Nguồn: S1 ("Our system at Netflix changes continuously … our confidence in the results of past experiments decreases over time … the experiments will ultimately need to be automated"), S2 ("Automate experiments and run them continuously"). Chữa đúng hiểu lầm "thử một lần là xong".
- **K2: làng đóng cây cầu thật; hệ thống đôi khi chỉ mô phỏng sự cố hoặc chỉ áp lên một nhóm người dùng.** Nguồn: S1 ("In some cases, you may need to simulate the event instead of inject it"; "we selectively apply the event to a subset of users"). Lợi: chỉ ra rằng "đóng cầu cho cả năm xóm" không phải cách duy nhất. Rủi ro: dễ đẩy sang chi tiết kỹ thuật; không bắt buộc.
- **K3: làng đo bằng mắt (chợ có đông không); hệ thống phải có số đo máy đọc được — nếu không có số đo thì thí nghiệm không có ý nghĩa.** Nguồn: S1, S2, S3 (steady state là "measurable output"). Gần với bước 1 nên có thể trùng ý nhịp 5.
- **K4 (dự phòng): trong làng người đứng sẵn mở cầu là người; trong hệ thống điều kiện dừng thường được cài tự động theo ngưỡng.** Nguồn: S4 (stop condition kích hoạt bằng cảnh báo). Chỉ có ở tài liệu AWS, nên là "khuyến nghị"; không dùng nếu muốn tránh phụ thuộc một nhà cung cấp.

Bible yêu cầu **một** câu (3–5 giây). K1 chính xác và gắn với nhận định "nên tự động" có hai nguồn; K2 là dự phòng.

## 5. Đề xuất cho brief / outline (chỗ nguồn làm yếu cách viết)

1. **[minor] Outline: "ghi lại chỗ hỏng để sửa".** Khớp S1/S2/S3, nhưng nên thêm "rồi chạy lại để kiểm" [S3].
2. **[minor] Outline: "có người đứng sẵn mở lại ngay" + "điều kiện dừng".** Có nguồn A (S3, S4, S5) nhưng đó là khuyến nghị thực hành; trong lời đọc nên viết "nên có điều kiện dừng", không viết "chaos engineering luôn có điều kiện dừng". Định nghĩa gốc (S1, S2) không nhắc "điều kiện dừng" như một bước; S1 chỉ nhắc "kết thúc thí nghiệm sớm" và S2 nhắc "giảm thiểu và khoanh lại hậu quả".
3. **[minor] "Báo trước".** S3, S5 nói báo **các bên liên quan** trước khi chạy. Trong truyện, cụ Bá báo cả năm xóm — hợp lý. Đừng khái quát "chaos luôn báo cho người dùng cuối": S1 nói rõ có trường hợp chỉ một nhóm nhỏ người dùng tham gia, họ không được hỏi (S1 không nói họ được báo hay không → không khẳng định).
4. **[major, cần chú ý khi viết] Giả thuyết "chợ vẫn bán được" cần đi kèm số đo.** Outline ghi giả thuyết bằng lời; theo S1/S2/S3, giả thuyết phải gắn với một **số đo cụ thể ở biên** (steady state). Trong truyện: số đơn chợ chốt xong mỗi khắc. Không nên để giả thuyết là một cảm giác ("chắc ổn").
5. **[minor] "Production".** S2 "strongly prefers" production; S3 khuyến nghị thử ở môi trường không-production trước. Hai nguồn hơi khác nhau → trong lời đọc không nói nơi chạy ("chạy thật" mơ hồ). Truyện: cầu thật của làng, nhưng đây là truyện.
6. **[minor] Tên tập "Cố tình đóng cây cầu một khắc".** "Cố tình" khớp "deliberately/controlled experiment"; đừng để hiểu thành "cố tình phá".

## 6. Kiểm ⚠ của tập 60 (outline hàng 60 + "Ghi chú cho người viết")

- ⚠ **"chaos engineering có kiểm soát, không phải phá bừa"** → nguồn S1 (định nghĩa; "more subtle than simply 'break things in production'"; bước 1–4; "small percentage"; "conclude an experiment early"), S2 (định nghĩa; "Minimize Blast Radius"), S3 ("If you know that the workload will fail, do not run the experiment"; "clear scope of impact … rollback"; "Establish stop conditions"). Trong script phải có đủ bốn thứ: **số đo/steady state, giả thuyết, giới hạn (blast radius), điều kiện dừng**; trong đó "điều kiện dừng" nói "nên có" (khuyến nghị S3, S4).
- Các ⚠ của tập khác được nhắc lại bằng hình (ds05 timeout, ds06–08 retry/jitter/budget, ds13, ds23 cầu dao): không câu nào nói "timeout = thất bại", "retry vô hạn", "cầu dao luôn đúng". Hình nhắc chỉ là "lệ làng", không giảng lại.
- ⚠ nhắc ở §2 "Tiêu chuẩn" của season-2: đã kiểm "Khác với làng" có nguồn (K1: S1, S2).

## 7. Ví dụ thực tế (cho mở đầu / câu đối chiếu)

- Ví dụ mở đầu theo brief là chuyện làng — `ASSUMPTION`.
- **Ví dụ thật có nguồn A (S1):** nhóm Netflix đã thiết kế thí nghiệm "tắt dịch vụ lưu vị trí xem dở (bookmark) cho một nhóm nhỏ người dùng, giả thuyết rằng số lượt bắt đầu xem mỗi giây của hai nhóm xấp xỉ bằng nhau", vì dịch vụ ấy "không thiết yếu" cho việc xem phim; nếu hỏng, giao diện quay về "bắt đầu video từ đầu". **Đây là ví dụ giả định** ("As a hypothetical example") trong bài, không phải số liệu đo được. Không nêu tên công ty trên video (brief để ngoài phạm vi) — nếu dùng, phải ghi là ví dụ trong bài của chính các tác giả, và cần quyết định tên có nên xuất hiện không; mặc định **không dùng**.
- **Ví dụ thật cho "giả thuyết":** S3 đưa mẫu "If specific fault occurs, the workload name workload will describe mitigating controls to maintain business or technical metric impact" kèm ví dụ về 20% node; đây là ví dụ minh hoạ của AWS, **không** dùng con số lên video.

## 8. Hiểu lầm phổ biến & sắc thái

- **"Chaos engineering = phá cho vui / bẻ gãy bất kỳ thứ gì"** → sai. Là thí nghiệm có giả thuyết, có số đo, có giới hạn tác động [S1][S2][S3].
- **"Cứ đập lên production là chaos engineering"** → sai. Thử khi biết chắc sẽ hỏng thì không nên [S3]. Và S3 khuyên mô phỏng ngoài production trước [S3].
- **"Thí nghiệm không có rủi ro"** → sai. "Allowance for some short-term negative impact" [S2]; phải cân độ thật và nguy cơ [S1]; có thể phải kết thúc sớm [S1]. Thí nghiệm có thể để hệ thống ở trạng thái hỏng ngoài ý muốn nếu không có khôi phục [S3].
- **"Thử một lần rồi yên tâm mãi"** → sai [S1: niềm tin giảm theo thời gian khi hệ thống đổi].
- **"Thí nghiệm chứng minh hệ thống an toàn/không hỏng"** → sai. Chỉ xây niềm tin, hoặc tìm ra điểm yếu [S1][S2]. "Càng khó phá steady state, càng tin" là so sánh, không phải bảo đảm [S2].
- **"Chỉ số tốt nhất là CPU/độ trễ truy vấn"** → S1: không dùng chỉ số mịn làm giả thuyết chính vì "không phải số đo trực tiếp của tính sẵn sàng"; dùng để theo dõi thêm.
- **"Chaos engineering = tên một công cụ"** → sai; là kỷ luật/thực hành [S1][S2]. Công cụ có thể giúp [S3] nhưng không phải định nghĩa.
- **Game day (S5) ≠ chaos engineering** nhưng cùng tinh thần: luyện cả quy trình và con người; có chồng lấn ([S3] "AWS FIS is a good choice to use during chaos engineering game days"). Tập này không đi vào game day.
- **"Thí nghiệm = kiểm thử thông thường"** → S3: dùng kèm resilience testing, không thay nhau ("Combine both chaos engineering and resilience testing").

## 9. Code

Brief không có code trên màn hình. Không viết code; `research/code/README.md` ghi rõ điều này.

## Không tìm được nguồn (phải bỏ khỏi script)

- Nguồn độc lập kiểu tiêu chuẩn (NIST/ISO/RFC) cho chaos engineering — không mở được/tìm thấy trong lần này.
- "Netflix/Basiri phát minh chaos engineering" — S1 không nói vậy.
- Mọi con số/ngưỡng (%, thời lượng, ngưỡng dừng) như khuyến nghị chung.
- "Chaos engineering chứng minh/bảo đảm hệ thống chịu được sự cố".
- Số liệu "92%…" trích trong S1 (chưa mở bài gốc OSDI '14).
- Tên công cụ cụ thể; quan hệ với pen-test/red team.
