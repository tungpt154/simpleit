# TREATMENT — SWE-04 "Magic Number khiến code khó bảo trì ra sao?" · style Mascot Screencast (`living-screencast`)

Viết **trước khi mở `DEMO.md` / mã demo** của style (DIRECTOR §4). Phần 10 (so với demo) viết sau khi đã đọc.

- **Khung:** 1080×1920, **30 fps** (STYLE.md §5; docs/04 chỉ ghi 24 fps cho dark-keynote). Trục x=540 (CLAUDE.md luật 10): cửa sổ x=180–900 (đối xứng 720 px), chữ trong x=180–900, mép dưới phụ đề ≤ y=1440.
- **Nội dung cố định:** `script.vi.md` v1 (fact-check passed) + `storyboard.md`. Lời đọc Hải Đăng đã tạo (`assets/audio/vo.vi/vo.json`, tổng 76,28 s, lời đọc xong 72,88 s). Không tạo lại giọng.
- **Chuỗi số/ngày/code trên hình** do `research/code/onscreen_lemo.py` (có assert) sinh ra `video/onscreen.json`; mẫu ruff chạy thật ở `research/code/ruff_sample.py` → `ruff_output.txt` (ruff 0.17.6). Không gõ tay.
- **Bỏ:** chip mã tập, HUD phím tắt (không có phím tắt nào có tài liệu), tên/logo sản phẩm, chẩn đoán mypy/pyright (chưa chạy).

## 1. Ba cấu trúc ứng viên

1. **Săn một con số bị sót (bug hunt + tua lại).** Mở giữa việc: đã sửa hai trong ba chỗ, còn một số 14 sót. Phim *tua lại* về trạng thái trước khi sửa để cho thấy ba số 14 giống hệt nhau và không cái nào nói nghĩa, chạy bản lỗi cho thấy hai câu trả lời, rồi đặt tên và chạy lại. Một nhân vật (một thẻ nhãn nhỏ), một mục tiêu (tìm cho hết các chỗ), một bước ngoặt (bản chạy lần hai hết mâu thuẫn).
2. **Cuộc đua hai cửa sổ.** Bên trái số trần, bên phải hằng có tên, cùng nhận một lệnh "đổi 14 → 30". Rõ trade-off, nhưng khung dọc chỉ có 720 px chữ: hai cửa sổ 340 px làm code vỡ dòng, và nó lộ đáp án từ đầu, mất "sót một chỗ" (điều khiến cả ví dụ có sức nặng).
3. **Một ngày của một lập trình viên** (sáng sửa, trưa chạy, tối bị gọi). Có không khí nhưng đòi thêm chữ giải thích giờ giấc, vượt những gì script cho phép, và kéo tập thành tự sự thay vì một ví dụ giả định ngắn.

**Chọn #1.** "Sót một chỗ" là thao tác trên con trỏ và một dòng code, đúng chất screencast. Tua lại là một cú cắt **bằng chính giao diện** (pixel wipe) nên không cần chữ giải thích, và lời đọc nhịp 2 ("số 14 nằm ở ba nơi") khớp hình đúng bản trước khi sửa (xử lý fact-check m2). Hình ảnh cuối "nhân vật ngủ trên dòng hằng số" lặp lại ý "chỉ một nơi để sửa": mở bằng lo ba chỗ, kết bằng yên tâm một chỗ.

## 2. Logline và mạch

**Logline:** Một thẻ nhãn nhỏ phát hiện rằng con số 14 chép ở ba nơi không nói nghĩa cho ai cả; sau khi nó treo cho số ấy một cái tên, cả ba chỗ cùng đọc một nơi và nó ngủ được.

- **Mở (0–6,8 s), "giữa việc":** frame 0 đã đủ: tiêu đề `Ví dụ giả định` ở thanh cửa sổ, tab `demo.py`, chip `Trước khi sửa`, ba dòng code đều chứa 14, pill `Đổi trả 14 → 30 ngày`. Con trỏ sửa dòng 1 và 2 thành 30 (chip → `Sau khi sửa: 2 trong 3 chỗ`); dòng 3 vẫn `days=14` đỏ ✗ `sót`; thẻ nhãn nhìn xuống nó. Không cận cảnh.
- **Tua lại (6,8–18,0), nhịp 2:** pixel wipe về bản trước khi sửa (ba dòng 14, chip `Trước khi sửa: 14 ở 3 chỗ`). Ba dòng sáng lần lượt đúng lúc lời đọc nhắc, nhãn `điều kiện / thông báo / hạn` hiện; pill thành `magic number` + chip `số trần, không nói nghĩa`; ba số 14 cùng sáng; thẻ nhãn chạy dọc ba dòng ("phải tìm cho hết").
- **Chạy bản lỗi (18,0–28,4), nhịp 3:** vùng code thu thành thanh tab, terminal choán cửa sổ; `$ python3 demo.py`; output nguyên văn; dòng `hạn đổi trả: 2026-12-15` và `mâu thuẫn … = True` đỏ ✗. Ở "một hệ thống, hai câu trả lời": máy đẩy vào hai dòng đỏ, vầng tối khoanh hai dòng ấy, mọi nhạc và foley về 0 (im lặng #1), rồi nốt đầu tiên của nhịp 4 trở lại sáng hơn.
- **Đặt tên (28,7–35,1), nhịp 4:** con trỏ gõ `RETURN_WINDOW_DAYS = 30` lên đầu file; lần lượt từng số 30/14 trong ba dòng đổi thành tên, ba mũi tên nối từ tên tới ba chỗ; whip xuống terminal chạy lại: `mâu thuẫn :  False` ✓.
- **Ba chú thích (35,4–68,3), nhịp 5–8:** `final_runtime.py` (Python không có `const`, `Final` chỉ cho type checker, chạy thử vẫn gán lại 14 → 30); ý kiến (`RETURN_WINDOW_DAYS` ✓ hơn `FOURTEEN` ✗ nói dối khi giá trị đổi, nhãn `Theo mình` + chip `Quan điểm`); gõ nhầm `= 3` vẫn chạy, **im lặng #2** vì không cái gì kêu lên; quy tắc ruff `PLR2004` chỉ bắt số trong phép so sánh, ba hàng ✗ / ✓ / ✗ luôn kèm chữ.
- **Kết (68,6–76,3), nhịp 9 + outro:** cửa sổ thu về thẻ chốt với đúng một dòng hằng, pill `Phải đoán nghĩa → đặt tên` rồi `Đổi giá trị → sửa một chỗ`; thẻ nhãn nằm xuống ngủ trên dòng đó khi cửa sổ mờ dần; thẻ outro (CTA + nhãn TTS) nổi giữa trục 540.

## 3. Benchmark

- **Học từ:** (a) phim giới thiệu sản phẩm kiểu ghi màn hình tự phóng (con trỏ mượt, cú đẩy khi click, cửa sổ nổi trên hình nền); (b) cách các tập "code review" ngắn trên mạng cho xem *diff* trước rồi mới chạy, một ý một câu, nhịp thở dài ở chỗ lỗi hiện ra.
- **Không lấy:** nhân vật, UI, nhạc, cảnh của hãng nào. Giao diện là trình soạn code + terminal chung, không tên sản phẩm; mascot là nhân vật gốc.

## 4. Nhân vật và quy tắc diễn

- **Nhãn** (thẻ nhãn / thẻ giá): lưới 14×13 điểm vuông, thân hình tấm thẻ cắt vát hai góc trên, có lỗ xỏ dây ở đỉnh, màu tím `#8B5CF6` (không phần tử UI nào dùng), chân hai nấc. Vị trí làm tròn về nửa điểm lưới nên chuyển động bậc thang. Cỡ 6 px/điểm (84×78 px) để đứng được giữa hai dòng code mà không che chữ.
- **Chỉ đứng trên mép trên của phần tử có thật** (dòng code, mép thanh tab, mép thẻ), vị trí đo từ DOM mỗi khung hình. Ba dòng code được dàn có **làn trống 90 px phía trên** mỗi dòng và Nhãn đứng ở phía phải làn đó, chỗ chưa có chữ.
- **Mắt diễn**: trung tính / liếc trái-phải-lên-xuống / mở to / vui / nhắm / chớp. Tay: xuống / giơ lên. Nhảy: ngồi xổm chuẩn bị, vươn, co chân, đáp bẹp rồi nảy tắt dần kèm bụi pixel.
- **Hai diễn viên:** con trỏ = người dùng (sửa số, gõ tên, bấm chạy); Nhãn = phần mềm. Không có bàn tay.
- **Đạo cụ pixel:** dấu "?" (FOURTEEN), "!" (sót), mồ hôi, "z" ngủ, tia sáng khi ✓.

## 5. Giao diện và màu

- Theme **sáng** cho vùng soạn code (nền `#F8F9FC`, chữ `#1F2430`), terminal **tối** (`#1B1F2A`); hình nền xanh đêm → tím. Màu nhấn: **đỏ chỉ ở nhịp 1 và 3** (dòng sót, mâu thuẫn), **xanh lá từ nhịp 4** (✓, tên hằng). Nhãn luôn tím. Dấu ✓/✗ luôn kèm chữ, không dựa màu.
- Font: Inter (chữ giao diện, phụ đề), JetBrains Mono 27 px (code, tắt ligature: `font-variant-ligatures:none` + `letter-spacing:.01px`). Dòng dài soft-wrap như trình soạn code thật, không cắt chữ.
- Nhãn nhỏ ≥ 30 px. Phụ đề: viên thuốc kính mờ Inter 500 40 px, ≤ 2 dòng × 30 ký tự, đáy ≤ y=1440, tâm x=540.
- Pill chương (HUD, một dòng, y 262–326, tâm 540) đổi theo ý của từng nhịp; chip phụ ngay dưới pill (y ≈ 338) chỉ khi cần; không có gì khác phủ lên màn hình.

## 6. Danh sách cảnh / máy (khung · máy · lý do)

| # | Nhịp (s) | Khung | Máy | Lý do |
|---|---|---|---|---|
| S1 | 1 (0–6,8) | toàn cửa sổ ×1 | trôi chậm ×1 → ×1,03 | quy tắc 1: đủ thông tin từ frame 0, không cận cảnh |
| S2 | 2 (6,8–18) | **pixel wipe tua lại**, rồi cả ba dòng ×1,1 | đẩy nhẹ + theo Nhãn chạy dọc ba dòng | **Cảnh chữ ký:** tua lại về 14/14/14 bằng chính giao diện; "phải tìm cho hết": máy đi cùng việc tìm |
| S3 | 3 (18–28,4) | terminal ×1 → ×1,18 đến hai dòng đỏ | đẩy vào + vầng tối đóng băng, im lặng #1 | lời hứa cần nhớ: một hệ thống, hai câu trả lời |
| S4 | 4 (28,7–35,1) | editor ×1,05; whip xuống terminal ×1,12 ở "chạy lại" | rack focus (làm mờ phần không cần) + **whip-pan có motion blur** | nguyên nhân (đổi tên) ở trên, kết quả (hết mâu thuẫn) ở dưới |
| S5 | 5 (35,4–44,6) | tab đổi, cả cửa sổ ×1 | trôi chậm | ý chú thích, không cần máy lạ |
| S6 | 6 (44,9–51,5) | hai dòng ×1,12 | đẩy tới hàng FOURTEEN | điểm nhìn của quan điểm |
| S7 | 7 (51,8–57,6) | cả cửa sổ | trôi chậm trong im lặng | để người xem thấy "không có gì kêu lên" |
| S8 | 8 (57,9–68,3) | ba hàng ×1,1 | đẩy tới hàng bị cờ | tâm điểm là hàng `d <= 14` |
| S9 | 9 + outro | **lùi** ×1 (cả cửa sổ) | pull-back + dim | Nhãn ngủ, cửa sổ tắt dần |

≥ 4 kiểu máy: trôi, đẩy + theo, đóng băng/vầng tối, whip-pan, rack focus, lùi. Mọi lần đẩy chỉ **sau khi** thông tin đã hiện trọn ít nhất một lần.

## 7. Mốc thời gian (từ `vo.json` + `words.json`, tính trong `tools/prepare.py`)

| Nhịp | Bắt đầu | Hết | Mốc chính (giây, theo từ trong lời đọc) |
|---|---|---|---|
| 1 | 0,00 | 6,48 | sửa 3,06 · "2 chỗ" 3,28 · sót 4,40 · "ví dụ giả định" 5,76 |
| 2 | 6,78 | 17,74 | "3 nơi" 8,10 · điều kiện 9,14 · thông báo 10,16 · hạn 11,22 · magic number 13,50 · "không biết nghĩa" 15,06 · "tìm cho hết" 17,04 |
| 3 | 18,04 | 28,44 | "19 ngày" 19,36 · phép 21,26 · "30 ngày" 22,78 · hạn 24,02 · "đã qua" 25,78 · "hai câu trả lời" 27,54 |
| 4 | 28,74 | 35,14 | đặt tên 29,38 · tên hằng 30,60 · "ba chỗ" 32,66 · "chạy lại" 34,00 · "hết mâu thuẫn" 34,54 |
| 5 | 35,44 | 44,56 | const 36,76 · "viết hoa" 37,68 · Final 39,70 · "mình đã thử" 42,94 |
| 6 | 44,86 | 51,50 | "Theo mình" 45,06 · "lý do" 46,02 · "tốt hơn" 48,08 · "sẽ nói dối" 50,84 |
| 7 | 51,80 | 57,64 | "gõ nhầm" 53,84 · "vẫn chạy" 54,88 · "một nơi để sửa" 56,82 |
| 8 | 57,94 | 68,34 | "không cần đặt tên mọi số" 58,20 · "bỏ qua 0, 1 và âm 1" 60,78 · "quy ước công cụ" 63,86 · "chỉ bắt số" 65,12 · "không bắt timedelta" 66,74 |
| 9 | 68,64 | 72,88 | "đoán nghĩa" 69,54 · "đặt tên" 70,34 · "sửa một chỗ" 72,14 |
| outro | 73,48 | 76,28 | CTA nằm trên thẻ; phim kết 77,8 s |

Mốc hành động chốt theo từng từ trong `tools/prepare.py` (bảng `A`: nhịp, chỉ số từ trong `words.json`), làm tròn về lưới móc kép của nhạc (100 BPM → 0,15 s). Lệch ASR đã biết ("hàm"→"ham", "nào"→"5", "RETURN_WINDOW_DAYS"→"return WindowDays") được tính khi chọn chỉ số.

## 8. Cue map (nhạc)

- **100 BPM**, 4/4, một ô nhịp = 2,4 s. **La thứ (Aeolian)** ở nhịp 1–3 (lo, lặp lại), **Fa trưởng** từ nhịp 4 (sáng lên khi đã đặt tên); sang nhịp 8 thêm một nốt nhạc "ngẫm" rồi trở lại Fa trưởng ở kết.
- **Hai tầng (STYLE §7):** hi-fi = **piano + electric bass (ngón) + drum kit gọn (hi-hat, rim) + kalimba/glockenspiel** (mẫu CC0/CC BY của thư viện); tầng nhân vật = **xung vuông 25 %** (chiptune, numpy) chỉ vang khi Nhãn nhảy, nghĩ hoặc ✓.
- Nhịp 1: bass thưa + piano hai nốt tick; "sót" = một nốt xung vuông. Nhịp 2: thêm hi-hat khi từng dòng sáng, ba nốt xung vuông leo thang (La–Đô–Mi) tại ba lần sáng. Nhịp 3: pedal La thấp, tích-tắc; **đóng băng**: nhạc + foley về 0 (**im lặng #1**) từ 26,6 s tới 28,3 s, lời đọc vẫn tiếp.
- Nhịp 4: **nốt đầu tiên sau im lặng** = hợp âm Fa trưởng (piano + glockenspiel) ngay lúc con trỏ gõ tên; groove nhẹ có drum kit; ✓ = nốt xung vuông cao + chime.
- Nhịp 5–6: piano arpeggio thưa Fa trưởng, hi-hat bớt; nốt hỏi chiptune ở "nói dối". Nhịp 7: ngay "gõ nhầm" nhạc **hạ về nền phòng** (**im lặng #2** 54,0–55,9 s): chỉ có tiếng gõ phím của con trỏ và tiếng chạy lệnh, không tiếng báo lỗi nào. Nhịp 8: groove trở lại, mỗi hàng một nốt (✗ nốt trầm, ✓ ting).
- Nhịp 9 → kết: bớt dần còn pad + một nốt kalimba; xung vuông kéo dài thấp khi Nhãn ngủ; outro: ba nốt glockenspiel.

## 9. Bảng âm thanh

| Đoạn | Nền | Foley chính | Nhạc |
|---|---|---|---|
| Mở (1) | phòng yên | click chuột, gõ số (thock + click lệch nhịp người), pop khi chip đổi, nốt "sót" | bass thưa + piano hai nốt |
| Tua lại (2) | phòng | tiếng wipe (quét pixel), pop mỗi dòng sáng, bước chân 8-bit khi Nhãn nhảy dòng | thêm hi-hat, ba nốt leo thang |
| Chạy bản lỗi (3) | phòng | gõ lệnh, Enter, "tạch" khi output hiện, chuông trầm tại ✗ | pedal La thấp; **im lặng #1** (đóng băng) |
| Đặt tên (4) | phòng | gõ tên, pop thay số, vút mũi tên, whoosh whip, ✓ chime + tick CI | hợp âm Fa trưởng đầu tiên, groove nhẹ |
| Chú thích (5–6) | phòng | gõ, chime khi `sau  : 30`, nốt hỏi ở "nói dối" | arpeggio thưa |
| **Im lặng #2** (7) | phòng, rất nhỏ | gõ phím, không có tiếng lỗi | 0 |
| Ruff (8) | phòng | pop mỗi hàng, ting khi gạch sóng hiện, thud ở ✗ | groove trở lại |
| Kết (9–outro) | phòng | tiếng "z" ngủ, mờ dần cửa sổ | bớt dần còn pad |

Âm làm chuyển cảnh (≥ 2): **J-cut** nốt hợp âm Fa trưởng vào 0,15 s trước khi chữ gõ tên hiện (sau im lặng #1); **L-cut** tiếng quét pixel của wipe nhịp 2 bắt đầu trong 0,3 s cuối của nhịp 1. Nhạc ≈ 14 dB dưới lời, foley ≈ 6 dB khi có lời, tránh đặt hiệu ứng trên từ khóa. −14 LUFS, đỉnh thật ≤ −2,5 dBTP sau mux (loudnorm TP −2,5).

## 10. So với demo của style (đã đọc DEMO.md sau khi viết mục 1–9)

Demo: *Clawd Moves In* (59,4 s, bốn chương tính năng, mascot leo ra từ logo terminal, nền sáng rồi tối, kết bằng khẩu hiệu "karaoke-ball"). So từng mục:

| Mục | Demo | Phim này | Khác? |
|---|---|---|---|
| Cấu trúc | 4 chương tính năng liên tiếp | một vụ săn lỗi: sửa sót → tua lại → chạy bản lỗi → đặt tên → ba chú thích; không chương | **khác** |
| Mở đầu | gõ `claude`, logo hoá mascot rồi mascot trèo ra | giữa việc: đã sửa 2 trong 3 chỗ, thông tin đủ từ frame 0 | **khác** |
| Cảnh chữ ký | dark mode lan ra cả phim / vầng tối trên "No files changed" | **tua lại bằng pixel wipe** (30 → 14), kèm im lặng thật trước "hai câu trả lời" | **khác** |
| Đường máy | đẩy tới caret, whip tới diff, time-lapse rack focus, chia đôi cửa sổ | trôi, theo mascot dọc ba dòng, đẩy + vầng tối, whip lên/xuống giữa editor và terminal, lùi | một phần trùng ngữ pháp (cả hai thuộc style), nhưng không có time-lapse, không chia cửa sổ, không đổi theme | trùng một phần |
| Nhạc | ~104 BPM, ban nhạc vào khi mascot đáp lên tiêu đề, tom + crash ở mỗi chương, hạ trống cuối, bản "đêm", nốt C5 E5 G5 C6 | 100 BPM, La thứ → Fa trưởng sau im lặng, electric bass + piano + kalimba, hai quãng im lặng thật, kết bằng pad bớt dần | **khác** |
| Kết | karaoke-ball khẩu hiệu, ánh sáng trở lại từ chân mascot | mascot ngủ trên dòng hằng số, cửa sổ mờ dần, thẻ CTA | **khác** |

5/6 mục khác. Mascot (tấm thẻ 14×13, tím), palette (editor sáng + terminal tối, xanh/đỏ), font nội dung (Inter + JetBrains Mono, OFL) và mọi chữ trên hình là riêng của tập. Không có dòng ký tên thư viện nào trên hình hay trong CREDITS ngoài ghi nguồn mẫu nhạc và font.


## 11. Sửa theo QA v1 (2026-12-07)
- Camera: zoom ≤ 1,03; đáy cửa sổ ≤ y 1290 và đỉnh ≥ y 394 trên màn hình (phụ đề y ≥ 1310 không chạm cửa sổ). Các cú đẩy/whip trong S2–S4, S6, S8 vì thế gần như tĩnh; nhấn mạnh còn lại bằng rack focus, vầng tối, sáng dòng.
- Nhãn không đi ngang dòng có chữ (nhịp 2 hop tại chỗ; nhịp 6 và 8 xuống thẳng làn dòng đích); check-layout không còn bỏ qua Nhãn đang nhảy.
- Nhịp 4 giữ kết quả 'hết mâu thuẫn' >= 1,4 s; nhịp 8 hàng `d <= 1` hiện từ 58,2 s, số 1 sáng đúng lúc VO; nhịp 8 không dùng ✓/✗.
