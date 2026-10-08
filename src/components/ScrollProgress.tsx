"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

/** 상단 얇은 스크롤 진행 바. 읽는 위치 피드백용. reduced-motion이면 스프링 없이 즉시 반영. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const reduce = useReducedMotion();
  const spring = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.3,
  });
  const scaleX = reduce ? scrollYProgress : spring;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="scroll-progress pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-accent"
    />
  );
}
