import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { profile } from "@/lib/profile";
import { Reveal } from "./Reveal";

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-28">
      <Reveal>
        <h2 className="max-w-[16ch] text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
          함께 만들 게 있다면,
          <br />
          <span className="text-accent">연락 주세요.</span>
        </h2>
        <div className="mt-10 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
          <a
            href={`mailto:${profile.email}`}
            className="rounded-full bg-accent px-6 py-3 font-medium text-accent-fg transition-transform active:scale-[0.98]"
          >
            {profile.email}
          </a>
          <ul className="flex flex-wrap gap-5">
            {profile.links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-muted transition-colors hover:text-fg"
                >
                  {l.label}
                  <ArrowUpRight size={15} className="text-faint" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 font-mono text-xs text-faint sm:flex-row sm:items-center sm:justify-between">
        <span>
          © {new Date().getFullYear()} {profile.nameEn}
        </span>
        <span>Next.js · TypeScript · Tailwind · Claude API</span>
      </div>
    </footer>
  );
}
