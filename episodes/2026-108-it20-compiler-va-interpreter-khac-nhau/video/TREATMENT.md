# TREATMENT — IT-20 "Compiler và Interpreter khác nhau?" (Lemo-Opuscar, style `sketchnote`, 1080×1920, 24 fps)

> Viết **trước** khi mở `DEMO.md` của style (DIRECTOR §4). Mốc giây lấy từ `assets/audio/vo.vi/vo.json` (lời đọc 58,94 s, tổng 61,74 s kể cả outro; TTS render lại 2026-12-08: PyPy đọc "pie pie", machine code đọc liền "machine-code") và `words.json` (Whisper); mốc chính xác theo từ nằm ở `timeline.json` do `tools/prepare.py` sinh. Phim = 61,74 s + đuôi 1,5 s = **63,24 s**.

## 0. Chọn style: giữ `sketchnote` (không đổi), ba chỗ lệch có chủ ý

Brief gợi ý `sketchnote`; xét `STYLE.md` với nội dung (code 3 dòng, listing bytecode, hai ô so sánh, chuỗi hộp nối mũi tên):
- **Hợp**: STYLE nói "a question answered across a page", hộp bo tròn + mũi tên đặc + banner đánh số là ngữ pháp sẵn có cho chuỗi source → compiler → bytecode → VM; một màu vàng làm "sợi chỉ" cho file source code; chữ viết tay từng nét khiến code và lỗi đọc như ghi chú, không như màn hình. Style chưa dùng ở IT-11…IT-24 (ngoài danh sách đã dùng).
- **Lệch 1 — phông.** Kalam / ZCOOL KuaiLe của demo không có chữ Việt. Dùng **Mali Bold** (tiêu đề/từ khoá, chữ tay đậm) và **Patrick Hand** (ghi chú, code, phụ đề; đều SIL OFL, có đủ dấu tiếng Việt). Xương nét sinh lại bằng `tools/skeleton.py` (230 glyph mỗi phông). Không có dòng chữ Hán.
- **Lệch 2 — code bằng chữ tay.** STYLE chỉ có "hand lettering". Code (`print('dong 1')`, `LOAD_CONST`) viết bằng Patrick Hand (cách ký tự 1,06), **không dùng phông mono** nên không có ligature; dòng code vẫn đọc rõ ở 46 px. Từng token lấy từ máy (`tools/onscreen.py`), không gõ tay.
- **Lệch 3 — mở đầu đã viết sẵn.** STYLE: "everything is drawn in front of you". Luật bắt buộc của kênh: frame đầu phải hiện đủ thông tin. Nên khối hook A được coi là *đã viết xong trước phim* (`t0 = −10 s`); bút chỉ **thêm nét nhấn** theo lời (vệt xám dòng 1–2, vòng quanh dòng 3, mũi tên, gạch dưới, vòng vàng "vì sao?").

| Mục | Giá trị |
|---|---|
| Khung / fps | 1080×1920, **24 fps** (chuẩn thư viện, STYLE không đặt fps riêng) |
| Giọng | Hải Đăng (TTS, VieNeu); nhãn "Giọng đọc tạo bằng TTS (AI)" viết ở khối cuối |
| Màu | giấy ngà `#fbfaf6`, mực `#1e1e22`, marker xám 3 độ, **một vàng**: dùng cho (1) banner, (2) mũi tên đặc, (3) hộp "source code" = sợi chỉ file nguồn, dòng 3 sai của hook, và 3 chữ trả lời ở khối cuối. Không dùng đỏ cho lỗi |
| Khoảng lặng thật | S1 39,12–39,46 s (trước khi lặn vào bytecode), S2 59,54–60,14 s (trước outro; sau đó hợp âm kết) |
| Bố cục | một dải giấy dọc, 7 khối cách nhau 1750 px; mọi khối đối xứng quanh x = 540 |

## 1. Ba cấu trúc ứng viên

**A. Hai cột "Compiler | Interpreter" cạnh nhau, rồi CPython ở giữa.** Đúng sơ đồ trong script, nhưng khổ dọc chỉ cho 360 px mỗi cột: chữ dưới mức đọc. Loại.

**B. Một cuộn dọc, câu hỏi trả lời từ trên xuống, quay lại ví dụ rồi lặn vào chi tiết (chọn).** Mở bằng ghi chú ví dụ đã đầy đủ; giật máy xuống từng khối: COMPILER → INTERPRETER → CPython (chuỗi 4 hộp, máy đi theo bút xuống) → quay lại ví dụ (hai ô lỗi) → **lật ngược lên hộp "bytecode" và lặn vào cửa sổ nhỏ** để thấy hai dòng `dis` → nhiều cách cài đặt → ba chữ chốt. Mỗi khối một chuyển động chính; sợi chỉ vàng "source code" đi qua B, C, D.

**C. Một "con đường" ngoằn ngoèo (bản đồ).** Thân thiện với sketchnote nhưng nội dung là danh sách khái niệm chứ không phải hành trình; người xem điện thoại khó bám đường uốn. Loại.

**Chọn B**: (1) vòng "câu hỏi → trả lời → quay lại câu hỏi (khối E) → chi tiết (bytecode)" khớp đúng mạch script; (2) cú lặn là nơi chữ nhỏ chỉ đọc được khi tới gần, hợp native move "dive into an icon"; (3) dọc 9:16 dùng hết chiều cao tự nhiên.

**Logline.** Một file Python ba dòng không in gì; ta đi xuống trang ghi chú để thấy compiler dịch, interpreter chạy, CPython làm cả hai, rồi lặn vào hộp bytecode để thấy bằng chứng.
**Cung.** Mở (0–7,6 s hook đầy đủ) → thiết lập (7,9–27 s: ba khối khái niệm) → **bước ngoặt** (28–39 s quay lại ví dụ; im lặng S1; 39,9–46 s lặn vào bytecode) → mở rộng (46,4–56 s) → kết (56–64 s ba chữ trả lời, im lặng S2, hợp âm).

## 2. Benchmark (học ngữ pháp, không chép)

- **Ghi đồ hoạ trực tiếp (graphic recording) ở hội nghị / bản ghi chú một trang**: banner đánh dấu từng ý, mũi tên đặc nối các bước, một màu nhấn. Học: mỗi ý một vùng trang, đủ khoảng trống chấm lưới giữa các khối. Không chép: bố cục, biểu tượng, chữ.
- **Infographic cuộn dọc kiểu tin điện thoại**: máy đi xuống theo thứ tự đọc, nén nhịp bằng giật máy. Học: mỗi khối nằm vừa khung dọc. Không chép: màu, font.

## 3. Danh sách khối

| Khối | Nhịp | Nội dung (chữ trên hình xem `storyboard.md`) |
|---|---|---|
| A | 1 | tiêu đề tập, cờ "Ví dụ minh hoạ", thẻ code 3 dòng (dòng 3 vệt vàng), ô kết quả "không in gì" + `SyntaxError: invalid syntax` |
| B | 2 | banner COMPILER; hộp source code (vàng) → mũi tên đặc → "dạng khác (thường cấp thấp hơn)"; "không chạy"; hàng `go build` → `machine code`; "dừng" |
| C | 3 | banner INTERPRETER; source code (vàng) → mũi tên → "thực thi ngay" |
| D | 4, 6 | banner CPython; chuỗi source code → compiler → bytecode → virtual machine (compiler, VM tô xám đậm); hộp bytecode chứa cửa sổ nét đứt, nơi cú lặn viết `dis.dis(code)` + 2 dòng listing + nhãn Python 3.13 |
| E | 5 | cờ "Ví dụ minh hoạ", ghi chú "Trong thử nghiệm của mình, file chạy trực tiếp"; ô "Lỗi cú pháp" (trống); ô "Lỗi lúc chạy" (`dong 1`, `ZeroDivisionError`) |
| G | 7 | "Một ngôn ngữ, nhiều cách cài đặt"; ô Python → CPython / PyPy; "JIT = dịch trong lúc chạy" |
| H | 8, outro | khung ba dòng "compiler: dịch / interpreter: chạy / CPython: cả hai" (vệt vàng theo lời); nhãn TTS |

## 4. Danh sách cảnh quay (máy)

| Giờ (s) | Khung | Máy | Vì sao |
|---|---|---|---|
| 0–7,25 | A, zoom 1,0→1,02 | giữ, đẩy rất nhẹ | thông tin đủ trong khung từ frame 0 |
| 7,25–7,95 | A→B | **giật (whip)** xuống giấy trống | "câu trả lời nằm ở…": nhảy sang khái niệm |
| 7,95–17,2 | B, 1,0→1,04 | giữ, đẩy nhẹ | định nghĩa compiler, ví dụ go build |
| 17,2–17,85 | B→C | trượt (pan) | cùng mạch |
| 17,85–20,75 | C | giữ | interpreter ngắn (2,7 s lời) |
| 20,75–21,4 | C→D | giật xuống | "thực tế hay kết hợp cả hai" |
| 21,4–25,6 | D, zoom 1,3 | **máy đi theo bút xuống** chuỗi hộp (cố định x = 540, chỉ đổi y) | ride the pen (dọc) |
| 25,6–26,2 → 27,5 | D toàn chuỗi, zoom 1,0 | kéo ra, giữ | thấy trọn chuỗi ≥ 1,3 s |
| 27,5–28,1 | D→E | trượt | "quay lại ví dụ" |
| 28,1–38,7 | E, 1,0→1,03 | giữ | hai ô lỗi cùng một khung để so sánh |
| 38,8–39,5 | E→D | **giật ngược lên** | "muốn xem bytecode" |
| 39,9–41,0 | D → cửa sổ trong hộp bytecode | **lặn** zoom 1,0→2,5 (tâm cố định theo điểm neo) | chữ nhỏ chỉ đọc khi lại gần |
| 41,0–45,6 | cửa sổ, 2,5× | giữ | đọc listing và nhãn bản Python |
| 45,6–46,4 | D→G | giật xuống | "cùng một ngôn ngữ…" |
| 46,4–56,0 | G | giữ | cây Python → CPython/PyPy, JIT |
| 56,0–56,6 | G→H | giật xuống | "Nhớ nhé" |
| 56,6–64,44 | H, 1,0→1,03 | giữ (≥ 5 s sau chữ cuối) | đọc ba nhãn, nhãn TTS |

## 5. Bản đồ nhịp (cue map)

- **Nhạc**: D trưởng, 92 BPM (một phách 0,652 s). (a) 0–7,6 s marimba thưa + kalimba tại "dòng 3"; (b) mỗi khối một hợp âm: D, A (B) · Bm (C) · G, A (D) · Bm, Em (E, giọng "lỗi"); ba nốt glockenspiel đi xuống đúng lúc nói compiler → bytecode → máy ảo; (c) **S1** im lặng thật, rồi vibraphone kéo dây giữ nốt suốt cú lặn (thoáng, không nhịp); (d) D, A (G); (e) 56,5–59,5 s glockenspiel leo, **S2** im lặng thật, hợp âm harp + vibraphone + glockenspiel ngân qua outro.
- Foley: nét bút, chữ, marker theo từng nét (events.json); gió giấy ở 8 cú máy. Mọi cú giật/lặn có tiếng.
- Lời ≥ 14 dB trên nhạc (RMS khi có lời); bút ≈ 9 dB dưới lời.

## 6. Bảng âm thanh

| Đoạn | Nền | Foley chính | Nhạc |
|---|---|---|---|
| 0–7,6 | tiếng phòng nhỏ | vài nét nhấn | marimba thưa, kalimba |
| 7,9–20,7 | phòng | bút, chữ, gió giấy | arp marimba + pizz, đổi hợp âm mỗi khối |
| 21–27 | phòng | bút, chữ | thêm 3 nốt glockenspiel đi xuống |
| 27,5–39,1 | phòng | bút, chữ | Bm → Em |
| 39,12–39,46 | **S1: chỉ tiếng phòng nền rất nhỏ → im** | không | không |
| 39,9–46 | phòng | gió lặn, chữ nhỏ | vibraphone kéo dây, giữ nốt |
| 46,4–56 | phòng | bút | D, A |
| 56–59,5 | phòng | chữ, marker | G, D, glockenspiel leo |
| 59,54–60,14 | **S2: im** | không | không |
| 60,16–64,4 | phòng | nét nhãn TTS | hợp âm kết ngân |

Mẫu: marimba, harp, glockenspiel, vibraphone, kalimba, cello pizz (sample CC0/miễn phí theo LICENSE từng thư viện, ghi ở `CREDITS` và `assets/LICENSES.md`). Chuẩn hoá: `scripts/loudnorm.py` **đúng một lần** (mux ra PCM, không chuẩn hoá ở bước mux), `LOUDNORM_TP=-2,5`.

## 7. Chữ và phụ đề

- Chữ trang: Mali Bold (tiêu đề, từ khoá, 44–56 px) và Patrick Hand (ghi chú/code, 36–46 px); nhỏ nhất 36 px ở zoom 1; chữ vi mô trong cửa sổ bytecode 17–22 px trên trang, **≥ 42 px sau cú lặn 2,5×**. Số bằng chữ số.
- Phụ đề: mảnh giấy dán băng dính, Patrick Hand 42 px, ≤ 2 dòng × 30 ký tự, mỗi cụm ≥ 1,5 s, đáy y = 1440; căn theo tâm nét mực quanh x = 540; outro (26 cue) cũng burn (đổi 2026-12-08, m5).
- Căn giữa: tâm nét mực (độ sáng < 85) đo trên khung mp4 xuất ra, `tools/measure.py --mp4`; nhóm chữ căn theo `actualBoundingBox`.

## 8. Chỗ lệch khỏi STYLE (có chủ ý, đã nêu ở §0 và ở storyboard)

1. Khung dọc, dải giấy dọc, ghi chú viết sẵn lúc mở.
2. Phông Việt thay Kalam/ZCOOL; không dòng Hán.
3. Code bằng chữ tay.
4. Cú lặn 2,5× (không 10–15×): chữ trong cửa sổ phải nằm trong vùng an toàn x 180–900, nên cửa sổ rộng 280 px trang → 700 px màn hình. Hai mép hộp bytecode bị cắt ở cú lặn (ghi trong storyboard).
5. Mô-típ "cưỡi bút" thực hiện bằng máy đi xuống theo thứ tự bút vẽ (không theo một đường nét liên tục).

## 9. So với DEMO (điền sau khi đọc `DEMO.md`)

| # | Khía cạnh | Demo làm | Phim này làm | Kết luận |
|---|---|---|---|---|
| 1 | Cấu trúc | một con số + câu hỏi → tiêu đề → hành trình theo sợi giọt vàng qua các khối ngang → kéo ra cả trang | câu hỏi mở bằng ví dụ có sẵn → các khái niệm → **quay lại câu hỏi** → lặn chi tiết → chốt; sợi chỉ là file source | khác |
| 2 | Mở đầu | cận cảnh cái thìa, giọt rơi | ghi chú đã viết đầy đủ (code + kết quả), bút chỉ thêm nét nhấn | khác |
| 3 | Cú đặc trưng | cắt khớp hình (hoa → dạ dày ong) | giật ngược lên rồi lặn vào cửa sổ trong hộp bytecode | khác (cùng có "lặn", khác cơ chế) |
| 4 | Đường máy | một trang ngang, đi trái → phải, cuối kéo ra toàn trang | dải dọc, đi xuống, một lần giật ngược, không kéo ra toàn trang | khác |
| 5 | Nhạc | F trưởng 100 BPM, marimba + pizz cello, kết hợp âm harp | D trưởng 92 BPM, hợp âm đổi theo khối, vibraphone kéo dây trong cú lặn, hai khoảng lặng thật; cùng thư viện mẫu nên âm sắc gần | khác một phần |
| 6 | Kết | kéo ra cả trang + vòng vàng quanh "1/12" + thẻ cuối | khung ba chữ trả lời sáng vàng lần lượt; im lặng; hợp âm; nhãn TTS; không kéo ra | khác |

**Tổng: 5/6 khác (1, 2, 3, 4, 6), mục 5 khác một phần.** Đạt ≥ 4/6. Rủi ro: cùng có "lặn" và cùng bộ mẫu nhạc.
