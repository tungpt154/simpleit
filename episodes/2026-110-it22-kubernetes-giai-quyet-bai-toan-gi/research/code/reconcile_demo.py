"""Mo hinh DON GIAN (gia dinh) cua vong lap reconcile. KHONG phai ma Kubernetes.
Du lieu gia dinh: 3 node, desired = 3 ban sao. Moi 'vong' controller so sanh
desired voi current roi tao/xoa Pod; scheduler gia lap chon node it Pod nhat.
"""
desired = 3
nodes = {"node-a": [], "node-b": [], "node-c": []}  # node -> danh sach ten Pod
counter = 0

def current():
    return sum(len(p) for p in nodes.values())

def schedule(pod):
    # mo hinh: chon node dang co it Pod nhat (gia dinh, khong phai thuat toan that)
    target = min(nodes, key=lambda n: (len(nodes[n]), n))
    nodes[target].append(pod)
    return target

def reconcile():
    global counter
    actions = []
    while current() < desired:
        counter += 1
        pod = f"pod-{counter}"
        actions.append(f"tao {pod} -> {schedule(pod)}")
    while current() > desired:
        n = max(nodes, key=lambda n: len(nodes[n]))
        actions.append(f"xoa {nodes[n].pop()} khoi {n}")
    return actions

def show(title, acts):
    print(f"{title}: current={current()} desired={desired} | " + (", ".join(acts) or "khong can lam gi"))

show("vong 1 (khoi dong)", reconcile()); assert current() == desired
show("vong 2 (on dinh)", reconcile()); assert current() == desired
lost = nodes["node-a"].pop(); print(f"-- Pod {lost} bien mat (gia lap loi)")
assert current() == desired - 1
show("vong 3", reconcile()); assert current() == desired
desired = 5; print("-- doi desired = 5")
show("vong 4", reconcile()); assert current() == 5
desired = 2; print("-- doi desired = 2")
show("vong 5", reconcile()); assert current() == 2
print("OK: moi vong keo current ve desired (mo hinh gia dinh)")
