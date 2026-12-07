"""SEC-02 demo toy: chi in chuoi HTML ra terminal (khong chay trinh duyet, khong mang).
Giao duc/phong thu. Chuoi dau vao la vi du sach giao khoa, vo hai."""
import html
import sys
from html.parser import HTMLParser


def render_bad(comment: str) -> str:
    return f"<p>{comment}</p>"


def render_good(comment: str) -> str:
    return f"<p>{html.escape(comment)}</p>"


class TagCounter(HTMLParser):
    """Dem the HTML ma trinh phan tich HTML cua thu vien chuan nhin thay."""
    def __init__(self):
        super().__init__()
        self.tags = []
        self.text = []

    def handle_starttag(self, tag, attrs):
        self.tags.append(tag)

    def handle_data(self, data):
        self.text.append(data)


def parse(doc: str):
    p = TagCounter()
    p.feed(doc)
    return p.tags, "".join(p.text)


def main():
    print("Python", sys.version.split()[0])
    # --- 1. Binh luan hien chu in dam: chuoi vo hai
    c1 = "<b>hi</b>"
    bad, good = render_bad(c1), render_good(c1)
    print("\n[1] input:", c1)
    print("SAI  :", bad)
    print("DUNG :", good)
    assert bad == "<p><b>hi</b></p>"
    assert good == "<p>&lt;b&gt;hi&lt;/b&gt;</p>"
    assert parse(bad)[0] == ["p", "b"]          # input bi hieu thanh the b
    assert parse(good) == (["p"], c1)           # input van la text nguyen van

    # --- 2. Chuoi sach giao khoa: the script
    c2 = "<script>alert(1)</script>"
    bad, good = render_bad(c2), render_good(c2)
    print("\n[2] input:", c2)
    print("SAI  :", bad)
    print("DUNG :", good)
    assert "script" in parse(bad)[0]            # trinh duyet se coi la the script
    assert parse(good) == (["p"], c2)           # chi la text
    assert good == "<p>&lt;script&gt;alert(1)&lt;/script&gt;</p>"

    # --- 3. html.escape: cac ky tu duoc doi (quote=True mac dinh)
    s = "&<>\"'"
    print("\n[3] html.escape(%r) = %s" % (s, html.escape(s)))
    assert html.escape(s) == "&amp;&lt;&gt;&quot;&#x27;"
    assert html.escape(s, quote=False) == "&amp;&lt;&gt;\"'"

    # --- 4. Theo ngu canh: escape cho HTML body KHONG du cho moi ngu canh
    # (vi du gia dinh: gia tri nam trong thuoc tinh KHONG co dau nhay bao quanh; dung thuoc tinh vo hai data-extra)
    v = "x data-extra=1"
    attr_unquoted = f"<a title={html.escape(v)}>link</a>"
    attr_quoted = f'<a title="{html.escape(v)}">link</a>'
    print("\n[4] gia tri:", v)
    print("thuoc tinh KHONG nhay:", attr_unquoted)
    print("thuoc tinh co nhay   :", attr_quoted)

    class A(HTMLParser):
        def __init__(self):
            super().__init__(); self.attrs = None
        def handle_starttag(self, tag, attrs):
            self.attrs = dict(attrs)
    a = A(); a.feed(attr_unquoted)
    assert "data-extra" in a.attrs              # escape khong chan: khoang trang tach thuoc tinh
    b = A(); b.feed(attr_quoted)
    assert list(b.attrs) == ["title"] and b.attrs["title"] == v
    print("\nTat ca assert OK")


if __name__ == "__main__":
    main()
