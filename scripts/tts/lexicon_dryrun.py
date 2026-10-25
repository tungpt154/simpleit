"""Xem từ điển phát âm sẽ thay những gì trong lời đọc của các tập (không tạo âm thanh).
  scripts/tts/tts.sh scripts/tts/lexicon_dryrun.py [episodes/2026-0NN-*]
"""
import sys, glob
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
import lib
pairs = lib.load_lexicon()
dirs = sys.argv[1:] or sorted(glob.glob(str(lib.ROOT / "episodes" / "2026-0*")))
for d in dirs:
    for b in lib.read_vo_beats(Path(d) / "script.vi.md"):
        t = lib.apply_lexicon(b["vo"], pairs)
        if t != b["vo"]:
            print(f"{Path(d).name[:8]} nhịp {b['beat']}:\n   {b['vo']}\n → {t}")
