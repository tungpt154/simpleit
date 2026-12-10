# Storyboard — IT-14 Context Switching có tốn chi phí? (Lemo-Opuscar · hologram-hud · 1080×1920 · 30 fps)

Công cụ: Lemo Opuscar, style `hologram-hud` (treatment: `video/TREATMENT.md`). Storyboard viết bù sau khi dựng; nguồn sự thật cho hình là `video/film.js`. Lời đọc: `assets/audio/vo.vi/` (Hải Đăng, kết thúc lời 69,06 s, tổng 71,86 s + 1,4 s giữ khung cuối).

## Chữ trên màn hình (mọi chữ ngoài phụ đề) — cần delta fact-check cho cột "Mới"

"Có trong script" nghĩa là chữ trùng cột On-screen của `script.vi.md` đã qua gate. "Mới" là chữ do phim thêm (nhãn bộ phận, tên tập), không mang số liệu hay khẳng định kỹ thuật mới ngoài script.

| Nhịp | Chữ trên hình | Nguồn | Mới? |
|---|---|---|---|
| mọi nhịp 1–7 | `Context Switching có tốn chi phí?` (tiêu đề tập, khung trên) | title trong brief/status | **Mới (tên tập, không phải khẳng định)** |
| 1, 7 | `VÍ DỤ GIẢ ĐỊNH (không có số đo thời gian)` | script nhịp 1 (nhãn giả định) | có trong script |
| 1 | `4 lõi · 40 luồng` · `Nhanh hơn 4 luồng?` · `Không tự động` | script nhịp 1 | có trong script |
| 2 | `Luồng chạy được > số lõi` · `→ đổi qua lại` · `CONTEXT SWITCH` | script nhịp 2 | có trong script |
| 3 | `LƯU thanh ghi luồng cũ (có PC)` · `NẠP thanh ghi luồng mới` · `PC = vị trí lệnh đang chạy` | script nhịp 3 | có trong script |
| 3 | nhãn dưới hộp: `luồng cũ`, `luồng mới` | — | **Mới (nhãn bộ phận)** |
| 3, 5 | `SƠ ĐỒ MINH HOẠ` (nhãn nhỏ, căn giữa; số hàng thanh ghi, số ô cache chỉ để minh hoạ, không đại diện CPU thật) | delta fact-check m1 (đề xuất) | **Mới (nhãn ghi chú; không mang khẳng định kỹ thuật) — cần delta fact-check** |
| 4 | `CHI PHÍ TRỰC TIẾP` · `Hệ điều hành đang làm việc` · `Code của bạn: tạm dừng` | script nhịp 4 | có trong script |
| 4 | nhãn dưới thanh thời gian: `code`, `hệ điều hành`, `code` | — | **Mới (nhãn bộ phận; thanh không số, không thang)** |
| 5 | `CHI PHÍ GIÁN TIẾP: cache` · `Cache còn dữ liệu luồng cũ` · `→ cache miss` | script nhịp 5 | có trong script |
| 5 | `working set > cache → có cache miss` · `working set vừa cache → gần như không (lmbench)` | script nhịp 5 | có trong script (ngắt dòng khác, chữ giữ nguyên) |
| 5 | nhãn: `cache`, `bộ nhớ`, `luồng mới`, `working set` | script nhịp 5 (bộ nhớ, working set) | `cache`, `bộ nhớ`, `working set` có trong VO; `luồng mới` mới (nhãn bộ phận) |
| 6 | `Cùng tiến trình: chung địa chỉ → không đổi page table` · `Khác tiến trình: TLB không còn đúng → xoá TLB, hoặc dùng ASID (một số phần cứng)` | script nhịp 6 | có trong script (ngắt dòng khác) |
| 6 | nhãn: `page table`, `TLB`, `ASID` | script nhịp 6 | có trong script |
| 7 | `Chưa chắc nhanh hơn` · `Chi phí tuỳ: phần cứng · khối lượng công việc` | script nhịp 7 | có trong script |
| 7 | `Bộ lập lịch CFS của Linux: tránh over-schedule để khỏi "trash the cache" (tài liệu kernel.org)` | script nhịp 7 (đúng chữ) | có trong script — đủ chữ `CFS` và nguồn kernel.org |
| 7 | `(Luồng cấp hệ điều hành; không bàn goroutine, async)` | script nhịp 7 | có trong script |
| 8 | `Follow kênh và ấn thích để không bỏ lỡ video mới!` · `Giọng đọc tạo bằng TTS (AI)` | outro cố định | có (cố định) |

Cảnh 3 (hàng thanh ghi) và cảnh 5 (lưới ô cache) là sơ đồ minh hoạ: số hàng/ô và kích thước tương đối không đại diện CPU thật; hình không nêu con số nào cho chúng.

Không có số µs/ms, bội số hay phần trăm ở bất kỳ khung nào. Không có số "telemetry" trên HUD (thước chỉ có vạch). `4`, `40` là số của ví dụ giả định, luôn đi cùng nhãn VÍ DỤ GIẢ ĐỊNH ở nhịp 1 và nhịp 7. ASID chỉ xuất hiện như một nhãn bên TLB; lời đọc không nói "luôn flush".

## Bảng nhịp (theo `vo.json`)

| # | Giờ | Hình | Lời |
|---|---|---|---|
| 1 | 0–9,3 | CPU nhìn từ trên: 4 lõi, vòng 40 chấm luồng trên bệ chiếu; hai chấm lần lượt vào lõi 1; nhãn VÍ DỤ GIẢ ĐỊNH | hook |
| 2 | 9,3–15,9 | chấm này vào lõi, chấm khác thay; mũi tên đổi; CONTEXT SWITCH lăn khoá cam (glitch 3 khung) | context switch |
| 3 | 15,9–22,2 | khoá vào lõi, nắp trượt lên, hàng thanh ghi (có hàng PC) cất vào hộp trái, hàng mới nạp từ phải | lưu / nạp |
| 4 | 22,2–28,6 | thanh thời gian: code – hệ điều hành (nhấp nháy) – code, không số | chi phí trực tiếp |
| 5 | 28,6–45,5 | ô cache + luồng mới tra trượt xuống bộ nhớ rồi về; sau đó hai ô cache cạnh nhau (working set vượt mép / còn dư) | chi phí gián tiếp |
| 6 | 45,5–59,2 | hai cột: cùng tiến trình (page table dùng chung) · khác tiến trình (page table đổi, TLB mờ → xoá → ASID) | page table, TLB |
| 7 | 59,2–69,1 | quay lại 4 lõi + 40 chấm thu nhỏ; Chưa chắc nhanh hơn (cam); CFS + nguồn; phạm vi | kết luận |
| 8 | 69,1–73,3 | outro; bệ tắt dần; nhãn TTS | outro |

Căn giữa: mọi khung chữ/tiêu đề/phụ đề/outro trên trục x=540 (đo trong `check_center.mjs` và trên mp4). Chỗ lệch tạm có chủ ý: camera yaw liên tục ở nhịp 4 (23–28 s, tâm bbox 539–545,5) và nhịp 5a (28,5–35,5 s; thanh "bộ nhớ" trôi từ tâm 494 qua 540,5 tới 562 do camera quay quanh trục dọc, đi qua tâm khoảng 32,5 s); chữ và khung luôn ở 539,5; nhịp 5b đối xứng 539,5 (QA lần 2, m6). Chuyển cảnh (mặt phẳng quét, `MOVING`) được phép trộn hai cảnh trong 0,55 s.
