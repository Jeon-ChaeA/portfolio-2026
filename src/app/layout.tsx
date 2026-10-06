import type { Metadata } from "next";
import { EB_Garamond } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";

// 라틴 디스플레이/숫자/라벨용. 2024 브랜드 상속.
const ebGaramond = EB_Garamond({
  variable: "--font-eb-garamond",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "전채아 · Product Engineer",
  description:
    "기획부터 디자인, 구현, 자동화까지 혼자 끝까지 내는 제너럴리스트 프로덕트 엔지니어. AI 제품을 end-to-end로 만듭니다.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={`${ebGaramond.variable} h-full antialiased`}>
      <head>
        {/* Pretendard: 한글 본문·UI. 2024와 동일한 dynamic-subset CDN. */}
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body className="min-h-full flex flex-col bg-bg text-fg">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
