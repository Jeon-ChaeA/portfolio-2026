"use client";

import { ReactLenis } from "lenis/react";
import { useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { ScrollProgress } from "./ScrollProgress";

/** 전역 스무스 스크롤(Lenis). reduced-motion이면 네이티브 스크롤로 degrade. */
export function Providers({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <ReactLenis
      root
      options={{ lerp: 0.1, smoothWheel: !reduce, syncTouch: false }}
    >
      <ScrollProgress />
      {children}
    </ReactLenis>
  );
}
