# BUILD-NOTES — ALG-05 (blueprint, 1080×1920, 24 fps, 73,62 s)

Dựng lại: `sh video/build.sh` (≈ 4 phút, 1767 khung, 2 worker; lời đọc không render lại; Whisper chỉ khi `ALIGN=1`). Sau đó chạy `LOUDNORM_TP=-3.0 python3 scripts/loudnorm.py exports/alg05-hash-map-tim-o-1-bang-cach-nao.vi.mp4`. Ra `exports/…vi.mp4`, `subtitles_vi.srt` (29 cụm, có outro), `poster.jpg` (t = 42,0 s: bảng đủ 5 hàng, O(1) trung bình, chú thích list, nguồn; không phụ đề).

## Kiểm đã chạy
- Bản xuất (sau loudnorm): h264 yuv420p, 1080×1920, 24 fps, 73,6 s; −14,2 LUFS (LRA 2,1), true peak −2,6 dBFS. Hai lặng thật 43,18–43,48 và 63,38–63,68: mix.wav = 0 tuyệt đối; mp4 đọc −91 dB.
- `make_onscreen.py`: chạy lại `research/code/onscreen_alg05.py`, so với `output.txt`; assert 14 dòng code, 6 khoá/ô/tổng mã, số so sánh (tổng 7, 1,17), bảng 5 hàng, h(k)=0 và list 500,5/1.000, dòng lỗi `TypeError`, câu outro, tổng vo 72,52 s.
- `prepare.py`: assert chỉ số từ Whisper từng mốc, phụ đề ghép = lời đọc từng nhịp, ≤ 2 dòng × 30 ký tự, mỗi cụm ≥ 1,5 s (ngắn nhất 1,60 s).
- `check_center.mjs` (nét mực, bỏ khung đang chuyển máy): tiêu đề, FIG., khung, phụ đề, khối tiêu đề, outro: lệch ≤ 0,01 px. `check_clusters.mjs`: bóng số, hàng đếm, khối code, bảng, thẻ, ô outro: tâm 540 ± 1 (bóng số 0–7: −0,55).
- `check_layout.mjs`: chồng 0, ngoài vùng an toàn 0; gần < 12 px: 2 mục làm tròn (khoảng hở 12).

## Khung đã xem (nguyên khổ, từ mp4 xuất)
0,5 · 4 · 9,5 · 12,7 · 16,8 · 20 · 23 · 27 · 31 · 36 · 39 · 45 · 48 · 55 · 58 · 62 · 66,5 · 68,9 · 70,5 · 73 (lưới 540 px/khung cho bản dựng đầu), 19,6 · 42 (poster) từ bản cuối. Bản dựng cuối chỉ xem lại nguyên khổ 19,6 và poster; các khung khác lấy từ bản dựng trước vài sửa nhỏ (khoảng cách dòng, khối tiêu đề ẩn ở cận cảnh FIG.4, vị trí ba chấm FIG.7).
Lỗi đã sửa sau khi xem: cột 7 không vẽ xong (hệ số draw-on); khối tiêu đề chồng phụ đề lúc cận cảnh ×1,5 (ẩn đến hết kéo ra); mã code lệch tâm 4,5 px (đo nét mực rồi căn lại); chữ sát nhau ở nhiều dòng (giãn ≥ 12 px).

## Lệch khỏi STYLE.md `blueprint` (ghi để QA)
Canvas 2D thay WebGL2 (không có mã demo cục bộ), giấy cyanotype tính một lần; không có bàn vẽ/bóng đổ giấy, không có cuộn giấy, không có "NOTE n", không chép phụ đề vào cột GENERAL NOTES; font chữ viết tay Patrick Hand (Architects Daughter không có tiếng Việt); phụ đề cố định ở đáy ≤ y 1436 (style: đặt từng cảnh nơi trống) vì cần nhất quán và an toàn nền tảng; không có mực rơi/nước; "một vật thật" không dùng. Một màu ngoài xanh (xanh lục của dấu) dùng đúng một lần ở FIG.9. Cỡ chữ dưới `docs/04`: phụ đề 40, code 34 (khung đối xứng 720 px; mục mở chờ chủ kênh).
Cận cảnh/tràn: cắt cứng ×1,5 vào ô 2 (19,14–20,7), đẩy ×1,05 FIG.6 (36,4–41,8), pan 0,5 s (khung đang chuyển bỏ qua khi kiểm).

## Còn mở / rủi ro
- Chưa nghe toàn bộ phim, chưa ASR lại trên mp4; nghe `asr_diffs` của vo.json (collision, owl, dict, O(1) "ô của một").
- Chưa mở DEMO.md/poster của `blueprint` (không có trên máy): bảng so 6 mục ở TREATMENT §8 dựa theo mô tả, cần đối chiếu poster thật.
- Mảng dict ở FIG.8: owl ở ô 5 chỉ minh hoạ "ô khác", không phải quy tắc dò thật; nên QA đọc cùng fact-check nhịp 8.
- Các nhãn mới (tiêu đề FIG., `mô hình ≠ dict thật`, trạng thái khối tiêu đề, `?`) cần delta fact-check (xem bảng ở đầu storyboard.md).
- `readcheck.mjs` chưa chạy (một số chữ giữ ngắn: thẻ 500,5/1,07 ở FIG.9 ≈ 3 s, SourceTag ≈ 2–3 s).

## Sửa sau QA (2026-12-06)
- FIG.7: thùng xếp chip từ đáy lên (trước đây chip sau rơi xuyên chip trước); ba chấm đặt trên chip trên cùng. Cũng áp cho FIG.2–4 (chip rơi xuống đáy thùng, owl đặt lên dog).
- Khối tiêu đề: HÌNH 3/9 từ lúc FIG.3 hiện; trạng thái gõ đúng nhịp lời đọc (FIG.6 ở "đủ rộng", FIG.7 ở "O(n)", FIG.8 ở "mô hình ≠ dict thật", FIG.9 trước dấu xác nhận, xong ≈ 68,9 s).
- FIG.8: đường quét nét đứt chỉ chạy trong hàng mảng (không cắt chữ); thêm `vị trí ô chỉ minh hoạ`; hạ các thẻ/dòng sau xuống cho đủ chỗ.
- FIG.9: dòng phụ còn `hàm băm tệ: xấu nhất O(n)`.
- TTS: thử `pronunciation.tsv` dog→"đóc", owl→"áu-lơ", get→"gét" (render lại 10 nhịp, tổng 73,0 s): Whisper vẫn nghe lệch (tra đóc→"cha đốc", đóc và áu→"đắp vào ấu", ô gét→"o đừng s"), không tốt hơn bản cũ. Hoàn lại giọng cũ (72,52 s) và từ điển cũ; **chủ kênh cần nghe owl/dog/get (nhịp 3–5)**.
- Đã xem lại nguyên khổ từ mp4 mới (tổ hợp 540 px/khung): 0 · 44,6 · 45,4 · 46,2 · 48,9 · 56 · 62,6 · 69,4 · 72,8. check_center/clusters/layout: 0 chồng, 0 ngoài vùng, tâm ≤ 1 px. Loudnorm −14,2 LUFS, TP −2,6 dBFS.

## Sửa lần 2 sau QA delta
- FIG.7: chip sau chỉ bắt đầu rơi khi chip trước đã nằm yên (thời gian rơi = 0,12 s + 0,00075 s/px; `prepare.py` tính `e_1..e_6`, `ed_1..ed_6`): cat 44,60 · dog 45,05 · ant 45,46 · bee 45,82 · fox 46,15 · owl 46,43–46,64 s. Đã xem 21 khung mỗi 0,1 s trong 44,5–46,5 s (cắt vùng thùng 0, nguyên khổ): không còn chip chồng.
- FIG.8: nhãn `mô hình ≠ dict thật` hạ y 642, thẻ mô hình và các dòng dưới lùi 12–14 px; check_layout 0 chồng, 0 ngoài vùng.
- Đã xem lại khung 0, 62,8 và 73,3 s. Loudnorm −14,2 LUFS, peak −2,5 dBFS.
