# TREATMENT — SEC-01 "SQL Injection xảy ra như thế nào?" · style `ascii-crt` (CRT ASCII Terminal)

> Viết **trước** khi mở `DEMO.md` và mã demo (AGENTS.md "Treatment first"). Phần "So với demo" ở cuối được điền **sau** khi đọc demo.
> Khổ 1080×1920 · 24 fps (STYLE.md không đặt fps riêng → mặc định thư viện) · lời đọc Hải Đăng đã render (`assets/audio/vo.vi/vo.json`, tổng 84,6 s, có hai khoảng lặng thêm bằng `--gap-before 4=1.3 --gap-before 6=1.3`) · DUR ≈ 86,1 s.

## 1. Ba cấu trúc ứng viên

**A — Phát lại phiên chạy (linear session replay).** Một terminal; chạy `demo.py` → gõ chuỗi → giải thích → sửa → chạy lại. Đúng thứ tự lời đọc, nhưng đây là cấu trúc "đầu tiên nghĩ ra" của style này: phim chỉ là một đoạn log dài, không có ý hình ảnh riêng, màu và máy quay không mang nghĩa.

**B — Nhật ký hai người nói chuyện (chat log: `app` ↔ `db`).** Hai bên gõ cho nhau qua một đêm, mốc giờ làm tiêu đề cảnh. Hợp với ý "cơ sở dữ liệu nhận một chuỗi và không phân biệt được lệnh với dữ liệu". Loại: phải bịa giao thức/thông điệp hai chiều mà nguồn (S1–S5) không nói; mỗi dòng "app → db" mới là một khẳng định kỹ thuật mới cần fact-check, trái luật "không bịa".

**C — Trang hướng dẫn hệ thống (system manual).** Tiêu đề chương, sơ đồ ASCII, một trang hỏng dần. Loại: nặng chữ, trong 27 cột dọc không có chỗ cho sơ đồ, và không có chỗ cho "kết quả bất ngờ" ngay giây 0 mà hook #1 cần.

**Chọn: A, nhưng đổi gốc rễ của nó thành "màu = niềm tin" (trust), mở bằng kết quả và khép bằng "bộ đệm tràn đi, chỉ còn một dòng".**

1. **Mở bằng kết quả (hook #1).** Frame 0 đã là màn hình sau khi chạy: nhãn "Demo · dữ liệu mô phỏng", dòng mật khẩu `' OR '1'='1`, `-> True` — đủ thông tin, không cắt (quy tắc 1). Cả phim còn lại là chứng minh vì sao dòng đó có thể xảy ra.
2. **Một màu thứ hai duy nhất = "dữ liệu của người dùng".** Cả phim chỉ có hổ phách (phosphor P3). Đúng một nhịp (khi lời đọc nói "Chuỗi mình gõ…", đầu nhịp 4) chữ do người dùng gõ chuyển sang xanh băng nhạt, cùng lúc hợp âm mở ra. Từ đó **không tắt**: ở nhịp 5 (`it's`), nhịp 6 (`(n, p)`), nhịp 7 (cột "giá trị") xanh vẫn luôn là "dữ liệu"; hổ phách là "lệnh/cấu trúc". Nhịp 4 là lúc xanh bị đọc thành hổ phách (video ngược nghĩa: dữ liệu bị đọc thành lệnh); nhịp 7 là lúc xanh ở yên trong cột của nó. Màu kể chuyện, không trang trí.
3. **Kết bằng "bộ đệm tràn đi"** (variation space §11): nhịp 9, mọi chữ cuộn lên và biến mất, chỉ còn một dòng `db.execute(q, (n, p))` đóng khung (đúng mô tả script) và con trỏ — con trỏ **ngừng nhấp nháy** ở khung cuối, không tắt nguồn.

**Logline.** Một ô đăng nhập tin rằng mọi thứ gõ vào là dữ liệu; khi một dấu nháy đóng chuỗi sớm, nó đọc dữ liệu thành lệnh — rồi phiên bản mới giữ dữ liệu ở cột riêng.
**Vòng cung:** hook `True` (sai mà vẫn qua) → dựng cơ chế (f-string, chuỗi gõ vào) → **bước ngoặt = đổi màu** (dữ liệu bị đọc thành lệnh; màn hình lặng) → phòng thủ (tham số hoá, `False`, hai cột) → ranh giới (escape không đủ) → thói quen → bộ đệm tràn đi.

## 2. Benchmark

- **Alien (1979), cảnh phòng máy tính tàu và các màn hình đơn sắc** — học: văn bản gõ ra từng ký tự là *diễn xuất*; im lặng giữa các dòng; một màn hình lớn tin cậy bằng một dòng trạng thái. Không lấy: bất kỳ chữ, bố cục giao diện, tên "MU/TH/UR", phông, logo.
- **Nhạc nền analog đầu thập niên 80 (xung lạnh, drone, bộ lọc mở dần — hệ Carpenter/Vangelis)** — học: một mô-típ lặp, bộ lọc là "diễn viên", hợp âm trưởng hiếm có giá trị khi xuất hiện. Không lấy: giai điệu, tiết tấu nào của các phim đó.

## 3. Cảnh và khuôn lưới (chữ **luôn** là glyph trên lưới đơn cách; JetBrains Mono thay VT323 vì VT323 không đủ dấu tiếng Việt)

Ô lưới: rộng 0,6 em × cao 1,2 em = 1:2 (như STYLE; VT323 là 0,4 × 0,8, cùng tỉ lệ). Lưới màn hình chính **27 cột** (x 180–900 ⇒ cỡ ô ≈ 25 px; ≤ 27 ký tự/dòng code theo style.md), thay cho 80 cột của terminal ngang; mỗi cảnh chọn cỡ ô riêng (tiêu đề ~13 cột cỡ lớn; kết cấu 21 cột; v.v.). Mọi chữ trong x 180–900, y 250–1440; dải LOG ở y ≈ 1290–1440.

| # | Thời gian (s, từ vo.json) | Khuôn | Máy quay (cỡ lưới) | Nội dung |
|---|---|---|---|---|
| S1 | 0–8,86 | màn hình đầy đủ ngay frame 0 | tĩnh (kiểm chứng) → đẩy nhẹ ×1,05 ở cuối | Thanh `Demo · dữ liệu mô phỏng` (đảo sáng) · `$ python3 demo.py` · `login_vulnerable` · `- password="' OR '1'='1"` · `  -> True` (đậm, quá sáng, nhấp 1 lần theo phách). Ở "SQL Injection": gõ tiêu đề lớn `SQL Injection` (cỡ ô 54 px) bằng tiếng bàn phím, gạch `═` dưới. Con trỏ nhấp nháy |
| S2 | 8,86–18,68 | xoá màn hình (hard redraw) rồi gõ | tĩnh | Bảng `users` giả (3 dòng, nhãn "dữ liệu mô phỏng") → 5 dòng code f-string (gõ máy: đều, nhanh) → hai lần chạy `s3cret` → `True`, `wrong` → `False` |
| S3 | 18,68–24,84 | xoá, màn hình mới | **đẩy vào** ×1,08 (giới hạn bởi vùng an toàn) | `SQLite trong bộ nhớ` · gõ **tay** (nhịp lệch, ngập ngừng trước dấu nháy thứ hai) dòng `- password="' OR '1'='1"` · Enter (nặng) · `-> True` bật sáng |
| — | 24,84–26,14 | **IM LẶNG 1 (1,3 s)** | tĩnh | Chỉ còn tiếng phòng + con trỏ nhấp nháy; mọi nhạc và foley = 0 (digital zero cho nhạc) |
| S4 | 26,14–35,48 | chuỗi SQL sau khi ghép, 2 dòng | **đẩy vào một glyph**: cỡ lưới ×1 → ×13 tới dấu nháy `'` (đóng chuỗi sớm), giữ, rồi **kéo ra** về ×1,15 | `... AND password = ''` / `    OR '1'='1'`. Đổi màu duy nhất: phần người dùng gõ → xanh; rồi đảo sáng hổ phách = "bị đọc thành lệnh". Chú giải `dữ liệu` (xanh) · `lệnh` (hổ phách) |
| S5 | 35,48–44,14 | terminal, lỗi | tĩnh; **rung** tia khi lỗi (CRT physics) | `- password="it's"` · `... AND password = 'it's'` gãy tại dấu nháy (nửa sau nhảy xuống một ô) · `-> OperationalError:` / `near "s": syntax error` (đảo sáng) · tiếng BEL |
| — | 42,84–44,14 | **IM LẶNG 2 (1,3 s)** | tĩnh, lỗi đứng im | mọi thứ = 0 sau tiếng BEL; **âm đầu tiên sau lặng = degauss (thump + hum)** ở đầu S6 |
| S6 | 44,14–52,44 | xoá màn hình + degauss | tĩnh | `# DUNG: tham so hoa` + 4 dòng code tham số; `?` và `(n, p)` được tô: `?` sáng đậm (lệnh), `(n, p)` xanh (dữ liệu) |
| S7 | 52,44–61,94 | chạy lại, rồi cuộn | **cuộn** bộ đệm lên (code trôi đi), hai cột hiện | `login_safe` · `- password="' OR '1'='1"` · `  -> False` (cùng vị trí với frame 0 — **vang vọng**, hợp âm trưởng duy nhất) → cột `cấu trúc │ giá trị`; hạt chữ bay từ dòng mật khẩu sang cột phải |
| S8 | 61,94–71,6 | thẻ ghi chú đơn sắc | kéo ra nhẹ | `Escape thủ công:` / `có thể giúp, chưa đủ` · `✗ chỉ escape` · `✓ tham số hoá` (dấu, không dựa màu) · `Nguồn: MITRE CWE-89` |
| S9 | 71,6–81,8 | kết luận | **cuộn lên và xoá** tới còn một dòng; đẩy vào khung | `Luôn dùng placeholder` · `Theo mình: tập thói quen từ truy vấn đầu tiên` (2 dòng) · `Nguồn: Python sqlite3 docs` → cuộn đi; còn `┌ db.execute(q, (n, p)) ┐`; con trỏ ngừng nhấp nháy |
| S10 | 81,8–86,1 | outro, trạng thái hệ thống | tĩnh | Dải LOG gõ câu follow (chỉ ở LOG); dòng nhãn `Giọng đọc tạo bằng TTS (AI)`; giữ khung cuối 1,5 s |

Máy quay (đổi cỡ lưới): tĩnh · đẩy vào · đẩy vào một glyph · kéo ra · cuộn bộ đệm · xoá/vẽ lại cứng · degauss (trạng thái nguồn) = **7 chuyển động khác nhau**. Chuyển cảnh luôn **trên màn hình** (xoá, vẽ lại, cuộn, degauss), không cross-fade.

**Chiêu bản địa duy nhất (native move) ở đỉnh phim:** *đẩy vào một ký tự* — cả màn hình lao vào dấu nháy `'` (nhịp 4, "Dấu nháy đóng chuỗi mật khẩu quá sớm"); ký tự ấy là một bức tranh tạo từ các dấu nháy nhỏ; kéo ra để thấy nó nằm ở đâu trong chuỗi. Cùng nhịp có **đổi màu**.

## 4. Beat sheet và Cue map

Nhạc: 100 BPM (0,6 s/phách), La thứ, tổng hợp bằng numpy (saw/square PolyBLEP + bộ lọc ladder 4 cực có cutoff chuyển động + wow băng ± vài cent + reverb dài ở pad + reverb gate ở nhát), không chiptune, không dùng sample. Nhạc ≈ 14 dB dưới lời, duck −10 dB (nhạc)/−6 dB (foley). Mốc hình/âm lấy từ từ-trong-lời (Whisper) qua `tools/prepare.py`, làm tròn về lưới 1/16 (0,15 s).

| Nhịp | Nhạc | Đáy âm thanh (bed / foley chính) | Điểm rơi hình (gắn vào từ trong lời) |
|---|---|---|---|
| S1 0–8,86 | drone La1 + xung vuông 1/8 rất nhẹ, bộ lọc đóng; ở "SQL Injection" bộ lọc mở một nấc | quạt phòng, rơ-le đóng khi bắt đầu, phím gõ tiêu đề | `-> True` nhấp theo phách đầu; tiêu đề gõ trên "SQL Injection" |
| S2 8,86–18,68 | chuỗi xung 1/16 thêm một giọng mỗi câu | rơ-le đóng ở xoá màn hình; phím máy (đều); ticks teletype ở output | `s3cret → True`, `wrong → False` rơi trên "True", "False" |
| S3 18,68–24,84 | xung chậm lại, bộ lọc mở dần theo chữ gõ tay | phím cơ (click-ping-thock), Enter nặng | `True` sáng đúng nhịp "Kết quả vẫn là True" |
| **IM LẶNG 1** 24,84–26,14 | **0 nhạc**, bed chỉ còn tiếng phòng rất nhỏ | con trỏ nhấp nháy (1 tick/nhịp) | — |
| S4 26,14–35,48 | một hợp âm thứ lơ lửng; **mở thành hợp âm quãng 5 + 9 khi đổi màu** | relay, whoosh đẩy vào glyph | đổi màu trên "Chuỗi mình gõ"; đảo sáng trên "câu lệnh" |
| S5 35,48–44,14 | xung sạch, thô | **BEL** (vuông) trên lỗi, rung tia (nhiễu thấp tần) | lỗi trên "lỗi cú pháp" |
| **IM LẶNG 2** 42,84–44,14 | **digital zero** mọi lớp (kể cả tail reverb) | không gì | — |
| S6 44,14–52,44 | sau degauss, nhạc quay lại bằng một nốt pad + xung ổn định | **degauss thump + hum** (âm đầu tiên sau lặng), phím máy | `?` sáng trên "dấu hỏi chấm", `(n, p)` xanh trên "đối số thứ hai" |
| S7 52,44–61,94 | **hợp âm La trưởng duy nhất** giữ khi `-> False`; sau đó pad ngắn | foley output, tiếng hạt chữ bay | `False` trên "kết quả là False" |
| S8 61,94–71,6 | pad thưa | phím, dấu ✗ ✓ ping nhẹ | `✗`/`✓` theo "escape", "Tham số hoá" |
| S9 71,6–81,8 | bớt dần (subtractive) tới còn một nốt | cuộn (buffer) + relay | khung cuối khi hết lời |
| S10 81,8–86,1 | một nốt cuối, tail reverb | phím gõ câu follow; sau cùng chỉ còn tiếng phòng | con trỏ ngừng nhấp nháy |

Bảng âm thanh → xem mục "Sound" ở đầu `mix.py`; **mọi hàng của bảng này phải có trong mix** (kiểm ở §11).

## 5. Chữ & phụ đề

- **Phụ đề = đầu ra terminal.** Dải LOG đáy: vạch dim, thẻ đảo sáng ` LOG `, rồi `> ` + dòng **VIẾT HOA** (40 px, 24 px/ô, ≤ 28 ký tự/dòng, ≤ 2 dòng), gõ **từng từ** đúng mốc từ trong lời, giữ ≥ 1,8 s (hạn tuyệt đối ≥ 1,5 s). Cả hai dòng được căn **ngay giữa x=540 theo nét mực**; vì thế chữ không gõ dịch chuyển mà phần chưa gõ chỉ chưa hiện. Ngoài lời nói, dải LOG hiện trạng thái hệ thống (con trỏ chờ) trong hai khoảng lặng.
- **Tiêu đề** (chỉ `SQL Injection`) gõ bằng tiếng phím, gạch `═`.
- Chữ trên màn hình viết theo script/`research/code` (số bằng chữ số). Các nhãn thêm (`Demo · dữ liệu mô phỏng`, `SQLite trong bộ nhớ`, `users · dữ liệu mô phỏng`, `dữ liệu`/`lệnh`, `cấu trúc`/`giá trị`, `✗`/`✓`, `Nguồn: …`, `Giọng đọc tạo bằng TTS (AI)`) đều liệt kê ở `storyboard.md` mục "Chữ trên màn hình".
- **Không** chip mã tập; không logo; lời đọc không xử lý giọng máy (không có máy nói).

## 6. Giới hạn đã biết khi chuyển style từ ngang sang dọc (ghi trước)

- Lưới 27 cột thay 80 cột; phosphor-font = JetBrains Mono (hỗ trợ tiếng Việt) thay VT323.
- Đẩy vào bị khống chế bởi vùng an toàn x 180–900 cho chữ cần đọc: chỉ cho tràn khi phóng to **một glyph không mang chữ** (dấu nháy) và khi đó còn lại không có chữ nào cần đọc.
- Cong màn hình/vignette đối xứng quanh x=540 nên không dịch tâm; đo trên frame render.

---
(PHẦN "So với demo" sẽ thêm ở dưới sau khi đọc DEMO.md.)
