"""Thread chia se bien toan cuc; process con thi khong (bo nho rieng)."""
import multiprocessing as mp
import threading

counter = {"value": 0}


def bump():
    counter["value"] += 1


if __name__ == "__main__":
    t = threading.Thread(target=bump)
    t.start(); t.join()
    print("sau thread :", counter["value"])   # 1: cung bo nho

    p = mp.get_context("fork" if "fork" in mp.get_all_start_methods() else "spawn").Process(target=bump)
    p.start(); p.join()
    print("sau process:", counter["value"])   # van 1: process con sua ban sao rieng
