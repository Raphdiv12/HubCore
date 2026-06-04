import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FadeIn } from "@/components/ui/FadeIn";
import { caseStudies } from "@/lib/case-studies";
import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | HubCore",
  description:
    "HubCore is a systems-focused digital partner. We don't build websites — we build the infrastructure that makes organizations operate better.",
};

const philosophy = [
  {
    number: "01",
    title: "Systems before aesthetics.",
    body: "Beautiful interfaces built on broken architecture are a liability. We start with the architecture.",
  },
  {
    number: "02",
    title: "Diagnosis before design.",
    body: "We don't take briefs at face value. We audit what's actually broken before proposing how to fix it.",
  },
  {
    number: "03",
    title: "Clarity is a design decision.",
    body: "Every element in a product should reduce cognitive load, not add to it. Confusion is a design failure.",
  },
  {
    number: "04",
    title: "Outcomes, not deliverables.",
    body: "We measure success by what changes in the business — not by what files get handed over.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 flex flex-col pt-24">

        {/* ── Opening Statement ─────────────────────────────────────────────── */}
        <section className="w-full flex justify-center py-24 md:py-36">
          <div className="w-full max-w-7xl px-6 md:px-12">
            <FadeIn delay={0.1}>
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-accent/40 block mb-8">
                About HubCore
              </span>
            </FadeIn>
            
            <FadeIn delay={0.2}>
              <h1 className="font-heading font-bold text-5xl md:text-7xl lg:text-8xl text-accent leading-[1.02] tracking-tight max-w-5xl mb-10 text-balance">
                We build the systems<br />
                that make products<br />
                <span className="text-accent/35">actually work.</span>
              </h1>
            </FadeIn>
            
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mt-6">
              <FadeIn delay={0.35} className="md:col-span-5 md:col-start-7">
                <p className="text-base md:text-lg text-accent/60 font-body leading-relaxed">
                  HubCore is a systems-focused digital partner. We work with founders and
                  organizations to identify what&apos;s broken in their digital infrastructure, and
                  then design and build the systems that fix it permanently.
                </p>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* ── What we are not ───────────────────────────────────────────────── */}
        <section className="w-full flex justify-center border-t border-accent/10 py-20 md:py-28 bg-surface">
          <div className="w-full max-w-7xl px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-12">
            <div className="md:col-span-4">
              <FadeIn>
                <span className="text-xs font-mono text-accent/35 uppercase tracking-[0.2em] block mb-6">
                  What we are not
                </span>
                <h2 className="font-heading font-bold text-3xl md:text-4xl text-accent leading-tight">
                  Not a creative agency.<br />
                  Not a dev shop.
                </h2>
              </FadeIn>
            </div>
            <div className="md:col-span-6 md:col-start-6 flex flex-col gap-6">
              <FadeIn delay={0.15}>
                <p className="text-lg text-accent font-body leading-relaxed">
                  Creative agencies optimize for aesthetics. Dev shops optimize for shipping.
                  We optimize for outcomes.
                </p>
              </FadeIn>
              
              <FadeIn delay={0.25}>
                <p className="text-base text-accent/60 font-body leading-relaxed">
                  This means we sometimes tell clients that they don&apos;t need a redesign —
                  they need a restructured information architecture. It means we push back
                  when a feature request is actually a symptom of a deeper system problem.
                  It means we measure success by what changes in the business, not what
                  files get delivered.
                </p>
              </FadeIn>
              
              <FadeIn delay={0.35}>
                <p className="text-base text-accent/60 font-body leading-relaxed">
                  We are a small, senior team. Every engagement is a direct collaboration —
                  no account managers, no junior handoffs, no templates.
                </p>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* ── Philosophy ───────────────────────────────────────────────────── */}
        <section className="w-full flex justify-center border-t border-accent/10 py-20 md:py-28">
          <div className="w-full max-w-7xl px-6 md:px-12">
            <div className="flex flex-col gap-16">
              <FadeIn>
                <span className="text-xs font-mono text-accent/35 uppercase tracking-[0.2em] block mb-4">
                  How we think
                </span>
                <h2 className="font-heading font-bold text-4xl md:text-5xl text-accent leading-tight">
                  Four principles.<br />Non-negotiable.
                </h2>
              </FadeIn>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-0">
                {philosophy.map((item, idx) => (
                  <FadeIn
                    key={item.number}
                    delay={idx * 0.1}
                    className="flex flex-col gap-4 border-t border-accent/12 py-10"
                  >
                    <div className="flex items-center gap-4">
                      <span className="text-xs font-mono text-accent/30 tracking-widest">
                        {item.number}
                      </span>
                      <span className="flex-1 h-[1px] bg-accent/8" />
                    </div>
                    <h3 className="font-heading font-bold text-xl md:text-2xl text-accent leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm text-accent/60 font-body leading-relaxed max-w-sm">
                      {item.body}
                    </p>
                  </FadeIn>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Work index ────────────────────────────────────────────────────── */}
        <section className="w-full flex justify-center border-t border-accent/10 py-20 md:py-28 bg-surface">
          <div className="w-full max-w-7xl px-6 md:px-12 flex flex-col gap-12">
            <div className="flex items-center justify-between">
              <FadeIn className="inline-flex">
                <h2 className="font-heading font-bold text-3xl md:text-4xl text-accent">
                  What we&apos;ve built.
                </h2>
              </FadeIn>
              <FadeIn className="inline-flex" delay={0.1}>
                <Link
                  href="/work"
                  className="group flex items-center gap-1.5 text-sm font-medium text-accent/50 hover:text-accent transition-colors"
                >
                  Full archive
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
              </FadeIn>
            </div>

            <div className="flex flex-col">
              {caseStudies.map((project, idx) => (
                <FadeIn
                  key={project.slug}
                  delay={idx * 0.08}
                  direction="none"
                >
                  <Link
                    href={`/work/${project.slug}`}
                    className="group grid grid-cols-12 items-center gap-4 py-5 border-t border-accent/10 hover:border-accent/25 transition-colors duration-300"
                  >
                    <span className="col-span-1 text-xs font-mono text-accent/20">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <h3 className="col-span-4 font-heading font-bold text-lg md:text-xl text-accent group-hover:text-accent/55 transition-colors duration-300">
                      {project.title}
                    </h3>
                    <span className="col-span-4 hidden md:block text-xs font-mono text-accent/35 uppercase tracking-wider">
                      {project.category}
                    </span>
                    <span className="col-span-2 hidden md:block text-xs font-mono text-accent/25">
                      {project.year}
                    </span>
                    <div className="col-span-7 md:col-span-1 flex justify-end">
                      <ArrowUpRight className="w-3.5 h-3.5 text-accent/15 group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
                    </div>
                  </Link>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
