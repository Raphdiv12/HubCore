"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { SectionWrapper } from "../ui/SectionWrapper";
import { ArrowUpRight } from "lucide-react";
import { caseStudies } from "@/lib/case-studies";

export const WorkIndex = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  // All non-featured projects
  const rest = caseStudies.filter((cs) => !cs.featured);

  return (
    <SectionWrapper className="py-16 md:py-24 border-t border-accent/8 bg-surface">
      <div ref={ref} className="flex flex-col gap-10 w-full">

        {/* Label */}
        <motion.div
          initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
          animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] as const }}
          className="flex items-center justify-between"
        >
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-accent/40">
            More Work
          </span>
          <Link
            href="/work"
            className="text-xs font-mono uppercase tracking-[0.15em] text-accent/40 hover:text-accent transition-colors"
          >
            Full archive →
          </Link>
        </motion.div>

        {/* Project index — numbered list */}
        <div className="flex flex-col">
          {rest.map((project, idx) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 16, filter: "blur(4px)" }}
              animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
              transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] as const, delay: idx * 0.08 + 0.1 }}
            >
              <Link
                href={`/work/${project.slug}`}
                className="group grid grid-cols-12 items-center gap-4 py-8 border-t border-accent/10 hover:border-accent/30 transition-colors duration-300 relative overflow-hidden"
              >
                {/* Number */}
                <span className="col-span-2 md:col-span-1 text-lg font-mono text-accent/25 group-hover:text-accent/50 transition-colors duration-300">
                  0{idx + 2}
                </span>

                {/* Title */}
                <h3 className="col-span-6 md:col-span-4 font-heading font-bold text-2xl md:text-3xl text-accent group-hover:translate-x-2 transition-transform duration-300 ease-out">
                  {project.title}
                </h3>

                {/* Category + year */}
                <div className="col-span-4 md:col-span-5 hidden md:flex items-center gap-4">
                  <span className="text-xs font-mono text-accent/40 uppercase tracking-wider">
                    {project.category}
                  </span>
                  <span className="w-1 h-1 rounded-full bg-accent/20" />
                  <span className="text-xs font-mono text-accent/30">{project.year}</span>
                  {!project.isLive && (
                    <>
                      <span className="w-1 h-1 rounded-full bg-accent/20" />
                      <span className="text-xs font-mono text-accent/25 uppercase tracking-wider">
                        Coming soon
                      </span>
                    </>
                  )}
                </div>

                {/* Arrow */}
                <div className="col-span-6 md:col-span-2 flex justify-end">
                  <ArrowUpRight className="w-4 h-4 text-accent/20 group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};
