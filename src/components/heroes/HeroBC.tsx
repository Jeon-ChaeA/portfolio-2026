import { profile } from "@/lib/profile";
import { NavPill } from "@/components/NavPill";
import { CircleBadge } from "@/components/CircleBadge";

/** E = B+C — 다크 + 초대형 타입 + 플랫 도형 + 글래스 pill */
export function HeroBC() {
  return (
    <section
      className="relative flex min-h-[100dvh] items-center overflow-hidden px-5 py-24"
      style={{ backgroundColor: "#141318", color: "#f4f2ec" }}
    >
      <NavPill tone="dark" />
      <CircleBadge id="badge-e" className="absolute bottom-10 right-10 text-white/70" />
      {/* 코발트 원(타이틀 뒤) + 옐로우 점(여백) */}
      <div
        className="pointer-events-none absolute left-[6%] top-[28%] h-72 w-72 rounded-full bg-accent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-[14%] top-[34%] h-20 w-20 rounded-full"
        style={{ backgroundColor: "#fdd04f" }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-5xl">
        <div className="mb-10 flex items-center justify-between font-mono text-xs tracking-wide text-white/45">
          <span>전채아 · PRODUCT ENGINEER</span>
          <span>SEOUL · 2026</span>
        </div>

        <h1 className="text-7xl font-black leading-[0.98] tracking-tight sm:text-8xl md:text-[8.5rem]">
          기획부터
          <br />
          <span style={{ color: "#fdd04f" }}>배포까지</span>
        </h1>

        <div className="mt-9 inline-flex flex-wrap items-center gap-6 rounded-full border border-white/15 bg-white/5 px-6 py-2.5 font-mono text-sm backdrop-blur sm:gap-8">
          <span>VOL.01</span>
          <span className="text-white/45">기획 · 디자인 · 구현 · 자동화</span>
          <span>2026</span>
        </div>

        <p className="mt-8 max-w-[46ch] text-lg leading-relaxed text-white/65">
          {profile.tagline}
        </p>
      </div>
    </section>
  );
}
