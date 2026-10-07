import { profile } from "@/lib/profile";
import { NavPill } from "@/components/NavPill";
import { CircleBadge } from "@/components/CircleBadge";

/** G = C+D — 다크 에디토리얼 + 글래스 pill + 플랫 도형 */
export function HeroCD() {
  return (
    <section
      className="relative flex min-h-[100dvh] flex-col overflow-hidden px-5 py-10"
      style={{ backgroundColor: "#141318", color: "#f4f2ec" }}
    >
      <NavPill tone="dark" />

      <div className="flex items-start justify-between pt-14 font-mono text-[0.72rem] tracking-wide text-white/40">
        <span>전채아 — PRODUCT ENGINEER</span>
        <span>SEOUL · 2026</span>
      </div>

      <div className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-10 md:grid-cols-12">
        <div className="md:col-span-7">
          <h1 className="text-6xl font-black leading-[1.02] tracking-tight sm:text-7xl">
            기획부터
            <br />
            <span style={{ color: "#fdd04f" }}>배포까지</span>
          </h1>
          <div className="mt-8 inline-flex flex-wrap items-center gap-6 rounded-full border border-white/15 bg-white/5 px-6 py-2.5 font-mono text-sm backdrop-blur">
            <span>VOL.01</span>
            <span className="text-white/45">기획 · 디자인 · 구현 · 자동화</span>
            <span>2026</span>
          </div>
          <p className="mt-7 max-w-[44ch] leading-relaxed text-white/65">
            {profile.tagline}
          </p>
        </div>

        {/* 플랫 도형 */}
        <div className="relative flex min-h-[260px] items-center justify-center md:col-span-5">
          <div className="h-52 w-52 rounded-full bg-accent" aria-hidden="true" />
          <span
            className="absolute right-4 text-[9rem] leading-none"
            style={{ color: "#fdd04f" }}
            aria-hidden="true"
          >
            *
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between font-mono text-[0.72rem] tracking-wide text-white/40">
        <span>전채아 — Product Engineer</span>
        <span>01</span>
      </div>

      <CircleBadge
        id="badge-g"
        className="absolute bottom-16 right-10 text-white/60"
      />
    </section>
  );
}
