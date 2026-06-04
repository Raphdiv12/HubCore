import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBlock } from "@/components/ui/CtaBlock";
import { getCaseStudy, caseStudies } from "@/lib/case-studies";
import { ArrowLeft } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import type { Metadata } from "next";

// ─── Static params ────────────────────────────────────────────────────────────

export async function generateStaticParams() {
  return caseStudies.map((cs) => ({ slug: cs.slug }));
}

// ─── Metadata ─────────────────────────────────────────────────────────────────

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) return { title: "Not Found | HubCore" };
  return {
    title: `${cs.title} | HubCore`,
    description: cs.tagline,
  };
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) notFound();

  return (
    <div className="pt-24 flex-1 flex flex-col">

        {/* ── Preface ─────────────────────────────────────────────────────── */}
        <section className="w-full flex justify-center py-20 md:py-28">
          <div className="w-full max-w-7xl px-6 md:px-12">
            <FadeIn delay={0.1}>
              {/* Back navigation */}
              <Link
                href="/work"
                className="group inline-flex items-center gap-2 text-xs font-mono text-accent/40 hover:text-accent transition-colors mb-14"
              >
                <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
                All work
              </Link>
            </FadeIn>

            <FadeIn delay={0.2}>
              {/* Breadcrumb row */}
              <div className="flex items-center gap-3 mb-8">
                <span className="text-xs font-mono text-accent/40 uppercase tracking-widest">
                  Case Study
                </span>
                <span className="w-3 h-[1px] bg-accent/20" />
                <span className="text-xs font-mono text-accent/40 uppercase tracking-widest">
                  {cs.category}
                </span>
                <span className="w-3 h-[1px] bg-accent/20" />
                <span className="text-xs font-mono text-accent/30">{cs.year}</span>
              </div>
            </FadeIn>

            {/* Title block */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-end">
              <div className="md:col-span-7">
                <FadeIn delay={0.3}>
                  <h1 className="font-heading font-bold text-6xl md:text-8xl lg:text-9xl text-accent leading-[0.95] tracking-tight mb-8">
                    {cs.title}
                  </h1>
                </FadeIn>
                <FadeIn delay={0.4}>
                  <p className="text-lg md:text-2xl text-accent/65 font-body leading-relaxed max-w-xl">
                    {cs.tagline}
                  </p>
                </FadeIn>
              </div>
              <div className="md:col-span-5 flex flex-col gap-5 md:pb-2">
                <FadeIn delay={0.5}>
                  <div className="flex flex-wrap gap-2">
                    {cs.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-mono px-3 py-1.5 border border-accent/15 text-accent/55 rounded-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </FadeIn>
                {!cs.isLive && (
                  <FadeIn delay={0.6}>
                    <p className="text-xs font-mono text-accent/35 uppercase tracking-widest">
                      — Case study preview only
                    </p>
                  </FadeIn>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ── Hero Visual ──────────────────────────────────────────────────── */}
        <section className="w-full flex justify-center pb-0">
          <div className="w-full max-w-7xl px-6 md:px-12">
            <FadeIn direction="none" duration={1.2}>
              <div className="relative w-full aspect-[16/7] bg-surface overflow-hidden">
                <Image
                  src={cs.heroImage}
                  alt={`${cs.title} platform overview`}
                  fill
                  className="object-cover"
                  sizes="100vw"
                  priority
                  loading="eager"
                />
              </div>
            </FadeIn>
          </div>
        </section>

        {/* ── Outcome metrics ───────────────────────────────────────────────── */}
        {cs.outcomes.length > 0 && (
          <section className="w-full flex justify-center bg-surface py-16 md:py-20 mt-0">
            <div className="w-full max-w-7xl px-6 md:px-12 grid grid-cols-1 sm:grid-cols-3 gap-10">
              {cs.outcomes.map((item, index) => (
                <FadeIn key={item.metric} delay={index * 0.1} className="flex flex-col gap-3 border-t border-accent/15 pt-8">
                  <span className="text-xs font-mono text-accent/45 uppercase tracking-widest">
                    {item.metric}
                  </span>
                  <span className="text-3xl md:text-4xl font-heading font-bold text-accent">
                    {item.result}
                  </span>
                </FadeIn>
              ))}
            </div>
          </section>
        )}

        {/* ── The Problem ──────────────────────────────────────────────────── */}
        <section className="w-full flex justify-center border-t border-accent/10 py-20 md:py-28">
          <div className="w-full max-w-7xl px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-12">
            <div className="md:col-span-3">
              <FadeIn>
                <span className="text-xs font-mono text-accent/35 uppercase tracking-[0.2em] block mb-3">
                  01
                </span>
                <h2 className="font-heading font-bold text-3xl md:text-4xl text-accent leading-tight">
                  The Problem
                </h2>
              </FadeIn>
            </div>
            <div className="md:col-span-7 md:col-start-5 flex flex-col gap-6">
              <FadeIn delay={0.15}>
                <p className="text-lg md:text-xl text-accent font-body leading-relaxed">
                  {cs.problem}
                </p>
              </FadeIn>
              <FadeIn delay={0.25}>
                <p className="text-base text-accent/60 font-body leading-relaxed">
                  {cs.problemDetail}
                </p>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* ── Core Insight ─────────────────────────────────────────────────── */}
        <section className="w-full flex justify-center bg-surface py-20 md:py-28">
          <div className="w-full max-w-7xl px-6 md:px-12">
            <div className="max-w-4xl mx-auto flex flex-col items-center text-center gap-8">
              <FadeIn direction="none" className="flex flex-col items-center gap-8">
                <span className="text-xs font-mono text-accent/40 uppercase tracking-[0.2em]">
                  Core Insight
                </span>
                <blockquote className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-accent leading-[1.15] tracking-tight text-balance">
                  &ldquo;{cs.insight}&rdquo;
                </blockquote>
                <div className="w-10 h-[1px] bg-accent/20" />
                <p className="text-base text-accent/55 font-body leading-relaxed max-w-xl">
                  {cs.insightSubtext}
                </p>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* ── The Solution ─────────────────────────────────────────────────── */}
        <section className="w-full flex justify-center border-t border-accent/10 py-20 md:py-28">
          <div className="w-full max-w-7xl px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-12">
            <div className="md:col-span-3">
              <FadeIn>
                <span className="text-xs font-mono text-accent/35 uppercase tracking-[0.2em] block mb-3">
                  02
                </span>
                <h2 className="font-heading font-bold text-3xl md:text-4xl text-accent leading-tight">
                  The Solution
                </h2>
              </FadeIn>
            </div>
            <div className="md:col-span-7 md:col-start-5 flex flex-col gap-10">
              <FadeIn delay={0.15}>
                <p className="text-lg md:text-xl text-accent font-body leading-relaxed">
                  {cs.solution}
                </p>
              </FadeIn>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {cs.solutionFeatures.map((feature, index) => (
                  <FadeIn
                    key={feature.title}
                    delay={0.2 + index * 0.1}
                    className="flex flex-col gap-3 border-t border-accent/12 pt-6"
                  >
                    <h3 className="font-heading font-semibold text-lg text-accent">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-accent/60 font-body leading-relaxed">
                      {feature.body}
                    </p>
                  </FadeIn>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Visuals ──────────────────────────────────────────────────────── */}
        {cs.secondaryImage && (
          <section className="w-full flex justify-center pb-16">
            <div className="w-full max-w-7xl px-6 md:px-12">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                <div className="md:col-span-7">
                  <FadeIn direction="none" duration={1} className="relative aspect-[4/3] bg-surface overflow-hidden">
                    <Image
                      src={cs.heroImage}
                      alt={`${cs.title} interface detail`}
                      fill
                      className="object-cover animate-pulse-slow"
                      sizes="(max-width: 768px) 100vw, 58vw"
                    />
                    <span className="absolute bottom-4 left-4 text-xs font-mono px-3 py-1.5 bg-background/80 backdrop-blur-sm text-accent/60 rounded-sm select-none">
                      Dashboard View
                    </span>
                  </FadeIn>
                </div>
                <div className="md:col-span-5">
                  <FadeIn direction="none" duration={1} delay={0.2} className="relative aspect-[4/3] bg-[#F0ECE5] overflow-hidden">
                    <Image
                      src={cs.secondaryImage}
                      alt={`${cs.title} mobile interface`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 42vw"
                    />
                    <span className="absolute bottom-4 left-4 text-xs font-mono px-3 py-1.5 bg-background/80 backdrop-blur-sm text-accent/60 rounded-sm select-none">
                      Mobile View
                    </span>
                  </FadeIn>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ── The Outcome ──────────────────────────────────────────────────── */}
        <section className="w-full flex justify-center border-t border-accent/10 py-20 md:py-28">
          <div className="w-full max-w-7xl px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-12">
            <div className="md:col-span-3">
              <FadeIn>
                <span className="text-xs font-mono text-accent/35 uppercase tracking-[0.2em] block mb-3">
                  03
                </span>
                <h2 className="font-heading font-bold text-3xl md:text-4xl text-accent leading-tight">
                  The Outcome
                </h2>
              </FadeIn>
            </div>
            <div className="md:col-span-7 md:col-start-5 flex flex-col gap-6">
              <FadeIn delay={0.15}>
                <p className="text-lg md:text-xl text-accent font-body leading-relaxed">
                  {cs.outcome}
                </p>
              </FadeIn>
              <FadeIn delay={0.25}>
                <p className="text-base text-accent/60 font-body leading-relaxed">
                  {cs.outcomeDetail}
                </p>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* ── Next project ─────────────────────────────────────────────────── */}
        <section className="w-full flex justify-center border-t border-accent/10 py-12 md:py-16">
          <div className="w-full max-w-7xl px-6 md:px-12 flex items-center justify-between">
            <FadeIn className="inline-flex">
              <Link
                href="/work"
                className="group flex items-center gap-2 text-sm font-medium text-accent/50 hover:text-accent transition-colors"
              >
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
                Back to all work
              </Link>
            </FadeIn>
            {(() => {
              const currentIdx = caseStudies.findIndex((c) => c.slug === cs.slug);
              const next = caseStudies[currentIdx + 1];
              if (!next) return null;
              return (
                <FadeIn delay={0.15}>
                  <Link
                    href={`/work/${next.slug}`}
                    className="group flex flex-col items-end gap-1"
                  >
                    <span className="text-xs font-mono text-accent/35 uppercase tracking-wider">
                      Next project
                    </span>
                    <span className="font-heading font-bold text-xl text-accent group-hover:text-accent/60 transition-colors">
                      {next.title} →
                    </span>
                  </Link>
                </FadeIn>
              );
            })()}
          </div>
        </section>

        <CtaBlock />
    </div>
  );
}
