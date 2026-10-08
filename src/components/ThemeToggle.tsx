"use client";

import { useSyncExternalStore } from "react";
import { Sun, Moon } from "@phosphor-icons/react";

function subscribe(onChange: () => void) {
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const onSystemThemeChange = () => {
    if (!document.documentElement.hasAttribute("data-theme")) onChange();
  };
  window.addEventListener("themechange", onChange);
  media.addEventListener("change", onSystemThemeChange);
  return () => {
    window.removeEventListener("themechange", onChange);
    media.removeEventListener("change", onSystemThemeChange);
  };
}

function getSnapshot() {
  const theme = document.documentElement.getAttribute("data-theme");
  return theme ? theme === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function getServerSnapshot() {
  return false;
}

/** Theme state is read from the document so the inline pre-hydration preference stays authoritative. */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const dark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  function toggle() {
    const next = dark ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {}
    window.dispatchEvent(new Event("themechange"));
  }

  return (
    <button onClick={toggle} aria-label="테마 전환" className={className}>
      {dark ? <Sun size={15} weight="fill" /> : <Moon size={15} weight="fill" />}
    </button>
  );
}
