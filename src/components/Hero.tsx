import Image from "next/image";
import { profile } from "@/lib/profile";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto grid min-h-[100dvh] max-w-6xl grid-cols-1 items-center gap-6 px-5 pt-24 pb-16 md:grid-cols-12 md:gap-10">
        {/* 텍스트 */}
        <div className="relative z-10 order-2 md:order-1 md:col-span-7">
          <p
            className="rise mb-6 font-mono text-sm italic tracking-wide text-muted"
            style={{ animationDelay: "0ms" }}
          >
            Product Engineer
          </p>

          <h1 className="sr-only">
            기획부터 배포까지 혼자 만드는 프로덕트 엔지니어, 전채아
          </h1>
          {/* 투사회보체 아웃라인(이미지). 실제 텍스트는 위 sr-only h1이 담당. */}
          <div
            className="rise hero-title w-full max-w-[20rem] sm:max-w-[24rem] md:max-w-[28rem]"
            role="img"
            aria-label="기획부터 배포까지"
            style={{ animationDelay: "90ms" }}
          />

          <p
            className="rise mt-8 max-w-[44ch] text-lg leading-relaxed text-muted"
            style={{ animationDelay: "180ms" }}
          >
            {profile.tagline}
          </p>

          <div
            className="rise mt-10 flex flex-wrap items-center gap-3"
            style={{ animationDelay: "270ms" }}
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

        {/* 램프 — 왼쪽(텍스트)을 비춤 */}
        <div className="relative order-1 md:order-2 md:col-span-5">
          <div
            className="lamp-glow lamp-on pointer-events-none absolute left-0 top-[18%] h-[55%] w-[85%]"
            aria-hidden="true"
          />
          <Image
            src="/lamp.png"
            alt=""
            width={1920}
            height={1080}
            priority
            sizes="(max-width: 768px) 60vw, 40vw"
            className="lamp-img relative mx-auto w-[62%] max-w-xs md:w-full md:max-w-none"
          />
        </div>
      </div>
    </section>
  );
}
