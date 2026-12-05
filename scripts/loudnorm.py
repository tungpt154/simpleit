# Chuẩn hoá âm lượng 2 lượt (EBU R128) cho bản export, giữ nguyên hình: −14 LUFS, true peak ≤ −1.5 dBTP (docs/04).
# Dùng: python3 scripts/loudnorm.py episodes/<id>/exports/<file>.mp4   (chạy sau mỗi lần render)
import json, re, subprocess, sys, os
f = sys.argv[1]
tgt = "I=-14:TP=" + os.environ.get("LOUDNORM_TP", "-1.5") + ":LRA=11"
err = subprocess.run(["ffmpeg", "-nostats", "-i", f, "-af", f"loudnorm={tgt}:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
m = json.loads(re.findall(r"\{[^{}]*\}", err)[-1])
af = (f"loudnorm={tgt}:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}"
      f":measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true,aresample=48000")
tmp = f + ".tmp.mp4"
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", f, "-c:v", "copy", "-af", af, "-c:a", "aac", "-b:a", "192k", tmp], check=True)
os.replace(tmp, f)
print("trước:", m["input_i"], "LUFS,", m["input_tp"], "dBTP")
