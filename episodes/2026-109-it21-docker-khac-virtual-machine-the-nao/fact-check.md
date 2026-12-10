# Fact-check — 2026-109-it21-docker-khac-virtual-machine-the-nao

- **Script đã kiểm:** script.vi.md (v1.0)
- **Người/agent kiểm:** fact-checker
- **Ngày:** 2026-12-08
- **Kết quả:** passed (0 blocker, 0 major, 4 minor)

## Nguồn đã tự mở lại trang gốc (WebFetch, 2026-12-08)
Mở được: S1 (docker-overview), S2 (what-is-a-container), S3 (what-is-an-image), S4 (storage drivers), S6 (man7 namespaces(7)), S7 (man7 cgroups(7), chỉ câu mở đầu), S10 (OCI spec.md), S11 (Docker Engine security), S12 (Microsoft Learn isolation modes, bản đầy đủ), S15 (Microsoft Learn Hyper-V overview, bản đầy đủ), S16 (Docker Desktop VMM).
Không mở lại (chỉ hỗ trợ phụ, dựa trích dẫn researcher): S5, S8, S9, S13, S14. Công cụ fetch vẫn có tóm tắt cho trang Docker; các câu dưới đây là nguyên văn công cụ trả về, nhất quán giữa S1 và S2.

Điểm trọng yếu đã xác nhận:
- S1 và S2 đều có: "Every VM boots its own complete operating system, including its own kernel, the core of the operating system that talks to the hardware." (C3 verified).
- S1 và S2 đều có: "There is no operating system to boot, which is why a container starts in about a second..." Cụm "không boot hệ điều hành riêng" khớp (C6 verified). Không dùng phần "about a second" trong script: đúng.
- S1/S2: "On macOS and Windows, Docker Desktop runs your Linux containers inside a small Linux VM ... because Linux containers need a Linux kernel to share." Nghĩa là "Mac hay Windows" có câu trực tiếp trong S1/S2, không chỉ chung chung.
- S2: "containers that share a kernel are separated by that kernel, while VMs are separated by the hardware boundary the hypervisor creates." (nhịp 8). Cũng có "In practice, you'll often use both" (nhịp 9).

## Khẳng định

| # | Khẳng định | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| C0 | Hook: tình huống hai phần mềm, hai VM hay hai container, nhãn "Ví dụ giả định" | nhịp 1 | ASSUMPTION | — | verified (có nhãn trong VO và trên hình) | — | Giữ. "Khác biệt nằm ở kernel" là cách nhấn mạnh, nội dung chứng minh ở nhịp 2-3, 8; xem minor #4 |
| C1 | VM giống một máy tính giả lập | nhịp 2 | FACT | S2 "pretending to be a whole computer" | verified | minor (#1) | "giả lập" dễ gợi emulation; xem đề xuất #1 |
| C2 | Hypervisor cung cấp phần cứng ảo | nhịp 2 | FACT | S15 "provides hardware virtualization capabilities that enable ... run virtual machines"; S2 "hardware boundary the hypervisor creates" | verified (bám đủ) | — | Giữ. Không trình bày như định nghĩa chuẩn: đúng |
| C3 | Mỗi VM có guest OS riêng và kernel riêng | nhịp 2 | FACT | S1, S2 nguyên văn "its own complete operating system, including its own kernel" | verified | — | |
| C4 | Container là process bình thường, chạy cô lập | nhịp 3 | FACT | S2 "an ordinary process ... that runs in isolation" | verified | — | |
| C5 | Container Linux thông thường dùng chung kernel của host | nhịp 3 | FACT | S1, S2; ngoại lệ S12 | verified, hedge "Linux thông thường" đúng phạm vi | — | Giữ hedge cả trên VO lẫn chữ hình |
| C6 | Không boot hệ điều hành riêng | nhịp 3 | FACT | S1, S2 "There is no operating system to boot" | verified | — | KHÔNG cần cắt cụm này |
| C7 | Namespace cho mỗi nhóm process một góc nhìn riêng (PID, mạng, mount) | nhịp 4 | FACT | S6 (bảng: PID, Network, Mount) | verified | — | Không gán cho docs Docker: đúng |
| C8 | Cgroups giới hạn tài nguyên nhóm được dùng | nhịp 4 | FACT | S7 "usage of various types of resources can then be limited and monitored" | verified | — | |
| C8b | "kernel tạo sự cô lập bằng hai thứ" | nhịp 4 | FACT | S6, S7, S11 | partially | minor (#2) | Xem đề xuất #2 |
| C9 | Docker là một công cụ; container là khái niệm rộng hơn; có chuẩn OCI | nhịp 5 | FACT + diễn giải | S10 (OCI: "standards on Operating System process and application containers", nền tảng linux/windows/vm...; trang không nhắc Docker) | partially | minor (#3) | Phần OCI verified. "Docker chỉ là một công cụ" là diễn giải, không có trong S10; nhãn [S10] chưa đủ cho vế này. Xem đề xuất #3 |
| C10 | Image gồm layer chỉ đọc, không chứa kernel | nhịp 6 | FACT | S3 (immutable), S4, S1 "an image holds operating system files but no kernel" | verified | — | S4 "Each layer except the very last one is read-only": đúng ngữ cảnh "layer của image chỉ đọc" |
| C11 | Container thêm lớp ghi mỏng; xoá container thì lớp ghi mất, image vẫn nguyên | nhịp 6 | FACT | S3 "one thin writable layer", S4 "When the container is deleted, the writable layer is also deleted" | verified | — | Không nói gì về volume: đúng |
| C12 | Container Linux cần kernel Linux để chia sẻ | nhịp 7 | FACT | S1, S2 | verified | — | |
| C13 | Trên Mac hay Windows, Docker Desktop chạy container Linux trong VM Linux | nhịp 7 | FACT | S1, S2 nguyên văn "On macOS and Windows, Docker Desktop runs your Linux containers inside a small Linux VM" | verified | minor (#5 sources) | S16 không có câu chạy container trong VM cho Mac (chỉ "power the Linux VM that runs containers" và WSL 2). Nên bỏ S16 khỏi nhãn nhịp 7 hoặc ghi "S16 phụ" |
| C14 | Vì dùng chung kernel, ranh giới cô lập phụ thuộc kernel đó | nhịp 8 | FACT | S2 "separated by that kernel"; S11 | verified | — | Không có so sánh tuyệt đối trong VO: đúng. (S1/S2 còn nói isolation của VM "stronger", nhưng script không dùng; không bắt buộc thêm) |
| C15 | Windows có Hyper-V isolation: mỗi container trong một VM với kernel riêng | nhịp 8 | FACT | S12 "each container runs inside of a highly optimized virtual machine and effectively gets its own kernel" | verified | — | S12 dùng "effectively"; chấp nhận. Hình "process isolation (chung kernel)" khớp S12 |
| C16 | Container và VM có thể kết hợp | nhịp 9 | FACT | S2 "In practice, you'll often use both"; S12; S1 | verified | — | |
| C17 | Takeaway: container dùng chung kernel, VM mang kernel riêng | nhịp 9 | FACT | S1, S2 | verified | — | Hedge "Linux thông thường" có ở takeaway tài liệu; trên hình nhịp 9 nên giữ ngầm hiểu hoặc ghi nhỏ |

## Mục kiểm đặc biệt
- Không có số khởi động / dung lượng / hiệu năng; không "nhẹ hơn", không "container yếu hơn VM", không "VM an toàn hơn": đạt. Chữ "hai" trong hook là số lượng của ví dụ giả định, không phải số liệu.
- Ví dụ giả định có ghi "giả định" trong VO, chữ hình, và nhãn nhịp 1: đạt.
- Số layer minh hoạ ghi "minh hoạ" (nhịp 6): đạt. Bắt buộc giữ nhãn khi dựng.
- Không có OPINION/EXPERIENCE nên không cần ẩn danh. Không có code, không có PII, không phải nội dung SEC (nhịp 8 chỉ nêu ranh giới, không exploit).
- Code: không có nên không chạy lại; `research/code/` rỗng đúng với script ("Code trên màn hình: Không có").

## Minor và đề xuất (không chặn gate)
1. Nhịp 2 "máy tính giả lập": S2 là "pretending to be a whole computer". Đề xuất "Virtual machine giống một máy tính ảo, giả làm cả một máy tính" hoặc giữ nhưng không vẽ như emulator. Chấp nhận giữ nguyên.
2. Nhịp 4 "kernel tạo sự cô lập bằng hai thứ": namespace và cgroups là hai cơ chế chính, nhưng cgroups giới hạn tài nguyên chứ không cô lập dữ liệu (S11), và container Linux còn dùng cơ chế khác (OCI config-linux có cả các cơ chế khác ngoài hai thứ này, chưa mở lại S9). Đề xuất: "Trên Linux, kernel cung cấp hai cơ chế chính. Namespace cho mỗi nhóm process một góc nhìn riêng. Cgroups thì giới hạn tài nguyên nhóm đó được dùng." Và chữ hình giữ "thấy gì / dùng được bao nhiêu".
3. Nhịp 5 "Docker chỉ là một công cụ": diễn giải, S10 không nhắc Docker. Đề xuất sửa nhãn thành `FACT [S10] + diễn giải` và/hoặc câu: "Docker là một công cụ làm việc với container. Container là khái niệm rộng hơn, có cả chuẩn OCI." Hình "Docker = một công cụ" giữ được, nhưng không dùng chữ "chỉ" mang sắc thái hạ thấp.
4. Hook/hình "khác biệt: kernel": đúng là điểm chính, nhưng S2 còn nêu hệ quả cô lập. Đề xuất giữ; nếu muốn chặt hơn: "Một khác biệt cốt lõi nằm ở kernel."
5. sources.md: S16 gắn vào C13 và C16 nên ghi là nguồn phụ (S1/S2 là nguồn trực tiếp cho Mac và Windows); script nhịp 7 và 9 có thể rút nhãn S16 để không tạo ấn tượng S16 nói thẳng.
6. Ghi chú không phải fact: bảng thời điểm kết thúc 90s, trong khi header ước lượng 75-82 s; header đã yêu cầu đo lại bằng TTS. Nếu cắt, theo thứ tự đã định (nhịp 5, nửa sau nhịp 8, nhịp 4): cắt nhịp 5 là không ảnh hưởng độ chính xác; nếu cắt nửa sau nhịp 8 thì phải giữ hedge "container Linux thông thường" ở nhịp 3 vì ngoại lệ Hyper-V chỉ còn ở đó.

## Hook & tiêu đề
Tiêu đề "Docker khác Virtual Machine thế nào?" và hook #1 được nội dung chứng minh (nhịp 2-3, 8). Không clickbait. Hook không khẳng định chung kernel tuyệt đối.

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 5 (#1-#5, cộng ghi chú #6)
- `gates.fact_check: passed`. Scriptwriter nên cân nhắc #2, #3, #5 trước khi storyboard; không bắt buộc.

## Thay đổi sau gate (2026-12-08)
Chỉ áp dụng các đề xuất minor của fact-checker; không thêm ý mới; verdict và `gates.fact_check: passed` không đổi.

| Vị trí | Cũ | Mới (câu do fact-checker đề xuất) |
|---|---|---|
| Hook / nhịp 1 | "Khác biệt nằm ở kernel." | "Một khác biệt cốt lõi nằm ở kernel." (#4) |
| Nhịp 2 | "một máy tính giả lập" | "một máy tính ảo, giả làm cả một máy tính" (#1) |
| Nhịp 4 | "kernel tạo sự cô lập bằng hai thứ" | "Trên Linux, kernel cung cấp hai cơ chế chính." (#2) |
| Nhịp 5 | "Docker chỉ là một công cụ." nhãn `FACT [S10]` | "Docker là một công cụ làm việc với container." nhãn `FACT [S10] + diễn giải` (#3) |
| Nhịp 7 | nhãn `[S1, S2, S16]` | `[S1, S2]` (S16 chỉ là nguồn phụ) (#5) |
| Nhịp 9 | nhãn `[S1, S12, S16]` | `[S1, S12, S2]` (S16 chỉ là nguồn phụ) (#5) |
| Cột thời điểm | ước lượng đến 90 s | khớp TTS đo: VO kết thúc ~74.8 s (#6) |

Cắt: không cắt gì (VO 74.8 s ≤ 82 s; tổng 78.1 s ≤ 88 s).

## Delta fact-check chữ trên hình (sau dựng)
Phạm vi: bảng "Chữ trên màn hình" của `storyboard.md` (kiểm trên văn bản bảng, đối chiếu S1, S2, S3, S4, S6, S7, S10, S11, S12 đã mở ở lượt kiểm trước; không xem lại frame render). Kết quả: 0 lỗi cần đổi hình; gate giữ `passed`.

| Trang | Nhãn | Verdict | Ghi chú / đề xuất |
|---|---|---|---|
| Cờ 1–3 | Ví dụ giả định | verified | Khớp VO nhịp 1 và nhãn ASSUMPTION |
| 1 | VIRTUAL MACHINE hay CONTAINER? · khác biệt: kernel | verified | Khớp On-screen script; "kernel" đã hedge "một khác biệt cốt lõi" ở VO |
| 1 | máy chủ · phần mềm · hypervisor · kernel · virtual machine · container | verified | Đều là từ trong lời nhịp 1–2 |
| 1 | Hình VM rút gọn (phần mềm + kernel, không vẽ guest OS) | partial, chấp nhận | Không có chữ sai: kernel riêng của VM đúng (S1/S2). Chỉ thiếu tầng guest OS, được vẽ đủ ở trang 2. Không cần đổi. Nếu muốn chặt: không gắn chữ "OS" ở hook, đúng như hiện tại |
| 2 | VIRTUAL MACHINE · máy chủ · hypervisor · phần cứng ảo · guest OS · kernel riêng | verified | S15, S2, S1 "its own complete operating system, including its own kernel" |
| 3 | CONTAINER = process chạy cô lập · process · container | verified | S2 "ordinary process ... runs in isolation" |
| 3 | kernel của host · container Linux thông thường · không boot OS riêng | verified | Hedge hiện đúng chỗ; S1/S2 "no operating system to boot". Không có số khởi động |
| 3 | OS riêng (khối đứt nét bị cắt) | verified | Rút gọn đúng nghĩa từ "không boot OS riêng" (hình diễn đạt "container không có OS riêng") |
| 3 | máy chủ | verified | Tên gọi cho host, nhất quán toàn video |
| 4 | kernel · NAMESPACE → thấy gì · CGROUPS → dùng được bao nhiêu | verified | S6/S7; hình không số, không nêu PID/mạng/mount cụ thể nên không thêm khẳng định |
| 5 | Docker · một công cụ · container · khái niệm rộng · chuẩn OCI | verified (diễn giải đã gắn nhãn) | S10 cho OCI; "một công cụ" là diễn giải đã ghi trong script. Không dùng chữ "chỉ" |
| 6 | IMAGE · layer chỉ đọc (minh hoạ) · lớp ghi mỏng của container · xoá container → lớp ghi mất | verified | S3, S4. Nhãn "(minh hoạ)" có; không số layer thật |
| 6 | kernel (khối đứt nét = "không chứa kernel") | verified | S1 "an image holds operating system files but no kernel" |
| 7 | Container Linux cần kernel Linux · kernel Linux · container Linux · virtual machine Linux · Docker Desktop · Mac hay Windows | verified | S1/S2 nguyên văn "On macOS and Windows, Docker Desktop runs your Linux containers inside a small Linux VM" |
| 8 | ranh giới phụ thuộc kernel dùng chung | verified | S2 "separated by that kernel", S11 |
| 8 | Hyper-V isolation · Windows · kernel | verified | S12 "effectively gets its own kernel" |
| 8 | process isolation (không có trong lời) | verified, ngữ cảnh đúng | Là tên chế độ Windows của S12 ("Process isolation": container dùng chung kernel với host), nằm cạnh "Windows" và đối trọng "Hyper-V isolation". Không gợi ý "container luôn chung kernel" (đứng cạnh chế độ kernel riêng) và không gợi ý "yếu hơn VM" (không có chữ so sánh, không mũi tên mạnh/yếu). Điều kiện: nhãn phải nằm dưới tiêu đề "Windows", không đứng riêng và không đặt thành tiêu đề chung của "container"; không thêm chữ "yếu/an toàn" |
| 9 | container: chung kernel · virtual machine: kernel riêng · máy chủ · kernel · có thể kết hợp | verified, nhắc minor | S1/S2, S12. Không có hedge "Linux thông thường" ở trang này (đã ghi ở C17); chấp nhận vì trang 3 và 8 đã nêu ngoại lệ. Tuỳ chọn: thêm "(Linux thông thường)" nhỏ nếu còn chỗ |
| Phụ đề | Docker / kernel / Mac chữ gốc | verified | Theo `vo.json`, không dùng cột tts; đúng quy tắc |

Mục đặc biệt: không số khởi động/dung lượng/hiệu năng; không "nhẹ hơn", "yếu hơn", "an toàn hơn"; số layer ghi "minh hoạ"; không code, không PII. Chữ mới "máy chủ", "phần mềm", "OS riêng", "process isolation" đều có nguồn hoặc khớp lời. Kết luận delta: passed, không cần đổi hình.
