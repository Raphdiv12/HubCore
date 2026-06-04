import React from "react";
import { cn } from "@/lib/utils";

type SectionWrapperProps = {
  children: React.ReactNode;
  className?: string;
  id?: string;
};

/**
 * SectionWrapper
 *
 * Every page section sits inside this wrapper.
 * `relative` + `z-[1]` ensures the section content layers above the
 * fixed WebGL canvas (z-index: 0) without creating a new stacking context
 * that would clip the canvas.
 */
export const SectionWrapper = ({ children, className, id }: SectionWrapperProps) => {
  return (
    <section
      id={id}
      className={cn(
        "relative z-[1] w-full py-24 md:py-32 flex justify-center",
        className
      )}
    >
      <div className="w-full max-w-7xl px-6 md:px-12">
        {children}
      </div>
    </section>
  );
};
