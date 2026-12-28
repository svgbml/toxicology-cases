// node look.js    (needs Playwright, which is not part of the tool)
// Opens the finished program in a real browser, walks a whole case and every
// tab, and saves pictures in shots/. Fails on an error in the program, a
// refused connection, or a page wider than the screen.
const { chromium } = require('playwright');
const { execFileSync } = require('node:child_process');
const TOOL = require('./tool.js');

(async () => {
  execFileSync(process.execPath, [`${__dirname}/build.js`]);
  const browser = await chromium.launch(), problems = [];
  const sizes = [['nl-NL', 'light', 1280, 900], ['en-GB', 'dark', 1280, 900], ['nl-NL', 'dark', 390, 844], ['en-GB', 'light', 390, 844]];

  for (const [locale, colorScheme, width, height] of sizes) {
    const name = `${locale.slice(0, 2)}-${colorScheme}-${width}`;
    const context = await browser.newContext({ locale, colorScheme, viewport: { width, height }, deviceScaleFactor: 2 });
    await context.route(/^https?:/, (r) => r.abort()); // no real requests during a test
    const page = await context.newPage();
    page.on('pageerror', (e) => problems.push(`${name}: ${e.message}`));
    page.on('console', (m) => { if (m.type() === 'error' && !/ERR_FAILED/.test(m.text())) problems.push(`${name}: ${m.text()}`); });
    await page.goto(`file://${__dirname}/dist/${TOOL.file}`);

    const shot = async (part) => {
      const over = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      if (over > 0) problems.push(`${name} ${part}: ${over} px too wide`);
      await page.screenshot({ path: `${__dirname}/shots/${name}-${part}.png`, fullPage: true });
    };

    await shot('case');

    // answer the first question wrongly on purpose, so the explanation shows
    await page.click('#qBody .opt:first-child');
    await page.click('#qCheck');
    if (!(await page.isVisible('#qFeedback'))) problems.push(`${name}: no feedback after checking`);
    await shot('feedback');

    // walk the rest of case 1, always picking the first option
    for (let i = 0; i < 12 && (await page.isVisible('#quiz')); i++) {
      if (await page.isVisible('#qNext')) { await page.click('#qNext'); continue; }
      const opt = page.locator('#qBody .opt, #qFeedback .follow .opt').first();
      if (await opt.count()) await opt.click();
      else await page.fill('#qNum', '1');
      await page.click('#qCheck');
    }
    if (await page.isVisible('#caseEnd')) await shot('end');
    else problems.push(`${name}: the case did not finish`);

    // a case with a sum in it
    await page.selectOption('#casePick', '1');
    await page.fill('#qNum', '2.95').catch(() => {});
    await shot('case2');

    for (const tab of ['calc', 'ref', 'notes', 'sources']) {
      await page.click(`.tab[data-pane="${tab}"]`);
      if (tab === 'ref') await page.fill('#refFind', 'tram');
      await shot(tab);
      if (tab === 'ref') await page.fill('#refFind', '');
    }

    await page.click('#help');
    await shot('help');
    await context.close();
  }

  await browser.close();
  console.log(problems.length ? problems.join('\n') : 'No problems. Now look at the pictures in shots/.');
  process.exitCode = problems.length ? 1 : 0;
})();
