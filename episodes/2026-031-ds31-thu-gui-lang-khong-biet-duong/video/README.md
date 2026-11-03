# Dựng lại tập 31

Từ thư mục repo:

```sh
scripts/tts/tts.sh scripts/tts/render.py episodes/2026-031-ds31-thu-gui-lang-khong-biet-duong --verify 2
scripts/tts/tts.sh episodes/2026-031-ds31-thu-gui-lang-khong-biet-duong/video/tools/align.py
sh episodes/2026-031-ds31-thu-gui-lang-khong-biet-duong/video/build.sh
```

Lemo Opuscar đã cài ở `/Users/tungpt/lemo-opuscar` (có thể đổi `LIB`), cùng sample pack VCSL và VSCO2CE. Kit, font và cast dùng symlink tới `brand/styles/dong-ho/demo/`; `common.js` dùng lại thư viện bối cảnh ds30. Bản `print.js` local đóng đường nét kín và dùng tangent vòng để sửa cạnh bị thiếu; không thay engine chung. Hồi quy: `node tools/check-outline.mjs` trong `video/`. Không sao chép story/timeline của tập cũ.

`content.json` và `cues.json` được dẫn xuất từ script/vo.json/words.json. ASR chỉ dùng làm mốc thời gian; phụ đề luôn lấy chữ của script. Chạy `tools/prepare.py` sau khi tạo lại VO hoặc alignment. Kiểm `qa.md` trước khi coi bản dựng là publish-ready.
