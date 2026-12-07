ids = [7, 3, 9, 3, 5, 7]

# x in list: moi lan tra la mot vong quet ngam
seen_list = []
dups = []
for x in ids:
    if x in seen_list:
        print("trung:", x)
        dups.append(x)
    seen_list.append(x)

assert dups == [3, 7]
