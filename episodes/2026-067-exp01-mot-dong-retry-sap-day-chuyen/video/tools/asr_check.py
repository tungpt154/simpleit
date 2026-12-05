"""asr_check.py — Whisper nghe lại bản mix cuối (exports/*.vi.mp4) và so với lời đọc kỳ vọng (vo.json tts_text). In ra WER sơ bộ + bản nghe được.
Chạy: scripts/tts/tts.sh episodes/<id>/video/tools/asr_check.py"""
import glob, json, os, re, subprocess, sys, unicodedata
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); EP = os.path.dirname(os.path.dirname(HERE))
os.environ['HF_HUB_OFFLINE'] = '1'
from faster_whisper import WhisperModel
f = glob.glob(os.path.join(EP, 'exports', '*.vi.mp4'))[0]
a = np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', f, '-f', 'f32le', '-ar', '16000', '-ac', '1', '-'], capture_output=True, check=True).stdout, dtype='float32')
segs, _ = WhisperModel('medium', device='cpu', compute_type='int8').transcribe(a, language='vi', beam_size=5, condition_on_previous_text=False)
heard = ' '.join(s.text.strip() for s in segs)
VO = json.load(open(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.json')))
norm = lambda s: re.sub(r'[^\w\s]', ' ', unicodedata.normalize('NFC', s).lower()).split()
ref = norm(' '.join(b.get('tts_text') or b['text'] for b in VO['beats'])); hyp = norm(heard)
d = list(range(len(hyp) + 1))
for i, r in enumerate(ref, 1):
    p, d[0] = d[0], i
    for j, h in enumerate(hyp, 1): p, d[j] = d[j], min(d[j] + 1, d[j - 1] + 1, p + (r != h))
print('HEARD:', heard); print(f'WER sơ bộ so với tts_text: {d[-1] / len(ref):.1%} ({d[-1]}/{len(ref)} từ)')
