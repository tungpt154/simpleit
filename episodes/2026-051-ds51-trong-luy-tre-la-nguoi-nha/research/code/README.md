# research/code — ds51

Tập này **không có code trên màn hình** và không có demo chạy (brief không yêu cầu; nội dung là nguyên tắc kiến trúc).

## Môi trường đọc nguồn (2026-11-01)
- macOS (Darwin 24.5.0), `curl`, `pdftotext` (poppler, Homebrew), `shasum`.
- File tải về để đọc nằm ngoài repo (thư mục tạm), không commit. Mã băm SHA-256 để tái kiểm:

| Nguồn | File | SHA-256 |
|---|---|---|
| S1 NIST SP 800-207 | NIST.SP.800-207.pdf | 0290d6ece24874287316f4bf430fef770aa4ec08a2227c8f2c1e5b2ff975e03d |
| S2 NIST SP 800-207A | NIST.SP.800-207A.pdf | bb1af3bab70d8589e71e9fce4a99d3e714a82dd7b2bc7a931c7458a6ab60bb52 |
| S3 NIST SP 1800-35 | NIST.SP.1800-35.pdf | dee704226479b08975a6fce63dc11241104ee6a45cab18fd844f40b747eb4a93 |
| S5 BeyondCorp (;login: 12/2014) | login_dec14_02_ward.pdf | 4be38dd5d7408d606a018cabf77b3c187ad9eb244e5b89530429320bd374a520 |
| S6 OMB M-22-09 | M-22-09.pdf | 62566e9492063e046d8b27bf16a2a48aaaee0864c6ccaa94f2c6270056a412ed |

Tái tạo: `curl -sSLO <URL trong sources.md>` → `pdftotext <file>.pdf` → `grep` câu trích.
