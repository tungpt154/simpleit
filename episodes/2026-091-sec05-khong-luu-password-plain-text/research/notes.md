# Notes — Vì sao không được lưu password dạng plain text? (SEC-05)

Ngày đối chiếu bản hiện hành của OWASP/NIST/Python docs: **2026-12-07**. OWASP cheat sheet không ghi ngày/phiên bản trên trang -> ghi "theo OWASP Password Storage Cheat Sheet, đọc 2026-12-07"; không ghi "OWASP 2026".

## A. Khẳng định ĐÃ KIỂM (có thể lên script)
1. **Không lưu plain text.** OWASP: "Passwords should never be stored in plain text" [S1]; CWE-256 định nghĩa lỗi lưu mật khẩu plaintext, giảm thiểu = lưu hash mật khẩu [S3]. NIST: mật khẩu phải được "salted and hashed" và lưu ở dạng chống tấn công offline [S2] (NIST không viết chữ "plain text" ở đoạn đã đọc; đừng nói "NIST cấm plain text" nguyên văn, hãy nói "NIST yêu cầu lưu dạng salted + hashed").
2. **Lộ DB/backup thì lộ dùng được ngay** nếu plain: suy ra trực tiếp từ định nghĩa (S3) và demo [S9]. OWASP mở đầu: mật khẩu phải được bảo vệ "even if the application or database is compromised" [S1]. Câu "lộ qua backup, log" là ví dụ minh hoạ (OWASP chỉ nhắc backup trong mục pepper khi nói kẻ tấn công có DB/backup [S1]); không có nguồn cho "log" -> chỉ nói "ai đọc được DB hoặc bản sao của nó".
3. **Tái sử dụng mật khẩu**: NIST nói kẻ tấn công dùng mật khẩu lộ từ một site để vào tài khoản ở site khác ("password stuffing"), nên cần mật khẩu khác nhau cho mỗi dịch vụ [S2, mục Usability/Passwords]; CWE-257 cũng nhắc "password reuse attacks" [S4]. Không có số % người dùng tái sử dụng -> không nêu số.
4. **Hash một chiều, không "giải mã" ngược**: OWASP [S1] ("impossible to decrypt"). Lưu ý: kẻ tấn công vẫn có thể ĐOÁN (băm ứng viên rồi so) — OWASP nói rõ [S1, "When Password Hashes Can Be Cracked"]. Không nói "hash là không thể bị bẻ".
5. **Hash nhanh như SHA-256 thuần không phù hợp** [S1: "not suitable ... because they allow attackers to perform large numbers of guesses quickly"]; docs Python: `sha1(password)` ngây thơ không chống brute-force; hàm tốt phải "tunable, slow, and include a salt" [S5]. Không đưa con số tốc độ.
6. **Thuật toán/tham số hiện hành của OWASP (2026-12-07)** [S1]: Argon2id ưu tiên số 1 (tối thiểu 19 MiB, 2 lần lặp, parallelism 1); nếu không có thì scrypt (N=2^17, r=8, p=1); bcrypt chỉ cho legacy (work factor >= 10, giới hạn 72 byte); cần FIPS-140 thì PBKDF2 >= 600,000 lần (HMAC-SHA-256). Thứ tự trong phần tóm tắt: Argon2id -> scrypt -> bcrypt (legacy) -> PBKDF2 (khi cần FIPS). Brief liệt kê "Argon2id, scrypt, bcrypt, PBKDF2": khớp tên, nhưng đừng nói "bốn lựa chọn ngang nhau". Trong video chỉ cần nêu Argon2id là lựa chọn ưu tiên; tham số chi tiết ngoài phạm vi.
7. **Salt**: riêng cho từng mật khẩu, ngẫu nhiên; hai user cùng mật khẩu ra hash khác; chặn bảng tra dựng sẵn (rainbow table) [S1]; NIST: salt >= 32 bit, lưu cả salt và hash [S2]; docs Python: salt nên >= ~16 byte từ nguồn tốt như `os.urandom()` [S5]; `secrets` dùng cho dữ liệu bảo mật [S6]. **Salt không phải bí mật** (OWASP phân biệt: pepper mới là bí mật, "should not be stored along with the hash"; salt thì lưu cùng hash — NIST "Both the salt value and the resulting hash SHALL be stored" [S2]).
8. **Python stdlib** [S5, S6, S9]: `hashlib.pbkdf2_hmac` (từ 3.4), `hashlib.scrypt` (từ 3.6, cần build có OpenSSL hỗ trợ scrypt), `secrets.token_bytes`/`secrets.compare_digest` (từ 3.6), `os.urandom`. **Phiên bản tối thiểu cho `hashlib.scrypt`: Python 3.6 + OpenSSL hỗ trợ** — nhưng thực tế bản 3.9.6/LibreSSL 2.8.3 (macOS /usr/bin/python3) KHÔNG có `hashlib.scrypt` [S9] -> demo của tập dùng PBKDF2 (chạy cả hai môi trường). Từ 3.12 `pbkdf2_hmac` chỉ có khi Python build với OpenSSL [S5].
9. **Demo** [S9]: bảng giả, plain vs salt+hash, assert pass. Hex trên màn hình phải là output của MỘT lần chạy thật (giá trị ngẫu nhiên đổi mỗi lần; salt/hash rút gọn "…" là ok nhưng phải ghi rõ là rút gọn).

## B. Brief KHÔNG đứng vững / cần sửa
- **"NIST SP 800-63B" làm nguồn cho "nhiều người dùng lại mật khẩu"**: OK nhưng đúng chỗ là mục Usability (password stuffing) chứ không phải mục lưu trữ [S2]. OWASP Password Storage KHÔNG nói về tái sử dụng bằng cụm đó [S1].
- **"OWASP khuyến nghị ... PBKDF2" như thể ngang hàng**: sai về thứ tự. PBKDF2 là lựa chọn khi cần FIPS-140; bcrypt chỉ cho legacy [S1].
- **Topic**: brief ghi `password-storage`, `topic-map.md` ghi `password-hashing` -> dùng `password-hashing` (tên trong topic-map) cho file thư viện.
- **Code: "hashlib.scrypt hoặc pbkdf2_hmac"**: trên Python 3.9.6 của máy này scrypt không có -> chọn pbkdf2_hmac. Nếu chọn scrypt thì N=2^17 cần đặt `maxmem` (mặc định 32 MiB -> ValueError) [S9].
- **Argon2id không có trong stdlib Python**: ví dụ code không thể là Argon2id nếu "thuần stdlib". Cần nói rõ trên video/phụ đề: demo dùng PBKDF2 vì có sẵn trong Python; "thực tế ưu tiên Argon2id (OWASP)". Không được ngụ ý PBKDF2 là lựa chọn tốt nhất.

## C. Cần HEDGE
- Nói "OWASP khuyến nghị…" kèm "theo trang hiện hành, đọc 2026-12-07"; khuyến nghị đổi theo thời gian (số lần lặp tăng) và NIST nói cost factor nên tăng theo thời gian [S2].
- "Không tự chế": ủng hộ gián tiếp bởi OWASP ("majority of modern languages and frameworks provide built-in functionality", dùng thư viện đúng cách) [S1]; câu này là khuyến nghị, nói "nên dùng thư viện/framework có sẵn".
- Cụm "chậm" = chậm có chủ đích với kẻ đoán nhiều lần, nhưng người dùng thật chỉ chờ một lần; NIST: cost "as high as practical without negatively impacting verifier performance" [S2].
- Hash + salt không cứu mật khẩu yếu: OWASP nói mật khẩu mạnh + hash đúng thì "effectively impossible" bị crack, còn kẻ tấn công vẫn đoán được trong một số tình huống [S1]. Đừng nói "hash là an toàn tuyệt đối".

## D. Không kiểm được / BỎ
Xem mục "Không tìm được nguồn" trong sources.md: ví dụ vụ rò rỉ thật, tốc độ crack/benchmark, % người dùng tái sử dụng, thời gian chạy mỗi lần băm, "NIST yêu cầu Argon2".

## E. Ví dụ mở đầu (an toàn)
DB giả định hai user alice và bob cùng mật khẩu mẫu `Summer2026!` (ví dụ giả định, ghi "ví dụ minh hoạ"): Hiển thị "DB plain: đọc được ngay" vs "DB hash: salt khác, hash khác" [S9]. Không dùng vụ việc thật.

## F. Sắc thái / KHÔNG được nói
- KHÔNG nói "hash = mã hoá" hoặc "giải mã hash": hash một chiều, mã hoá hai chiều; mã hoá mật khẩu không tốt hơn plaintext đáng kể [S1, S4]. (Chi tiết thuộc SEC-06.)
- KHÔNG nói "salt là bí mật" hoặc "salt chống được brute force": salt chặn bảng tra dựng sẵn và làm kẻ tấn công crack từng hash riêng; không làm một lần đoán rẻ đi/đắt lên — chi phí mỗi lần đoán do hàm chậm [S1].
- KHÔNG nói "dùng SHA-256 + salt là đủ": OWASP loại SHA-256 thuần khỏi lựa chọn lưu mật khẩu [S1].
- KHÔNG nói "bcrypt/Argon2 không thể bị crack".
- KHÔNG đưa con số tốc độ crack, "mất X năm".
- Pepper, tham số Argon2 chi tiết, rainbow table chi tiết, MFA: ngoài phạm vi (brief). Nếu nhắc pepper chỉ một câu "lớp bổ sung, bí mật, lưu tách" [S1].
- Giữ mức giáo dục: không chạy/không trình bày bước dò mật khẩu.

## G. Thuật ngữ tiếng Anh sẽ xuất hiện trong lời đọc (cần dòng trong `pronunciation.tsv`, phát âm chuẩn Anh, kiểm ASR `language="en"`)
Có thể xuất hiện: plain text, password, hash, hashing, salt, database (DB), backup, log, SHA-256 (đọc "S-H-A two fifty-six"), Argon2id (đọc "AR-gon two I-D"), scrypt ("ess-crypt"), bcrypt ("bee-crypt"), PBKDF2 ("P-B-K-D-F two"), OWASP ("oh-wasp"), NIST ("nist"), Python, hashlib ("hash-lib"), secrets, os.urandom ("O-S dot you-random"), rainbow table, brute force, cost factor/work factor, iterations, salt+hash, GPU, FIPS, HMAC ("H-mac"), hex, DB. Tên "alice", "bob" nếu đọc lên. Script cuối quyết định danh sách thật; chỉ tạo dòng cho từ thực sự đọc.

## H. Phát hiện kỹ thuật cho storyboard
- Dòng code trên hình ≤ 27 ký tự (quy ước SEC-01): `salt = secrets.token_bytes(16)`, `hashlib.pbkdf2_hmac(` v.v. phải chia dòng; storyboard kiểm lại.
- Số `600,000` / `2^17` / `19 MiB` nếu lên hình phải ghi nguồn OWASP đọc 2026-12-07 [S1].
