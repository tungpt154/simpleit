ids = [7, 3, 9, 3, 5, 7]

# cach 1: so sanh moi cap
pairs = 0
for i in range(len(ids)):
    for j in range(i + 1, len(ids)):
        pairs += 1
        if ids[i] == ids[j]:
            print("trung:", ids[i])

# cach 2: dung set
seen = set()
for x in ids:
    if x in seen:
        print("trung:", x)
    seen.add(x)

print("so cap:", pairs, "| so lan tra set:", len(ids))
