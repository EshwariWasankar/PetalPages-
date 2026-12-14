import { chromium } from '@playwright/test';
import { mkdirSync } from 'node:fs';
const BASE='http://localhost:5199';
const OUT='design/screenshots/phase1';
mkdirSync(OUT,{recursive:true});
const b=await chromium.launch();

// desktop viewport
{
  const ctx=await b.newContext({viewport:{width:1280,height:800},deviceScaleFactor:1});
  const p=await ctx.newPage();
  await p.goto(BASE+'/write/new',{waitUntil:'networkidle'}); await p.waitForTimeout(900);
  await p.screenshot({path:OUT+'/desktop-write-adaptive.png'});
  await p.locator('button',{hasText:'Adaptive Diary'}).first().click(); await p.waitForTimeout(400);
  for (const [tpl,slug] of [['Sakura Notes','sakura'],['Cozy Cafe','cafe'],['Cloud Journal','clouds'],['Vintage Bloom','vintage']]){
    await p.locator('button',{hasText:tpl}).first().click({timeout:8000});
    await p.waitForTimeout(1300); await p.keyboard.press('Escape'); await p.waitForTimeout(400);
    await p.screenshot({path:`${OUT}/desktop-write-${slug}.png`});
    await p.locator('button',{hasText:tpl}).first().click().catch(()=>{}); await p.waitForTimeout(300);
  }
  await p.keyboard.press('Escape');
  await p.goto(BASE+'/home',{waitUntil:'networkidle'}); await p.waitForTimeout(600);
  await p.screenshot({path:OUT+'/desktop-home.png'});
  await ctx.close();
}
// reduced motion
{
  const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true,reducedMotion:'reduce'});
  const p=await ctx.newPage();
  await p.goto(BASE+'/write/new',{waitUntil:'networkidle'}); await p.waitForTimeout(900);
  await p.screenshot({path:OUT+'/reduced-motion-write.png'});
  await p.locator('button',{hasText:'Adaptive Diary'}).first().click(); await p.waitForTimeout(400);
  await p.locator('button',{hasText:'Sakura Notes'}).first().click({timeout:8000});
  await p.waitForTimeout(1300); await p.keyboard.press('Escape'); await p.waitForTimeout(400);
  await p.screenshot({path:OUT+'/reduced-motion-sakura.png'});
  await ctx.close();
}
// long entry
{
  const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true});
  const p=await ctx.newPage();
  await p.goto(BASE+'/write/new',{waitUntil:'networkidle'}); await p.waitForTimeout(700);
  await p.locator('button',{hasText:'Adaptive Diary'}).first().click(); await p.waitForTimeout(400);
  await p.locator('button',{hasText:'Sakura Notes'}).first().click({timeout:8000});
  await p.waitForTimeout(1200); await p.keyboard.press('Escape'); await p.waitForTimeout(400);
  await p.click('.pp-editor');
  const long='Today felt like a long walk home in the rain. '.repeat(30);
  await p.keyboard.type(long,{delay:2});
  await p.waitForTimeout(600);
  await p.screenshot({path:OUT+'/write-sakura-long.png'});
  await ctx.close();
}
await b.close(); console.log('extra done');
