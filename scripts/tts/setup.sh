#!/usr/bin/env bash
# Cài môi trường TTS cục bộ (VieNeu v3 Turbo + faster-whisper để kiểm tra phát âm) vào ~/.local/share/anthon-tts.
# Chạy một lần. Cần: uv. Tải mô hình ~540 MB.
set -euo pipefail
D="${ANTHON_TTS_HOME:-$HOME/.local/share/anthon-tts}"
mkdir -p "$D"
[ -d "$D/venv" ] || uv venv --python 3.12 "$D/venv"
# shellcheck disable=SC1091
source "$D/venv/bin/activate"
uv pip install vieneu faster-whisper soundfile numpy

# ONNX Runtime từ chối đọc mô hình qua symlink của cache Hugging Face mặc định
# ("External data path escapes model directory"), nên dùng HF_HOME riêng, không có symlink.
if [ ! -d "$D/hf/hub" ]; then
  export HF_HOME="$D/hf-download"
  python - <<'PY'
from huggingface_hub import snapshot_download
snapshot_download("pnnbao-ump/VieNeu-TTS-v3-Turbo")
snapshot_download("OpenMOSS-Team/MOSS-Audio-Tokenizer-Nano-ONNX")
PY
  mkdir -p "$D/hf"
  cp -RL "$HF_HOME/hub" "$D/hf/hub"
  rm -rf "$D/hf-download"
fi
echo "OK. Dùng: scripts/tts/tts.sh <lệnh>"
