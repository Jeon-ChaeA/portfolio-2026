"use client";

import { motion, useInView } from "motion/react";
import { useRef, type ReactNode } from "react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

const FROM = {
  up: { opacity: 0, y: 24, filter: "blur(6px)" },
  left: { opacity: 0, x: -36, filter: "blur(6px)" },
  scale: { opacity: 0, scale: 0.94, filter: "blur(6px)" },
} as const;

/** 뷰포트 진입 시 한 번 리빌. from으로 결을 바꿔 단조로움을 깸. reduced-motion이면 즉시 표시. */
export function Reveal({
  children,
  delay = 0,
  from = "up",
  className,
}: {
  children: ReactNode;
  delay?: number;
  from?: keyof typeof FROM;
  className?: string;
}) {
  const reduce = usePrefersReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : FROM[from]}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.3 }}
      transition={reduce ? { duration: 0 } : { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

/**
 * 제목용 마스크 라이즈. 글자가 아래에서 밀려 올라옴(키네틱 타이포).
 * reduced-motion이면 그냥 표시. 한 줄 제목에 쓰세요.
 */
export function RevealText({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = usePrefersReducedMotion();
  // 관찰은 "잘리지 않는 바깥 마스크"에서. (안쪽 글자는 110% 내려가 overflow로 잘려서 직접 관찰 불가)
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  return (
    <span ref={ref} className={`inline-block overflow-hidden pb-[0.2em] -mb-[0.2em] align-bottom ${className ?? ""}`}>
      <motion.span
        className="reveal-text-inner inline-block"
        initial={reduce ? false : { y: "110%" }}
        animate={reduce || inView ? { y: 0 } : undefined}
        transition={reduce ? { duration: 0 } : { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.span>
    </span>
  );
}
