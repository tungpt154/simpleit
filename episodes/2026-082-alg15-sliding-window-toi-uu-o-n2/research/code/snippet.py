def naive(a, k):
    best = sum(a[:k])
    for i in range(1, len(a) - k + 1):
        best = max(best, sum(a[i:i + k]))
    return best

def sliding(a, k):
    s = sum(a[:k])
    best = s
    for i in range(k, len(a)):
        s += a[i] - a[i - k]
        best = max(best, s)
    return best

a = [(i * 37) % 101 - 50 for i in range(10000)]
assert naive(a, 5000) == sliding(a, 5000)
print(naive(a, 5000), sliding(a, 5000))
