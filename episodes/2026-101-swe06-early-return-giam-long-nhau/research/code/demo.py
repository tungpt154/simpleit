"""Check a fictional registration state without changing it."""


def nested(opened, seats):
    if opened:
        if seats > 0:
            return "OK"
        return "FULL"
    return "CLOSED"


def guarded(opened, seats):
    if not opened:
        return "CLOSED"
    if seats <= 0:
        return "FULL"
    return "OK"
