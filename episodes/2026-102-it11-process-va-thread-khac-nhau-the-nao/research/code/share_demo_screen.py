"""Ban rut gon de hien tren man hinh (dong <= 36 ky tu). Hanh vi giong share_demo.py: onscreen_code.py chay ca hai va so output."""
import multiprocessing as mp
from threading import Thread
counter = {"value": 0}
def bump():
    counter["value"] += 1
if __name__ == "__main__":
    t = Thread(target=bump)
    t.start(); t.join()
    print("sau thread :",
          counter["value"])
    ms = mp.get_all_start_methods()
    ctx = mp.get_context(
        "fork" if "fork" in ms
        else "spawn")
    p = ctx.Process(target=bump)
    p.start(); p.join()
    print("sau process:",
          counter["value"])
