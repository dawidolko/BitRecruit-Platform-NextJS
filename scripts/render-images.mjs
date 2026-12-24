/*
 * Draws every picture of the site from the running product: shots of the tools for menus and cards, and one share picture per page.
 * Usage: npm run dev, then BASE=http://localhost:3000 PLAYWRIGHT=/path/to/playwright-core/index.mjs CHROME=/path/to/chrome npm run images [shots|og|docs]
 * It needs playwright-core and cwebp on the machine; they are not dependencies of the site.
 */
import { execFileSync } from 'node:child_process';
import { mkdirSync, rmSync } from 'node:fs';

const { chromium } = await import(process.env.PLAYWRIGHT ?? 'playwright-core');
const base = process.env.BASE ?? 'http://localhost:3000';
const wanted = process.argv[2];
const browser = await chromium.launch({ executablePath: process.env.CHROME });
const out = new URL('../public/', import.meta.url).pathname;
const docs = new URL('../docs/screenshots/', import.meta.url).pathname;
for (const folder of [`${out}shots`, `${out}og`, docs]) mkdirSync(folder, { recursive: true });

const PATHS = {
  compare: { en: '/compare/?a=senior-react-developer-ostoja-pay&b=frontend-developer-fernloop', pl: '/pl/porownywarka-ofert/?a=senior-react-developer-ostoja-pay&b=frontend-developer-fernloop' },
  tracker: { en: '/job-application-tracker/', pl: '/pl/lista-aplikacji/' },
  calculator: { en: '/b2b-vs-employment-contract-poland/', pl: '/pl/kalkulator-b2b-uop/' },
  offers: { en: '/offers/', pl: '/pl/oferty/' },
};
const PART = { compare: '.comparetable', tracker: '.columns', calculator: '.calc', offers: '.toolbar' };
const example = () => document.querySelector('.trackempty .btn')?.click();

async function open(path, options) {
  const context = await browser.newContext({ reducedMotion: 'reduce', ...options });
  const page = await context.newPage();
  await page.goto(base + path, { waitUntil: 'load' });
  await page.waitForTimeout(900);
  return { page, close: () => context.close() };
}
const webp = (png, file, quality = 86) => { execFileSync('cwebp', ['-quiet', '-q', String(quality), png, '-o', file]); rmSync(png); };

if (!wanted || wanted === 'shots') {
  for (const [name, paths] of Object.entries(PATHS)) for (const locale of ['en', 'pl']) for (const theme of ['light', 'dark']) {
    const { page, close } = await open(paths[locale], { viewport: { width: 1200, height: 1000 }, colorScheme: theme });
    if (name === 'tracker') { await page.evaluate(example); await page.waitForTimeout(400); }
    await page.addStyleTag({ content: '.toasts,.a11yp,.supb{display:none!important}' });
    const box = await page.locator(PART[name]).boundingBox();
    const pad = 20;
    const png = `${out}shots/tmp.png`;
    const y = Math.max(0, box.y - pad);
    await page.setViewportSize({ width: 1200, height: Math.ceil(y + 700) });
    await page.waitForTimeout(150);
    await page.screenshot({ path: png, clip: { x: Math.max(0, box.x - pad), y, width: Math.min(1120, box.width + pad * 2), height: 700 } });
    webp(png, `${out}shots/${name}-${locale}-${theme}.webp`);
    await close();
  }
}

if (!wanted || wanted === 'og') {
  const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
  const addresses = [...sitemap.matchAll(/<loc>https:\/\/[^/]+(\/[^<]*)<\/loc>/g)].map((match) => match[1]);
  const { page, close } = await open('/', { viewport: { width: 1200, height: 630 }, colorScheme: 'light' });
  for (const address of addresses) {
    await page.goto(base + address, { waitUntil: 'load' });
    await page.waitForTimeout(500);
    const file = await page.evaluate(() => new URL(document.querySelector('meta[property="og:image"]').content).pathname);
    if (address.includes('tracker') || address.includes('lista-aplikacji')) { await page.evaluate(example); await page.waitForTimeout(400); }
    await page.evaluate(() => {
      // The picture keeps the page's own heading and its most telling part, set for a small preview.
      const pick = ['.board', '.comparetable', '.calc', '.columns', '.results', '.offertiles', '.indexlist', '.prose .tablebox', '.prose'].map((name) => document.querySelector(name)).find(Boolean);
      const title = document.querySelector('h1').textContent;
      const icon = document.querySelector('.topictitle > :first-child')?.outerHTML ?? '';
      const logo = document.querySelector('.logo').outerHTML;
      const part = pick.cloneNode(true);
      document.body.innerHTML = '';
      document.body.className = 'share';
      const head = document.createElement('div');
      head.className = 'sharehead';
      head.innerHTML = `<div class="sharelogo">${logo}</div><div class="sharetitle">${icon}<strong></strong></div>`;
      head.querySelector('strong').textContent = title;
      const frame = document.createElement('div');
      frame.className = 'shareframe';
      frame.append(part);
      document.body.append(head, frame);
    });
    await page.addStyleTag({ content: `
      body.share{display:block;width:1200px;height:630px;overflow:hidden;background:#1746c7;color:#fff}
      .sharehead{padding:44px 56px 0}.sharelogo{font-size:24px;color:#fff}.sharelogo svg rect{fill:#fff}.sharelogo svg path:first-of-type{fill:#1746c7}.sharelogo svg path:last-child{fill:#e2a400}
      .sharetitle{display:flex;align-items:center;gap:22px;margin-top:26px;min-height:124px}.sharetitle strong{font-size:54px;line-height:1.08;font-weight:780;font-stretch:118%;letter-spacing:-.034em;text-wrap:balance}.sharetitle .roleicon{background:#fff;color:#1746c7;width:84px;height:84px}.sharetitle .tech{width:84px!important;height:84px!important}
      .shareframe{margin:26px 56px 0;height:420px;overflow:hidden;border-radius:16px 16px 0 0;background:#fff;color:#111b30;padding:24px}.shareframe>.board,.shareframe>.calc,.shareframe>.comparetable{margin:-24px;width:calc(100% + 48px);border:0;box-shadow:none;max-width:none}
      .shareframe .indexlist{width:auto;margin:0}.shareframe .results{margin:0}.shareframe .columns{margin:0}.shareframe .offertiles{margin:0}.bcard{animation:none!important}` });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(150);
    await page.screenshot({ path: out + file.slice(1), type: 'jpeg', quality: 80 });
  }
  await close();
}

if (!wanted || wanted === 'docs') {
  const views = [
    ['home', '/', 1440, 900, 'light'], ['offers', '/offers/', 1440, 900, 'light'], ['compare', PATHS.compare.en, 1440, 900, 'light'], ['calculator', PATHS.calculator.en, 1440, 900, 'dark'],
    ['tracker', PATHS.tracker.en, 1440, 900, 'light'], ['technology', '/technologies/react/', 1440, 900, 'light'], ['home-dark', '/', 1440, 900, 'dark'],
    ['phone-home', '/pl/', 390, 844, 'light'], ['phone-offers', '/pl/oferty/', 390, 844, 'light'], ['phone-tracker', '/pl/lista-aplikacji/', 390, 844, 'dark'],
  ];
  for (const [name, path, width, height, theme] of views) {
    const phone = width < 500;
    const { page, close } = await open(path, { viewport: { width, height }, colorScheme: theme, deviceScaleFactor: phone ? 2 : 1.25, isMobile: phone, hasTouch: phone });
    if (name.includes('tracker')) { await page.evaluate(example); await page.waitForTimeout(400); }
    await page.addStyleTag({ content: '.toasts{display:none!important}' });
    await page.screenshot({ path: `${docs}tmp.png` });
    webp(`${docs}tmp.png`, `${docs}${name}.webp`, 84);
    await close();
  }
}
await browser.close();
