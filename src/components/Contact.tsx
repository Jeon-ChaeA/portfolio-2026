import { profile } from "@/lib/profile";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { PhoneCopyButton } from "./PhoneCopyButton";
import { Reveal } from "./Reveal";

export function Contact() {
  return (
    <section id="contact" className="contact-section px-0 pt-8 sm:px-6 sm:pt-12 lg:px-12">
      <div className="contact-container mx-auto w-full max-w-[1440px]">
        <Reveal>
          <div className="contact-panel relative isolate overflow-hidden bg-accent px-6 py-12 text-accent-fg sm:px-10 sm:py-16 lg:px-16 lg:py-20">
            <div aria-hidden="true" className="contact-orbit pointer-events-none absolute -right-28 -top-36 -z-10 size-[26rem] rounded-full border border-accent-fg/10 sm:-right-20 sm:-top-52 sm:size-[38rem]">
              <span className="contact-orbit-ring absolute inset-8 rounded-full border border-accent-fg/10" />
              <span className="contact-orbit-ring absolute inset-16 rounded-full border border-accent-fg/10" />
            </div>

            <div className="contact-topline flex items-center justify-between gap-6 border-b border-accent-fg/20 pb-5">
              <span className="contact-eyebrow font-mono text-xs tracking-[0.06em] text-accent-fg/75">CONTACT / CAREER OPPORTUNITIES</span>
              <span className="contact-coordinate hidden font-mono text-[10px] tracking-[0.08em] text-accent-fg/55 sm:block">SEJONG · KR</span>
            </div>

            <div className="contact-content mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:items-end lg:gap-8">
              <div className="contact-copy lg:col-span-8">
                <p className="contact-role mb-5 inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.1em] text-accent-fg/70 sm:mb-7 sm:text-xs">
                  <span aria-hidden="true" className="contact-role-dot size-1.5 rounded-full bg-lamp" />
                  SOFTWARE DEVELOPMENT / WEB & AI AUTOMATION
                </p>
                <h2 className="contact-title font-display max-w-[16ch] break-keep text-[clamp(2.4rem,7vw,5.5rem)] font-semibold leading-[1.16] tracking-[-0.045em]">
                  문제를 이해하고<br />
                  <span className="contact-title-accent text-lamp">실행 가능한 서비스로 만듭니다.</span>
                </h2>
                <p className="contact-note mt-6 max-w-[42ch] break-keep text-sm leading-6 text-accent-fg/75 sm:mt-7 sm:text-base sm:leading-7">
                  웹 서비스와 사내 AI 자동화 도구를 개발한 경험을 바탕으로, 사용자와 조직에 필요한 기능을 끝까지 구현하며 팀의 목표에 기여하고 싶습니다.
                  <br /><br />
                  채용 관련 연락은 이메일 또는 연락처로 부탁드립니다.
                </p>
              </div>

              <div className="contact-actions lg:col-span-4 lg:pb-1">
                <p className="contact-field-label mb-1 font-mono text-[10px] tracking-[0.1em] text-accent-fg/60">EMAIL / 채용 문의</p>
                <a href={`mailto:${profile.email}?subject=${encodeURIComponent("채용 관련 연락드립니다")}`} aria-label={`${profile.email}로 이메일 보내기`} className="contact-email group flex min-h-14 items-center justify-between gap-4 border-b border-accent-fg/45 py-3 text-sm font-medium transition-colors hover:border-lamp hover:text-lamp focus-visible:text-lamp sm:text-base">
                  <span className="contact-email-text break-all">{profile.email}</span>
                  <ArrowUpRight aria-hidden="true" size={20} className="contact-email-arrow shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                </a>
                <p className="contact-field-label mt-5 mb-1 font-mono text-[10px] tracking-[0.1em] text-accent-fg/60">PHONE / 연락처</p>
                <PhoneCopyButton />
                <ul className="contact-links mt-5 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs">
                  {profile.links.map((link) => (
                    <li key={link.href}>
                      <a href={link.href} target="_blank" rel="noopener noreferrer" className="contact-link group inline-flex min-h-11 items-center gap-1.5 text-accent-fg/75 transition-colors hover:text-lamp">
                        {link.label}<ArrowUpRight aria-hidden="true" size={13} className="contact-link-arrow transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="contact-bottom mt-10 flex flex-col items-start gap-2 border-t border-accent-fg/20 pt-4 font-mono text-[9px] tracking-[0.1em] text-accent-fg/55 sm:mt-16 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:text-[10px]">
              <span>IDEA → INTERFACE → IMPACT</span>
              <span>OPEN TO NEW OPPORTUNITIES <span aria-hidden="true" className="contact-bottom-mark text-lamp">✳</span></span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer-root px-6 sm:px-10 lg:px-12">
      <div className="footer-inner mx-auto flex w-full max-w-[1200px] flex-col gap-2 py-7 font-mono text-[10px] tracking-[0.04em] text-faint sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} {profile.nameEn}</span>
        <span>DESIGNED & BUILT BY CHAE A JEON · NEXT.JS · TYPESCRIPT</span>
      </div>
    </footer>
  );
}
