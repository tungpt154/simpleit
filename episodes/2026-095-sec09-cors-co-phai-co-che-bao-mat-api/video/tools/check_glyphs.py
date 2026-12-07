"""Mọi ký tự trong chuỗi trên hình có glyph trong font (Inter Tight cho chữ, JetBrains Mono cho code)? Dùng out/strings.json do build tạo từ window.STR/ONSCREEN."""
import json, sys
from fontTools.ttLib import TTFont
H = __file__.rsplit('/tools/', 1)[0]
S = json.load(open(H + '/out/strings.json'))
it = set(TTFont(H + '/fonts/InterTight.ttf').getBestCmap()); jb = set(TTFont(H + '/fonts/JetBrainsMono.ttf').getBestCmap())
def chars(o):
    if isinstance(o, str): return set(o)
    if isinstance(o, dict): return set().union(*[chars(v) for v in o.values()]) if o else set()
    if isinstance(o, list): return set().union(*[chars(v) for v in o]) if o else set()
    return set()
sans = chars(S['STR']) - {'\n'}; mono = chars(S['ONSCREEN']['cmd_curl']) | chars(S['ONSCREEN']['code_a']) | chars(S['ONSCREEN']['code_b']) | chars(S['ONSCREEN']['res_body']) | chars(S['STR']['hdr1']) | chars(S['STR']['hdr2']) | chars(S['STR']['chip_origin']) | chars(S['STR']['org_a']) | chars(S['STR']['org_b'])
print('thiếu ở Inter Tight (chỉ tính chữ sans):', sorted(c for c in sans if ord(c) not in it and c != ' ')); print('thiếu ở JetBrains Mono:', sorted(c for c in mono if ord(c) not in jb and c != ' '))
