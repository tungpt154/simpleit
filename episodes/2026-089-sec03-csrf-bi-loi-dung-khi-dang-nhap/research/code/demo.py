"""Mo phong CSRF bang Python thuan (khong mang, khong HTML, khong trang tan cong).

'Server' la mot ham nhan dict request. Du lieu hoan toan gia dinh.
Muc dich giao duc/phong thu: cho thay vi sao chi kiem cookie la khong du.
"""
import hmac
import secrets

# Trang thai gia trong bo nho
SESSIONS = {}   # session_id -> {"user": ..., "csrf": ...}
BALANCES = {"alice": 100}
TRUSTED_ORIGIN = "https://bank.example"   # ten mien danh cho tai lieu


def login(user):
    """Tao session + CSRF token rieng cho session (server giu ban sao)."""
    sid = secrets.token_urlsafe(16)
    token = secrets.token_urlsafe(32)
    SESSIONS[sid] = {"user": user, "csrf": token}
    return sid, token


def transfer_cookie_only(req):
    """Ban SAI: chi tin cookie. Trinh duyet tu gui cookie -> request nao cung qua."""
    sess = SESSIONS.get(req.get("cookie"))
    if sess is None:
        return 401
    BALANCES[sess["user"]] -= req["amount"]
    return 200


def transfer_with_token(req):
    """Ban DUNG: cookie + CSRF token khop voi token luu cho session."""
    sess = SESSIONS.get(req.get("cookie"))
    if sess is None:
        return 401
    token = req.get("token")
    if not token or not hmac.compare_digest(token, sess["csrf"]):
        return 403
    BALANCES[sess["user"]] -= req["amount"]
    return 200


def transfer_with_origin(req):
    """Lop bo sung: Origin phai khop. Thieu Origin -> tu choi (khong coi la hop le)."""
    sess = SESSIONS.get(req.get("cookie"))
    if sess is None:
        return 401
    if req.get("origin") != TRUSTED_ORIGIN:
        return 403
    BALANCES[sess["user"]] -= req["amount"]
    return 200


sid, token = login("alice")

# 1) Yeu cau that tu trang cua ngan hang: co cookie, co token, Origin dung
real = {"cookie": sid, "token": token, "origin": TRUSTED_ORIGIN, "amount": 10}
# 2) Yeu cau gia tu trang khac: trinh duyet van dinh kem cookie,
#    nhung trang khac khong biet token va Origin la trang khac
forged = {"cookie": sid, "token": None, "origin": "https://other.example", "amount": 50}

out = []
def check(label, got, want):
    out.append(f"{label}: {got}")
    assert got == want, (label, got, want)

check("cookie_only  real  ", transfer_cookie_only(real), 200)
check("cookie_only  forged", transfer_cookie_only(forged), 200)   # SAI: bi lua
check("balance after cookie_only (100-10-50)", BALANCES["alice"], 40)

BALANCES["alice"] = 100
check("token        real  ", transfer_with_token(real), 200)
check("token        forged", transfer_with_token(forged), 403)
check("token        wrong ", transfer_with_token({**forged, "token": "doan-bua"}), 403)
check("balance after token (100-10)", BALANCES["alice"], 90)

BALANCES["alice"] = 100
check("origin       real  ", transfer_with_origin(real), 200)
check("origin       forged", transfer_with_origin(forged), 403)
check("origin       no hdr", transfer_with_origin({"cookie": sid, "amount": 50}), 403)
check("balance after origin (100-10)", BALANCES["alice"], 90)

check("no cookie", transfer_with_token({"token": token, "amount": 1}), 401)
assert len(token) >= 32
out.append("ALL ASSERTS PASSED")
print("\n".join(out))
