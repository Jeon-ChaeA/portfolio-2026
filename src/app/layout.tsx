import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";

// 라벨·숫자·메타용 모노 (2026 테크니컬 감성).
const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "전채아 · Portfolio",
  description:
    "디자인 경험을 바탕으로 아이디어를 실제로 쓰이는 AI 제품으로 만듭니다. 기획부터 구현과 배포까지 이어갑니다.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={`${jetbrains.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        {/* 테마 깜빡임(FOUC) 방지 — 페인트 전에 data-theme 설정 */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var t=localStorage.getItem('theme');if(t==='dark'||t==='light'){document.documentElement.setAttribute('data-theme',t);}}catch(e){}})();",
          }}
        />
        {/* Wanted Sans: self-host (동일 출처, 서브셋 유지, font-display: swap). OFL. */}
        {/* eslint-disable-next-line @next/next/no-css-tags -- Keeps Wanted Sans Korean unicode-range subsets self-hosted. */}
        <link rel="stylesheet" href="/fonts/wanted-sans/WantedSansVariable.css" />
      </head>
      <body className="min-h-full flex flex-col bg-bg text-fg">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-accent-fg"
        >
          본문 바로가기
        </a>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
