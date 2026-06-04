import React from "react";
import { cn } from "@/lib/utils";

// If you don't have clsx/tailwind-merge, I'll provide a simple cn utility later, but let's assume it.
// Wait, I should provide the lib/utils.ts as well.

type TypographyProps = {
  children: React.ReactNode;
  className?: string;
};

export const H1 = ({ children, className }: TypographyProps) => {
  return (
    <h1 className={cn("text-5xl md:text-7xl lg:text-8xl font-heading font-bold tracking-tight text-accent", className)}>
      {children}
    </h1>
  );
};

export const H2 = ({ children, className }: TypographyProps) => {
  return (
    <h2 className={cn("text-4xl md:text-5xl font-heading font-bold tracking-tight text-accent", className)}>
      {children}
    </h2>
  );
};

export const H3 = ({ children, className }: TypographyProps) => {
  return (
    <h3 className={cn("text-2xl md:text-3xl font-heading font-semibold text-accent", className)}>
      {children}
    </h3>
  );
};

export const Body = ({ children, className }: TypographyProps) => {
  return (
    <p className={cn("text-base md:text-lg text-accent/80 font-body leading-relaxed max-w-prose", className)}>
      {children}
    </p>
  );
};
