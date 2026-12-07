"""Demo toy SEC-04: authentication (ban la ai) vs authorization (duoc lam gi).
Du lieu gia, Python 3 thuan, khong mang, khong ket noi he thong that.
Mat khau plaintext chi vi la do choi (thuc te luu hash - xem SEC-05).
"""

USERS = {
    "an":   {"password": "pw-an",   "role": "user"},
    "binh": {"password": "pw-binh", "role": "user"},
    "chi":  {"password": "pw-chi",  "role": "admin"},
}

DOCS = {
    1: {"owner": "an",   "text": "ghi chu cua An"},
    2: {"owner": "binh", "text": "ghi chu cua Binh"},
}


def login(name, password):
    """Authentication: tra ve user neu thong tin dang nhap dung, nguoc lai None."""
    u = USERS.get(name)
    if u is not None and u["password"] == password:
        return {"name": name, "role": u["role"]}
    return None


def get_doc_no_authz(user, doc_id):
    """SAI: chi can da dang nhap (co user) la doc duoc moi tai lieu."""
    return DOCS[doc_id]["text"]


def get_doc(user, doc_id):
    """DUNG: deny by default; chi chu so huu hoac admin moi doc duoc."""
    doc = DOCS.get(doc_id)
    if doc is None:
        raise LookupError("not found")
    if user["name"] == doc["owner"] or user["role"] == "admin":
        return doc["text"]
    raise PermissionError("forbidden")


def handle(name, password, doc_id):
    """Ket noi voi ma HTTP: 401 = chua xac thuc hop le, 403 = da xac thuc nhung khong du quyen."""
    user = login(name, password)
    if user is None:
        return 401
    try:
        get_doc(user, doc_id)
        return 200
    except PermissionError:
        return 403
    except LookupError:
        return 404


if __name__ == "__main__":
    an = login("an", "pw-an")
    assert an == {"name": "an", "role": "user"}
    assert login("an", "sai") is None            # authentication that bai
    assert login("khong-co", "x") is None

    # Dang nhap dung (an) nhung doc tai lieu cua binh (id 2)
    leaked = get_doc_no_authz(an, 2)
    assert leaked == "ghi chu cua Binh"          # bản thiếu kiểm quyền: ĐỌC ĐƯỢC
    print("login('an','pw-an')            ->", an)
    print("login('an','sai')              ->", login("an", "sai"))
    print("get_doc_no_authz(an, 2)        ->", leaked)

    try:
        get_doc(an, 2)
        raise AssertionError("phai bi tu choi")
    except PermissionError as e:
        print("get_doc(an, 2)                 -> PermissionError:", e)
    assert get_doc(an, 1) == "ghi chu cua An"    # tai lieu cua chinh minh
    print("get_doc(an, 1)                 ->", get_doc(an, 1))
    chi = login("chi", "pw-chi")
    assert get_doc(chi, 2) == "ghi chu cua Binh"  # admin duoc phep
    print("get_doc(chi[admin], 2)         ->", get_doc(chi, 2))

    # Ma HTTP
    assert handle("an", "sai", 1) == 401
    assert handle("an", "pw-an", 2) == 403
    assert handle("an", "pw-an", 1) == 200
    assert handle("an", "pw-an", 99) == 404
    print("handle(sai mat khau)           ->", handle("an", "sai", 1))
    print("handle(an dung, doc cua binh)  ->", handle("an", "pw-an", 2))
    print("handle(an dung, doc cua an)    ->", handle("an", "pw-an", 1))
    print("handle(an dung, doc khong co)  ->", handle("an", "pw-an", 99))
    print("ALL ASSERTS PASSED")
