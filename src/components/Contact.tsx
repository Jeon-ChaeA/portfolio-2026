import { profile } from "@/lib/profile";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { CopyButton } from "./CopyButton";
import { PhoneCopyButton } from "./PhoneCopyButton";
import { ContactForm } from "./ContactForm";
import { Reveal } from "./Reveal";

export function Contact() {
  return (
    <section id="contact" className="contact-section px-0 pt-8 sm:px-6 sm:pt-12 lg:px-12">
      <div className="contact-container mx-auto w-full max-w-[1440px]">
        <Reveal>
          <div className="contact-panel relative isolate flex min-h-[85svh] flex-col justify-center overflow-hidden bg-accent px-6 pt-24 pb-12 text-accent-fg sm:px-10 sm:pt-20 sm:pb-16 lg:px-16 lg:py-20">
            <div aria-hidden="true" className="contact-orbit pointer-events-none absolute -right-28 -top-36 -z-10 size-[26rem] rounded-full border border-accent-fg/10 sm:-right-20 sm:-top-52 sm:size-[38rem]">
              <span className="contact-orbit-ring absolute inset-8 rounded-full border border-accent-fg/10" />
              <span className="contact-orbit-ring absolute inset-16 rounded-full border border-accent-fg/10" />
            </div>

            <div className="contact-content grid gap-10 lg:grid-cols-12 lg:gap-10">
              <div className="contact-copy lg:col-span-7">
                <h2 className="contact-title max-w-[16ch] break-keep text-[clamp(2.4rem,7vw,5.5rem)] font-bold leading-[0.98] tracking-[-0.055em]">
                  문제를 이해하고<br />
                  <span className="contact-title-accent text-lamp">실행 가능한 서비스로 만듭니다.</span>
                </h2>
                <p className="contact-note mt-6 max-w-[42ch] break-keep text-sm leading-6 text-accent-fg sm:mt-7 sm:text-base sm:leading-7">
                  웹 서비스와 사내 AI 자동화 도구를 만들어 온 경험을 바탕으로, 아이디어를 실제로 쓰이는 제품까지 연결합니다.
                  <br /><br />
                  아래 폼으로 바로 보내거나, 이메일·전화로 편하게 연락 주세요.
                </p>
                <ContactForm />
              </div>

              <div className="contact-actions lg:col-span-5">
                <p className="contact-field-label mb-1 font-mono text-[10px] tracking-[0.1em] text-accent-fg">EMAIL</p>
                <div className="contact-email-row flex min-h-14 items-center gap-3 border-b border-accent-fg/45 py-1">
                  <a href={`mailto:${profile.email}?subject=${encodeURIComponent("포트폴리오 보고 연락드립니다")}`} className="contact-email group flex min-h-12 min-w-0 flex-1 items-center justify-between gap-3 py-2 text-sm font-medium transition-colors hover:text-accent-fg focus-visible:text-accent-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-fg sm:text-base">
                    <span className="contact-email-text break-all">{profile.email}</span>
                    <ArrowUpRight aria-hidden="true" size={20} className="contact-email-arrow shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                  </a>
                  <CopyButton value={profile.email} label="이메일 주소" />
                </div>
                <p className="contact-field-label mt-5 mb-1 font-mono text-[10px] tracking-[0.1em] text-accent-fg">PHONE / 연락처</p>
                <PhoneCopyButton />
                <ul className="contact-links mt-5 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs">
                  {profile.links.map((link) => (
                    <li key={link.href}>
                      <a href={link.href} target="_blank" rel="noopener noreferrer" className="contact-link group inline-flex min-h-11 items-center gap-1.5 text-accent-fg transition-colors hover:text-accent-fg hover:underline hover:decoration-lamp focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-fg">
                        {link.label}<ArrowUpRight aria-hidden="true" size={13} className="contact-link-arrow transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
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
