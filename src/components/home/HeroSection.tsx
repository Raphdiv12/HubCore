"use client";

import React, { useEffect, useState } from "react";
import { motion, useSpring, useTransform, useMotionValue } from "framer-motion";
import { SectionWrapper } from "../ui/SectionWrapper";
import { H1, Body } from "../ui/Typography";

const INTRO_KEY = "hc_intro_seen";
function getBaseDelay(): number {
  if (typeof window === "undefined") return 0;
  const val = sessionStorage.getItem(INTRO_KEY);
  if (val === "2") return 0;
  if (val === "1") return 5.0;
  return 0;
}

const fadeUp = (delay: number, base: number) => ({
  initial: { opacity: 0, y: 32, filter: "blur(4px)" },
  animate:  { opacity: 1, y: 0,  filter: "blur(0px)" },
  transition: {
    duration: 0.9,
    ease: [0.19, 1, 0.22, 1] as const,
    delay: base + delay,
  },
});

export const HeroSection = () => {
  const [baseDelay, setBaseDelay] = useState(0);

  useEffect(() => {
    const delayVal = getBaseDelay();
    const stateTimer = setTimeout(() => {
      setBaseDelay(delayVal);
    }, 0);

    const t = setTimeout(() => {
      if (sessionStorage.getItem(INTRO_KEY) === "1") {
        sessionStorage.setItem(INTRO_KEY, "2");
      }
    }, (delayVal + 0.8) * 1000);
    
    return () => {
      clearTimeout(stateTimer);
      clearTimeout(t);
    };
  }, []);

  // Mouse parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      mouseX.set((e.clientX / window.innerWidth) * 2 - 1);
      mouseY.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("mousemove", move, { passive: true });
    return () => window.removeEventListener("mousemove", move);
  }, [mouseX, mouseY]);

  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  const textX = useTransform(springX, [-1, 1], [8, -8]);
  const textY = useTransform(springY, [-1, 1], [8, -8]);

  const b = baseDelay;

  return (
    <SectionWrapper className="min-h-screen flex flex-col justify-between pt-40 pb-16 relative overflow-hidden bg-transparent">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10 w-full my-auto">
        {/* Left metadata column — desktop only */}
        <div className="col-span-1 lg:col-span-3 flex flex-col justify-between hidden lg:flex">
          <motion.div {...fadeUp(0, b)}>
            <span className="inline-flex items-center gap-3 text-[10px] font-mono uppercase tracking-[0.3em] text-accent/60">
              <span className="w-8 h-[1px] bg-highlight" />
              Lagos / Global
            </span>
          </motion.div>
          
          <motion.div {...fadeUp(0.35, b)} className="pb-8">
            <span className="text-[10px] font-mono uppercase tracking-widest text-accent/40 block mb-2">
              Capabilities
            </span>
            <span className="text-sm font-medium leading-relaxed text-accent">
              Systems Architecture<br />
              Digital Experience Design<br />
              Interactive Platforms
            </span>
          </motion.div>
        </div>

        {/* Headline column */}
        <div className="col-span-1 lg:col-span-9 flex flex-col justify-center">
          <motion.div {...fadeUp(0.1, b)}>
            <motion.div style={{ x: textX, y: textY }}>
              <H1 className="leading-[0.95] text-[3.8rem] sm:text-[5.5rem] md:text-[7.5rem] lg:text-[9rem] tracking-[-0.04em] text-accent text-balance font-light">
                Digital <br />
                <span className="text-highlight font-medium">experiences</span> <br />
                shaped with <br />
                <span className="italic font-light text-accent/80 font-serif">intention.</span>
              </H1>
            </motion.div>
          </motion.div>

          <div className="mt-16 md:mt-24 grid grid-cols-1 md:grid-cols-2 gap-12 border-t border-accent/10 pt-10">
            <motion.div {...fadeUp(0.22, b)} className="max-w-[450px]">
              <Body className="text-lg md:text-xl font-body font-normal leading-relaxed text-accent/80">
                We engineer premium, systems-focused platforms that transform complexity into clear, high-conversion digital realities.
              </Body>
            </motion.div>
            
            <motion.div {...fadeUp(0.3, b)} className="flex items-end justify-start md:justify-end">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-accent/50 hidden md:block">
                Scroll to explore —
              </span>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Animated scroll indicator line */}
      <div className="w-full flex justify-start md:justify-center mt-12 relative z-10">
        <motion.div 
          {...fadeUp(0.45, b)}
          className="flex flex-col items-center gap-3"
        >
          <span className="text-[9px] font-mono uppercase tracking-[0.3em] text-accent/40">
            Scroll
          </span>
          <div className="w-[1px] h-16 bg-accent/10 relative overflow-hidden">
            <motion.div 
              className="absolute top-0 left-0 w-full h-1/2 bg-highlight"
              animate={{ 
                y: ["-100%", "200%"] 
              }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
                ease: [0.76, 0, 0.24, 1]
              }}
            />
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
};
