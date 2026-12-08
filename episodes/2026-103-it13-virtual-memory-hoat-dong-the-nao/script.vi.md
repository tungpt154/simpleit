# Script (vi) — Virtual Memory hoạt động thế nào?

- **ID:** 2026-103-it13-virtual-memory-hoat-dong-the-nao
- **Phiên bản:** v1.0 (2026-12-08)
- **Số từ (VO):** ≈ 269 từ viết (tách bằng dấu cách, chưa gồm outro cố định). Ước lượng: 7 con số/ký hiệu (0x1000, x86-64, 4 KiB…) và nhiều thuật ngữ tiếng Anh nên kỳ vọng VO ≈ 78–85 s; **phải đo lại bằng TTS thật** (`render.py --voice "Hải Đăng" --outro --verify 3`) rồi mới viết treatment. Nếu vượt 82 s, cắt theo thứ tự: nhịp 4 (TLB) trước, rồi câu "Hệ điều hành lập bảng".
- **Ý chính:** Mỗi process thấy một không gian địa chỉ ảo riêng; hệ điều hành cùng phần cứng (MMU) ánh xạ địa chỉ ảo sang RAM theo từng trang, nhờ đó cách ly process và có thể giữ bớt trang ngoài RAM.
- **Style (Lemo):** `blueprint` (theo brief). Không dùng code trên màn hình (code demo chưa chạy trên Linux x86-64; xem mục "Code trên màn hình").

## Phương án hook
1. "Hai chương trình cùng in ra địa chỉ 0x1000, nhưng dữ liệu lại khác nhau. Sao không đè lên nhau? Đây là ví dụ giả định, còn cơ chế phía sau thì có thật." (tình huống cụ thể, ghi rõ giả định; nhịp 2–3 chứng minh bằng không gian ảo riêng + bảng trang riêng mỗi process [S1][S2])
2. "Chương trình của bạn in ra một địa chỉ bộ nhớ. Địa chỉ đó không phải vị trí thật trong RAM." (đúng theo S1: địa chỉ in ra là địa chỉ ảo; nhịp 2 chứng minh)
3. "Máy bạn mở nhiều chương trình, và mỗi chương trình đều tưởng mình có bộ nhớ riêng." (đúng theo S1 "behaves as if it has its own private physical memory"; hơi chung chung, ít cụ thể hơn #1)

**Chọn:** #1 — lý do: mở bằng tình huống cụ thể trong 3 giây đầu, câu hỏi "sao không đè nhau" được trả lời ở nhịp 2–3, và cờ "ví dụ giả định" nằm ngay trong lời đọc lẫn trên hình. Không nói "hai chương trình thật in 0x1000" như sự kiện.

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–10s | Hai chương trình cùng in ra địa chỉ 0x1000, nhưng dữ liệu lại khác nhau. Sao không đè lên nhau? Đây là ví dụ giả định, còn cơ chế phía sau thì có thật. | Process A: địa chỉ 0x1000 → "xin chào" / Process B: địa chỉ 0x1000 → "42" / Ví dụ giả định | Frame đầu hiện trọn trên nền blueprint: hai thẻ A và B cạnh nhau, đối xứng quanh x=540, cùng ghi 0x1000 nhưng nội dung khác nhau, thấy đủ hai mép. Con dấu "VÍ DỤ GIẢ ĐỊNH" ở giữa | ASSUMPTION (ví dụ) · FACT [S1][S2] (cơ chế) |
| 2 | 10–21s | Lý do là virtual memory. Địa chỉ in ra là địa chỉ ảo. Mỗi process có không gian địa chỉ riêng, như thể có bộ nhớ riêng. Thực ra hệ điều hành cùng phần cứng đang chia nhau RAM giữa nhiều chương trình. | Địa chỉ in ra = địa chỉ ảo / Mỗi process: không gian địa chỉ riêng / Hệ điều hành + phần cứng chia sẻ RAM | Hai khối "không gian ảo" của A và B trông như nguyên khối riêng; bên dưới một thanh RAM duy nhất chia cho cả hai (ghi chú "như thể có bộ nhớ riêng") | FACT [S1] |
| 3 | 21–36s | Bộ nhớ được chia thành các trang. Mỗi process có một bảng trang, ghi trang ảo nào nằm ở khung RAM nào. Trên x86-64, trang thường là 4 KiB. Hai process dùng cùng địa chỉ ảo, nhưng bảng trang khác nhau, nên trỏ tới hai khung RAM khác nhau. | Bảng trang (mô hình đơn giản hoá) / trang ảo → khung RAM / x86-64: trang thường là 4 KiB / A và B: cùng 0x1000, hai khung khác nhau | Hai bảng nhỏ (bảng trang của A, của B) có dòng 0x1000 với mũi tên tới hai khung RAM khác nhau. Chú thích "mô hình đơn giản hoá: thực tế bảng trang nhiều tầng". Chip "4 KiB" chỉ gắn với x86-64 | FACT [S2][S7][S8] · FACT [S6] (kích thước phụ thuộc kiến trúc, chỉ ở caption) |
| 4 | 36–44s | Mỗi lần truy cập, trên x86-64 phần cứng tự dịch địa chỉ. Hệ điều hành lập bảng. Để nhanh, CPU giữ các bản dịch gần đây trong một bộ nhớ đệm tên là TLB. | MMU (phần cứng) dịch / Hệ điều hành lập bảng / TLB = bộ nhớ đệm bản dịch | Mũi tên truy cập đi qua khối MMU; khối TLB nhỏ cạnh MMU lưu vài dòng "ảo → vật lý" gần đây. Không có số liệu tốc độ | FACT [S2][S3][S6] |
| 5 | 44–60s | Nếu trang chưa nằm trong RAM, phần cứng báo page fault và giao cho hệ điều hành. Hệ điều hành tìm một khung trống, nạp trang từ swap hoặc cấp trang mới, rồi chạy lại lệnh. Với truy cập hợp lệ, page fault không có nghĩa là chương trình sai. | Trang chưa có trong RAM → page fault / OS: tìm khung trống / nạp từ swap hoặc cấp trang mới / chạy lại lệnh / Truy cập hợp lệ ≠ lỗi chương trình | Dòng bảng trang có ô "present = 0" (chỉ trong hình), mũi tên: CPU → trap → OS → swap/RAM → bảng cập nhật → lệnh chạy lại. Bước tuần tự 4 chặng | FACT [S4][S8][S10][S11] |
| 6 | 60–72s | Nhờ vậy tổng bộ nhớ ảo có thể lớn hơn RAM: trang chưa cần dùng được đẩy ra swap. Nhưng nếu nhu cầu vượt RAM, hệ thống liên tục paging, gọi là thrashing, và chậm rõ rệt. | Bộ nhớ ảo có thể lớn hơn RAM / Trang chưa cần dùng → swap / Nhu cầu vượt RAM → thrashing: chậm rõ rệt (không số liệu) | Thanh ảo dài hơn thanh RAM, phần dư nằm ở khối "swap". Sau đó mũi tên qua lại RAM ⇄ swap dày lên, biểu tượng đồng hồ cát. Không số đo | FACT [S4][S5][S6] |
| 7 | 72–80s | Tóm lại: mỗi process có không gian địa chỉ ảo riêng. Bảng trang ánh xạ nó sang RAM, và page fault giúp nạp trang khi cần. | Ảo riêng → bảng trang → RAM / page fault: nạp khi cần | Sơ đồ rút gọn A/B → bảng trang → RAM, căn giữa x=540, chữ trong x=180–900. Sau đó outro cố định tự nối | FACT [S1][S2][S4] |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` · `[UNVERIFIED]` (phải xử lý trước fact-check)

Ghi chú hình thức: không có nhãn `OPINION`/`EXPERIENCE` nào. Không có `[UNVERIFIED]`. Cờ "VÍ DỤ GIẢ ĐỊNH" bắt buộc xuất hiện trên hình ở nhịp 1 (và giữ nhỏ ở nhịp 3 vì dùng lại 0x1000).

## Code trên màn hình
Không dùng code trên màn hình. `research/code/page_fault_demo.py` chỉ chạy trên macOS arm64 (trang 16 KiB), chưa chạy trên Linux x86-64, nên không đưa lên hình và không dùng con số 16 KiB trong VO. Nếu storyboarder muốn hiện code, phải ghi rõ môi trường "Python 3.9.6, macOS arm64" và chấp nhận trang 16 KiB, mâu thuẫn với "4 KiB" ở nhịp 3, nên khuyến nghị không làm.

## Takeaway (1 câu)
Mỗi process có không gian địa chỉ ảo riêng; hệ điều hành và phần cứng ánh xạ nó sang RAM theo từng trang, và page fault cho phép nạp trang khi cần.

## Ghi chú cho fact-checker
- Đơn giản hoá đã chọn:
  - "Bảng trang" nói chung chung, không nêu nhiều tầng trong VO; hình ghi "mô hình đơn giản hoá" [S2][S6][S8].
  - "Địa chỉ ảo" thay cho "linear address" của Intel [S8].
  - "Phần cứng tự dịch, hệ điều hành lập bảng" = MMU/TLB dịch từng truy cập, OS quản lý bảng và fault [S2][S3][S4]. Không nói "OS dịch từng địa chỉ".
  - "Cấp trang mới" (anonymous) không cần đọc đĩa [S10][S11]; VO nói "nạp từ swap hoặc cấp trang mới".
- Chỗ cần sắc thái: "trang thường là 4 KiB" gắn x86-64 (từ "thường"), không nói "luôn" [S7][S8]; kích thước phụ thuộc kiến trúc [S6]. "Chậm rõ rệt" chỉ định tính [S4][S5]. "Trang ít dùng được đẩy ra swap": OSTEP nói swap out pages [S4]; "ít dùng" là cách diễn đạt chính sách thay trang (chọn trang nào là chính sách, không đi sâu).
- Ví dụ 0x1000 / "xin chào" / "42" là giả định hoàn toàn; không gắn với hệ điều hành hay ngôn ngữ cụ thể.
- Không dùng: số độ trễ, "chậm gấp N lần", "luôn 4 KiB", `id()` Python, Windows/macOS pagefile, huge page, NUMA, nhiều tầng.

## Khẳng định cần fact-check

| # | Khẳng định (trong VO/on-screen) | Nguồn | Mức chắc chắn |
|---|---|---|---|
| C1 | Mỗi process có không gian địa chỉ riêng, như thể có bộ nhớ riêng; OS cùng phần cứng chia sẻ RAM | S1 | Cao |
| C2 | Địa chỉ in ra trong chương trình là địa chỉ ảo | S1 | Cao |
| C3 | Bộ nhớ chia thành trang; mỗi process có bảng trang riêng, ghi trang ảo → khung RAM | S2, S6 | Cao |
| C4 | Hai process cùng địa chỉ ảo có thể trỏ tới hai khung RAM khác nhau vì bảng trang khác nhau | S2 (OS quản lý page table khác cho process khác), S1 | Cao (suy từ hai nguồn; ví dụ 0x1000 là giả định) |
| C5 | Trên x86-64 trang "thường" là 4 KiB | S7, S8 | Trung bình–cao (chỉ "thường"; S6: phụ thuộc kiến trúc) |
| C6 | Phần cứng (MMU) dịch từng truy cập; OS lập bảng | S2, S3, S4 | Cao |
| C7 | TLB là bộ nhớ đệm của CPU/MMU lưu bản dịch gần đây | S3, S6 | Cao |
| C8 | Trang chưa trong RAM → page fault; phần cứng chuyển cho OS | S4, S8 | Cao |
| C9 | OS tìm khung trống, nạp từ swap hoặc cấp trang mới, chạy lại lệnh | S4, S10, S11 | Cao (phần "cấp trang mới": trung bình–cao, suy từ S10/S11) |
| C10 | Truy cập hợp lệ gây page fault không có nghĩa chương trình sai | S4 | Cao |
| C11 | Tổng bộ nhớ ảo có thể lớn hơn RAM nhờ swap; trang chưa cần nằm ở swap | S4, S6 | Cao |
| C12 | Nhu cầu vượt RAM → liên tục paging (thrashing), chậm rõ rệt (định tính) | S4, S5 | Cao (định tính) |
| C13 | Chữ trên hình "present = 0" (bit present / bit P) | S4, S8 | Cao |
| C14 | Chú thích "thực tế bảng trang nhiều tầng" (chỉ trên hình) | S6, S8 | Cao |

## Thuật ngữ tiếng Anh cho `pronunciation.tsv`
Giữ nguyên chữ Latin trong VO; cần thử biến thể bằng `en_check.py` nếu ASR không ổn:
- `virtual memory`, `process`, `page fault` (thử `page fault`), `swap`, `paging`, `thrashing`
- `RAM` (thử `RAM` / `R A M`), `CPU` (thử `C P U`), `TLB` (thử `T L B`), `x86-64` (thử `x tám sáu, sáu mươi tư` hoặc `x eighty-six sixty-four`; ghi `ear?` nếu FAIL), `KiB` (thử `kibibyte` / `kilobyte` đúng nghĩa 4 KiB; **không** đổi thành KB trong VO vì sai đơn vị), `0x1000` (thử `không x một nghìn` / `zero x one zero zero zero`; chọn bản đọc rõ nhất)
- Trên hình có `MMU`, `present`, `blueprint`: không đọc trong VO, không cần dòng pronunciation (MMU chỉ ở on-screen).
- Số cần chuyển chữ cho TTS: `4` (bốn), `0x1000`, `x86-64`.
