/**
 * gsap-lenis.ts
 *
 * Bridge between Lenis smooth scroll and GSAP ScrollTrigger.
 *
 * Why this is needed:
 * - Lenis intercepts native scroll events and smooths them.
 * - GSAP ScrollTrigger uses native scroll by default.
 * - Without this bridge, ScrollTrigger fires at the wrong (un-smoothed) position.
 *
 * NOTE: We do NOT add lenis.raf to gsap.ticker here.
 * ReactLenis manages its own RAF loop internally — a second RAF injection
 * would cause double-execution. We only need to update ScrollTrigger
 * on each Lenis scroll event.
 *
 * Usage: Call initGSAPLenis(lenisInstance) once inside a useEffect.
 */

import type Lenis from "lenis";

let _initialized = false;

export async function initGSAPLenis(lenis: Lenis): Promise<void> {
  if (_initialized) return;
  _initialized = true;

  // Dynamic import keeps GSAP out of the SSR bundle
  const { gsap } = await import("gsap");
  const { ScrollTrigger } = await import("gsap/ScrollTrigger");

  gsap.registerPlugin(ScrollTrigger);

  // Prevent GSAP ticker lag compensation from fighting Lenis
  gsap.ticker.lagSmoothing(0);

  // Drive ScrollTrigger updates from Lenis scroll events, not native scroll
  lenis.on("scroll", () => ScrollTrigger.update());
}

/**
 * Reset the bridge (safe for HMR / dev hot-reloads).
 */
export function resetGSAPLenis(): void {
  _initialized = false;
}

