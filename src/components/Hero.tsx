import { profile } from "@/lib/profile";

export function Hero() {
  return (
    <section
      id="top"
      className="mx-auto flex min-h-[100dvh] max-w-6xl flex-col justify-center px-5 pt-24 pb-16"
    >
      <p
        className="rise mb-6 font-mono text-sm tracking-wide text-muted"
        style={{ animationDelay: "0ms" }}
      >
        {profile.role}
      </p>

      <h1
        className="rise max-w-[18ch] text-balance text-[2.6rem] font-semibold leading-[1.06] tracking-tight sm:text-6xl md:text-7xl"
        style={{ animationDelay: "90ms" }}
      >
        기획·디자인·구현·자동화를
        <br />
        <span className="text-accent">혼자 end-to-end로.</span>
      </h1>

      <p
        className="rise mt-7 max-w-[46ch] text-lg leading-relaxed text-muted"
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
          className="rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-accent-fg transition-transform active:scale-[0.98]"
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
    </section>
  );
}
