"""Đọc từng thuật ngữ trong pronunciation.tsv bằng giọng đã chốt, nhận dạng lại, báo cáo thuật ngữ nghe sai.

  scripts/tts/tts.sh scripts/tts/terms_test.py [--only a,b] [--wavdir DIR]
Kết quả: series/dinh-sinh/voice-test/terms_report.tsv (PASS = nhận dạng giọng nói nghe ra đúng thuật ngữ — kiểm tra sơ bộ, không thay thế việc nghe).
"""
import argparse, csv, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
import lib, soundfile as sf

CARRIER = "Thuật ngữ này gọi là {}."

ap = argparse.ArgumentParser()
ap.add_argument("--only", default="")
ap.add_argument("--wavdir", default="")
args = ap.parse_args()

rows = list(csv.DictReader((l for l in lib.LEXICON.open(encoding="utf-8") if not l.startswith("#")), delimiter="\t"))
only = {x.strip().lower() for x in args.only.split(",") if x.strip()}
rows = [r for r in rows if not only or r["term"].lower() in only]

clips = []
for n, r in enumerate(rows, 1):
    tts = r["tts"] or r["term"]
    wav, sr = lib.synth(CARRIER.format(tts))
    clips.append((wav, sr))
    if args.wavdir:
        Path(args.wavdir).mkdir(parents=True, exist_ok=True)
        sf.write(Path(args.wavdir) / f"{n:03d}_{r['term'].replace(' ', '_').replace('/', '_')}.wav", wav, sr)
print(f"đã đọc {len(clips)} thuật ngữ, đang nhận dạng…", flush=True)

heard = lib.transcribe_many(clips)
out = []
for r, text in zip(rows, heard):
    term, tts = r["term"], (r["tts"] or r["term"])
    ok = lib.heard(term, text) or (tts != term and lib.heard(tts, text))
    out.append((term, r["tts"], "PASS" if ok else "FAIL", text))
    print(f"{'PASS' if ok else 'FAIL'}\t{term}\t{text}")

rep = lib.SERIES / "voice-test" / "terms_report.tsv"
with rep.open("w", encoding="utf-8", newline="") as f:
    w = csv.writer(f, delimiter="\t"); w.writerow(["term", "tts", "result", "asr_heard"]); w.writerows(out)
p_ = sum(1 for o in out if o[2] == "PASS")
print(f"\n{p_}/{len(out)} PASS → {rep}")
