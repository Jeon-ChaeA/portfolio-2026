"use client";

import dynamic from "next/dynamic";

const LampCanvas = dynamic(() => import("./LampCanvas"), {
  ssr: false,
  loading: () => null, // 로딩 중엔 빈 공간 (도형 깜빡임 제거)
});

export function LampStage() {
  return (
    <div className="relative h-[60vh] min-h-[420px] w-full cursor-grab touch-none active:cursor-grabbing">
      <LampCanvas />
    </div>
  );
}
