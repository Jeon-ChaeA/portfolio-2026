import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { caseStudies } from "@/lib/profile";
import { Reveal } from "./Reveal";

export function Work() {
  return (
    <section id="work" className="mx-auto max-w-6xl px-5 py-28">
      <h2 className="mb-14 text-3xl font-semibold tracking-tight sm:text-4xl">
        선택한 작업
      </h2>

      <div className="divide-y divide-border border-y border-border">
        {caseStudies.map((c, i) => (
          <Reveal key={c.id} delay={i * 0.05}>
            <article className="grid gap-8 py-12 md:grid-cols-12 md:gap-10">
              <div className="md:col-span-7">
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-sm text-faint">{c.index}</span>
                  <h3 className="text-2xl font-medium tracking-tight">
                    {c.href ? (
                      <a
                        href={c.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 transition-colors hover:text-accent"
                      >
                        {c.title}
                        <ArrowUpRight size={18} className="text-faint" />
                      </a>
                    ) : (
                      c.title
                    )}
                  </h3>
                </div>

                <p className="mt-4 max-w-[52ch] leading-relaxed text-muted">
                  {c.summary}
                </p>

                <dl className="mt-6 space-y-3 text-sm">
                  <div className="flex gap-3">
                    <dt className="w-20 shrink-0 font-mono text-xs text-faint">
                      역할
                    </dt>
                    <dd className="text-muted">{c.role}</dd>
                  </div>
                  <div className="flex gap-3">
                    <dt className="w-20 shrink-0 font-mono text-xs text-faint">
                      기술 선택
                    </dt>
                    <dd className="text-muted">{c.decision}</dd>
                  </div>
                  <div className="flex gap-3">
                    <dt className="w-20 shrink-0 font-mono text-xs text-faint">
                      결과
                    </dt>
                    <dd className="font-medium text-accent">{c.result}</dd>
                  </div>
                </dl>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {c.stack.map((s) => (
                    <li
                      key={s}
                      className="rounded-md border border-border px-2 py-0.5 font-mono text-xs text-faint"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="md:col-span-5">
                {/* TODO: picsum 자리표시 → public/ 의 실제 스크린샷으로 교체 */}
                <img
                  src={c.thumb}
                  alt={`${c.title} 미리보기`}
                  loading="lazy"
                  className="aspect-[3/2] w-full rounded-xl border border-border object-cover"
                />
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
