# TREATMENT — SWE-14 "N+1 query âm thầm làm API chậm" (Lemo-Opuscar, style `pen-plotter`, 1080×1920, 30 fps)

Viết trước khi đọc `styles/pen-plotter/DEMO.md` (DIRECTOR §4). Lời đọc cố định: `vo.json` 75,6 s kể cả outro (VO kết thúc 72,2 s; outro 72,8–75,6 s) + giữ 1,2 s lúc tắt đèn = 76,8 s (render lại 2026-12-10 sau khi sửa phát âm "API": nhịp 1 dài thêm 0,40 s, mọi mốc sau dời +0,40 s). Chữ/số theo `storyboard.md`; chuỗi số và SQL do `research/code/onscreen_pen.py` sinh (`tools/make_onscreen.py` chạy lại và assert).

## 0. Style
Brief chọn `pen-plotter`; giữ. Lý do hợp: "một truy vấn = một nét bút" khớp ý "đếm số truy vấn". Thứ tự bút vẽ là thứ tự lập luận (STYLE §1): sổ truy vấn sáu nét, rồi 21 nét, rồi một và hai nét. Không đo thời gian (bút không có "tốc độ thật" nào gắn với tốc độ database; bài nói rõ "không đo thời gian"). Chưa dùng ở 5 tập gần nhất (SWE-06 circuit-board, IT-11 iso-infographic, … EXP-05 visual-investigation); khác SWE-02..06 và SWE-11..15 kia (oscilloscope-math, countdown, pip-simulation, brick-toy là phần của các tập đó).

## 1. Ba cấu trúc ứng viên
**A. Sổ truy vấn, mỗi nhịp một tờ cuộn dưới dầm (chọn).** Mỗi truy vấn là một nét: nét dài = lấy danh sách, nét ngắn = một truy vấn con. Hook đã in đủ sáu nét + con số; bút đi lại nét đậm lên. Các nhịp sau: SQL thật → định nghĩa N+1 (khoanh bút đỏ) → hai cột nét 6 và 21 → một nét (JOIN) và hai nét (IN) → bảng tên hàm → bộ đếm nét.
**B. Một tờ dài, một đường nét nối mọi nhịp.** Đẹp nhưng mỗi nhịp có bảng/code riêng; loại.
**C. Hai tờ cạnh nhau (N+1 và 1 hoặc 2 nét).** Hai cột 720 px không đủ cho SQL 38 ký tự; loại.

## 2. Logline và cung
*Cùng một danh sách, bút phải nhấc xuống sáu lần; gộp lại thì chỉ cần một hoặc hai.* Setup (0–7,3 s): hook đủ thông tin, bút đậm lại sáu nét và số 6. Giải thích (7,6–25,4): sáu câu SQL thật bị gạch từng câu; **đổi sang bút đỏ**, khoanh N+1 (phát hiện duy nhất: tên của vấn đề). Cái giá (25,7–35,8): cột 6 nét và cột 21 nét. Cách giảm (36,1–62,4): một nét, hai nét; bảng tên hàm hai thư viện, đánh đổi và "profile trước". Phát hiện (62,7–71,8): ý kiến "Theo mình" tách khỏi sự kiện `set_trace_callback`; bộ đếm sáu nét. Kết: tờ trắng, lời follow, tắt đèn.

## 3. Khác demo (≥ 4/6 mục)
| Mục | Demo (8848.86) | Phim này |
|---|---|---|
| Tài liệu | bản đồ đường đồng mức từ dữ liệu độ cao thật | sổ truy vấn: nét = truy vấn; SQL thật do code sinh; không dữ liệu địa hình |
| Cách mở | bút chọn từ giá, cận cảnh | tờ đã in đủ thông tin, nhìn rộng từ khung 0; bút đậm lại sáu nét và số 6 |
| Cách kết | con số hero + kéo ra toàn bàn | tờ trắng, bút đen viết lời follow, bút về giá, tắt đèn |
| Đường máy ảnh | 3D, góc thấp/macro | top-down cố định, tờ cuộn dưới dầm, trôi ×1,012 trong mỗi tờ |
| Mực | nâu / xám / đen / đỏ | chàm (truy vấn) / đen (khung, chữ) / xám (nét in sẵn) / đỏ son (chỉ để khoanh N+1) |
| Nhạc | 120 BPM, D major, mỗi bút một họ nhạc cụ | 88 BPM, A dorian thưa; marimba cho bút chàm, glockenspiel khi bút đỏ chạm giấy, vibraphone cho bút đen |

## 4. Quyết định kỹ thuật và chỗ lệch STYLE (phải biết)
- Thư viện Lemo ở máy này không có engine/demo của style (chỉ STYLE.md, DEMO.md, style.json). Dùng engine canvas 2D đã viết cho ALG-06 (`engine.js`), `film.js` viết lại cho tập này. Không có 3D, bóng đổ, độ sâu trường, macro.
- Chữ: Inter + IBM Plex Mono (OFL, có tiếng Việt), bút "viết" bằng quét lộ chữ; đây là chữ đặc, không phải nét đơn như STYLE §4. Phụ đề burned-in là thẻ giấy y≈1372 (yêu cầu của dự án).
- 30 fps theo STYLE §5. Động học: bút xuống 700 px/s, chữ 240 px/s, bút lên 1750 px/s; đoạn dài hơn khung lời thì chia đoạn (jump-cut time-lapse, tối đa ×1,5 tốc độ thật, tiếng gõ gỗ ở mỗi cú nhảy). Tờ in sẵn là "lượt vẽ trước đã cắt".
- Hai lần đổi bút (chàm→đỏ→chàm) ở nhịp 3 và chàm→đen ở outro, rút ngắn so với 2–4 s thật (nén).
- Chữ nhỏ ≥ 30 px; code SQL mono 30 px (38 ký tự = 684 px, vừa khung 720). Nhãn "Ví dụ giả định" cố định ở đầu mọi tờ 0–4 (nhịp 1–5), có trong hook từ khung 0.

## 5. Cảnh
| Nhịp | Tờ | Hành động của bút |
|---|---|---|
| 1 hook | tiêu đề, nhãn giả định, "5 bài viết + tác giả", sổ 6 nét in xám, "1 + 5 = 6 truy vấn" | đậm lại 6 nét (1 dài, 5 ngắn) rồi nét viết lại số 6 |
| 2 | khung 6 câu SQL (do code sinh) | gạch dưới từng câu theo lời; viết lại công thức |
| 3 | tờ định nghĩa | viết "N bản ghi → N+1 truy vấn"; **bút đỏ** khoanh N+1; viết "5 bài → 6", "20 bài → 21" |
| 4 | tiêu đề tăng theo N, nhãn "không đo thời gian" | cột 6 nét, cột 21 nét, hai con số |
| 5 | dòng N+1 in sẵn | viết "JOIN: 1 truy vấn" + 1 nét; "IN: 2 truy vấn" + 2 nét; "cùng kết quả" |
| 6 | bảng Django / SQLAlchemy × JOIN / IN | gạch dưới bốn tên hàm theo lời; viết "Có đánh đổi: profile trước" |
| 7 | trống | viết "Theo mình: …", `set_trace_callback`, 6 nét đếm |
| 8 outro | tờ trắng | bút đen viết lời follow; nhãn TTS in sẵn; bút về giá; tắt đèn từ 73,4 s |

## 6. Âm thanh
Tiếng máy từ sự kiện mỗi khung (tốc độ bút → cao độ bước, bút xuống → cào, tick khi thả, tick nhỏ khi nét ngắn, gỗ mỗi cú nhảy, clack ở giá bút, cấp giấy). Nhạc 88 BPM, sample CC0 của thư viện (marimba, vibraphone, glockenspiel, contrabass pizz.), ≈ 14 dB dưới lời, duck −10/−6 dB. Lặng thật trước bước ngoặt: nhạc tắt từ lúc đổi sang bút đỏ đến khi bút đỏ chạm giấy (nhạc + foley bị tắt; còn nền phòng).
