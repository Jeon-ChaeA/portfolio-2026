import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { caseStudies } from "@/lib/profile";
import { Reveal } from "./Reveal";

export function Work() {
  return (
    <section id="work" className="mx-auto max-w-6xl px-5 py-28 md:py-36">
      {/* 섹션 헤더 */}
      <div className="mb-16 flex items-end justify-between border-b border-border pb-6">
        <h2 className="text-4xl font-black tracking-tight sm:text-5xl">
          선택한 작업
        </h2>
        <span className="hidden font-mono text-xs tracking-wide text-faint sm:block">
          SELECTED WORK / 002
        </span>
      </div>

      <div className="space-y-24 md:space-y-32">
        {caseStudies.map((c, i) => {
          const imgRight = i % 2 === 1;
          return (
            <Reveal key={c.id} delay={i * 0.04}>
              <article className="grid gap-8 md:grid-cols-12 md:gap-12">
                {/* 이미지 */}
                <div
                  className={`order-2 md:col-span-6 ${
                    imgRight ? "md:order-2" : "md:order-1"
                  }`}
                >
                  {/* TODO: picsum → public/ 실제 스크린샷으로 교체 */}
                  <img
                    src={c.thumb}
                    alt={`${c.title} 미리보기`}
                    loading="lazy"
                    className="aspect-[4/3] w-full rounded-2xl border border-border object-cover"
                  />
                </div>

                {/* 내용 */}
                <div
                  className={`order-1 flex flex-col justify-center md:col-span-6 ${
                    imgRight ? "md:order-1" : "md:order-2"
                  }`}
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-sm text-accent">
                      {c.index}
                    </span>
                    <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">
                      {c.href ? (
                        <a
                          href={c.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 transition-colors hover:text-accent"
                        >
                          {c.title}
                          <ArrowUpRight size={20} className="text-faint" />
                        </a>
                      ) : (
                        c.title
                      )}
                    </h3>
                  </div>

                  <p className="mt-4 max-w-[52ch] leading-relaxed text-muted">
                    {c.summary}
                  </p>

                  <dl className="mt-7 space-y-3 border-t border-border pt-6 text-sm">
                    <div className="flex gap-4">
                      <dt className="w-20 shrink-0 font-mono text-xs text-faint">
                        역할
                      </dt>
                      <dd className="text-muted">{c.role}</dd>
                    </div>
                    <div className="flex gap-4">
                      <dt className="w-20 shrink-0 font-mono text-xs text-faint">
                        기술 선택
                      </dt>
                      <dd className="text-muted">{c.decision}</dd>
                    </div>
                    <div className="flex gap-4">
                      <dt className="w-20 shrink-0 font-mono text-xs text-faint">
                        결과
                      </dt>
                      <dd className="font-semibold text-accent">{c.result}</dd>
                    </div>
                  </dl>

                  <ul className="mt-6 flex flex-wrap gap-2">
                    {c.stack.map((s) => (
                      <li
                        key={s}
                        className="rounded-md border border-border px-2.5 py-1 font-mono text-xs text-faint"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
