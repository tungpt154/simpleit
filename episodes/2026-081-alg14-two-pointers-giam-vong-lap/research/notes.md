# Research notes — ALG-14 · Two Pointers giúp giảm vòng lặp ra sao?

Ngày: 2026-12-06. ID → `research/sources.md`. Code → `research/code/` (E1). Mọi dữ liệu là **ví dụ giả định**.

## Ý chính
Bài toán: trong mảng số đã sắp xếp tăng dần, có hai phần tử có tổng bằng target không? Brute force xét mọi cặp: n(n-1)/2 cặp, tăng theo n^2 [S2 "time proportional to N^2", E1]. Hai con trỏ (i ở đầu, j ở cuối): tổng < target thì i++, > target thì j--; mỗi bước bỏ một chỉ số, tối đa n-1 bước, tức O(n) [E1; cùng cơ chế với vòng trong của S1].

## Tóm tắt (mỗi ý gắn nguồn)
1. **Brute force.** Vòng lồng nhau, n=1000 không có đáp án: 499.500 cặp [E1]; kiểm mọi cặp là N^2, mọi bộ ba là N^3 [S2, S1].
2. **Hai con trỏ.** Cùng ví dụ: 999 bước [E1]. Ví dụ nhỏ [1,3,4,6,8,11,15], target 10: tìm ra (4,6) sau 6 bước, brute 12 cặp [E1].
3. **Vì sao bỏ qua được các cặp (lập luận chính).** Mảng tăng dần. Nếu a[i]+a[j] < target thì a[i] ghép với bất kỳ phần tử nào ≤ a[j] đều nhỏ hơn target, nên a[i] không còn cặp hợp lệ nào với các chỉ số trong đoạn còn lại → bỏ i an toàn. Tương tự khi tổng > target bỏ j. Đây là **bất biến** của thuật toán: "không có đáp án chứa phần tử đã bị loại" [S1: invariant cho 3-Sum, "There exists no suitable triple that contains s_i and s_l for any l < j or l > k"]. Câu giải thích bằng lời trên là suy luận của researcher từ S1, nên fact-checker kiểm lại (đã kiểm nhanh bằng 20.000 ca ngẫu nhiên, E1).
4. **Điều kiện đã sắp xếp.** Thiếu sắp xếp thì sai: [1,3,4,8,6], target 12 có 4+8 nhưng hai con trỏ trả "không có"; sắp xếp rồi thì tìm ra [E1].
5. **Chi phí sắp xếp.** Nếu chưa sắp xếp: sắp xếp O(n log n) [S1: "initial sorting can be done in O(n log n) time"] rồi quét O(n): tổng O(n log n) cho 2-Sum, vẫn nhanh hơn O(n^2) khi n lớn. Python: `sorted()` trả list mới, `list.sort()` sửa tại chỗ [S4]; Python dùng timsort [S3]. Lưu ý: S3/S4 không nêu O(n log n) tường minh; con số O(n log n) lấy từ S1 (khái quát), không gắn riêng cho timsort.
6. **Mở rộng (chỉ nhắc).** 3-Sum: sắp xếp, với mỗi s_i chạy hai con trỏ → O(n^2) thay vì O(n^3) [S1]. S1 nói đây là "essentially the best algorithm known"; không nên khẳng định nhanh hơn không thể.
7. **Đối chiếu hash map (nếu muốn nhắc).** 2-Sum cũng làm bằng hash map O(n) kỳ vọng, không cần sắp xếp, nhưng tốn thêm bộ nhớ; **không có nguồn A/B đọc được trong tập này** (xem topic hash-table cho phần hash) → chỉ nói nếu fact-checker chấp nhận qua topic `hash-table`, còn mặc định bỏ.

## Sắc thái — scriptwriter KHÔNG đơn giản hoá sai
- **Đừng nói "O(n) nói chung"**: O(n) chỉ phần quét, trên mảng **đã sắp xếp**. Nếu phải sắp xếp: O(n log n) [S1].
- **Đừng nói "two pointers luôn nhanh hơn"**: ngưỡng/benchmark không có nguồn; E1 chỉ đếm cặp/bước, không đo giây.
- **Hai con trỏ không phải cho mọi bài**: ở đây hiệu lực nhờ tính đơn điệu (tăng dần). Đừng nói "dùng two pointers cho mọi mảng".
- **Số bước 999 là trường hợp xấu nhất (không có đáp án)**; có đáp án sớm thì dừng sớm (6 bước vs 12 cặp). Đối với brute, 499.500 cũng chỉ khi không có đáp án.
- **Phải i < j** (không dùng cùng một phần tử hai lần) và xử lý trùng lặp: [-3,-3,0,5,5] vẫn đúng [E1]. Nếu bài yêu cầu liệt kê **mọi** cặp (không chỉ một), cần thêm xử lý trùng; không nói trong video.
- **Trả chỉ số gốc**: sắp xếp làm mất chỉ số ban đầu; nếu cần chỉ số gốc phải lưu cặp (giá trị, chỉ số). (Suy luận, E1 không chứng minh.)
- Tên "two pointers": cách gọi phổ biến, không có nguồn A/B định nghĩa; dùng như mô tả ("hai con trỏ đầu–cuối").
- Không nói "hai con trỏ thay thế mọi vòng lồng"; chỉ áp dụng khi có cấu trúc (sắp xếp/đơn điệu).

## Ví dụ thực tế / hook
- Không tìm nguồn A/B về case study công khai gắn "two pointers" với sản phẩm cụ thể → **không nêu** tên công ty/sản phẩm. Mở đầu bằng ví dụ giả định: "n = 1000 số đã sắp xếp, brute duyệt 499.500 cặp, hai con trỏ ≤ 999 bước" [E1].
- Bài phỏng vấn phổ biến "two sum" là hiện tượng cộng đồng (C), không dùng làm căn cứ.

## Không tìm được nguồn
- Văn bản A/B nêu thuật toán 2-Sum hai con trỏ riêng (chỉ có 3-Sum, S1).
- Tên chính thức "two pointers".
- Ví dụ thực tế công khai (postmortem/case study) dùng kỹ thuật này.
- Benchmark thời gian Python.
- Tuyên bố tường minh "timsort O(n log n) worst case" từ nguồn đã mở.
- Hash-map 2-Sum trong tập này (có thể truy qua topic `hash-table` nếu cần).
