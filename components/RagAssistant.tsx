"use client";

import { useState } from "react";
import {
  ACHIEVEMENTS,
  EDUCATION,
  EMAIL,
  EXPERIENCES,
  PROJECTS,
  PUBLICATION,
  SKILL_CATEGORIES,
} from "@/lib/portfolio-data";

type Source = {
  title: string;
  category: string;
  url?: string;
};

type Message = {
  role: "user" | "assistant";
  text: string;
  sources?: Source[];
  mode?: string;
};

const QUICK_PROMPTS = [
  "Summarize Janarthanan's internships",
  "Tell me about VaravuSelavu",
  "What Flutter & Mobile apps has he built?",
  "Show his AI/ML projects & research paper",
] as const;

type LocalChunk = {
  title: string;
  category: string;
  url?: string;
  content: string;
};

const LOCAL_CHUNKS: LocalChunk[] = [
  ...PROJECTS.map((p) => ({
    title: p.name.en,
    category: `Project · ${p.category}`,
    url: p.url || p.github,
    content: `${p.name.en} (${p.category}): ${p.desc.en} Stack: ${p.stack.join(", ")}. Features: ${p.features.join("; ")}`,
  })),
  ...EXPERIENCES.map((e) => ({
    title: `${e.role} — ${e.company}`,
    category: "Experience",
    url: e.certificates[0]?.url,
    content: `${e.role} at ${e.company} (${e.period}, ${e.location}). ${e.bullets.join(" ")} Stack: ${e.stack.join(", ")}.`,
  })),
  {
    title: PUBLICATION.title,
    category: "Publication",
    url: "./resume.pdf",
    content: `Published at ${PUBLICATION.venue} (${PUBLICATION.date}). ISBN: ${PUBLICATION.isbn}.`,
  },
  {
    title: "Education & Achievements",
    category: "Background",
    url: "./resume.pdf",
    content: `${EDUCATION.map((ed) => `${ed.degree} at ${ed.institution} (${ed.period}, ${ed.score})`).join(" | ")}. Achievements: ${ACHIEVEMENTS.map((a) => `${a.title}: ${a.detail}`).join(" ")}`,
  },
  {
    title: "Skills & Contact",
    category: "Skills",
    url: `mailto:${EMAIL}`,
    content: `${SKILL_CATEGORIES.map((c) => `${c.title}: ${c.items.join(", ")}`).join(" | ")}. Email: ${EMAIL}.`,
  },
];

function localRagFallback(query: string): { answer: string; sources: Source[]; mode: string } {
  const tokens = query.toLowerCase().match(/[a-z0-9]+/g) ?? [];
  const scored = LOCAL_CHUNKS.map((chunk) => {
    const hay = `${chunk.title} ${chunk.category} ${chunk.content}`.toLowerCase();
    let score = 0;
    for (const tok of tokens) {
      if (hay.includes(tok)) score += 1;
    }
    return { score, chunk };
  }).sort((a, b) => b.score - a.score);

  const top = (scored[0]?.score ? scored.filter((s) => s.score > 0).slice(0, 3) : scored.slice(0, 2)).map(
    (s) => s.chunk
  );

  return {
    answer: top.map((c) => `• ${c.title}\n  ${c.content}`).join("\n\n"),
    sources: top.map((c) => ({ title: c.title, category: c.category, url: c.url })),
    mode: "local-rag",
  };
}

export default function RagAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      text: "Hi! I'm Janarthanan's Portfolio RAG Assistant. Ask me about his projects, internships, skills, or research paper.",
    },
  ]);

  const ask = async (question: string) => {
    const q = question.trim();
    if (!q || loading) return;

    setMessages((prev) => [...prev, { role: "user", text: q }]);
    setInput("");
    setLoading(true);

    const apiUrl =
      process.env.NEXT_PUBLIC_RAG_API_URL || "http://127.0.0.1:8001/api/rag/query";

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);

    try {
      const res = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: q }),
        signal: controller.signal,
      });
      if (!res.ok) throw new Error("RAG API unavailable");
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: data.answer,
          sources: data.sources,
          mode: data.mode,
        },
      ]);
    } catch {
      const fallback = localRagFallback(q);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: fallback.answer,
          sources: fallback.sources,
          mode: fallback.mode,
        },
      ]);
    } finally {
      clearTimeout(timer);
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open && (
        <div className="mb-3 w-[calc(100vw-2.5rem)] sm:w-[390px] rounded-2xl border border-cyan-500/30 bg-[#070b18]/95 backdrop-blur-md shadow-[0_0_40px_rgba(34,211,238,0.18)] overflow-hidden flex flex-col max-h-[520px]">
          {/* Header */}
          <div className="px-4 py-3 border-b border-white/10 bg-[#04060d] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span className="text-xs font-mono font-semibold text-white">
                Janarthanan RAG AI
              </span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close AI assistant"
              className="text-xs text-slate-400 hover:text-white cursor-pointer px-1.5 py-0.5"
            >
              ✕
            </button>
          </div>

          {/* Messages */}
          <div className="p-4 space-y-3 overflow-y-auto flex-1 text-xs sm:text-sm">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`rounded-xl p-3 whitespace-pre-line leading-relaxed ${
                  m.role === "user"
                    ? "ml-8 bg-gradient-to-r from-cyan-600/30 to-violet-600/30 border border-cyan-400/30 text-white"
                    : "mr-4 bg-[#04060d] border border-white/10 text-slate-200"
                }`}
              >
                <p>{m.text}</p>
                {m.sources && m.sources.length > 0 && (
                  <div className="mt-2.5 pt-2 border-t border-white/10 flex flex-wrap gap-1.5">
                    {m.sources.map((s) =>
                      s.url ? (
                        <a
                          key={s.title}
                          href={s.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 hover:bg-cyan-500/20"
                        >
                          {s.title} ↗
                        </a>
                      ) : null
                    )}
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="mr-4 rounded-xl p-3 bg-[#04060d] border border-white/10 text-xs font-mono text-cyan-300">
                Retrieving portfolio context...
              </div>
            )}
          </div>

          {/* Quick Prompts */}
          <div className="px-3 pb-2 flex gap-1.5 overflow-x-auto">
            {QUICK_PROMPTS.map((qp) => (
              <button
                key={qp}
                type="button"
                onClick={() => ask(qp)}
                className="flex-none text-[11px] px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300 hover:border-cyan-400/40 hover:text-cyan-200 transition-colors cursor-pointer"
              >
                {qp}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              ask(input);
            }}
            className="p-3 border-t border-white/10 bg-[#04060d] flex gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about projects, skills, resume..."
              className="flex-1 bg-[#070b18] border border-white/15 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
            />
            <button
              type="submit"
              disabled={loading}
              className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-cyan-500 to-violet-600 text-white disabled:opacity-50 cursor-pointer"
            >
              Ask
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-2 px-4 py-3 rounded-full text-xs sm:text-sm font-semibold bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 text-white shadow-[0_0_25px_rgba(34,211,238,0.4)] hover:brightness-110 transition-all cursor-pointer"
      >
        <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
        {open ? "Close AI" : "Ask Portfolio AI"}
      </button>
    </div>
  );
}
