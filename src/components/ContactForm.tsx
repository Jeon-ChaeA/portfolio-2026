"use client";

import { useState } from "react";
import { PaperPlaneRight } from "@phosphor-icons/react";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "w-full rounded-lg border border-accent-fg/30 bg-accent-fg/10 px-3.5 py-2.5 text-sm text-accent-fg outline-none transition-colors placeholder:text-accent-fg/50 focus:border-accent-fg disabled:opacity-60";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const payload = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    };
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "전송에 실패했습니다.");
      setStatus("sent");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "전송에 실패했습니다.");
    }
  }

  return (
    <form className="contact-form mt-8 max-w-[34rem] sm:mt-10" onSubmit={submit}>
      <div className="contact-form-grid grid gap-3 sm:grid-cols-2">
        <div className="contact-form-row">
          <label htmlFor="cf-name" className="contact-form-label mb-1.5 block font-mono text-[10px] tracking-[0.1em] text-accent-fg/70">이름 (선택)</label>
          <input id="cf-name" name="name" type="text" maxLength={100} autoComplete="name" placeholder="성함" disabled={status === "sending"} className={field} />
        </div>
        <div className="contact-form-row">
          <label htmlFor="cf-email" className="contact-form-label mb-1.5 block font-mono text-[10px] tracking-[0.1em] text-accent-fg/70">이메일</label>
          <input id="cf-email" name="email" type="email" required maxLength={200} autoComplete="email" placeholder="you@example.com" disabled={status === "sending"} className={field} />
        </div>
      </div>
      <div className="contact-form-row mt-3">
        <label htmlFor="cf-message" className="contact-form-label mb-1.5 block font-mono text-[10px] tracking-[0.1em] text-accent-fg/70">메시지</label>
        <textarea id="cf-message" name="message" required maxLength={3000} rows={4} placeholder="어떤 이야기든 편하게 적어주세요." disabled={status === "sending"} className={`${field} resize-y`} />
      </div>

      <div className="contact-form-foot mt-4 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === "sending"}
          className="contact-form-send inline-flex min-h-11 items-center gap-2 rounded-full bg-lamp px-5 text-sm font-semibold text-[#1a1a1a] transition-transform active:scale-95 disabled:opacity-60"
        >
          {status === "sending" ? "보내는 중…" : "메시지 보내기"}
          <PaperPlaneRight size={16} weight="fill" aria-hidden="true" />
        </button>
        {status === "sent" && (
          <p className="contact-form-ok text-sm font-medium text-accent-fg" role="status">보냈어요. 확인하고 곧 답장드릴게요.</p>
        )}
        {status === "error" && (
          <p className="contact-form-error text-sm font-medium text-lamp" role="alert">{error}</p>
        )}
      </div>
    </form>
  );
}
