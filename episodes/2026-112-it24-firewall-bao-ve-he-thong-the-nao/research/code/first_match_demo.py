"""Mo hinh DON GIAN: khop quy tac dau tien thang + default deny.
KHONG phai firewall that. Du lieu GIA DINH, dung dai dia chi tai lieu RFC 5737.
"""
from ipaddress import ip_address, ip_network

# (hanh dong, chieu, giao thuc, nguon, dich, cong dich) ; None = bat ky
RULES = [
    ("deny",  "in", "tcp", "198.51.100.0/24", "192.0.2.10/32", 22),    # chan 1 dai nguon toi cong 22
    ("allow", "in", "tcp", None,              "192.0.2.10/32", 443),   # cho phep HTTPS toi may chu
    ("allow", "in", "tcp", "203.0.113.0/24",  "192.0.2.10/32", 22),    # cho phep 1 dai nguon toi cong 22
]
DEFAULT = "deny"  # default deny


def matches(rule, pkt):
    _, direction, proto, src, dst, port = rule
    return (direction == pkt["dir"] and proto == pkt["proto"]
            and (src is None or ip_address(pkt["src"]) in ip_network(src))
            and (dst is None or ip_address(pkt["dst"]) in ip_network(dst))
            and (port is None or port == pkt["port"]))


def decide(pkt, rules=RULES, default=DEFAULT):
    for i, rule in enumerate(rules, 1):
        if matches(rule, pkt):
            return rule[0], f"quy tac {i}"
    return default, "khong khop quy tac nao -> mac dinh"


def pkt(src, port, proto="tcp", dst="192.0.2.10", d="in"):
    return {"dir": d, "proto": proto, "src": src, "dst": dst, "port": port}


CASES = [
    (pkt("198.51.100.7", 443), "allow", "quy tac 2"),
    (pkt("198.51.100.7", 22),  "deny",  "quy tac 1"),
    (pkt("203.0.113.5", 22),   "allow", "quy tac 3"),
    (pkt("203.0.113.5", 3306), "deny",  "khong khop quy tac nao -> mac dinh"),
    (pkt("203.0.113.5", 53, proto="udp"), "deny", "khong khop quy tac nao -> mac dinh"),
]

if __name__ == "__main__":
    for p, want, why in CASES:
        got = decide(p)
        print(p["src"], "->", p["dst"], p["proto"], p["port"], "=>", got[0], f"({got[1]})")
        assert got == (want, why), (p, got)

    # Thu tu quan trong: dat quy tac allow cong 22 len TRUOC quy tac deny thi ket qua doi
    allow_first = [("allow", "in", "tcp", "198.51.100.0/24", "192.0.2.10/32", 22)] + RULES
    assert decide(pkt("198.51.100.7", 22), allow_first)[0] == "allow"
    assert decide(pkt("198.51.100.7", 22), RULES)[0] == "deny"
    # default allow: goi khong khop quy tac nao duoc cho qua
    assert decide(pkt("203.0.113.5", 3306), RULES, "allow")[0] == "allow"
    # rule rong: chi con mac dinh
    assert decide(pkt("203.0.113.5", 80), [])[0] == "deny"
    print("OK: tat ca assert dat")
