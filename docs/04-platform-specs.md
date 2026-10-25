# 04 — Thông số nền tảng

> ⚠️ Giới hạn của các nền tảng thay đổi thường xuyên. Các giá trị về **độ dài tối đa** và **safe zone** dưới đây là tham khảo theo hiểu biết chung, **chưa được xác minh với tài liệu chính thức tại ngày 2026-10-26**. Con người cần kiểm tra lại trong trang trợ giúp của từng nền tảng và cập nhật bảng này (ghi ngày + link).

## Thông số xuất chung (an toàn cho cả 3 nền tảng)

| Thuộc tính | Giá trị |
|---|---|
| Tỉ lệ | 9:16 (dọc) |
| Độ phân giải | 1080 × 1920 |
| FPS | 30 (dùng 60 chỉ khi có lý do, vd. demo animation mượt) |
| FPS (tập dựng bằng Lemo Opuscar) | 24 — chuẩn của thư viện; **chưa xác nhận** với từng nền tảng, thử đăng nháp trước |
| Container / codec | MP4, H.264 (video), AAC (audio) |
| Âm lượng | Đặt mục tiêu khoảng −14 LUFS integrated, true peak ≤ −1 dBTP (quy ước phổ biến cho nội dung streaming — điều chỉnh nếu nền tảng có khuyến nghị khác) |
| Độ dài mục tiêu | **30–90s** (nội dung giáo dục; ngắn hơn nếu ý chính đơn giản) |

Tên file: `exports/<id>.<lang>.<platform|all>.mp4`, vd. `2026-001-big-o.vi.all.mp4`.

## Theo nền tảng (CẦN XÁC MINH)

| | TikTok | YouTube Shorts | Facebook Reels |
|---|---|---|---|
| Độ dài tối đa | cần xác minh | cần xác minh (từng mở rộng lên ~3 phút) | cần xác minh |
| Caption/mô tả | giới hạn ký tự: cần xác minh | tiêu đề + mô tả | giới hạn ký tự: cần xác minh |
| Nhãn nội dung AI | Có nhãn AI-generated; **chưa xác minh** điều kiện bắt buộc (trang trợ giúp không tải được 2026-10-26) | Bắt buộc khai báo nội dung AI "seems realistic" (người thật nói/làm điều không có, cảnh thật bị sửa, cảnh thật không xảy ra, nhạc AI là trọng tâm). Không cần với "non-realistic content", vd. hoạt hình hoàn toàn. Không nói trực tiếp về giọng TTS kể chuyện | Bắt buộc dùng công cụ khai báo AI với "photorealistic video or realistic-sounding audio that was digitally created or altered" (bài đăng thường) — **giọng TTS thuộc diện này** |
| Nguồn xác minh | _cần bổ sung_ | [YouTube Help 14328491](https://support.google.com/youtube/answer/14328491) — 2026-10-26 | [Meta Transparency — Manipulated media](https://transparency.meta.com/policies/community-standards/manipulated-media) — 2026-10-26 |

## Safe zone (vùng an toàn cho chữ)

UI của nền tảng (nút like/comment/share bên phải, caption + tên kênh ở dưới, thanh tìm kiếm ở trên) che một phần khung hình. Quy ước nội bộ, **bảo thủ** để dùng chung cho cả 3 nền tảng:

```
┌──────────── 1080 ────────────┐
│  top: tránh ~250px           │
│                              │
│   ┌──────────────────────┐   │
│   │                      │ ← │ phải: tránh ~180px
│   │   VÙNG AN TOÀN       │   │
│   │   chữ, code, key     │   │ 1920
│   │   visual             │   │
│   │                      │   │
│   └──────────────────────┘   │
│  bottom: tránh ~450px        │
└──────────────────────────────┘
trái: chừa ~60px
```

Các con số trên là biên an toàn nội bộ, không phải thông số chính thức. Hãy kiểm tra bằng cách xem thử bản preview trên từng app trước khi publish.

## Khả năng đọc trên điện thoại

- Chữ tiêu đề ≥ 64px, chữ nội dung ≥ 44px, code ≥ 36px (font monospace) ở khung 1080 px.
- Tối đa ~8–10 dòng code trên màn hình; highlight dòng đang nói.
- Mỗi text overlay hiển thị đủ lâu để đọc: ~0.3s/từ, tối thiểu 1.2s.
- Tương phản cao; không đặt chữ trên nền chuyển động mạnh.
- Có phụ đề cháy (burned-in) vì phần lớn người xem tắt tiếng — **phụ đề phải khớp lời đọc** và được QA kiểm.
