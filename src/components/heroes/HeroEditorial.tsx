import { profile } from "@/lib/profile";

/** D — 에디토리얼 믹스 (Chan Eun "Solid·Juicy" 스타일): 넓은 여백 + 브러시 + EB Garamond + 플랫 도형 */
export function HeroEditorial() {
  return (
    <section className="relative flex min-h-[100dvh] flex-col px-5 py-10">
      {/* 헤더 라벨 */}
      <div className="flex items-center justify-between font-mono text-[0.7rem] font-medium tracking-wide text-faint">
        <span>Cover</span>
        <span>Introduction</span>
      </div>

      <div className="mx-auto flex w-full max-w-6xl flex-1 items-center">
        <div className="grid w-full grid-cols-1 items-center gap-12 md:grid-cols-12">
          {/* 타입 */}
          <div className="md:col-span-7">
            <h1 className="text-6xl font-black leading-[1.05] tracking-tight text-fg sm:text-7xl">
              기획부터
              <br />
              <span className="text-accent">배포까지</span>
            </h1>
            <p className="mt-6 font-mono text-xl italic text-fg">
              idea to ship<span className="align-super text-accent">*</span>
            </p>
            <p className="mt-6 max-w-[40ch] leading-relaxed text-muted">
              {profile.tagline}
            </p>
          </div>

          {/* 플랫 도형 */}
          <div className="relative flex min-h-[260px] items-center justify-center md:col-span-5">
            <div
              className="h-52 w-52 rounded-full"
              style={{ backgroundColor: "#c9d6cf" }}
              aria-hidden="true"
            />
            <span
              className="absolute right-6 text-[9rem] leading-none text-accent"
              aria-hidden="true"
            >
              *
            </span>
            <div
              className="absolute bottom-6 left-10 h-10 w-10 rounded-full bg-lamp"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      {/* 푸터 라벨 */}
      <div className="flex items-center justify-between font-mono text-[0.7rem] font-medium tracking-wide text-faint">
        <span>전채아 — Product Engineer</span>
        <span>01</span>
      </div>
    </section>
  );
}
