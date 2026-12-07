# TREATMENT — SYS-21 "Thiết kế URL Shortener trong 90 giây" · style Dark Tech Keynote (`dark-keynote`)

- **Khung:** 1080×1920, 24 fps (fps là bất biến của style; tiền lệ Lemo 24 fps của Đình Sinh và ALG-01, `docs/04`). Căn giữa x=540 (CLAUDE.md luật 10). Cụm chính đối xứng x=180–900; nội dung y≈350–1250 (cả cụm hạ 70 px cho cân giữa vùng UI trên và toast dưới); toast phụ đề đáy ≤ y 1440.
- **Nội dung cố định:** `script.vi.md` v1 (fact-check passed 2026-12-06), lời đọc `assets/audio/vo.vi/` (Hải Đăng), mốc thời gian `vo.json`. Phim không thêm khẳng định kỹ thuật nào ngoài script; chữ mới trên hình (nếu có) nằm ở cuối `storyboard.md`, mục "Chữ mới cần delta fact-check".
- **Bỏ:** chip mã tập; số trên hình viết bằng chữ số. **Giữ:** hook hiện đủ thông tin từ frame 0, không cận cảnh cắt chữ.
- **Màu nhấn:** tím `#A371F7` (màu series SYS; nằm trong họ "electric violet" mà STYLE.md cho phép). Chỉ dành cho một phần tử chính của mỗi khung (mã `aB3dE9x`, số `15`, thẻ `302`). Màu "lỗi" `#FF5A5F` chỉ có ở ✗ và vòng lặp "đã có rồi" **trước** bước ngoặt "Cần đếm → 302" (B7d) và không bao giờ quay lại (B8–outro không còn đỏ; "mặt trái" B9 dùng khoá và chữ trung tính, không đỏ).

## 1. Ba cấu trúc ứng viên

1. **Vòng đời của một mã (pipeline tuyến tính).** Link dài → mã → lưu → tra → redirect → cache → mặt trái. Mỗi beat một khung, nối bằng cùng một vật: bảy ô ký tự `aB3dE9x`. Đúng thứ tự VO, dễ theo dõi, nhưng dễ thành "danh sách slide" nếu thiếu nhân vật xuyên suốt.
2. **Song song ba cách sinh mã (side by side).** Ba cột chạy cùng lúc ở B4–B6 và so điểm. Lộ đáp án quá sớm, và script nói rõ "không chấm điểm, trình bày lần lượt" (storyboard). Khung 9:16 hẹp, ba cột ≤ 230 px/cột sẽ làm chữ < 30 px.
3. **Đếm ngược bằng câu hỏi.** "Sao 7 ký tự mà không trùng?" làm trục; mỗi beat trả lời một phần. Hấp dẫn nhưng hook bị đổi (script đã chốt hook #1 là ví dụ cụ thể, không phải câu hỏi).

**Chọn #1, với một nhân vật xuyên suốt: bảy ô mã.** Bảy ô ký tự (`a B 3 d E 9 x`) xuất hiện ở hook (trong link ngắn), ở B3 (7 ô khoá từ nhiễu glyph), B4 (ID đổi thành bảy ô), B5 (băm cắt bảy ký tự), B6 (hàng ô ngẫu nhiên và vòng "đã có chưa?"), B9 (rút còn 5 ô, ổ khoá mở rồi đóng), B10 và outro. Mục tiêu của nhân vật: thành một mã không trùng; bước ngoặt: "Cần đếm → 302" (cũng là chỗ màu đỏ biến mất); kết: bảy ô tắt dần, còn một ô.

## 2. Logline và mạch

**Logline:** Một link dài biến thành bảy ô ký tự, và bảy ô ấy đi qua mọi chỗ khó của hệ thống rút gọn link (sinh mã không trùng, tra nhanh, 301 hay 302) trước khi tắt dần chỉ còn một ô.

- **Mở (0–9 s): đủ thông tin từ frame 0.** Thẻ link dài (3 dòng, hai mép trọn khung), hai mũi tên đối xứng quanh 540 (xuống = tạo, lên = tra), thẻ `example.com/aB3dE9x` với mã màu nhấn, hai nhãn việc. Máy cố định ×1,0. Chuyển động chỉ là ánh sáng chạy theo mũi tên và nhãn sáng lần lượt theo lời.
- **Hiểu (9–32 s):** thẻ link ngắn mở rộng thành bảng khoá–giá trị (mã làm khoá); lưới 62 ký tự rồi gom 7 ô, con số `62^7` khoá từ nhiễu glyph; ID `601946852247` đổi thành bảy ô.
- **Đánh đổi (32–46 s):** băm cắt, mô phỏng ra `15` trùng mã (số duy nhất sáng màu nhấn); chuỗi ngẫu nhiên và vòng "đã có chưa?" (đỏ chỉ lúc "trùng").
- **Ngoặt (46–61 s):** server tra mã và redirect; hai thẻ 301/302; đếm thiếu (đỏ) → "Cần đếm → 302" (đỏ biến mất vĩnh viễn, thẻ 302 sáng màu nhấn).
- **Mặt trái và kết (61–82 s):** cache; **im lặng thật** khi ổ khoá mở; hai khối "Sinh mã không trùng / Tra nhanh"; outro, bảy ô tắt dần từng ô tới còn một rồi CRT-off.

## 3. Benchmark

- **Học từ** các phim keynote phần mềm kiểu "một ý một màn hình" và các sơ đồ động của tài liệu kiến trúc dạng "một gói tin chạy qua các khối": nhịp chậm–nhanh, mỗi khung một tiêu điểm, một vật xuyên suốt, ánh sáng làm nhấn thay cho phóng to.
- **Không lấy** tên, giao diện, font, logo, giai điệu hay cảnh cụ thể của hãng nào. Không có tên dịch vụ rút gọn link nào trên hình (chỉ `example.com`). Cửa sổ/khối vẽ bằng bộ UI gốc của style (không nút đèn giao thông).

## 4. Danh sách cảnh (khung · máy · lý do)

| # | VO (nhịp) | Khung | Máy | Lý do |
|---|---|---|---|---|
| S1 | 1 (0–9,02) | thẻ link dài / hai mũi tên / thẻ link ngắn / hai nhãn việc, trọn khung | khoá ×1,0 | hook hiện đủ thông tin (quy tắc 1 của người dùng) |
| S2 | 2 (9,02–14,12) | thẻ link ngắn nở thành bảng `mã` / `URL gốc`; cột `mã` sáng; `Khoá = mã` | đẩy rất nhẹ ×1,0→1,02 | "cặp mã – URL, mã làm khoá" |
| S3 | 3 (14,12–22,58) | lưới 62 ô sinh theo luật, ba nhóm sáng theo lời; 7 ô gom lên hàng, khoá từ nhiễu glyph; `62^7 =` và số 3.521.614.606.208 khoá từng chữ số | khoá → đẩy vào ×1,06 + tilt lên khi số hiện | **cảnh chữ ký**: 62 ô → 7 ô → con số |
| S4 | 4 (22,58–32,72) | ID `601946852247` → mũi tên → 7 ô; nhãn `ID kế tiếp → mã kế tiếp`; ba dòng ✓/✗, dấu `Ý MÌNH` | tilt xuống ~30 px khi ba dòng vào | đọc dọc theo thứ tự |
| S5 | 5 (32,72–40,78) | ba khối `URL`→`băm`→`7 ký tự` xếp dọc rồi dồn thành hàng ngang; chip "Mô phỏng"; thẻ `10.000.000 URL → 15 trùng mã` | kéo lùi chậm ×1,07→1 | cấu trúc → kết quả đo |
| S6 | 6 (40,78–46,52) | hàng ô ngẫu nhiên, thẻ `đã có chưa?`, vòng lặp đỏ một lần rồi qua | khoá | một vòng "trùng → thử lại → qua" |
| S7 | 7 (46,52–61,36) | luồng ba khối dọc rồi thu thành hàng; thẻ 301, 302; đếm thiếu; `Cần đếm → 302` | khoá, tilt nhẹ theo gói tin | nhân quả của redirect |
| S8 | 8 (61,36–65,10) | luồng Yêu cầu → Cache → Kho dữ liệu; hai dòng chữ lớn thay nhau | whip pull-out ×1,08→1 trong 0,4 s | cache nhanh |
| S9 | 9 (65,10–74,52) | `Mặt trái`, 5 ô, ổ khoá mở; sang khối phòng thủ, ổ khoá đóng | đẩy chậm ×1→1,06 rồi khoá | tiêu điểm là ổ khoá |
| S10 | 10 (74,52–78,32) | hai khối đối xứng: `Sinh mã không trùng` / `Tra nhanh`; nguồn | khoá | tóm lại |
| S11 | outro (78,32–82,62) | bảy ô sáng; câu outro, nhãn TTS; ô tắt dần; CRT-off | kéo lùi nhẹ ×1,04→1 | kết bằng một ô còn sáng |

Máy dùng: khoá, đẩy vào, tilt, kéo lùi, whip pull-out (5 kiểu). **Chuyển cảnh = phần tử UI nở ra** (một thẻ của cảnh cũ nở thành khung của cảnh mới), không fade.

## 5. Beat sheet

Theo `vo.json` (không thêm khoảng lặng vào lời; khoảng lặng của phim nằm ở nhạc/foley, lời đọc vẫn chạy). Mốc cue lấy từ Whisper (`tools/align.py` → `words.json`, `tools/prepare.py` → `timeline.json`), làm tròn về lưới móc kép 100 BPM. Mốc thật nằm ở `timeline.json` (khoá `K`); bảng beat trong `storyboard.md` là ước lượng ban đầu.

## 6. Cue map

- Tempo **100 BPM** (0,6 s/phách), ô nhịp 4/4 = 2,4 s; La trưởng.
- **Quy trình âm nhạc: "mỗi ô mã khoá là một nốt".** Motif 7 nốt La Si Đô# Mi Fa# La' Si' vang mỗi khi bảy ô `aB3dE9x` khoá từ nhiễu glyph (B3, B4, B6, outro). Mở: cộng dần nốt marimba theo ô nhịp (additive build).
- **Họ âm = câu chuyện.** B4 marimba đều (ID tuần tự = trật tự). B5 vibraphone, các nốt **lệch tông** tăng dần tới chữ `15` (va chạm = tản mát). B6 glockenspiel, nốt ngẫu nhiên từ thang (chuỗi ngẫu nhiên), một nốt tròn khi chuỗi "qua". Từ B7d mọi âm cùng một họ.
- **Ngoặt (B7d "Cần đếm → 302"):** thunk, rồi một hợp âm La maj9 (vibraphone + bowed) mọi thứ đáp vào.
- **Im lặng thật 1 (66,15–70,90):** nhạc, foley và nền = digital zero (lời vẫn đọc) trong lúc ổ khoá mở; âm đầu tiên sau đó là "click" ổ khoá đóng đúng chữ "Link riêng tư".
- **Im lặng thật 2 (77,72–78,30):** mọi track (kể cả lời, vì nằm giữa hai nhịp) = 0 trước outro.
- **Kết:** bớt dần từng nốt (subtractive) tới còn một nốt; CRT-off.

## 7. Bảng âm thanh

| Đoạn | Nền | Foley chính | Nhạc |
|---|---|---|---|
| B1–B2 | phòng yên | tick khi viền chạm thẻ, tick mỗi nhãn, whoosh nhẹ; phím gõ khi hàng bảng hiện | sine trầm + marimba cộng dần nốt |
| B3 | phòng | hạt chữ số khi lưới sinh và khi số khoá; tick mỗi nhóm; thunk khi số chốt | vibraphone hợp âm; glockenspiel mỗi nhóm; 7 nốt motif khi 7 ô khoá |
| B4–B6 | phòng | tick ✓; buzz trầm lệch tông ở ✗ và ở "trùng"; thunk khi `15` chốt; ding khi chuỗi qua | marimba đều / vibraphone lệch tông / glockenspiel ngẫu nhiên |
| B7 | phòng | whoosh nhẹ theo gói tin; tick mỗi thẻ; buzz ở "đếm thiếu"; thunk ở ngoặt | drone bowed + marimba chậm → hợp âm La maj9 |
| B8 | phòng | tick | marimba móc đơn nhanh |
| B9a | **0** | — (lời đọc còn) | **0** |
| B9b | phòng | click ổ khoá (âm đầu tiên sau im lặng), tick | vibraphone thưa trầm |
| B10–outro | phòng | thunk nhẹ hai khối; CRT-off | hợp âm mở, motif đủ 7 nốt, bớt dần |

Hai khoảng im lặng; J/L cut: hợp âm ngoặt kéo dài sang B8, drone bowed của B7 vào trước ở B6→B7 qua chuyển cảnh. Nhạc ≈ 14 dB dưới lời, duck −10 dB; foley duck −6 dB; mức tổng −14 LUFS (mux) rồi chuẩn hoá lần hai với true peak −2,5 dBTP (`LOUDNORM_TP=-2.5`).

## 8. Phụ đề và chữ

- Phụ đề là **toast** (viên thuốc tối trong mờ, viền 1 px, chấm "đang nói" màu nhấn, Inter 500 40 px), căn tâm 540, mép dưới y=1440, rộng ≤ 720; ≤ 2 dòng × 30 ký tự; mỗi cụm ≥ 1,8 s (cụm ngắn nhất 1,80 s; sàn bắt buộc 1,5 s). Số viết bằng chữ số. Cụm hiện trọn từ giây 0 (hook không có số khổng lồ che). Outro không burn, có trong `.srt`.
- Font: Inter (chữ, phụ đề), Inter Tight 600 (con số lớn), JetBrains Mono (mã, nhãn nhỏ; tắt ligature bằng `letterSpacing` ≠ 0), tự host `video/fonts/`, OFL.
- Cỡ chữ: nhãn nhỏ ≥ 30 px; chữ chính ≥ 44 px; code mono ≥ 30 px. Các cỡ dưới `docs/04` (phụ đề 40 px) do khung đối xứng 720 px, đã ghi ở `series/tech-shorts/production-lemo.md` (mục mở chờ chủ kênh).

## 9. Kiểm bố cục (đã làm)

`video/tools/check-layout.mjs` (chạy trong `build.sh`): mỗi 0,25 s (bỏ 10 cửa sổ chuyển cảnh ±0,3 s, nơi cảnh mới nở ra chồng cảnh cũ có chủ ý) ghi hộp bao mọi chữ/thẻ/mũi tên/ô và kiểm: không chồng, khoảng hở ≥ 12 px (chữ hoặc nhãn phải nằm hẳn trong hoặc hẳn ngoài một thẻ), trong x 180–900 và y 250–1470 (đã tính phép biến đổi của máy). **Công cụ không thay thế mắt người**, và hộp bao do chính mã vẽ tính nên không dùng nó để chứng minh căn giữa: căn giữa được đo lại bằng nét mực trên frame render (`tools/measure-center.py`).
Chồng có chủ ý: con dấu `Ý MÌNH` (lệch trục ở B4, B6, B7, nằm cạnh dòng, mép phải ≤ 900), chữ nằm trong thẻ, ô trong lưới, vòng lặp B6 ôm cạnh thẻ hỏi (nhóm `loop`).

## 10. Khác demo của style (DIRECTOR §11; đã đọc `DEMO.md` sau khi có treatment)

| Mục | Demo (*Room to Think*) | Phim này | Khác? |
|---|---|---|---|
| Cấu trúc | tích tụ hỗn loạn → một hành động gom lại | vòng đời một mã qua các chỗ khó, nhân vật là bảy ô; không có hỗn loạn tích tụ | **Khác** |
| Mở đầu | con trỏ gõ tiêu đề trong im lặng (cận cảnh ×5) | thẻ link dài → link ngắn, đủ thông tin trọn khung ×1,0 (quy tắc người dùng) | **Khác** |
| Cảnh chữ ký | vòng sóng tản ra, ba dòng màu về hàng riêng | lưới 62 ô → 7 ô khoá từ nhiễu glyph → `62^7` khoá chữ số | **Khác** |
| Đường máy | kéo lùi liên tục ×5→1, insert nửa giây, push-in qua đóng băng, whip pull-out ở cú nhấn | chủ yếu khoá + đẩy/kéo nhẹ ≤ 7 %, tilt; **có một whip pull-out ở B8** (trùng nước đi này của style, nhưng ở khác chỗ: không phải điểm nhấn của phim) | **Gần như khác** (trùng một nước) |
| Nhạc | phasing (hai marimba lệch pha), hợp âm A maj9 ở cú nhấn | motif 7 nốt gắn với 7 ô, additive build; họ âm đổi theo cách sinh mã; hợp âm La maj9 ở ngoặt B7d (**trùng ý "mọi thứ đáp vào một hợp âm"**, khác quy trình) | **Khác** (quy trình) |
| Kết | con trỏ về đúng khung đầu (echo) | bảy ô tắt dần còn một ô, CRT-off (**giống nước "put-away" của style**, không có echo khung đầu) | **Khác một nửa** |

Tự đánh giá: khác rõ ở cấu trúc, mở đầu, cảnh chữ ký, nhạc = **4/6 chắc**; đường máy và kết khác một phần (cùng dùng whip pull-out và put-away/CRT-off, hai nước thuộc "native moves" của style). Không có freeze nguyên khung (màn hình đứng im) như demo: khoảng im lặng của phim đặt ở B9a.
