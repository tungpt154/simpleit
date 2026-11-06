"""Original pentatonic đàn tranh score, paper foley, one engineering mõ cue."""
from pathlib import Path
import json,sys,os
import numpy as np
import soundfile as sf
LIB=Path(os.environ.get('LIB','/Users/tungpt/lemo-opuscar'))
sys.path.insert(0,str(LIB))
from core.audio import sampler as S
from core.audio.sfx import add,SR
HERE=Path(__file__).resolve().parent
EP=HERE.parent
OUT=Path(os.environ.get('OUT',EP/'exports/_build'));OUT.mkdir(parents=True,exist_ok=True)
data=json.loads((HERE/'content.json').read_text())
voice,sr=sf.read(EP/'assets/audio/vo.vi/vo.vi.wav')
assert sr==SR
n=int(np.ceil(data['total']*SR))
mix=np.zeros((n,2),np.float32)
music=np.zeros_like(mix)
S.seed(39)
notes=['D4','F4','A4','C5','G4','A4','D5','C5']
for i,t in enumerate(np.arange(.6,data['total']-1,1.95)):
    x=S.note('dan_tranh',notes[i%len(notes)],.9,vel=.36)
    add(music,x,float(t),gain=.05,pan=(-.18 if i%2 else .18))
# Actual silence in accompaniment before the turn and before the closing thought.
for idx in [6,12]:
    t=data['beats'][idx]['start'];a=max(0,int((t-.5)*SR));z=min(n,int((t+.22)*SR));music[a:z]=0
env=np.ones(n,np.float32)*.58
for b in data['beats']:
    a=int(b['start']*SR);z=min(n,int((b['start']+b['duration'])*SR));env[a:z]=.32
mix+=music*env[:,None]
# Very quiet procedural wind bed; the same two rests apply to all accompaniment.
rng_bed=np.random.default_rng(390)
wind=np.convolve(rng_bed.normal(0,1,n),np.ones(160)/160,'same').astype(np.float32)*.0015
for idx in [6,12]:
    t=data['beats'][idx]['start'];wind[max(0,int((t-.5)*SR)):min(n,int((t+.22)*SR))]=0
mix+=wind[:,None]
rng=np.random.default_rng(39)
for b in data['beats']:
    if b['beat']==7:
        add(mix,S.hit('log_drum','hi',.45),b['start'],gain=.12)
    else:
        # Procedural paper rustle; not a borrowed recording.
        t=np.arange(int(.14*SR))/SR
        noise=rng.normal(0,1,len(t));noise=np.convolve(noise,[.25,-.5,.25],'same')
        add(mix,(noise*np.sin(np.pi*t/.14)**2).astype(np.float32),max(0,b['start']-.06),gain=.008)
# Wood clicks and soft footfalls on the long road.
for idx in [4,5]:
    b=data['beats'][idx];t=np.arange(int(.13*SR))/SR
    click=np.exp(-40*t)*(np.sin(2*np.pi*860*t)+.25*rng.normal(0,1,len(t)))
    add(mix,click.astype(np.float32),b['start']+b['duration']*.65,gain=.025)
for idx in [2]:
    b=data['beats'][idx];t=np.arange(int(.35*SR))/SR
    water=np.convolve(rng.normal(0,1,len(t)),np.ones(24)/24,'same')*np.sin(np.pi*t/.35)**2
    add(mix,water.astype(np.float32),b['start']+.3,gain=.015)
add(mix,voice,0,gain=.8)
sf.write(OUT/'mix.wav',mix,SR)
(OUT/'audio-design.json').write_text(json.dumps({'sample_rate':SR,'duration':data['total'],'score':'original D minor pentatonic, VCSL dan_tranh CC0','mo_at':data['beats'][6]['start'],'near_silences':[data['beats'][i]['start'] for i in [6,12]],'speech_gain':.8,'music_gain':'.05 × .32 during narration'},indent=2))
print(OUT/'mix.wav')
