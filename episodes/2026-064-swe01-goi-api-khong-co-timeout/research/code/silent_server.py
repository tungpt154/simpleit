"""Server cục bộ: chấp nhận kết nối TCP nhưng KHÔNG BAO GIỜ trả lời."""
import socket, threading

def start(drip=False):
    """Trả về (port, stop). drip=True: gửi header rồi nhỏ giọt 1 byte/2 giây."""
    srv = socket.socket(); srv.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
    srv.bind(("127.0.0.1", 0)); srv.listen(16)
    conns, alive = [], [True]
    def handle(c):
        if not drip:
            return  # giữ kết nối mở, không bao giờ gửi gì
        import time
        c.recv(4096)
        c.sendall(b"HTTP/1.1 200 OK\r\nContent-Length: 5\r\nConnection: close\r\n\r\n")
        for _ in range(5):
            time.sleep(2); c.sendall(b"x")
        c.close()
    def loop():
        while alive[0]:
            try: c, _ = srv.accept()
            except OSError: break
            conns.append(c); threading.Thread(target=handle, args=(c,), daemon=True).start()
    threading.Thread(target=loop, daemon=True).start()
    def stop():
        alive[0] = False; srv.close()
        for c in conns:
            try: c.close()
            except OSError: pass
    return srv.getsockname()[1], stop
