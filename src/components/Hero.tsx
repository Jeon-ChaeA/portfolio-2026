import { profile } from "@/lib/profile";
import { NavPill } from "@/components/NavPill";
import { CircleBadge } from "@/components/CircleBadge";
import { LampStage } from "@/components/LampStage";

/** 확정 히어로: G(다크 에디토리얼) 베이스 + 타이틀 확대 + F의 코너라벨·idea to ship + 라이트/다크. */
export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100dvh] flex-col overflow-hidden px-5 py-10"
    >
      <NavPill />

      {/* 상단 코너 라벨 (F) */}
      <div className="flex items-start justify-between pt-14 font-mono text-[0.72rem] tracking-wide text-faint">
        <span>
          전채아
          <br />
          PRODUCT ENGINEER
        </span>
        <span className="text-right">
          2026
          <br />
          SEOUL, KR
        </span>
      </div>

      <div className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-10 py-8 md:grid-cols-12">
        <div className="md:col-span-7">
          <h1
            className="rise whitespace-nowrap text-[1.9rem] font-black leading-none tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
            style={{ animationDelay: "60ms" }}
          >
            I turn ideas <span className="text-accent">on.</span>
          </h1>

          {/* end to end (F) */}
          <p
            className="rise mt-7 font-mono text-lg italic text-fg"
            style={{ animationDelay: "140ms" }}
          >
            end to end<span className="align-super text-accent">*</span>
          </p>

          {/* 글래스 pill (G) */}
          <div
            className="rise mt-7 inline-flex flex-wrap items-center gap-5 rounded-full border border-border bg-fg/[0.04] px-5 py-2 font-mono text-xs text-muted backdrop-blur sm:text-sm"
            style={{ animationDelay: "210ms" }}
          >
            <span className="text-fg">VOL.01</span>
            <span>기획 · 디자인 · 구현 · 자동화</span>
            <span className="text-fg">2026</span>
          </div>

          <p
            className="rise mt-7 max-w-[46ch] whitespace-pre-line leading-relaxed text-muted"
            style={{ animationDelay: "280ms" }}
          >
            {profile.tagline}
          </p>

          <div
            className="rise mt-8 flex flex-wrap items-center gap-3"
            style={{ animationDelay: "350ms" }}
          >
            <a
              href="#work"
              className="rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-accent-fg transition-colors hover:bg-accent-hover"
            >
              작업 보기
            </a>
            <a
              href="#demo"
              className="rounded-full border border-border-strong px-5 py-2.5 text-sm font-medium text-fg transition-colors hover:border-accent hover:text-accent"
            >
              AI 데모 써보기
            </a>
          </div>
        </div>

        {/* 램프 3D (드래그로 회전) */}
        <div className="md:col-span-5">
          <LampStage />
        </div>
      </div>

      {/* 하단 코너 라벨 (F) */}
      <div className="flex items-center justify-end font-mono text-[0.72rem] tracking-wide text-faint">
        <span>01</span>
      </div>

      <CircleBadge
        id="hero-badge"
        className="absolute bottom-20 right-8 text-fg/60"
      />
    </section>
  );
}
