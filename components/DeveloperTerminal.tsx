"use client";

import { useEffect, useState } from "react";

const TERMINAL_LINES = [
  { cmd: "whoami", out: "Janarthanan" },
  { cmd: "role", out: "Software Developer" },
  { cmd: "interests", out: "Full Stack | Python | AI" },
  { cmd: "status", out: "Building something meaningful..." },
] as const;

export default function DeveloperTerminal() {
  const [visibleSteps, setVisibleSteps] = useState(1);
  const [expanded, setExpanded] = useState(true);
  const [runKey, setRunKey] = useState(0);

  useEffect(() => {
    setVisibleSteps(1);
    const timers: ReturnType<typeof setTimeout>[] = [];
    TERMINAL_LINES.forEach((_, idx) => {
      if (idx === 0) return;
      timers.push(
        setTimeout(() => {
          setVisibleSteps(idx + 1);
        }, idx * 650)
      );
    });
    return () => timers.forEach(clearTimeout);
  }, [runKey]);

  return (
    <div className="rounded-2xl p-[1px] bg-gradient-to-br from-cyan-400/40 via-blue-500/20 to-violet-500/40 shadow-[0_0_30px_rgba(34,211,238,0.12)]">
      <div className="rounded-2xl bg-[#070b18]/95 backdrop-blur-md overflow-hidden">
        {/* Terminal Top Bar */}
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 bg-[#04060d]/80">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
            <span className="ml-2 font-mono text-[11px] text-slate-400">janarthanan@dev:~</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setExpanded(true);
                setRunKey((k) => k + 1);
              }}
              className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 hover:bg-cyan-500/20 transition-colors cursor-pointer"
            >
              ↻ Replay
            </button>
            <button
              type="button"
              onClick={() => setExpanded((e) => !e)}
              className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              {expanded ? "Minimize" : "Open"}
            </button>
          </div>
        </div>

        {expanded && (
          <div className="p-4 sm:p-5 font-mono text-xs sm:text-sm space-y-2.5 min-h-[168px]">
            {TERMINAL_LINES.slice(0, visibleSteps).map((line, idx) => (
              <div key={`${runKey}-${line.cmd}`} className="space-y-0.5">
                <div className="flex items-center gap-2 text-cyan-300">
                  <span className="text-violet-400">$</span>
                  <span>{line.cmd}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-200 pl-4">
                  <span className="text-slate-500">&gt;</span>
                  <span>{line.out}</span>
                  {idx === visibleSteps - 1 && (
                    <span className="inline-block w-2 h-4 bg-cyan-400 animate-pulse ml-0.5" aria-hidden />
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
