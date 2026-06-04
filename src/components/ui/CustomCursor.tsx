"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isEnabled, setIsEnabled] = useState(false);

  useEffect(() => {
    // Only enable on desktop: pointer:fine (mouse) AND wide enough screen
    const pointerFine = window.matchMedia("(pointer: fine)");
    const wideScreen = window.matchMedia("(min-width: 768px)");

    const check = () => {
      setIsEnabled(pointerFine.matches && wideScreen.matches);
    };

    check();
    pointerFine.addEventListener("change", check);
    wideScreen.addEventListener("change", check);
    return () => {
      pointerFine.removeEventListener("change", check);
      wideScreen.removeEventListener("change", check);
    };
  }, []);

  useEffect(() => {
    if (!isEnabled) return;

    const handleMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      setIsHovered(
        t.tagName === "A" ||
          t.tagName === "BUTTON" ||
          !!t.closest("a") ||
          !!t.closest("button")
      );
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    window.addEventListener("mouseover", handleOver, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseover", handleOver);
    };
  }, [isEnabled]);

  // Render nothing on touch/small screens
  if (!isEnabled) return null;

  return (
    // Single container with mix-blend-difference — white elements invert
    // against any background color, guaranteeing visibility everywhere
    <div className="custom-cursor pointer-events-none fixed inset-0 z-[9999] mix-blend-difference">
      {/* Outer ring — lags slightly behind for a trailing effect */}
      <motion.div
        className="absolute top-0 left-0 w-10 h-10 rounded-full border-[1.5px] border-white"
        animate={{
          x: position.x - 20,
          y: position.y - 20,
          scale: isHovered ? 1.6 : 1,
          backgroundColor: isHovered ? "rgba(255,255,255,0.15)" : "transparent",
        }}
        transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.6 }}
      />
      {/* Inner precision dot — snaps directly to cursor */}
      <motion.div
        className="absolute top-0 left-0 w-2 h-2 rounded-full bg-white"
        animate={{
          x: position.x - 4,
          y: position.y - 4,
          opacity: isHovered ? 0 : 1,
        }}
        transition={{ type: "spring", stiffness: 500, damping: 28, mass: 0.1 }}
      />
    </div>
  );
}
