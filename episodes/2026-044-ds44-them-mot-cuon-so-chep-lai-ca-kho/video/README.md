# Dựng lại tập 44

Từ root repo:

```sh
sh episodes/2026-044-ds44-them-mot-cuon-so-chep-lai-ca-kho/video/build.sh
```

Yêu cầu thư viện Lemo tại `/Users/tungpt/lemo-opuscar` (hoặc đặt `LIB`), Node/Chrome, ffmpeg, Python và các mẫu nhạc CC0 đã cài. Engine/phông/nhân vật được đóng gói trong thư mục này. `CREDITS` liệt kê nguồn và giấy phép.

Đầu vào âm thanh hiện hành nằm ở `../assets/audio/vo.vi/`. Các take B4 seed2, B7 seed1, B11 seed2, B12 seed1 được chọn bằng so sánh ASR với bản ban đầu; xem `takes/report.json`. ASR chỉ là phép kiểm sơ bộ. Người dùng đã nghe toàn bộ và duyệt bản MP4 MD5 0e27c32fd8c67b78395bd44a99cef5b2 ngày 2026-11-08; xác nhận này chỉ áp dụng bản thu cụ thể. `vo.json` ghi seed, văn bản và thời lượng thật. Muốn tái tạo take đã chọn, dùng `scripts/tts/lib.py:synth(tts_text, seed=...)`, không đổi chữ kịch bản. Tạo lại VO cần chạy alignment và kiểm lại caption/timing trước khi build.

`content.json` và `cues.json` sinh từ script, VO và word anchors. Chữ phụ đề luôn lấy nguyên văn script/vo.json, không lấy chính tả ASR. SRT ở `../captions/ds44.vi.srt`.

`build.sh` bắt buộc chạy `tools/check-layout.mjs` trước render và dừng khi có lỗi; công cụ kiểm mọi trạng thái, kết quả ở `../exports/layout-check.json`. Số đặt trong marker của vòng là nhãn có chủ ý (`owner`); các nhãn khác vẫn kiểm va chạm bình thường. Mọi thay đổi phải được xem lại bằng frame MP4 ở 1080×1920.

Đầu ra: `../exports/2026-044-ds44-them-mot-cuon-so-chep-lai-ca-kho.vi.all.mp4`. Build không tự nâng gate. Xem `../qa.md`, `../publish.md`, `../status.yaml` cho trạng thái duyệt. Không publish tự động.

Sửa căn giữa 2026-11-08: cụm nội dung dùng `CONTENT_DX = W/2 - 480` (+60px), tâm khung tiêu đề/phụ đề x=540, mép 140–940. Viền/giấy/hoa văn giữ nguyên. `check-layout.mjs` kiểm thêm tâm tiêu đề/phụ đề sai số ≤1px; hình/nhãn và tâm zoom dịch cùng hệ tọa độ. Xem báo cáo QA bổ sung cho hash render mới; lượt duyệt hash cũ không tự áp dụng cho hình mới.
