# Storyboard — 2026-018-ds18-ca-cho-ua-vao-kho

- **Tập:** ds18 "Bảng vừa xoá, cả chợ ùa vào kho" (tập 18/30) · `script.vi.md` **v2.1** (nhịp 7 "Trong hệ thống") · fact-check `passed` (v2 + re-check, changelog 2026-10-29). Chỉ bản **vi**.
- **Công cụ:** `lemo-opuscar`, style `dong-ho`, 1080×1920, **24 fps**. Cấu trúc như ds16: mặt trước (chuyện làng) → lật 2D sang mặt sau (Engineering) → lật về (câu kết) → teaser → đuôi (disclaimer + outro).
- **Thời lượng (theo `vo.json` MỚI, gap 0.3s, `total` 80.50s):** 14 nhịp + nhịp `outro`. Nhịp 14 hết 77.58s; wash 0.6s; outro 78.18–80.50s; đuôi thêm 2.50s → hình hết **83.00s = frame 1992**. vo.json khớp từng ký tự cột VO của script v2.1 (đã so bằng mã; nhịp 7 "Trong hệ thống"); nhịp 15 = `outro.vi.txt`.
- **Mõ:** đúng MỘT lần, lúc lật sang mặt sau: **36.66s** (gap 36.54–36.84). Mõ vẽ nhỏ cạnh bảng xóm (nhịp 2) chỉ là hình, im lặng (chỉ tick gỗ nhỏ).
- **Nhân vật:** chú Tào, dân (`danNonLa`), cụ Bá (nhịp 6). Không Cam. Hướng: kho TRÁI, chợ/bảng PHẢI. Vàng chỉ ở dải đất hẹp + màu nhân vật. Mặt sau: chàm + teal + một điểm đỏ tại mỗi thời điểm. Không số liệu ngoài `5.000`, `200`, `5 xóm`, `1`, `5.000` (đều từ script, minh hoạ); không tên sản phẩm; giá = vạch + bát cơm (không dùng bao gạo nhỏ làm biểu tượng, bài học QA ds16).
- **Mốc con:** căn từ audio bằng `silencedetect` từng nhịp (Whisper nghe sai nhiều đoạn giọng này nên không dùng làm mốc). Chi tiết trong `video/story.js` (`Q`).

## Beats (mốc = VO)

| Beat | Thời gian | Visual | Chữ trên hình |
|---|---|---|---|
| B1 hook | 0.00–2.24 | Tờ H: kho + chú Tào; tay cầm khăn xoá sạch vạch trên bảng giá (0.10–0.88); sau đó 5 người chạy về phía kho (1.25–2.1). Tắt tiếng vẫn hiểu. | Plaque "BẢNG VỪA XOÁ / cả chợ ùa vào kho"; phụ đề |
| B2 | 2.54–9.10 | Tờ S: năm bảng xóm, mỗi bảng một cái mõ nhỏ; "giờ Thìn" mõ gõ, các bảng xoá lần lượt; mũi tên từ kho lên chép lại. | Cartouche "LÀNG ĐÌNH SINH / 5.000 người / Giờ Thìn: xoá bảng" |
| B3 | 9.40–13.48 | Tờ V chợ vắng: xoá bảng, hai người vào kho hỏi, một người ra chép lại, dấu ✓ ("Xong."). | "CHỢ VẮNG / không sao" |
| B4 | 13.78–19.62 | Tờ N chợ đông: bảng trắng trơn, hàng người dài thêm, bong bóng "Giá gạo?" chồng lên nhau. | "200 NGƯỜI / 1 câu hỏi"; "Giá gạo?" |
| B5 | 19.92–24.64 | Tờ C: năm bảng trắng, năm dòng người (đầu người) đổ về một kho; kho bị vây, chú Tào giữa đám đông; bao gạo gạch chéo. | "5 XÓM / cùng một giờ" |
| B6 | 24.94–36.54 | Tờ L: cụ Bá + ba ô tranh lần lượt: (1) một người vào kho, bốn người đợi + đồng hồ cát; (2) viết dòng giá mới rồi gạch/xoá dòng cũ; (3) năm bảng xoá lệch nhau. Cuối: cái giá. | "1. Một người đi hỏi", "2. Chép trước, xoá sau", "3. Mỗi bảng lệch giờ", "cái giá: có người canh, có lúc phải đợi" |
| B7 | 36.84–40.60 | Lật (mõ 36.66). Cache (ô bảng giá) trống, khung đỏ; nhiều mũi tên cùng lao qua tới Database. | "CACHE STAMPEDE / thundering herd"; Cache; Database |
| B8 | 40.90–46.74 | Mục trong Cache mờ dần rồi mất (expire); nhiều yêu cầu cùng miss, mũi tên dồn xuống Database; Database khung đỏ, thêm hàng yêu cầu. | `expire` → nhiều `miss` cùng lúc → `database` quá tải |
| B9 | 47.04–53.12 | Nhiều yêu cầu → phễu → MỘT mũi tên đỏ tới Database; các yêu cầu khác "chờ" (ba chấm), mũi tên kết quả quay lại. | "request coalescing"; "nhiều yêu cầu → 1 lần đi lấy" |
| B10 | 53.42–56.78 | Thanh thời gian: vạch "làm mới" nằm TRƯỚC vạch "hết hạn"; mũi tên đỏ làm mới Cache. | "refresh-ahead / làm mới trước hạn"; làm mới; hết hạn |
| B11 | 57.08–62.44 | Năm dòng khoá hết hạn cùng một chỗ; mỗi dòng cộng thêm đoạn đỏ ngẫu nhiên → hết hạn rải rác. | "TTL + ngẫu nhiên / → hết hạn rải rác" |
| B12 | 62.74–70.74 | Năm mũi tên giống hệt song song không "thấy" nhau; phễu được lắp vào, một mũi tên đỏ tới Database. | "KHÁC VỚI LÀNG"; "yêu cầu không tự xếp hàng — phải có cơ chế gom" |
| B13 | 71.04–74.64 | Lật về. Tờ K: bảng đứng như tấm khiên trước kho, đám đông dừng trước bảng; cartouche đỏ 3 dòng + ấn. | Câu kết nguyên văn |
| B14 | 74.94–77.58 | Tờ T: hai xóm xa nhau, xe bò chở mười bao gạo (4-3-2-1) giữa đường; vòng đỏ quanh đống bao. | "TẬP SAU / Mười bao gạo đi nửa đường" |
| Đuôi | 78.18–83.00 | Giấy trắng + ấn + plaque disclaimer cùng lúc câu outro; plaque giữ tới hết. | disclaimer_fiction + disclaimer_tts; outro nguyên văn |

Phụ đề ≤2 dòng, y≈1310–1460; chữ mặt sau 44px (mono cho thuật ngữ tiếng Anh); chữ mặt trước không xuyên qua mặt sau (chỉ hình mờ 8% rồi tắt trước 38.4s).

## Điểm cần người nghe / xem
- Nghe: "cache stampede", "thundering herd", "request coalescing", "refresh-ahead", "TTL jitter", "expire/miss" (ASR của Whisper nghe sai nhiều: "gas stampede", "Refresh Ahead", "GTR").
- Xem: bảng xóm ở B2/B5 khá nhỏ; biểu tượng bao gạo + X ở B5 (24.2–24.6) có thể đọc là hình tròn gạch chéo; xe bò (con trâu/bò vẽ đơn giản) và vòng đỏ ở B14.

## Metadata đăng bài (nháp)
- **Tiêu đề:** Bảng vừa xoá, cả chợ ùa vào kho — cache stampede
- **Mô tả:** Một mục cache được đọc nhiều vừa hết hạn có thể kéo cả đám đông yêu cầu về nguồn cùng lúc. Gom yêu cầu (request coalescing), làm mới trước hạn (refresh-ahead), cho hết hạn lệch giờ (TTL jitter). Tập 18 "Chuyện làng Đình Sinh".
  + chân mô tả bắt buộc theo `series/dinh-sinh/publish-notes.md` (làng hư cấu + TTS).
- **Hashtag:** #cache #systemdesign #backend #kythuat #lamphanmem
