"use client";
import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import * as m from "motion/react-m";
import { LLink } from "./I18n";

export function MotionRoot({ children }: { children: React.ReactNode }) {
  return <LazyMotion features={domAnimation} strict><MotionConfig reducedMotion="user">{children}</MotionConfig></LazyMotion>;
}

/** Main call to action: liquid glass (styles in .btn.acc) with a springy press. */
export function LiquidLink({ href, className = "", children }: { href: string; className?: string; children: React.ReactNode }) {
  return (
    <m.span className="liq" whileHover={{ scale: 1.035 }} whileTap={{ scale: 0.965 }} transition={{ type: "spring", stiffness: 420, damping: 22 }}>
      <LLink href={href} className={`btn acc ${className}`}>{children}</LLink>
    </m.span>
  );
}
