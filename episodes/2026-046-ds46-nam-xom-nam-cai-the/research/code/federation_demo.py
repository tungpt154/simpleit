#!/usr/bin/env python3
"""ds46 — minh hoạ (không phải code trên màn hình): một IdP ký token, nhiều RP tự kiểm.

Mô phỏng ở mức khái niệm, KHÔNG phải thư viện OIDC thật và không dùng cho production:
- IdP ("nơi cấp thẻ") ký một token dạng JWS compact, thuật toán RS256
  (RSASSA-PKCS1-v1_5 + SHA-256 — giá trị mặc định nêu trong OIDC Core §3.1.3.7).
- Mỗi RP ("làng") chỉ giữ KHOÁ CÔNG KHAI của IdP, tự kiểm: chữ ký, iss, aud, exp
  (NIST SP 800-63C-4 §4.9; OIDC Core §3.1.3.7).
- Kiểm token xong, mỗi RP vẫn tự tra danh sách quyền của riêng mình (authZ là việc của RP;
  NIST SP 800-63C-4 §3.2.3, §3.8.1 coi authorization nằm ngoài phạm vi federation).

Chỉ dùng thư viện chuẩn Python + lệnh `openssl` (ký/kiểm RSA). Khoá sinh tạm mỗi lần chạy,
xoá khi xong. Tên miền dùng `example.com` (RFC 2606).
"""
import base64
import json
import os
import subprocess
import sys
import tempfile
import time

OPENSSL = os.environ.get("OPENSSL", "openssl")


def b64url(data: bytes) -> str:
    return base64.urlsafe_b64encode(data).rstrip(b"=").decode()


def b64url_decode(s: str) -> bytes:
    return base64.urlsafe_b64decode(s + "=" * (-len(s) % 4))


def run(args, data=None):
    return subprocess.run(args, input=data, capture_output=True, check=False)


class IdP:
    """Nơi cấp thẻ: giữ khoá bí mật, công bố khoá công khai."""

    def __init__(self, issuer, workdir, name):
        self.issuer = issuer
        self.priv = os.path.join(workdir, name + "-priv.pem")
        self.pub = os.path.join(workdir, name + "-pub.pem")
        r = run([OPENSSL, "genpkey", "-algorithm", "RSA", "-pkeyopt", "rsa_keygen_bits:2048", "-out", self.priv])
        assert r.returncode == 0, r.stderr
        r = run([OPENSSL, "pkey", "-in", self.priv, "-pubout", "-out", self.pub])
        assert r.returncode == 0, r.stderr

    def issue(self, sub, aud, lifetime_s=300, now=None):
        now = int(time.time()) if now is None else now
        header = {"alg": "RS256", "typ": "JWT"}
        payload = {"iss": self.issuer, "sub": sub, "aud": aud, "iat": now, "exp": now + lifetime_s}
        signing_input = b64url(json.dumps(header, separators=(",", ":")).encode()) + "." + \
            b64url(json.dumps(payload, separators=(",", ":")).encode())
        r = run([OPENSSL, "dgst", "-sha256", "-sign", self.priv], data=signing_input.encode())
        assert r.returncode == 0, r.stderr
        return signing_input + "." + b64url(r.stdout)


class RP:
    """Một làng: tin một IdP (issuer + khoá công khai), tự giữ danh sách quyền."""

    def __init__(self, client_id, trusted_issuer, trusted_pubkey, permissions, workdir):
        self.client_id = client_id
        self.trusted_issuer = trusted_issuer
        self.trusted_pubkey = trusted_pubkey
        self.permissions = permissions  # authZ cục bộ: {sub: set(hành động)}
        self.workdir = workdir

    def verify_signature(self, token):
        signing_input, _, sig = token.rpartition(".")
        sig_path = os.path.join(self.workdir, "sig.bin")
        with open(sig_path, "wb") as f:
            f.write(b64url_decode(sig))
        r = run([OPENSSL, "dgst", "-sha256", "-verify", self.trusted_pubkey, "-signature", sig_path],
                data=signing_input.encode())
        return r.returncode == 0

    def authenticate(self, token, now=None):
        """Trả (ok, lý do, claims). Thứ tự kiểm theo tinh thần OIDC Core §3.1.3.7."""
        now = int(time.time()) if now is None else now
        try:
            _h, p, _s = token.split(".")
            claims = json.loads(b64url_decode(p))
        except Exception:
            return False, "token không đọc được", None
        if not self.verify_signature(token):
            return False, "chữ ký không khớp khoá công khai của IdP đã tin", None
        if claims.get("iss") != self.trusted_issuer:
            return False, "iss không phải IdP đã tin", None
        aud = claims.get("aud")
        auds = aud if isinstance(aud, list) else [aud]
        if self.client_id not in auds:
            return False, "aud không có tên làng này (token cấp cho nơi khác)", None
        if not now < claims.get("exp", 0):
            return False, "token đã hết hạn (exp)", None
        return True, "hợp lệ", claims

    def authorize(self, sub, action):
        return action in self.permissions.get(sub, set())

    def handle(self, label, token, action, now=None):
        ok, why, claims = self.authenticate(token, now=now)
        if not ok:
            print(f"  [{label}] {self.client_id}: TỪ CHỐI ở bước xác thực — {why}")
            return
        allowed = self.authorize(claims["sub"], action)
        verdict = "CHO PHÉP" if allowed else "TỪ CHỐI ở bước phân quyền (làng tự quyết)"
        print(f"  [{label}] {self.client_id}: xác thực OK (sub={claims['sub']}); "
              f"hành động '{action}' → {verdict}")


def main():
    print("ds46 federation demo — chạy lúc", time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()))
    r = run([OPENSSL, "version"])
    print("openssl:", r.stdout.decode().strip(), "| python:", sys.version.split()[0])
    with tempfile.TemporaryDirectory() as wd:
        idp = IdP("https://idp.example.com", wd, "idp")
        other = IdP("https://other-idp.example.com", wd, "other")  # một IdP mà các làng KHÔNG tin

        gom = RP("lang-gom", idp.issuer, idp.pub, {"chi-lai": {"mua-gom"}}, wd)
        che = RP("lang-che", idp.issuer, idp.pub, {"chi-lai": {"mua-che"}}, wd)

        print("\n1) Một nơi cấp thẻ, mỗi làng tự kiểm dấu + tự quyết quyền")
        t_gom = idp.issue("chi-lai", "lang-gom")
        gom.handle("1a", t_gom, "mua-gom")
        gom.handle("1b", t_gom, "vao-kho")          # xác thực được, nhưng làng Gốm không cho vào kho
        t_che = idp.issue("chi-lai", "lang-che")
        che.handle("1c", t_che, "mua-che")

        print("\n2) Các bước kiểm token (mỗi bước bắt một lỗi khác)")
        che.handle("2a aud", t_gom, "mua-che")     # token cấp cho làng Gốm, đem sang làng Chè
        h, p, s = t_gom.split(".")
        claims = json.loads(b64url_decode(p))
        claims["sub"] = "nguoi-khac"
        edited = h + "." + b64url(json.dumps(claims, separators=(",", ":")).encode()) + "." + s
        gom.handle("2b sửa nội dung", edited, "mua-gom")
        now = int(time.time())
        old = idp.issue("chi-lai", "lang-gom", lifetime_s=300, now=now - 3600)
        gom.handle("2c hết hạn", old, "mua-gom", now=now)
        foreign = other.issue("chi-lai", "lang-gom")
        gom.handle("2d IdP lạ", foreign, "mua-gom")

        print("\n3) Cái giá: mọi làng cùng dựa vào một khoá ký của IdP")
        print("  Ai có khoá ký bí mật của IdP thì ký được token mà MỌI làng tin là hợp lệ.")
        print("  (Không minh hoạ bằng code — xem notes.md mục ví dụ thực tế, nguồn B1.)")


if __name__ == "__main__":
    main()
