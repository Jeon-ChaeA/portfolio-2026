"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp, Sparkle } from "@phosphor-icons/react";
import { demoAnswers, sampleQuestions } from "@/lib/profile";

const FALLBACK =
  "이 미리보기에서는 위 예시 질문에 답할 수 있어요. 더 궁금한 점은 아래 연락처로 편하게 물어봐 주세요!";

// 입력과 가장 잘 맞는 준비된 답변을 고릅니다. (정확히 일치 → 키워드 → 폴백)
function findAnswer(q: string): string {
  const t = q.trim().toLowerCase();
  const exact = demoAnswers.find((d) => d.q.toLowerCase() === t);
  if (exact) return exact.a;
  if (/(ai|llm|인공지능|자동화)/.test(t)) return demoAnswers[1].a;
  if (/(자신|best|추천|대표|자랑)/.test(t)) return demoAnswers[2].a;
  if (/(프로덕트|제품|만든|프로젝트|작업)/.test(t)) return demoAnswers[0].a;
  return FALLBACK;
}

type Phase = "idle" | "thinking" | "answering" | "done";

export function AiDemo() {
  const [question, setQuestion] = useState("");
  const [phase, setPhase] = useState<Phase>("idle");
  const [shown, setShown] = useState("");
  const fullRef = useRef("");

  const busy = phase === "thinking" || phase === "answering";

  function ask(q: string) {
    const text = q.trim();
    if (!text || busy) return;
    fullRef.current = findAnswer(text);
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
      className="demo-section scroll-mt-24 px-6 py-24 sm:px-10 sm:py-32 lg:px-12"
    >
      <div className="demo-container mx-auto w-full max-w-[1200px]">
        {/* 헤더 */}
        <div className="demo-header flex items-end justify-between gap-6 border-b border-border pb-6">
          <h2 className="demo-title text-[clamp(2rem,5.2vw,3.25rem)] font-black leading-[1.04] tracking-[-0.04em]">
            직접 물어보세요
          </h2>
          <span className="demo-eyebrow hidden shrink-0 font-mono text-xs tracking-[0.06em] text-muted sm:block">
            AI DEMO
          </span>
        </div>

        <p className="demo-intro mt-6 max-w-[52ch] break-keep text-[15px] leading-[1.8] text-muted sm:text-base">
          말로 설명하는 대신 보여드립니다. 아래 예시 질문을 눌러, 제가 설계한
          어시스턴트가 저를 어떻게 소개하는지 확인해 보세요.
        </p>

        <div className="demo-card mt-10 max-w-2xl rounded-2xl border border-border bg-bg-elev p-5 sm:p-6">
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
              </div>
            ) : (
              <p className="demo-empty text-sm text-faint">
                질문을 입력하거나 위 예시를 눌러보세요.
              </p>
            )}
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
