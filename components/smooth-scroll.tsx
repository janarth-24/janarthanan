"use client";

import type { ReactNode } from "react";

// Native browser scrolling (Lenis smooth-scroll hijacking disabled for instant wheel/touch response).
export default function SmoothScroll({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
