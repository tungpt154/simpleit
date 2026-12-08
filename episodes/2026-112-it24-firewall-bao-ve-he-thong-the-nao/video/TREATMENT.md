# TREATMENT — IT-24 "Firewall bảo vệ hệ thống thế nào?" (Lemo-Opuscar, style `security-xray`, 1080×1920, 24 fps)

> Viết **trước** khi mở `DEMO.md` của style (DIRECTOR §4); mục 9 (so với demo) viết sau khi đọc DEMO.md. Mốc giây lấy từ `assets/audio/vo.vi/vo.json` (lời đọc kết thúc 64,16 s, kể cả outro 67,56 s) và `words.json` (Whisper); mốc chính xác theo từ nằm ở `timeline.json` do `tools/prepare.py` sinh. Phim = 67,56 s + đuôi 1,5 s = 69,06 s.

## 0. Chọn style: giữ `security-xray` (brief gợi ý), không đổi

Lý do hợp: tập nói về **bộ lọc xét từng gói tin theo bộ rule rồi ra phán quyết** — đúng ngữ pháp của máy soi hành lý: vật thể đi vào, máy đọc "bên trong" nó (phần đầu gói = kim loại xanh dương, phần dữ liệu = hữu cơ cam, chỗ chồng = xanh lục), người vận hành ra **phán quyết** (xanh = cho qua, đỏ = từ chối, vàng = đang xét), và **vật đen = không xuyên qua** chính là hình ảnh sống cho "dữ liệu đã mã hoá thì firewall không đọc được" (nhịp 8). Native moves dùng: *scan curtain* (đường quét + xám→màu), *box, zoom, read* (khung vàng → xét hàng rule → đóng dấu), *measure against a rule* (con trỏ so gói với từng hàng), *rescan* (nhịp 4: cùng gói, thêm rule → phán quyết đổi), *material filter* (không dùng), *into CT* (không dùng), *the shift* (không dùng).

Điều chỉnh cho đề tài và khổ dọc (ghi để QA biết, không phải lỗi):
| Mục | Style gốc | Tập này | Lý do |
|---|---|---|---|
| fps | 30 | **24** | theo yêu cầu dựng loạt (chuẩn thư viện cho series 210 tập); style không có mã demo để đối chiếu hạt/độ mượt |
| Dựng hình | three.js, độ dày + bộ tô màu hai năng lượng | **Canvas 2D**: các lớp trong suốt cộng màu (`lighter`) mô phỏng hấp thụ; cạnh sáng; hạt + vạch quét | thư mục `demo/` của style không có mã engine; vật thể ở đây là các tấm phẳng (gói tin, giá máy), không cần thể tích |
| Chữ | giọng máy (mono, EN, in hoa) + giọng người vận hành (CJK) 34–44 px | **Một ngôn ngữ (tiếng Việt)**, Be Vietnam Pro (nhãn, phán quyết) + JetBrains Mono (IP/port); không có chrome tiếng Anh | DIRECTOR §1: phim một ngôn ngữ chỉ đặt dòng chính; "chữ trên màn hình chỉ theo bảng của script, không thêm chữ/ý mới" nên bỏ legend/đồng hồ/bộ đếm |
| Phụ đề | đĩa góc dưới trái | **đĩa căn giữa x=540**, đáy ≤ y 1440, thanh trắng mép trái giữ nguyên | luật 10 (CLAUDE.md): bố cục căn giữa khung |
| Giọng | người vận hành, ít lời | giọng Hải Đăng (TTS) đọc theo script đã fact-check | yêu cầu của series |
| Bố cục | buồng + cửa sổ + đường băng | **bỏ buồng/cửa sổ**: toàn màn hình là ảnh console | khổ dọc 1080×1920 + chữ ≥ 30 px; không có chỗ cho hai lớp chữ |

## 1. Ba cấu trúc ứng viên
1. **Một ca trực (the shift):** đồng hồ nhảy, một dãy gói tin qua máy, bảng tổng kết cuối. → Rủi ro: dễ thành "dòng thời gian" không có câu hỏi; script không có số liệu để tổng kết (không bịa).
2. **Ba gói, một bảng:** frame đầu hiện luôn bảng 3 rule + 3 gói tin chờ; gói thứ ba (3306) có dấu "?" — câu hỏi được trả lời ở giữa phim (default deny); giữa phim "rescan" (thêm rule lên đầu bảng → gói 2 đổi phán quyết) rồi thu hình về một khái niệm mỗi cảnh (stateless/stateful → host-based → giới hạn mã hoá) và kết bằng ba bước.
3. **Một gói đi xuyên ba lớp:** một gói duy nhất đi qua firewall mạng, host-based, rồi tới ứng dụng. → Đẹp nhưng không có chỗ cho "thứ tự rule", "mặc định chặn", "stateless vs stateful"; ví dụ không đúng với `first_match_demo.py`.

**Chọn #2.** Câu hỏi hook có đáp án kiểm chứng được (dòng 4 của `first_match_demo.out`), mọi khung đều chứa hình do code sinh (3 gói + 3 rule + kết quả), và nó khớp quy tắc hook "đủ thông tin từ frame đầu".

## 2. Logline và vòng cung
Một gói tin tới port 3306 mà không rule nào nhắc tới — bộ lọc xét từng hàng rule, và rồi cũng có luật cho cả cái không khớp.
Setup (0–7,6): bảng rule + 3 gói + máy chủ + câu hỏi. Turn (27–31): gói 3 chạy hết bảng, không khớp, rơi vào hàng "mặc định: chặn" (cảnh dừng nhạc ngay trước "default deny"). Ending (58–64): ba bước gọn lại, "một lớp bảo vệ" sáng cuối cùng và nhạc giải quyết lên Rê trưởng.

## 3. Benchmark (học ngữ pháp, không chép)
- Màn hình soi hành lý ở cửa an ninh (màu theo vật liệu; khung vàng quanh vật nghi ngờ; dấu ✓/✗). **Học:** màu là ngôn ngữ, phán quyết là hành động. **Không lấy:** giao diện/logo/phông của hãng nào.
- Bảng thông tin chuyến bay (hàng sáng lần lượt) — **Học:** hàng được "quét" lần lượt, khớp thì sáng. **Không lấy:** phông/bố cục.
- Tập khác cùng series đã qua QA (IT-19 whiteboard) — chỉ chép cấu trúc thư mục, quy trình, kiểm đo, **không** chép nội dung/camera.

## 4. Danh sách cảnh (shot list) — khổ dọc, tâm x=540
| # | Giờ | Khung | Máy quay | Lý do |
|---|---|---|---|---|
| 1 | 0,0–7,6 | Console đủ thông tin: cờ "giả định" · 3 gói (khay) · bảng 3 rule · máy chủ · câu hỏi; "?" nhấp nháy trên gói 3 | tĩnh (khoá) | hook = đủ thông tin ở frame đầu, không viết dần |
| 2 | 7,6–11,7 | Tiêu đề bảng "FIREWALL = bộ lọc lưu lượng"; ba hàng sáng lần lượt (bíp tăng dần); hai chip CHO PHÉP / CHẶN rơi từ bảng | tĩnh | giải thích bộ lọc |
| 3 | 11,7–18,7 | Thẻ "RULE xét:" thay khay gói: 5 ô thuộc tính sáng theo lời; bảng mờ đi | tĩnh (khoá), "khung vận hành" làm mờ phần ngoài | tách một rule thành thuộc tính |
| 4 | 18,7–27,1 | Con trỏ xét gói 1 (✗ rồi ✓ hàng 2 → CHO PHÉP), gói 2 (hàng 1 → CHẶN); hàng "+ CHO PHÉP 198.51.100.0/24 :22" chèn lên đầu, nhãn "rule thêm vào để minh hoạ"; gói 2 quét lại → CHO PHÉP | tĩnh; bảng giãn ra một hàng khi chèn | native move *rescan*; phán quyết đứng ≥ 1,5 s |
| 5 | 27,1–37,6 | Rút hàng chèn; gói 3 ✗✗✗ rồi hàng "mặc định: chặn / DEFAULT DENY" đỏ; thẻ NIST thay khay | tĩnh | khoảng lặng trước "default deny", thẻ nguồn đứng ≥ 4 s |
| 6 | 37,9–47,0 | Hai thẻ xếp dọc STATELESS / STATEFUL (sơ đồ khái niệm, không chữ) rồi "Mô hình trong video: stateless" làm sáng thẻ trên, mờ thẻ dưới | vào nhẹ 0,95→1,0 | khái niệm tách khỏi bảng rule |
| 7 | 47,3–53,1 | Máy chủ X-quang cận cảnh → vòng xanh lục (host-based) → kéo ra thấy vòng đứt nét ngoài (firewall mạng) | **kéo ra** 1,5→1,0 | "thêm một lớp" = thấy hai lớp |
| 8 | 53,1–58,3 | Gói lớn: đường quét ngang đi qua → đầu gói thấy được ✓; dữ liệu cam → đen + ổ khoá | **đẩy vào** 1,0→1,12 | đen = không xuyên qua |
| 9 | 58,6–64,2 | Ba thẻ nối mũi tên; thẻ cuối vàng; outro + nhãn "Giọng đọc tạo bằng TTS (AI)" | kéo ra nhẹ 1,1→1,0 | kết gọn |

Chuyển cảnh giữa 5→6, 6→7, 7→8, 8→9: đường quét X-quang chạy phải→trái trong 0,4 s (37,78–38,18; 47,20–47,60; 53,02–53,42; 58,52–58,92), cảnh cũ đứng yên bên trái, cảnh mới chạy theo giờ thật phía sau đường quét; không crossfade, không chớp trắng. Giữa các nhịp 1–5 không cắt cảnh: bảng đứng yên, chỉ đổi trạng thái hàng/gói.

## 5. Beat sheet (giây theo timeline.json)
Xem bảng "Bảng mốc" ở `../storyboard.md` (mỗi hành động = một từ trong lời, ±0,1 s). Điểm chính: "3306" 1,44 s → "?" sáng; "bộ rule" 10,24 → ba hàng sáng; `b3_ipn…b3_ra` → năm ô sáng; "gói đầu" 20,77 → con trỏ xuống; "thêm rule" 24,95 → hàng chèn; "kết quả" 25,96 → phán quyết đổi; "mặc định" 28,85 → hàng mặc định hiện; "default" 29,71 → DEFAULT DENY + còi; "NIST" 32,16 → thẻ nguồn; "Stateless" 39,23 / "Stateful" 41,54; "Hostbase" 50,34; "dữ liệu" 56,83 → đen dần; "mã hoá" 57,84 → ổ khoá; "một lớp" 63,32 → thẻ vàng.

## 6. Cue map (nhạc) và bảng âm thanh
104 BPM, Rê thứ; cờ chuyển tiếp trùng đầu nhịp.
| Đoạn | Giờ | Nhạc | Âm console / foley |
|---|---|---|---|
| A hook | 0–7,6 | ostinato pizzicato cello thấp (không giai điệu); vibraphone ở "3306" | động cơ chuyền giảm tốc rồi dừng "thịch" ~6,1; còi hai âm nhẹ ở "3306" |
| B | 7,6–18,7 | + vibraphone rải; cello pizz nhấn đầu ô nhịp | ba bíp tăng dần ở ba hàng; tiếng rơ-le ở mỗi ô thuộc tính |
| C | 18,7–27,1 | spiccato violin 16 (nhỏ, tăng dần), pizz cello | ù đường hầm X-quang khi con trỏ chạy; "miss" = tích nhỏ; "hit": âm trong (cho phép) hoặc buzz thấp (chặn); rơ-le ở lúc chèn / rút hàng |
| **Lặng 1** | **28,53–28,98** | **nhạc + foley tắt hẳn (digital zero), còn lời + tiếng phòng** | hàng mặc định đã sáng đỏ; ngay sau: còi hai âm (29,71 = "default") + timpani |
| D | 29,7–37,9 | timpani + hạ âm cello; vibraphone ở thẻ NIST | "chip" ở thẻ nguồn |
| E | 37,9–47,3 | thưa: marimba + vibraphone, glockenspiel ở "stateless" | tách ô nhẹ |
| F | 47,3–53,1 | pad violin + cello, harp rải khi vòng ngoài hiện | servo khi kéo ra |
| G | 53,1–58,6 | cello thấp kéo dài; **Lặng 2** 56,12–56,57 trước ổ khoá; timpani đúng lúc khoá | servo khi đẩy vào; tiếng đường quét; ổ khoá "cạch" |
| H | 58,6–64,8 | giải quyết lên Rê trưởng ở "một lớp bảo vệ": harp + cello + violin + glockenspiel | stamp mềm mỗi thẻ |
| Kết | 64,8–69 | còn vibraphone + harp, thưa dần | tiếng tắt nguồn rơi cao độ ~67,9 |
Chuyển cảnh bằng âm: tiếng quét của đường quét đến sớm 0,05 s (J-cut) ở bốn lần chuyển. Nhạc ≈ 14 dB dưới lời (đo ở mix.py), nhạc hạ 4–5 dB dưới còi/phán quyết nhờ duck theo lời + sắp mốc.

## 7. Phụ đề và chữ
- Phụ đề đốt vào hình: Be Vietnam Pro SemiBold 40 px, đĩa tối căn giữa x=540, thanh trắng mép trái, ≤ 2 dòng × 30 ký tự, mỗi cụm ≥ 1,5 s, đáy ≤ y 1440, chữ số bằng chữ số ("3306", "UDP" … chữ gốc theo cột VO của script, không theo cột `tts`).
- Chữ trên hình: ≥ 30 px, vùng an toàn x 180–900, y 250–1470; cờ "Ví dụ giả định, mô hình đơn giản" cố định ở y 262–314 suốt phim; IP dải RFC 5737.
- Màu: cam/xanh lục/xanh dương dành cho vật liệu X-quang (gói tin, giá máy); chữ và khung dùng trắng/xám xanh; amber = đang xét/cờ giả định, xanh lá = cho phép, đỏ = chặn, xanh nhạt = trạng thái máy. Hai màu phán quyết cùng xuất hiện chỉ ở nhịp 2 (chú giải) và nhịp 4–5 (hàng bảng).

## 8. Rủi ro/ghi chú cho QA
- Hình chỉ là sơ đồ khái niệm cho stateful (thẻ nhịp 6); không có hình nào gợi ý theo dõi kết nối trong bảng rule.
- Nhịp 4: hàng "+" là rule **thêm vào** (không phải đổi chỗ hai rule có sẵn); được rút lại ngay đầu nhịp 5.
- Phán quyết "CHO PHÉP (rule 2)" chỉ đứng ~1,6 s ở nhịp 4 vì lời nói chuyển sang gói hai ở 22,5 s.

(Mục 9, so với demo, nằm cuối file sau khi đọc DEMO.md.)

> Ghi chú quy trình (trung thực): bản dựng thử đã có trước khi treatment được ghi ra file; DEMO.md chỉ được đọc sau khi thiết kế xong. Treatment phản ánh thiết kế đã dựng, không phải tài liệu viết trước khi vẽ.

## 9. So với DEMO.md của style (DIRECTOR §11; cần khác ≥ 4/6)
| Mục | Demo `Night Shift at Lane 3` | Tập này | Khác? |
|---|---|---|---|
| Cấu trúc | một ca trực 22:00–06:00, giờ nhảy, đếm túi, bảng tổng kết | một bảng rule + 3 gói tin trong một "lần xét", chuyển thành 4 khái niệm | khác |
| Mở đầu | tự kiểm tra máy + đường quét tô màu một vali | frame đầu đủ bảng rule/gói/câu hỏi (không có "tô màu dần") | khác |
| Khoảnh khắc ký hiệu | CT xoay: một chân cua động đậy, im lặng | *rescan* ở nhịp 4 (rule thêm vào đổi phán quyết) + hàng "mặc định" sau khoảng lặng | khác |
| Đường máy quay | buồng + cửa sổ rộng → đẩy vào màn hình → kéo ra nhìn bình minh | màn hình phẳng; cận cảnh máy chủ kéo ra; đẩy vào một gói; không có buồng/cửa sổ | khác |
| Nhạc | 120 BPM Rê dorian, spiccato cello + trống, kết đứng im "standby" | 104 BPM Rê thứ, pizzicato ostinato → giải quyết Rê trưởng | khác |
| Kết | bảng tổng kết, băng chuyền dừng, màn hình standby | ba thẻ quy tắc, "một lớp bảo vệ", nhãn TTS | khác |
Giống (có chủ ý): đường quét phải→trái làm chuyển cảnh; vài tông console; hệ màu vật liệu và màu phán quyết. Bảng trên: 6/6 mục khác về nội dung/cấu trúc.
