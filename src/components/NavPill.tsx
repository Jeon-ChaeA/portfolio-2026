import { House } from "@phosphor-icons/react/dist/ssr";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  { label: "ABOUT", href: "#about" },
  { label: "WORK", href: "#work" },
  { label: "DEMO", href: "#demo" },
  { label: "CONTACT", href: "#contact" },
];

/** 가운데 떠있는 nav pill (토큰 기반 — 라이트/다크 자동). 테마 토글 내장. */
export function NavPill(_props: { tone?: "light" | "dark" } = {}) {
  return (
    <nav className="fixed left-1/2 top-5 z-50 -translate-x-1/2">
      <div className="flex items-center gap-0.5 rounded-full border border-border bg-bg-elev/80 px-1.5 py-1.5 font-mono text-xs text-fg shadow-sm backdrop-blur">
        <a
          href="#top"
          aria-label="Home"
          className="flex h-7 w-7 items-center justify-center rounded-full bg-fg text-bg"
        >
          <House size={15} weight="fill" />
        </a>
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="hidden rounded-full px-3 py-1.5 transition-colors hover:bg-fg/5 sm:block"
          >
            {l.label}
          </a>
        ))}
        <ThemeToggle className="flex h-7 w-7 items-center justify-center rounded-full border border-border transition-colors hover:bg-fg/5" />
      </div>
    </nav>
  );
}
