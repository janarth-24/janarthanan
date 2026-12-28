# Portfolio RAG Backend (FastAPI)

Lightweight Retrieval-Augmented Generation (RAG) microservice for Janarthanan P's portfolio.

## Features
- **TF-IDF + Cosine Similarity Retriever** over verified portfolio, resume, and GitHub project chunks (`knowledge_base.json`).
- **Optional Gemini 2.5 Flash Synthesis**: Set `GEMINI_API_KEY` to enable natural-language LLM responses; without it, the service automatically returns grounded extractive answers (`tfidf-rag` mode).
- **CORS Ready** for `http://localhost:3000` and `https://janarthanan-seven.vercel.app`.

## Run Locally
```bash
cd rag-backend
pip install -r requirements.txt
uvicorn main:app --host 0.0.0.0 --port 8001 --reload
```

Set `NEXT_PUBLIC_RAG_API_URL=http://127.0.0.1:8001/api/rag/query` in the Next.js root `.env.local` (or in Vercel environment variables once deployed to Render/Railway).
