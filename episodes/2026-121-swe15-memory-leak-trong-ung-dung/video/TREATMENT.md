# TREATMENT — SWE-15 · Memory leak trong ứng dụng (Lemo-Opuscar, `brick-toy`)

## 1. Chọn style và lý do
Brief gán `brick-toy` và giữ nguyên: nội dung là "đồ vật còn được giữ thì không bị dọn", nên **khay gạch = bộ nhớ**, mỗi gạch = một mục cache; gạch chỉ chồng lên, không biến mất dù có "chổi" thu gom. Đây là cảnh báo trực quan nhất cho leak, và gạch không biến dạng/biến mất tự nhiên (STYLE: bricks are rigid). Style chưa dùng ở 5 tập gần nhất (SWE-02..06: telestrator, game-show, living-screencast, assembly-line-diagram, circuit-board; IT-11..24 và EXP-03..06 không dùng brick-toy); lần dùng gần nhất là ALG-04 (tập 071). Khác SWE-11/12/13/14 đang làm song song (oscilloscope-math, countdown, pip-simulation, pen-plotter).
**Lệch có chủ ý khỏi STYLE.md (ghi để QA):** như ALG-04, thư mục `styles/brick-toy/` ở máy này không có `demo/` (engine 3D three.js), nên bản này là **2D canvas nhìn từ trên xuống (plan view)**: gạch có stud, bóng đổ, vát cạnh, vệt sáng; tấm nền matte có stud; bàn gỗ thật (vân vẽ bằng code), đồ thật ngoài tiêu cự; kéo ra cuối cho thấy bút chì và cốc to hơn cả gạch (scale reveal). Không có AO/DOF thật, không có vật lý rigid-body. Giữ: bảng màu gạch chuẩn, nền thực muted, gạch bước 12 fps + máy 24 fps, click ở mọi lần đặt, chữ trên thẻ in, phụ đề trên viên thuốc tối có gạch nhỏ; không dùng tên/logo/hình người nhỏ của hãng đồ chơi.
Font chữ Việt là **Nunito** (OFL): Fredoka vẽ sai dấu chồng (ẫ ầ ấ ế…) nên đã đổi sau QA 2026-12-10; Nunito vẽ đúng và vẫn tròn trịa hợp đồ chơi. Font mono là Inconsolata (OFL) vì dòng code dài nhất 47 ký tự; ở 30 px (nhỏ nhất cho phép) Plex Mono (0,6 em) không vừa x 180–900, Inconsolata (0,5 em) vừa.

## 2. Ba cấu trúc ứng viên
1. **Catalogue**: mỗi nhịp một cảnh gạch riêng nối bằng cú trượt dọc bàn (như ALG-04).
2. **Hai người xây hai phía bàn**: một khay phình, một khay có hàng rào. Khó trên khung dọc.
3. **Tháo rời**: bóc khay để tìm gạch thừa. Không hợp (nội dung không phải thao tác tháo).
**Chọn: catalogue theo nhịp, với một mô-típ lặp: cái khay.** Khay xuất hiện ở nhịp 1, 2, 4 (đầy dần, GC quét mà gạch vẫn ở lại), 7 (đầy, gạch cũ bị đẩy ra), 8 (có hàng rào), 9 (đống gạch "leak"). Người xem thấy cùng một khay đổi số phận.

## 3. Benchmark và khác demo
Demo (Rocket from Spare Parts): 3D, phi hành gia gạch xây tên lửa, 54 s, nhạc phiêu lưu. Bản này khác ≥ 4/6 mục:
| Mục | Demo | Tập này |
|---|---|---|
| Cấu trúc | một câu chuyện có nhân vật | catalogue giải thích, không nhân vật |
| Mở đầu | macro một viên gạch, kể chuyện | hook hiện đủ chữ ngay khung đầu, khay đã có gạch và đang đầy lên |
| Máy | 3D (low angle, orbit, rack focus) | plan view cố định, trượt dọc bàn giữa các nhịp, kéo ra cuối |
| Kết | tên lửa bay | ba gạch ghép lại, kéo ra thấy khay trên bàn có bút chì và cốc |
| Âm nhạc | glockenspiel/piano phiêu lưu | ukulele + kalimba + woodblock + glockenspiel, 96 BPM, Am–F–C–G |
| Màu | đủ primaries, bàn gỗ ấm | xanh dương = mục cache, đỏ = mục mới/bị thay, vàng = nhấn, đen = gốc |

## 4. Danh sách cảnh (khớp `timeline.json`)
| # | Cảnh |
|---|---|
| 1 | Hook: thẻ "Có GC vẫn tăng bộ nhớ?", huy hiệu "Ví dụ giả định", khay 8 hàng đầy dần. |
| 2 | Code `profile_leaky` (4 dòng), khay `cache_global` nhận từng gạch mỗi "người dùng mới"; dòng 3 sáng. |
| 3 | Hai CỘT đối xứng quanh x=540 (tâm cột 350 và 730): trái "Không còn truy cập được → thu hồi" (gốc đen, dây đứt, gạch rơi đi), phải "Còn truy cập được → giữ lại" (gốc đen, dây nối, gạch có vòng xanh). |
| 4 | Thẻ `1000 → gc.collect → 1000`, thẻ `2000`; khay 48 → quét → vẫn 48 → 96 gạch. |
| 5 | `Còn cần ≠ còn truy cập được` (hai thẻ, tấm vàng ≠). |
| 6 | `tracemalloc`, `snapshot trước/sau`, `compare_to`, hai cột gạch tương đối (cao / thấp). |
| 7 | Code `lru_cache(maxsize=128)` (3 dòng), khay đầy, gạch cũ bị đẩy ra rồi gạch mới vào, thẻ `2000 → 128`. |
| 8 | Thẻ vàng `Theo mình: cache nên có giới hạn`, khay có hàng rào đỏ. |
| 9 | `Không cần nữa + còn tham chiếu = leak`, đống gạch. |
| 10 | Outro: ba gạch ghép, câu Follow gõ theo từng từ, nhãn TTS, kéo ra ×0,8 (chữ nhỏ nhất ≥ 35 px). |

## 5. Cue map và chuyển cảnh
Mốc từ lời đọc (Whisper `words.json`): xem `tools/prepare.py` (bảng `A`, assert chữ nghe được). Chuyển cảnh = "whip ngang dọc mặt bàn" 0,46 s (máy trượt sang NGANG theo mặt bàn tới tấm nền kế tiếp, nhoè ngang 5 mẫu), bắt đầu ngay trước nhịp kế. **Huy hiệu "Ví dụ giả định" cố định trên màn hình (không trượt theo cảnh) từ khung 0 đến hết nhịp 9**, đúng ràng buộc fact-check (giữ suốt thời gian hiện code).

## 6. Âm thanh
Nhạc ≈ 14 dB dưới lời, duck −10/−6 dB, sample CC0 của thư viện. Foley tổng hợp: click gạch ở mỗi lần đặt/hiện thẻ, bước nhảy, trượt, ding, clack gỗ, nền phòng. Một khoảng lặng thật (digital zero) ở bước ngoặt nếu có khoảng nghỉ trong lời đọc (xem `mix.py`).
