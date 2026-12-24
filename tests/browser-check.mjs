/*
 * Clicks through the exported site in a headless browser, on a desktop and on a phone, in both languages and themes.
 * It also looks for sideways scroll, small touch targets, console errors, accessibility faults (axe-core) and slow or jumping pages.
 * Usage: npm run build, then PLAYWRIGHT=/path/to/playwright-core/index.mjs CHROME=/path/to/chrome AXE=/path/to/axe.min.js npm run test:browser
 * The three tools are not dependencies of the site, so CI does not run this file.
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { serve } from '../scripts/serve.mjs';

const { chromium } = await import(process.env.PLAYWRIGHT ?? 'playwright-core');
const axe = process.env.AXE && readFileSync(process.env.AXE, 'utf8');
const base = 'http://localhost:4173';
const server = await serve(4173);
const browser = await chromium.launch({ executablePath: process.env.CHROME });
const faults = [];
let passed = 0;

const DESKTOP = { viewport: { width: 1440, height: 900 } };
const PHONE = { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true };
const pages = { en: ['/', '/offers/', '/compare/', '/job-application-tracker/', '/b2b-vs-employment-contract-poland/', '/technologies/', '/technologies/react/', '/it-roles/frontend-developer/', '/guides/', '/guides/how-to-read-an-it-job-advert/', '/offers/senior-react-developer-ostoja-pay/', '/about/'], pl: ['/pl/', '/pl/oferty/', '/pl/porownywarka-ofert/?a=senior-react-developer-ostoja-pay&b=frontend-developer-fernloop', '/pl/lista-aplikacji/', '/pl/kalkulator-b2b-uop/', '/pl/zawody-it/', '/pl/technologie/dotnet/', '/pl/poradniki/negocjowanie-wynagrodzenia-it/'] };

async function check(name, options, run) {
  const context = await browser.newContext({ serviceWorkers: 'block', acceptDownloads: true, ...options });
  const page = await context.newPage();
  page.setDefaultTimeout(6000);
  const errors = [];
  page.on('console', (message) => { if (['error', 'warning'].includes(message.type()) && !message.text().includes('blocked by Playwright')) errors.push(message.text()); });
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('request', (request) => { if (!request.url().startsWith(base) && !/^(data|blob):/.test(request.url())) errors.push(`request to ${request.url()}`); });
  try {
    await run(page, context);
    assert.deepEqual(errors, [], 'console');
    passed += 1;
  } catch (error) {
    faults.push(`${name}: ${String(error.message).split('\n').slice(0, 14).join('\n   ')}`);
  }
  await context.close();
}
const wide = (page) => page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
const go = async (page, path) => { await page.goto(base + path, { waitUntil: 'load' }); await page.waitForTimeout(350); };

for (const [locale, list] of Object.entries(pages)) for (const path of list) {
  for (const theme of ['light', 'dark']) await check(`${path} ${theme}`, { ...DESKTOP, colorScheme: theme, reducedMotion: 'reduce' }, async (page) => {
    await go(page, path);
    for (const width of [320, 360, 390, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.waitForTimeout(60);
      assert.ok(await wide(page) <= 0, `${width} px wide page scrolls sideways by ${await wide(page)}`);
      const head = await page.evaluate(() => document.querySelector('header').getBoundingClientRect().height);
      assert.ok(head <= 66, `header is ${head} px high at ${width}`);
      if (axe && (width === 390 || width === 1440)) {
        await page.evaluate(axe);
        const found = await page.evaluate(() => window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] }));
        assert.deepEqual(found.violations.map((item) => `${item.id}: ${item.nodes.slice(0, 3).map((node) => node.target.join(' ')).join(' | ')}`), [], `axe at ${width}`);
      }
    }
    assert.equal(await page.evaluate(() => document.documentElement.lang), locale);
  });
  await check(`${path} touch`, PHONE, async (page) => {
    await go(page, path);
    const small = await page.evaluate(() => [...document.querySelectorAll('button, input, select, a.btn, .headend a, summary, [role=tab]')].filter((item) => {
      const box = item.getBoundingClientRect();
      if (!box.width || !item.checkVisibility() || item.closest('.sr, .a11yp, .supb')) return false;
      // A pressed area can be larger than the drawn control: its label, or an ::after that covers more.
      const after = parseFloat(getComputedStyle(item, '::after').height) || 0;
      const label = item.closest('label, .inputbox')?.getBoundingClientRect().height ?? 0;
      return Math.max(box.height, after, label) < 43.5;
    }).map((item) => `${item.className || item.type} ${item.textContent.trim().slice(0, 24)} ${Math.round(item.getBoundingClientRect().height)}`));
    assert.deepEqual([...new Set(small)], [], 'touch targets under 44 px');
  });
}

for (const [device, options] of [['desktop', DESKTOP], ['phone', PHONE]]) {
  const phone = device === 'phone';
  await check(`${device}: board`, options, async (page) => {
    await go(page, '/');
    const fits = () => page.locator('.lane.fits .count').innerText();
    const before = await fits();
    await page.locator('.nextskill').click();
    await page.waitForTimeout(700);
    assert.ok(Number(await fits()) > Number(before), 'the suggested skill opened nothing');
    await page.locator('.board input').fill('kuber');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
    assert.equal(await page.locator('.board .skill.on', { hasText: 'Kubernetes' }).count(), 1);
    await page.reload();
    await page.waitForTimeout(300);
    assert.equal(await page.locator('.board .skill.on', { hasText: 'Kubernetes' }).count(), 1, 'skills are not kept');
  });
  await check(`${device}: search and filters`, options, async (page) => {
    await go(page, '/offers/');
    const cards = page.locator('.offerlist .offer');
    await page.locator('.toolbar input').first().fill('pyth');
    await page.locator('[role=option]', { hasText: 'Python' }).first().click();
    await page.waitForTimeout(200);
    assert.match(page.url(), /skill=python/);
    const python = await cards.count();
    if (phone) {
      await page.getByRole('button', { name: /^Filters/ }).click();
      const sheet = page.locator('dialog[open]');
      const level = sheet.locator('summary', { hasText: 'Level' });
      if (await level.count() && !(await level.evaluate((node) => node.parentElement.open))) await level.click();
      await sheet.getByText('Senior', { exact: true }).click();
      await sheet.locator('footer .btn.main, .dialogfoot .btn.main, .btn.main').last().click();
    } else {
      await page.getByRole('button', { name: /^Level/ }).click();
      await page.locator(':popover-open label', { hasText: 'Senior' }).click();
      await page.keyboard.press('Escape');
    }
    await page.waitForTimeout(250);
    assert.match(page.url(), /level=3/);
    assert.ok(await cards.count() < python);
    await page.goBack();
    await go(page, '/offers/?q=zzzz');
    assert.equal(await cards.count(), 0);
  });
  await check(`${device}: save, compare`, options, async (page) => {
    await go(page, '/offers/');
    await page.locator('.offer').nth(0).getByRole('button', { name: /Save/ }).click();
    await page.waitForTimeout(200);
    for (const index of [0, 1]) await page.locator('.offer').nth(index).getByRole('button', { name: /ompare/ }).click();
    await page.locator('a[href*="/compare/?"]').first().click();
    await page.waitForURL(/compare/);
    await page.waitForTimeout(400);
    assert.equal(await page.locator('.comparetable').count(), 1);
    await go(page, '/job-application-tracker/');
    assert.equal(await page.locator('.in-saved article, .in-saved .entry').count() > 0, true, 'the saved offer is not in the tracker');
  });
  await check(`${device}: tracker`, options, async (page) => {
    await go(page, '/job-application-tracker/');
    await page.getByRole('button', { name: 'Add application' }).first().click();
    const form = page.locator('dialog[open]');
    await form.getByRole('button', { name: 'Save' }).click();
    assert.ok(await form.locator('[aria-invalid=true]').count(), 'an empty form was accepted');
    await form.getByLabel('Job title').fill('Test role');
    await form.getByLabel('Company').fill('Test company');
    await form.getByRole('button', { name: 'Save' }).click();
    await page.waitForTimeout(300);
    assert.equal(await page.getByText('Test role').count() > 0, true);
    await page.reload();
    await page.waitForTimeout(300);
    assert.equal(await page.getByText('Test role').count() > 0, true, 'the entry is not kept');
  });
  await check(`${device}: calculator`, options, async (page) => {
    await go(page, '/pl/kalkulator-b2b-uop/');
    const result = () => page.locator('.verdict').innerText();
    const before = await result();
    await page.locator('.calc input[inputmode=numeric]').first().fill('25000');
    await page.keyboard.press('Tab');
    await page.waitForTimeout(150);
    assert.notEqual(await result(), before);
    await page.getByRole('button', { name: 'Ustaw', exact: true }).click();
    await page.waitForTimeout(150);
    assert.match(await result(), /tyle samo|to samo|podobn/i);
  });
  await check(`${device}: theme, language, menu`, options, async (page) => {
    await go(page, '/offers/?skill=react');
    if (phone) {
      await page.locator('header .headend button').last().click();
      await page.waitForTimeout(250);
      const sheet = page.locator('dialog[open]');
      assert.ok(await sheet.getByText('GitHub Sponsors').count(), 'no support link in the menu');
      assert.ok(await page.evaluate(() => document.querySelector('dialog[open]').getBoundingClientRect().height) >= 800, 'the menu is not full height');
      await sheet.locator('a[hreflang=pl], a[lang=pl]').first().click();
    } else {
      await page.getByRole('button', { name: 'Tools' }).click();
      assert.ok(await page.locator('.megacard').first().isVisible());
      await page.keyboard.press('Escape');
      assert.ok(!(await page.locator('.megacard').first().isVisible()));
      const theme = () => page.evaluate(() => document.documentElement.dataset.theme);
      const before = await theme();
      await page.getByRole('button', { name: /dark theme/ }).click();
      assert.notEqual(await theme(), before);
      await page.reload();
      assert.notEqual(await theme(), before, 'the theme is not kept');
      await page.locator('header a[hreflang=pl], header a[lang=pl]').first().click();
    }
    await page.waitForURL(/\/pl\/oferty\/\?skill=react/);
  });
  await check(`${device}: accessibility panel`, options, async (page) => {
    await go(page, '/');
    await page.locator('header').getByRole('button', { name: /ccessib/ }).click();
    await page.waitForTimeout(400);
    assert.ok(await page.locator('#a11yp-panel').isVisible(), 'the panel did not open');
  });
}

await check('tracker: drag, menu and arrow keys', DESKTOP, async (page) => {
  await go(page, '/job-application-tracker/');
  await page.locator('.trackempty .btn').first().click();
  await page.waitForTimeout(300);
  const cards = (stage) => page.locator(`.in-${stage} article`);
  await cards('saved').first().dragTo(page.locator('.in-closed'));
  await page.waitForTimeout(400);
  assert.equal(await cards('closed').count(), 1, 'dragging did not move the card');
  await cards('closed').getByRole('button').last().click();
  await page.locator(':popover-open').getByText('Applied').click();
  await page.waitForTimeout(300);
  assert.equal(await cards('closed').count(), 0, 'the menu did not move the card');
  assert.equal(await cards('applied').count(), 3);
  await cards('applied').last().locator('.grip').focus();
  await page.keyboard.press('ArrowRight');
  await page.waitForTimeout(300);
  assert.equal(await cards('interview').count(), 2, 'the arrow key did not move the card');
});
await check('works without a connection and shows an update notice', { ...DESKTOP, serviceWorkers: 'allow' }, async (page, context) => {
  await go(page, '/');
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.waitForTimeout(800);
  await page.evaluate(() => dispatchEvent(new Event('bitrecruit:update')));
  await page.waitForTimeout(200);
  assert.ok(await page.locator('.toasts').innerText(), 'no notice about a new version');
  await page.reload();
  await page.waitForTimeout(600);
  await context.setOffline(true);
  await page.goto(`${base}/`, { waitUntil: 'load' });
  await page.locator('.nextskill').click();
  assert.equal(await page.locator('.bcard').count() > 3, true);
});
await check('keyboard: the skip link and visible focus', DESKTOP, async (page) => {
  await go(page, '/offers/');
  await page.keyboard.press('Tab');
  assert.equal(await page.evaluate(() => document.activeElement.getAttribute('href')), '#main-content');
  for (let i = 0; i < 24; i += 1) {
    await page.keyboard.press('Tab');
    const seen = await page.evaluate(() => {
      const item = document.activeElement;
      const marked = (node, part) => { const style = getComputedStyle(node, part); return (style.outlineStyle !== 'none' && parseFloat(style.outlineWidth) > 0) || style.boxShadow !== 'none'; };
      return marked(item) || marked(item, '::after') || marked(item.parentElement) || `${item.tagName}.${item.className}`;
    });
    assert.equal(seen, true, `no visible focus on ${seen}`);
  }
});
await check('an unknown address', DESKTOP, async (page) => {
  const response = await page.goto(`${base}/nope/`);
  assert.equal(response.status(), 404);
  await page.waitForTimeout(300);
  assert.equal(await page.locator('h1').count(), 1);
}).then(() => { const index = faults.findIndex((text) => text.startsWith('an unknown address') && text.includes('404 (Not Found)')); if (index >= 0) { faults.splice(index, 1); passed += 1; } });

// A slow phone: 1.6 Mbit/s with 150 ms of delay and a processor four times slower, as in Lighthouse.
for (const path of ['/', '/pl/', '/offers/', '/technologies/react/', '/guides/technical-interview/', '/b2b-vs-employment-contract-poland/']) await check(`speed of ${path}`, PHONE, async (page, context) => {
  const session = await context.newCDPSession(page);
  await session.send('Network.enable');
  await session.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 1.6 * 1024 * 1024 / 8, uploadThroughput: 750 * 1024 / 8 });
  await session.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  await page.addInitScript(() => {
    window.__lcp = 0; window.__cls = 0;
    new PerformanceObserver((list) => { for (const entry of list.getEntries()) { window.__lcp = entry.startTime; window.__what = entry.element?.tagName + '.' + entry.element?.className; } }).observe({ type: 'largest-contentful-paint', buffered: true });
    new PerformanceObserver((list) => { for (const entry of list.getEntries()) if (!entry.hadRecentInput) window.__cls += entry.value; }).observe({ type: 'layout-shift', buffered: true });
  });
  let bytes = 0;
  session.on('Network.loadingFinished', (event) => { bytes += event.encodedDataLength; });
  await page.goto(base + path, { waitUntil: 'load' });
  await page.waitForTimeout(3000);
  const { lcp, cls, what } = await page.evaluate(() => ({ lcp: window.__lcp, cls: window.__cls, what: window.__what }));
  console.log(`${path}  LCP ${Math.round(lcp)} ms (${what})  CLS ${cls.toFixed(4)}  ${Math.round(bytes / 1024)} KB`);
  assert.ok(lcp < 2000, `LCP ${Math.round(lcp)} ms`);
  assert.ok(cls < 0.005, `CLS ${cls}`);
});

await browser.close();
server.closeAllConnections();
server.close();
console.log(`${passed} checks passed, ${faults.length} failed`);
if (faults.length) { console.error(faults.join('\n')); process.exit(1); }
