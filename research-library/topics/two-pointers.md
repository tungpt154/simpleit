# two-pointers - Two Pointers: hai con trỏ đầu-cuối trên mảng đã sắp xếp

- **Tập dùng:** ALG-14 · **Cập nhật:** 2026-12-06 · **Trạng thái:** research xong; FACT-CHECK GATE của tập đã `passed` (2026-12-06, fact-checker độc lập — xem `fact-check.md` của tập). Gate kiểm các khẳng định dùng trong tập, không phải mọi dòng trong file này; dùng lại vẫn theo quy tắc ở README.
- **Một câu:** Trên mảng đã sắp xếp, hai con trỏ i (đầu), j (cuối) thay vòng lặp lồng O(n^2) bằng một lượt O(n) cho bài tìm cặp có tổng = target, vì mỗi bước loại được một chỉ số mà không bỏ sót đáp án.

## Khẳng định (research; chờ fact-check)

| # | Khẳng định | Nguồn (URL + mục) | Hạng | Truy cập | Từ tập |
|---|---|---|---|---|---|
| K1 | 3-Sum: duyệt mọi bộ ba O(n^3); sắp xếp rồi, với mỗi s_i, hai chỉ số j (đầu), k (cuối): tổng > 0 thì k--, ngược lại j++; "runtime is clearly quadratic (initial sorting can be done in O(n log n) time)"; bất biến: không có bộ ba hợp lệ chứa s_i và s_l với l < j hoặc l > k; "essentially the best algorithm known" | http://www.ti.inf.ethz.ch/ew/courses/CG09/materials/v12.pdf (mục 12.3) | A | 2026-12-06 | alg14 S1 |
| K2 | Brute-force 2-sum tỉ lệ N^2, 3-sum N^3; 2-sum bằng sắp xếp + tìm nhị phân là N log N (không phải hai con trỏ) | https://algs4.cs.princeton.edu/14analysis/ | A | 2026-12-06 | alg14 S2 |
| K3 | Python `sorted()` trả list mới, `list.sort()` sửa tại chỗ trả None; timsort là adaptive stable natural mergesort | https://docs.python.org/3/howto/sorting.html ; https://raw.githubusercontent.com/python/cpython/main/Objects/listsort.txt | A | 2026-12-06 | alg14 S4, S3 |
| K4 | Tự chạy (Python 3.9.6): n=1000 không có cặp: brute 499.500 cặp vs hai con trỏ 999 bước; n=10/100/10.000: 45/4.950/49.995.000 vs 9/99/9.999; ví dụ [1,3,4,6,8,11,15] target 10: 12 cặp vs 6 bước; 20.000 ca ngẫu nhiên khớp brute; phản ví dụ chưa sắp xếp [1,3,4,8,6] target 12: hai con trỏ trả False dù có 4+8 | `episodes/2026-081-alg14-two-pointers-giam-vong-lap/research/code/two_pointers_demo.py` + `output.txt` | A (tự chạy) | 2026-12-06 | alg14 E1 |

## Sắc thái và hiểu lầm phổ biến
- O(n) chỉ phần quét, và chỉ khi **đã sắp xếp**; chưa sắp xếp thì cộng O(n log n) sắp xếp.
- Thiếu sắp xếp thì sai kết quả (phản ví dụ K4), không chỉ chậm.
- Số bước tối đa n-1 là trường hợp không có đáp án; có đáp án thì dừng sớm.
- Cần i < j; sắp xếp mất chỉ số gốc (suy luận).
- Lập luận "vì sao bỏ qua cặp" là bất biến của K1; nguồn chỉ có cho 3-Sum, 2-Sum là bước trong.

## Không được nói (không có nguồn)
- Tên chính thức "two pointers"; benchmark giây; ngưỡng n; case study công ty/sản phẩm cụ thể.
- "Timsort O(n log n) worst case" tường minh (chưa mở nguồn nêu rõ).
- Hash-map 2-Sum (không có nguồn mở trong tập này).
- "Nhanh nhất có thể" cho 3-Sum (chỉ "essentially the best known" theo K1).

## Ví dụ và demo dùng lại được
- Code: `episodes/2026-081-alg14-two-pointers-giam-vong-lap/research/code/two_pointers_demo.py`, `snippet.py`, `output.txt`.
- Liên quan: topic `sorting`, `big-o`, `complexity-analysis`.
