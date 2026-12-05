# Storyboard — SYS-01 "Khi nào KHÔNG nên dùng Microservices?" (Lemo-Opuscar · game-show)

- **Công cụ:** Lemo-Opuscar, style `game-show` (Rhythm Game Show), 1080×1920, 24 fps, 120 BPM. Mã: `video/`; build một lệnh `video/build.sh`. Phim: `exports/sys01-khi-nao-khong-nen-microservices.vi.mp4` (88,3 s).
- **Nội dung nguồn:** `script.vi.md` v2 (fact-check passed). Lời đọc **không đổi chữ**; chỉ chèn thêm khoảng lặng 0,9 s trước nhịp 9 bằng `render.py --gap-before 9=0.9` (từng nhịp WAV giống hệt bản trước, đã so `cmp`). Mốc thời gian: `assets/audio/vo.vi/vo.json` + `video/words.json`. Nhãn nguồn S9 nằm đầu khung (xem "Sửa sau QA lần 1").
- **Cách đọc bảng dưới:** mọi chữ, số, ký hiệu nhìn thấy trên hình. "Có trong On-screen" = có trong cột On-screen của script (v2). Hàng đánh dấu **MỚI** là chữ không nằm trong cột On-screen: fact-checker kiểm riêng (đều trung tính, không thêm khẳng định). Phụ đề đáy = đúng cột VO của script (cùng chữ, số viết bằng chữ số), nên không liệt kê từng cụm.
- Mọi phán quyết đều là ý người viết: từ phán quyết luôn kèm dấu tròn "Ý MÌNH" (vòng 1, 2, 4) hoặc "Ý KIẾN" (vòng 3: lời khuyên của Fowler, đúng cột On-screen). Chữ "Ý MÌNH"/"Ý KIẾN" cũng là dấu có trong script (cột Visual).

## Sửa sau QA lần 1 (2026-11-30)

Nội dung chữ và lời đọc **không đổi**; không thêm chữ mới. Đo trên file render cuối (24 fps, 2119 frame).
- **Nhãn nguồn S4** (`Nguồn: Azure Architecture Center`): nâng từ y=1274 lên **y=1234** (−40 px). Hở thật giữa viền+bóng cứng của nhãn và viền trên tấm phụ đề: **≥ 19 px** ở mọi frame 29,8–37,4 s (kể cả lúc punch đẩy nhãn xuống; tối thiểu ở 36,75 s), khoảng nghỉ ≈ 24 px. Trước đó 0 px.
- **Nhãn nguồn S9** (`…; M. Fowler`): **chuyển lên đầu khung, y=296** (lệch có chủ ý so với S4): dưới đáy S9 thí sinh đứng ở y≈1130–1270, không còn chỗ giữ hở ≥ 14 px với tấm phụ đề. Bảng 4 ô dời xuống +10 px (345→355), hở nhãn–bảng ≈ 16 px. Câu chốt dời lên 18 px (840→822), con dấu "Ý MÌNH" (772, 953), câu hỏi "Hệ của bạn ở vòng mấy?" dời xuống 1031→1068, hai thí sinh nhỏ xuống 1226→1270, biên độ nhảy 10/8→6 px. Hai dòng "Mỗi service…"/"cả hệ thống…" cách nhau 102 px (trước 72) và ô "(so với monolith…)" xuống y=980; hai tấm intro S2 cách 100 px (640/740) và dấu tích dời trái 22 px — để hở bóng cứng ≥ 14 px.
- **Tấm phụ đề:** đáy 1436→1430; cả viền+bóng cứng kết thúc **y=1439** (trước 1445). Thân tấm cao nhất 1303–1430.
- **layout.mjs** nay đăng ký cả **viền + bóng cứng** của mọi tấm telop/phụ đề (kind `shadow`, +3 px viền, +8/+7 px bóng) và đòi hở **≥ 14 px** với chúng (≥ 12 px với hộp chữ/hình); kiểm đáy phụ đề gồm cả bóng ≤ 1440. Chạy bước 0,0625 s: **sạch**. Khẳng định "hở ≥ 12 px" ở trên nay đúng cả với bóng cứng.
- **Con dấu "Ý MÌNH"/"Ý KIẾN":** cỡ vào 2,4× → 1,12×, nảy tắt 6% → 2%: không còn che "nên!" (S5, 46,2–46,35 s) và không chạm "đắt" (S9, hở ≥ 10 px). **Chồng có chủ ý còn lại (khai báo):** ở S4/S5/S7 con dấu nằm góc dưới phải từ phán quyết, chạm nhẹ bóng của "!" như dấu đóng trên giấy; không che nét chữ nào.
- **Tracker "Vòng 1–4":** vẽ ngoài lớp punch, y=288, biên độ nảy 8→4 px, kẹp ≥ 284: đỉnh viền ≥ **y=250** ở mọi frame (trước 244; punch đẩy lên tới ~226). **Khung hai nửa S5:** x 184–882 ⇒ mực kể cả bóng **180–895** (trước 175–918).
- **S8:** ô "tách sau = dễ?" dời xuống y=752 (cách ô trên ≥ 30 px); gạch chéo chỉ qua **"dễ?"**, nằm trong ô, bắt đầu cách "=" ≈ 14 px — "=" đọc rõ.
- **Phụ đề đồng bộ lời:** cụm 19 vào 42,50 s (trước 41,78), cụm 20 vào 44,30; cụm 29 vào 65,63 và cụm 30 vào 68,18 (trước 67,17); cụm 31 vào 70,40. Không cụm nào < 1,5 s (ngắn nhất 1,8 s); `subtitles_vi.srt` tạo lại từ `timeline.json`.
- **Âm thanh:** buzzer phán quyết −7 dB, slam −2,5 dB; foley dưới lời −10 dB (trước −6); nhạc S7 thấp thêm 3 dB + duck sâu 16 dB, stomp S7 −4 dB. Đo: buzzer 36,75–37,0 và 46,0–46,25 s thấp hơn lời ≈ 15 dB (cửa sổ 0,25 s); foley thả thí sinh 7,0–8,5 s thấp hơn lời ≈ 12 dB; nhạc+foley S7 (58–62,5 s) thấp hơn lời **17,5 dB** (RMS), cửa sổ có lời mạnh gần nhất −6,7 dB. Hai khoảng lặng 72,31–73,14 và 83,85–84,38 s vẫn tuyệt đối 0. −14,0 LUFS, true peak **−1,68 dBTP** sau AAC.

## Chữ trên màn hình

| Cảnh · giây | Chữ / số hiện trên hình (nguyên văn) | Nguồn trong script | Ghi chú |
|---|---|---|---|
| S1 hook · 0–6,5 (nhịp 1) | `Ví dụ giả định` · `12 service` · `Lỗi ở đâu?` · dấu `?` lớn nhấp nháy | On-screen B1 | hiện trọn từ frame 0; 12 ô service nối dây, một ô đỏ nhảy "tìm lỗi"; ô không có chữ |
| S2 · 6,5–14,5 (nhịp 2) | `Microservices` (thẻ) · `Mỗi service: tiến trình riêng` · `Gọi nhau qua API` · `Triển khai độc lập` (+ dấu tích xanh) · thẻ tên `Monolith` · thẻ tên `Microservices` | On-screen B2; "Monolith" và "Microservices" ở cột Visual (thẻ tên 2 thí sinh) | `Triển khai độc lập` viết hoa chữ đầu, nguyên ý "triển khai độc lập" ở cột Visual (dấu tích); **MỚI về trình bày**, không đổi nghĩa |
| S3 · 14,5–27,25 (nhịp 3) | `Cái giá phải trả` · `Gọi qua mạng: có thể lỗi` · `Dữ liệu khó nhất quán` · `Vận hành nhiều thành phần` · `Log rải khắp nơi` · `Vòng 1` `Vòng 2` `Vòng 3` `Vòng 4` (bốn ô) · `Phán quyết: ý mình` · thẻ tên `Monolith`, `Microservices` | On-screen B3 (bốn ô "Vòng 1–4" ở cột Visual) | ô `Vòng 1–4` ở đỉnh khung (y≈286) giữ lại cho các vòng sau, tô màu theo từ phán quyết khi xong vòng |
| S4 vòng 1 · 27,25–37,5 (nhịp 4) | `Vòng 1: Vận hành` · `Chưa quen hệ phân tán` · `Chưa nên!` + dấu `Ý MÌNH` · `Nguồn: Azure Architecture Center` · 4 ô tracker `Vòng 1…4` | On-screen B4 | hình không chữ: 4 bean service nối dây (xung chạy nhanh dần), bean đội mới hoảng, gói triển khai (hộp, mũi tên lên), màn hình giám sát (nét tim) |
| S5 vòng 2 · 37,5–46,5 (nhịp 5) | `Vòng 2: Ranh giới` · `Chưa hiểu rõ nghiệp vụ` · `Ranh giới dễ lệch` · `Chưa nên!` + dấu `Ý MÌNH` · tracker | On-screen B5 (`Theo mình: chưa nên!` được hiện thành từ phán quyết `Chưa nên!` + dấu `Ý MÌNH`; "Theo mình" nằm trong lời đọc) | sân khấu hai nửa: nửa trên Microservices kẹt tường lệch (sao chức năng bị chặn, dấu ✕ đỏ), nửa dưới Monolith kéo bằng một mũi tên ngắn |
| S6 vòng 3 · 46,5–54,5 (nhịp 6) | `Vòng 3: Sản phẩm mới` · `Ý kiến, chưa đồng thuận` · `Theo Fowler:` / `monolith trước` (hai dòng) + dấu `Ý KIẾN` · tracker | On-screen B6 | quả trứng "sản phẩm mới", 3 bóng khán giả nét đứt (chưa có người dùng), trọng tài đồ chơi chỉ vào Monolith; không có chữ "Fowler" ngoài từ phán quyết |
| S7 vòng 4 · 54,5–63,5 (nhịp 7) | `Vòng 4: Domain phức tạp` · `Thay đổi thường xuyên` · `Đủ năng lực vận hành` · `Nên cân nhắc!` + dấu `Ý MÌNH` · tracker | On-screen B7 | bước ngoặt: nền xanh ngọc, đàn bean nhảy đồng bộ theo móc đơn, mặt cười |
| S8 vòng thưởng · 63,5–72,5 (nhịp 8) | `Vòng thưởng` · `Chưa chắc thì sao?` · `Monolith chia module rõ` · `Không hứa tách sau dễ` · `tách sau = dễ?` (bị gạch chéo đỏ) | On-screen B8; `Vòng thưởng` ở cột Visual (tên thẻ) | **MỚI về trình bày:** `Vòng thưởng` là nhãn sticker (lấy từ cột Visual). Khối Monolith chia ngăn, 6 khối màu nhỏ vào ngăn. Không dùng từ "modular monolith" |
| S9 kết · 72,5–84,5 (nhịp 9) | Bảng bốn ô: `Vòng 1` `Chưa nên!` · `Vòng 2` `Chưa nên!` · `Vòng 3` `Theo Fowler:` `monolith trước` · `Vòng 4` `Nên cân nhắc!` · `Mỗi service đơn giản hơn,` · `cả hệ thống phức tạp hơn` · `(so với monolith` / `tương đương)` · `Đúng chỗ thì tốt,` / `sai chỗ thì đắt` + dấu `Ý MÌNH` · `Hệ của bạn ở vòng mấy?` · `Nguồn: Azure Architecture Center; M. Fowler` · thẻ tên không có (hai thí sinh nhỏ ở đáy) | On-screen B9 (m8: dòng dài ngắt đôi, **giữ nguyên dòng mốc "so với monolith tương đương"**) | bảng tổng kết 4 vòng không có điểm số; câu hỏi cuối chỉ hiện chữ, không đọc. Bốn ô nhắc lại đúng từ phán quyết đã hiện ở các vòng |
| S10 outro · 84,5–88,3 | `Follow kênh và ấn thích` / `để không bỏ lỡ video mới!` · `Giọng đọc tạo bằng TTS (AI)` | câu outro cố định `series/dinh-sinh/outro.vi.txt`; nhãn TTS theo `style.md` | tấm màn đỏ hạ xuống từng móc đơn; phụ đề outro chỉ có trong `.srt` (câu đã nằm trên thẻ) |
| Mọi cảnh (đáy) | phụ đề burned-in = đúng cột VO, ≤ 2 dòng × 30 ký tự | cột VO | y đáy 1436, căn x=540 |

Không có chữ nào khác trên hình: không tiêu đề tập, không mã tập, không tên công ty ngoài dòng nguồn "Azure Architecture Center" (trích dẫn tài liệu, đúng cách script cho phép).

## Nhịp cảnh và máy (mốc từ `video/timeline.json`)

| Cảnh | Bắt đầu | Phách / hình | Máy |
|---|---|---|---|
| S1 | 0,0 | lưới 12 ô quanh "?"; xung dây; ô đỏ nhảy | khoá, punch nhẹ mỗi ô nhịp |
| S2 | 6,5 | thả Monolith (phách 1), từng bean của đàn (mỗi phách); thẻ vào theo lời | khoá |
| S3 | 14,5 | bảng điểm gõ từng dòng theo lời; chuông bốn ô vòng ("bốn vòng") | chùm punch nhỏ ở chuông |
| S4 | 27,25 | thẻ vòng, xung dây nhanh dần (đen → móc đơn → móc kép), phán quyết 36,75 | cắt cứng + loé; punch ở phán quyết |
| S5 | 37,5 | **sân khấu hai nửa**, ba lần thử rồi kẹt; phán quyết ≈ 46,0 | split stage |
| S6 | 46,5 | trứng rung, trọng tài; phán quyết ≈ 52,0 | khoá |
| S7 | 54,5 | cả đàn đồng bộ; phán quyết 62,75 | cắt + loé; punch lớn nhất (0,045) |
| S8 | 63,5 | **half-time**; khối màu vào ngăn theo móc đơn | khoá, nhịp thở |
| S9 | 72,5 | **im lặng thật 72,31–73,14**; bảng 4 ô cuộn từ dưới lên; âm quay lại ở 73,16 | cuộn dọc nền |
| S10 | 84,5 | màn hạ 3 nấc (mỗi 0,25 s), thẻ outro | khoá; mờ về mực ở 0,5 s cuối |

## Căn giữa, chồng hình, độ đọc

- Đo bằng pixel trên frame render: thẻ vòng, bảng điểm, bảng 4 ô, nhãn hook, tấm phụ đề, thẻ outro: tâm nét mực x=540,0. Từ phán quyết (xoay −6°): tâm 540,0 (đo trên khung, đã hiệu chỉnh bằng đo ảnh). Dấu tròn "Ý MÌNH"/"Ý KIẾN" là con dấu góc, **lệch chủ ý** sang phải (x≈770–790) cạnh từ phán quyết.
- `video/tools/layout.mjs` (kiểm hộp chữ và hình mỗi 0,125 s toàn phim): chữ trong x=180–900, y=250–1470, phụ đề ≤ 1440, không chồng/chạm nhau (hở ≥ 12 px) ngoài nhóm có chủ ý; **sạch**. Chồng có chủ ý đã gộp nhóm: dấu trên từ phán quyết, nhân vật trong khung nửa sân khấu, sao chức năng trong khung, bean trong ô service.
- Chuyển động xuất hiện tạm ngoài vùng: loé trắng 0,09 s sau mỗi cắt; cuộn dọc đầu S9 (0,66 s, trong lúc im lặng); thí sinh thả vào ở S2 (rơi từ dưới thẻ).
