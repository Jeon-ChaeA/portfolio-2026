"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp, Sparkle } from "@phosphor-icons/react";
import { demoAnswers, sampleQuestions } from "@/lib/profile";
import { RevealText } from "./Reveal";

const FALLBACK =
  "이 미리보기에서는 위 예시 질문에 답할 수 있어요. 더 궁금한 점은 아래 연락처로 편하게 물어봐 주세요!";

// 입력과 가장 잘 맞는 준비된 답변을 고릅니다. (정확히 일치 → 키워드 → 폴백)
function findAnswer(q: string): string {
  const t = q.trim().toLowerCase();
  const exact = demoAnswers.find((d) => d.q.toLowerCase() === t);
  if (exact) return exact.a;
  if (/(ai|llm|인공지능|자동화|회사|업무)/.test(t)) return demoAnswers[0].a;
  if (/(팀|협업|공동|journee|역할)/.test(t)) return demoAnswers[1].a;
  if (/(피드백|사용자|개선|테스트)/.test(t)) return demoAnswers[2].a;
  if (/(자신|best|추천|대표|자랑)/.test(t)) return demoAnswers[0].a;
  if (/(프로덕트|제품|만든|프로젝트|작업)/.test(t)) return demoAnswers[0].a;
  return FALLBACK;
}

type EvidenceLink = { label: string; href: string; external?: boolean };

function findEvidence(q: string): EvidenceLink | null {
  const t = q.trim().toLowerCase();
  if (/(팀|협업|공동|journee|역할)/.test(t)) {
    return { label: "Journee 팀 프로젝트", href: "https://github.com/ShiftLeftt/travelProduct", external: true };
  }
  if (/(피드백|사용자|개선|테스트)/.test(t)) {
    return { label: "사용자 피드백 경험", href: "https://jeon-chaea.github.io/KoreaPostalServiceAgency_Portfolio/", external: true };
  }
  if (/(ai|llm|인공지능|자동화|회사|업무)/.test(t)) {
    return { label: "경력과 주요 업무", href: "#about" };
  }
  if (/(프로덕트|제품|프로젝트|작업)/.test(t)) {
    return { label: "주요 프로젝트", href: "#work" };
  }
  return null;
}

type Phase = "idle" | "thinking" | "answering" | "done";

export function AiDemo() {
  const [question, setQuestion] = useState("");
  const [phase, setPhase] = useState<Phase>("idle");
  const [shown, setShown] = useState("");
  const [evidence, setEvidence] = useState<EvidenceLink | null>(null);
  const fullRef = useRef("");

  const busy = phase === "thinking" || phase === "answering";

  function ask(q: string) {
    const text = q.trim();
    if (!text || busy) return;
    fullRef.current = findAnswer(text);
    setEvidence(findEvidence(text));
    setShown("");
    setPhase("thinking");
  }

  // 생각하는 척 짧은 지연 → 타이핑 시작
  useEffect(() => {
    if (phase !== "thinking") return;
    const t = setTimeout(() => setPhase("answering"), 450);
    return () => clearTimeout(t);
  }, [phase]);

  // 한 글자씩 재생 (reduced-motion이면 즉시 표시)
  useEffect(() => {
    if (phase !== "answering") return;
    const full = fullRef.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(full);
      setPhase("done");
      return;
    }
    let i = 0;
    const id = setInterval(() => {
      i += 2;
      setShown(full.slice(0, i));
      if (i >= full.length) {
        clearInterval(id);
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
        <div className="demo-header mb-8 grid gap-5 sm:grid-cols-[1fr_auto] sm:items-end">
          <div>
            <p className="demo-eyebrow mb-4 font-mono text-xs tracking-[0.06em] text-accent">DEMO / INTERACTIVE</p>
            <h2 className="demo-title font-display text-[clamp(2rem,5.2vw,3.25rem)] font-semibold leading-[1.14] tracking-[-0.035em]">
              <RevealText>직접 물어보세요</RevealText>
            </h2>
          </div>
          <p className="demo-intro max-w-[46ch] break-keep text-[15px] leading-[1.8] text-muted sm:text-right sm:text-base">
            말로 설명하는 대신 보여드립니다. 예시 질문으로 제가 설계한 어시스턴트의 응답을 확인해 보세요.
          </p>
        </div>

        <div className="demo-card mt-10 overflow-hidden rounded-2xl bg-[#121318] p-3 text-white shadow-[0_28px_80px_rgba(18,19,24,0.12)] sm:p-5 lg:p-6">
          <div className="demo-windowbar flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-2 pb-4 sm:px-3 sm:pb-5">
            <div className="demo-brand flex min-w-0 items-center gap-3">
              <Sparkle aria-hidden="true" size={16} weight="fill" className="demo-brand-icon shrink-0 text-lamp" />
              <span className="demo-brand-label font-mono text-[9px] tracking-[0.1em] text-white/80 sm:text-[10px]">CHAE / ASK ME ANYTHING</span>
            </div>
            <span className="demo-badge flex shrink-0 items-center gap-2 font-mono text-[9px] tracking-[0.08em] text-white/65 sm:text-[10px]">
              PREPARED Q&A <span className="demo-badge-dot size-1.5 rounded-full bg-lamp" />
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
                placeholder="예: 어떤 프로덕트를 만들었나요?"
                className="demo-input min-w-0 flex-1 bg-transparent text-fg outline-none placeholder:text-faint"
              />
              <button
                type="submit"
                disabled={busy || !question.trim()}
                aria-label="질문 보내기"
                className="demo-send flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-fg transition-transform active:scale-95 disabled:opacity-40"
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
                className="demo-sample min-h-9 rounded-full border border-border px-3 font-mono text-xs text-muted transition-colors hover:border-accent hover:text-accent disabled:opacity-40"
              >
                {q}
              </button>
            ))}
          </div>

          {/* 응답: 생각중(스켈레톤) / 답변(타이핑) / 빈 상태 */}
          <div className="demo-response mt-6 border-t border-border pt-6">
            {phase === "thinking" ? (
              <div className="demo-skeleton space-y-2.5" aria-live="polite">
                <div className="demo-skeleton-bar h-3 w-3/4 animate-pulse rounded bg-border-strong" />
                <div className="demo-skeleton-bar h-3 w-full animate-pulse rounded bg-border-strong" />
                <div className="demo-skeleton-bar h-3 w-5/6 animate-pulse rounded bg-border-strong" />
              </div>
            ) : shown ? (
              <div aria-live="polite">
                <div className="demo-answer-label mb-2 flex items-center gap-1.5 font-mono text-xs text-accent">
                  <Sparkle size={13} weight="fill" />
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
                    className="demo-evidence mt-4 inline-flex min-h-9 items-center gap-2 rounded-full border border-accent/30 px-3 text-xs font-medium text-accent transition-colors hover:border-accent hover:bg-accent/5"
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

          <aside className="demo-inspector flex flex-col rounded-xl border border-white/20 p-5 sm:p-6">
            <div className="demo-inspector-heading flex items-center justify-between gap-3">
              <h3 className="demo-inspector-title text-sm font-semibold text-white">인터랙션 설계</h3>
              <span className="demo-inspector-code font-mono text-[10px] tracking-[0.08em] text-white/65">FLOW / 03</span>
            </div>
            <ol className="demo-flow mt-6 space-y-5">
              {[
                { number: "01", title: "질문 입력", detail: "자유 입력 또는 예시 질문 선택" },
                { number: "02", title: "답변 준비", detail: "질문 의도에 맞는 답변 연결" },
                { number: "03", title: "응답 확인", detail: "읽기 쉬운 속도로 답변 표시" },
              ].map((step, index) => (
                <li key={step.number} className="demo-flow-step flex gap-4">
                  <span className={`demo-flow-number font-mono text-xs tabular-nums ${phase !== "idle" && index === (phase === "thinking" ? 1 : 2) ? "text-lamp" : "text-white/65"}`}>
                    {step.number}
                  </span>
                  <div>
                    <p className="demo-flow-title text-sm font-medium text-white">{step.title}</p>
                    <p className="demo-flow-detail mt-1 break-keep text-xs leading-5 text-white/70">{step.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="demo-status mt-auto border-t border-white/20 pt-5">
              <p className="demo-status-label font-mono text-[10px] tracking-[0.08em] text-white/65">CURRENT STATE</p>
              <p className="demo-status-value mt-2 flex items-center gap-2 text-sm font-medium text-white" aria-live="polite">
                <span className={`demo-status-dot size-2 rounded-full ${busy ? "animate-pulse bg-lamp" : phase === "done" ? "bg-lamp" : "bg-white/40"}`} />
                {phase === "thinking" ? "답변 준비 중" : phase === "answering" ? "응답 표시 중" : phase === "done" ? "응답 완료" : "질문을 기다리는 중"}
              </p>
            </div>
          </aside>
          </div>
        </div>

        <p className="demo-note mt-4 font-mono text-[11px] tracking-wide text-faint">
          예시 질문에 대한 준비된 응답이에요. 실제 버전은 Claude API 서버리스
          라우트로 동작하도록 구현돼 있습니다.
        </p>
      </div>
    </section>
  );
}
