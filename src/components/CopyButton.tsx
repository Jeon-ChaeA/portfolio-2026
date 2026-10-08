"use client";

import { Check, Copy, WarningCircle } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";

type CopyButtonProps = {
  value: string;
  label: string;
};

export function CopyButton({ value, label }: CopyButtonProps) {
  const [state, setState] = useState<"idle" | "copied" | "error">("idle");
  const resetTimer = useRef<number | null>(null);

  useEffect(() => () => {
    if (resetTimer.current !== null) window.clearTimeout(resetTimer.current);
  }, []);

  async function copyValue() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
      } else {
        const input = document.createElement("textarea");
        input.value = value;
        input.setAttribute("readonly", "");
        input.style.position = "fixed";
        input.style.opacity = "0";
        document.body.appendChild(input);
        input.select();
        const copied = document.execCommand("copy");
        input.remove();
        if (!copied) throw new Error("Clipboard copy failed");
      }

      setState("copied");
    } catch {
      setState("error");
    }

    if (resetTimer.current !== null) window.clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => setState("idle"), 1800);
  }

  const message = state === "copied"
    ? `${label}를 복사했습니다.`
    : state === "error"
      ? `${label} 복사에 실패했습니다.`
      : "";

  return (
    <>
      <button
        type="button"
        onClick={copyValue}
        aria-label={`${label} 복사`}
        title={state === "copied" ? "복사 완료" : state === "error" ? "복사 실패" : `${label} 복사`}
        className="contact-copy-button flex size-11 shrink-0 items-center justify-center rounded-full border border-accent-fg/30 text-accent-fg transition-colors hover:border-accent-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-fg"
      >
        {state === "copied" ? (
          <Check aria-hidden="true" size={18} weight="bold" />
        ) : state === "error" ? (
          <WarningCircle aria-hidden="true" size={18} weight="bold" />
        ) : (
          <Copy aria-hidden="true" size={17} />
        )}
      </button>
      <span className="sr-only" role="status" aria-live="polite">{message}</span>
    </>
  );
}
