"""Thư viện TTS dùng chung: đọc lời đọc (VO) từ script, áp từ điển phát âm, tổng hợp giọng, nhận dạng giọng nói.

Chạy qua scripts/tts/tts.sh (môi trường có vieneu + faster-whisper).
"""
from __future__ import annotations

import csv
import difflib
import re
import unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SERIES = ROOT / "series" / "dinh-sinh"
LEXICON = SERIES / "pronunciation.tsv"
VOICE = "Thanh Bình"  # giọng đã chốt cho series; xem series/dinh-sinh/voice.md


# ── Lời đọc ────────────────────────────────────────────────────────────────
def read_vo_beats(script_path: Path) -> list[dict]:
    """Trả về [{'beat': int, 'time': '0–3s', 'vo': 'văn bản đã bỏ markdown'}] từ bảng kịch bản."""
    beats = []
    for line in script_path.read_text(encoding="utf-8").splitlines():
        m = re.match(r"^\| (\d+) \|", line)
        if not m:
            continue
        cols = [c.strip() for c in line.strip().strip("|").split("|")]
        vo = cols[2]
        vo = vo.replace("*(tiếng mõ)*", "").replace("**", "").replace("*", "")
        vo = re.sub(r"\s+", " ", vo).strip()
        vo = re.sub(r"\s*\(\d+\)$", "", vo)  # số đếm âm tiết "(23)" ở cuối nhịp là ghi chú của người viết, không phải lời đọc
        beats.append({"beat": int(m.group(1)), "time": cols[1], "vo": vo})
    return beats


# ── Từ điển phát âm ───────────────────────────────────────────────────────
def load_lexicon(path: Path = LEXICON, keep_same: bool = False) -> list[tuple[str, str]]:
    """Đọc pronunciation.tsv → [(term, tts_text)], xếp cụm dài trước. Bỏ các dòng tts trống hoặc bằng term."""
    pairs = []
    if not path.exists():
        return pairs
    with path.open(encoding="utf-8") as f:
        rows = csv.DictReader((l for l in f if not l.startswith("#")), delimiter="\t")
        for r in rows:
            term, tts = (r.get("term") or "").strip(), (r.get("tts") or "").strip()
            if term and tts and (keep_same or tts != term):
                pairs.append((term, tts))
    pairs.sort(key=lambda p: -len(p[0]))
    return pairs


def apply_lexicon(text: str, pairs: list[tuple[str, str]]) -> str:
    """Thay thuật ngữ bằng cách viết dành cho TTS. Khớp không phân biệt hoa thường, theo ranh giới từ, cụm dài trước."""
    placeholders: dict[str, str] = {}
    for i, (term, tts) in enumerate(pairs):
        key = f"\u0001Q{i}Q\u0002"  # chữ bao quanh số: khoá không còn khớp luật số thuần (lỗi cũ: "DevOps"→khoá 12→"mười hai")
        pat = re.compile(r"(?<![\w\-])" + re.escape(term).replace(r"\ ", r"[\s\-]") + r"(?![\w\-])", re.IGNORECASE)
        if pat.search(text):
            text = pat.sub(key, text)
            placeholders[key] = tts
    for key, tts in placeholders.items():
        text = text.replace(key, tts)
    return text


# ── Tổng hợp giọng ────────────────────────────────────────────────────────
_tts = None


def get_tts():
    global _tts
    if _tts is None:
        from vieneu import Vieneu

        _tts = Vieneu()
    return _tts


def synth(text: str, voice: str = VOICE, seed: int | None = None):
    """Trả về (mảng float32, sample_rate).

    Mô hình lấy mẫu ngẫu nhiên (np.random) nên hai lần đọc cùng câu cho kết quả khác nhau. Mặc định cố định hạt giống theo
    nội dung văn bản: cùng văn bản → cùng âm thanh, nên sửa một chỗ không làm các chỗ khác đổi. Truyền `seed` để thử cách đọc khác.
    """
    import zlib
    import numpy as np

    np.random.seed((zlib.crc32(text.encode("utf-8")) + (seed or 0)) & 0xFFFFFFFF)
    tts = get_tts()
    return tts.infer(text=text, voice=voice), tts.sample_rate


# ── Nhận dạng giọng nói (kiểm tra phát âm sơ bộ) ─────────────────────────
_asr = None


def get_asr():
    global _asr
    if _asr is None:
        import os

        os.environ["HF_HUB_OFFLINE"] = "0"  # lần đầu tải mô hình Whisper
        from faster_whisper import WhisperModel

        _asr = WhisperModel("medium", device="cpu", compute_type="int8")
    return _asr


def transcribe(wav, sr: int) -> str:
    import numpy as np
    import subprocess

    # hạ về 16 kHz mono bằng ffmpeg qua pipe (tránh lỗi PyAV)
    raw = np.asarray(wav, dtype="float32").tobytes()
    p = subprocess.run(
        ["ffmpeg", "-loglevel", "error", "-f", "f32le", "-ar", str(sr), "-ac", "1", "-i", "-",
         "-f", "f32le", "-ar", "16000", "-ac", "1", "-"],
        input=raw, capture_output=True, check=True,
    )
    a = np.frombuffer(p.stdout, dtype="float32")
    segs, _ = get_asr().transcribe(a, language="vi", beam_size=5)
    return " ".join(s.text.strip() for s in segs)


def transcribe_many(clips: list, gap: float = 1.2, group: int = 5) -> list[str]:
    """Nhận dạng nhiều đoạn ngắn cùng lúc (Whisper luôn xử lý cửa sổ 30 giây nên chạy từng đoạn rất chậm).

    clips: [(wav, sr)]. Ghép mỗi `group` đoạn, cách nhau `gap` giây im lặng; gán từ nhận dạng về đoạn theo mốc thời gian.
    """
    import numpy as np
    import subprocess

    def to16k(wav, sr):
        p = subprocess.run(
            ["ffmpeg", "-loglevel", "error", "-f", "f32le", "-ar", str(sr), "-ac", "1", "-i", "-",
             "-f", "f32le", "-ar", "16000", "-ac", "1", "-"],
            input=np.asarray(wav, dtype="float32").tobytes(), capture_output=True, check=True)
        return np.frombuffer(p.stdout, dtype="float32")

    results = [""] * len(clips)
    for g0 in range(0, len(clips), group):
        idx = list(range(g0, min(g0 + group, len(clips))))
        pieces, spans, t = [], [], 0.0
        for i in idx:
            a = to16k(*clips[i])
            spans.append((t, t + len(a) / 16000))
            pieces += [a, np.zeros(int(gap * 16000), dtype="float32")]
            t += len(a) / 16000 + gap
        segs, _ = get_asr().transcribe(np.concatenate(pieces), language="vi", beam_size=5, word_timestamps=True)
        words = [w for sg in segs for w in sg.words]
        for k, i in enumerate(idx):
            lo = spans[k][0] - gap / 2
            hi = spans[k][1] + gap / 2
            results[i] = " ".join(w.word.strip() for w in words if lo <= (w.start + w.end) / 2 < hi)
    return results


def norm(s: str) -> str:
    """Hạ chữ thường, bỏ dấu, chỉ giữ a-z0-9 và khoảng trắng đơn."""
    s = unicodedata.normalize("NFKD", s.lower().replace("đ", "d"))
    s = "".join(c for c in s if not unicodedata.combining(c))
    return " ".join(re.sub(r"[^a-z0-9 ]+", " ", s).split())


def heard(term: str, transcript: str, threshold: float = 0.85) -> bool:
    """Thuật ngữ có xuất hiện (gần đúng) trong bản chép không? So sánh không dấu, bỏ khoảng trắng/gạch nối."""
    t = norm(term).replace(" ", "")
    words = norm(transcript).split()
    n = len(norm(term).split())
    for k in range(max(1, n - 1), n + 2):
        for i in range(len(words) - k + 1):
            cand = "".join(words[i : i + k])
            if difflib.SequenceMatcher(None, t, cand).ratio() >= threshold:
                return True
    return False


def _canon_word(w: str) -> str:
    """Chuẩn hoá một từ để so khớp chữ-chữ: NFC, chữ thường, bỏ dấu câu, thống nhất vị trí dấu thanh kiểu cũ/mới (huỷ = hủy)."""
    w = unicodedata.normalize("NFC", w.lower())
    w = re.sub(r"[^\w]", "", w)
    for old, new in (("oà", "òa"), ("oá", "óa"), ("oả", "ỏa"), ("oã", "õa"), ("oạ", "ọa"),
                     ("oè", "òe"), ("oé", "óe"), ("oẻ", "ỏe"), ("oẽ", "õe"), ("oẹ", "ọe"),
                     ("uỳ", "ùy"), ("uý", "úy"), ("uỷ", "ủy"), ("uỹ", "ũy"), ("uỵ", "ụy")):
        w = w.replace(old, new)
    return w


def word_diffs(expected: str, heard_text: str) -> list[tuple[str, str]]:
    """Các chỗ khác nhau (từ mong đợi, từ nghe ra) giữa hai chuỗi, so khớp CHÍNH XÁC theo từ có dấu.
    Bỏ qua chỗ khác chỉ do chữ số/cách đọc số (ASR chép số khác văn bản) và gạch nối."""
    a = [x for x in (_canon_word(w) for w in expected.replace("-", " ").split()) if x]
    b = [x for x in (_canon_word(w) for w in heard_text.replace("-", " ").split()) if x]
    out = []
    for tag, i1, i2, j1, j2 in difflib.SequenceMatcher(None, a, b, autojunk=False).get_opcodes():
        if tag == "equal":
            continue
        ea, hb = " ".join(a[i1:i2]), " ".join(b[j1:j2])
        if any(c.isdigit() for c in ea + hb):
            continue
        out.append((ea, hb))
    return out
