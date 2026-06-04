"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { SectionWrapper } from "../ui/SectionWrapper";
import { H2, H3 } from "../ui/Typography";
import { ArrowUpRight } from "lucide-react";
import { caseStudies } from "@/lib/case-studies";

export const SelectedWork = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <SectionWrapper 
      id="work" 
      className="bg-transparent py-32 md:py-48"
    >
      <div ref={ref} className="flex flex-col gap-24 w-full">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16, filter: "blur(4px)" }}
          animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{ duration: 0.9, ease: [0.19, 1, 0.22, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between border-b border-accent/10 pb-8"
        >
          <div className="flex flex-col gap-3">
            <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-accent/60">
              Portfolio Index
            </span>
            <H2 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-accent leading-none">
              Selected <br />
              <span className="font-serif italic font-light text-highlight">Case Studies</span>
            </H2>
          </div>
          <p className="text-accent/65 max-w-sm text-sm font-body leading-relaxed mt-6 md:mt-0">
            A highly selective index of digital systems, wholesale ecommerce solutions, and trust architectures engineered to eliminate operational friction.
          </p>
        </motion.div>

        {/* Project Stack (Vertical Asymmetric Rhythm) */}
        <div className="flex flex-col gap-24 md:gap-36">
          {caseStudies.map((project, idx) => {
            const isHovered = hoveredIdx === idx;
            const isLeft = idx % 2 === 0;

            return (
              <motion.div
                key={project.slug}
                initial={{ opacity: 0, y: 48, filter: "blur(8px)" }}
                animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
                transition={{ 
                  duration: 1.2, 
                  ease: [0.19, 1, 0.22, 1] as const,
                  delay: idx * 0.1 
                }}
                className={`w-full flex flex-col ${
                  isLeft ? "lg:flex-row" : "lg:flex-row-reverse"
                } gap-12 lg:gap-20 items-stretch`}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
              >
                {/* Visual Area (Editorial Graphic Container) */}
                <div className="w-full lg:w-3/5 flex flex-col justify-center">
                  <Link 
                    href={`/work/${project.slug}`}
                    className="group relative block aspect-[16/10] w-full bg-accent/[0.03] hover:bg-accent/[0.05] overflow-hidden border border-accent/10 hover:border-accent/20 transition-all duration-500"
                  >
                    {/* Brutalist canvas grid fallback pattern */}
                    <div 
                      className="absolute inset-0 opacity-[0.02] group-hover:opacity-[0.05] transition-opacity duration-500"
                      style={{
                        backgroundImage: `radial-gradient(ellipse at center, #122A1E 1px, transparent 1px)`,
                        backgroundSize: "24px 24px"
                      }}
                    />

                    {/* Textured overlay */}
                    <div className="absolute inset-0 opacity-[0.015] bg-[radial-gradient(#122a1e_1px,transparent_1px)] [background-size:16px_16px]" />

                    {/* Architectural block details */}
                    <div className="absolute top-6 left-6 text-[10px] font-mono text-accent/30 uppercase tracking-[0.25em]">
                      System: 0{idx + 1}
                    </div>

                    <div className="absolute top-6 right-6 text-[10px] font-mono text-accent/30">
                      [ {project.slug.toUpperCase()} ]
                    </div>

                    {/* Huge Typographic Background */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
                      <span className="font-serif italic text-accent/5 text-[5rem] md:text-[8rem] lg:text-[11rem] font-light tracking-tighter group-hover:scale-105 transition-transform duration-700 ease-out">
                        {project.title.split(" ")[0]}
                      </span>
                    </div>

                    {/* Inner frame */}
                    <div className="absolute inset-4 border border-accent/0 group-hover:border-accent/5 transition-colors duration-700 pointer-events-none" />

                    {/* Hover Status Indicator */}
                    <div className="absolute bottom-6 left-6 inline-flex items-center gap-3 text-[10px] font-mono uppercase tracking-[0.2em] text-accent/60 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                      <span>Explore case audit</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </div>
                  </Link>
                </div>

                {/* Metadata Area */}
                <div className="w-full lg:w-2/5 flex flex-col justify-between py-6">
                  <div className="flex flex-col gap-6">
                    {/* Year & Category */}
                    <div className="flex items-center gap-4 text-[10px] font-mono uppercase tracking-widest text-highlight/85">
                      <span>{project.category}</span>
                      <span className="w-4 h-[1px] bg-accent/20" />
                      <span className="text-accent/50">{project.year}</span>
                    </div>

                    {/* Title */}
                    <Link href={`/work/${project.slug}`} className="block">
                      <H3 className="text-3xl md:text-4xl lg:text-5xl font-heading font-light tracking-tight text-accent leading-none hover:text-highlight transition-colors duration-300">
                        {project.title}
                      </H3>
                    </Link>

                    {/* Revealable Description */}
                    <div className="max-w-md">
                      <p className="text-sm font-body text-accent/80 leading-relaxed font-light">
                        {project.tagline}
                      </p>
                      
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ 
                          height: isHovered ? "auto" : 0, 
                          opacity: isHovered ? 1 : 0 
                        }}
                        transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="text-xs font-body text-accent/65 leading-relaxed pt-3 border-t border-accent/10 mt-3">
                          {project.description}
                        </p>
                      </motion.div>
                    </div>
                  </div>

                  {/* Tags and Action */}
                  <div className="flex flex-col gap-6 mt-8 border-t border-accent/10 pt-6">
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[9px] font-mono px-2.5 py-0.5 border border-accent/10 text-accent/40 rounded-sm bg-accent/[0.01]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <Link
                      href={`/work/${project.slug}`}
                      className="group/link inline-flex items-center gap-3 text-xs font-mono uppercase tracking-[0.2em] text-accent hover:text-highlight transition-colors duration-300"
                    >
                      <span>Read system breakdown</span>
                      <ArrowUpRight className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform duration-300" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
};
