# TREATMENT — IT-13 "Virtual Memory hoạt động thế nào?" (Lemo-Opuscar · `blueprint` · 1080×1920 · 24 fps)

Viết TRƯỚC khi mở `DEMO.md` / mã demo của style (mục "So với demo" ở cuối viết sau khi đọc). Lời đọc: Hải Đăng (VieNeu), `vo.json`: 82,15 s lời + outro đến 85,51 s; phim = 85,51 s + 1,2 s giữ khung cuối = **86,71 s**.

## Chọn style
`blueprint`, theo brief. Kiểm: nền xanh cyanotype + nét trắng hợp với sơ đồ "khối, mũi tên, bảng" (ánh xạ địa chỉ); khổ dọc 1080×1920 đã chạy tốt ở ALG-12 (cùng engine, sheet dọc/cuộn); chữ Patrick Hand có đủ dấu tiếng Việt, cỡ ≥ 30 px. Hàng xóm (IT-11 iso-infographic, IT-12, IT-14 … ) không dùng blueprint nên không trùng. **Không đổi style.**

## Ba cấu trúc ứng viên
1. **Lịch sử sửa đổi (REV. A → REV. D).** Một bản vẽ duy nhất; mỗi nhịp là một revision, khung tên (title block) điền dần "REV", ngày. Ưu: đúng ngôn ngữ blueprint. Nhược: ba khung chữ nhỏ ở khung tên không đọc được trên điện thoại; hình không đổi nên 85 s đơn điệu.
2. **Hai tờ giấy, một mặt bàn.** Tờ của A và tờ của B vẽ song song, rồi giấy can (tracing paper) úp lên RAM để lộ hai khung khác nhau. Ưu: ẩn dụ "cùng địa chỉ, khác bảng" rất khớp. Nhược: hai tờ cạnh nhau trong khung dọc chỉ rộng 720 px: mỗi tờ ~340 px, chữ ≥ 30 px không vừa; giấy can khó đọc khi chồng nét.
3. **Một tờ dài đọc từ trên xuống (đường đi của một địa chỉ).** Một sườn trung tâm (đường tâm dài–ngắn) chạy dọc tờ giấy; máy lướt xuống từng "hình" theo nhịp lời: hai process → không gian ảo trên một thanh RAM → bảng trang → MMU/TLB → page fault → swap/thrashing → tóm tắt. Mở bằng tình huống 0x1000 của hook, kết bằng chính hai thẻ A/B đó nhưng nay đi qua hai bảng trang tới hai khung RAM khác nhau. Hai process luôn mang một **mã nét cố định** (A = gạch chéo 45°, B = gạch chéo 135°) để không cần màu.

**Chọn #3.** Lý do: (a) khổ dọc là thế mạnh, địa chỉ "đi xuống" từ chương trình tới RAM nên máy lướt dọc không cần giải thích; (b) mỗi nhịp một hình lớn, đối xứng quanh x=540, chữ ≥ 30 px; (c) khác ALG-12 (lướt ngang giữa các tờ rời): ở đây một sườn liền chạy suốt và hai mã nét A/B nối các hình thành một câu chuyện; (d) mở đầu cụ thể (hai thẻ, đủ chữ từ khung 0).

## Logline và vòng cung
Hai chương trình cùng in địa chỉ 0x1000 mà không đè nhau, vì mỗi cái đọc qua bảng trang riêng, và khi trang chưa có thì hệ điều hành nạp.
- Mở (0–10,6 s): hai thẻ A/B đủ chữ từ khung 0, câu hỏi, con dấu đỏ "VÍ DỤ GIẢ ĐỊNH" (duy nhất màu không xanh).
- Xoay (49,5–62 s): trang chưa có → page fault → OS nạp → "present = 0" đổi thành "= 1", vòng "chạy lại lệnh". Trước nó là khoảng lặng thật.
- Kết (74–86,7 s): tóm tắt cùng hai thẻ A/B → bảng trang → RAM; outro.

## Benchmark
- **Học:** *Powers of Ten* (Eames, 1977), một trục đi liền không đứt, mỗi bước đổi tỉ lệ; hình vẽ địa chỉ-dịch trong giáo trình OS (hộp, mũi tên, một màu). **Không lấy:** hình ảnh, lời dẫn, hay chính các hình vẽ trong sách.

## Danh sách cảnh (kích thước hình = pixel khung ở vị trí nghỉ; mỗi cảnh một "tờ" cách nhau 1500 px theo trục dọc)
| Cảnh | Nhịp / giờ | Cỡ cảnh – góc – máy | Thời lượng | Vì sao |
|---|---|---|---|---|
| FIG.1 hook | B1 0–10,6 | toàn tờ, thẳng, **khóa cứng + nhích vào 3 %** | 10,9 s | đủ chữ ngay khung 0; vòng khoanh vào hai 0x1000 rồi gạch dưới hai giá trị khác nhau; con dấu đỏ đúng lúc nói "ví dụ giả định" |
| FIG.2 | B2 10,9–22,4 | trung, thẳng; lướt dọc xuống 0,65 s trước đó | 12 s | hai khối không gian ảo + một thanh RAM chia gạch chéo xen kẽ A/B |
| FIG.3 | B3 22,7–39,4 | trung; nhích vào 4 % | 17 s | hai bảng trang, mũi tên tới hai khung RAM khác nhau; thước đo "4 KiB" trên một khung |
| FIG.4 | B4 39,7–49,2 | trung; khóa cứng | 9,8 s | CPU → MMU (chứa TLB) → bảng trang; theo đường truy cập |
| FIG.5 | B5 49,5–62,2 | trung; nhích vào 10 % ở ô "present = 0" rồi lùi | 12,9 s | khoảnh khắc xoay; bốn bước, vòng lặp, ô đổi 0 → 1 |
| FIG.6 | B6 62,5–74,1 | trung; kéo lùi nhẹ khi thrashing | 12 s | thanh ảo dài hơn RAM, phần dư là swap; mũi tên RAM ⇄ swap dày dần, đồng hồ cát |
| FIG.7 | B7 74,4–82,1 | trung, đối xứng | 8 s | vòng về hook: A, B → bảng trang → RAM |
| FIG.8 outro | B8 82,7–86,7 | trung, khóa cứng | 4 s | khung outro + nhãn TTS |

Camera: lướt dọc (track theo đường đi), khóa cứng, nhích vào, kéo lùi, lướt có đệm: ≥ 4 kiểu. Chữ nằm trong x 180–900, y 250–1260 (phụ đề tới y 1438).

## Bảng nhịp (giây, theo `timeline.json`; K = mốc từ Whisper)
- B1 0: mọi thứ đã hiện trọn. K.b1_addr (1,5): vòng khoanh hai 0x1000. K.b1_nhung–b1_khac (4,5–5,6): hai giá trị gạch dưới. K.b1_sao (6,5): "Sao không đè lên nhau?" viết. **stamp 7,70** (sau lặng 7,40–7,66): con dấu.
- B2: lướt 10,6–11,2; viết "Địa chỉ in ra = …" ; hai khối vẽ; "như thể có bộ nhớ riêng" ở K.b2_nhu; thanh RAM chia gạch xen kẽ ở K.b2_chia; nhãn ở K.b2_ram.
- B3: thanh RAM chia ô ở K.b3_trang; hai bảng viết ở K.b3_moi; "trang ảo → khung RAM" ở K.b3_ghi; thước 4 KiB + dòng x86-64 ở K.b3_x86; vòng hai 0x1000 + hai mũi tên ở K.b3_hai…b3_non; dòng "A và B…" ở K.b3_hai2; dòng "mô hình…nhiều tầng" cuối.
- B4: CPU, mũi tên "truy cập" ở K.b4_truy; MMU ở K.b4_phan; bảng trang + "Hệ điều hành lập bảng" ở K.b4_he; TLB ở K.b4_cpu…b4_tlb.
- B5: lặng 49,08–49,50 rồi ô present = 0 viết; ① ở K.b5_neu; page fault nháy K.b5_pf; ② ③ ④ ở K.b5_he / K.b5_nap / K.b5_roi; ô đổi 1 + vòng lặp ở K.b5_chay; câu cuối ở K.b5_voi.
- B6: thanh ảo/RAM/swap; K.b6_lon; trang → swap K.b6_chua…b6_swap; lặng 67,40–67,95; thrashing K.b6_vuot…b6_thr; đồng hồ cát K.b6_cham.
- B7: A/B → bảng trang → RAM; câu tóm; B8 outro.

## Cue map (nhạc + chạm)
Âm nhạc 96 BPM (0,625 s/phách), Rê dorian. Chủ đề hai câu 4 nốt = "địa chỉ 0x1000": **kalimba** (bè A, bên trái) chơi, **clarinet staccato** (bè B, bên phải) lặp **y nguyên cao độ trễ một ô nhịp** (cùng địa chỉ, khác nơi); harp rải hợp âm khi vẽ bảng; cellos pizz ở bass; hand chimes + marimba khi chuyển cảnh. Chuyển cảnh = lướt dọc rơi đúng phách mạnh gần khoảng nghỉ giữa nhịp lời.

| Mốc | Hành động | Phụ đề |
|---|---|---|
| 0–7,40 | kalimba chủ đề, bè B vào ô sau | cụm 1–3 |
| 7,40–7,66 | **lặng thật 1** | — |
| 7,70 | dấu đóng đỏ (cú đập + chimes) | cụm 3 |
| 10,6–11,2 | lướt FIG.2 | — |
| 22,4–23,0 | lướt FIG.3, harp vào | — |
| 39,4–40,0 | lướt FIG.4 | — |
| 49,08–49,50 | **lặng thật 2** (trước page fault) | — |
| 49,5 | nốt đầu sau lặng: clarinet một mình | cụm 20 |
| 62,2–62,8 | lướt FIG.6 | — |
| 67,40–67,95 | **lặng thật 3** (trước "Nhưng nếu nhu cầu vượt RAM") | — |
| 68,05→ | thrashing: nhịp đôi, kalimba/clarinet chồng lấn (hai bè va nhau) rồi tắt dần | cụm 28–30 |
| 74,2–74,8 | lướt FIG.7, hai bè lại song song | — |
| 82,7 | outro, hợp âm giữ tắt dần | — |

## Bảng âm thanh
| Đoạn | Nền | Foley chính | Nhạc |
|---|---|---|---|
| FIG.1 | phòng rất nhẹ | bút kỹ thuật khi vòng khoanh/gạch dưới, chữ viết, dấu cao su | kalimba + clarinet bắt chước, cellos pizz |
| FIG.2–3 | như trên | xoạt giấy khi lướt, thước kẻ, bút, gạch chéo (hatch) | thêm harp |
| FIG.4 | như trên | click phần tử ghép | giữ nhịp |
| FIG.5 | như trên | cú gõ nặng ở "page fault", bút xoá/viết lại ô, click khi vòng lặp khép | sau lặng: clarinet một mình rồi vào đủ |
| FIG.6 | như trên | mũi tên RAM ⇄ swap: tiếng click dày dần, đồng hồ cát | hai bè chồng lấn |
| FIG.7–8 | như trên | bút, dấu | hai bè song song, hợp âm treo-giải-quyết nhẹ ở outro |

Mix: lời đọc trội hơn nhạc ≈ 10 dB (nhạc duck khi lời), foley giảm một nửa dưới lời; lặng thật = nhạc + foley bằng 0.

## Phụ đề và chữ
Thẻ "NOTE n" căn tâm x=540 ở đáy (y ≤ 1438), 40 px, ≤ 2 dòng × 30 ký tự, mỗi cụm ≥ 1,38 s. Chữ trên hình: Patrick Hand (nhãn 30–60 px), JetBrains Mono (0x1000, present, MMU/TLB…), tắt ligature. Cờ "Ví dụ giả định" nằm ở đầu trang FIG.1 và FIG.3 (có 0x1000). Chữ trên hình = `storyboard.md` mục "Chữ trên màn hình".

## So với demo (viết sau khi đọc DEMO.md)
Demo *The Cloud Catcher* (46,7 s): cỗ máy được vẽ, nổ rời, chạy, thiếu mây → tay sửa → cụm sửa đổi thành mây thật → mưa. So 6 mục:
| Mục | Demo | Phim này | Khác? |
|---|---|---|---|
| Cấu trúc | vẽ → nổ rời → chạy → lỗi → sửa → phép màu | tờ dài đọc từ trên xuống, đường đi của một địa chỉ qua 7 hình, không có nổ rời, không có "vật thật" thoát khỏi bản vẽ | khác |
| Mở đầu | cuộn giấy bật mở, thước T trượt, toàn tờ | khung 0 đã đủ chữ: hai thẻ A/B, câu hỏi; không có cuộn giấy | khác |
| Cú máy ký hiệu | cận 2× theo xích truyền động lên cột và đường lưới | vòng "chạy lại lệnh" khép lại trên ô present 0 → 1 sau lặng thật | khác |
| Đường máy | cận quanh cỗ máy, lướt ngang | lướt dọc theo sườn trung tâm, nhích vào/ra nhẹ | khác |
| Nhạc | harpsichord + bassoon, 108 BPM, Son trưởng, cadence rơi đúng dấu cuối | kalimba + clarinet staccato bắt chước nguyên cao độ, 96 BPM, Rê dorian; hợp âm treo ở outro | khác |
| Kết | kéo toàn tờ, dấu đỏ rơi, chữ ký, khung tên | dấu đỏ ở **đầu** phim (một lần), kết bằng hai thẻ A/B đi qua bảng trang tới hai khung RAM + outro, không có chữ ký/khung tên | khác |
→ 6/6 khác (yêu cầu ≥ 4).
