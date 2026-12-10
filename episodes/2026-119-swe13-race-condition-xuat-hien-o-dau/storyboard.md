# Storyboard — SWE-13 Race condition xuất hiện ở đâu

- Tool: Lemo-Opuscar, style `pip-simulation` (engine tự viết vì thư viện không có mã demo; xem `video/TREATMENT.md`). 1080×1920, **24 fps** (STYLE.md), VO Hải Đăng kết thúc 69,2 s (outro 66,4–69,2), tổng ≈ 72,0 s.
- Căn x=540: tâm bộ đếm, khung tiêu đề, bảng bước, phụ đề, thẻ outro, badge cùng trục; Pip đối xứng ±1,9 đơn vị (sau QA, để thân, vòng nét đứt, nhãn A/B và thẻ giá trị nằm trong x 180–900; camera không bao giờ gần hơn cú máy gốc). Không có lệch có chủ ý. Chỉ nét trang trí (mép bo giấy, lưới) tràn ra ngoài vùng an toàn.
- Badge "Ví dụ giả định · mô phỏng" cố định từ 0 s đến hết nhịp 6 (theo yêu cầu "Áp dụng sau gate"); nhịp 7 đổi "Chỉ là mô phỏng". Không có `+=` hay `dis` trên hình. Chuỗi bước, giá trị và kết quả sinh từ `research/code/onscreen_pip.py` (có assert), không gõ tay.
- Chồng có chủ ý: thẻ giá trị bay qua lại giữa đầu Pip và mép trước bộ đếm (dừng ở mép trước, không che chữ số); khoá (mint) nằm phía sau bộ đếm và bay qua lại giữa A, B. Vòng mint nhịp 4 là khung viền vuông ôm bộ đếm, nằm giữa hai vòng nét đứt của Pip (cách ≥ 12 px) và cách thẻ tiêu đề ≥ 20 px. Còn lại không chồng.

## Chữ trên màn hình
Cột N = chữ MỚI (không có trong cột On-screen của script đã pass) cần delta fact-check.

| # | Nhịp (s) | Chữ trên hình | N |
|---|---|---|---|
| 1 | 0–8 | Ví dụ giả định · mô phỏng (badge) | N (thêm "mô phỏng" kèm "Ví dụ giả định"; ý đã có trong VO) |
| 1 | 0–8 | 2 luồng, mỗi luồng +1 / Kết quả: 1 hay 2? | — |
| 1–7 | cả phim | Bộ đếm (nhãn thẻ, số 0/1/2 lấy từ mô phỏng) | N ("Bộ đếm" là nhãn của "Bộ đếm = 0") |
| 1–7 | cả phim | A, B (tên luồng, bảng in trên bo) | N |
| 2 | 8–19 | 3 bước: đọc · cộng · ghi | — |
| 2 | 8–19 | tmp = shared["counter"] / tmp = tmp + 1 / shared["counter"] = tmp | — |
| 3 | 19–28 | A read 0 / B read 0 / A write 1 / B write 1 | — |
| 3 | 26–40 | Kết quả: 1 (cần 2) | — |
| 4 | 28–40 | Race condition / CWE-362: khoảng thời gian bị chen vào | — |
| 5 | 40–48 | with lock: / B chờ → kết quả 2 (cùng lịch) | — |
| 6 | 48–62 | Giảm dùng chung dữ liệu | — |
| 6 | 56–62 | Theo mình: một lệnh UPDATE / (PostgreSQL, Read Committed) (tách hai dòng) | — |
| 7 | 62–66 | Khó bắt khi khung thời gian hẹp (script: "khung thời gian hẹp") | — |
| 7 | 62–66 | Chỉ là mô phỏng (badge) | — |
| 8 | 66–72 | Follow kênh và ấn thích / để không bỏ lỡ video mới! / Giọng đọc tạo bằng TTS (AI) | N (outro cố định của series, nhãn TTS) |
| 1–8 | cả phim | Phụ đề burned-in = VO (số bằng chữ số) | — |

Nhãn "mô phỏng" trong khung hình: bộ đếm, hai Pip, thẻ giá trị và khoá là hình minh hoạ của ví dụ giả định, không phải ảnh chụp hệ thống thật.

## Beat
| # | Nhịp | Hình | Máy / ghi chú |
|---|---|---|---|
| 1 | 0–8 | Bo, bộ đếm 0, A trái, B phải, hai dòng chữ, badge | khoá, đủ thông tin từ khung đầu |
| 2 | 8–19 | A: thẻ 0 bay từ bộ đếm lên đầu, thành 1, bay về, bộ đếm 1; dòng mã sáng theo lời | hạ nhẹ |
| 3 | 19–28 | bộ đếm lùi về 0; A, B đọc 0; A ghi 1; B cộng, ghi 1 (ghi đè, không đổi); bảng bước | khoá |
| 4 | 28–40 | khung viền mint ôm bộ đếm, ngoặc mint cạnh bảng bước (khoảng bị chen vào) | kéo lên nhẹ; nhạc và foley hạ xuống −40 dB ở 27,94–28,69 s (rút, không phải im lặng thật: tiếng phòng và lời đọc còn), vào lại trong 0,25 s |
| 5 | 40–48 | khoá mint bay sang A; B buồn ngủ; A đọc/cộng/ghi; khoá sang B; ra 2 | khoá |
| 6 | 48–62 | bộ đếm về 0, "một lệnh" 0→1→2 (A rồi B); thẻ chữ | khoá |
| 7 | 62–66 | Pip nhìn camera, badge đổi | kéo lên chậm |
| 8 | 66–72 | thẻ outro dưới bo | giữ yên ≥ 2,5 s |

## Phần người phải nghe (xem cuối báo cáo)
CWE (nhịp 4, 6), thread ing Lock (nhịp 5), Postgres Q L, read committed, update, G I L, bytecode, "ây/bi" (A, B).
