"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { SectionWrapper } from "../ui/SectionWrapper";
import { H2, H3, Body } from "../ui/Typography";

const steps = [
  {
    title: "Diagnose",
    description: "We audit your existing architecture to identify systemic friction, performance bottlenecks, and UX failures. No assumptions.",
    deliverable: "System Audit Report",
  },
  {
    title: "Architect",
    description: "We design a scalable blueprint that aligns your business objectives with technical realities and user expectations.",
    deliverable: "Design System + IA Blueprint",
  },
  {
    title: "Build",
    description: "We execute with precision, utilizing modern frameworks to deliver robust, performant, and maintainable systems.",
    deliverable: "Production-Ready Product",
  },
  {
    title: "Optimize",
    description: "We refine the product post-launch based on data, ensuring continuous conversion improvement and system resilience.",
    deliverable: "Performance Report + Roadmap",
  },
];

export const ProcessSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  // GPU-friendly: scaleY instead of animating height (no layout recalculations)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <SectionWrapper id="process" className="bg-background py-24 md:py-36">
      <div className="flex flex-col md:flex-row gap-16 md:gap-28 w-full" ref={containerRef}>

        {/* Left sticky column */}
        <div className="w-full md:w-5/12">
          <div className="md:sticky md:top-40">
            <motion.div
              initial={{ opacity: 0, x: -16, filter: "blur(4px)" }}
              animate={isInView ? { opacity: 1, x: 0, filter: "blur(0px)" } : {}}
              transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] as const }}
            >
              <span className="inline-block mb-6 text-[10px] font-mono uppercase tracking-[0.3em] text-accent/60">
                Methodology
              </span>
              <H2 className="mb-8 text-4xl md:text-5xl lg:text-6xl tracking-tight text-accent text-balance">
                Architecting<br />the System.
              </H2>
              <Body className="text-accent/70 max-w-sm text-lg">
                Our methodology is analytical, repeatable, and designed to scale with your
                organization at any stage of growth. We move from chaos to clarity.
              </Body>
            </motion.div>
          </div>
        </div>

        {/* Right diagrammatic column */}
        <div className="w-full md:w-7/12 flex flex-col relative mt-12 md:mt-0">
          {/* Static background track */}
          <div className="absolute left-[27px] top-8 bottom-8 w-[2px] bg-accent/10 hidden md:block" />
          {/* GPU-composited fill: scaleY on transform (no layout cost vs animating height) */}
          <motion.div
            className="absolute left-[27px] top-8 bottom-8 w-[2px] bg-highlight hidden md:block origin-top"
            style={{ scaleY }}
          />

          <div className="flex flex-col gap-20">
            {steps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 16, filter: "blur(4px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.9, ease: [0.19, 1, 0.22, 1] as const }}
                className="flex gap-8 md:gap-12 items-start relative group"
              >
                {/* Diagrammatic Node — desktop only */}
                <div className="relative shrink-0 mt-1 z-10 hidden md:block">
                  <div className="w-14 h-14 rounded-full border border-accent/20 bg-background flex items-center justify-center group-hover:border-highlight transition-colors duration-300">
                    <span className="text-[10px] font-mono text-accent/40 group-hover:text-highlight transition-colors duration-300">
                      0{idx + 1}
                    </span>
                  </div>
                </div>

                {/* Mobile step number */}
                <div className="md:hidden pt-1 shrink-0">
                  <span className="text-xs font-mono text-highlight">0{idx + 1}</span>
                </div>

                {/* Content card */}
                <div className="flex flex-col gap-6 flex-1 bg-surface/50 p-8 md:p-10 border border-accent/5 hover:border-accent/20 transition-colors duration-300 rounded-sm">
                  <div className="flex flex-col gap-4">
                    <H3 className="text-2xl md:text-3xl text-accent">{step.title}</H3>
                    <Body className="text-accent/70 leading-relaxed max-w-lg text-base">
                      {step.description}
                    </Body>
                  </div>
                  <div className="flex items-center gap-4 pt-6 border-t border-accent/10">
                    <div className="w-1.5 h-1.5 rounded-full bg-highlight shrink-0" />
                    <span className="text-[11px] font-mono text-accent/60 uppercase tracking-[0.15em]">
                      {step.deliverable}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </SectionWrapper>
  );
};
