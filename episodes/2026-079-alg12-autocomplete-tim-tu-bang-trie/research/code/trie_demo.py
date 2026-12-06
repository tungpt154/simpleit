"""ALG-12 research demo: Trie for prefix autocomplete (ASCII only, Python 3).
All words are made-up example data (assumption), not from any real product."""
import bisect
import random
import string
import sys


class Node:
    def __init__(self):
        self.children = {}   # one edge per character
        self.is_word = False


class Trie:
    def __init__(self):
        self.root = Node()
        self.node_count = 1  # root

    def insert(self, word):
        node = self.root
        for ch in word:
            if ch not in node.children:
                node.children[ch] = Node()
                self.node_count += 1
            node = node.children[ch]
        node.is_word = True

    def find_prefix_node(self, prefix):
        """Walk len(prefix) edges. Returns (node or None, steps)."""
        node = self.root
        steps = 0
        for ch in prefix:
            if ch not in node.children:
                return None, steps
            node = node.children[ch]
            steps += 1
        return node, steps

    def autocomplete(self, prefix):
        node, _ = self.find_prefix_node(prefix)
        out = []
        if node is None:
            return out

        def collect(n, acc):
            if n.is_word:
                out.append(acc)
            for ch in sorted(n.children):
                collect(n.children[ch], acc + ch)

        collect(node, prefix)
        return out


def autocomplete_scan(words, prefix):
    return [w for w in words if w.startswith(prefix)]


def autocomplete_bisect(sorted_words, prefix):
    i = bisect.bisect_left(sorted_words, prefix)
    out = []
    while i < len(sorted_words) and sorted_words[i].startswith(prefix):
        out.append(sorted_words[i])
        i += 1
    return out


WORDS = ["car", "card", "care", "cart", "cat", "do", "dog", "done"]

if __name__ == "__main__":
    print("python", sys.version.split()[0])
    t = Trie()
    for w in WORDS:
        t.insert(w)

    total_chars = sum(len(w) for w in WORDS)
    print("words:", len(WORDS), "total chars:", total_chars,
          "trie nodes (incl root):", t.node_count)
    assert total_chars == 27 and t.node_count == 13  # fixed example

    res = t.autocomplete("car")
    print("autocomplete('car') ->", res)
    assert res == ["car", "card", "care", "cart"]
    assert t.autocomplete("ca") == ["car", "card", "care", "cart", "cat"]
    assert t.autocomplete("do") == ["do", "dog", "done"]
    assert t.autocomplete("x") == []
    assert t.autocomplete("") == sorted(WORDS)

    # steps to reach the prefix node = len(prefix), independent of word count
    for p in ["c", "ca", "car", "care"]:
        node, steps = t.find_prefix_node(p)
        print("prefix", repr(p), "-> steps:", steps)
        assert steps == len(p) and node is not None
    node, steps = t.find_prefix_node("cx")
    print("prefix 'cx' (miss) -> steps before stop:", steps)
    assert node is None and steps == 1

    # nuance: prefix 'ca' is not a word itself, but has completions
    node, _ = t.find_prefix_node("ca")
    assert node is not None and not node.is_word
    # nuance: 'car' is a word AND a prefix of other words
    node, _ = t.find_prefix_node("car")
    assert node.is_word and len(node.children) > 0

    # all three methods agree on random data (made-up random words)
    rnd = random.Random(12)
    big = sorted({"".join(rnd.choice("abc") for _ in range(rnd.randint(1, 8)))
                  for _ in range(2000)})
    bt = Trie()
    for w in big:
        bt.insert(w)
    for p in ["a", "ab", "abc", "ca", "cab", "bbb", "cccc", "zzz", ""]:
        a = bt.autocomplete(p)
        assert a == autocomplete_scan(big, p) == autocomplete_bisect(big, p), p
    print("random check: trie == linear scan == bisect for 9 prefixes;",
          "words:", len(big), "nodes:", bt.node_count,
          "chars:", sum(len(w) for w in big))

    # memory trade-off: shared prefixes vs not (node counts, deterministic)
    shared = ["pre" + c for c in string.ascii_lowercase]   # 26 words, share 'pre'
    st = Trie()
    for w in shared:
        st.insert(w)
    print("shared-prefix set: words", len(shared), "chars", sum(map(len, shared)),
          "nodes", st.node_count)
    assert st.node_count == 1 + 3 + 26  # 30 < 1 + 104 chars
    rnd2 = random.Random(7)
    uniq = sorted({"".join(rnd2.choice(string.ascii_lowercase) for _ in range(10))
                   for _ in range(1000)})
    ut = Trie()
    for w in uniq:
        ut.insert(w)
    print("random 10-letter words: words", len(uniq), "chars", sum(map(len, uniq)),
          "nodes", ut.node_count)
    # almost no sharing: nodes close to total chars, and each node is a Python
    # object with its own dict (heavier than a plain string).
    assert ut.node_count > 0.8 * sum(map(len, uniq))

    # Python object overhead (measured, this machine only)
    n = Node()
    print("sys.getsizeof(empty Node.children dict) =", sys.getsizeof(n.children),
          "bytes; getsizeof('car') =", sys.getsizeof("car"), "bytes")
    print("ALL ASSERTS PASSED")
