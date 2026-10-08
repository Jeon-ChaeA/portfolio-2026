"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef, type ReactNode } from "react";

/** 뷰포트에 들어올 때 한 번 페이드업(+살짝 블러). reduced-motion이면 즉시 표시. */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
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
  const reduce = useReducedMotion();
  // 관찰은 "잘리지 않는 바깥 마스크"에서. (안쪽 글자는 110% 내려가 overflow로 잘려서 직접 관찰 불가)
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  if (reduce) return <span className={className}>{children}</span>;
  return (
    <span ref={ref} className={`inline-block overflow-hidden pb-[0.2em] -mb-[0.2em] align-bottom ${className ?? ""}`}>
      <motion.span
        className="inline-block"
        initial={{ y: "110%" }}
        animate={inView ? { y: 0 } : undefined}
        transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.span>
    </span>
  );
}
