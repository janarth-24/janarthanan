import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from rag_engine import PortfolioRAG

app = FastAPI(
    title="Janarthanan Portfolio RAG API",
    version="1.0.0",
    description="FastAPI RAG microservice grounded on Janarthanan P's portfolio, resume, and GitHub projects.",
)

allowed_origins = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "https://janarthanan-seven.vercel.app",
]
extra_origin = os.getenv("FRONTEND_ORIGIN")
if extra_origin:
    allowed_origins.append(extra_origin)

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["*"],
)

rag = PortfolioRAG()


class QueryRequest(BaseModel):
    query: str = Field(..., min_length=1, max_length=500)


@app.get("/health")
def health() -> dict[str, object]:
    return {"status": "ok", "chunks": len(rag.chunks)}


@app.post("/api/rag/query")
def query_portfolio(payload: QueryRequest) -> dict[str, object]:
    return rag.answer(payload.query.strip())
