# Storyboard — IT-22 Kubernetes giải quyết bài toán gì? (bản dựng lại: Spreadsheet Film)

Công cụ: **Lemo-Opuscar, style `spreadsheet`** (dựng lại 2026-12-08 vì IT-21 cũng dùng swiss-motion; bản swiss-motion giữ ở `video-swiss-motion-v1/`, `exports-swiss-motion-v1/`, `storyboard-swiss-motion-v1.md`). Lý do chọn và so DEMO.md: `video/TREATMENT.md` §0. 1080×1920, 24 fps, 65,6 s (lời đọc 60,64 s + outro, kết 64,04 s, đuôi 1,5 s). Mã nguồn `video/`.

## Chữ trên màn hình (để delta fact-check)

Quy ước: mỗi chữ dưới đây xuất hiện ở ô bảng và (cho ô đang chọn) lặp lại trong thanh công thức. So với bảng của bản v1 swiss-motion: **chữ MỚI chỉ gồm vỏ phần mềm chung (không phải nội dung)**: tiêu đề cột `A` `B` `C` và số hàng `1…78` (gutter). Mọi chữ khác giống hệt bản v1 (không đổi, không thêm ý).

| Nhịp | Chữ trên hình | So với v1 | Ghi chú |
|---|---|---|---|
| 1 (khung 0) | `Ví dụ giả định` (hàng đóng băng) · `3 máy · 3 bản sao · 1 bản biến mất` + dấu ✗ vẽ bằng nét đỏ · `Ai tạo bản thay thế?` | giữ | hiện đủ từ khung 0; ô Pod thứ 3 nét đứt đỏ có ✗ |
| 2–7 | cờ `Ví dụ giả định` ở hàng 1 đóng băng | giữ | rút (xoá ô) lúc 50,25 s |
| 2 | `Kubernetes` · `mã nguồn mở` · `tự động triển khai` · `mở rộng` · `quản lý container` · `node = máy trong cụm` · `node` ×3 | giữ | |
| 3 | `desired state:` · `3` · `bản sao` · `kind: Deployment` · `…` · `replicas: 3` · `trích 2 dòng từ tài liệu Kubernetes` | giữ | YAML chỉ 2 dòng trích nguyên văn, không số phiên bản |
| 4 | `POD` · `= đơn vị triển khai nhỏ nhất` · `Deployment → giữ số bản sao` · `Pod` (nhãn ô) | giữ | |
| 5 | `CONTROLLER:` · `vòng lặp` · `hiện tại 2 ≠ mong muốn 3` · `như bộ điều nhiệt (docs)` · `→ tạo Pod mới` | giữ | |
| 6 | `SCHEDULER:` · `chọn node cho Pod` · `không có node phù hợp` · `→ Pod chờ` | giữ | |
| 7 | `POD: tạm thời` · `SERVICE` · `→ một điểm truy cập không đổi` | giữ | |
| 8 | `Kubernetes` · `điều phối container` · `cần container runtime ở mỗi node` | giữ | |
| 9 | `KHAI BÁO mong muốn` · `→ kéo thực tế về GẦN đó` · nhãn thanh `mong muốn` / `thực tế` | giữ | |
| cuối | `Kubernetes` · `Giọng đọc tạo bằng TTS (AI)` (36 px, đứng yên ≥ 2,8 s) | giữ | |
| mọi nhịp | phụ đề burned-in = lời đọc, kể cả outro | giữ | chữ số |
| vỏ (MỚI) | `A` `B` `C`, số hàng | MỚI, chung | không chứa khẳng định kỹ thuật |

Không có: Google, năm/phiên bản, `kubectl`, "tự phục hồi mọi lỗi". Chỗ cân nhắc (như v1): Pod mới vào node thứ 3 và nhảy lên ô trống là minh hoạ (cờ giả định còn hiện); ô gạch chéo ở hàng 2 = "không còn chỗ", Pod nét đứt = chờ; nhịp 7 Pod cũ xoá, Pod mới hiện cùng ô chỉ biểu thị "bị thay bằng Pod mới".

## Căn giữa (luật 10) và chỗ lệch chủ ý
- Trục x=540: vùng ô x 240–840 (3 cột 200 px), gutter x 180–240 và thanh cuộn x 840–900 đối xứng; hàng đóng băng, thanh công thức (x 180–900), phụ đề (ghi chú x 170–910) cùng trục. Chữ căn theo tâm nét mực (`actualBoundingBox`). Đo trên MP4 (8 khung/s): ô bảng |dx| ≤ 0,5 px, cờ 0, thanh công thức ≤ 1,0, phụ đề ≤ 1,0.
- Lệch chủ ý/tạm thời: (1) chữ gõ dở trong thanh công thức mọc từ trái (bề rộng cuối đã căn giữa), chỉ trong lúc gõ; (2) vòng chọn (viền mực) bao một ô duy nhất khi Scheduler xét node (ô amber) không áp dụng: dùng tô amber từng ô thay vì vòng chọn; (3) trong cú cuộn trang chữ bị cắt bởi hàng đóng băng và vùng cuộn (chuyển cảnh); (4) đẩy 1,04× ở nhịp 1 làm hộp ô rộng 624 px nhưng bị cắt tại x 240–840 (chữ không bị cắt); (5) thanh `thực tế` tăng 420→576 px, giữa 540, còn hở 12 px mỗi bên so với `mong muốn` 600 px (gần, không bằng).
- Vỏ phần mềm (x < 180, x > 900, y < 250, y > 1470) chỉ có hình, không chữ. Ghi chú: mọi chữ ≥ 30 px.

## Beat sheet
Xem `video/TREATMENT.md` §5 (bảng cảnh) và §7 (âm thanh).
