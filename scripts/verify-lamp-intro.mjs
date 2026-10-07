import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { mkdir } from 'node:fs/promises';

const output = join(tmpdir(), 'portfolio-2026-lamp-intro');
await mkdir(output, { recursive: true });
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.addInitScript(() => {
    window.lampSamples = [];
    setInterval(() => {
      const title = document.querySelector('h1 span');
      const button = document.querySelector('button[aria-pressed]');
      if (title) window.lampSamples.push({ time: performance.now(), on: button?.getAttribute('aria-pressed'), color: getComputedStyle(title).color });
    }, 40);
  });
  let releaseModel;
  const gate = new Promise(resolve => { releaseModel = resolve; });
  await page.route('**/lamp.glb*', async route => { await gate; await route.continue(); });
  await page.goto('http://localhost:3000/', { waitUntil: 'domcontentloaded' });
  await page.locator('#top img[src="/lamp-preview-off.png"]').waitFor();
  assert.match(await page.locator('h1 span').getAttribute('class'), /text-accent/);
  releaseModel();
  await page.waitForFunction(() => document.querySelector('button[aria-pressed]')?.getAttribute('aria-pressed') === 'true');
  await page.waitForTimeout(1600);
  await page.waitForFunction(() => getComputedStyle(document.querySelector('h1 span')).color === 'rgb(253, 208, 79)');
  const samples = await page.evaluate(() => window.lampSamples);
  assert(samples.some(s => s.on === 'false'), 'Model must appear switched off');
  const firstOff = samples.find(s => s.on === 'false');
  const firstOn = samples.find(s => s.on === 'true');
  assert(firstOn.time - firstOff.time >= 180, 'Must pause before ignition');
  assert(new Set(samples.filter(s => s.on === 'true').map(s => s.color)).size > 3, 'Title must fade through intermediate colors');
  assert.equal(await page.locator('h1 span').evaluate(el => getComputedStyle(el).color), 'rgb(253, 208, 79)');
  await page.screenshot({ path: join(output, 'desktop-on.png') });
  const lamp = page.locator('button[aria-pressed]');
  await lamp.click();
  await page.waitForTimeout(1600);
  assert.equal(await lamp.getAttribute('aria-pressed'), 'false', 'Manual off must not restart intro');
  assert.equal(await page.locator('h1 span').evaluate(el => getComputedStyle(el).color), 'rgb(30, 58, 140)');
  await page.screenshot({ path: join(output, 'desktop-off.png') });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() => scrollTo(0, 0));
  await page.screenshot({ path: join(output, 'mobile.png') });
  assert.deepEqual(errors, []);

  const manual = await browser.newPage();
  await manual.addInitScript(() => {
    const observer = new MutationObserver(() => {
      const button = document.querySelector('button[aria-pressed="false"]');
      if (button) { observer.disconnect(); button.click(); button.click(); }
    });
    observer.observe(document, { subtree: true, childList: true });
  });
  await manual.goto('http://localhost:3000/', { waitUntil: 'networkidle' });
  await manual.locator('button[aria-pressed]').waitFor();
  await manual.waitForTimeout(1800);
  assert.equal(await manual.locator('button[aria-pressed]').getAttribute('aria-pressed'), 'false', 'Early manual input must cancel automatic ignition');
  await manual.close();

  const reduced = await browser.newPage({ reducedMotion: 'reduce' });
  await reduced.goto('http://localhost:3000/', { waitUntil: 'networkidle' });
  await reduced.waitForFunction(() => document.querySelector('button[aria-pressed]')?.getAttribute('aria-pressed') === 'true');
  assert.equal(await reduced.locator('h1 span').evaluate(el => getComputedStyle(el).transitionDuration), '0s');
  console.log(`PASS: unlit loading preview, delayed gradual ignition, synchronized title, manual override, reduced motion. Screenshots: ${output}`);
} finally { await browser.close(); }
