// 개발용 스크린샷 도구(커밋 안 함). node scripts/shot.mjs <url> <out> [width] [height]
import { chromium } from "playwright";

const url = process.argv[2] || "http://localhost:3000";
const out = process.argv[3] || "shot.png";
const w = Number(process.argv[4]) || 1440;
const h = Number(process.argv[5]) || 900;

const scheme = process.argv[6]; // "dark" | "light" (선택)
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: w, height: h } });
if (scheme) await p.emulateMedia({ colorScheme: scheme });
try {
  await p.goto(url, { waitUntil: "load", timeout: 25000 });
} catch {
  /* animated sites may never settle; screenshot anyway */
}
await p.waitForTimeout(Number(process.argv[7]) || 2800);
const sel = process.argv[8];
if (sel) {
  await p.evaluate((s) => document.querySelector(s)?.scrollIntoView({ block: "start" }), sel);
  await p.waitForTimeout(1200);
}
await p.screenshot({ path: out });
await b.close();
console.log("shot ->", out);
