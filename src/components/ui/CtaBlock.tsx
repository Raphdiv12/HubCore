"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { SectionWrapper } from "./SectionWrapper";
import { ArrowRight } from "lucide-react";

export const CtaBlock = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <SectionWrapper className="bg-accent py-32 md:py-48 overflow-hidden relative">
      {/* Background subtle texture */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 80%, rgba(255,255,255,0.04) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255,255,255,0.03) 0%, transparent 50%)",
        }}
      />

      <div ref={ref} className="max-w-4xl mx-auto flex flex-col items-center text-center relative z-10">
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="inline-block mb-6 text-xs font-mono uppercase tracking-[0.2em] text-background/40"
        >
          Start a Conversation
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-background tracking-tight leading-tight mb-10"
        >
          Have a system that<br />
          isn&apos;t working?<br />
          <span className="text-background/50">Let&apos;s fix it.</span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <a
            id="cta-email"
            href="mailto:hello@hubcore.com"
            className="group inline-flex items-center gap-2 px-8 py-4 bg-background text-accent font-semibold rounded-full hover:bg-surface transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5"
          >
            Get in touch
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 px-8 py-4 border border-background/30 text-background font-medium rounded-full hover:bg-background/10 transition-all duration-300"
          >
            See our work
          </Link>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-8 text-sm font-mono text-background/30"
        >
          hello@hubcore.com
        </motion.p>
      </div>
    </SectionWrapper>
  );
};
