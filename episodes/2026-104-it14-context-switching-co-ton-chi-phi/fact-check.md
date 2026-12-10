# Fact-check — 2026-104-it14-context-switching-co-ton-chi-phi

- **Script đã kiểm:** script.vi.md (v1.0, 2026-12-08)
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-12-08
- **Kết quả:** failed (1 major, có cách sửa ngắn; sửa xong kiểm lại C11 là pass)

Cách làm: tự tải lại S1–S5 (PDF OSTEP ch.6/19/26, paper lmbench, trang kernel.org CFS), trích văn bản và đối chiếu từng câu. Không có code trên màn hình nên không có phần chạy code.

## Khẳng định

| # | Khẳng định | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| C1 | Khi số luồng chạy được > số lõi, CPU phải đổi qua đổi lại giữa các luồng | VO+hình nhịp 2 | FACT (suy luận) | S3, S4 | partially: S3 nói 2 luồng/1 CPU thì "a context switch must take place"; S4 nói thường có hơn 2 tiến trình hoạt động. Không nguồn nào nói nguyên câu; suy luận đúng về mặt kỹ thuật | minor | Nhãn script đã ghi "suy luận có cơ sở". Giữ; nếu muốn chặt hơn, đổi "phải" thành "thường phải" hoặc chỉ ghi nguồn S3 cho phần "đổi luồng trên cùng CPU" |
| C2 | Mỗi lần đổi gọi là context switch | VO nhịp 2 | FACT | S3, S4 | verified (S3 "a context switch must take place"; S4 định nghĩa "save the state of one process and restore the state of another") | — | — |
| C3 | OS lưu thanh ghi luồng cũ (gồm PC), nạp thanh ghi luồng mới | VO nhịp 3 | FACT | S1, S3 | verified. S1: "save the general purpose registers, PC, and the kernel stack pointer ... restore said registers, PC"; S3: "register state of T1 must be saved and the register state of T2 restored". Bỏ qua kernel stack pointer là đơn giản hoá chấp nhận được | — | — |
| C4 | Chi phí trực tiếp là công việc của OS; lúc đó CPU không chạy code của bạn | VO+hình nhịp 4 | FACT (suy ra hiển nhiên) | S1, S4 | verified (vế sau là suy ra từ việc OS đang chạy mã lưu/nạp) | — | — |
| C5 | Cache còn dữ liệu luồng cũ; luồng mới có thể phải nạp lại từ bộ nhớ (cache miss) | VO nhịp 5 | FACT | S4 | partially: S4 chỉ nói "cost of each context switch will include cache misses" khi vượt cache và "hot caches" khi đo một process; cơ chế "cache còn dữ liệu luồng cũ" là giải thích chuẩn nhưng S4 không viết nguyên văn | minor | Giữ, đã dùng "có thể" (đúng). Không thêm "luôn" |
| C6 | lmbench: tổng working set lớn hơn cache thì mỗi lần chuyển kèm cache miss | VO+hình nhịp 5 | FACT | S4 | partially. Nguyên văn: "If the total size of all of the benchmark processes is larger than the cache size, the cost of each context switch will include cache misses"; "working set (cache footprint)" xuất hiện ở câu kề bên. VO "tổng vùng dữ liệu đang dùng" hơi rộng hơn "tổng kích thước các tiến trình đo" | minor | Sửa VO: "Bài đo lmbench nêu: nếu tổng vùng dữ liệu của các tiến trình đang đổi qua lại, gọi là working set, lớn hơn cache, thì mỗi lần chuyển đều kèm cache miss." (thêm "của các tiến trình đang đổi qua lại") |
| C7 | Nếu vừa cache thì gần như không (kèm cache miss) | VO+hình nhịp 5 | FACT | S4 | verified. Khác với ghi chú của researcher (suy ngược), S4 có nói trực tiếp: "The context switch time does not include anything other than the context switch, provided that all the benchmark processes fit in the cache." Không cần xoá | — | Giữ. Tuỳ chọn: "thì phần chi phí cache miss này không đáng kể" cho sát nguyên văn hơn "gần như không"; cũng nên giữ nhãn "(lmbench)" trên hình |
| C8 | Thread cùng process dùng chung address space, không đổi page table, nên thường nhẹ hơn | VO+hình nhịp 6 | FACT | S3, S2 | partially: "không đổi page table" verified (S3 "no need to switch which page table"). "thường nhẹ hơn" là diễn giải có hedge, không có nguồn định lượng; hợp lý vì tránh được việc xử lý TLB (S2) | minor | Giữ vì có hedge "thường" và không có hệ số. Không thêm "nhanh hơn N lần" |
| C9 | Đổi tiến trình: TLB chỉ đúng cho tiến trình đang chạy; cách xử lý là xoá TLB; một số phần cứng giữ lại bằng ASID | VO+hình nhịp 6 | FACT | S2 | verified. S2: "only valid for the currently running process", "One approach is to simply flush the TLB", "some hardware systems provide an address space identifier (ASID)". VO dùng "một cách", "một số phần cứng", không nói "luôn flush" | — | — |
| C10 | Chi phí tuỳ phần cứng, hệ điều hành, khối lượng công việc | VO+hình nhịp 7 | FACT | S1, S4 | partially: "phần cứng" (S1: tốc độ theo thời gian, memory bandwidth), "khối lượng/working set" (S4) đều có. "hệ điều hành" chỉ gián tiếp (S1 nêu Linux 1.3.37 vs hệ thống hiện đại; lmbench đo nhiều OS nhưng không nói thành yếu tố) | minor | Đổi thành "tuỳ phần cứng và khối lượng công việc" (cả VO lẫn hình), hoặc giữ nếu chấp nhận suy luận |
| C11 | Kernel Linux cũng chủ ý tránh đổi luồng quá dày để khỏi làm hỏng cache; hình: "Linux tránh đổi quá dày để khỏi trash the cache" | VO+hình nhịp 7 | FACT | S5 | partially. Trích dẫn có thật trong trang kernel.org: "a small amount of granularity distance relative to the leftmost task so that we do not over-schedule tasks and trash the cache". Nhưng đó là mô tả của bộ lập lịch CFS; chính trang đó ghi "Nowadays, CFS is making room for EEVDF" (kernel mới dùng EEVDF). Câu thì hiện tại nói về "kernel Linux" chung là rộng hơn nguồn, và nguồn không chứng minh EEVDF cũng làm vậy | **major** | Giới hạn theo nguồn, ví dụ VO: "Bộ lập lịch CFS của Linux cũng chủ ý tránh đổi quá dày, để khỏi làm hỏng cache." Hình: "Bộ lập lịch CFS của Linux: tránh over-schedule để khỏi trash the cache (tài liệu kernel.org)". Hoặc cắt hẳn câu này (không ảnh hưởng ý chính) |
| C12 | 40 luồng chưa chắc nhanh hơn 4 (4 lõi, 40 luồng tính toán) | hook + nhịp 1, 7 | ASSUMPTION + suy luận | S3, S4 | partially (suy luận có cơ sở). Hedge đúng ("không tự động", "chưa chắc"), không nêu số đo; ví dụ ghi rõ giả định ở VO ("Đây là ví dụ giả định") và nhãn "VÍ DỤ GIẢ ĐỊNH" trên hình | minor | Chấp nhận. Giữ nhãn giả định cố định ở nhịp 1 và 7. Không được nói "chậm hơn" |

## Kiểm tra bổ sung
- **Đơn giản hoá không thành sai:** lưu "thanh ghi, trong đó có vị trí lệnh" (bỏ kernel stack pointer): ổn. "TLB, nơi lưu bản dịch địa chỉ": đúng với S2. Không bàn FPU/PCID: ổn.
- **Số liệu:** không có µs/ms, %, hoặc "N lần" ở VO/hình (đã kiểm văn bản script). "4" và "40" là giả định có nhãn. Không có rủi ro số liệu thiếu nguồn.
- **OPINION/EXPERIENCE:** không có; không cần nhãn.
- **Phạm vi:** dòng "luồng cấp hệ điều hành, không bàn goroutine/async" đúng và cần giữ.

## Code
- Không có code trên màn hình; `research/code/` rỗng đúng như script ghi.

## Hook & tiêu đề
- Được nội dung chứng minh: có. "Không tự động" được hỗ trợ bởi nhịp 2-7 (đổi luồng có chi phí trực tiếp và gián tiếp). Tiêu đề "Context Switching có tốn chi phí?" trả lời được ("có", định tính). Không hứa số liệu.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII
- [x] Checklist ẩn danh: không áp dụng (không có EXPERIENCE)
- [x] Checklist bảo mật: không áp dụng (không phải nội dung SEC)

## Tổng kết
- Blocker: 0 · Major: 1 (C11) · Minor: 6 (C1, C5, C6, C8, C10, C12; C7 đã verified, không phải lỗi)

Kết quả gate: **failed** cho đến khi C11 được sửa. Scriptwriter sửa C11 (ưu tiên) và nên sửa C6, C10; gửi lại để kiểm tra nhanh.

---

## Lần kiểm 2 (2026-12-08, script v1.1)

Cách làm: đọc lại script v1.1 và mục "Thay đổi sau fact-check lần 1", tải lại trang kernel.org CFS (S5) để đối chiếu nguyên văn. Không sửa script.

| # | Nội dung đã sửa | Verdict | Ghi chú |
|---|---|---|---|
| C11 | Nhịp 7: "Bộ lập lịch CFS của Linux cũng chủ ý tránh đổi quá dày, để khỏi làm hỏng cache"; hình nêu "CFS", "over-schedule", "trash the cache", "(tài liệu kernel.org)" | verified, major đã giải quyết | Nguồn: "a small amount of 'granularity' distance relative to the leftmost task so that we do not over-schedule tasks and trash the cache" (đoạn mô tả khi nào preempt). "Chủ ý tránh đổi quá dày" là diễn giải trung thực của "granularity ... so that we do not over-schedule". Câu đã giới hạn ở CFS, không khẳng định cho kernel/EEVDF nói chung; chữ trên hình cũng nêu CFS và nguồn nên người xem không hiểu thành toàn bộ Linux hiện nay. Trang vẫn ghi CFS đang nhường chỗ cho EEVDF; câu thì hiện tại vẫn đúng với tài liệu CFS, chấp nhận. |
| C6 | Nhịp 5: "tổng vùng dữ liệu của các tiến trình đang đổi qua lại" | verified, minor đã giải quyết | Sát nguyên văn lmbench "total size of all of the benchmark processes is larger than the cache size". |
| C10 | Nhịp 7: "tuỳ phần cứng và khối lượng công việc" | verified, minor đã giải quyết | Có cơ sở S1 (phần cứng) và S4 (working set). |

- Khẳng định mới sai: không phát hiện. Không có số liệu, % hay "N lần" mới. Bảng thuật ngữ có CFS (đọc theo chữ cái), hợp lệ.
- Lưu ý không chặn gate (cho QA/storyboard): số từ và thời lượng chỉ là ước tính, cần đo lại bằng TTS; phải hiện chữ "CFS" và nguồn trên hình nhịp 7, và giữ nhãn "VÍ DỤ GIẢ ĐỊNH" ở nhịp 1 và 7. Các minor còn lại (C1, C5, C8, C12) đã được chấp nhận ở lần 1.

Tổng kết lần 2: Blocker 0 · Major 0. Kết quả gate: **passed**.

## Thay đổi sau gate
- 2026-12-08, bước giọng đọc: tổng hợp TTS (Hải Đăng, kèm outro) đo được lời đọc kết thúc 69,06 s, tổng 71,9 s, trong mục tiêu (≤ 82 s / ≤ 88 s). **Không cắt cụm nào**, VO giữ nguyên script v1.1 (cột VO không đổi; chỉ chuyển số và thuật ngữ sang cột tts trong `pronunciation.tsv`: "lmbench" đọc "el em bench", "CFS" đọc "C F S", "trash the cache" không nằm trong VO nên không dùng).

---

## Delta fact-check chữ trên hình (2026-12-08)

Cách làm: đọc `storyboard.md` (bảng "Chữ trên màn hình"), đối chiếu `video/film.js` (chuỗi chữ thật), trích frame từ `exports/it14-context-switching-co-ton-chi-phi.vi.mp4` tại t = 4, 12, 19, 25, 35, 42, 50, 62, 66 s, và đối chiếu script v1.1 / nguồn S1–S5 đã pass. ffprobe: 1080×1920, 30 fps (khớp ghi chú producer). Không sửa script/storyboard/video.

| Dòng chữ trên hình | Verdict | Bằng chứng |
|---|---|---|
| Tiêu đề tập "Context Switching có tốn chi phí?" (mọi nhịp 1–7) | verified | Trùng `title` trong `status.yaml`. Là tên tập dạng câu hỏi, không phải khẳng định; được nội dung (nhịp 2–7) trả lời định tính "không tự động / chưa chắc". Không clickbait. Căn giữa x=540 thấy ở các frame. |
| Nhãn "luồng cũ" / "luồng mới" (nhịp 3) | verified | Cùng thuật ngữ với VO/On-screen nhịp 3 ("luồng cũ", "luồng mới"); chỉ gắn nhãn cho hai khối thanh ghi, không thêm khẳng định. |
| Nhãn "code" / "hệ điều hành" / "code" dưới thanh thời gian (nhịp 4) | verified | Khớp "Hệ điều hành đang làm việc / Code của bạn: tạm dừng" (C4, S1, S4). Thanh không số, không thang, không đơn vị (kiểm trên frame t=25). |
| Nhãn "cache" / "bộ nhớ" / "working set" (nhịp 5) | verified | Có trong VO và On-screen nhịp 5 (C5–C7, S4). |
| Nhãn "luồng mới" (nhịp 5) | verified | Thuật ngữ đã dùng ở nhịp 3; chỉ chỉ luồng tra cache, đúng ý C5. |
| Nhịp 7: "CFS", "over-schedule", "trash the cache", "(tài liệu kernel.org)" | verified, điều kiện gate giữ | Frame t=66: dòng đúng chữ "Bộ lập lịch CFS của Linux: tránh over-schedule để khỏi "trash the cache" (tài liệu kernel.org)", trùng script; nguyên văn S5 như lần kiểm 2. Giới hạn ở CFS, không khẳng định cho Linux nói chung. |
| Nhãn "VÍ DỤ GIẢ ĐỊNH (không có số đo thời gian)" ở nhịp 1 và 7 | verified, điều kiện gate giữ | `film.js`: `ASSUME(-1)` ở nhịp 1 (hiện từ đầu), `ASSUME(idx(7)-.1)` ở nhịp 7; thấy trên frame t=4, 62, 66. |
| Không µs/ms/bội số/% | verified | `grep` chuỗi chữ trong `film.js` và 9 frame: chỉ có số 4 và 40 (ví dụ giả định, luôn đi kèm nhãn). Không số telemetry. |
| "ASID" (nhịp 6) | verified | Chỉ là nhãn chữ trên hình bên TLB, kèm "(một số phần cứng)"; VO không nói "luôn flush" (C9, S2). Có trong On-screen của script. |
| Dòng phạm vi "(Luồng cấp hệ điều hành; không bàn goroutine, async)" | verified | Trùng script; frame t=66. |
| Outro "Follow kênh…", "Giọng đọc tạo bằng TTS (AI)" | verified | Chữ cố định theo quy ước. |
| Cảnh 3 (hàng thanh ghi) và cảnh 5 (lưới ô cache) là sơ đồ minh hoạ | minor (m1) | Không có chữ "minh hoạ" trên hình (`film.js`, frame t=19, 35, 42) và storyboard cũng không ghi. Hình không nêu con số nào (không đếm hàng/ô), nên không tạo khẳng định sai; tuy nhiên số hàng thanh ghi, số ô cache, kích thước tương đối khác nhau giữa hai ô không đại diện CPU thật. |

Khẳng định mới: không có. Số liệu mới: không có. Hedge và cờ giả định còn nguyên. Điều kiện gate (CFS, over-schedule, trash the cache, kernel.org; nhãn giả định nhịp 1 và 7; không µs/ms/bội số; ASID chỉ trên hình) đều được giữ.

Đề xuất sửa cho m1 (không chặn gate): thêm một dòng ghi chú trong `storyboard.md` ("Cảnh 3 và 5 là sơ đồ minh hoạ, số hàng/ô không đại diện CPU thật; không có số trên hình"). Tuỳ chọn thêm nhãn nhỏ "SƠ ĐỒ MINH HOẠ" trên hình ở nhịp 3 và 5 nếu muốn người xem không đọc số ô như thật.

Kết quả delta: Blocker 0 · Major 0 · Minor 1 (m1). `gates.fact_check` giữ **passed**.

---

## Delta fact-check lần 2 (sau QA, 2026-12-08)

Phạm vi: nhãn mới "SƠ ĐỒ MINH HOẠ" (nhịp 3 và 5), ghi chú storyboard cảnh 3 và 5, sửa dấu phụ đề cue 6 và 20. Lời đọc không đổi. Đã đọc `storyboard.md` (bảng chữ trên màn hình, dòng 17 và ghi chú dòng 30), `video/film.js` (hàm `MINHHOA`, gọi ở cảnh 3 và 5), `captions/subtitles_vi.srt`, `assets/audio/vo.vi/vo.json`. Không sửa gì.

| Mục | Verdict | Bằng chứng |
|---|---|---|
| Nhãn "SƠ ĐỒ MINH HOẠ" | verified | `film.js`: chuỗi đúng "SƠ ĐỒ MINH HOẠ", 32 px, căn x=CX (540), dưới khung tiêu đề; `MINHHOA()` chỉ gọi ở cảnh 3 (idx 3) và cảnh 5 (idx 5). Không có số, đơn vị hay thuật ngữ mới; là nhãn phủ định (nói hình không phải số đo thật), không mang khẳng định kỹ thuật. |
| Đóng minor m1 (lần 1) | closed | Ghi chú storyboard dòng 30: cảnh 3 (hàng thanh ghi) và cảnh 5 (lưới ô cache) là sơ đồ, số hàng/ô và kích thước tương đối không đại diện CPU thật, hình không nêu con số. Dòng 17 ghi nhãn kèm lý do. Đúng đề xuất lần 1. |
| Phụ đề cue 6 | verified | "CPU phải đổi qua đổi lại giữa các luồng." khớp beat 2 trong `vo.json` (kết thúc bằng dấu chấm, tiếp "Mỗi lần đổi gọi là context switch."). |
| Phụ đề cue 20 | verified | "thì mỗi lần chuyển đều kèm cache miss." khớp beat 5 trong `vo.json` (câu kết thúc bằng dấu chấm, tiếp "Nếu vừa cache thì gần như không."). Câu cache/working set giữ nguyên nghĩa đã verified ở C5, C6. |
| Khẳng định mới | none | Lời đọc, số liệu, nguồn không đổi. Hedge và cờ giả định (nhịp 1 và 7) còn nguyên. |

Lưu ý nhỏ (không chặn): nhãn dùng màu cờ "assume" cùng nhóm với nhãn giả định; hợp lý về ngữ nghĩa, không ảnh hưởng độ chính xác. Chưa xem lại frame render sau khi thêm nhãn; việc kiểm bố cục và căn giữa thuộc QA.

Kết quả delta: Blocker 0 · Major 0 · Minor 0 (m1 đã đóng). `gates.fact_check` giữ **passed**.
