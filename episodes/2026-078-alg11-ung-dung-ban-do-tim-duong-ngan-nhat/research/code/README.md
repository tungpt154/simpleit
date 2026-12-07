# research/code — ALG-11

| File | Nội dung |
|---|---|
| `shortest_path_demo.py` | Dijkstra (heapq, lazy deletion) trên đồ thị 5 nút giả định (thứ tự mở nút, dist, đường A->E = 7); Dijkstra vs A* (Manhattan) trên lưới 10x10 giả định (có tường và không tường); A* với heuristic đánh giá quá cao cho kết quả không tối ưu; trọng số âm làm Dijkstra (mở mỗi nút một lần) sai. Có `assert`. |
| `snippet.py` | Bản đề xuất lên màn hình (ASCII, 22 dòng; tự chứa, có assert). Output: `snippet_output.txt`. |
| `output.txt` | Output thật của `shortest_path_demo.py`. |

## Môi trường
Ngày chạy 2026-12-06; Python 3.9.6 (`/usr/bin/python3`), macOS arm64, `python3 -I`. Docs heapq tham chiếu: Python 3.15.2. Chỉ dùng thư viện chuẩn.

## Lưu ý
- "Số nút mở" = số nút được lấy ra khỏi hàng đợi và đóng (kể cả đích), mỗi nút một lần. Phụ thuộc cách phá hoà (tuple `(f, g, toạ độ)`); con số cụ thể 92/82 và 55/10 là của code này, không phải hằng số của thuật toán.
- Lưới 4 hướng, chi phí mỗi bước 1, Manhattan là heuristic **nhất quán** (consistent) nên bản có tập "đã đóng" vẫn tối ưu. Bài báo gốc A* cho phép mở lại nút đã đóng và chỉ cần heuristic không đánh giá quá cao.
- Case trọng số âm: kết quả sai (`dist[C]=3`, đúng là 2) là hành vi của cách cài đặt "mỗi nút đóng một lần". Sedgewick-Wayne ghi cài đặt của họ vẫn đúng với trọng số âm (không chu trình âm) nhưng chạy thời gian mũ trong trường hợp xấu: nên nói "Dijkstra chuẩn giả định trọng số không âm", đừng nói "luôn trả sai".
