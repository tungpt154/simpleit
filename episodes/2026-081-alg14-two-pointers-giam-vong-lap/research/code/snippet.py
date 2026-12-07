def two_sum(a, target):
    i, j = 0, len(a) - 1
    while i < j:
        s = a[i] + a[j]
        if s == target:
            return i, j
        if s < target:
            i += 1
        else:
            j -= 1
    return None

a = [1, 3, 4, 6, 8, 11, 15]
print(two_sum(a, 10))
assert two_sum(a, 10) == (2, 3)
assert two_sum(a, 100) is None
