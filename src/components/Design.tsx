"use client";

import { useEffect, useState } from "react";

const artworks = [
  ["Brand Design", "손의손"],
  ["Leaflet Design", "러쉬"],
  ["MiniBook Design", "02:24"],
  ["Magazine Design", "조말론"],
  ["Poster Design", "크루엘라"],
  ["Book Cover Design", "어서오세요 휴담동서점입니다"],
  ["Logo Design", "도담종합건설"],
  ["Guidebook Design", "오늘은 후쿠오카"],
  ["Poster Design", "DMF"],
  ["Poster Design", "시인의 바다"],
  ["Brand Design", "JSPARK"],
  ["Banner Design", "더다믐"],
  ["Logo Design", "PLAY"],
  ["Recipe Book Design", "자취생의 집밥"],
  ["Poster Design", "크루아상 포레"],
  ["Menu Board Design", "범가네"],
  ["Brochure Design", "훼미리푸드"],
  ["Menu Board Design", "털보네바베큐"],
  ["Banner Design", "아르케"],
  ["Logo Design", "DINO"],
  ["Banner Design", "호박꽃마차"],
  ["Poster Design", "E-Sports"],
].map(([type, title], index) => ({
  type,
  title,
  image: `/design/design-${String(index + 1).padStart(2, "0")}.webp`,
}));

artworks.push(
  { type: "Festival Photo Frame", title: "청춘예찬 네컷프레임", image: "/design/design-23.webp" },
  { type: "Year-end Event Poster", title: "RCM 송년의 밤", image: "/design/design-24.webp" },
  { type: "Festival Photo Frame", title: "한국전통문화대학교 한울제 네컷프레임", image: "/design/design-25.webp" },
  { type: "Symbol Mark", title: "요인 심볼", image: "/design/design-26.webp" },
);

const lowerBrightness = new Set(["/design/design-02.webp", "/design/design-08.webp", "/design/design-09.webp", "/design/design-20.webp", "/design/design-22.webp"]);

export function Design() {
  const [active, setActive] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const move = (direction: number) => setActive((current) => (current + direction + artworks.length) % artworks.length);

  useEffect(() => {
    if (isPaused || isHovered || hasFocus || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) move(1);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [active, hasFocus, isHovered, isPaused]);

  return (
    <section id="design" className="scroll-mt-24 overflow-hidden px-6 py-24 sm:px-10 sm:py-32 lg:px-12">
      <div className="mx-auto w-full max-w-[1200px]">
        <div className="flex items-end justify-between gap-6 border-b border-border pb-6">
          <div>
            <p className="mb-3 font-mono text-[10px] tracking-[0.12em] text-muted sm:text-xs">VISUAL DESIGN / SELECTED ARCHIVE</p>
            <h2 className="text-[clamp(2rem,5.2vw,3.25rem)] font-black leading-[1.04] tracking-[-0.04em]">디자인 아카이브</h2>
          </div>
          <span className="hidden shrink-0 font-mono text-xs tracking-[0.06em] text-muted sm:block">2022 — 2026</span>
        </div>

        <div className="mt-7 flex flex-col justify-between gap-3 sm:mt-8 sm:flex-row sm:items-end">
          <p className="max-w-[58ch] break-keep text-[15px] leading-[1.85] text-muted sm:text-base">
            브랜드와 매체에 맞는 시각 언어를 고민해 온 그래픽 디자인 작업을 모았습니다.
          </p>
          <span className="shrink-0 font-mono text-[10px] tracking-wide text-faint">GRAPHIC · BRAND · EDITORIAL</span>
        </div>

        <div
          className="mt-14 sm:mt-16"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocusCapture={() => setHasFocus(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setHasFocus(false);
          }}
        >
          <div className="flex items-center justify-between border-b border-border pb-4">
            <div className="flex min-w-0 items-baseline gap-3 sm:gap-4">
              <span className="font-mono text-sm font-medium tabular-nums text-accent sm:text-base">{String(active + 1).padStart(2, "0")}</span>
              <h3 className="truncate text-base font-semibold tracking-[-0.025em] sm:text-lg">{artworks[active].title}</h3>
            </div>
            <span className="ml-4 shrink-0 font-mono text-[9px] tracking-[0.08em] text-faint sm:text-[10px]">{artworks[active].type.toUpperCase()}</span>
          </div>

          <div
            className="relative mx-[-24px] mt-6 h-[470px] touch-pan-y select-none overflow-hidden before:pointer-events-none before:absolute before:left-1/2 before:top-1/2 before:size-[260px] before:-translate-x-1/2 before:-translate-y-1/2 before:rounded-full before:bg-accent/5 before:blur-3xl before:content-[''] sm:mx-[-40px] sm:h-[620px] sm:before:size-[380px] lg:mx-[-48px]"
            onTouchStart={(event) => setTouchStart(event.touches[0].clientX)}
            onTouchEnd={(event) => {
              if (touchStart === null) return;
              const distance = event.changedTouches[0].clientX - touchStart;
              if (Math.abs(distance) > 45) move(distance < 0 ? 1 : -1);
              setTouchStart(null);
            }}
          >
            {artworks.map((artwork, index) => {
              const offset = ((index - active + artworks.length + artworks.length / 2) % artworks.length) - artworks.length / 2;
              const visible = Math.abs(offset) <= 2;
              return (
                <button
                  key={artwork.image}
                  type="button"
                  onClick={() => (offset === 0 ? undefined : setActive(index))}
                  aria-label={`${index + 1}번 디자인: ${artwork.title}${offset === 0 ? ", 선택됨" : ", 선택하기"}`}
                  aria-current={offset === 0 ? "true" : undefined}
                  tabIndex={visible ? 0 : -1}
                  className={`absolute left-1/2 top-1/2 flex h-[360px] w-[146px] items-center justify-center overflow-hidden rounded-xl bg-surface shadow-[0_12px_40px_rgba(20,30,60,0.10)] transition-[transform,opacity,filter] duration-500 ease-out motion-reduce:transition-none sm:h-[505px] sm:w-[205px] ${offset === 0 ? "ring-1 ring-accent/15" : ""} ${visible ? "" : "pointer-events-none opacity-0"}`}
                  style={{
                    transform: `translate(calc(-50% + ${offset * 13}vw), -50%) scale(${offset === 0 ? 1 : 0.88})`,
                    opacity: offset === 0 ? 1 : Math.abs(offset) === 1 ? 0.72 : 0.46,
                    filter: `${lowerBrightness.has(artwork.image) ? "brightness(.76) contrast(1.1) " : ""}${offset === 0 ? "" : "saturate(.82)"}`.trim() || "none",
                    zIndex: 10 - Math.abs(offset),
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={artwork.image} alt={`${artwork.title} ${artwork.type}`} draggable={false} loading={Math.abs(offset) < 2 ? "eager" : "lazy"} className="h-full w-full object-contain" />
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between border-t border-border pt-5">
            <span className="font-mono text-[10px] tracking-[0.08em] text-faint">DRAG OR SWIPE TO EXPLORE</span>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setIsPaused((paused) => !paused)}
                aria-label={isPaused ? "자동 넘김 시작" : "자동 넘김 멈춤"}
                title={isPaused ? "자동 넘김 시작" : "자동 넘김 멈춤"}
                className="flex size-10 items-center justify-center rounded-full border border-border font-mono text-xs text-muted transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {isPaused ? "▶" : "Ⅱ"}
              </button>
              <span className="font-mono text-xs tabular-nums text-muted">{String(active + 1).padStart(2, "0")} <span className="text-faint">/ {String(artworks.length).padStart(2, "0")}</span></span>
              <button type="button" onClick={() => move(-1)} aria-label="이전 디자인" className="flex size-10 items-center justify-center rounded-full border border-border text-lg transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">←</button>
              <button type="button" onClick={() => move(1)} aria-label="다음 디자인" className="flex size-10 items-center justify-center rounded-full bg-accent text-lg text-white transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">→</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
