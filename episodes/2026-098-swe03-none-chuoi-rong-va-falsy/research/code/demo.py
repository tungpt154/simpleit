"""Resolve a greeting setting whose inputs are text or None."""

DEFAULT = "Xin chào"


def old_title(title):
    if not title:
        return DEFAULT
    return title


def new_title(title):
    if title is None:
        return DEFAULT
    return title
