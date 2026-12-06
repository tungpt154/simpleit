import heapq

def top_k(nums, k):
    heap = []
    for x in nums:
        if len(heap) < k:
            heapq.heappush(heap, x)
        elif x > heap[0]:
            heapq.heapreplace(heap, x)
    return sorted(heap, reverse=True)

scores = [52, 91, 17, 88, 64, 95, 30, 77]
print(top_k(scores, 3))
assert top_k(scores, 3) == sorted(scores, reverse=True)[:3]
