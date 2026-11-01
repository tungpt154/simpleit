# research/code — ds40

Demo **kiểm chứng** (brief không có code trên màn hình). Nếu storyboard muốn dùng con số làm hình, chỉ dùng như **ví dụ minh hoạ** (số bao là hư cấu, không phải số liệu).

## File
- `gcounter_demo.py` — cài G-Counter và PN-Counter đúng theo Shapiro et al., INRIA RR-7506 (2011), Specification 6 và 7 [S2]; chỉ thư viện chuẩn, seed cố định (`random.Random(40)`) nên output lặp lại được.
- `output.txt` — output lần chạy (dòng đầu là mốc giờ UTC).

## Môi trường
- macOS (Darwin 24.5.0), Python 3.9.6 (`/usr/bin/python3`), không thư viện ngoài.
- Chạy: `python3 -I gcounter_demo.py` — 2026-10-31T21:55Z (= 2026-11-01 giờ Việt Nam).

## Kết quả chính (khớp `notes.md`)
1. **Một con số chung, gộp bằng max:** bán 3 + 5 mà gộp ra 5 — mất lượt bán (đúng ví dụ RR-7506 §3.1.2 "converge to 1 instead of the expected 2"). **Gộp bằng cộng:** nhận lại cùng một bản thì đếm trùng 8 → 13 (cộng không luỹ đẳng — RR-7506 §3.1.2 "merge is not idempotent").
2. **G-Counter:** gộp 5 bản theo cả 120 thứ tự → đúng **1** kết quả (27); giao hoán, kết hợp, luỹ đẳng đều `True`; gộp lẫn bản trùng và bản đã gộp vẫn 27. Mô phỏng trao bản ngẫu nhiên: sau 3 và 10 lần trao, các làng còn **đọc ra số khác nhau**; sau 17 lần thì như nhau → "tạm lệch, nhận đủ thì giống nhau" (SSS 2011 Def. 2–3 [S1]).
3. **Trừ thẳng vào ô** rồi gộp bằng max → lần trừ bị mất (RR-7506 §3.1.3). PN-Counter (thêm bộ ô "giảm") → 5 − 2 = 3.
4. **"Không bán quá kho" (kho 10):** đã bán 8; đường đứt; Đình Sinh và làng Chè mỗi bên tự kiểm "8 + 2 ≤ 10" trên bản của mình rồi bán → gộp ra **12 > 10**. Gộp vẫn hội tụ nhưng luật toàn cục bị phá (Bailis et al. PVLDB 2015, Claim 12 [S4]; RR-7506 §3.1.4 [S2]).
5. **Kích thước:** n bản sao → n ô (G-Counter), 2n ô (PN-Counter) (RR-7506 Spec. 6–7 "One entry per replica"; Almeida et al. JPDC 2018 §1 [S3]).

Giới hạn của demo: một tiến trình, mô phỏng "gửi bản" bằng gọi hàm; không có mạng, không đo hiệu năng. Không chứng minh được gì ngoài các ví dụ cụ thể — chứng minh tổng quát nằm ở [S1] Theorem 1 và [S3].
