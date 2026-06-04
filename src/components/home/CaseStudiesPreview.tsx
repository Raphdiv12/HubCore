"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { SectionWrapper } from "../ui/SectionWrapper";
import { H2, H3, Body } from "../ui/Typography";
import { ArrowUpRight } from "lucide-react";

const caseStudies = [
  {
    title: "KukuChow",
    category: "Campus Commerce",
    description:
      "A centralized ordering platform that replaced fragmented WhatsApp-based commerce for a university campus ecosystem.",
    link: "/case-studies/kukuchow",
    bgColor: "bg-[#F0ECE5]",
    year: "2024",
    tags: ["UX Architecture", "Fund Management", "Next.js"],
    isLive: true,
  },
  {
    title: "Shyra Collection",
    category: "Fashion Wholesale",
    description:
      "Improving product discovery and streamlining the ordering flow for a fashion wholesale distributor.",
    link: "#",
    bgColor: "bg-[#EAE6DF]",
    year: "2024",
    tags: ["E-commerce", "Catalogue Design", "Shopify"],
    isLive: false,
  },
  {
    title: "Real Estate Platform",
    category: "PropTech",
    description:
      "Structuring property display to build trust and improve conversion UX in the Nigerian market.",
    link: "#",
    bgColor: "bg-[#DDD9D2]",
    year: "2025",
    tags: ["Trust Design", "Search UX", "React"],
    isLive: false,
  },
  {
    title: "Prihub",
    category: "AI / ML Systems",
    description:
      "Designing the human interface for AI-driven fraud detection — making complex outputs comprehensible.",
    link: "#",
    bgColor: "bg-[#D1CEC8]",
    year: "2025",
    tags: ["Data Visualization", "AI UX", "Next.js"],
    isLive: false,
  },
];

export const CaseStudiesPreview = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <SectionWrapper id="work" className="py-24 md:py-32">
      <div className="flex flex-col gap-16 w-full">
        {/* Header */}
        <motion.div
          ref={ref}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6"
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div>
            <span className="inline-block mb-4 text-xs font-mono uppercase tracking-[0.2em] text-accent/50">
              Selected Work
            </span>
            <H2>Structured Solutions.</H2>
          </div>
          <Body className="md:text-right md:max-w-xs text-accent/60 text-sm">
            Each engagement starts with a diagnosis, not a template.
          </Body>
        </motion.div>

        {/* Case study grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {caseStudies.map((study, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 32 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: idx * 0.1 + 0.2 }}
            >
              <Link
                href={study.link}
                id={`case-study-${study.title.toLowerCase().replace(/\s+/g, "-")}`}
                className={`group relative flex flex-col justify-between p-8 md:p-10 min-h-[360px] ${study.bgColor} overflow-hidden hover:shadow-xl transition-all duration-500`}
              >
                {/* Top row */}
                <div className="flex justify-between items-start">
                  <div className="flex flex-col gap-1">
                    <span className="text-xs font-mono text-accent/50 uppercase tracking-widest">
                      {study.category}
                    </span>
                    <span className="text-xs font-mono text-accent/30">{study.year}</span>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-accent/0 group-hover:bg-accent flex items-center justify-center transition-all duration-300">
                    <ArrowUpRight className="w-4 h-4 text-accent group-hover:text-background transition-colors duration-300" />
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-col gap-4">
                  <H3 className="text-2xl md:text-3xl group-hover:translate-x-1 transition-transform duration-300">
                    {study.title}
                  </H3>
                  <Body className="text-accent/70 text-sm leading-relaxed max-w-none">
                    {study.description}
                  </Body>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {study.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-mono px-2.5 py-1 bg-accent/8 text-accent/60 rounded-sm"
                        style={{ backgroundColor: "rgba(62,47,43,0.06)" }}
                      >
                        {tag}
                      </span>
                    ))}
                    {!study.isLive && (
                      <span
                        className="text-xs font-mono px-2.5 py-1 rounded-sm text-accent/40"
                        style={{ backgroundColor: "rgba(62,47,43,0.04)" }}
                      >
                        Coming Soon
                      </span>
                    )}
                  </div>
                </div>

                {/* Hover overlay line */}
                <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-accent group-hover:w-full transition-all duration-500" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};
