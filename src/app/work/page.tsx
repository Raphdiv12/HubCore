"use client";

import React, { useRef, useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { caseStudies, CaseStudy } from "@/lib/case-studies";

// ─── Individual project section ───────────────────────────────────────────────

type ProjectSectionProps = {
  project: CaseStudy;
  index: number;
  isReversed: boolean;
};

const ProjectSection = ({ project, index, isReversed }: ProjectSectionProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  const numberLabel = String(index + 1).padStart(2, "0");

  return (
    <div
      ref={ref}
      className="border-t border-accent/10 py-20 md:py-28"
    >
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12">

        {/* Project number + category row */}
        <motion.div
          initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
          animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] as const }}
          className="flex items-center gap-4 mb-10 md:mb-16"
        >
          <span className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-accent/15 tracking-tighter leading-none -mt-2">
            {numberLabel}
          </span>
          <span className="w-8 h-[1px] bg-accent/15" />
          <span className="text-xs font-mono text-accent/40 uppercase tracking-[0.15em]">
            {project.category}
          </span>
          <span className="w-1 h-1 rounded-full bg-accent/20" />
          <span className="text-xs font-mono text-accent/25">{project.year}</span>
          {!project.isLive && (
            <>
              <span className="w-1 h-1 rounded-full bg-accent/20" />
              <span className="text-xs font-mono text-accent/25 uppercase tracking-wider">
                Coming soon
              </span>
            </>
          )}
        </motion.div>

        {/* Main grid — alternates direction */}
        <div
          className={`grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-start ${
            isReversed ? "md:flex-row-reverse" : ""
          }`}
        >
          {/* Text block */}
          <motion.div
            initial={{ opacity: 0, x: isReversed ? 16 : -16, filter: "blur(8px)" }}
            animate={isInView ? { opacity: 1, x: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 0.9, ease: [0.19, 1, 0.22, 1] as const, delay: 0.05 }}
            className={`flex flex-col gap-6 ${
              isReversed
                ? "md:col-span-5 md:col-start-8 order-1 md:order-2"
                : "md:col-span-5 order-1"
            }`}
          >
            {/* Title */}
            <Link
              href={`/work/${project.slug}`}
              className="group flex items-start gap-3"
            >
              <h2
                className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl text-accent leading-[1.05] group-hover:text-accent/60 transition-colors duration-500"
              >
                {project.title}
              </h2>
            </Link>

            {/* Tagline */}
            <p className="text-base md:text-lg text-accent/65 leading-relaxed font-body">
              {project.tagline}
            </p>

            {/* Problem one-liner */}
            <p className="text-sm text-accent/50 leading-relaxed font-body border-l-2 border-accent/20 pl-4">
              {project.description.split(".")[0]}.
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 pt-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-mono px-2.5 py-1 border border-accent/12 text-accent/45 rounded-sm"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* CTA link */}
            <Link
              href={`/work/${project.slug}`}
              id={`work-link-${project.slug}`}
              className="group mt-4 inline-flex items-center gap-2 text-sm font-medium text-accent hover:gap-3 transition-all duration-300 relative overflow-hidden self-start"
            >
              <span className="relative z-10">{project.isLive ? "View case study" : "Preview case study"}</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-500" />
              <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-accent group-hover:w-full transition-all duration-500" />
            </Link>
          </motion.div>

          {/* Image block */}
          <motion.div
            initial={{ opacity: 0, x: isReversed ? -16 : 16, filter: "blur(12px)" }}
            animate={isInView ? { opacity: 1, x: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 1, ease: [0.19, 1, 0.22, 1] as const, delay: 0.15 }}
            className={`${
              isReversed
                ? "md:col-span-6 md:col-start-1 order-2 md:order-1"
                : "md:col-span-7 md:col-start-6 order-2"
            }`}
          >
            <Link href={`/work/${project.slug}`} className="group block">
              <div className="relative w-full aspect-[4/3] bg-surface overflow-hidden">
                <Image
                  src={project.heroImage}
                  alt={`${project.title} platform preview`}
                  fill
                  className="object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                  sizes="(max-width: 768px) 100vw, 58vw"
                />
                {/* Subtle overlay on hover */}
                <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/5 transition-colors duration-500" />
              </div>
            </Link>
          </motion.div>
        </div>

        {/* Outcome micro-stats (only for live projects) */}
        {project.isLive && project.outcomes.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
            animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] as const, delay: 0.35 }}
            className="mt-14 md:mt-20 grid grid-cols-3 gap-8 border-t border-accent/8 pt-10 max-w-lg"
          >
            {project.outcomes.map((item) => (
              <div key={item.metric} className="flex flex-col gap-1.5">
                <span className="text-xl md:text-2xl font-heading font-bold text-accent">
                  {item.result}
                </span>
                <span className="text-xs font-mono text-accent/40 uppercase tracking-wider leading-tight">
                  {item.metric}
                </span>
              </div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
};

// ─── Work Archive page ────────────────────────────────────────────────────────

export default function WorkArchive() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true });
  const [headerDelay, setHeaderDelay] = useState(0);

  useEffect(() => {
    const isFirstVisit = typeof window !== "undefined" && sessionStorage.getItem("hc_intro_seen") === "1";
    if (isFirstVisit) {
      setHeaderDelay(4.5);
    }
  }, []);

  return (
    <>
      {/* Page header */}
      <div className="w-full pt-36 pb-16 md:pb-20 flex justify-center">
        <div ref={headerRef} className="w-full max-w-7xl px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
            animate={headerInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
            transition={{ 
              duration: 1.1, 
              ease: [0.19, 1, 0.22, 1] as const,
              delay: headerDelay
            }}
            className="flex flex-col gap-6"
          >
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-accent/40">
              Selected Work — {caseStudies.length} Projects
            </span>
            <h1 className="font-heading font-bold text-5xl md:text-7xl lg:text-8xl text-accent leading-[1.02] tracking-tight">
              Every project starts<br />
              with a diagnosis.
            </h1>
            <p className="text-base md:text-xl text-accent/55 font-body max-w-xl leading-relaxed">
              We don&apos;t take briefs. We conduct audits, identify systemic failures, and
              then architect the solution.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Projects */}
      <div className="w-full">
        {caseStudies.map((project, idx) => (
          <ProjectSection
            key={project.slug}
            project={project}
            index={idx}
            isReversed={idx % 2 !== 0}
          />
        ))}
      </div>

      {/* Pre-footer: Editorial closing section */}
      <div className="w-full border-t border-accent/10">
        <div className="w-full max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-28 grid grid-cols-1 md:grid-cols-12 gap-10 items-end">
          <div className="md:col-span-7 flex flex-col gap-6">
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-accent/40">
              Next Step
            </span>
            <p className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl text-accent leading-tight tracking-tight">
              Ready to add yours
              <br />
              <span className="text-accent/30">to the list?</span>
            </p>
            <p className="text-base text-accent/55 font-body max-w-md leading-relaxed">
              Every engagement starts with a diagnosis, not a template. Tell us what&apos;s
              broken and we&apos;ll tell you exactly how to fix it.
            </p>
          </div>
          <div className="md:col-span-5 flex flex-col sm:flex-row md:flex-col lg:flex-row items-start gap-4 md:justify-end">
            <a
              href="/contact"
              className="group inline-flex items-center gap-2 px-8 py-4 bg-accent text-background font-semibold rounded-full hover:bg-highlight transition-all duration-300 hover:-translate-y-0.5"
            >
              Start a project
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
            <a
              href="mailto:hello@hubcore.com"
              className="inline-flex items-center gap-2 px-8 py-4 border border-accent/20 text-accent font-medium rounded-full hover:border-accent/50 transition-all duration-300"
            >
              hello@hubcore.com
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
