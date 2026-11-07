"""Extract final-MP4 review frames: each second plus beat boundaries and key transitions."""
from pathlib import Path
import json,subprocess
EP=Path(__file__).resolve().parents[3]
D=json.loads((EP/'video/src/content.json').read_text())
film=EP/'exports'/f'{EP.name}.vi.vi.mp4'
out=EP/'exports/review-frames';out.mkdir(parents=True,exist_ok=True)
times=set(float(t) for t in range(int(D['total'])))
for b in D['beats']:
 for d in [-.04,.08,.4,(b['end']-b['start'])/2,b['end']-b['start']-.08]:
  times.add(round(max(0,min(D['total']-.1,b['start']+d)),3))
for b in D['beats']:
 if b['beat'] in [3,5,9,10]:
  mid=b['start']+(b['end']-b['start'])*(.6 if b['beat']==10 else .5)
  for i in range(-3,4):times.add(round(mid+i*.2,3))
for t in sorted(times):
 subprocess.run(['ffmpeg','-v','error','-y','-ss',str(t),'-i',str(film),'-frames:v','1','-q:v','2',str(out/f'{t:07.3f}.jpg')],check=True)
(EP/'exports/review-times.json').write_text(json.dumps(sorted(times),indent=2))
print(len(times),'review frames',out)
