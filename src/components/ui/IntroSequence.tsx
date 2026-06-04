"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * IntroSequence
 *
 * A highly premium, magazine-editorial page-entry opening.
 * - Sits above all content on bg-background
 * - Displays thin brutalist grid borders that draw themselves
 * - Displays monospaced corner metadata in a beautiful fashion-journal layout
 * - Typographic reveal: "HUB" and "CORE" staggered with elegant blurs
 * - Smoothly dissolves into the main hero section using cubic-bezier curves
 * - Controlled via sessionStorage so it only fires ONCE per session
 */
export function IntroSequence() {
  const [show, setShow] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const key = "hc_intro_seen";
    if (sessionStorage.getItem(key)) return;

    // Mark seen immediately
    sessionStorage.setItem(key, "1");

    // Add pointer event block and hide custom cursor
    document.body.classList.add("intro-active");

    // Defer state update to next tick to resolve React cascading render ESLint rule
    const showTimeout = setTimeout(() => setShow(true), 10);

    // Total sequence duration: 5.0 seconds before starting fade-out
    const exitTimeout = setTimeout(() => {
      setVisible(false);
      document.body.classList.remove("intro-active");
    }, 5000);

    return () => {
      clearTimeout(showTimeout);
      clearTimeout(exitTimeout);
      document.body.classList.remove("intro-active");
    };
  }, []);

  if (!show) return null;

  // Premium custom decelerating cubic-bezier curve
  const premiumEase = [0.16, 1, 0.3, 1] as const;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro"
          className="fixed inset-0 z-[99999] bg-background flex items-center justify-center overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.9, ease: premiumEase },
          }}
        >
          {/* Subtle Grid Drawing (1px brutalist border tracks) */}
          <div className="absolute inset-0 flex items-center justify-center z-0 pointer-events-none">
            {/* Center grid column division lines */}
            <motion.div
              className="absolute left-1/4 top-0 bottom-0 w-[1px] bg-accent/[0.04]"
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 1.5, ease: premiumEase }}
            />
            <motion.div
              className="absolute right-1/4 top-0 bottom-0 w-[1px] bg-accent/[0.04]"
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 1.5, ease: premiumEase }}
            />
            <motion.div
              className="absolute left-0 right-0 top-1/3 h-[1px] bg-accent/[0.04]"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.5, ease: premiumEase }}
            />
            <motion.div
              className="absolute left-0 right-0 bottom-1/3 h-[1px] bg-accent/[0.04]"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.5, ease: premiumEase }}
            />
          </div>

          {/* Thin Magazine-Cover Style Corner Metadata */}
          <div className="absolute inset-0 p-8 md:p-12 z-10 flex flex-col justify-between pointer-events-none select-none">
            {/* Top Row Metadata */}
            <div className="flex justify-between items-start w-full">
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6, ease: premiumEase }}
                className="flex flex-col gap-1.5"
              >
                <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-accent/50">
                  Origin / Location
                </span>
                <span className="text-[11px] font-mono text-accent">
                  LAGOS, NIGERIA (WAT)
                </span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8, ease: premiumEase }}
                className="flex flex-col gap-1.5 items-end text-right"
              >
                <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-accent/50">
                  Issue Directory
                </span>
                <span className="text-[11px] font-mono text-accent">
                  VOLUME 01 — CORE INDEX
                </span>
              </motion.div>
            </div>

            {/* Bottom Row Metadata */}
            <div className="flex justify-between items-end w-full">
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1, ease: premiumEase }}
                className="flex flex-col gap-1.5"
              >
                <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-accent/30">
                  Copyright / Partner
                </span>
                <span className="text-[11px] font-mono text-accent/60">
                  ©2026 HUBCORE LABS
                </span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.2, ease: premiumEase }}
                className="flex flex-col gap-1.5 items-end text-right"
              >
                <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-accent/30">
                  Aesthetic Standard
                </span>
                <span className="text-[11px] font-mono text-accent/60">
                  EDITORIAL BRUTALISM
                </span>
              </motion.div>
            </div>
          </div>

          {/* Central Layered Typography Reveal */}
          <div className="relative z-20 flex flex-col items-center gap-10 px-6 max-w-5xl text-center">
            
            {/* Staggered overlapped main words */}
            <div className="relative flex flex-col items-center">
              {/* Word 1: HUB */}
              <motion.div
                initial={{ opacity: 0, y: 50, filter: "blur(16px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{
                  duration: 1.4,
                  ease: premiumEase,
                  delay: 1.2,
                }}
                className="relative -mb-3 md:-mb-6"
              >
                <h1 
                  className="font-heading font-bold tracking-tighter text-accent leading-none select-none uppercase"
                  style={{ fontSize: "clamp(3.5rem, 12vw, 10rem)" }}
                >
                  Hub
                </h1>
              </motion.div>

              {/* Word 2: CORE */}
              <motion.div
                initial={{ opacity: 0, y: 50, filter: "blur(16px)" }}
                animate={{ opacity: 0.9, y: 0, filter: "blur(0px)" }}
                transition={{
                  duration: 1.4,
                  ease: premiumEase,
                  delay: 1.6,
                }}
                className="md:ml-24"
              >
                <h1 
                  className="font-heading font-bold tracking-tighter text-accent/65 leading-none select-none uppercase italic"
                  style={{ fontSize: "clamp(3.5rem, 12vw, 10rem)" }}
                >
                  Core
                </h1>
              </motion.div>
            </div>

            {/* Subtle Editorial Narrative */}
            <motion.div
              initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{
                duration: 1.2,
                ease: premiumEase,
                delay: 2.5,
              }}
              className="flex flex-col items-center gap-4 max-w-md"
            >
              <div className="w-12 h-[1px] bg-accent/25" />
              <p className="font-heading font-bold tracking-tight text-accent/75 text-sm md:text-base leading-relaxed text-balance">
                A digital architecture partner building highly intentional operating systems and platforms.
              </p>
            </motion.div>
          </div>

          {/* Precise 1px loading grid timeline anchor */}
          <motion.div
            className="absolute bottom-0 left-0 h-[2px] bg-highlight"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 4.8, ease: "linear", delay: 0.1 }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
