"use client";

import { useEffect, useRef, useState } from "react";
import { RevealText } from "./Reveal";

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

// 2024 배치 재현: 전부 같은 크기(scale 1)로 촘촘히 겹쳐 늘어서고,
// 바깥으로 갈수록 아래로 처지는(왔다갔다) 물결. 2024 CSS 좌표를 정규화해 사용.
function slot(offset: number, spread = 1) {
  const a = Math.abs(offset);
  if (a > 3) return null;
  const x = offset === 0 ? 0 : Math.sign(offset) * [0, 235, 465, 695][a] * spread;
  const y = offset === 0 ? 0 : offset < 0 ? [0, 4, 40, 80][a] : [0, 30, 30, 70][a];
  const o = [1, 0.95, 0.85, 0.6][a];
  return { x, y, s: 1, o, z: 10 - a };
}

export function Design() {
  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const [compact, setCompact] = useState(false);
  const dragX = useRef<number | null>(null);
  const didDrag = useRef(false);

  // 모바일에선 카드 간격을 좁혀 2~3장 보이게 (데스크톱은 넓은 물결 유지).
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const sync = () => setCompact(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  const move = (direction: number) => setActive((current) => (current + direction + artworks.length) % artworks.length);

  useEffect(() => {
    if (isPaused || isHovered || hasFocus || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) move(1);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [active, hasFocus, isHovered, isPaused]);

  return (
    <section id="design" className="design-section overflow-hidden px-6 py-24 sm:px-10 sm:py-32 lg:px-12">
      <div className="design-container mx-auto w-full max-w-[1200px]">
        <div className="design-header mb-10 grid gap-6 sm:grid-cols-[1fr_auto] sm:items-end">
          <div className="design-header-text">
            <h2 className="design-title font-display text-[clamp(2rem,5.2vw,3.25rem)] font-bold leading-[1.14] tracking-[-0.04em]">
              <RevealText>디자인 아카이브</RevealText>
            </h2>
            <p className="design-desc mt-4 max-w-[52ch] break-keep text-[15px] leading-[1.85] text-muted sm:text-base">
              브랜드부터 포스터, 책, 메뉴판까지. 매체에 맞는 시각 언어를 직접
              설계한 그래픽 디자인 작업들입니다.
            </p>
          </div>
          <p className="design-years font-mono text-xs tracking-[0.08em] text-muted sm:mb-2 sm:text-right">2022 <span className="design-years-dash text-accent">-</span> 2026</p>
        </div>

        <div
          className="design-viewer"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocusCapture={() => setHasFocus(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setHasFocus(false);
          }}
        >
          <div
            className="design-stage relative mx-[-24px] h-[470px] cursor-grab touch-pan-y select-none overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_6%,#000_94%,transparent)] [-webkit-mask-image:linear-gradient(to_right,transparent,#000_6%,#000_94%,transparent)] before:pointer-events-none before:absolute before:left-1/2 before:top-1/2 before:size-[260px] before:-translate-x-1/2 before:-translate-y-1/2 before:rounded-full before:bg-accent/5 before:blur-3xl before:content-[''] active:cursor-grabbing sm:mx-[-40px] sm:h-[620px] sm:before:size-[380px] lg:mx-[-48px]"
            onPointerDown={(event) => {
              dragX.current = event.clientX;
              didDrag.current = false;
            }}
            onPointerMove={(event) => {
              if (dragX.current === null) return;
              const distance = event.clientX - dragX.current;
              if (Math.abs(distance) > 45) {
                move(distance < 0 ? 1 : -1);
                didDrag.current = true;
                dragX.current = null;
              }
            }}
            onPointerUp={() => {
              dragX.current = null;
            }}
            onPointerLeave={() => {
              dragX.current = null;
            }}
          >
            {artworks.map((artwork, index) => {
              const offset = ((index - active + artworks.length + artworks.length / 2) % artworks.length) - artworks.length / 2;
              const p = slot(offset, compact ? 0.56 : 1);
              const visible = p !== null;
              return (
                <button
                  key={artwork.image}
                  type="button"
                  onClick={() => {
                    if (didDrag.current) return;
                    if (offset !== 0) setActive(index);
                  }}
                  aria-label={`${index + 1}번 디자인: ${artwork.title}${offset === 0 ? ", 선택됨" : ", 선택하기"}`}
                  aria-current={offset === 0 ? "true" : undefined}
                  tabIndex={visible ? 0 : -1}
                  className={`design-slide absolute left-1/2 top-1/2 flex h-[360px] w-[146px] items-center justify-center overflow-hidden rounded-xl bg-bg-elev shadow-[0_12px_40px_rgba(20,30,60,0.10)] transition-[transform,opacity,filter] duration-500 ease-out motion-reduce:transition-none sm:h-[505px] sm:w-[205px] ${offset === 0 ? "ring-1 ring-accent/15" : ""} ${visible ? "" : "pointer-events-none"}`}
                  style={{
                    transform: p
                      ? `translate(calc(-50% + ${p.x}px), calc(-50% + ${p.y}px)) scale(${p.s})`
                      : "translate(-50%, -50%) scale(0.7)",
                    opacity: p ? p.o : 0,
                    filter: `${lowerBrightness.has(artwork.image) ? "brightness(.9) contrast(1.05) " : ""}${offset === 0 ? "" : "saturate(.82)"}`.trim() || "none",
                    zIndex: p ? p.z : 0,
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={artwork.image} alt={`${artwork.title} ${artwork.type}`} draggable={false} loading={Math.abs(offset) < 2 ? "eager" : "lazy"} className="design-image h-full w-full object-contain" />
                </button>
              );
            })}
          </div>

          <div className="design-caption -mt-8 text-center sm:-mt-10">
            <p className="design-caption-type font-mono text-[11px] tracking-[0.1em] text-faint">
              {artworks[active].type.toUpperCase()}
            </p>
            <h3 className="design-caption-title mt-1.5 break-keep text-lg font-semibold tracking-[-0.025em] sm:text-xl">
              {artworks[active].title}
            </h3>
          </div>

          <div className="design-controls mt-7 flex items-center justify-between gap-4 border-t border-border pt-5">
            <span className="design-hint font-mono text-[10px] tracking-[0.08em] text-faint">
              DRAG OR SWIPE
            </span>
            <div className="design-nav flex items-center gap-3">
              <span className="design-counter mr-1 font-mono text-xs tabular-nums text-muted">
                {String(active + 1).padStart(2, "0")}
                <span className="design-counter-total text-faint"> / {String(artworks.length).padStart(2, "0")}</span>
              </span>
              <button
                type="button"
                onClick={() => setIsPaused((paused) => !paused)}
                aria-label={isPaused ? "자동 넘김 시작" : "자동 넘김 멈춤"}
                title={isPaused ? "자동 넘김 시작" : "자동 넘김 멈춤"}
                className="design-pause flex size-11 items-center justify-center rounded-full border border-border font-mono text-xs text-muted transition-colors hover:border-accent hover:bg-accent hover:text-accent-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {isPaused ? "▶" : "Ⅱ"}
              </button>
              <button type="button" onClick={() => move(-1)} aria-label="이전 디자인" className="design-prev flex size-11 items-center justify-center rounded-full border border-border text-lg transition-colors hover:border-accent hover:bg-accent hover:text-accent-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">←</button>
              <button type="button" onClick={() => move(1)} aria-label="다음 디자인" className="design-next flex size-11 items-center justify-center rounded-full bg-accent text-lg text-accent-fg transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">→</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
