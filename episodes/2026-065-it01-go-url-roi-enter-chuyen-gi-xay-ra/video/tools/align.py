"""Word-level alignment of the real voice-over (faster-whisper, medium, word_timestamps).
Run:  scripts/tts/tts.sh episodes/<id>/video/tools/align.py
Input : assets/audio/vo.vi/beat_XX.wav + vo.json (beat start offsets)
Output: video/words.json  [{beat, start(abs s), end, words:[{w,t0,t1}]}]  (absolute seconds on the final timeline)
Each beat file is transcribed alone (vi) so beat offsets from vo.json stay exact; only the in-beat word times come from Whisper."""
import json, os, sys, subprocess, numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); EP = os.path.dirname(HERE)   # = .../video
VO = os.path.join(os.path.dirname(EP), 'assets', 'audio', 'vo.vi')
os.environ['HF_HUB_OFFLINE'] = '1'
from faster_whisper import WhisperModel
m = WhisperModel('medium', device='cpu', compute_type='int8')
J = json.load(open(os.path.join(VO, 'vo.json')))
out = []
selected = {int(n) for n in sys.argv[1:]}  # optional beat IDs; reuse/shift all other word anchors
previous = {b['beat']:b for b in json.load(open(os.path.join(EP,'words.json')))} if selected else {}
for b in J['beats']:
    if selected and b['beat'] not in selected:
        old = previous[b['beat']]
        delta = b['start'] - old['start']
        out.append({**old, 'start':b['start'], 'end':round(b['start']+b['duration'],3),
                    'words':[{**w,'t0':round(w['t0']+delta,3),'t1':round(w['t1']+delta,3)} for w in old['words']]})
        continue
    f = os.path.join(VO, f"beat_{b['beat']:02d}.wav")
    p = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', f, '-f', 'f32le', '-ar', '16000', '-ac', '1', '-'], capture_output=True, check=True)
    a = np.frombuffer(p.stdout, dtype='float32')
    a = np.concatenate([np.zeros(8000, 'float32'), a, np.zeros(8000, 'float32')])   # 0.5 s pad each side (Whisper is shaky at the very edges)
    segs, _ = m.transcribe(a, language='vi', beam_size=5, word_timestamps=True, condition_on_previous_text=False, initial_prompt=b['text'])
    ws = [{'w': w.word.strip(), 't0': round(b['start'] + w.start - .5, 3), 't1': round(b['start'] + w.end - .5, 3)} for s in segs for w in s.words]
    out.append({'beat': b['beat'], 'start': b['start'], 'end': round(b['start'] + b['duration'], 3), 'text': b['text'], 'heard': ' '.join(w['w'] for w in ws), 'words': ws})
    print(b['beat'], out[-1]['heard'], flush=True)
json.dump(out, open(os.path.join(EP, 'words.json'), 'w'), ensure_ascii=False, indent=1)
