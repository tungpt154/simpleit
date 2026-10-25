"""Thử nhiều cách viết cho thuật ngữ đọc sai, chọn cách nhận dạng giọng nói nghe ra đúng ở nhiều hạt giống nhất.

  scripts/tts/tts.sh scripts/tts/try_variants.py variants.json [--seeds 2]
variants.json: {"thuật ngữ": ["cách viết 1", "cách viết 2", ...]}  (cách viết đầu nên là bản gốc)
Ghi kết quả ra variants.json.result (JSON) và in bảng. PASS = bản chép nghe ra đúng THUẬT NGỮ TIẾNG ANH (không phải chữ đã viết lại).
"""
import argparse, json, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
import lib

CARRIER = "Thuật ngữ này gọi là {}."
ap = argparse.ArgumentParser()
ap.add_argument("file", type=Path)
ap.add_argument("--seeds", type=int, default=2)
args = ap.parse_args()

variants = json.loads(args.file.read_text(encoding="utf-8"))
jobs = [(term, v, sd) for term, vs in variants.items() for v in vs for sd in range(args.seeds)]
clips = [lib.synth(CARRIER.format(v), seed=sd) for _, v, sd in jobs]
print(f"đã đọc {len(clips)} đoạn, đang nhận dạng…", flush=True)
texts = lib.transcribe_many(clips)

score = {}
for (term, v, sd), t in zip(jobs, texts):
    ok = lib.heard(term, t)
    rec = score.setdefault(term, {}).setdefault(v, {"pass": 0, "heard": []})
    rec["pass"] += int(ok)
    rec["heard"].append(t)

for term, vs in score.items():
    print(f"\n== {term}")
    for v, r in sorted(vs.items(), key=lambda kv: -kv[1]["pass"]):
        print(f"  {r['pass']}/{args.seeds}  {v!r:40}  → {' | '.join(h.replace('Thuật ngữ này gọi là','').strip() for h in r['heard'])}")
Path(str(args.file) + ".result").write_text(json.dumps(score, ensure_ascii=False, indent=1), encoding="utf-8")
