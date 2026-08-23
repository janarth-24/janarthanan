"use client";

import { useEffect, useState } from "react";

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [stage, setStage] = useState<"writing" | "fading" | "hidden">("writing");

  useEffect(() => {
    // Fast writing animation, then start fading
    const t1 = setTimeout(() => {
      setStage("fading");
    }, 800);

    // Fade out quickly, then hide completely
    const t2 = setTimeout(() => {
      setStage("hidden");
      onComplete();
    }, 1200);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Empty dependency array to prevent reset on parent re-renders

  if (stage === "hidden") return null;

  return (
    <div
      className={`fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-black transition-opacity duration-400 ease-in-out ${
        stage === "fading" ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="relative">
        <h1 
          className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl text-ice-100"
          style={{ 
            fontFamily: "var(--font-dancing-script), cursive",
            textShadow: "0 0 40px rgba(166, 197, 228, 0.3)",
            animation: "wipe-text 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards",
            clipPath: "inset(0 100% 0 0)"
          }}
        >
          Janarthanan P
        </h1>
      </div>
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes wipe-text {
          0% { clip-path: inset(0 100% 0 0); }
          100% { clip-path: inset(0 0 0 0); }
        }
      `}} />
    </div>
  );
}
