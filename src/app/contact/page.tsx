import React from "react";
import { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { H1, Body } from "@/components/ui/Typography";
import { ContactForm } from "@/components/contact/ContactForm";
import { FadeIn } from "@/components/ui/FadeIn";

export const metadata: Metadata = {
  title: "Contact | HubCore",
  description: "Start a project with HubCore. We diagnose, architect, and build scalable digital systems.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 flex flex-col pt-32 bg-surface min-h-screen">
        <SectionWrapper className="flex-1 flex flex-col justify-center">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 w-full">
            
            {/* Left Column: Context & Info */}
            <div className="col-span-1 lg:col-span-5 flex flex-col justify-start">
              <FadeIn delay={0.1}>
                <span className="inline-block mb-6 text-[10px] font-mono uppercase tracking-[0.3em] text-accent/60 animate-pulse-slow">
                  Initialize
                </span>
              </FadeIn>
              
              <FadeIn delay={0.2}>
                <H1 className="text-5xl md:text-6xl lg:text-7xl leading-[0.9] tracking-tight mb-8">
                  Let&apos;s scope<br />your system.
                </H1>
              </FadeIn>
              
              <FadeIn delay={0.3}>
                <Body className="text-accent/70 max-w-md text-lg mb-16 font-body">
                  Whether you&apos;re facing high drop-off rates, fragmented architectures, or need a robust product from scratch, we&apos;re ready to engineer the solution.
                </Body>
              </FadeIn>

              <div className="flex flex-col gap-12 border-t border-accent/10 pt-12 mt-auto">
                <FadeIn delay={0.45}>
                  <div className="flex flex-col gap-2">
                    <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-accent/40">Direct</span>
                    <a href="mailto:hello@hubcore.com" className="text-lg font-medium hover:text-highlight transition-colors duration-300">
                      hello@hubcore.com
                    </a>
                  </div>
                </FadeIn>
                
                <FadeIn delay={0.55}>
                  <div className="flex flex-col gap-2">
                    <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-accent/40">Operating Hours</span>
                    <span className="text-lg font-medium">Mon—Fri, 9am—6pm (WAT)</span>
                    <span className="text-sm text-accent/60 mt-1">Lagos, Nigeria (Remote Global)</span>
                  </div>
                </FadeIn>
              </div>
            </div>

            {/* Right Column: Form */}
            <div className="col-span-1 lg:col-span-7 flex items-center justify-center lg:justify-end">
              <FadeIn delay={0.35} className="w-full">
                <ContactForm />
              </FadeIn>
            </div>

          </div>
        </SectionWrapper>
      </main>
      <Footer />
    </>
  );
}
