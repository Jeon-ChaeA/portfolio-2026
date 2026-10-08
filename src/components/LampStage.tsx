"use client";

import dynamic from "next/dynamic";
import { Component, useCallback, useEffect, useState, type ReactNode } from "react";

function LampPreview({ isOn }: { isOn: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={isOn ? "/lamp-preview.png" : "/lamp-preview-off.png"} alt={`${isOn ? "켜진" : "꺼진"} 데스크 램프`} className="h-full w-full object-contain" />
  );
}

class LampBoundary extends Component<{ children: ReactNode; onFailure: () => void; isOn: boolean }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onFailure(); }
  render() { return this.state.failed ? <LampPreview isOn={this.props.isOn} /> : this.props.children; }
}

const LampCanvas = dynamic(() => import("./LampCanvas"), {
  ssr: false,
  loading: () => null,
});

export function LampStage({ isOn = false, durationMs = 300, onModelReady, onToggle }: { isOn?: boolean; durationMs?: number; onModelReady?: () => void; onToggle?: () => void }) {
  const [mountCanvas, setMountCanvas] = useState(false);
  const [ready, setReady] = useState(false);
  const [lost, setLost] = useState(false);
  useEffect(() => {
    const requestIdle = window.requestIdleCallback?.bind(window);
    const cancelIdle = window.cancelIdleCallback?.bind(window);
    if (requestIdle) {
      const idleId = requestIdle(() => setMountCanvas(true), { timeout: 900 });
      return () => cancelIdle?.(idleId);
    }

    const timeoutId = window.setTimeout(() => setMountCanvas(true), 250);
    return () => window.clearTimeout(timeoutId);
  }, []);
  const onReady = useCallback(() => {
    setReady(true);
    onModelReady?.();
  }, [onModelReady]);
  const onLost = useCallback(() => setLost(true), []);
  return (
    <div className="relative">
      <div className="relative h-[clamp(260px,75vw,340px)] w-full sm:h-[380px] lg:h-[clamp(380px,55vh,540px)] xl:h-[clamp(420px,59vh,580px)]" role="img" aria-label={`드래그로 회전하는 데스크 램프, ${isOn ? "켜짐" : "꺼짐"}`}>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[5%] top-[2%] h-[65%] w-[85%] rounded-full bg-[radial-gradient(ellipse,rgba(253,208,79,0.16)_0%,rgba(253,208,79,0.055)_40%,transparent_70%)] transition-opacity motion-reduce:transition-none"
          style={{ opacity: isOn ? 1 : 0, transitionDuration: `${durationMs}ms`, transitionTimingFunction: "linear" }}
        />
        <div aria-hidden="true" className="pointer-events-none absolute bottom-[7%] left-[30%] h-[3%] w-[40%] rounded-[50%] bg-fg/[0.08] blur-md" />
        <LampBoundary onFailure={onLost} isOn={isOn}>
          {(!ready || lost) && <div className="absolute inset-0"><LampPreview isOn={isOn} /></div>}
          {mountCanvas && !lost && <div className={`absolute inset-0 ${ready ? "opacity-100" : "opacity-0"}`}>
            <LampCanvas isOn={isOn} durationMs={durationMs} onReady={onReady} onLost={onLost} />
          </div>}
        </LampBoundary>
      </div>
      <div className="mt-1 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-[11px] leading-5 tracking-[-0.01em] text-muted sm:mt-2 sm:text-xs">
        <p>{ready && !lost ? "드래그해서 둘러보세요" : "아이디어를 밝히는 빛"}</p>
        {onToggle && ready && !lost && <button
          type="button" aria-label="램프 조명" aria-pressed={isOn} onClick={onToggle}
          className="group inline-flex min-h-11 items-center gap-2.5 rounded-md px-1 text-muted transition-colors hover:text-fg"
        >
          <span>조명</span>
          <span aria-hidden="true" className={`relative h-5 w-9 rounded-full border transition-colors motion-reduce:transition-none ${isOn ? "border-[#d6a32e] bg-lamp" : "border-border-strong bg-fg/10"}`}>
            <span className={`absolute left-0.5 top-0.5 h-3.5 w-3.5 rounded-full bg-white shadow-sm transition-transform motion-reduce:transition-none ${isOn ? "translate-x-4" : "translate-x-0"}`} />
          </span>
        </button>}
      </div>
    </div>
  );
}
