const chromium = (await import('@sparticuz/chromium')).default;
const puppeteer = (await import('puppeteer-core')).default;
{
  const steps = JSON.parse(process.argv[2]);
  const browser = await puppeteer.launch({ args: [...chromium.args, '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'], executablePath: await chromium.executablePath(), headless: true, defaultViewport: { width: 412, height: 870, deviceScaleFactor: 1.5, isMobile: true, hasTouch: true } });
  const page = await browser.newPage();
  const logs = [];
  page.on('console', (m) => logs.push(m.type() + ': ' + m.text()));
  page.on('pageerror', (e) => logs.push('PAGEERROR: ' + e.message));
  await page.goto('http://localhost:8765/index.html');
  await new Promise((r) => setTimeout(r, 1500));
  for (const s of steps) {
    if (s.eval) { const v = await page.evaluate(s.eval); if (v !== undefined) logs.push('eval: ' + JSON.stringify(v)); }
    if (s.click) { const el = await page.$(s.click); if (el) await el.click(); else logs.push('no element ' + s.click); }
    if (s.wait) await new Promise((r) => setTimeout(r, s.wait));
    if (s.shot) await page.screenshot({ path: '/home/user/hoc/test/' + s.shot + '.png' });
  }
  console.log(logs.filter((l) => !/GPU stall|WebGL|swiftshader|GL Driver|Automatic fallback/i.test(l)).join('\n'));
  await browser.close();
}
