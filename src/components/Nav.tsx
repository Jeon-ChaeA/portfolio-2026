import { profile } from "@/lib/profile";

const links = [
  { label: "작업", href: "#work" },
  { label: "데모", href: "#demo" },
  { label: "소개", href: "#about" },
];

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-bg/70 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#top" className="font-mono text-sm tracking-tight text-fg">
          {profile.name}
          <span className="text-faint"> / product engineer</span>
        </a>
        <div className="flex items-center gap-6">
          <ul className="hidden items-center gap-6 sm:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="text-sm text-muted transition-colors hover:text-fg"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className="rounded-full bg-accent px-4 py-1.5 text-sm font-medium text-accent-fg transition-transform active:scale-[0.97]"
          >
            연락
          </a>
        </div>
      </nav>
    </header>
  );
}
