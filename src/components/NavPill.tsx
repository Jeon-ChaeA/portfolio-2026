"use client";

import { useEffect, useRef, useState } from "react";
import { House } from "@phosphor-icons/react";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  { label: "WORK", href: "#work" },
  { label: "DESIGN", href: "#design" },
  { label: "DEMO", href: "#demo" },
  { label: "ABOUT", href: "#about" },
  { label: "CONTACT", href: "#contact" },
];

/** 가운데 떠있는 nav pill (토큰 기반 — 라이트/다크 자동). 테마 토글 내장. */
export function NavPill() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("top");
  const nav = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const pendingTarget = useRef<string | null>(null);
  useEffect(() => {
    let frame = 0;
    const updateActive = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const offset = 112;
        const pendingId = pendingTarget.current;
        if (pendingId === "top") {
          if (window.scrollY > offset) {
            setActive("top");
            return;
          }
          pendingTarget.current = null;
        } else if (pendingId) {
          const target = document.getElementById(pendingId);
          const rect = target?.getBoundingClientRect();
          if (rect && (rect.top > offset + 16 || rect.bottom < offset)) {
            setActive(pendingId);
            return;
          }
          pendingTarget.current = null;
        }

        const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
        if (atBottom) {
          setActive(links.at(-1)?.href.slice(1) ?? "top");
          return;
        }

        let current = "top";
        for (const link of links) {
          const section = document.getElementById(link.href.slice(1));
          if (section && section.getBoundingClientRect().top <= offset) current = section.id;
        }
        setActive(current);
      });
    };

    const initialHash = window.location.hash.slice(1);
    if (initialHash === "top" || links.some((link) => link.href.slice(1) === initialHash)) {
      pendingTarget.current = initialHash;
      setActive(initialHash);
    }
    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    const cancelPending = () => {
      pendingTarget.current = null;
      updateActive();
    };
    window.addEventListener("wheel", cancelPending, { passive: true });
    window.addEventListener("touchstart", cancelPending, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
      window.removeEventListener("wheel", cancelPending);
      window.removeEventListener("touchstart", cancelPending);
    };
  }, []);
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
          onClick={() => {
            pendingTarget.current = "top";
            setActive("top");
            setOpen(false);
          }}
          aria-label="Home"
          aria-current={active === "top" ? "location" : undefined}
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
            onClick={() => {
              const id = l.href.slice(1);
              pendingTarget.current = id;
              setActive(id);
            }}
            aria-current={active === l.href.slice(1) ? "location" : undefined}
            className={`nav-link hidden min-h-11 items-center rounded-full px-3 py-1.5 transition-colors hover:bg-fg/5 sm:flex ${active === l.href.slice(1) ? "bg-accent/10 font-semibold text-accent" : ""}`}
          >
            {l.label}
          </a>
        ))}
        <ThemeToggle className="nav-theme flex h-11 w-11 items-center justify-center rounded-full border border-border transition-colors hover:bg-fg/5" />
      </div>
      <div id="mobile-navigation" hidden={!open} className="nav-menu absolute left-1/2 top-full mt-2 w-64 -translate-x-1/2 rounded-2xl border border-border bg-bg-elev p-2 shadow-lg sm:hidden">
        {links.map((link, index) => (
          <a key={link.href} href={link.href} onClick={() => {
            const id = link.href.slice(1);
            pendingTarget.current = id;
            setActive(id);
            setOpen(false);
          }} aria-current={active === link.href.slice(1) ? "location" : undefined} className={`nav-menu-link flex min-h-12 items-center justify-between rounded-xl px-4 text-sm hover:bg-fg/5 ${active === link.href.slice(1) ? "bg-accent/10 text-accent" : ""}`}>
            <span>{["작업", "디자인", "AI 데모", "소개", "연락처"][index]}</span>
            <span className={`nav-menu-label font-mono text-xs ${active === link.href.slice(1) ? "text-accent" : "text-muted"}`}>{link.label}</span>
          </a>
        ))}
      </div>
    </nav>
  );
}
