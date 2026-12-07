# Demo: requests.get không timeout vs timeout=(3, 5)

Môi trường (đo trên máy này, 2026-11-28): Python 3.9.6, requests 2.32.5, urllib3 2.6.3, macOS arm64.
`requests` chưa cài sẵn -> cài vào venv cục bộ: `python3 -m venv .venv && .venv/bin/pip install requests` (`.venv/` không commit).

Chạy: `.venv/bin/python -W ignore demo.py` (mất ~30 s). Output: `output.txt`.

- `silent_server.py`: server socket 127.0.0.1 chấp nhận kết nối, không gửi gì (hoặc `drip=True`: nhỏ giọt 1 byte/2 s).
- `child_no_timeout.py`: `requests.get(url)` không timeout, chạy trong subprocess; `demo.py` kill sau 8 s.
- Demo 4 chứng minh `timeout` không phải giới hạn tổng.
- Chưa demo ConnectTimeout (kết nối cục bộ luôn thành công); chỉ trích dẫn từ docs.
- Số giây là phép đo trên máy này; thời gian ~5 s bắt nguồn từ read timeout đặt là 5.
