# Notes — Một log debug làm đầy ổ cứng

Tình huống GIẢ ĐỊNH/mô phỏng, không phải sự kiện thật. Phải ghi rõ trên video và trong publish.md.

## Mở đầu (ví dụ giả định)
Một dịch vụ bật DEBUG, ghi vài dòng log cho mỗi request vào một file duy nhất, không xoay vòng. Vài tuần sau ổ đầy. Mô phỏng cho thấy 10.000 request tạo ~4,0 MB log DEBUG so với ~0,76 MB ở INFO [S6].

## Khẳng định dùng được
1. Level: DEBUG=10 là thông tin chi tiết cho nhà phát triển chẩn đoán; INFO=20; WARNING=30; ERROR=40; CRITICAL=50 [S1]. Logger chỉ phát message có level >= ngưỡng đặt bằng `setLevel` [S1]. Root logger mặc định WARNING [S1], nên DEBUG phải được ai đó bật chủ động.
2. DEBUG làm log nhiều hơn: trong mô phỏng (4 dòng DEBUG + 1 dòng INFO/request) DEBUG ~400,5 B/request, ~5,28x INFO (75,9 B/request) [S6]. Nói "trong mô phỏng này", không khái quát thành hằng số.
3. File log mặc định lớn vô hạn: `RotatingFileHandler` "By default, the file grows indefinitely"; nếu maxBytes hoặc backupCount bằng 0 thì rollover không xảy ra [S2]. Đây là bẫy: gán handler mà quên đặt tham số thì vẫn không xoay vòng.
4. Xoay vòng: file hiện tại là `app.log`, khi đầy đổi tên thành `.1`, các file cũ dịch `.2`... tới backupCount; file cũ hơn bị bỏ [S2]. Tổng dung lượng bị chặn trên (suy ra: maxBytes x (backupCount+1)). Mô phỏng: maxBytes=200.000, backupCount=3 giữ 4 file, 605.728 B (cận trên 800.000 B) so với 4.005.046 B không xoay vòng [S6]. `TimedRotatingFileHandler` xoay theo thời gian (when/interval); backupCount khác 0 thì giữ tối đa chừng đó file [S2]. Sắc thái S2: đổi interval có thể để lại file cũ.
5. Đĩa đầy: ghi trả lỗi ENOSPC "No space left on device" [S4]; theo write(2): thiết bị chứa file "has no room for the data" [S5]. Quota riêng là EDQUOT [S4,S5]. Mọi tiến trình ghi lên cùng filesystem đó đều bị ảnh hưởng (suy ra từ định nghĩa "device has no room"); đừng khẳng định DB cụ thể phản ứng ra sao.
6. OWASP: dữ liệu không nên ghi thẳng vào log gồm mật khẩu, access token, session ID, PII nhạy cảm, connection string, khoá mã hoá [S3]. Mô tả tấn công làm ngập log để cạn đĩa, khuyên dùng partition riêng cho log, và "failures in the logging ... do not prevent the application from otherwise running" [S3].
7. Cảnh báo đĩa: Python docs lấy ví dụ WARNING là 'disk space low' [S1]; việc đặt alert dung lượng là thực hành vận hành chung, không có nguồn con số ngưỡng (xem sources.md, mục không tìm được).

## Hiểu lầm và sắc thái (đừng đơn giản hoá sai)
- N4: Python logging KHÔNG làm app sập khi ghi log lỗi. Mô phỏng ổ ảo đầy: 10000/10000 request vẫn chạy, 48.560 lần "Logging error" in ra stderr [S6]; docs nói `handleError` xử lý lỗi vì người dùng quan tâm lỗi ứng dụng hơn lỗi logging [S1]. Vì vậy không được nói "log đầy đĩa làm Python sập". Dịch vụ hỏng là do các thao tác ghi khác (file, dữ liệu) cũng gặp ENOSPC. Trong script nên nói đúng như vậy; còn việc dịch vụ cụ thể dừng ra sao là phần giả định.
- Docs không nói rõ ngoại lệ có được ném lại cho caller khi raiseExceptions=True; đừng mô tả hơn mức đó. (Mô phỏng thấy app không nhận exception, chỉ đúng với StreamHandler trên Python 3.9.6.)
- Xoay vòng không thay thế mức log hợp lý: rotation chặn dung lượng nhưng log cũ bị mất; DEBUG vẫn tốn CPU/IO. Chưa có nguồn đo CPU, không nói.
- OWASP không bàn rotation; đừng gán "OWASP khuyên rotation". Chỉ gán: partition riêng, tấn công ngập log, không ghi dữ liệu nhạy cảm.
- Số "25 ngày đầy ổ" là số học từ giả định 1.000.000 request/ngày và ổ 10 GB (400,5 MB/ngày) [S6]; phải ghi "giả định". Chỉ gồm log ứng dụng, bỏ qua dữ liệu khác trên ổ.
- logrotate: chỉ được nhắc tên như công cụ hệ thống khác, không nêu cấu hình (không có nguồn).
- ENOSPC có số 28 trên macOS/Linux theo mô phỏng; man page nói giá trị phụ thuộc hệ thống, nên trên màn hình chỉ viết tên ENOSPC.

## Gợi ý cấu trúc (Sự cố → Triệu chứng → Nguyên nhân → Bài học)
Sự cố (giả định): dịch vụ ngừng ghi được. Triệu chứng: lỗi ENOSPC. Nguyên nhân: DEBUG bật ở production + file không xoay vòng. Bài học: level hợp lý, RotatingFileHandler/maxBytes+backupCount, cảnh báo dung lượng, không log dữ liệu nhạy cảm.

## Code ví dụ trên màn hình
Nếu hiện code: `RotatingFileHandler(path, maxBytes=200_000, backupCount=3)` đúng chữ ký theo S2 và đã chạy trong S6.

## Thuật ngữ cần vào pronunciation.tsv
log, debug, level, handler, rotation/rotate, logrotate, ENOSPC, backupCount, maxBytes, disk, stderr, production.

## Không tìm được nguồn
Xem mục cùng tên trong sources.md.
