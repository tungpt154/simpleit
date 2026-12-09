# Storyboard — EXP-05 Một cache key sai khiến người dùng thấy nhầm dữ liệu (visual-investigation, 1080×1920, 24 fps)

- **Công cụ chính:** `lemo-opuscar`, theo `series/tech-shorts/production-lemo.md`. Không dùng Hyperframes/Remotion.
- **Style Lemo:** `visual-investigation`. Hợp một phần: tập này là "hồ sơ điều tra" một tình huống **giả định** gồm các bằng chứng độc lập chỉ cùng một chỗ: log mô phỏng (dữ liệu của `output.txt`), trích dẫn/chỉ thị Cache-Control, sơ đồ nét mảnh. Giữ ngữ pháp bằng chứng: thẻ giấy, tô đỏ dòng quyết định, ✗/✓ vẽ nét, thẻ nguồn nhỏ, một màu nhấn đỏ chỉ để chỉ, cắt cứng + chớp trắng. **Bỏ** footage, ảnh, đồng hồ sự kiện, tích tắc. Đã kiểm `grep` các tập 097–116: không tập nào trong 097–112, 113, 114, 116 dùng style này (SEC-05, tập 091, đã dùng; cách xa và khác loại). Cấu trúc khác 091: không "hồ sơ một câu hỏi"; đây là **sự cố → bằng chứng log → cơ chế → bài học**.
- **Giọng đọc:** VieNeu, Hải Đăng (`assets/audio/vo.vi/vo.json`); phụ đề từ trường `text`.
- **Cờ giả định:** chip `Tình huống giả định / mô phỏng` hiện **suốt** từ frame 0 đến hết outro, cùng trục x=540 (thay cho chip `mô phỏng` riêng ở từng nhịp trong script).
- **Không** chip mã tập; số bằng chữ số; hook hiện đủ thông tin ở frame 0.

## Chữ trên màn hình (fact-checker kiểm bảng này)

Cột Δ: `=` giống cột On-screen của `script.vi.md`; `MỚI` chữ do phim thêm (cần delta fact-check).

| ID | Cảnh | Chữ hiện trên hình | Nhãn | Nguồn | Δ |
|---|---|---|---|---|---|
| T01 | suốt | `Tình huống giả định / mô phỏng` | ASSUMPTION | script hàng 1, 9 | = |
| T02 | 1 | Tiêu đề: `Một cache key sai khiến` / `người dùng thấy nhầm dữ liệu` | tiêu đề tập | `script.vi.md` | MỚI (tiêu đề tập, không thêm khẳng định) |
| T03 | 1 | `alice request /profile -> Alice` · `bob request /profile -> Alice` | ASSUMPTION | S8 | = |
| T04 | 1 | `alice@example.com` (dưới `-> Alice`, ở cả hai thẻ) | ASSUMPTION (dữ liệu giả) | script hàng 1 (visual) | = |
| T05 | 2 | `4 lần gọi: 2 lần SAI` | FACT [S8] | output.txt | = |
| T06 | 2 | `alice -> Alice OK` · `bob -> Alice SAI` · `alice -> Alice OK` · `bob -> Alice SAI` (✗ ở dòng SAI) | FACT [S8] | output.txt (tính bằng `onscreen_exp05.py`) | = |
| T07 | 3 | `key = "/profile"` · `1 mục cache` · `1 lần đọc DB` · tên `alice`, `bob` trên hai mũi tên | FACT [S8] | output.txt | = |
| T08 | 4 | `key tối thiểu = method + URL` | FACT [S1] | RFC 9111 §2 | = |
| T09 | 4 | `Vary: Accept-Language` · `Bob (vi) nhận trang của Alice` | FACT [S2][S5][S8] | RFC 9111 §4.1; output ca B | = |
| T10 | 4, 5 | thẻ nguồn `RFC 9111` | FACT | S1–S3 | MỚI (chỉ tên nguồn) |
| T11 | 5 | `private` → `cache dùng chung: không lưu` | FACT [S3] | RFC 9111 §5.2.2.7 | = |
| T12 | 5 | `no-cache` ≠ `không cache (phải kiểm tra lại)` | FACT [S3] | §5.2.2.4 | = |
| T13 | 5 | `no-store` → `không lưu, nhưng không đủ để bảo đảm riêng tư` | FACT [S3] | §5.2.2.5 | = |
| T14 | 6 | `key = (path, user_id)` | FACT [S8] | demo | = |
| T15 | 6 | code: `# key SAI` · `lambda path, uid: path` · `# key DUNG` · `lambda path, uid: (path, uid)` | FACT [S8] | `cache_key_demo.py` | = |
| T16 | 6 | `alice -> Alice OK` · `bob -> Bob OK` (×2) · `2 mục · 2 lần đọc DB · 0 lần sai` | FACT [S8] | output.txt | = |
| T17 | 6 | `Cái giá: trúng cache ít hơn` | FACT [S8] | output (1 → 2 mục) | = |
| T18 | 7 | `Theo quan điểm của mình:` · `cache phần dùng chung · lấy riêng phần cá nhân` | OPINION | script hàng 7 | = |
| T19 | 7 | `MDN: private cho nội dung cá nhân hoá` | FACT [S6] | MDN | = |
| T20 | 7 | nhãn hai vùng của sơ đồ trang: `dùng chung` · `cá nhân` | OPINION (minh hoạ T18) | — | MỚI (hai từ lấy từ T18) |
| T21 | 8 | `Test: 2 người dùng · cùng URL · kể cả khi warm cache` | OPINION | script hàng 8 | = |
| T22 | 8 | `Nghi ngờ lộ dữ liệu: xoá cache, rà key và header` + chip `khuyến nghị` | OPINION | script hàng 8 | = |
| T23 | outro | `Giọng đọc tạo bằng TTS (AI)` | nhãn series | `style.md` | = |
| T24 | suốt | phụ đề = trường `text` trong `vo.json` + câu outro cố định | theo VO | `vo.json` | = |

Không có số nào ngoài mô phỏng; không tên công ty/sản phẩm thật.

## Nhịp, mốc và ghi chú bố cục

Mốc giây lấy từ `video/timeline.json` (Whisper), điền sau khi có `vo.json`; xem `video/TREATMENT.md` mục 5.

| Cảnh | Nhịp VO | Layout (trong x 180–900, y 350–1290; phụ đề đáy ≤ 1440) |
|---|---|---|
| 1 | 1 | Chip cờ (y≈290) · tiêu đề 2 dòng · hai thẻ trình duyệt alice/bob xếp dọc, cùng `/profile`; thẻ bob có vòng khoanh đỏ ở `-> Alice` + email |
| 2 | 2 | Tiêu đề `4 lần gọi: 2 lần SAI` · 4 dòng log mono 40 px, dòng bob có ✗ vẽ nét + tô đỏ `SAI` |
| 3 | 3 | alice và bob → một ô `key = "/profile"` → một ô `1 mục cache` → ô `1 lần đọc DB` (sáng một lần) |
| 4 | 4 | Thẻ tầng 1 `method + URL`; tầng 2 thêm `Accept-Language`; mũi tên Bob (vi) rơi vào mục của Alice + ✗ |
| 5 | 5 | Ba thẻ chồng dọc cho `private`, `no-cache`, `no-store`; thẻ nguồn `RFC 9111` |
| 6 | 6 | 6a thẻ code sửa dòng; 6b log 4 dòng OK + `2 mục · 2 lần đọc DB · 0 lần sai` + chip giá phải trả |
| 7 | 7 | Thẻ giấy chip `Theo quan điểm của mình:` + sơ đồ trang hai vùng; thẻ nguồn MDN |
| 8 | 8 | Hai dòng checklist, ô vuông trống; dòng 2 gắn chip `khuyến nghị` |
| 9 | outro | Thanh đỏ ngắn, nhãn TTS, chip cờ vẫn còn |

Ngoại lệ ghi nhận: không có cận cảnh tràn safe zone; mọi thông tin hiện trọn từ frame 0 của từng cảnh.
