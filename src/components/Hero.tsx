import { profile } from "@/lib/profile";

export function Hero() {
  return (
    <section
      id="top"
      className="mx-auto flex min-h-[100dvh] max-w-6xl flex-col justify-center px-5 pt-24 pb-16"
    >
      {profile.available && (
        <div
          className="rise mb-8 flex w-fit items-center gap-2 rounded-full border border-border px-3 py-1 font-mono text-xs text-muted"
          style={{ animationDelay: "0ms" }}
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
          </span>
          구직 중 · {profile.role}
        </div>
      )}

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
