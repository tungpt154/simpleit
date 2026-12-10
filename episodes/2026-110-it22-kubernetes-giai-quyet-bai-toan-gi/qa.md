# QA — IT-22 Kubernetes giải quyết bài toán gì? (bản dựng lại style spreadsheet, vi)

Ngày: 2026-12-08. Reviewer độc lập. Kết quả: **PASSED có điều kiện** (0 blocker, 0 major, 8 minor; điều kiện: người phải nghe VO, xem mục "Danh sách người phải nghe"). Không sửa video/script.
Bản kiểm: `exports/it22-kubernetes-giai-quyet-bai-toan-gi.vi.mp4` (swiss-motion v1 không QA).
Phương pháp: ffprobe/ebur128/astats; trích 524 frame ở 8 fps (xem contact sheet toàn phim, rồi xem ở 1080x1920 hoặc crop 1:1/2x cho hook, cuối, nhịp 5, nhịp 6, nhịp 8, hộp ô zoom 1,04x); đo bbox mực bằng numpy trên frame mp4 (không dùng số producer). **Âm thanh: reviewer KHÔNG nghe được, chưa nghe, không phán phát âm/nhạc/nhịp.** Chuyển động giữa các frame 8 fps không xem được bằng mắt ở tốc độ thật.

## Kỹ thuật
- H.264 High yuv420p (tv), 1080x1920, 24 fps (chuẩn Lemo, docs/04 ghi chưa xác nhận từng nền tảng), AAC-LC 48 kHz stereo. Video 65,50 s, audio 65,60 s. Trong 30–90 s. Đạt.
- ebur128: integrated **-14,2 LUFS**, LRA 1,4 LU, true peak **-1,9 dBTP** (astats oversample 192 kHz: -1,94 dB). Đạt (-14 ±1; ≤ -1,5 dBTP), không clip. `build.log`: loudnorm chạy một lần ("trước: -19,49 LUFS, -2,86 dBTP"). Nhạc có lấn lời không: **chưa nghe**.
- Không nhấp nháy: chuyển động chỉ là cuộn, gõ chữ, tô ô; nền sáng ổn định. Đạt (theo frame 8 fps).
- `captions/subtitles_vi.srt` giống hệt `exports/subtitles_vi.srt` (diff rỗng).
- Poster: `exports/poster.jpg` 1080x1920, byte-identical với `video/out/still/po_6.0.jpg` (cmp). `build.sh` qua `sh -n`; dòng poster cuối (prefix `po_` -> `po_6.0.jpg` -> cp) khớp cách `still.mjs` đặt tên (đọc mã), và file poster hiện có đúng là sản phẩm của lệnh đó. Chưa chạy lại toàn bộ build.sh (không dựng lại). Đạt, mức tin vừa.

## Nội dung
- Phụ đề khớp VO: ghép 28 cue = 9 nhịp VO của script đã pass + câu outro cố định (so từng ký tự sau chuẩn hoá khoảng trắng: giống; phần dư duy nhất là outro "Follow kênh và ấn thích để không bỏ lỡ video mới!", đúng `series/dinh-sinh/outro.vi.txt`). Số viết bằng chữ số (3). Đạt.
- Chữ trên hình khớp bảng "Chữ trên màn hình" của storyboard và script: Ví dụ giả định, 3 máy · 3 bản sao · 1 bản biến mất ✗, Ai tạo bản thay thế?, Kubernetes / mã nguồn mở / tự động triển khai / mở rộng / quản lý container / node = máy trong cụm, desired state: 3 bản sao, kind: Deployment / … / replicas: 3, trích 2 dòng từ tài liệu Kubernetes, POD = đơn vị triển khai nhỏ nhất, Deployment → giữ số bản sao, CONTROLLER: vòng lặp, hiện tại 2 ≠ mong muốn 3, như bộ điều nhiệt (docs), → tạo Pod mới, SCHEDULER: chọn node cho Pod, không có node phù hợp, → Pod chờ, POD: tạm thời, SERVICE → một điểm truy cập không đổi, Kubernetes điều phối container, cần container runtime ở mỗi node, KHAI BÁO mong muốn → kéo thực tế về GẦN đó, mong muốn/thực tế. Chỉ chữ MỚI so với v1 là vỏ A/B/C và số hàng (không phải khẳng định). Không có Google/năm/phiên bản/kubectl/"tự phục hồi mọi lỗi". Đạt (đối chiếu bằng mắt các frame đã xem, không OCR toàn bộ).
- Cờ "Ví dụ giả định" ở hàng 1 đóng băng: màu vàng + chữ có mặt ở **mọi frame** từ 0,0 s đến 50,125 s (402/402 mẫu), rút lúc 50,25 s (đầu nhịp 8, sau khi ví dụ 3 bản sao/Service xong). Đạt.
- Nhãn TTS "Giọng đọc tạo bằng TTS (AI)" ở cảnh cuối: ô cuối + thanh công thức từ 62,75 s đến hết (2,75 s ≥ 1,5 s), đứng yên, chữ xám trên nền trắng đủ tương phản. Đạt.
- Outro cháy phụ đề: cue 28 (61,24–64,64 s) có chữ. Đạt.
- OPINION/EXPERIENCE: script không có. Hedge "gần hơn", "không ... mọi lỗi" giữ trong VO và hình. Đạt.
- Không lộ PII/credential/tên công ty: vỏ phần mềm không chữ/logo thật. Đạt.
- `publish.md` (ghi chú TTS trong mô tả) **chưa có** trong thư mục tập: không thuộc QA này, publisher-prep phải tạo; ghi vào checklist.

## Khả năng xem
- **Hook frame 0**: đủ trọn thông tin (cờ Ví dụ giả định, "3 máy · 3 bản sao · 1 bản biến mất ✗", ô Pod thứ 3 đứt nét đỏ có ✗, "Ai tạo bản thay thế?" cả ở hàng 8 lẫn thanh công thức, phụ đề). Hiểu được khi tắt tiếng. Hộp ô hiện cả hai mép ở frame 0. Đạt. (Hai ô Pod ở frame 0 không có chữ "Pod": ổn vì cụm "3 bản sao" đã nói.)
- **Tâm x=540 (đo bbox mực trên mp4)**: phụ đề 514 frame có chữ, chỉ lệch > 1,5 px ở 3 mẫu mà thực chất là hộp trống (xem m3), còn lại |dx| ≤ 1,5 px; thanh công thức: mọi frame chữ ĐÃ gõ xong đều |dx| ≤ 1,5 px; 192/524 frame lệch lớn đều là lúc đang gõ (chữ mọc từ mép trái, xem m2). Khung hình trong cell nhìn đối xứng quanh x=540 (gutter x180–240, cột 240–840, thanh cuộn 840–900). Đạt (ngoại lệ gõ chữ đã ghi trong storyboard).
- **Phụ đề**: 28 cue, tất cả ≤ 2 dòng, ≤ 30 ký tự/dòng (max 28), mỗi cue ≥ 1,5 s (nhỏ nhất ≈ 1,72 s). Chữ phụ đề cao ~40 px, mực cuối y=1432 (≤ 1440). Hộp vàng vẽ tới y≈1450 (viền, không chữ). Đạt.
- **Chữ ≥ 30 px**: đo chiều cao mực thanh công thức ≈ 34 px (gồm dấu + chân chữ) → cỡ chữ ≈ 30–32 px; chữ nhỏ nhất trong ô ("như bộ điều nhiệt (docs)", "node", "Pod") ≈ 32–36 px. Sát ngưỡng; chấp nhận, không có chữ nào quan trọng dưới ngưỡng.
- **Safe zone**: mọi chữ trong x180–900 (ô 240–840, phụ đề trong hộp x170–910 nhưng chữ ≤ 30 ký tự chỉ rộng ~560 px), y250–1470; dưới y=1470 chỉ có thanh trang trí không chữ. Đạt.
- **Nhãn đứng yên ≥ 1,5 s**: nhãn chính (Kubernetes, desired state, replicas: 3, POD, CONTROLLER, SCHEDULER, SERVICE, TTS...) đều giữ ≥ 1,5 s ở vị trí đứng yên, **trừ** lúc cuộn trang bị cắt ở mép dưới vùng bảng (xem m1) và lúc cuộn nhịp 5 -> 6. Đạt, kèm minor.
- **Đồng bộ hình–lời**: thời điểm gõ chữ của từng nhãn so với `timeline.json K` (mốc từ Whisper) khớp ≤ ~0,13 s (vd. Kubernetes 7,375; mã nguồn mở 8,375; Pod 23,75; node 14,0). Mốc Whisper là của producer; **độ khớp tiếng thật với mốc chưa nghe**. Có khoảng ô trống ~0,3–1 s ở 56,8–57,1 s (nhịp 9 "Nhớ nhé:") và ~0,3 s lúc cuộn: chấp nhận.
- Chồng hình: không thấy chữ đè chữ. Các điểm chạm/cắt ghi dưới (đều minor).

## Lỗi và ghi chú
- **m1 (minor) 38,0–38,2 s, 61,0–61,3 s và vài nhịp cuộn khác**: hàng dưới cùng bị cắt ngang ở mép vùng bảng y≈1300 ("→ tạo Pod mới" ở 38,0 s; "điều phối container" ở 61,1 s). Là cú cuộn trang, storyboard đã ghi; chữ đã đọc được ở frame kế.
- **m2 (minor) chữ gõ dở trong thanh công thức** (rủi ro producer nêu): chữ mọc từ vị trí mép trái của chữ căn giữa cuối cùng (vd. "trích 2 dòng từ tài liệu Kubernetes" bắt đầu ở x≈301, xong ở tâm 540); tâm mực lệch -230 đến 0 px trong ≤ 1 s, nhưng các ký tự đã gõ đứng yên (không chạy). Đạt luật 10 vì chữ cuối đúng tâm; ghi nhận.
- **m3 (minor) hộp phụ đề trống ~0,2 s giữa cue** (7,2–7,4 s và 61,04–61,24 s): hộp vàng thu thành thanh mỏng rỗng trong khoảng giữa hai cue. Nháy ngắn, không ảnh hưởng nội dung.
- **m4 (minor) 2,0–3,0 s, zoom 1,04x** (rủi ro producer nêu, **xác nhận**): ở ~2,5 s viền nét đứt của ô "Ai tạo bản thay thế?" bị cắt: cạnh trái/phải trùng mép vùng ô x240/x840 và các nét đứt trên/dưới chạy ra sát mép, nhìn như hộp bị cắt. Chữ không bị cắt (x≈270–810). Trước 2,0 s và sau 3,0 s nguyên vẹn.
- **m5 (minor) ~37,9–38,6 s nhịp 5**: ô Pod mới (xanh lá, hàng 30, cột C) nằm sát/chạm cạnh phải và cạnh dưới vòng chọn nét đứt xanh (vòng bao cả cụm); nhìn như ô chạm viền. Có chủ đích (Pod mới nằm trong cụm) nhưng chạm mép; để con người quyết có dịch vào 4–6 px.
- **m6 (minor) phụ đề ngắt giữa cụm**: "hệ / thống" (cue 4), "ứng / dụng" (cue 21–22), "tìm được ứng / dụng": ngắt giữa từ ghép tiếng Việt, đọc hơi vướng.
- **m7 (minor) `assets/LICENSES.md`**: dòng nhạc ghi "Karoryfer xem LICENSE đi kèm gói mẫu / kiểm lại". Trong `~/lemo-opuscar/core/audio/INSTRUMENTS.md` Karoryfer (Sneakybass, erhu, Weresax) ghi **CC0 1.0, không bắt buộc ghi công**; tức khớp với bass dùng ở đây. Đề xuất cập nhật dòng này thành CC0 và dẫn INSTRUMENTS.md; con người xác nhận lần cuối trước khi đăng. Không blocker.
- **m8 (minor) `publish.md` chưa có**: cần dòng ghi chú TTS (và khai báo AI theo nền tảng) khi publisher-prep chạy.

## Danh sách người PHẢI nghe (reviewer không nghe được)
1. Toàn bộ VO 65 s: nhịp ngắt câu, tốc độ, hơi thở giữa các cue.
2. **"Pod"** (tts `pod ,`, en_check chỉ PASS với biến thể có dấu phẩy; ASR từng nghe 'post/POTS'): nghe cả 8–9 lần xuất hiện, có ngắt lạ hoặc đọc "pót/pốt" không.
3. **"desired state"** (mọi biến thể en_check FAIL, giữ nguyên chữ): nghe 2 lần (nhịp 3 và nhịp 5).
4. "Kubernetes", "Scheduler", "Deployment", "controller", "replicas", "container runtime", "node", "Service" (en_check PASS nhưng chỉ là ASR).
5. Số "3" đọc là "ba" (nhịp 1, 3); không có số nào khác trong VO.
6. Nhạc nền (marimba/xylophone/bass...) có lấn lời không; foley gõ phím/cuộn có to quá không.
7. Đồng bộ nghe–nhìn: mốc gõ chữ có lệch so với tiếng thật không (mốc Whisper của producer).
8. Câu outro cố định và nhãn TTS ở cuối.

## Kết luận
PASSED có điều kiện: kỹ thuật, nội dung, bố cục, safe zone, tâm, cờ giả định, nhãn TTS, outro, loudness đều đạt qua đo trên mp4; 8 lỗi minor, không lỗi nào chặn. Chưa chuyển publish-ready: cần người nghe xong mục trên và publisher-prep tạo `publish.md`.
