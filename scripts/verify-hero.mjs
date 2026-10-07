import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const output = join(tmpdir(), 'portfolio-2026-hero-review');
await mkdir(output, { recursive: true });
const browser = await chromium.launch();
const url = process.env.REVIEW_URL || 'http://localhost:3000/';
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url, { waitUntil: 'networkidle' });
  const lamp = page.getByRole('button', { name: '램프 조명', exact: true });
  await lamp.waitFor({ timeout: 30000 });
  await page.waitForFunction(() => document.querySelector('button[aria-pressed]')?.getAttribute('aria-pressed') === 'true');
  await page.waitForTimeout(1400);
  await page.screenshot({ path: join(output, 'desktop.png') });
  await lamp.click();
  assert.equal(await lamp.getAttribute('aria-pressed'), 'false');
  assert.match(await page.locator('h1 span').getAttribute('class'), /text-accent/);
  await page.waitForTimeout(350);
  await page.screenshot({ path: join(output, 'lamp-off.png') });
  await lamp.focus();
  await page.keyboard.press('Space');
  assert.equal(await lamp.getAttribute('aria-pressed'), 'true');
  assert.match(await page.locator('h1 span').getAttribute('class'), /text-lamp/);
  await page.getByRole('button', { name: '테마 전환' }).click();
  await page.screenshot({ path: join(output, 'dark.png') });
  await page.getByRole('button', { name: '테마 전환' }).click();

  for (const width of [320, 390, 768, 1024, 1366]) {
    await page.setViewportSize({ width, height: 844 });
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);
    const title = await page.locator('h1').boundingBox();
    const titleText = await page.locator('h1').evaluate(el => {
      const range = document.createRange(); range.selectNodeContents(el);
      const rect = range.getBoundingClientRect(); return { left: rect.left, right: rect.right };
    });
    assert(title && titleText.left >= 0 && titleText.right <= width, `Title clipped at ${width}`);
    assert(await page.locator('#top').evaluate(el => el.scrollWidth <= el.clientWidth), `Hero overflow at ${width}`);
    await page.screenshot({ path: join(output, `width-${width}.png`) });
  }
  await page.setViewportSize({ width: 390, height: 844 });
  const menu = page.locator('button[aria-controls="mobile-navigation"]');
  await menu.click();
  assert.equal(await menu.getAttribute('aria-expanded'), 'true');
  await page.screenshot({ path: join(output, 'mobile-menu.png') });
  await page.keyboard.press('Escape');
  assert.equal(await menu.getAttribute('aria-expanded'), 'false');
  await menu.click();
  await page.locator('#mobile-navigation a[href="#work"]').click();
  await page.waitForTimeout(700);
  assert.equal(new URL(page.url()).hash, '#work');
  assert.equal(await menu.getAttribute('aria-expanded'), 'false');
  assert.deepEqual(errors, [], 'Normal browsing should have no runtime errors');

  const failure = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await failure.route('**/lamp.glb*', route => route.abort());
  await failure.goto(url, { waitUntil: 'networkidle' });
  await failure.waitForTimeout(1000);
  assert(await failure.locator('h1').isVisible());
  assert(await failure.getByRole('link', { name: '작업 보기', exact: true }).first().isVisible());
  assert(await failure.locator('#top img[src="/lamp-preview-off.png"]').isVisible());
  assert.equal(await failure.getByRole('button', { name: '램프 조명', exact: true }).count(), 0);
  await failure.screenshot({ path: join(output, 'model-fallback.png') });

  await page.goto(url, { waitUntil: 'networkidle' });
  await lamp.waitFor();
  await page.locator('#top canvas').evaluate(canvas => {
    canvas.dispatchEvent(new Event('webglcontextlost', { cancelable: true }));
  });
  await page.locator('#top img').waitFor();
  assert(await page.locator('h1').isVisible());
  console.log(`PASS: responsive hero, light switch, keyboard, mobile navigation, model failure, context loss. Screenshots: ${output}`);
} finally {
  await browser.close();
}
