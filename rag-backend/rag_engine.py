import json
import math
import os
import re
from collections import Counter
from pathlib import Path
from typing import Any

TOKEN_RE = re.compile(r"[a-z0-9]+")

SYNONYMS: dict[str, list[str]] = {
    "flutter": ["mobile", "dart", "android", "ios", "attendance", "starvik"],
    "mobile": ["flutter", "expo", "react", "native", "android", "apk"],
    "ai": ["machine", "learning", "deep", "tensorflow", "scikit", "kidney", "tomato", "iccis"],
    "ml": ["machine", "learning", "svm", "xgboost", "random", "forest", "kidney", "tomato"],
    "internship": ["intern", "experience", "starvik", "neuraglobal", "edunet", "ibm"],
    "internships": ["intern", "experience", "starvik", "neuraglobal", "edunet", "ibm"],
    "experience": ["intern", "starvik", "neuraglobal", "edunet"],
    "paper": ["publication", "research", "iccis", "isbn", "kidney"],
    "research": ["publication", "paper", "iccis", "isbn", "kidney"],
    "education": ["degree", "college", "cgpa", "university", "school"],
    "contact": ["email", "phone", "github", "linkedin", "hire"],
}


def tokenize(text: str) -> list[str]:
    return TOKEN_RE.findall(text.lower())


def expand_query(tokens: list[str]) -> list[str]:
    expanded = list(tokens)
    for tok in tokens:
        if tok in SYNONYMS:
            expanded.extend(SYNONYMS[tok])
    return expanded


class PortfolioRAG:
    """Weighted TF-IDF + synonym-expanded RAG engine with optional Gemini 2.5 Flash synthesis."""

    def __init__(self, kb_path: Path | None = None) -> None:
        path = kb_path or Path(__file__).parent / "knowledge_base.json"
        with path.open("r", encoding="utf-8") as f:
            self.chunks: list[dict[str, Any]] = json.load(f)

        self.doc_tokens = [
            tokenize(f"{c['title']} {c['category']} {c['content']}")
            for c in self.chunks
        ]
        self.title_tokens = [
            set(tokenize(f"{c['title']} {c['category']}")) for c in self.chunks
        ]
        self.doc_freq: Counter[str] = Counter()
        for tokens in self.doc_tokens:
            self.doc_freq.update(set(tokens))
        self.n_docs = len(self.chunks)

    def retrieve(self, query: str, top_k: int = 3) -> list[dict[str, Any]]:
        raw_tokens = tokenize(query)
        if not raw_tokens:
            return self.chunks[:top_k]

        q_tokens = expand_query(raw_tokens)
        q_counts = Counter(q_tokens)
        raw_set = set(raw_tokens)
        scored: list[tuple[float, dict[str, Any]]] = []

        for chunk, d_tokens, t_tokens in zip(
            self.chunks, self.doc_tokens, self.title_tokens
        ):
            d_counts = Counter(d_tokens)
            score = 0.0
            for term, q_tf in q_counts.items():
                if term in d_counts:
                    idf = math.log((self.n_docs + 1) / (self.doc_freq[term] + 1)) + 1.0
                    weight = 2.0 if term in raw_set else 0.7
                    title_boost = 2.5 if term in t_tokens else 1.0
                    score += (1 + math.log(d_counts[term])) * q_tf * idf * weight * title_boost
            if score > 0:
                norm = math.sqrt(len(d_tokens) or 1)
                scored.append((score / norm, chunk))

        scored.sort(key=lambda x: x[0], reverse=True)
        if not scored:
            return self.chunks[:top_k]
        return [item[1] for item in scored[:top_k]]

    def answer(self, query: str) -> dict[str, Any]:
        retrieved = self.retrieve(query, top_k=3)
        sources = [
            {
                "title": c["title"],
                "category": c["category"],
                "url": c.get("repo") or c.get("url"),
            }
            for c in retrieved
        ]

        api_key = os.getenv("GEMINI_API_KEY")
        if api_key:
            try:
                from google import genai

                client = genai.Client(api_key=api_key)
                context = "\n\n".join(
                    f"[{c['category']}] {c['title']}\n{c['content']}"
                    for c in retrieved
                )
                prompt = (
                    "You are Janarthanan P's portfolio AI assistant. "
                    "Answer the user's question concisely and accurately using ONLY the provided context. "
                    "Do not invent any skills, experience, or links.\n\n"
                    f"Context:\n{context}\n\nQuestion: {query}"
                )
                resp = client.models.generate_content(
                    model="gemini-2.5-flash",
                    contents=prompt,
                )
                if resp.text:
                    return {
                        "answer": resp.text.strip(),
                        "sources": sources,
                        "mode": "gemini-rag",
                    }
            except Exception:
                pass

        summary_lines = [f"**{c['title']}**\n{c['content']}" for c in retrieved]
        return {
            "answer": "Based on Janarthanan's verified portfolio:\n\n"
            + "\n\n".join(summary_lines),
            "sources": sources,
            "mode": "fastapi-rag",
        }
