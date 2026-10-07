"use client";

import { useState } from "react";

const phoneNumber = "010-2879-1029";

export function PhoneCopyButton() {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");

  async function copyPhoneNumber() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(phoneNumber);
      } else {
        const input = document.createElement("textarea");
        input.value = phoneNumber;
        input.setAttribute("readonly", "");
        input.style.position = "fixed";
        input.style.opacity = "0";
        document.body.appendChild(input);
        input.select();
        const copied = document.execCommand("copy");
        input.remove();
        if (!copied) throw new Error("Clipboard copy failed");
      }
      setCopyState("copied");
      window.setTimeout(() => setCopyState("idle"), 1800);
    } catch {
      setCopyState("error");
      window.setTimeout(() => setCopyState("idle"), 2200);
    }
  }

  return (
    <div className="contact-phone flex min-h-12 items-center justify-between gap-4 border-b border-accent-fg/25 py-2">
      <a href="tel:01028791029" className="select-text text-sm font-medium transition-colors hover:text-lamp focus-visible:text-lamp sm:text-base">
        {phoneNumber}
      </a>
      <button
        type="button"
        onClick={copyPhoneNumber}
        aria-label="전화번호 복사"
        className="min-h-10 rounded-full border border-accent-fg/30 px-3 font-mono text-[10px] tracking-[0.06em] text-accent-fg/80 transition-colors hover:border-lamp hover:text-lamp focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lamp"
      >
        {copyState === "copied" ? "복사됨" : copyState === "error" ? "복사 실패" : "번호 복사"}
      </button>
      <span className="sr-only" aria-live="polite">
        {copyState === "copied" ? "전화번호를 복사했습니다." : copyState === "error" ? "전화번호 복사에 실패했습니다." : ""}
      </span>
    </div>
  );
}
