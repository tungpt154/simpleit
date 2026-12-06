# BUILD-NOTES ALG-07
- Dựng lại: `sh video/build.sh` (24 fps, 1080x1920). Giọng đọc có sẵn, không render lại.
- check_center: sạch (tâm nét mực 540 ±1 px). check_layout: 0 chồng, 0 ngoài safe zone, 0 cặp sát (sau sửa QA).
- Ngoại lệ: khung đang lật trang bị bỏ qua khi kiểm.
- Loudnorm: LOUDNORM_TP=-2.5; đo lại -14 LUFS, peak -2.3 dBFS.
