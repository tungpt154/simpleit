# Storyboard — ALG-18 "Bloom Filter: trả lời nhỏ gọn, có thể sai?"

Công cụ: Lemo-Opuscar, style `bauhaus-shapes` (đổi từ `security-xray`, lý do ở `video/TREATMENT.md`) · 1080×1920 · 30 fps (ngoại lệ so với "24 fps Lemo": STYLE.md của style này ghi 30) · lời đọc Hải Đăng 77,64 s + 1,2 s giữ khung cuối = 78,84 s.
Căn giữa: mọi cụm hình x=540 (mảng 189–891, thẻ 180–900/220–860, chip đối xứng, phụ đề giữa khung). Ngoại lệ đã ghi (QA 2026-12-06): (a) bảng nhịp 6 căn trái trong khung đối xứng (đường kẻ 180–900); đĩa dời sang x=811 để bbox mực tâm ≈540; (b) các khung chuyển cảnh/chữ đang quét vào (lưỡi quét, wipe, rise) có bbox tạm lệch tâm vì mới hiện một nửa cụm — không phải trạng thái tĩnh; (c) dấu X ở ô 2 (nhịp 8) cố ý đè lên chữ 0 (bit bị tắt); (d) đĩa 16 bit chỉ ~6 px là đúng tỉ lệ diện tích, chấp nhận; (e) nhịp 7: hai thẻ nguồn đã rút gọn, tổng 111 ký tự hiện đồng thời ~5,0 s (54,9–60,26 s) ≈ 22 ký tự/s, gần mức tham chiếu 17 (không còn ngoại lệ vượt gấp 2–3 lần). Vùng chữ x 180–900, y 250–1470, phụ đề đáy y ≤ 1436. Chuyển cảnh = lưỡi quét ngang 0,45 s (được phép tràn vùng an toàn).

## Chữ trên màn hình (nguồn cho delta fact-check)
Cột "Nguồn": S = nguyên văn `script.vi.md`; C = lấy từ `research/code/output.txt`/`bloom_demo.py` (tính bằng code); **MỚI** = chữ của phim, cần delta fact-check.

| Cảnh | Chữ | Nguồn |
|---|---|---|
| 1 | `Bloom Filter:` / `trả lời nhỏ gọn, có thể sai?` (tiêu đề, không có "nhanh") | S |
| 1 | `"an" đã có chưa?` | S |
| 1 | `Mọi tên và số liệu trong video` / `là ví dụ giả định` | S |
| 1 | Chú giải: `bit 0` · `bit 1` · `phép băm` | **MỚI** |
| 1, 3–5, 8 | Mảng `0111001011100010` (số trong ô) | C |
| 2 | `chắc chắn không có` · `có thể có` · `Broder & Mitzenmacher, khảo sát` / `(Internet Mathematics, 2005)` (thẻ nguồn hiện từ 10,4 s đến hết nhịp; mỗi thẻ phán quyết hiện CÙNG chữ, 11,59 s và 12,53 s) | S |
| 3 | `m = 16 bit` → `m = 16 bit · k = 3`; chip `an`, `binh`, `chi`; chuỗi `0111001011100010`; code `add` (dòng 17–19) | S, C |
| 4 | chip `dung`, `an`; `chắc chắn không có` + `tiny: dung  -> definitely not`; `có thể có` + `tiny: an    -> maybe`; code `might_contain` (dòng 21–22; dòng 22 xuống dòng trong ngoặc, thụt 8 cột, không đổi chữ) | S, C |
| 5 | chip `an`/`binh`/`chi` (nhắc bit do phần tử khác đặt), `chuỗi lạ`, `đã thêm`; `chuỗi lạ + k bit trùng tình cờ` / `= false positive`; `đã thêm → đủ k bit = 1`; `→ không bị bỏ sót (nếu không xoá bit)`; `false negative = 0 ở cả 4 cấu hình đo` / `(không xoá bit)` | S (chip "đã thêm"/"chuỗi lạ": S, từ lời đọc) |
| 6 | `1000 phần tử giả định, 100000 truy vấn lạ,` / `seed cố định`; hàng: `4 bit/phần tử · k=3` + `đo 15.08% · công thức 14.69%`; `8 bit · k=6` + `đo 2.27% · công thức 2.16%`; `10 bit · k=7` + `đo 0.80% · công thức 0.82%`; `16 bit · k=11` + `đo 0.045% · công thức 0.046%` + `(45/100000)`; `Công thức: f = (1 - e^(-kn/m))^k`; `(xấp xỉ)`; `một cấu hình đo, không phải mọi trường hợp` | S/C. **Khác script**: hàng 4 bit ghi 15.08%/14.69% (output.txt, 2 chữ số) thay vì 15.1%/14.7% |
| 6 | Đĩa vàng (đo) và vòng mực (công thức): diện tích tỉ lệ đúng với số; không có nhãn nào khác | C |
| 7 | `SSTable` ×3 (ba ô, hai ô gạch chéo, một ô vàng; chấm dò) + nhãn `(hình minh hoạ)` | **MỚI** (minh hoạ lời nói; nhãn mới sửa n3) |
| 7 | Thẻ Bigtable (RÚT GỌN lần 2, cần delta): `Bigtable: Bloom filter tuỳ chọn, giảm số lần đọc đĩa` (52 ký tự; bỏ: Google, OSDI 2006, locality group, ở một số ứng dụng, câu truy vấn không tồn tại không chạm đĩa). Hiện từ 54,9 s | S, rút gọn |
| 7 | Thẻ Cassandra (RÚT GỌN lần 2, cần delta): `Cassandra (docs): xác suất sai mặc định 0.01 (0.1 với LCS)` (59 ký tự; bỏ: prerelease, câu "0.01 cần khoảng 3 lần bộ nhớ so với 0.1" — chuyển sang publish.md). Còn viết tắt `LCS`. Hiện từ 55,35 s | S, rút gọn |
| 8 | `không lưu phần tử → không liệt kê được`; chip `an` (trái), `binh` (phải) (cùng thứ tự nhịp 3); `xoá bằng cách đặt bit về 0 → hỏng:`; KHUNG RIÊNG (hiện cùng lúc 65,01 s): `phép đo riêng:` (**MỚI**) / `xoá bit của user0, 1000 phần tử, k=6` (**MỚI**, thay `(đo: sau khi xoá bit của user0, 1000 phần tử, k=6)`) / `2 phần tử thật bị báo "chắc chắn không có"` / số `2`; `counting Bloom filter =` / `biến thể cho phép xoá` | S |
| 8 | Minh hoạ mảng nhỏ: xoá 3 bit của `an` làm `binh` (dùng chung ô 2) bị tắt; dấu gạch chéo ở ô 2 | **MỚI** (hình, kiểm bằng code: `an` xoá → `binh` báo "không có") |
| 9 | `Chắc chắn không có → bỏ qua`; `Có thể có → vẫn phải kiểm tra ở nguồn thật`; `Dữ liệu minh hoạ là giả định` | S |
| 10 | `Follow kênh và ấn thích` / `để không bỏ lỡ video mới!`; `Giọng đọc tạo bằng TTS (AI)` | outro cố định |

## Cảnh (mốc thật: `video/timeline.json`)
1. 0–9,98: khung 0 đủ tiêu đề + hộp hỏi + mảng + chú giải + nhãn giả định; ba chấm dò rơi vào ô 9, 2, 8 ở "kiểm tra".
2. 9,98–13,72: hai thẻ phán quyết (nhạt / vàng) + thẻ nguồn.
3. 13,72–21,14: mảng trống → chip an/binh/chi, mỗi chip ba đường, ô bật; code `add`.
4. 21,14–28,08: `dung` (ô 5 là 0 → thẻ nhạt) rồi `an` (ba ô 1 → thẻ vàng); code `might_contain`.
5. 28,08–41,26: bit do phần tử khác đặt; chuỗi lạ (ô 6, 1, 3) = false positive; đã thêm luôn đủ 3 ô; nhãn false negative.
6. 41,26–54,68: bốn hàng đĩa vàng đo vs vòng công thức; công thức; nhãn một cấu hình đo.
7. 54,68–60,66: ba SSTable + thẻ Bigtable + thẻ Cassandra.
8. 60,66–68,88: tắt bit của an → binh hỏng; số 2; counting Bloom filter.
9. 68,88–74,84: hai thẻ chốt.
10. 74,84–78,84: outro + nhãn TTS.
