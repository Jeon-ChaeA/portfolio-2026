import { profile } from "@/lib/profile";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "./Reveal";

export function Contact() {
  return (
    <section id="contact" className="contact-section scroll-mt-24 px-0 pt-8 sm:px-6 sm:pt-12 lg:px-12">
      <div className="contact-container mx-auto w-full max-w-[1440px]">
        <Reveal>
          <div className="contact-panel relative isolate overflow-hidden bg-accent px-6 py-12 text-accent-fg sm:px-10 sm:py-16 lg:px-16 lg:py-20">
            <div aria-hidden="true" className="contact-orbit pointer-events-none absolute -right-28 -top-36 -z-10 size-[26rem] rounded-full border border-accent-fg/10 sm:-right-20 sm:-top-52 sm:size-[38rem]">
              <span className="absolute inset-8 rounded-full border border-accent-fg/10" />
              <span className="absolute inset-16 rounded-full border border-accent-fg/10" />
            </div>

            <div className="contact-topline flex items-center justify-between gap-6 border-b border-accent-fg/20 pb-5">
              <span className="contact-eyebrow font-mono text-xs tracking-[0.06em] text-accent-fg/75">CONTACT / OPEN FOR A GOOD IDEA</span>
              <span className="contact-coordinate hidden font-mono text-[10px] tracking-[0.08em] text-accent-fg/55 sm:block">SEJONG · KR</span>
            </div>

            <div className="contact-content mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:items-end lg:gap-8">
              <div className="contact-copy lg:col-span-8">
                <h2 className="contact-title max-w-[12ch] break-keep text-[clamp(2.8rem,8.4vw,7rem)] font-black leading-[0.94] tracking-[-0.07em]">
                  함께 만들 게 있다면<span className="text-lamp">,</span><br />
                  <span className="contact-title-accent text-lamp">연락 주세요.</span>
                </h2>
                <p className="contact-note mt-6 max-w-[36ch] break-keep text-sm leading-6 text-accent-fg/75 sm:text-base sm:leading-7">좋은 문제를 함께 정의하고, 실제로 쓰이는 제품까지 만들어 보고 싶어요.</p>
              </div>

              <div className="contact-actions lg:col-span-4 lg:pb-1">
                <a href={`mailto:${profile.email}`} className="contact-email group flex min-h-14 items-center justify-between gap-4 border-b border-accent-fg/45 py-3 text-sm font-medium transition-colors hover:border-lamp hover:text-lamp focus-visible:text-lamp sm:text-base">
                  <span className="break-all">{profile.email}</span>
                  <ArrowUpRight aria-hidden="true" size={20} className="shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                </a>
                <ul className="contact-links mt-5 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs">
                  {profile.links.map((link) => (
                    <li key={link.href}>
                      <a href={link.href} target="_blank" rel="noopener noreferrer" className="contact-link group inline-flex min-h-11 items-center gap-1.5 text-accent-fg/75 transition-colors hover:text-lamp">
                        {link.label}<ArrowUpRight aria-hidden="true" size={13} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="contact-bottom mt-12 flex items-center justify-between gap-4 border-t border-accent-fg/20 pt-4 font-mono text-[9px] tracking-[0.1em] text-accent-fg/55 sm:mt-16 sm:text-[10px]">
              <span>IDEA → INTERFACE → IMPACT</span>
              <span>LET&apos;S MAKE IT REAL <span aria-hidden="true" className="text-lamp">✳</span></span>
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
