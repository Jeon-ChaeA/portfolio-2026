import Image from "next/image";
import { ArrowDownRight } from "@phosphor-icons/react/dist/ssr";
import { about } from "@/lib/profile";
import { Reveal } from "./Reveal";

export function About() {
  return (
    <section id="about" className="about-section overflow-hidden px-6 py-24 sm:px-10 sm:py-32 lg:px-12">
      <div className="about-container mx-auto w-full max-w-[1200px]">
        <div className="about-topline mb-12 flex items-center justify-between gap-6 border-b border-border pb-5 sm:mb-16">
          <p className="about-eyebrow font-mono text-xs tracking-[0.06em] text-muted">ABOUT / HOW I WORK</p>
          <span className="about-caption text-right font-mono text-[9px] tracking-[0.08em] text-faint sm:text-xs">DESIGN SENSIBILITY → PRODUCT ENGINEERING</span>
        </div>

        <div className="about-intro grid gap-8 lg:grid-cols-12 lg:gap-12">
          <Reveal className="about-statement lg:col-span-7">
            <h2 className="about-lead font-display max-w-[13ch] break-keep text-[clamp(2.2rem,6.4vw,5.4rem)] font-semibold leading-[1.14] tracking-[-0.045em]">
              디자인의 판단을<br />작동하는 경험으로<span className="about-lead-dot text-accent">.</span>
            </h2>
            <div className="about-signal mt-7 flex items-center gap-3 sm:mt-9">
              <span className="about-signal-icon grid size-9 place-items-center rounded-full bg-accent text-accent-fg">
                <ArrowDownRight aria-hidden="true" size={17} weight="bold" />
              </span>
              <span className="about-signal-label font-mono text-[10px] tracking-[0.08em] text-muted sm:text-xs">FROM VISUAL THINKING TO A WORKING PRODUCT</span>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="about-story self-end lg:col-span-5 lg:mb-1">
            <div className="about-story-layout grid grid-cols-[5.75rem_minmax(0,1fr)] items-start gap-4 sm:grid-cols-[7.5rem_minmax(0,1fr)] sm:gap-6">
              <figure className="about-portrait m-0">
                <div className="about-portrait-frame aspect-[3/4] overflow-hidden border border-border bg-bg-elev">
                  <Image
                    src="/about/chae-portrait.jpg"
                    alt="전채아 프로필 사진"
                    width={354}
                    height={472}
                    sizes="(max-width: 640px) 92px, 120px"
                    className="about-portrait-image h-full w-full object-cover"
                  />
                </div>
                <figcaption className="about-portrait-caption mt-2 font-mono text-[8px] tracking-[0.06em] text-faint sm:text-[9px]">CHAE A JEON / 2000</figcaption>
              </figure>
              <div className="about-story-copy min-w-0">
                <p className="about-manifesto border-l-2 border-accent pl-4 text-sm font-medium leading-[1.8] tracking-[-0.02em] sm:pl-5 sm:text-base sm:leading-[1.85]">
                  브랜드와 정보의 위계를 읽는 디자인 경험을 바탕으로, 화면의 리듬부터 반응형 UI와 인터랙션까지 한 흐름으로 설계합니다.
                </p>
                <div className="about-body mt-4 space-y-3 border-l border-border pl-4 text-xs leading-[1.8] text-muted sm:mt-5 sm:pl-5 sm:text-sm sm:leading-[1.85]">
                  {about.body.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="about-proof mt-16 border-t border-border sm:mt-24">
          <div className="about-proof-heading grid gap-4 py-6 sm:grid-cols-[1fr_auto] sm:items-end sm:py-8">
            <div>
              <p className="about-proof-eyebrow font-mono text-[10px] tracking-[0.1em] text-accent">HOW I DESIGN & BUILD</p>
              <h3 className="about-proof-title mt-2 text-xl font-bold tracking-[-0.035em] sm:text-2xl">시각 언어를 쓰이는 화면으로</h3>
            </div>
            <p className="about-proof-note max-w-[33ch] break-keep text-sm leading-6 text-muted sm:text-right">화면의 인상을 설계하는 데서 멈추지 않고, 사용자의 흐름과 실제 기능까지 연결합니다.</p>
          </div>

          <ol className="about-proof-list border-y border-border">
            {about.strengths.map((item, index) => (
              <li key={item.label} className="about-proof-item grid gap-x-5 gap-y-3 border-b border-border py-6 last:border-b-0 sm:grid-cols-[3rem_minmax(0,1fr)_auto] sm:items-start sm:py-7 lg:grid-cols-[4rem_minmax(12rem,0.8fr)_minmax(0,1.5fr)_12rem] lg:items-center lg:gap-x-8">
                <span className="about-proof-index row-span-2 font-mono text-sm tabular-nums text-accent sm:row-span-1">0{index + 1}</span>
                <div className="about-proof-name">
                  <p className="about-proof-name-label font-mono text-[9px] tracking-[0.08em] text-faint sm:text-[10px]">{item.label}</p>
                  <h4 className="about-proof-name-title mt-1.5 text-lg font-semibold tracking-[-0.025em] sm:text-xl">{item.title}</h4>
                </div>
                <p className="about-proof-description break-keep text-sm leading-[1.8] text-muted sm:col-start-2 sm:text-[15px] lg:col-start-auto">{item.description}</p>
                <span className="about-proof-source font-mono text-[9px] tracking-[0.06em] text-accent sm:col-start-2 lg:col-start-auto lg:justify-self-end">{item.proof}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="about-background mt-16 border-t border-border pt-7 sm:mt-24 sm:pt-9">
          <div className="about-background-heading mb-8 grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
            <div>
              <p className="about-background-eyebrow font-mono text-[10px] tracking-[0.1em] text-accent">BACKGROUND / EXPERIENCE & STUDY</p>
              <h3 className="about-background-title mt-2 text-xl font-bold tracking-[-0.035em] sm:text-2xl">지금의 시선을 만든 경험</h3>
            </div>
            <p className="about-background-note max-w-[34ch] break-keep text-sm leading-6 text-muted sm:text-right">시각 디자인 실무에서 프론트엔드까지 이어진 이력을 간결하게 정리했습니다.</p>
          </div>

          <div className="about-background-grid grid gap-10 lg:grid-cols-2 lg:gap-14">
            <section className="about-career" aria-labelledby="about-career-heading">
              <h4 id="about-career-heading" className="about-subhead mb-4 flex items-center gap-3 text-sm font-semibold">
                <span className="about-subhead-dot size-2 rounded-full bg-accent" />경력
              </h4>
              <ol className="about-career-list border-l border-border-strong">
                {about.career.map((item) => (
                  <li key={item.organization} className="about-career-item relative grid gap-1 pb-6 pl-5 last:pb-0 sm:grid-cols-[6.5rem_1fr] sm:gap-x-4">
                    <span aria-hidden="true" className="about-career-marker absolute -left-[4px] top-1.5 size-2 rounded-full bg-accent ring-4 ring-bg" />
                    <span className="about-career-period font-mono text-[10px] tabular-nums tracking-[0.04em] text-accent sm:pt-1">{item.period}</span>
                    <div>
                      <p className="about-career-org font-semibold tracking-[-0.02em]">{item.organization}<span className="about-career-role ml-2 text-sm font-normal text-muted">{item.role}</span></p>
                      <p className="about-career-detail mt-1.5 break-keep text-sm leading-6 text-muted">{item.detail}</p>
                      {"highlights" in item && item.highlights && (
                        <dl className="about-career-highlights mt-4 space-y-3 border-t border-border pt-3">
                          {item.highlights.map((highlight) => (
                            <div key={highlight.label} className="about-highlight-row grid gap-1 sm:grid-cols-[5.25rem_minmax(0,1fr)] sm:gap-3">
                              <dt className="about-highlight-label font-mono text-[9px] tracking-[0.04em] text-accent sm:pt-0.5">{highlight.label}</dt>
                              <dd>
                                <ul className="about-highlight-list space-y-1">
                                  {highlight.items.map((value) => <li key={value} className="about-highlight-item break-keep text-sm leading-6 text-muted">{value}</li>)}
                                </ul>
                              </dd>
                            </div>
                          ))}
                        </dl>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <div className="about-education-credentials grid gap-8 sm:grid-cols-2 sm:gap-7">
              <section aria-labelledby="about-education-heading">
                <h4 id="about-education-heading" className="about-subhead mb-4 flex items-center gap-3 text-sm font-semibold">
                  <span className="about-subhead-dot size-2 rounded-full bg-accent" />학력
                </h4>
                <ul className="about-education-list space-y-4">
                  {about.education.map((item) => (
                    <li key={item.organization} className="about-education-item grid grid-cols-1 gap-2 border-t border-border pt-3 sm:grid-cols-[5.5rem_minmax(0,1fr)] sm:gap-3">
                      <span className="about-education-period font-mono text-[10px] tabular-nums text-muted">{item.period}</span>
                      <div>
                        <p className="about-education-org text-sm font-medium">{item.organization}</p>
                        <p className="about-education-detail mt-1 text-xs leading-5 text-muted">{item.detail}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>

              <div className="about-learning">
                <section aria-labelledby="about-training-heading">
                  <h4 id="about-training-heading" className="about-subhead mb-4 flex items-center gap-3 text-sm font-semibold">
                    <span className="about-subhead-dot size-2 rounded-full bg-accent" />교육
                  </h4>
                  <ul className="about-training-list space-y-3">
                    {about.training.map((item) => (
                      <li key={item.organization} className="about-training-item border-t border-border pt-3">
                        <p className="about-training-period font-mono text-[10px] tabular-nums text-muted">{item.period}</p>
                        <p className="about-training-org mt-1 text-sm font-medium">{item.organization}</p>
                        <p className="about-training-detail mt-1 text-xs leading-5 text-muted">{item.detail}</p>
                      </li>
                    ))}
                  </ul>
                </section>
                <section className="about-certifications mt-7" aria-labelledby="about-certifications-heading">
                  <h4 id="about-certifications-heading" className="about-cert-head mb-3 text-xs font-semibold text-muted">자격</h4>
                  <ul className="about-cert-list flex flex-wrap gap-2">
                    {about.certifications.map((item) => <li key={item} className="about-cert-item rounded-full border border-border px-2.5 py-1 font-mono text-[9px] leading-4 text-muted">{item}</li>)}
                  </ul>
                </section>
                <section className="about-awards mt-7" aria-labelledby="about-awards-heading">
                  <h4 id="about-awards-heading" className="about-award-head mb-3 text-xs font-semibold text-muted">수상</h4>
                  <ul className="about-award-list space-y-3">
                    {about.awards.map((item) => (
                      <li key={item.name} className="about-award-item border-l-2 border-accent bg-bg-elev px-4 py-3">
                        <div className="about-award-row flex items-center justify-between gap-3">
                          <span className="about-award-period font-mono text-[10px] tabular-nums text-muted">{item.period}</span>
                          <span className="about-award-rank rounded-full bg-accent px-2.5 py-1 font-mono text-[9px] tracking-[0.05em] text-accent-fg">{item.rank}</span>
                        </div>
                        <p className="about-award-name mt-2 text-sm font-semibold leading-5">{item.name}</p>
                        <p className="about-award-detail mt-1 text-xs text-muted">{item.award}</p>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
