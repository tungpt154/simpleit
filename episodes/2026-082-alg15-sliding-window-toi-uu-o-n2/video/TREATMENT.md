# TREATMENT — ALG-15 "Sliding Window: tối ưu một bài toán O(n²)" (Lemo-Opuscar · `marker-paper` · 1080×1920 · 24 fps)

Viết TRƯỚC khi mở `DEMO.md` của style. Lời đọc: Hải Đăng (VieNeu, `vo.json` 72,61 s kể cả outro). Phim = 72,61 s + 1,2 s giữ khung cuối = 73,81 s.

## Chọn style (và vì sao KHÔNG phải `telestrator`)
Ứng viên `telestrator` bị loại sau khi đọc STYLE.md. Đó là phân tích trận bóng đá trên **video thật** (cảnh quay trận đấu, vòng tròn dưới chân cầu thủ, đồng hồ đếm khung nguồn, bảng điểm, bản đồ cú sút): mọi nước đi của style (đóng băng, tua lại, vẽ lên hình quay, homography sân) cần footage có giấy phép, mà tập này không có cảnh quay nào; mảng số và cửa sổ trượt không phải "pha bóng". Giữ lại thì chỉ còn lớp vỏ (thanh góc, cú vuốt vàng) và mất hết chất của style. Quy tắc bản quyền của STYLE.md (§10) cũng buộc phải xin footage từ người dùng.

Chọn `marker-paper` (Marker on Paper). Lý do: bài này là một bài toán nhỏ giải bằng tay, từng bước, trên giấy:
- "Một câu hỏi một tờ giấy": mỗi nhịp của script là một bước lập luận, đúng một tờ.
- Ngữ nghĩa mực cố định khớp bài: **xanh = cái đã cho** (các số của mảng, n, k), **đỏ = cái cần tìm / kết quả** (tổng mới, số phép của cách trượt, max mới ở cặp phản chứng), đen = cấu trúc (khung cửa sổ, ô, chữ).
- Native moves có sẵn đúng chỗ: *bars to scale, even when one is a dot* (hook: 2.499.999.999 so với 149.999, cột đỏ chỉ là một chấm), *scribble it out* (số rời đi bị gạch bằng nét đen), *the last red circle* (câu chốt), *the peel* (đổi tờ).
- Khác các tập trước trong bộ ALG (dark-keynote, iso-infographic, spreadsheet, blueprint, pen-plotter, swiss-motion, sketchnote, paper-popup, hologram-hud, dataviz): chưa ai dùng bản "tay viết trên giấy trắng".
Điều chỉnh cho hợp bài (không đổi STYLE.md): (1) khổ dọc 1080×1920; (2) chữ tay dùng **Patrick Hand** (OFL, có tiếng Việt; Kalam của style không có dấu tiếng Việt đủ) thay Kalam, chữ không viết theo bộ xương nét (không có `skeleton.py`/`pen.js` trong bản checkout) mà hiện bằng **mặt nạ quét theo trục chữ** từ trái sang phải, chữ không "mờ dần"; (3) code hiện bằng JetBrains Mono (OFL) trên một mảnh giấy, vì style không có chữ in; (4) phụ đề tiếng Việt chữ in Be Vietnam Pro trên mảnh giấy rách đáy khung (đọc rõ hơn chữ tay ở 40 px); (5) không có số trang khoanh tròn góc trên phải (sẽ phá trục x=540; quy tắc người dùng cũng cấm chip mã tập), câu hỏi viết căn giữa thay vì góc trái.

## Ba cấu trúc ứng viên
1. **Một bài toán giải một lần, theo thứ tự script** (chọn). Mở bằng con số cực lớn so với cực nhỏ (hook đủ thông tin), thu về ví dụ 6 số, rút ra phép "+mới −cũ", đếm phép trên bảng, rồi giới hạn (max) và chốt.
2. **Hai người giải cùng bài**, tờ trái làm "tính lại", tờ phải làm "trượt", đua đến cùng một kết quả. Loại: dọc 1080 px không đủ cho hai tờ cạnh nhau; đồng thời gây hiểu "trượt luôn nhanh hơn" (script cấm).
3. **Đếm ngược theo n** (n = 1.000, 10.000, 100.000, mỗi tờ một cỡ). Loại: bỏ mất ví dụ 6 số (cơ chế) và phần giới hạn của max.

## Logline và cung
Tính lại tổng từng đoạn thì hàng tỉ phép; chỉ cập nhật phần đổi thì chưa tới 150 nghìn, nhưng chỉ khi phép tính cộng–trừ được.
- Setup (0–10,9 s): tờ 1, hai thanh đo cùng tỉ lệ: thanh đen dài hết bề ngang (2.499.999.999), thanh đỏ chỉ là một chấm (149.999).
- Cơ chế (10,9–32,1 s): tờ 2 (4 cửa sổ, max 9), tờ 3 (+1 −2 = 7), tờ 4 (một dòng code, đỏ ở dòng `s += ...`).
- Bước ngoặt (32,1–48,7 s): tờ 5 (bảng: tính lại ~ n·k, trượt ~ n), tờ 6 (mảng nhỏ: 8 = 8).
- Giới hạn (48,7–64,4 s): tờ 7a (điều kiện), 7b (max: cặp phản chứng, gạch số rời đi, đỏ "max mới là 1 / 4").
- Kết (64,4–73,81 s): tờ 8 chốt; vòng đỏ cuối khoanh "chỉ cập nhật phần thay đổi"; outro trên tờ trắng.

## Benchmark
- Các video giải toán bằng bút lông trên giấy (một tờ một ý, bút không hiện): học nhịp "vẽ đen → ghi xanh → đỏ cuối cùng", để khoảng trống cho người xem; không lấy hình/ký tự của ai.
- Sách giáo khoa trình bày thuật toán bằng "dải ô + khung trượt" (cửa sổ vẽ bằng khung chữ nhật): học cách ô vuông bằng nhau và khung ôm đúng k ô; không lấy bố cục sách nào.

## Quy tắc mực (mỗi màu một nghĩa, không dùng hai nghĩa cùng lúc)
Giấy trắng ấm `#FAF9F5`; đen `#1B1C20` (cấu trúc, chữ, khung, gạch xoá); xanh `#2456D6` = giá trị đã cho (số của mảng, n, k, "ví dụ giả định" dùng đen không dùng xanh); đỏ `#E23B2E` = cái cần tìm/kết quả, mỗi tờ một nhóm đỏ, nét đỏ luôn là nét cuối trên tờ và giữ ≥ 1,5 s. Không có xám, vàng, nền tô.

## Danh sách cảnh (tờ), khung và lý do
Mọi cảnh là mặt phẳng nhìn thẳng xuống giấy (máy chỉ đi trên tờ). Máy gần như cố định (tờ vừa khung); **đẩy vào ≤ 1,15×** nhịp chậm vào chữ đỏ; không bao giờ cắt chữ. Đổi tờ = **peel** (0,6 s, mép dưới-phải bóc lên) ở mọi ranh giới nhịp trừ nhịp 7a→7b (cùng một bước lập luận, đổi tờ bằng peel nhưng có thể vẫn giữ mảng).

| Tờ | Lời (giây) | Hình |
|---|---|---|
| 1 | 0–10,9 | Tiêu đề viết tay (2 dòng, căn giữa). Dòng xanh `n = 100.000 · k = 50.000`. Hai thanh đo theo cùng tỉ lệ: đen = tính lại 2.499.999.999, đỏ chỉ là chấm = 149.999 (chữ đỏ lớn). Nhãn giả định + SourceTag. |
| 2 | 10,9–18,4 | Mảng `[2, 1, 5, 1, 3, 2]` (xanh), khung đen k=3 trượt qua 4 vị trí; tổng viết dưới từng vị trí; `max = 9` đỏ, khoanh đỏ cuối. |
| 3 | 18,4–26,9 | Hai cửa sổ liền kề; số 2 rời đi bị gạch (đen), số 1 mới có mũi tên vào; `8 + 1 - 2 = 7` (7 đỏ). |
| 4 | 26,9–32,1 | Mảnh giấy mã `sliding` (mono), dòng `s += a[i] - a[i - k]` khoanh đỏ. SourceTag docs. |
| 5 | 32,1–42,4 | Bảng 3 hàng; hai ô k cỡ nửa n khoanh đỏ; ghi chú `k nhỏ: ~n·k, không phải n²` đen. |
| 6 | 42,4–48,7 | `8 = 8` (hai cột, dấu `=`), `6 số, k = 3`. |
| 7a | 48,7–~57 | Câu đề + 3 dấu ✓ vẽ bằng nét. Nhãn "suy luận…", ghi chú float. |
| 7b | ~57–64,4 | Dòng ✗ + hai mảng phản chứng, số 5 rời đi bị gạch, đỏ `max mới là 1` / `max mới là 4`. |
| 8 | 64,4–70 | Dòng chốt viết tay, vòng đỏ cuối. Nhãn điều kiện. |
| 9 | 70–74 | Outro: câu cố định viết tay; nhãn "Giọng đọc tạo bằng TTS (AI)". |

## Cue map
Tempo ~92 BPM (0,652 s/phách), La trưởng Mixolydian → Mi thứ cho phần giới hạn → La trưởng giải, chỉ để nhạc vui; mọi cắt/peel/nét đỏ neo vào **mốc từ của Whisper** (`words.json`), không vào lưới phách. Phụ đề: mảnh giấy rách đáy (y ≤ 1436), cụm ≥ 1,5 s nếu được.

## Bảng âm thanh
| Phần | Nền | Foley | Nhạc |
|---|---|---|---|
| Hook (tờ 1) | giấy (nền phòng rất nhẹ) | tok + mực khi vẽ thanh; chấm đỏ: một "pop" | jazz bass pizz đi chậm + một nốt vibraphone khi chấm đỏ rơi |
| Tờ 2–4 | như trên | mỗi nét: tiếng bút lông trên giấy; mỗi khung trượt: tok | jazz bass đi, woodblock + shaker nhẹ; harp ở nét đỏ |
| Tờ 5–6 | như trên | tsk khi khoanh | giữ nhịp, giảm lớp |
| Tờ 7a–7b | như trên | gạch xoá: vài tsk nhanh; ✓ mỗi dấu một tok | nylon guitar gảy rời + bassoon staccato; **lặng gần như hoàn toàn** ở peel 7a→7b (nhạc+foley = 0 trong đúng khoảng lời đọc ngắt) |
| Tờ 8–9 | như trên | vòng đỏ cuối: pen + harp + glockenspiel | giải hợp âm, kết |
Peel: sột soạt giấy + trượt. Nhạc ≈ 10–14 dB dưới lời; duck khi có lời.

## Phụ đề và chữ
Phụ đề: mảnh giấy rách đáy khung (đen mực, 96 % trắng giấy), Be Vietnam Pro 40 px, ≤ 2 dòng × 30 ký tự. Chữ trên tờ: Patrick Hand (tiêu đề ≥ 56 px, nhãn ≥ 32 px, ghi chú nhỏ ≥ 30 px); code JetBrains Mono ≥ 34 px.

## So với DEMO.md (đọc SAU treatment; khác ≥ 4/6 mục)
| Mục | Demo `marker-paper` | Phim này | Khác? |
|---|---|---|---|
| Cấu trúc | một bài toán hình học giải rồi tổng quát hoá, ba tờ | một tuyên bố "rẻ hơn rất nhiều" kèm **giới hạn** và phản ví dụ, chín tờ | khác |
| Mở đầu | bút vẽ cảnh bãi biển, rồi câu hỏi viết ra | tiêu đề + hai thanh số đo đã đủ thông tin ở khung 0 | khác |
| Chiêu ký hiệu | push-through dấu góc vuông | thanh theo tỉ lệ (một thanh chỉ là chấm) + gạch số rời đi | khác |
| Máy | bám bút, đẩy 1,5–2×, pull back, push-through | gần như cố định, đẩy ≤ 1,15× vào vòng đỏ, không push-through | khác |
| Nhạc | D dorian, pizz bass + clarinet + bassoon + shaker + claves | La Mixolydian→Mi thứ, jazz bass + vibraphone + nylon guitar + woodblock; harp chỉ ở nét đỏ | khác (bass pizz giống nhau về loại) |
| Kết | vòng đỏ cuối rồi thẻ cuối viết ở góc | vòng đỏ cuối, **peel sang tờ trắng**, outro viết trên tờ trắng | khác |
Khác 6/6 ở cấp ý; chung với demo: chất liệu mực/giấy và ba màu mực (bất biến của style).
