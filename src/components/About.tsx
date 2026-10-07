import { about } from "@/lib/profile";
import { Reveal } from "./Reveal";

export function About() {
  return (
    <section
      id="about"
      className="about-section scroll-mt-24 px-6 py-24 sm:px-10 sm:py-32 lg:px-12"
    >
      <div className="about-container mx-auto w-full max-w-[1200px]">
        {/* 헤더 */}
        <div className="about-header flex items-end justify-between gap-6 border-b border-border pb-6">
          <h2 className="about-title text-[clamp(2rem,5.2vw,3.25rem)] font-black leading-[1.04] tracking-[-0.04em]">
            소개
          </h2>
          <span className="about-eyebrow hidden shrink-0 font-mono text-xs tracking-[0.06em] text-muted sm:block">
            ABOUT
          </span>
        </div>

        <div className="about-grid mt-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="about-text lg:col-span-7">
            <Reveal>
              <p className="about-lead max-w-[20ch] break-keep text-[clamp(1.6rem,3.2vw,2.25rem)] font-bold leading-[1.25] tracking-[-0.025em]">
                {about.lead}
              </p>
              <div className="about-body mt-7 max-w-[58ch] space-y-5 break-keep text-[15px] leading-[1.9] text-muted sm:text-base lg:text-[17px]">
                {about.body.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="about-practice-col lg:col-span-5 lg:pt-1.5">
            <Reveal delay={0.1}>
              <ul className="about-practice border-t border-border">
                {about.practice.map((item) => (
                  <li
                    key={item.k}
                    className="about-practice-item flex gap-6 border-b border-border py-5"
                  >
                    <span className="about-practice-key w-16 shrink-0 font-semibold">
                      {item.k}
                    </span>
                    <span className="about-practice-val break-keep text-sm leading-6 text-muted">
                      {item.v}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
