"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { useEffect } from "react";
import { setScrollProgress } from "@/lib/scroll-store";
import { initGSAPLenis, resetGSAPLenis } from "@/lib/gsap-lenis";

/**
 * LenisBridge
 *
 * Inner component that lives inside the ReactLenis context so it can
 * access the Lenis instance via useLenis. Responsibility:
 *  1. Write scroll progress (0–1) to the shared scroll-store on every frame
 *  2. Initialise the GSAP ScrollTrigger ↔ Lenis bridge once
 */
function LenisBridge() {
  // useLenis callback fires on every Lenis scroll tick
  const lenis = useLenis(({ scroll, limit }) => {
    const progress = limit > 0 ? scroll / limit : 0;
    setScrollProgress(progress);
  });

  useEffect(() => {
    if (!lenis) return;
    initGSAPLenis(lenis);
    return () => resetGSAPLenis();
  }, [lenis]);

  return null;
}

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis root options={{ lerp: 0.08, smoothWheel: true }}>
      <LenisBridge />
      {children}
    </ReactLenis>
  );
}
