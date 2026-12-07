"""Chạy trong subprocess: requests.get KHÔNG timeout tới server im lặng. Cha sẽ kill."""
import sys, requests
requests.get(f"http://127.0.0.1:{sys.argv[1]}/")
print("xong")  # không bao giờ tới đây
