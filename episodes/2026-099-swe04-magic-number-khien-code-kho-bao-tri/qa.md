# QA — 2026-099-swe04-magic-number-khien-code-kho-bao-tri

- **File kiểm:** exports/swe04-magic-number-khien-code-kho-bao-tri.vi.mp4 (+ subtitles_vi.srt, poster.jpg)
- **Ngày:** 2026-12-07
- **Kết quả (mới nhất, lượt 2):** passed có điều kiện (0 blocker, 0 major). Lượt 1 đã failed (4 major, 6 minor); xem mục "Lượt 2" bên dưới.

## Spec (ffprobe / ebur128 trên file xuất)
- 1080x1920, 30/30 fps (CFR), H.264 High yuv420p, AAC LC 48 kHz stereo, 77,83 s (video 77,77 s). Nằm trong 30–90 s.
- Loudness: I = -14,1 LUFS, LRA 2,0 LU, true peak -2,2 dBTP. Đạt (mục tiêu -14 LUFS, TP <= -1 dBTP; -2,2 thấp hơn ngưỡng nên không phải lỗi). Stem: voice -17,8 / music -32,3 / foley -29,5 LUFS, nhạc thấp hơn lời ~14 LU, không lấn lời.
- fps 30: docs/04 ghi 30 (24 chỉ cho dark-keynote), nên 30 đúng spec chung. Không phải lỗi.
- poster.jpg 1080x1920: dùng được (hook, đủ chữ, tâm 540).

## Lỗi

| Timestamp | Mô tả | Hạng mục | Mức độ |
|---|---|---|---|
| 17.2–18.2 s (nhịp 2, "Muốn đổi, phải tìm cho hết") | Nhãn (mascot) chạy dọc dòng 1 và **che chữ `.days` và `<=`** của `return (today - order_date).days <= 14` (frame ~17.5 s). Treatment/storyboard ghi mascot đứng trên mép trên, không che chữ. | khả năng xem | major |
| Suốt nhịp 2–8 (vd. 13–17 s, 21–28 s, 34 s, 41–73 s) | Phụ đề (y 1310–1440) **đè lên mép dưới cửa sổ** và vùng terminal khi camera đẩy vào (cửa sổ cao tới y 1365–1395). Không che chữ code nhưng chồng khung với khung, nhịp 8 gần như che hết terminal. Nhịp 1, 3 (đầu), 9 không bị. | khả năng xem | major |
| 34.6–35.2 s (nhịp 4) | Kết quả "chạy lại, hết mâu thuẫn" (`hạn đổi trả: 2026-12-31`, `mâu thuẫn : False` + dấu tích) chỉ rõ nét ~0,6 s rồi whip-pan sang tab khác; < 1,2 s tối thiểu của docs/04. Đây là nhịp chứng minh cách sửa. | khả năng xem | major |
| 59.0–60.8 s (nhịp 8) | Vùng code **trống ~2 s** (chỉ còn mascot, trống ~600 px) trong lúc lời đọc đang nói "Ruff mặc định bỏ qua 0, 1 và -1"; ví dụ `d <= 1` mới hiện ở ~60.5 s, đúng lúc lời đã nói xong. Cửa sổ cao hơn các nhịp khác, terminal chỉ còn dải mỏng dưới phụ đề. | khả năng xem / nhịp | major |
| 17–19 s, 27 s, 48–52 s, 64–69 s | Chữ và nhãn lệch ra ngoài x 180–900 khi camera đẩy: `✓ nói lý do` tới x~915, `✗ không bị cờ` / `✓ bị cờ` tới x~925; cửa sổ rộng tới x 135–946. Nằm trong vùng tránh UI bên phải (~180 px). Không có nút app nào ở độ cao này nhưng vượt quy ước. | khả năng xem | minor |
| 64–69 s (nhịp 8) | Dấu ✗ dùng cho "không bị cờ" (`d <= 1`), trong khi nhịp 6 ✗ nghĩa là "xấu". Nghĩa dấu không nhất quán, dù có chữ kèm. Hàng 3 hiển thị `o + timedelta(days=14)` (biến rút gọn `o`), không khớp `order_date` ở nhịp 1–4; nhãn "không bị cờ" của hàng này còn đang mờ dần ở 68 s. | nội dung / khả năng xem | minor |
| 49–52 s (nhịp 6) | Script ghi `FOURTEEN ✗ (= 30?)`; hình có dấu "?" mascot và gạch sóng nhưng **không có chữ/dấu ✗** cạnh FOURTEEN. Ý vẫn rõ qua VO + phụ đề. | nội dung | minor |
| 13.0–13.3 s | Pill chương cũ ("Đổi trả 14 → 30 ngày") mờ dần trong khi pill mới chưa hiện: khoảng ~0,3–0,5 s không có pill. Chấp nhận được (chuyển cảnh). | khả năng xem | minor |
| 74–77.8 s (outro) | Thẻ CTA phủ lên cửa sổ đã tối (y 991–1239), tâm 539,5, nhãn "Giọng đọc tạo bằng TTS (AI)" rõ, nằm trong thẻ. Chồng lớp có chủ ý (storyboard: thẻ nổi giữa trục). Không phải lỗi; ghi nhận. | khả năng xem | minor (ghi nhận) |
| Mô tả/publish | CC BY 4.0 (MuldjordKit, Lars Muldjord) mới ghi ở `video/CREDITS` và `assets/LICENSES.md`, **không có trong video**. Khi viết `publish.md` phải đưa dòng ghi công + link license + "đã chuyển cao độ/âm lượng" vào mô tả. publish.md chưa tồn tại nên chưa kiểm được dòng ghi chú TTS. | nội dung | minor (việc cho publisher-prep) |

## Checklist

**Nội dung**
- [x] Chữ/số/code trên hình khớp script đã pass và `research/code/output.txt`, `final_output.txt` (14/30, 2026-12-15, 2026-12-31, True/False, 19 ngày, Python 3.9.6, `PLR2004`, `RETURN_WINDOW_DAYS = 3`). Chuỗi "mua 2026-12-01 · hôm nay 2026-12-20 · 19 ngày" nhất quán (+19 ngày; +14 = 12-15). Không thấy khẳng định mới ngoài script. Ruff chỉ hiện mã `PLR2004`, không có thông báo nguyên văn, không có chẩn đoán mypy.
- [x] Phụ đề khớp VO: ghép toàn bộ cue của `subtitles_vi.srt` trùng từng chữ với `text` trong `vo.json` (32 cue gồm outro). Chính tả thuật ngữ đúng (magic number, RETURN_WINDOW_DAYS, PEP 8, Final, timedelta, Ruff). Số viết bằng chữ số ("14", "30", "15 tháng 12", "0, 1 và -1", "days 14"); "hai/ba" giữ dạng chữ khi là số đếm thường, đúng script.
- [ ] Giọng TTS: **chưa nghe bằng tai** (QA này không nghe được). `vo.json` có `asr_diffs` (code/cốt, trần/chân, ước/ức, window/windows, ruff mặc/roof mark, timedelta/kim delta): ASR đọc lệch ở Ruff, timedelta, RETURN_WINDOW_DAYS ("return window days"). **Cần người nghe xác nhận** ba thuật ngữ này theo luật phát âm tiếng Anh; đưa vào danh sách nghe của publish.md.
- [x] Nhãn ý kiến: nhịp 6 có "Theo mình" trong VO + pill "Theo mình: tên nói lý do nghiệp vụ" + chip "Quan điểm". Nhịp 5 giữ "mình đã thử". "Ví dụ giả định" ở thanh tiêu đề mọi nhịp và trong VO nhịp 1.
- [x] Nhãn "Giọng đọc tạo bằng TTS (AI)" có ở thẻ outro. (Dòng ghi chú TTS trong mô tả: chờ publish.md.) Series không phải Đình Sinh nên không cần "làng hư cấu".
- [x] Không PII/credentials: chỉ có `demo.py`, `final_runtime.py`, ngày giả định; không tên khách hàng, không tab trình duyệt, không đường dẫn máy.

**Kỹ thuật:** đạt (xem Spec).

**Khả năng xem**
- [x] Hook: frame 0 hiện đủ pill "Đổi trả 14 → 30 ngày", tiêu đề "Ví dụ giả định", ba dòng code đủ cả hai mép, phụ đề đúng; ~3 s sau chip đổi sang "Sau khi sửa: 2 trong 3 chỗ", dòng sót đỏ + "✗ sót". Không cận cảnh cắt chữ. Hiểu được khi tắt tiếng.
- [x] Chip nhịp 2 "Trước khi sửa: 14 ở 3 chỗ" vs nhịp 1 "Sau khi sửa: 2 trong 3 chỗ": có pixel wipe tua lại (6,6–7,2 s), cùng cửa sổ/tab/tiêu đề/mascot nên đọc là cùng một ví dụ ở hai thời điểm, không gây tưởng hai ví dụ. Đạt.
- [x] Không có chip mã tập ở bất kỳ frame nào.
- [x] Phụ đề <= 2 dòng, <= 30 ký tự/dòng, đáy y 1440, cỡ 40 px.
- [x] Tâm x=540 đo bằng bounding box mực trên 78 frame (1 frame/giây): phụ đề 538,5–540,0; pill chương 539,0–540,5; cửa sổ qua các mức zoom 540 (±1: 136–942, 150–931, 172–907...); thẻ outro 539,5–540,5. Mức 538,5 (cách 1,5 px) chỉ do cạnh glyph không đối xứng ("Gõ nhầm...", "Tên chỉ cho...") và khung pill vẫn cân; không coi là lỗi.
- [x] Nhịp 8: chữ đủ lớn, ✓/✗ luôn kèm chữ ("không bị cờ", "bị cờ"); độ dày/ghi chú "ruff bỏ qua 0, 1, -1 / quy ước công cụ, không phải luật ngôn ngữ" đọc được (nhưng xem lỗi major nhịp 8).
- [x] Không nhấp nháy mạnh (không có cắt cảnh gắt; chỉ pixel wipe 0,6 s ở 6,6 s và whip-pan 0,4 s ở 35 s).
- [ ] Cỡ chữ code 28 px thấp hơn docs/04 (code >= 36 px). Điểm mở đã biết: dòng code đọc được trong frame 1080x1920 ở mọi nhịp (chiều cao chữ ~30–40 px thực tế sau zoom camera), nên **minor, chấp nhận có điều kiện**; cần người xem trên điện thoại thật xác nhận, hoặc ghi ngoại lệ vào docs/04.

**Bản quyền:** Inter, JetBrains Mono (OFL, có file OFL), FreePats/VCSL (CC0), MuldjordKit (CC BY 4.0, ghi tác giả + link + "đã chuyển cao độ/âm lượng" trong CREDITS và LICENSES.md), nhân vật/giao diện tự vẽ, ruff MIT (không vào phim), giọng Hải Đăng đã xác nhận. Đạt; còn việc đưa ghi công CC BY vào mô tả.

## Đề xuất (không tự sửa video)
1. Nhịp 2: giữ mascot ở làn trên mép, không đi ngang qua dòng đang có chữ (hoặc bay qua rồi đáp ở vùng trống).
2. Giảm hệ số zoom / đẩy cửa sổ lên để đáy cửa sổ <= y 1290 ở mọi nhịp (như nhịp 1, 3, 9) hoặc thu cửa sổ nhịp 8 cho đủ chỗ; không để phụ đề đè lên khung.
3. Nhịp 4: kéo dài khung cuối (hết mâu thuẫn + dấu tích) tối thiểu 1,2 s, dời whip-pan sang nhịp 5 muộn hơn (còn khoảng nghỉ 0,3 s giữa VO nhịp 4 và nhịp 5).
4. Nhịp 8: hiện `d <= 1` ngay khi VO nói "0, 1 và -1" (~60,8 s trở đi) và bỏ thời gian trống 59–60,5 s; hoặc đưa ghi chú "ruff bỏ qua 0, 1, -1" lên trước.
5. Thống nhất nghĩa ✓/✗ ở nhịp 8 (vd. "không bị cờ" dùng dấu trung tính hoặc ✓), dùng `order_date` thay `o`.
6. Người nghe phải kiểm Ruff / timedelta / RETURN_WINDOW_DAYS trước publish.

## Điểm mở đã biết
- Code 28 px < 36 px (docs/04): minor, có điều kiện (xem trên).
- fps 30: đúng docs/04 (không phải lỗi).
- TP -2,2 dBTP: đạt (<= -1); ghi nhận, không phải lỗi.

---

# Lượt 2 (2026-12-07, QA độc lập, file mp4 dựng lại)

**Kết quả lượt 2: passed có điều kiện (0 blocker, 0 major, 4 minor còn lại + 3 việc cho người). 4/4 major lượt 1 đã đóng.**

## Spec đo lại
- ffprobe: 1080x1920, 30/30 fps, H.264, AAC 48 kHz stereo, video 77,77 s / audio 77,83 s.
- ebur128: I = -14,1 LUFS, LRA 2,0, true peak -2,3 dBTP (cũ -2,2). Stem: music -32,3, foley -29,3 LUFS (voice -17,8 theo lượt 1). Nhạc dưới lời ~14 LU. Không clip.
- Trích 78 frame (1 fps) + các frame 0,2–0,25 s quanh 34–36 s và 50–52 s, xem ở độ phân giải đầy đủ hoặc crop.

## Đối chiếu từng mục lượt 1 (cũ -> mới)
| Mục | Cũ | Mới | Kết luận |
|---|---|---|---|
| M1 nhịp 2, mascot che `.days` / `<=` (17,2–18,2 s) | che chữ | Frame 17,0 / 17,4 / 17,8: mascot đứng ở mép trên thẻ "điều kiện", cách dòng code ~35 px, không che ký tự nào; sang 18,2 s thẻ code đã tắt, mascot ở dải tab. | Đóng |
| M2 phụ đề đè cửa sổ/terminal nhịp 2–8 | đáy cửa sổ 1365–1395 | Terminal đáy y 1287 ở mọi frame đo (dò dải terminal tại x=300, hầu hết frame 1286–1287; frame lệch là do chữ terminal/phụ đề che mẫu, kiểm tay 17,4 / 35,4 / 60,5 / 66 / 69 / 71 s đều 1290). Phụ đề từ y 1310 (khung) tới 1440, khe ~20 px, không chạm. Cửa sổ chỉ zoom 1,03 (x 170–910). | Đóng |
| M3 nhịp 4 kết quả < 1,2 s | ~0,6 s | Kết quả đủ 4 dòng hiện từ ~34,2 s; dấu tích + vạch xanh từ ~34,6 s; dòng nét tới ~35,6 s rồi mờ (frame 35,6 mờ nhẹ, 35,8 chuyển terminal trống): kết quả nét ~1,4 s, tích ~1,0 s. Khung 35,4 s đọc rõ `hạn đổi trả: 2026-12-31`, `mâu thuẫn : False` + tích. Lưu ý: tab `final_runtime.py` ở 35,4 s đang nhoè (đổi tab), nhưng nội dung chính là terminal. | Đóng (sát ngưỡng) |
| M4 nhịp 8 trống 59–60,8 s | `d <= 1` hiện 60,5 s | `d <= 1` đã có từ <= 58,5 s (hiện trước VO "0, 1 và -1"); ô vàng quanh `1` + dòng "ruff bỏ qua 0, 1, -1" xuất hiện ~61,0 s đúng lúc cue 27 ("0, 1 và -1" 60,94–64,94 s); "ruff không cờ" ~62,5 s; dòng 2 `d <= 14` + `PLR2004` + "ruff cờ" ~66 s khi VO nói "Nó chỉ bắt số"; dòng 3 `order_date + timedelta(days=14)` ~67–69 s khớp "không bắt timedelta days 14". Không còn đoạn trống; mascot luôn có việc. | Đóng |
| m1 chữ ngoài x 180–900 | tới 915–946 | Chữ code/nhãn đo bằng mắt: mép phải xa nhất `ngày."` ~890 (17,4 s), `✓ nói lý do` ~866, `ruff không cờ` ~864; khung cửa sổ 170–910 (zoom 1,03, tâm 540). Khung 10 px vượt nhẹ, chữ trong 180–900. | Đóng (chữ), khung 170–910 ghi nhận |
| m2 ✗ cho "không bị cờ", `o` vs `order_date` | không nhất quán | Nhịp 8: bỏ dấu ✗, chỉ còn nhãn chữ "ruff không cờ" / "ruff cờ"; dòng 3 dùng `order_date`. | Đóng |
| m3 thiếu ✗ cạnh FOURTEEN | thiếu | Có `✗` đỏ cạnh `FOURTEEN = 30`, gạch sóng vàng, "minh hoạ", nhãn "nói dối" bên phải hàng hồng. | Đóng; xem N1 |
| m4 pill chương nhịp 2->3 trống | mờ 0,3–0,5 s | Không kiểm lại từng 0,1 s; khung 13 s vẫn có pill. Chấp nhận như cũ. | Giữ minor |
| m5 outro thẻ phủ cửa sổ | có chủ ý | Frame 76 s: thẻ trắng 170–909 (tâm 539,5), y 982–1228, dòng "Giọng đọc tạo bằng TTS (AI)" trong thẻ; mascot nằm trên, không chạm. | Ghi nhận |
| m6 CC BY trong mô tả | chưa có publish.md | Việc cho publisher-prep, không đổi. | Giữ |

## Mục cần xem kỹ do yêu cầu
- **Nhãn "nói dối" (nhịp 6, ~51 s)**: hiện ở 51,0 s (mờ dần vào) khi hàng hồng đang đậm: hồng nhạt trên hồng, gần như không đọc được ~0,25 s; từ 51,25 s chữ đỏ đậm trên nền hồng nhạt, đọc rõ; còn ở 51,5–51,8 s khi nền hồng tắt. VO nói "FOURTEEN sẽ nói dối" 50,1–51,8 s nên nhãn đọc được trong ~0,6 s cuối. N1 minor: nhãn tương phản thấp ở 50,8–51,1 s; nên hiện sớm hơn hoặc chữ đậm hơn khi nền hồng đậm.
- **✗ cạnh FOURTEEN**: có, tâm ~455 x, tách khỏi `30` ~30 px, không dính. **Nhãn "minh hoạ"**: dưới dòng, không chạm hàng hồng (khe ~12 px).
- **Mascot nhịp 6**: dấu "?" và mascot không đè chữ; mascot đáp sát nhãn "nói dối" (đáy mascot cách mép trên hàng hồng ~0–3 px ở 50,25–50,75 s): chạm nhẹ, không che chữ. Ghi N2 minor.
- **Nhịp 8**: "ruff không cờ" (đậm, xám đen) đủ tương phản; "ruff cờ" ở 66 s màu nâu nhạt (đang vào), đọc được; từ ~67 s đậm. Mascot cách "ruff cờ" ~8 px (67 s), không đè. Nửa dưới cửa sổ y 880–1150 trống ~270 px ở 62–66 s: chấp nhận (khoảng thở, terminal tối chiếm đáy), N3 minor.
- **Hook frame 0**: pill "Đổi trả 14 -> 30 ngày", tiêu đề "Ví dụ giả định", ba dòng code 14 đủ mép, mascot, phụ đề "Cửa hàng đổi chính sách / đổi trả từ 14 lên 30 ngày." Hiểu được khi tắt tiếng. Đạt.
- **Outro**: có "Follow kênh và ấn thích để không bỏ lỡ video mới!" + "Giọng đọc tạo bằng TTS (AI)". Đạt.

## Đo tâm x=540
- 78 frame: bounding box mực chữ phụ đề 538,5–540,0 (lệch tối đa 1,5 px do glyph không đối xứng như lượt 1); khung pill phụ đề 539,0–541,0 ở các frame đo sạch (các ngoại lệ 565–660 là phép đo dính chữ/fade, kiểm tay frame 18,2 / 35,4 / 51 / 60,5 / 66 đều đối xứng quanh 540). Cửa sổ 540 ±0,5 (172–908 ở zoom 1,03, 182–897 ở nhịp 1/9). Thẻ outro 539,5. Pill chương 539–540,5.
- Chữ nội dung đạt x 180–900; khung cửa sổ 170–910 là cạnh khung, không phải chữ.

## Phụ đề / SRT
32 cue, kiểm khớp frame tại 0, 18,2, 35,4, 51, 60,5, 66, 76 s: đúng cue, đúng chính tả (RETURN_WINDOW_DAYS, FOURTEEN, Ruff, timedelta). Các số bằng chữ số. Cue 31 -> outro 73,48 s hợp lý.

## Rủi ro producer đã nêu
1. **Zoom giới hạn 1,03, phim tĩnh hơn**: đánh giá không làm hỏng nhịp. Vẫn còn pixel wipe 6,6 s, whip-pan 35 s, mascot chuyển động, ô vàng/highlight, đổi tab; chữ đọc được tốt hơn (không tràn). Nguy cơ giữ chân hơi giảm, nhưng không phải lỗi QA. Ghi để so analytics.
2. **Foley đổi chưa nghe**: QA không nghe được. Số đo: foley -29,3 LUFS (cũ -29,5), nhạc -32,3, true peak -2,3, không clip. **Cần người nghe** các điểm: im lặng #1 (26,6–28,3 s), foley khi gõ terminal, wipe 6,6 s, không có foley đè từ khoá.

## Còn mở trước publish (người)
- Nghe TTS: Ruff, timedelta, RETURN_WINDOW_DAYS, FOURTEEN, PLR2004 (theo `pronunciation.tsv`).
- Xem thử trên điện thoại cỡ chữ code 28 px (thấp hơn 36 px docs/04; ngoại lệ chấp nhận có điều kiện).
- publish.md: ghi công CC BY 4.0 (MuldjordKit), dòng ghi chú TTS, nhãn ví dụ giả định.

## Kết luận lượt 2
QA GATE: **passed** (có điều kiện: người nghe TTS + foley, kiểm điện thoại). Minor còn lại: N1 (nhãn "nói dối" tương phản thấp ~0,3 s), N2 (mascot sát hàng hồng), N3 (nửa dưới cửa sổ nhịp 8 thưa), m4. Không sửa video.
