"""SEC-04 snippet len hinh (ban rut gon cua demo.py). Du lieu gia, Python 3 thuan.
Moi dong code tren man hinh <= 27 ky tu. Password plaintext chi vi la do choi.
"""

USERS = {
 "an": ("pw-an", "user"),
 "chi": ("pw-chi", "admin"),
}
DOCS = {
 1: ("an", "ghi chu An"),
 2: ("binh", "ghi chu Binh"),
}


def login(name, pw):
  u = USERS.get(name)
  if u and u[0] == pw:
    return (name, u[1])
  return None


def get_doc_sai(user, i):
  return DOCS[i][1]


def get_doc(user, i):
  owner, text = DOCS[i]
  if user[0] == owner:
    return text
  if user[1] == "admin":
    return text
  raise PermissionError


def handle(name, pw, i):
  user = login(name, pw)
  if user is None:
    return 401
  try:
    get_doc(user, i)
  except PermissionError:
    return 403
  return 200


if __name__ == "__main__":
  an = login("an", "pw-an")
  assert an == ("an", "user")
  assert login("an", "sai") is None
  assert get_doc_sai(an, 2) == "ghi chu Binh"
  try:
    get_doc(an, 2)
    raise AssertionError("phai bi tu choi")
  except PermissionError:
    pass
  assert get_doc(an, 1) == "ghi chu An"
  chi = login("chi", "pw-chi")
  assert get_doc(chi, 2) == "ghi chu Binh"
  assert handle("an", "sai", 1) == 401
  assert handle("an", "pw-an", 2) == 403
  assert handle("an", "pw-an", 1) == 200
  print("login an        ->", an)
  print("login an, sai pw ->", login("an", "sai"))
  print("get_doc_sai(an,2) ->", get_doc_sai(an, 2))
  print("get_doc(an,2)   -> PermissionError")
  print("handle sai pw   ->", handle("an", "sai", 1))
  print("handle an, doc 2->", handle("an", "pw-an", 2))
  print("ALL ASSERTS PASSED")
