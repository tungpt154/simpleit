"""Tạo lời đọc (VO) tiếng Việt cho một tập: đọc cột VO của script.vi.md, áp từ điển phát âm, tổng hợp từng nhịp.

  scripts/tts/tts.sh scripts/tts/render.py episodes/2026-001-ds01-tin-nhan-qua-truong-lang [--voice "Thanh Bình"] [--gap 0.3]

Kết quả trong <tập>/assets/audio/vo.vi/:
  beat_NN.wav   từng nhịp (48 kHz)
  vo.vi.wav     ghép các nhịp, cách nhau --gap giây (wav không commit — xem .gitignore)
  vo.vi.mp3     bản nghe thử
  vo.json       từng nhịp: chữ gốc, chữ đưa cho TTS, độ dài, mốc bắt đầu — dùng cho phụ đề và storyboard
"""
import argparse, json, subprocess, sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import numpy as np
import soundfile as sf
import lib

ap = argparse.ArgumentParser()
ap.add_argument("episode", type=Path)
ap.add_argument("--voice", default=lib.VOICE)
ap.add_argument("--gap", type=float, default=0.3, help="giây im lặng giữa các nhịp")
args = ap.parse_args()

script = args.episode / "script.vi.md"
beats = lib.read_vo_beats(script)
pairs = lib.load_lexicon()
out = args.episode / "assets" / "audio" / "vo.vi"
out.mkdir(parents=True, exist_ok=True)

items, chunks, t = [], [], 0.0
sr = None
for b in beats:
    if not b["vo"]:
        continue
    text = lib.apply_lexicon(b["vo"], pairs)
    wav, sr = lib.synth(text, args.voice)
    dur = len(wav) / sr
    sf.write(out / f"beat_{b['beat']:02d}.wav", wav, sr)
    items.append({"beat": b["beat"], "planned": b["time"], "text": b["vo"], "tts_text": text,
                  "start": round(t, 2), "duration": round(dur, 2)})
    chunks += [wav, np.zeros(int(args.gap * sr), dtype="float32")]
    t += dur + args.gap
    print(f"beat {b['beat']:>2}  {dur:5.1f}s  (kế hoạch {b['time']})", flush=True)

full = np.concatenate(chunks)[: -int(args.gap * sr)]
sf.write(out / "vo.vi.wav", full, sr)
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", str(out / "vo.vi.wav"), "-b:a", "128k", str(out / "vo.vi.mp3")], check=True)
(out / "vo.json").write_text(json.dumps({"voice": args.voice, "gap": args.gap, "total": round(len(full) / sr, 2), "beats": items},
                                        ensure_ascii=False, indent=2), encoding="utf-8")
print(f"\nTổng {len(full) / sr:.1f}s → {out}")
