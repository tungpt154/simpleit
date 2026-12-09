"""Tạo lời đọc (VO) tiếng Việt cho một tập: đọc cột VO của script.vi.md, áp từ điển phát âm, tổng hợp từng nhịp.

  scripts/tts/tts.sh scripts/tts/render.py episodes/2026-001-ds01-tin-nhan-qua-truong-lang [--voice "Thanh Bình"] [--gap 0.3]

Kết quả trong <tập>/assets/audio/vo.vi/:
  beat_NN.wav   từng nhịp (48 kHz)
  vo.vi.wav     ghép các nhịp, cách nhau --gap giây (wav không commit — xem .gitignore)
  vo.vi.mp3     bản nghe thử
  vo.json       từng nhịp: chữ gốc, chữ đưa cho TTS, độ dài, mốc bắt đầu — dùng cho phụ đề và storyboard

Từ tập 5 (ds05) trở đi, sau nhịp cuối có thêm nhịp "outro" (`kind: "outro"`): câu chốt cố định của series trong
series/dinh-sinh/outro.vi.txt, đọc lúc hiện disclaimer_fiction + disclaimer_tts. Cách nhịp cuối --outro-gap giây.
Tắt bằng --no-outro; ép bật bằng --outro.
"""
import argparse, json, re, subprocess, sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import numpy as np
import soundfile as sf
import lib

ap = argparse.ArgumentParser()
ap.add_argument("episode", type=Path)
ap.add_argument("--voice", default=lib.VOICE)
ap.add_argument("--gap", type=float, default=0.3, help="giây im lặng giữa các nhịp")
ap.add_argument("--verify", type=int, default=0, metavar="N",
                help="thử tối đa N hạt giống cho mỗi nhịp, giữ bản mà nhận dạng giọng nói (Whisper) nghe ra khớp chữ nhất (so từ có dấu)")
ap.add_argument("--gap-before", action="append", default=[], metavar="NHỊP=GIÂY",
                help="khoảng lặng RIÊNG trước một nhịp (vd. 14=0.8), thay cho --gap; có thể lặp lại. Mặc định: không dùng")
ap.add_argument("--trim-tail", action="append", default=[], metavar="NHỊP=GIÂY",
                help="cắt wav của một nhịp còn GIÂY giây (bỏ khoảng lặng/tiếng thừa ở đuôi do TTS); có thể lặp lại. Mặc định: không dùng")
ap.add_argument("--verify-beat", action="append", default=[], metavar="NHỊP=N",
                help="thử tới N hạt giống RIÊNG cho một nhịp (thay --verify), ưu tiên bản không còn lệch ở thuật ngữ trong --prefer; có thể lặp lại")
ap.add_argument("--prefer", action="append", default=[], metavar="TỪ",
                help="thuật ngữ cần nghe đúng: bản có lệch chứa TỪ bị xếp sau (chỉ dùng với --verify-beat)")
ap.add_argument("--outro-gap", type=float, default=0.6, help="giây im lặng trước câu outro")
ap.add_argument("--local-wins", action="store_true",
                help="dòng của pronunciation.tsv trong tập thắng từ điển chung kể cả khi tts = term (giữ nguyên chữ). Mặc định tắt: hành vi cũ.")
ap.add_argument("--outro", dest="outro", action="store_true", default=None)
ap.add_argument("--no-outro", dest="outro", action="store_false")
args = ap.parse_args()
OUTRO_FILE = lib.SERIES / "outro.vi.txt"
OUTRO_FROM = 5  # outro áp dụng từ tập ds05
if args.outro is None:
    m = re.search(r"-ds(\d+)-", args.episode.resolve().name)
    args.outro = bool(m) and int(m.group(1)) >= OUTRO_FROM

script = args.episode / "script.vi.md"
beats = lib.read_vo_beats(script)
pairs = lib.load_lexicon()
# Từ điển riêng của tập (tuỳ chọn): <tập>/pronunciation.tsv, cùng định dạng, ghi đè từ điển chung chỉ cho tập này.
_local = lib.load_lexicon(args.episode / "pronunciation.tsv", keep_same=args.local_wins)
if _local:
    _lt = {t.lower() for t, _ in _local}
    pairs = sorted(_local + [p for p in pairs if p[0].lower() not in _lt], key=lambda p: -len(p[0]))
out = args.episode / "assets" / "audio" / "vo.vi"
out.mkdir(parents=True, exist_ok=True)

items, chunks, t = [], [], 0.0
sr = None
trim_tail = {int(k): float(v) for k, v in (x.split("=") for x in args.trim_tail)}
gap_before = {int(k): float(v) for k, v in (x.split("=") for x in args.gap_before)}


verify_beat = {int(k): int(v) for k, v in (x.split("=") for x in args.verify_beat)}


def synth_best(text, n=None):
    """Đọc `text`; với --verify N thì thử tới N hạt giống, giữ bản ít từ nghe sai nhất. Trả (wav, sr, seed, diffs)."""
    n = n or args.verify
    if not n:
        w, r = lib.synth(text, args.voice)
        return w, r, None, None
    best = None
    key = lambda d: (sum(any(p.lower() in str(x[0]).lower() for p in args.prefer) for x in d), len(d))
    for sd in range(n):
        w, r = lib.synth(text, args.voice, seed=sd)
        d = lib.word_diffs(text, lib.transcribe(w, r))
        if best is None or key(d) < key(best[3]):
            best = (w, r, sd, d)
        if key(d) == (0, 0):
            break
    return best

for b in beats:
    if not b["vo"]:
        continue
    text = lib.apply_lexicon(b["vo"], pairs)
    wav, sr, seed, diffs = synth_best(text, verify_beat.get(b["beat"]))
    if b["beat"] in trim_tail:
        wav = wav[: int(trim_tail[b["beat"]] * sr)]
    dur = len(wav) / sr
    if b["beat"] in gap_before and chunks:  # khoảng lặng riêng: kéo dài khoảng lặng đã chèn sau nhịp trước
        chunks[-1] = np.zeros(int(gap_before[b["beat"]] * sr), dtype="float32")
        t += gap_before[b["beat"]] - args.gap
    sf.write(out / f"beat_{b['beat']:02d}.wav", wav, sr)
    items.append({"beat": b["beat"], "planned": b["time"], "text": b["vo"], "tts_text": text,
                  "start": round(t, 2), "duration": round(dur, 2)})
    if seed is not None:
        items[-1].update({"seed": seed, "asr_diffs": diffs})
        print(f"   seed {seed}, còn lệch: {diffs}", flush=True)
    chunks += [wav, np.zeros(int(args.gap * sr), dtype="float32")]
    t += dur + args.gap
    print(f"beat {b['beat']:>2}  {dur:5.1f}s  (kế hoạch {b['time']})", flush=True)

if args.outro:
    otext = OUTRO_FILE.read_text(encoding="utf-8").strip()
    ttext = lib.apply_lexicon(otext, pairs)
    wav, sr, seed, diffs = synth_best(ttext)
    dur = len(wav) / sr
    n = items[-1]["beat"] + 1
    sf.write(out / f"beat_{n:02d}.wav", wav, sr)
    chunks[-1] = np.zeros(int(args.outro_gap * sr), dtype="float32")  # thay khoảng lặng cuối bằng outro-gap
    t = t - args.gap + args.outro_gap
    items.append({"beat": n, "kind": "outro", "planned": "outro", "text": otext, "tts_text": ttext,
                  "start": round(t, 2), "duration": round(dur, 2)})
    if seed is not None:
        items[-1].update({"seed": seed, "asr_diffs": diffs})
    chunks += [wav, np.zeros(int(args.gap * sr), dtype="float32")]
    print(f"outro   {dur:5.1f}s  bắt đầu {t:.2f}s", flush=True)

full = np.concatenate(chunks)[: -int(args.gap * sr)]
sf.write(out / "vo.vi.wav", full, sr)
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", str(out / "vo.vi.wav"), "-b:a", "128k", str(out / "vo.vi.mp3")], check=True)
(out / "vo.json").write_text(json.dumps({"voice": args.voice, "gap": args.gap, "total": round(len(full) / sr, 2), "beats": items},
                                        ensure_ascii=False, indent=2), encoding="utf-8")
print(f"\nTổng {len(full) / sr:.1f}s → {out}")
