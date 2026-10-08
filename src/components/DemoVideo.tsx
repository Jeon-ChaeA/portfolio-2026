"use client";

import { useReducedMotion } from "motion/react";

/** 커버용 자동재생 루프 영상. reduced-motion이면 자동재생 대신 재생 컨트롤 노출. */
export function DemoVideo({
  src,
  label,
  className,
}: {
  src: string;
  label: string;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <video
      src={src}
      muted
      loop
      playsInline
      autoPlay={!reduce}
      controls={!!reduce}
      preload="metadata"
      aria-label={label}
      className={className}
    />
  );
}
