// צילום מסך של כתובת: node scripts/shot.mjs <url> <out.png> [width] [height]
import puppeteer from 'puppeteer-core';

const [url, out, width = '1440', height = '900'] = process.argv.slice(2);
const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: true,
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--hide-scrollbars', '--lang=he-IL'],
});
const page = await browser.newPage();
await page.setViewport({ width: Number(width), height: Number(height), deviceScaleFactor: 1 });
await page.goto(url, { waitUntil: 'networkidle2', timeout: 45000 });
await new Promise((r) => setTimeout(r, 2500));
await page.screenshot({ path: out });
console.log('saved', out, '| title:', await page.title());
await browser.close();
