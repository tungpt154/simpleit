# TREATMENT — ALG-01 "Vì sao 0.1 + 0.2 != 0.3?" · style Dark Tech Keynote (`dark-keynote`)

- **Khung:** 1080×1920, 24 fps (fps là bất biến của style; tiền lệ Lemo 24 fps của Đình Sinh, docs/04). Căn giữa x=540 (CLAUDE.md luật 10). Safe zone: trên 250, dưới 450, phải 180 ⇒ cụm chính đối xứng x=180–900.
- **Nội dung cố định:** `script.vi.md` v1.3 (fact-check passed), lời đọc `assets/audio/vo.vi/` (Hải Đăng), mốc thời gian `vo.json`. Phim không thêm khẳng định kỹ thuật nào ngoài script; mọi chữ trên hình mới phải qua delta fact-check.
- **Bỏ:** chip "ALG · 01" (người dùng yêu cầu 2026-11-28). Phụ đề hiện số bằng chữ số (`0.3`, `64 bit`).

## 1. Ba cấu trúc ứng viên

1. **Lặn xuống rồi nổi lên (zoom ladder).** Con số trên màn hình → chữ số `4` lạc → bên trong là dãy bit → dãy bit lặp mãi bị cắt → nổi lên lại REPL với cách so sánh đúng. Một trục dọc rõ ràng, hợp khung 9:16.
2. **Hai cửa sổ song song (side by side).** Cửa sổ "==" và cửa sổ "isclose" chạy song song từ đầu, cửa sổ trái chìm dần trong lỗi. Rõ trade-off nhưng lộ đáp án quá sớm: mất bước ngoặt.
3. **Đếm ngược checklist.** Năm mục kiểm tra (nhị phân, lặp, gần đúng, so sánh, Decimal) tick dần. Dễ làm nhưng thành liệt kê, không có nhân vật hay bước ngoặt.

**Chọn #1.** Nó có một nhân vật (chữ số `4`), một mục tiêu (người xem muốn biết `4` từ đâu ra), một bước ngoặt (`False` → `True`). Trục lặn và nổi tận dụng chiều dọc 9:16, và phần kết lặp lại cảnh mở đầu.

## 2. Logline và mạch

**Logline:** Một chữ số `4` lạc cuối `0.30000000000000004` dẫn người xem lặn vào bên trong số thực, nơi `0.1` lặp mãi không hết, rồi nổi lên với cách so sánh đúng.

- **Mở (0–12s):** **con số đến trước.** Khung đầu tiên đã là `0.30000000000000004` khổng lồ, chữ `4` cuối nhấp nháy đỏ. Máy kéo lùi và lộ ra đó là kết quả của dòng `>>> 0.1 + 0.2` trong cửa sổ `python3`, gõ đúng lúc lời đọc nói. Hỏi `== 0.3` thì ra `False` (đỏ). JavaScript cũng vậy.
- **Lặn (12–50s):** zoom vào chữ `4`, cắt khớp sang "float · 64 bit · hệ nhị phân". **Cảnh chữ ký:** dải sáng `0011 0011…` chảy dọc khung 9:16, nhanh dần, rồi bị một mép khung có hạn cắt ngang như dao. Phần thừa rơi xuống và tắt. Ánh sáng quét lộ ra giá trị thật của `0.1`. Ba thẻ `0.1↑ 0.2↑ 0.3↓` xếp lên lưới, khe hở nhỏ giữa tổng và `0.3`. **Đóng băng**, im lặng.
- **Bước ngoặt (50–67s):** màu đỏ biến mất vĩnh viễn. `math.isclose` → `True` (màu nhấn lime, lần đầu xuất hiện). `Decimal("0.1")` → `Decimal('0.3')`.
- **Kết (67–83s):** quay về khung REPL mở đầu: chữ `4` vẫn đó nhưng hết đỏ, kết luận một dòng. Rồi mọi thứ tắt, chỉ còn **một ô `≈` sáng màu nhấn trên lưới trống** (kiểu kết "one tile left"), câu outro, rồi tối.

## 3. Benchmark

- **Học từ** các phim keynote phần mềm kiểu "một ý một màn hình" (sân khấu tối, một con số khổng lồ, ánh sáng quét làm lộ chữ) và các đoạn intro kiểu "zoom vào một điểm ảnh rồi lộ ra cả hệ thống": nhịp chậm–nhanh, khoảng trống lớn, một tiêu điểm mỗi khung.
- **Không lấy** tên, giao diện, font, logo, giai điệu hay cảnh cụ thể của bất kỳ hãng nào. Cửa sổ REPL vẽ theo bộ UI gốc của style: chỉ có một glyph và tiêu đề, **không** có nút đèn giao thông.

## 4. Danh sách cảnh (khung · góc · máy · thời lượng · lý do)

| # | VO (nhịp) | Khung | Máy | Lý do |
|---|---|---|---|---|
| S1 | 1 (0–5.0) | con số khổng lồ `0.30000000000000004` (JetBrains Mono, phóng to dòng REPL) lấp khung, khoá từng chữ từ nhiễu glyph theo nốt móc kép; chữ `4` đỏ | khoá máy | con số đến trước: hook bằng hình ngay frame 0 |
| S2 | 1 (tiếp) | kéo lùi liên tục, theo nấc từng ô nhịp, thành cửa sổ `python3` với dòng `>>> 0.1 + 0.2` | kéo lùi (log-space) | lộ ngược ý nghĩa của con số |
| S3 | 2 (5.3–12.5) | trung cảnh: cửa sổ Python trên, cửa sổ `node` dưới | chèn nửa giây nở ra từ cửa sổ gốc | so sánh Python và JS trong khung dọc |
| S4 | 3 (12.8–22.0) | lặn vào chữ `4` (log-zoom) + cắt khớp sang thẻ "float · 64 bit · binary64" | dive + match cut | đi vào bên trong chi tiết |
| S5 | 4 (22.3–32.7) | hàng `1/3 = 0.333…` (hệ 10) nhỏ ở trên; **dải `1/10` hệ 2 chảy dọc** từ trên xuống, khối `0011` sáng lần lượt, rồi bị mép khung cắt | đi theo dải (tilt xuống), dừng khoá ở nhát cắt | **cảnh chữ ký**; "dừng ở một số bit" là hình |
| S6 | 5 (33.0–38.7) | khối chữ mono nhiều dòng giá trị thật của 0.1 | khoá máy, ánh sáng quét lộ dần | "chỉ những gì ánh sáng đi qua mới hiện" |
| S7 | 6 (39.0–49.9) | ba thẻ trên lưới, rồi tổng và `0.3` cạnh nhau | nhìn từ trên xuống lưới → đẩy vào khe hở → **đóng băng** | cấu trúc → khoảnh khắc trước lỗi |
| S8 | 7 (51.2–59.4) | cửa sổ `isclose`, `True` màu nhấn | kéo lùi một nhịp (nhân quả) | bước ngoặt, màu nhấn lần đầu |
| S9 | 8 (59.7–67.9) | cửa sổ `decimal` | trượt ngang qua các dòng | đọc theo thứ tự |
| S10 | 9 (68.2–77.6) | quay về khung S1 (vần), dòng kết luận | quay lại khung cũ | thứ đã thay đổi: `4` hết đỏ |
| S11 | outro (78.2–83) | một dòng outro + nhãn TTS; con trỏ lime | khoá, rồi CRT-off | kết bằng một phần tử còn sáng |

Ít nhất 4 kiểu máy khác nhau: khoá, kéo lùi, dive/log-zoom, đi theo dải (tilt), nhìn từ trên xuống, đẩy vào + đóng băng, quay về khung cũ. **Cảnh chữ ký:** S5, dải `0011` bị cắt.

**Khác demo của style (DIRECTOR §11, đã đọc DEMO.md):** cấu trúc (zoom ladder, không phải tích tụ), mở đầu (con số trước, không phải con trỏ gõ tiêu đề), cảnh chữ ký (dải bit bị cắt, không phải gom lưới), đường máy, nhạc (chia nhỏ phách để tăng tốc, không phasing), kết (một ô lưới sáng, không phải con trỏ ở khung cũ). Khác 6/6; chỉ giữ chung các nước của style (freeze, light reveal, scramble).

## 5. Beat sheet (theo `vo.json`; thêm khoảng lặng trước nhịp 3 và nhịp 7)

Lời đọc giữ nguyên. Chỉ kéo dài hai khoảng lặng bằng `render.py --gap-before 3=0.8 --gap-before 7=1.3`, nên mốc từ nhịp 3 trở đi lùi lại. Mốc thật đọc từ `vo.json` sau khi chạy lại; số ở bảng trên là ước lượng.

## 6. Cue map

- Tempo **96 BPM** (0,625 s/phách), ô nhịp 4/4 = 2,5 s. Hành động chính bám phách gần nhất với từ khoá trong lời đọc (mốc từ lấy bằng ASR word timestamps).
- **Mở (S1–S3):** một nốt sine thấp mỗi ô nhịp, marimba thêm một nốt mỗi ô (additive build). Chữ số khoá trên nốt móc kép.
- **Lặn (S4–S7):** vibraphone + pad. Dãy `0011` = mẫu 4 nốt lặp (glockenspiel), **chia nhỏ phách** để tăng tốc: đen → móc đơn → móc kép, đúng lúc dải chảy nhanh dần. Ở nhát cắt, nốt cụt giữa chừng.
- **Đóng băng (cuối S7):** mọi track về 0 (digital zero) khoảng 1,3 s.
- **Ngoặt (S8–S9):** âm đầu tiên sau im lặng là một nhát felt mallet + sine rơi đúng chữ `True`. Sau đó mọi âm cùng một họ, cùng điệu thức, đặt giữa.
- **Kết:** bớt dần từng nốt (subtractive) tới còn một nốt ở outro.

## 7. Bảng âm thanh

| Đoạn | Nền | Foley chính | Nhạc |
|---|---|---|---|
| Mở | phòng yên + quạt máy rất nhỏ | phím gõ, tick con trỏ, hạt chữ số khi khoá, "glitch" lệch tông cho `4` đỏ và `False` | sine pulse + marimba build |
| Lặn | phòng + tiếng rít cao rất nhỏ tăng dần | whoosh khi dive, glass tap mỗi khối `0011`, shimmer ánh sáng quét | vibraphone, glock phasing |
| Đóng băng | 0 | — | 0 |
| Ngoặt | phòng | felt mallet + sine drop ở `True`, glass tick cùng họ ở các dòng code | một hợp âm mọi thứ đáp vào |
| Kết | phòng | CRT-off | subtractive, còn một nốt |

Ít nhất hai khoảng im lặng (trước S4 và trước S8). Âm thanh làm chuyển cảnh: J-cut shimmer trước ánh sáng S6, L-cut nốt glock chạy qua cắt S5→S6. Nhạc giảm khoảng 8 dB và foley khoảng 4 dB dưới lời đọc. Mức tổng −14 LUFS.

## 8. Phụ đề và chữ

- Phụ đề là **toast** ở giữa đáy: viên thuốc tối trong mờ, viền 1 px, chấm "đang nói" màu nhấn, Inter 500 cỡ 40 px. Mép dưới toast ở y ≤ 1470, rộng ≤ 720 (x=180–900). Giữ mỗi cụm ≥ max(1,8 s, thời gian đọc + 0,6 s). Không hiện toast khi con số khổng lồ đang là thông điệp (S2).
- Code gõ trong khung **không** lặp lại trong phụ đề, nhưng vẫn ghi vào `.srt`.
- Font: Inter (chữ, phụ đề), Inter Tight 600 (`float`, `0.1`, chữ trên thẻ), JetBrains Mono (code, nhãn, **và con số mở đầu**: S1 là dòng kết quả REPL phóng to nên giữ font của REPL; tắt ligature). Tất cả OFL, tự host trong `video/fonts/`, có subset tiếng Việt.
- Màu: nền gần đen hơi xanh, ba bậc surface, chữ ba mức xám. Màu nhấn **lime `#B7F34A`** chỉ cho lời giải (`True`, `Decimal('0.3')`, con trỏ cuối). Màu đỏ "lỗi" chỉ cho chữ `4` đỏ, `False`, phần lệch `…55511…`, và biến mất sau S7.
