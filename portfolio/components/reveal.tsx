"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  delay?: number;
  y?: number;
  duration?: number;
  className?: string;
  as?: "div" | "section" | "article" | "header" | "aside";
};

export function Reveal({
  children,
  delay = 0,
  y = 24,
  duration = 0.8,
  className,
  as = "div",
}: Props) {
  const prefersReduced = useReducedMotion();
  const MotionTag = motion[as];

  if (prefersReduced) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <MotionTag
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{
        duration,
        delay,
        ease: [0.2, 0.65, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </MotionTag>
  );
}
