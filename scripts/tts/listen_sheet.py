"""Tạo bảng nghe thử: mỗi thuật ngữ vài cách viết, đọc liên tiếp có đánh số, để người nghe chọn bằng tai.

  scripts/tts/tts.sh scripts/tts/listen_sheet.py variants.json --out series/dinh-sinh/voice-test/listen_sheet
Ghi <out>.mp3 và <out>.md (bảng mốc thời gian).
"""
import argparse, json, subprocess, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
import numpy as np, soundfile as sf
import lib

NUM = ["Một", "Hai", "Ba", "Bốn", "Năm"]
CARRIER = "Thuật ngữ này gọi là {}."
ap = argparse.ArgumentParser()
ap.add_argument("file", type=Path)
ap.add_argument("--out", type=Path, required=True)
args = ap.parse_args()

variants = json.loads(args.file.read_text(encoding="utf-8"))
sr, t, parts, rows = None, 0.0, [], []
for term, vs in variants.items():
    cells = []
    for k, v in enumerate(vs):
        wav, sr = lib.synth(f"{NUM[k]}. " + CARRIER.format(v))
        cells.append(f"{k + 1}. `{v}` — {int(t // 60)}:{t % 60:04.1f}")
        parts += [wav, np.zeros(int(0.6 * sr), dtype="float32")]
        t += len(wav) / sr + 0.6
    parts.append(np.zeros(int(1.4 * sr), dtype="float32")); t += 1.4
    rows.append((term, cells))
    print(term, flush=True)
full = np.concatenate(parts)
wavp = args.out.with_suffix(".wav")
sf.write(wavp, full, sr)
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", str(wavp), "-b:a", "96k", str(args.out.with_suffix(".mp3"))], check=True)
wavp.unlink()
md = ["# Bảng nghe thử phát âm", "", f"File: `{args.out.with_suffix('.mp3').name}` ({int(t // 60)}:{t % 60:04.1f}). Mỗi thuật ngữ có vài cách viết, đọc theo thứ tự Một, Hai, Ba…",
      "Ghi lại số cách đọc bạn thấy **đúng nhất** cho từng thuật ngữ (hoặc \"không cái nào\" kèm cách đọc bạn muốn).", "",
      "| Thuật ngữ | Các cách viết (mốc thời gian) | Chọn |", "|---|---|---|"]
md += [f"| **{term}** | {'<br>'.join(cells)} | |" for term, cells in rows]
args.out.with_suffix(".md").write_text("\n".join(md) + "\n", encoding="utf-8")
print(f"\n{len(rows)} thuật ngữ, {t:.0f}s → {args.out}.mp3")
