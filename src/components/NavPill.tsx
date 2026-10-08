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
  const lockUntil = useRef(0);
  useEffect(() => {
    const LINE = 140; // nav 바로 아래 감지선. 이 선을 덮는 섹션이 활성.
    let frame = 0;
    const compute = () => {
      frame = 0;
      if (Date.now() < lockUntil.current) return; // 클릭 직후 스무스 스크롤 동안 선택 유지
      const doc = document.documentElement;
      if (window.scrollY + window.innerHeight >= doc.scrollHeight - 2) {
        setActive(links.at(-1)?.href.slice(1) ?? "top");
        return;
      }
      if (window.scrollY < 1) {
        setActive("top");
        return;
      }
      let current = "top";
      for (const link of links) {
        const el = document.getElementById(link.href.slice(1));
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= LINE && r.bottom > LINE) {
          current = link.href.slice(1);
          break;
        }
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(compute);
    };
    compute();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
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
            lockUntil.current = Date.now() + 1000;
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
              lockUntil.current = Date.now() + 1000;
              setActive(id);
            }}
            aria-current={active === l.href.slice(1) ? "location" : undefined}
            className={`nav-link hidden min-h-11 items-center rounded-full px-3 py-1.5 transition-colors hover:bg-fg/5 sm:flex ${active === l.href.slice(1) ? "bg-accent font-semibold text-accent-fg" : ""}`}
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
            lockUntil.current = Date.now() + 1000;
            setActive(id);
            setOpen(false);
          }} aria-current={active === link.href.slice(1) ? "location" : undefined} className={`nav-menu-link flex min-h-12 items-center justify-between rounded-xl px-4 text-sm hover:bg-fg/5 ${active === link.href.slice(1) ? "bg-accent text-accent-fg" : ""}`}>
            <span>{["작업", "디자인", "AI 데모", "소개", "연락처"][index]}</span>
            <span className={`nav-menu-label font-mono text-xs ${active === link.href.slice(1) ? "text-accent-fg" : "text-muted"}`}>{link.label}</span>
          </a>
        ))}
      </div>
    </nav>
  );
}
