#!/usr/bin/env bash
# Chạy một script Python trong môi trường TTS: scripts/tts/tts.sh scripts/tts/render.py <đối số>
set -euo pipefail
D="${ANTHON_TTS_HOME:-$HOME/.local/share/anthon-tts}"
export HF_HOME="$D/hf" HF_HUB_OFFLINE=1 TOKENIZERS_PARALLELISM=false
exec "$D/venv/bin/python" "$@"
