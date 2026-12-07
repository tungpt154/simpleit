# sliding-window — Cửa sổ trượt: tối ưu tổng k phần tử liên tiếp từ O(n·k) xuống O(n)

- **Tập dùng:** ALG-15 · **Cập nhật:** 2026-12-06 · **Trạng thái:** research xong; FACT-CHECK GATE của tập đã `passed` (2026-12-06, fact-checker độc lập — xem `fact-check.md` của tập). Gate kiểm các khẳng định dùng trong tập, không phải mọi dòng trong file này; dùng lại vẫn theo quy tắc ở README.
- **Một câu:** Với đoạn liên tiếp cỡ k cố định và đại lượng cộng/trừ được (tổng), thay vì tính lại từng cửa sổ (~n·k phép) thì cộng phần tử mới, trừ phần tử rời đi (~2n phép).

## Khẳng định (tập đã qua gate)

| # | Khẳng định | Nguồn (URL + mục) | Hạng | Truy cập | Từ tập |
|---|---|---|---|---|---|
| K1 | Docs Python có recipe `moving_average` giữ tổng chạy: `s += elem - d.popleft()` (cộng mới, trừ cũ) | https://docs.python.org/3/library/collections.html (deque Recipes) | A | 2026-12-06 | alg15 S1 |
| K2 | deque: append/pop hai đầu ~O(1); `maxlen` tự bỏ phần tử đầu đối diện; truy cập giữa O(n) | https://docs.python.org/3/library/collections.html | A | 2026-12-06 | alg15 S1 |
| K3 | Recipe `sliding_window(iterable, n)` sinh cửa sổ chồng (`ABC BCD CDE...`), đang "tested to see whether they prove their worth"; recipe mang tính giáo dục | https://docs.python.org/3/library/itertools.html (Recipes) | A | 2026-12-06 | alg15 S2 |
| K4 | Tự chạy (Python 3.9.6): naive số phép cộng = `(n-k+1)(k-1)`, sliding = `(k-1)+2(n-k)`; n=100000,k=50000 → 2499999999 vs 149999; n=1000,k=10 → 8919 vs 1989; ví dụ nhỏ `[2,1,5,1,3,2]` k=3 → 9, cả hai 8 phép | `episodes/2026-082-alg15-sliding-window-toi-uu-o-n2/research/code/window_demo.py` + `output.txt` | A (tự chạy) | 2026-12-06 | alg15 E1 |
| K5 | TCP có "send window"/"receive window": "sliding window" ở mạng là chủ đề khác | https://www.rfc-editor.org/rfc/rfc9293.html §3.3.1 | A | 2026-12-06 | alg15 S4 |

## Sắc thái và hiểu lầm phổ biến
- n·k mới là O(n²) khi k tỉ lệ với n; k nhỏ thì naive là ~n·k.
- Ở n nhỏ không ít phép hơn (8 vs 8); mỗi bước sliding là 2 phép.
- Max/min cửa sổ không "trừ" được; cần cấu trúc khác (không có nguồn ở đây).
- Số âm vẫn ổn với cửa sổ cố định + tổng (tự chạy). Float có thể lệch so với tính lại (tự chạy: 0.0 vs 0.30000000000000004); int chính xác.
- Không đưa thời gian giây (phụ thuộc máy).

## Không được nói (không có nguồn)
- Định nghĩa/sách giáo khoa chính thức; case study công ty/sản phẩm thật; benchmark; monotonic deque O(n); "hay hỏi khi phỏng vấn".
- Điều kiện áp dụng (liên tiếp, cập nhật tăng dần) là suy luận đã kiểm bằng code, không phải trích nguồn.

## Ví dụ và demo dùng lại được
- Code: `episodes/2026-082-alg15-sliding-window-toi-uu-o-n2/research/code/window_demo.py`, `snippet.py`, `output.txt`.
- Liên quan: topic `big-o`, `complexity-analysis` (ALG-02), `money-decimal` / float (ALG-01, ALG-10).
