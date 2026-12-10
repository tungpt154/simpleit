"""Mo phong (gia dinh): cache key thieu user_id lam lo du lieu giua 2 nguoi dung.
Du lieu gia (Alice/Bob). Chi dung thu vien chuan Python 3."""

DB = {"alice": {"name": "Alice", "email": "alice@example.com"},
      "bob":   {"name": "Bob",   "email": "bob@example.com"}}
db_hits = 0

def load_profile(user_id):
    global db_hits
    db_hits += 1
    return DB[user_id]

def run(title, make_key):
    global db_hits
    db_hits = 0
    cache = {}
    def get_profile(path, user_id):
        key = make_key(path, user_id)
        if key not in cache:
            cache[key] = load_profile(user_id)
        return cache[key]
    print(f"== {title} ==")
    leaks = 0
    for user in ["alice", "bob", "alice", "bob"]:
        got = get_profile("/profile", user)
        ok = got["name"].lower() == user
        leaks += not ok
        print(f"  {user:5} request /profile -> {got['name']:5} {'OK' if ok else 'SAI: thay du lieu cua nguoi khac'}")
    print(f"  so muc cache: {len(cache)} | so lan doc DB: {db_hits} | so lan sai: {leaks}\n")

run("key SAI: chi dung path", lambda path, uid: path)
run("key DUNG: path + user_id", lambda path, uid: (path, uid))

# --- Phan 2: mo hinh toi gian cua cache dung chung (CDN/proxy) theo RFC 9111 ---
# Don gian hoa: chi xet 'private'/'no-store' (khong luu) va Vary (key mo rong).
def shared_cache_sim(title, cc, vary):
    store = {}
    origin_calls = 0
    def origin(req):
        nonlocal origin_calls
        origin_calls += 1
        hdr = {"Cache-Control": cc}
        if vary: hdr["Vary"] = vary
        lang = req["Accept-Language"]; user = req["user"]
        body = f"[{lang}] trang cua {user}"
        return hdr, body
    def shared_get(req):
        key_base = "/profile"
        for (k, vnames, vvals), (hdr, body) in store.items():
            if k == key_base and tuple(req.get(n) for n in vnames) == vvals:
                return body, "HIT"
        hdr, body = origin(req)
        cc_l = hdr["Cache-Control"].replace(" ", "").split(",")
        if "private" in cc_l or "no-store" in cc_l:
            return body, "MISS (khong luu)"
        vn = tuple(n.strip() for n in hdr.get("Vary", "").split(",") if n.strip())
        store[(key_base, vn, tuple(req.get(n) for n in vn))] = (hdr, body)
        return body, "MISS (da luu)"
    print(f"== {title}: Cache-Control: {cc}; Vary: {vary or '(khong)'} ==")
    for user, lang in [("alice", "vi"), ("bob", "en"), ("bob", "vi")]:
        body, st = shared_get({"user": user, "Accept-Language": lang})
        print(f"  {user:5} lang={lang}: {body:28} {st}")
    print(f"  so lan toi origin: {origin_calls}\n")

shared_cache_sim("A. public max-age, KHONG Vary", "public, max-age=60", "")
shared_cache_sim("B. Vary: Accept-Language (dung cho ngon ngu, KHONG bao ve du lieu theo user)", "public, max-age=60", "Accept-Language")
shared_cache_sim("C. private", "private, max-age=60", "")
