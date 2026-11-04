from pathlib import Path
import sys,json,subprocess
sys.path.insert(0,str(Path(__file__).resolve().parents[5]/'scripts/tts'))
import lib
import soundfile as sf
OUT=Path(__file__).resolve().parent
variants=['pagination','pe-gi-nây-shần','pe gi nây sần']
rows=[]
for i,term in enumerate(variants,1):
 text='Danh sách quá dài thì chia trang, kèm mốc để hỏi trang sau: '+term+'.'
 wav,sr=lib.synth(text)
 path=OUT/f'pagination-{i}.wav'
 sf.write(path,wav,sr)
 subprocess.run(['ffmpeg','-loglevel','error','-y','-i',str(path),'-b:a','128k',str(path.with_suffix('.mp3'))],check=True)
 rows.append({'option':i,'tts':term,'text':text,'duration':round(len(wav)/sr,3),'file':path.with_suffix('.mp3').name})
 print(i,term,rows[-1]['duration'],flush=True)
(OUT/'variants.json').write_text(json.dumps(rows,ensure_ascii=False,indent=2)+'\n')
