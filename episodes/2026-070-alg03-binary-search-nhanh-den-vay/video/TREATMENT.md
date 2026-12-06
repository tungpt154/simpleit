# TREATMENT — ALG-03 "Vì sao Binary Search nhanh đến vậy?" (Lemo-Opuscar, style `spreadsheet`, 1080×1920, 24 fps)

Viết **trước** khi mở `styles/spreadsheet/DEMO.md` và mã demo (DIRECTOR §4). Lời đọc cố định: `assets/audio/vo.vi/vo.json` 71,16 s (+ giữ khung cuối ≈ 1,1 s = phim ≈ 72,3 s). Mọi nội dung/chữ theo `storyboard.md` (bảng "Chữ trên màn hình"); treatment chỉ quyết **cách dựng**.

## 1. Ba cấu trúc ứng viên

**A. "Sổ cái hai cột" (chọn).** Mở bằng tuyên bố đã đủ thông tin (hai thẻ: 1.000.000 lần vs 20 lần + mã `find`), rồi sheet **cuộn** (không zoom) qua các "vùng làm việc" của cùng một bảng tính: định nghĩa 1 lần so sánh → dải 16 ô, ô hero nhảy tới `mid` → **hàng bị gập** (hidden rows) mỗi bước, ô bên dưới đi lên → code → bảng 5 / 10 / 20 / 30 và hàng 20 ô đếm → "cắt nhạc" trước điều kiện → bisect → câu chốt trong ô gộp, ô gộp nở ra thành outro. Hình chính = một dải đã sắp xếp bị cắt đi một nửa; bước ngoặt = một khoảng lặng thật trước "Nhưng có điều kiện".

**B. "Ctrl-Z".** Mở bằng đáp án (`38` ở ô 12), hoàn tác từng bước về dải đầy đủ rồi phát lại thuận. Hay, nhưng đảo thứ tự lời đọc (lời đọc kể xuôi), phải dựng cảnh lùi ngược nghĩa với "co lại còn một nửa". Loại.

**C. "Zoom ra từ một ô tới 1.000.000 hàng".** Một ô `20` kéo xa tới bức tranh một triệu hàng. Quá giống native move "pull out" của demo và không vẽ nổi 1.000.000 hàng (hình sẽ là nhiễu xám, pitfall §9). Loại.

**Chọn A** vì: (1) thông tin đầy đủ từ frame đầu (luật 1 của người dùng); (2) cuộn dọc theo "vùng làm việc" khớp trật tự lời đọc; (3) hidden rows là hình duy nhất cho "bỏ một nửa"; (4) không phải zoom lên thông tin chưa hiện; (5) camera cuộn/hop, vỏ không zoom: đủ hợp tiêu chí đọc trên điện thoại.

## 2. Logline và cung

*Một danh sách đã sắp xếp cho phép bỏ một nửa mỗi lần nhìn: một triệu phần tử chỉ cần tối đa 20 lần so sánh.*
Setup (0–10,6 s): hai con số tuyên bố + định nghĩa "1 lần so sánh". Turn (10,9–26 s): ví dụ 16 số, hàng bị gập 16 → 8 → 4 → 1, 4 so với 13; code giải thích bất biến. Payoff (36–47 s): bảng và hàng 20 ô: gấp đôi từ 1 phải 20 lần mới **vượt** 1 triệu. Thắt lại (47–61 s): *điều kiện* (sau một khoảng lặng thật): đã sắp xếp + truy cập theo chỉ số; ví dụ bỏ sót 8 và 14; `bisect` trả vị trí chèn. Kết (61–72 s): câu chốt ba ô gộp, nở thành ô outro.

## 3. Benchmark

- **Học:** hai thứ về nhịp. (a) Tờ khai thuế / bảng đối chiếu kế toán dựng cảnh bằng việc *ẩn hàng* để đọc gọn: ẩn là một cử chỉ có nghĩa. (b) Các phim đếm của Saul Bass kiểu "một con số, một nhịp": mỗi số có đúng một khoảng nhìn. Nhịp bảng phát: cắt nhạc đúng một lần ở bước ngoặt.
- **Không học:** giao diện, tên, màu, logo của bất kỳ phần mềm bảng tính cụ thể nào; vỏ vẽ tay, chung chung.

## 4. Danh sách cảnh (shot list)

Khung 1080×1920; vỏ bảng tính cố định; camera chỉ là cuộn của sheet (hop có easing) ± một "đẩy" ×1,15 ở B7b. Bố cục theo storyboard §"Phân bố".

| Cảnh | Cỡ cảnh | Máy | Dài | Vì sao |
|---|---|---|---|---|
| B1 hook | wide, khoá | khoá | 6,2 s | thông tin đầy đủ từ frame 0 |
| B2 định nghĩa | medium | hop cuộn xuống 0,45 s | 4,2 s | "một lần so sánh" là đơn vị đo của cả phim |
| B3 dải 16 | full | khoá; ô hero nhảy | 9,0 s | theo dõi mắt: low → high → mid |
| B4 gập hàng | full → close-ish | khoá; sheet co lại khi hàng gập (reflow) | 5,7 s | native move: dải co 16 → 8 → 4 → 1, camera "đi theo" (ô đi lên) |
| B5 code + dải mini | medium | hop cuộn | 9,8 s | giải thích bất biến theo từng dòng |
| B6 bảng + 20 ô | medium | hop cuộn | 10,8 s | "đếm vẽ bằng ô" là cao trào số liệu |
| B7a/7b điều kiện | medium; 7b đẩy ×1,15 | hop cuộn; đẩy | 8,8 s | bước ngoặt (sau lặng); ví dụ sai |
| B8 bisect | medium | hop | 4,4 s | một mẩu chú ý, không thêm khẳng định |
| B9 chốt | medium | hop về gần đầu | 6,6 s | "kết lặp đầu": hai thẻ hook quay lại |
| B10 outro | wide | ô gộp nở ra | 2,8 + 1,1 s | ô gộp là sân khấu |

Hai chuyển động camera khác loại ngoài cuộn: reflow hàng gập (B4) và đẩy ×1,15 (B7b); khoá có chủ ý ở B1, B3, B5, B6, B9.

## 5. Beat sheet và Cue map

Tempo **90 BPM** (1 phách = 16 khung = 0,667 s; móc kép = 4 khung = 0,167 s), 4/4, lưới tính từ 0,00 s. Mốc hành động gắn vào **từ** trong `words.json` (tên trong `prepare.py`, bảng `A`), các mốc không gắn từ lấy theo storyboard và làm tròn về lưới móc kép. Phụ đề theo bảng cue của `prepare.py` (≤ 2 dòng × 30 ký tự, ≥ 1,5 s).

- **Nhạc (office-pop, không piano/dây):** marimba + xylophone (ostinato), contrabass pizz (bass), glockenspiel (nốt nhấn), upright piano stab ở chốt; kick/hat tổng hợp từ code (không dùng kit có license cần ghi). Tiến hợp âm: Do trưởng add9 → Fa → Sol → Lam thứ; giữ tempo, **tăng độ dày** (nửa nhịp → 4 phách → móc kép): B1–B2 hai nốt/ô nhịp; B3 ostinato móc đơn; B4 mỗi lần gập thêm một lớp; B5 giữ; B6 móc kép tăng dần với 20 ô (nốt tăng cao độ mỗi ô); **B7: cắt nhạc ≈ 0,3 s ngay trước 47,40** (một lặng thật: nhạc + foley = 0, giữ lại nền phòng); âm đầu sau lặng là phím gõ của thẻ `1. đã sắp xếp`; B8 thưa; B9 xây lại, ding ở ô 3; B10 tan còn một nốt Do.
- **Lặng thật thứ hai:** giữa nhịp 8 và nhịp 9 (60,90–61,20) = khoảng nghỉ tự nhiên của lời đọc; nhạc/foley bằng 0 trong đó.

## 6. Bảng âm thanh

| Đoạn | Nền | Foley chính | Nhạc |
|---|---|---|---|
| B1 | phòng yên | tick nhấp thẻ (2,1 s, 4,4 s) | vào ở 0,00: marimba hai nốt |
| B2 | — | tick hero, blip mỗi ô nhấp | thêm bass |
| B3 | — | phím gõ từng ký tự, blip quét tăng cao độ, tick hop, ratchet gạch | ostinato móc đơn |
| B4 | — | ratchet mỗi lần gập (3, tăng cao độ), ding ở `38 = 38`, blip 13 ô | thêm lớp mỗi lần gập |
| B5 | — | tick theo dòng, phím gõ | giữ, thưa |
| B6 | — | blip 20 ô tăng cao độ, ding ô 20 | móc kép tăng dần |
| B7 | — | **lặng 0,3 s**; phím gõ; click đỏ nhỏ ở "bỏ sót" | marimba thưa, nhạc mở lại sau lặng |
| B8 | — | phím gõ, ding nhỏ ở `12` | thưa |
| B9 | — | phím gõ từng ô, ding ô 3 | xây lại không cao trào |
| B10 | — | phím gõ theo từng từ | tan, một nốt |

Nhạc ≈ 14 dB dưới lời, duck −10 dB (nhạc) / −6 dB (foley) khi có lời; −14 LUFS; limiter trần −1,9 dBFS (true peak xuất ≤ −1,5 dBTP).

## 7. Phụ đề và tiêu đề

Ô ghi chú vàng nhạt viền mực, tam giác đỏ ở góc, **căn giữa x=540**, một dòng tiếng Việt (≤ 2 × 30 ký tự), Inter 40 px; số bằng chữ số. Tiêu đề phim = ô gộp A..E ở B1 (Inter 60 px bold). Font: Inter + IBM Plex Mono (OFL), `Noto Sans Math` chỉ cho `⌊ ⌋` (Inter và Plex Mono thiếu hai glyph này; kiểm trong `BUILD-NOTES.md`).

## 8. Đối chiếu với DEMO.md (đọc SAU treatment; DIRECTOR §11)
Máy: thư viện trên máy này là sparse clone, không có `styles/spreadsheet/demo/`; đã chạy `setup.sh demo spreadsheet` (có mạng) để lấy DEMO.md, mã demo và poster; treatment viết trước khi mở chúng.

| Mục | Demo (Simpson, 52 s) | Phim này | Khác? |
|---|---|---|---|
| Cấu trúc | một bảng dữ liệu thật: tổng → mở cột ẩn → tách nhóm → nghịch lý | một thuật toán: tuyên bố → ví dụ 16 số → gập hàng → code → bảng ×2 → điều kiện → bisect → chốt | khác |
| Mở đầu | kéo xa từ ô công thức, 700 ô tô vòng | hook tĩnh: hai thẻ số + code, đủ thông tin từ frame 0 | khác |
| Bước ngoặt | cột ẩn mở ra (Unhide) | hàng gập (ẩn hàng) + lặng thật trước "Nhưng có điều kiện" | khác (cùng họ "hidden", khác hướng và nghĩa) |
| Cao trào / máy | pivot 700 ô bay; camera zoom 36–280 % | hàng 20 ô đếm + bảng; camera là cuộn từng vùng (hop), đẩy ×1,06 một lần, kéo ×0,94 một lần | khác |
| Nhạc | C trưởng 120 BPM, kit + piano, bốn nốt marimba | C add9→F→G→Am 90 BPM, marimba/xylophone/contrabass, không kit, lặng thật hai lần | khác |
| Kết | thang màu tràn sheet rồi ô gộp thẻ kết | ô gộp mở rộng thành outro, không thang màu | gần (cùng "merged cell as stage") nhưng không có thang màu |

5/6 mục khác (kết là mục gần nhất). Poster của demo: đối chiếu bằng mắt `~/lemo-opuscar/styles/spreadsheet/poster.jpg` (nền kéo xa, ảnh thang màu) với `exports/poster.jpg` (bảng, thẻ, đếm 20 ô).
