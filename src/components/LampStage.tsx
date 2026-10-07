"use client";

import dynamic from "next/dynamic";
import { useReducedMotion } from "motion/react";

/** 3D 로딩/감소모션 폴백 — 플랫 도형 */
function Shapes() {
  return (
    <div className="relative flex h-full min-h-[320px] items-center justify-center">
      <div className="h-56 w-56 rounded-full bg-accent" aria-hidden="true" />
      <span
        className="absolute right-2 text-[9rem] leading-none"
        style={{ color: "var(--lamp)" }}
        aria-hidden="true"
      >
        *
      </span>
    </div>
  );
}

const LampCanvas = dynamic(() => import("./LampCanvas"), {
  ssr: false,
  loading: () => <Shapes />,
});

export function LampStage() {
  const reduce = useReducedMotion();
  if (reduce) return <Shapes />;
  return (
    <div className="relative h-[60vh] min-h-[420px] w-full cursor-grab touch-none active:cursor-grabbing">
      <LampCanvas />
    </div>
  );
}
