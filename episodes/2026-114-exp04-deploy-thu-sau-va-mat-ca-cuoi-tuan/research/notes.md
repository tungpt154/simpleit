# Notes — EXP-04 Deploy thứ Sáu và mất cả cuối tuần

> Researcher, 2026-12-09. Bản lĩnh của tập: **thứ Sáu không phải nguyên nhân; nguyên nhân là không có đường lui nhanh, kiểm thử/kiểm tra yếu, ít người trực.** Tình huống mở đầu là **giả định/tổng hợp**.

## Lưu ý trung tâm cho scriptwriter
- Không có số liệu A/B nào về "sự cố theo ngày trong tuần". Tuyệt đối không nêu x%. Xem mục "Không tìm được nguồn" ở `sources.md`.
- Ngày trong tuần chỉ là proxy cho điều kiện thật: ít người trực/ khó huy động, bản vá tốn thời gian của người. Điều này là diễn giải [OPINION], không có nguồn.

## Ví dụ mở đầu (GIẢ ĐỊNH, ghi rõ "Tình huống giả định")
Chiều thứ Sáu, một đội phát hành bản mới cho toàn bộ người dùng cùng lúc. Bản mới có lỗi; không có cách quay lại bản cũ đã từng thử; một thay đổi dữ liệu đã chạy nên không thể "tắt đi" đơn giản; cả đội mất cuối tuần sửa tiến lên. Không tên công ty, không nêu số liệu thật. Chi tiết dựng thêm -> ghi "câu chuyện đã được thay đổi/dựng chi tiết". Tình huống này đồng thời khớp với anti-pattern hạng A của AWS: triển khai thay đổi lỗi cho toàn bộ production cùng lúc, mọi khách hàng bị ảnh hưởng đồng thời, phải phát hành khẩn mất nhiều ngày [S3] (đó là "anti-pattern" tài liệu mô tả, không phải sự cố có thật).

## Khẳng định có nguồn (FACT)
1. **Mọi thay đổi trên production đều có rủi ro**: "There are no low-risk deployments to production." [S4]. Đồng thời nên vẫn deploy thường xuyên: không deploy đều đặn cũng tạo rủi ro (vd. lỗ hổng bảo mật phải vá) [S4]. Thay đổi nhỏ, thường xuyên tốt hơn thay đổi lớn, hiếm [S4][S2: "frequent releases result in fewer changes between versions"].
2. **Triển khai dần (progressive exposure / canary)**: nhóm nhỏ nhận trước, thấy ổn thì mở rộng [S4]; canary = "partial and time-limited deployment of a change ... and its evaluation" [S1]; ảnh hưởng tỉ lệ thuận với lượng traffic phơi nhiễm trước lỗi [S1]; ở Google, lớn thì "starting in one cluster and expand exponentially" [S2]. Mỗi pha phải qua health check, khi phát hiện lỗi dừng ngay và phục hồi [S4].
3. **Rollback**: bản phát hành nhỏ, gói gọn thì rollback rẻ và dễ hơn [S1]; có nhiều hướng phục hồi: rollback, rolling forward (hotfix), dựng hạ tầng mới từ cấu hình tốt gần nhất [S4]; cần versioning artifact để rollback/roll forward được [S4]; blue/green: rollback là đảo lại cấu hình router [S1].
4. **Rollback "đã thử"**: S4 nêu "rollback drills" và staging mirror production như thực hành. Nguồn không đặt con số hay tần suất cho drill; đừng bịa. Tuyên bố "rollback chưa thử thì không tin được" là suy luận/[OPINION] dựa trên đó.
5. **Feature flag**: bật/tắt tính năng ở production không đổi code, giúp kiểm soát phơi nhiễm và "quickly roll back" [S4]; tách release khỏi deployment [S6]; Google dùng cờ cấu hình tính năng khi phát hành [S2]. **Sắc thái**: cờ là tạm thời và có chi phí duy trì, phải gỡ [S6]; cờ tắt được tính năng nhưng không tự đảo được dữ liệu đã ghi.
6. **Kiểm tra sau deploy & theo dõi**: giám sát deployment và test tự động sau deploy (functional, security, regression, integration, load) [S3]; health model và chỉ số sử dụng, vì "không có báo cáo người dùng" chưa chắc là không có lỗi [S4]; canary metric phải gắn được với SLI [S1].
7. **Điều đáng sợ: thay đổi khó đảo ngược**: "Rolling back changes, especially database, schema, or other stateful component changes, can be complex." [S4]. Xoá/ngưng thành phần: "Treat every deletion as irreversible" [S4]. Parallel change (expand/migrate/contract) là kỹ thuật làm thay đổi không tương thích ngược theo cách an toàn: giai đoạn expand hỗ trợ cả cũ và mới [S5]. (Ghi chú: S5 chủ yếu nói về interface, nhưng có đoạn "Database refactoring" với câu "Most database refactorings follow the parallel change pattern"; vẫn ghi "áp cho schema DB" là suy luận/cách áp dụng cho an toàn.)
8. **Có quy trình khẩn cấp riêng**: hotfix/khẩn cấp có giao thức tăng tốc riêng, vẫn chạy cổng kiểm tra [S4]. Nghĩa là "không deploy lúc nào" không nên thành tuyệt đối: lỗi bảo mật khẩn cần deploy bất kể ngày.

## Mô phỏng (S8; số của tập, ghi "mô phỏng")
Bản lỗi 30% request lỗi, 20.000 người dùng, phát hiện thủ công sau 30 phút: A (toàn bộ, không rollback) 98,3% người bị ảnh hưởng; A2 (toàn bộ, rollback 10 phút) 45,3%; B (5%->25%->100% có kiểm tra) 1,3% (257 người). Phát hiện sau 180 phút ("ít người trực"): A 99,8%, A2 94,3%, B vẫn 1,3% vì B không dựa vào người. Bản lỗi hiếm (0,3%): B lọt qua ngưỡng 1% nên 2,6%, gần A2 (2,8%). Bảng đầy đủ + tham số: `research/code/README.md`. Gợi ý cho hình: chọn dòng 30%/30 phút hoặc 30%/180 phút; nêu rõ "mô phỏng, tham số giả định".

## Hiểu lầm phổ biến và sắc thái
- "Thứ Sáu là ngày cấm": không phải luật/chuẩn; không nguồn nào xác lập. Ý đúng hơn: nếu đội thiếu rollback đã thử, thiếu kiểm tra sau deploy và ít người trực thì mọi ngày đều rủi ro, thứ Sáu chỉ làm hậu quả kéo dài hơn qua cuối tuần [OPINION].
- "Quy tắc không deploy thứ Sáu là vô nghĩa": cũng sai khi tuyệt đối; với đội chưa có năng lực trên, quy tắc đó là rào chắn tạm có ích [OPINION]. Brief: "quy tắc theo năng lực đội, không theo ngày".
- "Có canary là an toàn": canary cần đủ lớn, đủ lâu, đúng khung giờ có tải đại diện, chỉ số gắn được với SLI [S1]; lỗi hiếm hoặc lỗi hiệu năng có thể lọt (mô phỏng 0,3%: B không hơn nhiều). Bake time "hours and days rather than minutes" [S4] - 10 phút trong mô phỏng là để minh hoạ, không phải khuyến nghị.
- "Có rollback là xong": rollback code khác rollback dữ liệu [S4]. Tập chỉ nên nói "migration không đảo ngược" như ví dụ tình huống giả định, không bịa lệnh/migration cụ thể.
- "Feature flag giải quyết hết": cờ có chi phí, cần gỡ [S6]; tắt cờ không hoàn nguyên dữ liệu đã ghi (suy luận trực tiếp từ bản chất, nên ghi là sắc thái).
- 5%->25%->100% là lựa chọn của mô phỏng, không phải chuẩn [S7 ví dụ khác: 25/50/75].
- Đừng nói "Google/AWS/Azure khuyên đừng deploy thứ Sáu": không có câu nào như vậy trong các nguồn đã đọc.

## Gợi ý câu chuyện / bài học (để scriptwriter, đều có nguồn hoặc đánh dấu OPINION)
1. Hook: tình huống giả định cuối tuần mất trắng.
2. Triệu chứng: lỗi lan ra toàn bộ người dùng cùng lúc; không có đường lui.
3. Nguyên nhân: không phải thứ Sáu; là phát hành toàn bộ, rollback chưa thử, thay đổi dữ liệu khó đảo ngược, ít người trực [S3][S4].
4. Bài học (checklist): rollback đã thử; kiểm tra sau deploy; triển khai dần; feature flag; thay đổi dữ liệu theo expand/contract; quy tắc theo năng lực đội [OPINION] (khuyến nghị cuối).

## Không tìm được nguồn
Xem `sources.md` mục tương ứng (thống kê theo ngày trong tuần; "ngành đồng thuận"; "rollback luôn đủ"; "canary đảm bảo"; 5/25/100 là chuẩn).

## Chưa hoàn tất / cần fact-checker lưu ý
- S7 (Cloud Deploy) chưa mở lại trong tập này; nên không dùng trong script hoặc mở lại.
- Trang Azure "Release engineering: Rollback" không mở được (đường dẫn thử trả 404), nên không có trích dẫn từ đó.
- Trang AWS OPS06-BP03 hiện có chú thích "will be deprecated"; nội dung khẳng định vẫn đúng ở ngày truy cập, nhưng kiểm tra lại nếu cần.
