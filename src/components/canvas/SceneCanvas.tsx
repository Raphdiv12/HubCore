"use client";

import { useEffect, useState, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { ParticleField } from "./ParticleField";

/**
 * SceneCanvas
 *
 * Fixed, full-viewport WebGL canvas that sits behind all page content
 * (z-index: 0, pointer-events: none). Renders the ParticleField scene
 * which evolves as the user scrolls via the shared scroll-store.
 *
 * SSR guard: Three.js requires browser APIs (WebGL context, window).
 * We defer rendering until after the first client-side paint to prevent
 * Next.js App Router SSR from attempting to evaluate WebGL code.
 *
 * Performance:
 * - dpr capped at 1.5 — particles don't benefit from retina sharpness
 * - antialias disabled — particles are points, aliasing is imperceptible
 * - alpha:true — canvas background is transparent, page bg shows through
 * - Fog colour matches --background (#F5F1EB) so particles dissolve into
 *   the warm sand, creating natural depth without extra opacity math
 */
export function SceneCanvas() {
  const [mounted, setMounted] = useState(false);

  // Mount guard — ensures WebGL APIs are never accessed during SSR
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 10], fov: 45, near: 0.1, far: 50 }}
        gl={{
          antialias: false,
          alpha: true,
          powerPreference: "default",
        }}
        dpr={[1, 1.5]}
        frameloop="always"
        style={{ background: "transparent" }}
      >
        {/*
         * Atmospheric fog — warm sand (#F5F1EB) so distant particles
         * dissolve seamlessly into the page background.
         * Near: 10  Far: 28 — gentle fade, nothing abrupt.
         */}
        <fog attach="fog" args={["#F5F1EB", 10, 28]} />

        <Suspense fallback={null}>
          <ParticleField />
        </Suspense>
      </Canvas>
    </div>
  );
}
