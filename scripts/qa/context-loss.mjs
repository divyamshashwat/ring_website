// Phone: drops the hero's WebGL context mid-session and checks the page never shows a black canvas.
import { chromium, devices } from 'playwright';
import { chromiumPath } from './chromium.mjs';
const url = process.argv[2] ?? 'http://localhost:3100/?debug';
const out = process.argv[3] ?? 'qa';
const browser = await chromium.launch({ executablePath: chromiumPath(), args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const ctx = await browser.newContext({ ...devices['iPhone 13'], deviceScaleFactor: 1 });
const page = await ctx.newPage();
await page.goto(url, { waitUntil: 'load' });
await page.waitForTimeout(12000);
const state = () => page.evaluate(() => {
  const c = document.querySelector('canvas');
  return { canvas: !!c, canvasVisible: c ? getComputedStyle(c.parentElement).visibility !== 'hidden' && getComputedStyle(c).visibility !== 'hidden' : false, still: !!document.querySelector('main img'), dpr: c ? +(c.width / c.clientWidth).toFixed(2) : 0 };
});
console.log('before', await state());
await page.evaluate(() => { const gl = document.querySelector('canvas').getContext('webgl2'); window.__ext = gl.getExtension('WEBGL_lose_context'); window.__ext.loseContext(); });
await page.waitForTimeout(600);
console.log('lost  ', await state());
await page.screenshot({ path: `${out}/ctx-lost.png` });
await page.evaluate(() => window.__ext.restoreContext());
await page.waitForTimeout(3000);
console.log('back  ', await state());
await page.screenshot({ path: `${out}/ctx-back.png` });
await browser.close();
