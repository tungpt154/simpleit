# Script (vi) — Docker khác Virtual Machine thế nào?

- **ID:** 2026-109-it21-docker-khac-virtual-machine-the-nao
- **Phiên bản:** v1.0 (2026-12-08)
- **Số từ (VO):** khoảng 228 từ viết (đếm tay sau khi cắt; timeline dưới đây còn tính theo bản dài, nhịp thực tế ngắn hơn, đo lại bằng TTS) (tách bằng dấu cách, chưa gồm outro cố định). Không có chữ số trong VO. Nhiều thuật ngữ tiếng Anh (virtual machine, hypervisor, kernel, namespace, cgroups, OCI...). **Ước lượng:** 75–82 s; bắt buộc đo lại bằng TTS (`render.py --verify 3`). Nếu quá 82 s, cắt theo thứ tự: nhịp 5, nửa sau nhịp 8, nhịp 4.
- **Ý chính:** Container (thường) chia sẻ kernel của máy chủ; virtual machine chạy guest OS với kernel riêng trên phần cứng ảo hoá.
- **Style (gợi ý từ brief):** teardown (tách layer từng tầng). Motion-producer được đổi nếu STYLE.md không hợp, phải ghi lý do.

## Phương án hook
1. "Giả định: một máy chủ cần chạy hai phần mềm cần môi trường khác nhau. Dùng hai virtual machine, hay hai container? Khác biệt nằm ở kernel." (tình huống cụ thể, ghi rõ giả định; được chứng minh bởi nhịp 2–3, 8)
2. "Container không phải là một virtual machine thu nhỏ. Nó là một process, và nó dùng chung kernel với máy chủ." (khẳng định thẳng; bám S2, nhưng "dùng chung kernel" đúng cho container Linux thông thường, cần thêm hedge ở nhịp 3 và 8)

**Chọn:** #1. Lý do: mở bằng tình huống cụ thể, nhãn "ví dụ giả định" ngay frame đầu, không hứa gì ngoài nội dung. #2 mạnh hơn nhưng dễ bị hiểu là "container luôn chung kernel" (sai với Windows Hyper-V isolation, S12).

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–9s | Ví dụ giả định: một máy chủ cần chạy hai phần mềm, mỗi phần mềm cần môi trường riêng. Dùng hai virtual machine, hay hai container? Một khác biệt cốt lõi nằm ở kernel. | VIRTUAL MACHINE hay CONTAINER? / khác biệt: kernel / Ví dụ giả định | Frame đầu hiện trọn hai ngăn xếp cạnh nhau (VM, container) trên cùng một máy chủ, nhãn "ví dụ giả định" | ASSUMPTION (ví dụ giả định) |
| 2 | 9–18s | Virtual machine giống một máy tính ảo, giả làm cả một máy tính. Hypervisor cung cấp phần cứng ảo, nên mỗi virtual machine có guest OS riêng, và kernel riêng. | VIRTUAL MACHINE / phần cứng ảo → guest OS → kernel riêng / hypervisor | Tách layer ngăn xếp VM: phần cứng, hypervisor, rồi mỗi VM có tầng guest OS + kernel riêng | FACT [S15, S13, S1, S2] |
| 3 | 19–26s | Container thì khác. Nó là một process bình thường, chạy cô lập. Container Linux thông thường dùng chung kernel của máy chủ, không boot hệ điều hành riêng. | CONTAINER = process chạy cô lập / dùng chung kernel của host (container Linux thông thường) / không boot OS riêng | Tách layer ngăn xếp container: phần cứng, kernel host dùng chung, các container nằm trên cùng một kernel | FACT [S2, S1] |
| 4 | 27–34s | Trên Linux, kernel cung cấp hai cơ chế chính. Namespace cho mỗi nhóm process một góc nhìn riêng. Cgroups thì giới hạn tài nguyên nhóm đó được dùng. | NAMESPACE → thấy gì / CGROUPS → dùng được bao nhiêu | Hai thẻ: thẻ namespace (PID, mạng, mount) và thẻ cgroups (giới hạn tài nguyên) áp lên nhóm process | FACT [S6, S7, S9] |
| 5 | 35–41s | Docker là một công cụ làm việc với container. Container là khái niệm rộng hơn, có cả chuẩn OCI. | Docker = một công cụ / container = khái niệm rộng / chuẩn OCI | Nhãn "Docker" thu nhỏ bên trong vòng lớn "container", cạnh nhãn "OCI" | FACT [S10] + diễn giải |
| 6 | 41–49s | Image gồm các layer chỉ đọc, và không chứa kernel. Khi chạy, container thêm một lớp ghi mỏng ở trên. Xoá container thì lớp ghi mất, image vẫn nguyên. | IMAGE = layer chỉ đọc (minh hoạ) / + lớp ghi mỏng của container / xoá container → lớp ghi mất | Chồng layer chỉ đọc (số layer là minh hoạ, ghi "minh hoạ"), một lớp ghi mỏng trên cùng, rồi lớp ghi biến mất | FACT [S3, S4, S1] |
| 7 | 50–59s | Hệ quả: container Linux cần kernel Linux để chia sẻ. Vì thế trên Mac hay Windows, Docker Desktop chạy container Linux bên trong một virtual machine Linux. | Container Linux cần kernel Linux / Docker Desktop: container Linux trong VM Linux | Ngăn xếp Mac/Windows: máy chủ, VM Linux, các container Linux bên trong | FACT [S1, S2] |
| 8 | 59–69s | Vì dùng chung kernel, ranh giới cô lập của container phụ thuộc vào kernel đó. Windows có chế độ Hyper-V isolation, mỗi container nằm trong một virtual machine với kernel riêng. | ranh giới phụ thuộc kernel dùng chung / Windows: Hyper-V isolation → kernel riêng | Hai ngăn xếp Windows cạnh nhau: process isolation (chung kernel) và Hyper-V isolation (container trong VM) | FACT [S11, S12, S2] |
| 9 | 69–75s | Nhớ nhé: container dùng chung kernel, virtual machine mang kernel riêng. Hai thứ này cũng có thể kết hợp. | container: chung kernel / VM: kernel riêng / có thể kết hợp | Hai ngăn xếp cạnh nhau, rồi container nằm trong VM. Sau đó outro cố định tự nối | FACT [S1, S12, S2] |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` · `[UNVERIFIED]`

Ghi chú hình thức: không có `OPINION`/`EXPERIENCE`/`[UNVERIFIED]`. Thời điểm đã cập nhật theo TTS đo 2026-12-08 (VO kết thúc ~74.8 s, tổng 78.1 s gồm outro). Không dùng số khởi động/dung lượng/hiệu năng; không có code trên hình; số layer trên hình chỉ là minh hoạ.

## Code trên màn hình
Không có.

## Takeaway (1 câu)
Container (Linux thông thường) dùng chung kernel của máy chủ, còn virtual machine mang kernel riêng; hai thứ có thể kết hợp.

## Khẳng định cần fact-check

| ID | Khẳng định (trong VO/hình) | Nguồn | Mức chắc chắn |
|---|---|---|---|
| C1 | Virtual machine giống một máy tính giả lập ("pretending to be a whole computer") | S2 | verified (qua fetch, mở lại S2) |
| C2 | Hypervisor cung cấp phần cứng ảo để chạy virtual machine (diễn đạt bám S15/S13, không phải định nghĩa chuẩn) | S15, S13 | partial (không có câu định nghĩa chung; nên xét lại chữ "cung cấp phần cứng ảo") |
| C3 | Mỗi virtual machine có guest OS riêng và kernel riêng | S1, S13, S15 | partial (S1 "including its own kernel" chỉ qua tóm tắt, mở lại S1) |
| C4 | Container là process thường chạy cô lập | S2 | verified |
| C5 | Container Linux thông thường dùng chung kernel của host | S2, S1 | verified (đã hedge "thông thường", S12 là ngoại lệ) |
| C6 | Container không boot hệ điều hành riêng (VO không còn nói "nhẹ hơn"; không số) | S2, S1 | partial (câu "no operating system to boot" chỉ qua tóm tắt, mở lại S2/S1; nếu không khớp, bỏ cụm "không boot hệ điều hành riêng" và câu "nhẹ hơn") |
| C7 | Trên Linux, namespace cho mỗi nhóm process góc nhìn riêng (process, mạng...) | S6, S9 | verified |
| C8 | Cgroups giới hạn tài nguyên nhóm process được dùng | S7, S8, S9 | verified |
| C9 | Docker là một công cụ; container là khái niệm rộng hơn; OCI là chuẩn cho container | S10 | verified (S10 không nói câu "Docker chỉ là công cụ"; đây là diễn giải, fact-checker xét) |
| C10 | Image gồm layer chỉ đọc, không chứa kernel | S3, S4, S1 | verified |
| C11 | Container thêm một lớp ghi mỏng; xoá container thì lớp ghi mất, image không đổi | S3, S4 | verified |
| C12 | Container Linux cần kernel Linux để chia sẻ | S1 | verified |
| C13 | Docker Desktop (Mac/Windows) chạy container Linux trong VM Linux | S1, S2, S16 | verified (S16 không có câu riêng cho Mac; "Mac hay Windows" dựa S1/S2, cần kiểm) |
| C14 | Vì dùng chung kernel, ranh giới cô lập phụ thuộc vào kernel đó | S2, S11 | partial (S2 "separated by that kernel"; S11 "incomplete isolation ... kernel vulnerabilities"; đây là diễn đạt thận trọng, không so sánh tuyệt đối) |
| C15 | Windows Hyper-V isolation: mỗi container trong một VM với kernel riêng | S12 | verified |
| C16 | Container và VM có thể kết hợp | S1, S12, S16 | verified |

## Ghi chú cho fact-checker (điểm rủi ro)
- **Nguồn qua fetch tóm tắt:** S1–S3 chỉ là tóm tắt/chia đoạn của công cụ; mở lại trang gốc S1, S2, S3, nhất là "including its own kernel" (S1) và "no operating system to boot" (S2) trước khi duyệt C3, C6.
- **Nhịp 2 (hypervisor):** không trích như định nghĩa chuẩn; kiểm xem "cung cấp phần cứng ảo" có bám S15 ("provides hardware virtualization capabilities") đủ không.
- **Nhịp 3:** đã bỏ câu "nhẹ hơn" để giữ độ dài; vẫn còn "không boot hệ điều hành riêng". Nếu C6 không xác nhận, cắt cụm đó.
- **Nhịp 4:** nguồn namespaces/cgroups là man7 (S6/S7) và OCI (S9), không phải docs Docker overview. VO không nói "Docker docs nói".
- **Nhịp 5 (C9):** câu "Docker chỉ là một công cụ" là diễn giải; đối chiếu notes "Container = Docker: sai".
- **Nhịp 7:** "Mac hay Windows" dựa S1/S2 chung; không đi sâu Docker Desktop.
- **Nhịp 8:** tránh so sánh tuyệt đối; không có "container yếu hơn VM" hay "VM an toàn hơn". Chỉ nêu ranh giới phụ thuộc kernel và Hyper-V isolation có kernel riêng.
- **Hook:** đúng với "container Linux thông thường"; hook #1 không khẳng định chung kernel tuyệt đối.
- Không có số trong VO; hình chỉ có "minh hoạ" cho layer.

## Danh sách thuật ngữ tiếng Anh cho `pronunciation.tsv`
Giữ nguyên chữ Latin trong VO và phụ đề; thử biến thể bằng `en_check.py` nếu ASR không ổn.

| Thuật ngữ | Đề xuất ghi ban đầu (tts) | Ghi chú |
|---|---|---|
| virtual machine | virtual machine | |
| container | container | |
| Docker | Docker | |
| hypervisor | hypervisor | cần nghe |
| kernel | kernel | cần nghe (dễ đọc "kơ-nồ") |
| guest OS | guest O S | tách chữ cái |
| process | process | |
| namespace | namespace | thử "name space" |
| cgroups | cgroups | thử "C groups" / "control groups" |
| Linux | Linux | |
| image | image | |
| layer | layer | |
| boot | boot | |
| OCI | O C I | tách chữ cái |
| Mac | Mac | |
| Windows | Windows | |
| Docker Desktop | Docker Desktop | |
| Hyper-V isolation | Hyper V isolation | bỏ gạch nối; cần nghe |
| host | host | chỉ trên hình |

Không có số trong VO.
