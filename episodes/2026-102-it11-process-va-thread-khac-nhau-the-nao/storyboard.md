# Storyboard · IT-11 Process và Thread khác nhau thế nào? (iso-infographic)

Lemo-Opuscar **Isometric Infographic**, 1080×1920, **24 fps** (chuẩn thư viện; chưa xác nhận trên nền tảng thật, thử đăng nháp trước). Trục x=540. Mỗi nhịp là một board nổi; board nằm giữa khung (đối xứng quanh 540), vật bên trong board có thể lệch có chủ ý (vd. tệp chương trình bên trái, process bên phải ở nhịp 2). Chuyển nhịp: board cũ trượt lên, board mới trượt vào từ dưới (cuộn dọc ~0,46 s, chữ đã mờ trước đó). Không chip mã tập. Thông tin trên hình xuất hiện trọn từ frame 0 (nhịp 1).

Màu theo nghĩa: xanh dương = process, vàng = thread, xanh lá = bộ nhớ, tím = riêng của thread, đỏ = lỗi/race.

## Bảng nhịp

| Nhịp | Giây | Hình |
|---|---:|---|
| 1 | 0,00–8,29 | Bảng đếm 50, Thread A/B (+1), thẻ Kỳ vọng 52 / Có thể ra 51, cờ OSTEP; chip +1 rơi vào; số lật 51 đỏ; vòng quanh board rồi thread |
| 2 | 8,29–13,42 | Tệp chương trình → mũi tên → process; mái trượt (cutaway), ô nhớ xanh lá, viền địa chỉ nét đứt |
| 3 | 13,42–22,08 | fork tách đôi cha/con, hai ô nhớ; ghi vào cha, con không đổi (dấu tích); ô shared memory bắc cầu |
| 4 | 22,08–31,29 | Process mở mái; hai thread nhảy vào; data+heap chung; ngả xám trừ stack và thanh ghi (tím) |
| 5 | 31,29–40,38 | Cửa sổ code (cuộn), nhấn t.start(); p.start(); khung output; hai process nhỏ |
| 6 | 40,38–52,29 | Bảng đếm dựng lại: hai thread đọc 50, ghi 51; số nhấp 52/51/52/51; race condition; ví dụ 51 |
| 7 | 52,29–62,25 | SIGSEGV trong thread, cả process tắt; hai process riêng, một khối lỗi, khối kia sáng |
| 8 | 62,25–73,75 | Hai board: process (tách biệt, ít chia sẻ) và thread (chung bộ nhớ); chú giải hai dòng |
| Outro | 73,75–77,54 | Thẻ outro cố định, nhãn TTS |

## Chữ trên màn hình

N = chữ mới ngoài script (cần delta fact-check). "—" = đã có trong script.

| Nhịp | Chữ | N |
|---|---|---|
| 1 | Ví dụ minh hoạ theo OSTEP; counter = 50; Thread A: +1; Thread B: +1; Kỳ vọng: 52; Có thể ra: 51; số 50 rồi 51 trên khối | — |
| 2 | PROCESS; Chương trình đang chạy; Không gian địa chỉ riêng | — |
| 3 | Linux: fork() → 2 vùng nhớ riêng; Ghi bên này, bên kia không đổi; Muốn chia sẻ: shared memory | — |
| 3 | Process cha; Process con (nhãn hai khối) | N (lấy từ lời đọc; nhãn gọi tên, không thêm khẳng định) |
| 4 | THREAD = luồng trong process; Chung: data + heap; Riêng: stack + thanh ghi | — |
| 5 | share_demo.py; 18 dòng code (sinh từ `research/code/share_demo_screen.py`, bản rút gọn dòng, hành vi giống `share_demo.py`, kiểm tự động); sau thread : 1; sau process: 1; Process con có vùng nhớ riêng | N: bản code rút gọn (đổi `threading.Thread` thành `from threading import Thread`, tách dòng, biến `ms`); không có chú thích về spawn/fork trên hình, code tự chọn "fork" nếu có (mặc định macOS là spawn) |
| 6 | Ví dụ minh hoạ theo OSTEP (cờ hiện suốt nhịp 6, ~40,5–52 s, y 392–460); Chia sẻ dễ, dễ đụng nhau; race condition; thẻ 50 rồi 51 trên mỗi thread; số 52/51 nhấp nháy; ví dụ: 51, không phải 52 | N: thẻ "50"/"51" trên thread và nhấp "52" (minh hoạ "có thể khác mỗi lần", cùng ví dụ OSTEP) |
| 7 | Linux: SIGSEGV (truy cập bộ nhớ sai); Mặc định: kết thúc cả process; Process cách ly: thường không kéo nhau | — (SIGSEGV đã kiểm) |
| 8 | PROCESS: bộ nhớ riêng, cách ly; THREAD: chung bộ nhớ, dễ chia sẻ, dễ đụng nhau (xuống dòng sau "bộ nhớ,") | — |
| Outro | Follow kênh và ấn thích để không bỏ lỡ video mới!; Giọng đọc tạo bằng TTS (AI) | — |

Hình ảnh lưu ý cho fact-check: nhịp 6 hai thread cùng đọc 50 rồi cùng ghi 51 là sơ đồ minh hoạ theo OSTEP; số 52 nhấp nháy chỉ nói kết quả có thể khác. Nhịp 7 tia lỗi ở một thread kéo cả khối process tắt = "mặc định" trên Linux. Nhịp 5 ô nhớ con "sáng" khi ghi, ô cha giữ nguyên; không vẽ giá trị trong con.
