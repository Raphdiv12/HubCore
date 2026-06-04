"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { SectionWrapper } from "../ui/SectionWrapper";
import { H2, H3 } from "../ui/Typography";

const services = [
  {
    num: "01",
    title: "DIGITAL STRATEGY",
    description:
      "Product discovery, ecosystem auditing, and business logic mapping designed to align structural technology investments with immediate market objectives."
  },
  {
    num: "02",
    title: "SYSTEMS ARCHITECTURE",
    description:
      "High-scale transaction systems, robust ledger architectures, robust API layers, and database optimization designed for speed and reliability."
  },
  {
    num: "03",
    title: "DIGITAL PRODUCTS",
    description:
      "Stunning interactive design systems, responsive web platforms, and ultra-performant Next.js applications engineered with cinematic motion."
  },
  {
    num: "04",
    title: "AI INTERFACE DESIGN",
    description:
      "Designing human-in-the-loop analyst consoles, visualization engines, and legible interfaces that translate complex machine intelligence into human agency."
  }
];

export const ServicesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <SectionWrapper 
      id="services" 
      className="bg-transparent py-32 md:py-48"
    >
      <div ref={ref} className="flex flex-col gap-20 w-full">
        {/* Header Block */}
        <motion.div
          initial={{ opacity: 0, y: 16, filter: "blur(4px)" }}
          animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{ duration: 0.9, ease: [0.19, 1, 0.22, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between border-b border-accent/10 pb-8"
        >
          <div className="flex flex-col gap-3">
            <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-accent/60">
              System Capabilities
            </span>
            <H2 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-accent leading-none">
              Services <br />
              <span className="font-serif italic font-light text-highlight">&amp; Expertise</span>
            </H2>
          </div>
          <p className="text-accent/65 max-w-sm text-sm font-body leading-relaxed mt-6 md:mt-0">
            We operate at the intersection of robust backend system logic and premium, fluid user interfaces.
          </p>
        </motion.div>

        {/* 2x2 Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16 md:gap-y-24">
          {services.map((service, idx) => (
            <motion.div
              key={service.num}
              initial={{ opacity: 0, y: 32, filter: "blur(4px)" }}
              animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
              transition={{ 
                duration: 1.0, 
                ease: [0.19, 1, 0.22, 1] as const, 
                delay: idx * 0.12 
              }}
              className="group flex flex-col justify-between items-start border-t border-accent/10 pt-8"
            >
              {/* Number and Title side-by-side inside grid item */}
              <div className="w-full flex items-baseline justify-between mb-4">
                {/* Large Number Label */}
                <span className="text-4xl sm:text-5xl font-mono font-bold tracking-tight text-accent/15 group-hover:text-highlight/30 transition-colors duration-300">
                  {service.num}
                </span>

                {/* Small Capitalised Title */}
                <H3 className="text-sm font-mono tracking-[0.25em] font-semibold text-accent/80 group-hover:text-accent transition-colors duration-300">
                  {service.title}
                </H3>
              </div>

              {/* 1-sentence Description */}
              <p className="text-sm md:text-base font-body text-accent/70 leading-relaxed font-light mt-4 pl-0 pr-4">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};
