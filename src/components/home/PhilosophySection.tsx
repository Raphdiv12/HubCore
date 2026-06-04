"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { SectionWrapper } from "../ui/SectionWrapper";
import { H2, H3, Body } from "../ui/Typography";

const principles = [
  {
    roman: "I",
    title: "Structure over decoration.",
    description:
      "A digital platform is a live infrastructure, not a drawing. We build interfaces with strict logic, structural alignment, and operational clarity, refusing superficial styling in favor of absolute functional intention."
  },
  {
    roman: "II",
    title: "Speed as an emotional asset.",
    description:
      "A 100-millisecond latency is not a technical detail—it is a breakdown of trust. We treat speed, instantaneous feedback, and smooth cinematic flow as core aesthetic priorities that define human-computer resonance."
  },
  {
    roman: "III",
    title: "The precision of restraint.",
    description:
      "Depth is achieved through selective focus, not visual saturation. By utilizing generous whitespace, sparse geometrical links, and robust typography, we create expansive digital environments that focus cognitive energy."
  },
  {
    roman: "IV",
    title: "Agency over automation.",
    description:
      "We design human-in-the-loop systems. Whether rendering complex datasets or guiding AI models, the output is only as powerful as its legibility. We engineer systems that clarify complexity and extend user potential."
  }
];

export const PhilosophySection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <SectionWrapper 
      id="philosophy" 
      className="bg-background/85 backdrop-blur-sm border-y border-accent/5 py-32 md:py-48"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 w-full">
        {/* Left Sticky Label Column */}
        <motion.div
          ref={ref}
          className="col-span-1 lg:col-span-4 lg:sticky lg:top-32 h-fit"
          initial={{ opacity: 0, x: -16, filter: "blur(4px)" }}
          animate={isInView ? { opacity: 1, x: 0, filter: "blur(0px)" } : {}}
          transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] as const }}
        >
          <span className="inline-block mb-6 text-[10px] font-mono uppercase tracking-[0.3em] text-accent/60">
            Editorial Manifesto
          </span>
          <H2 className="mb-6 text-4xl md:text-5xl lg:text-6xl tracking-tight text-accent leading-none font-light">
            Our <br />
            <span className="font-serif italic font-light text-highlight">Philosophy</span>
          </H2>
          <div className="w-16 h-[1px] bg-highlight/50 mb-8" />
          <Body className="text-accent/70 max-w-sm text-base leading-relaxed">
            Digital experiences designed without intention are merely noise. We adhere to four fundamental principles to build lasting, performant digital infrastructure.
          </Body>
        </motion.div>

        {/* Right Stacked Statements Column */}
        <div className="col-span-1 lg:col-span-8 lg:pl-16 flex flex-col gap-12 md:gap-16">
          {principles.map((item, idx) => (
            <motion.div
              key={item.roman}
              initial={{ opacity: 0, y: 32, filter: "blur(6px)" }}
              animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
              transition={{ 
                duration: 1.0, 
                ease: [0.19, 1, 0.22, 1] as const, 
                delay: 0.2 + idx * 0.15 
              }}
              className="group flex flex-col md:flex-row gap-6 md:gap-12 pb-12 border-b border-accent/10 last:border-b-0"
            >
              {/* Roman Numeral Indicator */}
              <div className="flex-shrink-0">
                <span className="inline-block font-mono text-xs md:text-sm font-semibold tracking-wider text-highlight/85 bg-accent/5 w-10 h-10 rounded-full flex items-center justify-center">
                  {item.roman}
                </span>
              </div>

              {/* Text Area */}
              <div className="flex-1 flex flex-col gap-3">
                <H3 className="text-xl md:text-2xl font-semibold tracking-tight text-accent group-hover:text-highlight transition-colors duration-300">
                  {item.title}
                </H3>
                <p className="text-sm md:text-base font-body text-accent/75 leading-relaxed font-light tracking-wide text-balance">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};
