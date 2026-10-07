"use client";

import { useEffect, useRef, useState } from "react";
import { House } from "@phosphor-icons/react";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  { label: "ABOUT", href: "#about" },
  { label: "WORK", href: "#work" },
  { label: "DESIGN", href: "#design" },
  { label: "DEMO", href: "#demo" },
  { label: "CONTACT", href: "#contact" },
];

/** 가운데 떠있는 nav pill (토큰 기반 — 라이트/다크 자동). 테마 토글 내장. */
export function NavPill(_props: { tone?: "light" | "dark" } = {}) {
  const [open, setOpen] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    const outside = (event: PointerEvent) => {
      if (!nav.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", outside);
    };
  }, [open]);
  return (
    <nav ref={nav} aria-label="주요 메뉴" className="nav-pill fixed left-1/2 top-5 z-50 w-max max-w-[calc(100vw-2rem)] -translate-x-1/2">
      <div className="nav-bar flex items-center gap-0.5 rounded-full border border-border bg-bg-elev/80 px-1.5 py-1.5 font-mono text-xs text-fg shadow-sm backdrop-blur">
        <a
          href="#top"
          onClick={() => setOpen(false)}
          aria-label="Home"
          className="nav-home flex h-11 w-11 items-center justify-center rounded-full bg-fg text-bg"
        >
          <House size={15} weight="fill" />
        </a>
        <button ref={toggle} type="button" aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)} className="nav-menu-toggle min-h-11 whitespace-nowrap rounded-full px-5 text-sm sm:hidden">
          {open ? "닫기" : "메뉴"}
        </button>
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="nav-link hidden min-h-11 items-center rounded-full px-3 py-1.5 transition-colors hover:bg-fg/5 sm:flex"
          >
            {l.label}
          </a>
        ))}
        <ThemeToggle className="nav-theme flex h-11 w-11 items-center justify-center rounded-full border border-border transition-colors hover:bg-fg/5" />
      </div>
      <div id="mobile-navigation" hidden={!open} className="nav-menu absolute left-1/2 top-full mt-2 w-64 -translate-x-1/2 rounded-2xl border border-border bg-bg-elev p-2 shadow-lg sm:hidden">
        {links.map((link, index) => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="nav-menu-link flex min-h-12 items-center justify-between rounded-xl px-4 text-sm hover:bg-fg/5">
            <span>{["소개", "작업", "디자인", "AI 데모", "연락처"][index]}</span>
            <span className="nav-menu-label font-mono text-xs text-muted">{link.label}</span>
          </a>
        ))}
      </div>
    </nav>
  );
}
