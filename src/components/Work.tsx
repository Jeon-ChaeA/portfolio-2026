import { caseStudies } from "@/lib/profile";
import { Reveal } from "./Reveal";
import { WorkArtwork } from "./WorkArtwork";

export function Work() {
  return (
    <section
      id="work"
      className="work-section scroll-mt-24 px-6 py-24 sm:px-10 sm:py-32 lg:px-12"
    >
      <div className="work-container mx-auto w-full max-w-[1200px]">
        {/* 헤더 */}
        <div className="work-header flex items-end justify-between gap-6 border-b border-border pb-6">
          <h2 className="work-title text-[clamp(2rem,5.2vw,3.25rem)] font-black leading-[1.04] tracking-[-0.04em]">
            선택한 작업
          </h2>
          <span className="work-eyebrow hidden shrink-0 font-mono text-xs tracking-[0.06em] text-muted sm:block">
            SELECTED WORK
          </span>
        </div>

        <div className="work-list mt-16 space-y-20 sm:space-y-28">
          {caseStudies.map((c, i) => {
            const imgRight = i % 2 === 1;
            return (
              <Reveal key={c.id} delay={i * 0.04}>
                <article className="work-item grid gap-7 lg:grid-cols-12 lg:gap-12">
                  {/* 이미지 */}
                  <div
                    className={`work-media group ${imgRight ? "lg:order-2" : "lg:order-1"} lg:col-span-6`}
                  >
                    <WorkArtwork id={c.id} index={c.index} />
                  </div>

                  {/* 내용 */}
                  <div
                    className={`work-body ${imgRight ? "lg:order-1" : "lg:order-2"} flex flex-col justify-center lg:col-span-6`}
                  >
                    <div className="work-index flex items-baseline gap-3 font-mono text-sm">
                      <span className="work-index-num text-accent">{c.index}</span>
                      <span className="work-index-stack text-faint">/ {c.stack[0]}</span>
                    </div>

                    <h3 className="work-item-title mt-3 text-[clamp(1.5rem,3.2vw,2.1rem)] font-bold leading-[1.15] tracking-[-0.025em]">
                      {c.href ? (
                        <a
                          href={c.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="work-item-link underline decoration-border-strong decoration-1 underline-offset-[6px] transition-colors hover:text-accent hover:decoration-accent"
                        >
                          {c.title}
                          <span aria-hidden="true" className="work-item-arrow ml-1 text-faint">
                            ↗
                          </span>
                        </a>
                      ) : (
                        c.title
                      )}
                    </h3>

                    <p className="work-summary mt-4 max-w-[48ch] break-keep leading-[1.8] text-muted">
                      {c.summary}
                    </p>

                    <dl className="work-dl mt-7 space-y-3.5 border-t border-border pt-6 text-sm">
                      {[
                        { k: "역할", v: c.role, accent: false },
                        { k: "기술 선택", v: c.decision, accent: false },
                        { k: "결과", v: c.result, accent: true },
                      ].map((row) => (
                        <div key={row.k} className="work-dl-row flex gap-4">
                          <dt className="work-dl-key w-16 shrink-0 font-mono text-xs leading-6 text-faint">
                            {row.k}
                          </dt>
                          <dd
                            className={`work-dl-val break-keep leading-6 ${row.accent ? "font-semibold text-accent" : "text-muted"}`}
                          >
                            {row.v}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    <ul className="work-stack mt-6 flex flex-wrap gap-2">
                      {c.stack.map((s) => (
                        <li
                          key={s}
                          className="work-stack-chip rounded-md border border-border px-2.5 py-1 font-mono text-xs text-faint"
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
      </div>
    </section>
  );
}
