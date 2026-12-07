"""A small, fictional order report for Python 3."""


def before(rows):
    names = []
    for n, _ in rows:
        names.append(n.strip())
    t = sum(q for _, q in rows)
    suffix = f" | Tổng: {t}"
    joined = ', '.join(names)
    return joined + suffix


def clean_names(orders):
    return [name.strip() for name, _ in orders]


def count_items(orders):
    return sum(qty for _, qty in orders)


def format_report(names, total):
    joined = ', '.join(names)
    return f"{joined} | Tổng: {total}"


def after(orders):
    names = clean_names(orders)
    total = count_items(orders)
    return format_report(
        names, total
    )
