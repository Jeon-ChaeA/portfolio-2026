import { profile } from "@/lib/profile";
import { Reveal } from "./Reveal";

export function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-24 px-6 py-24 sm:px-10 sm:py-32 lg:px-12"
    >
      <div className="mx-auto w-full max-w-[1200px]">
        <Reveal>
          <span className="font-mono text-xs tracking-[0.06em] text-muted">
            CONTACT
          </span>
          <h2 className="mt-5 max-w-[16ch] break-keep text-[clamp(2.3rem,6.5vw,4.5rem)] font-black leading-[1.03] tracking-[-0.045em]">
            함께 만들 게 있다면
            <br />
            <span className="text-accent">연락 주세요.</span>
          </h2>

          <div className="mt-10 flex flex-col items-start gap-6 sm:mt-12 sm:flex-row sm:items-center sm:gap-12">
            <a
              href={`mailto:${profile.email}`}
              className="group inline-flex min-h-12 items-center gap-2 text-lg font-medium underline decoration-border-strong decoration-1 underline-offset-[7px] transition-colors hover:text-accent hover:decoration-accent sm:text-xl"
            >
              {profile.email}
              <span
                aria-hidden="true"
                className="text-faint transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              >
                ↗
              </span>
            </a>

            <ul className="flex flex-wrap gap-x-7 gap-y-2 font-mono text-sm">
              {profile.links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-11 items-center gap-1 text-muted transition-colors hover:text-fg"
                  >
                    {l.label}
                    <span
                      aria-hidden="true"
                      className="text-faint transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    >
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border px-6 sm:px-10 lg:px-12">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-2 py-8 font-mono text-[11px] tracking-wide text-faint sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} {profile.nameEn}</span>
        <span>Next.js · TypeScript · Wanted Sans · Claude API</span>
      </div>
    </footer>
  );
}
