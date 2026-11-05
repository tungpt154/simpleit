# Dựng tập 38

Engine Lemo Opuscar + Đông Hồ,1080×1920/24fps. Không dùng asset hình sinh bằng AI; hình/sơ đồ được vẽ bằng canvas từ bộ cast của series.

## Render lại

Từ root repo:

```sh
sh episodes/2026-038-ds38-viec-nao-xay-ra-truoc/video/build.sh
```

Cần thư viện local `/Users/tungpt/lemo-opuscar` (hoặc biến LIB) và trình duyệt render của thư viện. Font nằm trong fonts/.

VO đã có ở assets/audio/vo.vi. Tạo lại bằng scripts/tts/render.py --verify 2, rồi tools/pace.py để ghép nhịp; v1.5 bỏ toàn bộ nghỉ thêm sau beat8/9/10 theo phản hồi người dùng, chỉ giữ gap0.3s. tools/pace.py giữ nguyên từng sample lời đọc trong beat_NN.wav, chỉ ghép silence giữa nhịp. Khi tạo VO mới phải bỏ vo.unpaced.json cũ để lấy manifest mới; align.py chạy sau pace.py, rồi prepare.py tạo timing/caption. ASR chỉ dùng mốc; chính tả caption lấy từ script.

`art.js` bố cục riêng tập38. `main.js` biến chữ, camera và caption. `mix.py` nhạc gốc ngũ cung + giấy/gỗ/nước, tiếng mõ duy nhất ở beat8. `tools/check-layout.mjs` kiểm224 trạng thái và38 cue; edges/nodes của graph được nhóm có chủ đích, vẫn cần xem nét và nhãn bằng mắt. CREDITS.md và assets/LICENSES.md ghi giấy phép.

## Sửa theo phản hồi v1.5

`tools/revise-vo.py` chỉ tạo lại các beat đổi chữ (2/3/13), giữ nguyên WAV các beat khác, rồi ghép với khoảng nghỉ0.3s (trước outro0.6s). `tools/align.py` chạy lại trước prepare.py để cập nhật timing mọi cue. Bản v1.4 trước sửa lưu ở exports/revisions/v1.4.vi.all.mp4.
