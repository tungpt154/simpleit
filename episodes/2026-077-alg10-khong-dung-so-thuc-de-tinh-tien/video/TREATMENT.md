# TREATMENT — ALG-10 "Vì sao không nên dùng số thực để tính tiền?" (Lemo-Opuscar, style `sketchnote`, 1080×1920, 24 fps)

Viết trước khi mở `styles/sketchnote/DEMO.md` (DIRECTOR §4). Lời đọc cố định: `assets/audio/vo.vi/vo.json` 82,68 s (+ giữ 1,2 s = phim 83,88 s). Chữ trên hình theo `storyboard.md`.
**Chọn style:** `sketchnote` hợp (ứng viên đã gán): nội dung là chuỗi ghi chú nối nhau (nguyên nhân → hai cách → làm tròn → đơn vị), mỗi nhịp một khối có dải số thứ tự màu vàng; bút viết ra từng ký tự hợp với việc "xem số thập phân hiện ra từng chữ số". Font của demo (Kalam Bold) thiếu tiếng Việt → dùng **Itim** (chữ đậm) + **Patrick Hand** (ghi chú, code chép tay), cả hai OFL, đủ dấu tiếng Việt; xương glyph tạo lại bằng `tools/skeleton.py`.

## 1. Ba cấu trúc ứng viên
**A. Cuộn giấy dọc (chọn).** Một tờ giấy chấm dài; 10 khối xếp dọc, mỗi khối một nhịp lời đọc; máy chạy dọc theo trang (pan; whip ở chỗ đổi chủ đề; ride the pen ở chuỗi 57 chữ số; đẩy nhẹ tới câu chốt). Hợp khung dọc 9:16 và thứ tự lời đọc; chữ luôn đủ cỡ (≥ 30 px), không cần phóng to.
**B. Poster một trang rồi kéo xa.** Phải thu cả 9 nhịp vào một khung dọc: chữ còn < 20 px, vi phạm cỡ chữ; còn giống demo (pull-back poster). Loại.
**C. Trước/sau chia đôi trang (float | số nguyên/Decimal).** Khung dọc hẹp, hai cột chữ ≤ 330 px; code 34 ký tự không vừa. Loại.

## 2. Logline và cung
*Số tiền cần chính xác thì đừng để float lưu gần đúng: lưu số nguyên đơn vị nhỏ nhất hoặc Decimal từ chuỗi, và chọn cách làm tròn như một quyết định nghiệp vụ.*
Setup (0–8 s): hook = hai dòng code + kết quả `0.30000000000000004`, `False`, nhãn "ví dụ giả định" giữ suốt phim. Turn (32–42 s): Decimal đúng với chuỗi, **sai** với float `Decimal(0.1)` (lặng thật trước "nhưng truyền thẳng float"). Payoff (49–59 s): bảng 7.325 bốn mode, ba lặng thật. Kết (72–83 s): câu chốt, bút khoanh "quyết định nghiệp vụ", máy đẩy nhẹ, rồi outro + nhãn TTS.
**Sợi chỉ vàng:** số `0.1` — mỗi lần xuất hiện được quệt vàng (hook, nguyên nhân, `Decimal("0.1")`, `Decimal(0.1)`); vàng còn dùng cho dải băng đánh số và mũi tên dày; không dùng vàng chỗ khác.

## 3. Khác demo (ít nhất 4/6)
| Mục | Demo "How Bees Make Honey" | ALG-10 |
|---|---|---|
| Cấu trúc | hành trình một giọt vàng trên trang ngang | cuộn dọc 10 khối, sợi vàng là số 0.1 |
| Mở đầu | một icon cận cảnh + một số lớn | hook đủ thông tin: tiêu đề + 2 dòng code + kết quả, nhìn trọn khung |
| Khoảnh khắc đặc trưng | shape match cut, dive vào icon | ride the pen trên 57 chữ số + lặng thật trước bước ngoặt |
| Máy | dive 14×, match cut, pull-back 0,84× | pan dọc, 3 whip, ride (1,06×), đẩy nhẹ 1,08×; không dive, không pull-back |
| Nhạc | Fa trưởng 100 BPM, marimba nhịp tư, cello pizz | Rê trưởng 112 BPM, kalimba/marimba, vibraphone kéo dây sau lặng, harp chốt |
| Kết | kéo xa thành poster + vòng vàng quanh 1/12 | bút khoanh "quyết định nghiệp vụ", máy trượt xuống khối outro + nhãn TTS |
→ khác 6/6 (phần hình thể "bút, dạ xám, một vàng, chữ viết tay theo xương glyph" giữ nguyên theo STYLE.md).

## 4. Benchmark
Học: ghi chú đồ hoạ trực tiếp (graphic recording): dải băng số thứ tự, khung bo góc, mũi tên dày, một màu nhấn. Không học: bố cục, biểu tượng, chữ viết, nhạc của bất kỳ tác phẩm nào.

## 5. Danh sách cảnh (khối = nhịp lời đọc; thời điểm theo `timeline.json`)
| Khối | Giây | Hình | Máy |
|---|---|---|---|
| 1 hook | 0–8,2 | (hook viết sẵn từ khung 0) dải tiêu đề 2 dòng; hộp code: `print(0.1 + 0.1 + 0.1)` → `0.30000000000000004` (khoanh chữ số `4`), `print(0.1 + 0.1 + 0.1 == 0.3)` → `False`; "chạy thử · Python 3.9.6" | tĩnh 1,00→1,03 |
| 2 nguyên nhân | 8,5–17,5 | `float = nhị phân` ⇒ (mũi tên vàng) `0.1 chỉ lưu gần đúng`; ghi chú; "không phải bug của Python"; chip "đã nói ở tập 0.1 + 0.2" | whip vào |
| 3 không đảm bảo | 17,6–21,5 | thẻ float `1.000.000 × 0.10 = 100000.00000133288` + hai nhãn "một máy / một lần chạy · Python 3.9.6"; thẻ số nguyên cent; giỏ 5 mục | pan |
| 4 cách 1 | 21,8–32,3 | `19.99 ⇒ 1999 cent`; `cents`; `True`; `10000 cent / 3 = 3334 + 3333 + 3333` | pan, đẩy 1,04 |
| 5 cách 2 | 32,6–42,0 | Decimal từ chuỗi; ✓ `Decimal("0.1")` · ✗ `Decimal(0.1)`; 57 chữ số 3 dòng, phần lệch tô xám | whip; **ride the pen** 1,06× |
| 6 không tự làm tròn | 42,3–48,7 | `Decimal(1) / Decimal(3)` → 28 chữ số 3; vạch cắt sau `0.33`; `.quantize(Decimal("0.01"))` | pan, đẩy 1,05 |
| 7 quyết định nghiệp vụ | 49,0–59,2 | bảng `Decimal("7.325")` × 4 mode; ví dụ giả định 3 × 0.35, phí 8%: 0.09 vs 0.08 | whip |
| 8 đơn vị nhỏ nhất | 59,5–71,9 | bảng USD 2 · EUR 2 · VND 0 · JPY 0 · KWD 3; ghi chú ISO 4217; SourceTag | pan |
| 9 tóm lại | 72,2–79,3 | hộp chốt + bút khoanh/quệt vàng "quyết định nghiệp vụ"; nhãn miễn trừ | pan, đẩy 1,08× |
| 10 outro | 79,9–83,9 | câu outro cố định + nhãn "Giọng đọc tạo bằng TTS (AI)" | trượt xuống |

## 6. Cue map & âm thanh
112 BPM (1 phách = 0,536 s), Rê trưởng. B1 kalimba thưa → B2 Si thứ → B3 A sus, marimba nhanh dần (căng) → B4 Rê/Sol ấm → B5 Si thứ, **lặng thật 37,10–37,38** rồi vibraphone kéo dây (bước ngoặt "nhưng truyền thẳng float 0.1") → B6 Sol (kalimba thưa) → **lặng 46,98–47,31** (trước "cần quantize") → B7 Mi thứ, **lặng 55,70–56,08** → B8 Rê/Sol → B9 Sol–La–Rê (marimba nhanh về chốt) → B10 harp + vibraphone + glockenspiel. Foley nét bút (viết/đánh dấu/bút dạ) theo `events.json`, pan theo vị trí; whoosh giấy ở mỗi lần máy chuyển. Lời hơn nhạc ≈ 10 dB RMS, nhạc hạ 4 dB ở 300 Hz–4 kHz và nhường lời; master −14 LUFS (mux + `scripts/loudnorm.py`).
| Khối | Nền | Foley | Nhạc |
|---|---|---|---|
| 1–9 | tiếng phòng yên (nhiễu lọc thấp) | bút viết/bút dạ theo nét, tiếng chạm bút ✓ ✗ | như trên |
| mỗi lần chuyển máy | — | whoosh giấy/gió | — |

## 7. Chữ và phụ đề
Phụ đề: mảnh giấy dán băng washi, Patrick Hand 40 px, ≤ 2 dòng × 30 ký tự, đáy ≤ 1436, tâm 540 theo nét mực; mỗi cụm ≥ 1,5 s (ngắn nhất 1,58 s), số bằng chữ số. Nhãn "Mọi số tiền trong video là ví dụ giả định" là một mảnh giấy cố định ở đầu khung (y 262–308) suốt phim. Mọi chữ trên trang canh theo tâm **nét mực** = 540.
