import { profile } from "@/lib/profile";

/** C — 다크 볼드 (Logofolio 스타일): 어두운 배경 + 크림 브러시 + 글래스 pill */
export function HeroDark() {
  return (
    <section
      className="relative flex min-h-[100dvh] flex-col justify-center overflow-hidden px-5 py-24"
      style={{ backgroundColor: "#141318", color: "#f4f2ec" }}
    >
      <div className="mx-auto w-full max-w-5xl">
        <div className="mb-10 flex items-center justify-between font-mono text-xs tracking-wide text-white/45">
          <span>전채아 — PRODUCT ENGINEER</span>
          <span>SEOUL · 2026</span>
        </div>

        <div className="relative">
          <h1 className="text-center text-6xl font-black leading-[1.02] tracking-tight sm:text-8xl">
            기획부터{" "}
            <span style={{ color: "#fdd04f" }}>배포까지</span>
          </h1>
          {/* 램프빛 플랫 포인트 */}
          <div
            className="pointer-events-none absolute -right-4 -top-4 h-16 w-16 rounded-full"
            style={{ backgroundColor: "#fdd04f" }}
            aria-hidden="true"
          />
        </div>

        {/* 글래스 pill */}
        <div className="mt-10 flex justify-center">
          <div className="flex items-center gap-10 rounded-full border border-white/15 bg-white/5 px-6 py-2.5 font-mono text-sm backdrop-blur">
            <span>VOL.01</span>
            <span className="text-white/45">기획 · 디자인 · 구현 · 자동화</span>
            <span>2026</span>
          </div>
        </div>

        <p className="mx-auto mt-10 max-w-[46ch] text-center text-lg leading-relaxed text-white/70">
          {profile.tagline}
        </p>
      </div>
    </section>
  );
}
