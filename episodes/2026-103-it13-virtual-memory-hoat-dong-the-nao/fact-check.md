# Fact-check — 2026-103-it13-virtual-memory-hoat-dong-the-nao

- **Script đã kiểm:** script.vi.md (v1.0, 2026-12-08)
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-12-08
- **Kết quả:** passed (0 blocker, 0 major, 4 minor)

Phương pháp: tự tải lại OSTEP ch.13/18/19/21/22 (pdftotext) và grep nguyên văn; mở lại Linux kernel docs (concepts, page_tables); chạy lại code. Intel SDM (S8), man7 (S9–S11): đối chiếu với kiến thức chuẩn, khớp trích dẫn trong sources.md (không mở lại được toàn văn SDM).

## Khẳng định

| # | Khẳng định | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | Hai chương trình cùng in 0x1000, dữ liệu khác nhau ("xin chào"/"42") | VO+hình nhịp 1 | ASSUMPTION | — | verified (gắn cờ đúng) | — | Cờ có ở cả VO ("ví dụ giả định") lẫn hình ("Ví dụ giả định", con dấu). Đạt |
| 2 | Mỗi process có không gian địa chỉ riêng, như thể có bộ nhớ riêng | VO 2 | FACT | S1 (ch.13 dòng "own private physical memory") | verified | — | |
| 3 | Địa chỉ in ra là địa chỉ ảo | VO 2 | FACT | S1 | verified | — | |
| 4 | OS cùng phần cứng chia nhau RAM giữa nhiều chương trình | VO 2 | FACT | S1 ("multiplex memory among many jobs") | verified | — | |
| 5 | Bộ nhớ chia thành trang; mỗi process một bảng trang, ghi trang ảo → khung RAM | VO 3 | FACT | S2 ("per-process ... page table") | verified | — | |
| 6 | Hai process cùng địa chỉ ảo, bảng trang khác → hai khung RAM khác | VO 3, hình | FACT (cơ chế) | S2 ("different page table for it, as its virtual pages ... map to different") | verified | — | Hình nhịp 3 vẫn dùng 0x1000: giữ cờ nhỏ "ví dụ giả định" như ghi trong script |
| 7 | Trên x86-64, trang thường là 4 KiB | VO 3, hình | FACT | S7 ("usual 4KB"), S8 (PTE 4-level paging ánh xạ 4 KB), S6 ("architecture specific") | verified | — | "thường" đủ chặn nghĩa "luôn". Giữ chip "4 KiB" gắn nhãn x86-64 như script; không đổi "thường" thành "mặc định/luôn" |
| 8 | "Bảng trang (mô hình đơn giản hoá)", "thực tế nhiều tầng" | hình 3 | FACT | S6, S8 | verified | — | Chữ mới trên hình đúng. Đạt |
| 9 | Phần cứng (MMU) dịch mỗi truy cập; OS lập bảng | VO 4, hình | FACT | S2, S3, S4 | verified | — | Xem minor M1 |
| 10 | TLB là bộ nhớ đệm bản dịch gần đây của CPU | VO 4, hình | FACT | S3 ("part of the MMU ... hardware cache of ... translations"), S6 | verified | — | "MMU" trên hình đúng theo S3 |
| 11 | Trang chưa trong RAM → phần cứng báo page fault, giao OS | VO 5 | FACT | S4, S8 (P=0 → page-fault) | verified | — | |
| 12 | "present = 0" trên hình | hình 5 | FACT | S4 (present bit zero), S8 (P flag bit 0) | verified | — | Chỉ trên hình, đúng thuật ngữ |
| 13 | OS tìm khung trống, nạp từ swap hoặc cấp trang mới, chạy lại lệnh | VO 5 | FACT | S4 ("find a physical frame ... retries the instruction"), S10, S11 | partially | minor | Xem M2 |
| 14 | Truy cập hợp lệ thì page fault không có nghĩa chương trình sai | VO 5, hình | FACT | S4 ("definitely a legal access ... should be called a page miss") | verified | — | Câu có điều kiện "hợp lệ" nên không sai; truy cập không hợp lệ vẫn có thể là bug (S4) và không bị nói ngược |
| 15 | Tổng bộ nhớ ảo có thể lớn hơn RAM | VO 6 | FACT | S4 ("pretend that memory is larger"), S6 | verified | — | |
| 16 | Trang ít dùng được đẩy ra swap | VO 6, hình | FACT | S4 (swap pages out), S5/ch.22 (thay trang theo chính sách, LRU = trang ít dùng gần đây nhất) | verified | minor | Xem M3. S4 một mình chỉ nói swap out; "ít dùng" có nguồn ở ch.22 (policies), nên thêm S5 vào nhãn nhịp 6 (đã có S5) |
| 17 | Nhu cầu vượt RAM → liên tục paging = thrashing, chậm rõ rệt | VO 6, hình | FACT (định tính) | S5 §22.11 ("constantly be paging ... thrashing"), S4 (disk slow) | verified | — | Hình ghi "không số liệu", không có con số nào. Đạt |
| 18 | Tóm tắt nhịp 7 | VO 7 | FACT | S1,S2,S4 | verified | — | |
| 19 | Ghi chú "chạy lại lệnh", "OS: tìm khung trống" trên hình | hình 5 | FACT | S4 | verified | minor | Cùng M2 |

## Đơn giản hoá
- "Địa chỉ ảo" thay "linear address" (S8): chấp nhận được, không sai.
- Bảng trang phẳng + cờ "mô hình đơn giản hoá": chấp nhận, đã chặn hiểu lầm.
- Không nói "OS dịch từng địa chỉ": đúng.

## Lỗi nhỏ (minor)
- M1 (nhịp 4): "phần cứng tự dịch" đúng cho x86 (hardware page walk, S4 nói "hardware-managed TLB"); ở kiến trúc TLB do phần mềm quản lý thì khác. Chấp nhận trong ngữ cảnh x86-64; không cần sửa. Nếu muốn chặt: "Trên x86-64, phần cứng tự dịch".
- M2 (nhịp 5): "nạp từ swap hoặc cấp trang mới" bỏ qua trang có file đỡ lưng (code chương trình, file mmap) nạp từ file, và "tìm khung trống" bỏ qua trường hợp hết khung phải đẩy trang khác. Đây là rút gọn, không sai; đề xuất tuỳ chọn: "nạp trang từ swap (hoặc từ file), hoặc cấp trang mới" nếu còn chỗ; nếu thời lượng chật thì giữ nguyên.
- M3 (nhịp 6): "trang ít dùng" là cách diễn đạt chính sách thay trang (ch.22), không phải điều cơ chế swap tự đảm bảo; khớp ghi chú của script. Đề xuất tuỳ chọn: giữ, hoặc "trang chưa cần dùng".
- M4 (nhịp 1): 0x1000 chỉ là giá trị minh hoạ; trên Linux địa chỉ thấp như vậy thường không ánh xạ được cho chương trình người dùng (mmap_min_addr). Đã gắn cờ giả định ở cả VO và hình nên không gây hiểu sai; không cần sửa. Giữ nguyên cờ, không được bỏ.

## Code
- File: `research/code/page_fault_demo.py` · Môi trường: Python 3.9.6, macOS arm64 (chạy lại 2026-12-08) · Kết quả: page size 16384; minor fault +1000 rồi +0 · Khớp output lưu sẵn: có.
- Script không đưa code lên hình và không dùng con số 16 KiB. Quyết định này hợp lý: demo đo trang 16 KiB, mâu thuẫn với "4 KiB trên x86-64" ở nhịp 3 và chưa chạy trên Linux x86-64; minor fault cũng không minh hoạ swap. Xác nhận: không có code/output nào trên màn hình cần kiểm. Nếu storyboard thêm code, phải ghi "macOS arm64, 16 KiB" và quay lại fact-check.

## Hook & tiêu đề
- Được nội dung chứng minh: có. Hook #1 là tình huống giả định, gắn cờ ngay trong 3 giây đầu và được trả lời ở nhịp 2–3. Không clickbait.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII
- [x] Không có EXPERIENCE (ẩn danh không áp dụng)
- [x] Không phải nội dung SEC; không exploit/CVE

## Yêu cầu cho khâu sau (không phải lỗi)
- Chữ mới trên hình phải đúng như script: "present = 0", "MMU", "Bảng trang (mô hình đơn giản hoá)", "Ví dụ giả định" (nhịp 1, nhỏ ở nhịp 3). Không thêm số liệu tốc độ.
- VO đo bằng TTS thật; nếu cắt, cắt theo thứ tự script (nhịp 4 trước) không được làm mất cờ giả định hay "thường".

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 4 (M1–M4, đều tuỳ chọn)

## Thay đổi sau gate
- 2026-12-08 (bước giọng đọc), chỉ làm nhẹ/rõ hơn, không thêm khẳng định mới ngoài hedge đã nêu ở M1:
  - M1 áp dụng: nhịp 4 "phần cứng tự dịch" → "trên x86-64 phần cứng tự dịch" (thu hẹp phạm vi, an toàn hơn).
  - M3 áp dụng: nhịp 6 "trang ít dùng" → "trang chưa cần dùng" (bỏ ngụ ý chính sách thay trang).
  - M2, M4 không áp dụng. Cờ "ví dụ giả định" (nhịp 1) và chữ "thường" (nhịp 3) giữ nguyên.
  - Không cắt cụm nào: VO kết thúc 82,15 s, tổng gồm outro 85,5 s.
  - Đổi cột # của bảng "Khẳng định cần fact-check" thành C1..C14 (tránh render.py đọc nhầm thành nhịp VO); nội dung bảng không đổi.

## Delta fact-check chữ trên hình
- **Ngày:** 2026-12-08 · **Phạm vi:** bảng "Chữ trên màn hình" của storyboard.md (14 dòng), đối chiếu `video/film.js`, `assets/audio/vo.vi/vo.json`, `captions/subtitles_vi.srt`. Không sửa script/storyboard/video.
- **Kết quả delta:** 0 blocker, 0 major, 1 minor (N1). `gates.fact_check` giữ `passed`.

| Dòng | Chữ trên hình | Verdict | Bằng chứng |
|---|---|---|---|
| D1 | `present = 1` (ô đổi lúc "chạy lại lệnh") | verified | film.js:220 đổi `present = 0` thành `present = 1` theo FLIP(). Bit P = 1 nghĩa là trang có trong RAM (S8 P flag, S4 present bit). Là đối ngẫu của khẳng định #12 đã pass, không thêm khẳng định mới. Khớp bước "OS nạp trang rồi chạy lại lệnh" (#13). |
| D2 | `dòng bảng trang` (nhãn trên ô present) | verified | film.js:218. Script nhịp 5 đã mô tả "Dòng bảng trang có ô present = 0" (S4, S8). Chỉ là nhãn thuật ngữ, đúng nghĩa PTE. |
| D3 | `Trang chưa cần dùng → swap` | verified. Script chưa đồng bộ: **minor N1** | film.js:263, VO (vo.json:95), phụ đề SRT:131 đều là "chưa cần dùng", khớp M3 đã áp dụng sau gate. Cột on-screen của script.vi.md nhịp 6 vẫn ghi "Trang ít dùng → swap". Hình đúng, script lệch. |
| D4 | `FIG. 1`–`FIG. 8`, `NOTE n` | verified | film.js: nhãn đánh số hình và thẻ phụ đề (film.js:300-307). Chỉ là số thứ tự, không mang khẳng định, không có số liệu kỹ thuật. |
| Các dòng 1–8, 12–13 | Chữ đã có trong script | verified | Khớp nguyên văn script đã pass (storyboard ghi nguồn theo nhịp). |

Điều kiện từ gate:
- Cờ "ví dụ giả định" ở VO: còn (vo.json có 2 lần). Trên hình: thẻ `Ví dụ giả định` (film.js:88, từ nhịp 1, nhỏ lại ở nhịp 3) và con dấu `VÍ DỤ GIẢ ĐỊNH` một lần. Đạt.
- "thường" cho 4 KiB: hình `x86-64: trang thường là 4 KiB` (film.js:176), VO "thường là 4 KiB". Đạt.
- "mô hình đơn giản hoá": còn ở hình nhịp 3 (2 lần, gồm chú thích "thực tế bảng trang nhiều tầng"). Đạt.
- Không có code trên hình: storyboard ghi rõ; không thấy khối code/`<pre>` trong video/index.html. Không có số liệu tốc độ, không có số trang/khung. Đạt.

Lỗi:
- **N1 (minor, script):** đồng bộ cột on-screen nhịp 6 của `script.vi.md` từ "Trang ít dùng → swap" thành "Trang chưa cần dùng → swap". Chưa sửa vì fact-checker không sửa script.
