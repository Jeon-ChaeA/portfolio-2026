const { chromium } = require('playwright');
(async () => {
 const browser = await chromium.launch({headless:true});
 const cases = [
  {name:'desktop-scrolled', viewport:{width:1440,height:1000}},
  {name:'mobile-scrolled', viewport:{width:390,height:844}},
  {name:'dark-scrolled', viewport:{width:1440,height:1000}, theme:'dark'},
  {name:'reduced-scrolled', viewport:{width:1440,height:1000}, reducedMotion:'reduce'}
 ];
 for (const c of cases) {
  const context = await browser.newContext({viewport:c.viewport, reducedMotion:c.reducedMotion});
  if (c.theme) await context.addInitScript(t => localStorage.setItem('theme', t), c.theme);
  const page = await context.newPage(); const errors=[]; page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://localhost:3000',{waitUntil:'networkidle',timeout:60000});
  for(let y=0;y<await page.evaluate(()=>document.documentElement.scrollHeight);y+=Math.round(c.viewport.height*0.7)){await page.evaluate(y=>scrollTo(0,y),y);await page.waitForTimeout(160);}
  await page.waitForTimeout(900); await page.evaluate(()=>scrollTo(0,0)); await page.waitForTimeout(900);
  const metrics=await page.evaluate(()=>({width:innerWidth,docWidth:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,headings:[...document.querySelectorAll('main h2')].map(e=>({text:e.innerText,font:getComputedStyle(e).fontFamily,weight:getComputedStyle(e).fontWeight,rect:[Math.round(e.getBoundingClientRect().width),Math.round(e.getBoundingClientRect().height)]})),hiddenReveals:[...document.querySelectorAll('[data-reveal],.reveal')].filter(e=>getComputedStyle(e).opacity==='0').length, theme:document.documentElement.dataset.theme||'system',reduced:matchMedia('(prefers-reduced-motion: reduce)').matches}));
  await page.screenshot({path:`.tmp-review-${c.name}.png`,fullPage:true,animations:'disabled',timeout:60000}); console.log(c.name,JSON.stringify({metrics,errors:errors.length?errors.map(e=>e.slice(0,300)):[]})); await context.close();
 }
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
