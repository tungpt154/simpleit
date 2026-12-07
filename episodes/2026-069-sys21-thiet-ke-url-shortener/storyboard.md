# Storyboard — SYS-21 "Thiết kế URL Shortener trong 90 giây" (Lemo-Opuscar · dark-keynote)

- **Công cụ chính:** Lemo-Opuscar, style `dark-keynote` (mặc định của brief/script, giữ nguyên), 1080×1920, 24 fps. Mã ở `video/`, build một lệnh `video/build.sh`. Phim: `exports/sys21-thiet-ke-url-shortener.vi.mp4` (≈ 81,1 s lời đọc + outro; thêm khoảng lặng của phim nếu có thì ≤ 88 s).
- **Lý do chọn dark-keynote:** tập là luồng "điều gì xảy ra bên trong" (tạo mã → lưu → tra → redirect), mỗi nhịp là một ý lớn + một con số/khối (62^7, 15 trùng, 301/302). Hợp một trục dọc, ít thẻ, chữ to. Không chọn `game-show` vì SYS-01 vừa dùng và tập này không phải so sánh thi đấu (ba cách sinh mã được trình bày lần lượt, không chấm điểm). Không chọn `living-screencast` vì không có thao tác công cụ thật. Treatment riêng (3 cấu trúc ứng viên, khác demo ≥ 4/6 mục) viết ở `video/TREATMENT.md` trước khi viết cảnh; màu nhấn series SYS `#A371F7` chỉ là gợi ý, STYLE.md của style quyết cuối.
- **Nội dung nguồn:** `script.vi.md` v1 (fact-check passed 2026-12-06, đã áp 2 sửa nhẹ). Lời đọc **không đổi chữ**.
- **Mốc thời gian:** `assets/audio/vo.vi/vo.json` (Hải Đăng, gap 0,3 s). Beat dưới 6 s giữ nguyên; beat dài được tách thành cue con theo ý lời; mốc cue con là **ước lượng theo cấu trúc câu**, chốt bằng `video/tools/align.py` → `words.json` (không dùng cột thời gian planned của script).
- **Âm thanh:** giọng đọc + nhạc nền nhẹ CC0 của thư viện Lemo (≈ 14 dB dưới lời) + SFX nhỏ (tick khi thẻ vào, "thunk" khi chốt số). Giấy phép ghi ở `assets/LICENSES.md`. Không SFX trùng lên tiếng lời ở các điểm số (62^7, 15).
- **Giọng đọc:** VieNeu v3 Turbo, Hải Đăng. Phụ đề cháy = đúng cột VO của script, số viết bằng chữ số (`62`, `7`, `301`, `10.000.000`), ≤ 2 dòng × 30 ký tự, mỗi cụm ≥ 1,5 s; không phụ đề ở outro (câu đã nằm trên thẻ).
- **Biến chữ (tái sử dụng ngôn ngữ):** mọi chữ nằm trong `video/text.vi.json` (khoá `b1_label_create`, `b5_sim_tag`, …), không bake vào hình. Chuỗi số do code tạo (`62^7`, `601946852247`, `15`) lấy từ `research/code/output.txt` qua `research/code/onscreen_sys21.py` (có assert), không gõ tay. Chưa có bản en.

## Chữ trên màn hình

Nhãn: FACT [S#] · OPINION · ASSUMPTION. "On-screen script" = có trong cột On-screen của script. Hàng **MỚI** = chữ không có trong cột On-screen (fact-checker kiểm delta; đều trung tính, không thêm khẳng định). Mọi số lấy từ `research/code/output.txt` ([S11]).

| Cảnh · giây (vo.json) | Chữ / số hiện trên hình (nguyên văn) | Nguồn | Nhãn | Ghi chú |
|---|---|---|---|---|
| B1 · 0,00–8,72 | `Ví dụ minh hoạ` · link dài `https://example.com/blog/` / `bai-viet?utm_source=...` / `&utm_medium=...` (3 dòng) · `example.com/aB3dE9x` · `1. Tạo mã` · `2. Tra mã → chuyển hướng` | On-screen B1 | ASSUMPTION (ví dụ) · FACT [S4] (hai thao tác) · FACT [S10] (example.com) | hiện **trọn từ frame 0** (xem Hook) |
| B2 · 9,02–13,82 | `Giả định: mở > tạo` · `Giả định thiết kế` (nhãn góc) · cột `mã` / `URL gốc` · hàng `aB3dE9x` → `https://example.com/...` · `Khoá = mã` | On-screen B2 | ASSUMPTION [S4] · FACT [S4] (lưu mapping) · OPINION (mã làm khoá) | không số đo. Nhãn góc `Giả định thiết kế` lấy từ cột Visual của script |
| B3 · 14,12–22,28 | `a–z A–Z 0–9 = 62 ký tự` · `62^7 = 3.521.614.606.208` · `≈ 3,5 nghìn tỉ` · `7 ký tự: lựa chọn của bài mẫu` | On-screen B3 | FACT [S3] · FACT [S11] (62^7), [S4] · ASSUMPTION (7 ký tự) | dải 62 ô ký tự chạy ngang, 7 ô sáng; ô ký tự là ký tự đơn lấy từ bảng alphabet trong `output.txt` mục 1 |
| B4 · 22,58–32,42 | `Cách 1: ID tăng dần → base62` · `601946852247 → aB3dE9x` · `✓ không trùng` · `✗ đoán được mã kế` · `✗ nhiều server: phát ID khó` | On-screen B4 | FACT [S4] · FACT [S11] (`decode('aB3dE9x') = 601946852247`) · OPINION → nhãn "Ý MÌNH" cho dòng `đoán được mã kế` | **MỚI:** `ID kế tiếp → mã kế tiếp` (nhãn mũi tên, không có giá trị cụ thể vì `output.txt` không có mã kế) |
| B5 · 32,72–40,48 | `Cách 2: băm URL → cắt 7 ký tự` · `Mô phỏng (seed 2026, URL giả)` · `10.000.000 URL → 15 trùng mã` · `SHA-256, lấy dư mod 62^7;` / `không phải số liệu thật` (2 dòng) | On-screen B5 | FACT [S4] · FACT (tự đo) [S11] · ASSUMPTION (mô hình cắt đều) | **MỚI:** `băm` ở nhãn khối giữa của pipeline (`URL` → `băm` → `7 ký tự`), từ cùng tiêu đề thẻ. Thẻ "Mô phỏng" nổi bật; `kỳ vọng ~14,2` **không** hiện (không có trong On-screen) |
| B6 · 40,78–46,22 | `Cách 3: chuỗi ngẫu nhiên + kiểm tra trùng` · `✓ khó đoán hơn` · `✗ thêm 1 lần tra mỗi lần tạo` · dấu `Ý MÌNH` (hiện trên hình) | On-screen B6 | OPINION · FACT [S6] (ngẫu nhiên khó đoán hơn tuần tự) | **MỚI:** `đã có chưa?` (nhãn vòng lặp, cột Visual) |
| B7 · 46,52–61,06 | `Mở link → tra mã → redirect` · `301: vĩnh viễn (cache được dùng lại)` · `302: tạm thời` · `301 → lượt bấm có thể thiếu` · `Cần đếm → 302` + dấu `Ý MÌNH` | On-screen B7 | FACT [S1], [S2], [S4] · OPINION (chọn 302 khi cần đếm) | **MỚI:** `Trình duyệt` · `Server` · `Trang gốc` (nhãn 3 khối luồng, cột Visual). Không tên trình duyệt cụ thể |
| B8 · 61,36–64,80 | `Mã hay mở → cache` · `Sửa/xoá link → xoá cache` · `miss → đọc kho → nạp cache` | On-screen B8 + Visual B8 | FACT [S8], [S4] | **MỚI:** `kho` ở nhãn khối `Kho dữ liệu` (tên khối). Bỏ cảnh báo `cache cũ = đích cũ` (không đủ giờ, 3,44 s; xem Ghi chú) |
| B9 · 65,10–74,22 | `Mặt trái` · `Nghiên cứu 2016: token 5–6 ký tự quét được bằng brute-force` · `Georgiev & Shmatikov, arXiv 2016` · `Link riêng tư: cần kiểm soát truy cập` · `Kiểm tra đích / cảnh báo` | On-screen B9 | FACT [S5], [S6], [S7] · OPINION (áp S7 vào shortener) | không tên dịch vụ trong nghiên cứu; ô mã ngắn chỉ là `aB3dE9x` đã dùng, không có quy trình quét |
| B10 · 74,52–77,72 | `Sinh mã không trùng` · `Tra nhanh` · `RFC 9110 · Alex Xu · OWASP` | On-screen B10 | OPINION (tóm tắt) | nguồn nhỏ ≥ 30 px |
| Outro · 78,32–81,12 | `Follow kênh và ấn thích` / `để không bỏ lỡ video mới!` · `Giọng đọc tạo bằng TTS (AI)` | câu outro cố định `series/dinh-sinh/outro.vi.txt`; nhãn TTS theo `style.md` | — | |
| Mọi cảnh (đáy) | phụ đề cháy = cột VO | cột VO | — | trung tâm x=540 |

Không có chữ nào khác: không mã tập, không tên công ty/dịch vụ (chỉ nhãn nguồn RFC 9110, Alex Xu, OWASP, Georgiev & Shmatikov như trong script).

## Hook (quy tắc 1: hiện đủ thông tin từ frame 0)

Frame 0 chứa đủ và không cắt: thẻ link dài 3 dòng (đủ hai mép), mũi tên xuống, thẻ `example.com/aB3dE9x`, nhãn `Ví dụ minh hoạ`, hai nhãn `1. Tạo mã` / `2. Tra mã → chuyển hướng`. Chuyển động chỉ là nhấn mạnh (viền sáng chạy từ link dài → link ngắn, rồi ngược lại). Máy cố định ×1,0; không cận cảnh trong B1.

## Beats

Bố cục chung: trục x=540; cụm chính x=180–900 (rộng 720), y 280–1250; phụ đề đáy 40 px, ≤ 1440. Số trong cột Vị trí là y của tâm khối (tham chiếu). Chữ nhỏ ≥ 30 px, chữ chính ≥ 44 px, code 34 px mono (tắt ligature).

| Beat / cue | Thời gian (s) | Visual | Chuyển động | Text overlay (biến) | Vị trí | Âm thanh |
|---|---|---|---|---|---|---|
| **B1a hook** | 0,00–3,40 | thẻ link dài → mũi tên → thẻ link ngắn; hai nhãn việc ở dưới | frame 0 đã đủ; viền sáng chạy xuống thẻ ngắn | `b1_tag`, `b1_long_url`, `b1_short_url` | tag y≈300; thẻ dài y≈430 (3 dòng, x 180–900); mũi tên y≈600; thẻ ngắn y≈700 | nhạc vào; tick khi viền chạm thẻ ngắn |
| B1b | 3,40–8,72 (cue 1/2 chốt theo lời "tạo mã", "tra mã") | nhấn `1. Tạo mã` rồi `2. Tra mã → chuyển hướng`; mũi tên ngược về link dài khi nói "chuyển hướng" | highlight lần lượt, không phóng to | `b1_label_create`, `b1_label_lookup` | hai nhãn xếp dọc y≈860 / 960, căn giữa 540 | tick từng nhãn |
| **B2** | 9,02–13,82 | thẻ key-value 2 cột; hàng `aB3dE9x` → URL gốc; cột `mã` tô sáng làm khoá | cue 1 (9,0–11,3): `Giả định: mở > tạo` hiện; cue 2: bảng + `Khoá = mã` | `b2_assump`, `b2_corner`, `b2_col_key`, `b2_col_val`, `b2_key_note` | tag y≈330; bảng y≈620–800 (rộng 720); `Khoá = mã` y≈900 | tick; thunk khi cột mã sáng |
| **B3a** | 14,12–18,20 | dải 62 ô ký tự (3 nhóm a–z, A–Z, 0–9) chạy ngang, rồi dừng | dải trượt chậm 1 hướng, dừng ở "chữ số" | `b3_alphabet` | dải y≈520, tâm 540; chú thích y≈640 | tick nhẹ theo từng nhóm |
| **B3b** | 18,20–22,28 | 7 ô sáng; số lớn `62^7 = 3.521.614.606.208`; `≈ 3,5 nghìn tỉ`; chú thích `7 ký tự: lựa chọn…` | số đếm lên (từ code), dừng trên giá trị cuối khi VO nói "ba phẩy năm" | `b3_power`, `b3_approx`, `b3_note` | 7 ô y≈520; số y≈760 (cỡ vừa khít 720; ngắt `62^7 =` / `3.521.614.606.208` 2 dòng nếu cần); `≈` y≈900; chú thích y≈1000 | thunk khi số chốt |
| **B4a** | 22,58–27,50 | thẻ `Cách 1`; ô số `601946852247` → ô mã `aB3dE9x` (đổi cơ số) | mũi tên `base62` chạy giữa hai ô | `b4_title`, `b4_id_to_code` | tiêu đề y≈360; hai ô xếp dọc y≈600 / 780 (mũi tên y≈690) | tick |
| **B4b** | 27,50–32,42 | dưới thẻ: `✓ không trùng`, `✗ đoán được mã kế` (+ dấu `Ý MÌNH`), `✗ nhiều server: phát ID khó`; nhãn `ID kế tiếp → mã kế tiếp` | ba dòng vào lần lượt khi lời nhắc; phần số/mã ở trên nhạt đi 40% | `b4_ok`, `b4_bad1`, `b4_bad2`, `b4_next`, `b_opinion` | ba dòng y≈920 / 1020 / 1120; dấu Ý MÌNH cạnh dòng 2 (x≈780, lệch chủ ý) | tick ✓; buzz nhẹ ✗ (−10 dB dưới lời) |
| **B5a** | 32,72–36,00 | thẻ `Cách 2`; pipeline `URL` → `băm` → `7 ký tự` | từng khối vào theo lời "băm", "cắt" | `b5_title`, `b5_step_url`, `b5_step_hash`, `b5_step_cut` | tiêu đề y≈360; ba khối xếp **dọc** y≈580 / 720 / 860 (không xếp ngang để đủ chữ ≥ 34 px) | tick |
| **B5b** | 36,00–40,48 | pipeline thu lên trên; thẻ kết quả `10.000.000 URL → 15 trùng mã` nổi, nhãn `Mô phỏng (seed 2026, URL giả)`; dòng nhỏ SHA-256 | số `15` đếm lên rồi chốt, thẻ viền cảnh báo (không màu lỗi đỏ nếu STYLE.md cấm) | `b5_sim_tag`, `b5_result`, `b5_foot` | pipeline y≈430–600 (thu nhỏ, chữ vẫn ≥ 30); nhãn mô phỏng y≈760; kết quả y≈900; dòng nhỏ 2 dòng y≈1060 / 1110 | thunk khi chốt `15` |
| **B6** | 40,78–46,22 | thẻ `Cách 3`; ô "ngẫu nhiên" → ô hỏi `đã có chưa?` → mũi tên vòng lại nếu trùng; hai dòng ✓/✗ | vòng lặp chạy 1 lần (1 trùng giả, 1 qua) | `b6_title`, `b6_loop_ask`, `b6_ok`, `b6_bad`, `b_opinion` (hiện cả beat) | tiêu đề y≈360; vòng y≈600–860; ✓ y≈1000; ✗ y≈1100; dấu Ý MÌNH góc phải thẻ tiêu đề | tick; "ding" nhẹ khi qua |
| **B7a** | 46,52–50,60 | luồng 3 khối ngang→dọc: `Trình duyệt` → `Server` (tra mã) → `Trang gốc` | gói nhỏ chạy theo luồng | `b7_flow_title`, `b7_browser`, `b7_server`, `b7_target` | tiêu đề y≈340; ba khối dọc y≈520 / 680 / 840 | whoosh nhẹ theo gói |
| **B7b** | 50,60–56,00 | luồng thu gọn lên trên (y≈330–470); hai thẻ `301: vĩnh viễn` và `302: tạm thời` hiện lần lượt | thẻ 301 vào ở "ba trăm linh một", 302 ở "ba trăm linh hai" | `b7_301`, `b7_302` | thẻ 301 y≈720; thẻ 302 y≈900 | tick mỗi thẻ |
| **B7c** | 56,00–59,00 | thẻ 301 thêm `(cache được dùng lại)`; dòng `301 → lượt bấm có thể thiếu`; bộ đếm giả (chỉ biểu tượng, không số) | thẻ 302 nhạt 40%; dòng cảnh báo vào | `b7_301_cache`, `b7_301_count` | thẻ 301 y≈720; dòng đếm y≈1020 | buzz nhẹ |
| **B7d** | 59,00–61,06 | `Cần đếm → 302` + dấu `Ý MÌNH`; thẻ 302 sáng lại, 301 nhạt | highlight 302 | `b7_pick`, `b_opinion` | thẻ 302 y≈900; dòng chốt y≈1040 | thunk |
| **B8** | 61,36–64,80 (3,44 s, 2 cue chia đôi) | luồng `Yêu cầu` → khối `Cache` → khối `Kho dữ liệu`; cue 1: `Mã hay mở → cache`; cue 2: `Sửa/xoá link → xoá cache`; mũi tên nhãn `miss → đọc kho → nạp cache` | mũi tên miss chạy 1 lần; khi cue 2, khối cache nháy | `b8_hot`, `b8_invalidate`, `b8_miss`, `b8_cache`, `b8_store` | hai dòng chữ lớn y≈360 / 460 (hiện lần lượt, thay nhau); sơ đồ y≈640–1000 | tick |
| **B9a** | 65,10–70,50 | tiêu đề `Mặt trái`; ô mã ngắn 5–6 ký tự dùng chữ `aB3dE9x`, ổ khoá mở; câu nghiên cứu + dòng nguồn | ổ khoá mở sau khi chữ `quét được` hiện (khái niệm, không có quy trình) | `b9_title`, `b9_finding`, `b9_source` | tiêu đề y≈330; ô mã y≈520; câu nghiên cứu y≈720–880 (≤ 3 dòng); nguồn y≈1000 | nốt trầm nhẹ |
| **B9b** | 70,50–74,22 | khối phòng thủ 2 gạch: `Link riêng tư: cần kiểm soát truy cập` / `Kiểm tra đích / cảnh báo`; ổ khoá đóng | ổ khoá đóng; khối vào lần lượt | `b9_def1`, `b9_def2` | khối y≈760–960 (tâm 540) | tick; ổ khoá "click" |
| **B10** | 74,52–77,72 | hai khối đối xứng quanh 540: `Sinh mã không trùng` (trên) / `Tra nhanh` (dưới); nguồn nhỏ | khối vào lần lượt; mọi thứ khác mờ đi | `b10_gen`, `b10_lookup`, `b10_src` | hai khối y≈620 / 800; nguồn y≈1000 | thunk nhẹ |
| (hold) | 77,72–78,32 | giữ nguyên B10 | mờ nhẹ 0,6 s sang màn outro | — | — | không SFX |
| **Outro** | 78,32–81,12 | thẻ outro (2 dòng) + nhãn TTS | hiện cùng lúc lời; mờ về nền ở 0,3 s cuối | `outro_l1`, `outro_l2`, `tts_label` | thẻ y≈760–900; nhãn TTS y≈1000 (≥ 30 px) | giọng outro; nhạc giảm dần |

## Phần tử mỗi beat (kiểm không chồng)

Mỗi cảnh ≤ 5–6 phần tử chính nằm trên cột dọc y đã nêu, cách nhau ≥ 40 px; không phần tử nào cùng y. Nơi nhiều nhất: B1 (6: tag, thẻ dài, mũi tên, thẻ ngắn, 2 nhãn), B5b (5: pipeline thu nhỏ, nhãn mô phỏng, kết quả, dòng nhỏ 2 dòng), B7 (tách 4 cue để mỗi cue ≤ 4 phần tử). Dấu `Ý MÌNH` ở B4b/B6/B7d là con dấu góc, **lệch chủ ý** sang x≈780 cạnh dòng/thẻ (nằm trong x ≤ 900); phần chính vẫn tâm 540. Không có beat nào cần tách thêm.

## Căn giữa và an toàn

- Trục x=540 cho thẻ chính, tiêu đề, phụ đề, outro, nhãn TTS; các cụm hai khối (B10, B7 hai thẻ) đối xứng quanh 540 ngay cả khi mới có một khối. Máy tâm theo **nét mực** (`actualBoundingBox`), đo cả `letterSpacing`.
- Chữ trong x=180–900, y=250–1470; phụ đề ≤ 1440. Lệch có chủ ý duy nhất: dấu `Ý MÌNH` (xem trên).
- QA đo `(left+right)/2` = 540 ±1 px ở frame hook, mỗi beat, outro; xem frame render ở 1080×1920.

## Sơ đồ kỹ thuật cần dựng

1. **Hai thao tác (B1, B2, B7):**

```mermaid
flowchart LR
  L["URL dài<br/>https://example.com/blog/..."] -->|"1. Tạo mã"| S["mã: aB3dE9x"]
  S -->|"lưu: mã -> URL gốc"| DB[("Kho dữ liệu<br/>khoá = mã")]
  B["Trình duyệt: example.com/aB3dE9x"] -->|"2. Tra mã"| DB
  DB -->|"URL gốc"| R["Server trả redirect 301 hoặc 302"]
  R --> T["Trang gốc"]
```

2. **Ba cách sinh mã (B4–B6), mỗi cách một thẻ riêng, không hiện cùng lúc:**

```mermaid
flowchart LR
  A1["ID tăng dần: 601946852247"] -->|base62| C1["aB3dE9x"]
  A2["URL"] -->|"băm, cắt 7 ký tự"| C2["7 ký tự (có thể trùng)"]
  A3["chuỗi ngẫu nhiên"] --> Q{"đã có chưa?"}
  Q -->|"trùng"| A3
  Q -->|"chưa"| C3["dùng mã"]
```

3. **Cache-aside (B8):**

```mermaid
flowchart LR
  Req["Yêu cầu mã"] --> Ca["Cache"]
  Ca -->|hit| Out["URL gốc"]
  Ca -->|"miss: đọc kho"| St[("Kho dữ liệu")]
  St -->|"nạp cache"| Ca
```

Ghi chú hình:
- B3: dải 62 ô = 26 + 26 + 10 ký tự; 7 ô sáng ở đầu dải; không viết lại 62 ký tự đủ trên hình (ô nhỏ chỉ tượng trưng cho nhóm, nhãn `a–z A–Z 0–9`).
- B5: không hiện biểu đồ phân bố; chỉ thẻ số `15` từ `output.txt` mục 3.

## Metadata đăng bài (nháp)

- **Tiêu đề:** Rút gọn link hoạt động thế nào? Sinh mã, tra mã, 301 hay 302
- **Mô tả:** Một link dài thành mã ngắn như thế nào, và vì sao cần hai việc: tạo mã và tra mã để chuyển hướng. Ba cách sinh mã (ID tăng dần, băm URL, chuỗi ngẫu nhiên) kèm đánh đổi; mô phỏng 10.000.000 URL giả ra 15 URL trùng mã; redirect 301 và 302; cache; mặt trái về bảo mật. Số 62^7 và kết quả mô phỏng do code tự tính (seed 2026, Python 3.9.6); "đọc nhiều hơn ghi" là giả định thiết kế, không phải số đo. Ví dụ dùng example.com. Giọng đọc tạo bằng TTS (AI). *(Chân mô tả bắt buộc của series: `publisher-prep` bổ sung theo chuẩn `publish.md`.)*
- **Hashtag:** #systemdesign #urlshortener #backend #http #redirect #lap_trinh #congnghe #hoclaptrinh
- Caption thay thế (từ phương án hook 2 và 3 của script, đã có trong nội dung): "Link rút gọn chỉ 7 ký tự, vậy sao không trùng nhau?" hoặc "10.000.000 URL giả, mã 7 ký tự: mô phỏng ra 15 trùng mã."

## Ghi chú cho motion-producer

- **Thứ tự:** `render.py` đã có `vo.json`; chạy `align.py` → `words.json`, rồi chỉnh các cue con trong bảng beats (mốc ≈ ước lượng). cách đọc TTS đã nằm trong `tts_text` của `vo.json` ("ex-am-pồ", "u a eo", "ai đi", "bây sáu mươi hai", "sơ-vơ", "cát" cho cache…); phụ đề trên hình **vẫn viết `example.com`, `URL`, `ID`, `base62`, `server`, `cache`**, số bằng chữ số.
- **Kiểm nghe (cho publisher-prep/QA):** B1 "ex-am-pồ chấm com" (ASR nghe "xsamplecom"); B5 "u a eo" nghe có tự nhiên không; B7 "ri-đai-rếch hát tê tê pê" và "cát"; B9 "bờ-rút phót" (ASR nghe "vót"). Nếu đổi cách đọc thì tạo lại beat đó.
- **Số trên hình** phải khớp chuỗi trong `output.txt`: `62^7 = 3.521.614.606.208`, `decode('aB3dE9x') = 601946852247`, `10.000.000 URL → 15 trùng`. Không thêm số nào khác (không nêu kỳ vọng 14,2, không 96,5 năm, không 10:1).
- **Không hiện** tên dịch vụ, tên trình duyệt, quy trình quét, payload.
- **Beat B8 ngắn (3,44 s):** nếu QA thấy chữ hiện < 1,2 s/cue, gộp thành một dòng `Mã hay mở → cache; sửa/xoá → xoá cache` rồi báo lại để fact-check kiểm (hiện đã ghi: cảnh báo "cache cũ = đích cũ" bị bỏ, không thêm khẳng định mới).
- **Màu:** một màu nhấn tại một thời điểm; ✗ dùng ký hiệu + gạch, không chỉ màu.
- **Điểm cần báo lại script (không sửa nội dung):** không có vấn đề kỹ thuật mới. Chỉ lưu ý B4 lấy nhãn `Ý MÌNH` cho dòng "đoán được mã kế" (fact-check #9 nói có thể nâng thành FACT [S4]; chưa đổi vì VO/script giữ OPINION).

## Chữ mới cần delta fact-check

Chữ/ký tự xuất hiện trên hình khi dựng (video/text.vi.json, film.js) mà **không** có trong bảng "Chữ trên màn hình" ở trên. Đều trung tính (nhãn, ký tự minh hoạ), không thêm khẳng định kỹ thuật; cần fact-checker xác nhận hoặc bảo bỏ.

| Cảnh | Chữ | Ghi chú |
|---|---|---|
| B8 | `Yêu cầu` | tên khối đầu của sơ đồ cache-aside (có trong bảng Beats ở trên nhưng không có trong bảng "Chữ trên màn hình"); hai khối còn lại là `Cache` và `Kho dữ liệu` |
| B6 | `q7Zk0Pe` rồi `M4tH8wC` | hai chuỗi 7 ký tự **ngẫu nhiên giả** trong hàng ô "chuỗi ngẫu nhiên" (không lấy từ `output.txt`, không phải mã thật); chuỗi đầu bị vòng "đã có chưa?" báo trùng, chuỗi sau qua |
| B3 | 62 ký tự a–z A–Z 0–9 xếp thành lưới (mỗi ô một ký tự) | ký tự từ bảng alphabet; thứ tự a–z, A–Z, 0–9 theo lời đọc (khác thứ tự 0–9, a–z, A–Z trong `output.txt` mục 1; quy ước, không ảnh hưởng số) |
| B9 | `aB3dE` (5 ô, đầu của mã minh hoạ) | minh hoạ "token 5–6 ký tự"; chỉ là năm ký tự đầu của `aB3dE9x`, không có quy trình quét |
| B10, outro | hàng 7 ô `aB3dE9x` (trang trí, lặp lại mã ở hook) | chỉ lặp mã đã dùng |
| Mọi cảnh có số khoá | ký tự nhiễu (glyph noise) vài khung hình trước khi khoá | hiệu ứng, không phải nội dung |
