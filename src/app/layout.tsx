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
  title: "전채아 · Product Engineer",
  description:
    "기획부터 디자인, 구현, 자동화까지 혼자 끝까지 내는 제너럴리스트 프로덕트 엔지니어. AI 제품을 end-to-end로 만듭니다.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={`${jetbrains.variable} h-full antialiased`}>
      <head>
        {/* 테마 깜빡임(FOUC) 방지 — 페인트 전에 data-theme 설정 */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var t=localStorage.getItem('theme');if(t==='dark'||t==='light'){document.documentElement.setAttribute('data-theme',t);}}catch(e){}})();",
          }}
        />
        {/* Wanted Sans: 한글+라틴 본문·UI (2026 모던 그로테스크, OFL). */}
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/wanteddev/wanted-sans@v1.0.1/packages/wanted-sans/fonts/webfonts/variable/split/WantedSansVariable.min.css"
        />
      </head>
      <body className="min-h-full flex flex-col bg-bg text-fg">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
