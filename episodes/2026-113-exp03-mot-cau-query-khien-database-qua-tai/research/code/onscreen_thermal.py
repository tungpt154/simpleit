"""onscreen_thermal.py — chuỗi số / plan hiện trên hình, đọc từ output.txt (không gõ tay). Chạy: python3 -B onscreen_thermal.py → video/onscreen.json
Có assert: số bước khớp output.txt và các tỉ lệ nói trong VO ("gần gấp 10", "77 bước")."""
import json, os, re
HERE = os.path.dirname(os.path.abspath(__file__)); EP = os.path.dirname(os.path.dirname(HERE))
txt = open(os.path.join(HERE, 'output.txt'), encoding='utf-8').read()
vn = lambda n: f'{n:,}'.replace(',', '.')   # kiểu Việt: 1.000.000
rows = []
for m in re.finditer(r"N=\s*([\d,]+) \| khong index: \['([^']+)'\] VMsteps=\s*([\d,]+)\s+[\d.]+ms \| co index: \['([^']+)'\] VMsteps=\s*(\d+)", txt):
    rows.append({'n': int(m[1].replace(',', '')), 'scan': m[2], 'steps': int(m[3].replace(',', '')), 'search': m[4], 'isteps': int(m[5])})
assert [r['n'] for r in rows] == [1000, 10000, 100000, 1000000]
assert [r['steps'] for r in rows] == [3032, 30041, 300050, 3000044] and rows[-1]['isteps'] == 77
ratios = [rows[i + 1]['steps'] / rows[i]['steps'] for i in range(3)]; assert all(9.8 < x < 10.1 for x in ratios), ratios   # "gần gấp 10"
assert rows[0]['scan'] == 'SCAN orders' and rows[0]['search'] == 'SEARCH orders USING INDEX idx_orders_customer (customer_id=?)'
b = re.findall(r'insert 100,000 dong:\s+\d+ms \| file ([\d,]+) KiB', txt); assert len(b) == 2
kib = [int(x.replace(',', '')) for x in b]; assert kib == [3324, 4472]
c = dict(re.findall(r"^(email = \? \(khop cot\)|lower\(email\) = \? \(ham boc cot\)|lower\(email\)=\? \+ index bieu thuc)\s+\['([^']+)'\]", txt, re.M))
assert 'SCAN orders USING COVERING INDEX idx_email' == c['lower(email) = ? (ham boc cot)'] and c['lower(email)=? + index bieu thuc'].startswith('SEARCH orders USING COVERING INDEX idx_email_lower')
out = {
  'sql': ["SELECT count(*), sum(total)", "FROM orders", "WHERE customer_id = ?"],
  'query': "SELECT count(*), sum(total) FROM orders WHERE customer_id = ?",
  'rows': [{'n': vn(r['n']), 'steps': vn(r['steps']), 'raw': r['steps'], 'isteps': r['isteps']} for r in rows],
  'scan': rows[0]['scan'], 'search': rows[0]['search'],
  'create': 'CREATE INDEX idx_orders_customer ON orders(customer_id)',
  'kib': [vn(k) for k in kib], 'kibraw': kib,
  'c_plain': 'CREATE INDEX idx_email ON orders(email)', 'c_where': 'WHERE lower(email) = ?',
  'c_scan': c['lower(email) = ? (ham boc cot)'], 'c_expr': 'CREATE INDEX idx_email_lower ON orders(lower(email))',
  'c_search': c['lower(email)=? + index bieu thuc'],
}
json.dump(out, open(os.path.join(EP, 'video', 'onscreen.json'), 'w'), ensure_ascii=False, indent=1)
print('onscreen.json ok', out['rows'][-1], out['kib'])
