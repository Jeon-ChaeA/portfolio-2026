import { profile } from "@/lib/profile";
import { NavPill } from "@/components/NavPill";
import { CircleBadge } from "@/components/CircleBadge";

/** F = B+D — 라이트 에디토리얼 + 초대형 아웃라인 레이어드 타입 + 코너라벨 */
export function HeroBD() {
  return (
    <section className="relative flex min-h-[100dvh] flex-col overflow-hidden px-5 py-10">
      <NavPill tone="light" />

      {/* 헤더 라벨 */}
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

      <div className="relative mx-auto flex w-full max-w-6xl flex-1 items-center">
        {/* 플랫 도형 */}
        <div
          className="pointer-events-none absolute left-[1%] top-[24%] h-60 w-60 rounded-full bg-lamp"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute right-[8%] top-[16%] h-24 w-24 rounded-full bg-accent"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-4xl">
          {/* 아웃라인 + 필 레이어드 타입 (yeon식) */}
          <h1 className="text-7xl font-black leading-[0.86] tracking-tight sm:text-8xl md:text-[8.5rem]">
            <span
              className="block"
              style={{ WebkitTextStroke: "2px #1e3a8c", color: "transparent" }}
            >
              기획부터
            </span>
            <span className="block text-accent">배포까지</span>
          </h1>
          <p className="mt-7 font-mono text-lg italic text-fg">
            idea to ship<span className="align-super text-accent">*</span>
          </p>
          <p className="mt-5 max-w-[42ch] leading-relaxed text-muted">
            {profile.tagline}
          </p>
        </div>
      </div>

      {/* 푸터 라벨 */}
      <div className="flex items-center justify-between font-mono text-[0.72rem] tracking-wide text-faint">
        <span>전채아 — Product Engineer</span>
        <span>01</span>
      </div>

      <CircleBadge
        id="badge-f"
        className="absolute bottom-16 right-10 text-fg/70"
      />
    </section>
  );
}
