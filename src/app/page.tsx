import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { PhilosophySection } from "@/components/home/PhilosophySection";
import { SelectedWork } from "@/components/home/SelectedWork";
import { ServicesSection } from "@/components/home/ServicesSection";
import { SceneCanvas } from "@/components/canvas/SceneCanvas";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "HubCore | Systems-Focused Digital Partner",
  description:
    "A systems-focused digital partner that designs and builds platforms that improve how organizations operate and convert.",
};

export default function Home() {
  return (
    <>
      <Navbar />
      <SceneCanvas />
      <main className="flex-1 flex flex-col relative z-[1]">
        <HeroSection />
        <PhilosophySection />
        <SelectedWork />
        <ServicesSection />
      </main>
      <Footer />
    </>
  );
}
