# Storyboard — IT-13 "Virtual Memory hoạt động thế nào?" (Lemo-Opuscar · blueprint · 1080×1920 · 24 fps)

> Nguồn lời đọc: `assets/audio/vo.vi/vo.json` (đổi cách đọc 2026-12-08: lời đọc 71,96 s + outro, tổng 75,36 s; phim = 75,36 s + 1,2 s giữ khung cuối = 76,56 s; mọi mốc hình bám `timeline.json`, không còn mốc giây cố định). Chi tiết treatment, cảnh và mốc: `video/TREATMENT.md`. Không có code trên hình.

## Chữ trên màn hình (mọi chữ; cột "Nguồn" cho biết có cần delta fact-check không)

| # | Nhịp / cảnh | Chữ trên hình (nguyên văn) | Nguồn | Cần delta? |
|---|---|---|---|---|
| 1 | 1 · FIG. 1 | `Ví dụ giả định` (thẻ đầu trang, có từ khung đầu) | script nhịp 1 ("Ví dụ giả định") | không |
| 2 | 1 | `Process A` · `địa chỉ` · `0x1000` · `"xin chào"` / `Process B` · `địa chỉ` · `0x1000` · `"42"` | script nhịp 1 | không |
| 3 | 1 | ~~`Sao không đè lên nhau?`~~ — bỏ khỏi hình sau QA lần 1 (m3: trùng phụ đề); chỉ còn ở phụ đề | lời đọc nhịp 1 | không |
| 4 | 1 | con dấu đỏ `VÍ DỤ GIẢ ĐỊNH` (đúng một lần, rơi lúc lời đọc nói "ví dụ giả định") | script nhịp 1 ("con dấu") | không |
| 5 | 2 · FIG. 2 | `Địa chỉ in ra = địa chỉ ảo` · `Process A` / `Process B` (hai khối) · `Mỗi process: không gian địa chỉ riêng` · `như thể có bộ nhớ riêng` · `RAM` · `Hệ điều hành + phần cứng chia sẻ RAM` | script nhịp 2 | không |
| 6 | 3 · FIG. 3 | `Ví dụ giả định` (thẻ đầu trang, nhỏ) · `Bảng trang (mô hình đơn giản hoá)` · `Bảng trang của A` / `Bảng trang của B` · `0x1000` (mỗi bảng) · `trang ảo → khung RAM` · `RAM` · `x86-64: trang thường là 4 KiB` · `A và B: cùng 0x1000, hai khung khác nhau` · `mô hình đơn giản hoá: thực tế bảng trang nhiều tầng` | script nhịp 3 | không |
| 7 | 4 · FIG. 4 | `CPU` · `truy cập` · `MMU (phần cứng) dịch` · `TLB = bộ nhớ đệm bản dịch` · `ảo → vật lý` · `Bảng trang` · `Hệ điều hành lập bảng` | script nhịp 4 (`CPU`, `truy cập` lấy từ lời đọc) | không |
| 8 | 5 · FIG. 5 | `present = 0` · `Trang chưa có trong RAM → page fault` · `OS: tìm khung trống` · `nạp từ swap hoặc cấp trang mới` · `chạy lại lệnh` · `Truy cập hợp lệ ≠ lỗi chương trình` | script nhịp 5 | không |
| 9 | 5 | **`present = 1`** (ô đổi sau khi OS nạp trang, lúc lời đọc nói "chạy lại lệnh") | **mới** (đúng với S4/S8: bit present/P = 1 nghĩa là trang có trong RAM) | **có (D1)** |
| 10 | 5 | **`dòng bảng trang`** (nhãn nhỏ trên ô present) | **mới** (script chỉ nói "Dòng bảng trang có ô present = 0" ở cột hình) | **có (D2)** |
| 11 | 6 · FIG. 6 | `Bộ nhớ ảo có thể lớn hơn RAM` · `bộ nhớ ảo` · `RAM` · `swap` · `Trang chưa cần dùng → swap` · `Nhu cầu vượt RAM → thrashing: chậm rõ rệt` | script nhịp 6; **lưu ý D3**: cột on-screen của script ghi "Trang **ít** dùng → swap", còn lời đọc đã đổi theo M3 thành "trang **chưa cần** dùng"; hình theo lời đọc đã sửa | **có (D3)** |
| 12 | 7 · FIG. 7 | `A` · `B` · `bảng trang` · `RAM` · `Ảo riêng → bảng trang → RAM` · `page fault: nạp khi cần` | script nhịp 7 | không |
| 13 | 8 (outro) | `Follow kênh và ấn thích để không bỏ lỡ video mới!` · `Giọng đọc tạo bằng TTS (AI)` | outro cố định; nhãn bắt buộc của series | không |
| 14 | mọi cảnh | `FIG. 1` … `FIG. 8` (số hình bản vẽ) · thẻ phụ đề `NOTE n` (quy ước style blueprint) | quy ước hình thức, không mang khẳng định kỹ thuật | báo cho fact-checker (D4) |

Phụ đề burned-in = lời đọc của `vo.json` (số viết bằng chữ số: 0x1000, x86-64, 4 KiB, RAM).
Không có số liệu tốc độ/độ trễ, không có số trang hay số khung (khung RAM phân biệt bằng nét gạch chéo, không đánh số), không có code.

## Ghi chú căn giữa
Mọi cụm chính (thẻ, bảng, khối, hộp bước, thanh RAM) đối xứng quanh x=540; chữ canh theo tâm nét mực. Cận cảnh/chuyển cảnh (lướt dọc 0,6 s) được phép tràn vùng an toàn, nằm ở các khoảng nghỉ giữa nhịp. Không có lệch tâm có chủ ý: vòng "chạy lại lệnh" ở FIG. 5 có hai nhánh đối xứng (x=188 và x=892) cùng quay về ô present.
