"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { SectionWrapper } from "../ui/SectionWrapper";
import { H2, Body } from "../ui/Typography";
import { ArrowUpRight } from "lucide-react";
import { getFeaturedCaseStudy } from "@/lib/case-studies";

export const FeaturedWork = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const featured = getFeaturedCaseStudy();

  return (
    <SectionWrapper id="work" className="py-24 md:py-32 border-t border-accent/8">
      <div ref={ref} className="flex flex-col gap-20 w-full">

        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
          animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] as const }}
          className="flex items-center justify-between"
        >
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-accent/40">
            Featured Work
          </span>
          <Link
            href="/work"
            className="group flex items-center gap-2 text-sm font-medium text-accent/60 hover:text-accent transition-colors"
          >
            All projects
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </motion.div>

        {/* Featured project — asymmetric editorial layout */}
        <motion.div
          initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
          animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{ duration: 1.1, ease: [0.19, 1, 0.22, 1] as const, delay: 0.1 }}
        >
          <Link
            href={`/work/${featured.slug}`}
            id="featured-work-kukuchow"
            className="group block"
          >
            {/* Header row */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-10">
              <div className="md:col-span-7 flex flex-col gap-5">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono text-accent/40 uppercase tracking-widest">
                    {featured.category}
                  </span>
                  <span className="w-3 h-[1px] bg-accent/20" />
                  <span className="text-xs font-mono text-accent/30">{featured.year}</span>
                </div>
                <H2 className="text-5xl md:text-[5.5rem] lg:text-[7rem] tracking-tight leading-[0.95] group-hover:text-accent/70 transition-colors duration-500">
                  {featured.title}
                </H2>
                <Body className="text-base md:text-lg text-accent/65 max-w-md mt-4">
                  {featured.description}
                </Body>
              </div>

              <div className="md:col-span-5 flex flex-col justify-end items-start md:items-end gap-6">
                <div className="flex flex-wrap gap-2">
                  {featured.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-mono px-2.5 py-1 border border-accent/15 text-accent/50 rounded-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-accent mt-4 relative overflow-hidden group-hover:gap-3 transition-all duration-300">
                  <span className="relative z-10">View case study</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-500" />
                  <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-accent group-hover:w-full transition-all duration-500" />
                </span>
              </div>
            </div>

            {/* Featured image — 80% width, offset */}
            <div className="relative w-full md:w-[90%] aspect-[16/8] bg-surface overflow-hidden">
              <Image
                src={featured.heroImage}
                alt={`${featured.title} platform preview`}
                fill
                className="object-cover group-hover:scale-[1.02] transition-transform duration-700 ease-out"
                sizes="(max-width: 768px) 100vw, 90vw"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/5 transition-colors duration-500" />
            </div>
          </Link>
        </motion.div>
      </div>
    </SectionWrapper>
  );
};
