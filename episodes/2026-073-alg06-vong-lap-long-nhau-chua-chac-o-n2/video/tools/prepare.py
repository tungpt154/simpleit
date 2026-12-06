"""prepare.py — ALG-06: một nguồn thời gian cho hình, nhạc, mix, phụ đề → ../timeline.json
Chạy: python3 tools/prepare.py   (sau tools/align.py; chỉ thư viện chuẩn)
Vào : ../../assets/audio/vo.vi/vo.json (66,44 s), ../words.json (mốc từng từ, Whisper medium; Whisper nghe sai vài từ đơn như "j" → "sỉ", "i" → "Allen": chỉ dùng MỐC THỜI GIAN, chữ trên hình lấy từ script)
Ra  : ../timeline.json { dur, K{tên: giây}, cues[{t0,t1,text,beat,burn}], hops, lift }
  CUES = (nhịp, chỉ số từ trong words.json, chữ Whisper mong đợi, văn bản; '|' = xuống dòng). ≤ 2 dòng × 30 ký tự, mỗi cụm ≥ 1,5 s, NFC, số bằng chữ số."""
import json, os, unicodedata
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(HERE); EP = os.path.dirname(V)
VO = json.load(open(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.json'), encoding='utf-8'))
WORDS = {b['beat']: b for b in json.load(open(os.path.join(V, 'words.json'), encoding='utf-8'))}
assert VO['total'] == 66.44 and len(VO['beats']) == 10, 'vo.json đã đổi: kiểm lại bảng X và CUES'
BEAT = {b['beat']: b for b in VO['beats']}
MAX, HARD_MIN, NB = 30, 1.5, ' '
K = {}
for b in VO['beats']: K[f"beat{b['beat']}"] = b['start']; K[f"beat{b['beat']}_end"] = round(b['start'] + b['duration'], 3)
OUT = BEAT[10]; HOLD = 1.1; DUR = round(OUT['start'] + OUT['duration'] + HOLD, 3); assert DUR == 67.54
# mốc hành động (giây tuyệt đối). Hop = cấp giấy (0,48 s) ngay sau khi lời của nhịp trước hết; pen đã rời tờ trước hop.
X = {
 'H1_0': 7.96, 'H1_1': 8.44, 'H2_0': 14.92, 'H2_1': 15.40, 'H3_0': 21.56, 'H3_1': 22.04, 'H4_0': 29.78, 'H4_1': 30.26,
 'H5_0': 36.16, 'H5_1': 36.64, 'H6_0': 43.34, 'H6_1': 43.82, 'H7_0': 46.92, 'H7_1': 47.40, 'H8_0': 59.54, 'H8_1': 60.02,
 'lift0': 63.00, 'lift1': 63.70,
 # B1: nét viết lại hai con số hook (lần thứ hai)
 'r1_0': 3.62, 'r1_1': 4.95, 'r2_0': 5.12, 'r2_1': 6.30,
 # B2
 'hero_0': 9.60, 'hero_1': 12.20, 'circ_0': 12.30, 'circ_1': 13.30, 'tally_0': 13.40, 'tally_1': 14.80,
 # B3
 'ui_0': 15.55, 'ui_1': 16.00, 'uj_0': 16.05, 'uj_1': 16.55, 'dots3_0': 16.65, 'dots3_1': 18.70, 'form3_0': 18.78, 'form3_1': 19.70,
 'num3_0': 19.78, 'num3_1': 21.05, 'x4_0': 21.12, 'x4_1': 21.50,
 # B4
 'ui4_0': 22.60, 'ui4_1': 23.20, 'j0_0': 23.95, 'j0_1': 24.45, 'jp_0': 24.50, 'jp_1': 25.00, 'dots4_0': 25.10, 'dots4_1': 27.60,
 'num4_0': 27.90, 'num4_1': 29.00, 'x2_0': 29.10, 'x2_1': 29.50,
 # B5 (bút đỏ: đổi bút 29,75–31,55)
 'pc1_0': 29.75, 'circ5_0': 31.60, 'circ5_1': 32.15, 'arrow5_0': 32.25, 'arrow5_1': 32.95, 'dots5_0': 33.05, 'dots5_1': 35.30, 'num5_0': 35.38, 'num5_1': 36.10,
 # B6 (đổi bút lại 36,12–37,50)
 'pc2_0': 36.12, 'ul6_0': 37.55, 'ul6_1': 37.95, 'dots6_0': 38.00, 'dots6_1': 39.85, 'form6_0': 39.95, 'form6_1': 41.25, 'num6_0': 41.30, 'num6_1': 42.30,
 'chip6_0': 42.35, 'chip6_1': 43.30,
 # B7
 'dots7_0': 43.90, 'dots7_1': 45.30, 'tn_0': 45.35, 'tn_1': 45.90, 'num7_0': 45.95, 'num7_1': 46.85,
 # B8
 's1_0': 47.55, 's1_1': 49.90, 's2_0': 50.00, 's2_1': 50.70, 's3_0': 50.75, 's3_1': 52.50, 'axis_0': 52.65, 'axis_1': 54.60,
 'm4_0': 55.00, 'm4_1': 56.45, 'm2_0': 56.55, 'm2_1': 57.90, 'ml_0': 57.98, 'ml_1': 59.40,
 # B9, B10
 'h1_0': 60.20, 'h1_1': 61.90, 'h2_0': 61.95, 'h2_1': 62.95, 'o1_0': 63.95, 'o1_1': 65.20, 'o2_0': 65.25, 'o2_1': 66.40,
 'lamp0': 66.70,
}
K.update({k: round(v, 3) for k, v in X.items()}); K.update({'dur': DUR})
pairs = [(a, a[:-1] + '1') for a in X if a.endswith('_0') and a[:-1] + '1' in X]
for a, b in pairs: assert K[a] < K[b], (a, b)
for q in range(1, 8): assert K[f'H{q}_1'] - K[f'H{q}_0'] > .4 and abs(K[f'H{q}_0'] - K[f'beat{q}_end']) < .2
order = ['r1_0', 'r2_0', 'hero_0', 'circ_0', 'tally_0', 'ui_0', 'uj_0', 'dots3_0', 'form3_0', 'num3_0', 'x4_0', 'ui4_0', 'j0_0', 'jp_0', 'dots4_0', 'num4_0', 'x2_0', 'circ5_0', 'arrow5_0', 'dots5_0',
         'num5_0', 'ul6_0', 'dots6_0', 'form6_0', 'num6_0', 'chip6_0', 'dots7_0', 'tn_0', 'num7_0', 's1_0', 's2_0', 's3_0', 'axis_0', 'm4_0', 'm2_0', 'ml_0', 'h1_0', 'h2_0', 'o1_0', 'o2_0']
for a, b in zip(order, order[1:]):   # một bút: hành động sau bắt đầu sau khi hành động trước kết thúc (trừ r1/r2…)
    ea = a[:-1] + '1'; assert K[ea] <= K[b] + 1e-6 or (a, b) == ('x2_0', 'circ5_0'), (a, b, K[ea], K[b])

CUES = [
 (1, 0, 'Hai', 'Hai đoạn code, mỗi đoạn|hai vòng lặp lồng nhau.'), (1, 10, 'Với', 'Với n bằng 1000, đoạn A|chạy 1.000.000 lần,'), (1, 20, 'đoạn', 'đoạn B chỉ chạy 1.000 lần.|Vì sao khác nhau đến vậy?'),
 (2, 0, 'Cả', 'Cả hai là code ví dụ mình|viết, đã chạy thật.'), (2, 11, 'Một', 'Một phép toán là một lần|chạy dòng ops cộng một.'), (2, 22, 'Mình', 'Mình đếm số lần,|không đo giây.'),
 (3, 0, 'Đoạn', 'Đoạn A: vòng ngoài n lần,'), (3, 6, 'mỗi', 'mỗi lần vòng trong lại n lần.'), (3, 13, 'nhân', 'Nhân lại ra n bình phương.|Gấp đôi n thì số lần gấp 4.'),
 (4, 0, 'Đoạn', 'Đoạn B cũng có vòng ngoài|chạy n lần.'), (4, 9, 'nhưng', 'Nhưng j chỉ tăng, không|bao giờ quay về 0,'), (4, 18, 'nên', 'nên vòng trong tiếp tục|từ chỗ đang dừng.'), (4, 27, 'Tính', 'Tính tổng, vòng trong|chỉ chạy n lần.'),
 (5, 0, 'Điều', 'Điều quyết định là j|không bị đặt lại.'), (5, 8, 'đặt', 'Đặt j bằng 0 ngay trong|vòng ngoài thì j quay về'), (5, 18, 'đầu', 'đầu mỗi vòng, và đoạn này|lại là n bình phương.'),
 (6, 0, 'Giờ', 'Giờ vòng trong chạy i lần|ở vòng thứ i,'), (6, 9, 'tức', 'tức là dài dần. Tổng là|n nhân n trừ 1 chia 2.'), (6, 20, 'bỏ', 'Bỏ hằng số một nửa,|vẫn là n bình phương.'),
 (7, 0, 'Vòng', 'Vòng trong chạy cố định 3|lần thì tổng 3n, vẫn là O(n).'),
 (8, 0, 'Cách', 'Cách làm: viết số lần vòng|trong chạy ở từng vòng ngoài,'), (8, 12, 'cộng', 'cộng lại, bỏ hằng số|và số hạng nhỏ.'), (8, 21, 'kiểm', 'Kiểm nhanh: đếm bằng code|rồi gấp đôi n.'),
 (8, 30, 'gần', 'Gần gấp 4 gợi ý|n bình phương,'), (8, 36, 'gần', 'gần gấp 2 gợi ý n. Đó là|mẹo, không phải chứng minh.'),
 (9, 0, 'Tóm', 'Tóm lại: đừng đếm số vòng lặp.|Hãy cộng số lần chạy.'),
]
GLUE = ['1.000.000', '1.000', 'n bình phương', 'O(n)', 'n trừ 1 chia 2', 'gấp 4']
cues = []
for n, (beat, idx, w, text) in enumerate(CUES):
    got = WORDS[beat]['words'][idx]['w'].strip(',.?!').lower(); assert got == w.lower() or w in ('Hai',), f'cue {n}: nhịp {beat} từ {idx} là {got!r}, mong {w!r}'
    t0 = round(max(WORDS[beat]['words'][idx]['t0'], BEAT[beat]['start']), 3)
    if idx == 0: t0 = round(BEAT[beat]['start'] if beat > 1 else 0.0, 3)
    cues.append({'t0': t0, 't1': None, 'text': unicodedata.normalize('NFC', text), 'beat': beat, 'burn': True})
for q, c in enumerate(cues):
    nb = c['beat']; last = q + 1 == len(cues) or cues[q + 1]['beat'] != nb
    c['t1'] = round(BEAT[nb]['start'] + BEAT[nb]['duration'], 3) if last else round(cues[q + 1]['t0'] - 0.04, 3)
cues[0]['t0'] = 0.0
for c in cues:
    flat = c['text'].replace('|', ' ')
    for gph in GLUE:
        if gph in flat: assert gph in c['text'], ('ngắt dòng giữa cụm cố định', gph, c['text'])
        c['text'] = c['text'].replace(gph, gph.replace(' ', NB))
    c['text'] = c['text'].replace('|', '\n')
def norm(s):
    s = unicodedata.normalize('NFC', ' '.join(s.replace(NB, ' ').replace('\n', ' ').split())).lower()
    return ' '.join(''.join(ch for ch in s if ch not in '.,;:!?').split())
for b in VO['beats']:
    if b.get('kind') == 'outro': continue
    got = norm(' '.join(c['text'] for c in cues if c['beat'] == b['beat'])); want = norm(b['text'])
    assert got == want, ('phụ đề khác lời đọc', b['beat'], got, want)
for k_, c in enumerate(cues):
    L = c['text'].split('\n'); assert len(L) <= 2 and all(len(l.replace(NB, ' ')) <= MAX for l in L), c
    assert c['t1'] - c['t0'] >= HARD_MIN - 1e-6, ('cụm quá ngắn', c, c['t1'] - c['t0'])
    assert k_ == 0 or c['t0'] >= cues[k_ - 1]['t1'] - 1e-6, ('chồng', c)
cues.append({'t0': OUT['start'], 't1': round(OUT['start'] + OUT['duration'] + .6, 3), 'text': 'Follow kênh và ấn thích\nđể không bỏ lỡ video mới!', 'beat': 10, 'burn': False})
json.dump({'dur': DUR, 'K': K, 'cues': cues, 'outro': OUT['text']}, open(os.path.join(V, 'timeline.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(f"timeline.json: dur {DUR}s, {len(K)} mốc, {len(cues)} cụm (ngắn nhất {min(c['t1'] - c['t0'] for c in cues if c['burn']):.2f}s)")
