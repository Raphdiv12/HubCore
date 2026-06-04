"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { caseStudies } from "@/lib/case-studies";

export const Footer = () => {
  const [lagosTime, setLagosTime] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const time = new Date().toLocaleTimeString("en-US", {
        timeZone: "Africa/Lagos",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      });
      setLagosTime(time);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="w-full bg-accent text-background relative overflow-hidden">
      {/* Footer CTA — structured block, not an isolated button */}
      <div className="w-full max-w-[1400px] mx-auto px-6 md:px-12 py-20 md:py-28 border-b border-background/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end">

          {/* Left: Heading + copy */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-background/40">
              Start a Project
            </span>
            <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.9] tracking-[-0.03em] font-heading font-bold text-balance">
              Let&apos;s build<br />
              <span className="text-highlight">the system.</span>
            </h2>
            <p className="text-base text-background/55 font-body max-w-md leading-relaxed">
              Whether you need a full platform built from scratch or a struggling
              product fixed — we start with diagnosis, not assumptions.
            </p>
          </div>

          {/* Right: CTAs */}
          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-start gap-4 lg:justify-end lg:pb-2">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-highlight text-background font-semibold rounded-full hover:bg-background hover:text-accent transition-colors duration-300 whitespace-nowrap"
            >
              Start a project
            </Link>
            <a
              href="mailto:hello@hubcore.com"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-background/20 text-background font-medium rounded-full hover:border-background/50 transition-colors duration-300 whitespace-nowrap"
            >
              hello@hubcore.com
            </a>
          </div>

        </div>
      </div>


      {/* Main Footer Links */}
      <div className="w-full max-w-[1400px] mx-auto px-6 md:px-12 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-8">
          {/* Brand & Local Context */}
          <div className="md:col-span-5 flex flex-col justify-between">
            <div>
              <Link href="/" className="text-3xl font-heading font-bold tracking-tighter mb-6 block hover:text-highlight transition-colors duration-300">
                HubCore
              </Link>
              <p className="text-base text-background/60 font-body leading-relaxed max-w-sm">
                A systems-focused digital partner. We diagnose, architect, and build platforms
                that improve how organizations operate and convert.
              </p>
            </div>
            
            <div className="mt-12 md:mt-24">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-background/40 block mb-3">
                Local Time — Lagos (WAT)
              </span>
              <div className="text-2xl font-mono tracking-wider text-highlight">
                {lagosTime || "Loading..."}
              </div>
            </div>
          </div>

          <div className="hidden md:block md:col-span-1" />

          {/* Links Columns */}
          <div className="md:col-span-6 grid grid-cols-2 md:grid-cols-3 gap-12">
            <div className="flex flex-col gap-6">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-background/30">
                Menu
              </span>
              <ul className="flex flex-col gap-4">
                <li><Link href="/work" className="text-sm text-background/70 hover:text-highlight transition-colors duration-200">Work</Link></li>
                <li><Link href="/about" className="text-sm text-background/70 hover:text-highlight transition-colors duration-200">About</Link></li>
                <li><Link href="/contact" className="text-sm text-background/70 hover:text-highlight transition-colors duration-200">Contact</Link></li>
              </ul>
            </div>

            <div className="flex flex-col gap-6">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-background/30">
                Selected Works
              </span>
              <ul className="flex flex-col gap-4">
                {caseStudies.slice(0, 4).map((cs) => (
                  <li key={cs.slug}>
                    <Link href={`/work/${cs.slug}`} className="text-sm text-background/70 hover:text-highlight transition-colors duration-200">
                      {cs.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-6 col-span-2 md:col-span-1 mt-8 md:mt-0">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-background/30">
                Socials
              </span>
              <ul className="flex flex-col gap-4">
                <li><a href="#" className="text-sm text-background/70 hover:text-highlight transition-colors duration-200">LinkedIn</a></li>
                <li><a href="#" className="text-sm text-background/70 hover:text-highlight transition-colors duration-200">Twitter / X</a></li>
                <li><a href="#" className="text-sm text-background/70 hover:text-highlight transition-colors duration-200">Instagram</a></li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="w-full border-t border-background/10">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-[10px] font-mono uppercase tracking-widest text-background/30">
            © {new Date().getFullYear()} HubCore. All rights reserved.
          </p>
          <p className="text-[10px] font-mono uppercase tracking-widest text-background/20">
            Designed &amp; built in Lagos.
          </p>
        </div>
      </div>
    </footer>
  );
};
