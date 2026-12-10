# Storyboard — IT-21 Docker khác Virtual Machine thế nào? (swiss-motion, 1080×1920, 24 fps)

## Chữ trên màn hình (cho delta fact-check)
Nguồn: cột "On-screen" và "Visual gợi ý" của `script.vi.md` (đã pass). Cột "Ghi chú" nêu chữ nằm ngoài cột On-screen.
| Trang | Chữ trên hình | Ghi chú |
|---|---|---|
| Cờ (trang 1–3, cố định) | Ví dụ giả định | theo script |
| 1 hook | VIRTUAL MACHINE hay CONTAINER? · khác biệt: kernel · máy chủ · hypervisor · phần mềm · kernel · virtual machine · container | "máy chủ", "phần mềm", "hypervisor", "kernel" là từ trong lời đọc nhịp 1–2; hình hook rút gọn (VM chỉ vẽ phần mềm + kernel, không vẽ guest OS) |
| 2 | VIRTUAL MACHINE · máy chủ · hypervisor · phần cứng ảo · guest OS · kernel riêng | khớp On-screen nhịp 2 |
| 3 | CONTAINER · = process chạy cô lập · container · process · OS riêng (khối đứt nét bị cắt) · kernel của host · container Linux thông thường · không boot OS riêng · máy chủ | khớp On-screen nhịp 3 (hedge "container Linux thông thường" hiện lúc nói); "OS riêng" rút từ "không boot OS riêng" |
| 4 | kernel · NAMESPACE → thấy gì · CGROUPS → dùng được bao nhiêu | khớp nhịp 4; hình: 5 ô process (3 ô giữa vào góc nhìn riêng) và thanh đo bị chặn ở vạch giới hạn, không số, không PID/mạng/mount |
| 5 | Docker · một công cụ · container · khái niệm rộng · chuẩn OCI | khớp nhịp 5 |
| 6 | IMAGE · layer chỉ đọc (minh hoạ) · kernel (khối đứt nét bị cắt = "không chứa kernel") · lớp ghi mỏng của container · xoá container → lớp ghi mất | khớp nhịp 6; 4 layer là minh hoạ, đã ghi "(minh hoạ)" |
| 7 | Container Linux cần kernel Linux · kernel Linux · container Linux · virtual machine Linux · Docker Desktop · Mac hay Windows | khớp nhịp 7 |
| 8 | ranh giới phụ thuộc kernel dùng chung · Windows · process isolation · Hyper-V isolation · kernel | Sau QA lần 1: thanh "Windows" vào 63,2 s, hai nhãn "process isolation" (từ 63,28 s) và "Hyper-V isolation" (64,07 s) nằm DƯỚI thanh "Windows" (y 1210), không còn đứng riêng dưới tiêu đề. "process isolation" lấy từ cột Visual của script nhịp 8 (không nằm trong lời đọc) — đã có trong delta fact-check; chữ không đổi, chỉ đổi vị trí/thời điểm. Hình không đi trước lời (Windows đọc ~63,3 s) |
| 9 | container: chung kernel · virtual machine: kernel riêng · máy chủ · kernel · có thể kết hợp | khớp nhịp 9; từ sau QA lần 1: khung giữ chỗ nét đứt (không chữ) ở nửa phải 69,9–71,6 s để hai cột đối xứng |
| Cuối (75,32 s → hết, 79,6 s) | Giọng đọc tạo bằng TTS (AI) | quy ước series (nhãn TTS ở cảnh cuối); Inter 32 px, xám, căn giữa x=540, y 301–336 (trên cụm hình), đứng yên ≥ 4,3 s |
| Phụ đề | đúng `vo.json` (chữ gốc Docker/kernel/Mac, không dùng cột tts); cue 32 outro "Follow kênh và ấn thích / để không bỏ lỡ video mới!" (75,32–78,72 s) nay cũng cháy trên hình | sau QA lần 1 |

Không số, không code, không số khởi động/dung lượng. Khối xanh = kernel (chỉ kernel mang màu xanh).

## Lệch tâm / vượt vùng an toàn có chủ ý
- Cột trái/phải ở trang 1, 8, 9: tâm từng cột 354/726 (hoặc 350/730), đối xứng quanh 540; thanh nền "máy chủ" 180–900 giữ tâm nét mực ở 540 ngay cả khi mới có một cột.
- Trang 9 sau khi hợp: cột phải trượt −190 px về trục 540.
- Trang 5 pull-back (1,3→1) và trang 6 push-in (1→1,1): chữ vẫn trong x 180–900.
- Khung trong lúc hard pan (0,45 s, 8 lần) cho phép nội dung tràn ngoài vùng an toàn; dải phụ đề cố định.

## Sửa sau QA lần 1
- M1: nhãn "process isolation" dời xuống dưới thanh "Windows" (cùng hàng với "Hyper-V isolation"), vào sau thanh; M2: thêm nhãn TTS; M3: burn cue outro; m4: dời pan 35,10→35,18, 41,15→41,22, 69,40→69,45 (hold ≥ 1,5 s; pan vẫn đáp trước lời của trang sau).
- Hai cột lệch (m1): trang 8 giữ như cũ (đã có khung giữ chỗ); trang 9 thêm khung giữ chỗ. Cột container + chữ "container: chung kernel" vẫn lệch trái đến khi VM vào (71,55 s) — chủ ý, cụm hình đối xứng bằng khung nét đứt, thanh nền giữ tâm 540.

## Nhịp
1 hook (0–9,4) · 2 VM · 3 container · 4 namespace/cgroups · 5 Docker/OCI · 6 image/layer · 7 Mac/Windows · 8 Hyper-V isolation · 9 tóm tắt + outro. Chi tiết: `video/TREATMENT.md`.
