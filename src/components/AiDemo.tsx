"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp, Sparkle } from "@phosphor-icons/react";
import { demoAnswers, sampleQuestions } from "@/lib/profile";
import { RevealText } from "./Reveal";

const FALLBACK =
  "이 미리보기는 준비된 질문에 답합니다. 위 예시 질문 중 하나를 선택해 주세요.";

// 한 답변을 선택한 뒤, 그 답변에 연결된 근거를 함께 표시합니다.
function findAnswer(q: string) {
  const t = q.trim().toLowerCase();
  const exact = demoAnswers.find((d) => d.q.toLowerCase() === t);
  if (exact) return exact;
  if (/(국민대|kookmin|ai\s?builder|챌린지|졸업각|졸업요건|수상|발표)/.test(t)) return demoAnswers[3];
  if (/(서울어린이대공원|어린이대공원|운휴|티켓|예매|장바구니)/.test(t)) return demoAnswers[2];
  if (/(journee|여행|figma|피그마|공공\s?api)/.test(t)) return demoAnswers[1];
  if (/(모두텍|시버리|회사|업무|실무|재직|현재|홈페이지|자동화|fah3|radwia|kidca|충청)/.test(t)) return demoAnswers[0];
  if (/(램프|조명|3d|콘셉트|컨셉|디자인.*개발|개발.*디자인)/.test(t)) return demoAnswers[4];
  return null;
}

type EvidenceLink = (typeof demoAnswers)[number]["evidence"];

type Phase = "idle" | "thinking" | "answering" | "done";

export function AiDemo() {
  const [question, setQuestion] = useState("");
  const [phase, setPhase] = useState<Phase>("idle");
  const [shown, setShown] = useState("");
  const [announcement, setAnnouncement] = useState("");
  const [evidence, setEvidence] = useState<EvidenceLink | null>(null);
  const fullRef = useRef("");
  const responseRef = useRef<HTMLDivElement>(null);

  const busy = phase === "thinking" || phase === "answering";

  function ask(q: string) {
    const text = q.trim();
    if (!text || busy) return;
    const match = findAnswer(text);
    fullRef.current = match?.a ?? FALLBACK;
    setEvidence(match?.evidence ?? null);
    setShown("");
    setAnnouncement("");
    setPhase("thinking");
    if (window.innerWidth < 768) {
      requestAnimationFrame(() => responseRef.current?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "start",
      }));
    }
  }

  // 생각하는 척 짧은 지연 → 타이핑 시작
  useEffect(() => {
    if (phase !== "thinking") return;
    const t = setTimeout(() => setPhase("answering"), 700);
    return () => clearTimeout(t);
  }, [phase]);

  // 한 글자씩 재생 (reduced-motion이면 즉시 표시)
  useEffect(() => {
    if (phase !== "answering") return;
    const full = fullRef.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(full);
      setAnnouncement(full);
      setPhase("done");
      return;
    }
    let i = 0;
    const id = setInterval(() => {
      i += 2;
      setShown(full.slice(0, i));
      if (i >= full.length) {
        clearInterval(id);
        setAnnouncement(full);
        setPhase("done");
      }
    }, 16);
    return () => clearInterval(id);
  }, [phase]);

  return (
    <section
      id="demo"
      className="demo-section px-6 py-24 sm:px-10 sm:py-32 lg:px-12"
    >
      <div className="demo-container mx-auto w-full max-w-[1200px]">
        <div className="demo-header mb-8">
          <h2 className="demo-title font-sans text-[clamp(2rem,5.2vw,3.25rem)] font-bold leading-[1.1] tracking-[-0.045em]">
            <RevealText>직접 물어보세요</RevealText>
          </h2>
          <p className="demo-intro mt-5 max-w-[48ch] break-keep text-[15px] leading-[1.8] text-muted sm:text-base">
            프로젝트에서 맡은 역할과 구현한 내용을 예시 질문으로 확인해 보세요. 답변마다 실제 작업으로 연결됩니다.
          </p>
        </div>

        <div className="demo-card mt-10 overflow-hidden rounded-2xl bg-[var(--work-bg)] p-3 text-white shadow-[0_28px_80px_rgba(18,19,24,0.12)] sm:p-5 lg:p-6">
          <div className="demo-windowbar flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-2 pb-4 sm:px-3 sm:pb-5">
            <div className="demo-brand flex min-w-0 items-center gap-3">
              <Sparkle aria-hidden="true" size={16} weight="fill" className="demo-brand-icon shrink-0 text-lamp" />
              <span className="demo-brand-label font-mono text-[9px] tracking-[0.1em] text-white/80 sm:text-[10px]">CHAE / PROJECT Q&A</span>
            </div>
            <span className="demo-badge flex shrink-0 items-center gap-2 font-mono text-[9px] tracking-[0.08em] text-white/75 sm:text-[10px]">
              PREPARED Q&A
            </span>
          </div>
          <div className="demo-layout grid gap-4 lg:grid-cols-[minmax(0,1.35fr)_minmax(240px,0.65fr)] lg:gap-5">
          <div className="demo-playground min-w-0 rounded-xl bg-bg p-4 text-fg sm:p-6" style={{ backgroundColor: "var(--demo-surface)", color: "var(--demo-surface-fg)" }}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              ask(question);
            }}
          >
            <label
              htmlFor="q"
              className="demo-label mb-2 block font-mono text-[11px] tracking-wide text-faint"
            >
              질문
            </label>
            <div className="demo-input-row flex items-center gap-2 rounded-xl border border-border bg-bg px-4 py-2.5 transition-colors focus-within:border-accent">
              <input
                id="q"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                maxLength={500}
                placeholder="예: Journee에서 무엇을 구현했나요?"
                className="demo-input min-w-0 flex-1 bg-transparent text-fg outline-none placeholder:text-faint"
              />
              <button
                type="submit"
                disabled={busy || !question.trim()}
                aria-label="질문 보내기"
                className="demo-send flex size-11 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-fg transition-transform active:scale-95"
              >
                <ArrowUp size={18} weight="bold" />
              </button>
            </div>
          </form>

          <div className="demo-samples mt-3 flex flex-wrap gap-2">
            {sampleQuestions.map((q) => (
              <button
                key={q}
                onClick={() => {
                  setQuestion(q);
                  ask(q);
                }}
                disabled={busy}
                className="demo-sample min-h-11 rounded-full border border-border px-3 font-mono text-xs text-muted transition-colors hover:border-accent hover:bg-accent hover:text-accent-fg disabled:opacity-40"
              >
                {q}
              </button>
            ))}
          </div>

          {/* 응답: 생각중(스켈레톤) / 답변(타이핑) / 빈 상태 */}
          <div ref={responseRef} className="demo-response mt-6 scroll-mt-28 border-t border-border pt-6">
            {phase === "thinking" ? (
              <div className="demo-skeleton space-y-2.5" aria-hidden="true">
                <div className="demo-skeleton-bar h-3 w-3/4 animate-pulse rounded bg-border-strong" />
                <div className="demo-skeleton-bar h-3 w-full animate-pulse rounded bg-border-strong" />
                <div className="demo-skeleton-bar h-3 w-5/6 animate-pulse rounded bg-border-strong" />
              </div>
            ) : shown ? (
              <div>
                <div className="demo-answer-label mb-2 flex items-center gap-1.5 font-mono text-xs text-fg">
                  <Sparkle size={13} weight="fill" className="text-accent" />
                  어시스턴트
                </div>
                <p className="demo-answer whitespace-pre-wrap break-keep leading-[1.8] text-fg">
                  {shown}
                  {phase === "answering" && (
                    <span className="demo-cursor ml-0.5 inline-block h-[1.1em] w-[2px] -translate-y-[1px] animate-pulse bg-accent align-middle" />
                  )}
                </p>
                {phase === "done" && evidence && (
                  <a
                    href={evidence.href}
                    target={evidence.external ? "_blank" : undefined}
                    rel={evidence.external ? "noreferrer" : undefined}
                    className="demo-evidence mt-4 inline-flex min-h-11 items-center gap-2 rounded-full border border-accent bg-accent px-3 text-xs font-medium text-accent-fg transition-colors hover:border-accent-hover hover:bg-accent-hover"
                  >
                    근거 보기 · {evidence.label}
                    {evidence.external && <span aria-hidden="true">↗</span>}
                  </a>
                )}
              </div>
            ) : (
              <p className="demo-empty text-sm text-faint">
                질문을 입력하거나 위 예시를 눌러보세요.
              </p>
            )}
          </div>
          </div>
          <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">
            {announcement}
          </p>

          <aside className="demo-inspector flex flex-col rounded-xl border border-white/20 p-5 sm:p-6">
            <div className="demo-inspector-heading">
              <h3 className="demo-inspector-title text-sm font-semibold text-white">인터랙션 설계</h3>
            </div>
            <ol className="demo-flow mt-6 space-y-5">
              {[
                { number: "01", title: "질문 입력", detail: "자유 입력 또는 예시 질문 선택" },
                { number: "02", title: "답변 준비", detail: "질문 의도에 맞는 답변 연결" },
                { number: "03", title: "응답 확인", detail: "읽기 쉬운 속도로 답변 표시" },
              ].map((step, index) => {
                const active = phase !== "idle" && index === (phase === "thinking" ? 1 : 2);
                return (
                  <li key={step.number} className="demo-flow-step border-l border-white/15 pl-4">
                    <p className={`demo-flow-title text-sm font-medium ${active ? "text-lamp" : "text-white"}`}>{step.title}</p>
                    <p className="demo-flow-detail mt-1 break-keep text-xs leading-5 text-white/70">{step.detail}</p>
                  </li>
                );
              })}
            </ol>
            <div className="demo-status mt-auto border-t border-white/20 pt-5">
              <p className="demo-status-value flex items-center gap-2 text-sm font-medium text-white" aria-live="polite">
                <span className={`demo-status-dot size-2 rounded-full ${busy ? "animate-pulse bg-lamp" : phase === "done" ? "bg-lamp" : "bg-white/40"}`} />
                {phase === "thinking" ? "답변 준비 중" : phase === "answering" ? "응답 표시 중" : phase === "done" ? "응답 완료" : "질문을 기다리는 중"}
              </p>
            </div>
          </aside>
          </div>
        </div>

        <p className="demo-note mt-4 font-mono text-[11px] tracking-wide text-faint">
          이 화면은 준비된 질문과 답변을 재생합니다. 근거 링크에서 실제 작업을 확인할 수 있습니다.
        </p>
      </div>
    </section>
  );
}
