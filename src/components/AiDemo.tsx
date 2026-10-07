"use client";

import { useState } from "react";
import { ArrowUp, Sparkle } from "@phosphor-icons/react";
import { sampleQuestions } from "@/lib/profile";

export function AiDemo() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function ask(q: string) {
    const text = q.trim();
    if (!text || loading) return;
    setLoading(true);
    setError("");
    setAnswer("");
    try {
      const res = await fetch("/api/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: text }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "오류가 발생했습니다.");
      setAnswer(data.answer);
    } catch (e) {
      setError(e instanceof Error ? e.message : "오류가 발생했습니다.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section
      id="demo"
      className="scroll-mt-24 px-6 py-24 sm:px-10 sm:py-32 lg:px-12"
    >
      <div className="mx-auto w-full max-w-[1200px]">
        {/* 헤더 */}
        <div className="flex items-end justify-between gap-6 border-b border-border pb-6">
          <h2 className="text-[clamp(2rem,5.2vw,3.25rem)] font-black leading-[1.04] tracking-[-0.04em]">
            직접 물어보세요
          </h2>
          <span className="hidden shrink-0 font-mono text-xs tracking-[0.06em] text-muted sm:block">
            LIVE AI DEMO
          </span>
        </div>

        <p className="mt-6 max-w-[52ch] break-keep text-[15px] leading-[1.8] text-muted sm:text-base">
          말로 설명하는 대신 작동하는 걸 보여드립니다. 아래는 제가 직접 설계하고
          배포한 라이브 AI 기능이에요. 저에 대해 궁금한 걸 물어보세요.
        </p>

        <div className="mt-10 max-w-2xl rounded-2xl border border-border bg-bg-elev p-5 sm:p-6">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              ask(question);
            }}
          >
            <label
              htmlFor="q"
              className="mb-2 block font-mono text-[11px] tracking-wide text-faint"
            >
              질문
            </label>
            <div className="flex items-center gap-2 rounded-xl border border-border bg-bg px-4 py-2.5 transition-colors focus-within:border-accent">
              <input
                id="q"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                maxLength={500}
                placeholder="예: 어떤 프로덕트를 만들었나요?"
                className="min-w-0 flex-1 bg-transparent text-fg outline-none placeholder:text-faint"
              />
              <button
                type="submit"
                disabled={loading || !question.trim()}
                aria-label="질문 보내기"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-fg transition-transform active:scale-95 disabled:opacity-40"
              >
                <ArrowUp size={18} weight="bold" />
              </button>
            </div>
          </form>

          <div className="mt-3 flex flex-wrap gap-2">
            {sampleQuestions.map((q) => (
              <button
                key={q}
                onClick={() => {
                  setQuestion(q);
                  ask(q);
                }}
                disabled={loading}
                className="min-h-9 rounded-full border border-border px-3 font-mono text-xs text-muted transition-colors hover:border-accent hover:text-accent disabled:opacity-40"
              >
                {q}
              </button>
            ))}
          </div>

          {/* 응답: 로딩 / 에러 / 답변 / 빈 상태 */}
          <div className="mt-6 border-t border-border pt-6">
            {loading ? (
              <div className="space-y-2.5" aria-live="polite">
                <div className="h-3 w-3/4 animate-pulse rounded bg-border-strong" />
                <div className="h-3 w-full animate-pulse rounded bg-border-strong" />
                <div className="h-3 w-5/6 animate-pulse rounded bg-border-strong" />
              </div>
            ) : error ? (
              <p className="text-sm text-rose-500" role="alert">
                {error}
              </p>
            ) : answer ? (
              <div aria-live="polite">
                <div className="mb-2 flex items-center gap-1.5 font-mono text-xs text-accent">
                  <Sparkle size={13} weight="fill" />
                  어시스턴트
                </div>
                <p className="whitespace-pre-wrap break-keep leading-[1.8] text-fg">
                  {answer}
                </p>
              </div>
            ) : (
              <p className="text-sm text-faint">
                질문을 입력하거나 위 예시를 눌러보세요.
              </p>
            )}
          </div>
        </div>

        <p className="mt-4 font-mono text-[11px] tracking-wide text-faint">
          Claude API · Next.js 서버리스 라우트로 구동. 입력 검증과 상태 처리 포함.
        </p>
      </div>
    </section>
  );
}
