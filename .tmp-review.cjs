const { chromium } = require('playwright');
(async () => {
 const browser = await chromium.launch({headless:true});
 const cases = [
  {name:'desktop', viewport:{width:1440,height:1000}},
  {name:'mobile', viewport:{width:390,height:844}},
  {name:'dark', viewport:{width:1440,height:1000}, theme:'dark'},
  {name:'reduced-motion', viewport:{width:1440,height:1000}, reducedMotion:'reduce'}
 ];
 for (const c of cases) {
  const context = await browser.newContext({viewport:c.viewport, reducedMotion:c.reducedMotion});
  if (c.theme) await context.addInitScript(t => localStorage.setItem('theme', t), c.theme);
  const page = await context.newPage();
  const errors=[]; page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://localhost:3000',{waitUntil:'networkidle', timeout:60000});
  await page.waitForTimeout(1800);
  const metrics=await page.evaluate(()=>({
    viewport:innerWidth, documentWidth:document.documentElement.scrollWidth,
    height:document.documentElement.scrollHeight,
    bg:getComputedStyle(document.body).backgroundColor,
    h1:document.querySelector('h1')?.innerText,
    headings:[...document.querySelectorAll('main h2')].map(x=>({text:x.innerText,font:getComputedStyle(x).fontFamily,size:getComputedStyle(x).fontSize})),
    motion:matchMedia('(prefers-reduced-motion: reduce)').matches,
    videos:[...document.querySelectorAll('video')].map(v=>({src:v.currentSrc||v.getAttribute('src'),poster:v.poster,preload:v.preload})),
    fonts:document.fonts.status
  }));
  await page.screenshot({path:`.tmp-review-${c.name}.png`,fullPage:true, animations:'disabled', timeout:60000});
  console.log(c.name,JSON.stringify({metrics,errors}));
  await context.close();
 }
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
