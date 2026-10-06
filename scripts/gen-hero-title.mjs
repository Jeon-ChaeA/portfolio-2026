/**
 * 히어로 타이틀(투사회보체)을 SVG 아웃라인 패스로 생성.
 *
 * 라이선스: 박용준 투사회보체는 웹폰트 임베딩(@font-face)·재배포 금지.
 * → TTF는 이 레포에 커밋하지 않는다. 로컬의 폰트로 "이미지(아웃라인)"만 뽑아
 *   public/hero-title.svg 로 커밋한다(웹 그래픽 사용은 허용).
 *
 * 사용: node scripts/gen-hero-title.mjs
 *   HERO_FONT, HERO_TEXT 환경변수로 폰트 경로·문구 교체 가능.
 */
import opentype from "opentype.js";
import { writeFileSync, readFileSync } from "node:fs";

const FONT =
  process.env.HERO_FONT ||
  "C:/Users/CHAEA JEON/orca/chaea_portfolio/fonts/투사회보체/박용준 투사회보체.ttf";
// 줄바꿈은 "\n". 2줄 스택이 히어로에서 더 임팩트 있음.
const LINES = (process.env.HERO_TEXT || "기획부터\n배포까지").split("\n");
const SIZE = 300;
const STEP = SIZE * 1.02; // 줄 간격(baseline 간격)
const PAD = 16;

const font = opentype.parse(readFileSync(FONT));
const paths = LINES.map((line, i) => font.getPath(line, 0, i * STEP, SIZE));
const bbs = paths.map((p) => p.getBoundingBox());
const x1 = Math.min(...bbs.map((b) => b.x1));
const y1 = Math.min(...bbs.map((b) => b.y1));
const x2 = Math.max(...bbs.map((b) => b.x2));
const y2 = Math.max(...bbs.map((b) => b.y2));
const w = x2 - x1 + PAD * 2;
const h = y2 - y1 + PAD * 2;
const d = paths.map((p) => p.toPathData(2)).join(" ");

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${(x1 - PAD).toFixed(2)} ${(y1 - PAD).toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)}" aria-hidden="true"><path d="${d}" fill="currentColor"/></svg>`;

writeFileSync(new URL("../public/hero-title.svg", import.meta.url), svg);
console.log("wrote public/hero-title.svg", {
  lines: LINES,
  w: Math.round(w),
  h: Math.round(h),
});
