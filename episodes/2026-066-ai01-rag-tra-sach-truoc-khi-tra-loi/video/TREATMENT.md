# TREATMENT — AI-01 · RAG là gì? Tra sách trước khi trả lời (style `whiteboard`)

> Viết **trước** khi mở `DEMO.md` / `demo/` của style (DIRECTOR §4). Mọi mốc giây ở đây lấy từ `assets/audio/vo.vi/vo.json` (lời đọc thật, đã chèn khoảng lặng bằng `--gap-before 8=1.3 --outro-gap 1.2`). Mốc chính xác theo từng từ nằm ở `timeline.json` (sinh bởi `tools/prepare.py`).

## 0. Thông số

| Mục | Giá trị |
|---|---|
| Khung / fps | 1080×1920 (dọc), **24 fps** (thư viện không đặt fps riêng cho `whiteboard`; chuẩn Lemo 24 fps; máy quay chạy từng khung 24 fps) |
| Thời lượng | lời đọc 0–75,57 s (kể cả outro 72,77–75,57) + đuôi 1,5 s ≈ 77,1 s |
| Giọng | Hải Đăng (TTS, VieNeu) — nhãn "Giọng đọc tạo bằng TTS (AI)" viết lên bảng ở cảnh cuối |
| Màu mực (3 màu, nghĩa giữ suốt phim) | **đen** `#23262c` = vật, chữ, cấu trúc · **xanh** `#2a5cb3` = tín hiệu / quy trình (mũi tên, điểm số, đường đi) · **cam** `#d97757` = *thứ đang quan trọng* (đoạn tài liệu được chọn, chữ "không triệt tiêu", dấu ✗) |
| Khoảng lặng thật | 2 (xem mục 5) |
| Số trong lời đọc | chữ số trên hình (6, 0, 2, 0, 12, 2020, 1 / 2 / 3) |

## 1. Ba cấu trúc ứng viên

**A. Hành trình thẳng (ba trạm).** Câu hỏi ở góc trái; camera đi một đường thẳng qua ba vùng "1 → 2 → 3", cuối cùng ghi chú giới hạn. Rõ ràng, nhưng là lối mặc định của style và để người xem *đọc* hơn là *thấy*.

**B. Hai bút song song (tranh luận).** Nửa trái "mô hình đoán một mình", nửa phải "mô hình có tra sách"; hai bút cùng vẽ tới khi hai bên gặp nhau ở giữa. Hợp chuyện so sánh, nhưng ba bước của RAG bị nhồi vào một nửa bảng dọc 9:16 → chữ phải nhỏ dưới mức đọc được.

**C. Tẩy cái đoán, vẽ cái tra (chọn).** Bảng mở bằng một câu hỏi viết tay và một **con bot đoán** (đám mây "?"). Khi lời đọc nói "RAG", **cục tẩy** quét sạch lời đoán (để lại vệt mờ), rồi tuyến tra cứu được vẽ ra. Nhân vật chính không phải con bot mà là **một tấm thẻ tài liệu bằng nam châm**: nó trượt từ kệ sang ô prompt sang câu trả lời. Đến bước ngoặt (sau khoảng lặng 1,3 s), **chính nam châm đó bị thay bằng tấm sai** (VPN) và câu trả lời trôi chảy nhưng sai. Kết (sau QA lần 1): kéo ra toàn cảnh, **cục tẩy lau từng vùng bảng** (thẻ nam châm bị gạt đi) cho tới khi chỉ còn cụm tiêu đề `RAG: …`; lao về tiêu đề, khoanh `RAG:`; im lặng; câu outro.

**Chọn C**, vì: (1) "tra trước, trả lời sau" thành *một vật thể vật lý có thể đúng hoặc sai* — hợp nam châm (native move của style) và biến "truy xuất sai → trả lời sai" thành hình, không cần giải thích; (2) cục tẩy cho phép nói "bỏ cái đoán" mà không thêm chữ; (3) mọi thông tin chính (câu hỏi, 3 bước, điểm 6/0/2/0, prompt, "Giảm bịa, không triệt tiêu") nằm trên một tấm bảng nhìn được cả, và máy quay chỉ **đi tới** từng vùng sau khi toàn cảnh đã hiện (quy tắc 1 của người dùng).

**Logline.** Một câu hỏi về ngày phép nằm trên bảng và chưa ai trả lời được; tấm thẻ tài liệu đúng được nam châm kéo qua ba vùng thành câu trả lời; còn nếu kéo nhầm tấm thẻ, câu trả lời cũng đi sai.
**Cung.** Thiết lập (0–10 s: câu hỏi, lời đoán, tẩy, tiêu đề) → Mở rộng (10–37 s: ba vùng, điểm, prompt, trả lời, kho thêm thẻ) → Bước ngoặt (49,98 s: im lặng, thẻ sai) → Kết (64,5–75,6 s: toàn cảnh, tiêu đề khoanh, "im lặng", outro).

## 2. Benchmark (học ngữ pháp, không chép hình)

- **RSA Animate / Cognitive Media** — một tấm bảng liên tục, máy quay *đi theo nét bút*, có lúc kéo ra toàn cảnh. Học: máy quay là người dẫn, nét bút là đường dẫn. Không chép: tay vẽ, hình minh hoạ, nhạc.
- **minutephysics** — một câu = một bức vẽ, hình học đơn giản nhất mang được ý. Học: mỗi nhịp một chuyển động chính, chữ viết khớp từ vừa nói. Không chép: nhân vật, giọng, phông.
- Về âm nhạc: **Steve Reich — *Piano Phase*** (kỹ thuật phasing: hai bản chép một hình nhạc, hai nhịp độ hơi khác). Học: dùng phasing cho "cái gì đó lệch dần" = truy xuất sai → trả lời lệch; về unison khi giải quyết. Không chép: nốt, âm sắc.

## 3. Bảng, phông chữ, nét

- **Tấm bảng** 2400 × 6300 đơn vị, 2 cột × 3 hàng ô (mỗi ô ≈ một khung 1080×1920 ở zoom 1). Bảng *dựng đứng* (khung dọc 9:16 — **lệch so với STYLE: bảng thật nằm ngang**; ghi ở mục 9). Kéo ra xa nhất thấy cả mép bảng, khay bút và bức tường.
- **Phông viết tay**: **Itim** (Cadson Demak, **SIL OFL 1.1**), tải từ `google/fonts`. Đã kiểm độ phủ: `fontTools` xác nhận đủ 134 chữ cái tiếng Việt có dấu (ă â ê ô ơ ư đ × 5 dấu thanh, hoa/thường) + chữ số + dấu câu cần dùng; xem `tools/strokefont.py` và ảnh kiểm "bảng chữ" trong `out/`. Phụ đề dùng **Pangolin** (OFL, cũng phủ đủ tiếng Việt).
- **Dữ liệu nét**: Itim không có dữ liệu nét (font đường viền). Phông nét đơn kiểu "EMS Tech" của style không có dấu tiếng Việt, nên **tự sinh nét đơn từ Itim**: raster hoá từng chữ → tách xương (skeleton, scikit-image) → nối đoạn qua ngã ba theo hướng thẳng nhất → làm thưa (RDP) → sắp thứ tự viết: thân chữ trước (trên→dưới, trái→phải), **dấu sau** (mũ, móc, huyền/sắc/hỏi/ngã/nặng), đúng thứ tự người viết tay. Dữ liệu ở `fonts/itim-strokes.json` (208 ký tự, 609 nét). Ký hiệu thiếu (→ ✗ ✓ ✚) tự định nghĩa bằng tay. **Phương án dự phòng** (nếu một ký tự không có nét): *outline-reveal* — quét mặt nạ theo hướng viết trên hình chữ đầy; chưa phải dùng.
- **Mực**: multiply, alpha ~0,94, độ rộng 6–11 px, chấm mực đọng ở đầu nét, vệt khô, overshoot (theo STYLE §2).

## 4. Danh sách cảnh / bố cục bảng (toạ độ thế giới; tâm ô = (600|1800, 1050|3150|5250))

| Ô | Việc | Nhịp | Nội dung (chữ nằm trong x 180–900, y 250–1470 của khung nhìn) |
|---|---|---|---|
| TL (600,1050) | Câu hỏi + lời đoán + tiêu đề | 1, 2, 9 | thẻ "Ví dụ giả định"; bong bóng "Công ty cho nghỉ phép / mấy ngày?"; con bot nét đơn + đám mây "?" (bị tẩy ở nhịp 2); tiêu đề "RAG: tra tài liệu trước / rồi mới trả lời" |
| TR (1800,1050) | **Bước 1** — kho tài liệu | 3, 5, 6 | "1. Truy xuất đoạn liên quan"; kệ 4 thẻ nam châm; điểm 6/0/2/0; ghi chú "Mô phỏng đơn giản, không phải hệ RAG thật"; thẻ mới ở nhịp 6 |
| MR (1800,3150) | **Bước 2** — prompt | 4, 5 | "2. Ghép vào prompt"; ô prompt 9 dòng đúng từ `output.txt` |
| ML (600,3150) | **Bước 3** — trả lời | 4, 6 | "3. Mô hình trả lời"; khối "mô hình"; bong bóng "12 ngày phép mỗi năm" + "Ví dụ giả định" |
| BL (600,5250) | Nguồn thuật ngữ | 7 | "Lewis et al., NeurIPS 2020"; hai hộp "đã học sẵn" + "tra cứu ngoài"; mũi tên vào ô "prompt" |
| BR (1800,5250) | Giới hạn | 8 | "Giảm bịa, không triệt tiêu"; thẻ VPN nhầm vào prompt, câu trả lời lộn xộn + ✗; "Truy xuất sai →" / "dễ trả lời sai" |

Toàn cảnh (zoom ≈ 0,30) có "1", "2", "3" khổng lồ viết sẵn ở TR/MR/ML với mũi tên xanh nối — bản đồ lập luận (khoảng cách trên bảng = khoảng cách trong lập luận).

## 5. Shot list (khung, góc, máy quay, thời lượng, vì sao)

Các mốc ≈ (theo `vo.json`); `timeline.json` cho mốc chính xác theo từ.

| # | Giờ | Khung | Máy quay | Việc | Vì sao |
|---|---|---|---|---|---|
| S1 | 0–5,7 | TL, trung cảnh, zoom 1,0, **cả ô hiện trọn từ frame 0** | giữ yên; nhịp cuối đẩy nhẹ 1,0→1,08 vào đám mây "?" | thẻ "Ví dụ giả định" + bong bóng viết theo từng từ lời đọc; bot ngồi dưới; đám mây "?" vẽ đúng chữ "đoán" | quy tắc 1: chữ/số cần đọc nằm trọn khung ngay từ đầu; đẩy nhẹ chỉ để sống động |
| S2 | 6,0–9,7 | TL, zoom 1,0 | giữ | **cục tẩy** quét đám mây "?" (nói "R A G"); tiêu đề viết theo "tra tài liệu trước, rồi mới trả lời" | tẩy = bỏ lời đoán; tiêu đề viết đúng khi từ được nói |
| S3 | 10,0–12,5 | **toàn cảnh** zoom 0,30 → | kéo ra từ TL (pull-back qua đường nét bút) | viết "1" "2" "3" khổng lồ + mũi tên nối ba ô | cho người xem thấy cả lộ trình trước khi lao vào (quy tắc 1) |
| S4 | 12,5–16,3 | TR, zoom 1,0 | **whip** từ toàn cảnh xuống TR (blur) | viết "1. Truy xuất đoạn liên quan", 4 thẻ nam châm rơi vào kệ (4 tiếng cạch), ngăn kéo nhỏ ✗ | bước 1; ngăn kéo nhỏ = giới hạn prompt |
| S5 | 16,6–22,5 | MR → ML | **bám nét bút**: thẻ trượt dọc mũi tên xanh, máy quay đi theo | "2. Ghép vào prompt", ô prompt; rồi "3. Mô hình trả lời" | cú "pen leads the camera" chính |
| S6 | 22,8–26,2 | TR, zoom 1,0 | **quay về** TR (return) | viết 6 / 0 / 2 / 0 cạnh thẻ; khoanh cam hai lần quanh "6" | gọi lại vùng cũ miễn phí; 6 là điểm mấu chốt |
| S7 | 26,2–29,3 | TR → MR | đẩy vào "6" (zoom 1,0→1,5 rồi thả), rồi trượt dọc mũi tên tới MR | ghi chú "Mô phỏng đơn giản, không phải hệ RAG thật"; thẻ cam trượt xuống ô prompt; prompt 9 dòng viết nhanh | "6" = lý do chọn thẻ; trượt = thẻ đi vào prompt |
| S8 | 29,6–33,5 | MR hold, rồi **whip** sang ML | giữ để đọc prompt ≥ 3 s, rồi whip | bong bóng "12 ngày phép mỗi năm" + "Ví dụ giả định" | nhịp thở: một đoạn giữ yên dài |
| S9 | 33,5–36,9 | TR | whip lên TR (callback) | thẻ mới (✚) rơi vào kệ; khối "mô hình" ở ML không đổi | "chỉ cần cập nhật kho" |
| S10 | 37,2–44 | BL, zoom 1,0 → 1,3 | whip sang BL, đẩy chậm vào tiêu đề bài báo | "Lewis et al., NeurIPS 2020"; hai hộp nối bằng "+" | thuật ngữ + nguồn |
| S11 | 44–48,7 | BL | giữ | mũi tên → ô "prompt"; thẻ nhỏ trượt vào ("hiểu rộng hơn") | "ngày nay" |
| — | 48,7–49,98 | BL/BR | **khoảng lặng 1 (1,3 s)**, máy quay lướt chậm sang BR | gần như im: chỉ tiếng phòng | trước bước ngoặt "Nhưng" |
| S12 | 49,98–56 | BR, zoom 1,0 | giữ | tiếng **cạch** nam châm thẻ VPN → "Giảm bịa, không triệt tiêu" viết, "không triệt tiêu" cam | âm thanh đầu tiên sau im lặng là tiếng quan trọng nhất |
| S13 | 56–64,2 | BR | đẩy nhẹ 1,0→1,12 | thẻ VPN trượt vào prompt, bong bóng lộn xộn + ✗ cam; "Truy xuất sai →" / "dễ trả lời sai" | OPINION "Theo mình" = nhịp cuối |
| S14 | 64,5–69,3 | **toàn cảnh** zoom 0,185 (cả bảng nằm trên thẻ phụ đề, khe ≥ 60 px) | kéo ra 64,45→65,55 rồi giữ | cục tẩy lớn lau lần lượt TL (thẻ nhãn, bong bóng, con bot), TR (kệ thẻ, điểm, ghi chú), rồi các ô còn lại; thẻ nam châm bị gạt khỏi bảng | "tóm lại" = lau về một cụm chữ |
| S15 | 69,35–71,6 | TL, zoom 1,0 | lao về tiêu đề 69,35→70,35 | chỉ còn `RAG:` / `tra tài liệu trước` / `rồi mới trả lời`; khoanh cam hai vòng quanh `RAG:`; bút đậy nắp | kết khớp bố cục mở đầu, vòng khoanh cách đáy con bot-khung ≥ 14 px (bot đã bị tẩy) |
| — | 71,6–72,77 | TL | **khoảng lặng 2 (1,2 s)**, giữ | chỉ tiếng phòng và vệt sáng trượt | để hình kết đọng lại |
| S16 | 72,77–77,1 | TL | giữ | outro; viết "Giọng đọc tạo bằng TTS (AI)" | nhãn bắt buộc của loạt |

## 6. Bản đồ nhịp (cue map)

- **Nhạc**: 100 BPM, D trưởng, nhịp 4/4; lưới móc kép = 60/100/4 = 0,15 s. Mốc hình snap vào lưới móc kép (0,15 s) từ `words.json`.
- Cấu trúc: (a) 0–10 s: chỉ marimba thưa + tiếng tích tắc, đàn **kalimba/hộp nhạc** (tổng hợp) đáp lời; (b) 10–37 s: thêm **harp**, **pizz bass**, **woodblock** — *mỗi bước của cơ chế thêm một nhạc cụ* (bước 1 marimba, 2 harp, 3 bass); (c) 37–49 s: glockenspiel nhẹ; (d) **khoảng lặng 1** (48,7→49,98): tắt hết nhạc, chỉ phòng + đồng hồ treo tường; (e) 50–64 s: **hocket** (sau QA lần 1 — thay phasing): một mẫu 8 nốt chia cho hai marimba, mỗi bản chỉ đánh nốt xen kẽ (trái/phải), thỉnh thoảng bản phải đánh nhầm nửa cung = "truy xuất sai"; (f) 64,5–71,5 s: **bớt dần từng lớp** theo từng vùng bảng bị tẩy (bar 1 arp + harp + bass, bar 2 arp thưa + bass, bar 3 chỉ một nốt marimba); (g) khoảng lặng 2 (71,6→72,77); (h) outro: một nốt glockenspiel D6 + marimba D major, dứt.
- Mỗi hành động có tiếng: nét bút (xì + tick, tiếng rít với nét dài), nắp bút, nam châm cạch + thịch, cục tẩy, vệt sáng.

## 7. Bảng âm thanh

| Đoạn | Nền | Foley chính | Nhạc |
|---|---|---|---|
| 0–10 | tiếng phòng nhỏ, đồng hồ tích tắc | nét bút (đen), nắp bút, **tẩy** ở 6–9 s | marimba thưa + kalimba |
| 10–37 | phòng | 4 cạch nam châm, nét xanh, nét cam, thẻ trượt, whip | + harp, pizz bass, woodblock |
| 37–49 | phòng | nét viết, thẻ trượt vào prompt | + glockenspiel |
| 48,7–49,98 | **chỉ tiếng phòng + đồng hồ** | không | im (digital zero cho nhạc) |
| 50–64 | phòng | cạch VPN, nét cam, ✗ | hocket 2 marimba (xen kẽ, có nốt nhầm) |
| 64,5–71,6 | phòng, kéo ra: tiếng vang tăng | cục tẩy lau bảng, nét khoanh cam, nắp bút | bớt dần từng lớp tới một nốt marimba, dứt |
| 71,6–72,77 | **gần im** (chỉ vệt sáng) | không | im |
| 72,77–77 | phòng | nét nhãn TTS | một nốt glockenspiel |

Chỉ dùng mẫu VCSL (CC0): marimba, harp, glockenspiel; còn lại tổng hợp (kalimba, hộp nhạc, pizz bass, woodblock, mọi foley). Mix: nhạc ≥ 12 dB dưới lời ở mọi chỗ có lời (duck −11 dB + trim −4,5 dB ở 25–37 s, −2,5 dB ở 64,5–71 s), −14 LUFS, chuẩn hoá cuối bằng `scripts/loudnorm.py` (`LOUDNORM_TP=-2.5`) → true peak sau AAC ≤ −1,5 dBTP.

## 8. Chữ và phụ đề

- Chữ trên bảng: viết tay từng nét (Itim), cỡ nhãn ≥ 30 px, tiêu đề lớn.
- Phụ đề: nhãn bo tròn trắng ngà ~90 %, Pangolin ~44 px, chữ tối, gạch cam ngắn, **≤ 2 dòng × 30 ký tự**, hạ tầng ở y ≤ 1440, hiện ≥ 1,5 s (mục tiêu 1,8 s). Ba chữ số viết bằng chữ số (12, 6, 2020…). Outro chỉ vào `.srt`.
- Căn giữa: mọi nhịp nghỉ của máy quay: tâm mực của nội dung trong khung nhìn đo trên frame render; sai số ≤ 1–2 px (xem `out/measure.json`).

## 9. Chỗ lệch khỏi STYLE (có chủ ý)

1. Bảng dựng đứng 2400×6300 thay vì ngang — vì khung 9:16 và vùng an toàn 720 px; lộ trình đi theo chiều dọc/zigzag.
2. Phông nét đơn sinh từ Itim bằng skeleton (không phải font nét đơn gốc), vì font nét đơn không có tiếng Việt.
3. Chữ trong dữ liệu toy giữ **không dấu** đúng `output.txt` ("Nghi phep", "Mat khau"…); mọi chữ khác có dấu.
4. Ba màu mực; không dùng đỏ cho "sai" mà dùng cam + ✗.

## 10. So với DEMO (điền sau khi đọc `DEMO.md`, mục 11)

Đối chiếu với `styles/whiteboard/DEMO.md` (QA lần 1 đã chỉ ra chỉ 3/6 khác; bản này sửa **ba** mục giống thành khác thật). Cột "Demo" chép từ DEMO.md; cột "Phim này" là hình/âm thanh trong bản render sau QA.

| # | Khía cạnh | Demo làm | Phim này làm | Kết luận |
|---|---|---|---|---|
| 1 | **Cấu trúc** | móc → cơ chế 3 bước → im lặng + "Nhưng/But" → bước ngoặt → kéo ra toàn cảnh → thẻ cuối viết dưới tiêu đề | vẫn có im lặng trước "Nhưng" và một bước ngoặt (đây là cấu trúc của chính nội dung: RAG giúp nhưng không triệt tiêu), nhưng **không còn đoạn "kéo ra toàn cảnh rồi viết thẻ cuối"**: đoạn kết là *tẩy dần* (cung cấu trúc: dựng lên → thêm thẻ → thẻ sai → lau đi chỉ còn tiêu đề) | **khác một phần** (tính là *giống*: im lặng → "Nhưng" → ngoặt vẫn trùng; không tính vào 4/6) |
| 2 | **Mở đầu** | chiếc ghim bản đồ rơi lên bảng trống | câu hỏi viết tay trong bong bóng + con bot đoán + mây "?" — không có ghim; cục tẩy xoá lời đoán ở 6–9 s | **khác** |
| 3 | **Cảnh đặc trưng / vật chủ đạo** | ghim bản đồ nam châm di chuyển giữa các điểm | tấm thẻ tài liệu nam châm sai/đúng trượt kệ → prompt → trả lời; thẻ VPN nhầm vào prompt; ở kết, chính cục tẩy là vật chính (lau bảng) | **khác** |
| 4 | **Đường máy** | đi theo ghim trên bảng nằm ngang, trung cảnh→ toàn cảnh | bảng dựng đứng 2 cột × 3 hàng, zigzag TL→TR↓MR←ML→BL→BR, whip + bám nét bút + chia đôi màn; kết kéo ra *vừa đủ để cả bảng nằm trên thẻ phụ đề* rồi lao về TL | **khác** |
| 5 | **Hình dạng nhạc** | D trưởng, marimba + pizz + woodblock + glockenspiel; hai bản phasing lệch tempo rồi về unison ở chỗ sửa | cùng D trưởng và vài âm sắc (do dùng cùng thư viện mẫu), nhưng **quá trình khác**: cộng dần theo bước (1 marimba, 2 harp, 3 bass) → hocket xen kẽ có nốt nhầm ở đoạn sai → **trừ dần từng lớp** theo nhịp tẩy bảng tới một nốt marimba; không có phasing, không có unison "chỗ sửa" | **khác** |
| 6 | **Kết** | kéo ra toàn cảnh tường có khung nhôm + khay bút, quay lại tiêu đề, thẻ cuối viết dưới tiêu đề | cục tẩy lau từng vùng bảng (nhìn từ xa) cho tới khi chỉ còn `RAG: …`, lao về tiêu đề, khoanh cam `RAG:`, im lặng, viết nhãn TTS dưới cụm tiêu đề. **Vẫn thấy** khung nhôm/khay bút/tường ở toàn cảnh (do engine vẽ khi zoom < 0,5) và nhãn cuối viết dưới tiêu đề (bắt buộc của loạt) | **khác ở ý tưởng** (bảng bị lau thay vì được chiêm ngưỡng); hai chi tiết bề ngoài còn trùng |

**Tổng: 5/6 khác (2, 3, 4, 5, 6); 1/6 giống (1 — cấu trúc im lặng → "Nhưng" → ngoặt, do nội dung đòi hỏi).** Đạt ≥ 4/6. Rủi ro khi QA đánh giá lại: mục 6 có thể bị xem là "một nửa giống" vì khung nhôm/khay bút vẫn hiện ở toàn cảnh; nếu vậy vẫn còn 4/6 (2, 3, 4, 5).
