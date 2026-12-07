"""Kiểm cách đọc tiếng Anh của thuật ngữ: đọc từng biến thể bằng giọng Hải Đăng rồi nhận dạng bằng Whisper CHẾ ĐỘ TIẾNG ANH.

  scripts/tts/tts.sh scripts/tts/en_check.py "CSRF=CSRF|C S R F" "salt=salt|ssalt" ...
Mỗi đối số: <thuật ngữ>=<biến thể 1>|<biến thể 2>|... Kết quả: dòng PASS/FAIL cho từng biến thể (PASS = Whisper-en nghe ra đúng thuật ngữ),
ghi vào <wavdir>/ nếu có --wavdir. ASR chỉ là kiểm sơ bộ, KHÔNG thay việc nghe. Chọn biến thể PASS cho cột tts của pronunciation.tsv.
"""
import argparse, re, subprocess, sys
from pathlib import Path
import numpy as np
sys.path.insert(0, str(Path(__file__).parent))
import lib

ap = argparse.ArgumentParser()
ap.add_argument("items", nargs="+")
ap.add_argument("--wavdir", default="")
ap.add_argument("--carrier", default="Chúng ta nói về {}, trong bảo mật.")
a = ap.parse_args()


def to16(w, sr):
    p = subprocess.run(["ffmpeg", "-loglevel", "error", "-f", "f32le", "-ar", str(sr), "-ac", "1", "-i", "-", "-f", "f32le", "-ar", "16000", "-ac", "1", "-"],
                       input=np.asarray(w, dtype="float32").tobytes(), capture_output=True, check=True)
    return np.frombuffer(p.stdout, dtype="float32")


def norm(s):
    return re.sub(r"[^a-z0-9]", "", s.lower())


asr = lib.get_asr()
for it in a.items:
    term, _, vs = it.partition("=")
    for v in (vs or term).split("|"):
        w, sr = lib.synth(a.carrier.format(v), voice="Hải Đăng")
        if a.wavdir:
            import soundfile as sf
            Path(a.wavdir).mkdir(parents=True, exist_ok=True)
            sf.write(Path(a.wavdir) / f"{norm(term)}__{norm(v)}.wav", w, sr)
        segs, _ = asr.transcribe(to16(w, sr), language="en", beam_size=5, initial_prompt="Software security terms.")
        heard = " ".join(s.text.strip() for s in segs)
        ok = norm(term) in norm(heard)
        print(f"{'PASS' if ok else 'FAIL'}\t{term}\t{v}\t{heard}", flush=True)
