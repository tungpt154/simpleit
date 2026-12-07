"""Demo cục bộ: URL -> tách phần -> getaddrinfo -> connect (TCP) -> gửi HTTP/1.1 tối thiểu -> đọc status line.
Server do chính script này dựng trên 127.0.0.1 (cổng tự chọn) nên kết quả ổn định, không đụng mạng ngoài.
Không có TLS ở đây (http, không phải https). Chạy: python3 url_to_response.py
"""
import socket
import threading
from urllib.parse import urlsplit


def serve(listener):
    conn, _ = listener.accept()
    with conn:
        conn.recv(4096)  # đọc request (bỏ qua nội dung)
        body = b"<html><body>Xin chao</body></html>"
        head = (b"HTTP/1.1 200 OK\r\nContent-Type: text/html\r\n"
                b"Content-Length: " + str(len(body)).encode() + b"\r\nConnection: close\r\n\r\n")
        conn.sendall(head + body)


listener = socket.socket()
listener.bind(("127.0.0.1", 0))
listener.listen(1)
port = listener.getsockname()[1]
threading.Thread(target=serve, args=(listener,), daemon=True).start()

url = f"http://localhost:{port}/index.html"
parts = urlsplit(url)                      # 1. tách URL
print("scheme:", parts.scheme, "| host:", parts.hostname, "| path:", parts.path)

infos = socket.getaddrinfo(parts.hostname, parts.port, socket.AF_INET, socket.SOCK_STREAM)  # 2. tên -> địa chỉ
addr = infos[0][4]
print("getaddrinfo ->", addr[0])

with socket.create_connection(addr) as s:  # 3. TCP connect (bắt tay ba bước do hệ điều hành làm)
    print("connected")
    s.sendall(f"GET {parts.path} HTTP/1.1\r\nHost: {parts.hostname}:{parts.port}\r\nConnection: close\r\n\r\n".encode())  # 4. request
    data = b""
    while chunk := s.recv(4096):
        data += chunk

print("status line:", data.split(b"\r\n", 1)[0].decode())
print("body:", data.split(b"\r\n\r\n", 1)[1].decode())
