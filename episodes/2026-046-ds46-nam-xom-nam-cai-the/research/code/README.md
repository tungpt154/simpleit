# research/code — ds46

Demo **kiểm chứng khái niệm** (brief không có code trên màn hình). Mục đích: kiểm rằng mô tả "một nơi ký, nhiều nơi tự kiểm, mỗi nơi tự quyết quyền" là đúng về cơ chế. **Không** phải thư viện OIDC, **không** dùng cho production, không có nội dung tấn công.

## File
- `federation_demo.py` — một IdP (`https://idp.example.com`) sinh khoá RSA 2048 tạm, ký token dạng JWS compact RS256 (`iss`, `sub`, `aud`, `iat`, `exp`). Hai RP (`lang-gom`, `lang-che`) chỉ giữ **khoá công khai** của IdP, tự kiểm: chữ ký → `iss` → `aud` → `exp` (theo tinh thần OIDC Core §3.1.3.7, NIST SP 800-63C-4 §4.9), rồi tự tra danh sách quyền riêng.
- `output.txt` — output lần chạy (dòng đầu là mốc giờ UTC).

## Môi trường
- macOS 15.5 (Darwin 24.5.0), Python 3.9.6 (chỉ thư viện chuẩn), OpenSSL 4.0.3 (`/opt/homebrew/bin/openssl`) để ký/kiểm RSA.
- Chạy: `python3 -I federation_demo.py` — 2026-10-31T21:57Z (= 2026-11-01 giờ Việt Nam). Đổi đường dẫn openssl bằng biến `OPENSSL=...`.
- Khoá sinh trong thư mục tạm và bị xoá khi chạy xong; không có khoá nào được lưu.

## Kết quả chính (khớp notes.md)
1. `1a`/`1c`: cùng một IdP, cùng một người (`chi-lai`), hai làng đều xác thực được bằng khoá công khai của IdP — không làng nào giữ mật khẩu của chị [S2 §1, §3.2.3].
2. `1b`: xác thực OK nhưng **bị từ chối ở bước phân quyền** ("vao-kho") — làng tự quyết [S2 §3.8.1].
3. `2a`: token cấp cho `lang-gom` đem sang `lang-che` → từ chối vì `aud` [S2 §3.13.4; S1 §3.1.3.7].
4. `2b`: sửa một trường trong token → chữ ký không khớp [S2 §3.13.2].
5. `2c`: token quá `exp` → từ chối [S1 §2; S8 §4.1.4].
6. `2d`: token ký bởi một IdP mà làng không tin → từ chối [S2 §3.9 "from the expected IdP"].
7. Mục 3 chỉ in một dòng giải thích cái giá (ai có khoá ký của IdP thì ký được token mọi làng tin) — **không** có code minh hoạ việc đó; nguồn là B1.

Giới hạn: không có `nonce`, không chống phát lại, không xoay vòng khoá, không kiểm `alg` từ header (cố định RS256) — những thứ một thư viện thật phải làm (S1 §3.1.3.7, S2 §4.9). Chưa đối chiếu token với một thư viện JWT độc lập (máy không có PyJWT/`cryptography`).
