# BUILD-NOTES — ALG-12
Dựng lại: `cd video && sh build.sh` (ALIGN=1 chạy lại Whisper). Chạy nền, ~3 phút render 24 fps. Sau đó: `LOUDNORM_TP=-2.5 python3 scripts/loudnorm.py exports/alg12-autocomplete-tim-tu-bang-trie.vi.mp4` từ gốc repo.
Chuỗi: make_onscreen (chạy lại trie_demo.py, assert = output.txt) -> prepare (timeline, 35 phụ đề) -> sampler -> events -> mix.py -> check_center -> check_layout -> srt -> video -> mux -> poster.
Đo (bản sửa sau QA, CHƯA loudnorm): 77,71 s, 1080x1920, 24 fps, H.264 yuv420p, AAC; -14,2 LUFS; true peak -1,6 dBTP. Cần chạy ĐÚNG MỘT lần `LOUDNORM_TP=-2.5 python3 scripts/loudnorm.py <mp4>` rồi đo lại (lần trước trên bản trung gian ra -14,0 LUFS / -2,2 dBTP). Không chạy lại loudnorm trên file đã chuẩn hoá; sau mỗi `build.sh` phải chuẩn hoá lại.
Tâm nét mực đo trên frame mp4 (`tools/measure_mp4.sh`, vùng y 250–1260, mỗi 0,25 s ở đoạn sửa): 11–17,5 s lệch ≤ 1 px; 47,5–54,25 s lệch ≤ 1 px (trừ 51,75 s: −3,5 px do ánh bút ở góc khung); 55–57,75 s −0,5 px; 61–66,75 s −0,5 px; 71,5–73,25 s −0,5 px. Còn lệch tạm: 60,0–60,75 s (dải ô Fig. 5 đang vẽ, −5…+4 px); khung đang lướt bị bỏ qua.
Đã sửa sau QA: M1 (khung giữ chỗ cột phải, chữ viết từ giữa ra), M2 (trích slide 18 viết sớm 55,15–56,35 s), M3 (dấu đóng 71,80 s, lướt 73,34 s), m1, m2, m3, m5 (check_layout: tight 0, overlap 0).
Chủ kênh quyết (không sửa): m4 cỡ chữ code 24 px / mono 26 px / nhãn 28–30 px (giữ đủ nội dung, dưới mức 30/34 px của series); m6 khung gần trống ~0,5 s quanh mỗi cú lướt.
Còn mở: mốc từ dựa chỉ số từ Whisper (Whisper nghe sai car/card/care/cart).
