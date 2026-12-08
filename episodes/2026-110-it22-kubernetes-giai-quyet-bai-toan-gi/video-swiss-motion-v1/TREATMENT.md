# TREATMENT — IT-22 "Kubernetes giải quyết bài toán gì?" (Lemo-Opuscar, style `swiss-motion`, 1080×1920, 24 fps)

> Viết **trước** khi mở `DEMO.md` của style (DIRECTOR §4). Mốc giây lấy từ `assets/audio/vo.vi/vo.json` (lời đọc kết thúc 60,64 s, kể cả outro 64,04 s) và `words.json` (Whisper, đã in từng từ + giờ để chọn chỉ số); mốc chính xác theo từ nằm ở `timeline.json` do `tools/prepare.py` sinh. Phim = 64,04 s + đuôi 1,5 s = 65,54 s.

## 0. Chọn style và lý do ĐỔI so với gợi ý `briefing-board`

Brief gợi ý `briefing-board`; **đổi** sang `swiss-motion`, vì:

1. `briefing-board` dựng bằng **ảnh chụp thật của vật thật** đã cắt nền (STYLE §1–2: "never a generated image presented as a real object"; cần mô hình tách nền BiRefNet ~970 MB, ảnh Wikimedia kèm license). Pod, node, controller, Scheduler **không có vật thể thật để chụp**; thay bằng ảnh minh hoạ thì trái đúng điều STYLE cấm, còn vẽ tay bằng marker thì thành `whiteboard` (đã dùng ở IT-19).
2. Nội dung của tập là **một hệ thống có quy tắc**: lưới 3 node, mỗi node chứa Pod, một vòng lặp "so sánh rồi chỉnh". `swiss-motion` sinh ra cho đúng loại này: lưới modul có ý nghĩa ("the grid means something": 3 cột = 3 node), một màu tín hiệu duy nhất, và **"the exception"**: một phần tử phá lưới. Ở đây chính là **Pod biến mất** (màu tín hiệu cam, trôi tuyến tính ra ngoài lưới), rồi Pod thay thế; phim kết khi lưới khép lại.
3. Ngữ pháp "knife cut" (xoá = một nhát cắt rồi gập về đường giữa) khớp với "bản sao biến mất / bị thay"; "re-flow" khớp với việc Pod mới xếp vào chỗ trống.
4. Không trùng láng giềng: IT-11…IT-24 đã dùng iso-infographic, blueprint, hologram-hud, microgame, whiteboard, transit-map, game-show, ascii-crt, living-screencast, telestrator, assembly-line-diagram, circuit-board, dark-keynote, oscilloscope-math (IT-20 sketchnote, IT-21 teardown; kế bên dự kiến map-explainer, security-xray). `swiss-motion` chưa dùng; nền giấy sáng + đồ hoạ phẳng cũng khác hẳn các tập tối xung quanh.
5. Không có mã engine demo trong thư viện (`styles/swiss-motion/` chỉ có `STYLE.md`, `DEMO.md`, `style.json`, `.srt`): engine 2D canvas (`engine.js`: đường cong `cubic-bezier(.7,0,.2,1)`, clip-reveal chữ, nhát cắt, camera ma trận 2D) tự viết, nhỏ và dễ kiểm bố cục hơn mọi style 3D.

| Mục | Giá trị |
|---|---|
| Khung / fps | 1080×1920, **24 fps** (STYLE.md `swiss-motion` mục 5: "Smooth 24 fps"; không cần 30) |
| Giọng | Hải Đăng (TTS, VieNeu); nhãn "Giọng đọc tạo bằng TTS (AI)" ở cảnh cuối |
| Giấy / mực / tín hiệu | giấy `#F2F0EA`, thẻ trắng `#FFFFFF`, mực `#141414`, xám `#D9D6CE` / `#8C897F`, **tín hiệu duy nhất cam `#FF5A00`** = "Pod ngoại lệ" (Pod bị mất, rồi Pod mới); không có màu thứ hai, không có đỏ/xanh |
| Phông | **Archivo** (SIL OFL, neo-grotesque, có tiếng Việt; một họ cho cả phim, nhiều độ đậm). Mã YAML cũng dùng Archivo (đậm 600): STYLE yêu cầu một họ; không có ligature để tắt |
| Nhịp | 120 BPM, lưới móc kép 0,125 s = 3 khung hình (mọi mốc hình làm tròn về lưới này để rơi trên khung nguyên) |
| Khoảng lặng thật | 2: trước "Nhớ nhé" (cú dừng cả hệ, giây 56,0 → 56,3 chỉ còn tiếng phòng; xem §6) và đuôi 64,04 → 65,54 |

## 1. Ba cấu trúc ứng viên

**A. Một cột trang, mỗi ý một trang (danh mục).** Câu hỏi → định nghĩa → desired state → Pod → controller → Scheduler → Service → runtime → kết, mỗi trang một tiêu đề lớn và vài dòng chú thích. Đọc rõ nhưng không cho thấy *vòng lặp*; người xem đọc thay vì thấy hệ thống tự sửa.

**B. Trang đôi "mong muốn | thực tế".** Cả phim là một trang đôi: trái là khai báo, phải là thực tế, rồi mọi nhịp là một dòng của bảng so sánh. Rõ về khái niệm, nhưng 9:16 chỉ cho mỗi bên ~330 px, nhãn Pod/node tụt dưới 30 px.

**C. Một lưới 3 node và một ngoại lệ (chọn).** Mở bằng **tác phẩm đã xong**: lưới 3 node × 3 Pod, một Pod mờ có dấu cắt màu cam (đã đủ chữ ở khung 0), rồi bị **tháo thành các quy tắc** (định nghĩa, `replicas: 3`, Pod, controller, Scheduler, Service, runtime) trên các trang mà máy quay "hard pan" qua; cùng một lưới tái xuất ở 4 trang (đối xứng quanh x=540), Pod cam là *ngoại lệ* duy nhất, đi tuyến tính (không bám lưới); cuối cùng nó **chui lại vào lưới** (cam → mực), thanh "thực tế" khớp gần thanh "mong muốn", và máy quay cuộn ngược về lưới 3 × 3 đã đủ.

**Chọn C**, vì: (1) mô hình tinh thần "khai báo → hệ thống tự kéo về" thành *hình thấy được* (một ô trống rồi được lấp), không cần nói thêm; (2) cùng một lưới ở nhiều trang cho vòng nhớ cho "node chứa Pod"; (3) mỗi trang ≤ 1 chuyển động chính, chữ lớn, hợp dọc.

**Logline.** Một Pod của lưới biến mất; hệ thống không hỏi ai, chỉ so "mong muốn 3" với "hiện tại 2" và vá ô trống, cho tới khi lưới đủ lại.
**Cung.** Mở (0–7 s: lưới đã xong có lỗ) → Thiết lập (7–29 s: node, desired state, Pod, Deployment) → **Bước ngoặt** (29–38 s: vòng lặp thấy 2 ≠ 3, nhát cắt xoá bóng Pod cũ, Pod mới nảy ra) → Hệ quả (38–56 s: Scheduler chọn chỗ, Pod tạm thời + Service, runtime) → Kết (56–64 s: "mong muốn" và "thực tế" khớp gần, cuộn ngược về lưới đủ).

## 2. Benchmark (học ngữ pháp, không chép hình)

- **Áp phích/nhận diện chuyển động kiểu Zurich–Experimental Jetset**: lưới nhìn thấy được, bậc chữ cực lớn/nhỏ, mỗi chuyển động là một nốt nhạc. Học: *mọi thứ rơi đúng phách*, chữ chui ra từ khung cắt. Không chép: bố cục áp phích nào, vòng tròn đồng tâm, phông Helvetica.
- **Bảng tin chuyến bay / bảng điều độ ga (split-flap, timetable)**: dữ liệu dày nhưng đọc nhờ ô lưới và một màu cảnh báo. Học: một màu duy nhất cho thứ đang bất thường. Không chép: giao diện, chữ.
- Âm nhạc: **motorik** (Neu!/Kraftwerk-style 4/4 đều) chỉ học *nhịp đập đều làm lưới thời gian*; không chép nốt.

## 3. Lưới và bố cục (1080×1920; căn x = 540 theo NÉT MỰC)

- Lưới **modul 60 px** (12 cột × 60 = 720, x 180–900). Mọi khối căn theo lưới, và **mọi cụm chữ/hình đối xứng quanh x=540**: STYLE nói "flush-left" nhưng CLAUDE.md luật 10 buộc căn giữa theo khung, nên dòng chữ được căn giữa từng dòng (tâm nét mực, đo `actualBoundingBox`, `letterSpacing` giống lúc vẽ); đây là **chỗ lệch STYLE có chủ ý** (§9).
- Dải cố định của khung (không thuộc "trang"): **dải đầu** y 0–306 (giấy phẳng, chứa cờ "Ví dụ giả định" y ≈ 262–292), **dải đáy** y 1318–1920 (giấy phẳng + vạch 1 px; phụ đề). Trang trượt *dưới* hai dải này, nên mọi chuyển cảnh không làm chữ chồng lên phụ đề hay cờ.
- Mỗi trang cùng một khuôn: **vùng tiêu đề** y 330–500 · **vùng hình** y 520–1000 · **vùng chú thích** y 1040–1290 (đáy ≤ 1290; phụ đề y ≤ 1440).
- Node: thẻ trắng rộng 208 px, cách nhau 24 px (3 thẻ + 2 khe = 672 px → x 204–876, đối xứng 540; tâm 3 thẻ ở x = 308 / 540 / 772). Pod: khối mực 160×72 trong thẻ. Khung vòng lặp (nhịp 5) x 180–900.
- Chữ ≥ 30 px ở mọi nơi; phụ đề 40 px.

## 4. Danh sách trang và vật

| Trang (y thế giới) | Nhịp | Nội dung (chữ đúng bảng "Chữ trên màn hình" của `storyboard.md`) |
|---|---|---|
| P0 (0) | 1–2 | Hook: "Ví dụ giả định" (84 px) · 3 node, 3 Pod, Pod thứ 3 mờ nét đứt + nhát cắt cam · "3 máy · 3 bản sao · 1 bản biến mất" · "Ai tạo bản thay thế?". Nhịp 2: tiêu đề "Kubernetes" · danh sách "mã nguồn mở / tự động triển khai / mở rộng / quản lý container" · nhãn "node" trên 3 thẻ · "node = máy trong cụm" |
| P1 (1920) | 3 | "desired state: 3 bản sao" (số 3 khổng lồ) · thẻ YAML hai dòng `kind: Deployment` … `replicas: 3` · "trích 2 dòng từ tài liệu Kubernetes" |
| P2 (3840) | 4–5 | "POD" + "= đơn vị triển khai nhỏ nhất" · thanh "Deployment → giữ số bản sao" nối lên 3 node (nhãn "Pod" trên Pod). Nhịp 5: "CONTROLLER:" "vòng lặp" · khung vòng lặp chạy · "hiện tại 2 ≠ mong muốn 3" "→ tạo Pod mới" · "như bộ điều nhiệt (docs)" |
| P3 (5760) | 6 | "SCHEDULER:" "chọn node cho Pod" · Pod mới đang chờ dưới hàng node, dải chọn quét 3 node rồi Pod vào chỗ trống · "không có node phù hợp → Pod chờ" (các node đầy gạch chéo, Pod nét đứt cam ở ngoài) |
| P4 (7680) | 7 | "POD: tạm thời" · thanh "SERVICE → một điểm truy cập không đổi" đứng yên, 3 Pod phía sau lần lượt bị thay (cũ gập về đường giữa, mới mọc ra) |
| P5 (9600) | 8 | "Kubernetes" + "điều phối container" · thanh điều phối trên, 3 node chứa Pod, thanh phân đoạn bên dưới · "cần container runtime ở mỗi node" |
| P6 (11520) | 9–10 | "KHAI BÁO mong muốn" "→ kéo thực tế về GẦN đó" · hai thanh "mong muốn" / "thực tế" (thanh thực tế đi tuyến tính, dừng *gần* chứ không trùng) → máy quay cuộn ngược về P0 (lưới đủ 3 Pod) · nhãn TTS + outro |

Ngoại lệ (màu cam) tại mọi lúc chỉ gắn **một** phần tử: Pod mất (nhịp 1–5), Pod mới (nhịp 5–7), thanh "thực tế" (nhịp 9). Cuối phim nó đổi sang mực.

## 5. Shot list

| Giờ (s) | Khung | Máy quay | Việc | Vì sao |
|---|---|---|---|---|
| 0–7,3 | P0, cả lưới | giữ, đẩy rất nhẹ 1,00 → 1,02 | khung 0 đủ chữ; Pod cam trôi tuyến tính ra ngoài lưới ở "biến mất"; gạch chân "Ai tạo bản thay thế?" kéo ở "Kubernetes" | quy tắc 1: thông tin trọn từ khung đầu; "ngoại lệ" = Pod mất |
| 7,3–14,6 | P0 | giữ | tiêu đề "Kubernetes" chui lên từ khung cắt; 4 dòng danh sách xuất hiện từng dòng đúng từ nói; nhãn "node" lên 3 thẻ ở "node" | chữ chỉ hiện khi nói |
| 14,3–15,1 | P0 → P1 | **hard pan xuống một trang** | — | bước kế |
| 15,1–22,6 | P1 | **đẩy vào một modul** (1,00 → 1,32 trên dòng `replicas: 3` ở 20,6–22,3, rồi thả) | "3 bản sao" khổng lồ; thẻ YAML; dòng `replicas: 3` đảo màu | "push into one module" = đơn vị của hệ |
| 22,3–23,1 | P1 → P2 | hard pan xuống | | |
| 23,1–29,5 | P2 | giữ | "POD" nhãn trên Pod; thanh Deployment nối 3 node | định nghĩa Pod / Deployment |
| 29,6–38,6 | P2 | giữ; **khung vòng lặp** chạy | vòng lặp, "2 ≠ 3", nhát cắt xoá bóng Pod cũ, Pod mới mọc ở hàng chờ | bước ngoặt |
| 38,3–39,1 | P2 → P3 | hard pan | | |
| 39,1–44,0 | P3 | giữ | dải chọn quét 3 node; Pod vào chỗ trống; các node đầy, Pod chờ | Scheduler |
| 43,7–44,5 | P3 → P4 | hard pan | | |
| 44,5–50,3 | P4 | giữ | Pod cũ gập về đường giữa, Pod mới mọc; Service đứng yên | Pod tạm thời |
| 50,0–50,8 | P4 → P5 | hard pan | | |
| 50,8–56,1 | P5 | giữ | thanh trên, 3 node, thanh dưới | "ở mỗi node" |
| 55,8–56,6 | P5 → P6 | hard pan | | |
| 56,6–60,9 | P6 | giữ | hai thanh khớp gần, đo bằng vạch chia | kết ý |
| 60,9–62,0 | P6 → P0 | **cuộn ngược 6 trang** (hard pan dài, có chút mờ) | — | "vertical scroll through a column" = phim chạy lùi qua mọi quy tắc |
| 62,0–65,5 | P0 | giữ | lưới 3 × 3 đủ (mọi Pod mực); nhãn TTS; phụ đề outro | cuối: lưới khép |

Dùng 4 loại chuyển động: hard pan, đẩy vào modul, cuộn dọc dài, đẩy chậm ở mở đầu. Chuyển cảnh giữa trang luôn là máy quay (không mờ dần, không cắt).

## 6. Bản đồ nhịp (cue map)

- **Nhạc**: 120 BPM, Rê thứ (Dm–Bb–F–C; motorik): kick synth + hat đều là *đồng hồ*; **ostinato vibraphone/marimba** (sample VCSL CC0) là "lưới": mỗi trang thêm một nốt vào hình lặp (build rõ: 1 nốt → 2 → 3 …). Mỗi snap của hình rơi đúng một nốt hay một cú gõ. **Ngoại lệ** (Pod cam trôi tuyến tính) là tiếng duy nhất không theo lưới: một nốt sine trượt tần số theo vị trí. Nhát cắt (nhịp 5, "thiếu một Pod"): tất cả im trừ kick một ô nhịp (the near-silent bar), rồi nốt "mới" vào đúng "tạo Pod mới".
- Khoảng lặng thật S1 56,0–56,3 (trước "Nhớ nhé"): nhạc/foley tắt hẳn, chỉ có phòng; âm đầu tiên sau đó là cú thunk của hai thanh khớp. S2: đuôi sau lời đọc: nhạc dừng ở 64,04, chỉ còn tiếng phòng đến hết.
- Mọi hành động có tiếng (bảng §7).

## 7. Bảng âm thanh

| Đoạn | Nền | Foley chính | Nhạc |
|---|---|---|---|
| 0–7 | phòng nhẹ | cú gõ ("thunk" giấy) khi Pod trôi, rê ruling-pen khi gạch chân | vibraphone 1 nốt, kick thưa |
| 7–29 | phòng | letterpress clack mỗi dòng chữ chui lên; "paper slide" khi hard pan | + marimba, hat; mỗi trang thêm 1 nốt |
| 29–38 | phòng | nhát cắt (snick); numeral thunk khi Pod mọc | ô nhịp gần như lặng, rồi vào nốt "mới" |
| 38–56 | phòng | thanh quét (tss); thunk Pod vào chỗ; gập thanh | đủ nhóm: kick + hat + vibraphone + marimba + bass |
| 56–64 | phòng | thunk khi hai thanh khớp; paper slide cuộn ngược | glockenspiel trên nốt chủ; kết trên Rê |
| 64–65,5 | chỉ phòng | không | im |

Nhạc: mẫu VCSL (vibraphone, marimba, glockenspiel; CC0, ghi ở `assets/LICENSES.md`), kick/hat/bass/foley tổng hợp bằng numpy. Mix: nhạc ≈ 14 dB dưới lời; −14 LUFS, `loudnorm` chạy **một lần** trong `build.sh` với `LOUDNORM_TP=-2.5`.

## 8. Chữ và phụ đề

- Chữ trên hình: đúng bảng "Chữ trên màn hình" ở đầu `storyboard.md`. Tiêu đề 56–96 px, chú thích ≥ 30 px. Số bằng chữ số.
- Chữ vào bằng **clip-reveal** (trồi lên từ dưới đường cơ sở trong khung cắt) và rời đi lên trên; không mờ dần, không nảy.
- Phụ đề: Archivo 500 40 px căn giữa từng dòng, trong dải đáy (giấy phẳng, vạch 1 px phía trên), ≤ 2 dòng × 30 ký tự, đáy chữ ≤ y 1440, mỗi cụm ≥ 1,5 s; chữ số; cụm đầu hiện đủ từ khung 0; outro cũng burn.
- Cờ "Ví dụ giả định" (dải đầu, nhịp 2–7) hiện suốt phần ví dụ ba bản sao; nhịp 1 là tiêu đề lớn cùng chữ.

## 9. Chỗ lệch khỏi STYLE (có chủ ý)

1. Dọc 1080×1920 thay vì 1920×1080; lưới 12 cột × 60 px thay "12 cột 96 px/24 px gutter".
2. Căn giữa từng dòng (luật 10 của dự án) thay "flush-left, ragged right".
3. Phụ đề trong dải đáy giữ chung một khuôn, không "đặt ở cột bắt đầu của bố cục hiện tại" (đã nói rõ: ≤ 2 dòng × 30 ký tự, ≥ 1,5 s/cụm do quy tắc dự án).
4. Phụ đề hiện cả cụm bằng clip-reveal một lần (không từng chữ) vì mỗi cụm ≥ 1,5 s và đọc ở màn dọc.
5. Màu tín hiệu cam cho *Pod ngoại lệ*; không dùng màu "đúng/sai" nào khác.

## 10. So với DEMO (điền sau khi đọc `DEMO.md`)

Đối chiếu với `styles/swiss-motion/DEMO.md` (đọc sau khi viết §0–§9):

| # | Khía cạnh | Demo làm | Phim này làm | Kết luận |
|---|---|---|---|---|
| 1 | Cấu trúc | 5 quy tắc dựng một áp phích → quả cầu đỏ phá lưới → áp phích hoá ra là bản nhạc → tường áp phích | một lưới 3 node đã xong (có lỗ) bị tháo thành quy tắc trên 7 trang; ngoại lệ là *Pod*, kết bằng lưới khép; không có "áp phích = bản nhạc", không có tường | khác |
| 2 | Mở đầu | một vạch đỏ quét ngang, các cột lưới mọc ra từ đó | tác phẩm hoàn chỉnh ngay khung 0 (3 node, Pod mờ cắt cam, chữ đủ) | khác |
| 3 | Cú máy ký tên | xoay áp phích 90° rồi con trỏ quét hai ô nhịp, mỗi ô nhịp đổi đỏ đúng khung | cuộn dọc ngược qua cả 6 trang về lưới đủ (và đẩy vào một modul `replicas: 3`); không xoay | khác |
| 4 | Đường máy | trang đôi cố định, trượt trang ra, lưới tràn khung, xoay, kéo ra tường | hard pan dọc theo trang, đẩy vào modul, cuộn dài; không trang đôi, không xoay, không tường | khác |
| 5 | Nhạc | motorik 120 BPM, La dorian; kit + bass điện + arp saw + glockenspiel; giai điệu sinh từ `score.json` | motorik 120 BPM nhưng Rê thứ; kick/hat synth + hình lặp vibraphone/marimba (mẫu), mỗi trang thêm một nốt; ô nhịp gần lặng ở nhát cắt; ngoại lệ là nốt sine trượt; không có tệp điểm dùng chung cho hình | khác một phần (cùng thể loại và BPM) |
| 6 | Kết | vạch đỏ cắt các áp phích khác, về trang đôi mở đầu, thẻ cuối có tên phim | cuộn về lưới đủ 3 Pod (cam → mực), nhãn TTS, phụ đề outro; không thẻ cuối kiểu poster | khác |

**Tổng: 5/6 khác (1, 2, 3, 4, 6), mục 5 khác một phần.** Đạt ≥ 4/6. Rủi ro: cùng motorik 120 BPM; đã đổi mode, nhạc cụ và cấu trúc lớp.
