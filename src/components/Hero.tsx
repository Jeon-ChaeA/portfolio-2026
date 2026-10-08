"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { profile } from "@/lib/profile";
import { NavPill } from "@/components/NavPill";
import { CircleBadge } from "@/components/CircleBadge";
import { LampStage } from "@/components/LampStage";
import { Parallax } from "@/components/Parallax";

function subscribeReducedMotion(onChange: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

/** 확정 히어로: G(다크 에디토리얼) 베이스 + 타이틀 확대 + F의 코너라벨·idea to ship + 라이트/다크. */
export function Hero() {
  const [lampOn, setLampOn] = useState(false);
  const [lampReady, setLampReady] = useState(false);
  const [transitionMs, setTransitionMs] = useState(1300);
  const introDone = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reduceMotion = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
  const durationMs = reduceMotion ? 0 : transitionMs;
  const onLampReady = useCallback(() => setLampReady(true), []);

  useEffect(() => {
    if (!lampReady || introDone.current) return;
    timer.current = setTimeout(() => {
      introDone.current = true;
      setLampOn(true);
    }, reduceMotion ? 0 : 300);
    return () => { if (timer.current) clearTimeout(timer.current); };
  }, [lampReady, reduceMotion]);

  function toggleLamp() {
    // A manual choice takes precedence over the pending entrance animation.
    introDone.current = true;
    if (timer.current) clearTimeout(timer.current);
    setTransitionMs(300);
    setLampOn((on) => !on);
  }
  return (
    <section
      id="top"
      className="hero-section relative flex min-h-[100dvh] flex-col overflow-hidden px-6 pb-6 pt-24 sm:px-10 sm:pb-8 sm:pt-28 lg:px-12 lg:pt-24"
    >
      <NavPill />

      {/* 상단 코너 라벨 (F) */}
      <div className="hero-corner hero-corner-top mx-auto flex w-full max-w-[1280px] items-start justify-between font-mono text-[10px] leading-[1.8] tracking-[0.06em] text-muted sm:text-xs">
        <span>
          <strong className="hero-name font-sans text-[15px] font-semibold tracking-normal text-fg sm:text-base">전채아</strong>
          <br />
          PRODUCT ENGINEER
        </span>
        <span className="hero-corner-meta text-right">
          2026
          <br />
          SEJONG, KR
        </span>
      </div>

      <div className="hero-main mx-auto grid w-full max-w-[1200px] flex-1 items-center gap-5 pb-5 pt-9 sm:gap-8 sm:py-12 lg:grid-cols-12 lg:gap-8 lg:py-10 xl:gap-12">
        <div className="hero-copy min-w-0 lg:col-span-7">
          <h1
            data-lamp={lampOn ? "on" : "off"}
            className="hero-headline font-display rise inline-flex max-w-full items-stretch whitespace-nowrap text-[clamp(1.6rem,8.2vw,3.4rem)] font-bold leading-[1.08] tracking-[-0.04em] transition-colors sm:text-[3.5rem] md:text-[4rem] lg:text-[clamp(3.25rem,5.3vw,5rem)]"
            style={{ animationDelay: "60ms", transitionDuration: `${durationMs}ms`, transitionTimingFunction: "linear" }}
          >
            <span className="hero-headline-copy">I turn ideas</span><span style={{ transitionDuration: `${durationMs}ms`, transitionTimingFunction: "linear" }} className="hero-headline-on transition-colors motion-reduce:transition-none">on.</span>
          </h1>

          <p
            className="hero-subhead rise mt-5 font-mono text-[15px] italic leading-relaxed tracking-[-0.02em] text-fg sm:text-lg lg:mt-6 lg:text-xl"
            style={{ animationDelay: "140ms" }}
          >
            from design to launch
          </p>

          <div
            className="hero-meta rise mt-5 inline-flex max-w-full flex-wrap items-center gap-x-3 gap-y-1 rounded-full border border-border bg-fg/[0.04] px-3.5 py-2 font-mono text-[10px] leading-5 text-muted backdrop-blur min-[375px]:text-[11px] sm:mt-6 sm:gap-x-5 sm:px-5 sm:py-2.5 sm:text-xs"
            style={{ animationDelay: "210ms" }}
          >
            <span className="hero-meta-item text-fg">VOL.02</span>
            <span className="font-sans tracking-[-0.01em]">기획 디자인 구현 자동화</span>
            <span className="hero-meta-item text-fg">2026</span>
          </div>

          <p
            className="hero-tagline rise mt-6 max-w-[36rem] whitespace-pre-line break-keep text-[15px] leading-[1.85] tracking-[-0.025em] text-muted sm:mt-8 sm:text-base lg:text-[17px] xl:text-lg"
            style={{ animationDelay: "280ms" }}
          >
            {profile.tagline.split(/(디자인 경험|실제로 쓰이는 AI 제품|기획부터 구현과 배포|전채아)/g).map((text, index) =>
              index % 2 === 1 ? (
                <strong key={index} className={`hero-tagline-em font-semibold ${text === profile.name ? "text-accent" : "text-fg"}`}>
                  {text}
                </strong>
              ) : text,
            )}
          </p>

          <div
            className="hero-actions rise mt-5 flex flex-wrap items-center gap-x-7 gap-y-2 sm:mt-7 sm:gap-x-9"
            style={{ animationDelay: "350ms" }}
          >
            <a
              href="#work"
              className="hero-cta group inline-flex min-h-12 items-center gap-2.5 text-[15px] font-medium leading-6 tracking-[-0.015em] text-fg underline decoration-border-strong underline-offset-8 transition-colors hover:text-accent hover:decoration-accent sm:text-base"
            >
              작업 보기
              <span aria-hidden="true" className="hero-cta-arrow transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none">↗</span>
            </a>
            <a
              href="#demo"
              className="hero-cta group inline-flex min-h-12 items-center gap-2.5 text-[15px] font-medium leading-6 tracking-[-0.015em] text-fg underline decoration-border-strong underline-offset-8 transition-colors hover:text-accent hover:decoration-accent sm:text-base"
            >
              AI 데모 써보기
              <span aria-hidden="true" className="hero-cta-arrow transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none">↗</span>
            </a>
          </div>
        </div>

        {/* 램프 3D (드래그로 회전) */}
        <div className="hero-lamp mx-auto w-full max-w-[420px] min-w-0 lg:col-span-5 lg:max-w-none">
          <Parallax amount={26}>
            <LampStage isOn={lampOn} durationMs={durationMs} onModelReady={onLampReady} onToggle={toggleLamp} />
          </Parallax>
        </div>
      </div>

      {/* 하단 코너 라벨 (F) */}
      <div className="hero-corner hero-corner-bottom mx-auto flex w-full max-w-[1280px] items-center justify-end font-mono text-[11px] tracking-wide text-muted">
        <span>01</span>
      </div>

      <CircleBadge
        id="hero-badge"
        className="hero-badge absolute bottom-16 right-8 hidden text-fg/60 xl:block"
      />
    </section>
  );
}
