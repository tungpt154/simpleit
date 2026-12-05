"""asr_check.py — Whisper (medium, vi) trên âm thanh của bản export cuối; in lời nghe được theo từng đoạn. Chạy: scripts/tts/tts.sh episodes/<id>/video/tools/asr_check.py"""
import os, subprocess, sys, numpy as np
os.environ['HF_HUB_OFFLINE'] = '1'
from faster_whisper import WhisperModel
EP = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
mp4 = [f for f in os.listdir(os.path.join(EP, 'exports')) if f.endswith('.vi.mp4')][0]
p = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', os.path.join(EP, 'exports', mp4), '-f', 'f32le', '-ar', '16000', '-ac', '1', '-'], capture_output=True, check=True)
a = np.frombuffer(p.stdout, dtype='float32')
segs, _ = WhisperModel('medium', device='cpu', compute_type='int8').transcribe(a, language='vi', beam_size=5, condition_on_previous_text=False)
for s in segs: print(f'{s.start:6.1f}-{s.end:6.1f}  {s.text.strip()}')
