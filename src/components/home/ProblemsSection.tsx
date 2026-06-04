"use client";

import React, { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { SectionWrapper } from "../ui/SectionWrapper";
import { H2, H3, Body } from "../ui/Typography";

const problems = [
  {
    title: "Fragmented digital systems",
    description:
      "Tools that don't talk to each other create operational drag and data silos that silently kill growth. We audit and architect unified ecosystems that align with your business logic.",
    number: "01",
  },
  {
    title: "Inefficient e-commerce flows",
    description:
      "Friction in the checkout process leads to abandoned carts, lost revenue, and users who never come back. We streamline transactions and localize payment models for higher conversion.",
    number: "02",
  },
  {
    title: "Lack of trust in platforms",
    description:
      "Poor UX and unclear data presentation erode user confidence and destroy the engagement loop. We build transparent, highly legible interfaces that foster long-term loyalty.",
    number: "03",
  },
  {
    title: "Underutilized AI systems",
    description:
      "Powerful models deployed without user-centric interfaces fail to deliver value and feel like black boxes. We design human-in-the-loop interfaces that make complex AI accessible.",
    number: "04",
  },
];

export const ProblemsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <SectionWrapper id="problems" className="bg-surface py-32 md:py-48">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 w-full">
        {/* Sticky Header Column */}
        <motion.div
          ref={ref}
          className="col-span-1 lg:col-span-5 lg:sticky lg:top-32 h-fit"
          initial={{ opacity: 0, x: -16, filter: "blur(4px)" }}
          animate={isInView ? { opacity: 1, x: 0, filter: "blur(0px)" } : {}}
          transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] as const }}
        >
          <span className="inline-block mb-6 text-[10px] font-mono uppercase tracking-[0.3em] text-accent/60">
            Systemic Friction
          </span>
          <H2 className="mb-8 text-4xl md:text-5xl lg:text-6xl tracking-tight text-accent text-balance">
            The friction<br/>we dismantle.
          </H2>
          <Body className="text-accent/70 max-w-md text-lg">
            We don&apos;t just build websites. We analyze and dismantle the systemic issues
            that hold digital products back from scaling across the Nigerian market and beyond.
          </Body>
        </motion.div>

        {/* Accordion Column */}
        <div className="col-span-1 lg:col-span-7 lg:pl-12 flex flex-col justify-center">
          {problems.map((problem, idx) => {
            const isActive = activeIndex === idx;
            
            return (
              <motion.div
                key={problem.number}
                initial={{ opacity: 0, y: 16, filter: "blur(4px)" }}
                animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
                transition={{ duration: 0.9, ease: [0.19, 1, 0.22, 1] as const, delay: 0.2 + idx * 0.1 }}
                className={`group border-b border-accent/20 overflow-hidden ${
                  idx === 0 ? "border-t" : ""
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isActive}
                  aria-controls={`problem-desc-${idx}`}
                  onClick={() => setActiveIndex(isActive ? null : idx)}
                  className="w-full text-left py-8 md:py-10 flex flex-col md:flex-row gap-4 md:gap-12 md:items-center justify-between focus-visible:outline-none focus-visible:bg-accent/[0.02] px-2 -mx-2 transition-colors duration-300"
                >
                  <div className="flex items-center gap-8">
                    <span className={`text-xs font-mono tracking-widest transition-colors duration-300 ${isActive ? 'text-highlight' : 'text-accent/30'}`}>
                      {problem.number}
                    </span>
                    <H3 className={`text-2xl md:text-3xl lg:text-4xl tracking-tight transition-colors duration-300 ${isActive ? 'text-accent' : 'text-accent/60 group-hover:text-accent/80'}`}>
                      {problem.title}
                    </H3>
                  </div>
                  <div className="hidden md:block shrink-0">
                    <motion.div 
                      animate={{ rotate: isActive ? 45 : 0 }}
                      className={`w-8 h-8 rounded-full border flex items-center justify-center transition-colors duration-300 ${isActive ? 'border-highlight text-highlight' : 'border-accent/20 text-accent/40 group-hover:border-accent/60'}`}
                    >
                      <span className="text-lg font-light leading-none mb-[2px]">+</span>
                    </motion.div>
                  </div>
                </button>

                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      id={`problem-desc-${idx}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] as const }}
                    >
                      <div className="pb-10 md:pl-20 max-w-2xl px-2">
                        <Body className="text-accent/80 text-lg leading-relaxed font-body">
                          {problem.description}
                        </Body>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
};
