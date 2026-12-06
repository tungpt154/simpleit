# research/code - ALG-18 Bloom filter
- `bloom_demo.py`: Bloom filter (m bits, k salted SHA-256 hashes), tiny demo (m=16,k=3), measured vs textbook false-positive rate for 4/8/10/16 bits per item (n=1000, 100000 queries), assert no false negatives, assert naive bit-clearing "delete" breaks it. All data HYPOTHETICAL. Deterministic (no randomness).
- `output.txt`: real output. Env: Python 3.9.6, macOS arm64, 2026-12-06, `python3 -I`.
- Use SHA-256 (hashlib) not built-in `hash()` (str hash is randomized per process; general knowledge, not sourced here).
- Theory column = (1 - e^(-kn/m))^k from Broder & Mitzenmacher (S1); k = round(ln2 * m/n).
