import { profile } from "@/lib/profile";

/** B — 오버사이즈 브러시 타입이 플랫 도형 위에 겹침 (Cecilia 스타일) */
export function HeroOversized() {
  return (
    <section className="relative flex min-h-[100dvh] items-center overflow-hidden px-5 py-24">
      {/* 플랫 도형 */}
      <div
        className="pointer-events-none absolute left-[12%] top-[20%] h-72 w-72 rounded-full bg-lamp"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-[16%] right-[16%] h-44 w-44 rounded-full bg-accent"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-5xl">
        <div className="mb-10 flex items-center justify-between font-mono text-xs tracking-wide text-faint">
          <span>전채아 · PRODUCT ENGINEER</span>
          <span>2026</span>
        </div>
        <h1 className="text-7xl font-black leading-[0.98] tracking-tight text-fg sm:text-8xl md:text-[9rem]">
          기획부터
          <br />
          <span className="text-accent">배포까지</span>
        </h1>
        <p className="mt-10 max-w-[46ch] text-lg leading-relaxed text-muted">
          {profile.tagline}
        </p>
      </div>
    </section>
  );
}
