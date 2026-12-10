# Notes — IT-16 Mutex vs Semaphore

## Khẳng định đã kiểm chứng
1. Mutex = khoá loại trừ tương hỗ: khi một luồng ở trong vùng găng, các luồng khác bị chặn ở ngoài. [S2][S4]
2. Mutex POSIX có chủ sở hữu: luồng gọi lock thành công là owner; unlock bởi non-owner là undefined behavior (loại NORMAL/DEFAULT) hoặc trả lỗi (ERRORCHECK/RECURSIVE). Nên nói "mutex POSIX có ownership". [S4]
3. Python `threading.Lock` KHÔNG có ownership: "not owned by a particular thread when locked", "any thread may release it". Luồng khác release được. Release lock đang mở -> RuntimeError. [S3] Đã chạy minh hoạ (`code/ownership_demo.py`). Python `RLock` thì có owner (docs mục RLock; không cần đưa vào video).
4. Semaphore = số nguyên/bộ đếm với hai thao tác: acquire/wait giảm, release/post tăng; counter = 0 thì acquire chờ. [S1][S3][S5][S6]
5. Semaphore nhị phân (khởi tạo 1) dùng như khoá; OSTEP gọi "semaphore used as a lock" là binary semaphore. [S1] Khác mutex ở ownership: ở POSIX semaphore, sem_post không gắn với luồng đã sem_wait (S5/S6 không nêu owner), ở Python Semaphore, release có thể từ luồng bất kỳ [S3: không ràng buộc luồng]. Cách nói an toàn: "thường không có ownership"; ngoài ra Python `Lock` cũng không có ownership, nên phân biệt này phụ thuộc thư viện.
6. Semaphore dùng giới hạn tài nguyên có hạn; docs Python ví dụ giới hạn kết nối DB (maxconnections=5, khuyên BoundedSemaphore khi kích thước cố định). [S3]
7. Code: Lock bảo vệ bộ đếm cho 400000; Semaphore(3) đỉnh đồng thời đo = 3. [code/output.txt]

## Sắc thái
- "Mutex có owner, semaphore nhị phân không" là đúng với mutex POSIX; KHÔNG áp cho Python Lock (Lock Python giống binary semaphore ở điểm này). Nói "tuỳ thư viện".
- Thứ tự luồng được đánh thức không đảm bảo [S3][S4: theo scheduling policy]; đừng nói "ai đến trước vào trước".
- Giá trị âm = số luồng chờ chỉ là cách cài của OSTEP; Python nói counter không bao giờ xuống dưới 0 [S3]. Không đưa vào video.
- Semaphore(1) vs Lock của Python: docs không nói "tương đương", đừng khẳng định.
- Semaphore cũng đảm bảo giới hạn đồng thời chứ không tự bảo vệ dữ liệu: nếu N>1 luồng cùng sửa một biến vẫn cần Lock (ví dụ code dùng Lock phụ để đếm đỉnh).
- Python có GIL nhưng docs không cho phép bỏ Lock với `counter += 1`; đừng khẳng định "không cần Lock nhờ GIL" hay ngược lại hứa lỗi sẽ xảy ra (free-threaded 3.13+ xem S3 trang đầu, không đào sâu).
- Ví dụ phòng họp / 3 máy in: ẩn dụ GIẢ ĐỊNH, ghi rõ trên hình. Lưu ý mutex cũng chỉ là "khoá", người ngoài phòng họp mô tả semaphore N=3 là "3 chỗ trống".

## Ví dụ thực tế / case study
Không tìm nguồn hạng A/B cho postmortem riêng về mutex vs semaphore. Dùng ví dụ giả định (phòng họp, máy in) + ví dụ chính thức trong docs Python (giới hạn kết nối DB, S3). Mở bằng câu hỏi/ẩn dụ, ghi "ví dụ giả định".

## Không được nói
- "Mutex luôn có ownership / mọi ngôn ngữ" — sai với Python Lock.
- "Semaphore nhị phân và mutex hoàn toàn giống nhau" hoặc "hoàn toàn khác nhau" — tuỳ thư viện.
- "Chạy không có Lock thì chắc chắn ra số sai X" — không có bằng chứng tái lập.
- Benchmark/độ trễ, "mutex nhanh hơn semaphore" — không có nguồn.
- Condition variable, monitor, lock-free (ràng buộc brief). Priority inversion cũng không nguồn, bỏ.
- Hệ điều hành nào cài đặt ra sao (futex, Windows) — chưa tra nguồn.

## Không tìm được nguồn
- Postmortem/case study công khai chỉ riêng chủ đề mutex vs semaphore: không thu thập (không cần).
- Khẳng định "semaphore nhị phân không có ownership" dưới dạng câu phát biểu tổng quát có nguồn hạng A: không tìm thấy câu nguyên văn. Chỉ suy từ S1 (định nghĩa) + S3/S5/S6 (không có khái niệm owner); fact-checker nên cân nhắc ghi "thường".
