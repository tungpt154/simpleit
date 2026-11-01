#!/usr/bin/env python3
"""Do do lech dong ho may nay so voi vai may chu NTP, theo cong thuc RFC 5905 §8.

Gui goi tin NTPv4 che do client (mode 3), ghi 4 moc thoi gian:
  T1 = luc may nay gui (dong ho may nay)
  T2 = luc may chu nhan (dong ho may chu, lay tu goi tra loi)
  T3 = luc may chu gui lai (dong ho may chu)
  T4 = luc may nay nhan (dong ho may nay)
Roi tinh (RFC 5905 §8):
  offset theta = 1/2 * [(T2 - T1) + (T3 - T4)]
  delay  delta = (T4 - T1) - (T3 - T2)
RFC 5905 dung delta/2 (cong dispersion) lam mot thanh phan cua sai so toi da
(synchronization distance lambda = delta/2 + epsilon). Script in ra delta/2 de
thay "chi biet lech trong mot khoang", khong phai mot con so chinh xac.

Chi dung thu vien chuan. Chay: python3 -I ntp_offset.py [server ...]
Khong chinh dong ho may (chi doc).
"""
import socket
import struct
import sys
import time
from datetime import datetime, timezone

NTP_EPOCH_DELTA = 2208988800  # giay tu 1900-01-01 toi 1970-01-01 (RFC 5905 §6)
DEFAULT_SERVERS = ["time.apple.com", "time.google.com", "pool.ntp.org"]
ROUNDS = 5


def to_ntp(ts: float) -> bytes:
    sec = int(ts) + NTP_EPOCH_DELTA
    frac = int((ts - int(ts)) * 2**32) & 0xFFFFFFFF
    return struct.pack("!II", sec, frac)


def from_ntp(b: bytes) -> float:
    sec, frac = struct.unpack("!II", b)
    return sec - NTP_EPOCH_DELTA + frac / 2**32


def query(server: str, timeout: float = 3.0):
    # LI=0, VN=4, Mode=3 (client) -> 0b00_100_011 = 0x23
    pkt = bytearray(48)
    pkt[0] = 0x23
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as s:
        s.settimeout(timeout)
        t1 = time.time()
        pkt[40:48] = to_ntp(t1)  # transmit timestamp
        s.sendto(bytes(pkt), (server, 123))
        data, addr = s.recvfrom(512)
        t4 = time.time()
    if len(data) < 48:
        raise ValueError("goi tra loi qua ngan")
    stratum = data[1]
    origin = data[24:32]
    if origin != bytes(pkt[40:48]):
        raise ValueError("origin timestamp khong khop (goi tin la/cu)")
    t2 = from_ntp(data[32:40])  # receive timestamp cua may chu
    t3 = from_ntp(data[40:48])  # transmit timestamp cua may chu
    theta = 0.5 * ((t2 - t1) + (t3 - t4))
    delta = (t4 - t1) - (t3 - t2)
    return stratum, theta, delta


def main(argv):
    servers = argv[1:] or DEFAULT_SERVERS
    print("run_utc:", datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"))
    print("python:", sys.version.split()[0])
    print("offset = dong ho may chu - dong ho may nay (duong: may nay cham hon)")
    for srv in servers:
        print(f"\n== {srv}")
        for i in range(ROUNDS):
            try:
                stratum, theta, delta = query(srv)
                print(f"  lan {i+1}: stratum={stratum:2d}  offset={theta*1000:+8.2f} ms"
                      f"  delay={delta*1000:7.2f} ms  delay/2={delta*500:6.2f} ms")
            except Exception as e:  # noqa: BLE001 - demo
                print(f"  lan {i+1}: loi: {e}")
            time.sleep(1.0)


if __name__ == "__main__":
    main(sys.argv)
