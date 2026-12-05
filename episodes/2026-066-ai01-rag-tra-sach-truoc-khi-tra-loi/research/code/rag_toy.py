# Mô phỏng đơn giản, KHÔNG phải hệ RAG thật: chỉ truy xuất theo từ khoá và ghép prompt.
# Không gọi LLM/API. Tài liệu và câu hỏi là giả định.
import re

DOCS = [
    "Nghi phep: nhan vien duoc nghi 12 ngay phep moi nam.",
    "VPN: bat VPN truoc khi truy cap he thong noi bo.",
    "Mat khau: doi mat khau moi 90 ngay.",
    "Ho tro: gui yeu cau qua cong ticket noi bo.",
]
QUESTION = "Moi nam duoc nghi bao nhieu ngay phep?"

def tokens(text):
    return set(re.findall(r"\w+", text.lower()))

def score(question, doc):
    return len(tokens(question) & tokens(doc))  # dem so tu trung

def retrieve(question, docs, k=1):
    ranked = sorted(docs, key=lambda d: score(question, d), reverse=True)
    return ranked[:k]

def build_prompt(question, passages):
    ctx = "\n".join(f"- {p}" for p in passages)
    return (
        "Chi tra loi dua tren tai lieu sau. Neu khong co, noi khong biet.\n"
        f"Tai lieu:\n{ctx}\n"
        f"Cau hoi: {question}\n"
    )

if __name__ == "__main__":
    for d in DOCS:
        print(score(QUESTION, d), "|", d)
    print("---")
    print(build_prompt(QUESTION, retrieve(QUESTION, DOCS)))
    print("(Buoc cuoi: gui prompt nay cho mo hinh. Toy nay khong goi mo hinh.)")
