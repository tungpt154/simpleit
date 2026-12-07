# BUILD-NOTES — SEC-04 (briefing-board)

Dựng lại: `sh video/build.sh` (WORKERS=3). Kiểm bố cục riêng: `node video/tools/check_layout.mjs` (hand=0, bước 0,05 s): 0 chồng, 0 chạm < 12 px, 0 ngoài vùng an toàn, mọi tâm đã khai ≤ 1 px quanh x=540 (đã chạy sau lần sửa cuối).

## Chỗ lệch có chủ ý / ghi chú cho QA
1. **Không có ảnh thật**: thẻ nhân viên và tủ hồ sơ là hình vẽ bút dạ bằng code (STYLE §10 cho phép khi không có ảnh licensable). Thẻ nhân viên có ảnh+tên (fact-check M1), không dùng thẻ quẹt mở cửa.
2. **Font bút dạ**: Mali Bold (OFL) thay LXGW Marker Gothic vì có đủ dấu tiếng Việt (đã render kiểm ă â ê ô ơ ư đ + 5 thanh). `≠`, `✓`, `✗` vẽ bằng nét mực/nét con dấu, không glyph.
3. **Thẻ code**: JetBrains Mono 34 px (dưới 44 px khuyến nghị docs/04, khung nội dung đối xứng 720 px; mục mở chờ chủ kênh như production-lemo.md). Ở poster z=0,48 chữ code ≈ 16 px: là kết cấu, chữ cần đọc là dải kết luận (≈ 30 px).
4. **Không rung tay** (hand=0, sửa sau QA MAJ-1): tâm nét mực giữ x=540 khi máy nghỉ; chỉ còn cú giật 6 px của con dấu B4.
5. **Ô lân cận** hiện một phần ở mép trên/dưới khi máy quay nghỉ (storyboard #6) và, ở z=0,68 (nhịp 9–10), phần ô trái/phải bị cắt ở mép khung; không có chữ cần đọc ở đó. Dải phụ đề phủ lên tường theo ngữ pháp của style.
6. **Phụ đề** 2 dòng × ≤ 30 ký tự, dải 720 px, chữ 40 px, tâm ink = 540; nhịp B10 không phụ đề (câu outro nằm trên thẻ), nhưng `subtitles_vi.srt` có cụm outro.
7. **Nhịp 3 (4,1 s, ≈ 200 ký tự)**: thẻ code hạ trước khi máy quay tới (≈ 0,9 s sớm); dòng `login an -> ('an', 'user')` đã hiện ở B1; QA có thể coi là minor.
8. **Poster** (`exports/poster.jpg`): toàn tường ở t = 68,4 s, không phụ đề.
9. Khay bút dưới bảng hiện ở nhịp 7–8 sau dải phụ đề (vật thật của style).
10. Delta chữ trên hình: không đổi so với bảng storyboard. Hai thay đổi trình bày: (a) nhãn con dấu = `✗` vẽ bằng nét + `thiếu kiểm quyền`; (b) thẻ `Xem` đặt trong hộp Client. Không thêm chữ mới.
