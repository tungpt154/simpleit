"""finalize.py — chuẩn hoá âm lượng MỘT lần, mã hoá AAC MỘT lần, từ out/mix.wav gốc (không từ AAC đã chuẩn hoá của mux.sh).
Dùng:  python3 tools/finalize.py <mux_tam.mp4> <mix.wav> <ra.mp4>
  - hình: copy từ mux_tam.mp4 (mux.sh đã xử lý màu/fps); âm thanh của mux_tam.mp4 bị bỏ.
  - âm thanh: loudnorm hai lượt (đo rồi áp linear) −14 LUFS, TP mục tiêu LOUDNORM_TP (mặc định −2.5 để sau AAC ≤ −1,5 dBTP), AAC 192k, 48 kHz.
"""
import json, os, re, subprocess, sys
v, wav, out = sys.argv[1:4]
tp = os.environ.get("LOUDNORM_TP", "-2.5")
tgt = f"I=-14:TP={tp}:LRA=11"
err = subprocess.run(["ffmpeg", "-nostats", "-i", wav, "-af", f"loudnorm={tgt}:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
m = json.loads(re.findall(r"\{[^{}]*\}", err)[-1])
af = (f"loudnorm={tgt}:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}"
      f":measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true,aresample=48000")
dur = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", v], capture_output=True, text=True).stdout.strip()
tmp = out + ".tmp.mp4"
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", v, "-i", wav, "-map", "0:v:0", "-map", "1:a:0", "-c:v", "copy",
                "-af", af + ",apad", "-t", dur, "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", tmp], check=True)
os.replace(tmp, out)
print("mix.wav trước:", m["input_i"], "LUFS,", m["input_tp"], "dBTP -> chuẩn hoá một lần, AAC một lần")
