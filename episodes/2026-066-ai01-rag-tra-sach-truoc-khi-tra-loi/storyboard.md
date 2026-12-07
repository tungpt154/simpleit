# Storyboard — 2026-066-ai01-rag-tra-sach-truoc-khi-tra-loi (style `whiteboard`, 1080×1920, 24 fps)

> Công cụ: Lemo-Opuscar, style **whiteboard** (Whiteboard Explainer). Mã: `video/` (`film.js`, `build.sh`). Treatment, shot list, cue map, bảng âm thanh: `video/TREATMENT.md`. Thời lượng 77,08 s (lời đọc 0–75,57 s gồm outro; khoảng lặng 48,68–49,98 s và 71,57–72,77 s).

## Sửa sau QA lần 1 (2026-11-30; chưa được QA độc lập kiểm lại)

Lời đọc (`vo.json`) **giữ nguyên**; không thêm chữ mới trên hình. Thay đổi:
- **Kết (cảnh 12, 64,5–71,6 s) đổi hẳn:** thay vì kéo ra bức tường có khay bút, máy kéo ra *vừa đủ để cả bảng nằm trên thẻ phụ đề* (zoom 0,185), **cục tẩy lau từng vùng bảng** (TL → TR → các ô còn lại; thẻ nam châm bị gạt đi) tới khi chỉ còn `RAG:` / `tra tài liệu trước` / `rồi mới trả lời`; máy lao về tiêu đề, khoanh cam `RAG:`. Nhạc: hocket 2 marimba (có nốt nhầm) ở 50–64 s thay phasing; 64,5–71,5 s bớt dần từng lớp thay vì về unison. So sánh với DEMO: `video/TREATMENT.md` §10 (5/6 khác).
- Tiêu đề `RAG:` + 2 dòng hạ 20–30 px, vòng khoanh thu nhỏ: khe giữa vòng và đáy khung con bot ≥ 14 px (xem báo cáo trong `qa.md` mục "Sửa sau QA"); nhãn TTS hạ 10 px; poster chụp ở 76,0 s (đủ tiêu đề + khoanh + nhãn TTS).
- Dấu phẩy trong `Mô phỏng đơn giản,` (và `Giảm bịa,`) vẽ rõ hơn (đuôi dài hơn) để không đọc thành dấu chấm; chữ không đổi.
- Phụ đề: bật cụm theo mốc từ thật (10 cụm lệch 0,4–0,9 s được dời); "sáu mô hình" hiển thị là `6 mô hình` (chỉ phụ đề/.srt; lời đọc vẫn "sáu").
- Âm thanh: nhạc ≥ 12 dB dưới lời; true peak mục tiêu −2,5 dBTP trước AAC. Cục tẩy vào/ra khung bằng mờ dần, không bị cạnh khung cắt.
- Căn giữa: các điểm nghỉ được căn lại bằng cách dịch tâm máy theo tâm mực đo trên frame (sai số ≤ 1 px ở các điểm nghỉ đầy nội dung).
- Chữ `VPN` hiện trên hình 50,0–53,5 s; sau đó thẻ trượt vào hộp `prompt` và chỉ còn là biểu tượng thẻ không nhãn (xem hàng cảnh 11).

## Chữ trên màn hình (để fact-checker độc lập kiểm; ngoài bảng này không có chữ nào khác trên hình)

Mọi chữ do bút viết từng nét (phông Itim, nét sinh từ glyph) trừ cột "In trên thẻ nam châm" (nhãn in trên thẻ, phông Itim) và phụ đề (phông Pangolin, lấy nguyên từ lời đọc, xem `exports/subtitles_vi.srt`; "R A G" ở cột VO được hiển thị là "RAG"). Dữ liệu toy (tên tài liệu, điểm, prompt) lấy từ `research/code/output.txt` qua `research/code/onscreen_whiteboard.py`, **không dấu đúng bản chạy**.

| Cảnh (giây) | Vùng bảng | Chữ / số hiển thị (nguyên văn) | Có trong cột On-screen của script? |
|---|---|---|---|
| 1 (0–5,7) | TL | `Ví dụ giả định` · `Công ty cho nghỉ phép` / `mấy ngày?` · `?` (trong mây suy nghĩ của con bot, bị tẩy ở cảnh 2) | có (nhịp 1); dấu `?` có trong "Visual gợi ý" (bong bóng "?") |
| 2 (6–9,7) | TL | `RAG:` / `tra tài liệu trước` / `rồi mới trả lời` | có (nhịp 2; thêm dấu hai chấm sau RAG) |
| 3 (10–12,3), toàn cảnh | TR, MR, ML | `1.` `2.` `3.` (số bước, rất lớn) | số bước theo lời đọc "3 bước. Bước 1/2/3"; tiền tố của `1. Truy xuất đoạn liên quan`, `2. Ghép vào prompt`, `3. Mô hình trả lời` |
| 4 (12,4–16,3) | TR | `1.` + `Truy xuất` / `đoạn liên quan` (= `1. Truy xuất đoạn liên quan`) · thẻ in: `Nghi phep` `VPN` `Mat khau` `Ho tro` · nhãn ngăn kéo `prompt` · dấu `✗` | có (nhịp 3); tên thẻ: Visual nhịp 3 (nghỉ phép, VPN, mật khẩu, hỗ trợ) viết đúng như trong code (không dấu); `prompt`, `✗`: Visual nhịp 3 ("ngăn kéo quá nhỏ") |
| 5 (16,6–22,5) | MR, ML | `2.` + `Ghép vào` / `prompt` · `3.` + `Mô hình` / `trả lời` · nhãn khối `mô hình` | có (nhịp 4); `mô hình` là nhãn của khối trong Visual nhịp 4/6 |
| 6 (22,8–29,3) | TR | `Mô phỏng đơn giản,` / `không phải hệ RAG thật` · điểm `6 |` `0 |` `2 |` `0 |` (cạnh thẻ `Nghi phep` `VPN` `Mat khau` `Ho tro`; khoanh cam quanh `6`) | có (nhịp 5) |
| 7 (27,4–31) | MR | prompt 9 dòng: `Chi tra loi dua tren tai` / `lieu sau. Neu khong co,` / `noi khong biet.` / `Tai lieu:` / `- Nghi phep: nhan vien` / `  duoc nghi 12 ngay phep` / `  moi nam.` / `Cau hoi: Moi nam duoc nghi` / `  bao nhieu ngay phep?` | có (mục Code, nhịp 5) |
| 8 (31–33) | ML | `Ví dụ giả định` · `12 ngày phép` / `mỗi năm` (= `12 ngày phép mỗi năm`) | có (nhịp 6) |
| 9 (33,5–36,9) | TR | thẻ mới chỉ có dấu `+` (không có chữ) | Visual nhịp 6 (thẻ tài liệu mới) |
| 10 (37,2–48,7) | BL | `Lewis et al.,` / `NeurIPS 2020` (= `Lewis et al., NeurIPS 2020`) · `đã học sẵn` · `+` · `tra cứu ngoài` · `prompt` | có (nhịp 7); `đã học sẵn`, `tra cứu ngoài`: Visual nhịp 7 (hai hộp); `prompt`: nhãn hộp |
| 11 (49,9–64,2) | BR | `Giảm bịa,` / `không triệt tiêu` (= `Giảm bịa, không triệt tiêu`) · thẻ `Nghi phep` `VPN` (nhãn `VPN` hiện 50,0–53,5 s; sau đó thẻ trượt vào hộp `prompt` và chỉ còn biểu tượng thẻ không nhãn) · `prompt` · `✗` · `Truy xuất sai →` / `dễ trả lời sai` | có (nhịp 8) |
| 12 (64,5–71,6) | toàn cảnh rồi TL | toàn cảnh: mọi chữ trên đây (không đọc được ở cỡ này, chủ ý) lần lượt bị cục tẩy lau đi; còn lại `RAG:` / `tra tài liệu trước` / `rồi mới trả lời`, khoanh cam quanh `RAG:` | có (nhịp 9) |
| 13 (72,8–77,1) | TL | `Giọng đọc tạo bằng TTS (AI)` | nhãn bắt buộc của chuỗi (style.md) |
| mọi cảnh có lời | — | phụ đề 32 cụm ≤ 2 dòng × 30 ký tự = lời đọc (số viết bằng chữ số); outro chỉ có trong `.srt` | — |

Không có tên sản phẩm, hãng, phiên bản; không có mã tập; "chatbot" và "prompt" chung chung. Nhãn "Ví dụ giả định" hiện ở cảnh 1 và 8; "12 ngày" là dữ liệu bịa của toy. Không có chữ nào khác ngoài bảng (vết mờ của bài cũ chỉ là hình, không chữ).

## Bố cục bảng (2400×6300, 6 ô; tâm ô = tâm khung nhìn lúc nghỉ, x=540)
TL (câu hỏi, tiêu đề) → TR (bước 1) ↓ MR (bước 2) ← ML (bước 3); BL (nguồn thuật ngữ), BR (giới hạn). Chữ nằm trong x 180–900, y 250–1270; phụ đề cao 1296–1440.

## Nhịp (beat) ↔ hình
| Nhịp | Giờ | Hình chính | Máy quay |
|---|---|---|---|
| 1 | 0–5,7 | thẻ "Ví dụ giả định", bong bóng câu hỏi viết theo từng từ, con bot, mây "?" | TL, giữ, đẩy nhẹ 1,0→1,05 |
| 2 | 6–9,7 | cục tẩy xoá mây "?"; tiêu đề viết khi nói "RAG … tra … rồi mới trả lời" | TL |
| 3 | 10–16,3 | kéo ra toàn cảnh, viết 1/2/3 + mũi tên; thả xuống ô 1; 4 thẻ rơi (cạch); ngăn kéo nhỏ ✗ | pull-back → whip → TR |
| 4 | 16,6–22,5 | bám mũi tên xuống ô 2 (ô prompt rỗng), rồi sang ô 3 (khối "mô hình") | ride ×2 |
| 5 | 22,8–29,3 | quay về TR: tẩy ngăn kéo, ghi chú, điểm 6/0/2/0, khoanh 6; thẻ "Nghi phep" nhấc lên, trượt xuống MR, viết prompt | return, ride |
| 6 | 29,6–36,9 | whip sang ML: bong bóng "12 ngày phép mỗi năm"; whip lên TR: thẻ mới rơi vào kệ; chia đôi: mô hình đứng yên | whip ×2, split view |
| 7 | 37,2–48,7 | BL: "Lewis et al., NeurIPS 2020", hai hộp nối bằng +, mũi tên vào prompt, thẻ nhỏ trượt vào | whip, giữ |
| — | 48,68–49,98 | **khoảng lặng 1**; máy quay lướt sang BR | glide |
| 8 | 49,98–64,2 | thẻ cạch; "Giảm bịa, không triệt tiêu"; thẻ VPN nhầm vào prompt; câu trả lời lộn xộn + ✗; "Truy xuất sai → dễ trả lời sai" | giữ |
| 9 | 64,5–71,6 | kéo ra toàn cảnh (cả bảng trên thẻ phụ đề); cục tẩy lau từng vùng, chỉ chừa tiêu đề; lao về TL, khoanh cam "RAG:" | pull-back, giữ, push |
| — | 71,57–72,77 | **khoảng lặng 2** | giữ |
| outro | 72,8–77,1 | viết nhãn TTS | giữ |

## Chỗ lệch có chủ ý (ghi theo CLAUDE.md luật 10)
Mọi cụm hình chính, tiêu đề, phụ đề căn trục x=540; lúc nghỉ tâm mực đo trên frame render: xem `video/out/measure.json` và báo cáo QA trong TREATMENT. Cảnh chuyển (whip, kéo ra toàn cảnh, đoạn bám nét bút) không căn tâm (chuyển động), chữ có thể tràn vùng an toàn trong khoảnh khắc đó.
