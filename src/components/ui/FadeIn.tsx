"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

type FadeInProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  blur?: boolean;
};

export function FadeIn({
  children,
  className,
  delay = 0,
  duration = 0.8,
  direction = "up",
  blur = true,
}: FadeInProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  const getDirectionOffset = () => {
    switch (direction) {
      case "up":
        return { y: 24 };
      case "down":
        return { y: -24 };
      case "left":
        return { x: 24 };
      case "right":
        return { x: -24 };
      default:
        return {};
    }
  };

  const premiumEase = [0.19, 1, 0.22, 1] as const;

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{
        opacity: 0,
        ...getDirectionOffset(),
        ...(blur ? { filter: "blur(6px)" } : {}),
      }}
      animate={
        isInView
          ? {
              opacity: 1,
              x: 0,
              y: 0,
              filter: "blur(0px)",
            }
          : {}
      }
      transition={{
        duration,
        delay,
        ease: premiumEase,
      }}
    >
      {children}
    </motion.div>
  );
}
