# research/code — ds41

`event_log_demo.py`: minh hoạ tối giản (ví dụ giả định, **không** phải thư viện hay sản phẩm thật) để kiểm các ý của tập:

1. Số dư = phát lại (replay) các sự kiện của một người.
2. Sửa sai bằng **sự kiện bù** (dòng #5), dòng ghi nhầm (#4) vẫn còn; sự kiện là `frozen` — thử sửa thì lỗi.
3. Snapshot (chốt số dư tại #5) + phát lại phần sau = phát lại từ đầu.
4. Hỏi được số dư tại một thời điểm cũ (tại #2).

Chạy: `python3 -I event_log_demo.py` → `output.txt`.

Môi trường: Python 3.9.6, macOS 15.5 (Darwin 24.5.0); chạy 2026-11-01. Không dùng thư viện ngoài.

Ghi chú: `frozen=True` chỉ chặn sửa trong chương trình này; nó **không** chứng minh "không ai sửa được sổ" — trong hệ thống thật, "không sửa sự kiện" là quy ước thiết kế (xem notes.md §8, S4). Chống sửa là chủ đề ds50. Không có code nào được dự kiến đưa lên màn hình; nếu storyboard dùng con số, chỉ dùng số trong `output.txt` và gắn nhãn minh hoạ.
