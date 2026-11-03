# research/code — ds39

Không có code trên màn hình (brief). Thư mục này chỉ chứa mô phỏng để kiểm chứng các ý trong `../notes.md`.

| File | Nội dung |
|---|---|
| `lww_demo.py` | Mô phỏng hai nơi cùng ghi một ô "số dư" khi mất liên lạc: phát hiện đồng thời bằng version vector; LWW theo RFC 677 `(timestamp, id nơi ghi)`; trống làng Chài lệch −30 → LWW giữ nhầm bản ghi trước; giữ cả hai (siblings) và gộp theo nghiệp vụ khi biết bản gốc. |
| `output.txt` | Output lần chạy chính. |

Môi trường: macOS 15.5, Python 3.9.6 (chỉ thư viện chuẩn). Chạy: `python3 -I lww_demo.py`. Chạy lúc 2026-10-31T21:56Z (2026-11-01 giờ địa phương).

Số liệu (nợ gốc 10 quan, trả 3, vay thêm 2, lệch −30) là **giả định của truyện** (`ASSUMPTION`), không phải số đo.
Kết quả tất định (không ngẫu nhiên): chạy lại phải ra đúng `output.txt`.
