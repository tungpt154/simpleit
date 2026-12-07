import heapq

def dijkstra(graph, src):
    dist = {src: 0}
    pq = [(0, src)]
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]:
            continue
        for v, w in graph[u]:
            if d + w < dist.get(v, 1e9):
                dist[v] = d + w
                heapq.heappush(pq, (d + w, v))
    return dist

g = {"A": [("B", 4), ("C", 1)], "B": [("A", 4), ("C", 2), ("D", 1)],
     "C": [("A", 1), ("B", 2), ("D", 5)], "D": [("B", 1), ("C", 5), ("E", 3)],
     "E": [("D", 3)]}
dist = dijkstra(g, "A")
print(dist)
assert dist == {"A": 0, "C": 1, "B": 3, "D": 4, "E": 7}
