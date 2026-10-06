"use client";

import { useState } from "react";
import { PaperPlaneRight, Sparkle } from "@phosphor-icons/react";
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
    <section id="demo" className="mx-auto max-w-6xl px-5 py-28">
      <div className="mb-10 max-w-2xl">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          이 포트폴리오에게 직접 물어보세요
        </h2>
        <p className="mt-4 leading-relaxed text-muted">
          말로 설명하는 대신 작동하는 걸 보여드립니다. 아래는 제가 직접 설계하고
          배포한 라이브 AI 기능입니다. 저에 대해 궁금한 걸 물어보세요.
        </p>
      </div>

      <div className="rounded-2xl border border-border bg-bg-elev p-5 sm:p-7">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            ask(question);
          }}
        >
          <label htmlFor="q" className="mb-2 block font-mono text-xs text-faint">
            질문
          </label>
          <div className="flex items-center gap-3 rounded-xl border border-border bg-bg px-4 py-3 focus-within:border-accent">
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
              <PaperPlaneRight size={18} weight="fill" />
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
              className="rounded-full border border-border px-3 py-1 text-xs text-muted transition-colors hover:border-accent hover:text-accent disabled:opacity-40"
            >
              {q}
            </button>
          ))}
        </div>

        {/* 응답 영역: 로딩 / 에러 / 답변 / 빈 상태 */}
        <div className="mt-6 border-t border-border pt-6">
          {loading ? (
            <div className="space-y-3" aria-live="polite">
              <div className="h-3 w-3/4 animate-pulse rounded bg-border-strong" />
              <div className="h-3 w-full animate-pulse rounded bg-border-strong" />
              <div className="h-3 w-5/6 animate-pulse rounded bg-border-strong" />
            </div>
          ) : error ? (
            <p className="text-sm text-rose-400" role="alert">
              {error}
            </p>
          ) : answer ? (
            <div aria-live="polite">
              <div className="mb-2 flex items-center gap-1.5 font-mono text-xs text-accent">
                <Sparkle size={13} weight="fill" />
                어시스턴트
              </div>
              <p className="whitespace-pre-wrap leading-relaxed text-fg">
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

      <p className="mt-4 font-mono text-xs text-faint">
        Claude API · Next.js 서버리스 라우트로 구동. 입력 검증과 응답 상태 처리 포함.
      </p>
    </section>
  );
}
