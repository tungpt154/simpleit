# Script (vi) — Context Switching có tốn chi phí?

- **ID:** 2026-104-it14-context-switching-co-ton-chi-phi
- **Phiên bản:** v1.1 (2026-12-08, sau fact-check lần 1)
- **Số từ (VO):** khoảng 276 từ/âm tiết viết (tách bằng dấu cách, chưa gồm outro cố định; ước tính tay sau sửa, 269 + 7). Ước lượng: tập ít số, vài từ viết tắt (CPU, TLB, CFS) → khoảng 80–88 s; cần đo lại bằng TTS thật (`render.py --verify 3`) sau fact-check. Cột thời điểm bên dưới là ước lượng.
- **Ý chính:** Mỗi lần CPU đổi luồng, hệ điều hành phải lưu và nạp lại trạng thái; việc đó có chi phí trực tiếp và gián tiếp (cache nguội), nên nhiều luồng hơn không tự động nhanh hơn.
- **Style (Lemo):** `hologram-hud` (theo brief; motion-producer được đổi nếu STYLE.md không hợp, phải ghi lý do).
- **Phạm vi:** luồng cấp hệ điều hành. Không bàn thuật toán lập lịch, goroutine, green thread, async (chuyển ở user space, ngoài nguồn).

## Phương án hook
1. "Máy có 4 lõi, mà bạn cho chạy 40 luồng tính toán. Có nhanh hơn 4 luồng không? Không tự động." (tình huống cụ thể, giả định; nội dung chứng minh ở nhịp 2 đến 7: nhiều luồng hơn lõi thì phải đổi qua lại, mỗi lần đổi có chi phí [S3, S4])
2. "Mỗi lần CPU đổi từ luồng này sang luồng khác, hệ điều hành phải lưu và nạp lại trạng thái. Việc đó không miễn phí." (chứng minh ở nhịp 3 đến 5 [S1, S4])
3. "Bạn đang đọc dở một trang thì bị ngắt, quay lại phải tìm chỗ cũ. CPU cũng có cái giá như vậy khi đổi luồng." (ẩn dụ, phải ghi "ẩn dụ" trên hình; chứng minh ở nhịp 3 và 5)

**Chọn:** #1. Lý do: mở bằng con số cụ thể 4 và 40 ngay 3 giây đầu, câu trả lời "không tự động" khớp đúng ý chính và chỉ được nói định tính (notes: không nêu độ chậm, không "luôn chậm hơn"). Hook không hứa số liệu nào.

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–11s | Máy có 4 lõi, mà bạn cho chạy 40 luồng tính toán. Có nhanh hơn 4 luồng không? Không tự động. Vì mỗi lần CPU đổi luồng đều có chi phí. Đây là ví dụ giả định. | 4 lõi · 40 luồng / Nhanh hơn 4 luồng? / Không tự động / VÍ DỤ GIẢ ĐỊNH (không có số đo thời gian) | Frame đầu hiện trọn: 4 ô lõi CPU ở giữa (x=540), phía dưới 40 chấm luồng xếp hàng chờ, cả hai thấy đủ hai mép. Nhãn "VÍ DỤ GIẢ ĐỊNH" cố định ở góc khung. Dấu hỏi nháy trên 4 lõi | ASSUMPTION (ví dụ) · FACT [S3, S4] |
| 2 | 11–18s | Khi số luồng chạy được nhiều hơn số lõi, CPU phải đổi qua đổi lại giữa các luồng. Mỗi lần đổi gọi là context switch. | Luồng chạy được > số lõi / → đổi qua lại / CONTEXT SWITCH | Chấm luồng lần lượt được "mượn" vào một lõi rồi bị rút ra, chấm khác vào thay. Tên CONTEXT SWITCH hiện ở mũi tên đổi | FACT [S3] (suy luận có cơ sở: S3 hai luồng một CPU phải context switch; S4 nhiều tác vụ hoạt động thực tế) |
| 3 | 18–26s | Lúc đó, hệ điều hành lưu thanh ghi của luồng cũ, trong đó có vị trí lệnh đang chạy dở. Rồi nạp thanh ghi của luồng mới. | LƯU thanh ghi luồng cũ (có PC) / NẠP thanh ghi luồng mới | Hai khối thanh ghi: khối luồng cũ "đóng băng" và cất vào hộp, khối luồng mới nạp vào lõi. Nhãn nhỏ "PC = vị trí lệnh đang chạy" | FACT [S1, S3] |
| 4 | 26–33s | Chi phí đầu tiên là trực tiếp. Đó là công việc của hệ điều hành, nên trong lúc ấy CPU không chạy code của bạn. | CHI PHÍ TRỰC TIẾP / Hệ điều hành đang làm việc / Code của bạn: tạm dừng | Thanh thời gian: đoạn "code của bạn" gián đoạn bởi một khoảng "hệ điều hành" (không có số, không có thang đo). Không ghi đơn vị thời gian | FACT [S1, S4] (vế "không chạy code của bạn" là suy ra hiển nhiên từ S4) |
| 5 | 33–52s | Chi phí thứ hai khó thấy hơn: cache. Cache còn dữ liệu của luồng cũ, nên luồng mới có thể phải nạp lại từ bộ nhớ. Đó là cache miss. Bài đo lmbench nêu: nếu tổng vùng dữ liệu của các tiến trình đang đổi qua lại, gọi là working set, lớn hơn cache, thì mỗi lần chuyển đều kèm cache miss. Nếu vừa cache thì gần như không. | CHI PHÍ GIÁN TIẾP: cache / Cache còn dữ liệu luồng cũ / → cache miss / working set > cache → có cache miss / working set vừa cache → gần như không (lmbench) | Ô cache chứa các khối màu của luồng cũ; luồng mới vào, truy cập trượt, mũi tên chạy xuống ô "bộ nhớ" rồi về. Hai trạng thái so sánh: ô cache đầy vượt mép (có miss) và ô cache còn dư (gần như không). Nguồn nhỏ: lmbench | FACT [S4] |
| 6 | 52–69s | Chuyển giữa các luồng cùng một tiến trình thường nhẹ hơn: chúng dùng chung không gian địa chỉ, nên không cần đổi page table. Còn đổi sang tiến trình khác thì TLB, nơi lưu bản dịch địa chỉ, không còn đúng. Một cách xử lý là xoá TLB, nhưng một số phần cứng giữ lại được. | Cùng tiến trình: chung địa chỉ → không đổi page table / Khác tiến trình: TLB không còn đúng → xoá TLB, hoặc dùng ASID (một số phần cứng) | Hai nhánh: nhánh luồng cùng tiến trình giữ nguyên khối "page table"; nhánh khác tiến trình thay khối page table và ô TLB mờ đi. Dòng nhỏ "ASID" gắn nhãn ở nhánh giữ lại. Không có hệ số "nhẹ hơn bao nhiêu lần" | FACT [S2, S3] |
| 7 | 69–80s | Nên 40 luồng chưa chắc nhanh hơn 4. Chi phí tuỳ phần cứng và khối lượng công việc. Bộ lập lịch CFS của Linux cũng chủ ý tránh đổi quá dày, để khỏi làm hỏng cache. | Chưa chắc nhanh hơn / Chi phí tuỳ: phần cứng · khối lượng công việc / Bộ lập lịch CFS của Linux: tránh over-schedule để khỏi "trash the cache" (tài liệu kernel.org) / (Luồng cấp hệ điều hành; không bàn goroutine, async) | Quay lại 4 lõi và 40 chấm: nhiều chấm hơn nhưng lõi vẫn 4, dấu "không tự động" sáng lên. Dòng nhỏ về Linux kèm nguồn kernel docs. Dòng phạm vi ở chân khung. Sau đó outro cố định tự nối | FACT [S1, S4, S5] (câu cuối "chưa chắc" là suy luận có cơ sở, nói định tính) |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` · `[UNVERIFIED]` (phải xử lý trước fact-check)

Ghi chú hình thức: không có nhãn `OPINION`/`EXPERIENCE` trong tập này. Không có số độ trễ, "% chậm hơn", hay "N lần" ở bất kỳ cột nào. "4 lõi · 40 luồng" là ví dụ giả định, phải hiện nhãn trên hình suốt nhịp 1 và 7.

## Code trên màn hình
Không dùng code trên màn hình. Không có `research/code/` cho tập này.

## Takeaway (1 câu)
Mỗi lần CPU đổi luồng, hệ điều hành phải lưu và nạp lại trạng thái, và cache có thể nguội; nên nhiều luồng hơn số lõi không tự động nhanh hơn.

## Khẳng định cần fact-check

| # | Khẳng định (trong script) | Nguồn | Mức chắc chắn |
|---|---|---|---|
| C1 | Khi số luồng chạy được nhiều hơn số lõi, CPU phải đổi qua đổi lại giữa các luồng (nhịp 2) | S3, S4 | Suy luận có cơ sở (notes: partially). Không nguồn nào nói nguyên câu |
| C2 | Mỗi lần đổi gọi là context switch (nhịp 2) | S3, S4 | Cao |
| C3 | OS lưu thanh ghi của luồng cũ (gồm vị trí lệnh PC) và nạp thanh ghi của luồng mới (nhịp 3) | S1, S3 | Cao (K1) |
| C4 | Chi phí trực tiếp là công việc của OS; lúc đó CPU không chạy code người dùng (nhịp 4) | S1, S4 | Cao (vế sau là suy ra hiển nhiên, K2) |
| C5 | Cache còn dữ liệu luồng cũ; luồng mới có thể phải nạp lại từ bộ nhớ (cache miss) (nhịp 5) | S4 | Cao, định tính (K3). Diễn đạt "có thể", không "luôn" |
| C6 | lmbench: tổng vùng dữ liệu (working set) của các tiến trình đang đổi qua lại lớn hơn cache thì mỗi lần chuyển kèm cache miss (nhịp 5) | S4 | Cao. Đã giới hạn theo nguyên văn "benchmark processes" bằng cụm "của các tiến trình đang đổi qua lại" (sửa sau fact-check lần 1) |
| C7 | Nếu working set vừa cache thì "gần như không" kèm cache miss (nhịp 5) | S4 (suy ngược từ điều kiện "larger than the cache") | Trung bình: S4 chỉ nêu điều kiện lớn hơn; vế ngược là suy ra từ notes "Sắc thái". Nếu fact-checker thấy yếu thì cắt câu "Nếu vừa cache thì gần như không" (chỉ xoá, không thêm) |
| C8 | Thread cùng process dùng chung address space, không cần đổi page table, nên thường nhẹ hơn (nhịp 6) | S3, S2 | Cao cho "không đổi page table" (S3); "thường nhẹ hơn" là diễn giải có hedge, không nêu mức (K4) |
| C9 | Đổi tiến trình: TLB chứa bản dịch chỉ đúng cho tiến trình đang chạy; một cách xử lý là flush TLB; một số phần cứng có ASID để giữ lại (nhịp 6) | S2 | Cao (K3b). VO nói "một cách xử lý" và "một số phần cứng" để tránh "luôn flush" |
| C10 | Chi phí tuỳ phần cứng và khối lượng công việc (nhịp 7) | S1, S4 | Cao ở "phần cứng" (S1) và "khối lượng/working set" (S4). Đã bỏ "hệ điều hành" theo fact-check lần 1 |
| C11 | Bộ lập lịch CFS của Linux chủ ý tránh đổi quá dày để khỏi "trash the cache" (nhịp 7) | S5 | Cao, giới hạn đúng phạm vi nguồn: nguyên văn "do not over-schedule tasks and trash the cache" là mô tả của CFS trong tài liệu kernel.org. Không khẳng định cho kernel/EEVDF nói chung (sửa sau fact-check lần 1) |
| C12 | "40 luồng chưa chắc nhanh hơn 4" (hook, nhịp 7) | S3, S4 | Suy luận có cơ sở, nói định tính và có hedge "chưa chắc"/"không tự động"; ví dụ 4/40 ghi là giả định, không kèm thời gian |

## Ghi chú cho fact-checker
- Rủi ro chính 1 (C1, C12): khẳng định "nhiều luồng hơn số lõi thì tốn thêm" là suy luận từ S3 + S4, không có câu nguyên văn trong nguồn. Đã dùng "chưa chắc", "không tự động" thay "chậm hơn".
- Rủi ro chính 2 (C7): vế "vừa cache thì gần như không" là suy ra; chỉ giữ nếu được chấp nhận.
- Rủi ro 3 (C6): S4 nói về "benchmark processes", script nói chung hơn.
- Rủi ro 4 (C11): S5 là tài liệu kernel bản "latest" (truy cập 2026-12-08); "đổi quá dày" là diễn giải "over-schedule". Đã giới hạn câu ở "Bộ lập lịch CFS của Linux".
- Rủi ro 5 (C10): đã đổi thành "phần cứng và khối lượng công việc".
- Chỗ đơn giản hoá: "lưu thanh ghi, trong đó có vị trí lệnh" = PC và kernel stack pointer [S1], bỏ qua stack pointer cho gọn; "bản dịch địa chỉ" = virtual-to-physical translation [S2]; không đề cập thanh ghi dấu phẩy động, FPU, v.v.
- Đã cố tình KHÔNG dùng: mọi số µs/ms (kể cả "6 µs năm 1996" và "sub-microsecond" của S1), "% chậm hơn", "N lần rẻ hơn", "luôn flush cache", "luôn flush TLB", "nhiều thread luôn chậm", tên thuật toán lập lịch, Windows/macOS, "chuyển luồng khi chờ I/O là có lợi", chi tiết `switch_mm`/PCID của Linux.
- Số 4 lõi, 40 luồng: giả định minh hoạ, không phải đo đạc.

## Thuật ngữ tiếng Anh cho pronunciation.tsv

| Thuật ngữ (VO) | Gợi ý `tts` ban đầu | Ghi chú |
|---|---|---|
| CPU | CPU (thử `C P U` nếu nghe không ổn) | Viết tắt; kiểm bằng en_check.py |
| context switch | context switch | Hai từ; đọc tiếng Anh |
| cache | cache | Đọc "cash"; kiểm tra không đọc "ca-che" |
| cache miss | cache miss | |
| lmbench | lmbench (thử `L M bench`, `L M bench` nếu FAIL) | Tên riêng, dễ sai; đưa lên đầu danh sách nghe |
| working set | working set | |
| page table | page table | |
| TLB | TLB (thử `T L B`) | Viết tắt, đọc theo chữ cái |
| CFS | C F S | Viết tắt, đọc theo chữ cái; kiểm bằng en_check.py |
| Linux | Linux | Đọc "Linux" tiếng Anh |
| code | code | |
| 4, 40 | bốn, bốn mươi | Số trong VO viết chữ số; `pronunciation.tsv` chuyển thành chữ |

Trên hình có thêm `PC`, `ASID` (chỉ chữ trên màn hình, không đọc trong VO).

## Thay đổi sau fact-check lần 1
Chỉ sửa theo `fact-check.md`, không thêm khẳng định mới. Gate giữ nguyên, chờ fact-checker kiểm lại.
- **C11 (major), nhịp 7:** VO "Kernel Linux cũng chủ ý tránh đổi luồng quá dày..." thành "Bộ lập lịch CFS của Linux cũng chủ ý tránh đổi quá dày, để khỏi làm hỏng cache." Hình: "Bộ lập lịch CFS của Linux: tránh over-schedule để khỏi "trash the cache" (tài liệu kernel.org)". Bảng khẳng định C11 cập nhật.
- **C6 (minor), nhịp 5:** VO "tổng vùng dữ liệu đang dùng" thành "tổng vùng dữ liệu của các tiến trình đang đổi qua lại". Bảng C6 cập nhật.
- **C10 (minor), nhịp 7:** bỏ "hệ điều hành"; VO và hình thành "tuỳ phần cứng và khối lượng công việc". Bảng C10 và rủi ro 5 cập nhật.
- Phụ: thêm CFS vào bảng thuật ngữ pronunciation, bỏ dòng "Kernel" (không còn trong VO); cập nhật số từ ước tính (cần đo lại bằng TTS).
