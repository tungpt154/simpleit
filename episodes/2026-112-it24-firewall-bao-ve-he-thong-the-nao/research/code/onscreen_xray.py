"""Chuỗi trên màn hình (bảng rule, 3 gói tin, kết quả) tính từ first_match_demo.py, có assert. Ra video/onscreen.json.
Chạy: python3 research/code/onscreen_xray.py   (không đổi first_match_demo.py)"""
import json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import first_match_demo as M

VI = {'allow': 'CHO PHÉP', 'deny': 'CHẶN'}
SERVER = '192.0.2.10'
rules = []
for i, (act, d, proto, src, dst, port) in enumerate(M.RULES, 1):
    assert d == 'in' and proto == 'tcp' and dst == SERVER + '/32'
    rules.append({'n': i, 'act': VI[act], 'src': src if src else 'bất kỳ', 'port': f':{port}'})
assert [r['act'] for r in rules] == ['CHẶN', 'CHO PHÉP', 'CHO PHÉP']

pk = [M.pkt('198.51.100.7', 443), M.pkt('198.51.100.7', 22), M.pkt('203.0.113.5', 3306)]
packets = []
for n, p in enumerate(pk, 1):
    act, why = M.decide(p)
    rule = int(why.split()[-1]) if why.startswith('quy tac') else 0
    packets.append({'n': n, 'ip': p['src'], 'port': f"port {p['port']}", 'res': VI[act], 'rule': rule})
assert [(p['res'], p['rule']) for p in packets] == [('CHO PHÉP', 2), ('CHẶN', 1), ('CHẶN', 0)]   # rule 0 = mặc định

added = ('allow', 'in', 'tcp', '198.51.100.0/24', SERVER + '/32', 22)
new_rules = [added] + M.RULES
assert M.decide(pk[1], new_rules)[0] == 'allow' and M.decide(pk[1])[0] == 'deny'      # thêm rule lên đầu: gói 2 đổi CHẶN → CHO PHÉP
assert M.decide(pk[2], new_rules)[0] == 'deny'                                        # gói 3 không bị rule thêm vào ảnh hưởng
added_row = {'act': VI['allow'], 'src': added[3], 'port': f':{added[5]}', 'res2': VI[M.decide(pk[1], new_rules)[0]]}

out = {'server': SERVER, 'rules': rules, 'packets': packets, 'added': added_row}
json.dump(out, open(os.path.join(HERE, '..', '..', 'video', 'onscreen.json'), 'w'), ensure_ascii=False, indent=1)
print(json.dumps(out, ensure_ascii=False))
