# Ghi chú đăng bài — Chuyện làng Đình Sinh

`publisher-prep` **bắt buộc** chèn các dòng dưới đây vào mô tả/caption của **mọi** tập, trên **cả ba** nền tảng, ở cả hai ngôn ngữ. QA kiểm tra trước khi giao cho con người đăng.

## Chân mô tả bắt buộc

**Tiếng Việt**
```
Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

**English**
```
Dinh Sinh is a fictional village. All characters and events are imaginary and not based on any real place or person.
Narration is generated with text-to-speech (TTS).
```

**Lý do:** tên "Đình Sinh" có trong một câu ca dao về Hải Dương và nhiều khả năng là tên một làng có thật (xem bible §2). Dòng TTS giữ minh bạch với người xem, đúng nguyên tắc biên tập của dự án.

## Nhãn AI theo nền tảng (giọng TTS)

| Nền tảng | Làm gì | Căn cứ |
|---|---|---|
| Facebook Reels | **Bật** công cụ khai báo AI khi đăng | Meta yêu cầu khai báo với "realistic-sounding audio that was digitally created or altered" — `docs/04-platform-specs.md` |
| YouTube Shorts | Theo tiêu chí hiện tại, **không bắt buộc** khai báo, vì phim là hoạt hình, không có người thật hay cảnh thật bị làm giả. Vẫn giữ dòng TTS trong mô tả. Nếu YouTube Studio hỏi về giọng tổng hợp, trả lời trung thực. | YouTube Help 14328491 — `docs/04-platform-specs.md` |
| TikTok | **Chưa xác minh** điều kiện bắt buộc. Cho tới khi kiểm tra trang trợ giúp: **bật** nhãn AI-generated (lựa chọn an toàn) | — |

Chính sách các nền tảng thay đổi thường xuyên. Hãy kiểm tra lại trước tập 1 và cập nhật `docs/04-platform-specs.md`.


## Cập nhật 2026-10-26 (xác nhận của người làm)
- Licence TTS VieNeu v3 Turbo: **được phép** dùng.
- Cả ba nền tảng **cho phép** nội dung AI; vẫn bật khai báo AI như bảng trên và giữ dòng TTS trong mô tả.
- Tạm chỉ đăng bản tiếng Việt (bản EN tạm dừng).

## Câu chốt kênh trong video (2026-10-26)
Từ ds05, đuôi mỗi tập có câu thoại cố định "Follow kênh và ấn thích để không bỏ lỡ video mới!" (file [outro.vi.txt](outro.vi.txt)), đọc lúc hiện `disclaimer_fiction` + `disclaimer_tts`. Phụ đề/SRT phải có câu này. Chân mô tả bắt buộc ở trên vẫn giữ nguyên.
